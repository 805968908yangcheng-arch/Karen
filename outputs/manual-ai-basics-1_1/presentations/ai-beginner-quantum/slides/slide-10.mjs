import { C, bg, card, footer, glowNode, title, txt } from "./theme.mjs";

function line(slide, ctx, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.sqrt(dx * dx + dy * dy);
  const shape = ctx.addShape(slide, { x: a[0], y: a[1], w: len, h: 3, fill: C.cyan2, line: ctx.line("#00000000", 0) });
  shape.rotation = Math.atan2(dy, dx) * 180 / Math.PI;
}

export async function slide10(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "很多神经元连起来，就是神经网络", "前面看简单线索，后面组合成复杂判断。");
  card(slide, ctx, "输入\n图片 / 文字 / 数据", 90, 318, 170, 92, { stroke: C.cyan });
  const xs = [390, 575, 760];
  const ys = [[250, 350, 450], [220, 315, 410, 505], [280, 390, 500]];
  txt(slide, ctx, "第一层", 352, 168, 110, 24, { size: 18, bold: true, color: C.muted, align: "center" });
  txt(slide, ctx, "第二层", 535, 168, 110, 24, { size: 18, bold: true, color: C.muted, align: "center" });
  txt(slide, ctx, "第三层", 720, 168, 110, 24, { size: 18, bold: true, color: C.muted, align: "center" });
  ys[0].forEach((y) => glowNode(slide, ctx, xs[0], y, 22, C.cyan));
  ys[1].forEach((y) => glowNode(slide, ctx, xs[1], y, 22, C.purple));
  ys[2].forEach((y) => glowNode(slide, ctx, xs[2], y, 22, C.green));
  line(slide, ctx, [270, 365], [360, 365]);
  [[390,250],[390,350],[390,450]].forEach((a, i) => line(slide, ctx, a, [575, ys[1][i+1]]));
  [[575,220],[575,315],[575,410],[575,505]].forEach((a, i) => line(slide, ctx, a, [760, ys[2][Math.min(2, i)]]));
  line(slide, ctx, [785, 390], [930, 390]);
  card(slide, ctx, "输出\n猫 / 狗 / 回答", 940, 338, 180, 92, { stroke: C.gold });
  txt(slide, ctx, "神经网络本质：学习“输入和输出之间的复杂对应关系”。", 130, 610, 980, 36, { size: 28, bold: true, color: C.cyan2, align: "center" });
  footer(slide, ctx, 10);
  return slide;
}
