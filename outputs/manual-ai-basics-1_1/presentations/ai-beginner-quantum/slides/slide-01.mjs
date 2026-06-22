import { C, asset, txt } from "./theme.mjs";

export async function slide01(presentation, ctx) {
  const slide = presentation.slides.add();
  await ctx.addImage(slide, { path: asset(ctx, "hero-learning.png"), x: 0, y: 0, w: ctx.W, h: ctx.H, fit: "cover" });
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: "#05081699" });
  ctx.addShape(slide, { x: 0, y: 0, w: 700, h: ctx.H, fill: "#070B22D9" });
  txt(slide, ctx, "AI 是怎么\n学会东西的？", 72, 92, 560, 150, { size: 49, bold: true, color: C.white });
  txt(slide, ctx, "讲给 AI 小白、普通人和小学生也能听懂", 78, 270, 560, 34, { size: 22, color: C.cyan2 });
  txt(slide, ctx, "核心记忆：AI 不是魔法，它是从很多例子里学规律，再用规律帮我们判断、生成和执行任务。", 80, 430, 520, 92, { size: 24, bold: true, color: C.white });
  ctx.addShape(slide, { x: 80, y: 535, w: 355, h: 2, fill: C.cyan });
  txt(slide, ctx, "AI 小白认知课件 1.1", 82, 562, 360, 28, { size: 18, color: C.muted });
  return slide;
}
