import { createHash } from 'node:crypto'
import { test, expect } from '@playwright/test'

const serviceId = '49535343-fe7d-4ae5-8fa9-9fafd205e455'
const writeId = '49535343-8841-43f4-a8d4-ecbe34729bb3'

async function openPage(page, failure, method = 'writeValue') {
  await page.addInitScript(({ serviceId, writeId, failure, method }) => {
    const device = new EventTarget()
    const trace = window.printer = { choices: [], packets: [], closes: 0 }
    const characteristic = {
      properties: {
        write: method === 'writeValueWithResponse',
        writeWithoutResponse: method === 'writeValueWithoutResponse',
      },
      async [method](packet) {
        if (!device.gatt.connected) throw Error('disconnected')
        trace.packets.push(Array.from(packet))
        if (failure === 'write' && trace.packets.length === 2) throw Error('packet rejected')
      },
    }
    device.gatt = {
      connected: false,
      async connect() {
        this.connected = true
        return this
      },
      async getPrimaryService(uuid) {
        if (uuid !== serviceId) throw Error('unknown service')
        return { async getCharacteristic(id) {
          if (id !== writeId || failure === 'lookup') throw Error('missing characteristic')
          return characteristic
        } }
      },
      disconnect() {
        this.connected = false
        trace.closes++
        device.dispatchEvent(new Event('gattserverdisconnected'))
      },
    }
    trace.dropLink = () => device.gatt.disconnect()
    Object.defineProperty(navigator, 'bluetooth', { value: {
      async requestDevice(options) {
        trace.choices.push({ options, active: navigator.userActivation.isActive })
        if (failure === 'cancel') throw new DOMException('chooser cancelled', 'NotFoundError')
        if (!options.acceptAllDevices || options.filters) throw Error('printer does not advertise FSC')
        return device
      },
    } })
  }, { serviceId, writeId, failure, method })
  await page.goto('/')
  await page.getByText('开始搜索').click()
}

// Captured from the pre-migration page (82520a56), with its original label PNG.
const payloads = [
  ['tspl', '打印76*130模版', 1534, '52bbd0531e32ebeb6a54495c289fd93ba1dfe4b8b422a327b25a0a3f9290b64e'],
  ['cpcl', '打印76*130模版', 1069, '7fe4de340fbe38a1d8af8ec833f52aaed2f2ce7e0cafd5665ce4c9d3607fab7b'],
  ['tspl', '打印图片', 13247, 'db8d2fca48749f840f363fef1a13a0d558f8f5d8d3b3fb8798e51465a243f526'],
  ['cpcl', '打印图片', 13246, '99836673220855fae759284b8e5dec82d2a9fa50102da05e75d5d3b9abf54534'],
  ['esc', '打印图片', 13209, '457c30a852ce47571d913a9a9d045a74f63d076f20d26fa0e2377a4af587bc35'],
]

for (const [mode, button, length, digest] of payloads) {
  test(mode + ' ' + button + ' reaches the write-only printer byte for byte', async ({ page }) => {
    const wasm = page.waitForResponse(response => response.url().endsWith('.wasm'))
    const method = { tspl: 'writeValue', cpcl: 'writeValueWithResponse', esc: 'writeValueWithoutResponse' }[mode]
    await openPage(page, undefined, method)
    expect((await wasm).ok()).toBe(true)
    await expect(page.getByText('连接成功')).toBeVisible()
    await page.locator('input[value="' + mode + '"]').check()
    if (mode === 'esc') await expect(page.getByText('打印76*130模版')).toBeDisabled()
    await page.getByText(button).click()
    await expect.poll(() => page.evaluate(() => window.printer.packets.length)).toBe(Math.ceil(length / 20))
    const { choices, packets } = await page.evaluate(() => ({
      choices: window.printer.choices, packets: window.printer.packets,
    }))
    expect(choices).toEqual([{ options: { acceptAllDevices: true, optionalServices: [serviceId] }, active: true }])
    expect(packets.every(packet => packet.length > 0 && packet.length <= 20)).toBe(true)
    const bytes = Buffer.from(packets.flat())
    expect(bytes.length).toBe(length)
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(digest)
    await page.getByText('断开连接').click()
    await expect(page.getByText(button)).toBeDisabled()
    expect(await page.evaluate(() => window.printer.closes)).toBe(1)
  })
}

for (const [failure, message, closes] of [
  ['cancel', 'chooser cancelled', 0],
  ['lookup', 'missing characteristic', 1],
]) {
  test(failure + ' releases the connection dialog', async ({ page }) => {
    await openPage(page, failure)
    await expect(page.getByText(new RegExp('连接失败.*' + message))).toBeVisible()
    await expect(page.getByText('正在连接')).toBeHidden()
    await expect(page.getByText('开始搜索')).toBeEnabled()
    await expect(page.getByText('打印图片')).toBeDisabled()
    expect(await page.evaluate(() => window.printer.closes)).toBe(closes)
  })
}

test('failed packet stops the job without replay', async ({ page }) => {
  await openPage(page, 'write')
  await page.getByText('打印76*130模版').click()
  await expect(page.getByText(/打印失败.*packet rejected/)).toBeVisible()
  expect(await page.evaluate(() => window.printer.packets.length)).toBe(2)
  await expect(page.getByText('打印76*130模版')).toBeEnabled()
})

test('unexpected disconnect releases the channel and allows reconnect', async ({ page }) => {
  await openPage(page)
  await expect(page.getByText('连接成功')).toBeVisible()
  await page.evaluate(() => window.printer.dropLink())
  await expect(page.getByText('蓝牙已断开')).toBeVisible()
  await expect(page.getByText('打印图片')).toBeDisabled()
  await page.getByText('开始搜索').click()
  await expect(page.getByText('打印图片')).toBeEnabled()
})

test('WASM load failure disconnects GATT and allows a new attempt', async ({ page }) => {
  await page.route('**/*.wasm', route => route.fulfill({ status: 503, body: '' }))
  await openPage(page)
  await expect(page.getByText(/连接失败.*HTTP 503/)).toBeVisible()
  expect(await page.evaluate(() => window.printer.closes)).toBe(1)
  await page.unroute('**/*.wasm')
  await page.getByText('开始搜索').click()
  await expect(page.getByText('打印图片')).toBeEnabled()
})
