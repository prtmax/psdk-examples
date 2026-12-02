<script setup lang="ts">
import {CBar, CBox, CCodeRotation, CCodeType, CFont, CForm, CImage, CLine, CPage, CPCL, CText} from "@psdk/cpcl";
import {FakeConnectedDevice, Lifecycle} from "@psdk/frame-father";
import {onBeforeUnmount, ref, shallowRef} from "vue";
import labelUrl from "../../static/yunda.png";
import {openPrinter} from "../fsc-printer.js";
import {TBarCode, TBox, TCodeType, TFont, TImage, TLine, TPage, TRotation, TSPL, TText} from "@psdk/tspl";
import {EImage, ESC} from "@psdk/esc";
import {useSnackbar} from "vuetify-use-dialog";

const createSnackbar = useSnackbar()
const channel = shallowRef()
const printing = ref(false)
let unmounted = false
const cmd = ref('tspl');
const dialog = ref(false);
const items = [{type: 'tspl',}, {type: 'cpcl',}, {type: 'esc',}];

async function discovery() {
  if (dialog.value || channel.value) return
  dialog.value = true
  try {
    const printer = await openPrinter(() => {
      void closeBluetooth()
      createSnackbar({text: "蓝牙已断开"})
    })
    if (unmounted || printer.state !== 'connected') {
      await printer.close()
      return
    }
    channel.value = printer
    createSnackbar({text: "连接成功"})
  } catch (error) {
    if (!unmounted) createSnackbar({text: "连接失败" + error})
  } finally {
    dialog.value = false
  }
}

async function closeBluetooth() {
  const printer = channel.value
  channel.value = undefined
  try {
    await printer?.close()
  } catch (error) {
    if (!unmounted) createSnackbar({text: "断开失败" + error})
  }
}

onBeforeUnmount(() => {
  unmounted = true
  void closeBluetooth()
})

async function printJob(buildPayload) {
  const printer = channel.value
  if (!printer || printing.value) return
  printing.value = true
  try {
    const payload = await buildPayload(cmd.value)
    await printer.write(payload)
  } catch (error) {
    if (!unmounted) createSnackbar({text: "打印失败" + error})
  } finally {
    printing.value = false
  }
}

function writeModel() {
  return printJob(mode => mode === 'tspl' ? writeTsplModel() : writeCpclModel())
}

