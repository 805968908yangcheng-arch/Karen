import { C, asset, arrow, bg, card, footer, title, txt } from "./theme.mjs";

export async function slide11(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "训练：像教小孩一样，反复纠错", "模型一开始会乱猜，训练让它越来越准。");
  await ctx.addImage(slide, { path: asset(ctx, "training-child.png"), x: 55, y: 145, w: 645, h: 435, fit: "cover" });
  ctx.addShape(slide, { x: 55, y: 145, w: 645, h: 435, fill: "#05081633" });
  card(slide, ctx, "1\n先猜答案", 760, 178, 170, 78, { stroke: C.cyan, size: 21 });
  arrow(slide, ctx, 945, 217, 990, 217);
  card(slide, ctx, "2\n看错多少", 1000, 178, 170, 78, { stroke: C.gold, size: 21 });
  card(slide, ctx, "3\n调整参数", 760, 335, 170, 78, { stroke: C.magenta, size: 21 });
  arrow(slide, ctx, 945, 374, 990, 374);
  card(slide, ctx, "4\n再试一次", 1000, 335, 170, 78, { stroke: C.green, size: 21 });
  txt(slide, ctx, "前向传播 = 先做题\n损失 = 看错多少\n反向传播 = 分析错因\n参数更新 = 改学习方法", 770, 485, 400, 115, { size: 21, color: C.white });
  footer(slide, ctx, 11);
  return slide;
}
