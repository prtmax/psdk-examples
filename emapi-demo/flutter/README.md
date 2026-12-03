# EMAPI Flutter Demo

Flutter demo for scanning a Bluetooth printer, connecting through the PSDK `ConnectedDevice` adapter, and calling the EMAPI SDK facade.

> 📖 **开发接入文档**：详见 [DEV_GUIDE.md](./DEV_GUIDE.md)，包含完整的接入步骤、API 说明、架构设计与常见问题。

This demo targets Android (Classic + BLE) and iOS (BLE) Bluetooth.

## Run

Flutter fetches all PSDK packages from the [pinned PSDK revision](https://github.com/prtmax/psdk/tree/dc6531f8388040b1d6fb857b7e59660aeebb49b7). With Flutter 3.47.4 (Dart 3.13.3), the lockfile resolves the `psdk_allblue` Bluetooth binding and its optional network dependency, `allblue_net`, against ALLBlue 0.2.0.

```sh
flutter pub get
flutter run
```

## Check

```sh
dart format .
flutter analyze
flutter test --concurrency=1
flutter build apk --debug
```

## Notes

- Android uses classic Bluetooth; iOS uses BLE.
- OTA reads bytes from the file path entered in the app before running start, chunk transfer, finish, and upgrade commands.
- Enable **模拟模式** (simulation mode) in Settings to test without real hardware.
