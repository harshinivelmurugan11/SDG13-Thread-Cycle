/**
 * HTML view renderers and safe template helpers for each ThreadCycle tab.
 */
window.ThreadCycle = window.ThreadCycle || {};

window.ThreadCycle.views = (function () {
  const { ACTIONS, AREAS, CONDITIONS, EMOJIS, FABRICS, IDEAS, PARTNERS, SEED_ITEMS, SIZES, TABS } =
    window.ThreadCycle.DATA;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    }[ch]));
  }

  function renderTag(action) {
    return `<span class="tag ${action}">${ACTIONS[action]}</span>`;
  }

  function renderNav(activeTab) {
    return TABS.map(
      ([key, label]) =>
        `<button type="button" class="${key === activeTab ? "on" : ""}" data-t="${key}">${label}</button>`
    ).join("");
  }

  function renderPartnerCards(action, userArea) {
    const matches = PARTNERS
      .filter((partner) => partner.t === action)
      .sort((a, b) => (b.a === userArea) - (a.a === userArea));

    return matches
      .map(
        (partner) => `
          <div class="card card-compact">
            ${renderTag(partner.t)}
            <div style="font-weight:600;margin-top:6px">${escapeHtml(partner.n)}</div>
            <div class="small">📍 ${escapeHtml(partner.a)}${
              partner.a === userArea ? " · <b style='color:var(--g)'>in your area</b>" : ""
            }</div>
            <div class="small">${escapeHtml(partner.c)}</div>
          </div>`
      )
      .join("");
  }

  function renderListView(draft, result) {
    const typeOptions = Object.keys(EMOJIS)
      .map((type) => `<option ${type === draft.type ? "selected" : ""}>${type}</option>`)
      .join("");

    const conditionOptions = CONDITIONS
      .map(([val, label]) => `<option value="${val}" ${val === draft.condition ? "selected" : ""}>${label}</option>`)
      .join("");

    const fabricOptions = FABRICS
      .map((fabric) => `<option ${fabric === draft.fabric ? "selected" : ""}>${fabric}</option>`)
      .join("");

    const sizeOptions = SIZES
      .map((size) => `<option ${size === draft.size ? "selected" : ""}>${size}</option>`)
      .join("");

    const areaOptions = AREAS
      .map((area) => `<option ${area === draft.area ? "selected" : ""}>${area}</option>`)
      .join("");

    let html = `
      <div class="hero">
        <h2>Give old clothes a new purpose</h2>
        <p class="sub">List a garment and get a next-best-use suggestion in seconds.</p>
        <div class="pills">
          <span class="tag donate">🎁 Donate</span>
          <span class="tag swap">🔄 Swap</span>
          <span class="tag repair">🪡 Repair</span>
          <span class="tag upcycle">✨ Upcycle</span>
          <span class="tag recycle">♻️ Recycle</span>
        </div>
      </div>

      <div class="card">
        <div class="drop" id="drop" role="button" tabindex="0" aria-label="Upload garment photo">
          ${draft.photo ? `<img src="${draft.photo}" alt="Garment">` : "📷 Tap to add a photo (optional)"}
        </div>
        <input type="file" id="file" accept="image/*" hidden>

        <label for="name">Item name</label>
        <input id="name" placeholder="e.g. Blue denim jacket" value="${escapeHtml(draft.name)}">

        <div class="row">
          <div>
            <label for="type">Type</label>
            <select id="type">${typeOptions}</select>
          </div>
          <div>
            <label for="condition">Condition</label>
            <select id="condition">${conditionOptions}</select>
          </div>
        </div>

        <div class="row">
          <div>
            <label for="fabric">Fabric</label>
            <select id="fabric">${fabricOptions}</select>
          </div>
          <div>
            <label for="size">Usable fabric size</label>
            <select id="size">${sizeOptions}</select>
          </div>
        </div>

        <div class="row">
          <div>
            <label for="area">Your area</label>
            <select id="area">${areaOptions}</select>
          </div>
          <div>
            <label for="intent">I'd prefer to…</label>
            <select id="intent">
              <option value="auto" ${draft.intent === "auto" ? "selected" : ""}>Let ThreadCycle decide</option>
              <option value="swap" ${draft.intent === "swap" ? "selected" : ""}>Swap for something</option>
            </select>
          </div>
        </div>

        <p class="small">🔒 Photos and area stay on your device in this demo. Location is only used with your consent.</p>
        <button type="button" class="btn" id="go">Get suggestion</button>
      </div>`;

    if (result) {
      html += `
        <div class="card card-highlight">
          <div class="flex">
            <b style="font-size:17px">Recommended: ${ACTIONS[result.action]}</b>
            ${renderTag(result.action)}
          </div>
          <p>${escapeHtml(result.why)}</p>
          <ol class="steps">
            ${result.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
          <h3 style="margin:18px 0 8px">Nearby ${ACTIONS[result.action].toLowerCase()} options</h3>
          <div class="grid">${renderPartnerCards(result.action, draft.area)}</div>
          <div style="margin-top:14px" class="flex">
            <button type="button" class="btn" id="save">Save to my items</button>
            ${
              result.action === "upcycle"
                ? `<button type="button" class="btn alt" id="ideas">See upcycle ideas</button>`
                : ""
            }
          </div>
        </div>`;
    }

    return html;
  }

  function renderCommunityView(state, filterAction) {
    const items = [...state.items.filter((item) => item.listed), ...SEED_ITEMS].filter(
      (item) => filterAction === "all" || item.action === filterAction
    );

    const chips = ["all", ...Object.keys(ACTIONS)]
      .map(
        (key) =>
          `<button type="button" data-f="${key}" class="${key === filterAction ? "on" : ""}">${
            key === "all" ? "All" : ACTIONS[key]
          }</button>`
      )
      .join("");

    const cards = items
      .map((item) => {
        const requested = state.requests.includes(item.id);
        return `
          <div class="card card-compact">
            ${
              item.photo
                ? `<img class="photo" src="${item.photo}" alt="${escapeHtml(item.name)}">`
                : `<div class="photo">${EMOJIS[item.type] || "🧵"}</div>`
            }
            <div class="flex" style="margin-top:8px">
              <b>${escapeHtml(item.name)}</b>
              ${renderTag(item.action)}
            </div>
            <div class="small">📍 ${escapeHtml(item.area)} · by ${escapeHtml(item.by || "You")}</div>
            <button
              type="button"
              class="btn btn-full ${requested ? "alt" : ""}"
              data-req="${item.id}"
              ${requested || item.mine ? "disabled" : ""}
            >
              ${item.mine ? "Your listing" : requested ? "Requested ✓" : "Request this"}
            </button>
          </div>`;
      })
      .join("");

    return `
      <h2>Community exchange</h2>
      <p class="sub">Donate, swap or offer materials to makers nearby.</p>
      <div class="chips">${chips}</div>
      <div class="grid">${cards || "<p class='small'>Nothing here yet.</p>"}</div>`;
  }

  function renderPartnersView(userArea) {
    const sections = Object.keys(ACTIONS)
      .filter((key) => key !== "swap" || PARTNERS.some((partner) => partner.t === "swap"))
      .map(
        (key) => `
          <h3 style="margin:16px 0 8px">${renderTag(key)}</h3>
          <div class="grid">${renderPartnerCards(key, userArea)}</div>`
      )
      .join("");

    return `
      <h2>Find partners</h2>
      <p class="sub">Charities, tailors, makers and collection points. Sample data for the demo.</p>
      ${sections}`;
  }

  function renderIdeasView(filterGroup) {
    const groups = ["all", ...new Set(IDEAS.map((idea) => idea.g))];
    const filtered = IDEAS.filter((idea) => filterGroup === "all" || idea.g === filterGroup);

    const chips = groups
      .map(
        (group) =>
          `<button type="button" data-f="${group}" class="${group === filterGroup ? "on" : ""}">${
            group === "all" ? "All" : escapeHtml(group)
          }</button>`
      )
      .join("");

    const cards = filtered
      .map(
        (idea) => `
          <div class="card card-compact">
            <div style="font-size:34px">${idea.e}</div>
            <div class="flex">
              <b>${escapeHtml(idea.t)}</b>
              <span class="tag upcycle">${escapeHtml(idea.l)}</span>
            </div>
            <div class="small">From: ${escapeHtml(idea.g)}</div>
            <ol class="steps">
              ${idea.s.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
            </ol>
          </div>`
      )
      .join("");

    return `
      <h2>Upcycle idea library</h2>
      <p class="sub">Beginner-friendly projects for old clothes and scraps.</p>
      <div class="chips">${chips}</div>
      <div class="grid">${cards}</div>`;
  }

  function renderImpactView(state) {
    const items = state.items;
    const completed = items.filter((item) => item.status === "done");
    const countByAction = (action) => completed.filter((item) => item.action === action).length;
    const maxCount = Math.max(1, ...Object.keys(ACTIONS).map(countByAction));

    const stats = [
      ["Items listed", items.length],
      ["Successfully reused", completed.filter((item) => ["donate", "swap", "repair"].includes(item.action)).length],
      ["Upcycled / recycled", completed.filter((item) => ["upcycle", "recycle"].includes(item.action)).length],
      ["Partners available", PARTNERS.length]
    ]
      .map(([label, value]) => `<div class="card stat card-compact"><b>${value}</b><span>${label}</span></div>`)
      .join("");

    const bars = Object.keys(ACTIONS)
      .map(
        (action) => `
          <div style="margin-top:10px" class="flex">
            <span>${ACTIONS[action]}</span>
            <span class="small">${countByAction(action)}</span>
          </div>
          <div class="bar"><i style="width:${(countByAction(action) / maxCount) * 100}%"></i></div>`
      )
      .join("");

    const itemRows = items.length
      ? items
          .map(
            (item) => `
              <div class="card flex" style="margin-bottom:10px">
                <div>
                  <b>${EMOJIS[item.type] || ""} ${escapeHtml(item.name)}</b>
                  <div class="small">${escapeHtml(item.area)} · ${
                    item.status === "done" ? "Completed ✓" : "In progress"
                  }</div>
                </div>
                <div class="flex">
                  ${renderTag(item.action)}
                  ${item.status !== "done" ? `<button type="button" class="btn" data-done="${item.id}">Mark done</button>` : ""}
                  ${
                    item.action === "donate" || item.action === "swap"
                      ? `<button type="button" class="btn alt" data-list="${item.id}">${
                          item.listed ? "Unlist" : "List in community"
                        }</button>`
                      : ""
                  }
                </div>
              </div>`
          )
          .join("")
      : "<p class='small'>No items yet. List your first garment!</p>";

    return `
      <h2>My impact</h2>
      <p class="sub">Real outcomes you've recorded, with no estimated carbon claims.</p>
      <div class="grid" style="margin-bottom:14px">${stats}</div>
      <div class="card"><b>Outcomes by type</b>${bars}</div>
      <h3>My items</h3>
      ${itemRows}`;
  }

  return {
    renderNav,
    renderListView,
    renderCommunityView,
    renderPartnersView,
    renderIdeasView,
    renderImpactView
  };
})();
