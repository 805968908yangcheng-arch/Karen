import { C, asset, bg, card, footer, panel, title, txt } from "./theme.mjs";

export async function slide05(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "机器学习：不写死规则，而是让机器自己找规律", "给机器很多例子，它总结规律，再判断没见过的新东西。");
  await ctx.addImage(slide, { path: asset(ctx, "hero-learning.png"), x: 80, y: 155, w: 560, h: 400, fit: "cover" });
  ctx.addShape(slide, { x: 80, y: 155, w: 560, h: 400, fill: "#060A1880" });
  panel(slide, ctx, 700, 165, 470, 400, { fill: "#111936EE", stroke: C.cyan });
  card(slide, ctx, "很多例子", 760, 220, 330, 64, { stroke: C.cyan, size: 24 });
  card(slide, ctx, "总结规律", 760, 330, 330, 64, { stroke: C.purple, size: 24 });
  card(slide, ctx, "判断新东西", 760, 440, 330, 64, { stroke: C.gold, size: 24 });
  txt(slide, ctx, "例子：看过很多猫狗图片后，遇到新图片，就能判断更像猫还是狗。", 120, 590, 970, 42, { size: 26, bold: true, color: C.white });
  footer(slide, ctx, 5);
  return slide;
}
