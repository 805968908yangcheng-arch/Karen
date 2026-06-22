import { C, asset, bg, card, chip, footer, panel, title, txt } from "./theme.mjs";

export async function slide04(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "现实世界：很多问题的规则写不完", "猫狗识别、语气判断、设备异常，都不是一条公式能解决。");
  await ctx.addImage(slide, { path: asset(ctx, "hero-learning.png"), x: 670, y: 160, w: 500, h: 365, fit: "cover" });
  ctx.addShape(slide, { x: 670, y: 160, w: 500, h: 365, fill: "#070B2299" });
  panel(slide, ctx, 80, 160, 560, 430, { fill: "#111936EE", stroke: C.purple });
  txt(slide, ctx, "为什么难？", 118, 205, 260, 32, { size: 28, bold: true, color: C.white });
  txt(slide, ctx, "因为判断常常来自很多模糊线索的组合：", 118, 255, 440, 30, { size: 20, color: C.muted });
  chip(slide, ctx, "耳朵", 120, 320, 105, 40, C.cyan);
  chip(slide, ctx, "叫声", 250, 320, 105, 40, C.gold);
  chip(slide, ctx, "脸型", 380, 320, 105, 40, C.green);
  chip(slide, ctx, "毛发", 120, 382, 105, 40, C.purple);
  chip(slide, ctx, "体型", 250, 382, 105, 40, C.magenta);
  chip(slide, ctx, "动作", 380, 382, 105, 40, C.cyan2);
  card(slide, ctx, "人写规则写不完\n所以让机器从例子里学", 118, 475, 420, 78, { fill: "#231349EE", stroke: C.magenta, size: 22 });
  txt(slide, ctx, "这一步，就是机器学习出现的原因。", 720, 565, 430, 32, { size: 24, bold: true, color: C.cyan2 });
  footer(slide, ctx, 4);
  return slide;
}
