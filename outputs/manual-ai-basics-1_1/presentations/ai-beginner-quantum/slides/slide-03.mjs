import { C, arrow, bg, card, chip, footer, panel, title, txt } from "./theme.mjs";

export async function slide03(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "传统程序：规则清楚时，机器照着公式算", "人先写好规则，机器负责快速、准确地执行。");
  panel(slide, ctx, 90, 175, 1090, 325, { fill: "#101934EE", stroke: "#6F5BFF99" });
  card(slide, ctx, "明确输入", 150, 275, 190, 86, { stroke: C.cyan });
  arrow(slide, ctx, 360, 318, 455, 318);
  card(slide, ctx, "写好的公式", 470, 255, 230, 126, { stroke: C.gold, fill: "#241B3DEE" });
  arrow(slide, ctx, 720, 318, 815, 318);
  card(slide, ctx, "明确输出", 830, 275, 190, 86, { stroke: C.cyan });
  txt(slide, ctx, "举例：底薪 5000 + 卖出数量 × 500 = 月薪", 150, 430, 780, 34, { size: 25, bold: true, color: C.white });
  chip(slide, ctx, "输入：卖了 10 台", 150, 535, 210, 40, C.cyan);
  chip(slide, ctx, "公式：5000 + 10×500", 390, 535, 270, 40, C.gold);
  chip(slide, ctx, "结果：月薪 1W", 690, 535, 220, 40, C.green);
  txt(slide, ctx, "结论：规则清楚的问题，传统程序非常好用。", 100, 625, 760, 30, { size: 24, bold: true, color: C.cyan2 });
  footer(slide, ctx, 3);
  return slide;
}
