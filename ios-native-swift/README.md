# Swift BLE demo

Open `bleDemo/bleDemo.xcodeproj` and select the `bleDemo` scheme. The iOS
13.1 app links the seven frameworks bundled under `bleDemo/bleDemo/SDK`.

## Check the ALLBlue-backed PSDK

To fetch the same PSDK source as the EMAPI workspace, run from the examples
repository root (requires CocoaPods and read access to prtmax/psdk):

```sh
pod install --deployment --project-directory=ios-native-swift/bleDemo
cd ios-native-swift/bleDemo/Pods/PSDKAppleSources/swift/frame/device/appleBle
xcodebuild -list
```

[PSDKAppleSources.podspec](PSDKAppleSources.podspec) pins
`34d518b6edd718c60b17e1bb77e736b245d7291e`. Its `appleBle` package depends
on the ALLBlue 0.1.1 packet transport. At this revision `adapter.ConnectedDevice`
requires `read(options:) throws -> Data`, while `appleBle.BLEDevice` provides
only `read(options:callBack:)`. The package fails conformance checking
before the app can use it. The optional source checkout leaves the app's
framework links intact. A compatible upstream package and an Xcode build
of the unchanged demo are needed before switching those links.
