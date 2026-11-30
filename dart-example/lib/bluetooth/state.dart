import 'dart:async';

class BluetoothState {
  bool isConnected = false;

  /// bluetooth state
  bool bluetoothState = false;
  dynamic bluetooth;
  var notifiedDevices = [];
  var results = [];
  StreamSubscription? streamBluetoothState;
  StreamSubscription? streamBleDiscovered;

  BluetoothState();
}
