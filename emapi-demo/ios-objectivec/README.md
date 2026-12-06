# EMAPI iOS Objective-C Demo

Native Objective-C iOS demo for the PSDK EMAPI SDK. It mirrors the Flutter
EMAPI demo under `emapi-demo/flutter` with scan/settings/function screens,
request/result/report logs, simulation mode, WiFi file transfer, OTA, and ESC
print entry points.

## Build on macOS

1. From this directory run `pod install --deployment` with read access to
   prtmax/psdk. CocoaPods fetches PSDK revision
   `3e83615bebba3e730979736b846d94d3d540d5a0` using the
   [Apple demos' shared source specification](../../ios-native-swift/PSDKAppleSources.podspec).
2. Open `EMAPIIOSDemo.xcworkspace`. The workspace builds and embeds the SDK's
   `emapi`, `esc`, `father` and `adapter` framework targets. The app deployment
   target is iOS 13.0.
3. Select the `EMAPIIOSDemo` scheme. To check compilation and linkage:

```sh
xcodebuild -workspace EMAPIIOSDemo.xcworkspace -scheme EMAPIIOSDemo \
  -destination 'generic/platform=iOS Simulator' -jobs 2 CODE_SIGNING_ALLOWED=NO build
```

The pinned Apple transport uses `allblue-v0.2.9-apple-universal.xcframework.zip`
(SHA-256 `cba4ba1ad08e56071a12e724e1406d77da0540991fccd390ff45990be4c57543`)
and links `SystemConfiguration` on iOS.

At this revision `EMAPISession` implements `readNextReportWithError:`.
The demo supplies the existing printer selector by forwarding to the
printer's own session. Check this adapter when changing the SDK pin.

## Notes

- The Info.plist includes `NSBluetoothAlwaysUsageDescription` for discovery
  and `NSPhotoLibraryUsageDescription` for choosing an ESC print image.

- Simulation mode generates a simulated Bluetooth printer and simulated EMAPI
  command/report results without hardware.
- Real-device EMAPI operations call the Objective-C `EMAPIPrinter` facade
  directly and require an injected connected device. The demo scan screen
  currently has no hardware discovery implementation.
- `EMAPIDemoESCBuilder` uses the pinned ESC headers for image conversion.
