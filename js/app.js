/**
 * Application controller: manages UI state, DOM rendering, photo resizing, and event handling.
 */
(function () {
  const { DATA, storage, recommend, views } = window.ThreadCycle;

  const state = storage.load();
  let activeTab = "list";
  let filterKey = "all";
  let recommendationResult = null;
  let draft = {
    condition: "wearable",
    fabric: "cotton",
    size: "medium",
    intent: "auto",
    type: "T-shirt",
    area: DATA.AREAS[0],
    photo: "",
    name: ""
  };

  const byId = (id) => document.getElementById(id);

  function syncDraftFromForm() {
    ["name", "type", "condition", "fabric", "size", "area", "intent"].forEach((field) => {
      const el = byId(field);
      if (el) {
        draft[field] = el.value;
      }
    });
  }

  function handlePhotoUpload(file) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 500 / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

        syncDraftFromForm();
        draft.photo = canvas.toDataURL("image/jpeg", 0.7);
        render();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function bindListEvents() {
    const dropzone = byId("drop");
    const fileInput = byId("file");

    if (dropzone && fileInput) {
      dropzone.onclick = () => fileInput.click();
      dropzone.onkeydown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          fileInput.click();
        }
      };
      fileInput.onchange = (event) => handlePhotoUpload(event.target.files[0]);
    }

    const goBtn = byId("go");
    if (goBtn) {
      goBtn.onclick = () => {
        syncDraftFromForm();
        if (!draft.name.trim()) {
          draft.name = draft.type;
        }
        recommendationResult = recommend(draft);
        render();
        setTimeout(() => {
          const saveBtn = byId("save");
          if (saveBtn) {
            saveBtn.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 50);
      };
    }

    const saveBtn = byId("save");
    if (saveBtn) {
      saveBtn.onclick = () => {
        const isCommunityEligible = ["donate", "swap"].includes(recommendationResult.action);
        state.items.unshift({
          id: "u" + Date.now(),
          name: draft.name || draft.type,
          type: draft.type,
          action: recommendationResult.action,
          area: draft.area,
          photo: draft.photo,
          status: "open",
          mine: true,
          listed: isCommunityEligible
        });
        storage.save(state);

        draft = { ...draft, name: "", photo: "" };
        recommendationResult = null;
        activeTab = state.items[0].listed ? "community" : "impact";
        render();
      };
    }

    const ideasBtn = byId("ideas");
    if (ideasBtn) {
      ideasBtn.onclick = () => {
        syncDraftFromForm();
        filterKey = "all";
        activeTab = "ideas";
        render();
      };
    }
  }

  function bindGlobalEvents() {
    document.querySelectorAll("#nav button").forEach((btn) => {
      btn.onclick = () => {
        if (activeTab === "list") {
          syncDraftFromForm();
        }
        activeTab = btn.dataset.t;
        filterKey = "all";
        render();
      };
    });

    document.querySelectorAll("[data-f]").forEach((chip) => {
      chip.onclick = () => {
        filterKey = chip.dataset.f;
        render();
      };
    });

    document.querySelectorAll("[data-req]").forEach((btn) => {
      btn.onclick = () => {
        state.requests.push(btn.dataset.req);
        storage.save(state);
        render();
      };
    });

    document.querySelectorAll("[data-done]").forEach((btn) => {
      btn.onclick = () => {
        const item = state.items.find((entry) => entry.id === btn.dataset.done);
        if (item) {
          item.status = "done";
          item.listed = false;
          storage.save(state);
          render();
        }
      };
    });

    document.querySelectorAll("[data-list]").forEach((btn) => {
      btn.onclick = () => {
        const item = state.items.find((entry) => entry.id === btn.dataset.list);
        if (item) {
          item.listed = !item.listed;
          storage.save(state);
          render();
        }
      };
    });
  }

  function render() {
    const navEl = document.querySelector("#nav");
    const appEl = document.querySelector("#app");

    navEl.innerHTML = views.renderNav(activeTab);

    const viewMap = {
      list: () => views.renderListView(draft, recommendationResult),
      community: () => views.renderCommunityView(state, filterKey),
      partners: () => views.renderPartnersView(draft.area),
      ideas: () => views.renderIdeasView(filterKey),
      impact: () => views.renderImpactView(state)
    };

    appEl.innerHTML = viewMap[activeTab]();

    if (activeTab === "list") {
      bindListEvents();
    }
    bindGlobalEvents();
    window.scrollTo(0, 0);
  }

  render();
})();
