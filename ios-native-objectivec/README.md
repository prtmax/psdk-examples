# AYPrinterDemo

Open `AYPrinterDemo/AYPrinterDemo.xcworkspace` and select the
`AYPrinterDemo` scheme. The iOS 13 app links its bundled
`AYSDK.framework`, which provides `AYBleHelper`, `AYPrinter`, the command
builders and the `BleHelperDelegate` callbacks used in the sample.

PSDK revision `3e83615bebba3e730979736b846d94d3d540d5a0` ships its
ALLBlue v0.2.9 bridge in other device targets. It contains no AYSDK product
or implementation of these AY classes. Updating this demo's BLE transport
requires a compatible vendor build of AYSDK. The checked-in binary can be
tested with the existing selectors on an iPhone and printer.
