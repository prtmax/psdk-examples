package com.example.classic_bluetooth_demo.util;

import android.content.Context;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.net.ConnectivityManager;
import android.net.LinkAddress;
import android.net.LinkProperties;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.provider.OpenableColumns;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.util.Collections;
import java.util.Locale;

public class Util {

  public static void show(Context context, String message) {
    if (message == null) {
      return;
    }
    Toast.makeText(context, message, Toast.LENGTH_SHORT).show();
  }

  public static byte[] readResources(Context context, int ID) {
    try {
      InputStream in = context.getResources().openRawResource(ID);
      int length = in.available();
      byte[] buffer = new byte[length];
      in.read(buffer);
      in.close();
      return buffer;
    } catch (Exception e) {
      e.printStackTrace();
    }
    return null;
  }

  public static byte[] readUri(Context context, Uri uri) {
    try {
      InputStream in = context.getContentResolver().openInputStream(uri);
      if (in == null) return null;
      int length = in.available();
      byte[] buffer = new byte[length];
      in.read(buffer);
      in.close();
      return buffer;
    } catch (Exception e) {
      e.printStackTrace();
    }
    return null;
  }

  public static String getFileDisplayName(Context context, Uri uri) {
    if (context == null || uri == null) {
      return "";
    }
    Cursor cursor = null;
    try {
      cursor = context.getContentResolver().query(
        uri,
        new String[]{OpenableColumns.DISPLAY_NAME},
        null,
        null,
        null
      );
      if (cursor != null && cursor.moveToFirst()) {
        int index = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
        if (index >= 0) {
          String name = cursor.getString(index);
          if (name != null && !name.trim().isEmpty()) {
            return name;
          }
        }
      }
    } catch (Exception ignored) {
    } finally {
      if (cursor != null) {
        cursor.close();
      }
    }
    String lastPathSegment = uri.getLastPathSegment();
    return lastPathSegment == null ? "" : lastPathSegment;
  }

  public static File copyUriToCache(
    Context context,
    Uri uri,
    String displayName,
    String cacheDirectoryName
  ) throws IOException {
    if (context == null || uri == null) {
      throw new IOException("Unable to read the selected file");
    }
    String directoryName = cacheDirectoryName == null || cacheDirectoryName.trim().isEmpty()
      ? "cache"
      : sanitizeLocalFileName(cacheDirectoryName);
    File directory = new File(context.getCacheDir(), directoryName);
    if (!directory.exists() && !directory.mkdirs()) {
      throw new IOException("Unable to create the cache directory");
    }

    File target = new File(directory, sanitizeLocalFileName(displayName));
    File temporary = new File(directory, target.getName() + ".part");
    if (temporary.exists() && !temporary.delete()) {
      throw new IOException("Unable to clean the temporary file");
    }

    InputStream input = context.getContentResolver().openInputStream(uri);
    if (input == null) {
      throw new IOException("Unable to read the selected file");
    }
    OutputStream output = null;
    long total = 0;
    try {
      output = new FileOutputStream(temporary);
      byte[] buffer = new byte[16384];
      int read;
      while ((read = input.read(buffer)) != -1) {
        output.write(buffer, 0, read);
        total += read;
      }
      output.flush();
    } finally {
      try {
        input.close();
      } catch (IOException ignored) {
      }
      if (output != null) {
        try {
          output.close();
        } catch (IOException ignored) {
        }
      }
    }

    if (total == 0) {
      temporary.delete();
      throw new IOException("The selected file is empty");
    }
    if (target.exists() && !target.delete()) {
      temporary.delete();
      throw new IOException("Unable to replace the cached file");
    }
    if (!temporary.renameTo(target)) {
      temporary.delete();
      throw new IOException("Unable to save the cached file");
    }
    return target;
  }