function writeCpclModel() {
  try {
    const lifecycle = new Lifecycle(new FakeConnectedDevice());
    const cpcl = CPCL.generic(lifecycle)
        .page(new CPage({
          width: 608,
          height: 1040
        }))
        .box(new CBox({
          topLeftX: 0,
          topLeftY: 1,
          bottomRightX: 598,
          bottomRightY: 664,
          lineWidth: 2
        }))
        .line(new CLine({
          startX: 0,
          startY: 88,
          endX: 598,
          endY: 88,
          width: 2
        }))
        .line(new CLine({
          startX: 0,
          startY: 88 + 128,
          endX: 598,
          endY: 88 + 128,
          width: 2
        }))
        .line(new CLine({
          startX: 0,
          startY: 88 + 128 + 80,
          endX: 598,
          endY: 88 + 128 + 80,
          width: 2
        }))
        .line(new CLine({
          startX: 0,
          startY: 88 + 128 + 80 + 144,
          endX: 598 - 56 - 16,
          endY: 88 + 128 + 80 + 144,
          width: 2
        }))
        .line(new CLine({
          startX: 0,
          startY: 88 + 128 + 80 + 144 + 128,
          endX: 598 - 56 - 16,
          endY: 88 + 128 + 80 + 144 + 128,
          width: 2
        }))
        .line(new CLine({
          startX: 52,
          startY: 88 + 128 + 80,
          endX: 52,
          endY: 88 + 128 + 80 + 144 + 128,
          width: 2
        }))
        .line(new CLine({
          startX: 598 - 56 - 16,
          startY: 88 + 128 + 80,
          endX: 598 - 56 - 16,
          endY: 664,
          width: 2
        }))
        .bar(new CBar({
          x: 120,
          y: 88 + 12,
          lineWidth: 2,
          height: 80,
          content: "1234567890",
          codeRotation: CCodeRotation.ROTATION_0,
          codeType: CCodeType.CODE128
        }))
        .text(new CText({
          x: 120 + 12,
          y: 88 + 20 + 76,
          content: "1234567890",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 12,
          y: 88 + 128 + 80 + 32,
          content: "收",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 12,
          y: 88 + 128 + 80 + 96,
          content: "件",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 12,
          y: 88 + 128 + 80 + 144 + 32,
          content: "发",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 12,
          y: 88 + 128 + 80 + 144 + 80,
          content: "件",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 144 + 128 + 16,
          content: "签收人/签收时间",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 430,
          y: 88 + 128 + 80 + 144 + 128 + 36,
          content: "月",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 490,
          y: 88 + 128 + 80 + 144 + 128 + 36,
          content: "日",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 24,
          content: "收姓名" + " " + "13777777777",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 24 + 32,
          content: "南京市浦口区威尼斯水城七街区七街区",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 144 + 24,
          content: "名字" + " " + "13777777777",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 144 + 24 + 32,
          content: "南京市浦口区威尼斯水城七街区七街区",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 598 - 56 - 5,
          y: 88 + 128 + 80 + 104,
          content: "派",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 598 - 56 - 5,
          y: 88 + 128 + 80 + 160,
          content: "件",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 598 - 56 - 5,
          y: 88 + 128 + 80 + 208,
          content: "联",
          font: CFont.TSS24
        }))
        .box(new CBox({
          topLeftX: 0,
          topLeftY: 1,
          bottomRightX: 598,
          bottomRightY: 968,
          lineWidth: 2
        }))
        .line(new CLine({
          startX: 0,
          startY: 696 + 80,
          endX: 598,
          endY: 696 + 80,
          width: 2
        }))
        .line(new CLine({
          startX: 0,
          startY: 696 + 80 + 136,
          endX: 598 - 56 - 16,
          endY: 696 + 80 + 136,
          width: 2
        }))
        .line(new CLine({
          startX: 52,
          startY: 80,
          endX: 52,
          endY: 696 + 80 + 136,
          width: 2
        }))
        .line(new CLine({
          startX: 598 - 56 - 16,
          startY: 80,
          endX: 598 - 56 - 16,
          endY: 968,
          width: 2
        }))
        .bar(new CBar({
          x: 320,
          y: 696 - 4,
          lineWidth: 2,
          height: 56,
          content: "1234567890",
          codeRotation: CCodeRotation.ROTATION_0,
          codeType: CCodeType.CODE128
        }))
        .text(new CText({
          x: 320 + 8,
          y: 696 + 54,
          content: "1234567890",
          font: CFont.TSS16
        }))
        .text(new CText({
          x: 12,
          y: 696 + 80 + 35,
          content: "发",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 12,
          y: 696 + 80 + 84,
          content: "件",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 52 + 20,
          y: 696 + 80 + 28,
          content: "名字" + " " + "13777777777",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 52 + 20,
          y: 696 + 80 + 28 + 32,
          content: "南京市浦口区威尼斯水城七街区七街区",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 598 - 56 - 5,
          y: 696 + 80 + 50,
          content: "客",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 598 - 56 - 5,
          y: 696 + 80 + 82,
          content: "户",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 598 - 56 - 5,
          y: 696 + 80 + 106,
          content: "联",
          font: CFont.TSS24
        }))
        .text(new CText({
          x: 12 + 8,
          y: 696 + 80 + 136 + 22 - 5,
          content: "物品：" + "几个快递" + " " + "12kg",
          font: CFont.TSS24
        }))
        .box(new CBox({
          topLeftX: 598 - 56 - 16 - 120,
          topLeftY: 696 + 80 + 136 + 11,
          bottomRightX: 598 - 56 - 16 - 16,
          bottomRightY: 968 - 11,
          lineWidth: 2
        }))
        .text(new CText({
          x: 598 - 56 - 16 - 120 + 17,
          y: 696 + 80 + 136 + 11 + 6,
          content: "已验视",
          font: CFont.TSS24
        }))
        .form(new CForm())
        .print();
    return cpcl.command().binary();
  } catch (e) {
    throw new Error("生成CPCL指令失败：" + e);
  }
}

