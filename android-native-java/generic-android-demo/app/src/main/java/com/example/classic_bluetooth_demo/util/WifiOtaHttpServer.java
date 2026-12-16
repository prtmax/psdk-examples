package com.example.classic_bluetooth_demo.util;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.SocketException;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

/**
 * Serves one firmware file over the local network for Wi-Fi module OTA.
 */
public final class WifiOtaHttpServer {
  public interface Listener {
    void onEvent(String message);
  }

  private static final int MAX_REQUEST_LINE = 4096;
  private static final int MAX_HEADER_BYTES = 16384;
  private static final int SOCKET_TIMEOUT_MS = 15000;

  private final Set<Socket> clients =
    Collections.synchronizedSet(new HashSet<Socket>());

  private ServerSocket serverSocket;
  private Thread acceptThread;
  private File firmwareFile;
  private String requestPath;
  private String downloadName;
  private Listener listener;
  private volatile boolean running;

  public synchronized boolean isRunning() {
    return running;
  }

  public synchronized int getPort() {
    return serverSocket == null ? -1 : serverSocket.getLocalPort();
  }

  public synchronized String getRequestPath() {
    return requestPath;
  }

  public synchronized void start(File file, String bindAddress, Listener listener)
    throws IOException {
    if (running) {
      throw new IllegalStateException("Wi-Fi OTA HTTP server is already running");
    }
    if (file == null || !file.isFile()) {
      throw new IOException("Firmware file does not exist");
    }
    if (bindAddress == null || bindAddress.trim().isEmpty()) {
      throw new IOException("Local Wi-Fi address is unavailable");
    }

    this.firmwareFile = file;
    this.downloadName = Util.sanitizeLocalFileName(file.getName());
    this.requestPath = "/" + UUID.randomUUID().toString().replace("-", "")
      + "/" + downloadName;
    this.listener = listener;

    ServerSocket socket = new ServerSocket();
    socket.setReuseAddress(true);
    socket.bind(new InetSocketAddress(bindAddress, 0), 8);
    this.serverSocket = socket;
    this.running = true;

    acceptThread = new Thread(new Runnable() {
      @Override
      public void run() {
        acceptLoop();
      }
    }, "wifi-ota-http-server");
    acceptThread.start();
  }

  public void stop() {
    ServerSocket socket;
    Thread thread;
    synchronized (this) {
      if (!running && serverSocket == null) {
        return;
      }
      running = false;
      socket = serverSocket;
      thread = acceptThread;
      serverSocket = null;
      acceptThread = null;
      listener = null;
      firmwareFile = null;
    }

    closeQuietly(socket);
    if (thread != null) {
      thread.interrupt();
    }
    synchronized (clients) {
      for (Socket client : clients) {
        closeQuietly(client);
      }
      clients.clear();
    }
  }

  private void acceptLoop() {
    while (running) {
      try {
        final Socket client = serverSocketAccept();
        if (client == null) {
          break;
        }
        if (!running) {
          closeQuietly(client);
          break;
        }
        clients.add(client);
        if (!running) {
          clients.remove(client);
          closeQuietly(client);
          break;
        }
        Thread requestThread = new Thread(new Runnable() {
          @Override
          public void run() {
            handleClient(client);
          }
        }, "wifi-ota-http-request");
        requestThread.setDaemon(true);
        requestThread.start();
      } catch (SocketException e) {
        if (running) {
          notifyListener("HTTP服务异常: " + e.getMessage());
        }
        break;
      } catch (IOException e) {
        if (running) {
          notifyListener("HTTP服务异常: " + e.getMessage());
        }
      }
    }
  }

  private Socket serverSocketAccept() throws IOException {
    ServerSocket socket;
    synchronized (this) {
      socket = serverSocket;
    }
    if (socket == null) {
      return null;
    }
    return socket.accept();
  }

