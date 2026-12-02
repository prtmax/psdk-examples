import { DisconnectedError, UnsupportedError } from '@allbluex/core'
import { FSC_SERVICE_UUID, FSC_WRITE_UUID, WebALLBlueChannel, configureWasm } from '@allbluex/web'
import wasmUrl from '@allbluex/web/allblue_wasm.wasm?url'

configureWasm(wasmUrl)

// Some printers do not advertise FSC or expose a notification characteristic.
// Bind the channel to the user's selection so write-only FSC printers work too.
export async function openPrinter(onDisconnect) {
  if (!navigator.bluetooth) {
    throw new UnsupportedError('Web Bluetooth is unavailable')
  }
  const device = await navigator.bluetooth.requestDevice({
    acceptAllDevices: true,
    optionalServices: [FSC_SERVICE_UUID],
  })
  let disconnected
  async function close() {
    if (disconnected) device.removeEventListener('gattserverdisconnected', disconnected)
    if (device.gatt?.connected) device.gatt.disconnect()
  }

  try {
    const server = await device.gatt.connect()
    const service = await server.getPrimaryService(FSC_SERVICE_UUID)
    const write = await service.getCharacteristic(FSC_WRITE_UUID)
    return await WebALLBlueChannel.create({
      initialMaxPacketSize: 20,
      defaultWriteMode: 'chunked',
      async start(callbacks) {
        if (!server.connected) throw new DisconnectedError('Printer disconnected')
        disconnected = () => {
          callbacks.onDisconnected()
          onDisconnect()
        }
        device.addEventListener('gattserverdisconnected', disconnected)
      },
      sendPacket(bytes) {
        const packet = bytes.slice()
        if (write.properties?.write && write.writeValueWithResponse) {
          return write.writeValueWithResponse(packet)
        }
        if (write.properties?.writeWithoutResponse && write.writeValueWithoutResponse) {
          return write.writeValueWithoutResponse(packet)
        }
        return write.writeValue(packet)
      },
      close,
    })
  } catch (error) {
    await close()
    throw error
  }
}
