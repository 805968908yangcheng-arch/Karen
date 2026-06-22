import { C, asset, bg, card, footer, panel, title, txt } from "./theme.mjs";

export async function slide08(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "偏置：不是线索，而是“判断起点”", "同样的证据，因为默认起点不同，结果可能不一样。");
  await ctx.addImage(slide, { path: asset(ctx, "bias-baseline.png"), x: 60, y: 145, w: 655, h: 420, fit: "cover" });
  ctx.addShape(slide, { x: 60, y: 145, w: 655, h: 420, fill: "#05081633" });
  panel(slide, ctx, 760, 155, 430, 440, { fill: "#111936EE", stroke: C.cyan });
  card(slide, ctx, "偏置 = 基础分", 800, 205, 350, 70, { stroke: C.gold, fill: "#261449EE", size: 25 });
  txt(slide, ctx, "考试例子：\n两个孩子都学习 5 小时，但基础不同，预测成绩可能不同。", 805, 300, 345, 86, { size: 20, color: C.white });
  card(slide, ctx, "偏置 = 默认倾向", 800, 420, 350, 70, { stroke: C.magenta, fill: "#21143CEE", size: 25 });
  txt(slide, ctx, "动物例子：\n如果小朋友平时见到的大多是狗，他看到毛茸茸四条腿动物时更容易先猜狗。", 805, 512, 345, 86, { size: 19, color: C.white });
  footer(slide, ctx, 8);
  return slide;
}
