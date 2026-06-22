import { C, bg, card, chip, footer, title, txt } from "./theme.mjs";

export async function slide14(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "一张图回顾：AI 是怎么来的", "从“人写规则”到“机器学规律”，再到今天的大模型应用。");
  const nodes = [
    ["传统规则", 90, 250, C.cyan],
    ["规则写不完", 250, 365, C.gold],
    ["机器学习", 430, 250, C.green],
    ["神经元", 600, 365, C.purple],
    ["神经网络", 760, 250, C.cyan2],
    ["训练", 920, 365, C.magenta],
    ["大模型", 1060, 250, C.gold],
  ];
  for (let i = 0; i < nodes.length - 1; i += 1) {
    const [, x1, y1] = nodes[i];
    const [, x2, y2] = nodes[i + 1];
    ctx.addShape(slide, { x: x1 + 92, y: y1 + 35, w: x2 - x1 - 82, h: 3, fill: "#BCEEFF88", line: ctx.line("#00000000", 0) });
  }
  nodes.forEach(([label, x, y, color]) => {
    card(slide, ctx, label, x, y, 130, 68, { stroke: color, size: 18 });
  });
  txt(slide, ctx, "最终定义", 120, 500, 150, 28, { size: 22, bold: true, color: C.cyan2 });
  txt(slide, ctx, "AI 是一个会从大量例子里学规律，并帮助我们判断、生成、回答和执行任务的工具。", 96, 540, 1120, 44, { size: 27, bold: true, color: C.white });
  chip(slide, ctx, "会犯错，所以要验证", 220, 625, 220, 38, C.magenta);
  chip(slide, ctx, "能提效，不是万能", 475, 625, 220, 38, C.gold);
  chip(slide, ctx, "人仍然负责判断", 730, 625, 220, 38, C.green);
  footer(slide, ctx, 14);
  return slide;
}
