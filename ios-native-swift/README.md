# Swift BLE demo

Open `bleDemo/bleDemo.xcodeproj` and select the `bleDemo` scheme. The iOS
13.1 app links the seven frameworks bundled under `bleDemo/bleDemo/SDK`.

## Check the ALLBlue-backed PSDK

To fetch the same PSDK source as the EMAPI workspace, run from the examples
repository root (requires CocoaPods and read access to prtmax/psdk):

```sh
pod install --deployment --project-directory=ios-native-swift/bleDemo
cd ios-native-swift/bleDemo/Pods/PSDKAppleSources/swift/frame/device/appleBle
swift package show-dependencies
```

[PSDKAppleSources.podspec](PSDKAppleSources.podspec) pins
`dc48f1f4537edfc1c7c917db82916c7ce6b3518d`. SwiftPM can reference the
installed directory above as a local package and resolve its `appleBle`
library product. On macOS with Swift 5.9 or later, the transport package pins
`allblue-v0.2.9-apple-universal.xcframework.zip` (SHA-256
`cba4ba1ad08e56071a12e724e1406d77da0540991fccd390ff45990be4c57543`)
and links `SystemConfiguration` on iOS.

A Linux Swift 5.9.2 declaration check with Apple platform stand-ins confirms
that
`BLEDevice` implements `adapter.ConnectedDevice.read(options:) throws -> Data`
and retains the callback overload.

The demo still links its bundled frameworks. Switching to the source product
requires an Xcode device and simulator build of the app to verify its UIKit
callers and framework linkage. In particular, Swift 6.0.3 rejects the
`UInt32` comparison `averageColor != -1` from `ViewController.processImage`
when compiled in isolation. Upstream CI exercised iOS builds and eight
`appleBle` tests at the previous pin, `4997a5c`. [Upstream CI run](https://github.com/0xfe10/dynamic-actions/actions/runs/46971153462)
