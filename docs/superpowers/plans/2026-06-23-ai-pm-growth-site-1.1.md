# AI PM Growth Site 1.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the existing learning-progress website into a versioned, extensible AI product manager growth portfolio.

**Architecture:** Create `learning-progress-site-1.1` as a clean static site, preserving 1.0 as a backup. Keep all expandable learning content in `data.mjs`; render sections from structured arrays so future AI PM topics can be appended without redesigning the page.

**Tech Stack:** Static HTML, CSS, JavaScript ES modules, Node built-in test runner, Playwright for rendered checks.

---

### Task 1: Data Model And Quality Gate

**Files:**
- Create: `learning-progress-site-1.1/tests/site-growth.test.mjs`
- Create: `learning-progress-site-1.1/data.mjs`

- [ ] **Step 1: Write the failing test**

```js
import test from "node:test";
import assert from "node:assert/strict";

test("site 1.1 exposes extensible AI PM growth data", async () => {
  const { growthPortfolio } = await import("../data.mjs");
  assert.equal(growthPortfolio.version, "1.1");
  assert.match(growthPortfolio.positioning, /AI 产品经理成长档案/);
  assert.ok(growthPortfolio.learningTracks.length >= 6);
  assert.ok(growthPortfolio.knowledgeCards.every((card) => card.quality && card.pmValue && card.status));
  assert.ok(growthPortfolio.futureSlots.some((slot) => slot.title.includes("RAG")));
  assert.ok(growthPortfolio.futureSlots.some((slot) => slot.title.includes("Agent")));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `/Users/karen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node --test learning-progress-site-1.1/tests/site-growth.test.mjs`

Expected: FAIL because `learning-progress-site-1.1/data.mjs` does not exist yet.

- [ ] **Step 3: Implement the data model**

Create `growthPortfolio` with version `1.1`, high-quality knowledge cards, learning tracks, PM capability mapping, evidence assets, and future learning slots.

- [ ] **Step 4: Run test to verify it passes**

Run the same Node test command.

Expected: PASS.

### Task 2: Page Rendering And Layout

**Files:**
- Create: `learning-progress-site-1.1/index.html`
- Create: `learning-progress-site-1.1/app.mjs`
- Create: `learning-progress-site-1.1/styles.css`
- Copy assets/docs from `learning-progress-site-1.0`

- [ ] **Step 1: Add rendered-page expectations**

Extend the test to assert `index.html` includes `学习进度网站 1.1`, shell containers for growth tracks, quality knowledge, PM capabilities, evidence, and future learning.

- [ ] **Step 2: Run test to verify it fails**

Expected: FAIL because page shell is missing.

- [ ] **Step 3: Implement static rendering**

Render a compact dashboard-style portfolio: hero, current stage, quality knowledge cards, AI PM capability map, evidence drawer, and future slots.

- [ ] **Step 4: Run tests**

Expected: PASS.

### Task 3: Verification And Deployment Package

**Files:**
- Create: `learning-progress-site-1.1/netlify.toml`
- Generate: `learning-progress-site-1.1/qa/*.png`

- [ ] **Step 1: Run content tests**

Run: `/Users/karen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node --test learning-progress-site-1.1/tests/site-growth.test.mjs`

Expected: PASS.

- [ ] **Step 2: Run browser checks**

Use Playwright against a local static server to verify desktop and mobile render, image loading, filter interactions, and no horizontal overflow.

Expected: PASS and screenshots under `learning-progress-site-1.1/qa/`.

- [ ] **Step 3: Prepare Netlify update**

Create `netlify.toml` with `publish = "."` and package the `learning-progress-site-1.1` folder for Netlify upload if CLI remains unavailable.

Expected: A deployable folder or zip that contains only public site assets, not tests or QA files.
