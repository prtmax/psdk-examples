import 'dart:typed_data';

import 'package:cloud_print_demo/src/controllers/inkjet_controller.dart';
import 'package:cloud_print_demo/src/controllers/real_transport_helper.dart';
import 'package:cloud_print_demo/src/models/protocol_inspector.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:psdk_bluetooth_ble/psdk_bluetooth_ble.dart';
import 'package:psdk_bluetooth_windows/psdk_bluetooth_windows.dart';
import 'package:psdk_color_core/psdk_color_core.dart';
import 'package:psdk_frame_cloud/psdk_frame_cloud.dart';
import 'package:psdk_fruit_inkjet/psdk_fruit_inkjet.dart';

import 'fakes/sim_inkjet_stub.dart';

void main() {
  const family = CloudPrinterFamily.colorInkjetPjl;
  const ssid = 'Test H100 Wi-Fi';
  const password = 'test-password';

  for (final (mtu, acceptsCredentials) in [
    (247, true),
    (190, true),
    (189, false),
    (23, false),
  ]) {
    test(
      'H100 provisioning uses ATT MTU $mtu before its first write',
      () async {
        final inspector = ProtocolInspectorController();
        addTearDown(inspector.dispose);
        final printer = SimulatedInkjetBleDevice(inspector: inspector);
        addTearDown(printer.disconnect);
        final adapter = _H100GattAdapter(mtu, printer);
        final helper = RealTransportHelper(
          inspector,
          windowsBluetooth: WindowsBluetooth.scoped(adapter: adapter),
        );
        addTearDown(helper.dispose);
        final controller = InkjetController(
          inspector: inspector,
          registry: CloudPrinterRegistry(),
          colorCore: const PureDartColorCoreEngine(),
        );
        addTearDown(controller.dispose);

        final connection = await helper.connectBle(
          family: family,
          device: DemoBleDevice.windows(
            WindowsBluetoothDevice(origin: BleDevice(name: 'H100')),
          ),
        );
        expect(connection, isA<DemoBleConnection>(), reason: helper.lastError);
        expect(adapter.writeLengths, isEmpty);
        expect(RealTransportHelper.mtuOf(connection!), mtu);

        controller.realBleDevice = connection;
        await controller.provisionBleAcl(
          ssid: ssid,
          password: password,
          discoverAfterProvision: false,
        );

        final result = controller.lastProvisionResult!;
        if (acceptsCredentials) {
          expect(result.success, isTrue, reason: result.message);
          expect(adapter.writeLengths, [InkjetAclCodec.wifiFrameLength]);
          expect(printer.lastProvisionedSsid, ssid);
          expect(printer.lastProvisionedPassword, password);
        } else {
          expect(result.errorCode, ProvisionErrorCode.mtuTooSmall);
          expect(adapter.writeLengths, isEmpty);
        }
      },
    );
  }
}

class _H100GattAdapter extends BleGattAdapter {
  _H100GattAdapter(this.mtu, this.printer);

  final int mtu;
  final SimulatedInkjetBleDevice printer;
  final writeLengths = <int>[];

  @override
  Stream<BleDevice> get foundDevices => const Stream.empty();

  @override
  Stream<BleConnectionEvent> get connectionEvents => const Stream.empty();

  @override
  Stream<int> get writeEndEvents => const Stream.empty();

  @override
  Stream<Uint8List> get receivedData => printer.read(null);

  @override
  bool get usesWriteEndCallback => false;

  @override
  Future<void> connect(
    BleDevice device, {
    required BleConnectionConfig config,
    Duration timeout = const Duration(seconds: 10),
  }) async {}

  @override
  Future<void> stopScan() async {}

  @override
  Future<int> requestMtu(int preferredMtu) async => mtu;

  @override
  Future<void> enableNotifications({
    required String? serviceUuid,
    required String? characteristicUuid,
  }) async {}

  @override
  Future<void> writeCharacteristic(
    Uint8List chunk, {
    required String? serviceUuid,
    required String? characteristicUuid,
    required bool withoutResponse,
  }) {
    writeLengths.add(chunk.length);
    return printer.write(chunk);
  }

  @override
  Future<Uint8List?> readCharacteristic({
    required String? serviceUuid,
    required String? characteristicUuid,
  }) async => printer.lastAckFrame;

  @override
  Future<void> disconnect() => printer.disconnect();

  @override
  void dispose() {}

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}
