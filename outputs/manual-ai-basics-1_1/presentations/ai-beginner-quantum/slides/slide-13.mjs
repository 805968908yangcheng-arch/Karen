import { C, asset, bg, card, footer, title, txt } from "./theme.mjs";

export async function slide13(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "大模型：特别大的神经网络", "参数更多、数据更多，所以能处理更广泛的任务。");
  await ctx.addImage(slide, { path: asset(ctx, "concept-hierarchy.png"), x: 65, y: 145, w: 570, h: 430, fit: "cover" });
  ctx.addShape(slide, { x: 65, y: 145, w: 570, h: 430, fill: "#05081633" });
  card(slide, ctx, "人工智能 AI", 720, 170, 320, 56, { stroke: C.cyan, size: 22 });
  card(slide, ctx, "机器学习：从数据里学规律", 760, 250, 380, 56, { stroke: C.green, size: 20 });
  card(slide, ctx, "深度学习：用多层神经网络学", 800, 330, 410, 56, { stroke: C.purple, size: 20 });
  card(slide, ctx, "神经网络：很多神经元连起来", 760, 410, 390, 56, { stroke: C.gold, size: 20 });
  card(slide, ctx, "大模型：特别大的神经网络", 720, 490, 380, 56, { stroke: C.magenta, size: 20 });
  txt(slide, ctx, "它不是简单查数据库，而是根据上下文和学到的语言规律生成回答。", 690, 602, 500, 44, { size: 22, bold: true, color: C.cyan2 });
  footer(slide, ctx, 13);
  return slide;
}
