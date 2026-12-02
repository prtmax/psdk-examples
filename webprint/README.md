# webprint

这是基于web bluetooth API 的打印示例.

在支持 Web Bluetooth 的浏览器中运行 `npm install && npm run dev`，打开 HTTPS 页面，点击“开始搜索”选择打印机。选择器包含未广播 FSC 服务的设备。连接后，ALLBlue 使用选中的 FSC 写入特征发送数据，无需通知特征。

浏览器契约测试使用 Chromium、真实的 ALLBlue WASM 和模拟的蓝牙打印机。首次运行前安装 Chromium，再构建并测试生产包：

```sh
npm install
npx playwright install chromium
npm run build && npm test
```
