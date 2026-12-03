// Payloads captured from the pre-upgrade demo with @psdk/* 0.2.67.
const { strict: assert } = require('node:assert')
const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { test } = require('node:test')
const { runInNewContext } = require('node:vm')
const { parse } = require('@vue/compiler-sfc')
const ts = require('typescript')
const { FakeConnectedDevice, Lifecycle } = require('@psdk/frame-father')

function offscreenCanvas({ width, height }) {
  const data = new Uint8ClampedArray(width * height * 4).fill(127)
  return {
    width, height,
    createImage() { return { set src(value) { this.onload() } } },
    getContext() {
      return { canvas: this, drawImage() {}, getImageData: () => ({ width, height, data }) }
    },
    toDataURL() { return '' },
  }
}

function pageMethods(mode) {
  const file = join(__dirname, '../src/pages', mode + '-function/index.vue')
  const { descriptor } = parse(readFileSync(file, 'utf8'))
  const { outputText } = ts.transpileModule(descriptor.script.content, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2018, esModuleInterop: true },
  })
  const exports = {}
  runInNewContext(outputText, {
    exports, definePageConfig() {}, console: { log() {} },
    require: id => id === '@tarojs/taro' ? { createOffscreenCanvas: offscreenCanvas } : require(id),
  })
  return exports.default.methods
}

for (const [mode, action, digest] of [
  ['tspl', 'printText', 'efbb0c02f7076eae25662ef58221c4360d1ff56d50051380b8ada8fa141efd3b'],
  ['cpcl', 'printText', '8ee20dc90b94abc9c1cffe9ebf3910acc03dce84eefa9650abdfee81bd382c39'],
  ['tspl', 'printImage', 'e26c742e22447d1fd3ccc6e3d4965ed1255836ab569185361ec1b6c3b429dc08'],
  ['cpcl', 'printImage', '96ea1a9a6ac78a2027865eaf86eee6cc20d9715e373c77bde1b3ecdc7f9ed85b'],
  ['esc', 'printImage', '18c9be54a7ad48a74e41c6375b1caf74515e8c6e738903c3557769dc1534522d'],
]) {
  test(mode + ' ' + action + ' preserves the printer bytes', async () => {
    const device = new FakeConnectedDevice()
    const bytes = []
    device.write = async packet => { bytes.push(...packet) }
    const sdk = require('@psdk/' + mode)[mode.toUpperCase()]
    const command = sdk.generic(new Lifecycle(device))
    // Some demo buttons start a write without waiting for it.
    const write = command.write.bind(command)
    let pending
    command.write = (...args) => (pending = write(...args))
    await pageMethods(mode)[action].call({ printer: { [mode]: () => command } })
    assert.ok(pending)
    await pending
    assert.equal(createHash('sha256').update(Buffer.from(bytes)).digest('hex'), digest)
  })
}