function writeTsplModel() {
  try {
    const lifecycle = new Lifecycle(new FakeConnectedDevice());
    const tspl = TSPL.generic(lifecycle)
        .page(new TPage({
          width: 76,
          height: 130
        }))
        .box(new TBox({
          startX: 0,
          startY: 1,
          endX: 598,
          endY: 664,
          width: 2
        }))
        .line(new TLine({
          startX: 0,
          startY: 88,
          endX: 598,
          endY: 88,
          width: 2
        }))
        .line(new TLine({
          startX: 0,
          startY: 88 + 128,
          endX: 598,
          endY: 88 + 128,
          width: 2
        }))
        .line(new TLine({
          startX: 0,
          startY: 88 + 128 + 80,
          endX: 598,
          endY: 88 + 128 + 80,
          width: 2
        }))
        .line(new TLine({
          startX: 0,
          startY: 88 + 128 + 80 + 144,
          endX: 598 - 56 - 16,
          endY: 88 + 128 + 80 + 144,
          width: 2
        }))
        .line(new TLine({
          startX: 0,
          startY: 88 + 128 + 80 + 144 + 128,
          endX: 598 - 56 - 16,
          endY: 88 + 128 + 80 + 144 + 128,
          width: 2
        }))
        .line(new TLine({
          startX: 52,
          startY: 88 + 128 + 80,
          endX: 52,
          endY: 88 + 128 + 80 + 144 + 128,
          width: 2
        }))
        .line(new TLine({
          startX: 598 - 56 - 16,
          startY: 88 + 128 + 80,
          endX: 598 - 56 - 16,
          endY: 664,
          width: 2
        }))
        .barcode(new TBarCode({
          x: 120,
          y: 88 + 12,
          cellWidth: 2,
          height: 80,
          content: "1234567890",
          rotation: TRotation.ROTATION_0,
          codeType: TCodeType.CODE_128
        }))
        .text(new TText({
          x: 120 + 12,
          y: 88 + 20 + 76,
          content: "1234567890",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 12,
          y: 88 + 128 + 80 + 32,
          content: "收",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 12,
          y: 88 + 128 + 80 + 96,
          content: "件",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 12,
          y: 88 + 128 + 80 + 144 + 32,
          content: "发",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 12,
          y: 88 + 128 + 80 + 144 + 80,
          content: "件",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 144 + 128 + 16,
          content: "签收人/签收时间",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 430,
          y: 88 + 128 + 80 + 144 + 128 + 36,
          content: "月",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 490,
          y: 88 + 128 + 80 + 144 + 128 + 36,
          content: "日",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 24,
          content: "收姓名" + " " + "13777777777",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 24 + 32,
          content: "南京市浦口区威尼斯水城七街区七街区",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 144 + 24,
          content: "名字" + " " + "13777777777",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 52 + 20,
          y: 88 + 128 + 80 + 144 + 24 + 32,
          content: "南京市浦口区威尼斯水城七街区七街区",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 598 - 56 - 5,
          y: 88 + 128 + 80 + 104,
          content: "派",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 598 - 56 - 5,
          y: 88 + 128 + 80 + 160,
          content: "件",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 598 - 56 - 5,
          y: 88 + 128 + 80 + 208,
          content: "联",
          font: TFont.TSS24
        }))
        .box(new TBox({
          startX: 0,
          startY: 1,
          endX: 598,
          endY: 968,
          width: 2
        }))
        .line(new TLine({
          startX: 0,
          startY: 696 + 80,
          endX: 598,
          endY: 696 + 80,
          width: 2
        }))
        .line(new TLine({
          startX: 0,
          startY: 696 + 80 + 136,
          endX: 598 - 56 - 16,
          endY: 696 + 80 + 136,
          width: 2
        }))
        .line(new TLine({
          startX: 52,
          startY: 80,
          endX: 52,
          endY: 696 + 80 + 136,
          width: 2
        }))
        .line(new TLine({
          startX: 598 - 56 - 16,
          startY: 80,
          endX: 598 - 56 - 16,
          endY: 968,
          width: 2
        }))
        .barcode(new TBarCode({
          x: 320,
          y: 696 - 4,
          cellWidth: 2,
          height: 56,
          content: "1234567890",
          rotation: TRotation.ROTATION_0,
          codeType: TCodeType.CODE_128
        }))
        .text(new TText({
          x: 320 + 8,
          y: 696 + 54,
          content: "1234567890",
          font: TFont.TSS16
        }))
        .text(new TText({
          x: 12,
          y: 696 + 80 + 35,
          content: "发",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 12,
          y: 696 + 80 + 84,
          content: "件",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 52 + 20,
          y: 696 + 80 + 28,
          content: "名字" + " " + "13777777777",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 52 + 20,
          y: 696 + 80 + 28 + 32,
          content: "南京市浦口区威尼斯水城七街区七街区",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 598 - 56 - 5,
          y: 696 + 80 + 50,
          content: "客",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 598 - 56 - 5,
          y: 696 + 80 + 82,
          content: "户",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 598 - 56 - 5,
          y: 696 + 80 + 106,
          content: "联",
          font: TFont.TSS24
        }))
        .text(new TText({
          x: 12 + 8,
          y: 696 + 80 + 136 + 22 - 5,
          content: "物品：" + "几个快递" + " " + "12kg",
          font: TFont.TSS24
        }))
        .box(new TBox({
          startX: 598 - 56 - 16 - 120,
          startY: 696 + 80 + 136 + 11,
          endX: 598 - 56 - 16 - 16,
          endY: 968 - 11,
          width: 2
        }))
        .text(new TText({
          x: 598 - 56 - 16 - 120 + 17,
          y: 696 + 80 + 136 + 11 + 6,
          content: "已验视",
          font: TFont.TSS24
        }))
        .print();
    return tspl.command().binary();
  } catch (e) {
    throw new Error("生成TSPL指令失败：" + e);
  }
}

