import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import assert from "node:assert/strict";

const root = path.resolve(import.meta.dirname, "..");

test("site 1.1 exposes extensible AI PM growth data", async () => {
  const { growthPortfolio } = await import(path.join(root, "data.mjs"));

  assert.equal(growthPortfolio.version, "1.1");
  assert.match(growthPortfolio.name, /学习进度网站 1\.1/);
  assert.match(growthPortfolio.positioning, /AI 产品经理成长档案/);
  assert.ok(growthPortfolio.learningTracks.length >= 6);
  assert.ok(growthPortfolio.knowledgeCards.length >= 6);
  assert.ok(growthPortfolio.knowledgeCards.every((card) => card.quality && card.pmValue && card.status));
  assert.ok(growthPortfolio.capabilityMap.every((item) => item.evidence && item.nextAction));
  assert.ok(growthPortfolio.futureSlots.some((slot) => slot.title.includes("RAG")));
  assert.ok(growthPortfolio.futureSlots.some((slot) => slot.title.includes("Agent")));
});

test("page shell is built for growth portfolio sections", async () => {
  const html = await readFile(path.join(root, "index.html"), "utf8");

  assert.match(html, /学习进度网站 1\.1/);
  for (const id of [
    "tracks",
    "quality-knowledge",
    "capabilities",
    "evidence",
    "future-slots",
  ]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test("all public assets referenced by data exist", async () => {
  const { growthPortfolio } = await import(path.join(root, "data.mjs"));
  const assets = [
    growthPortfolio.heroImage,
    growthPortfolio.evidencePreview,
    ...growthPortfolio.evidenceAssets.map((asset) => asset.file),
    ...growthPortfolio.sourceMaterials.map((source) => source.file),
  ];

  for (const asset of assets) {
    assert.ok(existsSync(path.join(root, asset)), `missing asset: ${asset}`);
  }
});