  public static String sanitizeLocalFileName(String name) {
    if (name == null || name.trim().isEmpty()) {
      return "firmware.bin";
    }
    StringBuilder result = new StringBuilder();
    for (int i = 0; i < name.length(); i++) {
      char value = name.charAt(i);
      if ((value >= 'a' && value <= 'z')
        || (value >= 'A' && value <= 'Z')
        || (value >= '0' && value <= '9')
        || value == '.'
        || value == '-'
        || value == '_') {
        result.append(value);
      } else {
        result.append('_');
      }
    }
    if (result.length() == 0 || ".".contentEquals(result) || "..".contentEquals(result)) {
      return "firmware.bin";
    }
    return result.toString();
  }

  public static String formatFileSize(long bytes) {
    if (bytes >= 1024 * 1024) {
      return String.format(Locale.US, "%.2f MB", bytes / 1024.0 / 1024.0);
    }
    if (bytes >= 1024) {
      return String.format(Locale.US, "%.1f KB", bytes / 1024.0);
    }
    return bytes + " B";
  }

  public static String getLocalWifiIpv4Address(Context context) {
    if (context == null) {
      return null;
    }
    ConnectivityManager connectivityManager =
      (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
    if (connectivityManager != null) {
      Network[] networks = connectivityManager.getAllNetworks();
      for (Network network : networks) {
        NetworkCapabilities capabilities = connectivityManager.getNetworkCapabilities(network);
        if (capabilities == null
          || !capabilities.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)) {
          continue;
        }
        String address = findIpv4Address(connectivityManager.getLinkProperties(network));
        if (address != null) {
          return address;
        }
      }
    }

    WifiManager wifiManager =
      (WifiManager) context.getApplicationContext().getSystemService(Context.WIFI_SERVICE);
    if (wifiManager != null) {
      WifiInfo wifiInfo = wifiManager.getConnectionInfo();
      if (wifiInfo != null && wifiInfo.getIpAddress() != 0) {
        int ip = wifiInfo.getIpAddress();
        return String.format(
          Locale.US,
          "%d.%d.%d.%d",
          ip & 0xFF,
          (ip >> 8) & 0xFF,
          (ip >> 16) & 0xFF,
          (ip >> 24) & 0xFF
        );
      }
    }

    return findNetworkInterfaceIpv4Address();
  }

  private static String findIpv4Address(LinkProperties linkProperties) {
    if (linkProperties == null) {
      return null;
    }
    for (LinkAddress linkAddress : linkProperties.getLinkAddresses()) {
      InetAddress address = linkAddress.getAddress();
      if (address instanceof Inet4Address
        && !address.isLoopbackAddress()
        && !address.isLinkLocalAddress()) {
        return address.getHostAddress();
      }
    }
    return null;
  }

  private static String findNetworkInterfaceIpv4Address() {
    String fallback = null;
    try {
      for (NetworkInterface networkInterface :
        Collections.list(NetworkInterface.getNetworkInterfaces())) {
        if (!networkInterface.isUp() || networkInterface.isLoopback()) {
          continue;
        }
        String name = networkInterface.getName().toLowerCase(Locale.US);
        for (InetAddress address : Collections.list(networkInterface.getInetAddresses())) {
          if (!(address instanceof Inet4Address)
            || address.isLoopbackAddress()
            || address.isLinkLocalAddress()) {
            continue;
          }
          if (name.contains("wlan") || name.contains("wifi")) {
            return address.getHostAddress();
          }
          if (fallback == null) {
            fallback = address.getHostAddress();
          }
        }
      }
    } catch (Exception ignored) {
    }
    return fallback;
  }

  public static String Byte2Hex(Byte inByte) {
    return String.format("%02x", inByte).toUpperCase();
  }

  public static String ByteArrToHex(byte[] inBytArr) {
    StringBuilder strBuilder = new StringBuilder();
    int j = inBytArr.length;
    for (int i = 0; i < j; i++) {
      strBuilder.append(Byte2Hex(inBytArr[i]));
    }
    return strBuilder.toString();
  }

