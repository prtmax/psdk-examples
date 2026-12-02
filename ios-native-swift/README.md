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
`4997a5c3973d1fdb0ff626bf5b0889bb3f320832`. SwiftPM can reference the
installed directory above as a local package and resolve its `appleBle`
library product, including the ALLBlue 0.1.1 packet transport. A Linux
Swift 5.9.2 declaration check with Apple platform stand-ins confirms that
`BLEDevice` implements `adapter.ConnectedDevice.read(options:) throws -> Data`
and retains the callback overload.

The demo still links its bundled frameworks. Switching to the source product
requires an Xcode device and simulator build of the app to verify its UIKit
callers and framework linkage. In particular, Swift 6.0.3 rejects the
`UInt32` comparison `averageColor != -1` from `ViewController.processImage`
when compiled in isolation. Upstream CI exercised the SDK's iOS builds and
eight `appleBle` tests. [Upstream CI run](https://github.com/0xfe10/dynamic-actions/actions/runs/46971153462)
