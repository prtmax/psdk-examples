package com.aiyin.psdk.demo;

import com.printer.psdk.device.net.NetConnectedDevice;
import com.printer.psdk.device.net.Network;
import org.junit.Test;

import java.io.DataInputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertNotNull;

public class LegacyNetworkTest {
  @Test(timeout = 5000)
  public void connectsUsingTheEndpointPassedToTheConstructor() throws Exception {
    InetAddress loopback = InetAddress.getLoopbackAddress();
    try (ServerSocket server = new ServerSocket(0, 1, loopback)) {
      NetConnectedDevice printer = new Network(loopback.getHostAddress(), server.getLocalPort()).connect();
      assertNotNull(printer);
      try (Socket peer = server.accept()) {
        byte[] command = {0, 27, -1};
        printer.write(command);
        byte[] received = new byte[command.length];
        new DataInputStream(peer.getInputStream()).readFully(received);
        assertArrayEquals(command, received);
      } finally {
        printer.disconnect();
      }
    }
  }
}
