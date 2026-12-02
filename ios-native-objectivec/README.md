# AYPrinterDemo

Open `AYPrinterDemo/AYPrinterDemo.xcworkspace` and select the
`AYPrinterDemo` scheme. The iOS 13 app links its bundled
`AYSDK.framework`, which provides `AYBleHelper`, `AYPrinter`, the command
builders and the `BleHelperDelegate` callbacks used in the sample.

PSDK revision `4997a5c3973d1fdb0ff626bf5b0889bb3f320832` ships its
ALLBlue 0.1.1 bridge in other device targets. It contains no AYSDK product
or implementation of these AY classes. Updating this demo's BLE transport
requires a compatible vendor build of AYSDK. The checked-in binary can be
tested with the existing selectors on an iPhone and printer.
