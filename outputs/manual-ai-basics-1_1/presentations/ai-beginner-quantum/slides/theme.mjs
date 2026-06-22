export const C = {
  bg0: "#070B22",
  bg1: "#0D1238",
  bg2: "#1A0F43",
  panel: "#121A3AE6",
  panel2: "#10172FEF",
  stroke: "#6F5BFF",
  cyan: "#13D9FF",
  cyan2: "#8AF6FF",
  purple: "#8B5CF6",
  magenta: "#FF5DA2",
  gold: "#FFB84D",
  green: "#65F0B3",
  red: "#FF6B8A",
  white: "#F8FAFF",
  muted: "#AAB4D5",
  ink: "#0B1025",
};

export const asset = (ctx, name) => `${ctx.workspaceDir}/assets/${name}`;

export function bg(slide, ctx) {
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: C.bg0 });
  ctx.addShape(slide, { x: -180, y: 420, w: 760, h: 760, geometry: "ellipse", fill: "#6028FF33" });
  ctx.addShape(slide, { x: 930, y: -260, w: 760, h: 760, geometry: "ellipse", fill: "#09D5FF24" });
  for (let x = 0; x <= ctx.W; x += 48) {
    ctx.addShape(slide, { x, y: 0, w: 1, h: ctx.H, fill: "#25C7FF18" });
  }
  for (let y = 0; y <= ctx.H; y += 48) {
    ctx.addShape(slide, { x: 0, y, w: ctx.W, h: 1, fill: "#8B5CF618" });
  }
}

export function title(slide, ctx, t, sub = "") {
  ctx.addText(slide, {
    text: t,
    x: 62,
    y: 38,
    w: 980,
    h: 50,
    fontSize: 33,
    bold: true,
    color: C.white,
    typeface: "Microsoft YaHei",
    insets: { left: 0, right: 0, top: 0, bottom: 0 },
  });
  if (sub) {
    ctx.addText(slide, {
      text: sub,
      x: 64,
      y: 88,
      w: 980,
      h: 30,
      fontSize: 15,
      color: C.muted,
      typeface: "Microsoft YaHei",
      insets: { left: 0, right: 0, top: 0, bottom: 0 },
    });
  }
}

export function panel(slide, ctx, x, y, w, h, opts = {}) {
  ctx.addShape(slide, {
    x: x + 10,
    y: y + 12,
    w,
    h,
    geometry: "roundRect",
    fill: "#00000055",
    line: ctx.line("#00000000", 0),
  });
  return ctx.addShape(slide, {
    x,
    y,
    w,
    h,
    geometry: "roundRect",
    fill: opts.fill ?? C.panel,
    line: ctx.line(opts.stroke ?? "#6F5BFF88", opts.strokeWidth ?? 1.5),
  });
}

export function txt(slide, ctx, text, x, y, w, h, opts = {}) {
  return ctx.addText(slide, {
    text,
    x,
    y,
    w,
    h,
    fontSize: opts.size ?? 18,
    bold: opts.bold ?? false,
    color: opts.color ?? C.white,
    align: opts.align ?? "left",
    valign: opts.valign ?? "top",
    typeface: "Microsoft YaHei",
    insets: opts.insets ?? { left: 0, right: 0, top: 0, bottom: 0 },
    fill: opts.fill ?? "#00000000",
    line: ctx.line("#00000000", 0),
  });
}

export function card(slide, ctx, text, x, y, w, h, opts = {}) {
  panel(slide, ctx, x, y, w, h, {
    fill: opts.fill ?? "#121C3DEE",
    stroke: opts.stroke ?? "#22D8FF88",
    strokeWidth: opts.strokeWidth ?? 1.2,
  });
  return txt(slide, ctx, text, x, y, w, h, {
    size: opts.size ?? 18,
    bold: opts.bold ?? true,
    color: opts.color ?? C.white,
    align: opts.align ?? "center",
    valign: "mid",
    insets: opts.insets ?? { left: 14, right: 14, top: 10, bottom: 10 },
  });
}

export function chip(slide, ctx, text, x, y, w, h, color = C.cyan) {
  ctx.addShape(slide, { x, y, w, h, geometry: "roundRect", fill: `${color}22`, line: ctx.line(`${color}AA`, 1.2) });
  return txt(slide, ctx, text, x, y, w, h, {
    size: 14,
    bold: true,
    color,
    align: "center",
    valign: "mid",
    insets: { left: 8, right: 8, top: 5, bottom: 5 },
  });
}

export function arrow(slide, ctx, x1, y1, x2, y2, color = C.cyan2) {
  const w = Math.max(1, x2 - x1 - 16);
  ctx.addShape(slide, { x: x1, y: y1 - 2, w, h: 4, fill: color, line: ctx.line("#00000000", 0) });
  const head = ctx.addShape(slide, { x: x2 - 18, y: y2 - 9, w: 20, h: 18, geometry: "triangle", fill: color, line: ctx.line("#00000000", 0) });
  head.rotation = 90;
}

export function footer(slide, ctx, n) {
  txt(slide, ctx, `AI 小白认知课件 1.1  /  ${String(n).padStart(2, "0")}`, 1040, 682, 210, 18, {
    size: 10,
    color: "#7E89B8",
    align: "right",
  });
}

export function glowNode(slide, ctx, x, y, r = 18, color = C.cyan) {
  ctx.addShape(slide, { x: x - r * 1.8, y: y - r * 1.8, w: r * 3.6, h: r * 3.6, geometry: "ellipse", fill: `${color}22` });
  ctx.addShape(slide, { x: x - r, y: y - r, w: r * 2, h: r * 2, geometry: "ellipse", fill: color, line: ctx.line("#FFFFFFAA", 1.4) });
}
