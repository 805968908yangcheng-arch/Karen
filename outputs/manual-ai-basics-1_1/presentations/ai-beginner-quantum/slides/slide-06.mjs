import { C, asset, bg, card, footer, panel, title, txt } from "./theme.mjs";

export async function slide06(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "神经元：一个“小小打分器”", "它接收很多线索，按重要程度加起来，输出一个分数。");
  await ctx.addImage(slide, { path: asset(ctx, "neuron-scoring.png"), x: 60, y: 142, w: 690, h: 440, fit: "cover" });
  ctx.addShape(slide, { x: 60, y: 142, w: 690, h: 440, fill: "#05081640" });
  panel(slide, ctx, 790, 150, 395, 445, { fill: "#111936EE", stroke: C.purple });
  txt(slide, ctx, "先记住这个公式", 830, 190, 260, 30, { size: 23, bold: true, color: C.cyan2 });
  card(slide, ctx, "输入特征 × 权重\n+ 偏置\n= 输出", 828, 242, 310, 135, { stroke: C.gold, fill: "#261449EE", size: 26 });
  txt(slide, ctx, "特征：看到的信息\n权重：这个信息多重要\n偏置：默认起点/判断门槛\n输出：最后得到的分数", 830, 420, 310, 126, { size: 20, color: C.white });
  footer(slide, ctx, 6);
  return slide;
}
