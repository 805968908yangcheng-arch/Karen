import { C, bg, card, footer, title, txt } from "./theme.mjs";

export async function slide12(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "三种常见学习方式", "三种方式不是固定顺序，而是三种不同的训练方法。");
  card(slide, ctx, "监督学习", 95, 185, 330, 80, { stroke: C.cyan, size: 28 });
  card(slide, ctx, "老师给标准答案\n这张是猫，那张是狗", 115, 315, 290, 130, { stroke: C.cyan, fill: "#0F2346EE", size: 22 });
  txt(slide, ctx, "像老师拿卡片教学生", 130, 492, 260, 30, { size: 20, color: C.muted, align: "center" });
  card(slide, ctx, "无监督学习", 465, 185, 330, 80, { stroke: C.green, size: 28 });
  card(slide, ctx, "不给答案\n自己把相似的分堆", 485, 315, 290, 130, { stroke: C.green, fill: "#103543EE", size: 22 });
  txt(slide, ctx, "像自己整理玩具", 500, 492, 260, 30, { size: 20, color: C.muted, align: "center" });
  card(slide, ctx, "强化学习", 835, 185, 330, 80, { stroke: C.gold, size: 28 });
  card(slide, ctx, "不给标准答案\n只给奖励或惩罚", 855, 315, 290, 130, { stroke: C.gold, fill: "#2D2441EE", size: 22 });
  txt(slide, ctx, "像走迷宫，走对加分", 870, 492, 260, 30, { size: 20, color: C.muted, align: "center" });
  txt(slide, ctx, "一句话：监督看答案，无监督找结构，强化靠奖惩。", 220, 600, 850, 38, { size: 28, bold: true, color: C.cyan2, align: "center" });
  footer(slide, ctx, 12);
  return slide;
}