  private void handleClient(Socket client) {
    String method = "";
    try {
      client.setSoTimeout(SOCKET_TIMEOUT_MS);
      InputStream input = new BufferedInputStream(client.getInputStream());
      OutputStream output = new BufferedOutputStream(client.getOutputStream());

      String requestLine = readLine(input, MAX_REQUEST_LINE);
      if (requestLine == null || requestLine.isEmpty()) {
        writeError(output, "", 400, "Bad Request");
        return;
      }

      String[] requestParts = requestLine.split(" ");
      if (requestParts.length < 2) {
        writeError(output, "", 400, "Bad Request");
        return;
      }
      method = requestParts[0];
      String target = requestParts[1];
      String path = target;
      int queryIndex = path.indexOf('?');
      if (queryIndex >= 0) {
        path = path.substring(0, queryIndex);
      }
      discardHeaders(input);

      synchronized (this) {
        if (!running || !path.equals(requestPath)) {
          writeError(output, method, 404, "Not Found");
          notifyListener(method + " " + path + " -> 404");
          return;
        }
      }

      if (!"GET".equals(method) && !"HEAD".equals(method)) {
        writeError(output, method, 405, "Method Not Allowed");
        notifyListener(method + " " + path + " -> 405");
        return;
      }

      writeFirmware(output, "HEAD".equals(method));
      notifyListener(method + " " + path + " -> 200");
    } catch (SocketException e) {
      if (running) {
        notifyListener("固件下载连接中断");
      }
    } catch (IOException e) {
      notifyListener("固件下载失败: " + e.getMessage());
    } finally {
      clients.remove(client);
      closeQuietly(client);
    }
  }

  private void writeFirmware(OutputStream output, boolean headOnly) throws IOException {
    File file;
    String name;
    synchronized (this) {
      file = firmwareFile;
      name = downloadName;
    }
    if (file == null || !file.isFile()) {
      writeError(output, headOnly ? "HEAD" : "GET", 404, "Not Found");
      return;
    }

    String headers = "HTTP/1.1 200 OK\r\n"
      + "Content-Type: application/octet-stream\r\n"
      + "Content-Length: " + file.length() + "\r\n"
      + "Content-Disposition: attachment; filename=\"" + name + "\"\r\n"
      + "Cache-Control: no-store\r\n"
      + "Connection: close\r\n"
      + "\r\n";
    output.write(headers.getBytes(StandardCharsets.US_ASCII));
    if (headOnly) {
      output.flush();
      return;
    }

    InputStream input = new BufferedInputStream(new FileInputStream(file));
    try {
      byte[] buffer = new byte[16384];
      int read;
      while ((read = input.read(buffer)) != -1) {
        output.write(buffer, 0, read);
      }
      output.flush();
    } finally {
      closeQuietly(input);
    }
  }

  private void writeError(OutputStream output, String method, int code, String message)
    throws IOException {
    String reason = code == 404 ? "Not Found" : code == 405 ? "Method Not Allowed" : "Bad Request";
    byte[] body = message.getBytes(StandardCharsets.US_ASCII);
    String headers = "HTTP/1.1 " + code + " " + reason + "\r\n"
      + "Content-Type: text/plain; charset=us-ascii\r\n"
      + "Content-Length: " + body.length + "\r\n"
      + (code == 405 ? "Allow: GET, HEAD\r\n" : "")
      + "Connection: close\r\n"
      + "\r\n";
    output.write(headers.getBytes(StandardCharsets.US_ASCII));
    if (!"HEAD".equals(method)) {
      output.write(body);
    }
    output.flush();
  }

  private void discardHeaders(InputStream input) throws IOException {
    int total = 0;
    while (total < MAX_HEADER_BYTES) {
      String line = readLine(input, MAX_HEADER_BYTES - total);
      if (line == null || line.isEmpty()) {
        return;
      }
      total += line.length() + 2;
    }
    throw new IOException("HTTP headers are too large");
  }

  private String readLine(InputStream input, int limit) throws IOException {
    ByteArrayOutputStream line = new ByteArrayOutputStream();
    while (line.size() <= limit) {
      int value = input.read();
      if (value == -1) {
        return line.size() == 0 ? null : line.toString("US-ASCII");
      }
      if (value == '\n') {
        byte[] bytes = line.toByteArray();
        int length = bytes.length;
        if (length > 0 && bytes[length - 1] == '\r') {
          length--;
        }
        return new String(bytes, 0, length, StandardCharsets.US_ASCII);
      }
      line.write(value);
    }
    throw new IOException("HTTP request line is too long");
  }

  private void notifyListener(String message) {
    Listener current;
    synchronized (this) {
      current = listener;
    }
    if (current == null) {
      return;
    }
    try {
      current.onEvent(message);
    } catch (RuntimeException ignored) {
      // UI callbacks must not terminate the HTTP server.
    }
  }

  private static void closeQuietly(Closeable closeable) {
    if (closeable == null) {
      return;
    }
    try {
      closeable.close();
    } catch (IOException ignored) {
    }
  }
}
