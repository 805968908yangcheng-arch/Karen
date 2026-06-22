import { C, arrow, bg, card, footer, panel, title, txt } from "./theme.mjs";

export async function slide09(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "把公式放回完整流程", "神经元不是直接知道答案，而是一步步算出分数。");
  panel(slide, ctx, 70, 170, 1140, 390, { fill: "#101934EE", stroke: C.purple });
  card(slide, ctx, "动物照片", 115, 310, 150, 70, { stroke: C.cyan });
  arrow(slide, ctx, 285, 345, 340, 345);
  card(slide, ctx, "提取特征\n耳朵/毛发/叫声", 355, 290, 200, 110, { stroke: C.cyan });
  arrow(slide, ctx, 575, 345, 630, 345);
  card(slide, ctx, "每个特征\n乘以权重", 645, 290, 200, 110, { stroke: C.gold, fill: "#221746EE" });
  arrow(slide, ctx, 865, 345, 920, 345);
  card(slide, ctx, "加上偏置\n判断起点", 935, 290, 190, 110, { stroke: C.magenta, fill: "#21143CEE" });
  txt(slide, ctx, "输出：像狗的分数", 455, 462, 420, 38, { size: 30, bold: true, color: C.green, align: "center" });
  txt(slide, ctx, "不要误解：不是“参数 × 权重”。是“输入特征 × 权重”。权重和偏置本身，才是模型要学习的参数。", 105, 606, 1060, 42, { size: 23, bold: true, color: C.cyan2 });
  footer(slide, ctx, 9);
  return slide;
}