  /**
   * 将十六进制字符串转换为 byte 数组
   * @param hexStr 十六进制字符串（可包含换行、空格等空白字符，会被自动忽略）
   * @return 转换后的 byte 数组
   */
  public static byte[] HexToByteArr(String hexStr) {
    // 去除所有空白字符（换行、空格、回车等）
    String cleanHex = hexStr.replaceAll("\\s+", "");
    int len = cleanHex.length();
    byte[] data = new byte[len / 2];
    for (int i = 0; i < len; i += 2) {
      data[i / 2] = (byte) ((Character.digit(cleanHex.charAt(i), 16) << 4)
          + Character.digit(cleanHex.charAt(i + 1), 16));
    }
    return data;
  }

  /**
   * 解析 TSPL 打印机状态
   * @return 状态描述字符串
   */
  public static String parseTsplStatus(byte[] bytes) {
    if (bytes == null || bytes.length == 0) {
      return "失败";
    }
    if (bytes.length == 1) {
      if (bytes[0] == 0x00) {
        return "打印机正常";
      }
      StringBuilder sb = new StringBuilder();
      if ((bytes[0] & 0x01) == 0x01) sb.append("打印机开盖 ");
      if ((bytes[0] & 0x02) == 0x02) sb.append("纸张错误 ");
      if ((bytes[0] & 0x04) == 0x04) sb.append("打印机缺纸 ");
      if ((bytes[0] & 0x10) == 0x10) sb.append("打印机暂停 ");
      if ((bytes[0] & 0x20) == 0x20) sb.append("打印机打印中 ");
      if ((bytes[0] & 0x80) == 0x80) sb.append("打印机过热 ");
      if (sb.length() > 0) return sb.toString().trim();
      return "打印机正常";
    }
    return "未知状态";
  }

  /**
   * 解析 CPCL 打印机状态
   * @return 状态描述字符串
   */
  public static String parseCpclStatus(byte[] bytes) {
    if (bytes == null || bytes.length == 0) {
      return "失败";
    }
    if (bytes.length >= 2 && bytes[0] == 0x4f && bytes[1] == 0x4b) {
      return "打印机正常";
    }
    if (bytes[0] == 0x00) {
      return "打印机正常";
    }
    StringBuilder sb = new StringBuilder();
    if ((bytes[0] & 1) != 0) sb.append("缺纸 ");
    if ((bytes[0] & 4) != 0) sb.append("低电压 ");
    if ((bytes[0] & 8) != 0) sb.append("打印中 ");
    if ((bytes[0] & 16) != 0) sb.append("纸舱盖打开 ");
    if (sb.length() > 0) return sb.toString().trim();
    return "打印机正常";
  }

  /**
   * 解析 ESC 打印机状态
   * @return 状态描述字符串
   */
  public static String parseEscStatus(byte[] bytes) {
    if (bytes == null || bytes.length == 0) {
      return "失败";
    }
    if (bytes.length == 1) {
      String s = "状态：";
      boolean isok = true;
      if ((bytes[0] & 0x01) == 0x01) { s += "正在打印 "; isok = false; }
      if ((bytes[0] & 0x02) == 0x02) { s += "纸舱盖开 "; isok = false; }
      if ((bytes[0] & 0x04) == 0x04) { s += "缺纸 "; isok = false; }
      if ((bytes[0] & 0x08) == 0x08) { s += "电池电压低 "; isok = false; }
      if ((bytes[0] & 0x10) == 0x10) { s += "打印头过热 "; isok = false; }
      if (isok) s += "良好";
      return s;
    }
    return "未知状态";
  }

  /// 缩放
  public static Bitmap resize(Bitmap bitmap, int width, int height) {
    if (width == 0 && height == 0) {
      return bitmap;
    }
    int originalWidth = bitmap.getWidth();
    int originalHeight = bitmap.getHeight();

    if (width == 0) {
      float scaleRatio = (float) height / originalHeight;
      width = (int) (originalWidth * scaleRatio);
    } else if (height == 0) {
      float scaleRatio = (float) width / originalWidth;
      height = (int) (originalHeight * scaleRatio);
    }
    return Bitmap.createScaledBitmap(bitmap, width, height, true);
  }
}
