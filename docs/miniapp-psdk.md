# Mini-program BLE packages

These npm archives come from the JavaScript workspace of `prtmax/psdk` at commit `0fee1ae80946c7649366777deda8d0fbb1deb2e1`. The registry's `@psdk/device-ble-*@0.7.22` packages predate the ALLBlue transport, and the shared `@psdk/device-miniapp-ble` package is unpublished. Each demo carries the two archives it needs in its own `vendor/` directory, so it can also be installed standalone. The command encoders and Bluetooth traits use their published PSDK 0.7.22 packages.

WeChat uses PSDK's self-contained ES5 entry, also copied into the demo's checked-in `miniprogram_npm` tree for direct import in DevTools. UniApp and Taro use CommonJS. The shared entry bundles ALLBlue MiniApp/Core 0.2.9 at an ES2018 syntax target for sandbox compilers. Taro resolves its host API from the application.

## Rebuild

Run the following in a disposable checkout of the SDK at the commit above, starting in its `js` directory. Set `examples` to the absolute path of the examples checkout. The workspace selection uses the published, unchanged frame and traits packages while building the four transport packages. The original build used TypeScript 5.8.3, esbuild 0.24.2 and npm 11.17.0.

```sh
npm pkg delete workspaces devDependencies
npm pkg set 'workspaces[0]=device/ble-*' 'workspaces[1]=device/miniapp-ble'
npm install --ignore-scripts --no-audit --no-fund
npm install -D --ignore-scripts --save-exact typescript@5.8.3 esbuild@0.24.2
npm run build -w @psdk/device-miniapp-ble
npm run build -w @psdk/device-ble-wechat
(cd device/ble-wechat && node esbuild.js)

for name in miniapp-ble ble-uniapp ble-taro; do
  npm run build -w "@psdk/device-$name" -- --target es2018
done
node_modules/.bin/esbuild device/miniapp-ble/src/index.ts --bundle --target=es2018 \
  --format=cjs --platform=browser '--external:@psdk/*' --external:await-timeout \
  --outfile=device/miniapp-ble/build/index.js
for demo in miniprogram-wx miniprogram-taro miniprogram-uniapp miniprogram-uniapp-wf; do
  case "$demo" in
    miniprogram-wx) adapter=wechat ;;
    miniprogram-taro) adapter=taro ;;
    *) adapter=uniapp ;;
  esac
  for name in miniapp-ble "ble-$adapter"; do
    (cd "device/$name" && npm pack --pack-destination "$examples/$demo/vendor")
  done
  cp node_modules/@allbluex/miniapp/LICENSE "$examples/$demo/vendor/ALLBlue-LICENSE"
done
cp device/ble-wechat/dist/index.js \
  "$examples/miniprogram-wx/miniprogram_npm/@psdk/device-ble-wechat/index.js"
```

[PSDK source at the pinned revision](https://github.com/prtmax/psdk/tree/0fee1ae80946c7649366777deda8d0fbb1deb2e1/js) · [ALLBlue license](../miniprogram-wx/vendor/ALLBlue-LICENSE)
