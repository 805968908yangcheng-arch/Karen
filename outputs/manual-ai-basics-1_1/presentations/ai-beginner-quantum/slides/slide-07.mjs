import { C, bg, chip, footer, panel, title, txt } from "./theme.mjs";

function bar(slide, ctx, label, score, weight, x, y, color) {
  txt(slide, ctx, label, x, y, 170, 24, { size: 17, bold: true });
  ctx.addShape(slide, { x: x + 190, y: y + 4, w: 270, h: 18, geometry: "roundRect", fill: "#FFFFFF18", line: ctx.line("#FFFFFF00", 0) });
  ctx.addShape(slide, { x: x + 190, y: y + 4, w: Math.max(10, Math.abs(weight) * 32), h: 18, geometry: "roundRect", fill: color, line: ctx.line("#FFFFFF00", 0) });
  txt(slide, ctx, `有没有：${score}   权重：${weight}`, x + 480, y - 2, 210, 26, { size: 15, color: C.muted });
}

export async function slide07(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "权重：每个线索的重要程度不一样", "判断“是不是狗”时，不同线索贡献不同分数。");
  panel(slide, ctx, 80, 155, 1120, 470, { fill: "#111936EE", stroke: C.purple });
  txt(slide, ctx, "假设：有这个特征记 1，没有记 0", 120, 196, 500, 28, { size: 21, color: C.cyan2, bold: true });
  bar(slide, ctx, "四条腿", 1, 2, 120, 260, C.cyan);
  bar(slide, ctx, "长毛", 1, 1, 120, 320, C.cyan);
  bar(slide, ctx, "汪汪叫", 1, 6, 120, 380, C.gold);
  bar(slide, ctx, "体型较大", 1, 2, 120, 440, C.cyan);
  bar(slide, ctx, "喵喵叫", 0, -6, 120, 500, C.red);
  chip(slide, ctx, "总分 = 2 + 1 + 6 + 2 + 0 = 11", 720, 265, 360, 52, C.gold);
  txt(slide, ctx, "“汪汪叫”很关键，所以权重大。\n“喵喵叫”会让它不像狗，所以可以是负权重。", 725, 350, 365, 96, { size: 21, color: C.white });
  txt(slide, ctx, "权重不是玄学，就是每个线索对判断结果的影响力。", 725, 515, 380, 60, { size: 23, bold: true, color: C.green });
  footer(slide, ctx, 7);
  return slide;
}