function createOffScreenCanvas(image) {
  const offscreenCanvas = document.createElement("canvas");
  const offscreenContext = offscreenCanvas.getContext("2d");
  // 这里可以是动态宽高
  offscreenCanvas.width = 608;
  offscreenCanvas.height = 1040;
  offscreenContext.drawImage(
      image,
      0,
      0,
      offscreenCanvas.width,
      offscreenCanvas.height
  );
  return offscreenCanvas;
}

async function imagePayload(mode) {
  // 创建一个图片
  const image = new Image();
  // 等待图片加载
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error("图片加载失败"));
    image.src = labelUrl;
  });
  const canvas = createOffScreenCanvas(image);
  const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
  if (mode == "tspl") {
    const lifecycle = new Lifecycle(new FakeConnectedDevice());
    const tspl = TSPL.generic(lifecycle)
        .page(new TPage({
          width: 76,
          height: 130
        }))
        .gap(true)
        .image(
            new TImage({
              x: 0,
              y: 0,
              compress: true,
              image: pixels
            })
        )
        .print();

    return tspl.command().binary();
  } else if (mode == "cpcl") {
    const lifecycle = new Lifecycle(new FakeConnectedDevice());
    const cpcl = CPCL.generic(lifecycle)
        .page(new CPage({
          width: 608,
          height: 1040
        }))
        .image(
            new CImage({
              x: 0,
              y: 0,
              compress: true,
              image: pixels
            })
        )
        .print();
    return cpcl.command().binary();
  } else {
    const lifecycle = new Lifecycle(new FakeConnectedDevice());
    const esc = ESC.generic(lifecycle)
        .enable()
        .wakeup()
        .image(
            new EImage({
              image: pixels,
              compress: true,
            })
        )
        .lineDot(40)
        .stopJob();
    return esc.command().binary();
  }
}

</script>

<template>
  <v-dialog v-model="dialog" :scrim="false" persistent width="auto">
    <v-card color="primary">
      <v-card-text>
        正在连接
        <v-progress-linear
            indeterminate
            color="white"
            class="mb-0"
        ></v-progress-linear>
      </v-card-text>
    </v-card>
  </v-dialog>
  <view>指令选择：</view>
  <label v-for="item in items" :key="item.type">
    <input type="radio" :value="item.type" v-model="cmd"/>
    <span>{{ item.type }}</span>
  </label>

  <button @click="discovery" :disabled="dialog || !!channel" class="button">开始搜索</button>
  <button @click="closeBluetooth" :disabled="!channel" class="button">断开连接</button>
  <button @click="writeModel" :disabled="!channel || printing || cmd === 'esc'" class="button">打印76*130模版</button>
  <button @click="printJob(imagePayload)" :disabled="!channel || printing" class="button">打印图片</button>
</template>
