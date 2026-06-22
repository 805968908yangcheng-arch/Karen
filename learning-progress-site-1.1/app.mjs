import { growthPortfolio } from "./data.mjs";

const $ = (selector) => document.querySelector(selector);

const qualityClass = (quality) => (quality === "高" ? "quality-high" : quality === "中高" ? "quality-mid" : "quality-base");

function renderStats() {
  $("#stats").innerHTML = growthPortfolio.headlineStats
    .map(
      (stat) => `
        <article class="stat">
          <strong>${stat.value}</strong>
          <span>${stat.label}</span>
          <small>${stat.detail}</small>
        </article>
      `,
    )
    .join("");
}

function renderTracks() {
  $("#tracks").innerHTML = growthPortfolio.learningTracks
    .map(
      (track, index) => `
        <article class="track">
          <div class="track-index">${String(index + 1).padStart(2, "0")}</div>
          <div>
            <span>${track.status}</span>
            <h3>${track.title}</h3>
            <p>${track.summary}</p>
            <small>${track.level}</small>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderKnowledge() {
  $("#quality-knowledge").innerHTML = growthPortfolio.knowledgeCards
    .map(
      (card) => `
        <article class="knowledge-card">
          <div class="card-topline">
            <span>${card.category}</span>
            <b class="${qualityClass(card.quality)}">质量：${card.quality}</b>
          </div>
          <h3>${card.title}</h3>
          <p>${card.summary}</p>
          <dl>
            <dt>PM 价值</dt>
            <dd>${card.pmValue}</dd>
            <dt>证据</dt>
            <dd>${card.evidence}</dd>
            <dt>下一步</dt>
            <dd>${card.deepen}</dd>
          </dl>
          <strong class="status">${card.status}</strong>
        </article>
      `,
    )
    .join("");
}

function renderCapabilities() {
  $("#capabilities").innerHTML = growthPortfolio.capabilityMap
    .map(
      (capability) => `
        <article class="capability">
          <div>
            <span>${capability.score}</span>
            <h3>${capability.title}</h3>
          </div>
          <p>${capability.evidence}</p>
          <small>${capability.nextAction}</small>
        </article>
      `,
    )
    .join("");
}

function renderSources() {
  $("#source-materials").innerHTML = growthPortfolio.sourceMaterials
    .map(
      (source) => `
        <a class="source-link" href="${source.file}" target="_blank" rel="noreferrer">
          <span>${source.type}</span>
          <strong>${source.title}</strong>
          <small>${source.qualityUse}</small>
        </a>
      `,
    )
    .join("");
}

function renderEvidence() {
  $("#evidence").innerHTML = growthPortfolio.evidenceAssets
    .map(
      (asset) => `
        <figure>
          <img src="${asset.file}" alt="${asset.title}" />
          <figcaption>
            <strong>${asset.title}</strong>
            <span>${asset.note}</span>
          </figcaption>
        </figure>
      `,
    )
    .join("");
}

function renderFutureSlots() {
  $("#future-slots").innerHTML = growthPortfolio.futureSlots
    .map(
      (slot) => `
        <article class="future-slot">
          <span>${slot.priority}</span>
          <h3>${slot.title}</h3>
          <p>${slot.reason}</p>
        </article>
      `,
    )
    .join("");
}

function init() {
  $("#updated-at").textContent = growthPortfolio.updatedAt;
  $("#positioning").textContent = growthPortfolio.positioning;
  $("#current-focus").textContent = growthPortfolio.currentFocus;
  $("#hero-image").src = growthPortfolio.heroImage;
  $("#evidence-preview").src = growthPortfolio.evidencePreview;
  renderStats();
  renderTracks();
  renderKnowledge();
  renderCapabilities();
  renderSources();
  renderEvidence();
  renderFutureSlots();
}

init();
