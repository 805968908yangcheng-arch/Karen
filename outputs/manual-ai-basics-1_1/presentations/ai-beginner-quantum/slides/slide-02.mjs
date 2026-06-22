import { C, bg, card, chip, footer, title, txt } from "./theme.mjs";

export async function slide02(presentation, ctx) {
  const slide = presentation.slides.add();
  bg(slide, ctx);
  title(slide, ctx, "先破除神秘感：AI 不是“会思考的人”", "它更像一个见过很多例子、会总结规律的工具。");
  card(slide, ctx, "判断\n这像猫还是狗？", 90, 205, 300, 170, { fill: "#151E44E8", stroke: C.cyan, size: 25 });
  card(slide, ctx, "生成\n写一段话 / 一张图", 490, 205, 300, 170, { fill: "#1D1748E8", stroke: C.purple, size: 25 });
  card(slide, ctx, "执行\n按步骤完成任务", 890, 205, 300, 170, { fill: "#241642E8", stroke: C.magenta, size: 25 });
  txt(slide, ctx, "普通人版理解", 96, 450, 210, 30, { size: 22, bold: true, color: C.cyan2 });
  txt(slide, ctx, "AI = 会从大量例子里学规律，并把这些规律用在新问题上的工具。", 96, 492, 1070, 46, { size: 31, bold: true, color: C.white });
  chip(slide, ctx, "不是魔法", 120, 585, 150, 38, C.gold);
  chip(slide, ctx, "不是万能", 295, 585, 150, 38, C.magenta);
  chip(slide, ctx, "需要人判断", 470, 585, 170, 38, C.green);
  footer(slide, ctx, 2);
  return slide;
}
