const STORAGE_KEY = window.__BBP_STORAGE_KEY_OVERRIDE__ || "bbp_mobile_test_21_people_v1";
const LONG_PRESS_MS = 420;

const lockedOrder = [
  "reliablePattern",
  "breakIt",
  "topic",
  "argument",
  "formatBlend",
  "productDelivery",
  "ifExists",
  "oddPattern",
  "episodeFocus",
  "summary"
];

const baseChipBank = {
  reliableThing: {
    categories: [
      {
        id: "people",
        label: "People / Groups",
        chips: ["aunties", "students", "customers", "friends", "parents", "teachers", "situationships", "influencers", "church people", "sneaky links"]
      },
      {
        id: "situations",
        label: "Situations",
        chips: ["family dinner", "getting lashes done", "skipping class", "a breakup", "getting exposed", "being late", "school announcements", "a job interview", "a date", "church service"]
      },
      {
        id: "objects",
        label: "Objects / Things",
        chips: ["remote", "phone", "wig", "lashes", "receipt", "prom ticket", "school app", "deodorant", "mic", "door"]
      }
    ]
  },
  expectations: {
    remote: ["controls the TV", "changes the channel", "only works when someone points it at a screen"],
    phone: ["lets people communicate", "keeps messages private", "shows what the owner chooses to show"],
    wig: ["stays on your head", "protects the style", "helps the look stay together"],
    lashes: ["make you look better", "stay on your face", "do not affect how you walk"],
    aunties: ["notice disrespect", "ask personal questions", "keep the family image together"],
    students: ["try not to get caught", "follow school rules when adults are watching", "hide proof before trouble starts"],
    customers: ["expect service", "want fast help", "think paying means control"],
    "family dinner": ["means everyone eats together", "turns into questions about your life", "has rules nobody writes down"],
    "getting lashes done": ["makes you look better", "takes too long but feels worth it", "is supposed to fix the face, not create a crisis"],
    "skipping class": ["gets you called to the office", "gets hidden before parents find out", "usually needs an excuse"],
    default: ["does its normal job", "creates the expected result", "keeps the situation normal", "follows the rule everyone expects"]
  },
  weirdChanges: {
    remote: ["controls people", "changes emotions", "pauses whoever is lying", "switches people into different roles"],
    phone: ["exposes what you were about to text", "prints receipts before you lie", "sends proof to the wrong person", "announces your private location"],
    wig: ["leaves when you lie", "rejects bad decisions", "tightens when you get exposed", "files a complaint against your scalp"],
    lashes: ["need flight clearance", "block your vision like airplane wings", "charge landing fees", "refuse to blink without permission"],
    aunties: ["smell disrespect", "can hear attitude before you speak", "summon evidence from your childhood", "turn small lies into family court"],
    students: ["must prove innocence on live announcements", "get rated like customers", "receive public proof receipts", "are assigned excuses by an app"],
    "family dinner": ["turns into a courtroom", "serves evidence with the food", "locks people in until someone tells the truth"],
    default: ["does the opposite", "exposes the hidden proof", "becomes official", "punishes the wrong person", "rewards the wrong thing", "starts making decisions by itself"]
  },
  topics: ["control", "respect", "attention", "beauty", "lying", "status", "embarrassment", "power", "responsibility", "family image", "jealousy", "guilt", "image", "proof"],
  argumentStarters: ["People think ___, but ___", "The more ___, the more ___", "___ only works until ___", "Trying to ___ only makes ___"],
  fullArguments: ["Trying to hide proof only creates more proof.", "Control only feels good until you become responsible for everyone.", "Acting unbothered only makes people look more guilty.", "The more you try to protect your image, the more evidence you create."],
  mainFormats: ["interview", "reality show", "court show", "documentary", "vlog", "news report", "podcast", "infomercial"],
  blendFormats: {
    interview: ["paternity reveal", "intervention", "product review", "medical exam"],
    "reality show": ["dating show", "competition", "intervention", "beauty tutorial"],
    "court show": ["paternity reveal", "school exam", "evidence hearing", "competition"],
    documentary: ["intervention", "medical exam", "product review", "court case"],
    vlog: ["court case", "beauty tutorial", "dating show", "product review"],
    "news report": ["beauty tutorial", "court case", "medical exam", "paternity reveal"],
    podcast: ["intervention", "dating show", "court case", "product review"],
    infomercial: ["medical exam", "beauty tutorial", "competition", "product review"],
    default: ["paternity reveal", "beauty tutorial", "medical exam", "product review", "intervention", "court case", "dating show", "competition"]
  },
  nouns: ["sneaky links", "disrespect", "common sense", "attention", "lies", "beauty", "control", "guilt", "jealousy", "proof", "embarrassment"],
  deliveries: ["Uber", "detector", "test", "vending machine", "subscription", "appointment", "hotline", "app", "drone", "delivery service", "court case", "school exam"],
  ifExistsDefaults: ["situationships", "secret pickup spots", "ratings", "canceled trips", "location getting exposed", "bad reviews", "fake five-star sneaky link", "drivers knowing too much", "pickup receipts", "ETA screenshots"],
  uses: {
    ratings: ["someone getting exposed by a bad review", "proof that someone used the app", "people competing for higher ratings", "fake five-star sneaky link"],
    "pickup receipts": ["receipts appear on a public screen", "someone tries to delete the receipt", "the receipt becomes evidence", "the wrong person receives the receipt"],
    "location getting exposed": ["the pickup spot appears on announcements", "the location is sent to family", "everyone follows the moving dot", "the character lies while the map updates"],
    default: ["create visible proof", "force a character to choose", "make the problem public", "turn into a consequence", "become an object in the Environment"]
  },
  oddWho: ["people in situationships", "low-rated sneaky links", "the app", "Maya", "drivers", "customers", "aunties", "students", "the product", "the whole hallway"],
  oddActions: ["ordering sneaky links like rides", "getting canceled before pickup", "printing receipts", "exposing locations", "rating each other", "trying to hide evidence", "denying proof", "creating new proof"],
  oddResults: ["someone’s location exposes the relationship", "one person fakes their rating", "the proof becomes public", "the argument wins", "everybody gets exposed", "the wrong person is punished"],
  focusTypes: ["popular teen girl", "strict auntie", "lying boyfriend", "fake unbothered friend", "nosy teacher", "beauty-obsessed student", "status-chasing customer", "church girl with secrets"],
  focusContexts: ["she acts like she does not care", "they are trying to protect their image", "they already have proof hidden", "everyone thinks they are innocent", "they are under pressure to look perfect", "they have been lying for attention"],
  focusSituations: ["the product sends proof to the wrong person", "the app rates them publicly", "the detector goes off at the worst time", "the receipt appears on a public screen", "their excuse turns into evidence"],
  focusConsequences: ["her 2 AM pickup receipt appears on the school morning announcements", "the whole room sees the proof", "the product refuses to work until they confess", "the final reveal punishes the person who started it", "the evidence exposes everybody, not just them"]
};

const sectionDefs = [
  {
    id: "reliablePattern",
    badge: "01",
    title: "Reliable Pattern",
    purpose: "Establish what is normally true before the absurd change happens.",
    promptLine: "What usually happens?",
    slotKeys: ["thing", "expectation"],
    complete: data => Boolean(data.reliablePattern?.thing && data.reliablePattern?.expectation)
  },
  {
    id: "breakIt",
    badge: "02",
    title: "Break It",
    purpose: "Create the unusual/base logic. This is the broken version of the Reliable Pattern.",
    promptLine: "What suddenly changes?",
    slotKeys: ["thing", "weirdChange"],
    complete: data => Boolean(data.breakIt?.thing && data.breakIt?.weirdChange)
  },
  {
    id: "topic",
    badge: "03",
    title: "Topic",
    purpose: "Name the broad issue underneath the premise. This is not the argument yet.",
    promptLine: "What is this about?",
    slotKeys: ["topic"],
    complete: data => Boolean(data.topic?.topic)
  },
  {
    id: "argument",
    badge: "04",
    title: "Argument",
    purpose: "The clear, specific, debatable point the ending proves.",
    promptLine: "What’s the argument?",
    slotKeys: ["argument"],
    complete: data => Boolean(data.argument?.argument)
  },
  {
    id: "formatBlend",
    badge: "05",
    title: "Format Blend",
    purpose: "Decide the viewing container. Main Format is camera language; Blend Format is beat structure.",
    promptLine: "How is it filmed?",
    slotKeys: ["mainFormat", "blendFormat"],
    complete: data => Boolean(data.formatBlend?.mainFormat && data.formatBlend?.blendFormat)
  },
  {
    id: "productDelivery",
    badge: "06",
    title: "Product / Delivery",
    purpose: "Give the weird change a product, system, app, service, machine, rule, or procedure.",
    promptLine: "What delivers the weird change?",
    slotKeys: ["noun", "delivery", "productName"],
    complete: data => Boolean(data.productDelivery?.noun && data.productDelivery?.delivery)
  },
  {
    id: "ifExists",
    badge: "07",
    title: "If This Exists, Then…",
    purpose: "Generate story material from the product/system: people, situations, problems, places, rules, and consequences.",
    promptLine: "If this exists, then...",
    slotKeys: ["ideas"],
    complete: data => Array.isArray(data.ifExists?.ideas) && data.ifExists.ideas.length > 0
  },
  {
    id: "oddPattern",
    badge: "08",
    title: "Odd Pattern",
    purpose: "Create the repeatable story engine: what keeps happening again and again until the result hits.",
    promptLine: "What keeps happening?",
    slotKeys: ["who", "action", "result"],
    complete: data => Boolean(data.oddPattern?.who && data.oddPattern?.action && data.oddPattern?.result)
  },
  {
    id: "episodeFocus",
    badge: "09",
    title: "Episode Focus",
    purpose: "Zoom the broad concept into one specific episode before moving into Environment and Writing.",
    promptLine: "Episode Focus",
    slotKeys: ["type", "context", "situation", "consequence"],
    complete: data => Boolean(data.episodeFocus?.type && data.episodeFocus?.context && data.episodeFocus?.situation && data.episodeFocus?.consequence)
  },
  {
    id: "summary",
    badge: "10",
    title: "Concept Summary",
    purpose: "Collect all Concept answers into one readable, editable summary. This is not a new question page.",
    summary: true,
    complete: data => sectionDefs.slice(0, 9).some(section => section.complete(data))
  }
];

const defaults = {
  projects: [
    makeProject("Prom App Hearing"),
    makeProject("Lash Airlines"),
    makeProject("Sneaky Link Uber")
  ],
  selectedProjectId: null,
  savedChips: {}
};

defaults.projects[0].concept = {
  reliablePattern: { thing: "students", thingCategory: "People / Groups", expectation: "try not to get caught" },
  breakIt: { thing: "students", weirdChange: "must prove innocence on live announcements" },
  topic: { topic: "proof" },
  argument: { argument: "The more you try to protect your image, the more evidence you create." },
  formatBlend: { mainFormat: "interview", blendFormat: "paternity reveal" },
  productDelivery: { noun: "proof", delivery: "app", productName: "Prom Access App" },
  ifExists: { ideas: ["pickup receipts", "location getting exposed"], focusedUses: { "pickup receipts": ["the receipt becomes evidence"] } },
  oddPattern: { who: "students", action: "denying proof", result: "the proof becomes public", revealStep: 2 },
  episodeFocus: {
    type: "popular teen girl",
    context: "she acts like she does not care",
    situation: "the product sends proof to the wrong person",
    consequence: "her 2 AM pickup receipt appears on the school morning announcements"
  }
};

defaults.projects[1].concept = {
  reliablePattern: { thing: "getting lashes done", thingCategory: "Situations", expectation: "makes you look better" },
  breakIt: { thing: "getting lashes done", weirdChange: "requires airline-level navigation and landing clearance" },
  topic: { topic: "beauty" },
  argument: { argument: "If a look makes life harder, people will still defend it like it is a medical need." },
  formatBlend: { mainFormat: "vlog", blendFormat: "airline safety video" },
  productDelivery: { noun: "beauty", delivery: "airline", productName: "Lash Airlines" },
  ifExists: { ideas: ["gate announcements", "crash landings", "delayed blinking"], focusedUses: {} },
  oddPattern: { who: "lashes", action: "changing the flight path", result: "the lashes land before she does", revealStep: 2 }
};

defaults.projects[2].concept = {
  reliablePattern: { thing: "sneaky links", thingCategory: "People / Groups", expectation: "stay secret" },
  breakIt: { thing: "sneaky links", weirdChange: "start working like rideshare trips with receipts" },
  topic: { topic: "embarrassment" },
  formatBlend: { mainFormat: "reality show", blendFormat: "dating show" },
  productDelivery: { noun: "sneaky links", delivery: "Uber", productName: "Sneaky Link Uber" },
  ifExists: { ideas: ["ratings", "pickup receipts"], focusedUses: { ratings: ["fake five-star sneaky link"] } },
  oddPattern: { who: "people in situationships", action: "ordering sneaky links like rides", result: "someone’s location exposes the relationship", revealStep: 2 }
};

defaults.selectedProjectId = defaults.projects[0].id;

let state = loadState();
window.__BBP_BUILD__ = "3.11.23-viewport-world-renderer-integration";
let currentScreen = "hub";
let activeProjectId = state.selectedProjectId || state.projects[0]?.id || null;
let focusedProjectIndex = Math.max(0, state.projects.findIndex(p => p.id === activeProjectId));
let activeSectionIndex = 0;
let activeSlotIndex = 0;
let heldProjectId = null;
let holdTimer = null;
let holdFired = false;
let slotHoldInteraction = null;
const slotLongPressClicks = new WeakSet();
let dragStart = null;
let promptContext = null;
let activeCategoryId = null;
let focusedChipIndex = 0;
let coreConceptInlinePrompt411 = false;
let slotPromptHome411 = null;
let isAnimatingSection = false;
let currentEnvType = "person";
let selectedEnvItemId = null;
let editingEnvItemId = null;
let pendingEnvPoint = { x: 50, y: 50 };
let gridHoldTimer = null;
let gridHoldFired = false;
let envDrag = null;
let snapEnabled = true;

const els = {
  appShell: document.getElementById("appShell"),
  hubScreen: document.getElementById("hubScreen"),
  conceptScreen: document.getElementById("conceptScreen"),
  projectList: document.getElementById("projectList"),
  newBoardBtn: document.getElementById("newBoardBtn"),
  keyboardHelpBtn: document.getElementById("keyboardHelpBtn"),
  projectOptions: document.getElementById("projectOptions"),
  optionsTitle: document.getElementById("optionsTitle"),
  renameInput: document.getElementById("renameInput"),
  saveRenameBtn: document.getElementById("saveRenameBtn"),
  duplicateBtn: document.getElementById("duplicateBtn"),
  deleteBtn: document.getElementById("deleteBtn"),
  backToHubBtn: document.getElementById("backToHubBtn"),
  renameProjectBtn: document.getElementById("renameProjectBtn"),
  conceptProjectTitle: document.getElementById("conceptProjectTitle"),
  progressTrack: document.getElementById("progressTrack"),
  sectionCounter: document.getElementById("sectionCounter"),
  completeCounter: document.getElementById("completeCounter"),
  conceptStage: document.getElementById("conceptStage"),
  prevCard: document.getElementById("prevCard"),
  activeCard: document.getElementById("activeCard"),
  nextCard: document.getElementById("nextCard"),
  edgeUp: document.getElementById("edgeUp"),
  edgeRight: document.getElementById("edgeRight"),
  edgeDown: document.getElementById("edgeDown"),
  prevSectionBtn: document.getElementById("prevSectionBtn"),
  nextSectionBtn: document.getElementById("nextSectionBtn"),
  focusSlotBtn: document.getElementById("focusSlotBtn"),
  slotOverlay: document.getElementById("slotOverlay"),
  slotPrompt: document.getElementById("slotPrompt"),
  slotBackdrop: document.getElementById("slotBackdrop"),
  closeSlotPrompt: document.getElementById("closeSlotPrompt"),
  slotPromptEyebrow: document.getElementById("slotPromptEyebrow"),
  slotPromptTitle: document.getElementById("slotPromptTitle"),
  formulaPreview: document.getElementById("formulaPreview"),
  promptHelp: document.getElementById("promptHelp"),
  categoryRow: document.getElementById("categoryRow"),
  chipCloud: document.getElementById("chipCloud"),
  customRow: document.getElementById("customRow"),
  customInput: document.getElementById("customInput"),
  saveCustomBtn: document.getElementById("saveCustomBtn"),
  promptFoot: document.getElementById("promptFoot"),
  environmentScreen: document.getElementById("environmentScreen"),
  environmentProjectTitle: document.getElementById("environmentProjectTitle"),
  backToConceptBtn: document.getElementById("backToConceptBtn"),
  snapToggleBtn: document.getElementById("snapToggleBtn"),
  environmentStage: document.getElementById("environmentStage"),
  environmentNameCard: document.getElementById("environmentNameCard"),
  environmentNameInput: document.getElementById("environmentNameInput"),
  gridShell: document.getElementById("gridShell"),
  gridWatermark: document.getElementById("gridWatermark"),
  environmentGrid: document.getElementById("environmentGrid"),
  gridHint: document.getElementById("gridHint"),
  quickAddBtn: document.getElementById("quickAddBtn"),
  playEnvironmentBtn: document.getElementById("playEnvironmentBtn"),
  envPromptOverlay: document.getElementById("envPromptOverlay"),
  envPromptBackdrop: document.getElementById("envPromptBackdrop"),
  envPromptEyebrow: document.getElementById("envPromptEyebrow"),
  envPromptTitle: document.getElementById("envPromptTitle"),
  envPromptHelp: document.getElementById("envPromptHelp"),
  envChoiceRow: document.getElementById("envChoiceRow"),
  envItemInput: document.getElementById("envItemInput"),
  saveEnvItemBtn: document.getElementById("saveEnvItemBtn"),
  deleteEnvItemBtn: document.getElementById("deleteEnvItemBtn"),
  closeEnvPromptBtn: document.getElementById("closeEnvPromptBtn"),
  keyOverlay: document.getElementById("keyOverlay"),
  closeKeyOverlay: document.getElementById("closeKeyOverlay")
};

const ENVIRONMENT_TOOLBAR_LAYOUT_KEY_124 = "bbp_environment_toolbar_layout_124";

function init() {
  renderHub();
  renderConcept();
  bindEvents();
  saveState();
}

function bindEvents() {
  els.newBoardBtn.addEventListener("click", createAndOpenBoard);
  els.keyboardHelpBtn.addEventListener("click", () => openStageOverlay(els.keyOverlay));
  els.closeKeyOverlay.addEventListener("click", () => closeStageOverlay(els.keyOverlay));
  els.backToHubBtn.addEventListener("click", () => switchScreen("hub"));
  els.backToConceptBtn.addEventListener("click", () => switchScreen("concept"));
  els.snapToggleBtn.addEventListener("click", toggleSnap);
  els.quickAddBtn.addEventListener("click", () => openEnvPrompt("add"));
  els.playEnvironmentBtn.addEventListener("click", playEnvironmentPreview);
  els.environmentNameInput.addEventListener("keydown", handleEnvironmentNameKeydown);
  els.environmentNameInput.addEventListener("blur", saveEnvironmentName);
  els.environmentGrid.addEventListener("pointerdown", startGridPointer);
  els.environmentGrid.addEventListener("pointermove", moveGridPointer);
  els.environmentGrid.addEventListener("pointerup", endGridPointer);
  els.environmentGrid.addEventListener("pointercancel", cancelGridPointer);
  els.envPromptBackdrop.addEventListener("click", closeEnvPrompt);
  els.closeEnvPromptBtn.addEventListener("click", closeEnvPrompt);
  els.saveEnvItemBtn.addEventListener("click", saveEnvItemFromPrompt);
  els.deleteEnvItemBtn.addEventListener("click", deleteEnvItemFromPrompt);
  els.envItemInput.addEventListener("keydown", e => { if (e.key === "Enter") saveEnvItemFromPrompt(); if (e.key === "Escape") closeEnvPrompt(); });
  els.envChoiceRow.addEventListener("click", e => { const btn = e.target.closest(".env-type"); if (btn) setEnvType(btn.dataset.envType); });
  els.renameProjectBtn.addEventListener("click", () => openOptions(activeProjectId));
  els.saveRenameBtn.addEventListener("click", saveRename);
  els.duplicateBtn.addEventListener("click", duplicateFocusedProject);
  els.deleteBtn.addEventListener("click", deleteFocusedProject);
  document.querySelectorAll("[data-close-options]").forEach(el => el.addEventListener("click", closeOptions));

  els.prevSectionBtn.addEventListener("click", () => moveSection(-1));
  els.nextSectionBtn.addEventListener("click", () => moveSection(1));
  els.focusSlotBtn.addEventListener("click", focusOrOpenSlot);

  els.slotBackdrop.addEventListener("click", closeSlotPrompt);
  els.closeSlotPrompt.addEventListener("click", closeSlotPrompt);
  els.saveCustomBtn.addEventListener("click", saveCustomChip);
  els.customInput.addEventListener("keydown", e => {
    if (e.key === "Enter") saveCustomChip();
    if (e.key === "Escape") closeSlotPrompt();
  });

  els.conceptStage.addEventListener("pointerdown", startStageGesture);
  els.conceptStage.addEventListener("pointermove", moveStageGesture);
  els.conceptStage.addEventListener("pointerup", endStageGesture);
  els.conceptStage.addEventListener("pointercancel", cancelStageGesture);

  window.addEventListener("keydown", handleKeyboard);
}

function makeProject(name) {
  return {
    id: `p_${Date.now()}_${Math.random().toString(16).slice(2)}`,
    name,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    concept: {}
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(defaults);
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.projects)) return structuredClone(defaults);
    if (!parsed.savedChips) parsed.savedChips = {};
    return parsed;
  } catch {
    return structuredClone(defaults);
  }
}

let environmentAssetPruneScheduled422 = false;

function collectEnvironmentTileAssetIds422(root) {
  const ids = new Set();
  const visited = new WeakSet();
  const visit = value => {
    if (!value || typeof value !== "object") return;
    if (visited.has(value)) return;
    visited.add(value);
    const directId = value.tileAssetId420 || value.tileManifestId419 || value.tileManifest419?.id;
    if (directId) ids.add(String(directId));
    if (Array.isArray(value)) value.forEach(visit);
    else Object.values(value).forEach(visit);
  };
  visit(root);
  const worldGroupRuntime=window.__bbpWorldGroupRuntime427;
  if(worldGroupRuntime?.assetId)ids.add(String(worldGroupRuntime.assetId));
  return [...ids];
}

function scheduleEnvironmentTileAssetPrune422() {
  if (environmentAssetPruneScheduled422) return;
  environmentAssetPruneScheduled422 = true;
  queueMicrotask(() => {
    environmentAssetPruneScheduled422 = false;
    const preparation = window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
    if (!preparation?.active || typeof preparation.pruneUnreferenced !== "function") return;
    preparation.pruneUnreferenced(collectEnvironmentTileAssetIds422(state)).catch(error => {
      console.warn("Environment tile asset cleanup could not complete.", error);
    });
  });
}

function sanitizePersistedEnvironmentBackground423(background) {
  if (!background || typeof background !== "object") return background;
  const durableAssetId = String(background.tileAssetId420 || background.tileManifest419?.id || background.tileManifestId419 || "");
  if (background.type !== "image" || !durableAssetId) return background;
  background.tileAssetId420 = durableAssetId;
  delete background.image;
  delete background.tileManifest419;
  delete background.tileManifestId419;
  delete background.tilePreparation420;
  return background;
}

function createPersistableState423(sourceState) {
  const snapshot = typeof structuredClone === "function"
    ? structuredClone(sourceState)
    : JSON.parse(JSON.stringify(sourceState));
  const visited = new WeakSet();
  const visit = value => {
    if (!value || typeof value !== "object" || visited.has(value)) return;
    visited.add(value);
    if (Array.isArray(value.environments257)) {
      value.environments257.forEach(environment => {
        if (environment?.background) sanitizePersistedEnvironmentBackground423(environment.background);
      });
    }
    if (value.environmentActiveBackground255) {
      sanitizePersistedEnvironmentBackground423(value.environmentActiveBackground255);
    }
    if (Array.isArray(value)) value.forEach(visit);
    else Object.values(value).forEach(visit);
  };
  visit(snapshot);
  return snapshot;
}

function saveState() {
  state.selectedProjectId = activeProjectId;
  const persistedState = createPersistableState423(state);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persistedState));
  scheduleEnvironmentTileAssetPrune422();
}

function activeProject() {
  return state.projects.find(p => p.id === activeProjectId) || state.projects[0];
}

function selectProjectById(projectId) {
  const projectIndex = state.projects.findIndex(project => String(project.id) === String(projectId));
  if (projectIndex < 0) return null;

  const project = state.projects[projectIndex];
  activeProjectId = project.id;
  focusedProjectIndex = projectIndex;
  state.selectedProjectId = project.id;
  saveState();
  return project;
}

function createProjectAndSelect(name = "Untitled Project") {
  const project = makeProject(name);
  state.projects.unshift(project);
  activeProjectId = project.id;
  focusedProjectIndex = 0;
  activeSectionIndex = 0;
  activeSlotIndex = 0;
  state.selectedProjectId = project.id;
  saveState();
  return project;
}

function activeConcept() {
  const project = activeProject();
  if (!project.concept) project.concept = {};
  return project.concept;
}

function renderHub() {
  if (!state.projects.length) {
    const newProject = makeProject("Untitled Board 1");
    state.projects.push(newProject);
    activeProjectId = newProject.id;
  }
  focusedProjectIndex = clamp(focusedProjectIndex, 0, state.projects.length - 1);
  if (!state.projects.some(p => p.id === activeProjectId)) activeProjectId = state.projects[focusedProjectIndex]?.id;

  els.projectList.innerHTML = "";
  state.projects
    .slice()
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .forEach((project, index) => {
      const complete = countCompleteSections(project.concept || {});
      const dots = sectionDefs.map((section) => `<span class="dot ${section.complete(project.concept || {}) ? "is-on" : ""}"></span>`).join("");
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-card";
      if (project.id === activeProjectId) card.classList.add("is-focused");
      card.style.animationDelay = `${Math.min(index * 55, 420)}ms`;
      card.dataset.projectId = project.id;
      card.innerHTML = `
        <div class="project-card-content">
          <p class="eyebrow">Board ${String(index + 1).padStart(2, "0")}</p>
          <h2>${escapeHTML(project.name)}</h2>
          <p class="project-meta">Last edited ${timeAgo(project.updatedAt || project.createdAt)}</p>
          <div class="project-foot">
            <div class="progress-dots" aria-hidden="true">${dots}</div>
            <div class="project-status">${complete}/10<br>concept</div>
          </div>
        </div>
      `;
      card.addEventListener("click", () => {
        if (holdFired) return;
        focusedProjectIndex = state.projects.findIndex(p => p.id === project.id);
        activeProjectId = project.id;
        switchScreen("concept");
      });
      card.addEventListener("focus", () => {
        focusedProjectIndex = state.projects.findIndex(p => p.id === project.id);
        activeProjectId = project.id;
        renderHubFocusOnly();
      });
      card.addEventListener("pointerdown", e => startProjectHold(e, card, project.id));
      card.addEventListener("pointerup", () => endProjectHold(card));
      card.addEventListener("pointercancel", () => endProjectHold(card));
      card.addEventListener("pointerleave", () => endProjectHold(card));
      els.projectList.appendChild(card);
    });
}

function renderHubFocusOnly() {
  els.projectList.querySelectorAll(".project-card").forEach(card => {
    card.classList.toggle("is-focused", card.dataset.projectId === activeProjectId);
  });
}

function startProjectHold(e, card, projectId) {
  holdFired = false;
  clearTimeout(holdTimer);
  card.classList.add("is-held");
  holdTimer = setTimeout(() => {
    holdFired = true;
    openOptions(projectId);
  }, LONG_PRESS_MS);
}

function endProjectHold(card) {
  clearTimeout(holdTimer);
  setTimeout(() => { holdFired = false; }, 0);
  card.classList.remove("is-held");
}

function openOptions(projectId) {
  const project = state.projects.find(p => p.id === projectId);
  if (!project) return;
  heldProjectId = projectId;
  activeProjectId = projectId;
  focusedProjectIndex = state.projects.findIndex(p => p.id === projectId);
  els.optionsTitle.textContent = project.name;
  els.renameInput.value = project.name;
  els.projectOptions.classList.add("is-open");
  els.projectOptions.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");
  setTimeout(() => els.renameInput.focus(), 50);
}

function closeOptions() {
  heldProjectId = null;
  els.projectOptions.classList.remove("is-open");
  els.projectOptions.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
  renderHub();
}

function saveRename() {
  const project = state.projects.find(p => p.id === heldProjectId || p.id === activeProjectId);
  if (!project) return;
  const next = els.renameInput.value.trim();
  if (next) {
    project.name = next;
    project.updatedAt = Date.now();
    saveState();
    renderHub();
    renderConcept();
  }
  closeOptions();
}

function duplicateFocusedProject() {
  const project = state.projects.find(p => p.id === heldProjectId || p.id === activeProjectId);
  if (!project) return;
  const copy = structuredClone(project);
  copy.id = `p_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  copy.name = `${project.name} Copy`;
  copy.createdAt = Date.now();
  copy.updatedAt = Date.now();
  state.projects.unshift(copy);
  activeProjectId = copy.id;
  saveState();
  closeOptions();
}

function deleteFocusedProject() {
  const id = heldProjectId || activeProjectId;
  if (state.projects.length <= 1) return;
  state.projects = state.projects.filter(p => p.id !== id);
  activeProjectId = state.projects[0]?.id || null;
  focusedProjectIndex = 0;
  saveState();
  closeOptions();
}

function createAndOpenBoard() {
  const project = makeProject(`Untitled Board ${state.projects.length + 1}`);
  state.projects.unshift(project);
  activeProjectId = project.id;
  focusedProjectIndex = 0;
  activeSectionIndex = 0;
  activeSlotIndex = 0;
  saveState();
  renderHub();
  els.newBoardBtn.classList.add("pulse");
  setTimeout(() => switchScreen("concept"), 230);
  setTimeout(() => els.newBoardBtn.classList.remove("pulse"), 720);
}

function screenEl(name) {
  if (name === "hub") return els.hubScreen;
  if (name === "concept") return els.conceptScreen;
  if (name === "environment") return els.environmentScreen;
  return els.hubScreen;
}

function switchScreen(screen, mode = "default") {
  if (currentScreen === screen) return;
  if (mode === "concept-to-environment" && currentScreen === "concept" && screen === "environment") {
    transitionConceptToEnvironment();
    return;
  }
  if (currentScreen === "environment" && screen === "concept") {
    transitionEnvironmentToConcept();
    return;
  }
  const current = screenEl(currentScreen);
  const next = screenEl(screen);
  current.classList.add("is-leaving");
  setTimeout(() => {
    current.classList.remove("is-active", "is-leaving");
    next.classList.add("is-active");
    currentScreen = screen;
    if (screen === "hub") renderHub();
    if (screen === "concept") renderConcept();
    if (screen === "environment") renderEnvironment();
  }, 180);
}

function transitionConceptToEnvironment() {
  if (currentScreen !== "concept") return switchScreen("environment");
  const current = els.conceptScreen;
  const next = els.environmentScreen;

  /* Mount the current unified Environment before the page transition starts,
     so the legacy dotted-grid shell can never flash into view. */
  window.__bbpOpenCurrentEnvironment375?.();
  els.appShell.classList.add("transition-to-environment", "using-current-environment-375");
  next.classList.add("is-active", "env-entering", "current-environment-mounted-375");
  current.classList.add("is-leaving", "concept-leaving-to-env");
  currentScreen = "environment";
  setTimeout(() => {
    current.classList.remove("is-active", "is-leaving", "concept-leaving-to-env");
    next.classList.remove("env-entering");
    els.appShell.classList.remove("transition-to-environment");
  }, 620);
}

function transitionEnvironmentToConcept() {
  if (currentScreen !== "environment") return switchScreen("concept");
  const current = els.environmentScreen;
  const next = els.conceptScreen;

  renderConcept();
  els.appShell.classList.add("transition-to-concept");
  next.classList.add("is-active", "concept-entering-from-env");
  current.classList.add("is-leaving", "environment-leaving-to-concept");
  currentScreen = "concept";

  setTimeout(() => {
    window.__bbpCloseCurrentEnvironment375?.();
    current.classList.remove("is-active", "is-leaving", "environment-leaving-to-concept", "current-environment-mounted-375");
    next.classList.remove("concept-entering-from-env");
    els.appShell.classList.remove("transition-to-concept", "using-current-environment-375");
    renderConcept();
  }, 620);
}

function renderConcept() {
  const project = activeProject();
  if (!project) return;
  if (!project.concept) project.concept = {};
  ensureConceptDefaults(project.concept);
  els.conceptProjectTitle.textContent = project.name;

  if(els.progressTrack?.isConnected&&els.activeCard?.isConnected&&els.conceptStage?.isConnected){
    renderProgress(project.concept);
    renderCards(project.concept);
    renderEdges(project.concept);
  }
  project.concept.ui ||= {};
  project.concept.ui.sectionIndex=activeSectionIndex;
  saveState();
}

function ensureConceptDefaults(concept) {
  if (!concept.breakIt) concept.breakIt = {};
  if (!concept.breakIt.thing && concept.reliablePattern?.thing) concept.breakIt.thing = concept.reliablePattern.thing;
  if (!concept.ifExists) concept.ifExists = { ideas: [], focusedUses: {} };
  if (!Array.isArray(concept.ifExists.ideas)) concept.ifExists.ideas = [];
  if (!concept.ifExists.focusedUses) concept.ifExists.focusedUses = {};
  if (!concept.oddPattern) concept.oddPattern = { revealStep: 0 };
  if (concept.oddPattern.revealStep === undefined) {
    concept.oddPattern.revealStep = concept.oddPattern.who ? (concept.oddPattern.action ? 2 : 1) : 0;
  }
}

function renderProgress(concept) {
  els.progressTrack.innerHTML = sectionDefs.map((section, index) => {
    const isActive = index === activeSectionIndex;
    const isComplete = section.complete(concept);
    return `<span class="progress-seg ${isActive ? "is-active" : ""} ${isComplete ? "is-complete" : ""}" title="${section.title}"></span>`;
  }).join("");
  els.sectionCounter.textContent = `${activeSectionIndex + 1} / ${sectionDefs.length}`;
  els.completeCounter.textContent = `${countCompleteSections(concept)} complete`;
}

function renderCards(concept) {
  const prev = sectionDefs[activeSectionIndex - 1];
  const active = sectionDefs[activeSectionIndex];
  const next = sectionDefs[activeSectionIndex + 1];
  els.prevCard.innerHTML = prev ? renderSection(prev, concept, true) : "";
  els.activeCard.innerHTML = renderSection(active, concept, false);
  els.nextCard.innerHTML = next ? renderSection(next, concept, true) : "";
  els.activeCard.classList.toggle("is-complete", active.complete(concept));
  bindActiveCardControls();
}

function renderSection(section, concept, peek = false) {
  if (section.summary) return renderSummary(section, concept, peek);
  const complete = section.complete(concept);
  return `
    <div class="card-shell">
      <div class="card-scroll">
        <div class="card-head">
          <div class="card-title">
            <p class="eyebrow">${escapeHTML(section.promptLine)}</p>
            <h2>${escapeHTML(section.title)}</h2>
            <p>${escapeHTML(section.purpose)}</p>
          </div>
          <span class="badge">${section.badge}</span>
        </div>
        ${renderFormula(section, concept, peek)}
      </div>
      ${complete ? `<div class="card-status"><p class="card-complete-note">This section is glowing. Swipe up for the next Concept part.</p></div>` : ""}
    </div>
  `;
}

function renderFormula(section, concept, peek) {
  switch (section.id) {
    case "reliablePattern":
      return formulaWrap(`
        ${slotHTML(section.id, "thing", concept.reliablePattern?.thing, "Thing / Situation", peek)}
        <span class="formula-word">ALWAYS</span>
        ${slotHTML(section.id, "expectation", concept.reliablePattern?.expectation, "Expectation", peek)}
      `);
    case "breakIt": {
      const thing = concept.reliablePattern?.thing || concept.breakIt?.thing;
      return formulaWrap(`
        <span class="formula-word">WHAT IF</span>
        ${slotHTML(section.id, "thing", thing, "Thing / Situation", true, true)}
        <span class="formula-word">SUDDENLY</span>
        ${slotHTML(section.id, "weirdChange", concept.breakIt?.weirdChange, "Weird Change", peek)}
        <span class="formula-word">INSTEAD</span>
      `);
    }
    case "topic":
      return formulaWrap(`${slotHTML(section.id, "topic", concept.topic?.topic, "Topic", peek)}`);
    case "argument":
      return formulaWrap(`${slotHTML(section.id, "argument", concept.argument?.argument, "Argument", peek, false, "wide")}`);
    case "formatBlend":
      return formulaWrap(`
        <span class="formula-word">FILMED LIKE</span>
        ${slotHTML(section.id, "mainFormat", concept.formatBlend?.mainFormat, "Main Format", peek)}
        <span class="formula-word">BUT STRUCTURED LIKE</span>
        ${slotHTML(section.id, "blendFormat", concept.formatBlend?.blendFormat, "Blend Format", peek)}
      `);
    case "productDelivery":
      return renderProductFormula(concept, peek);
    case "ifExists":
      return renderIfExistsFormula(concept, peek);
    case "oddPattern":
      return renderOddPatternFormula(concept, peek);
    case "episodeFocus":
      return formulaWrap(`
        ${slotHTML(section.id, "type", concept.episodeFocus?.type, "Type of Person", peek)}
        <span class="formula-word">+</span>
        ${slotHTML(section.id, "context", concept.episodeFocus?.context, "Context", peek)}
        <span class="formula-word">+</span>
        ${slotHTML(section.id, "situation", concept.episodeFocus?.situation, "Specific Situation", peek)}
        <span class="formula-word">+</span>
        ${slotHTML(section.id, "consequence", concept.episodeFocus?.consequence, "Final Consequence", peek)}
      `, "episode-formula");
    default:
      return "";
  }
}

function renderProductFormula(concept, peek) {
  const product = concept.productDelivery || {};
  const preview = product.productName || productNameFrom(product.noun, product.delivery) || "Product Preview";
  const ready = Boolean(product.noun && product.delivery);
  const ghost = !ready;
  return formulaWrap(`
    ${slotHTML("productDelivery", "noun", product.noun, "Noun", peek)}
    <span class="formula-word">+</span>
    ${slotHTML("productDelivery", "delivery", product.delivery, "Odd Form of Delivery", peek)}
    <button class="product-preview ${ghost ? "ghosted" : "ready"}" type="button" data-section-id="productDelivery" data-slot-key="productName" ${peek ? "disabled" : ""}>
      <p>${ready ? "Product Preview" : "Product Preview · fill both slots"}</p>
      <h3>${escapeHTML(preview)}</h3>
    </button>
  `);
}

function renderIfExistsFormula(concept, peek) {
  const ideas = concept.ifExists?.ideas || [];
  return `
    <div class="formula-wrap">
      <div class="formula-line">
        <span class="formula-word">If this exists, then...</span>
      </div>
      <div class="chip-selection">
        ${ideas.length ? ideas.map(idea => {
          const count = (concept.ifExists?.focusedUses?.[idea] || []).length;
          return `<button type="button" class="selected-chip slot-btn is-filled" data-section-id="ifExists" data-slot-key="ideas" data-chip-value="${escapeAttr(idea)}" ${peek ? "disabled" : ""}>${escapeHTML(idea)}${count ? `<span class="count">· ${count} uses</span>` : ""}</button>`;
        }).join("") : `<button type="button" class="slot-btn" data-section-id="ifExists" data-slot-key="ideas" ${peek ? "disabled" : ""}>idea chip</button>`}
        ${!peek ? `<button type="button" class="slot-btn" data-section-id="ifExists" data-slot-key="ideas">+ type new...</button>` : ""}
      </div>
    </div>
  `;
}

function renderOddPatternFormula(concept, peek) {
  const odd = concept.oddPattern || {};
  const revealStep = odd.revealStep || 0;
  const actionVisible = revealStep >= 1 || Boolean(odd.action);
  const resultVisible = revealStep >= 2 || Boolean(odd.result);
  return formulaWrap(`
    ${slotHTML("oddPattern", "who", odd.who, "Who / What", peek)}
    <span class="formula-word ${!actionVisible ? "small" : ""}">KEEPS</span>
    ${slotHTML("oddPattern", "action", odd.action, "Action", peek || !actionVisible, false, actionVisible ? "" : "ghost")}
    <span class="formula-word ${!resultVisible ? "small" : ""}">UNTIL</span>
    ${slotHTML("oddPattern", "result", odd.result, "Result", peek || !resultVisible, false, resultVisible ? "" : "ghost")}
    ${!peek && (!actionVisible || !resultVisible) ? `<p class="reveal-note">The next slot opens automatically after you fill the current one.</p>` : ""}
  `, "odd-formula");
}

function renderSummary(section, concept, peek) {
  const sections = [
    ["Reliable Pattern", summaryReliable(concept)],
    ["Break", summaryBreak(concept)],
    ["Topic", concept.topic?.topic || "Not filled yet."],
    ["Argument", concept.argument?.argument || "Not filled yet."],
    ["Format Blend", summaryFormat(concept)],
    ["Product", summaryProduct(concept)],
    ["If This Exists, Then...", summaryIfExists(concept)],
    ["Odd Pattern", summaryOdd(concept)],
    ["Episode Focus", summaryEpisode(concept)]
  ];
  return `
    <div class="card-shell">
      <div class="card-scroll">
        <div class="card-head">
          <div class="card-title">
            <p class="eyebrow">${escapeHTML(section.promptLine || "Review")}</p>
            <h2>${escapeHTML(section.title)}</h2>
            <p>${escapeHTML(section.purpose)}</p>
          </div>
          <span class="badge">${section.badge}</span>
        </div>
        <div class="summary-box">
          ${sections.map(([title, body], index) => `
            <button type="button" class="summary-section" data-summary-index="${index}" ${peek ? "disabled" : ""}>
              <h3>${escapeHTML(title)}</h3>
              <p>${escapeHTML(body)}</p>
            </button>
          `).join("")}
          <textarea class="summary-edit" id="summaryEdit" placeholder="Optional summary edits stay here without destroying the underlying slot data." ${peek ? "disabled" : ""}>${escapeHTML(concept.summary?.edit || "")}</textarea>
        </div>
      </div>
      <div class="card-status"><p class="card-complete-note">Swipe right-to-left or press → to move toward Environment when you’re ready.</p></div>
    </div>
  `;
}

function formulaWrap(inner, extraClass = "") {
  const cls = ["formula-wrap", extraClass].filter(Boolean).join(" ");
  return `<div class="${cls}"><div class="formula-line">${inner}</div></div>`;
}

function slotHTML(sectionId, slotKey, value, placeholder, disabled = false, locked = false, extra = "") {
  const filled = value !== undefined && value !== null && String(value).trim() !== "";
  const classes = ["slot-btn", filled ? "is-filled" : "", locked ? "is-locked" : "", extra === "ghost" ? "is-ghost" : "", extra === "wide" ? "wide-slot" : ""].filter(Boolean).join(" ");
  return `<button type="button" class="${classes}" data-section-id="${escapeAttr(sectionId)}" data-slot-key="${escapeAttr(slotKey)}" ${disabled ? "disabled" : ""}>${escapeHTML(filled ? value : placeholder)}</button>`;
}

function bindActiveCardControls() {
  const slotButtons = [...els.activeCard.querySelectorAll("[data-slot-key]")];
  activeSlotIndex = clamp(activeSlotIndex, 0, Math.max(slotButtons.length - 1, 0));
  slotButtons.forEach((btn, index) => {
    btn.classList.toggle("is-focused", index === activeSlotIndex);
    btn.addEventListener("pointerdown", event => startSlotHold(event, btn));
    btn.addEventListener("pointermove", moveSlotHold);
    btn.addEventListener("pointerup", event => finishSlotHold(event));
    btn.addEventListener("pointercancel", cancelSlotHold);
    btn.addEventListener("pointerleave", cancelSlotHold);
    btn.addEventListener("click", e => {
      if (slotLongPressClicks.has(btn)) {
        slotLongPressClicks.delete(btn);
        return;
      }
      if (btn.disabled || btn.classList.contains("is-locked") || btn.classList.contains("is-ghost")) return;
      activeSlotIndex = index;
      if (btn.dataset.sectionId === "ifExists" && btn.dataset.chipValue) {
        toggleIfExistsIdea(btn.dataset.chipValue);
        renderConcept();
        return;
      }
      openSlotPrompt(btn, "quick");
    });
  });
  const summaryEdit = els.activeCard.querySelector("#summaryEdit");
  if (summaryEdit) {
    summaryEdit.addEventListener("input", e => {
      const concept = activeConcept();
      if (!concept.summary) concept.summary = {};
      concept.summary.edit = e.target.value;
      touchProject();
    });
  }
  els.activeCard.querySelectorAll(".summary-section").forEach((sectionBtn, index) => {
    sectionBtn.addEventListener("click", () => {
      activeSectionIndex = index;
      activeSlotIndex = 0;
      activeConcept().ui ||= {};
      activeConcept().ui.sectionIndex=activeSectionIndex;
      animateToRendered("down");
    });
  });
}

function startSlotHold(event, button) {
  if (!event.isPrimary || event.button > 0 || button.disabled) return;
  cancelSlotHold();
  const interaction = {
    pointerId: event.pointerId,
    button,
    startX: event.clientX,
    startY: event.clientY,
    timer: 0
  };
  interaction.timer = window.setTimeout(() => {
    if (slotHoldInteraction !== interaction) return;
    slotLongPressClicks.add(button);
    slotHoldInteraction = null;
    openSlotPrompt(button, "deep");
  }, LONG_PRESS_MS);
  slotHoldInteraction = interaction;
}

function moveSlotHold(event) {
  const interaction = slotHoldInteraction;
  if (!interaction || interaction.pointerId !== event.pointerId) return;
  if (Math.hypot(event.clientX - interaction.startX, event.clientY - interaction.startY) > 9) {
    cancelSlotHold();
  }
}

function finishSlotHold(event) {
  if (!slotHoldInteraction || slotHoldInteraction.pointerId !== event.pointerId) return;
  cancelSlotHold();
}

function cancelSlotHold() {
  if (!slotHoldInteraction) return;
  window.clearTimeout(slotHoldInteraction.timer);
  slotHoldInteraction = null;
}

function openSlotPrompt(btn, mode = "quick") {
  const sectionId = btn.dataset.sectionId;
  const slotKey = btn.dataset.slotKey;
  const chipValue = btn.dataset.chipValue;
  const section = sectionDefs.find(s => s.id === sectionId);
  if (!section) return;
  promptContext = { sectionId, slotKey, mode, chipValue };
  activeCategoryId = null;
  focusedChipIndex = 0;

  const wordbank = document.getElementById("cbv2CoreConceptWordbank411");
  const workspace = wordbank?.closest(".cbv2-core-concept-workspace-411");
  coreConceptInlinePrompt411 = Boolean(wordbank && workspace);
  if (coreConceptInlinePrompt411) {
    slotPromptHome411 ||= els.slotPrompt.parentElement;
    wordbank.appendChild(els.slotPrompt);
    workspace.classList.add("is-slot-active-411");
    els.slotPrompt.classList.add("is-core-inline-411");
    els.slotPrompt.classList.toggle("is-deep", mode === "deep");
    renderSlotPrompt();
    const first = els.slotPrompt.querySelector(".chip-btn, .category-btn, .custom-input");
    first?.focus();
    return;
  }

  const rect = btn.getBoundingClientRect();
  els.slotPrompt.style.setProperty("--origin-x", `${rect.left + rect.width / 2}px`);
  els.slotPrompt.style.setProperty("--origin-y", `${rect.top + rect.height / 2}px`);
  renderSlotPrompt();
  els.slotOverlay.classList.add("is-open");
  els.slotOverlay.setAttribute("aria-hidden", "false");
  els.slotPrompt.classList.toggle("is-deep", mode === "deep");
  els.appShell.classList.add("modal-open");
  requestAnimationFrame(() => els.slotPrompt.querySelector(".chip-btn, .category-btn, .custom-input")?.focus());
}

function renderSlotPrompt() {
  const { sectionId, slotKey, mode, chipValue } = promptContext;
  const concept = activeConcept();
  const meta = promptMeta(sectionId, slotKey, chipValue);
  els.slotPromptEyebrow.textContent = mode === "deep" ? "Helper Prompt" : "Quick Fill";
  els.slotPromptTitle.textContent = meta.title;
  els.formulaPreview.textContent = meta.preview;
  els.promptHelp.textContent = mode === "deep" ? meta.deepHelp : meta.help;
  els.categoryRow.innerHTML = "";
  els.chipCloud.innerHTML = "";
  els.promptFoot.textContent = meta.foot || "Tap a chip to fill it. Hold chips later can become a deeper preview system.";
  els.customInput.placeholder = meta.placeholder || "+ type new...";
  els.customInput.value = "";

  if (meta.categories?.length) {
    if (!activeCategoryId) activeCategoryId = meta.categories[0].id;
    els.categoryRow.innerHTML = meta.categories.map(cat => `<button type="button" class="category-btn ${cat.id === activeCategoryId ? "is-active" : ""}" data-category-id="${escapeAttr(cat.id)}">${escapeHTML(cat.label)}</button>`).join("");
    els.categoryRow.querySelectorAll(".category-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategoryId = btn.dataset.categoryId;
        renderSlotPrompt();
      });
    });
    const activeCat = meta.categories.find(cat => cat.id === activeCategoryId) || meta.categories[0];
    renderChips(activeCat.chips, meta);
  } else {
    renderChips(meta.chips || [], meta);
  }
}

function renderChips(chips, meta) {
  const { sectionId, slotKey, chipValue } = promptContext;
  const saved = state.savedChips?.[`${sectionId}:${slotKey}`] || [];
  const unique = [...new Set([...(chips || []), ...saved])];
  const concept = activeConcept();
  const selected = getSlotValue(sectionId, slotKey);
  let selectedList = Array.isArray(selected) ? selected : [selected];
  if (sectionId === "ifExists" && slotKey === "ideas" && chipValue) selectedList = concept.ifExists?.focusedUses?.[chipValue] || [];
  els.chipCloud.innerHTML = unique.map((chip, index) => {
    const isSelected = selectedList.includes(chip) || chip === chipValue;
    const isSaved = saved.includes(chip);
    const count = sectionId === "ifExists" ? (concept.ifExists?.focusedUses?.[chip] || []).length : 0;
    return `<button type="button" class="chip-btn ${index === focusedChipIndex ? "is-focused" : ""} ${isSelected ? "is-selected" : ""} ${index < Math.min(4, unique.length) ? "smart" : ""}" data-chip="${escapeAttr(chip)}">${escapeHTML(chip)}${count ? `<span class="chip-count">· ${count} uses</span>` : ""}${isSaved ? `<span class="chip-count"> saved</span>` : ""}</button>`;
  }).join("");
  els.chipCloud.querySelectorAll(".chip-btn").forEach((btn, index) => {
    btn.addEventListener("click", () => chooseChip(btn.dataset.chip));
    btn.addEventListener("pointerdown", () => {
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => previewChip(btn.dataset.chip), LONG_PRESS_MS + 160);
    });
    btn.addEventListener("pointerup", () => clearTimeout(holdTimer));
    btn.addEventListener("pointercancel", () => clearTimeout(holdTimer));
    btn.addEventListener("pointerleave", () => clearTimeout(holdTimer));
    btn.addEventListener("focus", () => { focusedChipIndex = index; });
  });
}

function promptMeta(sectionId, slotKey, chipValue) {
  const concept = activeConcept();
  const productName = concept.productDelivery?.productName || productNameFrom(concept.productDelivery?.noun, concept.productDelivery?.delivery) || "this product";
  const reliableThing = concept.reliablePattern?.thing || "Thing / Situation";
  const expectation = concept.reliablePattern?.expectation || "Expectation";
  const weirdChange = concept.breakIt?.weirdChange || "Weird Change";

  if (sectionId === "reliablePattern" && slotKey === "thing") {
    return {
      title: "Choose Thing / Situation",
      preview: "[ Thing / Situation ] ALWAYS [ Expectation ]",
      help: "Choose what normally exists before the absurd change.",
      deepHelp: "This slot saves both the item and its category. The Expectation slot will use this choice to suggest normal roles, jobs, and expected results.",
      categories: baseChipBank.reliableThing.categories,
      placeholder: "+ type new thing / situation...",
      foot: "Only one category opens at a time. Custom chips save for reuse."
    };
  }
  if (sectionId === "reliablePattern" && slotKey === "expectation") {
    const chips = smartExpectationChips(reliableThing);
    return {
      title: "Choose Expectation",
      preview: `${reliableThing} ALWAYS [ Expectation ]`,
      help: "Describe the normal role, job, or expected result.",
      deepHelp: "This is the reliable pattern viewers already understand. It should feel ordinary before the Break It page twists it.",
      chips,
      placeholder: "+ type new expectation..."
    };
  }
  if (sectionId === "breakIt" && slotKey === "weirdChange") {
    return {
      title: "Choose Weird Change",
      preview: `WHAT IF ${reliableThing} SUDDENLY [ Weird Change ] INSTEAD`,
      help: "Make the normal pattern break in a specific physical or logical way.",
      deepHelp: "Do not use store/product logic yet. This is just the broken version of the Reliable Pattern.",
      chips: smartWeirdChangeChips(reliableThing, expectation),
      placeholder: "+ type new weird change..."
    };
  }
  if (sectionId === "topic") {
    return {
      title: "Choose Topic",
      preview: "What is this about? [ Topic ]",
      help: "Name the broad issue underneath the premise. Not the argument yet.",
      deepHelp: "Topic can be broad: control, proof, status, lying, beauty, embarrassment. The Argument page turns it into a specific point.",
      chips: smartTopicChips(concept),
      placeholder: "+ type new topic..."
    };
  }
  if (sectionId === "argument") {
    return {
      title: "Choose or write Argument",
      preview: "What’s the argument? [ Argument ]",
      help: "Pick a starter or a saved argument. You can edit the text after choosing.",
      deepHelp: "The argument should be clear, specific, and debatable. It should decide what the ending proves.",
      chips: [...baseChipBank.argumentStarters, ...baseChipBank.fullArguments],
      placeholder: "+ type full argument...",
      foot: "Starter chips keep their blanks so you can edit them in the custom line."
    };
  }
  if (sectionId === "formatBlend" && slotKey === "mainFormat") {
    return {
      title: "Choose Main Format",
      preview: "FILMED LIKE [ Main Format ] BUT STRUCTURED LIKE [ Blend Format ]",
      help: "Main Format = camera language / vibe.",
      deepHelp: "This decides how the viewer feels they are watching it: vlog, interview, court show, documentary, news, etc.",
      chips: baseChipBank.mainFormats,
      placeholder: "+ type main format..."
    };
  }
  if (sectionId === "formatBlend" && slotKey === "blendFormat") {
    const main = concept.formatBlend?.mainFormat || "default";
    return {
      title: "Choose Blend Format",
      preview: `FILMED LIKE ${main || "[ Main Format ]"} BUT STRUCTURED LIKE [ Blend Format ]`,
      help: "Blend Format = structure / beat order.",
      deepHelp: "This later generates the Writing Page containers, so pick the format whose order of reveals helps the episode.",
      chips: baseChipBank.blendFormats[main] || baseChipBank.blendFormats.default,
      placeholder: "+ type blend format..."
    };
  }
  if (sectionId === "productDelivery" && slotKey === "noun") {
    return {
      title: "Choose Noun",
      preview: "[ Noun ] + [ Odd Form of Delivery ] = Product",
      help: "Noun is not the whole product. It is the thing the system is about.",
      deepHelp: "Examples: sneaky links, disrespect, common sense, lies, guilt, beauty, proof. The delivery slot turns it into a product/system.",
      chips: smartNounChips(concept),
      placeholder: "+ type new noun..."
    };
  }
  if (sectionId === "productDelivery" && slotKey === "delivery") {
    return {
      title: "Choose Odd Form of Delivery",
      preview: `${concept.productDelivery?.noun || "[ Noun ]"} + [ Odd Form of Delivery ] = Product`,
      help: "Odd Form of Delivery is not the whole product. It is the official container or delivery method.",
      deepHelp: "Examples: Uber, detector, test, vending machine, subscription, app, hotline, court case, school exam.",
      chips: baseChipBank.deliveries,
      placeholder: "+ type odd delivery..."
    };
  }
  if (sectionId === "productDelivery" && slotKey === "productName") {
    return {
      title: "Rename Product Preview",
      preview: `${concept.productDelivery?.noun || "[ Noun ]"} + ${concept.productDelivery?.delivery || "[ Odd Form of Delivery ]"}`,
      help: "Rename the final display name without changing Noun or Odd Form of Delivery.",
      deepHelp: "Product Name is the clean label used later. The underlying Noun + Delivery stays saved separately.",
      chips: [productNameFrom(concept.productDelivery?.noun, concept.productDelivery?.delivery), `${capitalize(concept.productDelivery?.noun || "")} ${capitalize(concept.productDelivery?.delivery || "")}`].filter(Boolean),
      placeholder: "+ type final product name..."
    };
  }
  if (sectionId === "ifExists" && slotKey === "ideas" && chipValue) {
    return {
      title: `${chipValue} · possible uses`,
      preview: `If ${productName} exists, then ${chipValue} could create...`,
      help: "Tap uses to save or remove them from this idea.",
      deepHelp: "Focused uses are specific ways this broad story material can turn into a beat, object, problem, proof, or consequence.",
      chips: baseChipBank.uses[chipValue] || baseChipBank.uses.default,
      placeholder: "+ type new possible use...",
      foot: "Saved uses show as a tiny count on the idea chip."
    };
  }
  if (sectionId === "ifExists") {
    return {
      title: "Choose If This Exists ideas",
      preview: `If ${productName} exists, then...`,
      help: "Select broad story material created by this product/system.",
      deepHelp: "Tap chip = select. Tap selected chip again = unselect. Hold an idea chip after saving to open possible uses.",
      chips: smartIfExistsChips(concept),
      placeholder: "+ type new idea...",
      foot: "Selected ideas glow and stick."
    };
  }
  if (sectionId === "oddPattern" && slotKey === "who") {
    return {
      title: "Choose Who / What",
      preview: "[ Who / What ] KEEPS [ Action ] UNTIL [ Result ]",
      help: "Choose what keeps repeating inside the story engine.",
      deepHelp: "This can pull from the product name, noun, If This Exists ideas, or groups/characters.",
      chips: smartOddWhoChips(concept),
      placeholder: "+ type who / what..."
    };
  }
  if (sectionId === "oddPattern" && slotKey === "action") {
    return {
      title: "Choose Action",
      preview: `${concept.oddPattern?.who || "[ Who / What ]"} KEEPS [ Action ] UNTIL [ Result ]`,
      help: "Choose the action that repeats again and again.",
      deepHelp: "Action can come from the product function, Weird Change, If This Exists uses, or visible consequences.",
      chips: smartOddActionChips(concept),
      placeholder: "+ type action..."
    };
  }
  if (sectionId === "oddPattern" && slotKey === "result") {
    return {
      title: "Choose Result",
      preview: `${concept.oddPattern?.who || "[ Who / What ]"} KEEPS ${concept.oddPattern?.action || "[ Action ]"} UNTIL [ Result ]`,
      help: "Choose the result the repeated pattern builds toward.",
      deepHelp: "Result can pull from the argument, Weird Change, If This Exists uses, and product consequences.",
      chips: smartOddResultChips(concept),
      placeholder: "+ type result..."
    };
  }
  if (sectionId === "episodeFocus") {
    const map = {
      type: ["Type of Person", "Character archetype, not character name.", baseChipBank.focusTypes],
      context: ["Context", "What is already true about them before the product causes trouble.", smartFocusContextChips(concept)],
      situation: ["Specific Situation", "The exact product-created story problem.", smartFocusSituationChips(concept)],
      consequence: ["Final Consequence", "Specific visible event, reveal, punishment, reversal, or physical result.", smartFocusConsequenceChips(concept)]
    };
    const [title, help, chips] = map[slotKey];
    return {
      title: `Choose ${title}`,
      preview: "[ Type of Person ] + [ Context ] + [ Specific Situation ] + [ Final Consequence ]",
      help,
      deepHelp: `${title} makes the broad concept usable before Environment and Writing. The stronger this is, the easier the next pages become.`,
      chips,
      placeholder: `+ type ${title.toLowerCase()}...`
    };
  }
  return { title: "Fill Slot", preview: "", help: "Choose or type a value.", chips: [], placeholder: "+ type new..." };
}

function chooseChip(chip) {
  const { sectionId, slotKey, chipValue } = promptContext;
  if (sectionId === "argument" && chip.includes("___")) {
    els.customInput.value = chip;
    els.customInput.focus();
    els.customInput.select();
    return;
  }
  if (sectionId === "ifExists" && slotKey === "ideas" && chipValue) {
    toggleFocusedUse(chipValue, chip);
    renderSlotPrompt();
    renderConcept();
    return;
  }
  if (sectionId === "ifExists" && slotKey === "ideas") {
    toggleIfExistsIdea(chip);
    renderSlotPrompt();
    renderConcept();
    return;
  }
  setSlotValue(sectionId, slotKey, chip);
  const nextSlot = autoNextSlot(sectionId, slotKey);
  pulseCurrentSlot(sectionId, slotKey);
  closeSlotPrompt();
  renderConcept();
  if (nextSlot) openNextSlotAfterRender(sectionId, nextSlot);
}
function autoNextSlot(sectionId, slotKey) {
  if (sectionId === "oddPattern" && slotKey === "who") return "action";
  if (sectionId === "oddPattern" && slotKey === "action") return "result";
  return null;
}

function openNextSlotAfterRender(sectionId, slotKey) {
  setTimeout(() => {
    const btn = els.activeCard.querySelector(`[data-section-id="${cssEscape(sectionId)}"][data-slot-key="${cssEscape(slotKey)}"]`);
    if (!btn || btn.disabled || btn.classList.contains("is-ghost")) return;
    const slots = [...els.activeCard.querySelectorAll("[data-slot-key]:not(:disabled):not(.is-locked):not(.is-ghost)")];
    activeSlotIndex = Math.max(0, slots.indexOf(btn));
    btn.classList.add("is-focused");
    openSlotPrompt(btn, "quick");
  }, 240);
}

function saveCustomChip() {
  if (!promptContext) return;
  const value = els.customInput.value.trim();
  if (!value) return;
  const key = `${promptContext.sectionId}:${promptContext.slotKey}`;
  if (!state.savedChips[key]) state.savedChips[key] = [];
  if (!state.savedChips[key].includes(value)) state.savedChips[key].push(value);
  chooseChip(value);
}

function previewChip(chip) {
  // Lightweight preview behavior for this prototype: turn the held chip into the custom input so the user can refine it.
  els.customInput.value = chip;
  els.customInput.focus();
  els.customInput.select();
}

function closeSlotPrompt() {
  promptContext = null;
  const workspace = els.slotPrompt.closest(".cbv2-core-concept-workspace-411");
  workspace?.classList.remove("is-slot-active-411");
  els.slotPrompt.classList.remove("is-deep", "is-core-inline-411");
  if (coreConceptInlinePrompt411 && slotPromptHome411) slotPromptHome411.appendChild(els.slotPrompt);
  coreConceptInlinePrompt411 = false;
  els.slotOverlay.classList.remove("is-open");
  els.slotOverlay.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
  activeCategoryId = null;
  focusedChipIndex = 0;
}

function getSlotValue(sectionId, slotKey) {
  const concept = activeConcept();
  switch (sectionId) {
    case "reliablePattern": return concept.reliablePattern?.[slotKey];
    case "breakIt": return slotKey === "thing" ? (concept.reliablePattern?.thing || concept.breakIt?.thing) : concept.breakIt?.[slotKey];
    case "topic": return concept.topic?.topic;
    case "argument": return concept.argument?.argument;
    case "formatBlend": return concept.formatBlend?.[slotKey];
    case "productDelivery": return concept.productDelivery?.[slotKey];
    case "ifExists": return concept.ifExists?.ideas || [];
    case "oddPattern": return concept.oddPattern?.[slotKey];
    case "episodeFocus": return concept.episodeFocus?.[slotKey];
    default: return "";
  }
}

function setSlotValue(sectionId, slotKey, value) {
  const concept = activeConcept();
  if (sectionId === "reliablePattern") {
    concept.reliablePattern ||= {};
    concept.reliablePattern[slotKey] = value;
    if (slotKey === "thing") {
      const category = findReliableCategory(value);
      concept.reliablePattern.thingCategory = category?.label || "Custom";
      concept.breakIt ||= {};
      concept.breakIt.thing = value;
    }
  }
  if (sectionId === "breakIt") {
    concept.breakIt ||= {};
    concept.breakIt.thing = concept.reliablePattern?.thing || concept.breakIt.thing || value;
    if (slotKey !== "thing") concept.breakIt[slotKey] = value;
  }
  if (sectionId === "topic") concept.topic = { topic: value };
  if (sectionId === "argument") concept.argument = { argument: value };
  if (sectionId === "formatBlend") {
    concept.formatBlend ||= {};
    concept.formatBlend[slotKey] = value;
    if (slotKey === "mainFormat" && concept.formatBlend.blendFormat && !(baseChipBank.blendFormats[value] || []).includes(concept.formatBlend.blendFormat)) {
      // Keep the old blend if custom, but let new suggestions change around it.
    }
  }
  if (sectionId === "productDelivery") {
    concept.productDelivery ||= {};
    concept.productDelivery[slotKey] = value;
    if ((slotKey === "noun" || slotKey === "delivery") && concept.productDelivery.noun && concept.productDelivery.delivery && !concept.productDelivery.productName) {
      concept.productDelivery.productName = productNameFrom(concept.productDelivery.noun, concept.productDelivery.delivery);
    }
  }
  if (sectionId === "oddPattern") {
    concept.oddPattern ||= { revealStep: 0 };
    concept.oddPattern[slotKey] = value;
    if (slotKey === "who") concept.oddPattern.revealStep = Math.max(concept.oddPattern.revealStep || 0, 1);
    if (slotKey === "action") concept.oddPattern.revealStep = Math.max(concept.oddPattern.revealStep || 0, 2);
    if (slotKey === "result") concept.oddPattern.revealStep = 2;
  }
  if (sectionId === "episodeFocus") {
    concept.episodeFocus ||= {};
    concept.episodeFocus[slotKey] = value;
  }
  touchProject();
}

function toggleIfExistsIdea(idea) {
  const concept = activeConcept();
  concept.ifExists ||= { ideas: [], focusedUses: {} };
  if (!Array.isArray(concept.ifExists.ideas)) concept.ifExists.ideas = [];
  const idx = concept.ifExists.ideas.indexOf(idea);
  if (idx >= 0) concept.ifExists.ideas.splice(idx, 1);
  else concept.ifExists.ideas.push(idea);
  touchProject();
}

function toggleFocusedUse(idea, use) {
  const concept = activeConcept();
  concept.ifExists ||= { ideas: [], focusedUses: {} };
  concept.ifExists.focusedUses ||= {};
  if (!concept.ifExists.focusedUses[idea]) concept.ifExists.focusedUses[idea] = [];
  const list = concept.ifExists.focusedUses[idea];
  const idx = list.indexOf(use);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(use);
  touchProject();
}

function focusOrOpenSlot() {
  const slots = [...els.activeCard.querySelectorAll("[data-slot-key]:not(:disabled):not(.is-locked):not(.is-ghost)")];
  if (!slots.length) return;
  slots.forEach(btn => btn.classList.remove("is-focused"));
  activeSlotIndex = clamp(activeSlotIndex, 0, slots.length - 1);
  slots[activeSlotIndex].classList.add("is-focused");
  openSlotPrompt(slots[activeSlotIndex], "quick");
}

function pulseCurrentSlot(sectionId, slotKey) {
  setTimeout(() => {
    const btn = els.activeCard.querySelector(`[data-section-id="${cssEscape(sectionId)}"][data-slot-key="${cssEscape(slotKey)}"]`);
    if (!btn) return;
    btn.classList.add("pulse");
    setTimeout(() => btn.classList.remove("pulse"), 650);
  }, 40);
}

function touchProject() {
  const project = activeProject();
  if (project) project.updatedAt = Date.now();
  saveState();
}

function countCompleteSections(concept) {
  return sectionDefs.filter(section => section.complete(concept || {})).length;
}

function renderEdges(concept) {
  const section = sectionDefs[activeSectionIndex];
  const complete = section.complete(concept);
  const hasNext = activeSectionIndex < sectionDefs.length - 1;
  const hasPrev = activeSectionIndex > 0;
  els.edgeUp.classList.toggle("is-on", hasNext && (complete || section.id === "oddPattern"));
  els.edgeDown.classList.toggle("is-on", hasPrev);
  els.edgeRight.classList.toggle("is-on", activeSectionIndex === sectionDefs.length - 1 || countCompleteSections(concept) >= 6);
}

function moveSection(delta) {
  if (isAnimatingSection) return;
  const concept = activeConcept();
  const section = sectionDefs[activeSectionIndex];

  if (delta > 0 && section.id === "oddPattern") {
    concept.oddPattern ||= { revealStep: 0 };
    const step = concept.oddPattern.revealStep || 0;
    if (step < 1 && concept.oddPattern.who) {
      concept.oddPattern.revealStep = 1;
      touchProject();
      animateToRendered("up");
      return;
    }
    if (step < 2 && concept.oddPattern.action) {
      concept.oddPattern.revealStep = 2;
      touchProject();
      animateToRendered("up");
      return;
    }
  }

  const next = clamp(activeSectionIndex + delta, 0, sectionDefs.length - 1);
  if (next === activeSectionIndex) return;
  activeSectionIndex = next;
  activeSlotIndex = 0;
  activeConcept().ui ||= {};
  activeConcept().ui.sectionIndex=activeSectionIndex;
  animateToRendered(delta > 0 ? "up" : "down");
}

function resetStageMotionVars() {
  els.activeCard.style.setProperty("--drag-x", "0px");
  els.activeCard.style.setProperty("--drag-y", "0px");
  els.activeCard.style.setProperty("--tilt-x", "0deg");
  els.conceptStage.style.setProperty("--peek-x", "0px");
  els.conceptStage.style.setProperty("--peek-y", "0px");
  els.conceptStage.style.setProperty("--swipe-glow-x", "0px");
  els.conceptStage.style.setProperty("--swipe-glow-y", "0px");
}

function animateToRendered(direction) {
  isAnimatingSection = true;
  els.conceptStage.classList.remove("animating-up", "animating-down", "animating-right", "settle-up", "settle-down", "settle-right");
  void els.conceptStage.offsetWidth;
  els.conceptStage.classList.add(direction === "up" ? "animating-up" : direction === "right" ? "animating-right" : "animating-down");
  setTimeout(() => {
    els.conceptStage.classList.remove("animating-up", "animating-down", "animating-right");
    resetStageMotionVars();
    renderConcept();
    els.conceptStage.classList.add(direction === "up" ? "settle-up" : direction === "right" ? "settle-right" : "settle-down");
    setTimeout(() => els.conceptStage.classList.remove("settle-up", "settle-down", "settle-right"), 360);
    isAnimatingSection = false;
  }, 430);
}

function trySendToEnvironment() {
  if (isAnimatingSection) return;
  els.appShell.classList.add("preparing-environment-transition");
  animateToRendered("right");
  setTimeout(() => switchScreen("environment", "concept-to-environment"), 300);
  setTimeout(() => els.appShell.classList.remove("preparing-environment-transition"), 760);
}

function isConceptInteractiveTarget(target) {
  return Boolean(target?.closest?.("button, input, textarea, select, a, [contenteditable='true'], .slot-prompt"));
}

function startStageGesture(e) {
  if (isAnimatingSection || isConceptInteractiveTarget(e.target)) return;
  const card = e.target.closest?.('.active-card');
  if (!card) return;
  dragStart = {
    x: e.clientX,
    y: e.clientY,
    t: Date.now(),
    active: true,
    claimed: false,
    pointerId: e.pointerId
  };
}
function moveStageGesture(e) {
  if (!dragStart?.active || dragStart.pointerId !== e.pointerId) return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  const distance = Math.hypot(dx, dy);
  if (!dragStart.claimed) {
    if (distance < 10) return;
    if (Math.abs(dx) >= Math.abs(dy)) {
      cancelStageGesture();
      return;
    }
    dragStart.claimed = true;
    els.conceptStage.setPointerCapture?.(e.pointerId);
  }
  e.preventDefault();
  const dampY = clamp(dy * 0.30, -82, 82);
  els.activeCard.style.setProperty("--drag-y", `${dampY}px`);
  els.activeCard.style.setProperty("--tilt-x", `${clamp(-dy / 26, -4, 4)}deg`);
  els.conceptStage.style.setProperty("--peek-y", `${clamp(dy * 0.18, -36, 36)}px`);
  els.conceptStage.style.setProperty("--swipe-glow-y", `${clamp(dy * 0.22, -48, 48)}px`);
}
function endStageGesture(e) {
  if (!dragStart?.active || dragStart.pointerId !== e.pointerId) return;
  const gesture = dragStart;
  const dx = e.clientX - gesture.x;
  const dy = e.clientY - gesture.y;
  const dt = Date.now() - gesture.t;
  dragStart = null;
  resetStageMotionVars();
  if (!gesture.claimed || dt > 1100 || Math.abs(dy) < 48 || Math.abs(dy) <= Math.abs(dx)) return;
  dy < 0 ? moveSection(1) : moveSection(-1);
}
function cancelStageGesture() {
  dragStart = null;
  resetStageMotionVars();
}

function handleKeyboard(e) {
  const overlayOpen = els.slotOverlay.classList.contains("is-open") || els.projectOptions.classList.contains("is-open") || els.envPromptOverlay.classList.contains("is-open") || els.keyOverlay.classList.contains("is-open");
  const targetIsInput = e.target.matches("input, textarea");

  if (els.slotOverlay.classList.contains("is-open")) {
    handlePromptKeyboard(e);
    return;
  }
  if (overlayOpen) {
    if (e.key === "Escape") {
      closeSlotPrompt();
      closeOptions();
      closeEnvPrompt();
      closeStageOverlay(els.keyOverlay);
    }
    return;
  }
  if (targetIsInput) return;

  if (e.key === "?" || (e.key.toLowerCase() === "k" && e.metaKey)) {
    openStageOverlay(els.keyOverlay);
    return;
  }

  if (currentScreen === "hub") {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") focusProject(1);
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") focusProject(-1);
    if (e.key === "Enter") switchScreen("concept");
    if (e.key.toLowerCase() === "n") createAndOpenBoard();
    if (e.key.toLowerCase() === "r") openOptions(activeProjectId);
    if (e.key.toLowerCase() === "d") duplicateFocusedProject();
    if (e.key === "Delete" || e.key === "Backspace") openOptions(activeProjectId);
    return;
  }

  if (currentScreen === "concept") {
    if (e.key === "ArrowUp") { e.preventDefault(); moveSection(-1); }
    if (e.key === "ArrowDown") { e.preventDefault(); moveSection(1); }
    if (e.key === "ArrowRight") { e.preventDefault(); trySendToEnvironment(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); moveSection(-1); }
    if (e.key === "Enter") { e.preventDefault(); focusOrOpenSlot(); }
    if (e.key === "Escape") switchScreen("hub");
    if (e.key === "Tab") { e.preventDefault(); cycleSlot(e.shiftKey ? -1 : 1); }
    return;
  }

  if (currentScreen === "environment") {
    handleEnvironmentKeyboard(e);
  }
}

function handlePromptKeyboard(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeSlotPrompt();
    return;
  }
  if (e.key === "Tab") return;
  if (e.target.matches("input")) return;
  const chips = [...els.chipCloud.querySelectorAll(".chip-btn")];
  if (!chips.length) return;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    e.preventDefault();
    focusedChipIndex = clamp(focusedChipIndex + 1, 0, chips.length - 1);
    renderSlotPrompt();
    els.chipCloud.querySelectorAll(".chip-btn")[focusedChipIndex]?.focus();
  }
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    e.preventDefault();
    focusedChipIndex = clamp(focusedChipIndex - 1, 0, chips.length - 1);
    renderSlotPrompt();
    els.chipCloud.querySelectorAll(".chip-btn")[focusedChipIndex]?.focus();
  }
  if (e.key === "Enter") {
    e.preventDefault();
    const chip = chips[focusedChipIndex]?.dataset.chip;
    if (chip) chooseChip(chip);
  }
}

function cycleSlot(delta) {
  const slots = [...els.activeCard.querySelectorAll("[data-slot-key]:not(:disabled):not(.is-locked):not(.is-ghost)")];
  if (!slots.length) return;
  activeSlotIndex = (activeSlotIndex + delta + slots.length) % slots.length;
  slots.forEach((btn, index) => btn.classList.toggle("is-focused", index === activeSlotIndex));
  slots[activeSlotIndex].scrollIntoView?.({ block: "nearest", inline: "nearest", behavior: "smooth" });
}

function focusProject(delta) {
  focusedProjectIndex = clamp(focusedProjectIndex + delta, 0, state.projects.length - 1);
  activeProjectId = state.projects[focusedProjectIndex]?.id || activeProjectId;
  saveState();
  renderHub();
  const card = els.projectList.querySelector(`[data-project-id="${cssEscape(activeProjectId)}"]`);
  card?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function openStageOverlay(overlay) {
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");
}
function closeStageOverlay(overlay) {
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
}


/* Environment Builder */
function activeEnvironment() {
  const project = activeProject();
  if (!project.environment) {
    project.environment = {
      name: "",
      items: [],
      snap: true
    };
  }
  if (!Array.isArray(project.environment.items)) project.environment.items = [];
  if (project.environment.snap === undefined) project.environment.snap = true;
  snapEnabled = Boolean(project.environment.snap);
  return project.environment;
}

function renderEnvironment() {
  const project = activeProject();
  if (!project) return;
  const env = activeEnvironment();
  els.environmentProjectTitle.textContent = project.name;
  els.environmentNameInput.value = env.name || "";
  els.gridWatermark.textContent = env.name || "Environment";
  els.environmentStage.classList.toggle("has-grid", Boolean(env.name));
  els.snapToggleBtn.textContent = snapEnabled ? "Snap On" : "Snap Off";
  renderEnvironmentItems();
  saveState();
  if (!env.name) setTimeout(() => els.environmentNameInput.focus(), 220);
}

function saveEnvironmentName() {
  const env = activeEnvironment();
  const next = els.environmentNameInput.value.trim();
  if (!next) return;
  env.name = next;
  touchProject();
  renderEnvironment();
}

function handleEnvironmentNameKeydown(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    saveEnvironmentName();
  }
  if (e.key === "Escape") switchScreen("concept");
}

function renderEnvironmentItems() {
  const env = activeEnvironment();
  const existing = [...els.environmentGrid.querySelectorAll(".env-item")];
  existing.forEach(el => el.remove());
  env.items.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `env-item ${item.type || "object"} ${item.type === "object" && item.object?.shape ? `shape-${item.object.shape}` : ""}`;
    btn.dataset.itemId = item.id;
    btn.dataset.kindIcon = envIcon(item.type);
    btn.style.left = `${item.x}%`;
    btn.style.top = `${item.y}%`;
    btn.textContent = item.name || item.type;
    btn.classList.toggle("is-selected", item.id === selectedEnvItemId);
    btn.addEventListener("click", e => {
      e.stopPropagation();
      selectedEnvItemId = item.id;
      renderEnvironmentItems();
    });
    btn.addEventListener("dblclick", e => {
      e.stopPropagation();
      if (item.type === "object") {
        startObjectCreator31(item);
      } else {
        openEnvPrompt("edit", item.id);
      }
    });
    btn.addEventListener("pointerdown", e => startEnvItemDrag(e, item.id));
    els.environmentGrid.appendChild(btn);
  });
  els.gridHint.textContent = env.items.length ? "Tap item to select. Drag to move. Double tap to edit. Hold empty grid to add." : "Hold empty grid to add. Drag items to stage them.";
}

function envIcon(type) {
  return { person: "👤", object: "▣", camera: "◉", path: "↝" }[type] || "▣";
}

function handleEnvironmentKeyboard(e) {
  const env = activeEnvironment();
  const targetIsInput = e.target.matches("input, textarea");
  if (targetIsInput) return;
  if (e.key === "Escape") { e.preventDefault(); switchScreen("concept"); return; }
  if (e.key.toLowerCase() === "s") { e.preventDefault(); toggleSnap(); return; }
  if (e.key === "Enter") { e.preventDefault(); selectedEnvItemId ? openEnvPrompt("edit", selectedEnvItemId) : openEnvPrompt("add"); return; }
  if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); deleteSelectedEnvItem(); return; }
  if (e.key === " ") { e.preventDefault(); playEnvironmentPreview(); return; }
  if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    const item = env.items.find(it => it.id === selectedEnvItemId) || env.items[0];
    if (!item) return;
    selectedEnvItemId = item.id;
    const step = e.shiftKey ? 5 : 1;
    if (e.key === "ArrowLeft") item.x = clamp(item.x - step, 4, 96);
    if (e.key === "ArrowRight") item.x = clamp(item.x + step, 4, 96);
    if (e.key === "ArrowUp") item.y = clamp(item.y - step, 4, 96);
    if (e.key === "ArrowDown") item.y = clamp(item.y + step, 4, 96);
    touchProject();
    renderEnvironmentItems();
  }
}

function toggleSnap() {
  const env = activeEnvironment();
  snapEnabled = !snapEnabled;
  env.snap = snapEnabled;
  els.snapToggleBtn.textContent = snapEnabled ? "Snap On" : "Snap Off";
  touchProject();
}

function startGridPointer(e) {
  if (e.target.closest("button, input, textarea, .env-item")) return;
  pendingEnvPoint = pointFromGridEvent(e);
  clearTimeout(gridHoldTimer);
  gridHoldFired = false;
  gridHoldTimer = setTimeout(() => {
    gridHoldFired = true;
    openEnvPrompt("add");
  }, LONG_PRESS_MS);
}

function moveGridPointer(e) {
  if (!gridHoldTimer) return;
  const p = pointFromGridEvent(e);
  const moved = Math.abs(p.x - pendingEnvPoint.x) + Math.abs(p.y - pendingEnvPoint.y);
  if (moved > 4) {
    clearTimeout(gridHoldTimer);
    gridHoldTimer = null;
  }
}

function endGridPointer(e) {
  clearTimeout(gridHoldTimer);
  gridHoldTimer = null;
  if (!gridHoldFired && e.target === els.environmentGrid) {
    selectedEnvItemId = null;
    renderEnvironmentItems();
  }
  setTimeout(() => gridHoldFired = false, 0);
}

function cancelGridPointer() {
  clearTimeout(gridHoldTimer);
  gridHoldTimer = null;
  gridHoldFired = false;
}

function startEnvItemDrag(e, itemId) {
  e.stopPropagation();
  clearTimeout(gridHoldTimer);
  const env = activeEnvironment();
  const item = env.items.find(it => it.id === itemId);
  if (!item) return;
  selectedEnvItemId = itemId;
  envDrag = { itemId, startX: e.clientX, startY: e.clientY, moved: false };
  const el = e.currentTarget;
  el.setPointerCapture?.(e.pointerId);
  el.classList.add("is-dragging");
  els.environmentGrid.classList.add("is-dragging");
}

// shared grid pointer move also updates active item drag
const originalMoveGridPointer = moveGridPointer;
moveGridPointer = function(e) {
  if (envDrag) {
    const env = activeEnvironment();
    const item = env.items.find(it => it.id === envDrag.itemId);
    if (!item) return;
    let point = pointFromGridEvent(e);
    if (snapEnabled && !e.shiftKey) point = snapPoint(point);
    item.x = point.x;
    item.y = point.y;
    envDrag.moved = true;
    renderEnvironmentItems();
    const el = els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`);
    el?.classList.add("is-dragging");
    els.environmentGrid.classList.add("is-dragging");
    return;
  }
  originalMoveGridPointer(e);
};

const originalEndGridPointer = endGridPointer;
endGridPointer = function(e) {
  if (envDrag) {
    const draggedId = envDrag.itemId;
    envDrag = null;
    els.environmentGrid.classList.remove("is-dragging");
    selectedEnvItemId = draggedId;
    touchProject();
    renderEnvironmentItems();
    return;
  }
  originalEndGridPointer(e);
};

function pointFromGridEvent(e) {
  const rect = els.environmentGrid.getBoundingClientRect();
  return {
    x: clamp(((e.clientX - rect.left) / rect.width) * 100, 4, 96),
    y: clamp(((e.clientY - rect.top) / rect.height) * 100, 6, 94)
  };
}

function snapPoint(point) {
  return {
    x: clamp(Math.round(point.x / 5) * 5, 4, 96),
    y: clamp(Math.round(point.y / 5) * 5, 6, 94)
  };
}

function openEnvPrompt(mode = "add", itemId = null) {
  const env = activeEnvironment();
  editingEnvItemId = itemId;
  const item = itemId ? env.items.find(it => it.id === itemId) : null;
  currentEnvType = item?.type || currentEnvType || "person";
  els.envPromptEyebrow.textContent = mode === "edit" ? "Edit Grid Item" : "Add to Environment";
  els.envPromptTitle.textContent = mode === "edit" ? `Edit ${item?.name || "item"}` : "Add to Environment";
  els.envPromptHelp.textContent = mode === "edit" ? "Rename, change type, or delete this grid item." : "Choose People, Objects, Camera, or Path, then type the name.";
  els.envItemInput.value = item?.name || "";
  els.deleteEnvItemBtn.style.display = mode === "edit" ? "block" : "none";
  setEnvType(currentEnvType);
  els.envPromptOverlay.classList.add("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");
  setTimeout(() => els.envItemInput.focus(), 70);
}

function setEnvType(type) {
  currentEnvType = type || "person";
  els.envChoiceRow.querySelectorAll(".env-type").forEach(btn => btn.classList.toggle("is-selected", btn.dataset.envType === currentEnvType));
  const placeholders = {
    person: "Maya, interviewer, mom, host...",
    object: "phone, receipt, school app, mic...",
    camera: "main camera, hallway camera...",
    path: "walk path, fall path, exit path..."
  };
  els.envItemInput.placeholder = placeholders[currentEnvType] || "type name...";
}

function closeEnvPrompt() {
  els.envPromptOverlay.classList.remove("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
  editingEnvItemId = null;
}

function saveEnvItemFromPrompt() {
  const env = activeEnvironment();
  const name = els.envItemInput.value.trim() || defaultEnvName(currentEnvType);
  if (editingEnvItemId) {
    const item = env.items.find(it => it.id === editingEnvItemId);
    if (item) {
      item.name = name;
      item.type = currentEnvType;
      selectedEnvItemId = item.id;
    }
  } else {
    let point = pendingEnvPoint || { x: 50, y: 50 };
    if (snapEnabled) point = snapPoint(point);
    const item = {
      id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      type: currentEnvType,
      name,
      x: point.x,
      y: point.y
    };
    env.items.push(item);
    selectedEnvItemId = item.id;
  }
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function defaultEnvName(type) {
  return { person: "New Person", object: "New Object", camera: "Camera", path: "Path" }[type] || "New Item";
}

function deleteEnvItemFromPrompt() {
  if (!editingEnvItemId) return closeEnvPrompt();
  const env = activeEnvironment();
  env.items = env.items.filter(item => item.id !== editingEnvItemId);
  if (selectedEnvItemId === editingEnvItemId) selectedEnvItemId = null;
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function deleteSelectedEnvItem() {
  if (!selectedEnvItemId) return;
  const env = activeEnvironment();
  env.items = env.items.filter(item => item.id !== selectedEnvItemId);
  selectedEnvItemId = null;
  touchProject();
  renderEnvironmentItems();
}

function playEnvironmentPreview() {
  els.gridShell.classList.add("env-play-pulse");
  setTimeout(() => els.gridShell.classList.remove("env-play-pulse"), 820);
}

/* Smart chips */
function smartExpectationChips(thing) {
  return unique([...(baseChipBank.expectations[thing] || baseChipBank.expectations.default), ...baseChipBank.expectations.default]);
}
function smartWeirdChangeChips(thing, expectation) {
  const base = baseChipBank.weirdChanges[thing] || baseChipBank.weirdChanges.default;
  const expectationBased = expectation ? [`stops ${expectation}`, `exposes who expected it to ${expectation}`, `punishes people for expecting it to ${expectation}`] : [];
  return unique([...base, ...expectationBased, ...baseChipBank.weirdChanges.default]);
}
function smartTopicChips(concept) {
  const text = `${concept.reliablePattern?.thing || ""} ${concept.breakIt?.weirdChange || ""}`.toLowerCase();
  const smart = [];
  if (text.includes("proof") || text.includes("receipt") || text.includes("expose")) smart.push("proof", "embarrassment", "lying");
  if (text.includes("beauty") || text.includes("lash") || text.includes("wig")) smart.push("beauty", "image", "status");
  if (text.includes("control") || text.includes("remote")) smart.push("control", "power", "responsibility");
  if (text.includes("aunt") || text.includes("disrespect")) smart.push("respect", "family image", "guilt");
  return unique([...smart, ...baseChipBank.topics]);
}
function smartNounChips(concept) {
  return unique([concept.topic?.topic, concept.reliablePattern?.thing, ...(concept.ifExists?.ideas || []), ...baseChipBank.nouns].filter(Boolean));
}
function smartIfExistsChips(concept) {
  const product = concept.productDelivery || {};
  const noun = product.noun || "";
  const delivery = product.delivery || "";
  const chips = [];
  if (noun.includes("sneaky") || delivery.toLowerCase() === "uber") chips.push(...baseChipBank.ifExistsDefaults);
  if (delivery.toLowerCase().includes("app")) chips.push("notifications", "public screenshots", "wrong recipient", "account settings", "receipts", "location sharing");
  if (delivery.toLowerCase().includes("test")) chips.push("passing scores", "failed results", "retakes", "cheating", "test proctors", "public scoreboards");
  if (delivery.toLowerCase().includes("detector")) chips.push("false alarms", "detector beeping", "evidence lights", "calibration", "people avoiding sensors");
  return unique([...chips, ...baseChipBank.ifExistsDefaults, "rules", "bad reviews", "proof", "fake profiles", "customer service"]);
}
function smartOddWhoChips(concept) {
  return unique([...(concept.ifExists?.ideas || []), concept.productDelivery?.productName, concept.productDelivery?.noun, concept.reliablePattern?.thing, ...baseChipBank.oddWho].filter(Boolean));
}
function smartOddActionChips(concept) {
  const uses = Object.values(concept.ifExists?.focusedUses || {}).flat();
  return unique([concept.breakIt?.weirdChange, ...uses, ...baseChipBank.oddActions].filter(Boolean));
}
function smartOddResultChips(concept) {
  const argument = concept.argument?.argument;
  const argResults = argument ? [`${argument.toLowerCase().replace(/[.!?]$/, "")}`, "the argument becomes visible"] : [];
  return unique([...(concept.ifExists?.ideas || []), concept.breakIt?.weirdChange, ...argResults, ...baseChipBank.oddResults].filter(Boolean));
}
function smartFocusContextChips(concept) {
  return unique([concept.argument?.argument, concept.topic?.topic ? `they are already dealing with ${concept.topic.topic}` : null, ...baseChipBank.focusContexts].filter(Boolean));
}
function smartFocusSituationChips(concept) {
  const product = concept.productDelivery?.productName || "the product";
  return unique([`${product} creates proof at the wrong time`, `${product} exposes the wrong person`, ...(concept.ifExists?.ideas || []).map(idea => `${idea} becomes the problem`), ...baseChipBank.focusSituations]);
}
function smartFocusConsequenceChips(concept) {
  return unique([...(concept.ifExists?.ideas || []).map(idea => `${idea} becomes public`), ...baseChipBank.focusConsequences]);
}

function findReliableCategory(value) {
  return baseChipBank.reliableThing.categories.find(cat => cat.chips.includes(value));
}

/* Summaries */
function summaryReliable(concept) {
  const r = concept.reliablePattern || {};
  if (!r.thing && !r.expectation) return "Not filled yet.";
  return `${r.thing || "[ Thing / Situation ]"} ALWAYS ${r.expectation || "[ Expectation ]"}`;
}
function summaryBreak(concept) {
  const b = concept.breakIt || {};
  const thing = concept.reliablePattern?.thing || b.thing || "[ Thing / Situation ]";
  if (!b.weirdChange) return "Not filled yet.";
  return `WHAT IF ${thing} SUDDENLY ${b.weirdChange} INSTEAD`;
}
function summaryFormat(concept) {
  const f = concept.formatBlend || {};
  if (!f.mainFormat && !f.blendFormat) return "Not filled yet.";
  return `FILMED LIKE ${f.mainFormat || "[ Main Format ]"} BUT STRUCTURED LIKE ${f.blendFormat || "[ Blend Format ]"}`;
}
function summaryProduct(concept) {
  const p = concept.productDelivery || {};
  if (!p.noun && !p.delivery) return "Not filled yet.";
  return `${p.noun || "[ Noun ]"} + ${p.delivery || "[ Odd Form of Delivery ]"} = ${p.productName || productNameFrom(p.noun, p.delivery) || "Product"}`;
}
function summaryIfExists(concept) {
  const ideas = concept.ifExists?.ideas || [];
  if (!ideas.length) return "Not filled yet.";
  return ideas.map(idea => {
    const uses = concept.ifExists?.focusedUses?.[idea] || [];
    return uses.length ? `${idea} (${uses.length} uses)` : idea;
  }).join(", ");
}
function summaryOdd(concept) {
  const o = concept.oddPattern || {};
  if (!o.who && !o.action && !o.result) return "Not filled yet.";
  return `${o.who || "[ Who / What ]"} KEEPS ${o.action || "[ Action ]"} UNTIL ${o.result || "[ Result ]"}`;
}
function summaryEpisode(concept) {
  const e = concept.episodeFocus || {};
  if (!e.type && !e.context && !e.situation && !e.consequence) return "Not filled yet.";
  return `${e.type || "[ Type of Person ]"} + ${e.context || "[ Context ]"} + ${e.situation || "[ Specific Situation ]"} + ${e.consequence || "[ Final Consequence ]"}`;
}

/* Utilities */
function productNameFrom(noun, delivery) {
  if (!noun || !delivery) return "";
  return `${titleCase(noun)} ${titleCase(delivery)}`.replace(/\s+/g, " ").trim();
}
function timeAgo(ts) {
  const diff = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
function unique(list) { return [...new Set(list.filter(Boolean).map(item => String(item).trim()).filter(Boolean))]; }
function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
function escapeHTML(value = "") {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}
function escapeAttr(value = "") { return escapeHTML(value); }
function titleCase(value = "") {
  return String(value).split(/\s+/).map(word => word ? word[0].toUpperCase() + word.slice(1) : "").join(" ");
}
function capitalize(value = "") {
  const str = String(value).trim();
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
}

function cssEscape(value = "") {
  if (window.CSS && typeof window.CSS.escape === "function") return window.CSS.escape(String(value));
  return String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}


/* MOBILE TEST 21 PATCH: build from mobile_test_18 base, people system only */
let personPromptMode = "choose";
let personDraft = null;
let activePersonId = null;
let bodyEditorMode = "body";
let bodyHoldTimer = null;
let bodyPreviewSwipe = null;
let lastEnvDragEndedAt = 0;
let startedItemDragMoved = false;

const BODY_PARTS = [
  { id: "head", label: "Head" },
  { id: "brain", label: "Brain" },
  { id: "neck", label: "Neck" },
  { id: "chest", label: "Chest" },
  { id: "torso", label: "Torso" },
  { id: "leftArm", label: "Left Arm" },
  { id: "rightArm", label: "Right Arm" },
  { id: "leftHand", label: "Left Hand" },
  { id: "rightHand", label: "Right Hand" },
  { id: "hips", label: "Hips" },
  { id: "leftLeg", label: "Left Leg" },
  { id: "rightLeg", label: "Right Leg" },
  { id: "leftFoot", label: "Left Foot" },
  { id: "rightFoot", label: "Right Foot" }
];

const SKIN_SWATCHES = [
  { name: "deep brown", value: "#4b2b1f" },
  { name: "brown", value: "#6f422f" },
  { name: "golden brown", value: "#9a6449" },
  { name: "tan", value: "#bd8662" },
  { name: "light", value: "#d6a47d" }
];

function ensurePeoplePromptMount() {
  const modal = els.envPromptOverlay?.querySelector(".env-prompt");
  if (!modal || document.getElementById("peoplePromptMount")) return;
  const mount = document.createElement("div");
  mount.id = "peoplePromptMount";
  mount.className = "people-prompt-mount";
  els.envChoiceRow.insertAdjacentElement("afterend", mount);
}

init = function() {
  ensurePeoplePromptMount();
  renderHub();
  renderConcept();
  bindEvents();
  saveState();
};

function newBlankPersonData() {
  return {
    name: "",
    role: "",
    motion: "still",
    gender: "",
    skinColor: "",
    setupComplete: false,
    selectedParts: [],
    parts: {},
    clothingGroups: [],
    heldObjects: []
  };
}

function ensurePersonData(item) {
  if (!item.person) item.person = newBlankPersonData();
  const p = item.person;
  if (!p.parts) p.parts = {};
  if (!Array.isArray(p.selectedParts)) p.selectedParts = [];
  if (!Array.isArray(p.clothingGroups)) p.clothingGroups = [];
  if (!Array.isArray(p.heldObjects)) p.heldObjects = [];
  BODY_PARTS.forEach(part => {
    if (!p.parts[part.id]) p.parts[part.id] = { state: "", image: "", stencil: "", clothing: [] };
    if (!Array.isArray(p.parts[part.id].clothing)) p.parts[part.id].clothing = [];
  });
  p.setupComplete = Boolean(p.gender && p.skinColor);
  return p;
}

function currentPersonItem() {
  const env = activeEnvironment();
  return env.items.find(item => item.id === activePersonId) || null;
}

function activePersonData() {
  const item = currentPersonItem();
  if (item) return ensurePersonData(item);

  // A deliberately started People draft remains transient until it is placed.
  // The Environment-centered Core workspace, however, belongs to the project
  // and must survive navigation and browser reloads. Earlier builds created an
  // implicit personDraft for that workspace, which made the entire Environment
  // world session-only. Keep the existing person-shaped state architecture, but
  // give the no-selected-person workspace one project-owned source of truth.
  if (!personDraft) {
    const project = activeProject();
    if (project) {
      project.coreWorkspace422 ||= newBlankPersonData();
      return ensurePersonData({ person:project.coreWorkspace422 });
    }
    personDraft = newBlankPersonData();
  }
  BODY_PARTS.forEach(part => {
    if (!personDraft.parts[part.id]) personDraft.parts[part.id] = { state: "", image: "", stencil: "", clothing: [] };
  });
  return personDraft;
}

function personDisplayName(item) {
  const p = ensurePersonData(item);
  const name = p.name?.trim();
  const role = p.role?.trim();
  if (name && role) return `${name} AS ${role}`;
  if (name) return name;
  if (role) return role;
  return "person";
}

function promptMount() {
  ensurePeoplePromptMount();
  return document.getElementById("peoplePromptMount");
}

function showDefaultEnvControls(show) {
  [els.envChoiceRow, els.envItemInput, els.saveEnvItemBtn, els.deleteEnvItemBtn].forEach(el => {
    if (el) el.classList.toggle("is-hidden-soft", !show);
  });
}

openEnvPrompt = function(mode = "add", itemId = null) {
  const env = activeEnvironment();
  editingEnvItemId = itemId;
  const item = itemId ? env.items.find(it => it.id === itemId) : null;
  const mount = promptMount();
  if (mount) mount.innerHTML = "";

  els.envPromptOverlay.classList.add("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");

  if (mode === "person" || item?.type === "person") {
    activePersonId = item?.id || itemId;
    personPromptMode = "person-quick";
    bodyEditorMode = "body";
    showDefaultEnvControls(false);
    renderPersonQuickPrompt();
    return;
  }

  if (mode === "add") {
    activePersonId = null;
    personDraft = newBlankPersonData();
    personPromptMode = "choose";
    showDefaultEnvControls(false);
    renderEnvironmentAddChoice();
    return;
  }

  // Object/camera/path are intentionally not built in this pass.
  showDefaultEnvControls(false);
  els.envPromptEyebrow.textContent = "Later Prompt";
  els.envPromptTitle.textContent = "People system first";
  els.envPromptHelp.textContent = "Objects, cameras, and paths stay parked until the people system feels right.";
  mount.innerHTML = `<button class="option-btn" id="backToEnvChoice" type="button">Back</button>`;
  mount.querySelector("#backToEnvChoice")?.addEventListener("click", renderEnvironmentAddChoice);
};

function renderEnvironmentAddChoice() {
  const mount = promptMount();
  if (!mount) return;
  personPromptMode = "choose";
  editingEnvItemId = null;
  activePersonId = null;
  els.envPromptEyebrow.textContent = "Environment Prompt";
  els.envPromptTitle.textContent = "Add to Environment";
  els.envPromptHelp.textContent = "What are you adding here?";
  showDefaultEnvControls(false);
  mount.innerHTML = `
    <div class="env-choice-grid locked-choice-grid">
      <button class="env-big-choice" id="choosePeoplePrompt" type="button"><span>People</span><small>usable now</small></button>
      <button class="env-big-choice" id="chooseObjectPrompt31" type="button"><span>Objects</span><small>name → shape → image → state → stencil</small></button>
      <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Camera</span><small>next pass</small></button>
      <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Path</span><small>next pass</small></button>
    </div>
  `;
  mount.querySelector("#choosePeoplePrompt")?.addEventListener("click", () => {
    personDraft = newBlankPersonData();
    activePersonId = null;
    renderPersonQuickPrompt();
  });
}

function renderPersonQuickPrompt() {
  const mount = promptMount();
  if (!mount) return;
  personPromptMode = "person-quick";
  const item = currentPersonItem();
  const person = activePersonData();
  els.envPromptEyebrow.textContent = item ? "Person Prompt" : "Add Person";
  els.envPromptTitle.textContent = item ? "Person Preview" : "Person";
  els.envPromptHelp.textContent = "Name can be filled now or later. Swipe up on the body preview to build the body. Swipe down to return to the grid.";
  showDefaultEnvControls(false);
  mount.innerHTML = `
    <div class="person-quick-card">
      ${item ? `<button class="motion-pill" id="openMotionPrompt" type="button">Motion: ${escapeHTML(person.motion || "still")}</button>` : ""}
      <div class="role-sentence" aria-label="Name as role">
        <input id="personNameInput" class="sentence-input" type="text" placeholder="name" value="${escapeAttr(person.name || "")}" />
        <span>AS</span>
        <input id="personRoleInput" class="sentence-input" type="text" placeholder="role" value="${escapeAttr(person.role || "")}" />
      </div>
      <button class="mini-body-preview ${person.gender ? `is-${escapeAttr(person.gender)}` : ""}" id="miniBodyPreview" type="button" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
        ${renderMiniBodyFigure(person)}
        <span class="preview-hint">Swipe up for Body Builder</span>
      </button>
      <div class="option-grid person-actions">
        <button class="option-btn" id="savePersonQuickBtn" type="button">${item ? "Save Person" : "Place Person"}</button>
        <button class="option-btn" id="openBodyBuilderBtn" type="button">Body Builder</button>
        ${item ? `<button class="option-btn danger" id="deletePersonBtn" type="button">Delete</button>` : `<button class="option-btn" id="cancelPersonBtn" type="button">Cancel</button>`}
      </div>
    </div>
  `;
  const nameInput = mount.querySelector("#personNameInput");
  const roleInput = mount.querySelector("#personRoleInput");
  const sync = () => { person.name = nameInput.value.trim(); person.role = roleInput.value.trim(); updatePersonGridLabel(); touchProject(); };
  nameInput.addEventListener("input", sync);
  roleInput.addEventListener("input", sync);
  mount.querySelector("#savePersonQuickBtn")?.addEventListener("click", savePersonQuick);
  mount.querySelector("#openBodyBuilderBtn")?.addEventListener("click", () => openBodyBuilderWithGlow());
  mount.querySelector("#deletePersonBtn")?.addEventListener("click", deleteCurrentPerson);
  mount.querySelector("#cancelPersonBtn")?.addEventListener("click", closeEnvPrompt);
  mount.querySelector("#openMotionPrompt")?.addEventListener("click", renderMotionPrompt);
  bindMiniBodySwipe(mount.querySelector("#miniBodyPreview"));
}

function renderMiniBodyFigure(person) {
  const skin = person.skinColor || "#7b523d";
  const gender = person.gender || "neutral";
  return `
    <div class="mini-body-figure ${gender}" style="--skin-color:${escapeAttr(skin)}">
      <span class="mini-head"></span>
      <span class="mini-chest"></span>
      <span class="mini-torso"></span>
      <span class="mini-hips"></span>
      <span class="mini-arm left"></span>
      <span class="mini-arm right"></span>
      <span class="mini-leg left"></span>
      <span class="mini-leg right"></span>
    </div>
  `;
}

function bindMiniBodySwipe(el) {
  if (!el) return;
  el.addEventListener("pointerdown", e => {
    bodyPreviewSwipe = { x: e.clientX, y: e.clientY, t: Date.now() };
    el.setPointerCapture?.(e.pointerId);
    el.classList.add("is-touching");
  });
  el.addEventListener("pointerup", e => {
    if (!bodyPreviewSwipe) return;
    const dy = e.clientY - bodyPreviewSwipe.y;
    const dx = e.clientX - bodyPreviewSwipe.x;
    el.classList.remove("is-touching");
    bodyPreviewSwipe = null;
    if (Math.abs(dy) > Math.abs(dx) && dy < -35) openBodyBuilderWithGlow();
    if (Math.abs(dy) > Math.abs(dx) && dy > 35) closeEnvPrompt();
  });
  el.addEventListener("pointercancel", () => {
    bodyPreviewSwipe = null;
    el.classList.remove("is-touching");
  });
}

function savePersonQuick() {
  const person = activePersonData();
  const mount = promptMount();
  const nameInput = mount?.querySelector("#personNameInput");
  const roleInput = mount?.querySelector("#personRoleInput");
  if (nameInput) person.name = nameInput.value.trim();
  if (roleInput) person.role = roleInput.value.trim();
  const env = activeEnvironment();
  let item = currentPersonItem();
  if (!item) {
    let point = pendingEnvPoint || { x: 50, y: 50 };
    if (snapEnabled) point = snapPoint(point);
    item = {
      id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      type: "person",
      name: person.name || person.role || "Person",
      x: point.x,
      y: point.y,
      person: structuredClone(person)
    };
    env.items.push(item);
    activePersonId = item.id;
    selectedEnvItemId = item.id;
    personDraft = null;
  } else {
    item.name = person.name || person.role || "Person";
  }
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function updatePersonGridLabel() {
  const item = currentPersonItem();
  if (!item) return;
  const p = ensurePersonData(item);
  item.name = p.name || p.role || "Person";
  selectedEnvItemId = item.id;
  renderEnvironmentItems();
}

function deleteCurrentPerson() {
  if (!activePersonId) return closeEnvPrompt();
  const env = activeEnvironment();
  env.items = env.items.filter(item => item.id !== activePersonId);
  selectedEnvItemId = null;
  activePersonId = null;
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function openBodyBuilderWithGlow() {
  const overlay = els.envPromptOverlay.querySelector(".env-prompt");
  overlay?.classList.add("body-expand-glow");
  setTimeout(() => overlay?.classList.remove("body-expand-glow"), 520);
  renderBodyBuilder();
}

function renderBodyBuilder() {
  const mount = promptMount();
  if (!mount) return;
  personPromptMode = "body-builder";
  const person = activePersonData();
  els.envPromptEyebrow.textContent = person.setupComplete ? (bodyEditorMode === "object" ? "Object Mode" : "Body Mode") : "First-Time Setup";
  els.envPromptTitle.textContent = person.setupComplete ? "Body Builder" : "Build the Body";
  els.envPromptHelp.textContent = person.setupComplete
    ? "Tap body parts to multi-select. Hold the editor background to switch Body Mode / Object Mode."
    : "Choose gender and skin color once. After this, the body builder opens directly.";
  showDefaultEnvControls(false);
  if (!person.setupComplete) {
    mount.innerHTML = renderBodySetup(person);
    bindBodySetupControls(mount);
    return;
  }
  mount.innerHTML = `
    <div class="body-builder ${bodyEditorMode === "object" ? "object-mode" : "body-mode"}" id="bodyBuilderPanel">
      <div class="body-builder-topline">
        <button class="ghost-chip" id="backToPersonQuick" type="button">↓ Preview</button>
        <span class="mode-pill">${bodyEditorMode === "object" ? "Object Mode: clothing / held items" : "Body Mode: state / image / stencil"}</span>
      </div>
      <div class="body-editor-grid">
        <div class="body-canvas-wrap">
          <div class="selected-body-group-box" id="selectedBodyGroupBox"></div>
          ${renderBodyFigure(person)}
        </div>
        <div class="part-edit-panel">
          ${bodyEditorMode === "object" ? renderObjectModeControls(person) : renderBodyModeControls(person)}
        </div>
      </div>
    </div>
  `;
  bindBodyBuilderControls(mount, person);
  requestAnimationFrame(updateSelectedBodyGroupBox);
}

function renderBodySetup(person) {
  return `
    <div class="body-setup-card">
      <p class="setup-label">Gender</p>
      <div class="setup-chip-row" id="genderRow">
        <button class="chip-btn setup-chip ${person.gender === "female" ? "is-selected" : ""}" data-gender="female" type="button">Female</button>
        <button class="chip-btn setup-chip ${person.gender === "male" ? "is-selected" : ""}" data-gender="male" type="button">Male</button>
      </div>
      <p class="setup-label">Skin Color</p>
      <div class="skin-row" id="skinRow">
        ${SKIN_SWATCHES.map(s => `<button class="skin-swatch ${person.skinColor === s.value ? "is-selected" : ""}" data-skin="${escapeAttr(s.value)}" type="button" aria-label="${escapeAttr(s.name)}" style="--swatch:${escapeAttr(s.value)}"></button>`).join("")}
      </div>
      <div class="setup-preview-shell">
        <button class="mini-body-preview setup-preview ${person.gender ? `is-${escapeAttr(person.gender)}` : ""}" type="button" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">${renderMiniBodyFigure(person)}</button>
      </div>
      <div class="option-grid">
        <button class="option-btn" id="finishBodySetup" type="button">Build Body</button>
        <button class="option-btn" id="bodySetupBack" type="button">Back</button>
      </div>
    </div>
  `;
}

function bindBodySetupControls(mount) {
  const person = activePersonData();
  mount.querySelectorAll("[data-gender]").forEach(btn => btn.addEventListener("click", () => {
    person.gender = btn.dataset.gender;
    person.setupComplete = Boolean(person.gender && person.skinColor);
    renderBodyBuilder();
  }));
  mount.querySelectorAll("[data-skin]").forEach(btn => btn.addEventListener("click", () => {
    person.skinColor = btn.dataset.skin;
    person.setupComplete = Boolean(person.gender && person.skinColor);
    renderBodyBuilder();
  }));
  mount.querySelector("#finishBodySetup")?.addEventListener("click", () => {
    if (!person.gender || !person.skinColor) {
      els.envPromptHelp.textContent = "Choose both gender and skin color first.";
      return;
    }
    person.setupComplete = true;
    touchProject();
    renderBodyBuilder();
  });
  mount.querySelector("#bodySetupBack")?.addEventListener("click", renderPersonQuickPrompt);
}

function renderBodyFigure(person) {
  const selected = new Set(person.selectedParts || []);
  const gender = person.gender || "neutral";
  const held = new Set((person.heldObjects || []).map(obj => obj.hand || "rightHand"));
  return `
    <div class="body-figure is-${escapeAttr(gender)}" id="bodyFigure" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
      ${BODY_PARTS.map(part => {
        const data = person.parts?.[part.id] || {};
        const hasEdit = Boolean(data.state || data.image || data.stencil || (data.clothing && data.clothing.length));
        const isHandHolding = held.has(part.id);
        return `<button class="body-part part-${part.id} ${selected.has(part.id) ? "is-selected" : ""} ${hasEdit ? "has-edit" : ""} ${isHandHolding ? "is-holding" : ""}" data-part="${part.id}" type="button"><span>${escapeHTML(part.label)}</span></button>`;
      }).join("")}
    </div>
  `;
}

function renderBodyModeControls(person) {
  const selectedText = selectedPartLabels(person).join(", ") || "none selected";
  return `
    <p class="selection-readout"><strong>Selected:</strong> ${escapeHTML(selectedText)}</p>
    <input class="custom-input" id="partStateInput" type="text" placeholder="state: broken, bruised, tired..." />
    <input class="custom-input" id="partImageInput" type="text" placeholder="image label / visual reference..." />
    <input class="custom-input" id="partStencilInput" type="text" placeholder="stencil: crack, glow, sweat..." />
    <button class="option-btn" id="applyBodyEdit" type="button">Apply State / Image / Stencil</button>
    <div class="part-summary">${renderPartSummary(person, "body")}</div>
  `;
}

function renderObjectModeControls(person) {
  const selectedText = selectedPartLabels(person).join(", ") || "none selected";
  return `
    <p class="selection-readout"><strong>Selected:</strong> ${escapeHTML(selectedText)}</p>
    <input class="custom-input" id="clothingNameInput" type="text" placeholder="clothing: hoodie, dress, boots..." />
    <input class="custom-input" id="clothingImageInput" type="text" placeholder="image label / clothing reference..." />
    <button class="option-btn" id="applyClothingEdit" type="button">Apply Clothing to Selected Parts</button>
    <div class="holding-note">If a character is holding something later, the hand glows. Tap the glowing hand to open what they are holding.</div>
    <div class="part-summary">${renderClothingSummary(person)}</div>
  `;
}

function selectedPartLabels(person) {
  const labels = new Map(BODY_PARTS.map(p => [p.id, p.label]));
  return (person.selectedParts || []).map(id => labels.get(id) || id);
}

function renderPartSummary(person) {
  const rows = BODY_PARTS.map(part => {
    const data = person.parts?.[part.id] || {};
    const bits = [];
    if (data.state) bits.push(`state: ${data.state}`);
    if (data.image) bits.push(`image: ${data.image}`);
    if (data.stencil) bits.push(`stencil: ${data.stencil}`);
    return bits.length ? `<div><strong>${escapeHTML(part.label)}:</strong> ${escapeHTML(bits.join(" | "))}</div>` : "";
  }).join("");
  return rows || `<p>No body-part edits yet.</p>`;
}

function renderClothingSummary(person) {
  if (!person.clothingGroups?.length) return `<p>No clothing groups yet.</p>`;
  return person.clothingGroups.map(group => `<div><strong>${escapeHTML(group.name || "clothing")}</strong> → ${escapeHTML(group.parts.map(id => BODY_PARTS.find(p => p.id === id)?.label || id).join(", "))}${group.image ? ` <span>(${escapeHTML(group.image)})</span>` : ""}</div>`).join("");
}

function bindBodyBuilderControls(mount, person) {
  mount.querySelector("#backToPersonQuick")?.addEventListener("click", renderPersonQuickPrompt);
  mount.querySelectorAll("[data-part]").forEach(btn => btn.addEventListener("click", e => {
    const id = btn.dataset.part;
    if ((id === "leftHand" || id === "rightHand") && (person.heldObjects || []).some(obj => (obj.hand || "rightHand") === id) && !e.shiftKey) {
      renderHoldingPrompt(id);
      return;
    }
    if (!Array.isArray(person.selectedParts)) person.selectedParts = [];
    if (person.selectedParts.includes(id)) person.selectedParts = person.selectedParts.filter(part => part !== id);
    else person.selectedParts.push(id);
    touchProject();
    renderBodyBuilder();
  }));
  mount.querySelector("#applyBodyEdit")?.addEventListener("click", () => applyBodyEdits(mount));
  mount.querySelector("#applyClothingEdit")?.addEventListener("click", () => applyClothingEdits(mount));
  const panel = mount.querySelector("#bodyBuilderPanel");
  panel?.addEventListener("pointerdown", e => {
    if (e.target.closest("button, input, textarea")) return;
    clearTimeout(bodyHoldTimer);
    bodyHoldTimer = setTimeout(() => {
      bodyEditorMode = bodyEditorMode === "body" ? "object" : "body";
      panel.classList.add("mode-switch-glow");
      setTimeout(() => renderBodyBuilder(), 160);
    }, LONG_PRESS_MS);
  });
  panel?.addEventListener("pointerup", () => clearTimeout(bodyHoldTimer));
  panel?.addEventListener("pointercancel", () => clearTimeout(bodyHoldTimer));
  panel?.addEventListener("pointermove", () => clearTimeout(bodyHoldTimer));
}

function applyBodyEdits(mount) {
  const person = activePersonData();
  const selected = person.selectedParts || [];
  if (!selected.length) {
    els.envPromptHelp.textContent = "Select one or more body parts first.";
    return;
  }
  const stateVal = mount.querySelector("#partStateInput")?.value.trim() || "";
  const imageVal = mount.querySelector("#partImageInput")?.value.trim() || "";
  const stencilVal = mount.querySelector("#partStencilInput")?.value.trim() || "";
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [] };
    if (stateVal) person.parts[id].state = stateVal;
    if (imageVal) person.parts[id].image = imageVal;
    if (stencilVal) person.parts[id].stencil = stencilVal;
  });
  touchProject();
  renderBodyBuilder();
}

function applyClothingEdits(mount) {
  const person = activePersonData();
  const selected = [...(person.selectedParts || [])];
  if (!selected.length) {
    els.envPromptHelp.textContent = "Select body parts first, then apply clothing.";
    return;
  }
  const name = mount.querySelector("#clothingNameInput")?.value.trim() || "clothing";
  const image = mount.querySelector("#clothingImageInput")?.value.trim() || "";
  const group = { id: `cloth_${Date.now()}_${Math.random().toString(16).slice(2)}`, name, image, parts: selected };
  person.clothingGroups.push(group);
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [] };
    person.parts[id].clothing.push(group.id);
  });
  touchProject();
  renderBodyBuilder();
}

function updateSelectedBodyGroupBox() {
  const box = document.getElementById("selectedBodyGroupBox");
  const fig = document.getElementById("bodyFigure");
  if (!box || !fig) return;
  const selected = [...fig.querySelectorAll(".body-part.is-selected")];
  if (!selected.length) {
    box.classList.remove("is-on");
    return;
  }
  const figRect = fig.getBoundingClientRect();
  const rects = selected.map(el => el.getBoundingClientRect());
  const left = Math.min(...rects.map(r => r.left)) - figRect.left;
  const top = Math.min(...rects.map(r => r.top)) - figRect.top;
  const right = Math.max(...rects.map(r => r.right)) - figRect.left;
  const bottom = Math.max(...rects.map(r => r.bottom)) - figRect.top;
  box.style.left = `${left - 8}px`;
  box.style.top = `${top - 8}px`;
  box.style.width = `${right - left + 16}px`;
  box.style.height = `${bottom - top + 16}px`;
  box.classList.add("is-on");
}

function renderMotionPrompt() {
  const mount = promptMount();
  if (!mount) return;
  const person = activePersonData();
  const motions = ["still", "walking", "running", "falling", "reaching", "holding", "turning", "reacting"];
  els.envPromptEyebrow.textContent = "Motion Prompt";
  els.envPromptTitle.textContent = "How are they moving?";
  els.envPromptHelp.textContent = "Motion stays in its own prompt.";
  mount.innerHTML = `
    <div class="motion-grid">
      ${motions.map(m => `<button class="chip-btn motion-choice ${person.motion === m ? "is-selected" : ""}" data-motion="${m}" type="button">${m}</button>`).join("")}
    </div>
    <input class="custom-input" id="customMotionInput" type="text" placeholder="custom motion..." />
    <div class="option-grid">
      <button class="option-btn" id="saveCustomMotion" type="button">Save Motion</button>
      <button class="option-btn" id="backFromMotion" type="button">Back</button>
    </div>
  `;
  mount.querySelectorAll("[data-motion]").forEach(btn => btn.addEventListener("click", () => {
    person.motion = btn.dataset.motion;
    touchProject();
    renderPersonQuickPrompt();
  }));
  mount.querySelector("#saveCustomMotion")?.addEventListener("click", () => {
    const val = mount.querySelector("#customMotionInput")?.value.trim();
    if (val) person.motion = val;
    touchProject();
    renderPersonQuickPrompt();
  });
  mount.querySelector("#backFromMotion")?.addEventListener("click", renderPersonQuickPrompt);
}

function renderHoldingPrompt(handId) {
  const mount = promptMount();
  const person = activePersonData();
  const held = (person.heldObjects || []).filter(obj => (obj.hand || "rightHand") === handId);
  els.envPromptEyebrow.textContent = "Holding Prompt";
  els.envPromptTitle.textContent = `${handId === "leftHand" ? "Left" : "Right"} Hand`;
  els.envPromptHelp.textContent = "Drag held objects onto the body later, or drop them back onto the environment once object transfer is built.";
  mount.innerHTML = `
    <div class="holding-list">
      ${held.length ? held.map(obj => `<button class="held-object-chip" type="button">${escapeHTML(obj.name || "held object")}</button>`).join("") : `<p>No held objects in this hand yet.</p>`}
    </div>
    <button class="option-btn" id="backFromHolding" type="button">Back to Body</button>
  `;
  mount.querySelector("#backFromHolding")?.addEventListener("click", renderBodyBuilder);
}

closeEnvPrompt = function() {
  els.envPromptOverlay.classList.remove("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
  editingEnvItemId = null;
  activePersonId = null;
  personDraft = null;
  bodyEditorMode = "body";
  const mount = promptMount();
  if (mount) mount.innerHTML = "";
  showDefaultEnvControls(false);
};

setEnvType = function(type) {
  currentEnvType = type || "person";
  if (currentEnvType !== "person") {
    currentEnvType = "person";
  }
};

saveEnvItemFromPrompt = function() {
  if (personPromptMode === "person-quick" || personPromptMode === "body-builder") return savePersonQuick();
};

deleteEnvItemFromPrompt = function() {
  if (activePersonId) return deleteCurrentPerson();
  closeEnvPrompt();
};

renderEnvironmentItems = function() {
  const env = activeEnvironment();
  const existing = [...els.environmentGrid.querySelectorAll(".env-item")];
  existing.forEach(el => el.remove());
  env.items.forEach(item => {
    if (item.type === "person") ensurePersonData(item);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `env-item ${item.type || "object"}`;
    btn.dataset.itemId = item.id;
    btn.dataset.kindIcon = envIcon(item.type);
    btn.style.left = `${item.x}%`;
    btn.style.top = `${item.y}%`;
    btn.textContent = item.type === "person" ? personDisplayName(item) : (item.name || item.type);
    btn.classList.toggle("is-selected", item.id === selectedEnvItemId);
    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (Date.now() - lastEnvDragEndedAt < 220) return;
      selectedEnvItemId = item.id;
      if (item.type === "person") openEnvPrompt("person", item.id);
      else renderEnvironmentItems();
    });
    btn.addEventListener("dblclick", e => { e.stopPropagation(); });
    btn.addEventListener("pointerdown", e => startEnvItemDrag(e, item.id));
    els.environmentGrid.appendChild(btn);
  });
  els.gridHint.textContent = env.items.length ? "Tap person to open preview. Drag to move. Hold empty grid to add." : "Hold empty grid to add a person.";
};

envIcon = function(type) {
  return { person: "◌", object: "▣", camera: "◉", path: "↝" }[type] || "▣";
};

startEnvItemDrag = function(e, itemId) {
  e.stopPropagation();
  clearTimeout(gridHoldTimer);
  const env = activeEnvironment();
  const item = env.items.find(it => it.id === itemId);
  if (!item) return;
  selectedEnvItemId = itemId;
  envDrag = { itemId, startX: e.clientX, startY: e.clientY, moved: false };
  startedItemDragMoved = false;
  const el = e.currentTarget;
  el.setPointerCapture?.(e.pointerId);
  el.classList.add("is-dragging");
  els.environmentGrid.classList.add("is-dragging");
};

moveGridPointer = function(e) {
  if (envDrag) {
    const env = activeEnvironment();
    const item = env.items.find(it => it.id === envDrag.itemId);
    if (!item) return;
    let point = pointFromGridEvent(e);
    if (snapEnabled && !e.shiftKey) point = snapPoint(point);
    item.x = point.x;
    item.y = point.y;
    envDrag.moved = true;
    startedItemDragMoved = true;
    renderEnvironmentItems();
    const el = els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`);
    el?.classList.add("is-dragging");
    els.environmentGrid.classList.add("is-dragging");
    return;
  }
  if (!gridHoldTimer) return;
  const p = pointFromGridEvent(e);
  const moved = Math.abs(p.x - pendingEnvPoint.x) + Math.abs(p.y - pendingEnvPoint.y);
  if (moved > 4) {
    clearTimeout(gridHoldTimer);
    gridHoldTimer = null;
  }
};

endGridPointer = function(e) {
  if (envDrag) {
    const draggedId = envDrag.itemId;
    const moved = envDrag.moved;
    envDrag = null;
    els.environmentGrid.classList.remove("is-dragging");
    selectedEnvItemId = draggedId;
    touchProject();
    renderEnvironmentItems();
    if (moved) lastEnvDragEndedAt = Date.now();
    return;
  }
  clearTimeout(gridHoldTimer);
  gridHoldTimer = null;
  if (!gridHoldFired && e.target === els.environmentGrid) {
    selectedEnvItemId = null;
    renderEnvironmentItems();
  }
  setTimeout(() => gridHoldFired = false, 0);
};

/* Environment name prompt: keep its own centered moment, never clipped by the header. */
renderEnvironment = function() {
  const project = activeProject();
  if (!project) return;
  const env = activeEnvironment();
  els.environmentProjectTitle.textContent = project.name;
  els.environmentNameInput.value = env.name || "";
  els.gridWatermark.textContent = env.name || "Environment";
  els.environmentStage.classList.toggle("has-grid", Boolean(env.name));
  els.snapToggleBtn.textContent = snapEnabled ? "Snap On" : "Snap Off";
  renderEnvironmentItems();
  saveState();
  if (!env.name) setTimeout(() => els.environmentNameInput.focus(), 220);
};

/* Concept card gestures are defined once near the Concept controller. */

init();

/* MOBILE TEST 21 PATCH: fluid people-system cleanup, gestures first */
let bodyToolOpen = false;
let bodyToolKind = "body";
let partHoldTimer = null;
let bodySwipeStart = null;

const CLEAN_BODY_PARTS = [
  { id: "head", label: "Head" },
  { id: "neck", label: "Neck" },
  { id: "torso", label: "Torso" },
  { id: "leftArm", label: "Left Arm" },
  { id: "rightArm", label: "Right Arm" },
  { id: "leftHand", label: "Left Hand" },
  { id: "rightHand", label: "Right Hand" },
  { id: "hips", label: "Hips" },
  { id: "leftLeg", label: "Left Leg" },
  { id: "rightLeg", label: "Right Leg" },
  { id: "leftFoot", label: "Left Foot" },
  { id: "rightFoot", label: "Right Foot" }
];

const MINI_PARTS = {
  head: ["brain", "eyes", "mouth", "hair", "face"],
  neck: ["front neck", "back neck"],
  torso: ["chest", "stomach", "back", "shoulders"],
  leftArm: ["upper arm", "elbow", "lower arm"],
  rightArm: ["upper arm", "elbow", "lower arm"],
  leftHand: ["palm", "fingers", "knuckles"],
  rightHand: ["palm", "fingers", "knuckles"],
  hips: ["waist", "hips", "pelvis"],
  leftLeg: ["thigh", "knee", "shin"],
  rightLeg: ["thigh", "knee", "shin"],
  leftFoot: ["heel", "toes", "sole"],
  rightFoot: ["heel", "toes", "sole"]
};

const STATE_OPTIONS = ["normal", "broken", "bruised", "tired", "glowing", "hidden", "shaking"];
const STENCIL_OPTIONS = [
  { id: "crack", label: "Crack", mark: "⌁" },
  { id: "sweat", label: "Sweat", mark: "⋰" },
  { id: "bruise", label: "Bruise", mark: "●" },
  { id: "glow", label: "Glow", mark: "○" },
  { id: "scratch", label: "Scratch", mark: "///" },
  { id: "tears", label: "Tears", mark: "⌇" },
  { id: "dirt", label: "Dirt", mark: "··" },
  { id: "sparkle", label: "Sparkle", mark: "✦" },
  { id: "bandage", label: "Bandage", mark: "▭" }
];

function peopleModal() {
  return els.envPromptOverlay?.querySelector(".env-prompt") || null;
}

function setPeopleModalMode(mode) {
  const modal = peopleModal();
  if (!modal) return;
  modal.classList.remove("person-quick-flow", "body-builder-flow", "body-setup-flow", "brain-flow", "body-transitioning");
  if (mode) modal.classList.add(mode);
}

function cleanBodyParts() {
  return CLEAN_BODY_PARTS;
}

function cleanPartLabels() {
  return new Map(cleanBodyParts().map(p => [p.id, p.label]));
}

const mobile21EnsurePersonData = ensurePersonData;
ensurePersonData = function(item) {
  const p = mobile21EnsurePersonData(item);
  p.setupComplete = Boolean(p.gender && p.skinColor);
  if (!p.brain) {
    p.brain = {
      wrongBelief: "",
      want: "",
      fear: "",
      mask: "",
      viewsAsLeft: "",
      viewsAsRight: "",
      mentalState: ""
    };
  }
  cleanBodyParts().forEach(part => {
    p.parts[part.id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
    p.parts[part.id].mini ||= [];
    p.parts[part.id].clothing ||= [];
  });
  return p;
};

function ensureDraftPersonData() {
  const p = activePersonData();
  p.brain ||= {
    wrongBelief: "",
    want: "",
    fear: "",
    mask: "",
    viewsAsLeft: "",
    viewsAsRight: "",
    mentalState: ""
  };
  cleanBodyParts().forEach(part => {
    p.parts[part.id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
    p.parts[part.id].mini ||= [];
    p.parts[part.id].clothing ||= [];
  });
  return p;
}

renderPersonQuickPrompt = function() {
  const mount = promptMount();
  if (!mount) return;
  setPeopleModalMode("person-quick-flow");
  personPromptMode = "person-quick";
  bodyToolOpen = false;
  const item = currentPersonItem();
  const person = ensureDraftPersonData();
  els.envPromptEyebrow.textContent = item ? "Person Prompt" : "Add Person";
  els.envPromptTitle.textContent = "Person";
  els.envPromptHelp.textContent = item ? "Tap motion for movement. Swipe up on the blurred body to build." : "Focus first on who this is.";
  showDefaultEnvControls(false);
  mount.innerHTML = `
    <div class="person-quick-card fluid-person-card">
      ${item ? `<button class="motion-pill compact-motion" id="openMotionPrompt" type="button">Motion: ${escapeHTML(person.motion || "still")}</button>` : ""}
      <div class="role-sentence fluid-role-sentence" aria-label="Name as role">
        <input id="personNameInput" class="sentence-input" type="text" placeholder="name" value="${escapeAttr(person.name || "")}" />
        <span>AS</span>
        <input id="personRoleInput" class="sentence-input" type="text" placeholder="role" value="${escapeAttr(person.role || "")}" />
      </div>
      <button class="mini-body-preview blurred-mini-preview ${person.gender ? `is-${escapeAttr(person.gender)}` : ""}" id="miniBodyPreview" type="button" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
        ${renderMiniBodyFigure(person)}
        <span class="preview-hint">swipe up</span>
      </button>
      <div class="minimal-person-footer">
        <button class="soft-text-action" id="savePersonQuickBtn" type="button">${item ? "Done" : "Place Person"}</button>
        <button class="soft-text-action" id="cancelPersonBtn" type="button">Return</button>
        ${item ? `<button class="soft-text-action danger" id="deletePersonBtn" type="button">Delete</button>` : ""}
      </div>
    </div>
  `;
  const nameInput = mount.querySelector("#personNameInput");
  const roleInput = mount.querySelector("#personRoleInput");
  const sync = () => { person.name = nameInput.value.trim(); person.role = roleInput.value.trim(); updatePersonGridLabel(); touchProject(); };
  nameInput.addEventListener("input", sync);
  roleInput.addEventListener("input", sync);
  mount.querySelector("#savePersonQuickBtn")?.addEventListener("click", savePersonQuick);
  mount.querySelector("#cancelPersonBtn")?.addEventListener("click", closeEnvPrompt);
  mount.querySelector("#deletePersonBtn")?.addEventListener("click", deleteCurrentPerson);
  mount.querySelector("#openMotionPrompt")?.addEventListener("click", renderMotionPrompt);
  bindMiniBodySwipe(mount.querySelector("#miniBodyPreview"));
};

renderMiniBodyFigure = function(person) {
  const skin = person.skinColor || "#7b523d";
  const gender = person.gender || "neutral";
  return `
    <div class="mini-body-figure ${gender}" style="--skin-color:${escapeAttr(skin)}">
      <span class="mini-head"></span>
      <span class="mini-torso"></span>
      <span class="mini-hips"></span>
      <span class="mini-arm left"></span>
      <span class="mini-arm right"></span>
      <span class="mini-leg left"></span>
      <span class="mini-leg right"></span>
    </div>
  `;
};

openBodyBuilderWithGlow = function() {
  const modal = peopleModal();
  const preview = document.getElementById("miniBodyPreview");
  preview?.classList.add("expand-glow-out");
  modal?.classList.add("body-transitioning");
  setTimeout(() => {
    modal?.classList.remove("body-transitioning");
    renderBodyBuilder();
  }, 240);
};

renderBodyBuilder = function() {
  const mount = promptMount();
  if (!mount) return;
  const person = ensureDraftPersonData();
  personPromptMode = "body-builder";
  showDefaultEnvControls(false);
  setPeopleModalMode(person.setupComplete ? "body-builder-flow" : "body-setup-flow");
  els.envPromptEyebrow.textContent = person.setupComplete ? (bodyEditorMode === "object" ? "Object Mode" : "Body Mode") : "First-Time Setup";
  els.envPromptTitle.textContent = person.setupComplete ? "" : "";
  els.envPromptHelp.textContent = person.setupComplete ? "Tap parts. Hold selected parts for tools. Hold background to switch modes. Swipe down to preview." : "";

  if (!person.setupComplete) {
    mount.innerHTML = `
      <div class="fluid-body-builder first-setup" id="bodyBuilderPanel">
        <div class="body-canvas-wrap fluid-body-canvas setup-blurred">
          <div class="selected-body-group-layer" id="selectedBodyGroupLayer"></div>
          ${renderBodyFigure(person)}
          <section class="floating-setup-prompt" id="floatingSetupPrompt">
            <p class="eyebrow">Build the Body</p>
            <p class="setup-label">Gender</p>
            <div class="setup-chip-row compact-setup-row">
              <button class="chip-btn setup-chip ${person.gender === "female" ? "is-selected" : ""}" data-gender="female" type="button">Female</button>
              <button class="chip-btn setup-chip ${person.gender === "male" ? "is-selected" : ""}" data-gender="male" type="button">Male</button>
            </div>
            <p class="setup-label">Skin Color</p>
            <div class="skin-row compact-skin-row">
              ${SKIN_SWATCHES.map(s => `<button class="skin-swatch ${person.skinColor === s.value ? "is-selected" : ""}" data-skin="${escapeAttr(s.value)}" type="button" aria-label="${escapeAttr(s.name)}" style="--swatch:${escapeAttr(s.value)}"></button>`).join("")}
            </div>
          </section>
        </div>
        <div class="body-gesture-note">Choose once. The prompt disappears and the body becomes the focus.</div>
      </div>
    `;
    bindBodySetupControls(mount);
    bindBodySwipeDown(mount.querySelector("#bodyBuilderPanel"));
    return;
  }

  mount.innerHTML = `
    <div class="fluid-body-builder ${bodyEditorMode === "object" ? "object-mode" : "body-mode"}" id="bodyBuilderPanel">
      <div class="body-top-float">
        <button class="ghost-chip preview-back" id="backToPersonQuick" type="button">↓ Preview</button>
        <span class="mode-pill">${bodyEditorMode === "object" ? "Object Mode: clothing / held items" : "Body Mode: state / image / stencil"}</span>
      </div>
      <div class="body-canvas-wrap fluid-body-canvas">
        <div class="selected-body-group-layer" id="selectedBodyGroupLayer"></div>
        ${renderBodyFigure(person)}
        ${bodyToolOpen ? renderBodyToolPanel(person) : `<div class="body-gesture-hint">Tap to select. Hold selected area for tools.</div>`}
      </div>
    </div>
  `;
  bindBodyBuilderControls(mount, person);
  requestAnimationFrame(updateSelectedBodyGroupBox);
};

bindBodySetupControls = function(mount) {
  const person = ensureDraftPersonData();
  const finishIfReady = () => {
    person.setupComplete = Boolean(person.gender && person.skinColor);
    touchProject();
    if (person.setupComplete) {
      const prompt = mount.querySelector("#floatingSetupPrompt");
      const canvas = mount.querySelector(".fluid-body-canvas");
      prompt?.classList.add("setup-complete-flash");
      canvas?.classList.add("clear-body-focus");
      setTimeout(() => renderBodyBuilder(), 380);
    } else {
      renderBodyBuilder();
    }
  };
  mount.querySelectorAll("[data-gender]").forEach(btn => btn.addEventListener("click", () => {
    person.gender = btn.dataset.gender;
    finishIfReady();
  }));
  mount.querySelectorAll("[data-skin]").forEach(btn => btn.addEventListener("click", () => {
    person.skinColor = btn.dataset.skin;
    finishIfReady();
  }));
};

function bindBodySwipeDown(el) {
  if (!el) return;
  el.addEventListener("pointerdown", e => {
    if (e.target.closest("input, button, textarea")) return;
    bodySwipeStart = { x: e.clientX, y: e.clientY };
  });
  el.addEventListener("pointerup", e => {
    if (!bodySwipeStart) return;
    const dy = e.clientY - bodySwipeStart.y;
    const dx = Math.abs(e.clientX - bodySwipeStart.x);
    bodySwipeStart = null;
    if (dy > 45 && Math.abs(dy) > dx) renderPersonQuickPrompt();
  });
}

renderBodyFigure = function(person) {
  const selected = new Set(person.selectedParts || []);
  const gender = person.gender || "neutral";
  const held = new Set((person.heldObjects || []).map(obj => obj.hand || "rightHand"));
  return `
    <div class="body-figure fluid-body-figure is-${escapeAttr(gender)}" id="bodyFigure" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
      <button class="brain-hotspot" id="brainHotspot" type="button" aria-label="Brain logic">Brain</button>
      ${cleanBodyParts().map(part => {
        const data = person.parts?.[part.id] || {};
        const hasEdit = Boolean(data.state || data.image || data.stencil || (data.clothing && data.clothing.length));
        const isHandHolding = held.has(part.id);
        const stencil = data.stencil ? STENCIL_OPTIONS.find(s => s.id === data.stencil || s.label.toLowerCase() === String(data.stencil).toLowerCase()) : null;
        return `<button class="body-part part-${part.id} ${selected.has(part.id) ? "is-selected" : ""} ${hasEdit ? "has-edit" : ""} ${isHandHolding ? "is-holding" : ""}" data-part="${escapeAttr(part.id)}" data-stencil-mark="${escapeAttr(stencil?.mark || "")}" type="button"><span>${escapeHTML(part.label)}</span></button>`;
      }).join("")}
    </div>
  `;
};

function renderBodyToolPanel(person) {
  const selected = person.selectedParts || [];
  const selectedText = selectedPartLabels(person).join(", ") || "none selected";
  const mini = selected.length === 1 ? (MINI_PARTS[selected[0]] || []) : [];
  if (bodyEditorMode === "object") {
    return `
      <section class="body-tool-bubble object-tool-bubble" id="bodyToolBubble">
        <p class="tool-readout">Selected: ${escapeHTML(selectedText)}</p>
        <input class="custom-input gesture-input" id="clothingNameInput" type="text" placeholder="hoodie, dress, boots..." />
        <input class="custom-input gesture-input" id="clothingImageInput" type="text" placeholder="optional image reference..." />
        <button class="option-btn mini" id="applyClothingEdit" type="button">Apply Clothing</button>
      </section>
    `;
  }
  return `
    <section class="body-tool-bubble" id="bodyToolBubble">
      <p class="tool-readout">Selected: ${escapeHTML(selectedText)}</p>
      ${mini.length ? `<div class="mini-part-row">${mini.map(m => `<button class="mini-part-chip" data-mini-part="${escapeAttr(m)}" type="button">${escapeHTML(m)}</button>`).join("")}</div>` : `<p class="mini-part-note">Group selected</p>`}
      <div class="tool-chip-row state-chip-row">
        ${STATE_OPTIONS.map(s => `<button class="tool-chip" data-state-choice="${escapeAttr(s)}" type="button">${escapeHTML(s)}</button>`).join("")}
      </div>
      <div class="visual-stencil-grid">
        ${STENCIL_OPTIONS.map(s => `<button class="stencil-tile" data-stencil-choice="${escapeAttr(s.id)}" type="button"><span class="stencil-mark">${escapeHTML(s.mark)}</span><small>${escapeHTML(s.label)}</small></button>`).join("")}
      </div>
      <div class="image-gesture-row">
        <input class="custom-input gesture-input" id="partImageInput" type="text" placeholder="image / visual reference..." />
        <button class="option-btn mini" id="applyImageLabel" type="button">Apply Image</button>
      </div>
    </section>
  `;
}

bindBodyBuilderControls = function(mount, person) {
  mount.querySelector("#backToPersonQuick")?.addEventListener("click", renderPersonQuickPrompt);
  mount.querySelector("#brainHotspot")?.addEventListener("click", e => {
    e.stopPropagation();
    renderBrainPrompt();
  });
  mount.querySelectorAll("[data-part]").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = btn.dataset.part;
      if ((id === "leftHand" || id === "rightHand") && (person.heldObjects || []).some(obj => (obj.hand || "rightHand") === id) && !e.shiftKey) {
        renderHoldingPrompt(id);
        return;
      }
      if (!Array.isArray(person.selectedParts)) person.selectedParts = [];
      if (person.selectedParts.includes(id)) person.selectedParts = person.selectedParts.filter(part => part !== id);
      else person.selectedParts.push(id);
      bodyToolOpen = false;
      touchProject();
      renderBodyBuilder();
    });
    btn.addEventListener("pointerdown", e => {
      clearTimeout(partHoldTimer);
      partHoldTimer = setTimeout(() => {
        const id = btn.dataset.part;
        if (!person.selectedParts.includes(id)) person.selectedParts.push(id);
        bodyToolOpen = true;
        bodyToolKind = "part";
        touchProject();
        renderBodyBuilder();
      }, LONG_PRESS_MS);
    });
    btn.addEventListener("pointerup", () => clearTimeout(partHoldTimer));
    btn.addEventListener("pointercancel", () => clearTimeout(partHoldTimer));
    btn.addEventListener("pointermove", () => clearTimeout(partHoldTimer));
  });
  mount.querySelectorAll("[data-state-choice]").forEach(btn => btn.addEventListener("click", () => applyStateChoice(btn.dataset.stateChoice)));
  mount.querySelectorAll("[data-stencil-choice]").forEach(btn => btn.addEventListener("click", () => applyStencilChoice(btn.dataset.stencilChoice)));
  mount.querySelectorAll("[data-mini-part]").forEach(btn => btn.addEventListener("click", () => toggleMiniPart(btn.dataset.miniPart)));
  mount.querySelector("#applyImageLabel")?.addEventListener("click", () => applyImageLabel(mount));
  mount.querySelector("#applyClothingEdit")?.addEventListener("click", () => applyClothingEdits(mount));
  const panel = mount.querySelector("#bodyBuilderPanel");
  panel?.addEventListener("pointerdown", e => {
    if (e.target.closest("button, input, textarea, .body-tool-bubble")) return;
    bodySwipeStart = { x: e.clientX, y: e.clientY };
    clearTimeout(bodyHoldTimer);
    bodyHoldTimer = setTimeout(() => {
      bodyEditorMode = bodyEditorMode === "body" ? "object" : "body";
      bodyToolOpen = false;
      panel.classList.add("mode-switch-glow");
      setTimeout(() => renderBodyBuilder(), 180);
    }, LONG_PRESS_MS);
  });
  panel?.addEventListener("pointerup", e => {
    clearTimeout(bodyHoldTimer);
    if (!bodySwipeStart) return;
    const dy = e.clientY - bodySwipeStart.y;
    const dx = Math.abs(e.clientX - bodySwipeStart.x);
    bodySwipeStart = null;
    if (dy > 48 && Math.abs(dy) > dx) renderPersonQuickPrompt();
  });
  panel?.addEventListener("pointercancel", () => { clearTimeout(bodyHoldTimer); bodySwipeStart = null; });
  panel?.addEventListener("pointermove", e => {
    if (!bodySwipeStart) return;
    if (Math.abs(e.clientX - bodySwipeStart.x) + Math.abs(e.clientY - bodySwipeStart.y) > 12) clearTimeout(bodyHoldTimer);
  });
};

function applyStateChoice(state) {
  const person = ensureDraftPersonData();
  const selected = person.selectedParts || [];
  if (!selected.length) return;
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
    person.parts[id].state = state;
  });
  bodyToolOpen = false;
  touchProject();
  renderBodyBuilder();
}

function applyStencilChoice(stencil) {
  const person = ensureDraftPersonData();
  const selected = person.selectedParts || [];
  if (!selected.length) return;
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
    person.parts[id].stencil = stencil;
  });
  bodyToolOpen = false;
  touchProject();
  renderBodyBuilder();
}

function toggleMiniPart(mini) {
  const person = ensureDraftPersonData();
  const selected = person.selectedParts || [];
  if (selected.length !== 1) return;
  const id = selected[0];
  person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
  person.parts[id].mini ||= [];
  if (person.parts[id].mini.includes(mini)) person.parts[id].mini = person.parts[id].mini.filter(m => m !== mini);
  else person.parts[id].mini.push(mini);
  touchProject();
  renderBodyBuilder();
  bodyToolOpen = true;
}

function applyImageLabel(mount) {
  const person = ensureDraftPersonData();
  const selected = person.selectedParts || [];
  const imageVal = mount.querySelector("#partImageInput")?.value.trim() || "";
  if (!selected.length || !imageVal) return;
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
    person.parts[id].image = imageVal;
  });
  bodyToolOpen = false;
  touchProject();
  renderBodyBuilder();
}

selectedPartLabels = function(person) {
  const labels = cleanPartLabels();
  return (person.selectedParts || []).map(id => labels.get(id) || id);
};

renderPartSummary = function(person) {
  const rows = cleanBodyParts().map(part => {
    const data = person.parts?.[part.id] || {};
    const bits = [];
    if (data.state) bits.push(`state: ${data.state}`);
    if (data.image) bits.push(`image: ${data.image}`);
    if (data.stencil) bits.push(`stencil: ${data.stencil}`);
    if (data.mini?.length) bits.push(`mini: ${data.mini.join(", ")}`);
    return bits.length ? `<div><strong>${escapeHTML(part.label)}:</strong> ${escapeHTML(bits.join(" | "))}</div>` : "";
  }).join("");
  return rows || `<p>No body-part edits yet.</p>`;
};

renderClothingSummary = function(person) {
  if (!person.clothingGroups?.length) return `<p>No clothing groups yet.</p>`;
  const labels = cleanPartLabels();
  return person.clothingGroups.map(group => `<div><strong>${escapeHTML(group.name || "clothing")}</strong> → ${escapeHTML(group.parts.map(id => labels.get(id) || id).join(", "))}${group.image ? ` <span>(${escapeHTML(group.image)})</span>` : ""}</div>`).join("");
};

applyClothingEdits = function(mount) {
  const person = ensureDraftPersonData();
  const selected = [...(person.selectedParts || [])];
  if (!selected.length) return;
  const name = mount.querySelector("#clothingNameInput")?.value.trim() || "clothing";
  const image = mount.querySelector("#clothingImageInput")?.value.trim() || "";
  const group = { id: `cloth_${Date.now()}_${Math.random().toString(16).slice(2)}`, name, image, parts: selected };
  person.clothingGroups.push(group);
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
    person.parts[id].clothing.push(group.id);
  });
  bodyToolOpen = false;
  touchProject();
  renderBodyBuilder();
};

function renderBrainPrompt() {
  const mount = promptMount();
  if (!mount) return;
  const person = ensureDraftPersonData();
  person.brain ||= {};
  setPeopleModalMode("brain-flow");
  els.envPromptEyebrow.textContent = "Brain Logic";
  els.envPromptTitle.textContent = "Inside the Head";
  els.envPromptHelp.textContent = "Mental logic lives in the brain, separate from physical body-part edits.";
  mount.innerHTML = `
    <div class="brain-prompt-card">
      <input class="custom-input" id="brainWrongBelief" type="text" placeholder="Wrong Belief" value="${escapeAttr(person.brain.wrongBelief || "")}" />
      <input class="custom-input" id="brainWant" type="text" placeholder="Want / Goal" value="${escapeAttr(person.brain.want || "")}" />
      <input class="custom-input" id="brainFear" type="text" placeholder="Fear / Pressure" value="${escapeAttr(person.brain.fear || "")}" />
      <input class="custom-input" id="brainMask" type="text" placeholder="Mask" value="${escapeAttr(person.brain.mask || "")}" />
      <div class="views-as-row">
        <input class="custom-input" id="brainViewsLeft" type="text" placeholder="Views..." value="${escapeAttr(person.brain.viewsAsLeft || "")}" />
        <span>AS</span>
        <input class="custom-input" id="brainViewsRight" type="text" placeholder="...as" value="${escapeAttr(person.brain.viewsAsRight || "")}" />
      </div>
      <input class="custom-input" id="brainMentalState" type="text" placeholder="Mental State" value="${escapeAttr(person.brain.mentalState || "")}" />
      <div class="minimal-person-footer">
        <button class="soft-text-action" id="saveBrainPrompt" type="button">Save Brain</button>
        <button class="soft-text-action" id="backToBodyFromBrain" type="button">Back to Body</button>
      </div>
    </div>
  `;
  mount.querySelector("#saveBrainPrompt")?.addEventListener("click", () => {
    person.brain.wrongBelief = mount.querySelector("#brainWrongBelief")?.value.trim() || "";
    person.brain.want = mount.querySelector("#brainWant")?.value.trim() || "";
    person.brain.fear = mount.querySelector("#brainFear")?.value.trim() || "";
    person.brain.mask = mount.querySelector("#brainMask")?.value.trim() || "";
    person.brain.viewsAsLeft = mount.querySelector("#brainViewsLeft")?.value.trim() || "";
    person.brain.viewsAsRight = mount.querySelector("#brainViewsRight")?.value.trim() || "";
    person.brain.mentalState = mount.querySelector("#brainMentalState")?.value.trim() || "";
    touchProject();
    renderBodyBuilder();
  });
  mount.querySelector("#backToBodyFromBrain")?.addEventListener("click", renderBodyBuilder);
}

updateSelectedBodyGroupBox = function() {
  const layer = document.getElementById("selectedBodyGroupLayer");
  const fig = document.getElementById("bodyFigure");
  if (!layer || !fig) return;
  layer.innerHTML = "";
  const selected = [...fig.querySelectorAll(".body-part.is-selected")];
  if (!selected.length) return;
  const figRect = fig.getBoundingClientRect();
  const rects = selected.map(el => {
    const r = el.getBoundingClientRect();
    return { left: r.left - figRect.left, top: r.top - figRect.top, right: r.right - figRect.left, bottom: r.bottom - figRect.top };
  });
  const totalLeft = Math.min(...rects.map(r => r.left));
  const totalTop = Math.min(...rects.map(r => r.top));
  const totalRight = Math.max(...rects.map(r => r.right));
  const totalBottom = Math.max(...rects.map(r => r.bottom));
  const unionArea = rects.reduce((sum, r) => sum + Math.max(1, r.right - r.left) * Math.max(1, r.bottom - r.top), 0);
  const boundingArea = Math.max(1, totalRight - totalLeft) * Math.max(1, totalBottom - totalTop);
  const split = rects.length > 1 && boundingArea > unionArea * 2.9;
  if (!split) {
    addSelectionGlow(layer, totalLeft - 10, totalTop - 10, totalRight - totalLeft + 20, totalBottom - totalTop + 20);
    return;
  }
  rects.forEach(r => addSelectionGlow(layer, r.left - 8, r.top - 8, r.right - r.left + 16, r.bottom - r.top + 16, "small"));
  const line = document.createElement("div");
  line.className = "selection-connector-glow";
  line.style.left = `${totalLeft}px`;
  line.style.top = `${(totalTop + totalBottom) / 2}px`;
  line.style.width = `${totalRight - totalLeft}px`;
  layer.appendChild(line);
};

function addSelectionGlow(layer, left, top, width, height, size = "") {
  const box = document.createElement("div");
  box.className = `selected-body-group-box is-on ${size}`;
  box.style.left = `${left}px`;
  box.style.top = `${top}px`;
  box.style.width = `${width}px`;
  box.style.height = `${height}px`;
  layer.appendChild(box);
}



/* MOBILE TEST 27 PATCH — separate identity layer + full-screen builder + snapped mini body mode */
(function mobileTest27Patch(){
  const MAIN_PARTS_27 = [
    { id: "head", label: "Head" },
    { id: "neck", label: "Neck" },
    { id: "torso", label: "Torso" },
    { id: "leftArm", label: "Left Arm" },
    { id: "rightArm", label: "Right Arm" },
    { id: "leftHand", label: "Left Hand" },
    { id: "rightHand", label: "Right Hand" },
    { id: "leftLeg", label: "Left Leg" },
    { id: "rightLeg", label: "Right Leg" },
    { id: "leftFoot", label: "Left Foot" },
    { id: "rightFoot", label: "Right Foot" }
  ];

  const REGIONS_27 = ["head", "torso", "legs", "feet"];
  const REGION_LABELS_27 = { head: "Head", torso: "Torso", legs: "Legs", feet: "Feet" };
  const PART_TO_REGION_27 = {
    head: "head",
    neck: "torso",
    torso: "torso",
    leftArm: "torso",
    rightArm: "torso",
    leftHand: "torso",
    rightHand: "torso",
    leftLeg: "legs",
    rightLeg: "legs",
    leftFoot: "feet",
    rightFoot: "feet"
  };
  const MINI_PARTS_27 = {
    head: ["hair", "brain", "eyes", "face", "mouth"],
    torso: ["shoulders", "chest", "stomach", "back", "waist", "hips", "left arm", "right arm", "left hand", "right hand"],
    legs: ["left thigh", "right thigh", "left knee", "right knee", "left shin", "right shin"],
    feet: ["left heel", "right heel", "left toes", "right toes", "left sole", "right sole"]
  };

  let identityMode27 = "new";
  let identityHold27 = null;
  let identityPoint27 = null;
  let builderMode27 = "main";
  let activeRegion27 = "torso";
  let miniSwipe27 = null;
  let miniHold27 = null;
  let mainHold27 = null;
  let toolTarget27 = null;

  function ensureOverlay27(id, className) {
    let node = document.getElementById(id);
    if (!node) {
      node = document.createElement("aside");
      node.id = id;
      node.className = className;
      node.setAttribute("aria-hidden", "true");
      document.body.appendChild(node);
    }
    return node;
  }

  function identityOverlay27() { return ensureOverlay27("personIdentityOverlay27", "identity-overlay-27"); }
  function builderOverlay27() { return ensureOverlay27("characterBuilderOverlay27", "character-builder-overlay-27"); }
  function flashOverlay27() { return ensureOverlay27("screenFlash27", "screen-flash-27"); }

  function openOverlay27(node) {
    node.classList.add("is-open");
    node.setAttribute("aria-hidden", "false");
    els.appShell?.classList.add("modal-open");
  }
  function closeOverlay27(node) {
    node.classList.remove("is-open");
    node.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".identity-overlay-27.is-open, .character-builder-overlay-27.is-open, .stage-overlay.is-open, .slot-overlay.is-open, .options-overlay.is-open")) {
      els.appShell?.classList.remove("modal-open");
    }
  }

  function defaultRole27() {
    try {
      const c = activeProject()?.concept || {};
      return (c.oddPattern?.who || c.episodeFocus?.type || "").trim?.() || "";
    } catch { return ""; }
  }

  function ensurePerson27() {
    const person = activePersonData();
    if (!person.role) person.role = defaultRole27();
    person.parts ||= {};
    person.miniEdits ||= {};
    person.miniSelected ||= {};
    MAIN_PARTS_27.forEach(part => {
      person.parts[part.id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
      person.parts[part.id].clothing ||= [];
      person.parts[part.id].mini ||= [];
    });
    // fold any old hips main-body data into torso, then remove it from selections
    if (person.parts.hips) {
      const torso = person.parts.torso ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
      ["state", "image", "stencil"].forEach(k => { if (!torso[k] && person.parts.hips[k]) torso[k] = person.parts.hips[k]; });
      torso.clothing = Array.from(new Set([...(torso.clothing || []), ...(person.parts.hips.clothing || [])]));
      torso.mini = Array.from(new Set([...(torso.mini || []), "hips", ...(person.parts.hips.mini || [])].filter(Boolean)));
      delete person.parts.hips;
    }
    person.selectedParts = (person.selectedParts || []).filter(id => id !== "hips" && MAIN_PARTS_27.some(p => p.id === id));
    return person;
  }

  function showAddChoice27() {
    const mount = promptMount();
    if (!mount) return;
    personPromptMode = "choose";
    editingEnvItemId = null;
    activePersonId = null;
    els.envPromptEyebrow.textContent = "Environment Prompt";
    els.envPromptTitle.textContent = "Add to Environment";
    const dupeTitle = els.envPromptTitle?.nextElementSibling?.id === "envPromptTitle" ? els.envPromptTitle.nextElementSibling : null;
    if (dupeTitle) dupeTitle.textContent = "Add to Environment";
    els.envPromptHelp.textContent = "Pick what lives here.";
    showDefaultEnvControls(false);
    mount.innerHTML = `
      <div class="env-choice-grid locked-choice-grid choice-grid-27">
        <button class="env-big-choice" id="choosePeoplePrompt" type="button"><span>People</span><small>identity → builder</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Objects</span><small>next pass</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Camera</span><small>next pass</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Path</span><small>next pass</small></button>
      </div>
    `;
    mount.querySelector("#choosePeoplePrompt")?.addEventListener("click", () => {
      closeEnvPrompt();
      personDraft = newBlankPersonData();
      personDraft.role = defaultRole27();
      activePersonId = null;
      identityMode27 = "new";
      openIdentity27();
    });
  }

  openEnvPrompt = function(mode = "add", itemId = null) {
    const env = activeEnvironment();
    editingEnvItemId = itemId;
    const item = itemId ? env.items.find(it => it.id === itemId) : null;
    const mount = promptMount();
    if (mount) mount.innerHTML = "";
    if (mode === "person" || item?.type === "person") {
      closeEnvPrompt();
      activePersonId = item?.id || itemId;
      personDraft = null;
      identityMode27 = "edit";
      openIdentity27();
      return;
    }
    els.envPromptOverlay.classList.add("is-open");
    els.envPromptOverlay.setAttribute("aria-hidden", "false");
    els.appShell.classList.add("modal-open");
    if (mode === "add") {
      showAddChoice27();
      return;
    }
    showDefaultEnvControls(false);
    els.envPromptEyebrow.textContent = "Later Prompt";
    els.envPromptTitle.textContent = "People system first";
    els.envPromptHelp.textContent = "Objects, cameras, and paths stay parked until the people system feels right.";
    mount.innerHTML = `<button class="option-btn" id="backToEnvChoice" type="button">Back</button>`;
    mount.querySelector("#backToEnvChoice")?.addEventListener("click", showAddChoice27);
  };
  renderEnvironmentAddChoice = showAddChoice27;

  function openIdentity27() {
    const overlay = identityOverlay27();
    const person = ensurePerson27();
    overlay.innerHTML = `
      <div class="identity-backdrop-27" data-close-identity></div>
      <section class="identity-layer-27" aria-label="Person identity">
        <p class="identity-kicker-27">${identityMode27 === "edit" ? "Person" : "Add Person"}</p>
        <div class="identity-sentence-27">
          <button class="identity-slot-27 ${person.name ? "is-filled" : ""}" id="identityName27" type="button">${escapeHTML(person.name || "name")}</button>
          <span class="identity-as-27">AS</span>
          <button class="identity-slot-27 ${person.role ? "is-filled" : ""}" id="identityRole27" type="button">${escapeHTML(person.role || defaultRole27() || "role")}</button>
        </div>
        <div class="identity-editor-27" id="identityEditor27" hidden>
          <input class="custom-input" id="identityInput27" type="text" placeholder="type..." />
          <button class="option-btn mini" id="identitySave27" type="button">Save</button>
        </div>
        <p class="identity-hint-27">tap background to exit · hold + flick identity to place</p>
      </section>
      <button class="bottom-glow-27 ${person.name || person.role ? "is-ready" : ""}" id="bottomGlow27" type="button" aria-label="Swipe up to character builder"><span>Swipe up</span></button>
    `;
    overlay.querySelector("[data-close-identity]")?.addEventListener("click", () => closeIdentity27());
    bindIdentitySlots27(overlay, person);
    bindIdentityGestures27(overlay.querySelector(".identity-layer-27"));
    bindBottomGlow27(overlay.querySelector("#bottomGlow27"));
    openOverlay27(overlay);
  }

  function closeIdentity27() {
    closeOverlay27(identityOverlay27());
    activePersonId = null;
    personDraft = null;
  }

  function bindIdentitySlots27(overlay, person) {
    let activeSlot = null;
    const editor = overlay.querySelector("#identityEditor27");
    const input = overlay.querySelector("#identityInput27");
    const save = overlay.querySelector("#identitySave27");
    function openEditor(slot) {
      activeSlot = slot;
      editor.hidden = false;
      input.value = person[slot] || "";
      input.placeholder = slot === "name" ? "name" : "role";
      setTimeout(() => input.focus(), 20);
    }
    function saveEditor() {
      if (!activeSlot) return;
      person[activeSlot] = input.value.trim();
      touchProject();
      openIdentity27();
    }
    overlay.querySelector("#identityName27")?.addEventListener("click", () => openEditor("name"));
    overlay.querySelector("#identityRole27")?.addEventListener("click", () => openEditor("role"));
    save?.addEventListener("click", saveEditor);
    input?.addEventListener("keydown", e => {
      if (e.key === "Enter") saveEditor();
      if (e.key === "Escape") openIdentity27();
    });
  }

  function bindIdentityGestures27(layer) {
    if (!layer) return;
    layer.addEventListener("pointerdown", e => {
      if (e.target.closest("button, input")) return;
      identityPoint27 = { x: e.clientX, y: e.clientY };
      clearTimeout(identityHold27);
      identityHold27 = setTimeout(() => layer.classList.add("is-armed"), LONG_PRESS_MS);
    });
    layer.addEventListener("pointermove", e => {
      if (!identityPoint27) return;
      const moved = Math.abs(e.clientX - identityPoint27.x) + Math.abs(e.clientY - identityPoint27.y);
      if (moved > 16 && !layer.classList.contains("is-armed")) clearTimeout(identityHold27);
    });
    layer.addEventListener("pointerup", e => {
      clearTimeout(identityHold27);
      const armed = layer.classList.contains("is-armed");
      layer.classList.remove("is-armed");
      if (armed && identityPoint27) {
        const dx = e.clientX - identityPoint27.x;
        const dy = e.clientY - identityPoint27.y;
        if (Math.hypot(dx, dy) > 30) placePerson27();
      }
      identityPoint27 = null;
    });
    layer.addEventListener("pointercancel", () => {
      clearTimeout(identityHold27);
      layer.classList.remove("is-armed");
      identityPoint27 = null;
    });
  }

  function bindBottomGlow27(glow) {
    if (!glow) return;
    let start = null;
    const launch = () => openBuilderFlash27();
    glow.addEventListener("click", launch);
    glow.addEventListener("pointerdown", e => {
      start = { x: e.clientX, y: e.clientY };
      glow.setPointerCapture?.(e.pointerId);
      glow.classList.add("is-pulling");
    });
    glow.addEventListener("pointerup", e => {
      if (!start) return;
      const dy = e.clientY - start.y;
      const dx = Math.abs(e.clientX - start.x);
      start = null;
      glow.classList.remove("is-pulling");
      if (dy < -24 && Math.abs(dy) > dx) launch();
    });
    glow.addEventListener("pointercancel", () => { start = null; glow.classList.remove("is-pulling"); });
  }

  function openBuilderFlash27() {
    const flash = flashOverlay27();
    flash.innerHTML = `<div class="flash-beam-27"></div>`;
    flash.classList.add("is-flashing");
    flash.setAttribute("aria-hidden", "false");
    setTimeout(() => {
      closeOverlay27(identityOverlay27());
      openCharacterBuilder27();
    }, 280);
    setTimeout(() => {
      flash.classList.remove("is-flashing");
      flash.setAttribute("aria-hidden", "true");
      flash.innerHTML = "";
    }, 760);
  }

  function placePerson27() {
    const person = ensurePerson27();
    const env = activeEnvironment();
    let item = currentPersonItem();
    if (!item) {
      let point = pendingEnvPoint || { x: 50, y: 50 };
      if (snapEnabled) point = snapPoint(point);
      item = {
        id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        type: "person",
        name: person.name || person.role || "Person",
        x: point.x,
        y: point.y,
        person: structuredClone(person)
      };
      env.items.push(item);
      activePersonId = item.id;
      selectedEnvItemId = item.id;
      personDraft = null;
    } else {
      item.person = structuredClone(person);
      item.name = person.name || person.role || "Person";
    }
    touchProject();
    closeOverlay27(identityOverlay27());
    renderEnvironment();
  }

  function openCharacterBuilder27() {
    const overlay = builderOverlay27();
    builderMode27 = "main";
    toolTarget27 = null;
    renderCharacterBuilder27();
    openOverlay27(overlay);
  }

  function closeBuilder27() {
    closeOverlay27(builderOverlay27());
    openIdentity27();
  }

  function renderCharacterBuilder27() {
    const overlay = builderOverlay27();
    const person = ensurePerson27();
    overlay.innerHTML = person.setupComplete ? renderBuilderMain27(person) : renderBuilderSetup27(person);
    if (!person.setupComplete) bindSetup27(overlay, person);
    else if (builderMode27 === "mini") bindMiniMode27(overlay, person);
    else bindMainBody27(overlay, person);
  }

  function renderBuilderSetup27(person) {
    return `
      <section class="builder-screen-27 setup-screen-27">
        <button class="builder-back-27" id="builderBack27" type="button">↓ Identity</button>
        <div class="builder-body-stage-27 is-blurred">
          ${renderMainBody27(person)}
        </div>
        <section class="setup-panel-27">
          <p class="eyebrow">First-Time Setup</p>
          <h2>Build the Body</h2>
          <p>Choose once. Then the body becomes the editor.</p>
          <div class="setup-row-27">
            <button class="chip-btn" data-gender27="female" type="button">Female</button>
            <button class="chip-btn" data-gender27="male" type="button">Male</button>
          </div>
          <div class="skin-row setup-skins-27">
            ${SKIN_SWATCHES.map(s => `<button class="skin-swatch" data-skin27="${escapeAttr(s.value)}" type="button" style="--swatch:${escapeAttr(s.value)}" aria-label="${escapeAttr(s.name)}"></button>`).join("")}
          </div>
        </section>
      </section>`;
  }

  function bindSetup27(overlay, person) {
    overlay.querySelector("#builderBack27")?.addEventListener("click", closeBuilder27);
    overlay.querySelectorAll("[data-gender27]").forEach(btn => btn.addEventListener("click", () => { person.gender = btn.dataset.gender27; person.setupComplete = Boolean(person.gender && person.skinColor); touchProject(); renderCharacterBuilder27(); }));
    overlay.querySelectorAll("[data-skin27]").forEach(btn => btn.addEventListener("click", () => { person.skinColor = btn.dataset.skin27; person.setupComplete = Boolean(person.gender && person.skinColor); touchProject(); renderCharacterBuilder27(); }));
  }

  function renderBuilderMain27(person) {
    if (builderMode27 === "mini") return renderMiniBodyMode27(person);
    return `
      <section class="builder-screen-27">
        <div class="builder-topbar-27">
          <button class="builder-back-27" id="builderBack27" type="button">↓ Identity</button>
          <span class="mode-pill">Full Body Mode</span>
        </div>
        <div class="builder-body-stage-27">
          ${renderMainBody27(person)}
          <p class="builder-hint-27">Tap body blocks to select. Hold a body block to enter Mini Body Parts Mode.</p>
        </div>
      </section>`;
  }

  function renderMainBody27(person) {
    const selected = new Set(person.selectedParts || []);
    return `
      <div class="main-body-27 is-${escapeAttr(person.gender || "neutral")}" id="mainBody27" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
        ${MAIN_PARTS_27.map(part => `<button class="body-block-27 part-${part.id} ${selected.has(part.id) ? "is-selected" : ""}" data-main-part27="${part.id}" type="button"><span>${escapeHTML(part.label)}</span></button>`).join("")}
      </div>`;
  }

  function bindMainBody27(overlay, person) {
    overlay.querySelector("#builderBack27")?.addEventListener("click", closeBuilder27);
    overlay.querySelectorAll("[data-main-part27]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.mainPart27;
        person.selectedParts ||= [];
        if (person.selectedParts.includes(id)) person.selectedParts = person.selectedParts.filter(x => x !== id);
        else person.selectedParts.push(id);
        touchProject();
        renderCharacterBuilder27();
      });
      btn.addEventListener("pointerdown", () => {
        clearTimeout(mainHold27);
        mainHold27 = setTimeout(() => {
          activeRegion27 = PART_TO_REGION_27[btn.dataset.mainPart27] || "torso";
          builderMode27 = "mini";
          person.selectedParts = [btn.dataset.mainPart27];
          toolTarget27 = null;
          touchProject();
          renderCharacterBuilder27();
        }, LONG_PRESS_MS);
      });
      ["pointerup", "pointercancel", "pointermove"].forEach(type => btn.addEventListener(type, () => clearTimeout(mainHold27)));
    });
  }

  function renderMiniBodyMode27(person) {
    const region = activeRegion27 || "torso";
    return `
      <section class="builder-screen-27 mini-screen-27" data-region27="${region}">
        <div class="builder-topbar-27">
          <button class="builder-back-27" id="exitMini27" type="button">↓ Full Body</button>
          <span class="mode-pill">Mini Body Parts · ${REGION_LABELS_27[region]}</span>
        </div>
        <section class="mini-stage-27" id="miniStage27">
          <div class="region-map-27 region-${region}">
            ${MINI_PARTS_27[region].map(mini => `<button class="mini-part-27 mini-${cssClassName27(mini)} ${isMiniSelected27(person, region, mini) ? "is-selected" : ""}" data-mini-part27="${escapeAttr(mini)}" type="button"><span>${escapeHTML(mini)}</span></button>`).join("")}
          </div>
          <p class="mini-hint-27">Swipe up/down to snap: Head → Torso → Legs → Feet. Hold a mini part for tools.</p>
        </section>
        ${toolTarget27 ? renderMiniTools27(person, toolTarget27.region, toolTarget27.part) : ""}
      </section>`;
  }

  function cssClassName27(text) { return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function miniSelectedList27(person, region) { person.miniSelected ||= {}; person.miniSelected[region] ||= []; return person.miniSelected[region]; }
  function isMiniSelected27(person, region, part) { return miniSelectedList27(person, region).includes(part); }
  function miniEdit27(person, region, part) { person.miniEdits ||= {}; person.miniEdits[region] ||= {}; person.miniEdits[region][part] ||= { state:"", stencil:"", image:"" }; return person.miniEdits[region][part]; }

  function bindMiniMode27(overlay, person) {
    overlay.querySelector("#exitMini27")?.addEventListener("click", () => { builderMode27 = "main"; toolTarget27 = null; renderCharacterBuilder27(); });
    const stage = overlay.querySelector("#miniStage27");
    stage?.addEventListener("pointerdown", e => {
      if (e.target.closest("button, input, label")) return;
      miniSwipe27 = { x:e.clientX, y:e.clientY };
    });
    stage?.addEventListener("pointerup", e => {
      if (!miniSwipe27) return;
      const dy = e.clientY - miniSwipe27.y;
      const dx = Math.abs(e.clientX - miniSwipe27.x);
      miniSwipe27 = null;
      if (Math.abs(dy) > 38 && Math.abs(dy) > dx) {
        const currentIndex = REGIONS_27.indexOf(activeRegion27);
        const nextIndex = clamp(currentIndex + (dy > 0 ? 1 : -1), 0, REGIONS_27.length - 1);
        activeRegion27 = REGIONS_27[nextIndex];
        toolTarget27 = null;
        renderCharacterBuilder27();
      }
    });
    stage?.addEventListener("pointercancel", () => { miniSwipe27 = null; });
    overlay.querySelectorAll("[data-mini-part27]").forEach(btn => {
      btn.addEventListener("click", () => {
        const region = activeRegion27;
        const mini = btn.dataset.miniPart27;
        const list = miniSelectedList27(person, region);
        if (list.includes(mini)) person.miniSelected[region] = list.filter(x => x !== mini);
        else list.push(mini);
        toolTarget27 = null;
        touchProject();
        renderCharacterBuilder27();
      });
      btn.addEventListener("pointerdown", () => {
        clearTimeout(miniHold27);
        miniHold27 = setTimeout(() => {
          toolTarget27 = { region: activeRegion27, part: btn.dataset.miniPart27 };
          const list = miniSelectedList27(person, activeRegion27);
          if (!list.includes(btn.dataset.miniPart27)) list.push(btn.dataset.miniPart27);
          touchProject();
          renderCharacterBuilder27();
        }, LONG_PRESS_MS);
      });
      ["pointerup", "pointercancel", "pointermove"].forEach(type => btn.addEventListener(type, () => clearTimeout(miniHold27)));
    });
    overlay.querySelectorAll("[data-state27]").forEach(btn => btn.addEventListener("click", () => { const edit = miniEdit27(person, toolTarget27.region, toolTarget27.part); edit.state = btn.dataset.state27; touchProject(); renderCharacterBuilder27(); }));
    overlay.querySelectorAll("[data-stencil27]").forEach(btn => btn.addEventListener("click", () => { const edit = miniEdit27(person, toolTarget27.region, toolTarget27.part); edit.stencil = btn.dataset.stencil27; touchProject(); renderCharacterBuilder27(); }));
    overlay.querySelector("#miniImageUpload27")?.addEventListener("change", e => {
      const file = e.target.files?.[0];
      if (!file || !toolTarget27) return;
      const edit = miniEdit27(person, toolTarget27.region, toolTarget27.part);
      edit.image = file.name;
      touchProject();
      renderCharacterBuilder27();
    });
    overlay.querySelector("#closeMiniTools27")?.addEventListener("click", () => { toolTarget27 = null; renderCharacterBuilder27(); });
  }

  function renderMiniTools27(person, region, part) {
    const edit = miniEdit27(person, region, part);
    return `
      <section class="mini-tools-27">
        <button class="tool-close-27" id="closeMiniTools27" type="button">×</button>
        <p class="eyebrow">${escapeHTML(REGION_LABELS_27[region])}</p>
        <h3>${escapeHTML(part)}</h3>
        <div class="tool-row-27">
          ${STATE_OPTIONS.map(s => `<button class="tool-chip" data-state27="${escapeAttr(s)}" type="button">${escapeHTML(s)}</button>`).join("")}
        </div>
        <div class="stencil-row-27">
          ${STENCIL_OPTIONS.map(s => `<button class="stencil-tile" data-stencil27="${escapeAttr(s.id)}" type="button"><span class="stencil-mark">${escapeHTML(s.mark)}</span><small>${escapeHTML(s.label)}</small></button>`).join("")}
        </div>
        <label class="upload-btn-27" for="miniImageUpload27">Upload Image</label>
        <input id="miniImageUpload27" type="file" accept="image/*" hidden />
        <p class="tool-summary-27">${escapeHTML([edit.state, edit.stencil, edit.image].filter(Boolean).join(" · ") || "No edits yet")}</p>
      </section>`;
  }

  // Override the old person grid label helpers to keep new identity values synced.
  savePersonQuick = placePerson27;
})();

/* MOBILE TEST 28 PATCH — glass body, separated mini-part snap sections, bottom controls, visual stencil mode */
(function mobileTest28Patch(){
  const MAIN_PARTS_28 = [
    { id: "head", label: "Head" },
    { id: "neck", label: "Neck" },
    { id: "torso", label: "Torso" },
    { id: "leftArm", label: "Left Arm" },
    { id: "rightArm", label: "Right Arm" },
    { id: "leftHand", label: "Left Hand" },
    { id: "rightHand", label: "Right Hand" },
    { id: "leftLeg", label: "Left Leg" },
    { id: "rightLeg", label: "Right Leg" },
    { id: "leftFoot", label: "Left Foot" },
    { id: "rightFoot", label: "Right Foot" }
  ];

  const REGIONS_28 = ["head", "neck", "torso", "leftArm", "rightArm", "leftHand", "rightHand", "leftLeg", "rightLeg", "leftFoot", "rightFoot"];
  const REGION_LABELS_28 = {
    head: "Head",
    neck: "Neck",
    torso: "Torso",
    leftArm: "Left Arm",
    rightArm: "Right Arm",
    leftHand: "Left Hand",
    rightHand: "Right Hand",
    leftLeg: "Left Leg",
    rightLeg: "Right Leg",
    leftFoot: "Left Foot",
    rightFoot: "Right Foot"
  };
  const PART_TO_REGION_28 = {
    head: "head",
    neck: "neck",
    torso: "torso",
    leftArm: "leftArm",
    rightArm: "rightArm",
    leftHand: "leftHand",
    rightHand: "rightHand",
    leftLeg: "leftLeg",
    rightLeg: "rightLeg",
    leftFoot: "leftFoot",
    rightFoot: "rightFoot"
  };
  const MINI_PARTS_28 = {
    head: ["hair", "forehead", "left ear", "right ear", "left eye", "right eye", "left cheek", "right cheek", "nose", "left jaw", "mouth", "right jaw", "chin"],
    neck: ["front neck", "left side", "right side", "back neck", "throat"],
    torso: ["shoulders", "chest", "stomach", "back", "waist", "hips"],
    leftArm: ["left shoulder", "upper arm", "elbow", "lower arm", "wrist"],
    rightArm: ["right shoulder", "upper arm", "elbow", "lower arm", "wrist"],
    leftHand: ["palm", "thumb", "fingers", "knuckles", "wrist"],
    rightHand: ["palm", "thumb", "fingers", "knuckles", "wrist"],
    leftLeg: ["thigh", "knee", "shin", "calf", "ankle"],
    rightLeg: ["thigh", "knee", "shin", "calf", "ankle"],
    leftFoot: ["heel", "toes", "sole", "ankle", "top foot"],
    rightFoot: ["heel", "toes", "sole", "ankle", "top foot"]
  };
  const STATE_CHOICES_28 = ["normal", "broken", "bruised", "tired", "glowing", "hidden", "shaking", "custom..."];

  let identityMode28 = "new";
  let identityHold28 = null;
  let identityPoint28 = null;
  let builderMode28 = "main";
  let activeRegion28 = "torso";
  let miniSwipe28 = null;
  let miniHold28 = null;
  let mainHold28 = null;
  let selectedMini28 = null;
  let statePromptOpen28 = false;
  let stencilMode28 = false;
  let stencilDrag28 = null;
  let stencilArmedSwipe28 = null;

  function ensureOverlay28(id, className) {
    let node = document.getElementById(id);
    if (!node) {
      node = document.createElement("aside");
      node.id = id;
      node.className = className;
      node.setAttribute("aria-hidden", "true");
      document.body.appendChild(node);
    }
    return node;
  }
  function identityOverlay28() { return ensureOverlay28("personIdentityOverlay28", "identity-overlay-28"); }
  function builderOverlay28() { return ensureOverlay28("characterBuilderOverlay28", "character-builder-overlay-28"); }
  function flashOverlay28() { return ensureOverlay28("screenFlash28", "screen-flash-28"); }
  function cssClass28(text) { return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function clone28(obj) {
    try { return structuredClone(obj); }
    catch { return JSON.parse(JSON.stringify(obj)); }
  }
  function openOverlay28(node) {
    node.classList.add("is-open");
    node.setAttribute("aria-hidden", "false");
    els.appShell?.classList.add("modal-open");
  }
  function closeOverlay28(node) {
    node.classList.remove("is-open");
    node.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".identity-overlay-28.is-open, .character-builder-overlay-28.is-open, .stage-overlay.is-open, .slot-overlay.is-open, .options-overlay.is-open")) {
      els.appShell?.classList.remove("modal-open");
    }
  }
  function defaultRole28() {
    try {
      const c = activeProject()?.concept || {};
      return (c.episodeFocus?.type || "").trim?.() || "";
    } catch { return ""; }
  }
  function ensurePerson28() {
    const person = activePersonData();
    if (!person.role) person.role = defaultRole28();
    person.parts ||= {};
    person.miniEdits ||= {};
    person.miniSelected ||= {};
    MAIN_PARTS_28.forEach(part => {
      person.parts[part.id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
      person.parts[part.id].clothing ||= [];
      person.parts[part.id].mini ||= [];
    });
    if (person.parts.hips) {
      const torso = person.parts.torso ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
      ["state", "image", "stencil"].forEach(k => { if (!torso[k] && person.parts.hips[k]) torso[k] = person.parts.hips[k]; });
      torso.clothing = Array.from(new Set([...(torso.clothing || []), ...(person.parts.hips.clothing || [])]));
      torso.mini = Array.from(new Set([...(torso.mini || []), "hips", ...(person.parts.hips.mini || [])].filter(Boolean)));
      delete person.parts.hips;
    }
    person.selectedParts = (person.selectedParts || []).filter(id => MAIN_PARTS_28.some(p => p.id === id));
    return person;
  }
  function miniEdit28(person, region, part) {
    person.miniEdits ||= {};
    person.miniEdits[region] ||= {};
    person.miniEdits[region][part] ||= {
      state: "",
      image: "",
      stencil: "sparkle",
      stencilColor: "#ffffff",
      stencilX: 50,
      stencilY: 50,
      stencilScale: 1,
      stencilRotate: 0
    };
    return person.miniEdits[region][part];
  }
  function selectedList28(person, region) {
    person.miniSelected ||= {};
    person.miniSelected[region] ||= [];
    return person.miniSelected[region];
  }
  function setSelectedMini28(person, region, part) {
    selectedMini28 = { region, part };
    person.miniSelected ||= {};
    person.miniSelected[region] = [part];
  }
  function activeMiniEdit28(person) {
    if (!selectedMini28) return null;
    return miniEdit28(person, selectedMini28.region, selectedMini28.part);
  }
  function activeMiniPart28() { return selectedMini28?.part || null; }

  function showAddChoice28() {
    const mount = promptMount();
    if (!mount) return;
    document.getElementById("personIdentityOverlay27")?.classList.remove("is-open");
    document.getElementById("characterBuilderOverlay27")?.classList.remove("is-open");
    personPromptMode = "choose";
    editingEnvItemId = null;
    activePersonId = null;
    els.envPromptEyebrow.textContent = "Environment Prompt";
    els.envPromptTitle.textContent = "Add to Environment";
    els.envPromptHelp.textContent = "Pick what lives here.";
    showDefaultEnvControls(false);
    mount.innerHTML = `
      <div class="env-choice-grid locked-choice-grid choice-grid-28">
        <button class="env-big-choice" id="choosePeoplePrompt28" type="button"><span>People</span><small>identity → builder</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Objects</span><small>next pass</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Camera</span><small>next pass</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Path</span><small>next pass</small></button>
      </div>`;
    mount.querySelector("#choosePeoplePrompt28")?.addEventListener("click", () => {
      closeEnvPrompt();
      personDraft = newBlankPersonData();
      personDraft.role = defaultRole28();
      activePersonId = null;
      identityMode28 = "new";
      openIdentity28();
    });
  }

  openEnvPrompt = function(mode = "add", itemId = null) {
    const env = activeEnvironment();
    editingEnvItemId = itemId;
    const item = itemId ? env.items.find(it => it.id === itemId) : null;
    const mount = promptMount();
    if (mount) mount.innerHTML = "";
    if (mode === "person" || item?.type === "person") {
      closeEnvPrompt();
      activePersonId = item?.id || itemId;
      personDraft = null;
      identityMode28 = "edit";
      openIdentity28();
      return;
    }
    els.envPromptOverlay.classList.add("is-open");
    els.envPromptOverlay.setAttribute("aria-hidden", "false");
    els.appShell.classList.add("modal-open");
    if (mode === "add") {
      showAddChoice28();
      return;
    }
    showDefaultEnvControls(false);
    els.envPromptEyebrow.textContent = "Later Prompt";
    els.envPromptTitle.textContent = "People system first";
    els.envPromptHelp.textContent = "Objects, cameras, and paths stay parked until the people system feels right.";
    mount.innerHTML = `<button class="option-btn" id="backToEnvChoice28" type="button">Back</button>`;
    mount.querySelector("#backToEnvChoice28")?.addEventListener("click", showAddChoice28);
  };
  renderEnvironmentAddChoice = showAddChoice28;

  function openIdentity28() {
    const overlay = identityOverlay28();
    const person = ensurePerson28();
    overlay.innerHTML = `
      <div class="identity-backdrop-28" data-close-identity28></div>
      <section class="identity-layer-28" aria-label="Person identity">
        <p class="identity-kicker-28">${identityMode28 === "edit" ? "Person" : "Add Person"}</p>
        <div class="identity-sentence-28">
          <button class="identity-slot-28 ${person.name ? "is-filled" : ""}" id="identityName28" type="button">${escapeHTML(person.name || "name")}</button>
          <span class="identity-as-28">AS</span>
          <button class="identity-slot-28 ${person.role ? "is-filled" : ""}" id="identityRole28" type="button">${escapeHTML(person.role || defaultRole28() || "role")}</button>
        </div>
        <div class="identity-editor-28" id="identityEditor28" hidden>
          <input class="custom-input" id="identityInput28" type="text" placeholder="type..." />
          <button class="option-btn mini" id="identitySave28" type="button">Save</button>
        </div>
        <p class="identity-hint-28">tap background to exit · hold + flick identity to place</p>
      </section>
      <button class="bottom-glow-28 ${person.name || person.role ? "is-ready" : ""}" id="bottomGlow28" type="button" aria-label="Swipe up to character builder"><span>Swipe up</span></button>
    `;
    overlay.querySelector("[data-close-identity28]")?.addEventListener("click", closeIdentity28);
    bindIdentitySlots28(overlay, person);
    bindIdentityGestures28(overlay.querySelector(".identity-layer-28"), person);
    bindBottomGlow28(overlay.querySelector("#bottomGlow28"));
    openOverlay28(overlay);
  }
  function closeIdentity28() { closeOverlay28(identityOverlay28()); }
  function bindIdentitySlots28(overlay, person) {
    const editor = overlay.querySelector("#identityEditor28");
    const input = overlay.querySelector("#identityInput28");
    let slot = null;
    function openEditor(nextSlot) {
      slot = nextSlot;
      editor.hidden = false;
      input.placeholder = nextSlot === "name" ? "name" : "role";
      input.value = person[nextSlot] || "";
      setTimeout(() => input.focus(), 30);
    }
    function saveEditor() {
      if (!slot) return;
      person[slot] = input.value.trim();
      touchProject();
      openIdentity28();
    }
    overlay.querySelector("#identityName28")?.addEventListener("click", () => openEditor("name"));
    overlay.querySelector("#identityRole28")?.addEventListener("click", () => openEditor("role"));
    overlay.querySelector("#identitySave28")?.addEventListener("click", saveEditor);
    input?.addEventListener("keydown", e => {
      if (e.key === "Enter") saveEditor();
      if (e.key === "Escape") openIdentity28();
    });
  }
  function bindIdentityGestures28(layer, person) {
    if (!layer) return;
    layer.addEventListener("pointerdown", e => {
      if (e.target.closest("button, input")) return;
      identityPoint28 = { x:e.clientX, y:e.clientY };
      clearTimeout(identityHold28);
      identityHold28 = setTimeout(() => layer.classList.add("is-armed"), LONG_PRESS_MS);
    });
    layer.addEventListener("pointerup", e => {
      clearTimeout(identityHold28);
      const armed = layer.classList.contains("is-armed");
      layer.classList.remove("is-armed");
      if (armed && identityPoint28 && Math.hypot(e.clientX - identityPoint28.x, e.clientY - identityPoint28.y) > 34) placePerson28();
      identityPoint28 = null;
    });
    layer.addEventListener("pointercancel", () => { clearTimeout(identityHold28); layer.classList.remove("is-armed"); identityPoint28 = null; });
  }
  function bindBottomGlow28(glow) {
    let start = null;
    glow?.addEventListener("pointerdown", e => { start = { x:e.clientX, y:e.clientY }; glow.classList.add("is-pulling"); });
    glow?.addEventListener("pointerup", e => {
      const dy = start ? e.clientY - start.y : 0;
      start = null;
      glow.classList.remove("is-pulling");
      if (dy < -24) flashToBuilder28();
      else flashToBuilder28();
    });
    glow?.addEventListener("pointercancel", () => { start = null; glow.classList.remove("is-pulling"); });
  }
  function flashToBuilder28() {
    const flash = flashOverlay28();
    flash.innerHTML = `<div class="flash-beam-28"></div>`;
    flash.classList.add("is-flashing");
    flash.setAttribute("aria-hidden", "false");
    setTimeout(() => openCharacterBuilder28(), 280);
    setTimeout(() => {
      flash.classList.remove("is-flashing");
      flash.setAttribute("aria-hidden", "true");
      flash.innerHTML = "";
    }, 760);
  }
  function placePerson28() {
    const person = ensurePerson28();
    const env = activeEnvironment();
    let item = currentPersonItem();
    if (!item) {
      let point = pendingEnvPoint || { x: 50, y: 50 };
      if (snapEnabled) point = snapPoint(point);
      item = {
        id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        type: "person",
        name: person.name || person.role || "Person",
        x: point.x,
        y: point.y,
        person: clone28(person)
      };
      env.items.push(item);
      activePersonId = item.id;
      selectedEnvItemId = item.id;
      personDraft = null;
    } else {
      item.person = clone28(person);
      item.name = person.name || person.role || "Person";
    }
    touchProject();
    closeIdentity28();
    renderEnvironment();
  }

  function openCharacterBuilder28() {
    const overlay = builderOverlay28();
    builderMode28 = builderMode28 || "main";
    renderCharacterBuilder28();
    openOverlay28(overlay);
    closeIdentity28();
    overlay.focus?.();
  }
  function closeBuilder28() {
    closeOverlay28(builderOverlay28());
    builderMode28 = "main";
    selectedMini28 = null;
    stencilMode28 = false;
    statePromptOpen28 = false;
    openIdentity28();
  }
  function renderCharacterBuilder28() {
    const person = ensurePerson28();
    const overlay = builderOverlay28();
    overlay.tabIndex = -1;
    overlay.innerHTML = person.setupComplete ? renderBuilderMain28(person) : renderSetup28(person);
    if (!person.setupComplete) bindSetup28(overlay, person);
    else if (builderMode28 === "mini") bindMiniMode28(overlay, person);
    else bindMainBody28(overlay, person);
    bindBuilderKeyboard28(overlay, person);
  }
  function renderSetup28(person) {
    return `<section class="builder-screen-28 setup-screen-28">
      <section class="setup-panel-28">
        <p class="eyebrow">First-Time Setup</p>
        <h2>Build the Body</h2>
        <p>Choose once. Then the glass body builder opens.</p>
        <div class="setup-row-28"><button class="chip-btn ${person.gender === "female" ? "is-selected" : ""}" data-gender28="female" type="button">Female</button><button class="chip-btn ${person.gender === "male" ? "is-selected" : ""}" data-gender28="male" type="button">Male</button></div>
        <div class="setup-skins-28">${SKIN_SWATCHES.map(s => `<button class="skin-swatch ${person.skinColor === s.value ? "is-selected" : ""}" data-skin28="${escapeAttr(s.value)}" type="button" style="--swatch:${escapeAttr(s.value)}"></button>`).join("")}</div>
      </section>
    </section>`;
  }
  function bindSetup28(overlay, person) {
    overlay.querySelectorAll("[data-gender28]").forEach(btn => btn.addEventListener("click", () => { person.gender = btn.dataset.gender28; person.setupComplete = Boolean(person.gender && person.skinColor); touchProject(); renderCharacterBuilder28(); }));
    overlay.querySelectorAll("[data-skin28]").forEach(btn => btn.addEventListener("click", () => { person.skinColor = btn.dataset.skin28; person.setupComplete = Boolean(person.gender && person.skinColor); touchProject(); renderCharacterBuilder28(); }));
  }
  function renderBuilderMain28(person) {
    if (builderMode28 === "mini") return renderMiniBodyMode28(person);
    return `<section class="builder-screen-28">
      <div class="builder-topbar-28"><button class="builder-back-28" id="builderBack28" type="button">↓ Identity</button><span class="mode-pill-28">Full Body Mode</span></div>
      <div class="builder-body-stage-28">${renderMainBody28(person)}<p class="builder-hint-28">Tap glass blocks to select. Hold a body block to enter Mini Body Parts Mode.</p></div>
    </section>`;
  }
  function renderMainBody28(person) {
    const selected = new Set(person.selectedParts || []);
    return `<div class="main-body-28 is-${escapeAttr(person.gender || "neutral")}" id="mainBody28" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
      ${MAIN_PARTS_28.map(part => `<button class="body-block-28 part-${part.id} ${selected.has(part.id) ? "is-selected" : ""}" data-main-part28="${part.id}" type="button"><span>${escapeHTML(part.label)}</span></button>`).join("")}
    </div>`;
  }
  function bindMainBody28(overlay, person) {
    overlay.querySelector("#builderBack28")?.addEventListener("click", closeBuilder28);
    overlay.querySelectorAll("[data-main-part28]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.mainPart28;
        person.selectedParts ||= [];
        if (person.selectedParts.includes(id)) person.selectedParts = person.selectedParts.filter(x => x !== id);
        else person.selectedParts.push(id);
        touchProject();
        renderCharacterBuilder28();
      });
      btn.addEventListener("pointerdown", () => {
        clearTimeout(mainHold28);
        mainHold28 = setTimeout(() => {
          activeRegion28 = PART_TO_REGION_28[btn.dataset.mainPart28] || "torso";
          builderMode28 = "mini";
          person.selectedParts = [btn.dataset.mainPart28];
          selectedMini28 = null;
          stencilMode28 = false;
          statePromptOpen28 = false;
          touchProject();
          renderCharacterBuilder28();
        }, LONG_PRESS_MS);
      });
      ["pointerup", "pointercancel", "pointermove"].forEach(type => btn.addEventListener(type, () => clearTimeout(mainHold28)));
    });
  }

  function renderMiniBodyMode28(person) {
    const region = activeRegion28 || "torso";
    const selected = activeMiniPart28();
    const hairSelected = region === "head" && selectedList28(person, "head").includes("hair");
    return `<section class="builder-screen-28 mini-screen-28" data-region28="${region}">
      <div class="builder-topbar-28"><button class="builder-back-28" id="exitMini28" type="button">↓ Full Body</button><span class="mode-pill-28">Mini Body Parts · ${REGION_LABELS_28[region]}</span></div>
      <section class="mini-stage-28" id="miniStage28">
        <div class="region-map-28 region-${region} ${region === "head" ? `has-hair-outline-28 ${hairSelected ? "hair-selected" : ""}` : ""}">
          ${region === "head" ? `<div class="hair-outline-28" aria-hidden="true"></div>` : ""}
          ${MINI_PARTS_28[region].map(mini => renderMiniPart28(person, region, mini)).join("")}
        </div>
        <p class="mini-hint-28">Swipe up/down to snap sections. Tap a mini part. Swipe left/right on it for stencil mode.</p>
      </section>
      ${statePromptOpen28 && selectedMini28 ? renderStatePrompt28(person, selectedMini28.region, selectedMini28.part) : ""}
      ${renderMiniBottomControls28(person, region, selected)}
    </section>`;
  }
  function renderMiniPart28(person, region, mini) {
    const list = selectedList28(person, region);
    const selected = list.includes(mini);
    const edit = miniEdit28(person, region, mini);
    const hasEdit = Boolean(edit.state || edit.image || edit.stencilApplied);
    const showStencil = selected && stencilMode28 || edit.stencilApplied;
    const extraClass = region === "head" && mini === "hair" ? " hair-hit-28" : "";
    return `<button class="mini-part-28 mini-${cssClass28(mini)} ${selected ? "is-selected" : ""} ${hasEdit ? "has-edit" : ""}${extraClass}" data-mini-part28="${escapeAttr(mini)}" type="button" aria-label="${escapeAttr(mini)}">
      <span>${escapeHTML(mini)}</span>
      ${showStencil ? `<i class="stencil-preview-28" style="--stencil-color:${escapeAttr(edit.stencilColor || "#ffffff")}; --stencil-x:${Number(edit.stencilX || 50)}%; --stencil-y:${Number(edit.stencilY || 50)}%; --stencil-scale:${Number(edit.stencilScale || 1)}; --stencil-rotate:${Number(edit.stencilRotate || 0)}deg;">✦</i>` : ""}
    </button>`;
  }
  function renderMiniBottomControls28(person, region, selected) {
    const edit = selectedMini28 ? activeMiniEdit28(person) : null;
    if (!selected) {
      return `<div class="bottom-tools-28 only-upload"><label class="upload-btn-28" for="miniImageUpload28">Upload Image</label><input id="miniImageUpload28" type="file" accept="image/*" hidden /></div>`;
    }
    return `<div class="bottom-tools-28 is-expanded ${stencilMode28 ? "is-stencil" : ""}">
      <label class="upload-btn-28" for="miniImageUpload28">Upload Image</label>
      <input id="miniImageUpload28" type="file" accept="image/*" hidden />
      ${stencilMode28 ? `<label class="state-btn-28 stencil-color-btn-28" for="stencilColor28">Stencil Color<input id="stencilColor28" type="color" value="${escapeAttr(edit?.stencilColor || "#ffffff")}" /></label>` : `<button class="state-btn-28" id="openStatePrompt28" type="button">State</button>`}
    </div>`;
  }
  function renderStatePrompt28(person, region, part) {
    const edit = miniEdit28(person, region, part);
    return `<section class="state-prompt-28">
      <button class="tool-close-28" id="closeStatePrompt28" type="button">×</button>
      <p class="eyebrow">State · ${escapeHTML(part)}</p>
      <div class="state-choice-grid-28">${STATE_CHOICES_28.map(s => `<button class="state-choice-28" data-state28="${escapeAttr(s)}" type="button">${escapeHTML(s)}</button>`).join("")}</div>
      <p class="tool-summary-28">${escapeHTML(edit.state || "No state yet")}</p>
    </section>`;
  }
  function bindMiniMode28(overlay, person) {
    overlay.querySelector("#exitMini28")?.addEventListener("click", () => { builderMode28 = "main"; selectedMini28 = null; stencilMode28 = false; statePromptOpen28 = false; renderCharacterBuilder28(); });
    const stage = overlay.querySelector("#miniStage28");
    stage?.addEventListener("pointerdown", e => {
      if (e.target.closest("button, input, label")) return;
      miniSwipe28 = { x:e.clientX, y:e.clientY };
    });
    stage?.addEventListener("pointerup", e => {
      if (!miniSwipe28) return;
      const dy = e.clientY - miniSwipe28.y;
      const dx = Math.abs(e.clientX - miniSwipe28.x);
      miniSwipe28 = null;
      if (Math.abs(dy) > 38 && Math.abs(dy) > dx) snapRegion28(dy > 0 ? 1 : -1, person);
    });
    stage?.addEventListener("pointercancel", () => { miniSwipe28 = null; });

    overlay.querySelectorAll("[data-mini-part28]").forEach(btn => {
      btn.addEventListener("click", () => {
        const region = activeRegion28;
        const mini = btn.dataset.miniPart28;
        setSelectedMini28(person, region, mini);
        statePromptOpen28 = false;
        touchProject();
        renderCharacterBuilder28();
      });
      btn.addEventListener("pointerdown", e => {
        clearTimeout(miniHold28);
        const region = activeRegion28;
        const mini = btn.dataset.miniPart28;
        const selected = selectedMini28?.region === region && selectedMini28?.part === mini;
        stencilArmedSwipe28 = { x:e.clientX, y:e.clientY, part: mini, region };
        if (selected && stencilMode28) startStencilDrag28(e, person, region, mini);
        miniHold28 = setTimeout(() => {
          setSelectedMini28(person, region, mini);
          statePromptOpen28 = true;
          touchProject();
          renderCharacterBuilder28();
        }, LONG_PRESS_MS);
      });
      btn.addEventListener("pointermove", e => {
        if (stencilDrag28) {
          moveStencil28(e, person);
          return;
        }
        if (!stencilArmedSwipe28) return;
        const dx = e.clientX - stencilArmedSwipe28.x;
        const dy = e.clientY - stencilArmedSwipe28.y;
        if (Math.abs(dx) + Math.abs(dy) > 12) clearTimeout(miniHold28);
      });
      btn.addEventListener("pointerup", e => {
        clearTimeout(miniHold28);
        if (stencilDrag28) { endStencilDrag28(person); return; }
        if (stencilArmedSwipe28) {
          const dx = e.clientX - stencilArmedSwipe28.x;
          const dy = Math.abs(e.clientY - stencilArmedSwipe28.y);
          if (Math.abs(dx) > 35 && Math.abs(dx) > dy) {
            setSelectedMini28(person, stencilArmedSwipe28.region, stencilArmedSwipe28.part);
            stencilMode28 = !stencilMode28;
            const edit = activeMiniEdit28(person);
            if (stencilMode28 && edit) edit.stencilApplied = true;
            statePromptOpen28 = false;
            touchProject();
            renderCharacterBuilder28();
          }
        }
        stencilArmedSwipe28 = null;
      });
      btn.addEventListener("pointercancel", () => { clearTimeout(miniHold28); stencilArmedSwipe28 = null; stencilDrag28 = null; });
    });
    overlay.querySelector("#openStatePrompt28")?.addEventListener("click", () => { if (selectedMini28) { statePromptOpen28 = true; stencilMode28 = false; renderCharacterBuilder28(); }});
    overlay.querySelector("#closeStatePrompt28")?.addEventListener("click", () => { statePromptOpen28 = false; renderCharacterBuilder28(); });
    overlay.querySelectorAll("[data-state28]").forEach(btn => btn.addEventListener("click", () => {
      if (!selectedMini28) return;
      const value = btn.dataset.state28;
      if (value === "custom...") {
        const custom = prompt("Custom state?") || "";
        if (!custom.trim()) return;
        miniEdit28(person, selectedMini28.region, selectedMini28.part).state = custom.trim();
      } else {
        miniEdit28(person, selectedMini28.region, selectedMini28.part).state = value;
      }
      statePromptOpen28 = false;
      touchProject();
      renderCharacterBuilder28();
    }));
    overlay.querySelector("#stencilColor28")?.addEventListener("input", e => {
      const edit = activeMiniEdit28(person);
      if (!edit) return;
      edit.stencilColor = e.target.value;
      edit.stencilApplied = true;
      touchProject();
      renderCharacterBuilder28();
    });
    overlay.querySelector("#miniImageUpload28")?.addEventListener("change", e => {
      const file = e.target.files?.[0];
      if (!file || !selectedMini28) return;
      const edit = miniEdit28(person, selectedMini28.region, selectedMini28.part);
      edit.image = file.name;
      touchProject();
      renderCharacterBuilder28();
    });
  }
  function snapRegion28(delta, person) {
    const currentIndex = REGIONS_28.indexOf(activeRegion28);
    const nextIndex = clamp((currentIndex < 0 ? 0 : currentIndex) + delta, 0, REGIONS_28.length - 1);
    activeRegion28 = REGIONS_28[nextIndex];
    selectedMini28 = null;
    stencilMode28 = false;
    statePromptOpen28 = false;
    renderCharacterBuilder28();
  }
  function startStencilDrag28(e, person, region, mini) {
    const edit = miniEdit28(person, region, mini);
    edit.stencilApplied = true;
    const rect = e.currentTarget.getBoundingClientRect();
    stencilDrag28 = { rect, region, mini };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    clearTimeout(miniHold28);
  }
  function moveStencil28(e, person) {
    if (!stencilDrag28) return;
    const edit = miniEdit28(person, stencilDrag28.region, stencilDrag28.mini);
    edit.stencilX = clamp(((e.clientX - stencilDrag28.rect.left) / stencilDrag28.rect.width) * 100, 0, 100);
    edit.stencilY = clamp(((e.clientY - stencilDrag28.rect.top) / stencilDrag28.rect.height) * 100, 0, 100);
    touchProject();
    const preview = e.currentTarget.querySelector(".stencil-preview-28");
    if (preview) {
      preview.style.setProperty("--stencil-x", `${edit.stencilX}%`);
      preview.style.setProperty("--stencil-y", `${edit.stencilY}%`);
    }
  }
  function endStencilDrag28(person) {
    stencilDrag28 = null;
    touchProject();
    renderCharacterBuilder28();
  }
  function bindBuilderKeyboard28(overlay, person) {
    overlay.onkeydown = e => {
      if (e.target.matches("input, textarea")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        if (statePromptOpen28) { statePromptOpen28 = false; renderCharacterBuilder28(); return; }
        if (builderMode28 === "mini") { builderMode28 = "main"; selectedMini28 = null; stencilMode28 = false; renderCharacterBuilder28(); return; }
        closeBuilder28();
      }
      if (builderMode28 !== "mini") return;
      if (e.key === "ArrowDown") { e.preventDefault(); snapRegion28(1, person); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); snapRegion28(-1, person); return; }
      const minis = MINI_PARTS_28[activeRegion28] || [];
      if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !stencilMode28) {
        e.preventDefault();
        const current = selectedMini28?.region === activeRegion28 ? minis.indexOf(selectedMini28.part) : -1;
        const next = clamp(current + (e.key === "ArrowRight" ? 1 : -1), 0, minis.length - 1);
        if (minis[next]) setSelectedMini28(person, activeRegion28, minis[next]);
        renderCharacterBuilder28();
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (!selectedMini28 && minis[0]) setSelectedMini28(person, activeRegion28, minis[0]);
        else if (!stencilMode28) statePromptOpen28 = true;
        renderCharacterBuilder28();
        return;
      }
      if (e.key.toLowerCase() === "s") { e.preventDefault(); if (selectedMini28) { statePromptOpen28 = true; stencilMode28 = false; renderCharacterBuilder28(); } return; }
      if (e.key.toLowerCase() === "i") { e.preventDefault(); overlay.querySelector("#miniImageUpload28")?.click(); return; }
      if (e.key.toLowerCase() === "c") { e.preventDefault(); if (selectedMini28) { stencilMode28 = true; const edit = activeMiniEdit28(person); if (edit) edit.stencilApplied = true; renderCharacterBuilder28(); } return; }
      if (selectedMini28 && stencilMode28) {
        const edit = activeMiniEdit28(person);
        if (!edit) return;
        if (e.key === "+" || e.key === "=") { e.preventDefault(); edit.stencilScale = clamp((Number(edit.stencilScale) || 1) + .1, .35, 3); touchProject(); renderCharacterBuilder28(); }
        if (e.key === "-" || e.key === "_") { e.preventDefault(); edit.stencilScale = clamp((Number(edit.stencilScale) || 1) - .1, .35, 3); touchProject(); renderCharacterBuilder28(); }
        if (e.key.toLowerCase() === "r") { e.preventDefault(); edit.stencilRotate = (Number(edit.stencilRotate) || 0) + (e.shiftKey ? -15 : 15); edit.stencilApplied = true; touchProject(); renderCharacterBuilder28(); }
        if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); edit.stencilApplied = false; edit.stencil = ""; touchProject(); renderCharacterBuilder28(); }
      }
    };
    setTimeout(() => overlay.focus(), 30);
  }

  // keep old public helper name connected to the current placement behavior
  savePersonQuick = placePerson28;
})();

/* MOBILE TEST 31 PATCH — connected body visual + mini focus + stencil exit */
(function mobileTest31Patch(){
  const MAIN_PARTS_31 = [
    { id: "head", label: "Head" },
    { id: "torso", label: "Torso + Neck" },
    { id: "leftArm", label: "Left Arm + Hand" },
    { id: "rightArm", label: "Right Arm + Hand" },
    { id: "leftLeg", label: "Left Leg" },
    { id: "rightLeg", label: "Right Leg" },
    { id: "leftFoot", label: "Left Foot" },
    { id: "rightFoot", label: "Right Foot" }
  ];
  const REGIONS_31 = ["head", "torso", "leftArm", "rightArm", "leftLeg", "rightLeg", "leftFoot", "rightFoot"];
  const REGION_LABELS_31 = {
    head: "Head / Face",
    torso: "Torso + Neck",
    leftArm: "Left Arm + Hand",
    rightArm: "Right Arm + Hand",
    leftLeg: "Left Leg",
    rightLeg: "Right Leg",
    leftFoot: "Left Foot",
    rightFoot: "Right Foot"
  };
  const PART_TO_REGION_31 = { head:"head", torso:"torso", leftArm:"leftArm", rightArm:"rightArm", leftLeg:"leftLeg", rightLeg:"rightLeg", leftFoot:"leftFoot", rightFoot:"rightFoot" };
  const MINI_PARTS_31 = {
    head: ["hair top", "hair upper left", "hair upper right", "hair left side", "hair right side", "hair lower left", "hair lower right", "forehead", "left eye", "right eye", "left ear", "right ear", "left cheek", "nose", "right cheek", "left jaw", "mouth", "right jaw", "chin"],
    torso: ["neck", "shoulders", "chest", "stomach", "waist", "hips"],
    leftArm: ["shoulder", "upper arm", "elbow", "forearm", "wrist", "hand"],
    rightArm: ["shoulder", "upper arm", "elbow", "forearm", "wrist", "hand"],
    leftLeg: ["thigh", "knee", "shin", "ankle"],
    rightLeg: ["thigh", "knee", "shin", "ankle"],
    leftFoot: ["ankle", "top foot", "toes"],
    rightFoot: ["ankle", "top foot", "toes"]
  };
  const STATE_CHOICES_31 = ["normal", "broken", "bruised", "tired", "glowing", "hidden", "shaking", "custom..."];
  const FALLBACK_STENCILS_31 = [
    { id: "sparkle", label: "Sparkle", mark: "✦" },
    { id: "scar", label: "Scar", mark: "╱" },
    { id: "crack", label: "Crack", mark: "⌁" },
    { id: "dot", label: "Dot", mark: "•" },
    { id: "burst", label: "Burst", mark: "✺" }
  ];
  const stencilChoices31 = () => (Array.isArray(STENCIL_OPTIONS) && STENCIL_OPTIONS.length ? STENCIL_OPTIONS : FALLBACK_STENCILS_31);

  let identityMode31 = "new";
  let identityHold31 = null;
  let identityPoint31 = null;
  let builderMode31 = "main";
  let activeRegion31 = "torso";
  let activeMini31 = null;
  let focusedMini31 = null;
  let toolExpanded31 = false;
  let statePromptOpen31 = false;
  let stencilMode31 = false;
  let mainHold31 = null;
  let miniHold31 = null;
  let swipeStart31 = null;
  let handleSwipe31 = null;
  let colorHold31 = null;
  let suppressBackdrop31 = false;

  function ensureOverlay31(id, className) {
    let node = document.getElementById(id);
    if (!node) {
      node = document.createElement("aside");
      node.id = id;
      node.className = className;
      node.setAttribute("aria-hidden", "true");
      document.body.appendChild(node);
    }
    return node;
  }
  function identityOverlay31() { return ensureOverlay31("personIdentityOverlay31", "identity-overlay-31"); }
  function builderOverlay31() { return ensureOverlay31("characterBuilderOverlay31", "character-builder-overlay-31"); }
  function flashOverlay31() { return ensureOverlay31("screenFlash31", "screen-flash-31"); }
  function cssClass31(text) { return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function titleCase31(text) { return String(text || "").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "); }
  function canonicalMiniPart31(part) {
    const raw = String(part || "");
    const key = raw.toLowerCase();
    if (key.includes("hair")) return "hair";
    return raw;
  }
  function displayMiniPart31(part) {
    const canonical = canonicalMiniPart31(part);
    return canonical === "hair" ? "Hair" : titleCase31(canonical);
  }
  function clone31(obj) { try { return structuredClone(obj); } catch { return JSON.parse(JSON.stringify(obj)); } }
  function openOverlay31(node) { node.classList.add("is-open"); node.setAttribute("aria-hidden", "false"); els.appShell?.classList.add("modal-open"); }
  function closeOverlay31(node) {
    node.classList.remove("is-open"); node.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".identity-overlay-31.is-open, .character-builder-overlay-31.is-open, .identity-overlay-28.is-open, .character-builder-overlay-28.is-open, .stage-overlay.is-open, .slot-overlay.is-open, .options-overlay.is-open")) els.appShell?.classList.remove("modal-open");
  }
  function defaultRole31() { try { return (activeProject()?.concept?.episodeFocus?.type || "").trim?.() || ""; } catch { return ""; } }
  function currentPartIds31() { return new Set(MAIN_PARTS_31.map(p => p.id)); }
  function ensurePerson31() {
    const person = activePersonData();
    if (!person.role) person.role = defaultRole31();
    person.parts ||= {};
    person.miniEdits ||= {};
    person.miniSelected ||= {};
    MAIN_PARTS_31.forEach(part => {
      person.parts[part.id] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
      person.parts[part.id].clothing ||= [];
      person.parts[part.id].mini ||= [];
    });
    if (person.parts.neck) {
      const torso = person.parts.torso ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
      ["state", "image", "stencil"].forEach(k => { if (!torso[k] && person.parts.neck[k]) torso[k] = person.parts.neck[k]; });
      torso.clothing = Array.from(new Set([...(torso.clothing || []), ...(person.parts.neck.clothing || [])]));
      torso.mini = Array.from(new Set([...(torso.mini || []), "neck", ...(person.parts.neck.mini || [])].filter(Boolean)));
      delete person.parts.neck;
    }
    ["leftHand", "rightHand"].forEach(handId => {
      if (!person.parts[handId]) return;
      const armId = handId === "leftHand" ? "leftArm" : "rightArm";
      const arm = person.parts[armId] ||= { state: "", image: "", stencil: "", clothing: [], mini: [] };
      ["state", "image", "stencil"].forEach(k => { if (!arm[k] && person.parts[handId][k]) arm[k] = person.parts[handId][k]; });
      arm.clothing = Array.from(new Set([...(arm.clothing || []), ...(person.parts[handId].clothing || [])]));
      arm.mini = Array.from(new Set([...(arm.mini || []), "hand", ...(person.parts[handId].mini || [])].filter(Boolean)));
      delete person.parts[handId];
    });
    const valid = currentPartIds31();
    person.selectedParts = (person.selectedParts || []).filter(id => valid.has(id));
    return person;
  }
  function miniEdit31(person, region, part) {
    person.miniEdits ||= {};
    person.miniEdits[region] ||= {};
    person.miniEdits[region][part] ||= { state: "", image: "", stencil: "sparkle", stencilIndex: 0, stencilColor: "#ffffff", stencilX: 50, stencilY: 50, stencilScale: 1, stencilRotate: 0, stencilApplied: false };
    return person.miniEdits[region][part];
  }
  function selectedList31(person, region) { person.miniSelected ||= {}; person.miniSelected[region] ||= []; return person.miniSelected[region]; }
    function activeMiniEdit31(person) { return activeMini31 ? miniEdit31(person, activeMini31.region, activeMini31.part) : null; }
    function stencilChoice31(edit) { const choices = stencilChoices31(); const index = clamp(Number(edit?.stencilIndex || 0), 0, choices.length - 1); return choices[index] || choices[0] || FALLBACK_STENCILS_31[0]; }
  function hideOldOverlays31() { ["personIdentityOverlay27", "characterBuilderOverlay27", "personIdentityOverlay28", "characterBuilderOverlay28", "personIdentityOverlay30", "characterBuilderOverlay30"].forEach(id => { const node = document.getElementById(id); if (node) { node.classList.remove("is-open"); node.setAttribute("aria-hidden", "true"); } }); }

  function showAddChoice31() {
    const mount = promptMount();
    if (!mount) return;
    hideOldOverlays31();
    personPromptMode = "choose";
    editingEnvItemId = null;
    activePersonId = null;
    els.envPromptEyebrow.textContent = "Environment Prompt";
    els.envPromptTitle.textContent = "Add to Environment";
    els.envPromptHelp.textContent = "Pick what lives here.";
    showDefaultEnvControls(false);
    mount.innerHTML = `<div class="env-choice-grid locked-choice-grid choice-grid-28 choice-grid-31">
        <button class="env-big-choice" id="choosePeoplePrompt31" type="button"><span>People</span><small>identity → builder</small></button>
        <button class="env-big-choice" id="chooseObjectPrompt31" type="button"><span>Objects</span><small>name → shape → image → state → stencil</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Camera</span><small>next pass</small></button>
        <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Path</span><small>next pass</small></button>
      </div>`;
    mount.querySelector("#choosePeoplePrompt31")?.addEventListener("click", () => {
      closeEnvPrompt();
      personDraft = newBlankPersonData();
      personDraft.role = "";
      activePersonId = null;
      identityMode31 = "new";
      openCharacterBuilder31();
    });
    mount.querySelector("#chooseObjectPrompt31")?.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      startObjectCreator31();
    });
  }

  openEnvPrompt = function(mode = "add", itemId = null) {
    const env = activeEnvironment();
    editingEnvItemId = itemId;
    const item = itemId ? env.items.find(it => it.id === itemId) : null;
    const mount = promptMount();
    if (mount) mount.innerHTML = "";
    if (mode === "person" || item?.type === "person") {
      closeEnvPrompt();
      activePersonId = item?.id || itemId;
      personDraft = null;
      identityMode31 = "edit";
      openCharacterBuilder31();
      return;
    }
    els.envPromptOverlay.classList.add("is-open");
    els.envPromptOverlay.setAttribute("aria-hidden", "false");
    els.appShell.classList.add("modal-open");
    if (mode === "add") { showAddChoice31(); return; }
    showDefaultEnvControls(false);
    els.envPromptEyebrow.textContent = "Later Prompt";
    els.envPromptTitle.textContent = "People system first";
    els.envPromptHelp.textContent = "Objects, cameras, and paths stay parked until the people system feels right.";
    mount.innerHTML = `<button class="option-btn" id="backToEnvChoice31" type="button">Back</button>`;
    mount.querySelector("#backToEnvChoice31")?.addEventListener("click", showAddChoice31);
  };
  renderEnvironmentAddChoice = showAddChoice31;

  function openIdentity31() {
    const overlay = identityOverlay31();
    const person = ensurePerson31();
    overlay.innerHTML = `<div class="identity-backdrop-31" data-close-identity31></div>
      <section class="identity-layer-31" aria-label="Person identity">
        <p class="identity-kicker-31">${identityMode31 === "edit" ? "Person" : "Add Person"}</p>
        <div class="identity-sentence-31">
          <button class="identity-slot-31 ${person.name ? "is-filled" : ""}" id="identityName31" type="button">${escapeHTML(person.name || "name")}</button>
          <span class="identity-as-31">AS</span>
          <button class="identity-slot-31 ${person.role ? "is-filled" : ""}" id="identityRole31" type="button">${escapeHTML(person.role || defaultRole31() || "role")}</button>
        </div>
        <div class="identity-editor-31" id="identityEditor31" hidden>
          <input class="custom-input" id="identityInput31" type="text" placeholder="type..." />
          <button class="option-btn mini" id="identitySave31" type="button">Save</button>
        </div>
        <p class="identity-hint-31">tap background to exit · hold + flick identity to place</p>
      </section>
      <button class="bottom-glow-31 ${person.name || person.role ? "is-ready" : ""}" id="bottomGlow31" type="button" aria-label="Swipe up to character builder"><span>Swipe up</span></button>`;
    overlay.querySelector("[data-close-identity31]")?.addEventListener("click", closeIdentity31);
    bindIdentitySlots31(overlay, person);
    bindIdentityGestures31(overlay.querySelector(".identity-layer-31"));
    bindBottomGlow31(overlay.querySelector("#bottomGlow31"));
    openOverlay31(overlay);
  }
  function closeIdentity31() { closeOverlay31(identityOverlay31()); }
  function bindIdentitySlots31(overlay, person) {
    const editor = overlay.querySelector("#identityEditor31");
    const input = overlay.querySelector("#identityInput31");
    let slot = null;
    function openEditor(nextSlot) { slot = nextSlot; editor.hidden = false; input.placeholder = nextSlot === "name" ? "name" : "role"; input.value = person[nextSlot] || ""; setTimeout(() => input.focus(), 30); }
    function saveEditor() { if (!slot) return; person[slot] = input.value.trim(); touchProject(); openIdentity31(); }
    overlay.querySelector("#identityName31")?.addEventListener("click", () => openEditor("name"));
    overlay.querySelector("#identityRole31")?.addEventListener("click", () => openEditor("role"));
    overlay.querySelector("#identitySave31")?.addEventListener("click", saveEditor);
    input?.addEventListener("keydown", e => { if (e.key === "Enter") saveEditor(); if (e.key === "Escape") openIdentity31(); });
  }
  function bindIdentityGestures31(layer) {
    if (!layer) return;
    layer.addEventListener("pointerdown", e => { if (e.target.closest("button, input")) return; identityPoint31 = { x:e.clientX, y:e.clientY }; clearTimeout(identityHold31); identityHold31 = setTimeout(() => layer.classList.add("is-armed"), LONG_PRESS_MS); });
    layer.addEventListener("pointermove", e => { if (!identityPoint31) return; const moved = Math.abs(e.clientX - identityPoint31.x) + Math.abs(e.clientY - identityPoint31.y); if (moved > 16 && !layer.classList.contains("is-armed")) clearTimeout(identityHold31); });
    layer.addEventListener("pointerup", e => { clearTimeout(identityHold31); const armed = layer.classList.contains("is-armed"); layer.classList.remove("is-armed"); if (armed && identityPoint31 && Math.hypot(e.clientX - identityPoint31.x, e.clientY - identityPoint31.y) > 34) placePerson31(); identityPoint31 = null; });
    layer.addEventListener("pointercancel", () => { clearTimeout(identityHold31); layer.classList.remove("is-armed"); identityPoint31 = null; });
  }
  function bindBottomGlow31(glow) {
    let start = null;
    const launch = () => flashToBuilder31();
    glow?.addEventListener("click", launch);
    glow?.addEventListener("pointerdown", e => { start = { x:e.clientX, y:e.clientY }; glow.classList.add("is-pulling"); glow.setPointerCapture?.(e.pointerId); });
    glow?.addEventListener("pointerup", e => { const dy = start ? e.clientY - start.y : 0; const dx = start ? Math.abs(e.clientX - start.x) : 0; start = null; glow.classList.remove("is-pulling"); if (dy < -24 && Math.abs(dy) > dx) launch(); });
    glow?.addEventListener("pointercancel", () => { start = null; glow.classList.remove("is-pulling"); });
  }
  function flashToBuilder31() {
    const flash = flashOverlay31();
    flash.innerHTML = `<div class="flash-beam-31"></div>`;
    flash.classList.add("is-flashing"); flash.setAttribute("aria-hidden", "false");
    setTimeout(() => openCharacterBuilder31(), 280);
    setTimeout(() => { flash.classList.remove("is-flashing"); flash.setAttribute("aria-hidden", "true"); flash.innerHTML = ""; }, 760);
  }
  function placePerson31() {
    const person = ensurePerson31();
    const env = activeEnvironment();
    let item = currentPersonItem();
    if (!item) {
      let point = pendingEnvPoint || { x: 50, y: 50 };
      if (snapEnabled) point = snapPoint(point);
      item = { id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`, type: "person", name: person.name || person.role || "Person", x: point.x, y: point.y, person: clone31(person) };
      env.items.push(item); activePersonId = item.id; selectedEnvItemId = item.id; personDraft = null;
    } else { item.person = clone31(person); item.name = person.name || person.role || "Person"; }
    touchProject(); closeIdentity31(); renderEnvironment();
  }


  /* MOBILE TEST 70 — clean direct body-builder exit system */
  function bodyBuilderGlow70() {
    return `<div class="body-builder-glow-70" id="bodyBuilderGlow70" role="button" tabindex="0" aria-label="Swipe up to return to environment">
      <i class="body-builder-glow-halo-70" aria-hidden="true"></i>
      <i class="body-builder-glow-ring-70" aria-hidden="true"></i>
      <span>Swipe up</span>
    </div>`;
  }

  function exitBodyBuilderToEnvironment70() {
    const person = ensurePerson31();
    const env = activeEnvironment();
    let item = currentPersonItem();

    if (!item) {
      let point = pendingEnvPoint || { x: 50, y: 50 };
      if (snapEnabled) point = snapPoint(point);
      item = {
        id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        type: "person",
        name: person.name || person.role || "Person",
        x: point.x,
        y: point.y,
        person: clone31(person)
      };
      env.items.push(item);
      activePersonId = item.id;
    } else {
      item.person = clone31(person);
      item.name = person.name || person.role || item.name || "Person";
    }

    selectedEnvItemId = item.id;
    personDraft = null;

    builderMode31 = "main";
    activeMini31 = null;
    focusedMini31 = null;
    stencilMode31 = false;
    statePromptOpen31 = false;
    toolExpanded31 = false;

    touchProject();
    closeOverlay31(builderOverlay31());
    closeOverlay31(identityOverlay31());
    if (typeof closeEnvMiniPrompt63 === "function") closeEnvMiniPrompt63();

    renderEnvironment();
    switchScreen("environment");
  }

  function bodyBuilderExitFlow70() {
    const overlay = builderOverlay31();
    const glow = overlay.querySelector("#bodyBuilderGlow70");
    if (glow?.classList.contains("is-flooding")) return;

    glow?.classList.add("is-flooding");
    overlay.querySelector(".builder-screen-31")?.classList.add("is-exiting-to-env-70");

    const flash = flashOverlay31();
    flash.innerHTML = `<div class="flash-beam-31 body-exit-beam-70"></div>`;
    flash.classList.add("is-flashing", "body-exit-flash-70");
    flash.setAttribute("aria-hidden", "false");

    setTimeout(() => exitBodyBuilderToEnvironment70(), 320);

    setTimeout(() => {
      flash.classList.remove("is-flashing", "body-exit-flash-70");
      flash.setAttribute("aria-hidden", "true");
      flash.innerHTML = "";
    }, 880);
  }

  function bindBodyBuilderGlow70(overlay) {
    const glow = overlay.querySelector("#bodyBuilderGlow70");
    if (!glow || glow.dataset.bound70 === "true") return;
    glow.dataset.bound70 = "true";

    let start = null;

    const reset = () => {
      start = null;
      glow.style.setProperty("--pull-70", "0");
      glow.classList.remove("is-pulling", "is-ready", "is-charged");
    };

    glow.addEventListener("pointerdown", e => {
      e.preventDefault();
      e.stopPropagation();
      start = { x: e.clientX, y: e.clientY };
      glow.classList.add("is-pulling", "is-charged");
      glow.setPointerCapture?.(e.pointerId);
    }, { passive: false });

    glow.addEventListener("pointermove", e => {
      if (!start) return;
      e.preventDefault();
      e.stopPropagation();
      const dy = start.y - e.clientY;
      const dx = Math.abs(e.clientX - start.x);
      const pull = Math.max(0, Math.min(1, dy / 72));
      glow.style.setProperty("--pull-70", String(pull));
      glow.classList.toggle("is-ready", dy > 18 && dy > dx * .45);
    }, { passive: false });

    glow.addEventListener("pointerup", e => {
      if (!start) return;
      e.preventDefault();
      e.stopPropagation();
      const dy = start.y - e.clientY;
      const dx = Math.abs(e.clientX - start.x);
      reset();
      if (dy > 18 && dy > dx * .45) bodyBuilderExitFlow70();
    }, { passive: false });

    glow.addEventListener("pointercancel", reset);

    glow.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      bodyBuilderExitFlow70();
    });

    glow.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        bodyBuilderExitFlow70();
      }
    });
  }


  function openCharacterBuilder31() { const overlay = builderOverlay31(); builderMode31 = builderMode31 || "main"; renderCharacterBuilder31(); openOverlay31(overlay); bindBodyBuilderGlow70(overlay); closeIdentity31(); overlay.focus?.(); }

  /* BBP Core v3.7.5 — expose the current Environment workspace as the real
     Concept-page destination. This deliberately opens the Environment that
     lives inside the unified People/Character editor instead of revealing the
     retired dotted-grid Environment shell underneath it. */
  window.__bbpOpenCurrentEnvironment375 = function() {
    const person = ensurePerson31();
    const state = ensureCBV2(person);

    /* BBP Core v3.7.6 — Concept entry must activate the Environment in both
       state systems before the first render. The page renderer reads `stage`,
       while the shared toolbar historically read `workspace`; leaving the
       latter on a saved Body value produced a mixed Body/Environment screen
       until the mode control was swiped. */
    state.stage = "environment";
    state.workspace = "environment";
    state.lastStructureWorkspace = "environment";
    state.environmentViewMode255 ||= "environment";
    state.environmentInteractionMode359 ||= "navigate";
    renderCharacterBuilder31();
    const overlay = builderOverlay31();
    openOverlay31(overlay);
    closeIdentity31();
    document.getElementById("environmentScreen")?.classList.add("current-environment-mounted-375");
    overlay.dataset.currentEnvironmentPage375 = "true";
    overlay.focus?.();
  };

  window.__bbpCloseCurrentEnvironment375 = function() {
    const overlay = builderOverlay31();
    window.__bbpEnvironmentCameraCleanup403?.();
    delete overlay.dataset.currentEnvironmentPage375;
    closeOverlay31(overlay);
    document.getElementById("environmentScreen")?.classList.remove("current-environment-mounted-375");
  };
    function renderCharacterBuilder31() {
    renderCharacterBuilderV2();
  }


  /* =========================================================
     CHARACTER BUILDER V2 — FRESH SUBSYSTEM
     =========================================================

     MAINTENANCE MAP (documentation-only pass, Mobile Test 169)
     ----------------------------------------------------------
     State initialization          ensureCBV2()
     Parent block defaults         cbv2DefaultBlock()/cbv2EnsureBlock()
     Model persistence             cbv2MakeRiggedBodySnapshot124(),
                                   cbv2SaveCurrentBody124(),
                                   cbv2LoadRiggedBody124()
     Main editor markup            renderCBV2Placement()
     Toolbar + Edit Fit label      renderCBV2Toolbar()
     Head-child definitions        CBV2_HEAD_CHILDREN_158
     Head-child saved transforms   cbv2EnsureHeadChildRig161()
     Head-child markup             cbv2HeadChildrenMarkup158()
     Parent camera fitting         cbv2FocusParentCamera150()
     Head-child interactions       bindCBV2HeadChildren161()
     Parent selection/deep focus   bindCBV2Blocks()
     Edit Fit toggle               bindCBV2PlacementStage() -> #cbv2BodyConfirm108

     IMPORTANT: cbv2FocusParentCamera150() is the proven, rotation-aware
     parent fitting path. Do not replace it with manual camera offsets.
     ========================================================= */

  const CBV2_STAGES = ["identity","preset","head","torso","legs","feet","editor"];

  /*
    Canonical Character Builder state initializer/migrator.
    Every render calls this, so additions here must be backward-compatible
    with models saved by earlier mobile-test versions.
  */
  function ensureCBV2(person) {
    if (!person.characterBuilderV2) {
      const meaningfulName = !["", "Person", "Name"].includes(String(person.name || "").trim()) ? String(person.name).trim() : "";
      const meaningfulRole = !["", "role", "Role"].includes(String(person.role || "").trim()) ? String(person.role).trim() : "";
      person.characterBuilderV2 = {
        stage: "identity",
        identity: {
          name: meaningfulName,
          role: meaningfulRole,
          gender: "",
          skinTone: ""
        },
        preset: null,
        blocks: {
          head: null,
          torso: null,
          leftArm: null,
          rightArm: null,
          leftLeg: null,
          rightLeg: null,
          leftFoot: null,
          rightFoot: null
        },
        activeBlock: null,
        symmetry: true,
        layers: [],
        uploadedPresets: [],
        completed: false,
        workspace: "body",
        bodyZoom: 1,
        focusedRegion: null,
        detailRegion: null,
        brain: {
          zoom: 1,
          focusedSection: null
        }
      };
    }
    const state = person.characterBuilderV2;
    state.identity ||= {name:"",role:"",gender:"",skinTone:""};
    state.blocks ||= {};
    state.layers ||= [];
    state.uploadedPresets ||= [];
    state.savedRiggedBodies ||= [];
    state.activeRiggedBodyId ||= null;
    state.skinFilters ||= {gender:"any", tone:"any", search:""};
    state.imagePrep ||= {x:0,y:0,scale:1,rotation:0,flip:false,confirmed:false};
    state.toolbarLayout ||= {mode:"top",x:24,y:18};
    if (state.preset?.kind === "css") state.preset = null;
    state.symmetry = state.symmetry !== false;
    state.stage ||= "preset";
    // Mobile Test 254 removes the empty plus-button gate. New and existing
    // Character Editor sessions enter the docked Skin Library immediately.
    if (state.stage === "identity" || state.stage === "start") state.stage = "preset";
    delete state.identityFlowOpen;
    state.workspace ||= "body";
    if (state.bodyZoom === undefined) state.bodyZoom = 1;
    state.brain ||= {zoom:1,focusedSection:null};
    if (state.bodyLocked === undefined) state.bodyLocked = false;
    state.freeCamera ||= {zoom:1,x:0,y:0,rotation:0};
    state.contextFocus ||= "name";
    /*
      TOP-LEVEL CHARACTER EDITOR MODE (Mobile Test 184)
      -------------------------------------------------
      Body Mode owns parent/child rig editing. Object Mode keeps body regions
      available for navigation/anchoring, but the universal Edit button must
      never unlock the body. Older Objects/Details values are migrated because
      those labels predated the final two-mode interaction model.
    */
    if (!['Body','Object'].includes(state.editorMode)) state.editorMode = 'Body';
    /*
      MODE CONTROL WORKSPACE MEMORY (Mobile Test 191)
      ------------------------------------------------
      Object is an editing mode, while Body/Brain are character workspaces.
      Remember the last structural workspace so tapping Object can return to the
      same place without restoring the old full-canvas swipe navigation.
    */
    if (!['body','brain','environment'].includes(state.lastStructureWorkspace)) {
      state.lastStructureWorkspace = ['brain','environment'].includes(state.workspace) ? state.workspace : 'body';
    }

    /*
      OBJECT WORKSPACE PALETTE STATE (Mobile Test 186)
      ------------------------------------------------
      The Object library is now a second free palette rather than a full-width
      bottom sheet. It keeps the toolbar's width and glass language, can detach
      and move anywhere in the editor, and remembers both its position and height.
      The top edge remains the continuous height-resize control from version 185;
      the three-dot pad moves the palette without changing its height.
    */
    state.objectWorkspacePanel ||= {mode:"bottom",x:24,y:240,height:260,lastExpandedHeight:300};
    if (!['bottom','floating'].includes(state.objectWorkspacePanel.mode)) state.objectWorkspacePanel.mode = 'bottom';
    if (!Number.isFinite(Number(state.objectWorkspacePanel.x))) state.objectWorkspacePanel.x = 24;
    if (!Number.isFinite(Number(state.objectWorkspacePanel.y))) state.objectWorkspacePanel.y = 240;
    if (!Number.isFinite(Number(state.objectWorkspacePanel.height))) state.objectWorkspacePanel.height = 260;
    if (!Number.isFinite(Number(state.objectWorkspacePanel.lastExpandedHeight))) state.objectWorkspacePanel.lastExpandedHeight = 300;
    // mobile_test_197: floating palettes may keep an independent user-chosen width.
    if (!Number.isFinite(Number(state.objectWorkspacePanel.width))) state.objectWorkspacePanel.width = 0;
    // mobile_test_198: floating height is preserved separately from the docked height.
    if (!Number.isFinite(Number(state.objectWorkspacePanel.floatingHeight))) state.objectWorkspacePanel.floatingHeight = 0;

    /*
      MOBILE TEST 193 — OBJECT LIBRARY INTERACTION STATE
      --------------------------------------------------
      These fields belong only to the palette UI. They do not create placed
      character objects yet; they remember the current category, selected
      library item, and user-imported preview cards for the later object system.
    */
    state.objectWorkspacePanel.activeCategory ||= "All";
    state.objectWorkspacePanel.selectedLibraryItem ||= "";
    state.objectLibraryItems ||= [];

    /*
      MOBILE TEST 199 — PLACED OBJECT STATE
      ---------------------------------------
      Objects are stored independently from the library. Version 200 adds parent/child anchoring while preserving the direct-manipulation loop.
      Each anchored object stores a local offset from the selected body region. Coordinates are percentages of the untransformed body canvas
      so placed objects continue to follow the existing free-camera layer.
    */
    state.placedObjects ||= [];
    state.selectedPlacedObjectId ||= "";
    state.selectedNestedDetail ||= null;
    state.nestedDetailUi ||= {open:false,target:null};

    /* mobile_test_234: every owner stores its own nested details array. */
    Object.values(state.blocks).forEach(block=>{ if(block) block.details ||= []; });
    Object.values(state.childRigs||{}).forEach(rig=>Object.values(rig||{}).forEach(child=>{ if(child) child.details ||= []; }));
    state.placedObjects.forEach(object=>{ object.details ||= []; });
    // One-time migration from 231/232's global detail-as-object model.
    const legacyDetails=state.placedObjects.filter(item=>item?.kind==='detail');
    if(legacyDetails.length){
      legacyDetails.forEach(detail=>{
        const owner=cbv2DetailOwnerRecord234(state,detail.detailOwner||cbv2TargetFromAnchor234(detail.anchor));
        if(owner){ owner.details ||= []; owner.details.push(cbv2NestedDetailFromLegacy234(detail,owner)); }
      });
      state.placedObjects=state.placedObjects.filter(item=>item?.kind!=='detail');
      state.selectedPlacedObjectId=''; state.objectEditSession=null;
    }
    /* Mobile Test 210: transient transform session for the selected object. */
    if(
      state.objectEditSession &&
      !state.placedObjects.some(item=>String(item.id)===String(state.objectEditSession.id)) &&
      !cbv2FindNestedDetail234(state,state.objectEditSession.id)
    ){
      state.objectEditSession=null;
    }

    state.childArmedParent ||= null;
    state.childRigs ||= {};
    state.activeChildBlock ||= null;
    state.identityStep ||= cbv2FirstIncompleteIdentityStep(state);
    state.identityFurthest ||= state.identityStep;
    return state;
  }

    function cbv2DefaultBlock(type) {
    const defaults = {
      head: {x:20,y:4,w:60,h:14},
      torso:{x:32,y:19,w:36,h:28},
      leftArm:{x:20,y:19,w:12,h:28},
      rightArm:{x:68,y:19,w:12,h:28},
      leftLeg:{x:28,y:48,w:21,h:38},
      rightLeg:{x:51,y:48,w:21,h:38},
      leftFoot:{x:28,y:87,w:21,h:9},
      rightFoot:{x:51,y:87,w:21,h:9}
    };
    return {...defaults[type]};
  }

  function cbv2EnsureBlock(state, type) {
    if (!state.blocks[type]) state.blocks[type] = cbv2DefaultBlock(type);
    if (!Number.isFinite(Number(state.blocks[type].rotation))) state.blocks[type].rotation = 0;
    return state.blocks[type];
  }

  function cbv2EnsureArmRig(state) {
    state.armRig ||= {};
    const torso = cbv2EnsureBlock(state, "torso");
    const left = state.blocks.leftArm;
    const right = state.blocks.rightArm;

    if (!Number.isFinite(Number(state.armRig.gap))) {
      if (left) state.armRig.gap = torso.x - (left.x + left.w);
      else if (right) state.armRig.gap = right.x - (torso.x + torso.w);
      else state.armRig.gap = 0;
    }

    if (!Number.isFinite(Number(state.armRig.yOffset))) {
      const sourceY = left?.y ?? right?.y ?? torso.y;
      state.armRig.yOffset = sourceY - torso.y;
    }

    return state.armRig;
  }

  function cbv2EnsureLegRig(state) {
    state.legRig ||= {};
    const center = cbv2BodyCenter(state);
    const left = state.blocks.leftLeg;
    const right = state.blocks.rightLeg;

    if (!Number.isFinite(Number(state.legRig.gap))) {
      if (left) state.legRig.gap = center - (left.x + left.w);
      else if (right) state.legRig.gap = right.x - center;
      else state.legRig.gap = 1;
    }

    if (!Number.isFinite(Number(state.legRig.y))) {
      state.legRig.y = left?.y ?? right?.y ?? 55;
    }

    return state.legRig;
  }

  function cbv2CreateArmsFromTorso(state) {
    const head = cbv2EnsureBlock(state, "head");
    const torso = cbv2EnsureBlock(state, "torso");
    const center = torso.x + torso.w / 2;
    const leftRoom = Math.max(6, torso.x - head.x);
    const rightRoom = Math.max(6, (head.x + head.w) - (torso.x + torso.w));
    const width = state.symmetry ? Math.max(6, Math.min(leftRoom, rightRoom)) : null;

    state.blocks.leftArm = {
      x: torso.x - (width ?? leftRoom),
      y: torso.y,
      w: width ?? leftRoom,
      h: torso.h
    };
    state.blocks.rightArm = {
      x: torso.x + torso.w,
      y: torso.y,
      w: width ?? rightRoom,
      h: torso.h
    };
    state.armRig = {gap:0,yOffset:0};
  }

  function cbv2AttachArmsToTorso(state) {
    const torso = cbv2EnsureBlock(state, "torso");
    const left = state.blocks.leftArm;
    const right = state.blocks.rightArm;
    if (!left || !right) return;

    const rig = cbv2EnsureArmRig(state);
    const gap = Math.max(-Math.min(left.w, right.w) * .72, Math.min(30, Number(rig.gap || 0)));
    const sharedY = Math.max(0, Math.min(100 - Math.max(left.h,right.h), torso.y + Number(rig.yOffset || 0)));

    if (state.symmetry) {
      const sharedWidth = Math.max(5, left.w || right.w || 6);
      const sharedHeight = Math.max(5, left.h || right.h || torso.h);
      left.w = right.w = sharedWidth;
      left.h = right.h = sharedHeight;
      left.y = right.y = sharedY;
    }

    left.x = Math.max(0, Math.min(100-left.w, torso.x-left.w-gap));
    right.x = Math.max(0, Math.min(100-right.w, torso.x+torso.w+gap));
  }

  function cbv2SyncArms(state) {
    if (!state.blocks.leftArm || !state.blocks.rightArm) {
      cbv2CreateArmsFromTorso(state);
      return;
    }
    cbv2AttachArmsToTorso(state);
  }

  function cbv2SyncLegs(state) {
    const left = cbv2EnsureBlock(state, "leftLeg");
    const right = cbv2EnsureBlock(state, "rightLeg");
    const rig = cbv2EnsureLegRig(state);
    const center = cbv2BodyCenter(state);

    if (state.symmetry) {
      const sharedWidth = Math.max(5, Number(left.w || right.w || 5));
      const sharedHeight = Math.max(5, Number(left.h || right.h || 5));
      const sharedY = Math.max(0, Math.min(100-sharedHeight, Number(rig.y ?? left.y)));
      const gap = Math.max(-sharedWidth*.72, Math.min(30, Number(rig.gap || 0)));

      left.w = right.w = sharedWidth;
      left.h = right.h = sharedHeight;
      left.y = right.y = sharedY;
      left.x = Math.max(0, Math.min(100-sharedWidth, center-gap-sharedWidth));
      right.x = Math.max(0, Math.min(100-sharedWidth, center+gap));
      left.rotation = Number(left.rotation || 0);
      right.rotation = -left.rotation;
    }
  }

  function cbv2SyncFeet(state) {
    const leftLeg = cbv2EnsureBlock(state, "leftLeg");
    const rightLeg = cbv2EnsureBlock(state, "rightLeg");
    const left = cbv2EnsureBlock(state, "leftFoot");
    const right = cbv2EnsureBlock(state, "rightFoot");

    left.x = leftLeg.x;
    left.w = leftLeg.w;
    left.y = leftLeg.y + leftLeg.h + 1;
    right.x = rightLeg.x;
    right.w = rightLeg.w;
    right.y = rightLeg.y + rightLeg.h + 1;

    left.rotation = Number(leftLeg.rotation || 0);
    right.rotation = Number(rightLeg.rotation || 0);

    if (state.symmetry) right.h = left.h;
  }

  function cbv2VisibleBlocks(stage) {
    const map = {
      identity:[],
      preset:[],
      head:["head"],
      torso:["head","torso"],
      arms:["head","leftArm","torso","rightArm"],
      legs:["head","leftArm","torso","rightArm","leftLeg","rightLeg"],
      feet:["head","leftArm","torso","rightArm","leftLeg","rightLeg","leftFoot","rightFoot"],
      editor:["head","leftArm","torso","rightArm","leftLeg","rightLeg","leftFoot","rightFoot"]
    };
    return map[stage] || [];
  }

  function cbv2EnvironmentBackdropMarkup() {
    let env = null;
    try { env = activeEnvironment?.(); } catch {}
    const name = env?.name || "Environment";
    const items = Array.isArray(env?.items) ? env.items : [];

    return `<div class="cbv2-environment-backdrop-119" aria-hidden="true">
      <div class="cbv2-environment-scene-119">
        <strong>${escapeHTML(name)}</strong>
        ${items.map(item => `<i class="is-${escapeAttr(item.type || "object")}"
          style="left:${Number(item.x || 50)}%;top:${Number(item.y || 50)}%">
          ${escapeHTML(item.name || item.type || "")}
        </i>`).join("")}
      </div>
      <div class="cbv2-environment-dark-glass-119"></div>
    </div>`;
  }

  function cbv2PreparedSkinStyle(state) {
    const prep = state.imagePrep || {};
    const scale = Math.max(.35,Math.min(3,Number(prep.scale || 1)));
    const x = Number(prep.x || 0);
    const y = Number(prep.y || 0);
    const rotation = Number(prep.rotation || 0);
    const flip = prep.flip ? -1 : 1;
    return `--prep-x:${x}px;--prep-y:${y}px;--prep-scale:${scale};--prep-rotation:${rotation}deg;--prep-flip:${flip}`;
  }

  function cbv2PresetMarkup(state) {
    const preset = state.preset;
    if (preset?.kind === "image" && preset.src) {
      return `<img class="cbv2-uploaded-body cbv2-skin-image-111 cbv2-prepared-skin-119"
        src="${escapeAttr(preset.src)}" alt="" draggable="false"
        style="${cbv2PreparedSkinStyle(state)}">`;
    }
    return `<div class="cbv2-no-skin-111">
      <span>SKIN REQUIRED</span>
      <small>Choose or upload a skin before rigging.</small>
    </div>`;
  }

  function cbv2BlockMarkup(state, type, activeStage) {
    const block = cbv2EnsureBlock(state, type);
    const isCurrent =
      (activeStage === "head" && type === "head") ||
      (activeStage === "torso" && type === "torso") ||
      (activeStage === "arms" && ["leftArm","rightArm"].includes(type)) ||
      (activeStage === "legs" && ["leftLeg","rightLeg"].includes(type)) ||
      (activeStage === "feet" && ["leftFoot","rightFoot"].includes(type));
    const labels = {
      head:"Head",torso:"Torso",leftArm:"Left Arm",rightArm:"Right Arm",
      leftLeg:"Left Leg",rightLeg:"Right Leg",leftFoot:"Left Foot",rightFoot:"Right Foot"
    };
    const canRotate = !state.bodyLocked && (
      (["leftArm","rightArm"].includes(type) && (activeStage === "arms" || activeStage === "editor")) ||
      (["leftLeg","rightLeg"].includes(type) && (activeStage === "legs" || activeStage === "editor"))
    );

    return `<button class="cbv2-body-block ${isCurrent ? "is-current" : ""} ${state.activeBlock === type ? "is-active" : ""} ${state.bodyLocked ? "is-resting-113" : ""}"
      data-cbv2-block="${type}" type="button"
      style="left:${block.x}%;top:${block.y}%;width:${block.w}%;height:${block.h}%;--cbv2-block-rotation:${Number(block.rotation || 0)}deg">
      <span>${labels[type]}</span>
      ${!state.bodyLocked && (isCurrent || activeStage === "editor") ? `<i class="cbv2-resize-handle" data-cbv2-resize="${type}"></i>` : ""}
      ${canRotate ? `<i class="cbv2-rotate-handle-113" data-cbv2-rotate="${type}" title="Rotate body part"></i>` : ""}
      ${cbv2NestedDetailsMarkup234(state,block,{type:'body',id:type})}
    </button>`;
  }

  const CBV2_IDENTITY_ORDER = ["name","role","complete"];

  function cbv2FirstIncompleteIdentityStep(state) {
    const identity = state?.identity || {};
    if (!String(identity.name || "").trim()) return "name";
    if (!String(identity.role || "").trim()) return "role";
    return "complete";
  }

              function renderCBV2FieldModal(state) {
    return `<section class="cbv2-modal" id="cbv2FieldModal" hidden>
      <div class="cbv2-modal-backdrop" data-cbv2-close-modal></div>
      <div class="cbv2-modal-card">
        <button class="cbv2-modal-close" data-cbv2-close-modal type="button">×</button>
        <div id="cbv2ModalContent"></div>
      </div>
    </section>`;
  }

  function renderCBV2WorkspaceDots(state) {
    return `<div class="cbv2-workspace-dots" aria-label="Workspace">
      <button class="${state.workspace === "body" ? "is-active" : ""}" data-cbv2-workspace="body" type="button" aria-label="Body"></button>
      <button class="${state.workspace === "brain" ? "is-active" : ""}" data-cbv2-workspace="brain" type="button" aria-label="Brain"></button>
    </div>`;
  }

  function renderCBV2Chooser(person, state) {
    return `<section class="cbv2-screen cbv2-chooser-stage">
      <div class="cbv2-topbar">
        <button id="cbv2Exit" type="button">↓ Environment</button>
        <span>Character Builder</span>
      </div>
      <div class="cbv2-mini-identity cbv2-chooser-identity">
        <button data-cbv2-field="name" type="button">${escapeHTML(state.identity.name)}</button>
        <span>as</span>
        <button data-cbv2-field="role" type="button">${escapeHTML(state.identity.role)}</button>
      </div>
      <section class="cbv2-workspace-chooser">
        <button class="cbv2-workspace-card cbv2-body-card" data-cbv2-choose-workspace="body" type="button">
          <div class="cbv2-card-visual cbv2-body-card-visual">
            <div class="cbv2-preview-silhouette"></div>
            <i class="map-head"></i><i class="map-arm left"></i><i class="map-torso"></i><i class="map-arm right"></i>
            <i class="map-leg left"></i><i class="map-leg right"></i><i class="map-foot left"></i><i class="map-foot right"></i>
          </div>
          <strong>Body</strong>
          <span>Choose a skin, then place the rig over it.</span>
        </button>
        <button class="cbv2-workspace-card cbv2-brain-card" data-cbv2-choose-workspace="brain" type="button">
          <div class="cbv2-card-visual cbv2-brain-card-visual">
            <div class="cbv2-brain-shape"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div>
            <span class="cbv2-brain-pulse"></span>
          </div>
          <strong>Brain</strong>
          <span>Build the character's inner world, logic, and mental structure.</span>
        </button>
      </section>
      ${renderCBV2WorkspaceDots(state)}
      ${renderCBV2FieldModal(state)}
    </section>`;
  }

  function renderCBV2Brain(person, state) {
    return `<section class="cbv2-screen cbv2-brain-stage" data-cbv2-safe-swipe>
      <div class="cbv2-topbar cbv2-brain-topbar-191">
        <button id="cbv2Exit" type="button">↓ Environment</button>
        <!--
          Mobile Test 191: Brain keeps the same recessed mode control available,
          so the user can swipe directly back to Body or tap into Object Mode.
        -->
        <button class="cbv2-mode-command-139 cbv2-brain-mode-command-191" id="cbv2ModeButton139" type="button" title="Swipe between Body and Brain; tap for Object Mode">
          <strong>Brain</strong>
        </button>
      </div>
      <div class="cbv2-mini-identity">
        <button data-cbv2-field="name" type="button">${escapeHTML(state.identity.name)}</button>
        <span>as</span>
        <button data-cbv2-field="role" type="button">${escapeHTML(state.identity.role)}</button>
      </div>
      <div class="cbv2-brain-workspace" id="cbv2BrainWorkspace" data-cbv2-safe-swipe>
        <div class="cbv2-brain-shell">
          <div class="cbv2-brain-graphic">
            ${Array.from({length:12},(_,i)=>`<i style="--i:${i}"></i>`).join("")}
            <b></b>
          </div>
          <p class="cbv2-eyebrow">BRAIN FOUNDATION</p>
          <h2>Brain workspace ready</h2>
          <p>The navigation shell is built. The actual brain categories will be designed next.</p>
        </div>
      </div>
      ${renderCBV2FieldModal(state)}
    </section>`;
  }

  function renderCBV2Detail(person, state) {
    const region = state.detailRegion || state.focusedRegion || "part";
    const labels = {
      head:"Head",torso:"Torso",leftArm:"Left Arm",rightArm:"Right Arm",
      leftLeg:"Left Leg",rightLeg:"Right Leg",leftFoot:"Left Foot",rightFoot:"Right Foot"
    };
    return `<section class="cbv2-screen cbv2-detail-stage" data-region="${escapeAttr(region)}">
      <div class="cbv2-topbar">
        <button id="cbv2ExitDetail" type="button">← Full Body</button>
        <span>${escapeHTML(labels[region] || region)} Editor</span>
      </div>
      <div class="cbv2-mini-identity">
        <button data-cbv2-field="name" type="button">${escapeHTML(state.identity.name)}</button>
        <span>as</span>
        <button data-cbv2-field="role" type="button">${escapeHTML(state.identity.role)}</button>
      </div>
      <div class="cbv2-detail-focus">
        <div class="cbv2-detail-orbit">
          <div class="cbv2-detail-block">${escapeHTML(labels[region] || region)}</div>
          <i></i><i></i><i></i>
        </div>
        <p class="cbv2-eyebrow">ZOOM LEVEL</p>
        <h2>${escapeHTML(labels[region] || region)} detail workspace</h2>
        <p>This is the transition foundation. Mini-part controls will be added after the navigation is tested.</p>
      </div>
      <div class="cbv2-zoom-hint">Pinch or scroll out to return</div>
      ${renderCBV2FieldModal(state)}
    </section>`;
  }

  /*
    MODEL PERSISTENCE BOUNDARY
    --------------------------
    Lightweight model metadata/transforms are stored in localStorage.
    Large image data is stored separately in IndexedDB (the 161 helpers).
    childRigs is included in each snapshot, so Head-child edits survive reloads.
  */
  const CBV2_SHARED_BODY_LIBRARY_KEY_124 = "bbp_shared_rigged_body_library_v1";

  function cbv2ReadSharedRiggedBodies124() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CBV2_SHARED_BODY_LIBRARY_KEY_124) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function cbv2WriteSharedRiggedBodies124(items) {
    try {
      localStorage.setItem(CBV2_SHARED_BODY_LIBRARY_KEY_124, JSON.stringify(Array.isArray(items) ? items : []));
      return true;
    } catch {
      return false;
    }
  }

  function cbv2Clone124(value) {
    return JSON.parse(JSON.stringify(value));
  }

  /*
    v3.10.19 — rendered-pixel head thumbnails.
    Capture the actual CSS-transformed body element from the live rig coordinate
    space. The canvas replay uses the browser's computed transform matrix instead
    of rebuilding the transform from saved values.
  */
  function cbv2OffsetWithin318(element, ancestor){
    let x=0,y=0,node=element;
    while(node&&node!==ancestor){
      x+=Number(node.offsetLeft)||0;
      y+=Number(node.offsetTop)||0;
      node=node.offsetParent;
    }
    return {x,y};
  }

  function cbv2ParseTransformOrigin318(value,width,height){
    const parts=String(value||'50% 50%').trim().split(/\s+/);
    const resolve=(part,size)=>String(part||'50%').endsWith('%')
      ? (parseFloat(part)||0)*size/100
      : (parseFloat(part)||0);
    return {x:resolve(parts[0],width),y:resolve(parts[1]||parts[0],height)};
  }

  function cbv2PaintRenderedImage318(context,rigCanvas,sourceImage){
    const boxWidth=Math.max(1,sourceImage.offsetWidth||parseFloat(getComputedStyle(sourceImage).width)||0);
    const boxHeight=Math.max(1,sourceImage.offsetHeight||parseFloat(getComputedStyle(sourceImage).height)||0);
    if(!boxWidth||!boxHeight)return false;

    const offset=cbv2OffsetWithin318(sourceImage,rigCanvas);
    const computed=getComputedStyle(sourceImage);
    const origin=cbv2ParseTransformOrigin318(computed.transformOrigin,boxWidth,boxHeight);
    const matrixText=computed.transform&&computed.transform!=='none'?computed.transform:'matrix(1,0,0,1,0,0)';
    const matrix=new DOMMatrix(matrixText);

    context.save();
    context.translate(offset.x+origin.x,offset.y+origin.y);
    context.transform(matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f);
    context.translate(-origin.x,-origin.y);
    context.drawImage(sourceImage,0,0,boxWidth,boxHeight);
    context.restore();
    return true;
  }

  async function cbv2GenerateHeadThumbnailFromElements319(rigCanvas,sourceImage,head){
    if(!rigCanvas||!sourceImage||!head)return '';
    try{
      if(!sourceImage.complete||!sourceImage.naturalWidth){
        if(typeof sourceImage.decode==='function')await sourceImage.decode();
        else await new Promise((resolve,reject)=>{
          sourceImage.addEventListener('load',resolve,{once:true});
          sourceImage.addEventListener('error',reject,{once:true});
        });
      }
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));

      const width=Math.max(1,Math.round(rigCanvas.clientWidth));
      const height=Math.max(1,Math.round(rigCanvas.clientHeight));
      if(!width||!height||!sourceImage.naturalWidth||!sourceImage.naturalHeight)return '';

      const stage=document.createElement('canvas');
      stage.width=width; stage.height=height;
      const stageContext=stage.getContext('2d',{alpha:true});
      if(!stageContext||!cbv2PaintRenderedImage318(stageContext,rigCanvas,sourceImage))return '';

      const cropX=Math.max(0,Math.min(width-1,(Number(head.x)||0)*width/100));
      const cropY=Math.max(0,Math.min(height-1,(Number(head.y)||0)*height/100));
      const cropWidth=Math.max(1,Math.min(width-cropX,(Number(head.w)||1)*width/100));
      const cropHeight=Math.max(1,Math.min(height-cropY,(Number(head.h)||1)*height/100));

      const maxSide=640;
      const outputScale=Math.min(maxSide/cropWidth,maxSide/cropHeight,2);
      const output=document.createElement('canvas');
      output.width=Math.max(1,Math.round(cropWidth*outputScale));
      output.height=Math.max(1,Math.round(cropHeight*outputScale));
      const outputContext=output.getContext('2d',{alpha:true});
      if(!outputContext)return '';
      outputContext.imageSmoothingEnabled=true;
      outputContext.imageSmoothingQuality='high';
      outputContext.drawImage(stage,cropX,cropY,cropWidth,cropHeight,0,0,output.width,output.height);
      try{return output.toDataURL('image/webp',.92);}catch{return output.toDataURL('image/png');}
    }catch(error){
      console.warn('Could not capture rendered head thumbnail.',error);
      return '';
    }
  }

  async function cbv2GenerateHeadThumbnail318(state) {
    const rigCanvas=document.querySelector('#cbv2BodyCanvas');
    const sourceImage=rigCanvas?.querySelector('.cbv2-prepared-skin-119');
    return cbv2GenerateHeadThumbnailFromElements319(rigCanvas,sourceImage,state?.blocks?.head);
  }

  const cbv2HeadThumbnailBackfills319=new Map();
  async function cbv2BackfillHeadThumbnail319(body){
    if(!body?.id||body.headThumbnailAssetId)return body?.headThumbnailAssetId||'';
    if(cbv2HeadThumbnailBackfills319.has(body.id))return cbv2HeadThumbnailBackfills319.get(body.id);

    const task=(async()=>{
      const src=body.src||await cbv2ReadModelAsset161(body.assetId).catch(()=>"");
      const head=body?.blocks?.head;
      if(!src||!head)return '';

      const width=Math.max(220,Math.round(Math.min(430,window.innerWidth*.42)));
      const height=Math.max(360,Math.round(Math.min(700,window.innerHeight*.70)));
      const host=document.createElement('div');
      host.setAttribute('aria-hidden','true');
      host.style.cssText=`position:fixed;left:-20000px;top:0;width:${width}px;height:${height}px;visibility:hidden;pointer-events:none;contain:layout style paint;`;
      const rig=document.createElement('div');
      rig.className='cbv2-layout-117';
      rig.style.cssText=`position:relative;width:${width}px;height:${height}px;`;
      const canvas=document.createElement('div');
      canvas.className='cbv2-body-canvas';
      canvas.style.cssText=`position:relative!important;width:${width}px!important;height:${height}px!important;max-width:none!important;max-height:none!important;overflow:hidden!important;`;
      const layer=document.createElement('div');
      layer.className='cbv2-preset-layer';
      const image=document.createElement('img');
      image.className='cbv2-prepared-skin-119';
      image.alt='';
      const prep=body.imagePrep||{};
      image.style.setProperty('--prep-x',`${Number(prep.x)||0}px`);
      image.style.setProperty('--prep-y',`${Number(prep.y)||0}px`);
      image.style.setProperty('--prep-scale',String(Math.max(.35,Math.min(3,Number(prep.scale)||1))));
      image.style.setProperty('--prep-rotation',`${Number(prep.rotation)||0}deg`);
      image.style.setProperty('--prep-flip',prep.flip?'-1':'1');
      layer.appendChild(image); canvas.appendChild(layer); rig.appendChild(canvas); host.appendChild(rig); document.body.appendChild(host);
      image.src=src;

      try{
        const thumbnail=await cbv2GenerateHeadThumbnailFromElements319(canvas,image,head);
        if(!thumbnail)return '';
        const assetId=`${body.id}_head_thumbnail`;
        await cbv2StoreModelAsset161(assetId,thumbnail);
        const bodies=cbv2ReadSharedRiggedBodies124();
        const index=bodies.findIndex(item=>item.id===body.id);
        if(index>=0){
          bodies[index].headThumbnailAssetId=assetId;
          bodies[index].headThumbnailVersion=2;
          cbv2WriteSharedRiggedBodies124(bodies);
        }
        return assetId;
      }finally{
        host.remove();
      }
    })().finally(()=>cbv2HeadThumbnailBackfills319.delete(body.id));

    cbv2HeadThumbnailBackfills319.set(body.id,task);
    return task;
  }

  function cbv2MakeRiggedBodySnapshot124(state, name, existingId = null) {
    return {
      id: existingId || `rig_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      kind: "rigged",
      name: String(name || state.identity?.name || state.preset?.name || "Saved body").trim() || "Saved body",
      src: state.preset?.src || "",
      gender: state.identity?.gender || "any",
      tone: state.identity?.skinTone || "any",
      imagePrep: cbv2Clone124(state.imagePrep || {x:0,y:0,scale:1,rotation:0,flip:false,confirmed:true}),
      blocks: cbv2Clone124(state.blocks || {}),
      symmetry: state.symmetry !== false,
      armRig: cbv2Clone124(state.armRig || {}),
      legRig: cbv2Clone124(state.legRig || {}),
      childRigs: cbv2Clone124(state.childRigs || {}),
      updatedAt: Date.now()
    };
  }

  const CBV2_MODEL_ASSET_DB_161 = "bbp_character_model_assets_v1";
  const CBV2_MODEL_ASSET_STORE_161 = "assets";

  function cbv2OpenAssetDB161(){
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open(CBV2_MODEL_ASSET_DB_161,1);
      request.onupgradeneeded=()=>{
        const db=request.result;
        if(!db.objectStoreNames.contains(CBV2_MODEL_ASSET_STORE_161)) db.createObjectStore(CBV2_MODEL_ASSET_STORE_161,{keyPath:"id"});
      };
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error||new Error("Could not open model storage."));
    });
  }

  async function cbv2StoreModelAsset161(id,src){
    if(!src) return null;
    const db=await cbv2OpenAssetDB161();
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(CBV2_MODEL_ASSET_STORE_161,"readwrite");
      tx.objectStore(CBV2_MODEL_ASSET_STORE_161).put({id,src,updatedAt:Date.now()});
      tx.oncomplete=resolve;
      tx.onerror=()=>reject(tx.error||new Error("Could not save model image."));
      tx.onabort=()=>reject(tx.error||new Error("Model image save was interrupted."));
    });
    db.close();
    return id;
  }

  async function cbv2ReadModelAsset161(id){
    if(!id) return "";
    const db=await cbv2OpenAssetDB161();
    const value=await new Promise((resolve,reject)=>{
      const tx=db.transaction(CBV2_MODEL_ASSET_STORE_161,"readonly");
      const request=tx.objectStore(CBV2_MODEL_ASSET_STORE_161).get(id);
      request.onsuccess=()=>resolve(request.result?.src||"");
      request.onerror=()=>reject(request.error||new Error("Could not load model image."));
    });
    db.close();
    return value;
  }

  async function cbv2SaveCurrentBody124(state) {
    if (!state.completed || !state.bodyLocked || !state.preset?.src) {
      alert("Confirm the completed body before saving it to the library.");
      return false;
    }

    const shared = cbv2ReadSharedRiggedBodies124();
    let existingId = state.activeRiggedBodyId || null;
    let updateExisting = false;

    if (existingId && shared.some(item => item.id === existingId)) {
      updateExisting = confirm("Update the existing saved body?\n\nChoose Cancel to save this as a new body.");
    }
    if (!updateExisting) existingId = null;

    const existing = existingId ? shared.find(item => item.id === existingId) : null;
    const defaultName = existing?.name || state.identity?.name || state.preset?.name || "Saved body";
    const enteredName = prompt(updateExisting ? "Name this updated body:" : "Name this saved body:", defaultName);
    if (enteredName === null) return false;

    const snapshot = cbv2MakeRiggedBodySnapshot124(state, enteredName, existingId);
    const assetId=`${snapshot.id}_image`;
    const headThumbnailAssetId=`${snapshot.id}_head_thumbnail`;

    try {
      const headThumbnail=await cbv2GenerateHeadThumbnail318(state);
      await cbv2StoreModelAsset161(assetId,state.preset.src);
      snapshot.assetId=assetId;
      snapshot.src="";
      if(headThumbnail){
        await cbv2StoreModelAsset161(headThumbnailAssetId,headThumbnail);
        snapshot.headThumbnailAssetId=headThumbnailAssetId;
        snapshot.headThumbnailVersion=1;
      }else if(existing?.headThumbnailAssetId){
        snapshot.headThumbnailAssetId=existing.headThumbnailAssetId;
        snapshot.headThumbnailVersion=existing.headThumbnailVersion||1;
      }

      /* Migrate older library entries away from localStorage when possible. */
      for(const item of shared){
        if(item.src && !item.assetId){
          try{
            item.assetId=`${item.id}_image`;
            await cbv2StoreModelAsset161(item.assetId,item.src);
            item.src="";
          }catch{}
        }
      }

      if (existingId) {
        const index = shared.findIndex(item => item.id === existingId);
        shared[index] = snapshot;
      } else {
        shared.unshift(snapshot);
      }

      if (!cbv2WriteSharedRiggedBodies124(shared)) throw new Error("The model data could not be saved.");

      state.activeRiggedBodyId = snapshot.id;
      touchProject();
      alert(existingId ? "Saved model updated." : "Model saved to the Skin Library.");
      return true;
    } catch(error) {
      console.error(error);
      alert("The model could not be saved. Its image storage was not available.");
      return false;
    }
  }


  async function cbv2LoadRiggedBody124(state, body) {
    const storedSrc=body.src || await cbv2ReadModelAsset161(body.assetId).catch(()=>"");
    if(!storedSrc){ alert("This saved model image could not be loaded."); return false; }
    state.preset = {
      kind:"image",
      id:body.id,
      src:storedSrc,
      name:body.name,
      savedBodyId:body.id
    };
    state.imagePrep = cbv2Clone124(body.imagePrep || {x:0,y:0,scale:1,rotation:0,flip:false,confirmed:true});
    state.imagePrep.confirmed = true;
    state.blocks = cbv2Clone124(body.blocks || {});
    state.symmetry = body.symmetry !== false;
    state.armRig = cbv2Clone124(body.armRig || {});
    state.legRig = cbv2Clone124(body.legRig || {});
    state.childRigs = cbv2Clone124(body.childRigs || {});
    state.completed = true;
    state.bodyLocked = true;
    state.activeRiggedBodyId = body.id;
    state.activeBlock = null;
    state.stage = "editor";
    state.workspace = "body";
    return true;
  }

  function renderCBV2Preset(person, state) {
    const filters = state.skinFilters || (state.skinFilters={gender:"any",tone:"any",search:""});
    const toneOptions = [
      ["very-light","#f4d9c8"],["light","#e9c09f"],["tan","#d49a6a"],["medium","#b8774d"],
      ["brown","#8b563c"],["dark-brown","#613a2c"],["deep-brown","#3e261e"],["very-deep","#211713"]
    ];
    const normalizedSearch=String(filters.search||"").trim().toLowerCase();
    const rawSkins=(state.uploadedPresets||[]).map((p,index)=>({...p,index,kind:"raw"})).filter(p=>{
      const genderOK=filters.gender==="any"||p.gender==="any"||p.gender===filters.gender;
      const toneOK=filters.tone==="any"||p.tone==="any"||p.tone===filters.tone;
      return genderOK&&toneOK&&(!normalizedSearch||String(p.name||"").toLowerCase().includes(normalizedSearch));
    });
    const riggedBodies=cbv2ReadSharedRiggedBodies124().filter(body=>{
      const genderOK=filters.gender==="any"||body.gender==="any"||body.gender===filters.gender;
      const toneOK=filters.tone==="any"||body.tone==="any"||body.tone===filters.tone;
      return genderOK&&toneOK&&(!normalizedSearch||String(body.name||"").toLowerCase().includes(normalizedSearch));
    });
    const total=rawSkins.length+riggedBodies.length;
    return `<section class="cbv2-screen cbv2-placement-stage cbv2-layout-116 cbv2-layout-117 cbv2-body-library-stage-242 toolbar-${escapeAttr(state.toolbarLayout?.mode || "top")}" data-stage="preset">
      ${cbv2EnvironmentBackdropMarkup()}
      <div class="cbv2-top-swipe-zone-116" id="cbv2TopSwipeZone116" aria-hidden="true"></div>
      ${renderCBV2Toolbar(state,"preset")}
      <main class="cbv2-character-card-116 cbv2-empty-character-card-242">
        <div class="cbv2-workspace cbv2-workspace-116">
          <div class="cbv2-body-canvas cbv2-body-drop-canvas-242" id="cbv2BodyCanvas" aria-label="Drop a body here">
            <div class="cbv2-drop-message-242"><strong>Drop body here</strong><span>Drag a saved body or raw skin from the library</span></div>
          </div>
        </div>
      </main>
      <aside class="bbp-shared-glass-card-124 cbv2-skin-workspace-242" id="cbv2SkinWorkspace242"${Number.isFinite(state.skinLibraryHeightPx) ? ` style="height:${Math.round(state.skinLibraryHeightPx)}px"` : ""}>
        <button class="cbv2-skin-workspace-grip-250" id="cbv2SkinWorkspaceGrip250" type="button" aria-label="Resize Skin Library"><span aria-hidden="true"></span></button>
        <div class="cbv2-skin-workspace-content-242">
          <header class="cbv2-skin-workspace-header-242">
            <div><p class="cbv2-eyebrow">REUSABLE CHARACTER BODIES</p><h2>Skin Library</h2></div>
            <label><span>Search</span><input id="cbv2SkinSearch111" value="${escapeAttr(filters.search||"")}" placeholder="Search skins and saved bodies..."></label>
          </header>
          <div class="cbv2-skin-filter-row-111 cbv2-skin-filter-row-242">
            <div class="cbv2-filter-group-111"><small>GENDER</small><div>${["any","female","male"].map(value=>`<button class="${filters.gender===value?"is-active":""}" data-cbv2-gender-filter="${value}" type="button">${value==="any"?"Any":value==="female"?"F":"M"}</button>`).join("")}</div></div>
            <div class="cbv2-filter-group-111 cbv2-tone-filter-111"><small>SKIN TONE</small><div><button class="${filters.tone==="any"?"is-active":""}" data-cbv2-tone-filter="any" type="button">Any</button>${toneOptions.map(([value,color])=>`<button class="${filters.tone===value?"is-active":""}" data-cbv2-tone-filter="${value}" type="button" style="--tone:${color}" aria-label="${value}"></button>`).join("")}</div></div>
          </div>
          <div class="cbv2-skin-results-head-111"><h3>${total?`${total} item${total===1?"":"s"}`:"No matching bodies"}</h3><span>${riggedBodies.length} ready · ${rawSkins.length} raw</span></div>
          <div class="cbv2-skin-workspace-scroll-242">
            ${riggedBodies.length?`<section><div class="cbv2-library-kind-title-124"><strong>RIGGED BODIES</strong><span>Ready to reuse</span></div><div class="cbv2-preset-grid cbv2-skin-grid-111">${riggedBodies.map(body=>`<button draggable="true" class="cbv2-preset-card cbv2-skin-card-111 cbv2-rigged-body-card-124 cbv2-skin-library-item-251" data-cbv2-rigged-body="${escapeAttr(body.id)}" type="button"><img src="${escapeAttr(body.src)}" alt=""><span>${escapeHTML(body.name||"Saved body")}</span><small>RIGGED BODY · READY</small></button>`).join("")}</div></section>`:""}
            <section><div class="cbv2-library-kind-title-124"><strong>RAW SKINS</strong><span>Needs crop and rigging</span></div><div class="cbv2-preset-grid cbv2-skin-grid-111">${rawSkins.map(p=>`<button draggable="true" class="cbv2-preset-card cbv2-skin-card-111 cbv2-skin-library-item-251" data-cbv2-uploaded-preset="${p.index}" type="button"><img src="${escapeAttr(p.src)}" alt=""><span>${escapeHTML(p.name||"Uploaded skin")}</span><small>RAW SKIN · SETUP NEEDED</small></button>`).join("")}<label class="cbv2-upload-preset cbv2-upload-skin-111"><strong>＋ Upload Skin</strong><span>PNG, JPG, or WEBP</span><input id="cbv2PresetUpload" type="file" accept="image/*" hidden></label></div></section>
          </div>
        </div>
      </aside>
    </section>`;
  }

    function renderCBV2Prepare(person,state) {
    const preset = state.preset;
    return `<section class="cbv2-screen cbv2-image-prep-stage-119">
      ${cbv2EnvironmentBackdropMarkup()}
      <div class="cbv2-top-swipe-zone-116" id="cbv2TopSwipeZone116" aria-hidden="true"></div>

      <section class="cbv2-prep-shell-119">
        <div class="cbv2-prep-heading-119">
          <p>IMAGE PLACEMENT</p>
          <h2>Crop and position the body</h2>
          <span>Drag the image. Use the controls to zoom, rotate, flip, or reset.</span>
        </div>

        <div class="cbv2-prep-canvas-119" id="cbv2PrepCanvas119">
          <div class="cbv2-prep-safe-frame-119"></div>
          ${preset?.src ? `<img id="cbv2PrepImage119" src="${escapeAttr(preset.src)}" alt=""
            draggable="false" style="${cbv2PreparedSkinStyle(state)}">` : ""}
        </div>

        <div class="cbv2-prep-controls-119">
          <button data-prep-action="zoom-out" type="button">−</button>
          <button data-prep-action="zoom-in" type="button">＋</button>
          <button data-prep-action="rotate-left" type="button">↶</button>
          <button data-prep-action="rotate-right" type="button">↷</button>
          <button data-prep-action="flip" type="button">⇋</button>
          <button data-prep-action="reset" type="button">Reset</button>
          <button class="is-confirm" id="cbv2ConfirmImage119" type="button">✓ Confirm Image</button>
        </div>
      </section>
    </section>`;
  }

  function cbv2EditingName139(state,stage){
    const labels={
      head:"Head",torso:"Torso",arms:"Arms",legs:"Legs",feet:"Feet",
      leftArm:"Left Arm",rightArm:"Right Arm",
      leftLeg:"Left Leg",rightLeg:"Right Leg",
      leftFoot:"Left Foot",rightFoot:"Right Foot"
    };
    if(stage==="editor"){
      return labels[state.activeBlock] || labels[state.focusedRegion] || "Full Body";
    }
    return labels[stage] || "Full Body";
  }

  /*
    SHARED BBP TOOLBAR SHELL
    ------------------------
    This renderer owns the common glass surface, positioning shell, drag pad,
    group separators, primary action slot, and home control. Individual app
    areas provide only their own controls and labels. Keeping the established
    Character Builder class names here preserves its proven appearance while
    giving Environment and future screens one safe component to configure.
  */
  function renderBBPSharedToolbar124(config = {}) {
    const {
      layout = {mode:"top",x:24,y:18},
      createTools = config.editingTools || "",
      arrangeTools = config.arrangementTools || "",
      historyTools = "",
      modeTools = "",
      editControl = "",
      saveControl = "",
      workflowTools = "",
      modeControl = "",
      primaryAction = "",
      toolbarPanel = "",
      ariaLabel = "Workspace toolbar",
      instanceId = "cbv2"
    } = config;

    const safeInstanceId = String(instanceId || "cbv2").replace(/[^a-zA-Z0-9_-]/g, "");
    const mode = layout.mode || "top";
    const floatingStyle = mode === "floating"
      ? `left:${Number(layout.x||24)}px;top:${Number(layout.y||18)}px`
      : "";

    const group = (slot, label, tools, className) => tools ? `
      <nav class="cbv2-toolbar-group-118 ${className}" data-bbp-toolbar-slot="${slot}" aria-label="${label}">
        <div class="cbv2-toolbar-group-buttons-378">${tools}</div>
      </nav>` : "";
    const groups = [
      group("create", "Create", createTools, "is-create is-editing"),
      group("arrange", "Arrange", arrangeTools, "is-arrange is-arrangement"),
      group("history", "History", historyTools, "is-history"),
      group("mode", "Workspace mode", modeTools, "is-mode"),
      group("edit", "Edit", editControl, "is-edit is-workflow-action"),
      group("save", "Save As", saveControl, "is-save is-workflow-action"),
      /* Compatibility fallback for any older caller not yet migrated. */
      group("workflow", "Workflow", workflowTools, "is-workflow")
    ].filter(Boolean).join('<span class="cbv2-toolbar-divider-118" aria-hidden="true"></span>');

    return `<header class="cbv2-command-slab-116 cbv2-command-slab-117 cbv2-command-slab-118 is-${escapeAttr(mode)}"
      id="${safeInstanceId}CommandSlab116"
      data-bbp-toolbar-shell="shared"
      data-bbp-toolbar-instance="${escapeAttr(safeInstanceId)}"
      data-toolbar-mode="${escapeAttr(mode)}"
      style="${floatingStyle}">
      <div class="bbp-shared-glass-card-124 cbv2-toolbar-surface-117 cbv2-toolbar-surface-118" id="${safeInstanceId}ToolbarSurface117" aria-label="${escapeAttr(ariaLabel)}">
        <span class="cbv2-toolbar-mode-cloud-423" aria-hidden="true">
          <i class="cbv2-toolbar-mode-cloud-form-423 is-cloud-a"></i>
          <i class="cbv2-toolbar-mode-cloud-form-423 is-cloud-b"></i>
          <i class="cbv2-toolbar-mode-cloud-form-423 is-cloud-c"></i>
        </span>
        <button class="cbv2-toolbar-drag-pad-123" id="${safeInstanceId}ToolbarDragPad123"
          type="button" aria-label="Move toolbar" title="Move toolbar"><i></i><i></i><i></i></button>
        <div class="cbv2-toolbar-groups-118">
          ${groups}
          ${modeControl ? '<span class="cbv2-toolbar-divider-118" aria-hidden="true"></span>' + modeControl : ''}
          ${primaryAction ? '<span class="cbv2-toolbar-divider-118" aria-hidden="true"></span>' + primaryAction : ''}
        </div>

        <button class="cbv2-toolbar-home-116 cbv2-toolbar-home-117 cbv2-toolbar-home-118"
          id="${safeInstanceId}ToolbarHome116" type="button" title="Return toolbar to top">×</button>
      </div>
      ${toolbarPanel}
    </header>`;
  }


  function readEnvironmentToolbarLayout124() {
    try {
      const saved = JSON.parse(localStorage.getItem(ENVIRONMENT_TOOLBAR_LAYOUT_KEY_124) || "null");
      if (saved && ["top", "floating"].includes(saved.mode)) return saved;
    } catch {}
    return {mode:"top",x:24,y:18};
  }

  function saveEnvironmentToolbarLayout124(layout) {
    try { localStorage.setItem(ENVIRONMENT_TOOLBAR_LAYOUT_KEY_124, JSON.stringify(layout)); } catch {}
  }

  /*
    BBP Core v3.8.3 — legacy Environment toolbar retired.
    ------------------------------------------------------
    The active Character/Environment workspaces now render exclusively through
    renderCBV2Toolbar() -> renderBBPSharedToolbar124(). Keeping this function as
    an empty compatibility shim prevents old callers from mounting a second,
    conflicting toolbar while older screen hooks are removed gradually.
  */
  function renderEnvironmentSharedToolbar124() {
    return "";
  }

  function mountEnvironmentSharedToolbar124() {
    const mount = document.getElementById("environmentSharedToolbarMount124");
    window.__bbpToolbarDebug124 = window.__bbpToolbarDebug124 || {};
    window.__bbpToolbarDebug124.mountFunctionCalled = true;
    window.__bbpToolbarDebug124.mountFoundAtCall = Boolean(mount);
    if (!mount) {
      return;
    }
    mount.replaceChildren();
    mount.hidden = true;
    mount.setAttribute("aria-hidden", "true");
    window.__bbpToolbarDebug124.htmlInserted = false;
    window.__bbpToolbarDebug124.legacyMountRetired383 = true;
    window.__bbpToolbarDebug124.slabFoundImmediately = false;
  }

  function bindEnvironmentSharedToolbar124() {
    /* v3.8.3: no second Environment toolbar is mounted or bound. */
    return;
    const screen = document.getElementById("environmentScreen");
    const slab = document.getElementById("environmentCommandSlab116");
    const surface = document.getElementById("environmentToolbarSurface117");
    const dragPad = document.getElementById("environmentToolbarDragPad123");
    const home = document.getElementById("environmentToolbarHome116");
    window.__bbpToolbarDebug124 = window.__bbpToolbarDebug124 || {};
    window.__bbpToolbarDebug124.bindFunctionCalled = true;
    window.__bbpToolbarDebug124.bindScreenFound = Boolean(screen);
    window.__bbpToolbarDebug124.bindSlabFound = Boolean(slab);
    window.__bbpToolbarDebug124.bindSurfaceFound = Boolean(surface);
    if (!screen || !slab || !surface) return;
    window.__bbpToolbarDebug124.bindSucceeded = true;

    document.getElementById("environmentToolbarBack124")?.addEventListener("click", () => switchScreen("concept"));
    document.getElementById("environmentToolbarAdd124")?.addEventListener("click", () => openEnvPrompt("add"));
    document.getElementById("environmentToolbarDelete124")?.addEventListener("click", deleteSelectedEnvItem);
    document.getElementById("environmentToolbarSelect124")?.addEventListener("click", () => els.environmentGrid?.focus());
    document.getElementById("environmentToolbarSettings124")?.addEventListener("click", openEnvironmentSettings86);

    const applyLayout = layout => {
      const mode = layout.mode || "top";
      slab.classList.remove("is-top", "is-floating");
      slab.classList.add(`is-${mode}`);
      slab.dataset.toolbarMode = mode;
      if (mode === "floating") {
        slab.style.left = `${Number(layout.x || 24)}px`;
        slab.style.top = `${Number(layout.y || 18)}px`;
        slab.style.right = "auto";
        slab.style.bottom = "auto";
      } else {
        slab.style.left = "";
        slab.style.top = "";
        slab.style.right = "";
        slab.style.bottom = "";
      }
    };

    const returnHome = () => {
      const layout = {mode:"top",x:24,y:18};
      slab.classList.add("is-returning-home-116");
      applyLayout(layout);
      saveEnvironmentToolbarLayout124(layout);
      setTimeout(() => slab.classList.remove("is-returning-home-116"), 480);
    };
    home?.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      returnHome();
    });

    const beginDrag = event => {
      if (event.button !== undefined && event.button !== 0 && event.pointerType !== "touch") return;
      if (event.target.closest("button") && !event.target.closest("#environmentToolbarDragPad123")) return;
      event.preventDefault();
      event.stopPropagation();

      const screenRect = screen.getBoundingClientRect();
      const slabRect = slab.getBoundingClientRect();
      const start = {
        id:event.pointerId,
        x:event.clientX,
        y:event.clientY,
        left:slabRect.left-screenRect.left,
        top:slabRect.top-screenRect.top
      };
      applyLayout({mode:"floating",x:start.left,y:start.top});
      slab.classList.add("is-dragging-toolbar-116");
      const captureTarget = dragPad || surface;
      captureTarget.setPointerCapture?.(event.pointerId);

      const move = moveEvent => {
        if (moveEvent.pointerId !== start.id) return;
        moveEvent.preventDefault();
        const maxX = Math.max(10, screenRect.width - slab.offsetWidth - 10);
        const maxY = Math.max(10, screenRect.height - slab.offsetHeight - 10);
        const x = Math.max(10, Math.min(maxX, start.left + moveEvent.clientX - start.x));
        const y = Math.max(10, Math.min(maxY, start.top + moveEvent.clientY - start.y));
        slab.style.left = `${x}px`;
        slab.style.top = `${y}px`;
      };

      const finish = endEvent => {
        if (endEvent?.pointerId !== undefined && endEvent.pointerId !== start.id) return;
        const rect = slab.getBoundingClientRect();
        const relativeTop = rect.top - screenRect.top;
        const layout = relativeTop <= 62
          ? {mode:"top",x:24,y:18}
          : {mode:"floating",x:Math.max(10,rect.left-screenRect.left),y:Math.max(10,rect.top-screenRect.top)};
        applyLayout(layout);
        saveEnvironmentToolbarLayout124(layout);
        slab.classList.remove("is-dragging-toolbar-116");
        try { captureTarget.releasePointerCapture?.(start.id); } catch {}
        ["pointermove","pointerup","pointercancel","lostpointercapture"].forEach(type => captureTarget.removeEventListener(type, type === "pointermove" ? move : finish));
      };

      captureTarget.addEventListener("pointermove", move);
      captureTarget.addEventListener("pointerup", finish);
      captureTarget.addEventListener("pointercancel", finish);
      captureTarget.addEventListener("lostpointercapture", finish);
    };

    surface.addEventListener("pointerdown", beginDrag);
    dragPad?.addEventListener("pointerdown", beginDrag);
    applyLayout(readEnvironmentToolbarLayout124());
  }


  /* Shared toolbar bridge: exposes the Environment configuration to the app shell
     without duplicating the working Character Builder toolbar renderer. */
  window.BBPSharedToolbar124 = window.BBPSharedToolbar124 || {};
  window.BBPSharedToolbar124.mountEnvironment = mountEnvironmentSharedToolbar124;
  window.BBPSharedToolbar124.bindEnvironment = bindEnvironmentSharedToolbar124;

  /*
    BBP Core v3.7.7 — toolbar dependency registry.
    This is intentionally descriptive only: no event ownership moved in this
    pass. It gives future toolbar redesign passes one authoritative map of the
    working IDs, persisted state, and bind functions that must remain intact.
  */
  const BBP_TOOLBAR_DEPENDENCIES_377 = Object.freeze({
    shell: {
      renderer: "renderBBPSharedToolbar124",
      dragBinder: "bindCBV2Toolbar",
      layoutState: "state.toolbarLayout",
      layoutModes: ["top", "floating"]
    },
    character: {
      slabId: "cbv2CommandSlab116",
      surfaceId: "cbv2ToolbarSurface117",
      dragPadId: "cbv2ToolbarDragPad123",
      homeId: "cbv2ToolbarHome116",
      modeId: "cbv2ModeButton139",
      primaryIds: ["cbv2ConfirmStep", "cbv2BodyConfirm108"],
      stateFields: ["stage", "workspace", "editorMode", "bodyLocked", "toolbarLayout"]
    },
    environment: {
      modeId: "cbv2ModeButton139",
      primaryId: "cbv2EnvironmentContinue372",
      stateFields: ["stage", "workspace", "environmentPhase372", "activeEnvironmentId257", "environments257", "toolbarLayout"]
    }
  });
  window.BBPToolbarDependencies377 = BBP_TOOLBAR_DEPENDENCIES_377;

  /* BBP Core v3.8.6 — platform-stable toolbar icons.
     These decorative inline SVGs inherit the existing button state through
     currentColor and intentionally do not own any interaction behavior. */
  const BBP_TOOLBAR_ICONS_386 = Object.freeze({
    /* Three clearly separated rounded sheets, matching the shared Layers tool
       used by both Character and Environment. */
    layers: `
      <svg class="bbp-toolbar-icon-386 bbp-layers-icon-391" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 2.5 21.3 7.1c.75.37.75 1.42 0 1.79L12 13.5 2.7 8.9c-.75-.37-.75-1.42 0-1.79L12 2.5Z" fill="currentColor"/>
        <path d="m3.15 11.05 8.4 4.16c.28.14.61.14.9 0l8.4-4.16c.64.42.58 1.35-.12 1.7l-8.28 4.1c-.29.14-.62.14-.9 0l-8.28-4.1c-.7-.35-.76-1.28-.12-1.7Z" fill="currentColor"/>
        <path d="m3.15 15.35 8.4 4.16c.28.14.61.14.9 0l8.4-4.16c.64.42.58 1.35-.12 1.7l-8.28 4.1c-.29.14-.62.14-.9 0l-8.28-4.1c-.7-.35-.76-1.28-.12-1.7Z" fill="currentColor"/>
      </svg>`,
    boundary: `
      <svg class="bbp-toolbar-icon-386 bbp-boundary-icon-387" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="4" y="5" width="16" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-dasharray="1.4 2.65"/>
      </svg>`
  });

  /* BBP Core v3.11.14 — grouped text-only Build/Story action for every toolbar.
     The current mode decides the destination label while the existing toggle
     remains the sole interaction owner. */
  function renderToolbarModeButton421(id, storyModeActive) {
    const label = storyModeActive ? "Build Mode" : "Story Mode";
    const title = storyModeActive ? "Return to Build Mode" : "Open Story Mode";
    return `<button id="${escapeAttr(id)}"
      class="cbv2-workflow-text-379 cbv2-toolbar-mode-button-421 ${storyModeActive ? "is-active" : ""}"
      type="button" title="${title}" aria-label="${title}">
        <span class="cbv2-workflow-lens-392" aria-hidden="true"></span>
        <span class="cbv2-workflow-label-392">${label}</span>
      </button>`;
  }

  function renderCBV2Toolbar(state, stage) {
    const layout = state.toolbarLayout || {mode:"top",x:24,y:18};
    const isEditor = stage === "editor";
    const isObjectMode = state.editorMode === "Object";

    /* The active rendered stage is authoritative. This also normalizes old
       persisted projects whose workspace was saved as Body before entering the
       Environment through Concept. */
    const isEnvironmentWorkspace = stage === "environment" || state.workspace === "environment";
    if (stage === "environment" && state.workspace !== "environment") {
      state.workspace = "environment";
      state.lastStructureWorkspace = "environment";
    }

    /*
      UNIVERSAL EDIT COMMAND (Mobile Test 184)
      ----------------------------------------
      The label is now simply Edit. In Body Mode it targets the body rig. In
      Object Mode it will target the selected object; until the object system is
      connected, the command is intentionally disabled instead of falling back
      to body editing.
    */
    const selectedEditableId234=String(state.selectedNestedDetail?.id||state.selectedPlacedObjectId||"");
    const selectedObject210 = Boolean(cbv2FindEditableItem234(state,selectedEditableId234));
    const objectEditing210 = Boolean(state.objectEditSession && String(state.objectEditSession.id) === selectedEditableId234);
    const nestedDetailEditing234=Boolean(state.selectedNestedDetail?.id&&objectEditing210);
    const nestedDetailSelected234=Boolean(state.selectedNestedDetail?.id&&selectedObject210);
    const confirmLabel = isEditor
      ? (nestedDetailSelected234 ? (nestedDetailEditing234 ? "Done" : "Edit") : (isObjectMode
          ? (objectEditing210 ? "Done" : "Edit")
          : (cbv2HasChildRig183(state.childArmedParent)
              ? (state.childFitEditing ? "Confirm" : "Edit")
              : (state.bodyLocked ? "Edit" : "Confirm"))))
      : "Confirm";


    /* BBP Core v3.7.9 — the tool-first Character toolbar is workspace-based,
       not stage-based. It remains visible before and after a body is placed. */
    const isCharacterWorkspace379 = !isEnvironmentWorkspace;
    if (isCharacterWorkspace379) {
      const hasEditableSelection378 = Boolean(
        state.selectedNestedDetail?.id || state.selectedPlacedObjectId || state.activeBlock ||
        state.focusedRegion || state.childArmedParent || state.bodyLocked
      );
      const createTools378 = `
        <button id="cbv2Symmetry" class="${state.symmetry ? "is-active" : ""}" type="button" title="Symmetry" aria-label="Symmetry">◫</button>
        <button id="cbv2Draw378" class="${state.drawMode378 ? "is-active" : ""}" type="button" title="Draw" aria-label="Draw">✎</button>`;
      const arrangeTools378 = `
        <button id="cbv2LayerUp" type="button" title="Move selected layer up" aria-label="Move selected layer up">↑</button>
        <button id="cbv2LayerDown" type="button" title="Move selected layer down" aria-label="Move selected layer down">↓</button>
        <button id="cbv2Layers378" class="${state.layersOpen378 ? "is-active" : ""}" type="button" title="Layers" aria-label="Layers">${BBP_TOOLBAR_ICONS_386.layers}</button>`;
      const historyTools378 = `
        <button id="cbv2Undo378" type="button" title="Undo" aria-label="Undo">↶</button>
        <button id="cbv2Redo378" type="button" title="Redo" aria-label="Redo">↷</button>`;
      const modeTools378 = renderToolbarModeButton421("cbv2Story378", state.storyMode378);
      const editControl378 = `
        <button class="cbv2-workflow-text-379 cbv2-workflow-edit-378 ${state.bodyLocked || objectEditing210 || state.childFitEditing ? "is-active" : ""}"
          id="cbv2BodyConfirm108" type="button"
          title="Edit" aria-label="Edit"><span class="cbv2-workflow-lens-392" aria-hidden="true"></span><span class="cbv2-workflow-label-392">Edit</span></button>`;
      const saveControl378 = `
        <button id="cbv2SaveAs380" class="cbv2-workflow-text-379 cbv2-workflow-save-380" type="button"
          ${state.preset || state.bodyImage ? '' : 'disabled aria-disabled="true"'} title="Save As" aria-label="Save As"><span class="cbv2-workflow-lens-392" aria-hidden="true"></span><span class="cbv2-workflow-label-392">Save As</span></button>`;
      const toolbarPanel378 = state.layersOpen378 ? `
        <section class="cbv2-layers-panel-378" id="cbv2LayersPanel378" aria-label="Layers panel">
          <div><strong>Layers</strong><span>${hasEditableSelection378 ? "Current selection" : "Select an item"}</span></div>
          <button type="button" id="cbv2LayersClose378" aria-label="Close layers">×</button>
        </section>` : "";
      const toolbar379 = renderBBPSharedToolbar124({
        layout,
        createTools:createTools378,
        arrangeTools:arrangeTools378,
        historyTools:historyTools378,
        modeTools:modeTools378,
        editControl:editControl378,
        saveControl:saveControl378,
        toolbarPanel:toolbarPanel378,
        ariaLabel:"Move Character Editor toolbar"
      });
      const temporalLabel379 = state.editorMode === "Object"
        ? "Object"
        : state.workspace === "environment"
          ? "Environment"
          : state.workspace === "brain" ? "Brain" : "Body";
      const temporalNavigation379 = `
        <button class="cbv2-temporal-navigation-379" id="cbv2ModeButton139" type="button"
          title="Swipe between Body, Brain, and Environment; tap for Object Mode"
          aria-label="Temporal navigation: ${escapeAttr(temporalLabel379)}">
          <span class="cbv2-temporal-navigation-icon-379" aria-hidden="true">◫</span>
          <strong>${escapeHTML(temporalLabel379)}</strong>
        </button>`;
      return toolbar379 + temporalNavigation379;
    }

    if (isEnvironmentWorkspace) {
      const activeEnvironment380 = Array.isArray(state.environments257)
        ? state.environments257.find(environment => environment.id === state.activeEnvironmentId257) || state.environments257[0]
        : null;
      const environmentCreateTools380 = `
        <button id="cbv2Boundary380" class="${state.environmentToolMode380 === 'boundary' ? "is-active" : ""}" type="button" title="Boundary" aria-label="Boundary">${BBP_TOOLBAR_ICONS_386.boundary}</button>
        <button id="cbv2EnvironmentDraw380" class="${state.environmentDrawMode380 ? "is-active" : ""}" type="button" title="Draw" aria-label="Draw">✎</button>`;
      const selectedBoundary380 = activeEnvironment380?.boundaries?.find(block => block.id === state.environmentSelectedBlockId380) || null;
      const editingBoundary380 = Boolean(selectedBoundary380 && state.environmentEditingBlockId380 === selectedBoundary380.id);
      const editingEnvironment380 = Boolean(!selectedBoundary380 && state.environmentWorkspaceEditing380);
      const environmentArrangeTools380 = `
        <button id="cbv2EnvironmentLayerUp380" type="button" title="Move selected layer up" aria-label="Move selected layer up" ${selectedBoundary380?'':'disabled aria-disabled="true"'}>↑</button>
        <button id="cbv2EnvironmentLayerDown380" type="button" title="Move selected layer down" aria-label="Move selected layer down" ${selectedBoundary380?'':'disabled aria-disabled="true"'}>↓</button>
        <button id="cbv2EnvironmentSelect380" class="${state.environmentToolMode380 === 'select' ? "is-active" : ""}" type="button" title="Layers" aria-label="Layers">${BBP_TOOLBAR_ICONS_386.layers}</button>`;
      const environmentHistoryTools380 = `
        <button id="cbv2EnvironmentUndo380" type="button" title="Undo" aria-label="Undo">↶</button>
        <button id="cbv2EnvironmentRedo380" type="button" title="Redo" aria-label="Redo">↷</button>`;
      const environmentModeTools380 = renderToolbarModeButton421("cbv2EnvironmentStory380", state.storyMode378);
      // Environment editing now lives entirely inside Boundary mode. Keep the
      // shared toolbar slots empty instead of duplicating Boundary behavior with
      // separate Edit and Save As workflow controls.
      const environmentEditControl380 = "";
      const environmentSaveControl380 = "";
      const environmentPanel380 = "";
      const environmentToolbar380 = renderBBPSharedToolbar124({
        layout,
        createTools:environmentCreateTools380,
        arrangeTools:environmentArrangeTools380,
        historyTools:environmentHistoryTools380,
        modeTools:environmentModeTools380,
        editControl:environmentEditControl380,
        saveControl:environmentSaveControl380,
        toolbarPanel:environmentPanel380,
        ariaLabel:"Move Environment toolbar"
      });
      const environmentTemporal380 = `
        <button class="cbv2-temporal-navigation-379" id="cbv2ModeButton139" type="button"
          title="Swipe between Body, Brain, and Environment; tap for Object Mode"
          aria-label="Temporal navigation: Environment">
          <span class="cbv2-temporal-navigation-icon-379" aria-hidden="true">◫</span>
          <strong>Environment</strong>
        </button>`;
      return environmentToolbar380 + environmentTemporal380;
    }

    /* v3.8.3 architecture guard: Character and Environment are the only
       supported workspace toolbar configurations. No legacy setup-state
       toolbar is allowed to render below this point. */
    return "";
  }

  /*
    HEAD CHILD RIG DATA
    -------------------
    All x/y/w/h values are percentages in the parent Head's local coordinate
    system, not viewport pixels. `mirror` links left/right symmetry partners.
    Center-line children are constrained separately in bindCBV2HeadChildren161().
    The Head is a visual/reference parent; it is not a clipping container.
  */
  const CBV2_HEAD_CHILDREN_158 = [
    {id:"forehead", label:"Forehead", x:23, y:7, w:54, h:12, shape:"wide"},
    {id:"leftBrow", label:"Left Brow", mirror:"rightBrow", x:20, y:23, w:24, h:7, shape:"slim"},
    {id:"rightBrow", label:"Right Brow", mirror:"leftBrow", x:56, y:23, w:24, h:7, shape:"slim"},
    {id:"nose", label:"Nose", x:44, y:31, w:12, h:20, shape:"vertical"},
    {id:"leftEye", label:"Left Eye", mirror:"rightEye", x:21, y:32, w:23, h:9, shape:"slim"},
    {id:"rightEye", label:"Right Eye", mirror:"leftEye", x:56, y:32, w:23, h:9, shape:"slim"},
    {id:"leftEar", label:"Left Ear", mirror:"rightEar", x:10, y:35, w:8, h:22, shape:"vertical"},
    {id:"rightEar", label:"Right Ear", mirror:"leftEar", x:82, y:35, w:8, h:22, shape:"vertical"},
    {id:"leftCheek", label:"Left Cheek", mirror:"rightCheek", x:20, y:45, w:24, h:15, shape:"soft"},
    {id:"rightCheek", label:"Right Cheek", mirror:"leftCheek", x:56, y:45, w:24, h:15, shape:"soft"},
    {id:"leftJaw", label:"Left Jaw", mirror:"rightJaw", x:21, y:63, w:22, h:11, shape:"soft"},
    {id:"chin", label:"Chin", x:42, y:65, w:16, h:12, shape:"soft"},
    {id:"rightJaw", label:"Right Jaw", mirror:"leftJaw", x:57, y:63, w:22, h:11, shape:"soft"},
    {id:"upperNeck", label:"Upper Neck", x:36, y:79, w:28, h:9, shape:"slim"},
    {id:"lowerNeck", label:"Lower Neck", x:32, y:90, w:36, h:8, shape:"slim"}
  ];

  /*
    MOBILE TEST 178 — TORSO CHILD RIG DATA
    ----------------------------------------
    These four regions intentionally keep the Torso rig simple. Chest and Waist
    stay centered; Left Hip and Right Hip mirror one another. All coordinates
    are percentages of the parent Torso block, matching the Head-child model.
  */
  const CBV2_TORSO_CHILDREN_178 = [
    {id:"chest", label:"Chest", x:16, y:8, w:68, h:30, shape:"wide"},
    {id:"waist", label:"Waist", x:24, y:43, w:52, h:20, shape:"wide"},
    {id:"leftHip", label:"Left Hip", mirror:"rightHip", x:8, y:68, w:38, h:24, shape:"soft"},
    {id:"rightHip", label:"Right Hip", mirror:"leftHip", x:54, y:68, w:38, h:24, shape:"soft"}
  ];


  /*
    MOBILE TEST 179 — ARM CHILD RIG DATA
    --------------------------------------
    Both arm parents use the same four local regions. All values are percentages
    of the selected arm parent, so the layout scales with the parent block.
    The complete left/right rigs mirror one another when Symmetry is enabled.
  */
  const CBV2_ARM_CHILDREN_179 = [
    {id:"shoulder", label:"Shoulder", x:8, y:1, w:84, h:17, shape:"wide"},
    {id:"upperArm", label:"Upper Arm", x:14, y:20, w:72, h:28, shape:"vertical"},
    {id:"forearm", label:"Forearm", x:18, y:51, w:64, h:28, shape:"vertical"},
    {id:"hand", label:"Hand", x:10, y:82, w:80, h:17, shape:"soft"}
  ];


  /*
    MOBILE TEST 180 — LEG CHILD RIG DATA
    --------------------------------------
    Each leg uses three broad editing regions: Thigh, Knee, and Lower Leg.
    Coordinates are percentages of the selected leg parent. The regions remain
    horizontally centered so the rig follows the full limb rather than only the shin.
  */
  const CBV2_LEG_CHILDREN_180 = [
    {id:"thigh", label:"Thigh", x:12, y:2, w:76, h:40, shape:"vertical"},
    {id:"knee", label:"Knee", x:19, y:44, w:62, h:14, shape:"soft"},
    {id:"lowerLeg", label:"Lower Leg", x:15, y:61, w:70, h:37, shape:"vertical"}
  ];


  /*
    MOBILE TEST 181 — FOOT CHILD RIG DATA
    ---------------------------------------
    Each foot uses four broad editing regions: Ankle, Heel, Middle, and Toes.
    Coordinates are percentages of the selected Foot parent. Left and right
    feet save independently and synchronize by matching region when Symmetry
    is enabled. Keep this data-only section free of camera behavior.
  */
  /*
    MOBILE TEST 182 — VERTICAL FOOT CHILD LAYOUT
    ------------------------------------------------
    A Foot parent is displayed as a narrow vertical block in the body rig, so its
    children must follow that same visual direction. The regions are centered and
    stacked from the ankle end down toward the toes instead of running side-to-side.
  */
  const CBV2_FOOT_CHILDREN_181 = [
    {id:"ankle", label:"Ankle", x:15, y:2,  w:70, h:20, shape:"wide"},
    {id:"heel",  label:"Heel",  x:15, y:27, w:70, h:20, shape:"wide"},
    {id:"middle",label:"Middle",x:15, y:52, w:70, h:20, shape:"wide"},
    {id:"toes",  label:"Toes",  x:15, y:77, w:70, h:20, shape:"wide"}
  ];


  /*
    Ensures every defined Head child has a persistent transform object.
    This is also the compatibility layer for models saved before a child existed.
  */
  function cbv2EnsureHeadChildRig161(state){
    state.childRigs ||= {};
    state.childRigs.head ||= {};
    CBV2_HEAD_CHILDREN_158.forEach(item=>{
      const saved=state.childRigs.head[item.id];
      if(!saved){
        state.childRigs.head[item.id]={x:item.x,y:item.y,w:item.w,h:item.h,rotation:0};
      }else{
        ["x","y","w","h","rotation"].forEach(key=>{
          if(!Number.isFinite(Number(saved[key]))) saved[key]=key==="rotation"?0:item[key];
        });
      }
    });
    return state.childRigs.head;
  }


  /*
    Creates persistent Torso-child transforms and provides compatibility for
    models saved before the Torso child rig existed.
  */
  function cbv2EnsureTorsoChildRig178(state){
    state.childRigs ||= {};
    state.childRigs.torso ||= {};
    CBV2_TORSO_CHILDREN_178.forEach(item=>{
      const saved=state.childRigs.torso[item.id];
      if(!saved){
        state.childRigs.torso[item.id]={x:item.x,y:item.y,w:item.w,h:item.h,rotation:0};
      }else{
        ["x","y","w","h","rotation"].forEach(key=>{
          if(!Number.isFinite(Number(saved[key]))) saved[key]=key==="rotation"?0:item[key];
        });
      }
    });
    return state.childRigs.torso;
  }


  /*
    Creates persistent child transforms for either arm. Keep leftArm and rightArm
    in separate save branches so symmetry can be disabled later without losing
    each side's custom layout.
  */
  function cbv2EnsureArmChildRig179(state,parentType){
    if(!["leftArm","rightArm"].includes(parentType)) return {};
    state.childRigs ||= {};
    state.childRigs[parentType] ||= {};
    CBV2_ARM_CHILDREN_179.forEach(item=>{
      const saved=state.childRigs[parentType][item.id];
      if(!saved){
        state.childRigs[parentType][item.id]={x:item.x,y:item.y,w:item.w,h:item.h,rotation:0};
      }else{
        ["x","y","w","h","rotation"].forEach(key=>{
          if(!Number.isFinite(Number(saved[key]))) saved[key]=key==="rotation"?0:item[key];
        });
      }
    });
    return state.childRigs[parentType];
  }


  /*
    Creates persistent transforms for either leg. Left and right are stored
    independently so disabling symmetry later preserves each side's custom fit.
  */
  function cbv2EnsureLegChildRig180(state,parentType){
    if(!["leftLeg","rightLeg"].includes(parentType)) return {};
    state.childRigs ||= {};
    state.childRigs[parentType] ||= {};
    CBV2_LEG_CHILDREN_180.forEach(item=>{
      const saved=state.childRigs[parentType][item.id];
      if(!saved){
        state.childRigs[parentType][item.id]={x:item.x,y:item.y,w:item.w,h:item.h,rotation:0};
      }else{
        ["x","y","w","h","rotation"].forEach(key=>{
          if(!Number.isFinite(Number(saved[key]))) saved[key]=key==="rotation"?0:item[key];
        });
      }
    });
    return state.childRigs[parentType];
  }


  /*
    Creates persistent transforms for either foot. The two sides remain separate
    in saved model data so custom asymmetry is preserved when Symmetry is off.
  */
  function cbv2EnsureFootChildRig181(state,parentType){
    if(!["leftFoot","rightFoot"].includes(parentType)) return {};
    state.childRigs ||= {};
    state.childRigVersions ||= {};

    /*
      MOBILE TEST 182 — ONE-TIME FOOT LAYOUT MIGRATION
      -------------------------------------------------
      Version 181 saved the Foot children in a horizontal arrangement. Reset only
      the Foot child transforms once so existing models receive the corrected
      vertical layout. Future edits remain persistent after this version marker.
    */
    if(state.childRigVersions[parentType] !== 182){
      state.childRigs[parentType]={};
      state.childRigVersions[parentType]=182;
    }

    state.childRigs[parentType] ||= {};
    CBV2_FOOT_CHILDREN_181.forEach(item=>{
      const saved=state.childRigs[parentType][item.id];
      if(!saved){
        state.childRigs[parentType][item.id]={x:item.x,y:item.y,w:item.w,h:item.h,rotation:0};
      }else{
        ["x","y","w","h","rotation"].forEach(key=>{
          if(!Number.isFinite(Number(saved[key]))) saved[key]=key==="rotation"?0:item[key];
        });
      }
    });
    return state.childRigs[parentType];
  }

  /*
    MOBILE TEST 170 — HEAD FOCAL MASK
    ---------------------------------
    Normal child mode is image-first: the technical rectangles stay invisible,
    while a blurred duplicate of the model covers everything except the child
    regions. The original sharp model remains underneath, so the transparent
    holes read as focal areas rather than outlined boxes.

    This mask is generated in the same 0-100 coordinate space as the parent rig.
    It does not modify or participate in camera fitting.
  */
  function cbv2HeadFocusMaskUrl170(state, emphasizedId=""){
    const head=cbv2EnsureBlock(state,"head");
    const rig=cbv2EnsureHeadChildRig161(state);

    /*
      MOBILE TEST 171 — FEATHERED CHILD FOCUS WINDOWS
      ------------------------------------------------
      The previous mask used hard black rectangles, which produced visibly cut-out
      blocks in the blurred duplicate. These same child bounds are now softened by
      an SVG Gaussian blur before they subtract from the mask. The geometry and
      hitboxes stay unchanged; only the visual transition from sharp to blurred is
      feathered. Keep this renderer independent from camera fitting.
    */
    const holes=CBV2_HEAD_CHILDREN_158.map(definition=>{
      const child=rig[definition.id];
      let x=head.x+(child.x/100)*head.w;
      let y=head.y+(child.y/100)*head.h;
      let w=(child.w/100)*head.w;
      let h=(child.h/100)*head.h;
      if(definition.id===emphasizedId){
        const growX=w*.055;
        const growY=h*.08;
        x-=growX;
        y-=growY;
        w+=growX*2;
        h+=growY*2;
      }
      const rx=Math.max(.18,Math.min(.9,Math.min(w,h)*.12));
      return `<rect x="${x.toFixed(4)}" y="${y.toFixed(4)}" width="${w.toFixed(4)}" height="${h.toFixed(4)}" rx="${rx.toFixed(4)}" fill="black"/>`;
    }).join("");

    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="childFeather171" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">
          <feGaussianBlur stdDeviation="0.72"/>
        </filter>
        <mask id="m" mask-type="luminance">
          <rect width="100" height="100" fill="white"/>
          <g filter="url(#childFeather171)">${holes}</g>
        </mask>
      </defs>
      <rect width="100" height="100" fill="white" mask="url(#m)"/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  /*
    MOBILE TEST 176 — SELECTED CHILD GLOW MASK
    -------------------------------------------------
    Creates a feathered mask for only the currently selected Head child.
    This layer is separate from the blur mask so selection feedback can be
    adjusted or removed later without changing the working backdrop blur.
  */
  function cbv2HeadSelectedGlowMaskUrl176(state,selectedId){
    if(!selectedId) return "none";
    const head=cbv2EnsureBlock(state,"head");
    const rig=cbv2EnsureHeadChildRig161(state);
    const child=rig[selectedId];
    if(!child) return "none";

    let x=head.x+(child.x/100)*head.w;
    let y=head.y+(child.y/100)*head.h;
    let w=(child.w/100)*head.w;
    let h=(child.h/100)*head.h;

    // Slightly enlarge the glow beyond the sharp focal opening.
    const growX=w*.10;
    const growY=h*.14;
    x-=growX;
    y-=growY;
    w+=growX*2;
    h+=growY*2;

    const rx=Math.max(.22,Math.min(1.1,Math.min(w,h)*.14));
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="selectedGlow176" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">
          <feGaussianBlur stdDeviation="1.15"/>
        </filter>
      </defs>
      <rect x="${x.toFixed(4)}" y="${y.toFixed(4)}" width="${w.toFixed(4)}" height="${h.toFixed(4)}" rx="${rx.toFixed(4)}" fill="white" filter="url(#selectedGlow176)"/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  /*
    MOBILE TEST 178 — TORSO FOCUS MASK
    -----------------------------------
    Uses the same single-composite backdrop-blur architecture as the Head.
    No duplicate character image is created, so future design layers remain
    aligned automatically.
  */
  function cbv2TorsoFocusMaskUrl178(state,emphasizedId=""){
    const torso=cbv2EnsureBlock(state,"torso");
    const rig=cbv2EnsureTorsoChildRig178(state);
    const holes=CBV2_TORSO_CHILDREN_178.map(definition=>{
      const child=rig[definition.id];
      let x=torso.x+(child.x/100)*torso.w;
      let y=torso.y+(child.y/100)*torso.h;
      let w=(child.w/100)*torso.w;
      let h=(child.h/100)*torso.h;
      if(definition.id===emphasizedId){
        const growX=w*.055,growY=h*.08;
        x-=growX;y-=growY;w+=growX*2;h+=growY*2;
      }
      const rx=Math.max(.18,Math.min(.9,Math.min(w,h)*.12));
      return `<rect x="${x.toFixed(4)}" y="${y.toFixed(4)}" width="${w.toFixed(4)}" height="${h.toFixed(4)}" rx="${rx.toFixed(4)}" fill="black"/>`;
    }).join("");
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="torsoFeather178" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="0.72"/></filter><mask id="m" mask-type="luminance"><rect width="100" height="100" fill="white"/><g filter="url(#torsoFeather178)">${holes}</g></mask></defs><rect width="100" height="100" fill="white" mask="url(#m)"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function cbv2TorsoSelectedGlowMaskUrl178(state,selectedId){
    if(!selectedId)return "none";
    const torso=cbv2EnsureBlock(state,"torso");
    const rig=cbv2EnsureTorsoChildRig178(state);
    const child=rig[selectedId];
    if(!child)return "none";
    let x=torso.x+(child.x/100)*torso.w;
    let y=torso.y+(child.y/100)*torso.h;
    let w=(child.w/100)*torso.w;
    let h=(child.h/100)*torso.h;
    const growX=w*.10,growY=h*.14;
    x-=growX;y-=growY;w+=growX*2;h+=growY*2;
    const rx=Math.max(.22,Math.min(1.1,Math.min(w,h)*.14));
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="torsoGlow178" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.15"/></filter></defs><rect x="${x.toFixed(4)}" y="${y.toFixed(4)}" width="${w.toFixed(4)}" height="${h.toFixed(4)}" rx="${rx.toFixed(4)}" fill="white" filter="url(#torsoGlow178)"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  /*
    MOBILE TEST 179 — ARM FOCUS MASKS
    -----------------------------------
    Arm parents can rotate, so each focal rectangle is generated in the arm's
    local box and then rotated around the same shoulder pivot as the parent block.
    This keeps the invisible focal windows aligned without touching camera logic.
  */
  function cbv2ArmMaskGeometry179(state,parentType,selectedOnly="",emphasizedId=""){
    const parent=cbv2EnsureBlock(state,parentType);
    const rig=cbv2EnsureArmChildRig179(state,parentType);
    const pivotX=parentType==="leftArm" ? parent.x+parent.w : parent.x;
    const pivotY=parent.y;
    const angle=Number(parent.rotation||0);
    const definitions=selectedOnly
      ? CBV2_ARM_CHILDREN_179.filter(item=>item.id===selectedOnly)
      : CBV2_ARM_CHILDREN_179;
    return definitions.map(definition=>{
      const child=rig[definition.id];
      if(!child) return "";
      let x=parent.x+(child.x/100)*parent.w;
      let y=parent.y+(child.y/100)*parent.h;
      let w=(child.w/100)*parent.w;
      let h=(child.h/100)*parent.h;
      const isGlow=Boolean(selectedOnly);
      if(definition.id===emphasizedId || isGlow){
        const growX=w*(isGlow?.10:.055);
        const growY=h*(isGlow?.14:.08);
        x-=growX;y-=growY;w+=growX*2;h+=growY*2;
      }
      const rx=Math.max(.16,Math.min(isGlow?1.1:.9,Math.min(w,h)*(isGlow?.14:.12)));
      return `<rect x="${x.toFixed(4)}" y="${y.toFixed(4)}" width="${w.toFixed(4)}" height="${h.toFixed(4)}" rx="${rx.toFixed(4)}" fill="${isGlow?"white":"black"}" transform="rotate(${angle.toFixed(4)} ${pivotX.toFixed(4)} ${pivotY.toFixed(4)})"/>`;
    }).join("");
  }

  function cbv2ArmFocusMaskUrl179(state,parentType,emphasizedId=""){
    const holes=cbv2ArmMaskGeometry179(state,parentType,"",emphasizedId);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="armFeather179" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="0.72"/></filter><mask id="m" mask-type="luminance"><rect width="100" height="100" fill="white"/><g filter="url(#armFeather179)">${holes}</g></mask></defs><rect width="100" height="100" fill="white" mask="url(#m)"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function cbv2ArmSelectedGlowMaskUrl179(state,parentType,selectedId){
    if(!selectedId) return "none";
    const region=cbv2ArmMaskGeometry179(state,parentType,selectedId,selectedId);
    if(!region) return "none";
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="armGlow179" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.15"/></filter></defs><g filter="url(#armGlow179)">${region}</g></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }


  /*
    MOBILE TEST 180 — LEG FOCUS MASKS
    -----------------------------------
    Leg focal regions rotate around the same top-center pivot as the parent leg.
    This preserves alignment while reusing the single-composite backdrop blur.
  */
  function cbv2LegMaskGeometry180(state,parentType,selectedOnly="",emphasizedId=""){
    const parent=cbv2EnsureBlock(state,parentType);
    const rig=cbv2EnsureLegChildRig180(state,parentType);
    const pivotX=parent.x+(parent.w/2);
    const pivotY=parent.y;
    const angle=Number(parent.rotation||0);
    const definitions=selectedOnly
      ? CBV2_LEG_CHILDREN_180.filter(item=>item.id===selectedOnly)
      : CBV2_LEG_CHILDREN_180;
    return definitions.map(definition=>{
      const child=rig[definition.id];
      if(!child) return "";
      let x=parent.x+(child.x/100)*parent.w;
      let y=parent.y+(child.y/100)*parent.h;
      let w=(child.w/100)*parent.w;
      let h=(child.h/100)*parent.h;
      const isGlow=Boolean(selectedOnly);
      if(definition.id===emphasizedId || isGlow){
        const growX=w*(isGlow?.10:.055);
        const growY=h*(isGlow?.14:.08);
        x-=growX;y-=growY;w+=growX*2;h+=growY*2;
      }
      const rx=Math.max(.16,Math.min(isGlow?1.1:.9,Math.min(w,h)*(isGlow?.14:.12)));
      return `<rect x="${x.toFixed(4)}" y="${y.toFixed(4)}" width="${w.toFixed(4)}" height="${h.toFixed(4)}" rx="${rx.toFixed(4)}" fill="${isGlow?"white":"black"}" transform="rotate(${angle.toFixed(4)} ${pivotX.toFixed(4)} ${pivotY.toFixed(4)})"/>`;
    }).join("");
  }

  function cbv2LegFocusMaskUrl180(state,parentType,emphasizedId=""){
    const holes=cbv2LegMaskGeometry180(state,parentType,"",emphasizedId);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="legFeather180" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="0.72"/></filter><mask id="m" mask-type="luminance"><rect width="100" height="100" fill="white"/><g filter="url(#legFeather180)">${holes}</g></mask></defs><rect width="100" height="100" fill="white" mask="url(#m)"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function cbv2LegSelectedGlowMaskUrl180(state,parentType,selectedId){
    if(!selectedId) return "none";
    const region=cbv2LegMaskGeometry180(state,parentType,selectedId,selectedId);
    if(!region) return "none";
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="legGlow180" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.15"/></filter></defs><g filter="url(#legGlow180)">${region}</g></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }


  /*
    MOBILE TEST 181 — FOOT FOCUS MASKS
    ------------------------------------
    Foot focal regions use the same parent-local geometry as their Edit Fit
    hitboxes. The whole group rotates around the foot center, matching the
    existing parent block transform without changing camera calculations.
  */
  function cbv2FootMaskGeometry181(state,parentType,selectedOnly="",emphasizedId=""){
    const parent=cbv2EnsureBlock(state,parentType);
    const rig=cbv2EnsureFootChildRig181(state,parentType);
    const pivotX=parent.x+(parent.w/2);
    const pivotY=parent.y+(parent.h/2);
    const angle=Number(parent.rotation||0);
    const definitions=selectedOnly
      ? CBV2_FOOT_CHILDREN_181.filter(item=>item.id===selectedOnly)
      : CBV2_FOOT_CHILDREN_181;
    return definitions.map(definition=>{
      const child=rig[definition.id];
      if(!child) return "";
      let x=parent.x+(child.x/100)*parent.w;
      let y=parent.y+(child.y/100)*parent.h;
      let w=(child.w/100)*parent.w;
      let h=(child.h/100)*parent.h;
      const isGlow=Boolean(selectedOnly);
      if(definition.id===emphasizedId || isGlow){
        const growX=w*(isGlow?.10:.055);
        const growY=h*(isGlow?.14:.08);
        x-=growX;y-=growY;w+=growX*2;h+=growY*2;
      }
      const rx=Math.max(.16,Math.min(isGlow?1.1:.9,Math.min(w,h)*(isGlow?.14:.12)));
      return `<rect x="${x.toFixed(4)}" y="${y.toFixed(4)}" width="${w.toFixed(4)}" height="${h.toFixed(4)}" rx="${rx.toFixed(4)}" fill="${isGlow?"white":"black"}" transform="rotate(${angle.toFixed(4)} ${pivotX.toFixed(4)} ${pivotY.toFixed(4)})"/>`;
    }).join("");
  }

  function cbv2FootFocusMaskUrl181(state,parentType,emphasizedId=""){
    const holes=cbv2FootMaskGeometry181(state,parentType,"",emphasizedId);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="footFeather181" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="0.72"/></filter><mask id="m" mask-type="luminance"><rect width="100" height="100" fill="white"/><g filter="url(#footFeather181)">${holes}</g></mask></defs><rect width="100" height="100" fill="white" mask="url(#m)"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function cbv2FootSelectedGlowMaskUrl181(state,parentType,selectedId){
    if(!selectedId) return "none";
    const region=cbv2FootMaskGeometry181(state,parentType,selectedId,selectedId);
    if(!region) return "none";
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="footGlow181" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.15"/></filter></defs><g filter="url(#footGlow181)">${region}</g></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  /*
    MOBILE TEST 183 — CHILD RIG REGISTRY / STABILITY PASS
    ------------------------------------------------------
    This registry centralizes parent-type checks, child definitions, labels,
    focus-mask routing, and shared child-button markup. It intentionally keeps
    the existing parent-specific geometry, camera, drag, resize, and symmetry
    functions unchanged.

    TODO (full architecture cleanup):
    Move each parent rig's data + geometry callbacks into this registry once
    the editor has a formal module boundary. For now, this is a low-risk bridge
    that removes repeated condition chains without altering behavior.
  */
  const CBV2_CHILD_PARENT_TYPES_183 = Object.freeze([
    "head","torso","leftArm","rightArm","leftLeg","rightLeg","leftFoot","rightFoot"
  ]);

  function cbv2HasChildRig183(parentType){
    return CBV2_CHILD_PARENT_TYPES_183.includes(parentType);
  }

  function cbv2ChildDefinitions183(parentType){
    if(parentType==="torso") return CBV2_TORSO_CHILDREN_178;
    if(["leftArm","rightArm"].includes(parentType)) return CBV2_ARM_CHILDREN_179;
    if(["leftLeg","rightLeg"].includes(parentType)) return CBV2_LEG_CHILDREN_180;
    if(["leftFoot","rightFoot"].includes(parentType)) return CBV2_FOOT_CHILDREN_181;
    return CBV2_HEAD_CHILDREN_158;
  }

  function cbv2ChildLabel183(parentType,childId,fallback=""){
    if(!childId || !cbv2HasChildRig183(parentType)) return fallback;
    return cbv2ChildDefinitions183(parentType).find(item=>item.id===childId)?.label || fallback;
  }

  function cbv2ChildMaskUrl183(state,parentType,childId="",selectedGlow=false){
    if(parentType==="torso"){
      return selectedGlow
        ? cbv2TorsoSelectedGlowMaskUrl178(state,childId)
        : cbv2TorsoFocusMaskUrl178(state,childId);
    }
    if(["leftArm","rightArm"].includes(parentType)){
      return selectedGlow
        ? cbv2ArmSelectedGlowMaskUrl179(state,parentType,childId)
        : cbv2ArmFocusMaskUrl179(state,parentType,childId);
    }
    if(["leftLeg","rightLeg"].includes(parentType)){
      return selectedGlow
        ? cbv2LegSelectedGlowMaskUrl180(state,parentType,childId)
        : cbv2LegFocusMaskUrl180(state,parentType,childId);
    }
    if(["leftFoot","rightFoot"].includes(parentType)){
      return selectedGlow
        ? cbv2FootSelectedGlowMaskUrl181(state,parentType,childId)
        : cbv2FootFocusMaskUrl181(state,parentType,childId);
    }
    return selectedGlow
      ? cbv2HeadSelectedGlowMaskUrl176(state,childId)
      : cbv2HeadFocusMaskUrl170(state,childId);
  }

  function cbv2ChildLodClass183(parentType){
    const classes={
      head:"is-head-child-lod-158",
      torso:"is-torso-child-lod-178",
      leftArm:"is-left-arm-child-lod-179",
      rightArm:"is-right-arm-child-lod-179",
      leftLeg:"is-left-leg-child-lod-180",
      rightLeg:"is-right-leg-child-lod-180",
      leftFoot:"is-left-foot-child-lod-181",
      rightFoot:"is-right-foot-child-lod-181"
    };
    return classes[parentType] || "";
  }

  function cbv2ChildButtonsMarkup183(definitions,rig,state){
    return definitions.map((definition,index)=>{
      const child=rig[definition.id];
      if(!child) return "";
      const active=state.activeChildBlock===definition.id;
      return `<button type="button" class="cbv2-child-block-158 child-${definition.id} shape-${definition.shape||"soft"} ${active?"is-active":""}"
        data-cbv2-child="${definition.id}" aria-label="${escapeAttr(definition.label)}"
        style="left:${child.x}%;top:${child.y}%;width:${child.w}%;height:${child.h}%;--child-index:${index};--child-rotation:${Number(child.rotation||0)}deg">
        <span class="cbv2-child-handle-161 se" data-cbv2-child-resize="se"></span>
        ${cbv2NestedDetailsMarkup234(state,child,{type:'body',id:`${state.childArmedParent}:${definition.id}`})}
      </button>`;
    }).join("");
  }

  function cbv2AllChildRigMarkup183(state){
    // Preserve the proven parent-specific wrappers and transform origins.
    return [
      cbv2HeadChildrenMarkup158(state),
      cbv2TorsoChildrenMarkup178(state),
      cbv2ArmChildrenMarkup179(state),
      cbv2LegChildrenMarkup180(state),
      cbv2FootChildrenMarkup181(state)
    ].join("");
  }

  function cbv2HeadFocusBlurMarkup170(state){
    const parentType=state.childArmedParent;
    if(!cbv2HasChildRig183(parentType)) return "";
    const emphasized=state.activeChildBlock||"";
    const mask=cbv2ChildMaskUrl183(state,parentType,emphasized,false);
    const selectedGlowMask=cbv2ChildMaskUrl183(state,parentType,emphasized,true);

    /*
      Shared single-composite backdrop blur for Head and Torso child rigs.
      The layer remains empty and blurs the canonical rendered character beneath it.
    */
    return `<div class="cbv2-head-focus-blur-170 cbv2-head-focus-backdrop-175" id="cbv2HeadFocusBlur170" aria-hidden="true" style="-webkit-mask-image:${escapeAttr(mask)};mask-image:${escapeAttr(mask)}"></div>
      <div class="cbv2-head-selected-glow-176 ${state.childFitEditing ? "is-hidden-176" : ""} ${state.activeChildBlock ? "is-selected-176" : ""}" id="cbv2HeadSelectedGlow176" aria-hidden="true" style="-webkit-mask-image:${escapeAttr(selectedGlowMask)};mask-image:${escapeAttr(selectedGlowMask)}"></div>`;
  }

  function cbv2ApplyChildSelectedGlow178(overlay,state,selectedId="",restartBloom=false){
    const glow=overlay.querySelector("#cbv2HeadSelectedGlow176");
    if(!glow)return;
    const parentType=state.childArmedParent;
    const mask=cbv2ChildMaskUrl183(state,parentType,selectedId,true);
    glow.style.webkitMaskImage=mask;
    glow.style.maskImage=mask;
    glow.classList.toggle("is-selected-176",Boolean(selectedId));
    glow.classList.toggle("is-hidden-176",Boolean(state.childFitEditing));
    if(restartBloom && selectedId){
      glow.classList.remove("is-blooming-176");
      void glow.offsetWidth;
      glow.classList.add("is-blooming-176");
    }
  }

  function cbv2ApplyChildFocusMask178(overlay,state,emphasizedId=""){
    const focus=overlay.querySelector("#cbv2HeadFocusBlur170");
    if(!focus)return;
    const parentType=state.childArmedParent;
    const mask=cbv2ChildMaskUrl183(state,parentType,emphasizedId,false);
    focus.style.webkitMaskImage=mask;
    focus.style.maskImage=mask;
  }

  /*
    Renders Head-child hitboxes/visuals over the parent Head's percentage bounds.
    Visibility is controlled by CSS and childFitEditing; the DOM buttons remain
    the interaction targets. Future focus-mask work should keep hitboxes separate
    from their visible outlines rather than changing camera fitting.
  */
  function cbv2HeadChildrenMarkup158(state){
    if(state.childArmedParent!=="head") return "";
    const head=cbv2EnsureBlock(state,"head");
    const rig=cbv2EnsureHeadChildRig161(state);

    return `<div class="cbv2-child-rig-layer-158 cbv2-head-child-rig-158 ${state.childFitEditing ? "is-editing-162" : "is-locked-162"}" aria-label="Head child rig"
      style="left:${head.x}%;top:${head.y}%;width:${head.w}%;height:${head.h}%">
      ${cbv2ChildButtonsMarkup183(CBV2_HEAD_CHILDREN_158,rig,state)}
    </div>`;
  }

  /*
    Renders the four Torso child regions using the same DOM and CSS contract as
    the Head child rig. Reusing the contract keeps Edit Fit behavior consistent.
  */
  function cbv2TorsoChildrenMarkup178(state){
    if(state.childArmedParent!=="torso") return "";
    const torso=cbv2EnsureBlock(state,"torso");
    const rig=cbv2EnsureTorsoChildRig178(state);
    return `<div class="cbv2-child-rig-layer-158 cbv2-head-child-rig-158 cbv2-torso-child-rig-178 ${state.childFitEditing ? "is-editing-162" : "is-locked-162"}" aria-label="Torso child rig" style="left:${torso.x}%;top:${torso.y}%;width:${torso.w}%;height:${torso.h}%">
      ${cbv2ChildButtonsMarkup183(CBV2_TORSO_CHILDREN_178,rig,state)}
    </div>`;
  }


  /*
    Renders the selected arm's four child regions. The layer receives the same
    rotation and shoulder pivot as its parent block, so hitboxes and Edit Fit
    outlines stay aligned with rotated arms.
  */
  function cbv2ArmChildrenMarkup179(state){
    const parentType=state.childArmedParent;
    if(!["leftArm","rightArm"].includes(parentType)) return "";
    const arm=cbv2EnsureBlock(state,parentType);
    const rig=cbv2EnsureArmChildRig179(state,parentType);
    const origin=parentType==="leftArm" ? "100% 0%" : "0% 0%";
    return `<div class="cbv2-child-rig-layer-158 cbv2-head-child-rig-158 cbv2-arm-child-rig-179 is-${parentType}-179 ${state.childFitEditing ? "is-editing-162" : "is-locked-162"}" aria-label="${escapeAttr(parentType==="leftArm"?"Left Arm child rig":"Right Arm child rig")}" style="left:${arm.x}%;top:${arm.y}%;width:${arm.w}%;height:${arm.h}%;transform:rotate(${Number(arm.rotation||0)}deg);transform-origin:${origin}">
      ${cbv2ChildButtonsMarkup183(CBV2_ARM_CHILDREN_179,rig,state)}
    </div>`;
  }


  /*
    Renders the selected leg's Thigh, Knee, and Lower Leg regions. The layer
    shares the parent leg's top-center rotation pivot so visuals and hitboxes align.
  */
  function cbv2LegChildrenMarkup180(state){
    const parentType=state.childArmedParent;
    if(!["leftLeg","rightLeg"].includes(parentType)) return "";
    const leg=cbv2EnsureBlock(state,parentType);
    const rig=cbv2EnsureLegChildRig180(state,parentType);
    return `<div class="cbv2-child-rig-layer-158 cbv2-head-child-rig-158 cbv2-leg-child-rig-180 is-${parentType}-180 ${state.childFitEditing ? "is-editing-162" : "is-locked-162"}" aria-label="${escapeAttr(parentType==="leftLeg"?"Left Leg child rig":"Right Leg child rig")}" style="left:${leg.x}%;top:${leg.y}%;width:${leg.w}%;height:${leg.h}%;transform:rotate(${Number(leg.rotation||0)}deg);transform-origin:50% 0%">
      ${cbv2ChildButtonsMarkup183(CBV2_LEG_CHILDREN_180,rig,state)}
    </div>`;
  }


  /*
    Renders Ankle, Heel, Middle, and Toes inside the selected Foot parent.
    The layer follows the parent Foot rotation around its center so hitboxes,
    focal masks, and Edit Fit outlines share one transform model.
  */
  function cbv2FootChildrenMarkup181(state){
    const parentType=state.childArmedParent;
    if(!["leftFoot","rightFoot"].includes(parentType)) return "";
    const foot=cbv2EnsureBlock(state,parentType);
    const rig=cbv2EnsureFootChildRig181(state,parentType);
    return `<div class="cbv2-child-rig-layer-158 cbv2-head-child-rig-158 cbv2-foot-child-rig-181 is-${parentType}-181 ${state.childFitEditing ? "is-editing-162" : "is-locked-162"}" aria-label="${escapeAttr(parentType==="leftFoot"?"Left Foot child rig":"Right Foot child rig")}" style="left:${foot.x}%;top:${foot.y}%;width:${foot.w}%;height:${foot.h}%;transform:rotate(${Number(foot.rotation||0)}deg);transform-origin:50% 50%">
      ${cbv2ChildButtonsMarkup183(CBV2_FOOT_CHILDREN_181,rig,state)}
    </div>`;
  }




  /*
    MOBILE TEST 200 — OBJECT ANCHOR GEOMETRY
    ------------------------------------------
    Anchors use the existing rig data rather than DOM measurements, so they remain
    stable across rerenders and follow later body edits. Child centers are converted
    from parent-local percentages into the main body-canvas percentage space and
    rotated around the same pivot used by the visible child-rig wrapper.
  */
  function cbv2ChildRigForAnchor200(state,parentType){
    if(parentType==="head") return cbv2EnsureHeadChildRig161(state);
    if(parentType==="torso") return cbv2EnsureTorsoChildRig178(state);
    if(["leftArm","rightArm"].includes(parentType)) return cbv2EnsureArmChildRig179(state,parentType);
    if(["leftLeg","rightLeg"].includes(parentType)) return cbv2EnsureLegChildRig180(state,parentType);
    if(["leftFoot","rightFoot"].includes(parentType)) return cbv2EnsureFootChildRig181(state,parentType);
    return null;
  }

  function cbv2RotatePoint200(x,y,pivotX,pivotY,degrees){
    const radians=Number(degrees||0)*Math.PI/180;
    const dx=x-pivotX,dy=y-pivotY;
    return {
      x:pivotX+dx*Math.cos(radians)-dy*Math.sin(radians),
      y:pivotY+dx*Math.sin(radians)+dy*Math.cos(radians)
    };
  }


  function cbv2TargetFromAnchor234(anchor){
    if(!anchor||anchor==='free') return null;
    if(anchor.kind==='object') return {type:'object',id:String(anchor.objectId||'')};
    if(anchor.kind==='child') return {type:'body',id:`${anchor.parent}:${anchor.child}`};
    return {type:'body',id:String(anchor.parent||anchor.type||'')};
  }
  function cbv2DetailOwnerRecord234(state,target){
    if(!target) return null;
    if(target.type==='object') return (state.placedObjects||[]).find(item=>String(item.id)===String(target.id))||null;
    const raw=String(target.id||'');
    if(raw.includes(':')){
      const [parent,child]=raw.split(':');
      return cbv2ChildRigForAnchor200(state,parent)?.[child]||null;
    }
    return state.blocks?.[raw]||null;
  }
  function cbv2NestedDetailFromLegacy234(detail){
    const nested={
      id:String(detail.id),
      kind:'detail',
      detailType:detail.detailType,
      sourceId:detail.sourceId,
      name:detail.name,
      image:detail.image||'',
      symbol:detail.symbol||'•',
      width:Number(detail.width||24),
      height:Number(detail.height||24),
      aspectRatio:Number(detail.aspectRatio||1),
      scale:Number(detail.scale||1),
      rotation:Number(detail.rotation||0)
    };

    const localX=Number(detail.localX);
    const localY=Number(detail.localY);
    if(Number.isFinite(localX)&&Number.isFinite(localY)){
      nested.localX=localX;
      nested.localY=localY;
    }else{
      nested.offsetX=Number(detail.offsetX||0);
      nested.offsetY=Number(detail.offsetY||0);
    }
    return nested;
  }
  function cbv2AllNestedDetails234(state){
    const out=[];
    Object.entries(state.blocks||{}).forEach(([id,owner])=>(owner?.details||[]).forEach(detail=>out.push({detail,owner,target:{type:'body',id}})));
    Object.entries(state.childRigs||{}).forEach(([parent,rig])=>Object.entries(rig||{}).forEach(([child,owner])=>(owner?.details||[]).forEach(detail=>out.push({detail,owner,target:{type:'body',id:`${parent}:${child}`}}))));
    (state.placedObjects||[]).forEach(owner=>(owner.details||[]).forEach(detail=>out.push({detail,owner,target:{type:'object',id:String(owner.id)}})));
    return out;
  }
  function cbv2FindNestedDetail234(state,id){ return cbv2AllNestedDetails234(state).find(entry=>String(entry.detail.id)===String(id))||null; }
  function cbv2FindEditableItem234(state,id){ return (state.placedObjects||[]).find(item=>String(item.id)===String(id)) || cbv2FindNestedDetail234(state,id)?.detail || null; }
  function cbv2DeleteNestedDetail234(state,id){
    const entry=cbv2FindNestedDetail234(state,id); if(!entry)return false;
    entry.owner.details=(entry.owner.details||[]).filter(detail=>String(detail.id)!==String(id)); return true;
  }
  function cbv2DetailOwnerCenter234(state,target){ return cbv2AnchorCenter200(state, target?.type==='object'?{kind:'object',objectId:target.id}:String(target?.id||'').includes(':')?(()=>{const [parent,child]=String(target.id).split(':');return {kind:'child',parent,child}})():{kind:'parent',parent:String(target?.id||'')}); }
  function cbv2ResolvedNestedDetailPoint234(state,detail,target){ const c=cbv2DetailOwnerCenter234(state,target)||{x:50,y:50}; return {x:c.x+Number(detail.offsetX||0),y:c.y+Number(detail.offsetY||0)}; }
  function cbv2NestedDetailLocalPoint234(state, detail, owner, target) {
    const storedX = Number(detail.localX);
    const storedY = Number(detail.localY);
    if (Number.isFinite(storedX) && Number.isFinite(storedY)) {
      return {x: storedX, y: storedY};
    }

    // Convert old canvas-relative offsets once. After this conversion,
    // localX/localY are the only stored position for a nested detail.
    let localX = 50;
    let localY = 50;
    if (target.type === 'body') {
      const rawId = String(target.id || '');
      let spanW = 100;
      let spanH = 100;
      if (rawId.includes(':')) {
        const [parentId] = rawId.split(':');
        const parent = state.blocks?.[parentId];
        spanW = Math.max(.01, Number(parent?.w || 100) * Number(owner?.w || 100) / 100);
        spanH = Math.max(.01, Number(parent?.h || 100) * Number(owner?.h || 100) / 100);
      } else {
        spanW = Math.max(.01, Number(owner?.w || 100));
        spanH = Math.max(.01, Number(owner?.h || 100));
      }
      localX += Number(detail.offsetX || 0) / spanW * 100;
      localY += Number(detail.offsetY || 0) / spanH * 100;
    } else {
      // Compatibility conversion for object-owned details from build 232.
      localX += Number(detail.offsetX || 0) * 8;
      localY += Number(detail.offsetY || 0) * 8;
    }

    detail.localX = localX;
    detail.localY = localY;
    delete detail.offsetX;
    delete detail.offsetY;
    return {x: localX, y: localY};
  }

  function cbv2IsDetailPaletteOpenFor234(state, target) {
    const ui = state.nestedDetailUi;
    return Boolean(
      ui?.open &&
      ui.target?.type === target.type &&
      String(ui.target?.id) === String(target.id)
    );
  }

  function cbv2NestedDetailsMarkup234(state, owner, target) {
    const isOpen = cbv2IsDetailPaletteOpenFor234(state, target);
    const selectedId = String(state.selectedNestedDetail?.id || '');

    return (owner?.details || []).map(detail => {
      const point = cbv2NestedDetailLocalPoint234(state, detail, owner, target);
      const selected = selectedId === String(detail.id);
      const width = Math.max(18, Number(detail.width || 24) * Math.max(.1, Number(detail.scale || 1)));
      const height = Math.max(14, Number(detail.height || 24) * Math.max(.1, Number(detail.scale || 1)));
      const artwork = detail.image
        ? `<img src="${escapeAttr(detail.image)}" alt="">`
        : `<span class="cbv2-object-preset-canvas"><svg class="cbv2-object-preset-svg" viewBox="0 0 100 100"><text class="cbv2-object-preset-glyph" x="50" y="50" text-anchor="middle" dominant-baseline="central">${escapeHTML(detail.symbol || '•')}</text></svg></span>`;

      return `
        <span
          class="cbv2-placed-object-199 is-detail-object-231 is-nested-detail-234 ${isOpen ? 'is-owner-palette-open-234' : ''} ${selected ? 'is-selected-199' : ''}"
          data-nested-detail-id="${escapeAttr(detail.id)}"
          data-detail-owner-type="${escapeAttr(target.type)}"
          data-detail-owner-id="${escapeAttr(target.id)}"
          style="left:${point.x}%;top:${point.y}%"
        >
          <span class="cbv2-object-boundary" style="width:${width}px;height:${height}px;--object-rotation:${Number(detail.rotation || 0)}deg">
            <span class="cbv2-object-artwork ${detail.image ? 'is-image' : 'is-symbol'}">${artwork}</span>
          </span>
        </span>`;
    }).join('');
  }

  function cbv2AnchorCenter200(state,anchor,seenObjectIds=new Set()){
    if(!anchor || anchor==="free" || anchor.kind==="free") return null;

    // Details attached to placed objects resolve from the owner's current point.
    // A small cycle guard prevents malformed ownership data from recursing forever.
    if(anchor.kind==="object" && anchor.objectId){
      const objectId=String(anchor.objectId);
      if(seenObjectIds.has(objectId)) return null;
      const owner=(state.placedObjects||[]).find(item=>String(item.id)===objectId);
      if(!owner) return null;
      seenObjectIds.add(objectId);
      const ownerCenter=cbv2AnchorCenter200(state,owner.anchor,seenObjectIds);
      if(ownerCenter){
        return {
          x:ownerCenter.x+Number(owner.offsetX||0),
          y:ownerCenter.y+Number(owner.offsetY||0)
        };
      }
      return {x:Number(owner.x||50),y:Number(owner.y||50)};
    }

    const parentType=anchor.parent||anchor.type;
    const parent=cbv2EnsureBlock(state,parentType);
    if(!parent) return null;
    if(anchor.kind!=="child" || !anchor.child){
      return {x:parent.x+parent.w/2,y:parent.y+parent.h/2};
    }
    const rig=cbv2ChildRigForAnchor200(state,parentType);
    const child=rig?.[anchor.child];
    if(!child) return {x:parent.x+parent.w/2,y:parent.y+parent.h/2};
    let point={
      x:parent.x+(child.x+child.w/2)/100*parent.w,
      y:parent.y+(child.y+child.h/2)/100*parent.h
    };
    const rotation=Number(parent.rotation||0);
    if(rotation){
      let pivot={x:parent.x+parent.w/2,y:parent.y+parent.h/2};
      if(["leftArm","rightArm"].includes(parentType)){
        pivot=parentType==="leftArm" ? {x:parent.x+parent.w,y:parent.y} : {x:parent.x,y:parent.y};
      }else if(["leftLeg","rightLeg"].includes(parentType)){
        pivot={x:parent.x+parent.w/2,y:parent.y};
      }
      point=cbv2RotatePoint200(point.x,point.y,pivot.x,pivot.y,rotation);
    }
    return point;
  }

  function cbv2ResolvedObjectPoint200(state,object){
    const center=cbv2AnchorCenter200(state,object.anchor);
    if(!center) return {x:Number(object.x||50),y:Number(object.y||50)};
    return {
      x:center.x+Number(object.offsetX||0),
      y:center.y+Number(object.offsetY||0)
    };
  }

  /*
    MOBILE TEST 200 — PLACED OBJECT MARKUP
    ----------------------------------------
    Free and anchored objects live inside the same camera layer as the character.
    Anchored positions are resolved from the saved rig before every render.
  */
  function cbv2PlacedObjectsMarkup199(state){
    const selected=String(state.selectedPlacedObjectId||"");
    return (state.placedObjects||[]).map(object=>{
      const id=String(object.id||"");
      const resolved=cbv2ResolvedObjectPoint200(state,object);
      const x=Math.max(0,Math.min(100,Number(resolved.x||50)));
      const y=Math.max(0,Math.min(100,Number(resolved.y||50)));
      const legacyScale=Math.max(.1,Number(object.scale||1));
      const boundaryWidth=Math.max(28,Number(object.width||96)*legacyScale);
      const savedAspect=Math.max(.05,Number(object.aspectRatio||1));
      const boundaryHeight=Math.max(18,Number(object.height||boundaryWidth/savedAspect));
      const rotation=Number(object.rotation||0);
      const artwork=object.image
        ? `<img src="${escapeAttr(object.image)}" alt="${escapeAttr(object.name||'Placed object')}">`
        : `<span class="cbv2-object-preset-canvas" aria-hidden="true"><svg class="cbv2-object-preset-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" focusable="false"><text class="cbv2-object-preset-glyph" x="50" y="50" text-anchor="middle" dominant-baseline="central">${escapeHTML(object.symbol||'✦')}</text></svg></span>`;
      const content=`<span class="cbv2-object-artwork ${object.image?'is-image':'is-symbol'}">${artwork}</span>${cbv2NestedDetailsMarkup234(state,object,{type:'object',id})}`;
      const editing=Boolean(state.objectEditSession && String(state.objectEditSession.id)===id);
      return `<button class="cbv2-placed-object-199 ${object.kind==='detail'?'is-detail-object-231':''} ${id===selected?'is-selected-199':''} ${editing?'is-editing-object':''}" type="button"
        data-placed-object-id="${escapeAttr(id)}" data-placed-object-kind="${escapeAttr(object.kind||'object')}" aria-label="${escapeAttr(object.name||'Placed object')}"
        style="left:${x}%;top:${y}%"><span class="cbv2-object-boundary" style="width:${boundaryWidth}px;height:${boundaryHeight}px;--object-rotation:${rotation}deg">${content}</span></button>`;
    }).join('');
  }

  /*
    OBJECT WORKSPACE PALETTE (Mobile Test 186)
    -----------------------------------------
    The library is a second freely movable palette. Its width is synchronized to
    the toolbar at bind time, while its saved height and position remain separate.
    The thin top edge resizes height; the three-dot drag pad moves the whole palette.
  */
  function cbv2ObjectWorkspacePanel185(state){
    if(state.editorMode !== "Object" || state.stage !== "editor") return "";
    const panelState=state.objectWorkspacePanel || {};
    const paletteMode=panelState.mode === "floating" ? "floating" : "bottom";
    const savedHeight=Math.max(48,Number(
      paletteMode === "floating"
        ? (panelState.floatingHeight || (Number(panelState.width||0)>0 ? panelState.height : 420) || 420)
        : (panelState.height || 260)
    ));
    const savedOpen=Math.min(1,Math.max(0,(savedHeight-48)/120));
    const savedFloatingWidth=Math.max(0,Number(panelState.width||(paletteMode === "floating" ? 440 : 0)));
    const floatingStyle=paletteMode === "floating"
      ? `left:${Number(panelState.x||24)}px;top:${Number(panelState.y||240)}px;bottom:auto;${savedFloatingWidth?`--workspace-floating-width-197:${savedFloatingWidth}px;`:""}`
      : "";
    const categories=["All","Hair","Clothing","Accessories","Props"];
    const builtInSamples=[
      {id:"builtin-hair",name:"Hair",category:"Hair",symbol:"✦"},
      {id:"builtin-glasses",name:"Glasses",category:"Accessories",symbol:"⌁"},
      {id:"builtin-shirt",name:"Shirt",category:"Clothing",symbol:"◇"},
      {id:"builtin-hat",name:"Hat",category:"Accessories",symbol:"⌂"},
      {id:"builtin-shoes",name:"Shoes",category:"Clothing",symbol:"⌣"},
      {id:"builtin-prop",name:"Prop",category:"Props",symbol:"＋"}
    ];
    const importedSamples=(state.objectLibraryItems || []).map((item,index)=>({
      id:String(item.id || `imported-${index}`),
      name:String(item.name || "Imported object"),
      category:String(item.category || "Props"),
      image:String(item.image || ""),
      naturalWidth:Number(item.naturalWidth)||0,
      naturalHeight:Number(item.naturalHeight)||0,
      aspectRatio:Number(item.aspectRatio)||0
    }));
    const samples=[...builtInSamples,...importedSamples];
    const activeCategory=categories.includes(panelState.activeCategory) ? panelState.activeCategory : "All";
    const selectedLibraryItem=String(panelState.selectedLibraryItem || "");
    return `<div class="cbv2-object-palette-dock-preview-223" id="cbv2ObjectPaletteDockPreview223" aria-hidden="true"></div><aside class="bbp-shared-glass-card-124 cbv2-object-workspace-panel-185 cbv2-object-workspace-palette-186 is-${paletteMode}-186" id="cbv2ObjectWorkspacePanel185"
      data-palette-mode="${paletteMode}" style="height:${savedHeight}px;--workspace-open-185:${savedOpen};${floatingStyle}" aria-label="Object library workspace palette">
      <button class="cbv2-object-workspace-handle-185" id="cbv2ObjectWorkspaceHandle185" type="button" aria-label="Resize object library height">
        <span></span>
      </button>
      <div class="cbv2-object-workspace-content-185">
        <header class="cbv2-object-workspace-header-185" id="cbv2ObjectWorkspaceHeader198">
          <button class="cbv2-object-palette-drag-186" id="cbv2ObjectPaletteDrag186" type="button" aria-label="Move object palette" title="Move object palette"><i></i><i></i><i></i></button>
          <div class="cbv2-object-palette-title-186">
            <small>OBJECT LIBRARY</small>
            <strong>Workspace</strong>
          </div>
          <button class="cbv2-object-import-185" id="cbv2ObjectImport185" type="button" title="Import object">＋ Import</button>
          <button class="cbv2-object-palette-home-186" id="cbv2ObjectPaletteHome186" type="button" title="Return palette to bottom">×</button>
        </header>
        <nav class="cbv2-object-categories-185" aria-label="Object categories">
          ${categories.map(name=>`<button class="${name===activeCategory?'is-active':''}" type="button" data-object-category="${escapeAttr(name)}">${escapeHTML(name)}</button>`).join('')}
        </nav>
        <div class="cbv2-object-grid-185" aria-label="Object previews">
          ${samples.map(item=>`<button class="cbv2-object-preview-185 ${item.id===selectedLibraryItem?'is-selected':''}" type="button"
            data-object-id="${escapeAttr(item.id)}" data-object-category="${escapeAttr(item.category)}"
            data-object-name="${escapeAttr(item.name)}" data-object-image="${escapeAttr(item.image||'')}" data-object-symbol="${escapeAttr(item.symbol||'')}"
            aria-label="Select ${escapeAttr(item.name)}" aria-pressed="${item.id===selectedLibraryItem?'true':'false'}">
            ${item.image?`<img src="${escapeAttr(item.image)}" alt="">`:`<span>${item.symbol}</span>`}<small>${escapeHTML(item.name)}</small>
          </button>`).join('')}
        </div>
        <input id="cbv2ObjectImportInput193" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden>
      </div>
      <button class="cbv2-object-palette-corner-resize-197" id="cbv2ObjectPaletteCornerResize197" type="button" aria-label="Resize floating object palette"></button>
    </aside>`;
  }

  /*
    Main Character Editor composition point. The preset image, parent blocks,
    and Head-child layer all live inside cbv2-free-camera-layer-136 so they share
    one camera transform. Keep that relationship intact.
  */
  function cbv2EnvironmentLibraryItems255(state, category) {
    const textures = [
      { id:"grass", name:"Grass", type:"texture", tone:"grass" },
      { id:"tile", name:"Tile", type:"texture", tone:"tile" },
      { id:"concrete", name:"Concrete", type:"texture", tone:"concrete" },
      { id:"wood", name:"Wood", type:"texture", tone:"wood" },
      { id:"carpet", name:"Carpet", type:"texture", tone:"carpet" }
    ];
    const colors = [
      { id:"slate", name:"Slate", type:"color", tone:"color-slate" },
      { id:"sand", name:"Sand", type:"color", tone:"color-sand" },
      { id:"clay", name:"Clay", type:"color", tone:"color-clay" },
      { id:"sage", name:"Sage", type:"color", tone:"color-sage" },
      { id:"smoke", name:"Smoke", type:"color", tone:"color-smoke" }
    ];
    const uploads = (state.environmentLibraryItems255 || []).map((item,index)=>({
      id:String(item.id || `environment-upload-${index}`),
      name:String(item.name || "Uploaded Environment"),
      type:"image",
      tone:"upload",
      image:String(item.image || "")
    }));
    const saved = Array.isArray(state.environmentSavedBackgrounds255)
      ? state.environmentSavedBackgrounds255.map((item,index)=>({
          id:String(item.id || `environment-saved-${index}`),
          name:String(item.name || "Saved Environment"),
          type:String(item.type || "image"),
          tone:String(item.tone || "upload"),
          image:String(item.image || "")
        })) : [];
    if(category === "Colors") return colors;
    if(category === "Uploads") return uploads;
    if(category === "Saved") return saved;
    return textures;
  }

  function cbv2EnvironmentTileManifest419(background){
    const manifestId=String(background?.tileManifestId419||'');
    const registry=window.__BBP_ENVIRONMENT_TILE_MANIFESTS_419;
    const manifest=manifestId&&registry&&registry[manifestId]?registry[manifestId]:background?.tileManifest419;
    if(!manifest||!Array.isArray(manifest.levels)||!manifest.levels.length)return null;
    const naturalWidth=Math.max(1,Number(manifest.naturalWidth)||Number(background?.naturalWidth)||1);
    const naturalHeight=Math.max(1,Number(manifest.naturalHeight)||Number(background?.naturalHeight)||1);
    const tileSize=Math.max(64,Number(manifest.tileSize)||512);
    const levels=manifest.levels.map((level,index)=>({
      ...level,
      index:Number.isInteger(Number(level.index))?Number(level.index):index,
      width:Math.max(1,Number(level.width)||1),
      height:Math.max(1,Number(level.height)||1),
      cols:Math.max(1,Number(level.cols)||1),
      rows:Math.max(1,Number(level.rows)||1)
    }));
    return {...manifest,levels,naturalWidth,naturalHeight,tileSize,overlap:Math.max(0,Number(manifest.overlap)||0)};
  }

  const CBV2_ENVIRONMENT_TRANSIENT_PREVIEWS_420=new Map();
  const CBV2_ENVIRONMENT_TILE_MIGRATION_REQUESTS_420=new Map();

  function cbv2EnvironmentDisplayImage420(environment){
    const transient=CBV2_ENVIRONMENT_TRANSIENT_PREVIEWS_420.get(String(environment?.id||''));
    return String(transient||environment?.background?.image||'');
  }

  function cbv2SetEnvironmentTransientPreview420(environmentId,url){
    const id=String(environmentId||'');
    if(!id)return;
    const previous=CBV2_ENVIRONMENT_TRANSIENT_PREVIEWS_420.get(id);
    if(previous&&previous!==url)URL.revokeObjectURL(previous);
    if(url)CBV2_ENVIRONMENT_TRANSIENT_PREVIEWS_420.set(id,String(url));
    else CBV2_ENVIRONMENT_TRANSIENT_PREVIEWS_420.delete(id);
  }

  function cbv2ReleaseEnvironmentTransientPreview420(environmentId){
    const id=String(environmentId||'');
    const url=CBV2_ENVIRONMENT_TRANSIENT_PREVIEWS_420.get(id);
    if(url)URL.revokeObjectURL(url);
    CBV2_ENVIRONMENT_TRANSIENT_PREVIEWS_420.delete(id);
  }

  function cbv2EnvironmentAssetId420(environment,background){
    const existing=String(background?.tileAssetId420||background?.tileManifest419?.id||background?.tileManifestId419||'');
    if(existing)return existing;
    const seed=`${String(activeProjectId||'project')}|${String(environment?.id||'environment')}|${String(background?.id||background?.name||'image')}`;
    let hash=2166136261;
    for(let index=0;index<seed.length;index+=1){
      hash^=seed.charCodeAt(index);
      hash=Math.imul(hash,16777619);
    }
    const suffix=String(environment?.id||'environment').replace(/[^a-zA-Z0-9_-]/g,'').slice(-28)||'environment';
    return `environment-asset-${(hash>>>0).toString(36)}-${suffix}`;
  }

  function cbv2AttachPreparedEnvironmentTileAsset420(builderState,environment,prepared){
    const manifest=prepared?.manifest;
    const background=environment?.background;
    if(!manifest||!background||!builderState?.environments257?.includes(environment))return false;
    const manifestId=String(manifest.id||'');
    if(!manifestId||String(background.tileAssetId420||manifestId)!==manifestId)return false;
    const naturalWidth=Math.max(1,Number(prepared.naturalWidth)||Number(manifest.naturalWidth)||1);
    const naturalHeight=Math.max(1,Number(prepared.naturalHeight)||Number(manifest.naturalHeight)||1);
    const ratio=Math.max(.08,Math.min(12,naturalWidth/naturalHeight));
    background.tileAssetId420=manifestId;
    background.image=String(prepared.previewDataUrl||manifest.preview||background.image||'');
    background.naturalWidth=naturalWidth;
    background.naturalHeight=naturalHeight;
    background.aspectRatio=ratio;
    background.tileManifest419=manifest;
    background.tilePreparation420={
      id:manifestId,
      status:String(manifest.preparation?.status||'preparing'),
      completedTiles:Number(manifest.preparation?.completedTiles)||0,
      totalTiles:Number(manifest.preparation?.totalTiles)||0,
      error:''
    };
    if(String(builderState.activeEnvironmentId257)===String(environment.id))builderState.environmentActiveBackground255=background;
    cbv2ReleaseEnvironmentTransientPreview420(environment.id);
    return true;
  }

  function cbv2QueueEnvironmentTileAsset420(builderState,environment){
    const preparation=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
    const background=environment?.background;
    if(!preparation?.active||background?.type!=='image')return false;
    const manifest=background.tileManifest419;
    if(manifest?.id&&manifest.storage?.type==='indexeddb'){
      background.tileAssetId420=String(manifest.id);
      preparation.registerManifest(manifest);
      cbv2RequestEnvironmentTileResume420(manifest,background).catch(()=>{});
      return false;
    }

    const assetId=cbv2EnvironmentAssetId420(environment,background);
    const newlyAssigned=String(background.tileAssetId420||'')!==assetId;
    background.tileAssetId420=assetId;
    background.tilePreparation420={
      ...(background.tilePreparation420||{}),
      id:assetId,
      status:String(background.tilePreparation420?.status||'queued'),
      error:''
    };
    if(CBV2_ENVIRONMENT_TILE_MIGRATION_REQUESTS_420.has(assetId))return newlyAssigned;

    const source=cbv2EnvironmentDisplayImage420(environment);
    const request=preparation.prepareSource(source,{id:assetId,sourceName:String(background.name||environment.name||'Environment')})
      .then(async prepared=>{
        if(!cbv2AttachPreparedEnvironmentTileAsset420(builderState,environment,prepared)){
          cbv2ReleaseEnvironmentTransientPreview420(environment?.id);
          await preparation.deleteManifest?.(assetId);
          return;
        }
        touchProject();
        renderCharacterBuilder31();
      })
      .catch(error=>{
        if(environment?.background!==background)return;
        background.tilePreparation420={
          ...(background.tilePreparation420||{}),
          id:assetId,
          status:'error',
          error:String(error?.message||error||'Environment tile preparation failed.')
        };
        saveState();
      })
      .finally(()=>CBV2_ENVIRONMENT_TILE_MIGRATION_REQUESTS_420.delete(assetId));
    CBV2_ENVIRONMENT_TILE_MIGRATION_REQUESTS_420.set(assetId,request);
    return newlyAssigned;
  }

  const CBV2_ENVIRONMENT_TILE_BUILDER_STATES_420=new Set();
  const CBV2_ENVIRONMENT_TILE_RESUME_REQUESTS_420=new Map();
  const CBV2_ENVIRONMENT_TILE_HYDRATION_REQUESTS_424=new Map();
  const CBV2_ENVIRONMENT_TILE_HYDRATION_STATUS_424=new Map();

  function cbv2EnvironmentNeedsAssetHydration424(environment){
    const background=environment?.background;
    if(background?.type!=='image')return false;
    const assetId=String(background.tileAssetId420||'');
    if(!assetId)return false;
    return !String(background.image||'')||!background.tileManifest419;
  }

  function cbv2EnvironmentAssetHydrationStatus424(environmentId){
    return String(CBV2_ENVIRONMENT_TILE_HYDRATION_STATUS_424.get(String(environmentId||''))||'');
  }

  function cbv2HydrateEnvironmentTileAsset424(builderState,environment){
    const preparation=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
    const background=environment?.background;
    const environmentId=String(environment?.id||'');
    const assetId=String(background?.tileAssetId420||'');
    if(!preparation?.active||!environmentId||!assetId||background?.type!=='image')return Promise.resolve(null);
    if(!cbv2EnvironmentNeedsAssetHydration424(environment))return Promise.resolve({manifest:background.tileManifest419,previewDataUrl:String(background.image||'')});
    const requestKey=environmentId;
    const existing=CBV2_ENVIRONMENT_TILE_HYDRATION_REQUESTS_424.get(requestKey);
    if(existing)return existing;

    CBV2_ENVIRONMENT_TILE_HYDRATION_STATUS_424.set(environmentId,'loading');
    const request=preparation.restore(assetId)
      .then(prepared=>{
        if(!prepared?.manifest?.id||!prepared.previewDataUrl){
          CBV2_ENVIRONMENT_TILE_HYDRATION_STATUS_424.set(environmentId,'missing');
          return null;
        }
        if(!builderState?.environments257?.includes(environment)||environment.background!==background)return null;
        if(!cbv2AttachPreparedEnvironmentTileAsset420(builderState,environment,prepared))return null;
        preparation.registerManifest(prepared.manifest);
        CBV2_ENVIRONMENT_TILE_HYDRATION_STATUS_424.set(environmentId,'ready');
        cbv2RequestEnvironmentTileResume420(prepared.manifest,background).catch(()=>{});
        renderCharacterBuilder31();
        return prepared;
      })
      .catch(error=>{
        if(builderState?.environments257?.includes(environment)&&environment.background===background){
          CBV2_ENVIRONMENT_TILE_HYDRATION_STATUS_424.set(environmentId,'error');
          console.warn('Environment asset could not be restored.',{environmentId,assetId,error});
          renderCharacterBuilder31();
        }
        return null;
      })
      .finally(()=>CBV2_ENVIRONMENT_TILE_HYDRATION_REQUESTS_424.delete(requestKey));
    CBV2_ENVIRONMENT_TILE_HYDRATION_REQUESTS_424.set(requestKey,request);
    return request;
  }

  function cbv2RequestEnvironmentTileResume420(manifest,background=null){
    const preparation=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
    if(!preparation?.active||!manifest?.id||manifest.storage?.type!=='indexeddb')return Promise.resolve(null);
    const manifestId=String(manifest.id);
    preparation.registerManifest(manifest);
    const existing=CBV2_ENVIRONMENT_TILE_RESUME_REQUESTS_420.get(manifestId);
    if(existing)return existing;
    const request=preparation.resume(manifest).catch(error=>{
      CBV2_ENVIRONMENT_TILE_RESUME_REQUESTS_420.delete(manifestId);
      if(background){
        background.tilePreparation420={
          ...(background.tilePreparation420||{}),
          id:manifestId,
          status:'error',
          error:String(error?.message||error||'Tile preparation could not resume.')
        };
      }
      throw error;
    });
    CBV2_ENVIRONMENT_TILE_RESUME_REQUESTS_420.set(manifestId,request);
    return request;
  }

  function cbv2ResumeEnvironmentTilePreparation420(builderState){
    const preparation=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
    if(!preparation?.active||!Array.isArray(builderState?.environments257))return;
    CBV2_ENVIRONMENT_TILE_BUILDER_STATES_420.add(builderState);
    let stateChanged=false;
    builderState.environments257.forEach(environment=>{
      if(cbv2EnvironmentNeedsAssetHydration424(environment)){
        cbv2HydrateEnvironmentTileAsset424(builderState,environment);
        return;
      }
      if(cbv2QueueEnvironmentTileAsset420(builderState,environment))stateChanged=true;
    });
    if(stateChanged)saveState();
  }

  function cbv2UpdateEnvironmentTilePreparationState420(detail,status){
    const manifestId=String(detail?.manifestId||'');
    if(!manifestId)return;
    let changed=false;
    CBV2_ENVIRONMENT_TILE_BUILDER_STATES_420.forEach(builderState=>{
      if(!Array.isArray(builderState?.environments257))return;
      builderState.environments257.forEach(environment=>{
        const background=environment?.background;
        const manifest=background?.tileManifest419;
        if(String(manifest?.id||'')!==manifestId)return;
        background.tilePreparation420={
          ...(background.tilePreparation420||{}),
          id:manifestId,
          status,
          completedTiles:Number(detail.completedTiles)||Number(manifest?.preparation?.completedTiles)||0,
          totalTiles:Number(detail.totalTiles)||Number(manifest?.preparation?.totalTiles)||0,
          error:String(detail.error||'')
        };
        changed=true;
      });
      const activeEnvironment=builderState.environments257.find(environment=>String(environment.id)===String(builderState.activeEnvironmentId257));
      if(activeEnvironment)builderState.environmentActiveBackground255=activeEnvironment.background||null;
    });
    if(changed)saveState();
  }

  window.addEventListener('bbp:environment-tile-preparation-complete',event=>{
    cbv2UpdateEnvironmentTilePreparationState420(event.detail,'ready');
  });
  window.addEventListener('bbp:environment-tile-preparation-error',event=>{
    const manifestId=String(event.detail?.manifestId||'');
    if(manifestId)CBV2_ENVIRONMENT_TILE_RESUME_REQUESTS_420.delete(manifestId);
    cbv2UpdateEnvironmentTilePreparationState420(event.detail,'error');
  });
  window.addEventListener('bbp:environment-tile-preparation-deleted',event=>{
    const manifestId=String(event.detail?.manifestId||'');
    if(manifestId)CBV2_ENVIRONMENT_TILE_RESUME_REQUESTS_420.delete(manifestId);
  });

  /* BBP Core v3.11.23 — one fixed-viewport world renderer.
     Environment imagery and placed people are composed into one viewport-sized
     canvas. The transformed DOM scene now owns interaction geometry only; it no
     longer scales full-resolution image elements through deep camera transforms. */
  const CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423 = Object.freeze({
    overscanResting:160,
    overscanMoving:48,
    restingResolutionRatio:1.08,
    movingResolutionRatio:.56,
    maxResidentTiles:36,
    pixelInspectionThreshold:4,
    levelFadeMs:90,
    maxDeviceScale:2,
    personOverscan:56
  });

  function cbv2EnvironmentWorldGeometry423(environment){
    const width=cbv2EnvironmentPixelWidth359(environment);
    const height=cbv2EnvironmentPixelHeight359(environment);
    const centerX=Number(environment?.x)*CBV2_ENV_WORLD_SCALE_258;
    const centerY=Number(environment?.y)*CBV2_ENV_WORLD_SCALE_258;
    return {left:centerX-width/2,top:centerY-height/2,width,height,centerX,centerY};
  }

  function cbv2PersonVisualDescriptor423(state,personOrId){
    const item=typeof personOrId==='string'
      ? state.environmentPeople329?.find(entry=>String(entry.id)===String(personOrId))
      : personOrId;
    if(!item)return null;
    const environment=state.environments257?.find(entry=>String(entry.id)===String(item.environmentId));
    const skin=state.environmentSkins328?.find(entry=>String(entry.id)===String(item.skinId));
    if(!environment||!skin?.image)return null;
    const environmentGeometry=cbv2EnvironmentWorldGeometry423(environment);
    const boundary=item.boundaryId
      ? environment.boundaries?.find(entry=>String(entry.id)===String(item.boundaryId))
      : null;
    let box;
    let layer=1000;
    if(boundary){
      box={
        left:environmentGeometry.left+environmentGeometry.width*(Number(boundary.x)||0)/100,
        top:environmentGeometry.top+environmentGeometry.height*(Number(boundary.y)||0)/100,
        width:environmentGeometry.width*Math.max(0,Number(boundary.width)||0)/100,
        height:environmentGeometry.height*Math.max(0,Number(boundary.height)||0)/100
      };
      layer=11+(Number(boundary.layer)||0);
    }else{
      const width=environmentGeometry.width*Math.max(0,Number(item.width)||0)/100;
      const height=environmentGeometry.height*Math.max(0,Number(item.height)||0)/100;
      const centerX=environmentGeometry.left+environmentGeometry.width*(Number(item.x)||0)/100;
      const centerY=environmentGeometry.top+environmentGeometry.height*(Number(item.y)||0)/100;
      box={left:centerX-width/2,top:centerY-height/2,width,height};
    }
    const naturalWidth=Math.max(1,Number(skin.naturalWidth)||1);
    const naturalHeight=Math.max(1,Number(skin.naturalHeight)||1);
    const fit=Math.min(box.width/naturalWidth,box.height/naturalHeight);
    const imageWidth=Math.max(.0001,naturalWidth*fit);
    const imageHeight=Math.max(.0001,naturalHeight*fit);
    const imageRect={
      left:box.left+(box.width-imageWidth)/2,
      top:box.top+box.height-imageHeight,
      width:imageWidth,
      height:imageHeight
    };
    return {item,environment,skin,boundary,box,imageRect,layer,naturalWidth,naturalHeight};
  }


  /* BBP Core v3.11.47 — derived World Group asset pipeline.
     Individual Environment records remain authoritative. When two or more
     Environments exist, this manager composes one durable derived image,
     prepares its tile pyramid through the existing repository, and exposes
     only that prepared asset to the overview renderer. Expensive composition
     never runs inside the animation frame. */
  const CBV2_WORLD_GROUP_RUNTIME_427 = window.__bbpWorldGroupRuntime427 ||= {
    status:'idle',
    targetSignature:'',
    activeSignature:'',
    assetId:'',
    manifest:null,
    previewDataUrl:'',
    geometry:null,
    error:'',
    buildPromise:null,
    revision:0,
    retryCount:0,
    retryAt:0,
    provisional:false
  };
  /* Older in-memory runtime objects survive hot reloads. Normalize the new
     lifecycle fields instead of creating a second source of truth. */
  CBV2_WORLD_GROUP_RUNTIME_427.retryCount=Number(CBV2_WORLD_GROUP_RUNTIME_427.retryCount)||0;
  CBV2_WORLD_GROUP_RUNTIME_427.retryAt=Number(CBV2_WORLD_GROUP_RUNTIME_427.retryAt)||0;
  CBV2_WORLD_GROUP_RUNTIME_427.provisional=Boolean(CBV2_WORLD_GROUP_RUNTIME_427.provisional);

  const cbv2WorldGroupHash427=value=>{
    let hash=2166136261;
    const text=String(value||'');
    for(let index=0;index<text.length;index+=1){
      hash^=text.charCodeAt(index);
      hash=Math.imul(hash,16777619);
    }
    return (hash>>>0).toString(36);
  };

  const cbv2WorldGroupSignature427=environments=>{
    const parts=(environments||[]).map(environment=>{
      const background=environment?.background||{};
      const transform=background.transform||{};
      return [
        String(environment?.id||''),
        String(background.tileAssetId420||background.tileManifest419?.id||background.tileManifestId419||''),
        Number(environment?.x)||0,
        Number(environment?.y)||0,
        Number(environment?.width)||0,
        Number(environment?.height)||0,
        Number(transform.x)||0,
        Number(transform.y)||0,
        Number(transform.scale)||1,
        Number(transform.rotation)||0
      ].join(':');
    }).sort();
    return cbv2WorldGroupHash427(parts.join('|'));
  };

  const cbv2DecodeWorldGroupBlob427=async blob=>{
    if(typeof createImageBitmap==='function'){
      const bitmap=await createImageBitmap(blob,{imageOrientation:'from-image'});
      return {image:bitmap,width:bitmap.width,height:bitmap.height,release:()=>bitmap.close?.()};
    }
    const url=URL.createObjectURL(blob);
    const image=new Image();
    image.decoding='async';
    await new Promise((resolve,reject)=>{
      image.addEventListener('load',resolve,{once:true});
      image.addEventListener('error',()=>reject(new Error('Unable to decode a World Group source image.')),{once:true});
      image.src=url;
    });
    return {image,width:image.naturalWidth,height:image.naturalHeight,release:()=>URL.revokeObjectURL(url)};
  };

  const cbv2CanvasBlob427=(canvas,type='image/webp',quality=.94)=>new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Unable to encode the World Group image.')),type,quality);
  });

  const cbv2WorldGroupRect427=environment=>{
    const geometry=cbv2EnvironmentWorldGeometry423(environment);
    const transform=environment?.background?.transform||{};
    const scale=Math.max(.01,Number(transform.scale)||1);
    const rotation=(Number(transform.rotation)||0)*Math.PI/180;
    const centerX=geometry.centerX+(Number(transform.x)||0);
    const centerY=geometry.centerY+(Number(transform.y)||0);
    const width=geometry.width*scale;
    const height=geometry.height*scale;
    const cos=Math.abs(Math.cos(rotation));
    const sin=Math.abs(Math.sin(rotation));
    const boundWidth=width*cos+height*sin;
    const boundHeight=width*sin+height*cos;
    return {
      environment,geometry,centerX,centerY,width,height,rotation,
      left:centerX-boundWidth/2,top:centerY-boundHeight/2,
      right:centerX+boundWidth/2,bottom:centerY+boundHeight/2,
      boundWidth,boundHeight
    };
  };

  const cbv2WorldGroupContacts427=records=>{
    const contacts=[];
    const tolerance=5;
    for(let firstIndex=0;firstIndex<records.length;firstIndex+=1){
      for(let secondIndex=firstIndex+1;secondIndex<records.length;secondIndex+=1){
        const first=records[firstIndex];
        const second=records[secondIndex];
        const verticalOverlap=Math.min(first.bottom,second.bottom)-Math.max(first.top,second.top);
        const horizontalOverlap=Math.min(first.right,second.right)-Math.max(first.left,second.left);
        const firstBeforeSecondX=first.centerX<=second.centerX;
        const negativeX=firstBeforeSecondX?first:second;
        const positiveX=firstBeforeSecondX?second:first;
        const horizontalGap=positiveX.left-negativeX.right;
        if(verticalOverlap>14&&Math.abs(horizontalGap)<=tolerance){
          contacts.push({axis:'vertical',negative:negativeX,positive:positiveX,x:(negativeX.right+positiveX.left)/2,y:Math.max(negativeX.top,positiveX.top),length:verticalOverlap});
          continue;
        }
        const firstBeforeSecondY=first.centerY<=second.centerY;
        const negativeY=firstBeforeSecondY?first:second;
        const positiveY=firstBeforeSecondY?second:first;
        const verticalGap=positiveY.top-negativeY.bottom;
        if(horizontalOverlap>14&&Math.abs(verticalGap)<=tolerance){
          contacts.push({axis:'horizontal',negative:negativeY,positive:positiveY,x:Math.max(negativeY.left,positiveY.left),y:(negativeY.bottom+positiveY.top)/2,length:horizontalOverlap});
        }
      }
    }
    return contacts;
  };

  const cbv2RoundedRectPath427=(context,x,y,width,height,radius)=>{
    const safeRadius=Math.max(0,Math.min(radius,width/2,height/2));
    context.beginPath();
    context.moveTo(x+safeRadius,y);
    context.arcTo(x+width,y,x+width,y+height,safeRadius);
    context.arcTo(x+width,y+height,x,y+height,safeRadius);
    context.arcTo(x,y+height,x,y,safeRadius);
    context.arcTo(x,y,x+width,y,safeRadius);
    context.closePath();
  };

  /* Connected plates retain their rounded identity only on exposed corners.
     Corners beside a joined edge open into the neighbouring Environment so
     the prepared World Group reads as one connected object. */
  const cbv2ConnectedPlatePath427=(context,x,y,width,height,radius,corners={})=>{
    const safeRadius=Math.max(0,Math.min(radius,width/2,height/2));
    const topLeft=corners.topLeft===false?0:safeRadius;
    const topRight=corners.topRight===false?0:safeRadius;
    const bottomRight=corners.bottomRight===false?0:safeRadius;
    const bottomLeft=corners.bottomLeft===false?0:safeRadius;
    context.beginPath();
    context.moveTo(x+topLeft,y);
    context.lineTo(x+width-topRight,y);
    if(topRight)context.quadraticCurveTo(x+width,y,x+width,y+topRight);
    else context.lineTo(x+width,y);
    context.lineTo(x+width,y+height-bottomRight);
    if(bottomRight)context.quadraticCurveTo(x+width,y+height,x+width-bottomRight,y+height);
    else context.lineTo(x+width,y+height);
    context.lineTo(x+bottomLeft,y+height);
    if(bottomLeft)context.quadraticCurveTo(x,y+height,x,y+height-bottomLeft);
    else context.lineTo(x,y+height);
    context.lineTo(x,y+topLeft);
    if(topLeft)context.quadraticCurveTo(x,y,x+topLeft,y);
    else context.lineTo(x,y);
    context.closePath();
  };

  const cbv2AssignWorldGroupConnections427=(records,contacts)=>{
    records.forEach(record=>{
      record.connections={top:false,right:false,bottom:false,left:false};
    });
    contacts.forEach(contact=>{
      if(contact.axis==='vertical'){
        contact.negative.connections.right=true;
        contact.positive.connections.left=true;
      }else{
        contact.negative.connections.bottom=true;
        contact.positive.connections.top=true;
      }
    });
  };

  const cbv2DrawWorldGroupContactBridge427=(context,contact,worldBounds,buildScale)=>{
    const bridgeWorld=Math.max(12,Math.min(34,contact.length*.08));
    const bridgePixels=Math.max(8,Math.round(bridgeWorld*buildScale));
    context.save();
    context.fillStyle='rgba(255,255,255,1)';
    if(contact.axis==='vertical'){
      const x=(contact.x-worldBounds.left)*buildScale-bridgePixels/2;
      const y=(contact.y-worldBounds.top)*buildScale;
      context.fillRect(x,y,bridgePixels,Math.max(1,contact.length*buildScale));
    }else{
      const x=(contact.x-worldBounds.left)*buildScale;
      const y=(contact.y-worldBounds.top)*buildScale-bridgePixels/2;
      context.fillRect(x,y,Math.max(1,contact.length*buildScale),bridgePixels);
    }
    context.restore();
  };

  const cbv2DrawWorldGroupContact427=(target,contact,worldBounds,buildScale)=>{
    const isVertical=contact.axis==='vertical';
    const crossWorld=Math.max(34,Math.min(82,(isVertical?Math.min(contact.negative.width,contact.positive.width):Math.min(contact.negative.height,contact.positive.height))*.075));
    const crossPixels=Math.max(28,Math.round(crossWorld*buildScale));
    const lengthPixels=Math.max(24,Math.round(contact.length*buildScale));
    const layerWidth=isVertical?crossPixels:lengthPixels;
    const layerHeight=isVertical?lengthPixels:crossPixels;
    const combined=document.createElement('canvas');
    combined.width=layerWidth;
    combined.height=layerHeight;
    const combinedContext=combined.getContext('2d',{alpha:true,desynchronized:true});
    if(!combinedContext)return;
    combinedContext.imageSmoothingEnabled=true;
    combinedContext.imageSmoothingQuality='high';

    const buildLayer=(record,isNegative)=>{
      const image=record.decoded.image;
      const canvas=document.createElement('canvas');
      canvas.width=layerWidth;
      canvas.height=layerHeight;
      const context=canvas.getContext('2d',{alpha:true,desynchronized:true});
      if(!context)return null;
      const stripFraction=Math.max(.08,Math.min(.24,crossWorld/(isVertical?record.width:record.height)));
      const overlapStart=isVertical?contact.y:contact.x;
      const recordStart=isVertical?record.top:record.left;
      const recordLength=isVertical?record.boundHeight:record.boundWidth;
      const normalizedStart=Math.max(0,Math.min(1,(overlapStart-recordStart)/Math.max(1,recordLength)));
      const normalizedLength=Math.max(.001,Math.min(1-normalizedStart,contact.length/Math.max(1,recordLength)));
      if(isVertical){
        const sx=isNegative?image.width*(1-stripFraction):0;
        const sy=image.height*normalizedStart;
        const sw=Math.max(1,image.width*stripFraction);
        const sh=Math.max(1,image.height*normalizedLength);
        context.drawImage(image,sx,sy,sw,sh,0,0,layerWidth,layerHeight);
      }else{
        const sx=image.width*normalizedStart;
        const sy=isNegative?image.height*(1-stripFraction):0;
        const sw=Math.max(1,image.width*normalizedLength);
        const sh=Math.max(1,image.height*stripFraction);
        context.drawImage(image,sx,sy,sw,sh,0,0,layerWidth,layerHeight);
      }
      const blurred=document.createElement('canvas');
      blurred.width=layerWidth;
      blurred.height=layerHeight;
      const blurContext=blurred.getContext('2d',{alpha:true,desynchronized:true});
      if(!blurContext)return null;
      blurContext.filter=`blur(${Math.max(8,Math.round(crossPixels*.18))}px) saturate(.99) brightness(.99)`;
      blurContext.drawImage(canvas,0,0);
      blurContext.globalCompositeOperation='destination-in';
      const fade=isVertical?blurContext.createLinearGradient(0,0,layerWidth,0):blurContext.createLinearGradient(0,0,0,layerHeight);
      if(isNegative){
        fade.addColorStop(0,'rgba(0,0,0,.92)');
        fade.addColorStop(.42,'rgba(0,0,0,.82)');
        fade.addColorStop(1,'rgba(0,0,0,0)');
      }else{
        fade.addColorStop(0,'rgba(0,0,0,0)');
        fade.addColorStop(.58,'rgba(0,0,0,.82)');
        fade.addColorStop(1,'rgba(0,0,0,.92)');
      }
      blurContext.fillStyle=fade;
      blurContext.fillRect(0,0,layerWidth,layerHeight);
      return blurred;
    };

    const negativeLayer=buildLayer(contact.negative,true);
    const positiveLayer=buildLayer(contact.positive,false);
    if(!negativeLayer||!positiveLayer)return;
    /* Normal alpha compositing preserves the source colours. Additive
       blending previously produced the pale solid stripe visible on desktop. */
    combinedContext.globalCompositeOperation='source-over';
    combinedContext.globalAlpha=.96;
    combinedContext.drawImage(negativeLayer,0,0);
    combinedContext.globalAlpha=.96;
    combinedContext.drawImage(positiveLayer,0,0);
    combinedContext.globalAlpha=1;

    const cloudy=document.createElement('canvas');
    cloudy.width=layerWidth;
    cloudy.height=layerHeight;
    const cloudyContext=cloudy.getContext('2d',{alpha:true,desynchronized:true});
    if(!cloudyContext)return;
    cloudyContext.filter=`blur(${Math.max(5,Math.round(crossPixels*.08))}px)`;
    cloudyContext.drawImage(combined,0,0);
    cloudyContext.globalCompositeOperation='destination-in';
    const sideFade=isVertical?cloudyContext.createLinearGradient(0,0,layerWidth,0):cloudyContext.createLinearGradient(0,0,0,layerHeight);
    sideFade.addColorStop(0,'rgba(0,0,0,0)');
    sideFade.addColorStop(.16,'rgba(0,0,0,.88)');
    sideFade.addColorStop(.84,'rgba(0,0,0,.88)');
    sideFade.addColorStop(1,'rgba(0,0,0,0)');
    cloudyContext.fillStyle=sideFade;
    cloudyContext.fillRect(0,0,layerWidth,layerHeight);
    const endFade=isVertical?cloudyContext.createLinearGradient(0,0,0,layerHeight):cloudyContext.createLinearGradient(0,0,layerWidth,0);
    endFade.addColorStop(0,'rgba(0,0,0,0)');
    endFade.addColorStop(.05,'rgba(0,0,0,1)');
    endFade.addColorStop(.95,'rgba(0,0,0,1)');
    endFade.addColorStop(1,'rgba(0,0,0,0)');
    cloudyContext.fillStyle=endFade;
    cloudyContext.fillRect(0,0,layerWidth,layerHeight);

    const destinationX=(contact.x-worldBounds.left)*buildScale-(isVertical?layerWidth/2:0);
    const destinationY=(contact.y-worldBounds.top)*buildScale-(isVertical?0:layerHeight/2);
    target.save();
    target.globalCompositeOperation='source-over';
    target.drawImage(cloudy,destinationX,destinationY);
    target.restore();
  };

  const cbv2WaitForWorldGroupFirstLevel427=async(preparation,assetId,manifest)=>{
    if((manifest?.preparation?.completedLevels||[]).length||manifest?.preparation?.status==='ready')return manifest;
    return new Promise((resolve,reject)=>{
      let settled=false;
      let pollTimer=0;
      let timeoutTimer=0;
      const cleanup=()=>{
        window.removeEventListener('bbp:environment-tile-level-ready',onLevel);
        window.removeEventListener('bbp:environment-tile-preparation-complete',onComplete);
        window.removeEventListener('bbp:environment-tile-preparation-error',onError);
        if(pollTimer)clearInterval(pollTimer);
        if(timeoutTimer)clearTimeout(timeoutTimer);
      };
      const finish=value=>{if(settled)return;settled=true;cleanup();resolve(value||manifest);};
      const fail=error=>{if(settled)return;settled=true;cleanup();reject(error instanceof Error?error:new Error(String(error||'World Group tile preparation failed.')));};
      const eventMatches=event=>String(event.detail?.manifestId||'')===String(assetId);
      const onLevel=event=>{
        if(!eventMatches(event))return;
        preparation.restore(assetId).then(restored=>finish(restored?.manifest||manifest)).catch(()=>finish(manifest));
      };
      const onComplete=event=>{
        if(!eventMatches(event))return;
        preparation.restore(assetId).then(restored=>finish(restored?.manifest||manifest)).catch(()=>finish(manifest));
      };
      const onError=event=>{
        if(!eventMatches(event))return;
        fail(new Error(String(event.detail?.error||'World Group tile preparation failed.')));
      };
      const inspect=()=>preparation.restore(assetId).then(restored=>{
        const current=restored?.manifest;
        if((current?.preparation?.completedLevels||[]).length||current?.preparation?.status==='ready')finish(current);
        else if(current?.preparation?.status==='error')fail(new Error(String(current?.preparation?.error||'World Group tile preparation failed.')));
      }).catch(()=>{});
      window.addEventListener('bbp:environment-tile-level-ready',onLevel);
      window.addEventListener('bbp:environment-tile-preparation-complete',onComplete);
      window.addEventListener('bbp:environment-tile-preparation-error',onError);
      pollTimer=setInterval(inspect,300);
      timeoutTimer=setTimeout(()=>fail(new Error('World Group tile preparation timed out.')),24000);
      inspect();
    });
  };

  const cbv2BuildWorldGroupAsset427=async(state,signature,onPrepared)=>{
    const preparation=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
    if(!preparation?.active||typeof preparation.prepareFile!=='function'||typeof preparation.getSourceBlob!=='function'){
      throw new Error('World Group tile preparation is unavailable.');
    }
    const environments=(state.environments257||[]).filter(environment=>environment?.background?.type==='image');
    if(environments.length<2)return null;
    const records=environments.map(cbv2WorldGroupRect427);
    const decoded=[];
    try{
      for(const record of records){
        const assetId=String(record.environment.background.tileAssetId420||record.environment.background.tileManifest419?.id||record.environment.background.tileManifestId419||'');
        if(!assetId)throw new Error('An Environment is missing its durable source asset.');
        const blob=await preparation.getSourceBlob(assetId);
        if(!blob)throw new Error('An Environment source image could not be restored.');
        record.decoded=await cbv2DecodeWorldGroupBlob427(blob);
        decoded.push(record.decoded);
      }
      const contentLeft=Math.min(...records.map(record=>record.left));
      const contentTop=Math.min(...records.map(record=>record.top));
      const contentRight=Math.max(...records.map(record=>record.right));
      const contentBottom=Math.max(...records.map(record=>record.bottom));
      const contentWidth=Math.max(1,contentRight-contentLeft);
      const contentHeight=Math.max(1,contentBottom-contentTop);
      const paddingWorld=Math.max(36,Math.min(90,Math.min(contentWidth,contentHeight)*.045));
      const worldBounds={left:contentLeft-paddingWorld,top:contentTop-paddingWorld,right:contentRight+paddingWorld,bottom:contentBottom+paddingWorld};
      worldBounds.width=worldBounds.right-worldBounds.left;
      worldBounds.height=worldBounds.bottom-worldBounds.top;
      worldBounds.centerX=(worldBounds.left+worldBounds.right)/2;
      worldBounds.centerY=(worldBounds.top+worldBounds.bottom)/2;
      const maxDimension=4096;
      const maxArea=12_000_000;
      const buildScale=Math.max(.35,Math.min(2,maxDimension/worldBounds.width,maxDimension/worldBounds.height,Math.sqrt(maxArea/(worldBounds.width*worldBounds.height))));
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(worldBounds.width*buildScale));
      canvas.height=Math.max(1,Math.round(worldBounds.height*buildScale));
      const context=canvas.getContext('2d',{alpha:true,desynchronized:true});
      if(!context)throw new Error('Unable to create the World Group composition surface.');
      context.imageSmoothingEnabled=true;
      context.imageSmoothingQuality='high';

      for(const record of records){
        const destinationX=(record.centerX-worldBounds.left)*buildScale;
        const destinationY=(record.centerY-worldBounds.top)*buildScale;
        context.save();
        context.translate(destinationX,destinationY);
        context.rotate(record.rotation);
        context.drawImage(record.decoded.image,-record.width*buildScale/2,-record.height*buildScale/2,record.width*buildScale,record.height*buildScale);
        context.restore();
      }

      const contacts=cbv2WorldGroupContacts427(records);
      cbv2AssignWorldGroupConnections427(records,contacts);
      contacts.forEach(contact=>cbv2DrawWorldGroupContact427(context,contact,worldBounds,buildScale));

      /* One connection-aware alpha mask owns the complete World Group.
         Exposed corners stay rounded; joined sides are opened and bridged. */
      const unionMask=document.createElement('canvas');
      unionMask.width=canvas.width;
      unionMask.height=canvas.height;
      const unionContext=unionMask.getContext('2d',{alpha:true,desynchronized:true});
      if(!unionContext)throw new Error('Unable to create the World Group silhouette mask.');
      unionContext.fillStyle='rgba(255,255,255,1)';
      for(const record of records){
        const destinationX=(record.centerX-worldBounds.left)*buildScale;
        const destinationY=(record.centerY-worldBounds.top)*buildScale;
        unionContext.save();
        unionContext.translate(destinationX,destinationY);
        unionContext.rotate(record.rotation);
        const connections=record.connections||{};
        cbv2ConnectedPlatePath427(
          unionContext,
          -record.width*buildScale/2,
          -record.height*buildScale/2,
          record.width*buildScale,
          record.height*buildScale,
          Math.max(8,28*buildScale),
          {
            topLeft:!connections.top&&!connections.left,
            topRight:!connections.top&&!connections.right,
            bottomRight:!connections.bottom&&!connections.right,
            bottomLeft:!connections.bottom&&!connections.left
          }
        );
        unionContext.fill();
        unionContext.restore();
      }
      contacts.forEach(contact=>cbv2DrawWorldGroupContactBridge427(unionContext,contact,worldBounds,buildScale));
      const featherMask=document.createElement('canvas');
      featherMask.width=canvas.width;
      featherMask.height=canvas.height;
      const featherContext=featherMask.getContext('2d',{alpha:true,desynchronized:true});
      if(!featherContext)throw new Error('Unable to feather the World Group silhouette.');
      featherContext.filter=`blur(${Math.max(8,Math.round(18*buildScale))}px)`;
      featherContext.drawImage(unionMask,0,0);
      context.globalCompositeOperation='destination-in';
      context.drawImage(featherMask,0,0);
      context.globalCompositeOperation='source-over';

      let blob;
      try{blob=await cbv2CanvasBlob427(canvas,'image/webp',.95);}
      catch{blob=await cbv2CanvasBlob427(canvas,'image/png');}
      const assetId=`world-group-${signature}`;
      const prepared=await preparation.prepareFile(blob,{id:assetId,sourceName:'Project World Group'});
      const geometry={left:worldBounds.left,top:worldBounds.top,width:worldBounds.width,height:worldBounds.height,centerX:worldBounds.centerX,centerY:worldBounds.centerY};
      const provisional={
        signature,assetId,manifest:prepared.manifest,previewDataUrl:String(prepared.manifest?.preview||prepared.previewDataUrl||''),geometry
      };
      /* Publish the generated preview before waiting for tile durability. This
         gives slow desktop builds one lightweight World Group surface instead
         of keeping every individual tile renderer alive in parallel. */
      onPrepared?.(provisional);
      const readyManifest=await cbv2WaitForWorldGroupFirstLevel427(preparation,assetId,prepared.manifest);
      return {
        signature,assetId,manifest:readyManifest,previewDataUrl:String(readyManifest?.preview||provisional.previewDataUrl||''),geometry
      };
    }finally{
      decoded.forEach(record=>record.release?.());
    }
  };

  function cbv2EnsureWorldGroupAsset427(state){
    const environments=(state.environments257||[]).filter(environment=>environment?.background?.type==='image');
    if(environments.length<2){
      const obsoleteAssetId=String(CBV2_WORLD_GROUP_RUNTIME_427.assetId||'');
      CBV2_WORLD_GROUP_RUNTIME_427.status='idle';
      CBV2_WORLD_GROUP_RUNTIME_427.targetSignature='';
      CBV2_WORLD_GROUP_RUNTIME_427.activeSignature='';
      CBV2_WORLD_GROUP_RUNTIME_427.assetId='';
      CBV2_WORLD_GROUP_RUNTIME_427.manifest=null;
      CBV2_WORLD_GROUP_RUNTIME_427.previewDataUrl='';
      CBV2_WORLD_GROUP_RUNTIME_427.geometry=null;
      CBV2_WORLD_GROUP_RUNTIME_427.error='';
      CBV2_WORLD_GROUP_RUNTIME_427.retryCount=0;
      CBV2_WORLD_GROUP_RUNTIME_427.retryAt=0;
      CBV2_WORLD_GROUP_RUNTIME_427.provisional=false;
      if(obsoleteAssetId){
        const preparation=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
        preparation?.deleteManifest?.(obsoleteAssetId).catch(()=>{});
      }
      return CBV2_WORLD_GROUP_RUNTIME_427;
    }
    const runtime=CBV2_WORLD_GROUP_RUNTIME_427;
    const signature=cbv2WorldGroupSignature427(environments);
    if(runtime.activeSignature===signature&&runtime.manifest){
      runtime.status='ready';
      runtime.provisional=false;
      runtime.retryCount=0;
      runtime.retryAt=0;
      return runtime;
    }
    if(runtime.status==='building'&&runtime.targetSignature===signature)return runtime;
    if(runtime.status==='error'&&runtime.targetSignature===signature&&Date.now()<runtime.retryAt)return runtime;

    runtime.status='building';
    runtime.targetSignature=signature;
    runtime.error='';
    runtime.revision+=1;
    const revision=runtime.revision;
    const publishPrepared=result=>{
      if(revision!==runtime.revision||!result||result.signature!==runtime.targetSignature)return;
      /* Keep an older ready revision until the new preview exists. Once this
         provisional surface is published, the renderer has exactly one visual
         World Group and can release all individual tile records. */
      runtime.assetId=result.assetId;
      runtime.manifest=result.manifest;
      runtime.previewDataUrl=result.previewDataUrl;
      runtime.geometry=result.geometry;
      runtime.provisional=true;
      renderCharacterBuilder31();
    };
    runtime.buildPromise=cbv2BuildWorldGroupAsset427(state,signature,publishPrepared)
      .then(result=>{
        if(revision!==runtime.revision||!result)return;
        runtime.activeSignature=result.signature;
        runtime.assetId=result.assetId;
        runtime.manifest=result.manifest;
        runtime.previewDataUrl=result.previewDataUrl;
        runtime.geometry=result.geometry;
        runtime.status='ready';
        runtime.error='';
        runtime.provisional=false;
        runtime.retryCount=0;
        runtime.retryAt=0;
        renderCharacterBuilder31();
      })
      .catch(error=>{
        if(revision!==runtime.revision)return;
        console.error('World Group rebuild failed.',error);
        runtime.status='error';
        runtime.error=String(error?.message||error||'Unable to prepare the world.');
        runtime.retryCount=Math.min(6,(Number(runtime.retryCount)||0)+1);
        const retryDelay=Math.min(12000,900*(2**Math.max(0,runtime.retryCount-1)));
        runtime.retryAt=Date.now()+retryDelay;
        renderCharacterBuilder31();
        setTimeout(()=>{
          if(revision!==runtime.revision||runtime.status!=='error'||runtime.targetSignature!==signature)return;
          renderCharacterBuilder31();
        },retryDelay+30);
      });
    return runtime;
  }

  const cbv2WorldGroupLoadingMarkup427=runtime=>{
    if(!['building','error'].includes(runtime?.status))return '';
    const label=runtime.status==='error'?'Retrying world':'Preparing world';
    const letters=[...label].map((letter,index)=>`<span style="--letter-index-427:${index}">${letter===' '?'&nbsp;':escapeHTML(letter)}</span>`).join('');
    return `<div class="cbv2-world-group-loading-427" aria-live="polite" aria-busy="true"><div class="cbv2-world-group-loading-text-427" aria-label="${escapeAttr(label)}">${letters}</div></div>`;
  };

  function cbv2BindEnvironmentWorldRenderer423({overlay,canvas,scene,state,camera,getViewport}){
    const viewportCanvas=overlay.querySelector('#cbv2EnvironmentWorldViewport423');
    const renderHost=viewportCanvas?.closest?.('.cbv2-screen')||overlay;
    const context=viewportCanvas?.getContext?.('2d',{alpha:true,desynchronized:true});
    if(!viewportCanvas||!context)return null;

    const environmentStates=[];
    const tileCache=new Map();
    const visualImageCache=new Map();
    let renderFrame=0;
    let moving=false;
    let usageClock=0;
    let destroyed=false;
    let canvasWidth=0;
    let canvasHeight=0;
    let canvasScale=1;
    let lastFrameDuration=0;
    let peakFrameDuration=0;
    let totalFrameDuration=0;
    let renderedFrameCount=0;
    /* v3.11.49 diagnostics only. These counters observe the existing renderer;
       they do not influence scheduling, quality, tile selection, or drawing. */
    let debugScheduleCount423=0;
    let debugUpdateCount423=0;
    let debugLastUpdateAt423=0;
    let debugFrameIntervals423=[];
    let debugLastFrame423={tilesDrawn:0,previewDraws:0,requiredTiles:0,tileRequests:0,shadowPasses:0,seamCount:0,effects:true};
    let debugCurrentFrame423=null;
    let preparedTileReadyListener420=null;
    let naturalSizeRenderFrame423=0;
    let focusBackdropActive423=Boolean(state.environmentPersonFocused400);
    let focusBackdropDirty423=focusBackdropActive423;
    const focusSourceCanvas423=document.createElement('canvas');
    const focusBackdropCanvas423=document.createElement('canvas');

    const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
    const viewportSize=()=>{
      const viewport=typeof getViewport==='function'?getViewport():null;
      return {
        width:Math.max(1,Number(viewport?.width)||canvas.clientWidth||1),
        height:Math.max(1,Number(viewport?.height)||canvas.clientHeight||1)
      };
    };

    const syncCanvasSize=viewport=>{
      const nextScale=Math.min(CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.maxDeviceScale,Math.max(1,window.devicePixelRatio||1));
      const nextWidth=Math.max(1,Math.round(viewport.width*nextScale));
      const nextHeight=Math.max(1,Math.round(viewport.height*nextScale));
      if(canvasWidth===nextWidth&&canvasHeight===nextHeight&&canvasScale===nextScale)return false;
      canvasWidth=nextWidth;
      canvasHeight=nextHeight;
      canvasScale=nextScale;
      viewportCanvas.width=nextWidth;
      viewportCanvas.height=nextHeight;
      viewportCanvas.style.width=`${viewport.width}px`;
      viewportCanvas.style.height=`${viewport.height}px`;
      focusSourceCanvas423.width=nextWidth;
      focusSourceCanvas423.height=nextHeight;
      focusBackdropCanvas423.width=nextWidth;
      focusBackdropCanvas423.height=nextHeight;
      if(focusBackdropActive423)focusBackdropDirty423=true;
      return true;
    };

    const scheduleNaturalSizeRender423=()=>{
      if(naturalSizeRenderFrame423||destroyed)return;
      naturalSizeRenderFrame423=requestAnimationFrame(()=>{
        naturalSizeRenderFrame423=0;
        if(!destroyed)renderCharacterBuilder31();
      });
    };

    const syncEnvironmentNaturalSize423=(environment,manifest,image)=>{
      const background=environment?.background;
      if(!background||background.type!=='image')return;
      const sourceWidth=Math.max(1,Number(manifest?.naturalWidth)||Number(image?.naturalWidth)||0);
      const sourceHeight=Math.max(1,Number(manifest?.naturalHeight)||Number(image?.naturalHeight)||0);
      if(!sourceWidth||!sourceHeight)return;
      const ratio=Math.max(.08,Math.min(12,sourceWidth/sourceHeight));
      if(Number(background.naturalWidth)===sourceWidth&&Number(background.naturalHeight)===sourceHeight&&Math.abs((Number(background.aspectRatio)||0)-ratio)<=.001)return;
      background.naturalWidth=sourceWidth;
      background.naturalHeight=sourceHeight;
      background.aspectRatio=ratio;
      environment.height=Math.max(4,Math.min(90,environment.width/ratio));
      touchProject();
      scheduleNaturalSizeRender423();
    };

    const acquireVisualImage423=(source,onReady)=>{
      const key=String(source||'');
      if(!key)return null;
      let record=visualImageCache.get(key);
      if(record){
        record.lastUsed=++usageClock;
        if(record.state==='ready')onReady?.(record.image);
        else if(onReady)record.readyCallbacks.add(onReady);
        return record;
      }
      const image=new Image();
      image.decoding='async';
      record={key,image,state:'loading',lastUsed:++usageClock,released:false,onLoad:null,onError:null,readyCallbacks:new Set(onReady?[onReady]:[])};
      record.onLoad=async()=>{
        try{if(typeof image.decode==='function')await image.decode();}catch{}
        if(record.released)return;
        record.state='ready';
        if(focusBackdropActive423)focusBackdropDirty423=true;
        const callbacks=[...record.readyCallbacks];
        record.readyCallbacks.clear();
        callbacks.forEach(callback=>callback(image));
        schedule();
      };
      record.onError=()=>{
        if(record.released)return;
        record.state='error';
        record.readyCallbacks.clear();
        schedule();
      };
      image.addEventListener('load',record.onLoad);
      image.addEventListener('error',record.onError);
      image.src=key;
      visualImageCache.set(key,record);
      return record;
    };

    const releaseVisualImage423=record=>{
      if(!record||record.released)return;
      record.released=true;
      record.image.removeEventListener('load',record.onLoad);
      record.image.removeEventListener('error',record.onError);
      record.readyCallbacks.clear();
      record.image.src='';
    };

    const imageTransform=surfaceState=>{
      const transform=surfaceState.environment.background?.transform||{};
      return {
        x:Number(transform.x)||0,
        y:Number(transform.y)||0,
        scale:Math.max(.01,Number(transform.scale)||1),
        rotation:(Number(transform.rotation)||0)*Math.PI/180
      };
    };

    const worldGeometry=surfaceState=>surfaceState.worldGroupGeometry||cbv2EnvironmentWorldGeometry423(surfaceState.environment);

    const sourceView=surfaceState=>{
      const viewport=viewportSize();
      const overscan=moving?CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.overscanMoving:CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.overscanResting;
      const geometry=worldGeometry(surfaceState);
      const transform=imageTransform(surfaceState);
      const cameraScale=Math.max(.000001,Number(camera.scale)||1);
      const cos=Math.cos(transform.rotation);
      const sin=Math.sin(transform.rotation);
      const imageCenterX=geometry.centerX+transform.x;
      const imageCenterY=geometry.centerY+transform.y;
      const corners=[
        [-overscan,-overscan],
        [viewport.width+overscan,-overscan],
        [viewport.width+overscan,viewport.height+overscan],
        [-overscan,viewport.height+overscan]
      ];
      let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
      for(const [screenX,screenY] of corners){
        const worldX=(screenX-camera.x)/cameraScale;
        const worldY=(screenY-camera.y)/cameraScale;
        const dx=worldX-imageCenterX;
        const dy=worldY-imageCenterY;
        const localX=(dx*cos+dy*sin)/transform.scale+geometry.width/2;
        const localY=(-dx*sin+dy*cos)/transform.scale+geometry.height/2;
        left=Math.min(left,localX/geometry.width);
        top=Math.min(top,localY/geometry.height);
        right=Math.max(right,localX/geometry.width);
        bottom=Math.max(bottom,localY/geometry.height);
      }
      if(right<=0||left>=1||bottom<=0||top>=1)return null;
      return {
        left:clamp(left,0,1),
        top:clamp(top,0,1),
        right:clamp(right,0,1),
        bottom:clamp(bottom,0,1),
        geometry,
        transform,
        viewport
      };
    };

    const screenExtent=sourceViewRecord=>{
      const {geometry,transform}=sourceViewRecord;
      const cameraScale=Math.max(.000001,Number(camera.scale)||1);
      const width=geometry.width*transform.scale*cameraScale;
      const height=geometry.height*transform.scale*cameraScale;
      const cos=Math.abs(Math.cos(transform.rotation));
      const sin=Math.abs(Math.sin(transform.rotation));
      return {width:width*cos+height*sin,height:width*sin+height*cos};
    };

    const chooseLevel=(surfaceState,sourceViewRecord)=>{
      if(!surfaceState.manifest)return null;
      const extent=screenExtent(sourceViewRecord);
      const targetPixels=Math.max(extent.width,extent.height)*canvasScale*(moving?CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.movingResolutionRatio:CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.restingResolutionRatio);
      let desired=surfaceState.manifest.levels.length-1;
      for(let index=0;index<surfaceState.manifest.levels.length;index+=1){
        const level=surfaceState.manifest.levels[index];
        if(Math.max(level.width,level.height)>=targetPixels){desired=index;break;}
      }
      /* BBP Core v3.11.50 — preserve the currently displayed tile level
         throughout camera motion. The previous policy swapped to a lower
         movement level and then re-requested the resting level on pointerup,
         which looked like the Environment reloaded. A ready surface is now
         stable while moving; refinement only upgrades in place after rest. */
      if(moving&&Number.isInteger(surfaceState.currentLevel))return surfaceState.currentLevel;
      return clamp(desired,0,surfaceState.manifest.levels.length-1);
    };

    const tileGeometry=(manifest,level,row,col)=>{
      const x0=Math.max(0,col*manifest.tileSize-manifest.overlap);
      const y0=Math.max(0,row*manifest.tileSize-manifest.overlap);
      const x1=Math.min(level.width,(col+1)*manifest.tileSize+manifest.overlap);
      const y1=Math.min(level.height,(row+1)*manifest.tileSize+manifest.overlap);
      return {x:x0,y:y0,width:Math.max(1,x1-x0),height:Math.max(1,y1-y0)};
    };

    const requiredTiles=(surfaceState,level,sourceViewRecord)=>{
      const sourceLeft=sourceViewRecord.left*level.width;
      const sourceTop=sourceViewRecord.top*level.height;
      const sourceRight=sourceViewRecord.right*level.width;
      const sourceBottom=sourceViewRecord.bottom*level.height;
      const firstCol=clamp(Math.floor(sourceLeft/surfaceState.manifest.tileSize),0,level.cols-1);
      const lastCol=clamp(Math.floor(Math.max(0,sourceRight-1)/surfaceState.manifest.tileSize),0,level.cols-1);
      const firstRow=clamp(Math.floor(sourceTop/surfaceState.manifest.tileSize),0,level.rows-1);
      const lastRow=clamp(Math.floor(Math.max(0,sourceBottom-1)/surfaceState.manifest.tileSize),0,level.rows-1);
      const centerCol=(firstCol+lastCol)/2;
      const centerRow=(firstRow+lastRow)/2;
      const coordinates=[];
      for(let row=firstRow;row<=lastRow;row+=1){
        for(let col=firstCol;col<=lastCol;col+=1){
          coordinates.push({row,col,distance:Math.hypot(col-centerCol,row-centerRow)});
        }
      }
      coordinates.sort((a,b)=>a.distance-b.distance);
      return coordinates;
    };

    const tileKey=(surfaceState,levelIndex,row,col)=>`${surfaceState.manifest.id||surfaceState.environmentId}:${levelIndex}:${row}:${col}`;
    const tileAssetProvider420=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
    const usesPreparedTileStorage420=surfaceState=>surfaceState.manifest?.storage?.type==='indexeddb';

    const attachTileSource420=(record,source,objectUrl='')=>{
      if(record.released){if(objectUrl)URL.revokeObjectURL(objectUrl);return;}
      if(record.objectUrl)URL.revokeObjectURL(record.objectUrl);
      record.objectUrl=objectUrl;
      record.state='loading';
      record.image.src=source;
    };

    const requestPreparedTile420=(surfaceState,record)=>{
      if(record.released||record.assetRequest||!tileAssetProvider420?.active)return;
      if(debugCurrentFrame423)debugCurrentFrame423.tileRequests+=1;
      record.state='loading';
      record.assetRequest=tileAssetProvider420.getTileBlob(surfaceState.manifest.id,record.levelIndex,record.row,record.col)
        .then(blob=>{
          record.assetRequest=null;
          if(record.released)return;
          if(!blob){record.state='pending';return;}
          const objectUrl=URL.createObjectURL(blob);
          attachTileSource420(record,objectUrl,objectUrl);
        })
        .catch(()=>{
          record.assetRequest=null;
          if(record.released)return;
          record.state='pending';
        });
    };

    const ensureTile=(surfaceState,levelIndex,row,col)=>{
      const key=tileKey(surfaceState,levelIndex,row,col);
      const existing=tileCache.get(key);
      if(existing){
        existing.needed=true;
        existing.lastUsed=++usageClock;
        return existing;
      }
      const level=surfaceState.manifest.levels[levelIndex];
      const image=new Image();
      image.decoding='async';
      const record={key,image,state:'loading',needed:true,lastUsed:++usageClock,levelIndex,row,col,released:false,onLoad:null,onError:null,assetRequest:null,objectUrl:''};
      record.onLoad=async()=>{
        try{if(typeof image.decode==='function')await image.decode();}catch{}
        if(record.released)return;
        record.state='ready';
        if(focusBackdropActive423)focusBackdropDirty423=true;
        schedule();
      };
      record.onError=()=>{
        if(record.released)return;
        record.state=usesPreparedTileStorage420(surfaceState)?'pending':'error';
        schedule();
      };
      image.addEventListener('load',record.onLoad);
      image.addEventListener('error',record.onError);
      tileCache.set(key,record);
      if(usesPreparedTileStorage420(surfaceState))requestPreparedTile420(surfaceState,record);
      else{
        const extension=String(level.extension||'jpg').replace(/^\./,'');
        attachTileSource420(record,`${String(level.path).replace(/\/$/,'')}/${row}_${col}.${extension}`);
      }
      return record;
    };

    const tilesForView=(surfaceState,levelIndex,sourceViewRecord,{load=true}={})=>{
      if(!surfaceState.manifest||!Number.isInteger(levelIndex))return [];
      const level=surfaceState.manifest.levels[levelIndex];
      const coordinates=requiredTiles(surfaceState,level,sourceViewRecord);
      if(debugCurrentFrame423)debugCurrentFrame423.requiredTiles+=coordinates.length;
      return coordinates.map(({row,col})=>{
        const key=tileKey(surfaceState,levelIndex,row,col);
        const record=load?ensureTile(surfaceState,levelIndex,row,col):tileCache.get(key);
        if(record){record.needed=true;record.lastUsed=++usageClock;}
        return {row,col,record};
      });
    };

    const roundedRectPath=(ctx,x,y,width,height,radius)=>{
      const r=Math.max(0,Math.min(radius,width/2,height/2));
      ctx.beginPath();
      ctx.moveTo(x+r,y);
      ctx.arcTo(x+width,y,x+width,y+height,r);
      ctx.arcTo(x+width,y+height,x,y+height,r);
      ctx.arcTo(x,y+height,x,y,r);
      ctx.arcTo(x,y,x+width,y,r);
      ctx.closePath();
    };

    const drawLevel=(ctx,surfaceState,levelIndex,sourceViewRecord,width,height,alpha,{load=true}={})=>{
      if(!Number.isInteger(levelIndex)||alpha<=0)return;
      const level=surfaceState.manifest.levels[levelIndex];
      const tiles=tilesForView(surfaceState,levelIndex,sourceViewRecord,{load});
      const visibleLeft=sourceViewRecord.left*level.width;
      const visibleTop=sourceViewRecord.top*level.height;
      const visibleRight=sourceViewRecord.right*level.width;
      const visibleBottom=sourceViewRecord.bottom*level.height;
      ctx.globalAlpha=alpha;
      for(const {row,col,record} of tiles){
        if(record?.state!=='ready'||!record.image.naturalWidth)continue;
        const geometry=tileGeometry(surfaceState.manifest,level,row,col);
        const sourceLeft=Math.max(geometry.x,visibleLeft);
        const sourceTop=Math.max(geometry.y,visibleTop);
        const sourceRight=Math.min(geometry.x+geometry.width,visibleRight);
        const sourceBottom=Math.min(geometry.y+geometry.height,visibleBottom);
        if(sourceRight<=sourceLeft||sourceBottom<=sourceTop)continue;
        const sourceX=(sourceLeft-geometry.x)/geometry.width*record.image.naturalWidth;
        const sourceY=(sourceTop-geometry.y)/geometry.height*record.image.naturalHeight;
        const sourceWidth=(sourceRight-sourceLeft)/geometry.width*record.image.naturalWidth;
        const sourceHeight=(sourceBottom-sourceTop)/geometry.height*record.image.naturalHeight;
        const x=-width/2+sourceLeft/level.width*width;
        const y=-height/2+sourceTop/level.height*height;
        const tileWidth=(sourceRight-sourceLeft)/level.width*width;
        const tileHeight=(sourceBottom-sourceTop)/level.height*height;
        if(debugCurrentFrame423)debugCurrentFrame423.tilesDrawn+=1;
        ctx.drawImage(record.image,sourceX,sourceY,sourceWidth,sourceHeight,x,y,tileWidth,tileHeight);
      }
      ctx.globalAlpha=1;
    };

    const drawPreview=(ctx,surfaceState,sourceViewRecord,width,height)=>{
      if(debugCurrentFrame423)debugCurrentFrame423.previewDraws+=1;
      const preview=surfaceState.previewRecord?.image;
      const left=sourceViewRecord.left;
      const top=sourceViewRecord.top;
      const right=sourceViewRecord.right;
      const bottom=sourceViewRecord.bottom;
      const x=-width/2+left*width;
      const y=-height/2+top*height;
      const drawWidth=Math.max(1,(right-left)*width);
      const drawHeight=Math.max(1,(bottom-top)*height);
      if(surfaceState.previewRecord?.state==='ready'&&preview?.naturalWidth){
        const sourceX=left*preview.naturalWidth;
        const sourceY=top*preview.naturalHeight;
        const sourceWidth=Math.max(1,(right-left)*preview.naturalWidth);
        const sourceHeight=Math.max(1,(bottom-top)*preview.naturalHeight);
        ctx.drawImage(preview,sourceX,sourceY,sourceWidth,sourceHeight,x,y,drawWidth,drawHeight);
        return;
      }
      ctx.fillStyle='rgba(10,17,25,.34)';
      ctx.fillRect(x,y,drawWidth,drawHeight);
    };

    const drawEnvironmentPlateDepth423=(ctx,width,height,radius,effectScale,{shadow=true}={})=>{
      /* BBP Core v3.11.33 — full-size Environment plate depth.
         The image now owns the complete Environment geometry. This helper
         provides only dark depth behind the plate; it deliberately draws no
         pale card fill, outline ring, or inner sheen. */
      if(!shadow)return;
      if(debugCurrentFrame423)debugCurrentFrame423.shadowPasses+=4;
      const shadowLayers=[
        {offsetY:48,blur:86,alpha:.68},
        {offsetY:25,blur:50,alpha:.54},
        {offsetY:9,blur:22,alpha:.42},
        {offsetY:0,blur:30,alpha:.24}
      ];
      ctx.save();
      for(const layer of shadowLayers){
        ctx.save();
        roundedRectPath(ctx,-width/2,-height/2,width,height,radius);
        ctx.shadowColor=`rgba(0,0,0,${layer.alpha})`;
        ctx.shadowBlur=Math.max(.5,layer.blur*effectScale);
        ctx.shadowOffsetX=0;
        ctx.shadowOffsetY=layer.offsetY*effectScale;
        ctx.fillStyle='rgba(0,0,0,.012)';
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    };

    const drawEnvironmentSurface=(ctx,surfaceState,sourceViewRecord,now,{loadTiles=true,effects=true,contactEdges=null}={})=>{
      const {geometry,transform}=sourceViewRecord;
      const cameraScale=Math.max(.000001,Number(camera.scale)||1);
      const centerX=camera.x+(geometry.centerX+transform.x)*cameraScale;
      const centerY=camera.y+(geometry.centerY+transform.y)*cameraScale;
      const width=geometry.width*transform.scale*cameraScale;
      const height=geometry.height*transform.scale*cameraScale;
      const radius=Math.min(Math.min(width,height)/2,Math.max(2,28*cameraScale));
      const desiredLevel=chooseLevel(surfaceState,sourceViewRecord);
      surfaceState.desiredLevel=desiredLevel;

      let renderableLevel=null;
      if(Number.isInteger(desiredLevel)){
        const desiredTiles=tilesForView(surfaceState,desiredLevel,sourceViewRecord,{load:loadTiles});
        const desiredReady=desiredTiles.length>0&&desiredTiles.every(({record})=>record?.state==='ready');
        renderableLevel=desiredReady?desiredLevel:null;

        if(!Number.isInteger(renderableLevel)&&usesPreparedTileStorage420(surfaceState)){
          const completedLevels=new Set(surfaceState.manifest.preparation?.completedLevels||[]);
          for(let levelIndex=desiredLevel-1;levelIndex>=0;levelIndex-=1){
            if(!completedLevels.has(levelIndex))continue;
            const candidateTiles=tilesForView(surfaceState,levelIndex,sourceViewRecord,{load:loadTiles});
            if(candidateTiles.length&&candidateTiles.every(({record})=>record?.state==='ready')){
              renderableLevel=levelIndex;
              break;
            }
          }
        }

        if(!Number.isInteger(surfaceState.currentLevel)&&Number.isInteger(renderableLevel)){
          surfaceState.currentLevel=renderableLevel;
        }else if(Number.isInteger(surfaceState.currentLevel)&&Number.isInteger(renderableLevel)&&surfaceState.currentLevel!==renderableLevel){
          if(moving||!effects){
            surfaceState.previousLevel=null;
            surfaceState.currentLevel=renderableLevel;
            surfaceState.fadeStarted=0;
          }else{
            surfaceState.previousLevel=surfaceState.currentLevel;
            surfaceState.currentLevel=renderableLevel;
            surfaceState.fadeStarted=now;
          }
        }
      }

      const effectScale=clamp(cameraScale,.18,1.5);
      const imageWidth=width;
      const imageHeight=height;
      const imageRadius=radius;

      const naturalWidth=Math.max(1,Number(surfaceState.manifest?.naturalWidth)||Number(surfaceState.environment.background?.naturalWidth)||surfaceState.previewRecord?.image?.naturalWidth||1);
      const naturalHeight=Math.max(1,Number(surfaceState.manifest?.naturalHeight)||Number(surfaceState.environment.background?.naturalHeight)||surfaceState.previewRecord?.image?.naturalHeight||1);
      const horizontalPixelSize=imageWidth/naturalWidth;
      const verticalPixelSize=imageHeight/naturalHeight;
      surfaceState.sourcePixelSize={x:horizontalPixelSize,y:verticalPixelSize};
      surfaceState.pixelInspection=Math.max(horizontalPixelSize,verticalPixelSize)>=CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.pixelInspectionThreshold;
      ctx.imageSmoothingEnabled=!surfaceState.pixelInspection;

      ctx.save();
      ctx.translate(centerX,centerY);
      ctx.rotate(transform.rotation);
      const touchesPlateEdge=sourceViewRecord.left<=0||sourceViewRecord.top<=0||sourceViewRecord.right>=1||sourceViewRecord.bottom>=1;
      const boundedPlate=width<=sourceViewRecord.viewport.width*8&&height<=sourceViewRecord.viewport.height*8;

      /* The sharp image fills the complete Environment geometry. Dark depth
         remains behind it. The prepared preview and edge tiles already carry
         the rounded alpha feather, so no runtime edge overlay is required. */
      drawEnvironmentPlateDepth423(ctx,width,height,radius,effectScale,{
        shadow:Boolean(effects&&!moving&&touchesPlateEdge&&boundedPlate)
      });

      /* v3.11.39: the prepared preview and perimeter tiles now own the
         rounded alpha silhouette. Do not apply a second hard runtime clip;
         it would cut through the feathered corner falloff. */
      drawPreview(ctx,surfaceState,sourceViewRecord,imageWidth,imageHeight);

      let currentAlpha=1;
      if(effects&&Number.isInteger(surfaceState.previousLevel)&&surfaceState.fadeStarted){
        const progress=clamp((now-surfaceState.fadeStarted)/CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.levelFadeMs,0,1);
        currentAlpha=progress;
        drawLevel(ctx,surfaceState,surfaceState.previousLevel,sourceViewRecord,imageWidth,imageHeight,1-progress,{load:loadTiles});
        if(progress>=1){
          surfaceState.previousLevel=null;
          surfaceState.fadeStarted=0;
        }else schedule();
      }
      drawLevel(ctx,surfaceState,surfaceState.currentLevel,sourceViewRecord,imageWidth,imageHeight,currentAlpha,{load:loadTiles});
      ctx.restore();
      ctx.imageSmoothingEnabled=true;
    };

    /* BBP Core v3.11.41 — source-strip Environment seams.
       The perimeter feather is intentionally baked into overview assets, but
       connected edges must not blend from those transparent pixels. A seam is
       therefore composed from each asset's untouched source image, cached,
       and drawn over the contact. The world background is never sampled. */
    const contactSeamCanvas423=document.createElement('canvas');
    const contactSeamContext423=contactSeamCanvas423.getContext('2d',{alpha:true});
    const contactSeamSourceCache423=new Map();
    const contactSeamCompositeCache423=new Map();

    const acquireContactSeamSource423=surfaceState=>{
      const assetId=String(surfaceState?.manifest?.id||surfaceState?.environment?.background?.tileAssetId420||'');
      if(!assetId||!tileAssetProvider420?.getSourceBlob)return null;
      const existing=contactSeamSourceCache423.get(assetId);
      if(existing)return existing;
      const image=new Image();
      image.decoding='async';
      const record={assetId,image,state:'loading',objectUrl:'',promise:null};
      record.promise=tileAssetProvider420.getSourceBlob(assetId)
        .then(blob=>{
          if(!blob)throw new Error('Environment source unavailable.');
          record.objectUrl=URL.createObjectURL(blob);
          return new Promise((resolve,reject)=>{
            image.onload=async()=>{
              try{if(typeof image.decode==='function')await image.decode();}catch{}
              record.state='ready';
              schedule();
              resolve(record);
            };
            image.onerror=()=>reject(new Error('Environment source decode failed.'));
            image.src=record.objectUrl;
          });
        })
        .catch(()=>{record.state='error';return null;});
      contactSeamSourceCache423.set(assetId,record);
      return record;
    };

    const environmentContactSeams423=()=>{
      if(environmentStates.length<2)return [];
      const boundsFor=surfaceState=>{
        const geometry=worldGeometry(surfaceState);
        return {
          left:geometry.centerX-geometry.width/2,
          right:geometry.centerX+geometry.width/2,
          top:geometry.centerY-geometry.height/2,
          bottom:geometry.centerY+geometry.height/2,
          width:geometry.width,
          height:geometry.height
        };
      };
      const seams=[];
      for(let firstIndex=0;firstIndex<environmentStates.length;firstIndex+=1){
        for(let secondIndex=firstIndex+1;secondIndex<environmentStates.length;secondIndex+=1){
          const first=environmentStates[firstIndex];
          const second=environmentStates[secondIndex];
          const firstBounds=boundsFor(first);
          const secondBounds=boundsFor(second);
          const verticalOverlap=Math.min(firstBounds.bottom,secondBounds.bottom)-Math.max(firstBounds.top,secondBounds.top);
          const horizontalOverlap=Math.min(firstBounds.right,secondBounds.right)-Math.max(firstBounds.left,secondBounds.left);
          const horizontalGap=secondBounds.left>=firstBounds.right
            ? secondBounds.left-firstBounds.right
            : firstBounds.left>=secondBounds.right
              ? firstBounds.left-secondBounds.right
              : Infinity;
          const verticalGap=secondBounds.top>=firstBounds.bottom
            ? secondBounds.top-firstBounds.bottom
            : firstBounds.top>=secondBounds.bottom
              ? firstBounds.top-secondBounds.bottom
              : Infinity;
          const candidates=[];
          if(verticalOverlap>=18&&horizontalGap<=28){
            const secondIsRight=secondBounds.left>=firstBounds.right;
            const negativeState=secondIsRight?first:second;
            const positiveState=secondIsRight?second:first;
            const negativeBounds=secondIsRight?firstBounds:secondBounds;
            const positiveBounds=secondIsRight?secondBounds:firstBounds;
            candidates.push({
              axis:'vertical',gap:horizontalGap,
              x:(negativeBounds.right+positiveBounds.left)/2,
              y:Math.max(negativeBounds.top,positiveBounds.top),length:verticalOverlap,
              negativeState,positiveState,negativeBounds,positiveBounds
            });
          }
          if(horizontalOverlap>=18&&verticalGap<=28){
            const secondIsBelow=secondBounds.top>=firstBounds.bottom;
            const negativeState=secondIsBelow?first:second;
            const positiveState=secondIsBelow?second:first;
            const negativeBounds=secondIsBelow?firstBounds:secondBounds;
            const positiveBounds=secondIsBelow?secondBounds:firstBounds;
            candidates.push({
              axis:'horizontal',gap:verticalGap,
              x:Math.max(negativeBounds.left,positiveBounds.left),
              y:(negativeBounds.bottom+positiveBounds.top)/2,length:horizontalOverlap,
              negativeState,positiveState,negativeBounds,positiveBounds
            });
          }
          if(candidates.length)seams.push(candidates.sort((a,b)=>a.gap-b.gap)[0]);
        }
      }
      return seams;
    };

    const seamCacheKey423=seam=>[
      seam.axis,
      seam.negativeState.environmentId,
      seam.positiveState.environmentId,
      Math.round(seam.length),
      Math.round(seam.gap)
    ].join(':');

    const composeContactSeam423=seam=>{
      const negative=acquireContactSeamSource423(seam.negativeState);
      const positive=acquireContactSeamSource423(seam.positiveState);
      if(negative?.state!=='ready'||positive?.state!=='ready')return null;
      const key=seamCacheKey423(seam);
      let cached=contactSeamCompositeCache423.get(key);
      if(cached)return cached;

      const isVertical=seam.axis==='vertical';
      const lengthPixels=Math.max(192,Math.min(1600,Math.round(seam.length*1.5)));
      const crossPixels=256;
      const canvas=document.createElement('canvas');
      canvas.width=isVertical?crossPixels:lengthPixels;
      canvas.height=isVertical?lengthPixels:crossPixels;
      const c=canvas.getContext('2d',{alpha:true,desynchronized:true});
      if(!c)return null;
      c.imageSmoothingEnabled=true;
      c.imageSmoothingQuality='high';

      /* Each source owns an independent blurred layer. Mirrored masks make
         both Environments contribute equally, avoiding source-over dominance. */
      const buildSideLayer=(record,bounds,isNegative)=>{
        const image=record.image;
        const overlapStart=isVertical?seam.y:seam.x;
        const boundsStart=isVertical?bounds.top:bounds.left;
        const boundsLength=isVertical?bounds.height:bounds.width;
        const normalizedStart=clamp((overlapStart-boundsStart)/Math.max(1,boundsLength),0,1);
        const normalizedLength=clamp(seam.length/Math.max(1,boundsLength),0,1-normalizedStart);
        const displayedCross=Math.max(1,Math.min(bounds.width,bounds.height));
        const sourceStripFraction=clamp((Math.max(22,seam.gap+displayedCross*.085))/displayedCross,.08,.22);
        const raw=document.createElement('canvas');
        raw.width=canvas.width;raw.height=canvas.height;
        const r=raw.getContext('2d',{alpha:true,desynchronized:true});
        if(!r)return null;
        r.imageSmoothingEnabled=true;
        r.imageSmoothingQuality='high';
        const overlapExtent=Math.round(crossPixels*.9);
        if(isVertical){
          const sx=isNegative?image.naturalWidth*(1-sourceStripFraction):0;
          const sy=image.naturalHeight*normalizedStart;
          const sw=Math.max(1,image.naturalWidth*sourceStripFraction);
          const sh=Math.max(1,image.naturalHeight*normalizedLength);
          const dx=isNegative?0:crossPixels-overlapExtent;
          r.drawImage(image,sx,sy,sw,sh,dx,0,overlapExtent,lengthPixels);
        }else{
          const sx=image.naturalWidth*normalizedStart;
          const sy=isNegative?image.naturalHeight*(1-sourceStripFraction):0;
          const sw=Math.max(1,image.naturalWidth*normalizedLength);
          const sh=Math.max(1,image.naturalHeight*sourceStripFraction);
          const dy=isNegative?0:crossPixels-overlapExtent;
          r.drawImage(image,sx,sy,sw,sh,0,dy,lengthPixels,overlapExtent);
        }

        const blurred=document.createElement('canvas');
        blurred.width=canvas.width;blurred.height=canvas.height;
        const b=blurred.getContext('2d',{alpha:true,desynchronized:true});
        if(!b)return null;
        b.filter='blur(34px) saturate(1.015) brightness(.99)';
        b.drawImage(raw,0,0);
        b.globalCompositeOperation='destination-in';
        const fade=isVertical?b.createLinearGradient(0,0,crossPixels,0):b.createLinearGradient(0,0,0,crossPixels);
        if(isNegative){
          fade.addColorStop(0,'rgba(0,0,0,.08)');
          fade.addColorStop(.16,'rgba(0,0,0,.72)');
          fade.addColorStop(.42,'rgba(0,0,0,1)');
          fade.addColorStop(.7,'rgba(0,0,0,.72)');
          fade.addColorStop(1,'rgba(0,0,0,0)');
        }else{
          fade.addColorStop(0,'rgba(0,0,0,0)');
          fade.addColorStop(.3,'rgba(0,0,0,.72)');
          fade.addColorStop(.58,'rgba(0,0,0,1)');
          fade.addColorStop(.84,'rgba(0,0,0,.72)');
          fade.addColorStop(1,'rgba(0,0,0,.08)');
        }
        b.fillStyle=fade;b.fillRect(0,0,blurred.width,blurred.height);
        return blurred;
      };

      const negativeLayer=buildSideLayer(negative,seam.negativeBounds,true);
      const positiveLayer=buildSideLayer(positive,seam.positiveBounds,false);
      if(!negativeLayer||!positiveLayer)return null;
      c.globalAlpha=.72;c.drawImage(negativeLayer,0,0);
      c.globalCompositeOperation='lighter';
      c.globalAlpha=.72;c.drawImage(positiveLayer,0,0);
      c.globalCompositeOperation='source-over';
      c.globalAlpha=1;

      /* A final diffusion pass removes any readable strip structure. */
      const mixed=document.createElement('canvas');
      mixed.width=canvas.width;mixed.height=canvas.height;
      const m=mixed.getContext('2d',{alpha:true,desynchronized:true});
      m.filter='blur(16px) saturate(.99) brightness(.985)';
      m.drawImage(canvas,0,0);
      m.globalCompositeOperation='destination-in';
      const crossFade=isVertical?m.createLinearGradient(0,0,mixed.width,0):m.createLinearGradient(0,0,0,mixed.height);
      crossFade.addColorStop(0,'rgba(0,0,0,0)');
      crossFade.addColorStop(.1,'rgba(0,0,0,.44)');
      crossFade.addColorStop(.28,'rgba(0,0,0,.92)');
      crossFade.addColorStop(.72,'rgba(0,0,0,.92)');
      crossFade.addColorStop(.9,'rgba(0,0,0,.44)');
      crossFade.addColorStop(1,'rgba(0,0,0,0)');
      m.fillStyle=crossFade;m.fillRect(0,0,mixed.width,mixed.height);
      const endFade=isVertical?m.createLinearGradient(0,0,0,mixed.height):m.createLinearGradient(0,0,mixed.width,0);
      endFade.addColorStop(0,'rgba(0,0,0,0)');
      endFade.addColorStop(.055,'rgba(0,0,0,1)');
      endFade.addColorStop(.945,'rgba(0,0,0,1)');
      endFade.addColorStop(1,'rgba(0,0,0,0)');
      m.fillStyle=endFade;m.fillRect(0,0,mixed.width,mixed.height);
      cached={canvas:mixed,createdAt:performance.now()};
      contactSeamCompositeCache423.set(key,cached);
      return cached;
    };

    const drawEnvironmentContactSeams423=(ctx,seams=environmentContactSeams423())=>{
      const cameraScale=Math.max(.000001,Number(camera.scale)||1);
      const effectScale=clamp(cameraScale,.32,1.35);
      for(const seam of seams){
        const screenX=camera.x+seam.x*cameraScale;
        const screenY=camera.y+seam.y*cameraScale;
        const screenLength=seam.length*cameraScale;
        const screenGap=Math.max(0,seam.gap*cameraScale);
        const isVertical=seam.axis==='vertical';
        if(screenLength<14||screenGap>Math.max(18,22*effectScale))continue;
        const composite=composeContactSeam423(seam);
        if(!composite)continue;
        const worldCrossSize=Math.max(26,Math.min(84,
          Math.min(seam.negativeBounds.width,seam.positiveBounds.width)*.06+seam.gap*.35
        ));
        const crossSize=Math.max(10,Math.min(180,worldCrossSize*cameraScale));
        ctx.save();
        ctx.imageSmoothingEnabled=true;
        ctx.imageSmoothingQuality='high';
        ctx.globalAlpha=moving?.84:.96;
        if(isVertical){
          ctx.drawImage(composite.canvas,screenX-crossSize/2,screenY,crossSize,screenLength);
        }else{
          ctx.drawImage(composite.canvas,screenX,screenY-crossSize/2,screenLength,crossSize);
        }
        ctx.restore();
      }
    };

    const drawEnvironmentLayer423=(ctx,now,{loadTiles=true,effects=true}={})=>{
      const seams=effects?environmentContactSeams423():[];
      if(debugCurrentFrame423){debugCurrentFrame423.seamCount=seams.length;debugCurrentFrame423.effects=Boolean(effects);}
      const contactEdges=new Map();
      const edgesFor=surfaceState=>{
        let edges=contactEdges.get(surfaceState);
        if(!edges){
          edges={top:false,right:false,bottom:false,left:false};
          contactEdges.set(surfaceState,edges);
        }
        return edges;
      };
      for(const seam of seams){
        const negativeEdges=edgesFor(seam.negativeState);
        const positiveEdges=edgesFor(seam.positiveState);
        if(seam.axis==='vertical'){
          negativeEdges.right=true;
          positiveEdges.left=true;
        }else{
          negativeEdges.bottom=true;
          positiveEdges.top=true;
        }
      }
      for(const surfaceState of environmentStates){
        const view=sourceView(surfaceState);
        if(view)drawEnvironmentSurface(ctx,surfaceState,view,now,{
          loadTiles,
          effects,
          contactEdges:contactEdges.get(surfaceState)||null
        });
        else{
          surfaceState.pixelInspection=false;
          surfaceState.sourcePixelSize=null;
        }
      }
      if(effects)drawEnvironmentContactSeams423(ctx,seams);
    };

    const drawPersonImage423=(ctx,descriptor,viewport)=>{
      const record=acquireVisualImage423(descriptor.skin.image);
      const image=record?.image;
      if(record?.state!=='ready'||!image?.naturalWidth)return;
      const scale=Math.max(.000001,Number(camera.scale)||1);
      const screenRect={
        left:camera.x+descriptor.imageRect.left*scale,
        top:camera.y+descriptor.imageRect.top*scale,
        width:descriptor.imageRect.width*scale,
        height:descriptor.imageRect.height*scale
      };
      const overscan=CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.personOverscan;
      const visible={
        left:Math.max(-overscan,screenRect.left),
        top:Math.max(-overscan,screenRect.top),
        right:Math.min(viewport.width+overscan,screenRect.left+screenRect.width),
        bottom:Math.min(viewport.height+overscan,screenRect.top+screenRect.height)
      };
      if(visible.right<=visible.left||visible.bottom<=visible.top)return;
      const sourceX=(visible.left-screenRect.left)/screenRect.width*image.naturalWidth;
      const sourceY=(visible.top-screenRect.top)/screenRect.height*image.naturalHeight;
      const sourceWidth=(visible.right-visible.left)/screenRect.width*image.naturalWidth;
      const sourceHeight=(visible.bottom-visible.top)/screenRect.height*image.naturalHeight;
      const selected=String(state.environmentSelectedPersonId400||'')===String(descriptor.item.id);
      const draft=descriptor.skin.status==='draft';
      const pixelSize=Math.max(screenRect.width/image.naturalWidth,screenRect.height/image.naturalHeight);
      ctx.imageSmoothingEnabled=pixelSize<CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.pixelInspectionThreshold;
      ctx.save();
      if(!moving){
        ctx.shadowOffsetY=6;
        ctx.shadowBlur=12;
        ctx.shadowColor='rgba(0,0,0,.42)';
        if(selected){
          ctx.shadowOffsetY=0;
          ctx.shadowBlur=18;
          ctx.shadowColor='rgba(218,235,255,.72)';
        }else if(draft){
          ctx.shadowOffsetY=0;
          ctx.shadowBlur=16;
          ctx.shadowColor='rgba(184,211,255,.48)';
        }
      }
      ctx.drawImage(image,sourceX,sourceY,sourceWidth,sourceHeight,visible.left,visible.top,visible.right-visible.left,visible.bottom-visible.top);
      ctx.restore();
      ctx.imageSmoothingEnabled=true;
    };

    const drawPeopleLayer423=(ctx,viewport)=>{
      if((state.environmentViewMode255||'project')!=='environment')return;
      const activeEnvironmentId=String(state.activeEnvironmentId257||'');
      const descriptors=(state.environmentPeople329||[])
        .filter(item=>String(item.environmentId)===activeEnvironmentId)
        .map(item=>cbv2PersonVisualDescriptor423(state,item))
        .filter(Boolean)
        .sort((a,b)=>a.layer-b.layer||Number(a.item.createdAt||0)-Number(b.item.createdAt||0));
      descriptors.forEach(descriptor=>drawPersonImage423(ctx,descriptor,viewport));
    };

    const captureFocusBackdrop423=now=>{
      if(!canvasWidth||!canvasHeight)return false;
      const sourceContext=focusSourceCanvas423.getContext('2d',{alpha:true});
      const backdropContext=focusBackdropCanvas423.getContext('2d',{alpha:true});
      if(!sourceContext||!backdropContext)return false;
      sourceContext.setTransform(1,0,0,1,0,0);
      sourceContext.clearRect(0,0,canvasWidth,canvasHeight);
      sourceContext.setTransform(canvasScale,0,0,canvasScale,0,0);
      drawEnvironmentLayer423(sourceContext,now,{loadTiles:false,effects:false});
      backdropContext.setTransform(1,0,0,1,0,0);
      backdropContext.clearRect(0,0,canvasWidth,canvasHeight);
      backdropContext.save();
      backdropContext.filter=`blur(${14*canvasScale}px) saturate(.78) brightness(.82)`;
      const edge=18*canvasScale;
      backdropContext.drawImage(focusSourceCanvas423,-edge,-edge,canvasWidth+edge*2,canvasHeight+edge*2);
      backdropContext.restore();
      backdropContext.fillStyle='rgba(5,8,12,.16)';
      backdropContext.fillRect(0,0,canvasWidth,canvasHeight);
      focusBackdropDirty423=false;
      return true;
    };

    const releaseTile=record=>{
      if(!record||record.released)return;
      record.released=true;
      if(record.onLoad)record.image.removeEventListener('load',record.onLoad);
      if(record.onError)record.image.removeEventListener('error',record.onError);
      record.image.src='';
      if(record.objectUrl)URL.revokeObjectURL(record.objectUrl);
      record.objectUrl='';
      record.assetRequest=null;
    };

    const pruneCache=()=>{
      if(tileCache.size<=CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.maxResidentTiles)return;
      const removable=[...tileCache.values()].filter(record=>!record.needed).sort((a,b)=>a.lastUsed-b.lastUsed);
      for(const record of removable){
        if(tileCache.size<=CBV2_ENVIRONMENT_WORLD_RENDER_POLICY_423.maxResidentTiles)break;
        releaseTile(record);
        tileCache.delete(record.key);
      }
    };

    const update=now=>{
      renderFrame=0;
      if(destroyed)return;
      debugUpdateCount423+=1;
      if(debugLastUpdateAt423){
        debugFrameIntervals423.push(Math.max(0,now-debugLastUpdateAt423));
        if(debugFrameIntervals423.length>180)debugFrameIntervals423.shift();
      }
      debugLastUpdateAt423=now;
      debugCurrentFrame423={tilesDrawn:0,previewDraws:0,requiredTiles:0,tileRequests:0,shadowPasses:0,seamCount:0,effects:true};
      if(!canvas.isConnected||!scene.isConnected||!viewportCanvas.isConnected){destroy();return;}
      const started=performance.now();
      const viewport=viewportSize();
      syncCanvasSize(viewport);
      tileCache.forEach(record=>{record.needed=false;});
      context.setTransform(1,0,0,1,0,0);
      context.clearRect(0,0,canvasWidth,canvasHeight);
      if(focusBackdropActive423){
        if(focusBackdropDirty423&&!moving)captureFocusBackdrop423(now);
        context.drawImage(focusBackdropCanvas423,0,0,canvasWidth,canvasHeight);
      }else{
        context.setTransform(canvasScale,0,0,canvasScale,0,0);
        drawEnvironmentLayer423(context,now,{loadTiles:true,effects:true});
      }
      context.setTransform(canvasScale,0,0,canvasScale,0,0);
      drawPeopleLayer423(context,viewport);
      context.setTransform(1,0,0,1,0,0);
      pruneCache();
      lastFrameDuration=performance.now()-started;
      peakFrameDuration=Math.max(peakFrameDuration,lastFrameDuration);
      totalFrameDuration+=lastFrameDuration;
      renderedFrameCount+=1;
      debugLastFrame423={...debugCurrentFrame423};
      debugCurrentFrame423=null;
    };

    const schedule=()=>{
      if(destroyed||renderFrame)return;
      debugScheduleCount423+=1;
      renderFrame=requestAnimationFrame(update);
    };

    const setMotion=value=>{
      const next=Boolean(value);
      if(moving===next)return;
      moving=next;
      schedule();
    };

    const freezeEnvironmentBackdrop=()=>{
      focusBackdropActive423=true;
      const viewport=viewportSize();
      syncCanvasSize(viewport);
      focusBackdropDirty423=!captureFocusBackdrop423(performance.now());
      schedule();
      return true;
    };

    const clearEnvironmentBackdrop=()=>{
      if(!focusBackdropActive423&&!focusBackdropDirty423)return;
      focusBackdropActive423=false;
      focusBackdropDirty423=false;
      const backdropContext=focusBackdropCanvas423.getContext('2d');
      backdropContext?.clearRect(0,0,focusBackdropCanvas423.width,focusBackdropCanvas423.height);
      schedule();
    };

    const personBounds=personId=>cbv2PersonVisualDescriptor423(state,String(personId||''))?.imageRect||null;

    const snapshot=()=>({
      active:!destroyed,
      moving,
      cameraScale:Number(camera.scale)||1,
      residentTiles:tileCache.size,
      visualImages:visualImageCache.size,
      renderedPeople:(state.environmentPeople329||[]).filter(item=>String(item.environmentId)===String(state.activeEnvironmentId257||'')).length,
      focusBackdropActive:focusBackdropActive423,
      lastFrameDuration,
      peakFrameDuration,
      averageFrameDuration:renderedFrameCount?totalFrameDuration/renderedFrameCount:0,
      renderedFrameCount,
      viewportCss:viewportSize(),
      devicePixelRatio:Number(window.devicePixelRatio)||1,
      canvas:{width:canvasWidth,height:canvasHeight,deviceScale:canvasScale,pixels:canvasWidth*canvasHeight},
      debug:{
        scheduleCount:debugScheduleCount423,
        updateCount:debugUpdateCount423,
        lastUpdateAt:debugLastUpdateAt423,
        frameIntervals:debugFrameIntervals423.slice(),
        lastFrame:{...debugLastFrame423},
        tileStates:[...tileCache.values()].reduce((counts,record)=>{counts[record.state]=(counts[record.state]||0)+1;return counts;},{}),
        neededTiles:[...tileCache.values()].filter(record=>record.needed).length
      },
      surfaces:environmentStates.map(surfaceState=>({
        environmentId:surfaceState.environmentId,
        currentLevel:surfaceState.currentLevel,
        desiredLevel:surfaceState.desiredLevel,
        pixelInspection:surfaceState.pixelInspection,
        sourcePixelSize:surfaceState.sourcePixelSize,
        tiled:Boolean(surfaceState.manifest)
      }))
    });

    const destroy=()=>{
      if(destroyed)return;
      destroyed=true;
      if(renderFrame)cancelAnimationFrame(renderFrame);
      if(naturalSizeRenderFrame423)cancelAnimationFrame(naturalSizeRenderFrame423);
      renderFrame=0;
      naturalSizeRenderFrame423=0;
      tileCache.forEach(releaseTile);
      tileCache.clear();
      visualImageCache.forEach(releaseVisualImage423);
      visualImageCache.clear();
      if(preparedTileReadyListener420)window.removeEventListener('bbp:environment-tile-asset-ready',preparedTileReadyListener420);
      preparedTileReadyListener420=null;
      environmentStates.length=0;
      context.setTransform(1,0,0,1,0,0);
      context.clearRect(0,0,viewportCanvas.width,viewportCanvas.height);
      renderHost.classList.remove('has-environment-world-canvas-423');
      if(window.__bbpWorldRendererSnapshot423===snapshot)delete window.__bbpWorldRendererSnapshot423;
      if(window.__bbpEnvironmentWorldRenderer423?.destroy===destroy)delete window.__bbpEnvironmentWorldRenderer423;
    };

    const worldGroupRuntime427=cbv2EnsureWorldGroupAsset427(state);
    const imageEnvironmentCount427=(state.environments257||[]).filter(environment=>environment?.background?.type==='image').length;
    const useWorldGroup427=imageEnvironmentCount427>1
      && worldGroupRuntime427.manifest
      && worldGroupRuntime427.geometry;
    if(useWorldGroup427){
      const manifest=worldGroupRuntime427.manifest;
      const previewSource=String(manifest?.preview||worldGroupRuntime427.previewDataUrl||'');
      const syntheticEnvironment={
        id:'__world-group-427',
        background:{type:'image',transform:{x:0,y:0,scale:1,rotation:0},tileAssetId420:worldGroupRuntime427.assetId,tileManifest419:manifest,image:previewSource}
      };
      const surfaceState={environmentId:'__world-group-427',environment:syntheticEnvironment,worldGroupGeometry:worldGroupRuntime427.geometry,manifest,previewRecord:null,currentLevel:null,previousLevel:null,desiredLevel:null,fadeStarted:0,pixelInspection:false,sourcePixelSize:null};
      surfaceState.previewRecord=acquireVisualImage423(previewSource);
      if(manifest?.storage?.type==='indexeddb')cbv2RequestEnvironmentTileResume420(manifest,syntheticEnvironment.background).catch(()=>{});
      environmentStates.push(surfaceState);
    }else if(imageEnvironmentCount427<=1){
      /* The mature individual renderer is exclusively the one-Environment
         path. With two or more images, BUILDING and ERROR intentionally render
         no individual surfaces; the loading veil remains over the previous or
         provisional World Group instead of driving both GPU paths at once. */
      (state.environments257||[]).forEach(environment=>{
        const background=environment?.background;
        const source=cbv2EnvironmentDisplayImage420(environment);
        if(background?.type!=='image'||!source)return;
        const manifest=cbv2EnvironmentTileManifest419(background);
        const previewSource=String(manifest?.preview||source);
        const surfaceState={environmentId:String(environment.id),environment,manifest,previewRecord:null,currentLevel:null,previousLevel:null,desiredLevel:null,fadeStarted:0,pixelInspection:false,sourcePixelSize:null};
        surfaceState.previewRecord=acquireVisualImage423(previewSource,image=>syncEnvironmentNaturalSize423(environment,manifest,image));
        if(manifest?.storage?.type==='indexeddb')cbv2RequestEnvironmentTileResume420(background.tileManifest419||manifest,background).catch(()=>{});
        environmentStates.push(surfaceState);
      });
    }

    if(environmentStates.some(surfaceState=>usesPreparedTileStorage420(surfaceState))){
      preparedTileReadyListener420=event=>{
        const detail=event.detail||{};
        environmentStates.forEach(surfaceState=>{
          if(String(surfaceState.manifest?.id||'')!==String(detail.manifestId||''))return;
          const key=tileKey(surfaceState,Number(detail.levelIndex),Number(detail.row),Number(detail.col));
          const record=tileCache.get(key);
          if(record&&(record.state==='pending'||record.state==='error'))requestPreparedTile420(surfaceState,record);
          if(focusBackdropActive423)focusBackdropDirty423=true;
        });
        schedule();
      };
      window.addEventListener('bbp:environment-tile-asset-ready',preparedTileReadyListener420);
    }

    renderHost.classList.add('has-environment-world-canvas-423');
    const api={schedule,setMotion,destroy,snapshot,freezeEnvironmentBackdrop,clearEnvironmentBackdrop,personBounds};
    window.__bbpWorldRendererSnapshot423=snapshot;
    window.__bbpEnvironmentWorldRenderer423=api;
    schedule();
    return api;
  }


  /* BBP Core v3.11.23 — Environment DOM is interaction geometry only.
     The fixed viewport renderer owns every visible image pixel. This anchor
     preserves image-edit hit testing and the existing transform state without
     decoding or scaling another full-resolution DOM image. */
  function cbv2EnvironmentImageCanvasMarkup360(environment, editable=false) {
    const bg=environment?.background;
    if(!bg) return `<div class="cbv2-environment-first-empty-255 cbv2-image-canvas-empty-360"><strong>Environment</strong><span>Pull up the library to choose an image.</span></div>`;
    const displayImage=cbv2EnvironmentDisplayImage420(environment);
    if(bg.type==='image'&&!displayImage&&cbv2EnvironmentAssetHydrationStatus424(environment?.id)==='loading'){
      return `<span class="cbv2-environment-image-stack-370 cbv2-environment-image-anchor-423" data-environment-canvas-image="${escapeAttr(environment.id)}" aria-hidden="true"></span>`;
    }
    if(bg.type==='image'&&displayImage){
      const t=bg.transform||{};
      const x=Number.isFinite(Number(t.x))?Number(t.x):0;
      const y=Number.isFinite(Number(t.y))?Number(t.y):0;
      const scale=Math.max(.35,Math.min(5,Number(t.scale)||1));
      const rotation=Number(t.rotation)||0;
      const id=editable?' id="cbv2EnvironmentActiveImage255"':'';
      const style=`--env-image-x:${x}px;--env-image-y:${y}px;--env-image-scale:${scale};--env-image-rotation:${rotation}deg`;
      return `<span class="cbv2-environment-image-stack-370 cbv2-environment-image-anchor-423"${id} data-environment-canvas-image="${escapeAttr(environment.id)}" style="${style}" aria-hidden="true"></span>`;
    }
    return `<span class="cbv2-environment-active-surface-255 tone-${escapeAttr(bg.tone||'blank')} cbv2-environment-image-canvas-360" aria-hidden="true"></span>`;
  }


  /* BBP Core v3.10.48 — authoritative Environment primary mode.
     Boundary, Navigate, Person, Object, and Select are mutually exclusive.
     The historical tool/context fields remain compatibility mirrors only; all
     primary-mode changes must pass through this setter. */
  const CBV2_ENVIRONMENT_PRIMARY_MODES_381 = new Set(['navigate','person','object','boundary','select']);

  /* BBP Core v3.10.51 — person focus is a persistent camera session.
     Person mode can pan, pinch, and wheel-zoom without leaving focus; leaving
     Person mode ends the session. The Environment visual layer responds to
     that state independently from camera geometry. */

  /* BBP Core v3.10.49 — one Environment camera policy.
     Every camera path (fit, focus, wheel, pinch, and direct-person pan) reads
     these limits instead of owning private magic numbers. */
  const CBV2_ENVIRONMENT_CAMERA_382 = Object.freeze({
    minScale:.12,
    maxScale:2048,
    projectMaxScale:1.45,
    environmentMaxScale:2.35,
    personFullBodyMaxScale:10,
    personPaddingX:54,
    personPaddingTop:126,
    personPaddingBottom:48
  });

  function cbv2DeriveEnvironmentPrimaryMode381(state){
    const saved=String(state.environmentPrimaryMode381||'');
    if(CBV2_ENVIRONMENT_PRIMARY_MODES_381.has(saved)) return saved;
    if(state.environmentToolMode380==='boundary') return 'boundary';
    if(state.environmentToolMode380==='select') return 'select';
    if(state.environmentLibraryContext381==='people') return 'person';
    if(state.environmentLibraryContext381==='objects') return 'object';
    return 'navigate';
  }

  function cbv2SetEnvironmentPrimaryMode381(state,mode,{clearBoundarySelection=true}={}){
    const next=CBV2_ENVIRONMENT_PRIMARY_MODES_381.has(mode)?mode:'navigate';
    state.environmentPrimaryMode381=next;

    // Compatibility mirrors. No caller should mutate these independently.
    state.environmentToolMode380=next==='boundary'?'boundary':next==='select'?'select':'navigate';
    state.environmentBoundaryMode380=next==='boundary';
    state.environmentLibraryContext381=next==='person'?'people':next==='object'?'objects':'environments';

    if(next!=='boundary') {
      state.environmentBoundaryGroupSelection381=[];
      state.environmentBoundarySubmode381='draw';
      if(clearBoundarySelection){
        state.environmentSelectedBlockId380=null;
        state.environmentEditingBlockId380=null;
      }
    } else {
      state.environmentBoundarySubmode381=state.environmentBoundarySubmode381||'draw';
    }
    if(next!=='person'){
      state.environmentPersonCreateMode321=false;
      state.environmentPersonCreateSessionId321='';
      state.environmentPersonFocused400=false;
      state.environmentEditorPersonId400='';
    }
    return next;
  }

  function cbv2NormalizeEnvironmentPrimaryMode381(state){
    const mode=cbv2DeriveEnvironmentPrimaryMode381(state);
    return cbv2SetEnvironmentPrimaryMode381(state,mode,{clearBoundarySelection:false});
  }

  function cbv2EnsureEnvironmentCollection257(state) {
    if(!Array.isArray(state.environments257)) state.environments257=[];
    state.environments257.forEach((env,index)=>{
      env.id=String(env.id||`environment-${Date.now()}-${index}`);
      env.x=Number.isFinite(Number(env.x))?Number(env.x):50+(index%3-1)*34;
      env.y=Number.isFinite(Number(env.y))?Number(env.y):50+Math.floor(index/3)*30;
      env.width=Math.max(18,Math.min(90,Number(env.width)||30));
      env.height=Math.max(14,Math.min(70,Number(env.height)||24));
      if(env.background===undefined) env.background=null;
      if(env.background?.type==='image'){
        const naturalWidth=Number(env.background.naturalWidth)||0;
        const naturalHeight=Number(env.background.naturalHeight)||0;
        const savedRatio=Number(env.background.aspectRatio)||0;
        const ratio=Math.max(.08,Math.min(12,savedRatio||(naturalWidth&&naturalHeight?naturalWidth/naturalHeight:env.width/env.height||1.25)));
        env.background.aspectRatio=ratio;
        env.height=Math.max(4,Math.min(90,env.width/ratio));
      }
      if(!Array.isArray(env.boundaries)) env.boundaries=[];
      env.boundaries=env.boundaries.map((block,blockIndex)=>({
        id:String(block?.id||`boundary-${Date.now()}-${index}-${blockIndex}`),
        type:'boundary',
        x:Math.max(0,Math.min(100,Number(block?.x)||10)),
        y:Math.max(0,Math.min(100,Number(block?.y)||10)),
        width:Math.max(4,Math.min(100,Number(block?.width)||20)),
        height:Math.max(4,Math.min(100,Number(block?.height)||20)),
        layer:Number.isFinite(Number(block?.layer))?Number(block.layer):blockIndex,
        crop:block?.crop||null,
        content:block?.content||null
      }));
    });
    if(!['navigate','layout','image'].includes(state.environmentInteractionMode359)) state.environmentInteractionMode359='navigate';
    cbv2NormalizeEnvironmentPrimaryMode381(state);
    // v3.7.2: backward-compatible Environment workflow phase migration.
    if(!['build','populate'].includes(state.environmentPhase372)) state.environmentPhase372='build';
    // v3.10.29: People and Skin are separate library states. The People
    // Create card enters an unfinished-person flow; only then does the drawer
    // become the Skin Library. Placement will confirm the person in a later pass.
    state.environmentPersonCreateMode321=Boolean(state.environmentPersonCreateMode321);
    /* v3.10.50 — person creation is an explicit, short-lived session.
       Older builds accidentally left create mode enabled after a person was
       committed, which disabled interaction with every placed person and left
       the context bar stuck on Person / Status. A create mode without a live
       session id is therefore stale state and is normalized away. */
    state.environmentPersonCreateSessionId321=String(state.environmentPersonCreateSessionId321||'');
    if(state.environmentPersonCreateMode321&&!state.environmentPersonCreateSessionId321){
      state.environmentPersonCreateMode321=false;
    }
    state.environmentPersonSelectMode322=false;
    if(!state.environmentPersonDraft321 || typeof state.environmentPersonDraft321!=='object') state.environmentPersonDraft321={name:'',status:''};
    if(!Array.isArray(state.environmentSkins328)) state.environmentSkins328=[];
    state.environmentSkins328=state.environmentSkins328.filter(skin=>skin&&skin.image).map((skin,index)=>({
      id:String(skin.id||`skin-${Date.now()}-${index}`),
      name:String(skin.name||`Skin ${index+1}`),
      image:String(skin.image||''),
      naturalWidth:Math.max(1,Number(skin.naturalWidth)||1),
      naturalHeight:Math.max(1,Number(skin.naturalHeight)||1),
      status:skin.status==='ready'?'ready':'draft',
      bodyBlocks:Array.isArray(skin.bodyBlocks)?skin.bodyBlocks:[],
      head:skin.head||null,
      createdAt:Number(skin.createdAt)||Date.now()
    }));
    if(!Array.isArray(state.environmentPeople329)) state.environmentPeople329=[];
    state.environmentPeople329=state.environmentPeople329.filter(item=>item&&item.skinId).map((item,index)=>({
      id:String(item.id||`person-instance-${Date.now()}-${index}`),
      skinId:String(item.skinId||''),
      environmentId:String(item.environmentId||state.activeEnvironmentId257||''),
      boundaryId:item.boundaryId?String(item.boundaryId):null,
      x:Math.max(0,Math.min(100,Number(item.x)||50)),
      y:Math.max(0,Math.min(100,Number(item.y)||50)),
      width:Math.max(5,Math.min(45,Number(item.width)||14)),
      height:Math.max(7,Math.min(60,Number(item.height)||20)),
      name:String(item.name||''),
      status:String(item.status||''),
      createdAt:Number(item.createdAt)||Date.now()
    }));
    if(!state.environments257.some(env=>env.id===state.activeEnvironmentId257)) state.activeEnvironmentId257=state.environments257[0]?.id||null;
    const active=state.environments257.find(env=>env.id===state.activeEnvironmentId257)||state.environments257[0]||null;
    state.environmentActiveBackground255=active?.background||null;
    cbv2ResumeEnvironmentTilePreparation420(state);
    return {list:state.environments257,active};
  }

  function cbv2EnvironmentPreviewMarkup257(environment) {
    const bg=environment?.background;
    if(!bg) return `<span class="cbv2-environment-empty-preview-257" aria-hidden="true"></span>`;
    const image=cbv2EnvironmentDisplayImage420(environment);
    if(bg.type==='image'&&image) return `<img src="${escapeAttr(image)}" alt="" draggable="false">`;
    if(bg.type==='image'&&cbv2EnvironmentAssetHydrationStatus424(environment?.id)==='loading'){
      return `<span class="cbv2-environment-empty-preview-257" aria-hidden="true"></span>`;
    }
    return `<span class="cbv2-environment-active-surface-255 tone-${escapeAttr(bg.tone||'blank')}" aria-hidden="true"></span>`;
  }

  // v3.7.3: transient only; never saved with the project.
  // It lets the new populate controls grow from their own centers after the
  // confirmed build controls finish swallowing themselves.
  let cbv2EnvironmentContextEntrance373 = false;

  // v3.11.26: library management selection is transient UI state. It is not
  // part of the project model and is never autosaved.
  let cbv2SelectedEnvironmentLibraryId425 = null;

  const CBV2_ENV_WORLD_SCALE_258 = 10;
  const cbv2EnvironmentPixelWidth359=env=>Math.max(18,Number(env?.width)||30)*CBV2_ENV_WORLD_SCALE_258;
  // v3.10.32: image Environments must be allowed to become genuinely shallow.
  // The old 14-unit render floor overrode the saved source aspect ratio, so
  // panoramic images still appeared inside a taller block even after migration.
  const cbv2EnvironmentPixelHeight359=env=>{
    const minimum=env?.background?.type==='image'?4:14;
    return Math.max(minimum,Number(env?.height)||(env?.background?.type==='image'?4:24))*CBV2_ENV_WORLD_SCALE_258;
  };

  function cbv2EnvironmentWorldBounds258(environments) {
    const list=Array.isArray(environments)&&environments.length?environments:[{x:50,y:50,width:30,height:24}];
    const minX=Math.min(...list.map(env=>Number(env.x)*CBV2_ENV_WORLD_SCALE_258-cbv2EnvironmentPixelWidth359(env)/2));
    const maxX=Math.max(...list.map(env=>Number(env.x)*CBV2_ENV_WORLD_SCALE_258+cbv2EnvironmentPixelWidth359(env)/2));
    const minY=Math.min(...list.map(env=>Number(env.y)*CBV2_ENV_WORLD_SCALE_258-cbv2EnvironmentPixelHeight359(env)/2));
    const maxY=Math.max(...list.map(env=>Number(env.y)*CBV2_ENV_WORLD_SCALE_258+cbv2EnvironmentPixelHeight359(env)/2));
    return {left:minX,top:minY,right:maxX,bottom:maxY,width:maxX-minX,height:maxY-minY,centerX:(minX+maxX)/2,centerY:(minY+maxY)/2};
  }


  /* BBP Core v3.10.10 — invisible seam targets.
     A seam belongs to the relationship between two touching Environment plates.
     It accepts a clean tap while allowing the same pointer to become a normal
     camera pan when movement crosses the navigation threshold. */
  function cbv2EnvironmentSeamMarkup310(environments,interactionMode){
    if(interactionMode!=='navigate'||!Array.isArray(environments)||environments.length<2)return '';
    const bounds=env=>{const width=cbv2EnvironmentPixelWidth359(env),height=cbv2EnvironmentPixelHeight359(env),cx=Number(env.x)*CBV2_ENV_WORLD_SCALE_258,cy=Number(env.y)*CBV2_ENV_WORLD_SCALE_258;return {left:cx-width/2,right:cx+width/2,top:cy-height/2,bottom:cy+height/2};};
    const seams=[];
    for(let i=0;i<environments.length;i++)for(let j=i+1;j<environments.length;j++){
      const a=environments[i],b=environments[j],A=bounds(a),B=bounds(b);
      const verticalOverlap=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);
      const horizontalOverlap=Math.min(A.right,B.right)-Math.max(A.left,B.left);
      const horizontalGap=B.left>=A.right?B.left-A.right:A.left>=B.right?A.left-B.right:Infinity;
      const verticalGap=B.top>=A.bottom?B.top-A.bottom:A.top>=B.bottom?A.top-B.bottom:Infinity;
      const candidates=[];
      if(verticalOverlap>=18&&horizontalGap<=28){
        const edgeA=B.left>=A.right?A.right:A.left,edgeB=B.left>=A.right?B.left:B.right;
        candidates.push({axis:'vertical',gap:horizontalGap,left:(edgeA+edgeB)/2-12,top:Math.max(A.top,B.top),width:24,height:verticalOverlap});
      }
      if(horizontalOverlap>=18&&verticalGap<=28){
        const edgeA=B.top>=A.bottom?A.bottom:A.top,edgeB=B.top>=A.bottom?B.top:B.bottom;
        candidates.push({axis:'horizontal',gap:verticalGap,left:Math.max(A.left,B.left),top:(edgeA+edgeB)/2-12,width:horizontalOverlap,height:24});
      }
      if(!candidates.length)continue;
      const seam=candidates.sort((x,y)=>x.gap-y.gap)[0];
      const id=`${a.id}--${b.id}`;
      seams.push(`<button type="button" class="cbv2-environment-seam-310 is-${seam.axis}-310" data-environment-seam-id="${escapeAttr(id)}" style="left:${seam.left}px;top:${seam.top}px;width:${seam.width}px;height:${seam.height}px" aria-label="Arrange connected Environments"></button>`);
    }
    return seams.join('');
  }

  function cbv2CreateLibraryImageMarkup312(){
    /* v3.10.62 — Add tiles stay on the same SVG-image architecture as the
       other library cards. The SVG itself is fully alpha; only the centered
       plus is visible. */
    return `<span class="cbv2-library-create-image-312" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false"><rect width="100" height="100" fill="transparent"/><path d="M50 32v36M32 50h36" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`;
  }

  // v3.10.24: Person choices are rendered as actual SVG card images. This
  // keeps every library tile on the same image-card architecture while letting
  // the name remain perfectly centered at every drawer size.
  function cbv2PersonNameCardImageMarkup324(name){
    const label=String(name||'');
    const fontSize=label.length>10?10.5:label.length>7?12:14;
    return `<span class="cbv2-person-name-image-324" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false"><rect x="1" y="1" width="98" height="98" rx="9" fill="rgba(255,255,255,.018)"/><text x="50" y="50" text-anchor="middle" dominant-baseline="central" font-family="Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${fontSize}" font-weight="720" letter-spacing="-.35" fill="rgba(250,252,255,.94)">${escapeHTML(label)}</text></svg></span>`;
  }


  let coreModeInitialized417 = false;

  /* BBP Core v3.11.7 — Build/Story ownership contract.
     Story Mode is the only top-level route into Project/Concept work.
     Build Mode owns Environment/Person/Object contexts and is the startup mode. */
  function enterCoreBuildMode417(builderState) {
    if (!builderState) return;
    builderState.storyMode378 = false;
    builderState.coreContextMode410 = 'environment';
    builderState.coreProjectLibraryOpen410 = false;
    builderState.coreProjectNameEditing410 = false;
    builderState.environmentLibraryContext381 = 'environments';
    builderState.environmentLibraryOpen255 = false;
    builderState.environmentSelectedBlockId380 = null;
    builderState.environmentEditingBlockId380 = null;
    builderState.environmentSelectedPersonId400 = null;
    builderState.environmentPersonFocused400 = false;
  }

  function enterCoreStoryMode417(builderState, { openProjects = true } = {}) {
    if (!builderState) return;
    builderState.storyMode378 = true;
    builderState.drawMode378 = false;
    builderState.coreContextMode410 = 'project';
    builderState.coreProjectLibraryOpen410 = Boolean(openProjects);
    builderState.coreProjectNameEditing410 = false;
    builderState.environmentLibraryOpen255 = Boolean(openProjects);
    builderState.environmentSelectedBlockId380 = null;
    builderState.environmentEditingBlockId380 = null;
    builderState.environmentSelectedPersonId400 = null;
    builderState.environmentPersonFocused400 = false;
  }

  function toggleCoreStoryMode417(builderState) {
    if (!builderState) return;
    if (builderState.storyMode378) enterCoreBuildMode417(builderState);
    else enterCoreStoryMode417(builderState, { openProjects: true });
    touchProject();
    renderCharacterBuilder31();
  }

  function enterCoreEnvironmentContext410(environmentId) {
    if (environmentId) state.activeEnvironmentId257 = environmentId;
    if (state.storyMode378) return;
    if (promptContext) closeSlotPrompt();
    state.coreContextMode410 = 'environment';
    state.coreProjectLibraryOpen410 = false;
    state.coreProjectNameEditing410 = false;
    state.environmentLibraryContext381 = 'environments';
    state.environmentLibraryOpen255 = false;
    state.environmentSelectedBlockId380 = null;
    state.environmentEditingBlockId380 = null;
    state.environmentSelectedPersonId400 = null;
    state.environmentPersonFocused400 = false;
  }

  /* BBP Core v3.10.55 — Project controls now live in the Core workspace.
     The Project library reuses the established project-card presentation and
     the existing project model; it does not create a second project store. */
  function cbv2CoreProjectLibraryMarkup410() {
    const projects = state.projects
      .slice()
      .sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
    const cards = projects.map((project,index)=>{
      const complete=countCompleteSections(project.concept||{});
      const dots=sectionDefs.map(section=>`<span class="dot ${section.complete(project.concept||{})?'is-on':''}"></span>`).join('');
      return `<button class="project-card cbv2-core-project-card-410 ${project.id===activeProjectId?'is-focused':''}" type="button" data-core-project-id-410="${escapeAttr(project.id)}" aria-label="Open ${escapeAttr(project.name)}">
        <div class="project-card-content">
          <p class="eyebrow">Board ${String(index+1).padStart(2,'0')}</p>
          <h2>${escapeHTML(project.name)}</h2>
          <p class="project-meta">Last edited ${timeAgo(project.updatedAt||project.createdAt)}</p>
          <div class="project-foot"><div class="progress-dots" aria-hidden="true">${dots}</div><div class="project-status">${complete}/10<br>concept</div></div>
        </div>
      </button>`;
    }).join('');
    return `<div class="cbv2-object-workspace-content-185 cbv2-environment-library-content-255 cbv2-core-project-library-content-410">
      <div class="cbv2-core-project-library-410" aria-label="Project Library">
        ${cards}
        <button class="cbv2-environment-project-library-preview-256 cbv2-environment-new-card-257 cbv2-core-new-project-410" id="cbv2CoreNewProject410" type="button" aria-label="Create new project">${cbv2CreateLibraryImageMarkup312()}<small>New Project</small></button>
      </div>
    </div>`;
  }

  function cbv2CoreConceptProgressMarkup411() {
    const concept=activeConcept();
    ensureConceptDefaults(concept);
    const project=activeProject();
    const name=String(project?.name||'Untitled Project');
    const savedIndex=Number(concept.ui?.sectionIndex);
    if(Number.isInteger(savedIndex)) activeSectionIndex=clamp(savedIndex,0,sectionDefs.length-1);
    const segments=sectionDefs.map((section,index)=>`<span class="progress-seg ${index===activeSectionIndex?'is-active':''} ${section.complete(concept)?'is-complete':''}" title="${escapeAttr(section.title)}"></span>`).join('');
    const renameIcon=`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 7.5h8.25a3.25 3.25 0 0 1 3.25 3.25v5.75M19 16.5h-8.25a3.25 3.25 0 0 1-3.25-3.25V7.5M16.5 4v16M13.75 4h5.5M13.75 20h5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    return `<div class="cbv2-core-project-context-410 cbv2-core-concept-context-411 cbv2-shared-context-shell-411" role="group" aria-label="Project Concept progress">
      <div class="cbv2-core-concept-progress-layer-411" id="cbv2CoreConceptProgressTrack411" aria-hidden="true">${segments}</div>
      <button class="cbv2-core-project-name-button-410 cbv2-core-concept-name-411" id="cbv2CoreProjectName410" type="button"><span>${escapeHTML(name)}</span></button>
      <button class="cbv2-core-rename-button-410" id="cbv2CoreRename410" type="button" aria-label="Rename project">${renameIcon}</button>
      <button class="cbv2-core-settings-button-410" id="cbv2CoreSettings410" type="button" aria-label="Project settings"><span aria-hidden="true">⚙</span></button>
      <span class="cbv2-core-concept-sr-411" id="cbv2CoreConceptSectionCounter411">${activeSectionIndex+1} of ${sectionDefs.length}</span>
      <span class="cbv2-core-concept-sr-411" id="cbv2CoreConceptCompleteCounter411">${countCompleteSections(concept)} complete</span>
    </div>`;
  }

  function cbv2CoreConceptWorkspaceMarkup411() {
    const concept=activeConcept();
    ensureConceptDefaults(concept);
    const savedIndex=Number(concept.ui?.sectionIndex);
    if(Number.isInteger(savedIndex)) activeSectionIndex=clamp(savedIndex,0,sectionDefs.length-1);
    const previous=sectionDefs[activeSectionIndex-1];
    const current=sectionDefs[activeSectionIndex];
    const next=sectionDefs[activeSectionIndex+1];
    return `<div class="cbv2-object-workspace-content-185 cbv2-environment-library-content-255">
      <div class="cbv2-core-concept-workspace-411" aria-label="Concept Workspace">
        <section class="concept-stage cbv2-core-concept-stage-411" id="cbv2CoreConceptStage411">
          <div class="edge-glow edge-up" id="cbv2CoreConceptEdgeUp411"></div>
          <div class="edge-glow edge-right" id="cbv2CoreConceptEdgeRight411"></div>
          <div class="edge-glow edge-down" id="cbv2CoreConceptEdgeDown411"></div>
          <article class="concept-card peek-card prev-card" id="cbv2CoreConceptPrevCard411" aria-hidden="true">${previous?renderSection(previous,concept,true):''}</article>
          <article class="concept-card active-card ${current.complete(concept)?'is-complete':''}" id="cbv2CoreConceptActiveCard411">${renderSection(current,concept,false)}</article>
          <article class="concept-card peek-card next-card" id="cbv2CoreConceptNextCard411" aria-hidden="true">${next?renderSection(next,concept,true):''}</article>
        </section>
        <section class="cbv2-core-concept-wordbank-411" id="cbv2CoreConceptWordbank411" aria-live="polite"></section>
      </div>
    </div>`;
  }

  function cbv2PersistConceptSection411(){
    const concept=activeConcept();
    concept.ui ||= {};
    concept.ui.sectionIndex=activeSectionIndex;
    touchProject();
  }

  function cbv2CoreProjectContextMarkup410(state) {
    const project=activeProject();
    const name=String(project?.name||'Untitled Project');
    const renameIcon=`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 7.5h8.25a3.25 3.25 0 0 1 3.25 3.25v5.75M19 16.5h-8.25a3.25 3.25 0 0 1-3.25-3.25V7.5M16.5 4v16M13.75 4h5.5M13.75 20h5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    if(state.coreProjectNameEditing410){
      return `<div class="cbv2-core-project-context-410 cbv2-shared-context-shell-411 is-editing-410" role="group" aria-label="Project context">
        <input class="cbv2-core-project-name-input-410" id="cbv2CoreProjectNameInput410" type="text" value="${escapeAttr(name)}" aria-label="Project name">
        <button class="cbv2-core-settings-button-410" id="cbv2CoreSettings410" type="button" aria-label="Project settings"><span aria-hidden="true">⚙</span></button>
      </div>`;
    }
    return `<div class="cbv2-core-project-context-410 cbv2-shared-context-shell-411" role="group" aria-label="Project context">
      <button class="cbv2-core-project-name-button-410" id="cbv2CoreProjectName410" type="button"><span>${escapeHTML(name)}</span></button>
      <button class="cbv2-core-rename-button-410" id="cbv2CoreRename410" type="button" aria-label="Rename project">${renameIcon}</button>
      <button class="cbv2-core-settings-button-410" id="cbv2CoreSettings410" type="button" aria-label="Project settings"><span aria-hidden="true">⚙</span></button>
    </div>`;
  }

  function cbv2EnvironmentDrawerMarkup258(state, projectMode, imageEditing, activeCategory, items, environments, activeBackground) {
    const context=state.storyMode378
      ? (state.coreProjectLibraryOpen410 ? 'projects' : 'concept')
      : (['environments','people','objects'].includes(state.environmentLibraryContext381)?state.environmentLibraryContext381:'environments');
    const createImage=cbv2CreateLibraryImageMarkup312();
    if(context==='projects') return cbv2CoreProjectLibraryMarkup410();
    if(context==='concept') return cbv2CoreConceptWorkspaceMarkup411();
    if(context==='people'){
      const createImage=cbv2CreateLibraryImageMarkup312();
      if(!state.environmentPersonCreateMode321){
        // People Library: saved people will appear before Create as the person
        // renderer is introduced. For now Create remains the final card.
        const createPerson=`<button class="cbv2-environment-project-library-preview-256 cbv2-environment-new-card-257" id="cbv2NewPerson329" type="button" aria-label="Create Person">${createImage}</button>`;
        return `<div class="cbv2-object-workspace-content-185 cbv2-environment-library-content-255"><div class="cbv2-environment-project-library-256" aria-label="People Library">${createPerson}</div></div>`;
      }

      // New-person mode: Person and Status stay in the context bar while the
      // drawer becomes the Skin Library. Dragging/placing a skin will be the
      // confirmation gesture in the placement pass.
      const skins=Array.isArray(state.environmentSkins328)?state.environmentSkins328:[];
      const skinCards=skins.map((skin,index)=>{
        const label=String(skin.name||`Skin ${index+1}`);
        const draft=skin.status!=='ready';
        return `<button class="cbv2-environment-project-library-preview-256 cbv2-skin-card-328 ${draft?'is-draft-328':'is-ready-328'}" type="button" data-environment-skin-id-328="${escapeAttr(skin.id)}" data-skin-drag-source-330="true" aria-label="${draft?'Draft skin':'Skin'} ${escapeAttr(label)}"><span class="cbv2-skin-card-image-328"><img src="${escapeAttr(skin.image)}" alt="" draggable="false"></span>${draft?'<span class="cbv2-skin-draft-glow-329" aria-hidden="true"></span>':''}</button>`;
      }).join('');
      const createSkin=`<button class="cbv2-environment-project-library-preview-256 cbv2-environment-new-card-257" id="cbv2NewSkin328" type="button" aria-label="Create Skin">${createImage}</button>`;
      return `<div class="cbv2-object-workspace-content-185 cbv2-environment-library-content-255"><div class="cbv2-environment-project-library-256" aria-label="Skin Library">${skinCards}${createSkin}</div><input id="cbv2SkinImportInput328" type="file" accept="image/png,image/jpeg,image/webp" hidden></div>`;
    }
    if(context==='objects'){
      const createCard=`<button class="cbv2-environment-project-library-preview-256 cbv2-environment-new-card-257" type="button" aria-label="Create Object">${createImage}</button>`;
      return `<div class="cbv2-object-workspace-content-185 cbv2-environment-library-content-255"><div class="cbv2-environment-project-library-256" aria-label="Objects">${createCard}</div></div>`;
    }
    const projectLibrary=environments.map((env,index)=>{
      const label=String(env.name||env.background?.name||`Environment ${index+1}`);
      const librarySelected=String(env.id)===String(cbv2SelectedEnvironmentLibraryId425||'');
      return `<button class="cbv2-environment-project-library-preview-256 ${env.id===state.activeEnvironmentId257?'is-active-257':''} ${librarySelected?'is-library-selected-425':''}" type="button" data-project-library-environment-id="${escapeAttr(env.id)}" aria-label="Select ${escapeAttr(label)}" title="${escapeAttr(label)}" aria-pressed="${librarySelected?'true':'false'}">${cbv2EnvironmentPreviewMarkup257(env)}<small>${escapeHTML(label)}</small></button>`;
    }).join('');
    const createCard=`<button class="cbv2-environment-project-library-preview-256 cbv2-environment-new-card-257" id="cbv2NewEnvironment257" type="button" aria-label="Create Environment">${createImage}</button>`;
    return `<div class="cbv2-object-workspace-content-185 cbv2-environment-library-content-255"><div class="cbv2-environment-project-library-256" aria-label="Environments">${projectLibrary}${createCard}</div><input id="cbv2EnvironmentImportInput255" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden></div>`;
  }

  function renderCBV2EnvironmentProject(person, state) {
    const toolbarMode=state.toolbarLayout?.mode||'top';
    const collection=cbv2EnsureEnvironmentCollection257(state);
    const environments=collection.list, activeEnvironment=collection.active;
    const worldGroupRuntime427=cbv2EnsureWorldGroupAsset427(state);
    if(cbv2SelectedEnvironmentLibraryId425&&!environments.some(environment=>String(environment.id)===String(cbv2SelectedEnvironmentLibraryId425))){
      cbv2SelectedEnvironmentLibraryId425=null;
    }
    const selectedLibraryEnvironment425=environments.find(environment=>String(environment.id)===String(cbv2SelectedEnvironmentLibraryId425||''))||null;
    const viewMode=['project','focused','environment'].includes(state.environmentViewMode255)?state.environmentViewMode255:'environment';
    const projectMode=viewMode!=='environment';
    const libraryOpen=Boolean(state.environmentLibraryOpen255);
    const activeCategory=['Textures','Colors','Uploads','Saved'].includes(state.environmentLibraryCategory255)?state.environmentLibraryCategory255:'Textures';
    const items=cbv2EnvironmentLibraryItems255(state,activeCategory);
    const activeBackground=activeEnvironment?.background||null;
    state.environmentActiveBackground255=activeBackground;
    const interactionMode=['navigate','layout','image'].includes(state.environmentInteractionMode359)?state.environmentInteractionMode359:'navigate';
    const environmentPrimaryMode381=cbv2NormalizeEnvironmentPrimaryMode381(state);
    if(!coreModeInitialized417){
      coreModeInitialized417=true;
      enterCoreBuildMode417(state);
    }
    state.storyMode378=Boolean(state.storyMode378);
    state.coreContextMode410=['project','environment','concept'].includes(state.coreContextMode410)?state.coreContextMode410:'environment';
    state.coreProjectNameEditing410=Boolean(state.coreProjectNameEditing410);
    state.coreProjectNameArmed410=Boolean(state.coreProjectNameArmed410);
    state.coreProjectLibraryOpen410=Boolean(state.coreProjectLibraryOpen410);
    if(!state.storyMode378){
      state.coreContextMode410='environment';
      state.coreProjectLibraryOpen410=false;
      state.coreProjectNameEditing410=false;
      state.environmentLibraryContext381=['environments','people','objects'].includes(state.environmentLibraryContext381)?state.environmentLibraryContext381:'environments';
    }else if(state.coreContextMode410==='environment'){
      state.coreContextMode410='project';
    }
    const libraryContext381=state.storyMode378
      ? (state.coreProjectLibraryOpen410?'projects':'concept')
      : state.environmentLibraryContext381;

    /* BBP Core v3.10.44 — Environment visual-mode contract.
       These classes are derived exclusively from the existing authoritative
       state. They do not create a second mode system and intentionally make no
       visual or interaction changes in this pass. Future boundary, shadow,
       selection, and object presentation rules should target this contract
       instead of independently reading legacy :has() selectors or guessing
       from individual toolbar buttons. */
    const environmentToolMode381=state.environmentToolMode380;
    const environmentModeClasses381=[
      environmentPrimaryMode381==='boundary'?'is-boundary-tool-active':'is-boundary-tool-inactive',
      environmentPrimaryMode381==='navigate'?'is-navigate-context':'',
      environmentPrimaryMode381==='person'?'is-person-context':'',
      environmentPrimaryMode381==='object'?'is-object-context':'',
      environmentPrimaryMode381==='select'?'is-select-context':'',
      environmentPrimaryMode381==='person'&&state.environmentPersonFocused400?'is-person-focus-active-400':''
    ].filter(Boolean).join(' ');

    const imageEditing=interactionMode==='image'&&activeBackground?.type==='image';
    const camera=state.environmentCamera258||{x:0,y:0,scale:1};
    const blocks=environments.map(env=>{
      const focused=env.id===state.activeEnvironmentId257&&viewMode==='focused';
      const active=env.id===state.activeEnvironmentId257;
      const editable=active&&viewMode==='environment';
      const content=cbv2EnvironmentImageCanvasMarkup360(env,editable);
      const groupedBoundaryIds381=Array.isArray(state.environmentBoundaryGroupSelection381)?state.environmentBoundaryGroupSelection381:[];
      const boundaryMarkup=active&&viewMode==='environment'?(env.boundaries||[]).sort((a,b)=>(a.layer||0)-(b.layer||0)).map(boundary=>{
        const selected=boundary.id===state.environmentSelectedBlockId380;
        const editing=selected&&boundary.id===state.environmentEditingBlockId380;
        const grouped=groupedBoundaryIds381.includes(boundary.id);
        const handles=editing?`<span class="cbv2-boundary-handle-381 is-nw" data-boundary-resize="nw"></span><span class="cbv2-boundary-handle-381 is-ne" data-boundary-resize="ne"></span><span class="cbv2-boundary-handle-381 is-sw" data-boundary-resize="sw"></span><span class="cbv2-boundary-handle-381 is-se" data-boundary-resize="se"></span>`:'';
        const crop=boundary.crop&&env.background?.type==='image'&&env.background?.image
          ? `<span class="cbv2-boundary-crop-381" aria-hidden="true"><img src="${escapeAttr(env.background.image)}" alt="" draggable="false" style="left:${-(Number(boundary.crop.x)||0)/Math.max(.001,Number(boundary.crop.width)||1)*100}%;top:${-(Number(boundary.crop.y)||0)/Math.max(.001,Number(boundary.crop.height)||1)*100}%;width:${10000/Math.max(.001,Number(boundary.crop.width)||1)}%;height:${10000/Math.max(.001,Number(boundary.crop.height)||1)}%"></span>`:'';
        const hasPerson401=boundary?.content?.type==='person'&&boundary.content.personId;
        return `<span class="cbv2-environment-boundary-381 ${hasPerson401?'has-person-401':''} ${selected?'is-selected-381':''} ${editing?'is-editing-381':''} ${grouped?'is-group-selected-381':''} ${crop?'is-crop-381':''}" data-environment-boundary-id="${escapeAttr(boundary.id)}" style="left:${Number(boundary.x)}%;top:${Number(boundary.y)}%;width:${Number(boundary.width)}%;height:${Number(boundary.height)}%;z-index:${10+(Number(boundary.layer)||0)}">${crop}${handles}</span>`;
      }).join(''):'';
      const peopleMarkup=active&&viewMode==='environment'?(state.environmentPeople329||[]).filter(item=>item.environmentId===env.id&&!item.boundaryId).map(item=>{
        const skin=(state.environmentSkins328||[]).find(entry=>entry.id===item.skinId);
        if(!skin)return'';
        return `<span class="cbv2-environment-person-330 cbv2-world-hit-target-423 ${skin.status==='draft'?'is-draft-330':'is-ready-330'} ${item.id===state.environmentSelectedPersonId400?'is-selected-400':''} ${libraryContext381==='people'?'is-person-interactive-400':''}" data-environment-person-id-330="${escapeAttr(item.id)}" style="left:${Number(item.x)}%;top:${Number(item.y)}%;width:${Number(item.width)}%;height:${Number(item.height)}%" aria-label="Placed person"></span>`;
      }).join(''):'';
      const boundaryPeopleMarkup=active&&viewMode==='environment'?(env.boundaries||[]).map(boundary=>{
        const personId=boundary?.content?.type==='person'?boundary.content.personId:null;
        const item=(state.environmentPeople329||[]).find(entry=>entry.id===personId);
        const skin=item&&(state.environmentSkins328||[]).find(entry=>entry.id===item.skinId);
        if(!item||!skin)return'';
        return `<span class="cbv2-environment-boundary-person-330 cbv2-world-hit-target-423 ${skin.status==='draft'?'is-draft-330':'is-ready-330'} ${item.id===state.environmentSelectedPersonId400?'is-selected-400':''} ${libraryContext381==='people'?'is-person-interactive-400':''}" data-boundary-person-id-330="${escapeAttr(item.id)}" style="left:${Number(boundary.x)}%;top:${Number(boundary.y)}%;width:${Number(boundary.width)}%;height:${Number(boundary.height)}%;z-index:${11+(Number(boundary.layer)||0)}" aria-label="Placed person"></span>`;
      }).join(''):'';
      const resizeHandles=interactionMode==='layout'&&active?`<span class="cbv2-world-resize-handle-359 is-nw" data-world-resize="nw"></span><span class="cbv2-world-resize-handle-359 is-ne" data-world-resize="ne"></span><span class="cbv2-world-resize-handle-359 is-sw" data-world-resize="sw"></span><span class="cbv2-world-resize-handle-359 is-se" data-world-resize="se"></span>`:'';
      return `<button class="cbv2-project-environment-block-257 cbv2-camera-environment-258 cbv2-world-plate-359 ${active?'is-active-257':''} ${focused?'is-focused-256':''} ${editable?'is-editable-258':''}" type="button" data-project-environment-id="${escapeAttr(env.id)}" style="left:${Number(env.x)*CBV2_ENV_WORLD_SCALE_258}px;top:${Number(env.y)*CBV2_ENV_WORLD_SCALE_258}px;width:${cbv2EnvironmentPixelWidth359(env)}px;height:${cbv2EnvironmentPixelHeight359(env)}px" aria-label="World region. Tap once to focus and twice to enter.">${content}${boundaryMarkup}${boundaryPeopleMarkup}${peopleMarkup}${resizeHandles}</button>`;
    }).join('');
    const seams=cbv2EnvironmentSeamMarkup310(environments,interactionMode);
    const workflowPhase372=['build','populate'].includes(state.environmentPhase372)?state.environmentPhase372:'build';
    return `<section class="cbv2-screen cbv2-placement-stage cbv2-layout-116 cbv2-layout-117 cbv2-environment-project-255 toolbar-${escapeAttr(toolbarMode)} is-${viewMode}-view-256 is-${interactionMode}-mode-359 ${environmentModeClasses381}" data-stage="environment" data-editor-mode="Environment" data-environment-view="${viewMode}" data-environment-interaction="${interactionMode}" data-environment-tool="${escapeAttr(environmentToolMode381)}" data-environment-primary-mode="${escapeAttr(environmentPrimaryMode381)}" data-environment-phase="${workflowPhase372}" data-environment-library-context="${escapeAttr(libraryContext381)}">
      ${cbv2EnvironmentBackdropMarkup()}<div class="cbv2-top-swipe-zone-116" id="cbv2TopSwipeZone116" aria-hidden="true"></div>${renderCBV2Toolbar(state,'environment')}
      ${state.coreContextMode410==='project'
        ? cbv2CoreProjectContextMarkup410(state)
        : state.coreContextMode410==='concept'
          ? cbv2CoreConceptProgressMarkup411()
          : state.environmentPersonCreateMode321
          ? `<div class="cbv2-environment-mode-switch-359 cbv2-person-create-context-321" role="toolbar" aria-label="Create person"><button type="button" id="cbv2CreatePersonName321"><span>${escapeHTML(state.environmentPersonDraft321?.name||'Person')}</span></button><button type="button" id="cbv2CreatePersonStatus321"><span>${escapeHTML(state.environmentPersonDraft321?.status||'Status')}</span></button></div>`
          : `<div class="cbv2-environment-mode-switch-359" role="toolbar" aria-label="Environment context">${selectedLibraryEnvironment425&&libraryContext381==='environments'
            ? `<button type="button" data-environment-library-action-425="open"><span>Open</span></button><button type="button" data-environment-library-action-425="delete"><span>Delete</span></button>`
            : state.environmentToolMode380==='boundary'
            ? `<button type="button" data-boundary-tool-381="draw" class="${(state.environmentBoundarySubmode381||'draw')==='draw'?'is-active':''}"><span>Draw</span></button><button type="button" data-boundary-tool-381="crop" class="${state.environmentBoundarySubmode381==='crop'?'is-active':''}"><span>Crop</span></button><button type="button" data-boundary-tool-381="group" class="${state.environmentBoundarySubmode381==='group'?'is-active':''}"><span>Group</span></button>`
            : interactionMode==='layout'
              ? `<button type="button" class="is-active cbv2-context-wide-381" disabled><span>Moving Environments</span></button>`
            : state.environmentEditingBlockId380
              ? `<button type="button" class="is-active" disabled><span>Move</span></button><button type="button" disabled><span>Resize</span></button><button type="button" data-boundary-context="delete"><span>Delete</span></button>`
              : `<button type="button" data-boundary-context="navigate" data-environment-library-context="environments" class="${libraryContext381==='environments'?'is-active':''}"><span>Navigate</span></button><button type="button" data-environment-library-context="people" class="${libraryContext381==='people'?'is-active':''}"><span>Person</span></button><button type="button" data-environment-library-context="objects" class="${libraryContext381==='objects'?'is-active':''}"><span>Object</span></button>`}</div>`}
      <main class="cbv2-environment-project-stage-255" aria-label="Environment workspace"><div class="cbv2-environment-project-canvas-255 cbv2-environment-workspace-256" id="cbv2EnvironmentProjectCanvas255"><canvas class="cbv2-environment-world-viewport-423" id="cbv2EnvironmentWorldViewport423" aria-hidden="true"></canvas><div class="cbv2-environment-camera-scene-258" id="cbv2EnvironmentCameraScene258" style="transform:translate3d(${Number(camera.x)||0}px,${Number(camera.y)||0}px,0) scale(${Number(camera.scale)||1})">${blocks}${seams}</div>${cbv2WorldGroupLoadingMarkup427(worldGroupRuntime427)}</div></main>
      <aside class="bbp-shared-glass-card-124 cbv2-environment-library-255 ${libraryOpen?'is-open-255':'is-collapsed-255'}" id="cbv2EnvironmentLibrary255" aria-label="${libraryContext381==='projects'?'Project':libraryContext381==='concept'?'Concept':libraryContext381==='people'?'People':libraryContext381==='objects'?'Object':projectMode?'Project':'Environment'} Library" aria-expanded="${libraryOpen?'true':'false'}"><button class="cbv2-object-workspace-handle-185 cbv2-environment-library-grip-255" id="cbv2EnvironmentLibraryGrip255" type="button" aria-label="${libraryOpen?'Collapse':'Open'} Library"><span aria-hidden="true"></span></button>${cbv2EnvironmentDrawerMarkup258(state,projectMode,imageEditing,activeCategory,items,environments,activeBackground)}</aside>
    </section>`;
  }

  function bindCBV2EnvironmentProject255(overlay, person, state) {
    cbv2EnsureEnvironmentCollection257(state);

    bindCBV2Toolbar116(overlay, person, state);

    const active=()=>state.environments257.find(env=>env.id===state.activeEnvironmentId257)||state.environments257[0]||null;
    const camera=state.environmentCamera258 ||= {x:0,y:0,scale:1,mode:state.environmentViewMode255||'environment',activeEnvironmentId:state.activeEnvironmentId257,isAnimating:false};

    /* BBP Core v3.10.6 — Boundary mode is a pure input-mode toggle.
       It must not change view mode, active Environment, camera mode, camera
       target, scale, or translation. Re-render only updates toolbar/context UI
       while the existing camera transform is preserved byte-for-byte. */
    const boundaryButton381=overlay.querySelector('#cbv2Boundary380');
    boundaryButton381?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      const activating=cbv2DeriveEnvironmentPrimaryMode381(state)!=='boundary';
      cbv2SetEnvironmentPrimaryMode381(state,activating?'boundary':'navigate');
      state.environmentWorkspaceEditing380=false;
      state.environmentDrawMode380=false;

      // Deliberately do not call goEnvironment(), fit-to-content, focus, or
      // mutate environmentViewMode255/camera. The current framing is the lock.
      touchProject();
      renderCharacterBuilder31();
    });

    overlay.querySelectorAll('[data-boundary-tool-381]').forEach(button=>{
      button.addEventListener('click',event=>{
        event.preventDefault();event.stopPropagation();
        const mode=button.getAttribute('data-boundary-tool-381');
        if(!['draw','crop','group'].includes(mode))return;
        state.environmentBoundarySubmode381=mode;
        state.environmentSelectedBlockId380=null;
        state.environmentEditingBlockId380=null;
        if(mode!=='group')state.environmentBoundaryGroupSelection381=[];
        touchProject();renderCharacterBuilder31();
      });
    });

    const library=overlay.querySelector('#cbv2EnvironmentLibrary255'), grip=overlay.querySelector('#cbv2EnvironmentLibraryGrip255'), close=overlay.querySelector('#cbv2EnvironmentLibraryClose255'), canvas=overlay.querySelector('#cbv2EnvironmentProjectCanvas255'), scene=overlay.querySelector('#cbv2EnvironmentCameraScene258');
    if(!library||!grip||!canvas||!scene)return;
    let animationFrame=0, animationToken=0, pinch=null, blockDrag=null, suppressTapUntil=0;
    let worldRenderer423=null;
    let cameraSessionDisposed403=false;

    /* BBP Core v3.11.23 — Person Focus reuses the world renderer.
       The renderer captures one Environment-only viewport frame, pre-blurs it
       once, and continues drawing people above that fixed bitmap. No full image
       DOM or second live camera surface remains in the focus path. */
    const clearPersonFocusBackdrop401=()=>{
      worldRenderer423?.clearEnvironmentBackdrop();
      overlay.classList.remove('is-person-focus-transitioning-401');
    };
    const buildPersonFocusBackdrop401=()=>Boolean(worldRenderer423?.freezeEnvironmentBackdrop());
    if(state.environmentPersonFocused400){
      requestAnimationFrame(()=>buildPersonFocusBackdrop401());
    }

    // v3.7.3: each build-mode button swallows itself independently.
    // The context-bar shell remains fixed; only its three children animate.
    const contextBar373=overlay.querySelector('.cbv2-environment-mode-switch-359');
    if(contextBar373?.classList.contains('is-entering-373')){
      window.setTimeout(()=>{
        contextBar373.classList.remove('is-entering-373');
        cbv2EnvironmentContextEntrance373=false;
      },560);
    }
    overlay.querySelector('#cbv2EnvironmentContinue372')?.addEventListener('click',()=>{
      const environment=active();
      const hasOverviewImage=Boolean(environment?.background?.type==='image'&&cbv2EnvironmentDisplayImage420(environment));
      if(!hasOverviewImage||state.environmentPhase372==='populate'||contextBar373?.classList.contains('is-swallowing-373'))return;

      const buttons=[...(contextBar373?.querySelectorAll('button')||[])];
      if(buttons.length!==3){
        state.environmentPhase372='populate';
        state.environmentPhaseChangedAt372=Date.now();
        touchProject();
        renderCharacterBuilder31();
        return;
      }

      contextBar373.classList.add('is-swallowing-373');
      contextBar373.setAttribute('aria-busy','true');
      buttons.forEach((button,index)=>button.style.setProperty('--swallow-index-373',String(index)));

      let finished=false;
      const commitPopulatePhase373=()=>{
        if(finished)return;
        finished=true;
        state.environmentPhase372='populate';
        state.environmentPhaseChangedAt372=Date.now();
        cbv2EnvironmentContextEntrance373=true;
        touchProject();
        renderCharacterBuilder31();
      };
      buttons.at(-1)?.addEventListener('animationend',commitPopulatePhase373,{once:true});
      window.setTimeout(commitPopulatePhase373,760);
    });
    // Natural image dimensions are synchronized by the viewport renderer when its source decodes.

    /* BBP Core v3.10.54 — authoritative frame-budgeted camera.
       Input updates logical camera state immediately, but the DOM receives at
       most one transform write per display frame. Expensive glass, blur, and
       shadow effects are suspended only while the camera is actively moving. */
    const clampCameraScale382=value=>Math.max(CBV2_ENVIRONMENT_CAMERA_382.minScale,Math.min(CBV2_ENVIRONMENT_CAMERA_382.maxScale,Number(value)||1));
    let cameraRenderFrame403=0;
    let cameraMotionTimer403=0;
    let navigationPanFrame362=0;
    let cachedViewport403=null;
    const readViewport403=()=>{
      const r=canvas.getBoundingClientRect();
      return cachedViewport403={rect:r,width:r.width,height:r.height,centerX:r.width/2,centerY:r.height/2};
    };
    const viewport=()=>cachedViewport403||readViewport403();
    const invalidateViewport403=()=>{cachedViewport403=null;worldRenderer423?.schedule();};
    const beginCameraMotion403=()=>{
      window.clearTimeout(cameraMotionTimer403);
      overlay.classList.add('is-camera-interacting-403');
      worldRenderer423?.setMotion(true);
    };
    const finishCameraMotion403=(delay=110)=>{
      window.clearTimeout(cameraMotionTimer403);
      cameraMotionTimer403=window.setTimeout(()=>{
        overlay.classList.remove('is-camera-interacting-403');
        worldRenderer423?.setMotion(false);
      },delay);
    };
    const flushCamera403=()=>{
      cameraRenderFrame403=0;
      camera.scale=clampCameraScale382(camera.scale);
      scene.style.transform=`translate3d(${camera.x}px,${camera.y}px,0) scale(${camera.scale})`;
      scene.dataset.cameraScale=String(camera.scale);
      worldRenderer423?.schedule();
    };
    const applyCamera=({immediate=false}={})=>{
      if(immediate){
        if(cameraRenderFrame403)cancelAnimationFrame(cameraRenderFrame403);
        flushCamera403();
        return;
      }
      if(!cameraRenderFrame403)cameraRenderFrame403=requestAnimationFrame(flushCamera403);
    };
    const cancelAnimation=()=>{
      animationToken++;
      if(animationFrame)cancelAnimationFrame(animationFrame);
      animationFrame=0;
      camera.isAnimating=false;
      scene.classList.remove('is-camera-moving-258');
      finishCameraMotion403();
    };
    const cleanupEnvironmentCamera403=()=>{
      if(cameraSessionDisposed403)return;
      cameraSessionDisposed403=true;
      window.removeEventListener('resize',invalidateViewport403);
      window.clearTimeout(cameraMotionTimer403);
      if(cameraRenderFrame403)cancelAnimationFrame(cameraRenderFrame403);
      if(animationFrame)cancelAnimationFrame(animationFrame);
      if(navigationPanFrame362)cancelAnimationFrame(navigationPanFrame362);
      worldRenderer423?.destroy();
      if(window.__bbpEnvironmentCameraCleanup403===cleanupEnvironmentCamera403)delete window.__bbpEnvironmentCameraCleanup403;
    };
    window.addEventListener('resize',invalidateViewport403,{passive:true});
    window.__bbpEnvironmentCameraCleanup403=cleanupEnvironmentCamera403;
    const targetForBounds=(bounds,{paddingX=54,paddingTop=54,paddingBottom=54,maxScale=2.4}={})=>{
      const v=viewport();
      const availW=Math.max(120,v.width-paddingX*2);
      const availH=Math.max(120,v.height-paddingTop-paddingBottom);
      const scale=clampCameraScale382(Math.min(maxScale,availW/Math.max(1,bounds.width),availH/Math.max(1,bounds.height)));
      const focalX=v.width*.5;
      const focalY=paddingTop+availH*.5;
      return {scale,x:focalX-bounds.centerX*scale,y:focalY-bounds.centerY*scale};
    };
    const projectTarget=()=>targetForBounds(cbv2EnvironmentWorldBounds258(state.environments257),{paddingX:state.environments257.length===1?82:58,paddingTop:state.environments257.length===1?82:58,paddingBottom:state.environments257.length===1?82:58,maxScale:CBV2_ENVIRONMENT_CAMERA_382.projectMaxScale});
    const environmentBounds=env=>{const width=cbv2EnvironmentPixelWidth359(env),height=cbv2EnvironmentPixelHeight359(env);return {left:env.x*CBV2_ENV_WORLD_SCALE_258-width/2,top:env.y*CBV2_ENV_WORLD_SCALE_258-height/2,width,height,centerX:env.x*CBV2_ENV_WORLD_SCALE_258,centerY:env.y*CBV2_ENV_WORLD_SCALE_258};};
    const environmentTarget=env=>targetForBounds(environmentBounds(env),{paddingX:46,paddingTop:46,paddingBottom:46,maxScale:CBV2_ENVIRONMENT_CAMERA_382.environmentMaxScale});
    const focusTarget=env=>{const wide=projectTarget(),close=environmentTarget(env);return {x:wide.x+(close.x-wide.x)*.52,y:wide.y+(close.y-wide.y)*.52,scale:wide.scale+(close.scale-wide.scale)*.52};};
    const setCamera382=(next,{persist=false,immediate=false}={})=>{
      camera.x=Number(next.x)||0;
      camera.y=Number(next.y)||0;
      camera.scale=clampCameraScale382(next.scale);
      applyCamera({immediate});
      if(persist)touchProject();
    };
    const panCamera382=(origin,dx,dy)=>setCamera382({x:origin.x+dx,y:origin.y+dy,scale:origin.scale});
    const zoomCameraAt382=(clientX,clientY,nextScale)=>{
      const v=viewport(),scale=clampCameraScale382(nextScale);
      const localX=clientX-v.rect.left,localY=clientY-v.rect.top;
      const worldX=(localX-camera.x)/camera.scale,worldY=(localY-camera.y)/camera.scale;
      setCamera382({scale,x:localX-worldX*scale,y:localY-worldY*scale});
    };
    worldRenderer423=cbv2BindEnvironmentWorldRenderer423({overlay,canvas,scene,state,camera,getViewport:viewport});
    worldRenderer423?.schedule();
    const animateCamera=(target,{duration=560,onComplete}={})=>{
      cancelAnimation();
      const final={x:Number(target.x)||0,y:Number(target.y)||0,scale:clampCameraScale382(target.scale)};
      const token=++animationToken;
      const start={x:camera.x,y:camera.y,scale:camera.scale};
      const distance=Math.hypot(final.x-start.x,final.y-start.y)+Math.abs(final.scale-start.scale)*220;
      const actual=Math.max(260,Math.min(720,duration+distance*.08));
      const begun=performance.now();
      camera.isAnimating=true;
      scene.classList.add('is-camera-moving-258');
      beginCameraMotion403();
      const frame=now=>{
        if(token!==animationToken)return;
        const p=Math.min(1,(now-begun)/actual),e=1-Math.pow(1-p,3);
        setCamera382({x:start.x+(final.x-start.x)*e,y:start.y+(final.y-start.y)*e,scale:start.scale+(final.scale-start.scale)*e});
        if(p<1)animationFrame=requestAnimationFrame(frame);
        else{
          animationFrame=0;
          camera.isAnimating=false;
          scene.classList.remove('is-camera-moving-258');
          setCamera382(final,{persist:true,immediate:true});
          finishCameraMotion403();
          onComplete?.();
        }
      };
      animationFrame=requestAnimationFrame(frame);
    };
    const finishMode=(mode,env)=>{state.environmentViewMode255=mode;camera.mode=mode;camera.activeEnvironmentId=env?.id||state.activeEnvironmentId257;state.environmentLibraryOpen255=false;touchProject();renderCharacterBuilder31();};
    const goProject=()=>animateCamera(projectTarget(),{duration:620,onComplete:()=>finishMode('project',active())});
    const goFocus=env=>{state.activeEnvironmentId257=env.id;state.environmentActiveBackground255=env.background||null;camera.activeEnvironmentId=env.id;animateCamera(focusTarget(env),{duration:390,onComplete:()=>finishMode('focused',env)});};
    const goEnvironment=env=>{state.activeEnvironmentId257=env.id;state.environmentActiveBackground255=env.background||null;camera.activeEnvironmentId=env.id;library.classList.add('is-camera-quiet-258');animateCamera(environmentTarget(env),{duration:620,onComplete:()=>finishMode('environment',env)});};
    const currentMode=state.environmentViewMode255||'environment';
    // Initialize only a genuinely missing/invalid camera. Ordinary state renders
    // (tool toggles, boundary selection, move, resize, delete, context changes)
    // must preserve the user's exact camera transform. Explicit goProject(),
    // goFocus(), and goEnvironment() calls remain the only fit/focus paths.
    if(!Number.isFinite(camera.scale)||camera.scale<=0){
      Object.assign(camera,currentMode==='environment'?environmentTarget(active()):currentMode==='focused'?focusTarget(active()):projectTarget());
      applyCamera();
    }

    // v3.10.39 — frame a newly imported Environment only after its new
    // canvas and library layout exist. Two animation frames allow browser
    // layout to settle before deriving the camera destination.
    const pendingCameraTargetId402=String(state.environmentPendingCameraTargetId402||'');
    if(pendingCameraTargetId402){
      const pendingEnvironment402=state.environments257.find(env=>env.id===pendingCameraTargetId402);
      state.environmentPendingCameraTargetId402=null;
      if(pendingEnvironment402){
        requestAnimationFrame(()=>requestAnimationFrame(()=>{
          if(!scene.isConnected||!canvas.isConnected)return;
          Object.assign(camera,environmentTarget(pendingEnvironment402),{activeEnvironmentId:pendingEnvironment402.id,mode:'environment',isAnimating:false});
          applyCamera();
          touchProject();
        }));
      }
    }

    const persist=()=>{const env=active();if(env)env.background=state.environmentActiveBackground255||env.background||null;touchProject();};
    const rerender=()=>{persist();renderCharacterBuilder31();};
    const setLibraryOpen=(open,{save=true}={})=>{state.environmentLibraryOpen255=!!open;library.classList.toggle('is-open-255',!!open);library.classList.toggle('is-collapsed-255',!open);library.setAttribute('aria-expanded',open?'true':'false');if(save)persist();};
    grip.addEventListener('click',()=>setLibraryOpen(!library.classList.contains('is-open-255')));close?.addEventListener('click',()=>setLibraryOpen(false));
    let drawer=null;grip.addEventListener('pointerdown',e=>{drawer={id:e.pointerId,y:e.clientY,open:library.classList.contains('is-open-255')};grip.setPointerCapture?.(e.pointerId);e.preventDefault();});grip.addEventListener('pointerup',e=>{if(!drawer||drawer.id!==e.pointerId)return;setLibraryOpen(drawer.open?(e.clientY-drawer.y)<62:(e.clientY-drawer.y)<-22);drawer=null;});grip.addEventListener('pointercancel',()=>drawer=null);


    const openCoreProjectLibrary410=()=>{
      if(!state.coreProjectLibraryOpen410){
        state.corePreviousLibraryContext410=['environments','people','objects'].includes(state.environmentLibraryContext381)
          ? state.environmentLibraryContext381
          : 'environments';
      }
      state.coreContextMode410='project';
      state.coreProjectLibraryOpen410=true;
      state.environmentLibraryOpen255=true;
      state.coreProjectNameEditing410=false;
      renderCharacterBuilder31();
    };
    const projectNameButton410=overlay.querySelector('#cbv2CoreProjectName410');
    projectNameButton410?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      openCoreProjectLibrary410();
    });
    const renameButton410=overlay.querySelector('#cbv2CoreRename410');
    renameButton410?.addEventListener('pointerdown',event=>{
      /* Keep the rename gesture inside Project context. Preventing the
         pointer sequence here stops the canvas/context ownership handlers
         from treating the same gesture as an Environment interaction. */
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    });
    renameButton410?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      const project=activeProject();
      const nameButton=overlay.querySelector('#cbv2CoreProjectName410');
      if(!project||!nameButton)return;

      state.coreContextMode410='project';
      state.coreProjectLibraryOpen410=false;
      state.environmentLibraryOpen255=false;
      state.coreProjectNameEditing410=true;

      /* Rename in place instead of rebuilding the complete Core page. A full
         render during the rename-button click allowed the same pointer gesture
         to fall through to Environment context handlers. */
      const input=document.createElement('input');
      input.className='cbv2-core-project-name-input-410';
      input.id='cbv2CoreProjectNameInput410';
      input.type='text';
      input.value=String(project.name||'Untitled Project');
      input.setAttribute('aria-label','Project name');
      nameButton.replaceWith(input);
      input.focus();
      input.select();

      const originalName=String(project.name||'Untitled Project');
      const finish=(save)=>{
        if(!state.coreProjectNameEditing410)return;
        if(save){
          project.name=input.value.trim()||'Untitled Project';
          project.updatedAt=Date.now();
          saveState();
        }else{
          project.name=originalName;
        }
        state.coreProjectNameEditing410=false;
        state.coreContextMode410='project';
        renderCharacterBuilder31();
      };
      input.addEventListener('keydown',keyEvent=>{
        if(keyEvent.key==='Enter'){
          keyEvent.preventDefault();
          keyEvent.stopPropagation();
          finish(true);
        }else if(keyEvent.key==='Escape'){
          keyEvent.preventDefault();
          keyEvent.stopPropagation();
          finish(false);
        }
      });
    });
    const projectNameInput410=overlay.querySelector('#cbv2CoreProjectNameInput410');
    if(projectNameInput410){
      projectNameInput410.focus();
      projectNameInput410.select();
      const originalName410=activeProject()?.name||'Untitled Project';
      projectNameInput410.addEventListener('keydown',event=>{
        if(event.key==='Enter'){
          event.preventDefault();
          const project=activeProject();
          if(!project)return;
          project.name=projectNameInput410.value.trim()||'Untitled Project';
          project.updatedAt=Date.now();
          state.coreProjectNameEditing410=false;
          saveState();
          renderCharacterBuilder31();
        }else if(event.key==='Escape'){
          event.preventDefault();
          projectNameInput410.value=originalName410;
          state.coreProjectNameEditing410=false;
          renderCharacterBuilder31();
        }
      });
      projectNameInput410.addEventListener('blur',()=>{
        if(!state.coreProjectNameEditing410)return;
        state.coreProjectNameEditing410=false;
        renderCharacterBuilder31();
      });
    }
    overlay.querySelector('#cbv2CoreSettings410')?.addEventListener('click',event=>{
      event.preventDefault();event.stopPropagation();
      els.environmentSettingsOverlay86?.classList.add('is-open');
      els.environmentSettingsOverlay86?.setAttribute('aria-hidden','false');
      els.appShell?.classList.add('modal-open');
    });
    const activateCoreProject410=projectId=>{
      const selectedProject=selectProjectById(projectId);
      if(!selectedProject)return;

      state.storyMode378=true;
      state.coreContextMode410='concept';
      state.coreProjectNameEditing410=false;
      state.coreProjectLibraryOpen410=false;
      state.environmentLibraryOpen255=false;
      renderCharacterBuilder31();
    };

    const projectRail410=overlay.querySelector('.cbv2-core-project-library-410');
    projectRail410?.querySelectorAll('[data-core-project-id-410]').forEach(card=>{
      card.addEventListener('click',event=>{
        event.preventDefault();
        event.stopPropagation();
        activateCoreProject410(card.getAttribute('data-core-project-id-410'));
      });
    });

    projectRail410?.addEventListener('wheel',event=>{
      const delta=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
      if(!delta)return;
      projectRail410.scrollLeft+=delta;
      event.preventDefault();
      event.stopPropagation();
    },{passive:false});
    overlay.querySelector('#cbv2CoreNewProject410')?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      createProjectAndSelect('Untitled Project');
      state.coreProjectNameArmed410=false;
      state.coreProjectNameEditing410=true;
      state.coreProjectLibraryOpen410=false;
      state.environmentLibraryContext381=state.corePreviousLibraryContext410||'environments';
      state.environmentLibraryOpen255=false;
      renderCharacterBuilder31();
    });

    if(state.coreContextMode410==='concept'){
      const concept=activeConcept();
      ensureConceptDefaults(concept);
      const savedIndex=Number(concept.ui?.sectionIndex);
      if(Number.isInteger(savedIndex))activeSectionIndex=clamp(savedIndex,0,sectionDefs.length-1);

      els.progressTrack=overlay.querySelector('#cbv2CoreConceptProgressTrack411');
      els.sectionCounter=overlay.querySelector('#cbv2CoreConceptSectionCounter411');
      els.completeCounter=overlay.querySelector('#cbv2CoreConceptCompleteCounter411');
      els.conceptStage=overlay.querySelector('#cbv2CoreConceptStage411');
      els.prevCard=overlay.querySelector('#cbv2CoreConceptPrevCard411');
      els.activeCard=overlay.querySelector('#cbv2CoreConceptActiveCard411');
      els.nextCard=overlay.querySelector('#cbv2CoreConceptNextCard411');
      els.edgeUp=overlay.querySelector('#cbv2CoreConceptEdgeUp411');
      els.edgeRight=overlay.querySelector('#cbv2CoreConceptEdgeRight411');
      els.edgeDown=overlay.querySelector('#cbv2CoreConceptEdgeDown411');
      bindActiveCardControls();
      renderEdges(concept);
      els.conceptStage?.addEventListener('pointerdown',startStageGesture);
      els.conceptStage?.addEventListener('pointermove',moveStageGesture);
      els.conceptStage?.addEventListener('pointerup',event=>{endStageGesture(event);cbv2PersistConceptSection411();});
      els.conceptStage?.addEventListener('pointercancel',cancelStageGesture);
    }

    /* Empty-world taps never switch top-level modes. In Build Mode they return
       to Environment context. In Story Mode they return to Project context
       while the Concept drawer remains the bottom workspace. */
    canvas.addEventListener('click',event=>{
      if(event.defaultPrevented)return;
      if(event.target.closest?.('[data-project-environment-id],button,input,textarea,.cbv2-environment-boundary-381,.cbv2-environment-person-330,.cbv2-environment-seam-310,.cbv2-toolbar-124,.cbv2-environment-library-255'))return;
      if(event.target!==canvas&&event.target!==scene)return;
      state.coreProjectLibraryOpen410=false;
      state.environmentLibraryOpen255=false;
      state.coreProjectNameEditing410=false;
      state.environmentSelectedBlockId380=null;
      state.environmentSelectedPersonId400=null;
      if(state.storyMode378){
        state.coreContextMode410='project';
      }else{
        state.coreContextMode410='environment';
        state.environmentLibraryContext381='environments';
      }
      renderCharacterBuilder31();
    });
    overlay.querySelectorAll('[data-environment-interaction-mode]').forEach(btn=>btn.addEventListener('click',()=>{
      const requested=btn.dataset.environmentInteractionMode;
      if(!['navigate','layout','image'].includes(requested))return;
      if(requested==='image'&&active()?.background?.type!=='image')return;
      state.environmentInteractionMode359=requested;
      if(requested!=='navigate'&&state.environmentViewMode255==='project')state.environmentViewMode255='focused';
      rerender();
    }));

    overlay.querySelectorAll('[data-environment-category]').forEach(btn=>btn.addEventListener('click',()=>{state.environmentLibraryCategory255=btn.dataset.environmentCategory||'Textures';state.environmentLibraryOpen255=true;rerender();}));
    const applyBackground=data=>{const env=active();const naturalWidth=Number(data.naturalWidth)||0,naturalHeight=Number(data.naturalHeight)||0;const aspectRatio=Math.max(.08,Math.min(12,Number(data.aspectRatio)||(naturalWidth&&naturalHeight?naturalWidth/naturalHeight:env.width/Math.max(1,env.height))));env.background={id:data.id||`background-${Date.now()}`,name:data.name||'Environment',type:data.type||'texture',tone:data.tone||'blank',image:data.image||'',naturalWidth,naturalHeight,aspectRatio,transform:{x:0,y:0,scale:1,rotation:0}};if(env.background.type==='image'){env.height=Math.max(8,Math.min(90,env.width/aspectRatio));}state.environmentActiveBackground255=env.background;state.environmentLibraryOpen255=false;rerender();};
    overlay.querySelectorAll('[data-environment-library-id]').forEach(card=>card.addEventListener('click',()=>applyBackground({id:card.dataset.environmentLibraryId,name:card.dataset.environmentName,type:card.dataset.environmentType,tone:card.dataset.environmentTone,image:card.dataset.environmentImage,naturalWidth:card.dataset.environmentNaturalWidth,naturalHeight:card.dataset.environmentNaturalHeight,aspectRatio:card.dataset.environmentAspectRatio})));
    const importInput=overlay.querySelector('#cbv2EnvironmentImportInput255');
    const openImport=()=>{ if(importInput){ importInput.value=''; importInput.click(); } };
    /* BBP Core v3.10.11 — connected Environment layout geometry.
       Environment plates are tiles in one continuous map. They may touch,
       but they may never overlap or finish as detached floating objects. */
    const CBV2_ENV_CONTACT_EPSILON_311=.18;
    const CBV2_ENV_MIN_SEAM_311=2;
    const boxesOverlap=(a,b,padding=.04)=>Math.abs(Number(a.x)-Number(b.x))<(Number(a.width)+Number(b.width))/2+padding&&Math.abs(Number(a.y)-Number(b.y))<(Number(a.height)+Number(b.height))/2+padding;
    const overlaps=(candidate,ignoreId)=>state.environments257.some(env=>env.id!==ignoreId&&boxesOverlap({...candidate,width:candidate.width||30,height:candidate.height||24},env));
    const sharedEnvironmentEdge311=(a,b)=>{
      const dx=Math.abs(Number(a.x)-Number(b.x)),dy=Math.abs(Number(a.y)-Number(b.y));
      const horizontalDistance=(Number(a.width)+Number(b.width))/2;
      const verticalDistance=(Number(a.height)+Number(b.height))/2;
      const verticalSeam=(Number(a.height)+Number(b.height))/2-dy;
      const horizontalSeam=(Number(a.width)+Number(b.width))/2-dx;
      return (Math.abs(dx-horizontalDistance)<=CBV2_ENV_CONTACT_EPSILON_311&&verticalSeam>=CBV2_ENV_MIN_SEAM_311)
        ||(Math.abs(dy-verticalDistance)<=CBV2_ENV_CONTACT_EPSILON_311&&horizontalSeam>=CBV2_ENV_MIN_SEAM_311);
    };
    const connectedEnvironmentLayout311=list=>{
      if(list.length<2)return true;
      const visited=new Set([String(list[0].id)]),queue=[list[0]];
      while(queue.length){
        const current=queue.shift();
        list.forEach(other=>{
          if(visited.has(String(other.id))||other===current)return;
          if(sharedEnvironmentEdge311(current,other)){visited.add(String(other.id));queue.push(other);}
        });
      }
      return visited.size===list.length;
    };
    const edgeAttachmentCandidates311=(moving,anchor,raw)=>{
      const halfW=(Number(moving.width)+Number(anchor.width))/2;
      const halfH=(Number(moving.height)+Number(anchor.height))/2;
      const yMin=Number(anchor.y)-halfH+CBV2_ENV_MIN_SEAM_311;
      const yMax=Number(anchor.y)+halfH-CBV2_ENV_MIN_SEAM_311;
      const xMin=Number(anchor.x)-halfW+CBV2_ENV_MIN_SEAM_311;
      const xMax=Number(anchor.x)+halfW-CBV2_ENV_MIN_SEAM_311;
      const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
      return [
        {x:Number(anchor.x)+halfW,y:clamp(Number(raw.y),yMin,yMax),width:moving.width,height:moving.height,anchorId:anchor.id,side:'right'},
        {x:Number(anchor.x)-halfW,y:clamp(Number(raw.y),yMin,yMax),width:moving.width,height:moving.height,anchorId:anchor.id,side:'left'},
        {x:clamp(Number(raw.x),xMin,xMax),y:Number(anchor.y)+halfH,width:moving.width,height:moving.height,anchorId:anchor.id,side:'bottom'},
        {x:clamp(Number(raw.x),xMin,xMax),y:Number(anchor.y)-halfH,width:moving.width,height:moving.height,anchorId:anchor.id,side:'top'}
      ];
    };
    const connectedSnapCandidate311=(raw,ignoreId)=>{
      const moving={id:ignoreId,x:Number(raw.x),y:Number(raw.y),width:Number(raw.width)||30,height:Number(raw.height)||24};
      const anchors=state.environments257.filter(env=>env.id!==ignoreId);
      if(!anchors.length)return moving;
      const candidates=[];
      anchors.forEach(anchor=>edgeAttachmentCandidates311(moving,anchor,raw).forEach(candidate=>{
        const collides=state.environments257.some(env=>env.id!==ignoreId&&env.id!==candidate.anchorId&&boxesOverlap(candidate,env));
        if(collides)return;
        const layout=state.environments257.map(env=>env.id===ignoreId?{...env,...candidate}:env);
        if(!connectedEnvironmentLayout311(layout))return;
        candidate.distance=Math.hypot(candidate.x-Number(raw.x),candidate.y-Number(raw.y));
        candidates.push(candidate);
      }));
      return candidates.sort((a,b)=>a.distance-b.distance)[0]||null;
    };
    const nextConnectedSpot311=(width,height)=>{
      if(!state.environments257.length)return{x:50,y:50};
      const sideOrder={right:0,bottom:1,left:2,top:3};
      const probes=[];
      state.environments257.forEach((anchor,anchorIndex)=>{
        const moving={id:'__new__',width,height};
        const center={x:Number(anchor.x),y:Number(anchor.y)};
        edgeAttachmentCandidates311(moving,anchor,center).forEach(candidate=>{
          if(state.environments257.some(env=>env.id!==candidate.anchorId&&boxesOverlap(candidate,env)))return;
          probes.push({...candidate,anchorIndex,sideRank:sideOrder[candidate.side]??9});
        });
      });
      probes.sort((a,b)=>a.anchorIndex-b.anchorIndex||a.sideRank-b.sideRank);
      return probes[0]||{x:Number(state.environments257[0].x)+(Number(state.environments257[0].width)+width)/2,y:Number(state.environments257[0].y)};
    };
    const finishUploadedEnvironment=(file,imageData,naturalWidth=1,naturalHeight=1,tileManifest=null,{assetId='',transientUrl='',persistState=true}={})=>{
      const ratio=Math.max(.08,Math.min(12,naturalWidth/Math.max(1,naturalHeight)));
      const width=Math.max(24,Math.min(64,36));
      const height=Math.max(4,Math.min(64,width/ratio));
      const pos=nextConnectedSpot311(width,height);
      const name=file.name.replace(/\.[^.]+$/,'')||`Environment ${state.environments257.length+1}`;
      const background={id:`upload-${Date.now()}`,name,type:'image',tone:'upload',image:String(imageData||''),naturalWidth,naturalHeight,aspectRatio:ratio,transform:{x:0,y:0,scale:1,rotation:0}};
      if(assetId){
        background.tileAssetId420=String(assetId);
        background.tilePreparation420={id:String(assetId),status:tileManifest?'preparing':'preview',completedTiles:0,totalTiles:Number(tileManifest?.preparation?.totalTiles)||0,error:''};
      }
      if(tileManifest){
        background.tileManifest419=tileManifest;
        background.image=String(tileManifest.preview||imageData||'');
      }
      const env={id:`environment-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name,background,x:pos.x,y:pos.y,width,height,boundaries:[]};
      if(transientUrl)cbv2SetEnvironmentTransientPreview420(env.id,transientUrl);
      state.environments257.push(env);
      state.activeEnvironmentId257=env.id;
      state.environmentActiveBackground255=background;
      state.environmentViewMode255='environment';
      state.environmentInteractionMode359='navigate';
      state.environmentLibraryOpen255=true;
      camera.activeEnvironmentId=env.id;
      // Fit after the new Environment has rendered into the current canvas.
      // Computing against the outgoing DOM can use stale viewport geometry and
      // leave the new world plate stranded toward the top-left.
      state.environmentPendingCameraTargetId402=env.id;
      if(persistState)touchProject();
      renderCharacterBuilder31();
      return env;
    };
    const readUploadedEnvironmentDataUrl420=file=>new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.addEventListener('load',()=>resolve(String(reader.result||'')),{once:true});
      reader.addEventListener('error',()=>reject(reader.error||new Error('Unable to read the Environment image.')),{once:true});
      reader.readAsDataURL(file);
    });
    const probeUploadedEnvironmentDimensions420=url=>new Promise(resolve=>{
      const probe=new Image();
      probe.addEventListener('load',()=>resolve({naturalWidth:probe.naturalWidth||1,naturalHeight:probe.naturalHeight||1}),{once:true});
      probe.addEventListener('error',()=>resolve({naturalWidth:1,naturalHeight:1}),{once:true});
      probe.src=url;
    });
    const finishOriginalUploadFallback420=async(file,existingEnvironment=null,assetId='')=>{
      const imageData=await readUploadedEnvironmentDataUrl420(file);
      if(existingEnvironment){
        if(!state.environments257.includes(existingEnvironment)){
          cbv2ReleaseEnvironmentTransientPreview420(existingEnvironment.id);
          if(assetId)await window.__BBP_ENVIRONMENT_TILE_ASSETS_420?.deleteManifest?.(assetId).catch(()=>{});
          return null;
        }
        const background=existingEnvironment.background;
        background.image=imageData;
        delete background.tileAssetId420;
        delete background.tileManifest419;
        delete background.tilePreparation420;
        cbv2ReleaseEnvironmentTransientPreview420(existingEnvironment.id);
        if(state.activeEnvironmentId257===existingEnvironment.id)state.environmentActiveBackground255=background;
        if(assetId)window.__BBP_ENVIRONMENT_TILE_ASSETS_420?.deleteManifest?.(assetId).catch(()=>{});
        touchProject();
        renderCharacterBuilder31();
        return existingEnvironment;
      }
      return new Promise(resolve=>{
        const probe=new Image();
        probe.addEventListener('load',()=>resolve(finishUploadedEnvironment(file,imageData,probe.naturalWidth||1,probe.naturalHeight||1)),{once:true});
        probe.addEventListener('error',()=>resolve(finishUploadedEnvironment(file,imageData,1,1)),{once:true});
        probe.src=imageData;
      });
    };
    importInput?.addEventListener('change',async()=>{
      const file=importInput.files?.[0];
      if(!file)return;
      importInput.value='';
      const preparation=window.__BBP_ENVIRONMENT_TILE_ASSETS_420;
      if(!preparation?.active){
        finishOriginalUploadFallback420(file).catch(error=>console.error('Environment image import failed.',error));
        return;
      }

      const assetId=`environment-asset-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
      try{
        // The Environment is committed only after IndexedDB contains both the
        // source Blob and a restorable preview/manifest. Higher-resolution tile
        // levels continue preparing in the repository after this transaction.
        const prepared=await preparation.prepareFile(file,{id:assetId,sourceName:String(file.name||'Environment')});
        const restored=await preparation.restore(assetId);
        const durable=restored||prepared;
        if(!durable?.manifest?.id||!durable.previewDataUrl){
          throw new Error('The Environment asset could not be verified after preparation.');
        }
        finishUploadedEnvironment(
          file,
          durable.previewDataUrl,
          durable.naturalWidth,
          durable.naturalHeight,
          durable.manifest,
          {assetId}
        );
      }catch(error){
        console.error('Environment tile storage could not commit the image; using the original image fallback.',error);
        await preparation.deleteManifest?.(assetId).catch(()=>{});
        finishOriginalUploadFallback420(file).catch(fallbackError=>console.error('Environment image import failed.',fallbackError));
      }
    });
    overlay.querySelectorAll('[data-project-library-environment-id]').forEach(btn=>btn.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      const env=state.environments257.find(item=>String(item.id)===String(btn.dataset.projectLibraryEnvironmentId));
      if(!env)return;
      cbv2SelectedEnvironmentLibraryId425=env.id;
      state.environmentLibraryOpen255=true;
      renderCharacterBuilder31();
    }));
    overlay.querySelector('#cbv2NewEnvironment257')?.addEventListener('click',openImport);

    const openSelectedLibraryEnvironment425=()=>{
      const env=state.environments257.find(item=>String(item.id)===String(cbv2SelectedEnvironmentLibraryId425||''));
      if(!env){
        cbv2SelectedEnvironmentLibraryId425=null;
        renderCharacterBuilder31();
        return;
      }
      cbv2SelectedEnvironmentLibraryId425=null;
      state.activeEnvironmentId257=env.id;
      state.environmentActiveBackground255=env.background||null;
      state.environmentViewMode255='environment';
      state.environmentLibraryOpen255=false;
      camera.activeEnvironmentId=env.id;
      Object.assign(camera,environmentTarget(env));
      touchProject();
      renderCharacterBuilder31();
    };

    const deleteSelectedLibraryEnvironment425=()=>{
      const environmentId=String(cbv2SelectedEnvironmentLibraryId425||'');
      const index=state.environments257.findIndex(item=>String(item.id)===environmentId);
      if(index<0){
        cbv2SelectedEnvironmentLibraryId425=null;
        renderCharacterBuilder31();
        return;
      }

      const [removedEnvironment]=state.environments257.splice(index,1);
      cbv2ReleaseEnvironmentTransientPreview420(environmentId);
      CBV2_ENVIRONMENT_TILE_HYDRATION_STATUS_424.delete(environmentId);
      state.environmentPeople329=(state.environmentPeople329||[]).filter(item=>String(item.environmentId)!==environmentId);
      if(String(state.environmentSelectedPersonId400||'')&&!(state.environmentPeople329||[]).some(item=>String(item.id)===String(state.environmentSelectedPersonId400))){
        state.environmentSelectedPersonId400=null;
        state.environmentPersonFocused400=false;
      }

      const deletedActive=String(state.activeEnvironmentId257||'')===environmentId;
      if(deletedActive){
        const replacement=state.environments257[Math.min(index,state.environments257.length-1)]||null;
        state.activeEnvironmentId257=replacement?.id||null;
        state.environmentActiveBackground255=replacement?.background||null;
        camera.activeEnvironmentId=replacement?.id||null;
        if(replacement){
          state.environmentViewMode255='environment';
          Object.assign(camera,environmentTarget(replacement));
        }else{
          state.environmentViewMode255='project';
          state.environmentSelectedBlockId380=null;
          state.environmentEditingBlockId380=null;
        }
      }

      cbv2SelectedEnvironmentLibraryId425=null;
      state.environmentLibraryOpen255=true;
      touchProject();
      renderCharacterBuilder31();
    };

    overlay.querySelector('[data-environment-library-action-425="open"]')?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      openSelectedLibraryEnvironment425();
    });
    overlay.querySelector('[data-environment-library-action-425="delete"]')?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      deleteSelectedLibraryEnvironment425();
    });

    // BBP Core v3.10.29 — People Create begins a person draft and opens
    // the Skin Library. There is no Confirm button; a later drag/drop pass owns
    // commitment. Person and Status remain optional context controls.
    overlay.querySelector('#cbv2NewPerson329')?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      state.environmentPersonCreateMode321=true;
      state.environmentPersonCreateSessionId321=`person-create-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
      state.environmentPersonSelectMode322=false;
      state.environmentPersonDraft321={name:'',status:''};
      cbv2SetEnvironmentPrimaryMode381(state,'person');
      state.environmentPersonCreateMode321=true;
      state.environmentLibraryOpen255=true;
      touchProject();
      renderCharacterBuilder31();
    });

    // These controls intentionally remain as context actions in this pass.
    // Their selection surfaces are added separately so Skin creation and draft
    // rendering can be verified without reviving the broken name-card branch.
    overlay.querySelector('#cbv2CreatePersonName321')?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
    });
    overlay.querySelector('#cbv2CreatePersonStatus321')?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
    });

    // BBP Core v3.10.29 — import a glowing draft skin without moving the camera
    // or placing anything in the Environment. The original image data and
    // natural dimensions are preserved in the project state.
    const skinInput328=overlay.querySelector('#cbv2SkinImportInput328');
    overlay.querySelector('#cbv2NewSkin328')?.addEventListener('click',event=>{
      event.preventDefault();
      event.stopPropagation();
      skinInput328?.click();
    });
    skinInput328?.addEventListener('change',()=>{
      const file=skinInput328.files?.[0];
      if(!file)return;
      const reader=new FileReader();
      reader.onload=()=>{
        const imageData=String(reader.result||'');
        if(!imageData)return;
        const finish=(naturalWidth=1,naturalHeight=1)=>{
          state.environmentSkins328 ||= [];
          state.environmentSkins328.push({
            id:`skin-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,
            name:(file.name||'Skin').replace(/\.[^.]+$/,'')||`Skin ${state.environmentSkins328.length+1}`,
            image:imageData,
            naturalWidth:Math.max(1,Number(naturalWidth)||1),
            naturalHeight:Math.max(1,Number(naturalHeight)||1),
            status:'draft',
            bodyBlocks:[],
            head:null,
            createdAt:Date.now()
          });
          cbv2SetEnvironmentPrimaryMode381(state,'person');
          state.environmentPersonCreateMode321=true;
          state.environmentPersonCreateSessionId321=state.environmentPersonCreateSessionId321||`person-create-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
          state.environmentLibraryOpen255=true;
          touchProject();
          renderCharacterBuilder31();
        };
        const probe=new Image();
        probe.onload=()=>finish(probe.naturalWidth,probe.naturalHeight);
        probe.onerror=()=>finish(1,1);
        probe.src=imageData;
      };
      reader.readAsDataURL(file);
    });

    // BBP Core v3.10.30 — drag a saved or draft skin into the active
    // Environment. The drop itself confirms the unfinished person. A cropped
    // boundary is converted into that person instead of receiving a nested block.
    let skinDrag330=null;
    const clearSkinDrag330=()=>{
      skinDrag330?.ghost?.remove();
      document.documentElement.classList.remove('is-dragging-skin-330');
      skinDrag330=null;
    };
    const moveSkinGhost330=(event)=>{
      if(!skinDrag330)return;
      const dx=event.clientX-skinDrag330.startX,dy=event.clientY-skinDrag330.startY;
      if(!skinDrag330.started&&Math.hypot(dx,dy)<7)return;
      if(!skinDrag330.started){
        skinDrag330.started=true;
        document.documentElement.classList.add('is-dragging-skin-330');
        state.environmentLibraryOpen255=false;
        library.classList.remove('is-open-255');
        library.classList.add('is-collapsed-255');
        const ghost=document.createElement('span');
        ghost.className=`cbv2-skin-drag-ghost-330 ${skinDrag330.skin.status==='draft'?'is-draft-330':'is-ready-330'}`;
        ghost.innerHTML=`<img src="${escapeAttr(skinDrag330.skin.image)}" alt="" draggable="false">`;
        document.body.appendChild(ghost);
        skinDrag330.ghost=ghost;
      }
      skinDrag330.ghost.style.transform=`translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-58%)`;
      const hit=document.elementFromPoint(event.clientX,event.clientY);
      overlay.querySelectorAll('.is-skin-drop-target-330').forEach(el=>el.classList.remove('is-skin-drop-target-330'));
      const boundary=hit?.closest?.('[data-environment-boundary-id]');
      const world=hit?.closest?.('[data-project-environment-id]');
      (boundary||world)?.classList.add('is-skin-drop-target-330');
    };
    const finishSkinDrop330=(event)=>{
      if(!skinDrag330)return;
      const drag=skinDrag330;
      const hit=document.elementFromPoint(event.clientX,event.clientY);
      const boundaryEl=hit?.closest?.('[data-environment-boundary-id]');
      const worldEl=hit?.closest?.('[data-project-environment-id]');
      overlay.querySelectorAll('.is-skin-drop-target-330').forEach(el=>el.classList.remove('is-skin-drop-target-330'));
      if(!drag.started){clearSkinDrag330();return;}
      const environmentId=String((boundaryEl?.closest?.('[data-project-environment-id]')||worldEl)?.dataset.projectEnvironmentId||'');
      const env=state.environments257.find(entry=>entry.id===environmentId);
      if(!env){
        state.environmentLibraryOpen255=true;
        clearSkinDrag330();
        renderCharacterBuilder31();
        return;
      }
      const personId=`environment-person-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
      const draft=state.environmentPersonDraft321||{name:'',status:''};
      const item={id:personId,skinId:drag.skin.id,environmentId:env.id,boundaryId:null,x:50,y:50,width:14,height:20,name:String(draft.name||''),status:String(draft.status||''),createdAt:Date.now()};
      if(boundaryEl){
        const boundary=(env.boundaries||[]).find(entry=>entry.id===boundaryEl.dataset.environmentBoundaryId);
        if(boundary){
          item.boundaryId=boundary.id;
          item.x=Number(boundary.x)||50; item.y=Number(boundary.y)||50;
          item.width=Number(boundary.width)||14; item.height=Number(boundary.height)||20;
          boundary.content={type:'person',personId};
        }
      }else{
        const rect=worldEl.getBoundingClientRect();
        item.x=Math.max(0,Math.min(100,(event.clientX-rect.left)/Math.max(1,rect.width)*100));
        item.y=Math.max(0,Math.min(100,(event.clientY-rect.top)/Math.max(1,rect.height)*100));
      }
      state.environmentPeople329 ||= [];
      state.environmentPeople329.push(item);
      state.activeEnvironmentId257=env.id;
      /* Dropping the skin commits the person and ends creation atomically.
         The previous code set create mode false and then immediately true,
         leaving all placed-person gestures disabled. */
      state.environmentPersonCreateMode321=false;
      state.environmentPersonCreateSessionId321='';
      state.environmentPersonDraft321={name:'',status:''};
      cbv2SetEnvironmentPrimaryMode381(state,'person');
      state.environmentLibraryOpen255=true;
      touchProject();
      clearSkinDrag330();
      renderCharacterBuilder31();
    };
    overlay.querySelectorAll('[data-skin-drag-source-330]').forEach(card=>card.addEventListener('pointerdown',event=>{
      if(event.button!==undefined&&event.button!==0)return;
      const skin=(state.environmentSkins328||[]).find(entry=>entry.id===card.getAttribute('data-environment-skin-id-328'));
      if(!skin)return;
      event.preventDefault();
      event.stopPropagation();
      skinDrag330={skin,startX:event.clientX,startY:event.clientY,started:false,ghost:null};
      const onMove=moveSkinGhost330;
      const onUp=up=>{document.removeEventListener('pointermove',onMove,true);document.removeEventListener('pointerup',onUp,true);document.removeEventListener('pointercancel',onCancel,true);finishSkinDrop330(up);};
      const onCancel=()=>{document.removeEventListener('pointermove',onMove,true);document.removeEventListener('pointerup',onUp,true);document.removeEventListener('pointercancel',onCancel,true);state.environmentLibraryOpen255=true;clearSkinDrag330();renderCharacterBuilder31();};
      document.addEventListener('pointermove',onMove,true);
      document.addEventListener('pointerup',onUp,true);
      document.addEventListener('pointercancel',onCancel,true);
    },{capture:true}));

    const screenToWorld=(clientX,clientY)=>{const r=canvas.getBoundingClientRect();return{x:(clientX-r.left-camera.x)/camera.scale,y:(clientY-r.top-camera.y)/camera.scale};};
    const interactionMode=state.environmentInteractionMode359||'navigate';
    const cameraNavigationEnabled359=()=>{
      if((state.environmentInteractionMode359||'navigate')!=='navigate') return false;
      const primaryMode=cbv2DeriveEnvironmentPrimaryMode381(state);
      return primaryMode==='navigate'||primaryMode==='person';
    };
    const personSelectionEnabled400=()=> cbv2DeriveEnvironmentPrimaryMode381(state)==='person';

    // BBP Core v3.8.4 — local boundary block interactions. Coordinates are
    // percentages of the active world plate so blocks stay attached on resize.
    const activeWorldBlock=overlay.querySelector(`[data-project-environment-id="${CSS.escape(String(state.activeEnvironmentId257||''))}"]`);
    const localPoint=(element,event)=>{const r=element.getBoundingClientRect();return{x:Math.max(0,Math.min(100,(event.clientX-r.left)/Math.max(1,r.width)*100)),y:Math.max(0,Math.min(100,(event.clientY-r.top)/Math.max(1,r.height)*100))};};
    let boundaryGesture381=null;
    let boundaryTapCandidate381=null;
    const commitBoundary381=()=>{touchProject();renderCharacterBuilder31();};
    const minimumBoundaryPercent381=()=>Math.max(.35,1.5/Math.max(1,Number(camera.scale)||1));

    overlay.querySelector('[data-boundary-context="delete"]')?.addEventListener('click',()=>{const env=active();if(!env)return;env.boundaries=(env.boundaries||[]).filter(block=>block.id!==state.environmentSelectedBlockId380);state.environmentSelectedBlockId380=null;state.environmentEditingBlockId380=null;commitBoundary381();});
    /* BBP Core v3.10.40 — context bar owns its interaction directly.
       The previous implementation bound independent `click` handlers after the
       canvas/world handlers. In this screen the world is a full-size button and
       several gesture systems cancel click synthesis, so Person/Object could
       visually receive a press while the Environment context remained active.

       Handle the primary pointer gesture at the context-bar boundary instead:
       - resolve the exact button from the event target;
       - stop the gesture before it reaches world/camera handlers;
       - commit one explicit context value;
       - render once.
       Keyboard activation remains supported by the click fallback below. */
    const environmentContextBar400=overlay.querySelector('.cbv2-environment-mode-switch-359[aria-label="Environment context"]');
    const activateEnvironmentContext400=(button,event)=>{
      const nextContext=button?.getAttribute('data-environment-library-context');
      if(!['environments','people','objects'].includes(nextContext))return false;
      event?.preventDefault?.();
      event?.stopPropagation?.();
      event?.stopImmediatePropagation?.();
      cbv2SelectedEnvironmentLibraryId425=null;
      const primaryMode=nextContext==='people'?'person':nextContext==='objects'?'object':'navigate';
      cbv2SetEnvironmentPrimaryMode381(state,primaryMode);
      state.environmentLibraryOpen255=true;
      touchProject();
      renderCharacterBuilder31();
      return true;
    };
    environmentContextBar400?.addEventListener('pointerdown',event=>{
      if(event.pointerType==='mouse'&&event.button!==0)return;
      const button=event.target.closest?.('button[data-environment-library-context]');
      if(!button||!environmentContextBar400.contains(button))return;
      activateEnvironmentContext400(button,event);
    },true);
    environmentContextBar400?.addEventListener('click',event=>{
      // Pointer activation is committed on pointerdown. This fallback exists for
      // keyboard/assistive activation, where event.detail is zero.
      if(event.detail!==0)return;
      const button=event.target.closest?.('button[data-environment-library-context]');
      if(!button||!environmentContextBar400.contains(button))return;
      activateEnvironmentContext400(button,event);
    },true);

    overlay.querySelectorAll('img[data-cbv2-person-body-asset]').forEach(async image=>{
      const assetId=image.dataset.cbv2PersonBodyAsset;
      if(!assetId)return;
      const src=await cbv2ReadModelAsset161(assetId).catch(()=>"");
      if(src&&image.isConnected)image.src=src;
    });

    /* BBP Core v3.10.42 — direct person gesture ownership.
       Red-team finding: the delegated geometry resolver introduced too many
       dependencies (canvas capture ordering, transformed hit rectangles,
       camera state, and replacement DOM). The person nodes already exist and
       are the correct interaction owners in Person context.

       Each live person now owns one small pointer gesture:
       - pointerdown records the candidate and captures the pointer;
       - movement beyond the tap threshold cancels it;
       - first completed tap selects without rendering;
       - second completed tap enters the editor;
       - the gesture never reaches world/camera handlers.
    */
    let personTransitioning400=Boolean(state.environmentPersonTransitioning400);
    const personIdForNode400=node=>node?.getAttribute('data-environment-person-id-330')||node?.getAttribute('data-boundary-person-id-330')||'';
    const livePersonNodes400=()=>[...overlay.querySelectorAll('[data-environment-person-id-330],[data-boundary-person-id-330]')];
    const setSelectedPerson400=personId=>{
      if(state.environmentSelectedPersonId400!==personId){
        state.environmentPersonFocused400=false;
        state.environmentEditorPersonId400='';
        overlay.classList.remove('is-person-focus-active-400');
        clearPersonFocusBackdrop401();
      }
      state.environmentSelectedPersonId400=personId;
      state.environmentSelectedBlockId380=null;
      state.environmentEditingBlockId380=null;
      livePersonNodes400().forEach(personNode=>personNode.classList.toggle('is-selected-400',personIdForNode400(personNode)===personId));
      worldRenderer423?.schedule();
      touchProject();
    };
    /* BBP Core v3.10.43 — person focus is a real Environment camera move.
       The previous implementation cloned the image into document.body and
       animated that clone to screen center, then deliberately changed the app
       stage to the legacy Character Builder. That made the person appear to
       lift out of the Environment and caused a page transition.

       This implementation keeps the live person inside the world and moves only
       environmentCamera258. The Environment stage, toolbar, context bar, and
       library remain untouched. The legacy Character Builder stays in the
       codebase but is no longer entered from this gesture. */
    const beginPersonEditorTransition400=(node,personId)=>{
      if(personTransitioning400||state.environmentPersonTransitioning400)return;
      const liveNode=livePersonNodes400().find(candidate=>personIdForNode400(candidate)===personId&&candidate.isConnected)||node;
      const personRect=worldRenderer423?.personBounds(personId)||cbv2PersonVisualDescriptor423(state,personId)?.imageRect;
      if(!liveNode||!personRect||!canvas.isConnected||!scene.isConnected)return;

      cancelAnimation();
      buildPersonFocusBackdrop401();
      overlay.classList.add('is-person-focus-transitioning-401');
      personTransitioning400=true;
      state.environmentPersonTransitioning400=true;
      state.environmentEditorReturnCamera400={
        x:Number(camera.x)||0,
        y:Number(camera.y)||0,
        scale:Number(camera.scale)||1
      };
      state.environmentEditorPersonId400=personId;

      /* The renderer and focus camera share the same world-space body rectangle.
         No transformed DOM image measurement is needed, so focus remains stable
         at every camera scale and after the visible image leaves the DOM. */
      const bodyWorld={
        left:Number(personRect.left)||0,
        top:Number(personRect.top)||0,
        width:Math.max(.0001,Number(personRect.width)||.0001),
        height:Math.max(.0001,Number(personRect.height)||.0001)
      };
      bodyWorld.centerX=bodyWorld.left+bodyWorld.width/2;
      bodyWorld.centerY=bodyWorld.top+bodyWorld.height/2;
      const target=targetForBounds(bodyWorld,{
        paddingX:CBV2_ENVIRONMENT_CAMERA_382.personPaddingX,
        paddingTop:CBV2_ENVIRONMENT_CAMERA_382.personPaddingTop,
        paddingBottom:CBV2_ENVIRONMENT_CAMERA_382.personPaddingBottom,
        maxScale:CBV2_ENVIRONMENT_CAMERA_382.personFullBodyMaxScale
      });

      animateCamera(target,{
        duration:720,
        onComplete:()=>{
          state.environmentPersonFocused400=true;
          state.environmentPersonTransitioning400=false;
          overlay.classList.add('is-person-focus-active-400');
          overlay.classList.remove('is-person-focus-transitioning-401');
          personTransitioning400=false;
          worldRenderer423?.schedule();
          touchProject();
        }
      });
    };

    /* BBP Core v3.10.52 — people are semantic world content, not input surfaces.
       Camera gestures are owned by the Environment canvas everywhere. Person
       nodes only identify what was under a completed tap; they no longer
       capture pointers, stop propagation, or run a second pan implementation.
       This removes the long-running split where dragging beside the body moved
       the camera but dragging on the body entered a different gesture path. */
    let worldPersonTap400=null;
    const personFromEventTarget400=target=>{
      const node=target?.closest?.('[data-environment-person-id-330],[data-boundary-person-id-330]');
      if(!node||!canvas.contains(node))return null;
      const personId=personIdForNode400(node);
      return personId?{node,personId}:null;
    };


    if(activeWorldBlock){
      activeWorldBlock.querySelectorAll('[data-environment-boundary-id]').forEach(boundaryEl=>{
        const env=active();const boundary=env?.boundaries?.find(block=>block.id===boundaryEl.dataset.environmentBoundaryId);if(!boundary)return;
        boundaryEl.addEventListener('pointerdown',event=>{
          const boundaryMode=state.environmentToolMode380==='boundary';
          const boundarySubmode381=state.environmentBoundarySubmode381||'draw';

          // In navigation mode a boundary is transparent to camera gestures.
          // Record a possible tap, but do not capture the pointer, prevent the
          // event, stop propagation, or select anything yet. The canvas camera
          // remains free to pan/pinch from directly over the boundary.
          if(!boundaryMode){
            boundaryTapCandidate381={
              pointerId:event.pointerId,
              boundaryId:boundary.id,
              startX:event.clientX,
              startY:event.clientY,
              startCameraX:camera.x,
              startCameraY:camera.y,
              startCameraScale:camera.scale,
              startedAt:performance.now(),
              cancelled:false
            };
            return;
          }

          if(boundarySubmode381==='group'){
            const ids=Array.isArray(state.environmentBoundaryGroupSelection381)?state.environmentBoundaryGroupSelection381:[];
            state.environmentBoundaryGroupSelection381=ids.includes(boundary.id)?ids.filter(id=>id!==boundary.id):[...ids,boundary.id];
            state.environmentSelectedBlockId380=null;
            state.environmentEditingBlockId380=null;
            touchProject();renderCharacterBuilder31();
            event.preventDefault();event.stopPropagation();
            return;
          }

          const handle=event.target.closest?.('[data-boundary-resize]');
          state.environmentSelectedBlockId380=boundary.id;
          if(handle&&state.environmentEditingBlockId380===boundary.id){
            const point=localPoint(activeWorldBlock,event);
            boundaryGesture381={kind:'resize',pointerId:event.pointerId,boundary,element:boundaryEl,corner:handle.dataset.boundaryResize,start:point,origin:{x:boundary.x,y:boundary.y,width:boundary.width,height:boundary.height}};
          }else if(state.environmentEditingBlockId380===boundary.id){
            const point=localPoint(activeWorldBlock,event);
            boundaryGesture381={kind:'move',pointerId:event.pointerId,boundary,element:boundaryEl,start:point,origin:{x:boundary.x,y:boundary.y,width:boundary.width,height:boundary.height}};
          }else{
            boundaryGesture381={kind:'select',pointerId:event.pointerId,boundary,element:boundaryEl,boundaryMode:true};
          }
          boundaryEl.setPointerCapture?.(event.pointerId);event.preventDefault();event.stopPropagation();
        });
        boundaryEl.addEventListener('pointermove',event=>{
          if(boundaryTapCandidate381&&boundaryTapCandidate381.pointerId===event.pointerId){
            if(Math.hypot(event.clientX-boundaryTapCandidate381.startX,event.clientY-boundaryTapCandidate381.startY)>7){
              boundaryTapCandidate381.cancelled=true;
            }
          }
          if(!boundaryGesture381||boundaryGesture381.pointerId!==event.pointerId||boundaryGesture381.boundary!==boundary)return;
          if(boundaryGesture381.kind==='select')return;
          const point=localPoint(activeWorldBlock,event),dx=point.x-boundaryGesture381.start.x,dy=point.y-boundaryGesture381.start.y,o=boundaryGesture381.origin;
          if(boundaryGesture381.kind==='move'){
            boundary.x=Math.max(0,Math.min(100-o.width,o.x+dx));boundary.y=Math.max(0,Math.min(100-o.height,o.y+dy));
          }else{
            const east=boundaryGesture381.corner.includes('e'),south=boundaryGesture381.corner.includes('s');
            const minimum=minimumBoundaryPercent381();
            let x=east?o.x:Math.max(0,Math.min(o.x+o.width-minimum,o.x+dx));
            let y=south?o.y:Math.max(0,Math.min(o.y+o.height-minimum,o.y+dy));
            let right=east?Math.max(o.x+minimum,Math.min(100,o.x+o.width+dx)):o.x+o.width;
            let bottom=south?Math.max(o.y+minimum,Math.min(100,o.y+o.height+dy)):o.y+o.height;
            boundary.x=x;boundary.y=y;boundary.width=Math.max(minimum,right-x);boundary.height=Math.max(minimum,bottom-y);
          }
          boundaryEl.style.left=`${boundary.x}%`;boundaryEl.style.top=`${boundary.y}%`;boundaryEl.style.width=`${boundary.width}%`;boundaryEl.style.height=`${boundary.height}%`;
          worldRenderer423?.schedule();
          event.preventDefault();event.stopPropagation();
        });
        const finish=event=>{if(!boundaryGesture381||boundaryGesture381.pointerId!==event.pointerId)return;const gesture=boundaryGesture381;const kind=gesture.kind;boundaryGesture381=null;if(kind==='select'){state.environmentEditingBlockId380=boundary.id;}commitBoundary381();event.preventDefault();event.stopPropagation();};
        boundaryEl.addEventListener('pointerup',finish);boundaryEl.addEventListener('pointercancel',event=>{if(boundaryTapCandidate381?.pointerId===event.pointerId)boundaryTapCandidate381=null;boundaryGesture381=null;renderCharacterBuilder31();});
      });

      // Resolve a navigation-mode boundary tap only after the full camera gesture
      // has finished. Any pan, pinch, zoom, multi-touch sequence, camera transform,
      // or settle-guard window cancels selection.
      canvas.addEventListener('pointermove',event=>{
        const candidate=boundaryTapCandidate381;
        if(!candidate||candidate.pointerId!==event.pointerId)return;
        if(Math.hypot(event.clientX-candidate.startX,event.clientY-candidate.startY)>7)candidate.cancelled=true;
        if(camera.x!==candidate.startCameraX||camera.y!==candidate.startCameraY||camera.scale!==candidate.startCameraScale)candidate.cancelled=true;
      },{passive:true});
      canvas.addEventListener('pointerup',event=>{
        const candidate=boundaryTapCandidate381;
        if(!candidate||candidate.pointerId!==event.pointerId)return;
        boundaryTapCandidate381=null;
        const endX=event.clientX,endY=event.clientY;
        window.setTimeout(()=>{
          const cameraStill=camera.x===candidate.startCameraX&&camera.y===candidate.startCameraY&&camera.scale===candidate.startCameraScale;
          const stationary=Math.hypot(endX-candidate.startX,endY-candidate.startY)<=7;
          const endpoint=document.elementFromPoint(endX,endY);
          const sameBoundary=endpoint?.closest?.('[data-environment-boundary-id]')?.dataset.environmentBoundaryId===candidate.boundaryId;
          if(candidate.cancelled||!cameraStill||!stationary||!sameBoundary||performance.now()<=suppressTapUntil||pinch)return;
          state.environmentSelectedBlockId380=candidate.boundaryId;
          state.environmentEditingBlockId380=null;
          touchProject();
          renderCharacterBuilder31();
        },0);
      });
      canvas.addEventListener('pointercancel',event=>{if(boundaryTapCandidate381?.pointerId===event.pointerId)boundaryTapCandidate381=null;});

      activeWorldBlock.addEventListener('pointerdown',event=>{
        if(event.target.closest?.('[data-environment-boundary-id]'))return;
        if(state.environmentToolMode380!=='boundary')return;
        const submode=state.environmentBoundarySubmode381||'draw';
        if(!['draw','crop'].includes(submode))return;
        if(event.pointerType==='mouse'&&event.button!==0)return;
        const env=active();if(!env)return;
        env.boundaries=Array.isArray(env.boundaries)?env.boundaries:[];
        const start=localPoint(activeWorldBlock,event);
        const preview=document.createElement('span');preview.className=`cbv2-environment-boundary-381 is-drawing-381 ${submode==='crop'?'is-crop-preview-381':''}`;preview.style.left=`${start.x}%`;preview.style.top=`${start.y}%`;preview.style.width='0%';preview.style.height='0%';activeWorldBlock.appendChild(preview);
        boundaryGesture381={kind:'create',pointerId:event.pointerId,start,preview,env,submode};activeWorldBlock.setPointerCapture?.(event.pointerId);event.preventDefault();event.stopImmediatePropagation();
      });
      activeWorldBlock.addEventListener('pointermove',event=>{if(!boundaryGesture381||boundaryGesture381.kind!=='create'||boundaryGesture381.pointerId!==event.pointerId)return;const point=localPoint(activeWorldBlock,event),x=Math.min(point.x,boundaryGesture381.start.x),y=Math.min(point.y,boundaryGesture381.start.y),w=Math.abs(point.x-boundaryGesture381.start.x),h=Math.abs(point.y-boundaryGesture381.start.y);Object.assign(boundaryGesture381,{x,y,w,h});const el=boundaryGesture381.preview;el.style.left=`${x}%`;el.style.top=`${y}%`;el.style.width=`${w}%`;el.style.height=`${h}%`;event.preventDefault();event.stopPropagation();});
      activeWorldBlock.addEventListener('pointerup',event=>{if(!boundaryGesture381||boundaryGesture381.kind!=='create'||boundaryGesture381.pointerId!==event.pointerId)return;const g=boundaryGesture381;boundaryGesture381=null;g.preview.remove();const minimum=minimumBoundaryPercent381();if((g.w||0)>=minimum&&(g.h||0)>=minimum){const crop=g.submode==='crop'?{x:g.x,y:g.y,width:g.w,height:g.h,sourceEnvironmentId:g.env.id}:null;const block={id:`boundary-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,type:crop?'crop':'boundary',x:g.x,y:g.y,width:g.w,height:g.h,layer:g.env.boundaries.length,crop,content:null};g.env.boundaries.push(block);state.environmentSelectedBlockId380=block.id;state.environmentEditingBlockId380=block.id;}else{state.environmentSelectedBlockId380=null;state.environmentEditingBlockId380=null;}cbv2SetEnvironmentPrimaryMode381(state,'boundary',{clearBoundarySelection:false});commitBoundary381();event.preventDefault();event.stopPropagation();});
      activeWorldBlock.addEventListener('pointerup',event=>{if(boundaryGesture381||state.environmentToolMode380==='boundary'||event.target.closest?.('[data-environment-boundary-id]'))return;if(state.environmentSelectedBlockId380||state.environmentEditingBlockId380){state.environmentSelectedBlockId380=null;state.environmentEditingBlockId380=null;window.setTimeout(()=>{touchProject();renderCharacterBuilder31();},0);}});
    }
    /* A seam tap is resolved after the camera gesture finishes. Moving more
       than the pan threshold keeps the exact existing camera-pan behavior. */
    let seamTapCandidate310=null;
    const environmentSeamAtPoint310=(clientX,clientY)=>{
      for(const seam of overlay.querySelectorAll('[data-environment-seam-id]')){
        const rect=seam.getBoundingClientRect();
        if(clientX>=rect.left&&clientX<=rect.right&&clientY>=rect.top&&clientY<=rect.bottom)return seam.dataset.environmentSeamId||null;
      }
      return null;
    };
    canvas.addEventListener('pointermove',event=>{
      const candidate=seamTapCandidate310;
      if(!candidate||candidate.pointerId!==event.pointerId)return;
      if(Math.hypot(event.clientX-candidate.startX,event.clientY-candidate.startY)>7)candidate.cancelled=true;
      if(camera.x!==candidate.startCameraX||camera.y!==candidate.startCameraY||camera.scale!==candidate.startCameraScale)candidate.cancelled=true;
    },{passive:true});
    canvas.addEventListener('pointerup',event=>{
      const candidate=seamTapCandidate310;
      if(!candidate||candidate.pointerId!==event.pointerId)return;
      seamTapCandidate310=null;
      const endX=event.clientX,endY=event.clientY;
      window.setTimeout(()=>{
        const cameraStill=camera.x===candidate.startCameraX&&camera.y===candidate.startCameraY&&camera.scale===candidate.startCameraScale;
        const stationary=Math.hypot(endX-candidate.startX,endY-candidate.startY)<=7;
        const sameSeam=environmentSeamAtPoint310(endX,endY)===candidate.seamId;
        if(candidate.cancelled||!cameraStill||!stationary||!sameSeam||performance.now()<=suppressTapUntil||pinch)return;
        state.environmentInteractionMode359='layout';
        state.environmentSelectedBlockId380=null;
        state.environmentEditingBlockId380=null;
        touchProject();
        renderCharacterBuilder31();
      },0);
    });
    canvas.addEventListener('pointercancel',event=>{if(seamTapCandidate310?.pointerId===event.pointerId)seamTapCandidate310=null;});

    overlay.querySelectorAll('[data-project-environment-id]').forEach(block=>{
      const id=block.dataset.projectEnvironmentId, env=state.environments257.find(item=>item.id===id);if(!env)return;
      block.addEventListener('pointerdown',e=>{
        // Boundary mode owns pointer input inside the active Environment. Do not
        // let the environment block start its normal focus/tap gesture as well.
        if(state.environmentToolMode380==='boundary')return;
        // Person mode is one world-level interaction surface. The environment
        // block must not capture or reinterpret a gesture that began over a
        // person; the canvas resolves tap versus pan for the whole scene.
        if(cbv2DeriveEnvironmentPrimaryMode381(state)==='person')return;
        if(pinch)return;
        const handle=e.target.closest?.('[data-world-resize]');
        if(interactionMode==='layout'&&handle){
          cancelAnimation();state.activeEnvironmentId257=id;const world=screenToWorld(e.clientX,e.clientY);blockDrag={kind:'resize',pointerId:e.pointerId,env,el:block,corner:handle.dataset.worldResize,startWorldX:world.x,startWorldY:world.y,originX:env.x,originY:env.y,originWidth:env.width,originHeight:env.height,moved:false,invalid:false};block.setPointerCapture?.(e.pointerId);e.preventDefault();e.stopPropagation();return;
        }
        if(interactionMode==='layout'){
          cancelAnimation();state.activeEnvironmentId257=id;const world=screenToWorld(e.clientX,e.clientY);blockDrag={kind:'move',pointerId:e.pointerId,env,el:block,startClientX:e.clientX,startClientY:e.clientY,startWorldX:world.x,startWorldY:world.y,originX:env.x,originY:env.y,originWidth:env.width,originHeight:env.height,moved:false,invalid:false};block.setPointerCapture?.(e.pointerId);e.preventDefault();return;
        }
        if(interactionMode==='navigate'){blockDrag={kind:'tap',pointerId:e.pointerId,env,el:block,startClientX:e.clientX,startClientY:e.clientY,moved:false};block.setPointerCapture?.(e.pointerId);e.preventDefault();}
      });
      block.addEventListener('pointermove',e=>{
        if(!blockDrag||blockDrag.pointerId!==e.pointerId||pinch)return;
        const distance=Math.hypot(e.clientX-(blockDrag.startClientX??e.clientX),e.clientY-(blockDrag.startClientY??e.clientY));
        if(blockDrag.kind==='tap'){if(distance>8)blockDrag.moved=true;return;}
        if(blockDrag.kind==='move'&&!blockDrag.moved&&distance<=8)return;
        const world=screenToWorld(e.clientX,e.clientY);blockDrag.moved=true;
        if(blockDrag.kind==='move'){
          const rawCandidate={x:blockDrag.originX+(world.x-blockDrag.startWorldX)/CBV2_ENV_WORLD_SCALE_258,y:blockDrag.originY+(world.y-blockDrag.startWorldY)/CBV2_ENV_WORLD_SCALE_258,width:env.width,height:env.height};
          const candidate=connectedSnapCandidate311(rawCandidate,id);
          blockDrag.invalid=!candidate;
          if(candidate){
            blockDrag.candidate=candidate;
            blockDrag.lastValidCandidate=candidate;
            block.style.left=`${candidate.x*CBV2_ENV_WORLD_SCALE_258}px`;
            block.style.top=`${candidate.y*CBV2_ENV_WORLD_SCALE_258}px`;
            env.x=candidate.x;env.y=candidate.y;
            worldRenderer423?.schedule();
          }else if(blockDrag.lastValidCandidate){
            blockDrag.candidate=blockDrag.lastValidCandidate;
            block.style.left=`${blockDrag.lastValidCandidate.x*CBV2_ENV_WORLD_SCALE_258}px`;
            block.style.top=`${blockDrag.lastValidCandidate.y*CBV2_ENV_WORLD_SCALE_258}px`;
            env.x=blockDrag.lastValidCandidate.x;env.y=blockDrag.lastValidCandidate.y;
            worldRenderer423?.schedule();
          }
        }else if(blockDrag.kind==='resize'){
          const dx=(world.x-blockDrag.startWorldX)/CBV2_ENV_WORLD_SCALE_258,dy=(world.y-blockDrag.startWorldY)/CBV2_ENV_WORLD_SCALE_258;
          const east=blockDrag.corner.includes('e'),south=blockDrag.corner.includes('s');
          const rawW=blockDrag.originWidth+(east?dx:-dx)*2,rawH=blockDrag.originHeight+(south?dy:-dy)*2;
          const ratio=Math.max(.08,Math.min(12,Number(env.background?.aspectRatio)||blockDrag.originWidth/Math.max(1,blockDrag.originHeight)));
          const widthFromX=Math.max(18,Math.min(90,rawW));
          const heightFromY=Math.max(8,Math.min(90,rawH));
          const useWidth=Math.abs(rawW-blockDrag.originWidth)>=Math.abs(rawH-blockDrag.originHeight);
          const width=useWidth?widthFromX:Math.max(18,Math.min(90,heightFromY*ratio));
          const height=Math.max(4,Math.min(90,width/ratio));
          const shiftX=(width-blockDrag.originWidth)/2*(east?1:-1),shiftY=(height-blockDrag.originHeight)/2*(south?1:-1);
          const candidate={x:blockDrag.originX+shiftX,y:blockDrag.originY+shiftY,width,height};
          blockDrag.invalid=overlaps(candidate,id);blockDrag.candidate=candidate;block.style.left=`${candidate.x*CBV2_ENV_WORLD_SCALE_258}px`;block.style.top=`${candidate.y*CBV2_ENV_WORLD_SCALE_258}px`;block.style.width=`${candidate.width*CBV2_ENV_WORLD_SCALE_258}px`;block.style.height=`${candidate.height*CBV2_ENV_WORLD_SCALE_258}px`;env.x=candidate.x;env.y=candidate.y;env.width=candidate.width;env.height=candidate.height;worldRenderer423?.schedule();
        }
        block.classList.toggle('is-invalid-257',blockDrag.invalid);e.preventDefault();
      });
      const endBlock=e=>{
        if(!blockDrag||blockDrag.pointerId!==e.pointerId)return;
        block.classList.remove('is-invalid-257');
        if(blockDrag.kind==='tap'){
          if(!blockDrag.moved&&performance.now()>suppressTapUntil){const wasActive=state.activeEnvironmentId257===id;const mode=state.environmentViewMode255||'project';enterCoreEnvironmentContext410(id);if(mode==='project'||(mode==='focused'&&!wasActive))goFocus(env);else if(mode==='focused'&&wasActive)goEnvironment(env);else if(mode==='environment'&&!wasActive)goFocus(env);else renderCharacterBuilder31();}
        }else if(blockDrag.kind==='move'&&!blockDrag.moved){
          state.environmentInteractionMode359='navigate';
          enterCoreEnvironmentContext410(id);
          blockDrag=null;
          touchProject();
          renderCharacterBuilder31();
          return;
        }else if(blockDrag.moved&&blockDrag.candidate&&(!blockDrag.invalid||blockDrag.kind==='move')){
          env.x=blockDrag.candidate.x;env.y=blockDrag.candidate.y;if(blockDrag.kind==='resize'){env.width=blockDrag.candidate.width;env.height=blockDrag.candidate.height;}touchProject();
        }else if(blockDrag.invalid){
          env.x=blockDrag.originX;env.y=blockDrag.originY;env.width=blockDrag.originWidth;env.height=blockDrag.originHeight;
          rerender();return;
        }
        blockDrag=null;
      };
      block.addEventListener('pointerup',endBlock);block.addEventListener('pointercancel',()=>{if(blockDrag){env.x=blockDrag.originX??env.x;env.y=blockDrag.originY??env.y;env.width=blockDrag.originWidth??env.width;env.height=blockDrag.originHeight??env.height;blockDrag=null;rerender();}});
    });

    const pointers=new Map();
    const beginPinch=()=>{
      if(!cameraNavigationEnabled359()||pointers.size!==2)return;
      if(boundaryTapCandidate381)boundaryTapCandidate381.cancelled=true;
      if(seamTapCandidate310)seamTapCandidate310.cancelled=true;
      cancelAnimation();
      blockDrag=null;
      stopNavigationPanFrame362();
      navigationPan362=null;
      scene.classList.remove('is-user-panning-362');
      const pts=[...pointers.values()];
      const dx=pts[1].x-pts[0].x,dy=pts[1].y-pts[0].y;
      const midX=(pts[0].x+pts[1].x)/2,midY=(pts[0].y+pts[1].y)/2;
      const r=readViewport403().rect;
      const localX=midX-r.left,localY=midY-r.top;
      pinch={
        startDistance:Math.max(1,Math.hypot(dx,dy)),
        startScale:camera.scale,
        worldX:(localX-camera.x)/camera.scale,
        worldY:(localY-camera.y)/camera.scale
      };
      scene.classList.add('is-pinching-258');
      beginCameraMotion403();
    };
    canvas.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='touch'||!cameraNavigationEnabled359())return;
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      canvas.setPointerCapture?.(e.pointerId);
      if(pointers.size===2)beginPinch();
    },{passive:false});
    canvas.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId))return;
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(!pinch||pointers.size!==2)return;
      const pts=[...pointers.values()];
      const distance=Math.max(1,Math.hypot(pts[1].x-pts[0].x,pts[1].y-pts[0].y));
      const ratio=distance/pinch.startDistance;
      const newScale=clampCameraScale382(pinch.startScale*ratio);
      const r=(cachedViewport403||readViewport403()).rect;
      const localX=(pts[0].x+pts[1].x)/2-r.left;
      const localY=(pts[0].y+pts[1].y)/2-r.top;
      setCamera382({scale:newScale,x:localX-pinch.worldX*newScale,y:localY-pinch.worldY*newScale});
      e.preventDefault();
    },{passive:false});
    const finishPinch=e=>{
      if(!pointers.has(e.pointerId))return;
      pointers.delete(e.pointerId);
      if(!pinch)return;
      scene.classList.remove('is-pinching-258');
      pinch=null;
      invalidateViewport403();
      finishCameraMotion403();
      suppressTapUntil=performance.now()+320;
      touchProject();
    };
    canvas.addEventListener('pointerup',finishPinch);
    canvas.addEventListener('pointercancel',finishPinch);

    /* BBP Core v3.6.2 — unified mouse/touch navigation.
       The image-canvas stays at full source quality; camera transforms only
       change how it is viewed. */
    let navigationPan362=null;

    /* BBP Core v3.11.50 — desktop pointer events may arrive much less often
       than display refreshes. Pointer events now publish the latest desired
       camera position, while this short-lived RAF interpolator presents that
       motion over display frames. It stops as soon as it reaches the latest
       input, so idle rendering remains event-driven. */
    const stopNavigationPanFrame362=()=>{
      if(navigationPanFrame362)cancelAnimationFrame(navigationPanFrame362);
      navigationPanFrame362=0;
    };
    const flushNavigationPan362=()=>{
      navigationPanFrame362=0;
      const pan=navigationPan362;
      if(!pan||!pan.moved||pinch||!cameraNavigationEnabled359())return;
      const targetX=pan.cameraX+(pan.latestX-pan.startX);
      const targetY=pan.cameraY+(pan.latestY-pan.startY);
      const remainingX=targetX-camera.x;
      const remainingY=targetY-camera.y;
      const distance=Math.hypot(remainingX,remainingY);
      if(distance<=.08){
        setCamera382({x:targetX,y:targetY,scale:pan.cameraScale},{immediate:true});
        return;
      }
      const blend=pan.pointerType==='mouse'?.42:.58;
      setCamera382({
        x:camera.x+remainingX*blend,
        y:camera.y+remainingY*blend,
        scale:pan.cameraScale
      },{immediate:true});
      navigationPanFrame362=requestAnimationFrame(flushNavigationPan362);
    };
    const scheduleNavigationPan362=()=>{
      if(!navigationPanFrame362)navigationPanFrame362=requestAnimationFrame(flushNavigationPan362);
    };

    canvas.addEventListener('wheel',e=>{
      if(!cameraNavigationEnabled359())return;
      cancelAnimation();
      readViewport403();
      beginCameraMotion403();
      const intensity=e.ctrlKey?.0048:.0017;
      const factor=Math.exp(-e.deltaY*intensity);
      zoomCameraAt382(e.clientX,e.clientY,camera.scale*factor);
      suppressTapUntil=performance.now()+120;
      finishCameraMotion403(140);
      e.preventDefault();
    },{passive:false});

    canvas.addEventListener('pointerdown',e=>{
      if(!cameraNavigationEnabled359()||pinch)return;
      if(e.pointerType==='mouse'&&e.button!==0)return;
      if(e.target.closest?.('[data-world-resize],.cbv2-environment-mode-switch-359,.cbv2-environment-library-255'))return;
      cancelAnimation();
      const personHit400=personSelectionEnabled400()?personFromEventTarget400(e.target):null;
      worldPersonTap400=personHit400?{
        pointerId:e.pointerId,
        personId:personHit400.personId,
        node:personHit400.node
      }:null;
      navigationPan362={
        pointerId:e.pointerId,
        pointerType:e.pointerType||'mouse',
        startX:e.clientX,startY:e.clientY,
        latestX:e.clientX,latestY:e.clientY,
        cameraX:camera.x,cameraY:camera.y,cameraScale:camera.scale,
        moved:false
      };
      const seamId310=environmentSeamAtPoint310(e.clientX,e.clientY);
      seamTapCandidate310=seamId310?{pointerId:e.pointerId,seamId:seamId310,startX:e.clientX,startY:e.clientY,startCameraX:camera.x,startCameraY:camera.y,startCameraScale:camera.scale,cancelled:false}:null;
      canvas.setPointerCapture?.(e.pointerId);
    },{passive:false});

    canvas.addEventListener('pointermove',e=>{
      const pan=navigationPan362;
      if(!pan||pan.pointerId!==e.pointerId||pinch||!cameraNavigationEnabled359())return;
      const coalesced=typeof e.getCoalescedEvents==='function'?e.getCoalescedEvents():null;
      const latest=coalesced?.length?coalesced[coalesced.length-1]:e;
      pan.latestX=latest.clientX;
      pan.latestY=latest.clientY;
      const dx=pan.latestX-pan.startX,dy=pan.latestY-pan.startY;
      if(!pan.moved&&Math.hypot(dx,dy)<6)return;
      if(!pan.moved){
        pan.moved=true;
        beginCameraMotion403();
      }
      if(worldPersonTap400?.pointerId===e.pointerId)worldPersonTap400=null;
      if(boundaryTapCandidate381?.pointerId===e.pointerId)boundaryTapCandidate381.cancelled=true;
      if(seamTapCandidate310?.pointerId===e.pointerId)seamTapCandidate310.cancelled=true;
      if(blockDrag?.kind==='tap')blockDrag.moved=true;
      scheduleNavigationPan362();
      scene.classList.add('is-user-panning-362');
      e.preventDefault();
    },{passive:false});

    const finishNavigationPan362=e=>{
      const pan=navigationPan362;
      if(!pan||pan.pointerId!==e.pointerId)return;
      const personTap=worldPersonTap400?.pointerId===e.pointerId?worldPersonTap400:null;
      worldPersonTap400=null;
      if(pan.moved){
        stopNavigationPanFrame362();
        const targetX=pan.cameraX+(pan.latestX-pan.startX);
        const targetY=pan.cameraY+(pan.latestY-pan.startY);
        setCamera382({x:targetX,y:targetY,scale:pan.cameraScale},{immediate:true});
        suppressTapUntil=performance.now()+260;
        finishCameraMotion403();
        touchProject();
      }else if(personTap&&personSelectionEnabled400()&&performance.now()>suppressTapUntil){
        // Selection and focus are semantic consequences of a completed world
        // tap. They do not own the pointer stream that produced the tap.
        if(state.environmentSelectedPersonId400!==personTap.personId){
          setSelectedPerson400(personTap.personId);
        }else{
          beginPersonEditorTransition400(personTap.node,personTap.personId);
        }
      }
      navigationPan362=null;
      scene.classList.remove('is-user-panning-362');
    };
    canvas.addEventListener('pointerup',finishNavigationPan362);
    canvas.addEventListener('pointercancel',finishNavigationPan362);

    const bg=active()?.background,image=overlay.querySelector('#cbv2EnvironmentActiveImage255'),editableBlock=overlay.querySelector('.is-editable-258');
    if((state.environmentInteractionMode359||'navigate')==='image'&&editableBlock&&image&&bg?.type==='image'){
      bg.transform=bg.transform||{x:0,y:0,scale:1,rotation:0};let imageDrag=null;const imageStack=image.closest('.cbv2-environment-image-stack-370')||image;const applyImage=()=>{imageStack.style.setProperty('--env-image-x',`${Number(bg.transform.x)||0}px`);imageStack.style.setProperty('--env-image-y',`${Number(bg.transform.y)||0}px`);imageStack.style.setProperty('--env-image-scale',String(Number(bg.transform.scale)||1));imageStack.style.setProperty('--env-image-rotation',`${Number(bg.transform.rotation)||0}deg`);worldRenderer423?.schedule();};
      image.addEventListener('pointerdown',e=>{imageDrag={id:e.pointerId,x:e.clientX,y:e.clientY,tx:Number(bg.transform.x)||0,ty:Number(bg.transform.y)||0};image.setPointerCapture?.(e.pointerId);e.stopPropagation();e.preventDefault();});
      image.addEventListener('pointermove',e=>{if(!imageDrag||imageDrag.id!==e.pointerId)return;bg.transform.x=imageDrag.tx+(e.clientX-imageDrag.x)/camera.scale;bg.transform.y=imageDrag.ty+(e.clientY-imageDrag.y)/camera.scale;applyImage();e.preventDefault();});
      const endImage=e=>{if(!imageDrag||imageDrag.id!==e.pointerId)return;imageDrag=null;persist();};image.addEventListener('pointerup',endImage);image.addEventListener('pointercancel',endImage);
      editableBlock.addEventListener('wheel',e=>{bg.transform.scale=Math.max(.35,Math.min(5,(Number(bg.transform.scale)||1)*(e.deltaY<0?1.08:.92)));applyImage();persist();e.preventDefault();},{passive:false});
    }

    let resizeTimer=0;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{const mode=state.environmentViewMode255||'project',target=mode==='environment'?environmentTarget(active()):mode==='focused'?focusTarget(active()):projectTarget();animateCamera(target,{duration:320});},100)},{once:true});
  }


  function renderCBV2Placement(person, state) {
    const stage = state.stage;
    if (["arms","legs","feet","editor"].includes(stage)) cbv2SyncArms(state);
    const visible = cbv2VisibleBlocks(stage);

    const toolbarMode = state.toolbarLayout?.mode || "top";
    return `<section class="cbv2-screen cbv2-placement-stage cbv2-layout-116 cbv2-layout-117 toolbar-${escapeAttr(toolbarMode)} is-${escapeAttr(String(state.editorMode || 'Body').toLowerCase())}-mode-184" data-stage="${stage}" data-editor-mode="${escapeAttr(state.editorMode || 'Body')}">
      ${cbv2EnvironmentBackdropMarkup()}
      <div class="cbv2-top-swipe-zone-116" id="cbv2TopSwipeZone116" aria-hidden="true"></div>

      ${renderCBV2Toolbar(state,stage)}

      <div class="cbv2-edit-context-139 ${state.contextFocus === "state" ? "is-state-focused-147" : "is-name-focused-147"}" id="cbv2EditContext139">
        <button class="cbv2-edit-state-139" id="cbv2EditState147" type="button">NORMAL</button>
        <button class="cbv2-edit-name-139" id="cbv2EditName139" type="button">${escapeHTML(cbv2ChildLabel183(state.childArmedParent,state.activeChildBlock,cbv2EditingName139(state,stage)))}</button>
      </div>

      <main class="cbv2-character-card-116">
        <div class="cbv2-workspace cbv2-workspace-116">
          <div class="cbv2-body-canvas ${state.bodyLocked ? "is-rig-resting-113 is-free-camera-enabled-136" : "is-rig-editing-113"} ${cbv2ChildLodClass183(state.childArmedParent)}" id="cbv2BodyCanvas">
            <div class="cbv2-free-camera-layer-136" id="cbv2FreeCameraLayer136"
              style="--free-zoom:${Number(state.freeCamera?.zoom||1)};--free-x:${Number(state.freeCamera?.x||0)}px;--free-y:${Number(state.freeCamera?.y||0)}px;--free-rotation:${Number(state.freeCamera?.rotation||0)}deg">
              <div class="cbv2-preset-layer">${cbv2PresetMarkup(state)}</div>
              ${cbv2HeadFocusBlurMarkup170(state)}
              ${!state.bodyLocked && state.symmetry && ["torso","arms","legs","feet","editor"].includes(stage) ? `<i class="cbv2-symmetry-line" style="left:${cbv2BodyCenter(state)}%"></i>` : ""}
              ${visible.map(type => cbv2BlockMarkup(state,type,stage)).join("")}
              ${cbv2AllChildRigMarkup183(state)}
              ${cbv2PlacedObjectsMarkup199(state)}
            </div>
          </div>
        </div>
      </main>

      ${cbv2ObjectWorkspacePanel185(state)}

      ${stage === "editor" ? `<div class="cbv2-return-glow" id="bodyBuilderGlow70"><span></span><i></i><i></i></div>` : ""}
      <!-- Mobile Test 191: workspace navigation now lives on the mode control. -->
      ${renderCBV2FieldModal(state)}
    </section>`;
  }

  function renderCharacterBuilderV2() {
    window.__bbpEnvironmentCameraCleanup403?.();
    window.__bbpEnvironmentWorldRenderer423?.destroy?.();
    const person = ensurePerson31();
    const state = ensureCBV2(person);
    const overlay = builderOverlay31();
    overlay.tabIndex = -1;
    overlay.innerHTML =
      state.stage === "chooser" ? renderCBV2Chooser(person,state) :
      state.stage === "brain" ? renderCBV2Brain(person,state) :
      state.stage === "environment" ? renderCBV2EnvironmentProject(person,state) :
      state.stage === "detail" ? renderCBV2Detail(person,state) :
      state.stage === "preset" ? renderCBV2Preset(person,state) :
      state.stage === "prepare" ? renderCBV2Prepare(person,state) :
      renderCBV2Placement(person,state);
    bindCharacterBuilderV2(overlay, person, state);
    overlay.focus?.();
  }

  function bindCharacterBuilderV2(overlay, person, state) {
    bindCBV2IdentityFields(overlay, person, state);

    if (state.stage === "chooser") bindCBV2ChooserStage(overlay, person, state);
    else if (state.stage === "brain") bindCBV2BrainStage(overlay, person, state);
    else if (state.stage === "environment") bindCBV2EnvironmentProject255(overlay, person, state);
    else if (state.stage === "detail") bindCBV2DetailStage(overlay, person, state);
    else if (state.stage === "preset") bindCBV2PresetStage(overlay, person, state);
    else if (state.stage === "prepare") bindCBV2PrepareStage119(overlay, person, state);
    else bindCBV2PlacementStage(overlay, person, state);

    /*
      Mobile Test 191: bind the mode control for both the Body canvas and Brain
      workspace. This replaces the former full-canvas left/right gesture.
    */
    bindCBV2ModeNavigation191(overlay, person, state);
    bindCBV2WorkspaceNavigation(overlay, person, state);
    if (state.stage === "editor") bindBodyBuilderGlow70(overlay);
  }

  function bindCBV2IdentityFields(overlay, person, state) {
    const modal = overlay.querySelector("#cbv2FieldModal");
    const content = overlay.querySelector("#cbv2ModalContent");
    const identityStage = state.stage === "start";

    const close = () => {
      modal?.classList.remove("is-open");
      setTimeout(() => { if (modal) modal.hidden = true; }, 200);
    };

    const finishField = (field, value) => {
      if (field === "name" || field === "role") {
        const clean = String(value || "").trim();
        state.identity[field] = clean;
        person[field] = clean;
      }


      touchProject();
      close();
      setTimeout(renderCharacterBuilder31, 220);
    };

    overlay.querySelectorAll("[data-cbv2-close-modal]").forEach(el => el.addEventListener("click", close));

    const open = field => {
      if (!modal || !content) return;
      const current = state.identity[field] || "";

      if (field === "name") {
        const suggestions = ["Maya","Amanda","Mama","Mimi","Shawn","Jay"];
        content.innerHTML = `<p class="cbv2-eyebrow">QUICK FILL</p>
          <h2>Choose the character's name</h2>
          <div class="cbv2-quick-chip-grid">
            ${suggestions.map(value => `<button data-cbv2-quick-value="${escapeAttr(value)}" type="button">${escapeHTML(value)}</button>`).join("")}
          </div>
          <div class="cbv2-quick-custom-row">
            <input id="cbv2TextField" value="${escapeAttr(current)}" placeholder="Type a name...">
            <button id="cbv2SaveField" type="button">Save</button>
          </div>`;
      } else if (field === "role") {
        const suggestions = ["Student","Mother","Host","Customer","Friend","Teacher","Worker","Neighbor"];
        content.innerHTML = `<p class="cbv2-eyebrow">QUICK FILL</p>
          <h2>Choose their role</h2>
          <div class="cbv2-quick-chip-grid">
            ${suggestions.map(value => `<button data-cbv2-quick-value="${escapeAttr(value)}" type="button">${escapeHTML(value)}</button>`).join("")}
          </div>
          <div class="cbv2-quick-custom-row">
            <input id="cbv2TextField" value="${escapeAttr(current)}" placeholder="Type a role...">
            <button id="cbv2SaveField" type="button">Save</button>
          </div>`;
      } else if (field === "gender") {
        content.innerHTML = `<p class="cbv2-eyebrow">QUICK FILL</p>
          <h2>Choose gender</h2>
          <div class="cbv2-choice-grid cbv2-gender-quick-grid">
            <button data-cbv2-choice="M" type="button">M</button>
            <button data-cbv2-choice="F" type="button">F</button>
          </div>`;
      } else if (field === "skin") {
        const swatches = ["#f4d2b8","#ddb08d","#bd825f","#9b6347","#7b4936","#553123","#2f1a14","#17100d"];
        content.innerHTML = `<p class="cbv2-eyebrow">QUICK FILL</p>
          <h2>Choose skin tone</h2>
          <div class="cbv2-swatch-grid cbv2-swatch-grid-107">
            ${swatches.map(color => `<button data-cbv2-skin="${color}" type="button" style="--swatch:${color}" aria-label="Skin tone"></button>`).join("")}
          </div>`;
      }

      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add("is-open"));
      setTimeout(() => content.querySelector("#cbv2TextField")?.focus(), 80);

      content.querySelectorAll("[data-cbv2-quick-value]").forEach(button => {
        button.addEventListener("click", () => finishField(field, button.dataset.cbv2QuickValue));
      });

      content.querySelector("#cbv2SaveField")?.addEventListener("click", () => {
        finishField(field, content.querySelector("#cbv2TextField")?.value);
      });

      content.querySelector("#cbv2TextField")?.addEventListener("keydown", event => {
        if (event.key === "Enter") finishField(field, event.currentTarget.value);
      });

      content.querySelectorAll("[data-cbv2-choice]").forEach(button => {
        button.addEventListener("click", () => finishField("gender", button.dataset.cbv2Choice));
      });

      content.querySelectorAll("[data-cbv2-skin]").forEach(button => {
        button.addEventListener("click", () => finishField("skin", button.dataset.cbv2Skin));
      });
    };

    overlay.querySelectorAll("[data-cbv2-field]").forEach(button => {
      button.addEventListener("click", () => open(button.dataset.cbv2Field));
    });
  }


  function bindCBV2ChooserStage(overlay, person, state) {
    overlay.querySelectorAll("[data-cbv2-choose-workspace]").forEach(card => card.addEventListener("click", () => {
      const workspace = card.dataset.cbv2ChooseWorkspace;
      state.workspace = workspace;
      card.classList.add("is-expanding");
      overlay.querySelectorAll("[data-cbv2-choose-workspace]").forEach(other => {
        if (other !== card) other.classList.add("is-fading");
      });
      setTimeout(() => {
        state.stage = workspace === "body" ? (state.preset ? "head" : "preset") : "brain";
        touchProject();
        renderCharacterBuilder31();
      }, 620);
    }));
  }

  function bindCBV2BrainStage(overlay, person, state) {
    state.workspace = "brain";
  }

  function bindCBV2DetailStage(overlay, person, state) {
    overlay.querySelector("#cbv2ExitDetail")?.addEventListener("click", () => {
      state.bodyZoom = 1;
      state.detailRegion = null;
      state.stage = state.completed ? "editor" : "head";
      touchProject();
      renderCharacterBuilder31();
    });
    const detail = overlay.querySelector(".cbv2-detail-stage");
    detail?.addEventListener("wheel", event => {
      event.preventDefault();
      state.bodyZoom = Math.max(.7, Number(state.bodyZoom || 1) + (event.deltaY > 0 ? -.12 : .08));
      if (state.bodyZoom < 1.35) {
        state.detailRegion = null;
        state.stage = state.completed ? "editor" : "head";
        touchProject();
        renderCharacterBuilder31();
      }
    }, {passive:false});
  }

  /*
    RECESSED MODE CONTROL NAVIGATION (Mobile Test 191)
    --------------------------------------------------
    - Horizontal swipe selects Body or Brain.
    - Tap enters Object Mode; tapping Object returns to the last Body/Brain view.
    - The gesture is attached to the control itself, not the character canvas.
    Camera, body navigation depth, and rig transforms are deliberately untouched.
  */
  function bindCBV2ModeNavigation191(overlay, person, state) {
    const button = overlay.querySelector("#cbv2ModeButton139");
    if (!button) return;
    const label = button.querySelector("strong");
    let gesture = null;

    const structuralStage191 = workspace => {
      if (workspace === "brain") return "brain";
      if (workspace === "environment") return "environment";
      return state.completed ? "editor" : (state.preset ? "head" : "preset");
    };

    const animate191 = direction => {
      button.classList.remove("is-mode-left-191","is-mode-right-191","is-mode-tap-191");
      void button.offsetWidth;
      button.classList.add(direction < 0 ? "is-mode-left-191" : direction > 0 ? "is-mode-right-191" : "is-mode-tap-191");
      setTimeout(() => button.classList.remove("is-mode-left-191","is-mode-right-191","is-mode-tap-191"), 300);
    };

    const goWorkspace191 = (workspace, direction) => {
      if (!['body','brain','environment'].includes(workspace)) return;
      state.lastStructureWorkspace = workspace;
      state.workspace = workspace;
      state.editorMode = "Body";
      state.bodyLocked = ["brain","environment"].includes(workspace) ? true : state.bodyLocked;
      state.childFitEditing = false;
      if (label) label.textContent = workspace === "environment" ? "Environment" : workspace === "brain" ? "Brain" : "Body";
      animate191(direction);
      touchProject();
      setTimeout(() => {
        state.stage = structuralStage191(workspace);
        renderCharacterBuilder31();
      }, 180);
    };

    const toggleObject191 = () => {
      if (state.selectedNestedDetail?.id) {
        const selectedId=String(state.selectedNestedDetail.id);
        const selected=cbv2FindEditableItem234(state,selectedId);
        if(!selected) return;
        if(state.objectEditSession&&String(state.objectEditSession.id)===selectedId) state.objectEditSession=null;
        else state.objectEditSession={id:selectedId,snapshot:{offsetX:Number(selected.offsetX||0),offsetY:Number(selected.offsetY||0),localX:Number(selected.localX||50),localY:Number(selected.localY||50),width:Number(selected.width||24),height:Number(selected.height||24),aspectRatio:Number(selected.aspectRatio||1),scale:Number(selected.scale||1),rotation:Number(selected.rotation||0),anchor:null}};
        touchProject();renderCharacterBuilder31();return;
      }

      if (state.editorMode === "Object") {
        const workspace = ["brain","environment"].includes(state.lastStructureWorkspace) ? state.lastStructureWorkspace : "body";
        goWorkspace191(workspace, 0);
        return;
      }

      // Object Mode always uses the character canvas; Brain remains remembered.
      state.lastStructureWorkspace = ["brain","environment"].includes(state.workspace) ? state.workspace : "body";
      state.workspace = "body";
      state.editorMode = "Object";
      state.bodyLocked = true;
      state.childFitEditing = false;
      state.stage = structuralStage191("body");
      if (label) label.textContent = "Object";
      animate191(0);
      touchProject();
      setTimeout(renderCharacterBuilder31, 180);
    };

    button.addEventListener("pointerdown", event => {
      if (event.button !== undefined && event.button !== 0 && event.pointerType !== "touch") return;
      gesture = {id:event.pointerId,x:event.clientX,y:event.clientY};
      button.classList.add("is-mode-pressed-191");
      try { button.setPointerCapture?.(event.pointerId); } catch {}
      event.preventDefault();
      event.stopPropagation();
    });

    button.addEventListener("pointermove", event => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const dx = event.clientX-gesture.x;
      if (label) label.style.transform = `translateX(${Math.max(-18,Math.min(18,dx*.28))}px)`;
    });

    const finish191 = (event, cancelled=false) => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const dx = event.clientX-gesture.x;
      const dy = event.clientY-gesture.y;
      gesture = null;
      button.classList.remove("is-mode-pressed-191");
      if (label) label.style.transform = "";
      try { button.releasePointerCapture?.(event.pointerId); } catch {}

      if (!cancelled && Math.abs(dx) >= 34 && Math.abs(dx) > Math.abs(dy)*1.15) {
        const order = ["body","brain","environment"];
        const current = order.includes(state.workspace) ? state.workspace : "body";
        const currentIndex = order.indexOf(current);
        const nextIndex = dx < 0 ? Math.min(order.length - 1, currentIndex + 1) : Math.max(0, currentIndex - 1);
        if (nextIndex !== currentIndex) goWorkspace191(order[nextIndex], dx < 0 ? -1 : 1);
      } else if (!cancelled) {
        toggleObject191();
      }
    };

    button.addEventListener("pointerup", event => finish191(event,false));
    button.addEventListener("pointercancel", event => finish191(event,true));
  }

  function bindCBV2WorkspaceNavigation(overlay, person, state) {
    overlay.querySelectorAll("[data-cbv2-workspace]").forEach(dot => dot.addEventListener("click", () => {
      const workspace = dot.dataset.cbv2Workspace;
      if (workspace === state.workspace) return;
      switchCBV2Workspace(person, state, workspace, overlay);
    }));
  }

  function switchCBV2Workspace(person, state, workspace, overlay) {
    const screen = overlay.querySelector(".cbv2-screen");
    screen?.classList.add(workspace === "brain" ? "is-switching-left" : "is-switching-right");
    setTimeout(() => {
      state.workspace = workspace;
      state.stage = workspace === "brain" ? "brain" : (state.completed ? "editor" : (state.preset ? "head" : "preset"));
      touchProject();
      renderCharacterBuilder31();
    }, 430);
  }

  // ========================================
  // Character Builder — Skin Library Drag Flow
  // ========================================
  // The Skin Library has dedicated item selectors because Object Workspace
  // classes own expansion, opacity, and palette state that do not belong here.
  // Both mouse and pointer transports feed the same existing body payload and
  // the same placement functions; no second body format or renderer is created.
  function bindCBV2PresetStage(overlay, person, state) {
    const choose = preset => {
      state.preset = preset;
      state.stage = "prepare";
      state.bodyLocked = false;
      state.imagePrep = {x:0,y:0,scale:1,rotation:0,flip:false,confirmed:false};
      cbv2EnsureBlock(state,"head");
      touchProject();
      const selected = overlay.querySelector(`[data-cbv2-uploaded-preset="${preset.index}"]`);
      selected?.classList.add("is-selected");
      setTimeout(renderCharacterBuilder31, 360);
    };

    const dropCanvas = overlay.querySelector("#cbv2BodyCanvas");
    const libraryItems = overlay.querySelectorAll(".cbv2-skin-library-item-251");
    const skinWorkspace = overlay.querySelector("#cbv2SkinWorkspace242");
    const skinWorkspaceGrip = overlay.querySelector("#cbv2SkinWorkspaceGrip250");
    let activePayload = null;
    let pointerDrag = null;

    // ========================================
    // Character Builder — Resizable Skin Library
    // ========================================
    // The grip changes only the dedicated Skin Library height. It intentionally
    // does not reuse Object Workspace expansion state, classes, or listeners.
    // Dragging upward reveals more library content; dragging downward returns
    // the panel toward its compact height. The chosen height survives filter
    // rerenders through the existing Character Builder state object.
    if (skinWorkspace && skinWorkspaceGrip) {
      let resizeSession = null;

      const getResizeBounds = () => {
        const panelRect = skinWorkspace.getBoundingClientRect();
        const screenRect = overlay.getBoundingClientRect();
        const toolbar = overlay.querySelector(".cbv2-toolbar-116, .cbv2-toolbar");
        const toolbarRect = toolbar?.getBoundingClientRect();
        const compactHeight = Math.min(300, Math.max(230, screenRect.height * .30));
        const topLimit = Math.max(12, (toolbarRect?.bottom || screenRect.top) - screenRect.top + 16);
        const panelBottom = panelRect.bottom - screenRect.top;
        const expandedHeight = Math.max(compactHeight, panelBottom - topLimit);
        return { min:compactHeight, max:expandedHeight };
      };

      const finishSkinResize = event => {
        if (!resizeSession || event.pointerId !== resizeSession.pointerId) return;
        try { skinWorkspaceGrip.releasePointerCapture?.(event.pointerId); } catch {}
        skinWorkspace.classList.remove("is-resizing-252");
        const height = Math.round(skinWorkspace.getBoundingClientRect().height);
        state.skinLibraryHeightPx = height;
        resizeSession = null;
        touchProject();
      };

      skinWorkspaceGrip.addEventListener("pointerdown", event => {
        if (event.button !== undefined && event.button !== 0) return;
        const bounds = getResizeBounds();
        resizeSession = {
          pointerId:event.pointerId,
          startY:event.clientY,
          startHeight:skinWorkspace.getBoundingClientRect().height,
          minHeight:bounds.min,
          maxHeight:bounds.max
        };
        skinWorkspaceGrip.setPointerCapture?.(event.pointerId);
        skinWorkspace.classList.add("is-resizing-252");
        event.preventDefault();
      });

      skinWorkspaceGrip.addEventListener("pointermove", event => {
        if (!resizeSession || event.pointerId !== resizeSession.pointerId) return;
        const nextHeight = Math.min(
          resizeSession.maxHeight,
          Math.max(resizeSession.minHeight, resizeSession.startHeight + resizeSession.startY - event.clientY)
        );
        skinWorkspace.style.height = `${Math.round(nextHeight)}px`;
        event.preventDefault();
      });

      skinWorkspaceGrip.addEventListener("pointerup", finishSkinResize);
      skinWorkspaceGrip.addEventListener("pointercancel", finishSkinResize);
    }

    const readPayload = card => card.hasAttribute("data-cbv2-rigged-body")
      ? {kind:"rigged", id:card.dataset.cbv2RiggedBody}
      : {kind:"raw", index:Number(card.dataset.cbv2UploadedPreset)};

    // The canvas receives the existing body payload and continues through the
    // original rigged-body loader or raw-skin preparation path.
    const placePayload = payload => {
      if (!payload) return;
      if (payload.kind === "rigged") {
        const body = cbv2ReadSharedRiggedBodies124().find(item => item.id === payload.id);
        if (!body) return;
        cbv2LoadRiggedBody124(state, body).then(loaded => {
          if (!loaded) return;
          touchProject();
          renderCharacterBuilder31();
        });
        return;
      }
      const preset = state.uploadedPresets?.[Number(payload.index)];
      if (preset) choose({kind:"image",id:preset.id,src:preset.src,name:preset.name,index:Number(payload.index)});
    };

    const setDropReady = ready => dropCanvas?.classList.toggle("is-drag-over-242", Boolean(ready));

    // Retract the bottom sheet only while an item is actively being moved.
    // This exposes the full canvas without changing the user's saved library
    // height or reconnecting the Skin Library to Object Workspace state.
    const setSkinLibraryRetracted = retracted => {
      skinWorkspace?.classList.toggle("is-drag-retracted-253", Boolean(retracted));
    };

    const pointInsideCanvas = (x,y) => {
      if (!dropCanvas) return false;
      const rect = dropCanvas.getBoundingClientRect();
      return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    };

    libraryItems.forEach(card => {
      // Each rendered card is bound once during this overlay lifecycle. A fresh
      // overlay is created on rerender, so listeners cannot accumulate.
      card.addEventListener("dragstart", event => {
        activePayload = readPayload(card);
        event.dataTransfer?.setData("text/plain", JSON.stringify(activePayload));
        if (event.dataTransfer) event.dataTransfer.effectAllowed = "copy";
        card.classList.add("is-dragging-242");

        // Wait one frame so the browser can capture its native drag preview
        // before the containing bottom sheet slides below the viewport.
        requestAnimationFrame(() => {
          if (activePayload) setSkinLibraryRetracted(true);
        });
      });
      card.addEventListener("dragend", () => {
        card.classList.remove("is-dragging-242");
        activePayload = null;
        setDropReady(false);
        setSkinLibraryRetracted(false);
      });

      // Pointer transport preserves the same payload/drop lifecycle on touch
      // devices where native HTML drag events are not consistently emitted.
      card.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse") return;
        pointerDrag = {id:event.pointerId, card, payload:readPayload(card), x:event.clientX, y:event.clientY, moved:false};
        card.setPointerCapture?.(event.pointerId);
      });
      card.addEventListener("pointermove", event => {
        if (!pointerDrag || event.pointerId !== pointerDrag.id) return;
        const moved = Math.hypot(event.clientX-pointerDrag.x,event.clientY-pointerDrag.y) > 8;
        if (!moved && !pointerDrag.moved) return;
        pointerDrag.moved = true;
        event.preventDefault();
        card.classList.add("is-dragging-242");
        setSkinLibraryRetracted(true);
        setDropReady(pointInsideCanvas(event.clientX,event.clientY));
      });
      const finishPointerDrag = (event,cancelled=false) => {
        if (!pointerDrag || event.pointerId !== pointerDrag.id) return;
        const shouldPlace = !cancelled && pointerDrag.moved && pointInsideCanvas(event.clientX,event.clientY);
        card.classList.remove("is-dragging-242");
        setDropReady(false);
        setSkinLibraryRetracted(false);
        try { card.releasePointerCapture?.(event.pointerId); } catch {}
        const payload = pointerDrag.payload;
        pointerDrag = null;
        if (shouldPlace) placePayload(payload);
      };
      card.addEventListener("pointerup", event => finishPointerDrag(event,false));
      card.addEventListener("pointercancel", event => finishPointerDrag(event,true));
    });

    dropCanvas?.addEventListener("dragover", event => {
      event.preventDefault();
      setDropReady(true);
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    });
    dropCanvas?.addEventListener("dragleave", event => {
      if (!dropCanvas.contains(event.relatedTarget)) setDropReady(false);
    });
    dropCanvas?.addEventListener("drop", event => {
      event.preventDefault();
      setDropReady(false);
      setSkinLibraryRetracted(false);
      let payload = activePayload;
      if (!payload) {
        try { payload = JSON.parse(event.dataTransfer?.getData("text/plain") || ""); } catch {}
      }
      placePayload(payload);
    });

    overlay.querySelectorAll("[data-cbv2-uploaded-preset]").forEach(button => button.addEventListener("click", () => {
      const index = Number(button.dataset.cbv2UploadedPreset);
      const preset = state.uploadedPresets[index];
      if (preset) choose({kind:"image",id:preset.id,src:preset.src,name:preset.name,index});
    }));

    overlay.querySelectorAll("[data-cbv2-rigged-body]").forEach(button => button.addEventListener("click", () => {
      const body = cbv2ReadSharedRiggedBodies124().find(item => item.id === button.dataset.cbv2RiggedBody);
      if (!body) return;
      cbv2LoadRiggedBody124(state, body).then(loaded => {
        if (!loaded) return;
        touchProject();
        renderCharacterBuilder31();
      });
    }));

    overlay.querySelectorAll("[data-cbv2-gender-filter]").forEach(button => button.addEventListener("click", () => {
      state.skinFilters.gender = button.dataset.cbv2GenderFilter;
      touchProject();
      renderCharacterBuilder31();
    }));

    overlay.querySelectorAll("[data-cbv2-tone-filter]").forEach(button => button.addEventListener("click", () => {
      state.skinFilters.tone = button.dataset.cbv2ToneFilter;
      touchProject();
      renderCharacterBuilder31();
    }));

    const search = overlay.querySelector("#cbv2SkinSearch111");
    search?.addEventListener("input", event => {
      state.skinFilters.search = event.currentTarget.value;
      clearTimeout(search._skinSearchTimer111);
      search._skinSearchTimer111 = setTimeout(() => {
        touchProject();
        renderCharacterBuilder31();
      }, 220);
    });

    overlay.querySelector("#cbv2PresetUpload")?.addEventListener("change", event => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const currentGender = state.skinFilters.gender === "any" ? "any" : state.skinFilters.gender;
        const currentTone = state.skinFilters.tone === "any" ? "any" : state.skinFilters.tone;
        const preset = {
          id:`skin_${Date.now()}`,
          name:file.name.replace(/\.[^.]+$/,""),
          src:String(reader.result||""),
          gender:currentGender,
          tone:currentTone
        };
        state.uploadedPresets.push(preset);
        state.preset = {kind:"image",id:preset.id,src:preset.src,name:preset.name,index:state.uploadedPresets.length-1};
        state.stage = "prepare";
        state.imagePrep = {x:0,y:0,scale:1,rotation:0,flip:false,confirmed:false};
        touchProject();
        renderCharacterBuilder31();
      };
      reader.readAsDataURL(file);
    });
  }

  function bindCBV2Toolbar116(overlay, person, state) {
    const slab = overlay.querySelector("#cbv2CommandSlab116");
    const surface = overlay.querySelector("#cbv2ToolbarSurface117");
    const dragPad = overlay.querySelector("#cbv2ToolbarDragPad123");
    const home = overlay.querySelector("#cbv2ToolbarHome116");
    const screen = overlay.querySelector(".cbv2-layout-117");
    if (!slab || !surface || !screen) return;

    const modeGroup423 = surface.querySelector('[data-bbp-toolbar-slot="mode"]');
    const modeCloud423 = surface.querySelector('.cbv2-toolbar-mode-cloud-423');
    const positionModeCloud423 = () => {
      if (!modeGroup423 || !modeCloud423 || !modeGroup423.isConnected || !surface.isConnected) return;
      const surfaceRect = surface.getBoundingClientRect();
      const modeRect = modeGroup423.getBoundingClientRect();
      if (!surfaceRect.width || !modeRect.width) return;
      const floating = slab.classList.contains('is-floating');
      const horizontalBleed = floating ? 18 : 28;
      const left = modeRect.left - surfaceRect.left - horizontalBleed;
      const width = modeRect.width + horizontalBleed * 2;
      modeCloud423.style.setProperty('--bbp-mode-cloud-left-423', `${left}px`);
      modeCloud423.style.setProperty('--bbp-mode-cloud-width-423', `${width}px`);
    };

    overlay.__bbpModeCloudObserver423?.disconnect?.();
    if (typeof ResizeObserver === 'function' && modeGroup423 && modeCloud423) {
      const observer423 = new ResizeObserver(() => positionModeCloud423());
      observer423.observe(surface);
      observer423.observe(modeGroup423);
      overlay.__bbpModeCloudObserver423 = observer423;
    }
    requestAnimationFrame(positionModeCloud423);

    const modeButton = overlay.querySelector("#cbv2Story378, #cbv2EnvironmentStory380");
    modeButton?.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      toggleCoreStoryMode417(state);
    });

    const saveLayout = layout => {
      state.toolbarLayout = {...state.toolbarLayout,...layout};
      touchProject();
    };

    const applyMode = mode => {
      slab.classList.remove("is-top","is-bottom","is-left","is-right","is-floating");
      slab.classList.add(`is-${mode}`);
      slab.dataset.toolbarMode = mode;
      screen.classList.remove("toolbar-top","toolbar-floating");
      screen.classList.add(`toolbar-${mode}`);
      requestAnimationFrame(positionModeCloud423);
    };

    home?.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      slab.classList.add("is-returning-home-116");
      applyMode("top");
      slab.style.left = "";
      slab.style.top = "";
      slab.style.right = "";
      slab.style.bottom = "";
      saveLayout({mode:"top",x:24,y:18});
      setTimeout(() => slab.classList.remove("is-returning-home-116"), 480);
    });

    const beginToolbarDrag = event => {
      if (event.button !== undefined && event.button !== 0 && event.pointerType !== "touch") return;
      if (event.target.closest(".cbv2-toolbar-home-118")) return;
      if (event.target.closest("button") && !event.target.closest("#cbv2ToolbarDragPad123")) return;

      event.preventDefault();
      event.stopPropagation();

      const screenRect = screen.getBoundingClientRect();
      const slabRect = slab.getBoundingClientRect();
      const start = {
        id:event.pointerId,
        x:event.clientX,
        y:event.clientY,
        left:slabRect.left-screenRect.left,
        top:slabRect.top-screenRect.top
      };

      applyMode("floating");
      slab.style.right = "auto";
      slab.style.bottom = "auto";
      slab.style.left = `${Math.max(10,start.left)}px`;
      slab.style.top = `${Math.max(10,start.top)}px`;
      slab.classList.add("is-dragging-toolbar-116");
      const captureTarget = dragPad || surface;
      captureTarget.setPointerCapture?.(event.pointerId);

      const move = moveEvent => {
        if (moveEvent.pointerId !== start.id) return;
        moveEvent.preventDefault();

        const maxX = Math.max(10,screenRect.width-slab.offsetWidth-10);
        const maxY = Math.max(10,screenRect.height-slab.offsetHeight-10);
        const x = Math.max(10,Math.min(maxX,start.left+(moveEvent.clientX-start.x)));
        const y = Math.max(10,Math.min(maxY,start.top+(moveEvent.clientY-start.y)));

        slab.style.left = `${x}px`;
        slab.style.top = `${y}px`;
      };

      const finish = endEvent => {
        if (endEvent?.pointerId !== undefined && endEvent.pointerId !== start.id) return;

        const rect = slab.getBoundingClientRect();
        const relativeTop = rect.top-screenRect.top;
        const snapToTop = relativeTop <= 62;

        if (snapToTop) {
          applyMode("top");
          slab.style.left = "";
          slab.style.top = "";
          slab.style.right = "";
          slab.style.bottom = "";
          saveLayout({mode:"top",x:24,y:18});
        } else {
          const x = Math.max(10,rect.left-screenRect.left);
          const y = Math.max(10,rect.top-screenRect.top);
          applyMode("floating");
          slab.style.left = `${x}px`;
          slab.style.top = `${y}px`;
          saveLayout({mode:"floating",x,y});
        }

        slab.classList.remove("is-dragging-toolbar-116");
        try { captureTarget.releasePointerCapture?.(start.id); } catch {}
        captureTarget.removeEventListener("pointermove",move);
        captureTarget.removeEventListener("pointerup",finish);
        captureTarget.removeEventListener("pointercancel",finish);
        captureTarget.removeEventListener("lostpointercapture",finish);
      };

      captureTarget.addEventListener("pointermove",move);
      captureTarget.addEventListener("pointerup",finish);
      captureTarget.addEventListener("pointercancel",finish);
      captureTarget.addEventListener("lostpointercapture",finish);
    };

    surface.addEventListener("pointerdown", beginToolbarDrag);
    dragPad?.addEventListener("pointerdown", beginToolbarDrag);

    // High-priority top-edge swipe: down returns to Environment.
    const topZone = overlay.querySelector("#cbv2TopSwipeZone116");
    let topSwipe = null;
    topZone?.addEventListener("pointerdown", event => {
      event.preventDefault();
      event.stopPropagation();
      topSwipe = {id:event.pointerId,x:event.clientX,y:event.clientY};
      topZone.setPointerCapture?.(event.pointerId);
    });
    topZone?.addEventListener("pointerup", event => {
      if (!topSwipe || event.pointerId !== topSwipe.id) return;
      const dy = event.clientY-topSwipe.y;
      const dx = Math.abs(event.clientX-topSwipe.x);
      topSwipe = null;
      if (dy >= 72 && dy > dx*1.2) bodyBuilderExitFlow70();
    });
    topZone?.addEventListener("pointercancel", () => { topSwipe = null; });

    /*
      Mobile Test 191: the former full-viewport Body/Brain swipe was removed.
      Workspace changes now originate only from the recessed mode control.
    */
  }

  function bindCBV2PrepareStage119(overlay, person, state) {
    const canvas = overlay.querySelector("#cbv2PrepCanvas119");
    const image = overlay.querySelector("#cbv2PrepImage119");
    if (!canvas || !image) return;

    const prep = state.imagePrep ||= {x:0,y:0,scale:1,rotation:0,flip:false,confirmed:false};
    const paint = () => {
      image.style.setProperty("--prep-x",`${Number(prep.x||0)}px`);
      image.style.setProperty("--prep-y",`${Number(prep.y||0)}px`);
      image.style.setProperty("--prep-scale",String(Number(prep.scale||1)));
      image.style.setProperty("--prep-rotation",`${Number(prep.rotation||0)}deg`);
      image.style.setProperty("--prep-flip",prep.flip ? "-1" : "1");
    };

    let drag = null;
    image.addEventListener("pointerdown",event=>{
      if (event.button !== undefined && event.button !== 0 && event.pointerType !== "touch") return;
      event.preventDefault();
      drag={id:event.pointerId,x:event.clientX,y:event.clientY,startX:Number(prep.x||0),startY:Number(prep.y||0)};
      image.setPointerCapture?.(event.pointerId);
      image.classList.add("is-moving");
    });
    image.addEventListener("pointermove",event=>{
      if (!drag || event.pointerId !== drag.id) return;
      event.preventDefault();
      prep.x=drag.startX+(event.clientX-drag.x);
      prep.y=drag.startY+(event.clientY-drag.y);
      paint();
    });
    const finish=event=>{
      if (!drag || (event?.pointerId !== undefined && event.pointerId !== drag.id)) return;
      try { image.releasePointerCapture?.(drag.id); } catch {}
      drag=null;
      image.classList.remove("is-moving");
      touchProject();
    };
    image.addEventListener("pointerup",finish);
    image.addEventListener("pointercancel",finish);
    image.addEventListener("lostpointercapture",finish);

    canvas.addEventListener("wheel",event=>{
      event.preventDefault();
      prep.scale=Math.max(.35,Math.min(3,Number(prep.scale||1)+(event.deltaY>0?-.06:.06)));
      paint();
      touchProject();
    },{passive:false});

    overlay.querySelectorAll("[data-prep-action]").forEach(button=>button.addEventListener("click",()=>{
      const action=button.dataset.prepAction;
      if(action==="zoom-out") prep.scale=Math.max(.35,Number(prep.scale||1)-.1);
      if(action==="zoom-in") prep.scale=Math.min(3,Number(prep.scale||1)+.1);
      if(action==="rotate-left") prep.rotation=Math.max(-20,Number(prep.rotation||0)-1);
      if(action==="rotate-right") prep.rotation=Math.min(20,Number(prep.rotation||0)+1);
      if(action==="flip") prep.flip=!prep.flip;
      if(action==="reset") Object.assign(prep,{x:0,y:0,scale:1,rotation:0,flip:false});
      paint();
      touchProject();
    }));

    overlay.querySelector("#cbv2ConfirmImage119")?.addEventListener("click",()=>{
      prep.confirmed=true;
      state.stage="head";
      cbv2EnsureBlock(state,"head");
      touchProject();
      renderCharacterBuilder31();
    });

    const topZone=overlay.querySelector("#cbv2TopSwipeZone116");
    let swipe=null;
    topZone?.addEventListener("pointerdown",event=>{
      swipe={id:event.pointerId,x:event.clientX,y:event.clientY};
      topZone.setPointerCapture?.(event.pointerId);
    });
    topZone?.addEventListener("pointerup",event=>{
      if(!swipe||event.pointerId!==swipe.id)return;
      const dy=event.clientY-swipe.y;
      const dx=Math.abs(event.clientX-swipe.x);
      swipe=null;
      if(dy>=86&&dy>dx*1.25)bodyBuilderExitFlow70();
    });
  }

  function bindCBV2PlacementStage(overlay, person, state) {
    const stage = state.stage;
    state.workspace = "body";
    bindCBV2Toolbar116(overlay, person, state);
    bindCBV2Blocks(overlay, person, state);

    /*
      MOBILE TEST 201 — BACKGROUND RETURNS TO FULL BODY
      --------------------------------------------------
      A deliberate tap on unused canvas space exits any open child level and restores
      the full-body camera/selection. A movement threshold prevents camera pans from
      being mistaken for background taps. Body blocks, children, placed objects, and
      controls remain responsible for their own gestures and never trigger this path.
    */
    (()=>{
      const canvas=overlay.querySelector("#cbv2BodyCanvas");
      if(!canvas) return;
      let backgroundPress201=null;
      const isBackgroundTarget201=target=>!target.closest(
        "[data-cbv2-block],[data-cbv2-child],.cbv2-placed-object-199,button,input,select,textarea,[data-cbv2-resize],[data-cbv2-rotate]"
      );
      canvas.addEventListener("pointerdown",event=>{
        if(!isBackgroundTarget201(event.target)) return;
        backgroundPress201={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
      });
      canvas.addEventListener("pointermove",event=>{
        if(!backgroundPress201 || event.pointerId!==backgroundPress201.id) return;
        if(Math.hypot(event.clientX-backgroundPress201.x,event.clientY-backgroundPress201.y)>7){
          backgroundPress201.moved=true;
        }
      });
      const finishBackground201=event=>{
        if(!backgroundPress201 || event.pointerId!==backgroundPress201.id) return;
        const press=backgroundPress201;
        backgroundPress201=null;
        if(press.moved || !isBackgroundTarget201(event.target)) return;

        state.activeBlock=null;
        state.focusedRegion=null;
        state.childArmedParent=null;
        state.activeChildBlock=null;
        state.childFitEditing=false;
        state.freeCamera={zoom:1,x:0,y:0,rotation:0};
        touchProject();
        renderCharacterBuilder31();
      };
      canvas.addEventListener("pointerup",finishBackground201);
      canvas.addEventListener("pointercancel",()=>{backgroundPress201=null});
    })();

    bindCBV2HeadChildren161(overlay, state);
    bindCBV2TorsoChildren178(overlay, state);
    bindCBV2ArmChildren179(overlay, state);
    bindCBV2LegChildren180(overlay, state);
    bindCBV2FootChildren181(overlay, state);
    bindCBV2BodyZoom(overlay, person, state);
    overlay.querySelector("#cbv2ConfirmStep")?.addEventListener("click", () => {
      const canvas = overlay.querySelector("#cbv2BodyCanvas");
      canvas?.classList.add("is-confirming");
      setTimeout(() => {
        if (stage === "head") {
          state.stage = "torso";
          cbv2EnsureBlock(state,"torso");
        } else if (stage === "torso") {
          state.stage = "arms";
          cbv2CreateArmsFromTorso(state);
        } else if (stage === "arms") {
          state.stage = "legs";
          cbv2EnsureBlock(state,"leftLeg"); cbv2EnsureBlock(state,"rightLeg"); cbv2SyncLegs(state);
        } else if (stage === "legs") {
          state.stage = "feet";
          cbv2EnsureBlock(state,"leftFoot"); cbv2EnsureBlock(state,"rightFoot"); cbv2SyncFeet(state);
        } else if (stage === "feet") {
          state.stage = "editor";
          state.completed = true;
          state.bodyLocked = false;
          person.setupComplete = true;
        }
        touchProject();
        renderCharacterBuilder31();
      }, 420);
    });
    overlay.querySelector("#cbv2Draw378")?.addEventListener("click", () => {
      state.drawMode378 = !state.drawMode378;
      if (state.drawMode378) state.storyMode378 = false;
      touchProject(); renderCharacterBuilder31();
    });
    overlay.querySelector("#cbv2Layers378")?.addEventListener("click", () => {
      state.layersOpen378 = !state.layersOpen378;
      touchProject(); renderCharacterBuilder31();
    });
    overlay.querySelector("#cbv2LayersClose378")?.addEventListener("click", () => {
      state.layersOpen378 = false;
      touchProject(); renderCharacterBuilder31();
    });
    overlay.querySelector("#cbv2Undo378")?.addEventListener("click", event => {
      const button=event.currentTarget;
      button.classList.remove("is-not-ready-104"); void button.offsetWidth;
      button.classList.add("is-not-ready-104");
      setTimeout(()=>button.classList.remove("is-not-ready-104"),520);
    });
    overlay.querySelector("#cbv2Redo378")?.addEventListener("click", event => {
      const button=event.currentTarget;
      button.classList.remove("is-not-ready-104"); void button.offsetWidth;
      button.classList.add("is-not-ready-104");
      setTimeout(()=>button.classList.remove("is-not-ready-104"),520);
    });
    overlay.querySelector("#cbv2SaveAs380")?.addEventListener("click", () => {
      cbv2SaveCurrentBody124(state);
    });

    overlay.querySelector("#cbv2EnvironmentDraw380")?.addEventListener("click", () => {
      state.environmentDrawMode380 = !state.environmentDrawMode380;
      state.environmentWorkspaceEditing380 = false;
      cbv2SetEnvironmentPrimaryMode381(state,'navigate');
      state.environmentEditingBlockId380 = null;
      touchProject(); renderCharacterBuilder31();
    });
    overlay.querySelector("#cbv2EnvironmentSelect380")?.addEventListener("click", () => {
      cbv2SetEnvironmentPrimaryMode381(state,'select');
      state.environmentWorkspaceEditing380 = false;
      state.environmentEditingBlockId380 = null;
      touchProject(); renderCharacterBuilder31();
    });
    overlay.querySelector("#cbv2EnvironmentLayerUp380")?.addEventListener("click", () => {
      const env=active();const block=env?.boundaries?.find(item=>item.id===state.environmentSelectedBlockId380);if(!block)return;
      const top=Math.max(-1,...env.boundaries.map(item=>Number(item.layer)||0));block.layer=top+1;touchProject();renderCharacterBuilder31();
    });
    overlay.querySelector("#cbv2EnvironmentLayerDown380")?.addEventListener("click", () => {
      const env=active();const block=env?.boundaries?.find(item=>item.id===state.environmentSelectedBlockId380);if(!block)return;
      const bottom=Math.min(1,...env.boundaries.map(item=>Number(item.layer)||0));block.layer=bottom-1;touchProject();renderCharacterBuilder31();
    });
    ["#cbv2EnvironmentUndo380", "#cbv2EnvironmentRedo380"].forEach(selector => {
      overlay.querySelector(selector)?.addEventListener("click", event => {
        const button = event.currentTarget;
        button.classList.remove("is-not-ready-104"); void button.offsetWidth;
        button.classList.add("is-not-ready-104");
        setTimeout(() => button.classList.remove("is-not-ready-104"), 520);
      });
    });

    overlay.querySelector("#cbv2Symmetry")?.addEventListener("click", () => {
      state.symmetry = !state.symmetry;
      if (state.symmetry) {
        cbv2SyncArms(state);
        if (state.blocks.leftArm && state.blocks.rightArm) {
          const left = state.blocks.leftArm;
          const right = state.blocks.rightArm;
          const sharedWidth = Math.max(5, left.w || right.w || 6);
          const sharedHeight = Math.max(5, left.h || right.h || 6);
          left.w = right.w = sharedWidth;
          left.h = right.h = sharedHeight;
          right.y = left.y;
          left.rotation = Number(left.rotation || 0);
          right.rotation = -left.rotation;
          cbv2AttachArmsToTorso(state);
        }
        cbv2SyncLegs(state);
        cbv2SyncFeet(state);
      }
      touchProject(); renderCharacterBuilder31();
    });
    overlay.querySelector("#cbv2Refit")?.addEventListener("click", () => {
      if (state.stage === "editor" && state.bodyLocked) {
        state.freeCamera = {zoom:1,x:0,y:0,rotation:0};
      } else {
        state.stage = "head";
        state.activeBlock = null;
      }
      touchProject();
      renderCharacterBuilder31();
    });

    /*
      Editor primary action. When any supported parent child rig is armed, this button toggles
      the whole child rig between browse/select mode and Edit Fit mode.
      It is intentionally not a per-child edit toggle.
    */
    overlay.querySelector("#cbv2BodyConfirm108")?.addEventListener("click", () => {
      const canvas = overlay.querySelector("#cbv2BodyCanvas");

      /*
        Object Mode owns this command once objects exist. Do not let the button
        accidentally unlock or reshape the body while Object Mode is active.
      */
      if (state.editorMode === "Object") {
        const selectedId=String(state.selectedNestedDetail?.id||state.selectedPlacedObjectId||"");
        const selected=cbv2FindEditableItem234(state,selectedId);
        if(selected){
          if(state.objectEditSession && String(state.objectEditSession.id)===String(selected.id)){
            state.objectEditSession=null;
          }else{
            state.objectEditSession={
              id:String(selected.id),
              snapshot:{
                x:Number(selected.x||50),y:Number(selected.y||50),
                offsetX:Number(selected.offsetX||0),offsetY:Number(selected.offsetY||0),
                width:Number(selected.width||96),height:Number(selected.height||0),
                aspectRatio:Number(selected.aspectRatio||0),scale:Number(selected.scale||1),
                rotation:Number(selected.rotation||0),
                anchor:selected.anchor && typeof selected.anchor==='object' ? {...selected.anchor} : selected.anchor
              }
            };
          }
          touchProject();
          renderCharacterBuilder31();
          return;
        }
        /* No object target: Edit falls back to the body instead of looking disabled. */
        state.editorMode="Body";
        state.objectEditSession=null;
      }

      if (cbv2HasChildRig183(state.childArmedParent)) {
        state.childFitEditing = !state.childFitEditing;
        if (!state.childFitEditing) state.activeChildBlock = null;
        touchProject();
        renderCharacterBuilder31();
        return;
      }
      if (!state.bodyLocked) {
        canvas?.classList.add("is-body-complete-108");
        setTimeout(() => {
          state.bodyLocked = true;
          state.activeBlock = null;
          state.freeCamera = {zoom:1,x:0,y:0,rotation:0};
          touchProject();
          renderCharacterBuilder31();
        }, 560);
      } else {
        state.bodyLocked = false;
        state.freeCamera = {zoom:1,x:0,y:0,rotation:0};
        touchProject();
        renderCharacterBuilder31();
      }
    });

    overlay.querySelector("#cbv2Library")?.addEventListener("click", () => {
      cbv2SaveCurrentBody124(state);
    });

    const bindSwipeTap147 = (element,{onSwipeUp,onSwipeDown,onTap}={}) => {
      if (!element) return;
      let gesture = null;

      element.addEventListener("pointerdown", event => {
        gesture = {
          id:event.pointerId,
          x:event.clientX,
          y:event.clientY
        };
        try { element.setPointerCapture?.(event.pointerId); } catch {}
        event.stopPropagation();
      });

      const finish = event => {
        if (!gesture || event.pointerId !== gesture.id) return;
        const dx = event.clientX-gesture.x;
        const dy = event.clientY-gesture.y;
        gesture = null;
        try { element.releasePointerCapture?.(event.pointerId); } catch {}

        if (Math.abs(dy) >= 28 && Math.abs(dy) > Math.abs(dx)*1.15) {
          if (dy < 0) onSwipeUp?.();
          else onSwipeDown?.();
        } else {
          onTap?.();
        }
      };

      element.addEventListener("pointerup",finish);
      element.addEventListener("pointercancel",()=>{gesture=null});
    };

    /*
      Mobile Test 191: mode navigation is bound once by
      bindCBV2ModeNavigation191(), including on the Brain workspace.
    */

    /*
      FREE OBJECT WORKSPACE PALETTE (Mobile Test 186)
      ------------------------------------------------
      The palette has two independent gestures:
      1. the thin top edge continuously changes height, preserving the smooth
         no-snap behavior from version 185;
      2. the three-dot pad detaches and moves the palette like the toolbar.
      Docked width/centering are CSS-driven; floating x/y remain saved independently.
    */
    const workspacePanel185=overlay.querySelector("#cbv2ObjectWorkspacePanel185");
    const workspaceHandle185=overlay.querySelector("#cbv2ObjectWorkspaceHandle185");
    const workspaceDrag186=overlay.querySelector("#cbv2ObjectPaletteDrag186");
    const workspaceHeader198=overlay.querySelector("#cbv2ObjectWorkspaceHeader198");
    const workspaceHome186=overlay.querySelector("#cbv2ObjectPaletteHome186");
    const workspaceCornerResize197=overlay.querySelector("#cbv2ObjectPaletteCornerResize197");
    const workspaceDockPreview223=overlay.querySelector("#cbv2ObjectPaletteDockPreview223");
    if(workspacePanel185 && workspaceHandle185){
      const screen185=overlay.querySelector(".cbv2-placement-stage") || overlay;
      let panelResize185=null;
      let panelMove186=null;

      const screenRect185=()=>screen185.getBoundingClientRect();

      /*
        MOBILE TEST 195 — FLOATING PALETTE COORDINATE HOST
        --------------------------------------------------
        CSS left/top values are resolved against the palette's offset parent,
        which is not guaranteed to be the same rectangle as the visual stage.
        Using the actual positioning host prevents horizontal clamping from
        collapsing the palette against the right edge.
      */
      const paletteHost195=()=>workspacePanel185.offsetParent || screen185;
      const paletteHostRect195=()=>paletteHost195().getBoundingClientRect();
      /*
        MOBILE TEST 189 — DOCKED PALETTE GEOMETRY
        ------------------------------------------
        Docked width and centering now come entirely from palette-only CSS,
        mirroring the toolbar's proven positioning pattern without reading or
        changing the toolbar. Runtime measurement was removed because it made
        palette placement depend on render timing and body-navigation rerenders.
      */

      const clampPaletteBox186=(left,top,height=workspacePanel185.getBoundingClientRect().height)=>{
        const hostRect=paletteHostRect195();
        const width=workspacePanel185.getBoundingClientRect().width;
        return {
          left:Math.max(10,Math.min(Math.max(10,hostRect.width-width-10),left)),
          top:Math.max(10,Math.min(Math.max(10,hostRect.height-height-10),top))
        };
      };

      const paletteHeightBounds186=()=>{
        const screenRect=screenRect185();
        const rect=workspacePanel185.getBoundingClientRect();
        const top=rect.top-screenRect.top;
        return {minHeight:48,maxHeight:Math.max(48,screenRect.height-top-10)};
      };
      const clampPanelHeight185=value=>{
        const {minHeight,maxHeight}=paletteHeightBounds186();
        return Math.max(minHeight,Math.min(maxHeight,value));
      };

      if(workspacePanel185.dataset.paletteMode!=="floating"){
        /* Clear stale floating coordinates so palette-only CSS owns docking. */
        workspacePanel185.style.left="";
        /* Docked means emerging directly from the lower screen edge. */
        workspacePanel185.style.bottom="0px";
        workspacePanel185.style.top="auto";
      }else{
        const clamped=clampPaletteBox186(Number(state.objectWorkspacePanel.x||24),Number(state.objectWorkspacePanel.y||240));
        workspacePanel185.style.left=`${clamped.left}px`;
        workspacePanel185.style.top=`${clamped.top}px`;
        workspacePanel185.style.right="auto";
        workspacePanel185.style.bottom="auto";
        workspacePanel185.style.transform="none";
        if(Number(state.objectWorkspacePanel.width||0)>0){
          workspacePanel185.style.setProperty("--workspace-floating-width-197",`${Number(state.objectWorkspacePanel.width)}px`);
        }
      }

      /*
        MOBILE TEST 197 — FLOATING CORNER RESIZE
        -----------------------------------------
        The bottom-right grip changes width and height together while the palette
        is floating. Its top-left corner remains fixed, so the window grows down
        and to the right. Docked width stays responsive and CSS-owned.
      */
      let cornerResize197=null;
      const removeCornerResizeListeners197=()=>{
        window.removeEventListener("pointermove",moveCornerResize197,true);
        window.removeEventListener("pointerup",finishCornerResize197,true);
        window.removeEventListener("pointercancel",finishCornerResize197,true);
      };
      const moveCornerResize197=event=>{
        if(!cornerResize197 || event.pointerId!==cornerResize197.id) return;
        const hostRect=paletteHostRect195();
        const minWidth=hostRect.width<=760?270:340;
        const minHeight=120;
        const maxWidth=Math.max(minWidth,hostRect.width-cornerResize197.left-10);
        const maxHeight=Math.max(minHeight,hostRect.height-cornerResize197.top-10);
        const width=Math.max(minWidth,Math.min(maxWidth,cornerResize197.width+(event.clientX-cornerResize197.startX)));
        const height=Math.max(minHeight,Math.min(maxHeight,cornerResize197.height+(event.clientY-cornerResize197.startY)));
        workspacePanel185.style.setProperty("--workspace-floating-width-197",`${width}px`);
        workspacePanel185.style.height=`${height}px`;
        workspacePanel185.style.setProperty("--workspace-open-185",String(Math.min(1,Math.max(0,(height-48)/120))));
        event.preventDefault();
        event.stopPropagation();
      };
      const finishCornerResize197=event=>{
        if(!cornerResize197 || event.pointerId!==cornerResize197.id) return;
        const rect=workspacePanel185.getBoundingClientRect();
        const hostRect=paletteHostRect195();
        cornerResize197=null;
        removeCornerResizeListeners197();
        workspacePanel185.classList.remove("is-corner-resizing-197");
        state.objectWorkspacePanel.width=rect.width;
        state.objectWorkspacePanel.height=rect.height;
        state.objectWorkspacePanel.floatingHeight=rect.height;
        state.objectWorkspacePanel.x=rect.left-hostRect.left;
        state.objectWorkspacePanel.y=rect.top-hostRect.top;
        if(rect.height>90) state.objectWorkspacePanel.lastExpandedHeight=rect.height;
        touchProject();
        event.preventDefault();
        event.stopPropagation();
      };
      workspaceCornerResize197?.addEventListener("pointerdown",event=>{
        if(workspacePanel185.dataset.paletteMode!=="floating") return;
        if(event.button!==undefined && event.button!==0 && event.pointerType!=="touch") return;
        const rect=workspacePanel185.getBoundingClientRect();
        const hostRect=paletteHostRect195();
        cornerResize197={
          id:event.pointerId,
          startX:event.clientX,
          startY:event.clientY,
          width:rect.width,
          height:rect.height,
          left:rect.left-hostRect.left,
          top:rect.top-hostRect.top
        };
        workspacePanel185.classList.add("is-corner-resizing-197");
        try{workspaceCornerResize197.setPointerCapture?.(event.pointerId)}catch{}
        window.addEventListener("pointermove",moveCornerResize197,true);
        window.addEventListener("pointerup",finishCornerResize197,true);
        window.addEventListener("pointercancel",finishCornerResize197,true);
        event.preventDefault();
        event.stopPropagation();
      });

      /*
        MOBILE TEST 194 — PALETTE RESIZE ROUTING
        ----------------------------------------
        Docked palettes keep the established bottom-anchored resize behavior.
        Floating palettes keep their TOP edge fixed and grow downward, matching
        the floating-window interaction chosen during the Object workspace review.
        Temporary window listeners keep the gesture alive outside the narrow grip.
      */
      const removePanelResizeListeners194=()=>{
        window.removeEventListener("pointermove",movePanelResize194,true);
        window.removeEventListener("pointerup",finishPanelResize194,true);
        window.removeEventListener("pointercancel",finishPanelResize194,true);
      };
      const movePanelResize194=event=>{
        if(!panelResize185 || event.pointerId!==panelResize185.id) return;
        const floating=panelResize185.mode==="floating";
        const delta=floating
          ? event.clientY-panelResize185.startY
          : panelResize185.startY-event.clientY;
        const next=clampPanelHeight185(panelResize185.startHeight+delta);
        workspacePanel185.style.height=`${next}px`;
        workspacePanel185.style.setProperty("--workspace-open-185",String(Math.min(1,Math.max(0,(next-48)/120))));

        /* Docked height grows upward. Floating height grows downward from a fixed top. */
        if(floating){
          workspacePanel185.style.top=`${panelResize185.startTop}px`;
        }
        event.preventDefault();
        event.stopPropagation();
      };
      const finishPanelResize194=event=>{
        if(!panelResize185 || event.pointerId!==panelResize185.id) return;
        const rect=workspacePanel185.getBoundingClientRect();
        panelResize185=null;
        removePanelResizeListeners194();
        workspacePanel185.classList.remove("is-dragging-185");
        state.objectWorkspacePanel.height=clampPanelHeight185(rect.height);
        if(rect.height>90) state.objectWorkspacePanel.lastExpandedHeight=rect.height;
        if(workspacePanel185.dataset.paletteMode==="floating"){
          const hostRect=paletteHostRect195();
          state.objectWorkspacePanel.floatingHeight=rect.height;
          state.objectWorkspacePanel.x=rect.left-hostRect.left;
          state.objectWorkspacePanel.y=rect.top-hostRect.top;
        }
        try{workspaceHandle185.releasePointerCapture?.(event.pointerId)}catch{}
        touchProject();
        event.preventDefault();
        event.stopPropagation();
      };
      workspaceHandle185.addEventListener("pointerdown",event=>{
        if(event.button!==undefined && event.button!==0 && event.pointerType!=="touch") return;
        const rect=workspacePanel185.getBoundingClientRect();
        panelResize185={
          id:event.pointerId,
          startY:event.clientY,
          startHeight:rect.height,
          startTop:rect.top-paletteHostRect195().top,
          mode:workspacePanel185.dataset.paletteMode
        };
        workspacePanel185.classList.add("is-dragging-185");
        try{workspaceHandle185.setPointerCapture?.(event.pointerId)}catch{}
        window.addEventListener("pointermove",movePanelResize194,true);
        window.addEventListener("pointerup",finishPanelResize194,true);
        window.addEventListener("pointercancel",finishPanelResize194,true);
        event.preventDefault();
        event.stopPropagation();
      });

      /*
        MOBILE TEST 194 — THRESHOLDED FREE PALETTE MOVEMENT
        --------------------------------------------------
        A quick tap remains a tap. The palette detaches only after the pointer
        travels beyond a small threshold, preventing accidental undocking while
        still making the three-dot pad feel immediate. Movement is tracked on
        window so mouse and touch drags remain stable outside the small control.
      */
      let suppressMovePadClick194=false;
      const PALETTE_DETACH_THRESHOLD_194=6;
      const DEFAULT_FLOATING_WIDTH_198=440;
      const DEFAULT_FLOATING_HEIGHT_198=420;
      const PALETTE_DOCK_THRESHOLD_223=88;

      const setPaletteDockPreview223=active=>{
        workspaceDockPreview223?.classList.toggle("is-visible-223",Boolean(active));
        workspacePanel185.classList.toggle("is-near-bottom-dock-223",Boolean(active));
        if(panelMove186) panelMove186.snapToBottom=Boolean(active);
      };

      const shouldSnapPaletteToBottom223=()=>{
        if(workspacePanel185.dataset.paletteMode!=="floating") return false;
        const hostRect=paletteHostRect195();
        const rect=workspacePanel185.getBoundingClientRect();
        return hostRect.bottom-rect.bottom<=PALETTE_DOCK_THRESHOLD_223;
      };

      const dockPaletteToBottom223=()=>{
        const rect=workspacePanel185.getBoundingClientRect();
        const hostRect=paletteHostRect195();
        /* Preserve the floating workspace exactly as the user left it. */
        state.objectWorkspacePanel.x=rect.left-hostRect.left;
        state.objectWorkspacePanel.y=rect.top-hostRect.top;
        state.objectWorkspacePanel.width=rect.width;
        state.objectWorkspacePanel.floatingHeight=rect.height;

        workspacePanel185.dataset.paletteMode="bottom";
        workspacePanel185.classList.remove("is-floating-186","is-near-bottom-dock-223");
        workspacePanel185.classList.add("is-bottom-186","is-snapping-bottom-223");
        workspacePanel185.style.left="";
        workspacePanel185.style.right="";
        workspacePanel185.style.top="auto";
        workspacePanel185.style.bottom="";
        workspacePanel185.style.transform="";
        workspacePanel185.style.removeProperty("--workspace-floating-width-197");
        const dockedHeight=Math.max(48,Number(state.objectWorkspacePanel.height||260));
        workspacePanel185.style.height=`${dockedHeight}px`;
        workspacePanel185.style.setProperty("--workspace-open-185",String(Math.min(1,Math.max(0,(dockedHeight-48)/120))));
        state.objectWorkspacePanel.mode="bottom";
        setPaletteDockPreview223(false);
        touchProject();
        setTimeout(()=>workspacePanel185.classList.remove("is-snapping-bottom-223"),420);
      };

      const removePaletteMoveListeners194=()=>{
        window.removeEventListener("pointermove",movePalette194,true);
        window.removeEventListener("pointerup",finishPaletteMove194,true);
        window.removeEventListener("pointercancel",finishPaletteMove194,true);
      };

      /*
        MOBILE TEST 198 — COMPACT DETACH + HEADER DRAG
        ------------------------------------------------
        The first detach uses a compact three-card palette. Once the user resizes
        the floating palette, its saved width/height are restored on later detaches.
        Empty header/title space shares the move gesture, while header buttons stay
        fully interactive and never initiate palette movement.
      */
      const floatingSize198=()=>{
        const hostRect=paletteHostRect195();
        const savedWidth=Number(state.objectWorkspacePanel.width||0);
        const savedHeight=Number(state.objectWorkspacePanel.floatingHeight||0);
        return {
          width:Math.min(Math.max(340,savedWidth||DEFAULT_FLOATING_WIDTH_198),Math.max(340,hostRect.width-20)),
          height:Math.min(Math.max(220,savedHeight||DEFAULT_FLOATING_HEIGHT_198),Math.max(220,hostRect.height-20))
        };
      };

      const detachPalette194=()=>{
        if(!panelMove186 || panelMove186.detached) return;
        panelMove186.detached=true;
        suppressMovePadClick194=true;
        workspacePanel185.dataset.paletteMode="floating";
        workspacePanel185.classList.remove("is-bottom-186");
        workspacePanel185.classList.add("is-floating-186","is-moving-186");

        const alreadyFloating=panelMove186.startedFloating;
        const size=alreadyFloating
          ? {width:panelMove186.width,height:panelMove186.height}
          : floatingSize198();

        workspacePanel185.style.right="auto";
        workspacePanel185.style.bottom="auto";
        workspacePanel185.style.transform="none";
        workspacePanel185.style.setProperty("--workspace-floating-width-197",`${size.width}px`);
        workspacePanel185.style.height=`${size.height}px`;
        workspacePanel185.style.setProperty("--workspace-open-185",String(Math.min(1,Math.max(0,(size.height-48)/120))));

        const compactPosition=clampPaletteBox186(panelMove186.left,panelMove186.top,size.height);
        panelMove186.left=compactPosition.left;
        panelMove186.top=compactPosition.top;
        panelMove186.width=size.width;
        panelMove186.height=size.height;
        workspacePanel185.style.left=`${compactPosition.left}px`;
        workspacePanel185.style.top=`${compactPosition.top}px`;
      };

      const movePalette194=event=>{
        if(!panelMove186 || event.pointerId!==panelMove186.id) return;
        const dx=event.clientX-panelMove186.startX;
        const dy=event.clientY-panelMove186.startY;
        if(!panelMove186.detached && Math.hypot(dx,dy)>=PALETTE_DETACH_THRESHOLD_194){
          detachPalette194();
        }
        if(panelMove186.detached){
          const next=clampPaletteBox186(panelMove186.left+dx,panelMove186.top+dy,panelMove186.height);
          workspacePanel185.style.left=`${next.left}px`;
          workspacePanel185.style.top=`${next.top}px`;
          setPaletteDockPreview223(shouldSnapPaletteToBottom223());
        }
        event.preventDefault();
        event.stopPropagation();
      };

      const finishPaletteMove194=event=>{
        if(!panelMove186 || event.pointerId!==panelMove186.id) return;
        const moved=panelMove186.detached;
        const snapToBottom=Boolean(panelMove186.snapToBottom);
        const captureTarget=panelMove186.captureTarget;
        panelMove186=null;
        removePaletteMoveListeners194();
        workspacePanel185.classList.remove("is-moving-186");
        try{captureTarget?.releasePointerCapture?.(event.pointerId)}catch{}

        if(moved){
          const shouldDock=snapToBottom || shouldSnapPaletteToBottom223();
          if(shouldDock){
            dockPaletteToBottom223();
          }else{
            const rect=workspacePanel185.getBoundingClientRect();
            const hostRect=paletteHostRect195();
            state.objectWorkspacePanel.mode="floating";
            state.objectWorkspacePanel.x=rect.left-hostRect.left;
            state.objectWorkspacePanel.y=rect.top-hostRect.top;
            state.objectWorkspacePanel.width=rect.width;
            state.objectWorkspacePanel.floatingHeight=rect.height;
            setPaletteDockPreview223(false);
            touchProject();
          }
        }else{
          setPaletteDockPreview223(false);
        }
        setTimeout(()=>{suppressMovePadClick194=false},0);
        event.preventDefault();
        event.stopPropagation();
      };

      const beginPaletteMove198=(event,captureTarget)=>{
        if(event.button!==undefined && event.button!==0 && event.pointerType!=="touch") return;
        const hostRect=paletteHostRect195();
        const rect=workspacePanel185.getBoundingClientRect();
        panelMove186={
          id:event.pointerId,
          startX:event.clientX,
          startY:event.clientY,
          left:rect.left-hostRect.left,
          top:rect.top-hostRect.top,
          height:rect.height,
          width:rect.width,
          startedFloating:workspacePanel185.dataset.paletteMode==="floating",
          detached:false,
          captureTarget
        };
        try{captureTarget?.setPointerCapture?.(event.pointerId)}catch{}
        window.addEventListener("pointermove",movePalette194,true);
        window.addEventListener("pointerup",finishPaletteMove194,true);
        window.addEventListener("pointercancel",finishPaletteMove194,true);
        event.preventDefault();
        event.stopPropagation();
      };

      workspaceDrag186?.addEventListener("pointerdown",event=>beginPaletteMove198(event,workspaceDrag186));

      workspaceHeader198?.addEventListener("pointerdown",event=>{
        /* Buttons/inputs own their gestures; only empty/title header space moves. */
        if(event.target.closest("button,input,a,select,textarea")) return;
        beginPaletteMove198(event,workspaceHeader198);
      });

      /* Mirrors the toolbar Home control: return the palette to its bottom dock. */
      workspaceHome186?.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        setPaletteDockPreview223(false);
        workspacePanel185.classList.add("is-returning-home-186");
        workspacePanel185.dataset.paletteMode="bottom";
        workspacePanel185.classList.remove("is-floating-186");
        workspacePanel185.classList.add("is-bottom-186");
        workspacePanel185.style.top="auto";
        workspacePanel185.style.bottom="0px";
        workspacePanel185.style.left="";
        workspacePanel185.style.removeProperty("--workspace-floating-width-197");
        state.objectWorkspacePanel.mode="bottom";
        state.objectWorkspacePanel.height=workspacePanel185.getBoundingClientRect().height;
        touchProject();
        setTimeout(()=>workspacePanel185.classList.remove("is-returning-home-186"),420);
      });

      /*
        MOBILE TEST 193 — PALETTE POINTER ROUTING
        -----------------------------------------
        The resize edge keeps exclusive ownership of height changes. All library
        controls stop propagation so taps do not fall through to body hitboxes.
        This pass proves click/tap delivery before object dragging is introduced.
      */
      const paletteContent193=workspacePanel185.querySelector(".cbv2-object-workspace-content-185");
      const categoryButtons193=[...workspacePanel185.querySelectorAll("[data-object-category]:not(.cbv2-object-preview-185)")];
      const previewButtons193=[...workspacePanel185.querySelectorAll(".cbv2-object-preview-185[data-object-id]")];
      const importButton193=workspacePanel185.querySelector("#cbv2ObjectImport185");
      const importInput193=workspacePanel185.querySelector("#cbv2ObjectImportInput193");

      paletteContent193?.addEventListener("pointerdown",event=>event.stopPropagation());
      paletteContent193?.addEventListener("click",event=>event.stopPropagation());

      categoryButtons193.forEach(button=>button.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        const category=button.dataset.objectCategory || "All";
        state.objectWorkspacePanel.activeCategory=category;
        categoryButtons193.forEach(item=>item.classList.toggle("is-active",item===button));
        previewButtons193.forEach(item=>{
          const visible=category==="All" || item.dataset.objectCategory===category;
          item.hidden=!visible;
        });
        touchProject();
      }));

      previewButtons193.forEach(button=>button.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        const objectId=button.dataset.objectId || "";
        state.objectWorkspacePanel.selectedLibraryItem=objectId;
        previewButtons193.forEach(item=>{
          const selected=item===button;
          item.classList.toggle("is-selected",selected);
          item.setAttribute("aria-pressed",selected?"true":"false");
        });
        touchProject();
      }));

      importButton193?.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        importInput193?.click();
      });
      importInput193?.addEventListener("change",event=>{
        const file=event.target.files?.[0];
        if(!file) return;
        if(!file.type.startsWith("image/")){
          event.target.value="";
          return;
        }
        const reader=new FileReader();
        reader.onload=()=>{
          const id=`imported-${Date.now()}`;
          state.objectLibraryItems.push({
            id,
            name:file.name.replace(/\.[^.]+$/,"") || "Imported object",
            category:state.objectWorkspacePanel.activeCategory==="All" ? "Props" : state.objectWorkspacePanel.activeCategory,
            image:String(reader.result || "")
          });
          state.objectWorkspacePanel.selectedLibraryItem=id;
          touchProject();
          renderCharacterBuilder31();
        };
        reader.readAsDataURL(file);
        event.target.value="";
      });

      /* A true tap confirms input; a completed drag suppresses this click feedback. */
      workspaceDrag186?.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        if(suppressMovePadClick194) return;
        workspaceDrag186.classList.remove("is-press-confirmed-193");
        void workspaceDrag186.offsetWidth;
        workspaceDrag186.classList.add("is-press-confirmed-193");
        setTimeout(()=>workspaceDrag186.classList.remove("is-press-confirmed-193"),220);
      });

      /* Apply the saved category immediately without requiring a rerender. */
      const currentCategory193=state.objectWorkspacePanel.activeCategory || "All";
      previewButtons193.forEach(item=>{
        item.hidden=!(currentCategory193==="All" || item.dataset.objectCategory===currentCategory193);
      });

      /*
        MOBILE TEST 199 — DIRECT OBJECT PLACEMENT
        ------------------------------------------
        Dragging a library preview creates a temporary carried object. The palette
        retracts only after the gesture passes a movement threshold. Dropping on
        the body canvas creates a free object and leaves it selected.
      */
      const bodyCanvas199=overlay.querySelector("#cbv2BodyCanvas");
      const freeLayer199=overlay.querySelector("#cbv2FreeCameraLayer136");
      let libraryDrag199=null;
      let suppressPreviewClick199=false;

      const canvasLocalPoint199=(clientX,clientY)=>{
        const rect=bodyCanvas199?.getBoundingClientRect();
        if(!rect) return null;
        const zoom=Math.max(.01,Number(state.freeCamera?.zoom||1));
        const tx=Number(state.freeCamera?.x||0);
        const ty=Number(state.freeCamera?.y||0);
        const angle=-Number(state.freeCamera?.rotation||0)*Math.PI/180;
        let vx=clientX-rect.left-rect.width/2-tx;
        let vy=clientY-rect.top-rect.height/2-ty;
        const rx=vx*Math.cos(angle)-vy*Math.sin(angle);
        const ry=vx*Math.sin(angle)+vy*Math.cos(angle);
        return {
          px:rect.width/2+rx/zoom,
          py:rect.height/2+ry/zoom,
          width:rect.width,
          height:rect.height,
          inside:clientX>=rect.left && clientX<=rect.right && clientY>=rect.top && clientY<=rect.bottom
        };
      };

      /*
        MOBILE TEST 204 — DATA-BASED FULL-BODY ANCHOR MAP
        --------------------------------------------------
        Anchor eligibility comes from the saved rig, never from the selected/focused
        DOM block geometry. Every parent remains available. If one parent's children
        are open, those children replace only that parent. DOM elements are retained
        solely so the winning data target can receive the existing preview glow.
      */
      const eligibleAnchorTargets204=()=>{
        const openParent=state.childArmedParent||null;
        const parentOrder=["head","torso","leftArm","rightArm","leftLeg","rightLeg","leftFoot","rightFoot"];
        const parentTargets=parentOrder
          .filter(parent=>!openParent || parent!==openParent)
          .map(parent=>({anchor:{kind:"parent",parent}}));

        if(!openParent) return parentTargets;
        const rig=cbv2ChildRigForAnchor200(state,openParent)||{};
        const childTargets=Object.keys(rig).map(child=>({
          anchor:{kind:"child",parent:openParent,child}
        }));
        return [...parentTargets,...childTargets];
      };

      let activeAnchorTarget200=null;

      /*
        MOBILE TEST 206 — PREVIEW GLOW MAPPING
        ---------------------------------------
        Anchor math is data-based. The DOM is used only to paint the preview.
        Multiple representations of the same block can exist during focus/camera
        states, so never use querySelector() here. Clear every old preview, find
        every matching node, and glow only visible matches intersecting the body
        canvas.
      */
      const clearAnchorPreview206=()=>{
        overlay.querySelectorAll(".is-object-anchor-target-200")
          .forEach(node=>node.classList.remove("is-object-anchor-target-200"));
      };

      const previewNodesForAnchor206=anchor=>{
        if(!anchor) return [];
        const selector=anchor.kind==="child"
          ? `[data-cbv2-child="${anchor.child}"]`
          : `[data-cbv2-block="${anchor.parent}"]`;
        const canvasRect=bodyCanvas199?.getBoundingClientRect();
        return [...overlay.querySelectorAll(selector)].filter(node=>{
          const style=getComputedStyle(node);
          if(style.display==="none" || style.visibility==="hidden" || Number(style.opacity)===0) return false;
          const rect=node.getBoundingClientRect();
          if(rect.width<=0 || rect.height<=0) return false;
          if(!canvasRect) return true;
          return rect.right>canvasRect.left && rect.left<canvasRect.right &&
                 rect.bottom>canvasRect.top && rect.top<canvasRect.bottom;
        });
      };

      const paintAnchorPreview206=target=>{
        clearAnchorPreview206();
        if(!target?.anchor) return;
        previewNodesForAnchor206(target.anchor)
          .forEach(node=>node.classList.add("is-object-anchor-target-200"));
      };

      const clearAnchorTarget200=()=>{
        clearAnchorPreview206();
        activeAnchorTarget200=null;
      };

      /* Return the transform pivot used by the visible parent body block. */
      const parentPivot204=(parentType,parent)=>{
        if(parentType==="leftArm") return {x:parent.x+parent.w,y:parent.y};
        if(parentType==="rightArm") return {x:parent.x,y:parent.y};
        return {x:parent.x+parent.w/2,y:parent.y};
      };

      /* Child wrappers use one special pivot for feet; arms mirror the parent. */
      const childWrapperPivot204=(parentType,parent)=>{
        if(parentType==="leftArm") return {x:parent.x+parent.w,y:parent.y};
        if(parentType==="rightArm") return {x:parent.x,y:parent.y};
        if(parentType==="leftFoot" || parentType==="rightFoot"){
          return {x:parent.x+parent.w/2,y:parent.y+parent.h/2};
        }
        return {x:parent.x+parent.w/2,y:parent.y};
      };

      /* Inverse-rotate a canvas-percentage point into an unrotated rig rectangle. */
      const inverseRotatePoint204=(point,pivot,degrees)=>
        cbv2RotatePoint200(point.x,point.y,pivot.x,pivot.y,-Number(degrees||0));

      /*
        MOBILE TEST 205 — ANCHOR DIAGNOSTICS
        -------------------------------------
        This helper returns both the normal hit-test result and the intermediate
        coordinates used to reach it. Version 205 intentionally does not change
        which target wins; it only exposes the math so we can see where the
        selected-region bias is entering the live drag path.
      */
      const inspectDataTarget205=(target,point)=>{
        const parentType=target.anchor.parent;
        const parent=cbv2EnsureBlock(state,parentType);
        if(!parent) return {target,contains:false,area:Infinity,reason:"missing parent"};

        if(target.anchor.kind!=="child"){
          const local=inverseRotatePoint204(point,parentPivot204(parentType,parent),parent.rotation);
          const contains=local.x>=parent.x && local.x<=parent.x+parent.w && local.y>=parent.y && local.y<=parent.y+parent.h;
          return {
            target,contains,area:Math.max(.0001,parent.w*parent.h),
            localX:local.x,localY:local.y,
            bounds:{x:parent.x,y:parent.y,w:parent.w,h:parent.h},
            rotation:Number(parent.rotation||0)
          };
        }

        const rig=cbv2ChildRigForAnchor200(state,parentType);
        const child=rig?.[target.anchor.child];
        if(!child || parent.w<=0 || parent.h<=0){
          return {target,contains:false,area:Infinity,reason:"missing child"};
        }
        const local=inverseRotatePoint204(point,childWrapperPivot204(parentType,parent),parent.rotation);
        const localX=(local.x-parent.x)/parent.w*100;
        const localY=(local.y-parent.y)/parent.h*100;
        const contains=localX>=child.x && localX<=child.x+child.w && localY>=child.y && localY<=child.y+child.h;
        return {
          target,contains,
          area:Math.max(.0001,parent.w*parent.h*(child.w/100)*(child.h/100)),
          localX,localY,
          bounds:{x:child.x,y:child.y,w:child.w,h:child.h},
          rotation:Number(parent.rotation||0)
        };
      };

      const dataTargetContains204=(target,point)=>{
        const result=inspectDataTarget205(target,point);
        return result.contains ? {target:result.target,area:result.area} : null;
      };

      /*
        The carried object's center is already converted to untransformed canvas
        percentages by canvasLocalPoint199. Test that stable point against rig data,
        then use the smallest containing eligible region as the precise winner.
      */
      const updateAnchorTarget204=point=>{
        clearAnchorTarget200();
        if(!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return null;
        const details=eligibleAnchorTargets204().map(target=>inspectDataTarget205(target,point));
        const candidates=details.filter(item=>item.contains).sort((a,b)=>a.area-b.area);
        activeAnchorTarget200=candidates[0]?.target||null;
        paintAnchorPreview206(activeAnchorTarget200);
        return activeAnchorTarget200;
      };
      const commitObjectAnchor200=(object,point,target)=>{
        if(!target){
          object.anchor="free";
          object.x=Math.max(0,Math.min(100,point.px/point.width*100));
          object.y=Math.max(0,Math.min(100,point.py/point.height*100));
          object.offsetX=0;object.offsetY=0;
          return;
        }
        const anchor={...target.anchor};
        const center=cbv2AnchorCenter200(state,anchor);
        const x=Math.max(0,Math.min(100,point.px/point.width*100));
        const y=Math.max(0,Math.min(100,point.py/point.height*100));
        object.anchor=anchor;
        object.offsetX=x-(center?.x||x);
        object.offsetY=y-(center?.y||y);
        object.x=x;object.y=y;
      };

      const removeCarryGhost199=()=>{
        libraryDrag199?.ghost?.remove();
        overlay.classList.remove("is-carrying-object-199");
      };

      const moveLibraryObject199=event=>{
        if(!libraryDrag199 || event.pointerId!==libraryDrag199.id) return;
        const dx=event.clientX-libraryDrag199.startX;
        const dy=event.clientY-libraryDrag199.startY;
        if(!libraryDrag199.active && Math.hypot(dx,dy)>=7){
          libraryDrag199.active=true;
          suppressPreviewClick199=true;
          const ghost=document.createElement("div");
          ghost.className="cbv2-object-carry-ghost-199";
          ghost.innerHTML=libraryDrag199.image
            ? `<img src="${escapeAttr(libraryDrag199.image)}" alt="">`
            : `<span>${escapeHTML(libraryDrag199.symbol||'✦')}</span>`;
          overlay.appendChild(ghost);
          libraryDrag199.ghost=ghost;
          overlay.classList.add("is-carrying-object-199");
          workspacePanel185.classList.add("is-retracting-for-object-199");
          workspacePanel185.style.height="48px";
        }
        if(!libraryDrag199.active) return;
        libraryDrag199.ghost.style.left=`${event.clientX}px`;
        libraryDrag199.ghost.style.top=`${event.clientY}px`;
        const ghostRect=libraryDrag199.ghost.getBoundingClientRect();
        const ghostCenterX=ghostRect.left+ghostRect.width/2;
        const ghostCenterY=ghostRect.top+ghostRect.height/2;
        const point=canvasLocalPoint199(ghostCenterX,ghostCenterY);
        bodyCanvas199?.classList.toggle("is-object-drop-ready-199",Boolean(point?.inside));
        if(point?.inside){
          updateAnchorTarget204({x:point.px/point.width*100,y:point.py/point.height*100,clientX:ghostCenterX,clientY:ghostCenterY});
        }else clearAnchorTarget200();
        event.preventDefault();
      };

      const finishLibraryObject199=event=>{
        if(!libraryDrag199 || event.pointerId!==libraryDrag199.id) return;
        window.removeEventListener("pointermove",moveLibraryObject199,true);
        window.removeEventListener("pointerup",finishLibraryObject199,true);
        window.removeEventListener("pointercancel",finishLibraryObject199,true);
        bodyCanvas199?.classList.remove("is-object-drop-ready-199");
        const releaseGhostRect204=libraryDrag199?.ghost?.getBoundingClientRect();
        let finalAnchorTarget200=activeAnchorTarget200;
        if(releaseGhostRect204){
          const releasePoint204=canvasLocalPoint199(
            releaseGhostRect204.left+releaseGhostRect204.width/2,
            releaseGhostRect204.top+releaseGhostRect204.height/2
          );
          finalAnchorTarget200=releasePoint204?.inside
            ? updateAnchorTarget204({x:releasePoint204.px/releasePoint204.width*100,y:releasePoint204.py/releasePoint204.height*100,clientX:releaseGhostRect204.left+releaseGhostRect204.width/2,clientY:releaseGhostRect204.top+releaseGhostRect204.height/2})
            : null;
        }
        clearAnchorTarget200();
        const drag=libraryDrag199;
        libraryDrag199=null;
        if(drag.active){
          const ghostRect=drag.ghost?.getBoundingClientRect();
          const dropClientX=ghostRect ? ghostRect.left+ghostRect.width/2 : event.clientX;
          const dropClientY=ghostRect ? ghostRect.top+ghostRect.height/2 : event.clientY;
          const point=canvasLocalPoint199(dropClientX,dropClientY);
          if(point?.inside){
            const id=`placed-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
            const placedObject={
              id,
              sourceId:drag.sourceId,
              name:drag.name,
              image:drag.image,
              symbol:drag.symbol,
              anchor:"free",
              x:50,y:50,offsetX:0,offsetY:0,
              width:drag.image?110:82,
              height:drag.image?110:82,
              aspectRatio:1,
              scale:1,
              rotation:0
            };
            commitObjectAnchor200(placedObject,point,finalAnchorTarget200);
            state.placedObjects.push(placedObject);
            state.selectedPlacedObjectId=id;
            state.objectWorkspacePanel.selectedLibraryItem=drag.sourceId;
            if(workspacePanel185.dataset.paletteMode==="floating") state.objectWorkspacePanel.floatingHeight=48;
            else state.objectWorkspacePanel.height=48;
            touchProject();
            removeCarryGhost199();
            renderCharacterBuilder31();
          }else{
            workspacePanel185.style.height=`${drag.originalHeight}px`;
            workspacePanel185.classList.remove("is-retracting-for-object-199");
            removeCarryGhost199();
          }
        }
        setTimeout(()=>{suppressPreviewClick199=false},0);
      };

      previewButtons193.forEach(button=>button.addEventListener("pointerdown",event=>{
        if(event.button!==undefined && event.button!==0 && event.pointerType!=="touch") return;
        libraryDrag199={
          id:event.pointerId,
          startX:event.clientX,
          startY:event.clientY,
          sourceId:button.dataset.objectId||"",
          name:button.dataset.objectName||"Object",
          image:button.dataset.objectImage||"",
          symbol:button.dataset.objectSymbol||"✦",
          originalHeight:workspacePanel185.getBoundingClientRect().height,
          active:false,
          ghost:null
        };
        try{button.setPointerCapture?.(event.pointerId)}catch{}
        window.addEventListener("pointermove",moveLibraryObject199,true);
        window.addEventListener("pointerup",finishLibraryObject199,true);
        window.addEventListener("pointercancel",finishLibraryObject199,true);
      }));

      /* Prevent the existing click-selection handler from firing after a drag. */
      previewButtons193.forEach(button=>button.addEventListener("click",event=>{
        if(!suppressPreviewClick199) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      },true));

      const restoreObjectEditSnapshot=(object,snapshot)=>{
        if(!object||!snapshot) return;
        ["x","y","offsetX","offsetY","localX","localY","width","height","aspectRatio","scale","rotation"].forEach(key=>{
          if(Number.isFinite(Number(snapshot[key]))) object[key]=Number(snapshot[key]);
        });
        object.anchor=snapshot.anchor && typeof snapshot.anchor==='object' ? {...snapshot.anchor} : snapshot.anchor;
      };

      const setObjectPointWithoutReanchor210=(object,point)=>{
        const x=Math.max(0,Math.min(100,point.px/point.width*100));
        const y=Math.max(0,Math.min(100,point.py/point.height*100));
        const center=cbv2AnchorCenter200(state,object.anchor);
        if(center){
          object.offsetX=x-center.x;
          object.offsetY=y-center.y;
        }else{
          object.x=x; object.y=y;
          object.offsetX=0; object.offsetY=0;
        }
        return {x,y};
      };

      // ─────────────────────────────────────────────────────────────
      // OBJECT EDITOR
      // The placed-object button owns position. The boundary owns size and
      // rotation. Artwork fills the boundary, while editor actions stay upright.
      // ─────────────────────────────────────────────────────────────
      document.querySelectorAll(".cbv2-object-edit-overlay").forEach(node => node.remove());

      // Live editor refresh callback used by object dragging while Edit Mode is open.
      // It is assigned only for the active edit session and keeps the boundary/chrome
      // synchronized with the placed object's position without rerendering the builder.
      let refreshActiveObjectEditor = null;

      const editSession = state.objectEditSession;
      if (editSession) {
        const editingObjectId = String(editSession.id || "");
        const positionWrapper = overlay.querySelector(
          `[data-placed-object-id="${CSS.escape(editingObjectId)}"],[data-nested-detail-id="${CSS.escape(editingObjectId)}"]`
        );
        const objectBoundary = positionWrapper?.querySelector(".cbv2-object-boundary");
        const editingObject = cbv2FindEditableItem234(state,editingObjectId);
        const cameraLayer = positionWrapper?.parentElement;

        if (positionWrapper && objectBoundary && editingObject && cameraLayer) {
          // Normalize legacy scale once. From this point onward, width and height
          // are the single source of truth for editable size.
          const legacyScale = Math.max(.1, Number(editingObject.scale || 1));
          const measuredWidth = Math.max(
            28,
            objectBoundary.offsetWidth || Number(editingObject.width || 96)
          );
          const measuredHeight = Math.max(
            18,
            objectBoundary.offsetHeight || measuredWidth
          );
          const measuredAspectRatio = Math.max(.05, measuredWidth / measuredHeight);

          if (Math.abs(legacyScale - 1) > .0001) {
            editingObject.width = Math.max(
              28,
              Number(editingObject.width || measuredWidth) * legacyScale
            );
            editingObject.height = Math.max(
              18,
              Number(editingObject.height || measuredHeight) * legacyScale
            );
            editingObject.scale = 1;
          } else {
            editingObject.width = Math.max(
              28,
              Number(editingObject.width || measuredWidth)
            );
            editingObject.height = Math.max(
              18,
              Number(editingObject.height || measuredHeight)
            );
          }

          editingObject.aspectRatio = Math.max(
            .05,
            Number(editingObject.aspectRatio || measuredAspectRatio)
          );
          if (!Number.isFinite(Number(editingObject.height)) || Number(editingObject.height) <= 0) {
            editingObject.height = editingObject.width / editingObject.aspectRatio;
          }

          const applyBoundarySize = () => {
            objectBoundary.style.width = `${editingObject.width}px`;
            objectBoundary.style.height = `${editingObject.height}px`;
          };
          applyBoundarySize();

          // ───────────────────────────────────────────────────────────
          // EDITOR CHROME
          // The frame rotates with the object. Actions are siblings of the frame,
          // so Cancel and Done remain upright.
          // ───────────────────────────────────────────────────────────
          const editorOverlay = document.createElement("div");
          editorOverlay.className = "cbv2-object-edit-overlay";
          editorOverlay.innerHTML = `
            <span class="cbv2-object-edit-frame">
              <span class="cbv2-object-edit-box"></span>
              <span class="cbv2-object-rotate-stem"></span>
              <button class="cbv2-object-rotate-handle" type="button" aria-label="Rotate"></button>
              <button class="cbv2-object-resize-handle" type="button" aria-label="Scale"></button>
            </span>
            <span class="cbv2-object-edit-actions">
              <button class="cbv2-object-edit-action is-cancel" type="button">Cancel</button>
              <button class="cbv2-object-edit-action is-done" type="button">Done</button>
            </span>`;
          cameraLayer.appendChild(editorOverlay);

          const rotatingFrame = editorOverlay.querySelector(".cbv2-object-edit-frame");
          const rotationHandle = editorOverlay.querySelector(".cbv2-object-rotate-handle");
          const resizeHandle = editorOverlay.querySelector(".cbv2-object-resize-handle");
          const cancelButton = editorOverlay.querySelector(".is-cancel");
          const doneButton = editorOverlay.querySelector(".is-done");

          const refreshObjectEditor = () => {
            const nestedEntry234=cbv2FindNestedDetail234(state,editingObjectId);
            const resolvedPosition = nestedEntry234 ? cbv2NestedDetailLocalPoint234(state,editingObject,nestedEntry234.owner,nestedEntry234.target) : cbv2ResolvedObjectPoint200(state, editingObject);
            editorOverlay.style.left = `${resolvedPosition.x}%`;
            editorOverlay.style.top = `${resolvedPosition.y}%`;
            editorOverlay.style.width = `${Math.max(18, objectBoundary.offsetWidth)}px`;
            editorOverlay.style.height = `${Math.max(18, objectBoundary.offsetHeight)}px`;
            rotatingFrame.style.transform = `rotate(${Number(editingObject.rotation || 0)}deg)`;
          };
          refreshObjectEditor();
          refreshActiveObjectEditor = refreshObjectEditor;

          const finishObjectEdit = cancel => {
            if (cancel) {
              restoreObjectEditSnapshot(editingObject, state.objectEditSession?.snapshot);
            }
            state.objectEditSession = null;
            touchProject();
            editorOverlay.remove();
            renderCharacterBuilder31();
          };

          cancelButton.addEventListener("pointerdown", event => {
            event.preventDefault();
            event.stopImmediatePropagation();
            finishObjectEdit(true);
          });
          doneButton.addEventListener("pointerdown", event => {
            event.preventDefault();
            event.stopImmediatePropagation();
            finishObjectEdit(false);
          });

          // Window listeners keep a transform gesture alive when the pointer leaves
          // its small handle, which is especially important on touch screens.
          const beginObjectTransformGesture = (event, onMove, onEnd) => {
            const pointerId = event.pointerId;
            event.preventDefault();
            event.stopImmediatePropagation();
            try { event.currentTarget.setPointerCapture?.(pointerId); } catch {}

            const move = moveEvent => {
              if (moveEvent.pointerId !== pointerId) return;
              onMove(moveEvent);
              moveEvent.preventDefault();
            };
            const end = endEvent => {
              if (endEvent.pointerId !== pointerId) return;
              window.removeEventListener("pointermove", move, true);
              window.removeEventListener("pointerup", end, true);
              window.removeEventListener("pointercancel", end, true);
              onEnd?.(endEvent);
              touchProject();
            };

            window.addEventListener("pointermove", move, true);
            window.addEventListener("pointerup", end, true);
            window.addEventListener("pointercancel", end, true);
          };

          rotationHandle.addEventListener("pointerdown", event => {
            const editorRect = editorOverlay.getBoundingClientRect();
            const centerX = editorRect.left + editorRect.width / 2;
            const centerY = editorRect.top + editorRect.height / 2;
            const startAngle = Math.atan2(
              event.clientY - centerY,
              event.clientX - centerX
            ) * 180 / Math.PI;
            const startRotation = Number(editingObject.rotation || 0);

            beginObjectTransformGesture(event, moveEvent => {
              const angle = Math.atan2(
                moveEvent.clientY - centerY,
                moveEvent.clientX - centerX
              ) * 180 / Math.PI;
              editingObject.rotation = startRotation + (angle - startAngle);
              objectBoundary.style.setProperty(
                "--object-rotation",
                `${editingObject.rotation}deg`
              );
              refreshObjectEditor();
            }, refreshObjectEditor);
          });

          resizeHandle.addEventListener("pointerdown", event => {
            const editorRect = editorOverlay.getBoundingClientRect();
            const centerX = editorRect.left + editorRect.width / 2;
            const centerY = editorRect.top + editorRect.height / 2;
            const startDistance = Math.max(
              12,
              Math.hypot(event.clientX - centerX, event.clientY - centerY)
            );
            const startWidth = Math.max(28, objectBoundary.offsetWidth);
            const aspectRatio = Math.max(
              .05,
              Number(
                editingObject.aspectRatio ||
                startWidth / Math.max(18, objectBoundary.offsetHeight)
              )
            );

            beginObjectTransformGesture(event, moveEvent => {
              const distance = Math.max(
                12,
                Math.hypot(moveEvent.clientX - centerX, moveEvent.clientY - centerY)
              );
              const nextWidth = Math.max(
                24,
                Math.min(900, startWidth * (distance / startDistance))
              );
              const nextHeight = Math.max(18, nextWidth / aspectRatio);

              editingObject.width = nextWidth;
              editingObject.height = nextHeight;
              editingObject.aspectRatio = aspectRatio;
              editingObject.scale = 1;
              applyBoundarySize();
              refreshObjectEditor();
            }, refreshObjectEditor);
          });
        }
      }



      /*
        MOBILE TEST 224 — OBJECT DRAG-TO-TRASH
        ---------------------------------------
        Existing placed objects reuse the Environment page's proven glass trash
        design. The delete zone is evaluated from the rendered object boundary,
        not the pointer, so the visual overlap is the source of truth.
      */
      let activeObjectTrashDrag224=null;

      const ensureObjectTrash224=()=>{
        let target=document.getElementById("cbv2ObjectTrashTarget224");
        if(target) return target;
        target=document.createElement("div");
        target.id="cbv2ObjectTrashTarget224";
        target.className="environment-trash-target-94 cbv2-object-trash-target-224";
        target.setAttribute("aria-hidden","true");
        target.innerHTML=`
          <span class="trash-glass-94">
            <span class="trash-lid-94"></span>
            <span class="trash-can-94"><i></i><i></i><i></i></span>
          </span>
          <span class="trash-particles-94"><i></i><i></i><i></i></span>`;
        const builderOverlay=document.querySelector(".character-builder-overlay-31");
        (builderOverlay||document.body).appendChild(target);
        return target;
      };

      const objectBoundaryOverTrash224=(element,target)=>{
        const boundary=element.querySelector(".cbv2-object-boundary")||element;
        const objectRect=boundary.getBoundingClientRect();
        const trashRect=target.getBoundingClientRect();
        const overlapWidth=Math.max(0,Math.min(objectRect.right,trashRect.right)-Math.max(objectRect.left,trashRect.left));
        const overlapHeight=Math.max(0,Math.min(objectRect.bottom,trashRect.bottom)-Math.max(objectRect.top,trashRect.top));
        const overlapArea=overlapWidth*overlapHeight;
        const objectArea=Math.max(1,objectRect.width*objectRect.height);
        const objectCenterX=objectRect.left+objectRect.width/2;
        const objectCenterY=objectRect.top+objectRect.height/2;
        const centerInside=objectCenterX>=trashRect.left && objectCenterX<=trashRect.right && objectCenterY>=trashRect.top && objectCenterY<=trashRect.bottom;
        return centerInside || overlapArea>=Math.min(520,objectArea*.16);
      };

      const showObjectTrash224=(drag)=>{
        if(drag.trashShown) return;
        drag.trashShown=true;
        contextualBottomSlot226?.setTrash(true);
        drag.paletteWasDocked=Boolean(workspacePanel185 && workspacePanel185.dataset.paletteMode==="bottom");
        activeObjectTrashDrag224=drag;
        const target=ensureObjectTrash224();
        target.classList.remove("is-over-94","is-deleting-94");

        const raiseTrash=()=>{
          if(activeObjectTrashDrag224!==drag) return;
          target.classList.add("is-visible-94");
        };

        if(drag.paletteWasDocked && workspacePanel185){
          workspacePanel185.classList.add("is-dropping-for-trash-224");
          window.setTimeout(raiseTrash,170);
        }else{
          raiseTrash();
        }
      };

      const updateObjectTrashHover224=(drag,element)=>{
        if(!drag.trashShown) return false;
        const target=ensureObjectTrash224();
        const over=objectBoundaryOverTrash224(element,target);
        drag.overTrash=over;
        target.classList.toggle("is-over-94",over);
        element.classList.toggle("is-over-object-trash-224",over);
        return over;
      };

      const hideObjectTrash224=(drag,{afterDelete=false}={})=>{
        if(!drag?.trashShown) return;
        const target=ensureObjectTrash224();
        target.classList.remove("is-over-94");
        drag.element?.classList.remove("is-over-object-trash-224");
        const lowerDelay=afterDelete?430:0;
        window.setTimeout(()=>target.classList.remove("is-visible-94","is-deleting-94"),lowerDelay);

        if(drag.paletteWasDocked && workspacePanel185){
          const restoreDelay=afterDelete?620:190;
          window.setTimeout(()=>workspacePanel185.classList.remove("is-dropping-for-trash-224"),restoreDelay);
        }
        if(activeObjectTrashDrag224===drag) activeObjectTrashDrag224=null;
        contextualBottomSlot226?.setTrash(false);
      };

      const deletePlacedObject224=(drag,object,element)=>{
        const target=ensureObjectTrash224();
        target.classList.add("is-over-94","is-deleting-94");
        element.classList.remove("is-over-object-trash-224");
        element.classList.add("is-object-trash-deleting-224");
        clearAnchorTarget200();

        window.setTimeout(()=>{
          if(!cbv2DeleteNestedDetail234(state,object.id)) state.placedObjects=(state.placedObjects||[]).filter(item=>String(item.id)!==String(object.id));
          if(String(state.selectedPlacedObjectId||"")===String(object.id)) state.selectedPlacedObjectId="";
          if(String(state.objectEditSession?.id||"")===String(object.id)) state.objectEditSession=null;
          contextualBottomSlot226?.clearTarget();
          touchProject();
          hideObjectTrash224(drag,{afterDelete:true});
          renderCharacterBuilder31();
        },330);
      };


      [...overlay.querySelectorAll('[data-nested-detail-id]')].forEach(element=>{
        element.addEventListener('pointerdown',event=>{
          const id=String(element.dataset.nestedDetailId||''); const entry=cbv2FindNestedDetail234(state,id);
          if(!entry||!state.nestedDetailUi?.open||String(state.nestedDetailUi.target?.id)!==String(entry.target.id)||state.nestedDetailUi.target?.type!==entry.target.type)return;
          const detail=entry.detail; state.selectedNestedDetail={id,target:{...entry.target}}; state.selectedPlacedObjectId='';
          overlay.querySelectorAll('[data-nested-detail-id]').forEach(node=>node.classList.toggle('is-selected-199',node===element));
          const startPt=cbv2ResolvedNestedDetailPoint234(state,detail,entry.target); const rect=element.getBoundingClientRect();
          const start={id:event.pointerId,x:event.clientX,y:event.clientY,grabOffsetX:event.clientX-(rect.left+rect.width/2),grabOffsetY:event.clientY-(rect.top+rect.height/2),moved:false};
          const move=e=>{if(e.pointerId!==start.id)return; const point=canvasLocalPoint199(e.clientX-start.grabOffsetX,e.clientY-start.grabOffsetY);if(!point)return; if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>=3)start.moved=true; const ownerNode=element.parentElement; const ownerRect=ownerNode?.getBoundingClientRect(); const x=ownerRect?Math.max(-50,Math.min(150,(e.clientX-start.grabOffsetX-ownerRect.left)/Math.max(1,ownerRect.width)*100)):50; const y=ownerRect?Math.max(-50,Math.min(150,(e.clientY-start.grabOffsetY-ownerRect.top)/Math.max(1,ownerRect.height)*100)):50; detail.localX=x;detail.localY=y;element.style.left=`${x}%`;element.style.top=`${y}%`;refreshActiveObjectEditor?.();e.preventDefault();};
          const end=e=>{if(e.pointerId!==start.id)return;window.removeEventListener('pointermove',move,true);window.removeEventListener('pointerup',end,true);window.removeEventListener('pointercancel',end,true);touchProject();if(start.moved)renderCharacterBuilder31();};
          window.addEventListener('pointermove',move,true);window.addEventListener('pointerup',end,true);window.addEventListener('pointercancel',end,true);event.preventDefault();event.stopPropagation();
        });
      });

      [...overlay.querySelectorAll(".cbv2-placed-object-199[data-placed-object-id]")].forEach(element=>{
        element.addEventListener("pointerdown",event=>{
          if(state.editorMode!=="Object") return;
          if(event.button!==undefined && event.button!==0 && event.pointerType!=="touch") return;
          const id=element.dataset.placedObjectId||"";
          const object=state.placedObjects.find(item=>String(item.id)===id);
          if(!object) return;
          const isEditingObject=Boolean(
            state.objectEditSession && String(state.objectEditSession.id)===id
          );

          const editAction=event.target.closest?.("[data-object-edit-action-210]");
          if(editAction){
            const action=editAction.dataset.objectEditAction210;
            if(action==="cancel") restoreObjectEditSnapshot(object,state.objectEditSession?.snapshot);
            state.objectEditSession=null;
            touchProject();
            renderCharacterBuilder31();
            event.preventDefault(); event.stopPropagation();
            return;
          }

          state.selectedPlacedObjectId=id;
          contextualBottomSlot226?.setTarget({type:"object",id,label:String(object.name||"Object")});
          overlay.querySelectorAll(".cbv2-placed-object-199").forEach(item=>item.classList.toggle("is-selected-199",item===element));
          const resolvedStart200=cbv2ResolvedObjectPoint200(state,object);
          const objectRect202=element.getBoundingClientRect();
          const start={
            id:event.pointerId,
            x:event.clientX,
            y:event.clientY,
            objectX:Number(resolvedStart200.x||50),
            objectY:Number(resolvedStart200.y||50),
            grabOffsetX:event.clientX-(objectRect202.left+objectRect202.width/2),
            grabOffsetY:event.clientY-(objectRect202.top+objectRect202.height/2),
            moved:false,
            lastPoint:null,
            trashShown:false,
            overTrash:false,
            paletteWasDocked:false,
            element
          };
          const move=moveEvent=>{
            if(moveEvent.pointerId!==start.id) return;
            const centerClientX=moveEvent.clientX-start.grabOffsetX;
            const centerClientY=moveEvent.clientY-start.grabOffsetY;
            const point=canvasLocalPoint199(centerClientX,centerClientY);
            if(!point) return;
            point.clientX=centerClientX;
            point.clientY=centerClientY;
            if(Math.hypot(moveEvent.clientX-start.x,moveEvent.clientY-start.y)>=3) start.moved=true;
            if(start.moved) showObjectTrash224(start);
            const x=Math.max(0,Math.min(100,point.px/point.width*100));
            const y=Math.max(0,Math.min(100,point.py/point.height*100));
            start.lastPoint=point;
            if(isEditingObject){
              const moved=setObjectPointWithoutReanchor210(object,point);
              element.style.left=`${moved.x}%`;
              element.style.top=`${moved.y}%`;
              refreshActiveObjectEditor?.();
              clearAnchorTarget200();
            }else if(object.kind==="detail"){
              const moved=setObjectPointWithoutReanchor210(object,point);
              element.style.left=`${moved.x}%`;
              element.style.top=`${moved.y}%`;
              clearAnchorTarget200();
            }else{
              object.x=x;object.y=y;
              element.style.left=`${x}%`;
              element.style.top=`${y}%`;
              if(point.inside) updateAnchorTarget204({x,y,clientX:centerClientX,clientY:centerClientY});
              else clearAnchorTarget200();
            }
            updateObjectTrashHover224(start,element);
            moveEvent.preventDefault();
          };
          const end=endEvent=>{
            if(endEvent.pointerId!==start.id) return;
            window.removeEventListener("pointermove",move,true);
            window.removeEventListener("pointerup",end,true);
            window.removeEventListener("pointercancel",end,true);
            const cancelled=endEvent.type==="pointercancel";
            const shouldDelete=!cancelled && start.moved && start.trashShown && start.overTrash;
            if(shouldDelete){
              deletePlacedObject224(start,object,element);
              return;
            }

            hideObjectTrash224(start);
            const target=!isEditingObject && object.kind!=="detail" && start.moved && start.lastPoint
              ? updateAnchorTarget204({
                  x:start.lastPoint.px/start.lastPoint.width*100,
                  y:start.lastPoint.py/start.lastPoint.height*100,
                  clientX:(start.lastPoint.clientX||0),
                  clientY:(start.lastPoint.clientY||0)
                })
              : activeAnchorTarget200;
            clearAnchorTarget200();
            if(!cancelled && !isEditingObject && object.kind!=="detail" && start.moved && start.lastPoint) commitObjectAnchor200(object,start.lastPoint,target);
            touchProject();
            if(start.moved) renderCharacterBuilder31();
          };
          window.addEventListener("pointermove",move,true);
          window.addEventListener("pointerup",end,true);
          window.addEventListener("pointercancel",end,true);
          event.preventDefault();
          event.stopPropagation();
        });
      });

    }

    /*
      MOBILE TEST 226 — CONTEXTUAL BOTTOM SLOT (PASS 1)
      ---------------------------------------------------
      The lower editor area now has one controller with four possible views:
      the normal object palette, a contextual Detail button, an empty Detail
      palette shell, or the drag-to-delete trash target. Detail tools are not
      implemented in this pass; this establishes selection, dismissal, and
      transition behavior without duplicating the existing palette system.
    */
    const contextualBottomSlot226=(()=>{
      const builderOverlay=overlay.closest('.character-builder-overlay-31')||overlay;
      let detailTarget=state.nestedDetailUi?.target||null;
      let detailPaletteOpen=Boolean(state.nestedDetailUi?.open);
      let trashActive=false;

      const ensureUi=()=>{
        let button=builderOverlay.querySelector('#cbv2ContextDetailButton226');
        if(!button){
          button=document.createElement('button');
          button.id='cbv2ContextDetailButton226';
          button.className='bbp-shared-glass-card-124 cbv2-context-detail-button-226';
          button.type='button';
          button.innerHTML='<span class="cbv2-context-detail-icon-226">✦</span><span><small>SELECTED TARGET</small><strong>Detail</strong></span><i>›</i>';
          builderOverlay.appendChild(button);
        }
        let palette=builderOverlay.querySelector('#cbv2DetailPalette226');
        if(!palette){
          palette=document.createElement('aside');
          palette.id='cbv2DetailPalette226';
          palette.className='bbp-shared-glass-card-124 cbv2-detail-palette-226';
          palette.setAttribute('aria-label','Detail palette');
          palette.innerHTML=`
            <div class="cbv2-detail-palette-handle-226"><span></span></div>
            <header class="cbv2-detail-palette-header-226">
              <button type="button" data-detail-back-226 aria-label="Close detail palette">‹</button>
              <div><small>DETAIL WORKSPACE</small><strong data-detail-title-226>Details</strong></div>
              <span class="cbv2-detail-target-kind-226" data-detail-kind-226></span>
            </header>
            <div class="cbv2-detail-library-231">
              <div class="cbv2-detail-library-copy-231">
                <small>ADD TO SELECTED TARGET</small>
                <p>Choose a starter detail. It will stay owned by the selected body region or object.</p>
              </div>
              <div class="cbv2-detail-preset-grid-231">
                <button type="button" data-detail-preset-231="freckle" data-detail-name-231="Freckle" data-detail-symbol-231="•••" aria-label="Add freckles">
                  <span>•••</span><strong>Freckle</strong>
                </button>
                <button type="button" data-detail-preset-231="mole" data-detail-name-231="Mole" data-detail-symbol-231="●" aria-label="Add a mole">
                  <span>●</span><strong>Mole</strong>
                </button>
                <button type="button" data-detail-preset-231="scar" data-detail-name-231="Scar" data-detail-symbol-231="╱" aria-label="Add a scar">
                  <span>╱</span><strong>Scar</strong>
                </button>
              </div>
            </div>`;
          builderOverlay.appendChild(palette);
        }
        return {button,palette};
      };

      const normalPaletteDocked=()=>Boolean(workspacePanel185&&workspacePanel185.dataset.paletteMode==='bottom');
      const formatDetailLabel=value=>{
        const raw=String(value||'').trim();
        if(!raw)return 'Detail';
        return raw
          .replace(/[_-]+/g,' ')
          .replace(/([a-z0-9])([A-Z])/g,'$1 $2')
          .replace(/\s+/g,' ')
          .replace(/\b\w/g,letter=>letter.toUpperCase());
      };
      const normalizeTarget=target=>target?{
        ...target,
        label:formatDetailLabel(target.label||target.id)
      }:null;
      const targetLabel=()=>formatDetailLabel(detailTarget?.label||detailTarget?.id||'Detail');

      const detailAnchorFromTarget231=target=>{
        if(!target) return null;
        if(target.type==='object') return {kind:'object',objectId:String(target.id)};
        const rawId=String(target.id||'');
        if(rawId.includes(':')){
          const [parent,child]=rawId.split(':');
          return {kind:'child',parent,child};
        }
        return {kind:'parent',parent:rawId};
      };

      const detailDimensions231=presetId=>presetId==='freckle'
        ? {width:54,height:24,aspectRatio:2.25}
        : presetId==='scar'
          ? {width:24,height:54,aspectRatio:.444}
          : {width:24,height:24,aspectRatio:1};

      const detailLocalPointFromCanvas231=(target,point)=>{
        if(!target||!point) return {x:50,y:50};
        const ownerNode=target.type==='object'
          ? overlay.querySelector(`[data-placed-object-id="${CSS.escape(String(target.id))}"]`)
          : String(target.id||'').includes(':')
            ? overlay.querySelector(`[data-cbv2-child="${CSS.escape(String(target.id).split(':')[1])}"]`)
            : overlay.querySelector(`[data-cbv2-block="${CSS.escape(String(target.id))}"]`);
        const canvas=overlay.querySelector('#cbv2BodyCanvas');
        const ownerRect=ownerNode?.getBoundingClientRect();
        const canvasRect=canvas?.getBoundingClientRect();
        if(!ownerRect||!canvasRect) return {x:50,y:50};
        const clientX=canvasRect.left+(Number(point.x||0)/100)*canvasRect.width;
        const clientY=canvasRect.top+(Number(point.y||0)/100)*canvasRect.height;
        return {
          x:Math.max(-50,Math.min(150,(clientX-ownerRect.left)/Math.max(1,ownerRect.width)*100)),
          y:Math.max(-50,Math.min(150,(clientY-ownerRect.top)/Math.max(1,ownerRect.height)*100))
        };
      };

      const createDetailPreset231=(presetId,name,symbol,dropPoint=null)=>{
        if(!detailTarget||trashActive) return false;
        const anchor=detailAnchorFromTarget231(detailTarget);
        const center=cbv2AnchorCenter200(state,anchor);
        if(!anchor||!center) return false;
        const localPoint=dropPoint?detailLocalPointFromCanvas231(detailTarget,dropPoint):{x:50,y:50};
        const id=`detail-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
        const detail={
          id,
          kind:'detail',
          detailType:presetId,
          detailOwner:{...detailTarget},
          sourceId:`detail-${presetId}`,
          name:String(name||'Detail'),
          image:'',
          symbol:String(symbol||'•'),
          anchor,
          localX:localPoint.x,
          localY:localPoint.y,
          ...detailDimensions231(presetId),
          scale:1,
          rotation:0
        };
        const owner=cbv2DetailOwnerRecord234(state,detailTarget);
        if(!owner) return false;
        owner.details ||= [];
        const nested=cbv2NestedDetailFromLegacy234(detail);
        owner.details.push(nested);
        state.selectedPlacedObjectId='';
        state.selectedNestedDetail={id,target:{...detailTarget}};
        state.nestedDetailUi={open:true,target:{...detailTarget}};
        state.objectEditSession={
          id,
          snapshot:{
            localX:nested.localX,localY:nested.localY,
            width:nested.width,height:nested.height,aspectRatio:nested.aspectRatio,
            scale:1,rotation:0,anchor:null
          }
        };
        touchProject();
        renderCharacterBuilder31();
        return true;
      };

      const addDetailPreset231=(presetId,name,symbol)=>
        createDetailPreset231(presetId,name,symbol,null);

      const paint=()=>{
        detailTarget=state.nestedDetailUi?.target||detailTarget;
        detailPaletteOpen=Boolean(state.nestedDetailUi?.open);
        const {button,palette}=ensureUi();
        const hasTarget=Boolean(detailTarget);
        const showPalette=hasTarget&&detailPaletteOpen&&!trashActive;
        const showButton=hasTarget&&!detailPaletteOpen&&!trashActive;
        button.classList.toggle('is-visible-226',showButton);
        palette.classList.toggle('is-visible-226',showPalette);
        button.querySelector('strong').textContent=`Detail · ${targetLabel()}`;
        palette.querySelector('[data-detail-title-226]').textContent=targetLabel();
        palette.querySelector('[data-detail-kind-226]').textContent=detailTarget?.type==='object'?'OBJECT':'BODY';

        if(workspacePanel185){
          const replaceDocked=normalPaletteDocked()&&(showButton||showPalette||trashActive);
          workspacePanel185.classList.toggle('is-context-replaced-226',replaceDocked);
        }
      };

      const setTarget=target=>{
        // Retarget an already-open Detail workspace in place. Closing it here
        // caused a visible drop/rise flicker whenever the user selected another
        // body part or object.
        detailTarget=normalizeTarget(target);
        state.nestedDetailUi={
          open:Boolean(detailTarget&&state.nestedDetailUi?.open),
          target:detailTarget?{...detailTarget}:null
        };
        paint();
      };
      const clearTarget=()=>{
        detailTarget=null;
        state.nestedDetailUi={open:false,target:null};
        paint();
      };
      const setTrash=active=>{trashActive=Boolean(active);paint();};
      const syncFromState=()=>{
        if(state.editorMode==='Object'){
          const id=String(state.selectedPlacedObjectId||'');
          const object=(state.placedObjects||[]).find(item=>String(item.id)===id);
          if(object) setTarget({type:'object',id,label:String(object.name||'Object')});
          else clearTarget();
          return;
        }
        // A child is only current while its parent context is still armed.
        // This prevents an old child selection from overriding a newly clicked
        // parent block during a fresh render.
        const childParentId=String(state.childArmedParent||'');
        const childId=String(state.activeChildBlock||'');
        if(childParentId&&childId){
          const childEl=overlay.querySelector(`[data-cbv2-child="${CSS.escape(childId)}"]`);
          setTarget({type:'body',id:`${childParentId}:${childId}`,label:childEl?.getAttribute('aria-label')||childId});
          return;
        }
        const blockId=String(state.activeBlock||'');
        if(blockId){
          const blockEl=overlay.querySelector(`[data-cbv2-block="${CSS.escape(blockId)}"]`);
          setTarget({type:'body',id:blockId,label:blockEl?.getAttribute('aria-label')||blockId});
        }else clearTarget();
      };

      const {button,palette}=ensureUi();
      button.addEventListener('click',event=>{
        event.preventDefault();event.stopPropagation();
        if(!detailTarget||trashActive)return;
        state.nestedDetailUi={open:true,target:{...detailTarget}};
        renderCharacterBuilder31();
      });
      palette.querySelector('[data-detail-back-226]')?.addEventListener('click',event=>{
        event.preventDefault();event.stopPropagation();
        state.nestedDetailUi={open:false,target:detailTarget?{...detailTarget}:null};
        state.selectedNestedDetail=null;
        if(state.objectEditSession&&cbv2FindNestedDetail234(state,state.objectEditSession.id)) state.objectEditSession=null;
        renderCharacterBuilder31();
      });
      let detailLibraryDrag232=null;
      let suppressDetailClick232=false;

      const detailCanvasPoint232=(clientX,clientY)=>{
        const canvas=overlay.querySelector('#cbv2BodyCanvas');
        const rect=canvas?.getBoundingClientRect();
        if(!rect) return null;
        const zoom=Math.max(.01,Number(state.freeCamera?.zoom||1));
        const tx=Number(state.freeCamera?.x||0);
        const ty=Number(state.freeCamera?.y||0);
        const angle=-Number(state.freeCamera?.rotation||0)*Math.PI/180;
        const vx=clientX-rect.left-rect.width/2-tx;
        const vy=clientY-rect.top-rect.height/2-ty;
        const rx=vx*Math.cos(angle)-vy*Math.sin(angle);
        const ry=vx*Math.sin(angle)+vy*Math.cos(angle);
        return {
          x:(rect.width/2+rx/zoom)/rect.width*100,
          y:(rect.height/2+ry/zoom)/rect.height*100,
          inside:clientX>=rect.left&&clientX<=rect.right&&clientY>=rect.top&&clientY<=rect.bottom
        };
      };

      const detailTargetNodes232=()=>{
        if(!detailTarget) return [];
        if(detailTarget.type==='object')
          return [...overlay.querySelectorAll(`[data-placed-object-id="${CSS.escape(String(detailTarget.id))}"]`)];
        const raw=String(detailTarget.id||'');
        if(raw.includes(':')){
          const child=raw.split(':')[1];
          return [...overlay.querySelectorAll(`[data-cbv2-child="${CSS.escape(child)}"]`)];
        }
        return [...overlay.querySelectorAll(`[data-cbv2-block="${CSS.escape(raw)}"]`)];
      };

      const paintDetailOwnerPreview232=active=>{
        detailTargetNodes232().forEach(node=>node.classList.toggle('is-object-anchor-target-200',Boolean(active)));
      };

      const clearDetailDrag232=()=>{
        detailLibraryDrag232?.ghost?.remove();
        detailLibraryDrag232=null;
        paintDetailOwnerPreview232(false);
        palette.classList.remove('is-retracting-for-detail-232');
        overlay.classList.remove('is-carrying-detail-232');
        overlay.querySelector('#cbv2BodyCanvas')?.classList.remove('is-object-drop-ready-199');
      };

      const moveDetailPreset232=event=>{
        const drag=detailLibraryDrag232;
        if(!drag||event.pointerId!==drag.id) return;
        const distance=Math.hypot(event.clientX-drag.startX,event.clientY-drag.startY);
        if(!drag.active&&distance>=7){
          drag.active=true;
          suppressDetailClick232=true;
          const ghost=document.createElement('div');
          ghost.className='cbv2-object-carry-ghost-199 cbv2-detail-carry-ghost-232';
          ghost.innerHTML=`<span>${escapeHTML(drag.symbol)}</span>`;
          builderOverlay.appendChild(ghost);
          drag.ghost=ghost;
          palette.classList.add('is-retracting-for-detail-232');
          overlay.classList.add('is-carrying-detail-232');
        }
        if(!drag.active) return;
        drag.ghost.style.left=`${event.clientX}px`;
        drag.ghost.style.top=`${event.clientY}px`;
        const point=detailCanvasPoint232(event.clientX,event.clientY);
        overlay.querySelector('#cbv2BodyCanvas')?.classList.toggle('is-object-drop-ready-199',Boolean(point?.inside));
        paintDetailOwnerPreview232(Boolean(point?.inside));
        event.preventDefault();
      };

      const finishDetailPreset232=event=>{
        const drag=detailLibraryDrag232;
        if(!drag||event.pointerId!==drag.id) return;
        window.removeEventListener('pointermove',moveDetailPreset232,true);
        window.removeEventListener('pointerup',finishDetailPreset232,true);
        window.removeEventListener('pointercancel',finishDetailPreset232,true);
        const point=drag.active?detailCanvasPoint232(event.clientX,event.clientY):null;
        if(drag.active&&event.type!=='pointercancel'&&point?.inside){
          const x=Math.max(0,Math.min(100,point.x));
          const y=Math.max(0,Math.min(100,point.y));
          const presetId=drag.presetId,name=drag.name,symbol=drag.symbol;
          clearDetailDrag232();
          createDetailPreset231(presetId,name,symbol,{x,y});
        }else{
          clearDetailDrag232();
        }
        setTimeout(()=>{suppressDetailClick232=false},0);
      };

      palette.querySelectorAll('[data-detail-preset-231]').forEach(card=>{
        card.addEventListener('pointerdown',event=>{
          if(event.button!==undefined&&event.button!==0&&event.pointerType!=='touch') return;
          detailLibraryDrag232={
            id:event.pointerId,startX:event.clientX,startY:event.clientY,active:false,ghost:null,
            presetId:card.dataset.detailPreset231||'detail',
            name:card.dataset.detailName231||'Detail',
            symbol:card.dataset.detailSymbol231||'•'
          };
          try{card.setPointerCapture?.(event.pointerId)}catch{}
          window.addEventListener('pointermove',moveDetailPreset232,true);
          window.addEventListener('pointerup',finishDetailPreset232,true);
          window.addEventListener('pointercancel',finishDetailPreset232,true);
        });
        card.addEventListener('click',event=>{
          event.preventDefault();event.stopPropagation();
          if(suppressDetailClick232) return;
          addDetailPreset231(
            card.dataset.detailPreset231||'detail',
            card.dataset.detailName231||'Detail',
            card.dataset.detailSymbol231||'•'
          );
        });
      });

      // Use the element that was actually clicked as the contextual target.
      // Selection state can lag by one interaction because body controllers
      // rerender and clear child context after this event begins. Capturing the
      // clicked element avoids stale-state labels while leaving selection itself
      // fully owned by the existing body/child controllers.
      overlay.addEventListener('click',event=>{
        if(event.target.closest('[data-nested-detail-id]')) return;
        const childElement=event.target.closest('[data-cbv2-child]');
        if(childElement){
          const childId=String(childElement.dataset.cbv2Child||'');
          const parentId=String(state.childArmedParent||state.activeBlock||'body');
          const label=childElement.getAttribute('aria-label')||childId;
          queueMicrotask(()=>setTarget({type:'body',id:`${parentId}:${childId}`,label}));
          return;
        }

        const blockElement=event.target.closest('[data-cbv2-block]');
        if(blockElement){
          const blockId=String(blockElement.dataset.cbv2Block||'');
          const label=blockElement.getAttribute('aria-label')||blockId;
          queueMicrotask(()=>setTarget({type:'body',id:blockId,label}));
        }
      },true);

      // A true empty-canvas tap in Object Mode deselects the object. Camera
      // movement is measured so panning does not accidentally clear selection.
      const canvas226=overlay.querySelector('#cbv2BodyCanvas');
      let emptyPress=null;
      canvas226?.addEventListener('pointerdown',event=>{
        if(state.editorMode!=='Object')return;
        if(event.target.closest('.cbv2-placed-object-199,[data-cbv2-block],[data-cbv2-child],button,input,select,textarea'))return;
        emptyPress={id:event.pointerId,x:event.clientX,y:event.clientY};
      },true);
      const finishEmptyPress=event=>{
        if(!emptyPress||event.pointerId!==emptyPress.id)return;
        const moved=Math.hypot(event.clientX-emptyPress.x,event.clientY-emptyPress.y)>6;
        emptyPress=null;
        if(moved)return;
        state.selectedPlacedObjectId='';
        state.objectEditSession=null;
        overlay.querySelectorAll('.cbv2-placed-object-199').forEach(node=>node.classList.remove('is-selected-199','is-editing-object'));
        clearTarget();
        touchProject();
      };
      canvas226?.addEventListener('pointerup',finishEmptyPress,true);
      canvas226?.addEventListener('pointercancel',()=>{emptyPress=null;},true);

      syncFromState();
      return {paint,setTarget,clearTarget,setTrash,syncFromState,get target(){return detailTarget;}};
    })();


    const context147 = overlay.querySelector("#cbv2EditContext139");
    const stateText147 = overlay.querySelector("#cbv2EditState147");
    const nameText147 = overlay.querySelector("#cbv2EditName139");

    const renderContextFocus147 = () => {
      context147?.classList.toggle("is-state-focused-147",state.contextFocus==="state");
      context147?.classList.toggle("is-name-focused-147",state.contextFocus!=="state");
    };

    const swapContext147 = () => {
      state.contextFocus = state.contextFocus === "state" ? "name" : "state";
      renderContextFocus147();
      context147?.classList.remove("is-context-switching-147");
      void context147?.offsetWidth;
      context147?.classList.add("is-context-switching-147");
      setTimeout(()=>context147?.classList.remove("is-context-switching-147"),300);
      touchProject();
    };

    const bounceFocused147 = element => {
      const isState = element === stateText147;
      const focused = (isState && state.contextFocus==="state") || (!isState && state.contextFocus!=="state");
      if (!focused) return;
      element.classList.remove("is-focused-bounce-147");
      void element.offsetWidth;
      element.classList.add("is-focused-bounce-147");
      setTimeout(()=>element.classList.remove("is-focused-bounce-147"),520);
    };

    bindSwipeTap147(context147,{
      onSwipeDown:swapContext147,
      onSwipeUp:swapContext147
    });

    stateText147?.addEventListener("click",event=>{
      event.stopPropagation();
      bounceFocused147(stateText147);
    });

    nameText147?.addEventListener("click",event=>{
      event.stopPropagation();
      bounceFocused147(nameText147);
    });

    overlay.querySelector("#cbv2Delete")?.addEventListener("click",event=>{
      const id=String(state.selectedNestedDetail?.id||"");
      if(!id) return;
      event.preventDefault();event.stopImmediatePropagation();
      if(cbv2DeleteNestedDetail234(state,id)){
        state.selectedNestedDetail=null;
        if(String(state.objectEditSession?.id||"")===id) state.objectEditSession=null;
        touchProject();renderCharacterBuilder31();
      }
    },true);

    ["cbv2Delete","cbv2Color","cbv2LayerUp","cbv2LayerDown"].forEach(id => {
      overlay.querySelector(`#${id}`)?.addEventListener("click", event => {
        const button = event.currentTarget;
        button.classList.remove("is-not-ready-104");
        void button.offsetWidth;
        button.classList.add("is-not-ready-104");
        setTimeout(() => button.classList.remove("is-not-ready-104"), 520);
      });
    });

  }

  function cbv2BodyCenter(state) {
    const torso = state.blocks?.torso;
    const head = state.blocks?.head;
    if (torso) return torso.x + torso.w / 2;
    if (head) return head.x + head.w / 2;
    return 50;
  }

  function cbv2PairFor(type) {
    return ({
      leftArm:"rightArm", rightArm:"leftArm",
      leftLeg:"rightLeg", rightLeg:"leftLeg",
      leftFoot:"rightFoot", rightFoot:"leftFoot"
    })[type] || null;
  }

  function cbv2IsLeft(type) {
    return String(type).startsWith("left");
  }

  function cbv2ConstrainPairBlock(state, type, block) {
    if (!state.symmetry || !cbv2PairFor(type)) return block;
    const center = cbv2BodyCenter(state);
    const seam = 1.2;
    const leftSide = cbv2IsLeft(type);
    const maxInner = leftSide ? center - seam : 100 - (center + seam);
    block.w = Math.max(5, Math.min(block.w, Math.max(5, maxInner)));
    if (leftSide) {
      block.x = Math.max(0, Math.min(block.x, center - seam - block.w));
    } else {
      block.x = Math.max(center + seam, Math.min(100 - block.w, block.x));
    }
    return block;
  }

  function cbv2MirrorPairFrom(state, sourceType) {
    const targetType = cbv2PairFor(sourceType);
    if (!targetType || !state.symmetry) return null;
    const center = cbv2BodyCenter(state);
    const seam = 1.2;
    const source = cbv2ConstrainPairBlock(state, sourceType, cbv2EnsureBlock(state, sourceType));
    const target = cbv2EnsureBlock(state, targetType);

    target.y = source.y;
    target.w = source.w;
    target.h = source.h;

    if (cbv2IsLeft(sourceType)) {
      source.x = Math.min(source.x, center - seam - source.w);
      target.x = center + seam + (center - seam - (source.x + source.w));
    } else {
      source.x = Math.max(source.x, center + seam);
      target.x = center - seam - source.w - (source.x - (center + seam));
    }

    target.x = Math.max(0, Math.min(100 - target.w, target.x));
    cbv2ConstrainPairBlock(state, targetType, target);
    return {type:targetType, block:target};
  }

  function cbv2SyncArmPairFrom(state, sourceType) {
    if (!state.symmetry || !["leftArm","rightArm"].includes(sourceType)) return null;

    const torso = cbv2EnsureBlock(state, "torso");
    const left = cbv2EnsureBlock(state, "leftArm");
    const right = cbv2EnsureBlock(state, "rightArm");
    const source = sourceType === "leftArm" ? left : right;
    const target = sourceType === "leftArm" ? right : left;
    const targetType = sourceType === "leftArm" ? "rightArm" : "leftArm";
    const rig = cbv2EnsureArmRig(state);

    const sharedWidth = Math.max(5, Number(source.w || 5));
    const sharedHeight = Math.max(5, Number(source.h || 5));
    const sharedY = Math.max(0, Math.min(100-sharedHeight, Number(source.y || 0)));
    const sourceRotation = Number(source.rotation || 0);

    // Store one mirrored distance from the torso shoulder edges.
    rig.gap = sourceType === "leftArm"
      ? torso.x - (source.x + sharedWidth)
      : source.x - (torso.x + torso.w);
    rig.gap = Math.max(-sharedWidth*.72, Math.min(30, rig.gap));
    rig.yOffset = sharedY - torso.y;

    left.w = right.w = sharedWidth;
    left.h = right.h = sharedHeight;
    left.y = right.y = sharedY;
    left.x = Math.max(0, Math.min(100-sharedWidth, torso.x-sharedWidth-rig.gap));
    right.x = Math.max(0, Math.min(100-sharedWidth, torso.x+torso.w+rig.gap));

    if (sourceType === "leftArm") {
      left.rotation = sourceRotation;
      right.rotation = -sourceRotation;
    } else {
      right.rotation = sourceRotation;
      left.rotation = -sourceRotation;
    }

    return {type:targetType, block:target};
  }

  function cbv2SyncLegPairFrom(state, sourceType) {
    if (!state.symmetry || !["leftLeg","rightLeg"].includes(sourceType)) return null;

    const left = cbv2EnsureBlock(state, "leftLeg");
    const right = cbv2EnsureBlock(state, "rightLeg");
    const source = sourceType === "leftLeg" ? left : right;
    const target = sourceType === "leftLeg" ? right : left;
    const targetType = sourceType === "leftLeg" ? "rightLeg" : "leftLeg";
    const rig = cbv2EnsureLegRig(state);
    const center = cbv2BodyCenter(state);

    const sharedWidth = Math.max(5, Number(source.w || 5));
    const sharedHeight = Math.max(5, Number(source.h || 5));
    const sharedY = Math.max(0, Math.min(100-sharedHeight, Number(source.y || 0)));
    const angle = Math.max(-25, Math.min(25, Number(source.rotation || 0)));

    rig.gap = sourceType === "leftLeg"
      ? center-(source.x+sharedWidth)
      : source.x-center;
    rig.gap = Math.max(-sharedWidth*.72, Math.min(30, rig.gap));
    rig.y = sharedY;

    left.w = right.w = sharedWidth;
    left.h = right.h = sharedHeight;
    left.y = right.y = sharedY;
    left.x = Math.max(0, Math.min(100-sharedWidth, center-rig.gap-sharedWidth));
    right.x = Math.max(0, Math.min(100-sharedWidth, center+rig.gap));

    if (sourceType === "leftLeg") {
      left.rotation = angle;
      right.rotation = -angle;
    } else {
      right.rotation = angle;
      left.rotation = -angle;
    }

    cbv2SyncFeet(state);
    return {type:targetType, block:target};
  }

  function cbv2PaintBlockGeometry(overlay, type, block) {
    const el = overlay.querySelector(`[data-cbv2-block="${type}"]`);
    if (!el || !block) return;
    el.style.left = `${block.x}%`;
    el.style.top = `${block.y}%`;
    el.style.width = `${block.w}%`;
    el.style.height = `${block.h}%`;
    el.style.setProperty("--cbv2-block-rotation", `${Number(block.rotation || 0)}deg`);
  }

  function bindCBV2BodyZoom(overlay, person, state) {
    const canvas = overlay.querySelector("#cbv2BodyCanvas");
    const layer = overlay.querySelector("#cbv2FreeCameraLayer136");
    if (!canvas || !layer) return;

    if (state.stage !== "editor" || !state.bodyLocked) {
      state.freeCamera = {zoom:1,x:0,y:0,rotation:0};
      layer.style.setProperty("--free-zoom","1");
      layer.style.setProperty("--free-x","0px");
      layer.style.setProperty("--free-y","0px");
      layer.style.setProperty("--free-rotation","0deg");
      return;
    }

    state.freeCamera ||= {zoom:1,x:0,y:0};

    const paint = () => {
      layer.style.setProperty("--free-zoom",String(Number(state.freeCamera.zoom||1)));
      layer.style.setProperty("--free-x",`${Number(state.freeCamera.x||0)}px`);
      layer.style.setProperty("--free-y",`${Number(state.freeCamera.y||0)}px`);
      layer.style.setProperty("--free-rotation",`${Number(state.freeCamera.rotation||0)}deg`);
    };

    const clampCamera = () => {
      const zoom = Number(state.freeCamera.zoom||1);

      if (zoom <= 1) {
        state.freeCamera.x = 0;
        state.freeCamera.y = 0;
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const maxX = rect.width * (zoom - 1) * .48;
      const maxY = rect.height * (zoom - 1) * .48;

      state.freeCamera.x = Math.max(-maxX,Math.min(maxX,Number(state.freeCamera.x||0)));
      state.freeCamera.y = Math.max(-maxY,Math.min(maxY,Number(state.freeCamera.y||0)));
    };

    const applyZoom = (next,anchorX=null,anchorY=null,save=true) => {
      const oldZoom = Number(state.freeCamera.zoom||1);
      const newZoom = Math.max(.65,Math.min(5,Number(next||1)));

      if (anchorX !== null && anchorY !== null && oldZoom > 0) {
        const rect = canvas.getBoundingClientRect();
        const localX = anchorX - (rect.left + rect.width/2);
        const localY = anchorY - (rect.top + rect.height/2);
        const ratio = newZoom / oldZoom;

        state.freeCamera.x = localX - (localX - Number(state.freeCamera.x||0)) * ratio;
        state.freeCamera.y = localY - (localY - Number(state.freeCamera.y||0)) * ratio;
      }

      state.freeCamera.zoom = newZoom;
      clampCamera();
      paint();

      if(cbv2HasChildRig183(state.childArmedParent) && newZoom < 3.15){
        const previousParent=state.childArmedParent;
        state.childArmedParent=null;
        state.activeBlock=previousParent;
        state.focusedRegion=previousParent;
        touchProject();
        setTimeout(renderCharacterBuilder31,0);
        return;
      }

      if(save) touchProject();
    };

    canvas.addEventListener("wheel",event=>{
      event.preventDefault();
      const next = Number(state.freeCamera.zoom||1) * Math.exp(-event.deltaY*.0015);
      applyZoom(next,event.clientX,event.clientY,true);
    },{passive:false});

    let drag = null;
    let frame = 0;
    let pendingX = Number(state.freeCamera.x||0);
    let pendingY = Number(state.freeCamera.y||0);

    const activeTouches = new Map();
    let pinch = null;
    let pinchFrame = 0;
    let pinchTargetZoom = Number(state.freeCamera.zoom||1);

    const schedulePanPaint = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        state.freeCamera.x = pendingX;
        state.freeCamera.y = pendingY;
        clampCamera();
        paint();
      });
    };

    const stopDrag = event => {
      if (!drag) return;
      if (event?.pointerId !== undefined && event.pointerId !== drag.id) return;

      try { canvas.releasePointerCapture?.(drag.id); } catch {}

      drag = null;
      canvas.classList.remove("is-camera-grabbing-140","is-touch-dragging-144");

      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }

      state.freeCamera.x = pendingX;
      state.freeCamera.y = pendingY;
      clampCamera();
      paint();
      touchProject();
    };

    const beginTouchDrag145 = (pointerId, point) => {
      if (Number(state.freeCamera.zoom||1) <= 1) return;

      drag = {
        id:pointerId,
        startClientX:point.x,
        startClientY:point.y,
        startCameraX:Number(state.freeCamera.x||0),
        startCameraY:Number(state.freeCamera.y||0),
        pointerType:"touch"
      };

      pendingX = drag.startCameraX;
      pendingY = drag.startCameraY;
      canvas.classList.add("is-camera-grabbing-140","is-touch-dragging-144");
    };

    const beginPinch146 = () => {
      const touches = [...activeTouches.values()].slice(0,2);
      if (touches.length < 2) return;

      if (drag) {
        drag = null;
        canvas.classList.remove("is-camera-grabbing-140","is-touch-dragging-144");
      }

      const centerX = (touches[0].x+touches[1].x)/2;
      const centerY = (touches[0].y+touches[1].y)/2;

      pinch = {
        startDistance:Math.max(1,Math.hypot(
          touches[0].x-touches[1].x,
          touches[0].y-touches[1].y
        )),
        lastDistance:Math.max(1,Math.hypot(
          touches[0].x-touches[1].x,
          touches[0].y-touches[1].y
        )),
        startZoom:Number(state.freeCamera.zoom||1),
        fixedCenterX:centerX,
        fixedCenterY:centerY,
        smoothedZoom:Number(state.freeCamera.zoom||1)
      };

      pinchTargetZoom = pinch.startZoom;
    };

    const schedulePinch146 = () => {
      if (pinchFrame || !pinch) return;

      pinchFrame = requestAnimationFrame(() => {
        pinchFrame = 0;
        if (!pinch) return;

        // Smooth toward target zoom. This removes slow-finger coordinate jitter.
        pinch.smoothedZoom += (pinchTargetZoom - pinch.smoothedZoom) * .34;

        if (Math.abs(pinchTargetZoom - pinch.smoothedZoom) < .0008) {
          pinch.smoothedZoom = pinchTargetZoom;
        }

        applyZoom(
          pinch.smoothedZoom,
          pinch.fixedCenterX,
          pinch.fixedCenterY,
          false
        );

        if (pinch && Math.abs(pinchTargetZoom - pinch.smoothedZoom) >= .0008) {
          schedulePinch146();
        }
      });
    };

    canvas.addEventListener("pointerdown",event=>{
      if (event.target.closest(".cbv2-command-slab-116,input,label,textarea,select")) return;

      if (event.pointerType === "touch") {
        event.preventDefault();
        event.stopPropagation();

        activeTouches.set(event.pointerId,{x:event.clientX,y:event.clientY});
        try { canvas.setPointerCapture?.(event.pointerId); } catch {}

        if (activeTouches.size === 2) {
          beginPinch146();
        } else if (activeTouches.size === 1) {
          beginTouchDrag145(event.pointerId,{x:event.clientX,y:event.clientY});
        }
        return;
      }

      if (event.button !== undefined && event.button !== 0) return;
      if (Number(state.freeCamera.zoom||1) <= 1) return;

      event.preventDefault();
      event.stopPropagation();

      drag = {
        id:event.pointerId,
        startClientX:event.clientX,
        startClientY:event.clientY,
        startCameraX:Number(state.freeCamera.x||0),
        startCameraY:Number(state.freeCamera.y||0)
      };

      pendingX = drag.startCameraX;
      pendingY = drag.startCameraY;

      canvas.classList.add("is-camera-grabbing-140");
      canvas.setPointerCapture?.(event.pointerId);
    });

    canvas.addEventListener("pointermove",event=>{
      if (event.pointerType === "touch" && activeTouches.has(event.pointerId)) {
        activeTouches.set(event.pointerId,{x:event.clientX,y:event.clientY});

        if (activeTouches.size >= 2) {
          if (!pinch) beginPinch146();

          const touches = [...activeTouches.values()].slice(0,2);
          const distance = Math.max(1,Math.hypot(
            touches[0].x-touches[1].x,
            touches[0].y-touches[1].y
          ));

          // Ignore tiny 1.5px changes that are usually touch sensor noise.
          if (Math.abs(distance - pinch.lastDistance) < 1.5) {
            event.preventDefault();
            return;
          }

          pinch.lastDistance = distance;
          pinchTargetZoom = Math.max(.65,Math.min(
            5,
            pinch.startZoom*(distance/pinch.startDistance)
          ));

          schedulePinch146();
          event.preventDefault();
          return;
        }
      }

      if (!drag || event.pointerId !== drag.id) return;

      event.preventDefault();
      pendingX = drag.startCameraX + (event.clientX-drag.startClientX);
      pendingY = drag.startCameraY + (event.clientY-drag.startClientY);
      schedulePanPaint();
    });

    const finishPointer146 = event => {
      if (event.pointerType === "touch") {
        activeTouches.delete(event.pointerId);
        try { canvas.releasePointerCapture?.(event.pointerId); } catch {}

        if (activeTouches.size < 2) {
          if (pinchFrame) {
            cancelAnimationFrame(pinchFrame);
            pinchFrame = 0;
          }
          pinch = null;
          touchProject();
        }

        if (activeTouches.size === 1) {
          const [remainingId,remainingPoint] = [...activeTouches.entries()][0];
          beginTouchDrag145(remainingId,remainingPoint);
        } else if (activeTouches.size === 0) {
          stopDrag();
        }

        return;
      }

      stopDrag(event);
    };

    canvas.addEventListener("pointerup",finishPointer146);
    canvas.addEventListener("pointercancel",finishPointer146);
    canvas.addEventListener("lostpointercapture",finishPointer146);

    window.addEventListener("pointerup",event=>{
      if (event.pointerType === "touch" && activeTouches.has(event.pointerId)) {
        finishPointer146(event);
      } else if (drag && event.pointerId === drag.id) {
        stopDrag(event);
      }
    });

    window.addEventListener("pointercancel",event=>{
      if (event.pointerType === "touch" && activeTouches.has(event.pointerId)) {
        finishPointer146(event);
      } else if (drag && event.pointerId === drag.id) {
        stopDrag(event);
      }
    });

    window.addEventListener("blur",()=>{
      activeTouches.clear();
      pinch = null;
      if (pinchFrame) cancelAnimationFrame(pinchFrame);
      pinchFrame = 0;
      stopDrag();
      canvas.classList.remove("is-touch-dragging-144");
    });

    canvas.addEventListener("dblclick",event=>{
      if (event.target.closest("button")) return;
      stopDrag();
      state.freeCamera = {zoom:1,x:0,y:0,rotation:0};
      pendingX = 0;
      pendingY = 0;
      paint();
      touchProject();
    });
  }

  /*
    LOCKED CAMERA PATH — proven parent-block fitting system.
    Computes framing from the selected parent's transformed world bounds,
    including rotation. Avoid manual x/y camera nudges or per-part offsets.
    Child visual/focus effects should be implemented outside this function.
  */
  function cbv2FocusParentCamera150(overlay,state,type,block,{deep=false,onComplete=null}={}){
    if(state.stage!=="editor" || !state.bodyLocked) return;

    const canvas=overlay.querySelector("#cbv2BodyCanvas");
    const layer=overlay.querySelector("#cbv2FreeCameraLayer136");
    if(!canvas||!layer)return;

    const firstZoom=({
      head:2.55,
      torso:1.85,
      leftArm:2.15,rightArm:2.15,
      leftLeg:2.05,rightLeg:2.05,
      leftFoot:2.65,rightFoot:2.65
    })[type]||2;

    const deepZoom=({
      head:4.65,
      torso:3.20,
      leftArm:3.15,rightArm:3.15,
      leftLeg:3.55,rightLeg:3.55,
      leftFoot:4.15,rightFoot:4.15
    })[type]||2.8;

    const targetZoom=deep ? deepZoom : firstZoom;
    const isLimb=["leftArm","rightArm","leftLeg","rightLeg"].includes(type);
    const targetRotation=deep && isLimb ? -Number(block.rotation||0) : 0;

    const rect=canvas.getBoundingClientRect();
    const centerX=(Number(block.x||0)+Number(block.w||0)/2)/100;
    const centerY=(Number(block.y||0)+Number(block.h||0)/2)/100;

    /*
     * Camera centering:
     * - Upright parts keep their proven composition presets.
     * - Rotated limbs are centered from their actual post-rotation screen position.
     *
     * The camera layer transform is:
     *   translate(...) rotate(...) scale(...)
     *
     * Therefore the block-center vector must be scaled and rotated before
     * calculating the translation that brings it to viewport center.
     */
    let targetX;
    let targetY;

    if(deep && isLimb){
      const dx=(centerX-.5)*rect.width;
      const dy=(centerY-.5)*rect.height;
      const radians=targetRotation*Math.PI/180;
      const cos=Math.cos(radians);
      const sin=Math.sin(radians);

      const rotatedX=(dx*cos-dy*sin)*targetZoom;
      const rotatedY=(dx*sin+dy*cos)*targetZoom;

      targetX=-rotatedX;
      targetY=-rotatedY;
    }else{
      const framingYOffset=deep ? ({
        head:.022,
        torso:-.027,
        leftFoot:-.012,rightFoot:-.012
      })[type]||0 : 0;

      const framingXOffset=deep ? ({
        head:0,
        torso:0,
        leftFoot:.012,
        rightFoot:-.012
      })[type]||0 : 0;

      targetX=-((centerX+framingXOffset)-.5)*rect.width*targetZoom;
      targetY=-((centerY+framingYOffset)-.5)*rect.height*targetZoom;
    }

    const from={
      zoom:Number(state.freeCamera?.zoom||1),
      x:Number(state.freeCamera?.x||0),
      y:Number(state.freeCamera?.y||0),
      rotation:Number(state.freeCamera?.rotation||0)
    };
    const to={zoom:targetZoom,x:targetX,y:targetY,rotation:targetRotation};
    const duration=deep ? 560 : 460;
    const started=performance.now();

    layer.classList.add("is-parent-focus-moving-148",deep?"is-deep-focus-moving-150":"is-first-focus-moving-150");

    const ease=t=>1-Math.pow(1-t,3);
    const frame=now=>{
      const raw=Math.min(1,(now-started)/duration);
      const t=ease(raw);
      state.freeCamera.zoom=from.zoom+(to.zoom-from.zoom)*t;
      state.freeCamera.x=from.x+(to.x-from.x)*t;
      state.freeCamera.y=from.y+(to.y-from.y)*t;
      state.freeCamera.rotation=from.rotation+(to.rotation-from.rotation)*t;

      layer.style.setProperty("--free-zoom",String(state.freeCamera.zoom));
      layer.style.setProperty("--free-x",`${state.freeCamera.x}px`);
      layer.style.setProperty("--free-y",`${state.freeCamera.y}px`);
      layer.style.setProperty("--free-rotation",`${state.freeCamera.rotation}deg`);

      if(raw<1){
        requestAnimationFrame(frame);
      }else{
        layer.classList.remove("is-parent-focus-moving-148","is-deep-focus-moving-150","is-first-focus-moving-150");
        touchProject();
        onComplete?.();
      }
    };

    requestAnimationFrame(frame);
  }

  /*
    HEAD CHILD INTERACTION CONTROLLER
    ---------------------------------
    - Selection always works while the child layer exists.
    - Drag/resize is gated by state.childFitEditing (Edit Fit mode).
    - Transforms are stored as Head-local percentages.
    - mirrorChild() applies left/right symmetry.
    - centeredChildren stay on the Head centerline during move/resize.
    Keep visual effects in CSS/render layers; do not fold them into camera logic.
  */
  function bindCBV2HeadChildren161(overlay,state){
    const layer=overlay.querySelector(".cbv2-head-child-rig-158");
    if(!layer) return;
    const rig=cbv2EnsureHeadChildRig161(state);
    const minimum=4;
    const labels=Object.fromEntries(CBV2_HEAD_CHILDREN_158.map(item=>[item.id,item]));
    const centeredChildren=new Set(["forehead","nose","chin","upperNeck","lowerNeck"]);

    const paint=(element,data)=>{
      if(!element||!data)return;
      element.style.left=`${data.x}%`;
      element.style.top=`${data.y}%`;
      element.style.width=`${data.w}%`;
      element.style.height=`${data.h}%`;
    };

    const updateHeader=id=>{
      const name=overlay.querySelector("#cbv2EditName139");
      const stateText=overlay.querySelector("#cbv2EditState147");
      if(stateText)stateText.textContent="NORMAL";
      if(name)name.textContent=labels[id]?.label||"Head";
    };

    const mirrorChild=(id)=>{
      if(!state.symmetry)return;
      const mirrorId=labels[id]?.mirror;
      if(!mirrorId||!rig[mirrorId])return;
      const source=rig[id], target=rig[mirrorId];
      target.w=source.w;
      target.h=source.h;
      target.y=source.y;
      target.x=Math.max(0,Math.min(100-target.w,100-(source.x+source.w)));
      target.rotation=-(Number(source.rotation)||0);
      paint(layer.querySelector(`[data-cbv2-child="${mirrorId}"]`),target);
    };

    layer.querySelectorAll("[data-cbv2-child]").forEach(element=>{
      const id=element.dataset.cbv2Child;
      const data=rig[id];

      element.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        cbv2ApplyChildFocusMask178(overlay,state,id);
        cbv2ApplyChildSelectedGlow178(overlay,state,id,true);
        const focus=overlay.querySelector("#cbv2HeadFocusBlur170");
        focus?.classList.remove("is-pulsing-170");
        if(focus){ void focus.offsetWidth; focus.classList.add("is-pulsing-170"); }
        touchProject();
      });

      element.addEventListener("pointerenter",()=>{
        if(state.childFitEditing)return;
        cbv2ApplyChildFocusMask178(overlay,state,id);
      });

      element.addEventListener("pointerleave",()=>{
        if(state.childFitEditing)return;
        cbv2ApplyChildFocusMask178(overlay,state,state.activeChildBlock||"");
        cbv2ApplyChildSelectedGlow178(overlay,state,state.activeChildBlock||"",false);
      });

      element.addEventListener("pointerdown",event=>{
        if(!state.childFitEditing)return;
        if(event.button!==undefined && event.button!==0 && event.pointerType!=="touch") return;
        event.preventDefault();
        event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);

        const handle=event.target.closest("[data-cbv2-child-resize]")?.dataset.cbv2ChildResize||null;
        const rect=layer.getBoundingClientRect();
        const start={pointerId:event.pointerId,x:event.clientX,y:event.clientY,bx:data.x,by:data.y,bw:data.w,bh:data.h};
        element.setPointerCapture?.(event.pointerId);
        element.classList.add(handle?"is-resizing":"is-dragging");

        const move=moveEvent=>{
          if(moveEvent.pointerId!==start.pointerId) return;
          moveEvent.preventDefault();
          const dx=((moveEvent.clientX-start.x)/rect.width)*100;
          const dy=((moveEvent.clientY-start.y)/rect.height)*100;
          if(!handle){
            data.y=Math.max(0,Math.min(100-data.h,start.by+dy));
            if(centeredChildren.has(id)){
              data.x=(100-data.w)/2;
            }else{
              data.x=Math.max(0,Math.min(100-data.w,start.bx+dx));
            }
          }else{
            let x=start.bx,y=start.by,w=start.bw,h=start.bh;
            if(centeredChildren.has(id)){
              // The single south-east handle changes width equally on both sides,
              // keeping center-line children aligned to the Head center.
              w=Math.max(minimum,Math.min(100,start.bw+(dx*2)));
              x=(100-w)/2;
              h=Math.max(minimum,Math.min(100-y,start.bh+dy));
            }else{
              w=Math.max(minimum,Math.min(100-x,start.bw+dx));
              h=Math.max(minimum,Math.min(100-y,start.bh+dy));
            }
            data.x=x;data.y=y;data.w=w;data.h=h;
          }
          paint(element,data);
          mirrorChild(id);
        };

        const finish=finishEvent=>{
          if(finishEvent.pointerId!==start.pointerId) return;
          element.removeEventListener("pointermove",move);
          element.removeEventListener("pointerup",finish);
          element.removeEventListener("pointercancel",finish);
          element.classList.remove("is-dragging","is-resizing");
          try{element.releasePointerCapture?.(start.pointerId);}catch{}
          touchProject();
        };
        element.addEventListener("pointermove",move);
        element.addEventListener("pointerup",finish);
        element.addEventListener("pointercancel",finish);
      });
    });
  }

  /*
    MOBILE TEST 178 — TORSO CHILD INTERACTION CONTROLLER
    ------------------------------------------------------
    Mirrors the proven Head-child interaction rules:
    - selection works outside Edit Fit;
    - dragging/resizing only works during Edit Fit;
    - Chest and Waist remain centered;
    - Left Hip and Right Hip mirror one another.
  */
  function bindCBV2TorsoChildren178(overlay,state){
    const layer=overlay.querySelector(".cbv2-torso-child-rig-178");
    if(!layer)return;
    const rig=cbv2EnsureTorsoChildRig178(state);
    const minimum=4;
    const labels=Object.fromEntries(CBV2_TORSO_CHILDREN_178.map(item=>[item.id,item]));
    const centeredChildren=new Set(["chest","waist"]);
    const paint=(element,data)=>{
      if(!element||!data)return;
      element.style.left=`${data.x}%`;element.style.top=`${data.y}%`;element.style.width=`${data.w}%`;element.style.height=`${data.h}%`;
    };
    const updateHeader=id=>{
      const name=overlay.querySelector("#cbv2EditName139");
      const stateText=overlay.querySelector("#cbv2EditState147");
      if(stateText)stateText.textContent="NORMAL";
      if(name)name.textContent=labels[id]?.label||"Torso";
    };
    const mirrorChild=id=>{
      if(!state.symmetry)return;
      const mirrorId=labels[id]?.mirror;
      if(!mirrorId||!rig[mirrorId])return;
      const source=rig[id],target=rig[mirrorId];
      target.w=source.w;target.h=source.h;target.y=source.y;
      target.x=Math.max(0,Math.min(100-target.w,100-(source.x+source.w)));
      target.rotation=-(Number(source.rotation)||0);
      paint(layer.querySelector(`[data-cbv2-child="${mirrorId}"]`),target);
    };
    layer.querySelectorAll("[data-cbv2-child]").forEach(element=>{
      const id=element.dataset.cbv2Child;
      const data=rig[id];
      element.addEventListener("click",event=>{
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        cbv2ApplyChildFocusMask178(overlay,state,id);
        cbv2ApplyChildSelectedGlow178(overlay,state,id,true);
        touchProject();
      });
      element.addEventListener("pointerenter",()=>{if(!state.childFitEditing)cbv2ApplyChildFocusMask178(overlay,state,id);});
      element.addEventListener("pointerleave",()=>{
        if(state.childFitEditing)return;
        cbv2ApplyChildFocusMask178(overlay,state,state.activeChildBlock||"");
        cbv2ApplyChildSelectedGlow178(overlay,state,state.activeChildBlock||"",false);
      });
      element.addEventListener("pointerdown",event=>{
        if(!state.childFitEditing)return;
        if(event.button!==undefined&&event.button!==0&&event.pointerType!=="touch")return;
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        const handle=event.target.closest("[data-cbv2-child-resize]")?.dataset.cbv2ChildResize||null;
        const rect=layer.getBoundingClientRect();
        const start={pointerId:event.pointerId,x:event.clientX,y:event.clientY,bx:data.x,by:data.y,bw:data.w,bh:data.h};
        element.setPointerCapture?.(event.pointerId);
        element.classList.add(handle?"is-resizing":"is-dragging");
        const move=moveEvent=>{
          if(moveEvent.pointerId!==start.pointerId)return;
          moveEvent.preventDefault();
          const dx=((moveEvent.clientX-start.x)/rect.width)*100;
          const dy=((moveEvent.clientY-start.y)/rect.height)*100;
          if(!handle){
            data.y=Math.max(0,Math.min(100-data.h,start.by+dy));
            data.x=centeredChildren.has(id)?(100-data.w)/2:Math.max(0,Math.min(100-data.w,start.bx+dx));
          }else{
            let x=start.bx,y=start.by,w=start.bw,h=start.bh;
            if(centeredChildren.has(id)){
              w=Math.max(minimum,Math.min(100,start.bw+(dx*2)));x=(100-w)/2;
              h=Math.max(minimum,Math.min(100-y,start.bh+dy));
            }else{
              w=Math.max(minimum,Math.min(100-x,start.bw+dx));
              h=Math.max(minimum,Math.min(100-y,start.bh+dy));
            }
            data.x=x;data.y=y;data.w=w;data.h=h;
          }
          paint(element,data);mirrorChild(id);
        };
        const finish=finishEvent=>{
          if(finishEvent.pointerId!==start.pointerId)return;
          element.removeEventListener("pointermove",move);element.removeEventListener("pointerup",finish);element.removeEventListener("pointercancel",finish);
          element.classList.remove("is-dragging","is-resizing");
          try{element.releasePointerCapture?.(start.pointerId);}catch{}
          touchProject();
        };
        element.addEventListener("pointermove",move);element.addEventListener("pointerup",finish);element.addEventListener("pointercancel",finish);
      });
    });
  }

  /*
    MOBILE TEST 179 — ARM CHILD INTERACTION CONTROLLER
    ---------------------------------------------------
    Selection remains available in normal mode; movement and resizing are locked
    behind Edit Fit. Each region stays horizontally centered inside its arm.
    When Symmetry is on, the matching region in the opposite arm is updated too.
  */
  function bindCBV2ArmChildren179(overlay,state){
    const parentType=state.childArmedParent;
    if(!["leftArm","rightArm"].includes(parentType)) return;
    const layer=overlay.querySelector(".cbv2-arm-child-rig-179");
    if(!layer) return;
    const rig=cbv2EnsureArmChildRig179(state,parentType);
    const oppositeType=parentType==="leftArm" ? "rightArm" : "leftArm";
    const oppositeRig=cbv2EnsureArmChildRig179(state,oppositeType);
    const labels=Object.fromEntries(CBV2_ARM_CHILDREN_179.map(item=>[item.id,item]));
    const minimum=4;
    const paint=(element,data)=>{
      if(!element||!data)return;
      element.style.left=`${data.x}%`;element.style.top=`${data.y}%`;element.style.width=`${data.w}%`;element.style.height=`${data.h}%`;
    };
    const updateHeader=id=>{
      const name=overlay.querySelector("#cbv2EditName139");
      const stateText=overlay.querySelector("#cbv2EditState147");
      if(stateText)stateText.textContent="NORMAL";
      if(name)name.textContent=labels[id]?.label||(parentType==="leftArm"?"Left Arm":"Right Arm");
    };
    const syncOpposite=id=>{
      if(!state.symmetry||!oppositeRig[id]) return;
      const source=rig[id],target=oppositeRig[id];
      target.w=source.w;target.h=source.h;target.y=source.y;
      target.x=Math.max(0,Math.min(100-target.w,100-(source.x+source.w)));
      target.rotation=-(Number(source.rotation)||0);
    };
    layer.querySelectorAll("[data-cbv2-child]").forEach(element=>{
      const id=element.dataset.cbv2Child;
      const data=rig[id];
      element.addEventListener("click",event=>{
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        cbv2ApplyChildFocusMask178(overlay,state,id);
        cbv2ApplyChildSelectedGlow178(overlay,state,id,true);
        touchProject();
      });
      element.addEventListener("pointerenter",()=>{if(!state.childFitEditing)cbv2ApplyChildFocusMask178(overlay,state,id);});
      element.addEventListener("pointerleave",()=>{
        if(state.childFitEditing)return;
        cbv2ApplyChildFocusMask178(overlay,state,state.activeChildBlock||"");
        cbv2ApplyChildSelectedGlow178(overlay,state,state.activeChildBlock||"",false);
      });
      element.addEventListener("pointerdown",event=>{
        if(!state.childFitEditing)return;
        if(event.button!==undefined&&event.button!==0&&event.pointerType!=="touch")return;
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        const handle=event.target.closest("[data-cbv2-child-resize]")?.dataset.cbv2ChildResize||null;
        const rect=layer.getBoundingClientRect();
        const start={pointerId:event.pointerId,x:event.clientX,y:event.clientY,bx:data.x,by:data.y,bw:data.w,bh:data.h};
        element.setPointerCapture?.(event.pointerId);
        element.classList.add(handle?"is-resizing":"is-dragging");
        const move=moveEvent=>{
          if(moveEvent.pointerId!==start.pointerId)return;
          moveEvent.preventDefault();
          const dx=((moveEvent.clientX-start.x)/rect.width)*100;
          const dy=((moveEvent.clientY-start.y)/rect.height)*100;
          if(!handle){
            data.y=Math.max(0,Math.min(100-data.h,start.by+dy));
            data.x=(100-data.w)/2;
          }else{
            data.w=Math.max(minimum,Math.min(100,start.bw+(dx*2)));
            data.x=(100-data.w)/2;
            data.h=Math.max(minimum,Math.min(100-data.y,start.bh+dy));
          }
          paint(element,data);syncOpposite(id);
        };
        const finish=finishEvent=>{
          if(finishEvent.pointerId!==start.pointerId)return;
          element.removeEventListener("pointermove",move);element.removeEventListener("pointerup",finish);element.removeEventListener("pointercancel",finish);
          element.classList.remove("is-dragging","is-resizing");
          try{element.releasePointerCapture?.(start.pointerId);}catch{}
          touchProject();
        };
        element.addEventListener("pointermove",move);element.addEventListener("pointerup",finish);element.addEventListener("pointercancel",finish);
      });
    });
  }

  /*
    MOBILE TEST 180 — LEG CHILD INTERACTION CONTROLLER
    ---------------------------------------------------
    Leg children remain selectable in normal mode and editable only during
    Edit Fit. All three regions stay centered inside the leg. With Symmetry
    enabled, the matching region in the opposite leg receives the same fit.
  */
  function bindCBV2LegChildren180(overlay,state){
    const parentType=state.childArmedParent;
    if(!["leftLeg","rightLeg"].includes(parentType)) return;
    const layer=overlay.querySelector(".cbv2-leg-child-rig-180");
    if(!layer) return;
    const rig=cbv2EnsureLegChildRig180(state,parentType);
    const oppositeType=parentType==="leftLeg" ? "rightLeg" : "leftLeg";
    const oppositeRig=cbv2EnsureLegChildRig180(state,oppositeType);
    const labels=Object.fromEntries(CBV2_LEG_CHILDREN_180.map(item=>[item.id,item]));
    const minimum=4;
    const paint=(element,data)=>{
      if(!element||!data)return;
      element.style.left=`${data.x}%`;element.style.top=`${data.y}%`;element.style.width=`${data.w}%`;element.style.height=`${data.h}%`;
    };
    const updateHeader=id=>{
      const name=overlay.querySelector("#cbv2EditName139");
      const stateText=overlay.querySelector("#cbv2EditState147");
      if(stateText)stateText.textContent="NORMAL";
      if(name)name.textContent=labels[id]?.label||(parentType==="leftLeg"?"Left Leg":"Right Leg");
    };
    const syncOpposite=id=>{
      if(!state.symmetry||!oppositeRig[id]) return;
      const source=rig[id],target=oppositeRig[id];
      target.w=source.w;target.h=source.h;target.y=source.y;
      target.x=(100-target.w)/2;
      target.rotation=-(Number(source.rotation)||0);
    };
    layer.querySelectorAll("[data-cbv2-child]").forEach(element=>{
      const id=element.dataset.cbv2Child;
      const data=rig[id];
      element.addEventListener("click",event=>{
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        cbv2ApplyChildFocusMask178(overlay,state,id);
        cbv2ApplyChildSelectedGlow178(overlay,state,id,true);
        touchProject();
      });
      element.addEventListener("pointerenter",()=>{if(!state.childFitEditing)cbv2ApplyChildFocusMask178(overlay,state,id);});
      element.addEventListener("pointerleave",()=>{
        if(state.childFitEditing)return;
        cbv2ApplyChildFocusMask178(overlay,state,state.activeChildBlock||"");
        cbv2ApplyChildSelectedGlow178(overlay,state,state.activeChildBlock||"",false);
      });
      element.addEventListener("pointerdown",event=>{
        if(!state.childFitEditing)return;
        if(event.button!==undefined&&event.button!==0&&event.pointerType!=="touch")return;
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        const handle=event.target.closest("[data-cbv2-child-resize]")?.dataset.cbv2ChildResize||null;
        const rect=layer.getBoundingClientRect();
        const start={pointerId:event.pointerId,x:event.clientX,y:event.clientY,bx:data.x,by:data.y,bw:data.w,bh:data.h};
        element.setPointerCapture?.(event.pointerId);
        element.classList.add(handle?"is-resizing":"is-dragging");
        const move=moveEvent=>{
          if(moveEvent.pointerId!==start.pointerId)return;
          moveEvent.preventDefault();
          const dx=((moveEvent.clientX-start.x)/rect.width)*100;
          const dy=((moveEvent.clientY-start.y)/rect.height)*100;
          if(!handle){
            data.y=Math.max(0,Math.min(100-data.h,start.by+dy));
            data.x=(100-data.w)/2;
          }else{
            data.w=Math.max(minimum,Math.min(100,start.bw+(dx*2)));
            data.x=(100-data.w)/2;
            data.h=Math.max(minimum,Math.min(100-data.y,start.bh+dy));
          }
          paint(element,data);syncOpposite(id);
        };
        const finish=finishEvent=>{
          if(finishEvent.pointerId!==start.pointerId)return;
          element.removeEventListener("pointermove",move);element.removeEventListener("pointerup",finish);element.removeEventListener("pointercancel",finish);
          element.classList.remove("is-dragging","is-resizing");
          try{element.releasePointerCapture?.(start.pointerId);}catch{}
          touchProject();
        };
        element.addEventListener("pointermove",move);element.addEventListener("pointerup",finish);element.addEventListener("pointercancel",finish);
      });
    });
  }

  /*
    MOBILE TEST 181 — FOOT CHILD INTERACTION CONTROLLER
    ----------------------------------------------------
    Foot children remain selectable in normal mode and become movable/resizable
    only during Edit Fit. Matching regions synchronize to the opposite Foot when
    Symmetry is enabled. This controller intentionally does not touch the camera.
  */
  function bindCBV2FootChildren181(overlay,state){
    const parentType=state.childArmedParent;
    if(!["leftFoot","rightFoot"].includes(parentType)) return;
    const layer=overlay.querySelector(".cbv2-foot-child-rig-181");
    if(!layer) return;
    const rig=cbv2EnsureFootChildRig181(state,parentType);
    const oppositeType=parentType==="leftFoot" ? "rightFoot" : "leftFoot";
    const oppositeRig=cbv2EnsureFootChildRig181(state,oppositeType);
    const labels=Object.fromEntries(CBV2_FOOT_CHILDREN_181.map(item=>[item.id,item]));
    const minimum=5;
    const paint=(element,data)=>{
      if(!element||!data)return;
      element.style.left=`${data.x}%`;element.style.top=`${data.y}%`;element.style.width=`${data.w}%`;element.style.height=`${data.h}%`;
    };
    const updateHeader=id=>{
      const name=overlay.querySelector("#cbv2EditName139");
      const stateText=overlay.querySelector("#cbv2EditState147");
      if(stateText)stateText.textContent="NORMAL";
      if(name)name.textContent=labels[id]?.label||(parentType==="leftFoot"?"Left Foot":"Right Foot");
    };
    const syncOpposite=id=>{
      if(!state.symmetry||!oppositeRig[id]) return;
      const source=rig[id],target=oppositeRig[id];
      target.w=source.w;target.h=source.h;target.y=source.y;
      target.x=100-source.x-source.w;
      target.rotation=-(Number(source.rotation)||0);
    };
    layer.querySelectorAll("[data-cbv2-child]").forEach(element=>{
      const id=element.dataset.cbv2Child;
      const data=rig[id];
      element.addEventListener("click",event=>{
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        cbv2ApplyChildFocusMask178(overlay,state,id);
        cbv2ApplyChildSelectedGlow178(overlay,state,id,true);
        touchProject();
      });
      element.addEventListener("pointerenter",()=>{if(!state.childFitEditing)cbv2ApplyChildFocusMask178(overlay,state,id);});
      element.addEventListener("pointerleave",()=>{
        if(state.childFitEditing)return;
        cbv2ApplyChildFocusMask178(overlay,state,state.activeChildBlock||"");
        cbv2ApplyChildSelectedGlow178(overlay,state,state.activeChildBlock||"",false);
      });
      element.addEventListener("pointerdown",event=>{
        if(!state.childFitEditing)return;
        if(event.button!==undefined&&event.button!==0&&event.pointerType!=="touch")return;
        event.preventDefault();event.stopPropagation();
        state.activeChildBlock=id;
        layer.querySelectorAll("[data-cbv2-child]").forEach(node=>node.classList.toggle("is-active",node===element));
        updateHeader(id);
        const handle=event.target.closest("[data-cbv2-child-resize]")?.dataset.cbv2ChildResize||null;
        const rect=layer.getBoundingClientRect();
        const start={pointerId:event.pointerId,x:event.clientX,y:event.clientY,bx:data.x,by:data.y,bw:data.w,bh:data.h};
        element.setPointerCapture?.(event.pointerId);
        element.classList.add(handle?"is-resizing":"is-dragging");
        const move=moveEvent=>{
          if(moveEvent.pointerId!==start.pointerId)return;
          moveEvent.preventDefault();
          const dx=((moveEvent.clientX-start.x)/rect.width)*100;
          const dy=((moveEvent.clientY-start.y)/rect.height)*100;
          if(!handle){
            data.x=Math.max(0,Math.min(100-data.w,start.bx+dx));
            data.y=Math.max(0,Math.min(100-data.h,start.by+dy));
          }else{
            data.w=Math.max(minimum,Math.min(100-data.x,start.bw+dx));
            data.h=Math.max(minimum,Math.min(100-data.y,start.bh+dy));
          }
          paint(element,data);syncOpposite(id);
        };
        const finish=finishEvent=>{
          if(finishEvent.pointerId!==start.pointerId)return;
          element.removeEventListener("pointermove",move);element.removeEventListener("pointerup",finish);element.removeEventListener("pointercancel",finish);
          element.classList.remove("is-dragging","is-resizing");
          try{element.releasePointerCapture?.(start.pointerId);}catch{}
          touchProject();
        };
        element.addEventListener("pointermove",move);element.addEventListener("pointerup",finish);element.addEventListener("pointercancel",finish);
      });
    });
  }

  /*
    PARENT BLOCK CONTROLLER
    -----------------------
    In the locked editor, first click selects/fits a parent; clicking the same
    parent again performs deep focus and arms its child rig. This is the bridge
    from parent editing into Head-child editing.
  */
  function bindCBV2Blocks(overlay, person, state) {
    const canvas = overlay.querySelector("#cbv2BodyCanvas");
    if (!canvas) return;
    const canvasRect = () => canvas.getBoundingClientRect();

    overlay.querySelectorAll("[data-cbv2-block]").forEach(blockEl => {
      const type = blockEl.dataset.cbv2Block;
      const block = cbv2EnsureBlock(state,type);

      blockEl.addEventListener("click", event => {
        if (event.target.closest("[data-nested-detail-id]")) return;
        if (event.target.closest("[data-cbv2-resize],[data-cbv2-rotate]")) return;

        const wasSelected=state.activeBlock===type;
        state.activeBlock=type;
        state.focusedRegion=type;

        overlay.querySelectorAll(".cbv2-body-block").forEach(el=>{
          el.classList.toggle("is-active",el===blockEl);
          if(el!==blockEl)el.classList.remove("is-child-ready-148");
        });

        canvas.classList.add("has-focused-region");
        canvas.style.setProperty("--cbv2-focus-x",`${block.x+block.w/2}%`);
        canvas.style.setProperty("--cbv2-focus-y",`${block.y+block.h/2}%`);

        const nameText=overlay.querySelector("#cbv2EditName139");
        if(nameText){
          nameText.textContent=({
            head:"Head",torso:"Torso",leftArm:"Left Arm",rightArm:"Right Arm",
            leftLeg:"Left Leg",rightLeg:"Right Leg",leftFoot:"Left Foot",rightFoot:"Right Foot"
          })[type]||"Full Body";
        }

        const stateText=overlay.querySelector("#cbv2EditState147");

        if(state.stage==="editor"&&state.bodyLocked){
          if(!wasSelected){
            state.childArmedParent=null;
            if(stateText)stateText.textContent="NORMAL";
            blockEl.classList.remove("is-child-ready-148");
            cbv2FocusParentCamera150(overlay,state,type,block,{deep:false});
          }else{
            cbv2FocusParentCamera150(overlay,state,type,block,{
              deep:true,
              onComplete:()=>{
                state.childArmedParent=type;
                state.activeChildBlock=null;
                state.childFitEditing=false;
                if(stateText)stateText.textContent="NORMAL";
                blockEl.classList.remove("is-child-ready-148");
                void blockEl.offsetWidth;
                blockEl.classList.add("is-child-ready-148");
                canvas.classList.remove("is-child-level-flash-148");
                void canvas.offsetWidth;
                canvas.classList.add("is-child-level-flash-148");
                setTimeout(()=>canvas.classList.remove("is-child-level-flash-148"),620);
                touchProject();
                setTimeout(renderCharacterBuilder31,120);
              }
            });
          }
        }
      });

      blockEl.addEventListener("pointerdown", event => {
        // Object Mode may navigate body regions, but it never edits their geometry.
        if (state.editorMode === "Object" || state.bodyLocked) return;
        if (event.target.closest("[data-cbv2-resize],[data-cbv2-rotate]")) return;
        if (event.button !== undefined && event.button !== 0 && event.pointerType !== "touch") return;
        event.preventDefault();
        event.stopPropagation();
        const rect = canvasRect();
        const start = {x:event.clientX,y:event.clientY,bx:block.x,by:block.y};
        blockEl.setPointerCapture?.(event.pointerId);
        blockEl.classList.add("is-dragging");
        blockEl.onpointermove = move => {
          if (move.pointerId !== event.pointerId) return;
          move.preventDefault();
          move.stopPropagation();
          block.x = Math.max(0,Math.min(100-block.w,start.bx + ((move.clientX-start.x)/rect.width)*100));
          block.y = Math.max(0,Math.min(100-block.h,start.by + ((move.clientY-start.y)/rect.height)*100));

          if (["leftArm","rightArm","leftLeg","rightLeg","leftFoot","rightFoot"].includes(type) && state.symmetry) {
            cbv2ConstrainPairBlock(state,type,block);
          }

          cbv2PaintBlockGeometry(overlay,type,block);

          if (type === "torso") {
            cbv2AttachArmsToTorso(state);
            ["leftArm","rightArm"].forEach(t => cbv2PaintBlockGeometry(overlay,t,state.blocks[t]));
            const line=overlay.querySelector(".cbv2-symmetry-line");
            if(line) line.style.left=`${cbv2BodyCenter(state)}%`;
          } else if (["leftArm","rightArm"].includes(type) && state.symmetry) {
            const mirrored = cbv2SyncArmPairFrom(state,type);
            cbv2PaintBlockGeometry(overlay,type,state.blocks[type]);
            if (mirrored) cbv2PaintBlockGeometry(overlay,mirrored.type,mirrored.block);
          } else if (["leftLeg","rightLeg"].includes(type) && state.symmetry) {
            const mirrored = cbv2SyncLegPairFrom(state,type);
            cbv2PaintBlockGeometry(overlay,type,state.blocks[type]);
            if (mirrored) cbv2PaintBlockGeometry(overlay,mirrored.type,mirrored.block);
            ["leftFoot","rightFoot"].forEach(t => cbv2PaintBlockGeometry(overlay,t,state.blocks[t]));
          } else if (["leftFoot","rightFoot"].includes(type) && state.symmetry) {
            const mirrored = cbv2MirrorPairFrom(state, type);
            if (mirrored) cbv2PaintBlockGeometry(overlay, mirrored.type, mirrored.block);
          }
        };
        const finish=()=>{
          blockEl.classList.remove("is-dragging");
          try { blockEl.releasePointerCapture?.(event.pointerId); } catch {}
          touchProject();
          blockEl.onpointermove=blockEl.onpointerup=blockEl.onpointercancel=blockEl.onlostpointercapture=null;
        };
        blockEl.onpointerup=finish;
        blockEl.onpointercancel=finish;
        blockEl.onlostpointercapture=finish;
      });

      blockEl.querySelector("[data-cbv2-rotate]")?.addEventListener("pointerdown", event => {
        event.preventDefault();
        event.stopPropagation();

        const handle = event.currentTarget;
        const rect = canvasRect();
        const isArm = ["leftArm","rightArm"].includes(type);
        const isLeg = ["leftLeg","rightLeg"].includes(type);
        const isLeft = type.startsWith("left");
        const source = cbv2EnsureBlock(state,type);

        let pivotXPercent;
        let pivotYPercent;

        if (isArm) {
          const torso = cbv2EnsureBlock(state,"torso");
          pivotXPercent = isLeft ? source.x + source.w : source.x;
          pivotYPercent = torso.y;
        } else {
          pivotXPercent = isLeft ? source.x + source.w : source.x;
          pivotYPercent = source.y;
        }

        const pivotX = rect.left + (pivotXPercent/100)*rect.width;
        const pivotY = rect.top + (pivotYPercent/100)*rect.height;
        const startAngle = Math.atan2(event.clientY-pivotY,event.clientX-pivotX)*180/Math.PI;
        const startRotation = Number(source.rotation || 0);
        const limit = isLeg ? 25 : 65;

        handle.setPointerCapture?.(event.pointerId);
        blockEl.classList.add("is-rotating-113");

        handle.onpointermove = move => {
          if (move.pointerId !== event.pointerId) return;
          move.preventDefault();
          move.stopPropagation();

          const currentAngle = Math.atan2(move.clientY-pivotY,move.clientX-pivotX)*180/Math.PI;
          source.rotation = Math.max(-limit,Math.min(limit,startRotation+(currentAngle-startAngle)));

          if (state.symmetry) {
            const mirrored = isArm
              ? cbv2SyncArmPairFrom(state,type)
              : cbv2SyncLegPairFrom(state,type);

            cbv2PaintBlockGeometry(overlay,type,state.blocks[type]);
            if (mirrored) cbv2PaintBlockGeometry(overlay,mirrored.type,mirrored.block);

            if (isLeg) {
              ["leftFoot","rightFoot"].forEach(t=>cbv2PaintBlockGeometry(overlay,t,state.blocks[t]));
            }
          } else {
            cbv2PaintBlockGeometry(overlay,type,source);
            if (isLeg) {
              const footType = isLeft ? "leftFoot" : "rightFoot";
              const foot = cbv2EnsureBlock(state,footType);
              foot.rotation = source.rotation;
              foot.x = source.x;
              foot.y = source.y + source.h + 1;
              cbv2PaintBlockGeometry(overlay,footType,foot);
            }
          }
        };

        const finish = () => {
          blockEl.classList.remove("is-rotating-113");
          try { handle.releasePointerCapture?.(event.pointerId); } catch {}
          touchProject();
          handle.onpointermove=handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=null;
        };

        handle.onpointerup=finish;
        handle.onpointercancel=finish;
        handle.onlostpointercapture=finish;
      });

      blockEl.querySelector("[data-cbv2-resize]")?.addEventListener("pointerdown", event => {
        event.preventDefault(); event.stopPropagation();
        const rect=canvasRect();
        const start={
          x:event.clientX,
          y:event.clientY,
          w:block.w,
          h:block.h,
          blockX:block.x,
          center:block.x + block.w/2
        };
        const handle=event.currentTarget;
        handle.setPointerCapture?.(event.pointerId);
        blockEl.classList.add("is-resizing");
        handle.onpointermove=move=>{
          if(move.pointerId!==event.pointerId)return;
          move.preventDefault();
          move.stopPropagation();
          const dx=((move.clientX-start.x)/rect.width)*100;
          if(["head","torso"].includes(type)&&state.symmetry){
            const maxHalf=Math.min(start.center,100-start.center);
            block.w=Math.max(10,Math.min(maxHalf*2,start.w+(dx*2)));
            block.x=start.center-(block.w/2);
          }else{
            block.w=Math.max(5,Math.min(100-block.x,start.w+dx));
          }
          block.h=Math.max(5,Math.min(100-block.y,start.h+((move.clientY-start.y)/rect.height)*100));

          if(["leftArm","rightArm","leftLeg","rightLeg","leftFoot","rightFoot"].includes(type)&&state.symmetry){
            cbv2ConstrainPairBlock(state,type,block);
          }

          cbv2PaintBlockGeometry(overlay,type,block);

          if(type==="torso"){
            cbv2AttachArmsToTorso(state);
            ["leftArm","rightArm"].forEach(t=>cbv2PaintBlockGeometry(overlay,t,state.blocks[t]));
            const line=overlay.querySelector(".cbv2-symmetry-line");
            if(line) line.style.left=`${cbv2BodyCenter(state)}%`;
          } else if(["leftArm","rightArm"].includes(type)&&state.symmetry){
            const mirrored=cbv2SyncArmPairFrom(state,type);
            cbv2PaintBlockGeometry(overlay,type,state.blocks[type]);
            if(mirrored)cbv2PaintBlockGeometry(overlay,mirrored.type,mirrored.block);
          } else if(["leftLeg","rightLeg"].includes(type)&&state.symmetry){
            const mirrored=cbv2SyncLegPairFrom(state,type);
            cbv2PaintBlockGeometry(overlay,type,state.blocks[type]);
            if(mirrored)cbv2PaintBlockGeometry(overlay,mirrored.type,mirrored.block);
            ["leftFoot","rightFoot"].forEach(t=>cbv2PaintBlockGeometry(overlay,t,state.blocks[t]));
          } else if(["leftFoot","rightFoot"].includes(type)&&state.symmetry){
            const mirrored=cbv2MirrorPairFrom(state,type);
            if(mirrored)cbv2PaintBlockGeometry(overlay,mirrored.type,mirrored.block);
          }
        };
        const finish=()=>{blockEl.classList.remove("is-resizing");touchProject();handle.onpointermove=handle.onpointerup=handle.onpointercancel=null;};
        handle.onpointerup=finish;handle.onpointercancel=finish;
      });
    });
  }

            function ensurePersonVisual97(person) {
    person.bodyGrid97 ||= {
      head: 14,
      upper: 34,
      legs: 42,
      feet: 10,
      leftArm: 28,
      torso: 44,
      rightArm: 28
    };
    person.personLayers97 ||= [];
    person.activeLayer97 = Math.max(0, Math.min(Number(person.activeLayer97 || 0), Math.max(0, person.personLayers97.length - 1)));
    person.activeMainPart97 ||= "";
    person.activeColor97 ||= "#ffffff";
    if (person.symmetry100 === undefined) person.symmetry100 = true;
    if (person.bodyViewScale100 === undefined) person.bodyViewScale100 = 1;
    if (person.bodyFrameWidth100 === undefined) person.bodyFrameWidth100 = 100;
    if (person.bodyFrameHeight100 === undefined) person.bodyFrameHeight100 = 100;
    if (!person.bodyGridVersion100) {
      person.bodyGrid97 = {
        head: 16,
        upper: 34,
        legs: 40,
        feet: 10,
        leftArm: 30,
        torso: 40,
        rightArm: 30
      };
      person.bodyGridVersion100 = 1;
    }
    return person;
  }

  function personLayerMarkup97(person) {
    ensurePersonVisual97(person);
    return person.personLayers97.map((layer, index) => {
      const isPreset = layer.kind === "body";
      const skin = escapeAttr(person.skinColor || "#7b523d");
      return `<span class="person-layer-97 ${index === person.activeLayer97 ? "is-active" : ""} ${isPreset ? "is-preset" : ""}"
        data-person-layer97="${index}"
        style="left:${Number(layer.x ?? 50)}%;top:${Number(layer.y ?? 50)}%;--person-layer-scale97:${Number(layer.scale || 1)};--person-layer-rotate97:${Number(layer.rotation || 0)}deg;--person-layer-color97:${escapeAttr(layer.color || person.activeColor97 || "#ffffff")};--person-layer-tint97:${Math.max(0,Math.min(100,Number(layer.tint || 0)))/100};--person-skin97:${skin};z-index:${10 + index}">
        ${isPreset ? `<span class="person-preset-skin-97" style="--preset-mask97:url('${escapeAttr(layer.mask || "")}')"></span>` : ""}
        <img src="${escapeAttr(layer.image || "")}" alt="" draggable="false">
        <button class="person-layer-resize-97" type="button" aria-label="Resize layer"></button>
      </span>`;
    }).join("");
  }

                                  function renderStencil31(edit) { const stencil = stencilChoice31(edit); return `<i class="stencil-preview-31" style="--stencil-color:${escapeAttr(edit.stencilColor || "#ffffff")}; --stencil-x:${Number(edit.stencilX || 50)}%; --stencil-y:${Number(edit.stencilY || 50)}%; --stencil-scale:${Number(edit.stencilScale || 1)}; --stencil-rotate:${Number(edit.stencilRotate || 0)}deg;">${escapeHTML(stencil.mark || "✦")}</i>`; }
                        function miniArt31(region, part) {
    const key = cssClass31(part);
    const canonical = canonicalMiniPart31(part);
    if (canonical === "hair") {
      if (key.includes("side") || key.includes("upper") || key.includes("lower")) {
        return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="hair" d="M12 0h76c-10 18-14 36-14 54 0 18 4 33 14 46H12C4 85 0 67 0 46 0 28 4 12 12 0z"/><path class="soft" d="M24 12c-8 20-8 48 0 74" opacity=".14"/><path class="soft" d="M48 7c-8 24-8 55 0 86" opacity=".1"/></svg>`;
      }
      return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="hair" d="M2 73C10 24 38 2 80 10c10 2 16 7 18 15v48C72 57 36 57 2 73z"/><path class="soft" d="M12 64c25-11 50-11 75 0" opacity=".16"/></svg>`;
    }
    if (key.includes("eye")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="eyeSkin31" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="color-mix(in srgb, var(--skin-color) 72%, white)"/><stop offset="100%" stop-color="var(--skin-color)"/></linearGradient></defs><path fill="url(#eyeSkin31)" d="M0 50c21-22 79-22 100 0-21 22-79 22-100 0z"/><ellipse class="dark" cx="50" cy="50" rx="17" ry="17"/><circle class="soft" cx="56" cy="44" r="5"/><path class="detail" d="M12 49c12-12 64-12 76 0"/></svg>`;
    if (key.includes("ear")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M50 6c24 0 38 21 31 46-7 26-22 42-39 42-19 0-31-17-28-39C18 27 31 6 50 6z"/><path class="detail" d="M58 24c11 12 8 30-7 43M52 35c4 5 4 12-1 18"/></svg>`;
    if (key.includes("nose")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M50 2c15 29 25 57 17 92H33C25 59 35 31 50 2z"/><path class="detail" d="M50 16c-5 18-7 40 0 57M36 78c9 6 19 6 28 0"/></svg>`;
    if (key.includes("mouth")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M8 38c22 18 62 18 84 0-5 20-17 31-42 31S13 58 8 38z"/><path class="shadow" d="M16 43c17 8 51 8 68 0-4 10-14 16-34 16S20 53 16 43z"/><path class="detail" d="M18 42c21 9 43 9 64 0"/></svg>`;
    if (key.includes("cheek")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M5 0h90v92C48 102 12 76 5 0z"/><path class="highlight" d="M26 56c14 9 31 9 45 0"/><path class="shadow" d="M19 67c18 9 26 9 44 0"/></svg>`;
    if (key.includes("jaw") || key === 'chin') return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M0 2h100v34c0 38-24 60-50 60S0 74 0 36z"/><path class="detail" d="M24 57c14 11 38 11 52 0"/><path class="shadow" d="M18 67c12 8 22 11 32 11s20-3 32-11c-5 14-15 22-32 22S23 81 18 67z"/></svg>`;
    if (key.includes("forehead")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M0 0h100v100H0z"/><path class="detail" d="M20 30c20-8 40-8 60 0"/><path class="soft" d="M10 18c26-8 54-8 80 0" opacity=".18"/></svg>`;
    if (key.includes("neck")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><rect class="skin" x="24" y="0" width="52" height="100" rx="18"/><path class="detail" d="M37 24c5 14 5 34 0 52M63 24c-5 14-5 34 0 52"/></svg>`;
    if (key.includes("shoulder")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M0 72c13-35 87-35 100 0v28H0z"/><path class="detail" d="M18 66c22-10 42-10 64 0"/></svg>`;
    if (key.includes("chest")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M0 0h100v100H0z"/><path class="detail" d="M21 47c14 8 28 8 42 0M58 47c8 5 13 7 21 7M31 73c12 4 26 4 38 0"/></svg>`;
    if (key.includes("stomach") || key.includes("waist") || key.includes("hips") || key.includes("back")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M13 0h74c-8 18-12 39-12 50s4 32 12 50H13C21 82 25 61 25 50S21 18 13 0z"/><path class="detail" d="M27 52c15 7 31 7 46 0"/><path class="shadow" d="M30 70c12 6 28 6 40 0"/></svg>`;
    if (key.includes("elbow") || key.includes("knee") || key.includes("ankle") || key.includes("wrist")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><circle class="skin" cx="50" cy="50" r="42"/><path class="detail" d="M23 50c18 10 36 10 54 0"/></svg>`;
    if (key.includes("arm") || key.includes("forearm") || key.includes("thigh") || key.includes("shin") || key.includes("calf")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M16 0h68v55c0 28-13 45-34 45S16 83 16 55z"/><path class="detail" d="M28 14c-4 18-4 36 0 54M72 14c4 18 4 36 0 54M24 55c17 8 35 8 52 0"/></svg>`;
    if (key.includes("hand")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M24 23c0-12 9-18 18-13 5-6 14-7 19-1 6-6 16-4 20 3 6-2 12 1 14 8v39c0 25-15 40-37 40S6 83 6 58V35c0-11 8-16 18-12z"/><path class="detail" d="M31 20v36M49 12v45M67 20v36"/></svg>`;
    if (key.includes("foot") || key.includes("heel") || key.includes("toes") || key.includes("sole")) return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><path class="skin" d="M7 50c18-28 67-31 88-6 9 10 1 28-13 30H21C5 74-2 61 7 50z"/><path class="detail" d="M53 49c11 5 23 6 35 4M33 63c10 4 21 5 33 5"/></svg>`;
    return `<svg class="mini-art-31" viewBox="0 0 100 100" aria-hidden="true"><rect class="skin" x="5" y="5" width="90" height="90" rx="18"/></svg>`;
  }



  /* MOBILE TEST 61 PATCH — cleaner object naming + double-click confirm */
  let objectCreatorMode31 = "image";
  let objectDraft31 = null;
  let objectSwipe31 = null;
  let objectGlowLock31 = false;
  let objectSetupConfirmed31 = false;
  let objectStateOpen31 = false;
  let objectStencilOpen31 = false;
  let objectTapTimer31 = null;
  let objectTapCount31 = 0;

  function objectOverlay31() { return ensureOverlay31("objectCreatorOverlay31", "object-creator-overlay-31"); }

  function defaultObjectDraft31() {
    const point = pendingEnvPoint || { x: 50, y: 50 };
    return {
      id: `obj_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      type: "object",
      name: "",
      objectType: "",
      shape: "square",
      state: "",
      image: "",
      stencilApplied: false,
      stencil: "✦",
      stencilColor: "#ffffff",
      x: point.x,
      y: point.y
    };
  }

  function startObjectCreator31(existingItem = null, sourceEl = null) {
    hideOldOverlays31();
    closeEnvPrompt();
    objectCreatorMode31 = "image";
    objectDraft31 = existingItem?.object ? clone31(existingItem.object) : defaultObjectDraft31();
    if (!objectDraft31.shape) objectDraft31.shape = "square";
    objectDraft31.detailLayers = clone31(existingItem?.visualBlock?.overlays || objectDraft31.detailLayers || []);
    objectDraft31.activeDetailIndex = Math.max(0, Math.min(Number(objectDraft31.activeDetailIndex || 0), Math.max(0, objectDraft31.detailLayers.length - 1)));
    objectDraft31.pendingChildIds = [];
    if (!objectDraft31.color95) objectDraft31.color95 = existingItem?.visualBlock?.color95 || "#dce9f7";
    if (objectDraft31.tintStrength95 === undefined) objectDraft31.tintStrength95 = Number(existingItem?.visualBlock?.tintStrength95 ?? 0);
    if (objectDraft31.imageX96 === undefined) objectDraft31.imageX96 = Number(existingItem?.visualBlock?.imageX96 ?? 50);
    if (objectDraft31.imageY96 === undefined) objectDraft31.imageY96 = Number(existingItem?.visualBlock?.imageY96 ?? 50);
    if (objectDraft31.imageScale96 === undefined) objectDraft31.imageScale96 = Number(existingItem?.visualBlock?.imageScale96 ?? 1);
    objectDraft31.childPlacements93 = (existingItem?.visualBlock?.children || []).map(childId => {
      const child = activeEnvironment()?.items?.find(item => item.id === childId);
      const childVisual = child ? ensureVisualBlock78(child) : null;
      return {
        childId,
        x: Number(childVisual?.offsetX ?? 0) + 50,
        y: Number(childVisual?.offsetY ?? 0) + 50
      };
    });
    objectDraft31.activeChildId93 = null;
    objectDraft31.editorMode92 = existingItem ? "edit" : "create";
    objectMenuOpen89 = false;
    objectDetailMode89 = false;
    objectDetailDrag89 = null;
    if (existingItem?.id) objectDraft31.envItemId = existingItem.id;
    objectSetupConfirmed31 = Boolean(existingItem?.object?.name && existingItem?.object?.shape);
    objectStateOpen31 = false;
    objectStencilOpen31 = false;
    objectTapCount31 = 0;

    const origin = sourceEl?.getBoundingClientRect?.();
    objectDraft31.editorOrigin92 = origin ? {
      x: origin.left + origin.width / 2,
      y: origin.top + origin.height / 2,
      width: origin.width,
      height: origin.height
    } : null;

    mountObjectCreator31();
    openOverlay31(objectOverlay31());

    requestAnimationFrame(() => {
      updateObjectCreatorUI31(false);
      const screen = objectOverlay31().querySelector("#objectCreatorScreen31");
      if (objectDraft31.editorOrigin92) {
        screen?.style.setProperty("--object-origin-x92", `${objectDraft31.editorOrigin92.x}px`);
        screen?.style.setProperty("--object-origin-y92", `${objectDraft31.editorOrigin92.y}px`);
        screen?.style.setProperty("--object-origin-w92", `${objectDraft31.editorOrigin92.width}px`);
        screen?.style.setProperty("--object-origin-h92", `${objectDraft31.editorOrigin92.height}px`);
      }
      screen?.classList.add("is-entering-92");
      setTimeout(() => screen?.classList.remove("is-entering-92"), 900);
      if (!objectSetupConfirmed31) {
        objectOverlay31().querySelector("#objectNameInput92")?.focus();
      }
    });
  }

  function closeObjectCreator31() {
    closeOverlay31(objectOverlay31());
    objectCreatorMode31 = "image";
    objectDraft31 = null;
    objectSwipe31 = null;
    objectGlowLock31 = false;
    objectSetupConfirmed31 = false;
    objectStateOpen31 = false;
    objectStencilOpen31 = false;
    objectTapCount31 = 0;
    clearTimeout(objectTapTimer31);
    objectTapTimer31 = null;
  }

  function objectReady31() {
    return Boolean((objectDraft31?.name || "").trim() && objectDraft31?.shape);
  }

  function placeCaretAtEnd31(el) {
    if (!el) return;
    el.focus();
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

    function cleanEditableObjectName31(el) {
    if (!el) return "";
    let text = (el.textContent || "").replace(/\s+/g, " ").slice(0, 48);
    if (el.textContent !== text) {
      el.textContent = text;
      placeCaretAtEnd31(el);
    }
    return text.trim();
  }

    let objectMenuOpen89 = false;
  let objectDetailMode89 = false;
  let objectDetailDrag89 = null;

  function mountObjectCreator31() {
    const overlay = objectOverlay31();
    const availableChildren = (activeEnvironment()?.items || [])
      .filter(item => item.type === "object" && item.id !== objectDraft31?.envItemId)
      .map(item => `<button type="button" data-object-child89="${escapeAttr(item.id)}">${escapeHTML(item.name || "Object")}</button>`)
      .join("");

    overlay.innerHTML = `<section class="object-creator-screen-31 object-editor-combined-92" id="objectCreatorScreen31">
      <div class="object-editor-backdrop-92"></div>

      <div class="object-topbar-31 object-topbar-92">
        <button class="builder-back-31 object-exit-31" id="objectExit31" type="button">↓ Environment</button>
        <span class="mode-pill-31" id="objectModePill31">${objectDraft31.editorMode92 === "create" ? "Create Object" : "Edit Object"}</span>
      </div>

      <section class="object-core-stage-31 object-core-combined-92" id="objectCoreStage31">
        <button class="object-combined-title-92" id="objectCombinedTitle92" type="button" aria-expanded="false"></button>

        <div class="object-title-builder-92" id="objectTitleBuilder92" hidden>
          <label>
            <span>State</span>
            <input id="objectStateInput92" type="text" placeholder="broken, dirty, open..." />
          </label>
          <span class="object-title-plus-92">+</span>
          <label>
            <span>Object</span>
            <input id="objectNameInput92" type="text" placeholder="table" />
          </label>
          <button id="objectTitleDone92" type="button">Done</button>
        </div>

        <div class="object-focus-wrap-92">
          <button class="object-preview-block-31 object-preview-combined-92 shape-square" id="objectPreviewBlock31" type="button" aria-label="Change base visual">
            <span class="object-base-shape-92" id="objectBaseShape92"></span>
            <span class="object-image-layer-31" id="objectImageLayer31" aria-hidden="true"></span>
            <span class="object-image-resize-handle-96" id="objectImageResizeHandle96" hidden></span>
            <span class="object-detail-stack-89" id="objectDetailStack89"></span>
            <span class="object-child-grid-93" id="objectChildGrid93"></span>
          </button>

          <div class="object-side-controls-92">
            <button type="button" id="objectDoneDetail93" aria-label="Exit detail mode" hidden>✓</button>
            <button type="button" id="objectPlus89" aria-label="Add detail or object">+</button>
            <button type="button" id="objectDeleteActive93" aria-label="Delete selected detail or child" disabled>×</button>
            <button type="button" id="objectColorWheel95" class="object-color-wheel-95" aria-label="Object color">◉</button>
            <button type="button" id="objectLayerUp89" aria-label="Previous detail layer" hidden>↑</button>
            <button type="button" id="objectLayerDown89" aria-label="Next detail layer" hidden>↓</button>
          </div>

          <div class="object-color-panel-95" id="objectColorPanel95" hidden>
            <div class="color-wheel-ring-95">
              <input id="objectColorInput95" type="color" value="${escapeAttr(objectDraft31.color95 || "#dce9f7")}" aria-label="Object color">
            </div>
            <label class="object-tint-row-95">
              <span>Tint</span>
              <input id="objectTintStrength95" type="range" min="0" max="100" value="${Number(objectDraft31.tintStrength95 || 0)}">
              <strong id="objectTintValue95">${Number(objectDraft31.tintStrength95 || 0)}%</strong>
            </label>
            <button type="button" id="objectColorReset95">Reset</button>
          </div>

          <div class="object-add-menu-92" id="objectAddMenu92" hidden>
            <button type="button" data-object-option89="detail">Add Detail</button>
            <button type="button" data-object-option89="child">Add Object</button>
          </div>

          <div class="object-base-menu-92" id="objectBaseMenu92" hidden>
            <p class="eyebrow">Base Visual</p>
            <button type="button" data-object-shape31="square">Rectangle</button>
            <button type="button" data-object-shape31="circle">Ellipse</button>
            <button type="button" data-object-shape31="triangle">Triangle</button>
            <button type="button" data-object-shape31="diamond">Diamond</button>
            <label for="objectImageUpload31">Upload Image</label>
            <input id="objectImageUpload31" type="file" accept="image/*" hidden>
            <button type="button" id="objectRemoveImage92" ${objectDraft31.image ? "" : "hidden"}>Use Shape Again</button>
          </div>

          <div class="object-child-menu-89 object-child-menu-92" id="objectChildMenu89" hidden>
            ${availableChildren || '<span>No other objects yet.</span>'}
          </div>

          <input id="objectDetailUpload89" type="file" accept="image/*" hidden>
        </div>

        <p class="object-double-confirm-hint-31 object-clean-hint-92" id="objectConfirmHint31" hidden></p>
      </section>

      <button class="object-bottom-glow-31 object-confirm-glow-92" id="objectBottomGlow31" type="button" aria-label="Swipe up to confirm object">
        <span class="object-confirm-pool-92"></span>
        <i></i><i></i><i></i><i></i>
      </button>
    </section>`;

    bindObjectCreator31(overlay);
  }

  function objectDisplayTitle92() {
    const name = String(objectDraft31?.name || "Object").trim() || "Object";
    const state = String(objectDraft31?.state || "").trim();
    return !state || state.toLowerCase() === "normal" ? name : `${state} ${name}`;
  }

  function updateObjectModeLabel31() {
    const pill = objectOverlay31().querySelector("#objectModePill31");
    if (pill) {
      pill.textContent = objectDetailMode89
        ? `${objectDraft31.editorMode92 === "create" ? "Create" : "Edit"} Object · Detail`
        : `${objectDraft31.editorMode92 === "create" ? "Create" : "Edit"} Object`;
    }
  }

  function objectDetailMarkup89() {
    return (objectDraft31?.detailLayers || []).map((layer, index) => `
      <span class="object-detail-layer-89 ${index === Number(objectDraft31.activeDetailIndex || 0) ? "is-active" : ""}"
        data-detail-index89="${index}"
        style="left:${Number(layer.x ?? 50)}%;top:${Number(layer.y ?? 50)}%;--detail-scale89:${Number(layer.scale || 1)};--detail-rotation89:${Number(layer.rotation || 0)}deg;z-index:${20 + Number(layer.layer || index + 1)}">
        <img src="${escapeAttr(layer.image || "")}" alt="" draggable="false">
        <button class="detail-resize-handle-96" type="button" aria-label="Resize detail"></button>
      </span>`).join("");
  }

  function objectChildMarkup93() {
    const env = activeEnvironment();
    return (objectDraft31?.childPlacements93 || []).map(place => {
      const child = env?.items?.find(item => item.id === place.childId);
      if (!child) return "";
      const visual = ensureVisualBlock78(child);
      const base = visual.customImage
        ? `<span class="object-child-image-93" style="background-image:url('${String(visual.customImage).replace(/'/g,"%27")}')"></span>`
        : `<span class="object-child-shape-93 shape-${escapeAttr(child.object?.shape || "square")}"></span>`;
      return `<span class="object-child-live-93 ${objectDraft31.activeChildId93 === child.id ? "is-active" : ""}"
        data-child-live93="${escapeAttr(child.id)}"
        style="left:${Number(place.x ?? 50)}%;top:${Number(place.y ?? 50)}%;--object-color95:${escapeAttr(visual.color95 || child.object?.color95 || "#dce9f7")};--object-tint95:${Math.max(0, Math.min(100, Number(visual.tintStrength95 ?? child.object?.tintStrength95 ?? 0))) / 100}">
          ${base}
        </span>`;
    }).join("");
  }

  function updateObjectCreatorUI31(animateObject = false, opts = {}) {
    if (!objectDraft31) return;
    const overlay = objectOverlay31();
    const screen = overlay.querySelector("#objectCreatorScreen31");
    const preview = overlay.querySelector("#objectPreviewBlock31");
    const imageLayer = overlay.querySelector("#objectImageLayer31");
    const baseShape = overlay.querySelector("#objectBaseShape92");
    const detailStack = overlay.querySelector("#objectDetailStack89");
    const childGrid = overlay.querySelector("#objectChildGrid93");
    const title = overlay.querySelector("#objectCombinedTitle92");
    const stateInput = overlay.querySelector("#objectStateInput92");
    const nameInput = overlay.querySelector("#objectNameInput92");
    if (!screen || !preview) return;

    const shape = objectDraft31.shape || "square";
    preview.style.setProperty("--object-color95", objectDraft31.color95 || "#dce9f7");
    preview.style.setProperty("--object-tint95", String(Math.max(0, Math.min(100, Number(objectDraft31.tintStrength95 || 0))) / 100));
    preview.className = `object-preview-block-31 object-preview-combined-92 shape-${shape} ${objectDraft31.image ? "has-image" : ""}`;
    screen.classList.toggle("is-confirmed", objectSetupConfirmed31);
    screen.classList.toggle("is-detail-mode-89", objectDetailMode89);
    screen.classList.toggle("has-image-92", Boolean(objectDraft31.image));

    if (title) title.textContent = objectDisplayTitle92();
    if (stateInput && !opts.preserveTitleInputs) {
      stateInput.value = String(objectDraft31.state || "").toLowerCase() === "normal" ? "" : objectDraft31.state || "";
    }
    if (nameInput && !opts.preserveTitleInputs) nameInput.value = objectDraft31.name || "";

    if (imageLayer) {
      if (objectDraft31.image) {
        imageLayer.style.setProperty("--object-image", `url('${objectDraft31.image}')`);
        imageLayer.style.setProperty("--object-image-x96", `${Number(objectDraft31.imageX96 ?? 50)}%`);
        imageLayer.style.setProperty("--object-image-y96", `${Number(objectDraft31.imageY96 ?? 50)}%`);
        imageLayer.style.setProperty("--object-image-scale96", String(Number(objectDraft31.imageScale96 || 1)));
      } else {
        imageLayer.style.removeProperty("--object-image");
      }
    }
    overlay.querySelector("#objectImageResizeHandle96")?.toggleAttribute("hidden", !objectDraft31.image || objectDetailMode89);
    if (baseShape) baseShape.className = `object-base-shape-92 shape-${shape}`;
    if (detailStack) detailStack.innerHTML = objectDetailMarkup89();
    if (childGrid) childGrid.innerHTML = objectChildMarkup93();

    overlay.querySelectorAll("[data-object-shape31]").forEach(button => {
      button.classList.toggle("is-selected", button.dataset.objectShape31 === shape);
    });

    overlay.querySelector("#objectRemoveImage92")?.toggleAttribute("hidden", !objectDraft31.image);

    const layers = objectDraft31.detailLayers || [];
    overlay.querySelector("#objectDoneDetail93")?.toggleAttribute("hidden", !objectDetailMode89);
    overlay.querySelector("#objectLayerUp89")?.toggleAttribute("hidden", !objectDetailMode89 || layers.length < 2);
    overlay.querySelector("#objectLayerDown89")?.toggleAttribute("hidden", !objectDetailMode89 || layers.length < 2);
    const deleteButton93 = overlay.querySelector("#objectDeleteActive93");
    if (deleteButton93) deleteButton93.disabled = !(objectDetailMode89 && layers.length) && !objectDraft31.activeChildId93;

    const hint = overlay.querySelector("#objectConfirmHint31");
    if (hint) {
      hint.textContent = objectDetailMode89
        ? (layers.length ? `Layer ${Number(objectDraft31.activeDetailIndex || 0) + 1} of ${layers.length}` : "Press + to add a detail layer.")
        : (objectDraft31.editorMode92 === "create"
            ? "Tap the title for State + Object. Tap the object to choose Shape or Image."
            : "Tap the title or object to edit. Swipe the glow to save.");
    }

    if (animateObject) {
      preview.classList.remove("is-morphing-92");
      void preview.offsetWidth;
      preview.classList.add("is-morphing-92");
      setTimeout(() => preview.classList.remove("is-morphing-92"), 720);
    }

    updateObjectModeLabel31();
    bindObjectDetailDrag89();
    bindObjectChildDrag93();
    bindBaseImageTransform96();
  }

  function confirmObjectSetup31() {
    if (!objectReady31()) {
      const screen = objectOverlay31().querySelector("#objectCreatorScreen31");
      screen?.classList.add("needs-attention");
      setTimeout(() => screen?.classList.remove("needs-attention"), 520);
      objectOverlay31().querySelector("#objectCombinedTitle92")?.click();
      return;
    }
    objectSetupConfirmed31 = true;
    updateObjectCreatorUI31(true);
  }

  function addObjectDetail89(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      objectDraft31.detailLayers ||= [];
      objectDraft31.detailLayers.push({
        id: `overlay_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        name: file.name?.replace(/\.[^.]+$/, "") || "Detail",
        image: String(reader.result || ""),
        x: 50,
        y: 50,
        scale: 1,
        rotation: 0,
        layer: objectDraft31.detailLayers.length + 1
      });
      objectDraft31.activeDetailIndex = objectDraft31.detailLayers.length - 1;
      objectDetailMode89 = true;
      objectMenuOpen89 = false;
      objectOverlay31().querySelector("#objectContextMenu89")?.setAttribute("hidden", "");
      updateObjectCreatorUI31(true, { preserveEditable: true });
    };
    reader.readAsDataURL(file);
  }

  function cycleObjectDetail89(delta) {
    const layers = objectDraft31?.detailLayers || [];
    if (!layers.length) return;
    objectDraft31.activeDetailIndex =
      (Number(objectDraft31.activeDetailIndex || 0) + delta + layers.length) % layers.length;
    updateObjectCreatorUI31(false, { preserveEditable: true });
  }

  function bindObjectDetailDrag89() {
    const overlay = objectOverlay31();
    const active = overlay.querySelector(".object-detail-layer-89.is-active");
    const preview = overlay.querySelector("#objectPreviewBlock31");
    if (!active || !preview || !objectDetailMode89) return;

    const layer = objectDraft31.detailLayers?.[Number(objectDraft31.activeDetailIndex || 0)];
    if (!layer) return;

    const resizeHandle = active.querySelector(".detail-resize-handle-96");

    active.onpointerdown = event => {
      if (event.target.closest(".detail-resize-handle-96")) return;
      event.preventDefault();
      event.stopPropagation();
      const rect = preview.getBoundingClientRect();
      objectDetailDrag89 = {
        pointerId: event.pointerId,
        layer,
        rect,
        startX: event.clientX,
        startY: event.clientY,
        x: Number(layer.x ?? 50),
        y: Number(layer.y ?? 50)
      };
      active.setPointerCapture?.(event.pointerId);
      active.classList.add("is-transforming-96");
    };

    active.onpointermove = event => {
      const drag = objectDetailDrag89;
      if (!drag || event.pointerId !== drag.pointerId) return;
      drag.layer.x = Math.max(-50, Math.min(150, drag.x + ((event.clientX - drag.startX) / drag.rect.width) * 100));
      drag.layer.y = Math.max(-50, Math.min(150, drag.y + ((event.clientY - drag.startY) / drag.rect.height) * 100));
      active.style.left = `${drag.layer.x}%`;
      active.style.top = `${drag.layer.y}%`;
    };

    active.onpointerup = active.onpointercancel = () => {
      objectDetailDrag89 = null;
      active.classList.remove("is-transforming-96");
    };

    if (resizeHandle) {
      resizeHandle.onpointerdown = event => {
        event.preventDefault();
        event.stopPropagation();
        const rect = preview.getBoundingClientRect();
        const centerX = rect.left + (Number(layer.x ?? 50) / 100) * rect.width;
        const centerY = rect.top + (Number(layer.y ?? 50) / 100) * rect.height;
        const startDistance = Math.max(10, Math.hypot(event.clientX - centerX, event.clientY - centerY));
        const startScale = Number(layer.scale || 1);
        resizeHandle.setPointerCapture?.(event.pointerId);
        resizeHandle.classList.add("is-resizing-96");

        resizeHandle.onpointermove = move => {
          if (move.pointerId !== event.pointerId) return;
          const distance = Math.max(10, Math.hypot(move.clientX - centerX, move.clientY - centerY));
          layer.scale = Math.max(.12, Math.min(8, startScale * (distance / startDistance)));
          active.style.setProperty("--detail-scale89", String(layer.scale));
        };

        const finish = () => {
          resizeHandle.classList.remove("is-resizing-96");
          resizeHandle.onpointermove = resizeHandle.onpointerup = resizeHandle.onpointercancel = null;
        };
        resizeHandle.onpointerup = finish;
        resizeHandle.onpointercancel = finish;
      };
    }

    active.ondblclick = event => {
      event.preventDefault();
      event.stopPropagation();
      layer.x = 50;
      layer.y = 50;
      layer.scale = 1;
      updateObjectCreatorUI31(true, { preserveTitleInputs:true });
    };
  }

  function bindObjectChildDrag93() {
    const overlay = objectOverlay31();
    const preview = overlay.querySelector("#objectPreviewBlock31");
    if (!preview) return;

    overlay.querySelectorAll("[data-child-live93]").forEach(node => {
      node.onpointerdown = event => {
        event.preventDefault();
        event.stopPropagation();

        const childId = node.dataset.childLive93;
        const placement = objectDraft31.childPlacements93?.find(place => place.childId === childId);
        if (!placement) return;

        objectDraft31.activeChildId93 = childId;
        overlay.querySelectorAll("[data-child-live93]").forEach(childNode => {
          childNode.classList.toggle("is-active", childNode === node);
        });
        const deleteButton = overlay.querySelector("#objectDeleteActive93");
        if (deleteButton) deleteButton.disabled = false;

        const rect = preview.getBoundingClientRect();
        const drag = {
          pointerId: event.pointerId,
          placement,
          rect
        };

        node.setPointerCapture?.(event.pointerId);
        node.classList.add("is-dragging-94");

        node.onpointermove = moveEvent => {
          if (moveEvent.pointerId !== drag.pointerId) return;
          moveEvent.preventDefault();

          placement.x = Math.max(0, Math.min(100, ((moveEvent.clientX - rect.left) / rect.width) * 100));
          placement.y = Math.max(0, Math.min(100, ((moveEvent.clientY - rect.top) / rect.height) * 100));

          node.style.left = `${placement.x}%`;
          node.style.top = `${placement.y}%`;
        };

        const finish = finishEvent => {
          if (finishEvent?.pointerId !== undefined && finishEvent.pointerId !== drag.pointerId) return;
          node.classList.remove("is-dragging-94");
          node.onpointermove = null;
          node.onpointerup = null;
          node.onpointercancel = null;
          updateObjectCreatorUI31(false, { preserveTitleInputs: true });
        };

        node.onpointerup = finish;
        node.onpointercancel = finish;
      };

      node.onclick = event => {
        event.preventDefault();
        event.stopPropagation();
        objectDraft31.activeChildId93 = node.dataset.childLive93;
        overlay.querySelectorAll("[data-child-live93]").forEach(childNode => {
          childNode.classList.toggle("is-active", childNode === node);
        });
        const deleteButton = overlay.querySelector("#objectDeleteActive93");
        if (deleteButton) deleteButton.disabled = false;
      };
    });
  }

  function bindBaseImageTransform96() {
    const overlay = objectOverlay31();
    const preview = overlay.querySelector("#objectPreviewBlock31");
    const image = overlay.querySelector("#objectImageLayer31");
    const handle = overlay.querySelector("#objectImageResizeHandle96");
    if (!preview || !image || !objectDraft31?.image || objectDetailMode89) return;

    image.onpointerdown = event => {
      if (event.target === handle) return;
      event.preventDefault();
      event.stopPropagation();
      const rect = preview.getBoundingClientRect();
      const startX = event.clientX;
      const startY = event.clientY;
      const x = Number(objectDraft31.imageX96 ?? 50);
      const y = Number(objectDraft31.imageY96 ?? 50);
      image.setPointerCapture?.(event.pointerId);
      image.classList.add("is-transforming-96");

      image.onpointermove = move => {
        if (move.pointerId !== event.pointerId) return;
        objectDraft31.imageX96 = Math.max(-50, Math.min(150, x + ((move.clientX - startX) / rect.width) * 100));
        objectDraft31.imageY96 = Math.max(-50, Math.min(150, y + ((move.clientY - startY) / rect.height) * 100));
        image.style.setProperty("--object-image-x96", `${objectDraft31.imageX96}%`);
        image.style.setProperty("--object-image-y96", `${objectDraft31.imageY96}%`);
      };

      const finish = () => {
        image.classList.remove("is-transforming-96");
        image.onpointermove = image.onpointerup = image.onpointercancel = null;
      };
      image.onpointerup = finish;
      image.onpointercancel = finish;
    };

    handle.onpointerdown = event => {
      event.preventDefault();
      event.stopPropagation();
      const rect = preview.getBoundingClientRect();
      const centerX = rect.left + (Number(objectDraft31.imageX96 ?? 50) / 100) * rect.width;
      const centerY = rect.top + (Number(objectDraft31.imageY96 ?? 50) / 100) * rect.height;
      const startDistance = Math.max(10, Math.hypot(event.clientX - centerX, event.clientY - centerY));
      const startScale = Number(objectDraft31.imageScale96 || 1);
      handle.setPointerCapture?.(event.pointerId);
      handle.classList.add("is-resizing-96");

      handle.onpointermove = move => {
        if (move.pointerId !== event.pointerId) return;
        const distance = Math.max(10, Math.hypot(move.clientX - centerX, move.clientY - centerY));
        objectDraft31.imageScale96 = Math.max(.15, Math.min(6, startScale * (distance / startDistance)));
        image.style.setProperty("--object-image-scale96", String(objectDraft31.imageScale96));
      };

      const finish = () => {
        handle.classList.remove("is-resizing-96");
        handle.onpointermove = handle.onpointerup = handle.onpointercancel = null;
      };
      handle.onpointerup = finish;
      handle.onpointercancel = finish;
    };

    image.ondblclick = event => {
      event.preventDefault();
      event.stopPropagation();
      objectDraft31.imageX96 = 50;
      objectDraft31.imageY96 = 50;
      objectDraft31.imageScale96 = 1;
      updateObjectCreatorUI31(true, { preserveTitleInputs:true });
    };
  }

  function bindObjectCreator31(overlay) {
    overlay.querySelector("#objectExit31")?.addEventListener("click", () => saveObjectAndExit31(false));

    const titleButton = overlay.querySelector("#objectCombinedTitle92");
    const titleBuilder = overlay.querySelector("#objectTitleBuilder92");
    const stateInput = overlay.querySelector("#objectStateInput92");
    const nameInput = overlay.querySelector("#objectNameInput92");

    const commitTitle92 = () => {
      objectDraft31.state = (stateInput?.value || "").trim() || "normal";
      objectDraft31.name = (nameInput?.value || "").trim() || objectDraft31.name || "Object";
      objectSetupConfirmed31 = objectReady31();
      titleBuilder.hidden = true;
      titleButton.setAttribute("aria-expanded", "false");
      overlay.querySelector("#objectCreatorScreen31")?.classList.remove("is-title-editing-92");
      updateObjectCreatorUI31(true);
    };

    titleButton?.addEventListener("click", () => {
      const opening = titleBuilder.hidden;
      titleBuilder.hidden = !opening;
      titleButton.setAttribute("aria-expanded", String(opening));
      overlay.querySelector("#objectCreatorScreen31")?.classList.toggle("is-title-editing-92", opening);
      if (opening) {
        stateInput.value = String(objectDraft31.state || "").toLowerCase() === "normal" ? "" : objectDraft31.state || "";
        nameInput.value = objectDraft31.name || "";
        requestAnimationFrame(() => (stateInput.value ? stateInput : nameInput).focus());
      }
    });

    overlay.querySelector("#objectTitleDone92")?.addEventListener("click", commitTitle92);
    [stateInput, nameInput].forEach(input => input?.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        commitTitle92();
      }
    }));

    const preview = overlay.querySelector("#objectPreviewBlock31");
    preview?.addEventListener("pointerdown", armCreatePlacement95);
    preview?.addEventListener("click", () => {
      if (window.objectCreateDragConsumed95) {
        window.objectCreateDragConsumed95 = false;
        return;
      }
      const menu = overlay.querySelector("#objectBaseMenu92");
      const opening = menu.hidden;
      menu.hidden = !opening;
      overlay.querySelector("#objectAddMenu92").hidden = true;
      overlay.querySelector("#objectChildMenu89").hidden = true;
      preview.classList.toggle("is-base-open-92", opening);
    });

    overlay.querySelectorAll("[data-object-shape31]").forEach(button => {
      button.addEventListener("click", event => {
        event.stopPropagation();
        objectDraft31.shape = button.dataset.objectShape31;
        overlay.querySelector("#objectBaseMenu92").hidden = true;
        preview.classList.remove("is-base-open-92");
        updateObjectCreatorUI31(true);
      });
    });

    overlay.querySelector("#objectImageUpload31")?.addEventListener("change", event => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        objectDraft31.image = String(reader.result || "");
        objectDraft31.imageX96 = 50;
        objectDraft31.imageY96 = 50;
        objectDraft31.imageScale96 = 1;
        overlay.querySelector("#objectBaseMenu92").hidden = true;
        preview.classList.remove("is-base-open-92");
        updateObjectCreatorUI31(true);
      };
      reader.readAsDataURL(file);
    });

    overlay.querySelector("#objectRemoveImage92")?.addEventListener("click", event => {
      event.stopPropagation();
      objectDraft31.image = "";
      updateObjectCreatorUI31(true);
    });

    overlay.querySelector("#objectColorWheel95")?.addEventListener("click", event => {
      event.stopPropagation();
      const panel = overlay.querySelector("#objectColorPanel95");
      const opening = panel.hidden;
      panel.hidden = !opening;
      overlay.querySelector("#objectAddMenu92").hidden = true;
      overlay.querySelector("#objectBaseMenu92").hidden = true;
      overlay.querySelector("#objectChildMenu89").hidden = true;
      overlay.querySelector("#objectColorWheel95").classList.toggle("is-open-95", opening);
    });

    overlay.querySelector("#objectColorInput95")?.addEventListener("input", event => {
      objectDraft31.color95 = event.target.value;
      preview.classList.remove("color-wave-95");
      void preview.offsetWidth;
      preview.classList.add("color-wave-95");
      updateObjectCreatorUI31(false, { preserveTitleInputs:true });
    });

    overlay.querySelector("#objectTintStrength95")?.addEventListener("input", event => {
      objectDraft31.tintStrength95 = Number(event.target.value);
      const value = overlay.querySelector("#objectTintValue95");
      if (value) value.textContent = `${objectDraft31.tintStrength95}%`;
      preview.classList.add("tint-shimmer-95");
      clearTimeout(preview._tintTimer95);
      preview._tintTimer95 = setTimeout(() => preview.classList.remove("tint-shimmer-95"), 260);
      updateObjectCreatorUI31(false, { preserveTitleInputs:true });
    });

    overlay.querySelector("#objectColorReset95")?.addEventListener("click", () => {
      objectDraft31.color95 = "#dce9f7";
      objectDraft31.tintStrength95 = 0;
      const color = overlay.querySelector("#objectColorInput95");
      const range = overlay.querySelector("#objectTintStrength95");
      if (color) color.value = objectDraft31.color95;
      if (range) range.value = "0";
      overlay.querySelector("#objectTintValue95").textContent = "0%";
      preview.classList.add("color-reset-95");
      setTimeout(() => preview.classList.remove("color-reset-95"), 520);
      updateObjectCreatorUI31(false, { preserveTitleInputs:true });
    });

    overlay.querySelector("#objectPlus89")?.addEventListener("click", event => {
      event.stopPropagation();
      if (objectDetailMode89) {
        overlay.querySelector("#objectDetailUpload89")?.click();
        return;
      }
      const menu = overlay.querySelector("#objectAddMenu92");
      const opening = menu.hidden;
      menu.hidden = !opening;
      overlay.querySelector("#objectBaseMenu92").hidden = true;
      overlay.querySelector("#objectChildMenu89").hidden = true;
    });

    overlay.querySelector("#objectDetailUpload89")?.addEventListener("change", event => {
      addObjectDetail89(event.target.files?.[0]);
      event.target.value = "";
    });

    overlay.querySelectorAll("[data-object-option89]").forEach(button => {
      button.addEventListener("click", () => {
        const option = button.dataset.objectOption89;
        if (option === "detail") {
          objectDetailMode89 = true;
          overlay.querySelector("#objectAddMenu92").hidden = true;
          updateObjectCreatorUI31(false);
          if (!(objectDraft31.detailLayers || []).length) overlay.querySelector("#objectDetailUpload89")?.click();
        }
        if (option === "child") {
          overlay.querySelector("#objectChildMenu89").hidden = false;
          overlay.querySelector("#objectAddMenu92").hidden = true;
        }
      });
    });

    overlay.querySelectorAll("[data-object-child89]").forEach(button => {
      button.addEventListener("click", () => {
        const childId93 = button.dataset.objectChild89;
        objectDraft31.pendingChildIds ||= [];
        objectDraft31.childPlacements93 ||= [];
        if (!objectDraft31.pendingChildIds.includes(childId93)) objectDraft31.pendingChildIds.push(childId93);
        if (!objectDraft31.childPlacements93.some(place => place.childId === childId93)) {
          objectDraft31.childPlacements93.push({ childId: childId93, x: 50, y: 50 });
        }
        objectDraft31.activeChildId93 = childId93;
        overlay.querySelector("#objectChildMenu89").hidden = true;
        preview.classList.add("child-attached-92");
        updateObjectCreatorUI31(false, { preserveTitleInputs:true });
        setTimeout(() => preview.classList.remove("child-attached-92"), 650);
      });
    });

    overlay.querySelector("#objectLayerUp89")?.addEventListener("click", () => cycleObjectDetail89(-1));
    overlay.querySelector("#objectLayerDown89")?.addEventListener("click", () => cycleObjectDetail89(1));

    overlay.querySelector("#objectDoneDetail93")?.addEventListener("click", () => {
      objectDetailMode89 = false;
      objectDraft31.activeDetailIndex = Math.max(0, Number(objectDraft31.activeDetailIndex || 0));
      updateObjectCreatorUI31(false, { preserveTitleInputs:true });
    });

    overlay.querySelector("#objectDeleteActive93")?.addEventListener("click", () => {
      if (objectDraft31.activeChildId93) {
        const childId = objectDraft31.activeChildId93;
        objectDraft31.childPlacements93 = (objectDraft31.childPlacements93 || []).filter(place => place.childId !== childId);
        objectDraft31.pendingChildIds = (objectDraft31.pendingChildIds || []).filter(id => id !== childId);
        objectDraft31.activeChildId93 = null;
      } else if (objectDetailMode89 && (objectDraft31.detailLayers || []).length) {
        const index = Number(objectDraft31.activeDetailIndex || 0);
        objectDraft31.detailLayers.splice(index, 1);
        objectDraft31.activeDetailIndex = Math.max(0, Math.min(index, objectDraft31.detailLayers.length - 1));
        if (!objectDraft31.detailLayers.length) objectDetailMode89 = false;
      }
      updateObjectCreatorUI31(true, { preserveTitleInputs:true });
    });

    const glow = overlay.querySelector("#objectBottomGlow31");
    glow?.addEventListener("click", () => {
      if (!objectSetupConfirmed31) confirmObjectSetup31();
      else {
        overlay.querySelector("#objectCreatorScreen31")?.classList.add("is-confirming-92");
        setTimeout(() => saveObjectAndExit31(true), 620);
      }
    });
    glow?.addEventListener("pointerdown", event => {
      objectSwipe31 = { x: event.clientX, y: event.clientY };
      glow.setPointerCapture?.(event.pointerId);
      glow.classList.add("is-pulling");
    });
    glow?.addEventListener("pointermove", event => {
      if (!objectSwipe31) return;
      const dy = Math.max(0, objectSwipe31.y - event.clientY);
      const pull = Math.min(1, dy / 90);
      overlay.querySelector("#objectCreatorScreen31")?.style.setProperty("--object-pull92", pull.toFixed(3));
    });
    glow?.addEventListener("pointerup", event => {
      if (!objectSwipe31) return;
      const dy = objectSwipe31.y - event.clientY;
      objectSwipe31 = null;
      glow.classList.remove("is-pulling");
      overlay.querySelector("#objectCreatorScreen31")?.style.setProperty("--object-pull92", "0");
      if (dy > 30) {
        if (!objectSetupConfirmed31) confirmObjectSetup31();
        else {
          overlay.querySelector("#objectCreatorScreen31")?.classList.add("is-confirming-92");
          setTimeout(() => saveObjectAndExit31(true), 620);
        }
      }
    });
    glow?.addEventListener("pointercancel", () => {
      objectSwipe31 = null;
      glow.classList.remove("is-pulling");
      overlay.querySelector("#objectCreatorScreen31")?.style.setProperty("--object-pull92", "0");
    });
  }

    function saveObjectAndExit31(finalize = true) {
    if (!objectDraft31) return closeObjectCreator31();
    const editable = objectOverlay31().querySelector("#objectNameEditable31");
    if (editable) objectDraft31.name = cleanEditableObjectName31(editable);
    if (finalize && (!objectReady31() || !objectSetupConfirmed31)) return;
    const env = activeEnvironment();
    let item = null;
    if (objectDraft31.envItemId) item = env.items.find(x => x.id === objectDraft31.envItemId);
    if (!item && finalize) {
      let point = pendingEnvPoint || { x: 50, y: 50 };
      if (snapEnabled) point = snapPoint(point);
      item = {
        id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        type: "object",
        name: objectDraft31.name || "Object",
        x: point.x,
        y: point.y,
        object: clone31(objectDraft31)
      };
      env.items.push(item);
      selectedEnvItemId = item.id;
    } else if (item) {
      item.type = "object";
      item.name = objectDraft31.name || "Object";
      item.object = clone31(objectDraft31);
    }
    if (item) {
      ensureVisualBlock78(item);
      item.visualBlock.customImage = objectDraft31.image || "";
      item.visualBlock.state = objectDraft31.state || "";
      item.visualBlock.color95 = objectDraft31.color95 || "#dce9f7";
      item.visualBlock.tintStrength95 = Number(objectDraft31.tintStrength95 || 0);
      item.visualBlock.imageX96 = Number(objectDraft31.imageX96 ?? 50);
      item.visualBlock.imageY96 = Number(objectDraft31.imageY96 ?? 50);
      item.visualBlock.imageScale96 = Number(objectDraft31.imageScale96 || 1);
      item.object.imageX96 = item.visualBlock.imageX96;
      item.object.imageY96 = item.visualBlock.imageY96;
      item.object.imageScale96 = item.visualBlock.imageScale96;
      item.object.color95 = item.visualBlock.color95;
      item.object.tintStrength95 = item.visualBlock.tintStrength95;
      item.visualBlock.overlays = clone31(objectDraft31.detailLayers || []);
      item.visualBlock.defaultVisual = {
        kind: "object-shape",
        shape: objectDraft31.shape || "square",
        label: item.name || "Object"
      };
    }
    if (finalize) {
      (objectDraft31.pendingChildIds || []).forEach(childId => {
        if (item?.id && typeof attachVisualChild80 === "function") attachVisualChild80(item.id, childId);
      });
      (objectDraft31.childPlacements93 || []).forEach(place => {
        const child = env.items.find(candidate => candidate.id === place.childId);
        if (!child || !item?.id) return;
        const childVisual = ensureVisualBlock78(child);
        childVisual.parentBlockId = item.id;
        childVisual.offsetX = Number(place.x ?? 50) - 50;
        childVisual.offsetY = Number(place.y ?? 50) - 50;
        const parentVisual = ensureVisualBlock78(item);
        if (!parentVisual.children.includes(child.id)) parentVisual.children.push(child.id);
      });
      touchProject();
      renderEnvironment();
    }
    closeObjectCreator31();
  }

  // MOBILE TEST 58 SAFETY — delegated object prompt opener for the active Add to Environment prompt.
  document.addEventListener("click", e => {
    const btn = e.target.closest?.("#chooseObjectPrompt31");
    if (!btn || btn.classList.contains("is-disabled")) return;
    if (objectOverlay31().classList.contains("is-open")) return;
    e.preventDefault();
    e.stopPropagation();
    startObjectCreator31();
  });


  /* MOBILE TEST 63 — Environment mini prompts for people + objects, inside active 31 system */
  let envMiniPrompt31 = null;
  let envMiniSwipe31 = null;
  let envDragJustFinished31 = false;

  function envMiniOverlay31() { return ensureOverlay31("envMiniOverlay31", "env-mini-overlay-31"); }

  function objectScaleValue63(scale) {
    return ({ small: 0.82, medium: 1, large: 1.22 })[scale] || 1;
  }

  function ensureObjectData63(item) {
    item.object ||= {};
    item.object.shape ||= "square";
    item.object.scale ||= "medium";
    if (item.object.state === undefined) item.object.state = "";
    item.object.name ||= item.name || "Object";
    ensureVisualBlock78(item);
    if (item.object.image && !item.visualBlock.customImage) item.visualBlock.customImage = item.object.image;
    if (item.visualBlock.customImage && !item.object.image) item.object.image = item.visualBlock.customImage;
    item.visualBlock.state = item.object.state || "";
    item.visualBlock.defaultVisual = {
      kind: "object-shape",
      shape: item.object.shape || "square",
      label: item.name || item.object.name || "Object"
    };
    return item.object;
  }

  function getEnvItem63(itemId) {
    return activeEnvironment().items.find(item => item.id === itemId) || null;
  }

  function closeEnvMiniPrompt63() {
    envMiniPrompt31 = null;
    const overlay = envMiniOverlay31();
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = "";
    if (!document.querySelector(".identity-overlay-31.is-open, .character-builder-overlay-31.is-open, .object-creator-overlay-31.is-open, .stage-overlay.is-open, .slot-overlay.is-open, .options-overlay.is-open")) {
      els.appShell?.classList.remove("modal-open");
    }
  }

  function deleteEnvItem63(itemId) {
    const env = activeEnvironment();
    env.items = env.items.filter(item => item.id !== itemId);
    if (selectedEnvItemId === itemId) selectedEnvItemId = null;
    if (activePersonId === itemId) activePersonId = null;
    touchProject();
    closeEnvMiniPrompt63();
    renderEnvironment();
  }

  function miniAnchorStyle63(sourceEl) {
    const rect = sourceEl?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    return { x, y };
  }

  function openEnvMiniPrompt63(itemId, sourceEl = null) {
    const item = getEnvItem63(itemId);
    if (!item || !["person", "object"].includes(item.type)) return;
    selectedEnvItemId = item.id;
    if (item.type === "object") {
      closeEnvMiniPrompt63();
      startObjectCreator31(item, sourceEl);
      return;
    }
    if (item.type === "person") {
      closeEnvMiniPrompt63();
      activePersonId = item.id;
      personDraft = null;
      builderMode31 = "main";
      openCharacterBuilder31();
      return;
    }
    envMiniPrompt31 = { itemId: item.id, type: item.type };
    const anchor = miniAnchorStyle63(sourceEl);
    const overlay = envMiniOverlay31();

    overlay.innerHTML = `<div class="env-mini-backdrop-63" id="envMiniBackdrop63"></div>
      <section class="env-mini-card-63 ${item.type === "person" ? "is-person" : "is-object"}" id="envMiniCard63" style="left:${anchor.x}px;top:${anchor.y}px;">
        ${item.type === "person" ? renderPersonMiniPrompt63(item) : renderObjectMiniPrompt63(item)}
      </section>`;
    overlay.querySelector("#envMiniBackdrop63")?.addEventListener("click", closeEnvMiniPrompt63);
    if (item.type === "person") bindPersonMiniPrompt63(item, overlay);
    else bindObjectMiniPrompt63(item, overlay);
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    els.appShell?.classList.add("modal-open");
  }

  function renderPersonMiniPrompt63(item) {
    const person = ensurePersonData(item);
    ensureVisualBlock78(item);
    return `<div class="env-mini-main-63">
        <button class="env-mini-pill-63 name" id="miniPersonName63" type="button">${escapeHTML(person.name || item.name || "Person")}</button>
        <button class="env-mini-pill-63 role" id="miniPersonRole63" type="button">${escapeHTML(person.role || "role")}</button>
        <button class="env-mini-action-63" id="miniPersonMotion63" type="button">Motion · ${escapeHTML(person.motion || "still")}</button>
        <button class="env-mini-action-63 visual-open-editor-81" id="miniPersonVisual81" type="button">Visual Editor</button>
        <button class="env-mini-action-63 visual-details-action-79" id="miniPersonDetails79" type="button">Details · ${item.visualBlock?.overlays?.length || 0}</button>
        <button class="env-mini-action-63 visual-children-action-80" id="miniPersonChildren80" type="button">Children · ${item.visualBlock?.children?.length || 0}</button>
        <label class="env-mini-action-63 visual-image-action-78" id="miniPersonImageLabel78" for="miniPersonImage78">${item.visualBlock?.customImage ? "Replace Image" : "Upload Image"}</label>
        <input id="miniPersonImage78" type="file" accept="image/*" hidden />
        ${item.visualBlock?.customImage ? '<button class="env-mini-action-63 visual-remove-action-78" id="miniPersonRemoveImage78" type="button">Remove Image</button>' : ''}
        <button class="env-mini-delete-63" id="miniPersonDelete63" type="button">Delete</button>
      </div>
      <div class="env-mini-fade-63">
        <div class="env-mini-glow-63 mini-glow-zone-77" id="miniPersonGlow63" role="button" tabindex="0" aria-label="Swipe up"><span>Swipe up</span></div>
      </div>`;
  }

  function objectDisplayTitle90(item, obj) {
    const name = String(item.name || obj.name || "Object").trim() || "Object";
    const state = String(obj.state || "").trim();
    return !state || state.toLowerCase() === "normal" ? name : `${state} ${name}`;
  }

  function renderObjectMiniPrompt63(item) {
    const obj = ensureObjectData63(item);
    const visual = ensureVisualBlock78(item);
    const title = objectDisplayTitle90(item, obj);

    const focusedObject = visual.customImage
      ? `<span class="object-focus-image-90" style="background-image:url('${String(visual.customImage).replace(/'/g, "%27")}')"></span>`
      : `<span class="object-focus-shape-90 shape-${escapeAttr(obj.shape || "square")}"><span>${escapeHTML(item.name || obj.name || "Object")}</span></span>`;

    return `<div class="object-focus-scene-90">
      <button class="object-combined-title-90" id="objectCombinedTitle90" type="button" aria-expanded="false">
        ${escapeHTML(title)}
      </button>

      <div class="object-title-editor-90" id="objectTitleEditor90" hidden>
        <label>
          <span>State</span>
          <input id="objectStateInput90" type="text" value="${escapeAttr((obj.state || "").toLowerCase() === "normal" ? "" : obj.state || "")}" placeholder="broken, dirty, open..." />
        </label>
        <span class="object-title-joiner-90">+</span>
        <label>
          <span>Object</span>
          <input id="objectNameInput90" type="text" value="${escapeAttr(item.name || obj.name || "Object")}" placeholder="table" />
        </label>
        <button id="objectTitleDone90" type="button">Done</button>
      </div>

      <div class="object-focus-visual-90" id="objectFocusVisual90">
        ${focusedObject}
        ${renderVisualOverlays79(visual)}
      </div>


      <div class="object-focus-glow-90" id="miniObjectGlow63" role="button" tabindex="0" aria-label="Swipe up to edit object">
        <span class="object-focus-glow-pool-90"></span>
        <i></i><i></i><i></i><i></i>
      </div>
    </div>`;
  }

  function bindPersonMiniPrompt63(item, overlay) {
    const person = ensurePersonData(item);
    const motions = ["still", "walk", "run", "sit", "point", "react", "enter"];
    overlay.querySelector("#miniPersonName63")?.addEventListener("click", () => {
      const next = prompt("Person name?", person.name || item.name || "");
      if (next === null) return;
      person.name = next.trim() || person.name;
      item.name = person.name || person.role || item.name;
      touchProject();
      renderEnvironmentItems();
      openEnvMiniPrompt63(item.id, els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`));
    });
    overlay.querySelector("#miniPersonRole63")?.addEventListener("click", () => {
      const next = prompt("Person role?", person.role || "");
      if (next === null) return;
      person.role = next.trim() || person.role;
      item.name = person.name || person.role || item.name;
      touchProject();
      renderEnvironmentItems();
      openEnvMiniPrompt63(item.id, els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`));
    });
    overlay.querySelector("#miniPersonMotion63")?.addEventListener("click", () => {
      const current = motions.indexOf(person.motion || "still");
      person.motion = motions[(current + 1 + motions.length) % motions.length];
      touchProject();
      openEnvMiniPrompt63(item.id, els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`));
    });
    overlay.querySelector("#miniPersonVisual81")?.addEventListener("click", () => openVisualBlockEditor81(item.id));
    overlay.querySelector("#miniPersonDetails79")?.addEventListener("click", () => openVisualOverlayEditor79(item.id));
    overlay.querySelector("#miniPersonChildren80")?.addEventListener("click", () => openVisualAttachmentEditor80(item.id));
    overlay.querySelector("#miniPersonImage78")?.addEventListener("change", e => {
      const file = e.target.files?.[0];
      if (!file) return;
      readVisualImage78(file, dataUrl => {
        setVisualImage78(item, dataUrl);
        touchProject();
        renderEnvironmentItems();
        openEnvMiniPrompt63(item.id, els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`));
      });
    });
    overlay.querySelector("#miniPersonRemoveImage78")?.addEventListener("click", () => {
      setVisualImage78(item, "");
      touchProject();
      renderEnvironmentItems();
      openEnvMiniPrompt63(item.id, els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`));
    });
    overlay.querySelector("#miniPersonDelete63")?.addEventListener("click", () => deleteEnvItem63(item.id));
    bindMiniGlowSwipe63(overlay.querySelector("#miniPersonGlow63"), () => {
      activePersonId = item.id;
      personDraft = null;
      closeEnvMiniPrompt63();
      flashToBuilder31();
    });
  }

  function bindObjectMiniPrompt63(item, overlay) {
    const obj = ensureObjectData63(item);
    const titleButton = overlay.querySelector("#objectCombinedTitle90");
    const editor = overlay.querySelector("#objectTitleEditor90");
    const stateInput = overlay.querySelector("#objectStateInput90");
    const nameInput = overlay.querySelector("#objectNameInput90");

    const updateCombinedTitle90 = () => {
      item.name = (nameInput?.value || item.name || obj.name || "Object").trim() || "Object";
      obj.name = item.name;
      obj.state = (stateInput?.value || "").trim() || "normal";
      titleButton.textContent = objectDisplayTitle90(item, obj);
      ensureVisualBlock78(item).state = obj.state;
      touchProject();
      renderEnvironmentItems();
    };

    titleButton?.addEventListener("click", event => {
      event.stopPropagation();
      const opening = editor.hidden;
      editor.hidden = !opening;
      titleButton.setAttribute("aria-expanded", String(opening));
      overlay.querySelector("#envMiniCard63")?.classList.toggle("is-title-editing-90", opening);
      if (opening) {
        requestAnimationFrame(() => {
          (stateInput?.value ? stateInput : nameInput)?.focus();
          (stateInput?.value ? stateInput : nameInput)?.select?.();
        });
      }
    });

    overlay.querySelector("#objectTitleDone90")?.addEventListener("click", event => {
      event.stopPropagation();
      updateCombinedTitle90();
      editor.hidden = true;
      titleButton.setAttribute("aria-expanded", "false");
      overlay.querySelector("#envMiniCard63")?.classList.remove("is-title-editing-90");
    });

    [stateInput, nameInput].forEach(input => {
      input?.addEventListener("keydown", event => {
        if (event.key === "Enter") {
          event.preventDefault();
          updateCombinedTitle90();
          editor.hidden = true;
          titleButton.setAttribute("aria-expanded", "false");
          overlay.querySelector("#envMiniCard63")?.classList.remove("is-title-editing-90");
        }
      });
    });


    bindMiniGlowSwipe63(overlay.querySelector("#miniObjectGlow63"), () => {
      updateCombinedTitle90();
      closeEnvMiniPrompt63();
      startObjectCreator31(item);
    });
  }

  function bindMiniGlowSwipe63(glow, onLaunch) {
    if (!glow) return;
    const fade = glow.closest(".env-mini-fade-63") || glow;
    const card = glow.closest(".env-mini-card-63");
    let start = null;
    let launched = false;
    let pull = 0;

    const setPull = value => {
      pull = Math.max(0, Math.min(1, value));
      glow.style.setProperty("--mini-pull-77", pull.toFixed(3));
      fade.style.setProperty("--mini-pull-77", pull.toFixed(3));
      card?.style.setProperty("--mini-pull-77", pull.toFixed(3));
    };

    const reset = () => {
      start = null;
      setPull(0);
      glow.classList.remove("is-pulling");
      fade.classList.remove("is-pulling");
      card?.classList.remove("is-glow-pulling-77");
    };

    const trigger = () => {
      if (launched) return;
      launched = true;
      setPull(1);
      glow.classList.add("is-flooding", "is-launching-77");
      fade.classList.add("is-launching-77");
      card?.classList.add("is-glow-launching-77");
      setTimeout(() => {
        glow.classList.remove("is-flooding", "is-launching-77");
        fade.classList.remove("is-launching-77");
        card?.classList.remove("is-glow-launching-77", "is-glow-pulling-77");
        launched = false;
        setPull(0);
        onLaunch?.();
      }, 310);
    };

    const pointerStart = e => {
      if (launched) return;
      e.preventDefault();
      e.stopPropagation();
      start = { x: e.clientX, y: e.clientY };
      glow.classList.add("is-pulling");
      fade.classList.add("is-pulling");
      card?.classList.add("is-glow-pulling-77");
      fade.setPointerCapture?.(e.pointerId);
      glow.setPointerCapture?.(e.pointerId);
      setPull(.08);
    };

    const pointerMove = e => {
      if (!start || launched) return;
      const dy = start.y - e.clientY;
      setPull(dy / 78);
    };

    const pointerEnd = e => {
      if (!start || launched) return;
      e.preventDefault();
      e.stopPropagation();
      const dy = start.y - e.clientY;
      const dx = Math.abs(e.clientX - start.x);
      const shouldLaunch = dy > 22 && dy > dx * .55;
      reset();
      if (shouldLaunch) trigger();
      else {
        card?.classList.add("is-glow-snapback-77");
        setTimeout(() => card?.classList.remove("is-glow-snapback-77"), 260);
      }
    };

    [fade, glow].forEach(zone => {
      zone.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        trigger();
      });
      zone.addEventListener("pointerdown", pointerStart);
      zone.addEventListener("pointermove", pointerMove);
      zone.addEventListener("pointerup", pointerEnd);
      zone.addEventListener("pointercancel", e => {
        e.preventDefault?.();
        e.stopPropagation?.();
        reset();
      });
      zone.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowUp") {
          e.preventDefault();
          e.stopPropagation();
          trigger();
        }
      });
    });
  }

  const renderEnvironmentItemsBeforeMini63 = renderEnvironmentItems;
  renderEnvironmentItems = function() {
    const env = activeEnvironment();
    const existing = [...els.environmentGrid.querySelectorAll(".env-item")];
    existing.forEach(el => el.remove());
    env.items.forEach(item => {
      if (item.type === "object") ensureObjectData63(item);
      if (item.type === "person") ensurePersonData(item);
      const visual = ensureVisualBlock78(item);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `env-item ${item.type || "object"} ${item.type === "object" && item.object?.shape ? `shape-${item.object.shape}` : ""} visual-block-78 ${visual.customImage ? "has-custom-image-78" : "uses-default-visual-78"}`;
      btn.dataset.itemId = item.id;
      btn.dataset.kindIcon = envIcon(item.type);
      const visualPosition80 = visualBlockPosition80(item, env);
      btn.style.left = `${visualPosition80.x}%`;
      btn.style.top = `${visualPosition80.y}%`;
      if (visual.parentBlockId) btn.classList.add("is-attached-child-80");
      btn.style.setProperty("--visual-layer-78", String(visual.layer || 0));
      btn.style.setProperty("--object-color95", visual.color95 || item.object?.color95 || "#dce9f7");
      btn.style.setProperty("--object-tint95", String(Math.max(0, Math.min(100, Number(visual.tintStrength95 ?? item.object?.tintStrength95 ?? 0))) / 100));
      btn.style.zIndex = String(20 + Number(visual.layer || 0));
      btn.style.width = `${Number(visual.widthPct || (item.type === "person" ? 8 : 10))}%`;
      btn.style.height = `${Number(visual.heightPct || (item.type === "person" ? 13 : 8))}%`;
      btn.style.minWidth = "28px";
      btn.style.minHeight = "28px";
      if (item.type === "object") btn.style.setProperty("--env-item-scale63", String(objectScaleValue63(item.object?.scale || "medium")));
      if (visual.customImage) {
        btn.style.setProperty("--visual-image-78", `url("${visual.customImage.replace(/"/g, "%22")}")`);
        btn.style.setProperty("--object-image-x96", `${Number(visual.imageX96 ?? item.object?.imageX96 ?? 50)}%`);
        btn.style.setProperty("--object-image-y96", `${Number(visual.imageY96 ?? item.object?.imageY96 ?? 50)}%`);
        btn.style.setProperty("--object-image-scale96", String(Number(visual.imageScale96 ?? item.object?.imageScale96 ?? 1)));
        btn.innerHTML = `<span class="visual-image-78" aria-hidden="true"></span>${renderVisualOverlays79(visual)}${item.type === "object" ? `<span class="visual-label-78">${escapeHTML(item.name || item.type)}</span>` : ""}${renderResizeHandles86()}`;
      } else if (item.type === "person") {
        btn.innerHTML = `<span class="visual-person-default-86" aria-hidden="true"><span class="person-head-top-86"></span></span>${renderVisualOverlays79(visual)}${renderResizeHandles86()}`;
      } else {
        btn.innerHTML = `<span class="visual-default-object-78 environment-base-shape-93 shape-${escapeAttr(item.object?.shape || visual.defaultVisual?.shape || "square")}" aria-hidden="true"></span>${renderVisualOverlays79(visual)}<span class="visual-label-78">${escapeHTML(item.name || "Object")}</span>${renderResizeHandles86()}`;
      }
      btn.classList.toggle("is-selected", item.id === selectedEnvItemId);
      btn.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        if (envDragJustFinished31) return;
        if (!["person", "object"].includes(item.type)) {
          selectedEnvItemId = item.id;
          renderEnvironmentItemsBeforeMini63();
          return;
        }
        selectedEnvItemId = item.id;
        els.environmentGrid.querySelectorAll(".env-item.is-selected").forEach(node => node.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        openEnvMiniPrompt63(item.id, btn);
      });
      btn.addEventListener("dblclick", e => {
        e.preventDefault();
        e.stopPropagation();
        if (!["person", "object"].includes(item.type)) openEnvPrompt("edit", item.id);
      });
      btn.addEventListener("pointerdown", e => {
        if (e.target.closest("[data-resize-handle86]")) return;
        closeEnvMiniPrompt63();
        if (item.type === "object") startEnvironmentObjectDrag95(e, item.id, btn);
        else startEnvItemDrag(e, item.id);
      });
      bindResizeHandles86(btn, item);
      els.environmentGrid.appendChild(btn);
    });
    els.gridHint.textContent = env.items.length ? "Tap item to open controls. Drag to move. Hold empty grid to add." : "Hold empty grid to add. Drag items to stage them.";
  };

  const endGridPointerBeforeMini63 = endGridPointer;
  endGridPointer = function(e) {
    if (envDrag) {
      const moved = envDrag.moved;
      endGridPointerBeforeMini63(e);
      if (moved) {
        envDragJustFinished31 = true;
        setTimeout(() => { envDragJustFinished31 = false; }, 260);
      }
      return;
    }
    endGridPointerBeforeMini63(e);
  };

  const startGridPointerBeforeMini63 = startGridPointer;
  startGridPointer = function(e) {
    closeEnvMiniPrompt63();
    startGridPointerBeforeMini63(e);
  };

  const deleteSelectedEnvItemBeforeMini63 = deleteSelectedEnvItem;
  deleteSelectedEnvItem = function() {
    closeEnvMiniPrompt63();
    deleteSelectedEnvItemBeforeMini63();
  };

  const renderEnvironmentBeforeMini63 = renderEnvironment;
  renderEnvironment = function() {
    renderEnvironmentBeforeMini63();
    if (envMiniPrompt31?.itemId) {
      const item = getEnvItem63(envMiniPrompt31.itemId);
      const anchor = item ? els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`) : null;
      if (item && anchor) openEnvMiniPrompt63(item.id, anchor);
      else closeEnvMiniPrompt63();
    }
  };


  savePersonQuick = placePerson31;
})();


/* MOBILE TEST 78 — Visualization System Pass 1
   Shared block foundation + custom base images.
   Character blocks intentionally have NO default image in this pass.
*/
function ensureVisualBlock78(item) {
  if (!item) return null;
  item.visualBlock ||= {};
  const visual = item.visualBlock;

  visual.version = 1;
  visual.type ||= item.type || "object";
  visual.name ||= item.name || item.type || "Block";
  if (!Array.isArray(visual.overlays)) visual.overlays = [];
  if (!Array.isArray(visual.children)) visual.children = [];
  if (visual.customImage === undefined) visual.customImage = "";
  if (visual.imageFit === undefined) visual.imageFit = "contain";
  if (visual.rotation === undefined) visual.rotation = 0;
  if (visual.layer === undefined) visual.layer = 0;
  if (visual.parentBlockId === undefined) visual.parentBlockId = null;
  if (visual.state === undefined) visual.state = "";
  if (visual.widthPct === undefined) visual.widthPct = item.type === "person" ? 8 : 10;
  if (visual.heightPct === undefined) visual.heightPct = item.type === "person" ? 13 : 8;
  if (!visual.defaultVisual) {
    visual.defaultVisual = item.type === "person"
      ? { kind: "none", label: item.name || "Person" }
      : { kind: "object-shape", shape: item.object?.shape || "square", label: item.name || "Object" };
  }

  // Existing object creator images migrate automatically.
  if (!visual.customImage && item.object?.image) visual.customImage = item.object.image;

  // Person and body-part data share the same block structure.
  if (item.type === "person") {
    const person = ensurePersonData(item);
    person.visualBlock ||= visual;
    person.visualBlock = visual;
    Object.entries(person.parts || {}).forEach(([partId, part]) => {
      part.visualBlock ||= {
        version: 1,
        type: "bodyPart",
        name: partId,
        defaultVisual: { kind: "none", label: partId },
        customImage: part.image && String(part.image).startsWith("data:image/") ? part.image : "",
        imageFit: "contain",
        overlays: [],
        rotation: 0,
        layer: 0,
        parentBlockId: item.id,
        children: [],
        state: part.state || ""
      };
      if (!Array.isArray(part.visualBlock.overlays)) part.visualBlock.overlays = [];
      if (!Array.isArray(part.visualBlock.children)) part.visualBlock.children = [];
      // Keep old body-part image field synchronized when it already contains a data URL.
      if (!part.visualBlock.customImage && part.image && String(part.image).startsWith("data:image/")) {
        part.visualBlock.customImage = part.image;
      }
    });
  }

  return visual;
}

function readVisualImage78(file, callback) {
  if (!file || !String(file.type || "").startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => callback?.(String(reader.result || ""));
  reader.readAsDataURL(file);
}

function setVisualImage78(item, dataUrl) {
  const visual = ensureVisualBlock78(item);
  visual.customImage = dataUrl || "";
  if (item.type === "object") {
    item.object ||= {};
    item.object.image = visual.customImage;
  }
  return visual;
}

function migrateVisualizationSystem78() {
  try {
    (state.projects || []).forEach(project => {
      const env = project.environment;
      if (!env || !Array.isArray(env.items)) return;
      env.items.forEach(item => ensureVisualBlock78(item));
    });
    saveState();
  } catch (error) {
    console.error("Visualization migration 78 failed", error);
  }
}

migrateVisualizationSystem78();


/* MOBILE TEST 79 — Visualization System Pass 2
   Detail Overlay Editor
*/
let visualOverlayItemId79 = null;
let visualOverlaySelectedId79 = null;
let visualOverlayDrag79 = null;

function makeVisualOverlay79(dataUrl, name = "Detail") {
  return {
    id: `overlay_${Date.now()}_${Math.random().toString(16).slice(2)}`,
    name,
    image: dataUrl,
    x: 50,
    y: 50,
    scale: 1,
    rotation: 0,
    layer: 1
  };
}

function renderVisualOverlays79(visual) {
  if (!visual || !Array.isArray(visual.overlays) || !visual.overlays.length) return "";
  return `<span class="visual-overlay-stack-79" aria-hidden="true">${visual.overlays
    .slice()
    .sort((a, b) => Number(a.layer || 0) - Number(b.layer || 0))
    .map(overlay => `<span class="visual-overlay-live-79"
      style="--overlay-image-79:url('${String(overlay.image || "").replace(/'/g, "%27")}');--overlay-x-79:${Number(overlay.x ?? 50)}%;--overlay-y-79:${Number(overlay.y ?? 50)}%;--overlay-scale-79:${Number(overlay.scale || 1)};--overlay-rotation-79:${Number(overlay.rotation || 0)}deg;--overlay-layer-79:${Number(overlay.layer || 1)}"></span>`)
    .join("")}</span>`;
}

function activeVisualOverlayItem79() {
  const env = activeEnvironment();
  return env?.items?.find(item => item.id === visualOverlayItemId79) || null;
}

function selectedVisualOverlay79() {
  const item = activeVisualOverlayItem79();
  const visual = item ? ensureVisualBlock78(item) : null;
  return visual?.overlays?.find(overlay => overlay.id === visualOverlaySelectedId79) || null;
}

function openVisualOverlayEditor79(itemId) {
  const env = activeEnvironment();
  const item = env?.items?.find(candidate => candidate.id === itemId);
  if (!item) return;
  ensureVisualBlock78(item);
  visualOverlayItemId79 = itemId;
  visualOverlaySelectedId79 = item.visualBlock.overlays?.[0]?.id || null;
  closeEnvMiniPrompt63?.();
  document.getElementById("visualOverlayEditor79")?.classList.add("is-open");
  document.getElementById("visualOverlayEditor79")?.setAttribute("aria-hidden", "false");
  renderVisualOverlayEditor79();
}

function closeVisualOverlayEditor79() {
  const editor = document.getElementById("visualOverlayEditor79");
  editor?.classList.remove("is-open");
  editor?.setAttribute("aria-hidden", "true");
  visualOverlayItemId79 = null;
  visualOverlaySelectedId79 = null;
  visualOverlayDrag79 = null;
  renderEnvironmentItems();
}

function visualBaseMarkup79(item, visual) {
  if (visual.customImage) {
    return `<img src="${escapeAttr(visual.customImage)}" alt="" draggable="false" />`;
  }
  if (item.type === "person") {
    return `<div class="visual-overlay-base-empty-person-79"><span>${escapeHTML(item.name || "Person")}</span></div>`;
  }
  return `<div class="visual-overlay-base-default-object-79 shape-${escapeAttr(item.object?.shape || "square")}"><span>${escapeHTML(item.name || "Object")}</span></div>`;
}

function renderVisualOverlayEditor79() {
  const item = activeVisualOverlayItem79();
  if (!item) return;
  const visual = ensureVisualBlock78(item);
  const title = document.getElementById("visualOverlayTitle79");
  const base = document.getElementById("visualOverlayBase79");
  const items = document.getElementById("visualOverlayItems79");
  const empty = document.getElementById("visualOverlayEmpty79");
  const selectedName = document.getElementById("visualOverlaySelectedName79");

  title.textContent = `${item.name || "Block"} Details`;
  base.innerHTML = visualBaseMarkup79(item, visual);
  empty.classList.toggle("is-visible", !visual.overlays.length);

  items.innerHTML = visual.overlays
    .slice()
    .sort((a, b) => Number(a.layer || 0) - Number(b.layer || 0))
    .map(overlay => `<button class="visual-overlay-edit-item-79 ${overlay.id === visualOverlaySelectedId79 ? "is-selected" : ""}"
      type="button"
      data-overlay-id79="${escapeAttr(overlay.id)}"
      style="left:${Number(overlay.x ?? 50)}%;top:${Number(overlay.y ?? 50)}%;--overlay-scale-79:${Number(overlay.scale || 1)};--overlay-rotation-79:${Number(overlay.rotation || 0)}deg;z-index:${20 + Number(overlay.layer || 1)}">
        <img src="${escapeAttr(overlay.image || "")}" alt="" draggable="false" />
      </button>`).join("");

  const selected = selectedVisualOverlay79();
  selectedName.textContent = selected ? selected.name || "Detail selected" : "No detail selected";
  document.getElementById("visualOverlayControls79")?.classList.toggle("has-selection", Boolean(selected));

  items.querySelectorAll("[data-overlay-id79]").forEach(button => {
    button.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      visualOverlaySelectedId79 = button.dataset.overlayId79;
      renderVisualOverlayEditor79();
    });
    button.addEventListener("pointerdown", e => startVisualOverlayDrag79(e, button.dataset.overlayId79));
  });
}

function addVisualOverlayFiles79(files) {
  const item = activeVisualOverlayItem79();
  if (!item) return;
  const visual = ensureVisualBlock78(item);
  const valid = [...(files || [])].filter(file => String(file.type || "").startsWith("image/"));
  if (!valid.length) return;

  let remaining = valid.length;
  valid.forEach(file => {
    readVisualImage78(file, dataUrl => {
      const overlay = makeVisualOverlay79(dataUrl, file.name?.replace(/\.[^.]+$/, "") || "Detail");
      overlay.layer = visual.overlays.length + 1;
      visual.overlays.push(overlay);
      visualOverlaySelectedId79 = overlay.id;
      remaining -= 1;
      if (remaining === 0) {
        touchProject();
        renderVisualOverlayEditor79();
        renderEnvironmentItems();
      }
    });
  });
}

function startVisualOverlayDrag79(e, overlayId) {
  const canvas = document.getElementById("visualOverlayCanvas79");
  const overlay = (() => {
    visualOverlaySelectedId79 = overlayId;
    return selectedVisualOverlay79();
  })();
  if (!canvas || !overlay) return;
  e.preventDefault();
  e.stopPropagation();
  const rect = canvas.getBoundingClientRect();
  visualOverlayDrag79 = {
    id: overlayId,
    pointerId: e.pointerId,
    rect,
    startX: e.clientX,
    startY: e.clientY,
    originalX: Number(overlay.x ?? 50),
    originalY: Number(overlay.y ?? 50)
  };
  e.currentTarget.setPointerCapture?.(e.pointerId);
  e.currentTarget.addEventListener("pointermove", moveVisualOverlayDrag79);
  e.currentTarget.addEventListener("pointerup", endVisualOverlayDrag79, { once: true });
  e.currentTarget.addEventListener("pointercancel", endVisualOverlayDrag79, { once: true });
}

function moveVisualOverlayDrag79(e) {
  if (!visualOverlayDrag79 || e.pointerId !== visualOverlayDrag79.pointerId) return;
  const overlay = selectedVisualOverlay79();
  if (!overlay) return;
  const dx = ((e.clientX - visualOverlayDrag79.startX) / visualOverlayDrag79.rect.width) * 100;
  const dy = ((e.clientY - visualOverlayDrag79.startY) / visualOverlayDrag79.rect.height) * 100;
  // Allow spill beyond the block while keeping the editor manageable.
  overlay.x = Math.max(-40, Math.min(140, visualOverlayDrag79.originalX + dx));
  overlay.y = Math.max(-40, Math.min(140, visualOverlayDrag79.originalY + dy));
  renderVisualOverlayEditor79();
}

function endVisualOverlayDrag79(e) {
  if (!visualOverlayDrag79) return;
  try {
    e.currentTarget.removeEventListener("pointermove", moveVisualOverlayDrag79);
  } catch (_) {}
  visualOverlayDrag79 = null;
  touchProject();
  renderEnvironmentItems();
}

function changeVisualOverlay79(action) {
  const item = activeVisualOverlayItem79();
  const overlay = selectedVisualOverlay79();
  if (!item || !overlay) return;
  const visual = ensureVisualBlock78(item);

  if (action === "smaller") overlay.scale = Math.max(.15, Number(overlay.scale || 1) - .1);
  if (action === "larger") overlay.scale = Math.min(5, Number(overlay.scale || 1) + .1);
  if (action === "rotate-left") overlay.rotation = Number(overlay.rotation || 0) - 10;
  if (action === "rotate-right") overlay.rotation = Number(overlay.rotation || 0) + 10;

  if (action === "forward") {
    const maxLayer = Math.max(0, ...visual.overlays.map(o => Number(o.layer || 0)));
    overlay.layer = Math.min(maxLayer + 1, Number(overlay.layer || 0) + 1);
  }
  if (action === "backward") {
    overlay.layer = Math.max(0, Number(overlay.layer || 0) - 1);
  }
  if (action === "delete") {
    visual.overlays = visual.overlays.filter(candidate => candidate.id !== overlay.id);
    visualOverlaySelectedId79 = visual.overlays[0]?.id || null;
  }

  touchProject();
  renderVisualOverlayEditor79();
  renderEnvironmentItems();
}

function bindVisualOverlayEditor79() {
  document.getElementById("visualOverlayBack79")?.addEventListener("click", closeVisualOverlayEditor79);
  document.getElementById("visualOverlayBackdrop79")?.addEventListener("click", closeVisualOverlayEditor79);
  document.getElementById("visualOverlayUpload79")?.addEventListener("change", e => {
    addVisualOverlayFiles79(e.target.files);
    e.target.value = "";
  });
  document.getElementById("visualOverlayReplace79")?.addEventListener("change", e => {
    const file = e.target.files?.[0];
    const overlay = selectedVisualOverlay79();
    if (!file || !overlay) return;
    readVisualImage78(file, dataUrl => {
      overlay.image = dataUrl;
      overlay.name = file.name?.replace(/\.[^.]+$/, "") || overlay.name;
      touchProject();
      renderVisualOverlayEditor79();
      renderEnvironmentItems();
    });
    e.target.value = "";
  });
  document.getElementById("visualOverlayControls79")?.addEventListener("click", e => {
    const button = e.target.closest("[data-overlay-action79]");
    if (!button) return;
    changeVisualOverlay79(button.dataset.overlayAction79);
  });
  window.addEventListener("keydown", e => {
    const editor = document.getElementById("visualOverlayEditor79");
    if (!editor?.classList.contains("is-open")) return;
    if (e.key === "Escape" || e.key === "ArrowDown") {
      e.preventDefault();
      closeVisualOverlayEditor79();
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      if (e.target?.matches?.("input, textarea")) return;
      e.preventDefault();
      changeVisualOverlay79("delete");
    }
  });
}

bindVisualOverlayEditor79();


/* MOBILE TEST 80 — Visualization System Pass 3
   Child-object attachments.
*/
let visualAttachmentParentId80 = null;
let visualAttachmentSelectedChildId80 = null;

function visualBlockPosition80(item, env = activeEnvironment()) {
  const visual = ensureVisualBlock78(item);
  if (!visual?.parentBlockId) return { x: Number(item.x || 0), y: Number(item.y || 0) };

  const parent = env?.items?.find(candidate => candidate.id === visual.parentBlockId);
  if (!parent) {
    visual.parentBlockId = null;
    return { x: Number(item.x || 0), y: Number(item.y || 0) };
  }

  const parentPos = visualBlockPosition80(parent, env);
  const offsetX = Number(visual.offsetX ?? 0);
  const offsetY = Number(visual.offsetY ?? 0);
  return {
    x: parentPos.x + offsetX,
    y: parentPos.y + offsetY
  };
}

function attachVisualChild80(parentId, childId) {
  const env = activeEnvironment();
  const parent = env?.items?.find(item => item.id === parentId);
  const child = env?.items?.find(item => item.id === childId);
  if (!parent || !child || parent.id === child.id) return;

  const parentVisual = ensureVisualBlock78(parent);
  const childVisual = ensureVisualBlock78(child);

  // Prevent circular attachment.
  let cursor = parentVisual;
  const seen = new Set([child.id]);
  while (cursor?.parentBlockId) {
    if (seen.has(cursor.parentBlockId)) return;
    seen.add(cursor.parentBlockId);
    const next = env.items.find(item => item.id === cursor.parentBlockId);
    cursor = next ? ensureVisualBlock78(next) : null;
  }

  // Remove from previous parent.
  if (childVisual.parentBlockId) {
    const previous = env.items.find(item => item.id === childVisual.parentBlockId);
    if (previous) {
      const previousVisual = ensureVisualBlock78(previous);
      previousVisual.children = previousVisual.children.filter(id => id !== child.id);
    }
  }

  const parentPos = visualBlockPosition80(parent, env);
  const childPos = visualBlockPosition80(child, env);

  childVisual.parentBlockId = parent.id;
  childVisual.offsetX = childPos.x - parentPos.x;
  childVisual.offsetY = childPos.y - parentPos.y;
  if (!parentVisual.children.includes(child.id)) parentVisual.children.push(child.id);

  visualAttachmentSelectedChildId80 = child.id;
  touchProject();
  renderEnvironmentItems();
  renderVisualAttachmentEditor80();
}

function detachVisualChild80(childId) {
  const env = activeEnvironment();
  const child = env?.items?.find(item => item.id === childId);
  if (!child) return;
  const childVisual = ensureVisualBlock78(child);
  if (!childVisual.parentBlockId) return;

  const currentPos = visualBlockPosition80(child, env);
  const parent = env.items.find(item => item.id === childVisual.parentBlockId);
  if (parent) {
    const parentVisual = ensureVisualBlock78(parent);
    parentVisual.children = parentVisual.children.filter(id => id !== child.id);
  }

  child.x = currentPos.x;
  child.y = currentPos.y;
  childVisual.parentBlockId = null;
  childVisual.offsetX = 0;
  childVisual.offsetY = 0;

  visualAttachmentSelectedChildId80 = null;
  touchProject();
  renderEnvironmentItems();
  renderVisualAttachmentEditor80();
}

function moveAttachedChildOffset80(childId, dx, dy) {
  const env = activeEnvironment();
  const child = env?.items?.find(item => item.id === childId);
  if (!child) return;
  const visual = ensureVisualBlock78(child);
  if (!visual.parentBlockId) return;
  visual.offsetX = Number(visual.offsetX || 0) + dx;
  visual.offsetY = Number(visual.offsetY || 0) + dy;
  touchProject();
  renderEnvironmentItems();
  renderVisualAttachmentEditor80();
}

function openVisualAttachmentEditor80(parentId) {
  const env = activeEnvironment();
  const parent = env?.items?.find(item => item.id === parentId);
  if (!parent) return;
  ensureVisualBlock78(parent);
  visualAttachmentParentId80 = parentId;
  visualAttachmentSelectedChildId80 = parent.visualBlock.children?.[0] || null;
  if (typeof closeEnvMiniPrompt63 === "function") closeEnvMiniPrompt63();
  const editor = document.getElementById("visualAttachmentEditor80");
  editor?.classList.add("is-open");
  editor?.setAttribute("aria-hidden", "false");
  renderVisualAttachmentEditor80();
}

function closeVisualAttachmentEditor80() {
  const editor = document.getElementById("visualAttachmentEditor80");
  editor?.classList.remove("is-open");
  editor?.setAttribute("aria-hidden", "true");
  visualAttachmentParentId80 = null;
  visualAttachmentSelectedChildId80 = null;
  renderEnvironmentItems();
}

function attachmentItemVisual80(item) {
  const visual = ensureVisualBlock78(item);
  if (visual.customImage) {
    return `<span class="attachment-thumb-image-80" style="background-image:url('${String(visual.customImage).replace(/'/g, "%27")}')"></span>`;
  }
  return `<span class="attachment-thumb-default-80">${escapeHTML(item.name || item.type || "Block")}</span>`;
}

function renderVisualAttachmentEditor80() {
  const env = activeEnvironment();
  const parent = env?.items?.find(item => item.id === visualAttachmentParentId80);
  if (!parent) return closeVisualAttachmentEditor80();

  const parentVisual = ensureVisualBlock78(parent);
  const title = document.getElementById("visualAttachmentTitle80");
  const parentCard = document.getElementById("visualParentCard80");
  const childList = document.getElementById("visualChildList80");
  const availableList = document.getElementById("visualAvailableList80");
  const detachBtn = document.getElementById("visualDetachSelected80");

  title.textContent = `${parent.name || "Block"} Children`;
  parentCard.innerHTML = `
    <div class="attachment-parent-visual-80">${attachmentItemVisual80(parent)}</div>
    <strong>${escapeHTML(parent.name || "Block")}</strong>
    <span>${parentVisual.children.length} attached</span>`;

  const children = parentVisual.children
    .map(id => env.items.find(item => item.id === id))
    .filter(Boolean);

  childList.innerHTML = children.length
    ? children.map(child => {
        const childVisual = ensureVisualBlock78(child);
        return `<article class="attachment-child-card-80 ${child.id === visualAttachmentSelectedChildId80 ? "is-selected" : ""}" data-child-id80="${escapeAttr(child.id)}">
          <button type="button" class="attachment-child-select-80" data-select-child80="${escapeAttr(child.id)}">
            ${attachmentItemVisual80(child)}
            <strong>${escapeHTML(child.name || "Object")}</strong>
          </button>
          <div class="attachment-nudge-row-80">
            <button type="button" data-nudge-child80="${escapeAttr(child.id)}" data-nudge-dx80="-2" data-nudge-dy80="0">←</button>
            <button type="button" data-nudge-child80="${escapeAttr(child.id)}" data-nudge-dx80="2" data-nudge-dy80="0">→</button>
            <button type="button" data-nudge-child80="${escapeAttr(child.id)}" data-nudge-dx80="0" data-nudge-dy80="-2">↑</button>
            <button type="button" data-nudge-child80="${escapeAttr(child.id)}" data-nudge-dx80="0" data-nudge-dy80="2">↓</button>
          </div>
          <small>Offset ${Math.round(Number(childVisual.offsetX || 0))}, ${Math.round(Number(childVisual.offsetY || 0))}</small>
        </article>`;
      }).join("")
    : `<div class="attachment-empty-80">No child objects attached yet.</div>`;

  const available = env.items.filter(item =>
    item.id !== parent.id &&
    item.type === "object" &&
    !parentVisual.children.includes(item.id)
  );

  availableList.innerHTML = available.length
    ? available.map(item => `<button type="button" class="attachment-available-card-80" data-attach-child80="${escapeAttr(item.id)}">
        ${attachmentItemVisual80(item)}
        <span>
          <strong>${escapeHTML(item.name || "Object")}</strong>
          <small>${item.visualBlock?.parentBlockId ? "Reattach here" : "Attach to parent"}</small>
        </span>
      </button>`).join("")
    : `<div class="attachment-empty-80">No available object blocks.</div>`;

  detachBtn.disabled = !visualAttachmentSelectedChildId80;
}

function bindVisualAttachmentEditor80() {
  document.getElementById("visualAttachmentBack80")?.addEventListener("click", closeVisualAttachmentEditor80);
  document.getElementById("visualAttachmentBackdrop80")?.addEventListener("click", closeVisualAttachmentEditor80);
  document.getElementById("visualDetachSelected80")?.addEventListener("click", () => {
    if (visualAttachmentSelectedChildId80) detachVisualChild80(visualAttachmentSelectedChildId80);
  });

  document.getElementById("visualChildList80")?.addEventListener("click", e => {
    const select = e.target.closest("[data-select-child80]");
    const nudge = e.target.closest("[data-nudge-child80]");
    if (select) {
      visualAttachmentSelectedChildId80 = select.dataset.selectChild80;
      renderVisualAttachmentEditor80();
    }
    if (nudge) {
      visualAttachmentSelectedChildId80 = nudge.dataset.nudgeChild80;
      moveAttachedChildOffset80(
        nudge.dataset.nudgeChild80,
        Number(nudge.dataset.nudgeDx80 || 0),
        Number(nudge.dataset.nudgeDy80 || 0)
      );
    }
  });

  document.getElementById("visualAvailableList80")?.addEventListener("click", e => {
    const attach = e.target.closest("[data-attach-child80]");
    if (attach) attachVisualChild80(visualAttachmentParentId80, attach.dataset.attachChild80);
  });

  window.addEventListener("keydown", e => {
    const editor = document.getElementById("visualAttachmentEditor80");
    if (!editor?.classList.contains("is-open")) return;
    if (e.key === "Escape" || e.key === "ArrowDown") {
      e.preventDefault();
      closeVisualAttachmentEditor80();
    }
    if (visualAttachmentSelectedChildId80 && ["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) {
      e.preventDefault();
      const map = {
        ArrowLeft: [-1,0],
        ArrowRight: [1,0],
        ArrowUp: [0,-1],
        ArrowDown: [0,1]
      };
      const [dx,dy] = map[e.key];
      moveAttachedChildOffset80(visualAttachmentSelectedChildId80, dx, dy);
    }
  });
}

bindVisualAttachmentEditor80();


/* MOBILE TEST 81 — Visualization System Pass 4
   Unified Block Editor + Global Layer Controls
*/
let visualBlockItemId81 = null;
let visualBlockTab81 = "base";

function activeVisualBlockItem81() {
  const env = activeEnvironment();
  return env?.items?.find(item => item.id === visualBlockItemId81) || null;
}

function openVisualBlockEditor81(itemId, tab = "base") {
  const env = activeEnvironment();
  const item = env?.items?.find(candidate => candidate.id === itemId);
  if (!item) return;
  ensureVisualBlock78(item);
  visualBlockItemId81 = itemId;
  visualBlockTab81 = tab;
  if (typeof closeEnvMiniPrompt63 === "function") closeEnvMiniPrompt63();
  const editor = document.getElementById("visualBlockEditor81");
  editor?.classList.add("is-open");
  editor?.setAttribute("aria-hidden", "false");
  renderVisualBlockEditor81();
}

function closeVisualBlockEditor81() {
  const editor = document.getElementById("visualBlockEditor81");
  editor?.classList.remove("is-open");
  editor?.setAttribute("aria-hidden", "true");
  visualBlockItemId81 = null;
  renderEnvironmentItems();
}

function maxVisualLayer81(env = activeEnvironment()) {
  return Math.max(0, ...((env?.items || []).map(item => Number(ensureVisualBlock78(item).layer || 0))));
}

function minVisualLayer81(env = activeEnvironment()) {
  return Math.min(0, ...((env?.items || []).map(item => Number(ensureVisualBlock78(item).layer || 0))));
}

function changeVisualBlockLayer81(action) {
  const env = activeEnvironment();
  const item = activeVisualBlockItem81();
  if (!env || !item) return;
  const visual = ensureVisualBlock78(item);
  const current = Number(visual.layer || 0);

  if (action === "forward") visual.layer = current + 1;
  if (action === "backward") visual.layer = current - 1;
  if (action === "front") visual.layer = maxVisualLayer81(env) + 1;
  if (action === "back") visual.layer = minVisualLayer81(env) - 1;

  touchProject();
  renderEnvironmentItems();
  renderVisualBlockEditor81();
}

function visualBasePreview81(item, visual) {
  if (visual.customImage) {
    return `<div class="visual-base-preview-card-81 has-image">
      <img src="${escapeAttr(visual.customImage)}" alt="" draggable="false" />
      <span>${escapeHTML(item.name || "Block")}</span>
    </div>`;
  }

  return `<div class="visual-base-preview-card-81 ${item.type === "person" ? "is-person-empty" : "is-object-default"}">
    <span>${escapeHTML(item.name || item.type || "Block")}</span>
  </div>`;
}

function renderVisualBlockBase81(item, visual) {
  return `
    <div class="visual-block-section-81">
      <div class="visual-base-preview-81">${visualBasePreview81(item, visual)}</div>

      <div class="visual-block-action-grid-81">
        <label class="visual-block-action-81" for="visualBlockUpload81">${visual.customImage ? "Replace Image" : "Upload Image"}</label>
        <input id="visualBlockUpload81" type="file" accept="image/*" hidden />
        <button class="visual-block-action-81" id="visualBlockRemoveImage81" type="button" ${visual.customImage ? "" : "disabled"}>Remove Image</button>
      </div>

      <label class="visual-block-field-81">
        <span>Image Fit</span>
        <select id="visualBlockFit81">
          <option value="contain" ${visual.imageFit === "contain" ? "selected" : ""}>Contain</option>
          <option value="cover" ${visual.imageFit === "cover" ? "selected" : ""}>Cover</option>
          <option value="fill" ${visual.imageFit === "fill" ? "selected" : ""}>Fill</option>
        </select>
      </label>

      <label class="visual-block-field-81">
        <span>State</span>
        <input id="visualBlockState81" type="text" value="${escapeAttr(visual.state || item.object?.state || "")}" placeholder="normal, broken, wet..." />
      </label>
    </div>`;
}

function renderVisualBlockDetails81(item, visual) {
  return `
    <div class="visual-block-section-81">
      <div class="visual-section-summary-81">
        <strong>${visual.overlays.length} detail overlay${visual.overlays.length === 1 ? "" : "s"}</strong>
        <p>Add scars, cracks, stains, smoke, glow, tattoos, clothing details, or any other visual layer.</p>
      </div>
      <button class="visual-block-primary-81" id="visualOpenDetails81" type="button">Open Detail Overlay Editor</button>
    </div>`;
}

function renderVisualBlockChildren81(item, visual) {
  const env = activeEnvironment();
  const children = visual.children
    .map(id => env?.items?.find(candidate => candidate.id === id))
    .filter(Boolean);
  return `
    <div class="visual-block-section-81">
      <div class="visual-section-summary-81">
        <strong>${children.length} attached child object${children.length === 1 ? "" : "s"}</strong>
        <p>Attached objects keep a free offset and move with this parent block.</p>
      </div>
      <div class="visual-child-summary-list-81">
        ${children.length ? children.map(child => `<span>${escapeHTML(child.name || "Object")}</span>`).join("") : `<em>No child objects attached.</em>`}
      </div>
      <button class="visual-block-primary-81" id="visualOpenChildren81" type="button">Open Child Attachment Editor</button>
    </div>`;
}

function renderVisualBlockLayer81(item, visual) {
  const env = activeEnvironment();
  const ordered = [...(env?.items || [])]
    .sort((a,b) => Number(ensureVisualBlock78(b).layer || 0) - Number(ensureVisualBlock78(a).layer || 0));

  return `
    <div class="visual-block-section-81">
      <div class="visual-layer-card-81">
        <span>Current Layer</span>
        <strong>${Number(visual.layer || 0)}</strong>
      </div>

      <div class="visual-layer-controls-81">
        <button type="button" data-layer-action81="front">Bring to Front</button>
        <button type="button" data-layer-action81="forward">Bring Forward</button>
        <button type="button" data-layer-action81="backward">Send Backward</button>
        <button type="button" data-layer-action81="back">Send to Back</button>
      </div>

      <div class="visual-layer-stack-81">
        <p class="eyebrow">Environment Stack</p>
        ${ordered.map((candidate, index) => {
          const candidateVisual = ensureVisualBlock78(candidate);
          return `<div class="visual-layer-row-81 ${candidate.id === item.id ? "is-current" : ""}">
            <span>${index + 1}</span>
            <strong>${escapeHTML(candidate.name || candidate.type || "Block")}</strong>
            <em>Layer ${Number(candidateVisual.layer || 0)}</em>
          </div>`;
        }).join("")}
      </div>
    </div>`;
}

function renderVisualBlockEditor81() {
  const item = activeVisualBlockItem81();
  if (!item) return closeVisualBlockEditor81();
  const visual = ensureVisualBlock78(item);

  document.getElementById("visualBlockTitle81").textContent = item.name || "Block Editor";
  document.getElementById("visualBlockMeta81").textContent = `${item.type === "person" ? "Person Block" : "Object Block"} · ${visual.customImage ? "Custom image" : item.type === "person" ? "No default image" : "Default object visual"}`;

  document.querySelectorAll("[data-visual-tab81]").forEach(button => {
    button.classList.toggle("is-selected", button.dataset.visualTab81 === visualBlockTab81);
  });

  const content = document.getElementById("visualBlockContent81");
  if (visualBlockTab81 === "base") content.innerHTML = renderVisualBlockBase81(item, visual);
  if (visualBlockTab81 === "details") content.innerHTML = renderVisualBlockDetails81(item, visual);
  if (visualBlockTab81 === "children") content.innerHTML = renderVisualBlockChildren81(item, visual);
  if (visualBlockTab81 === "layer") content.innerHTML = renderVisualBlockLayer81(item, visual);

  bindVisualBlockContent81();
}

function bindVisualBlockContent81() {
  const item = activeVisualBlockItem81();
  if (!item) return;
  const visual = ensureVisualBlock78(item);

  document.getElementById("visualBlockUpload81")?.addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (!file) return;
    readVisualImage78(file, dataUrl => {
      setVisualImage78(item, dataUrl);
      touchProject();
      renderEnvironmentItems();
      renderVisualBlockEditor81();
    });
  });

  document.getElementById("visualBlockRemoveImage81")?.addEventListener("click", () => {
    setVisualImage78(item, "");
    touchProject();
    renderEnvironmentItems();
    renderVisualBlockEditor81();
  });

  document.getElementById("visualBlockFit81")?.addEventListener("change", e => {
    visual.imageFit = e.target.value;
    touchProject();
    renderEnvironmentItems();
  });

  document.getElementById("visualBlockState81")?.addEventListener("input", e => {
    visual.state = e.target.value;
    if (item.type === "object") {
      item.object ||= {};
      item.object.state = e.target.value;
    }
    touchProject();
  });

  document.getElementById("visualOpenDetails81")?.addEventListener("click", () => {
    closeVisualBlockEditor81();
    openVisualOverlayEditor79(item.id);
  });

  document.getElementById("visualOpenChildren81")?.addEventListener("click", () => {
    closeVisualBlockEditor81();
    openVisualAttachmentEditor80(item.id);
  });

  document.querySelectorAll("[data-layer-action81]").forEach(button => {
    button.addEventListener("click", () => changeVisualBlockLayer81(button.dataset.layerAction81));
  });
}

function bindVisualBlockEditor81() {
  document.getElementById("visualBlockBack81")?.addEventListener("click", closeVisualBlockEditor81);
  document.getElementById("visualBlockBackdrop81")?.addEventListener("click", closeVisualBlockEditor81);

  document.getElementById("visualBlockTabs81")?.addEventListener("click", e => {
    const button = e.target.closest("[data-visual-tab81]");
    if (!button) return;
    visualBlockTab81 = button.dataset.visualTab81;
    renderVisualBlockEditor81();
  });

  window.addEventListener("keydown", e => {
    const editor = document.getElementById("visualBlockEditor81");
    if (!editor?.classList.contains("is-open")) return;
    if (e.key === "Escape" || e.key === "ArrowDown") {
      e.preventDefault();
      closeVisualBlockEditor81();
      return;
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const tabs = ["base", "details", "children", "layer"];
      let index = tabs.indexOf(visualBlockTab81);
      index += e.key === "ArrowRight" ? 1 : -1;
      visualBlockTab81 = tabs[(index + tabs.length) % tabs.length];
      renderVisualBlockEditor81();
    }
  });
}

bindVisualBlockEditor81();


/* MOBILE TEST 86 — Environment cleanup pass 1 */
let resizeSession86 = null;

function renderResizeHandles86() {
  return `<span class="resize-handles-86" aria-hidden="true">
    <i data-resize-handle86="nw"></i><i data-resize-handle86="n"></i><i data-resize-handle86="ne"></i>
    <i data-resize-handle86="e"></i><i data-resize-handle86="se"></i><i data-resize-handle86="s"></i>
    <i data-resize-handle86="sw"></i><i data-resize-handle86="w"></i>
  </span>`;
}

function bindResizeHandles86(btn, item) {
  btn.querySelectorAll("[data-resize-handle86]").forEach(handle => {
    handle.addEventListener("pointerdown", e => {
      e.preventDefault();
      e.stopPropagation();
      const grid = document.getElementById("environmentGrid");
      if (!grid) return;
      const visual = ensureVisualBlock78(item);
      const rect = grid.getBoundingClientRect();
      resizeSession86 = {
        item,
        visual,
        handle: handle.dataset.resizeHandle86,
        startX: e.clientX,
        startY: e.clientY,
        startW: Number(visual.widthPct || (item.type === "person" ? 8 : 10)),
        startH: Number(visual.heightPct || (item.type === "person" ? 13 : 8)),
        rect,
        pointerId: e.pointerId,
        button: btn
      };
      selectedEnvItemId = item.id;
      btn.classList.add("is-selected","is-resizing-86");
      handle.setPointerCapture?.(e.pointerId);
      handle.addEventListener("pointermove", moveResize86);
      handle.addEventListener("pointerup", endResize86, {once:true});
      handle.addEventListener("pointercancel", endResize86, {once:true});
    });
  });
}

function moveResize86(e) {
  const s = resizeSession86;
  if (!s || e.pointerId !== s.pointerId) return;
  const dx = ((e.clientX - s.startX) / s.rect.width) * 100;
  const dy = ((e.clientY - s.startY) / s.rect.height) * 100;
  const h = s.handle;
  let w = s.startW;
  let height = s.startH;
  if (h.includes("e")) w = s.startW + dx;
  if (h.includes("w")) w = s.startW - dx;
  if (h.includes("s")) height = s.startH + dy;
  if (h.includes("n")) height = s.startH - dy;
  const maxWidth93 = s.item?.type === "object" ? 98 : 60;
  const maxHeight93 = s.item?.type === "object" ? 94 : 70;
  s.visual.widthPct = Math.max(1.8, Math.min(maxWidth93, w));
  s.visual.heightPct = Math.max(2.4, Math.min(maxHeight93, height));
  s.button.style.width = `${s.visual.widthPct}%`;
  s.button.style.height = `${s.visual.heightPct}%`;
  s.button.classList.toggle("is-tiny-86", s.visual.widthPct < 5 || s.visual.heightPct < 5);
}

function endResize86(e) {
  if (!resizeSession86) return;
  try { e.currentTarget.removeEventListener("pointermove", moveResize86); } catch (_) {}
  resizeSession86.button?.classList.remove("is-resizing-86");
  touchProject();
  resizeSession86 = null;
}

function refreshTinyBlockState86() {
  document.querySelectorAll(".env-item.visual-block-78").forEach(btn => {
    const item = activeEnvironment()?.items?.find(candidate => candidate.id === btn.dataset.itemId);
    const visual = item ? ensureVisualBlock78(item) : null;
    btn.classList.toggle("is-tiny-86", Boolean(visual && (visual.widthPct < 5 || visual.heightPct < 5)));
  });
}

const renderEnvironmentItemsBeforeTiny86 = renderEnvironmentItems;
renderEnvironmentItems = function() {
  renderEnvironmentItemsBeforeTiny86();
  refreshTinyBlockState86();
};

function openEnvironmentSettings86() {
  const overlay = document.getElementById("environmentSettingsOverlay86");
  overlay?.classList.add("is-open");
  overlay?.setAttribute("aria-hidden","false");
}
function closeEnvironmentSettings86() {
  const overlay = document.getElementById("environmentSettingsOverlay86");
  overlay?.classList.remove("is-open");
  overlay?.setAttribute("aria-hidden","true");
}
function saveEnvironmentNow86() {
  touchProject();
  saveState();
  const button = document.getElementById("environmentSaveBtn86");
  const strong = button?.querySelector("strong");
  if (strong) {
    const old = strong.textContent;
    strong.textContent = "Saved ✓";
    setTimeout(() => strong.textContent = old, 1200);
  }
}

function bindEnvironmentCleanup86() {
  document.getElementById("environmentSettingsBtn86")?.addEventListener("click", openEnvironmentSettings86);
  document.getElementById("environmentSettingsBackdrop86")?.addEventListener("click", closeEnvironmentSettings86);
  document.getElementById("environmentSettingsClose86")?.addEventListener("click", closeEnvironmentSettings86);
  document.getElementById("environmentSaveBtn86")?.addEventListener("click", saveEnvironmentNow86);
}
bindEnvironmentCleanup86();


/* =========================================================
   MOBILE TEST 94 — ENVIRONMENT DRAG-TO-TRASH
   Object-only contextual deletion target.
   ========================================================= */
let environmentTrashOver94 = false;
let environmentTrashObjectId94 = null;

function ensureEnvironmentTrash94() {
  let target = document.getElementById("environmentTrashTarget94");
  if (target) return target;

  target = document.createElement("div");
  target.id = "environmentTrashTarget94";
  target.className = "environment-trash-target-94";
  target.setAttribute("aria-hidden", "true");
  target.innerHTML = `
    <span class="trash-glass-94">
      <span class="trash-lid-94"></span>
      <span class="trash-can-94">
        <i></i><i></i><i></i>
      </span>
    </span>
    <span class="trash-particles-94"><i></i><i></i><i></i></span>`;
  document.body.appendChild(target);
  return target;
}

function showEnvironmentTrash94(itemId) {
  const target = ensureEnvironmentTrash94();
  environmentTrashObjectId94 = itemId;
  environmentTrashOver94 = false;
  target.classList.remove("is-over-94", "is-deleting-94");
  target.classList.add("is-visible-94");
  target.setAttribute("aria-hidden", "false");
}

function hideEnvironmentTrash94(delay = 0) {
  const target = ensureEnvironmentTrash94();
  window.setTimeout(() => {
    target.classList.remove("is-visible-94", "is-over-94", "is-deleting-94");
    target.setAttribute("aria-hidden", "true");
    environmentTrashOver94 = false;
    environmentTrashObjectId94 = null;
  }, delay);
}

function pointerInsideTrash94(event) {
  const target = ensureEnvironmentTrash94();
  if (!target.classList.contains("is-visible-94")) return false;
  const rect = target.getBoundingClientRect();
  const padding = 22;
  return event.clientX >= rect.left - padding &&
    event.clientX <= rect.right + padding &&
    event.clientY >= rect.top - padding &&
    event.clientY <= rect.bottom + padding;
}

function updateTrashHover94(event) {
  if (!environmentTrashObjectId94) return;
  const target = ensureEnvironmentTrash94();
  const over = pointerInsideTrash94(event);
  environmentTrashOver94 = over;
  target.classList.toggle("is-over-94", over);

  const dragged = els.environmentGrid?.querySelector(`[data-item-id="${cssEscape(environmentTrashObjectId94)}"]`);
  dragged?.classList.toggle("is-over-trash-94", over);
}

function removeEnvironmentObject94(itemId) {
  const env = activeEnvironment();
  const deleted = env?.items?.find(item => item.id === itemId);
  if (!env || !deleted) return;

  // Preserve children in the Environment when their parent is deleted.
  env.items.forEach(item => {
    const visual = ensureVisualBlock78(item);

    if (visual.parentBlockId === itemId) {
      const globalPosition = visualBlockPosition80(item, env);
      item.x = globalPosition.x;
      item.y = globalPosition.y;
      visual.parentBlockId = null;
      visual.offsetX = 0;
      visual.offsetY = 0;
    }

    if (Array.isArray(visual.children)) {
      visual.children = visual.children.filter(childId => childId !== itemId);
    }
  });

  env.items = env.items.filter(item => item.id !== itemId);
  if (selectedEnvItemId === itemId) selectedEnvItemId = null;
  touchProject();
}

const startEnvItemDragBeforeTrash94 = startEnvItemDrag;
startEnvItemDrag = function(event, itemId) {
  startEnvItemDragBeforeTrash94(event, itemId);

  const item = activeEnvironment()?.items?.find(candidate => candidate.id === itemId);
  if (item?.type === "object") {
    showEnvironmentTrash94(itemId);
  }
};

const moveGridPointerBeforeTrash94 = moveGridPointer;
moveGridPointer = function(event) {
  moveGridPointerBeforeTrash94(event);
  if (environmentTrashObjectId94 && envDrag?.itemId === environmentTrashObjectId94) {
    updateTrashHover94(event);
  }
};

const endGridPointerBeforeTrash94 = endGridPointer;
endGridPointer = function(event) {
  const deletingObjectId =
    envDrag?.itemId &&
    envDrag.itemId === environmentTrashObjectId94 &&
    environmentTrashOver94
      ? envDrag.itemId
      : null;

  if (!deletingObjectId) {
    endGridPointerBeforeTrash94(event);
    if (environmentTrashObjectId94) hideEnvironmentTrash94(180);
    return;
  }

  const target = ensureEnvironmentTrash94();
  const dragged = els.environmentGrid?.querySelector(`[data-item-id="${cssEscape(deletingObjectId)}"]`);

  envDrag = null;
  els.environmentGrid?.classList.remove("is-dragging");
  target.classList.add("is-deleting-94");
  dragged?.classList.add("is-trash-deleting-94");

  window.setTimeout(() => {
    removeEnvironmentObject94(deletingObjectId);
    renderEnvironmentItems();
    hideEnvironmentTrash94(260);
  }, 360);
};

const cancelGridPointerBeforeTrash94 = cancelGridPointer;
cancelGridPointer = function() {
  cancelGridPointerBeforeTrash94();
  if (environmentTrashObjectId94) hideEnvironmentTrash94();
};


/* =========================================================
   MOBILE TEST 95 — DIRECT DRAG LIFECYCLE + CREATE DRAG-OUT
   ========================================================= */
let environmentObjectDrag95 = null;
let objectCreateHold95 = null;
let objectCreatePlacement95 = null;
window.objectCreateDragConsumed95 = false;

/* Disable the old mobile_test_94 immediate-show path. */
showEnvironmentTrash94 = function(itemId) {
  environmentTrashObjectId94 = itemId;
  environmentTrashOver94 = false;
  const target = ensureEnvironmentTrash94();
  target.classList.remove("is-visible-94","is-over-94","is-deleting-94");
  target.setAttribute("aria-hidden","true");
};

function activateEnvironmentTrash95() {
  const target = ensureEnvironmentTrash94();
  target.classList.remove("is-over-94","is-deleting-94");
  target.classList.add("is-visible-94");
  target.setAttribute("aria-hidden","false");
}

function startEnvironmentObjectDrag95(event, itemId, element) {
  if (event.button !== undefined && event.button !== 0) return;
  event.preventDefault();
  event.stopPropagation();

  const item = activeEnvironment()?.items?.find(candidate => candidate.id === itemId);
  if (!item) return;

  selectedEnvItemId = itemId;
  const gridRect = els.environmentGrid.getBoundingClientRect();
  environmentObjectDrag95 = {
    pointerId: event.pointerId,
    item,
    element,
    startClientX: event.clientX,
    startClientY: event.clientY,
    startX: Number(item.x || 50),
    startY: Number(item.y || 50),
    gridRect,
    dragging: false,
    overTrash: false
  };

  element.setPointerCapture?.(event.pointerId);
  element.classList.add("is-drag-armed-95");
}

function moveEnvironmentObjectDrag95(event) {
  const drag = environmentObjectDrag95;
  if (!drag || event.pointerId !== drag.pointerId) return;

  const dx = event.clientX - drag.startClientX;
  const dy = event.clientY - drag.startClientY;
  const distance = Math.hypot(dx, dy);

  if (!drag.dragging && distance < 9) return;

  if (!drag.dragging) {
    drag.dragging = true;
    environmentTrashObjectId94 = drag.item.id;
    activateEnvironmentTrash95();
    drag.element.classList.remove("is-drag-armed-95");
    drag.element.classList.add("is-dragging-95");
    els.environmentGrid.classList.add("is-dragging");
  }

  event.preventDefault();
  const x = Math.max(1, Math.min(99, ((event.clientX - drag.gridRect.left) / drag.gridRect.width) * 100));
  const y = Math.max(2, Math.min(98, ((event.clientY - drag.gridRect.top) / drag.gridRect.height) * 100));

  drag.item.x = snapEnabled && !event.shiftKey ? Math.round(x / 5) * 5 : x;
  drag.item.y = snapEnabled && !event.shiftKey ? Math.round(y / 5) * 5 : y;
  drag.element.style.left = `${drag.item.x}%`;
  drag.element.style.top = `${drag.item.y}%`;

  drag.overTrash = pointerInsideTrash94(event);
  environmentTrashOver94 = drag.overTrash;
  const target = ensureEnvironmentTrash94();
  target.classList.toggle("is-over-94", drag.overTrash);
  drag.element.classList.toggle("is-over-trash-94", drag.overTrash);
}

function finishEnvironmentObjectDrag95(event, cancelled = false) {
  const drag = environmentObjectDrag95;
  if (!drag || (event?.pointerId !== undefined && event.pointerId !== drag.pointerId)) return;

  drag.element.classList.remove("is-drag-armed-95","is-dragging-95","is-over-trash-94");
  els.environmentGrid.classList.remove("is-dragging");

  if (drag.dragging && drag.overTrash && !cancelled) {
    const target = ensureEnvironmentTrash94();
    target.classList.add("is-deleting-94");
    drag.element.classList.add("is-trash-deleting-94");
    const id = drag.item.id;
    environmentObjectDrag95 = null;
    setTimeout(() => {
      removeEnvironmentObject94(id);
      renderEnvironmentItems();
      hideEnvironmentTrash94(240);
    }, 360);
    return;
  }

  if (drag.dragging && !cancelled) touchProject();
  environmentObjectDrag95 = null;
  hideEnvironmentTrash94(drag.dragging ? 140 : 0);
  if (drag.dragging) {
    envDragJustFinished31 = true;
    setTimeout(() => { envDragJustFinished31 = false; }, 240);
  }
}

document.addEventListener("pointermove", moveEnvironmentObjectDrag95, true);
document.addEventListener("pointerup", event => finishEnvironmentObjectDrag95(event, false), true);
document.addEventListener("pointercancel", event => finishEnvironmentObjectDrag95(event, true), true);

function makeCreatePlacementGhost95() {
  const ghost = document.createElement("div");
  ghost.className = `object-create-ghost-95 shape-${escapeAttr(objectDraft31.shape || "square")} ${objectDraft31.image ? "has-image" : ""}`;
  ghost.style.setProperty("--object-color95", objectDraft31.color95 || "#dce9f7");
  ghost.style.setProperty("--object-tint95", String(Math.max(0, Math.min(100, Number(objectDraft31.tintStrength95 || 0))) / 100));
  if (objectDraft31.image) ghost.style.setProperty("--object-image95", `url('${objectDraft31.image}')`);
  ghost.innerHTML = `<span class="object-create-shape-95"></span><span class="object-create-image-95"></span>`;
  document.body.appendChild(ghost);
  return ghost;
}

function beginCreatePlacement95(event) {
  if (!objectDraft31 || objectDraft31.editorMode92 !== "create" || !objectReady31()) return;
  window.objectCreateDragConsumed95 = true;

  const ghost = makeCreatePlacementGhost95();
  objectCreatePlacement95 = {
    pointerId: event.pointerId,
    ghost,
    x: event.clientX,
    y: event.clientY
  };

  ghost.style.left = `${event.clientX}px`;
  ghost.style.top = `${event.clientY}px`;

  const screen = objectOverlay31().querySelector("#objectCreatorScreen31");
  screen?.classList.add("is-placing-object-95");
  document.getElementById("environmentScreen")?.classList.add("placement-visible-95");
  objectOverlay31().classList.add("placement-overlay-95");
  navigator.vibrate?.(18);
}

function armCreatePlacement95(event) {
  if (!objectDraft31 || objectDraft31.editorMode92 !== "create") return;
  if (event.target.closest(".object-detail-layer-89,.object-child-live-93")) return;

  objectCreateHold95 = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    event,
    timer: setTimeout(() => beginCreatePlacement95(event), 300)
  };
}

function moveCreatePlacement95(event) {
  if (objectCreateHold95 && !objectCreatePlacement95 && event.pointerId === objectCreateHold95.pointerId) {
    if (Math.hypot(event.clientX - objectCreateHold95.startX, event.clientY - objectCreateHold95.startY) > 10) {
      clearTimeout(objectCreateHold95.timer);
      objectCreateHold95 = null;
    }
  }

  const placement = objectCreatePlacement95;
  if (!placement || event.pointerId !== placement.pointerId) return;
  event.preventDefault();
  placement.x = event.clientX;
  placement.y = event.clientY;
  placement.ghost.style.left = `${event.clientX}px`;
  placement.ghost.style.top = `${event.clientY}px`;
}

function finishCreatePlacement95(event, cancelled = false) {
  if (objectCreateHold95 && (!objectCreatePlacement95 || event.pointerId !== objectCreatePlacement95.pointerId)) {
    clearTimeout(objectCreateHold95.timer);
    objectCreateHold95 = null;
  }

  const placement = objectCreatePlacement95;
  if (!placement || event.pointerId !== placement.pointerId) return;

  const grid = els.environmentGrid;
  const rect = grid.getBoundingClientRect();
  const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
    event.clientY >= rect.top && event.clientY <= rect.bottom;

  if (!cancelled && inside) {
    pendingEnvPoint = {
      x: Math.max(1, Math.min(99, ((event.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(2, Math.min(98, ((event.clientY - rect.top) / rect.height) * 100))
    };
    if (snapEnabled) pendingEnvPoint = snapPoint(pendingEnvPoint);

    placement.ghost.classList.add("is-dropping-95");
    setTimeout(() => {
      saveObjectAndExit31(true);
      renderEnvironment();
      const created = selectedEnvItemId && els.environmentGrid.querySelector(`[data-item-id="${cssEscape(selectedEnvItemId)}"]`);
      created?.classList.add("object-landed-95");
      setTimeout(() => created?.classList.remove("object-landed-95"), 700);
    }, 260);
  } else {
    placement.ghost.classList.add("is-cancelling-95");
    objectOverlay31().querySelector("#objectCreatorScreen31")?.classList.remove("is-placing-object-95");
    objectOverlay31().classList.remove("placement-overlay-95");
    document.getElementById("environmentScreen")?.classList.remove("placement-visible-95");
  }

  setTimeout(() => placement.ghost.remove(), 360);
  objectCreatePlacement95 = null;
  objectCreateHold95 = null;
}

document.addEventListener("pointermove", moveCreatePlacement95, true);
document.addEventListener("pointerup", event => finishCreatePlacement95(event, false), true);
document.addEventListener("pointercancel", event => finishCreatePlacement95(event, true), true);

/* BBP Core v3.7.4 — Concept ⇄ Environment page navigation.
   The existing Concept gesture owns the forward swipe. Environment uses a
   narrow left-edge gesture so grid pan, pinch, drag, and library gestures keep
   priority everywhere else. */
(function bindConceptEnvironmentPageNavigation375() {
  if (document.documentElement.dataset.pageSwipeBound375 === "true") return;
  document.documentElement.dataset.pageSwipeBound375 = "true";

  let edgeSwipe = null;
  const EDGE_START_PX = 30;
  const COMPLETE_DISTANCE_PX = 72;

  document.addEventListener("pointerdown", event => {
    if (currentScreen !== "environment") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.clientX > EDGE_START_PX) return;
    if (event.target.closest("button, input, textarea, select, [role='dialog'], .stage-overlay, .slot-overlay, .options-overlay, .cbv2-environment-library-255")) return;

    edgeSwipe = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startedAt: performance.now()
    };
    document.getElementById("characterBuilderOverlay31")?.classList.add("page-edge-swiping-375");
  }, { passive: true, capture: true });

  document.addEventListener("pointermove", event => {
    if (!edgeSwipe || edgeSwipe.pointerId !== event.pointerId) return;
    const dx = Math.max(0, event.clientX - edgeSwipe.startX);
    const dy = Math.abs(event.clientY - edgeSwipe.startY);
    if (dy > dx * 1.15 && dy > 18) {
      document.getElementById("characterBuilderOverlay31")?.classList.remove("page-edge-swiping-375");
      edgeSwipe = null;
      return;
    }
    const preview = Math.min(dx * 0.36, 42);
    document.getElementById("characterBuilderOverlay31")?.style.setProperty("--page-edge-preview-x-375", `${preview}px`);
  }, { passive: true, capture: true });

  const finish = event => {
    if (!edgeSwipe || edgeSwipe.pointerId !== event.pointerId) return;
    const dx = event.clientX - edgeSwipe.startX;
    const dy = Math.abs(event.clientY - edgeSwipe.startY);
    const elapsed = performance.now() - edgeSwipe.startedAt;
    edgeSwipe = null;
    const overlay = document.getElementById("characterBuilderOverlay31");
    overlay?.classList.remove("page-edge-swiping-375");
    overlay?.style.removeProperty("--page-edge-preview-x-375");

    const deliberateHorizontalSwipe = dx >= COMPLETE_DISTANCE_PX && dx > dy * 1.2 && elapsed < 1100;
    if (deliberateHorizontalSwipe) switchScreen("concept");
  };

  document.addEventListener("pointerup", finish, { passive: true, capture: true });
  document.addEventListener("pointercancel", event => {
    if (!edgeSwipe || edgeSwipe.pointerId !== event.pointerId) return;
    edgeSwipe = null;
    const overlay = document.getElementById("characterBuilderOverlay31");
    overlay?.classList.remove("page-edge-swiping-375");
    overlay?.style.removeProperty("--page-edge-preview-x-375");
  }, { passive: true, capture: true });
})();

/* BBP Core v3.10.55 — Core is the permanent startup workspace. */
(function initializeCoreWorkspace410(){
  currentScreen='environment';
  els.hubScreen?.classList.remove('is-active','is-leaving');
  els.conceptScreen?.classList.remove('is-active','is-leaving');
  els.environmentScreen?.classList.add('is-active','current-environment-mounted-375');
  window.__bbpOpenCurrentEnvironment375?.();
})();

/* BBP Core v3.5 — mount Environment toolbar after all historical patches and
   shared-toolbar definitions have finished loading. */
(function initializeEnvironmentSharedToolbarAfterPatches124() {
  const toolbar = window.BBPSharedToolbar124;
  if (!toolbar) return;
  toolbar.mountEnvironment?.();
  toolbar.bindEnvironment?.();
})();


/* BBP Core v3.11.49 — renderer diagnostics only.
   This panel polls existing public snapshots. It does not monkey-patch RAF,
   canvas APIs, tile selection, camera input, or renderer policy. */
(function initializeBBPRenderDiagnostics429(){
  if(window.__bbpRenderDiagnostics429)return;

  const samples=[];
  const maxSamples=720;
  let previousSnapshot=null;
  let previousPollAt=performance.now();
  let visible=false;

  const gpuInfo=()=>{
    try{
      const canvas=document.createElement('canvas');
      const gl=canvas.getContext('webgl',{powerPreference:'high-performance'})||canvas.getContext('experimental-webgl');
      if(!gl)return {available:false};
      const extension=gl.getExtension('WEBGL_debug_renderer_info');
      return {
        available:true,
        vendor:extension?gl.getParameter(extension.UNMASKED_VENDOR_WEBGL):gl.getParameter(gl.VENDOR),
        renderer:extension?gl.getParameter(extension.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
        version:gl.getParameter(gl.VERSION),
        maxTextureSize:gl.getParameter(gl.MAX_TEXTURE_SIZE)
      };
    }catch(error){return {available:false,error:String(error?.message||error)};}
  };

  const staticInfo={
    generatedAt:new Date().toISOString(),
    userAgent:navigator.userAgent,
    platform:navigator.platform,
    language:navigator.language,
    hardwareConcurrency:navigator.hardwareConcurrency||null,
    deviceMemory:navigator.deviceMemory||null,
    screen:{width:screen.width,height:screen.height,availWidth:screen.availWidth,availHeight:screen.availHeight,colorDepth:screen.colorDepth,pixelDepth:screen.pixelDepth},
    gpu:gpuInfo()
  };

  const root=document.createElement('section');
  root.className='bbp-render-debug-429';
  root.hidden=true;
  root.innerHTML=`
    <header class="bbp-render-debug-head-429">
      <strong>Renderer diagnostics</strong>
      <div><button type="button" data-debug-export-429>Export</button><button type="button" data-debug-close-429>×</button></div>
    </header>
    <pre class="bbp-render-debug-readout-429" aria-live="polite"></pre>
    <footer class="bbp-render-debug-foot-429">Instrumentation only · no quality or renderer policy changes</footer>`;
  document.body.appendChild(root);

  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='bbp-render-debug-toggle-429';
  toggle.textContent='DBG';
  toggle.setAttribute('aria-label','Toggle renderer diagnostics');
  document.body.appendChild(toggle);

  const readout=root.querySelector('.bbp-render-debug-readout-429');
  const finite=value=>Number.isFinite(Number(value))?Number(value):0;
  const formatBytes=value=>{
    const bytes=finite(value);
    if(!bytes)return 'n/a';
    const units=['B','KB','MB','GB'];
    let amount=bytes,index=0;
    while(amount>=1024&&index<units.length-1){amount/=1024;index+=1;}
    return `${amount.toFixed(index?1:0)} ${units[index]}`;
  };
  const frameStats=intervals=>{
    const valid=(intervals||[]).filter(value=>value>0&&value<2000);
    if(!valid.length)return {fps:0,mean:0,p95:0};
    const sorted=[...valid].sort((a,b)=>a-b);
    const mean=valid.reduce((sum,value)=>sum+value,0)/valid.length;
    const p95=sorted[Math.min(sorted.length-1,Math.floor(sorted.length*.95))];
    return {fps:mean?1000/mean:0,mean,p95};
  };

  const collect=()=>{
    const now=performance.now();
    const renderer=window.__bbpWorldRendererSnapshot423?.()||null;
    const runtime=window.__bbpWorldGroupRuntime427||null;
    const memory=performance.memory?{
      usedJSHeapSize:performance.memory.usedJSHeapSize,
      totalJSHeapSize:performance.memory.totalJSHeapSize,
      jsHeapSizeLimit:performance.memory.jsHeapSizeLimit
    }:null;
    const elapsed=Math.max(1,now-previousPollAt);
    const updateDelta=renderer&&previousSnapshot?Math.max(0,finite(renderer.debug?.updateCount)-finite(previousSnapshot.debug?.updateCount)):0;
    const scheduledFps=updateDelta*1000/elapsed;
    const intervals=renderer?.debug?.frameIntervals||[];
    const timing=frameStats(intervals);
    const sample={
      timestamp:new Date().toISOString(),
      elapsedMs:Math.round(now),
      pageVisibility:document.visibilityState,
      visualViewport:window.visualViewport?{width:window.visualViewport.width,height:window.visualViewport.height,scale:window.visualViewport.scale,offsetLeft:window.visualViewport.offsetLeft,offsetTop:window.visualViewport.offsetTop}:null,
      renderer,
      worldGroup:runtime?{
        status:runtime.status,
        provisional:Boolean(runtime.provisional),
        revision:runtime.revision,
        assetId:runtime.assetId||'',
        error:runtime.error||'',
        retryCount:runtime.retryCount||0,
        retryAt:runtime.retryAt||0,
        geometry:runtime.geometry||null,
        manifest:runtime.manifest?{id:runtime.manifest.id,naturalWidth:runtime.manifest.naturalWidth,naturalHeight:runtime.manifest.naturalHeight,tileSize:runtime.manifest.tileSize,levels:(runtime.manifest.levels||[]).map(level=>({width:level.width,height:level.height,rows:level.rows,cols:level.cols}))}:null
      }:null,
      memory,
      derived:{scheduledFps,intervalFps:timing.fps,meanIntervalMs:timing.mean,p95IntervalMs:timing.p95}
    };
    samples.push(sample);
    if(samples.length>maxSamples)samples.shift();
    previousSnapshot=renderer;
    previousPollAt=now;
    return sample;
  };

  const render=sample=>{
    if(!readout)return;
    const renderer=sample.renderer;
    const world=sample.worldGroup;
    if(!renderer){
      readout.textContent='Renderer snapshot unavailable. Open the Environment workspace.';
      return;
    }
    const frame=renderer.debug?.lastFrame||{};
    const states=renderer.debug?.tileStates||{};
    const surfaces=(renderer.surfaces||[]).map(surface=>`${surface.environmentId}: L${surface.currentLevel??'-'}→${surface.desiredLevel??'-'}`).join('\n  ');
    const memory=sample.memory;
    readout.textContent=[
      `Path              ${renderer.surfaces?.some(surface=>surface.environmentId==='__world-group-427')?'World Group':'Single Environment'}`,
      `World Group       ${world?.status||'n/a'}${world?.provisional?' (preview)':''}`,
      `CSS viewport      ${Math.round(renderer.viewportCss?.width||0)} × ${Math.round(renderer.viewportCss?.height||0)}`,
      `Canvas backing    ${renderer.canvas?.width||0} × ${renderer.canvas?.height||0} (${((renderer.canvas?.pixels||0)/1e6).toFixed(2)} MP)` ,
      `DPR / world scale ${(renderer.devicePixelRatio||0).toFixed(2)} / ${(renderer.canvas?.deviceScale||0).toFixed(2)}`,
      `Camera zoom       ${(renderer.cameraScale||0).toFixed(4)} · moving ${renderer.moving?'yes':'no'}`,
      `Frame cost        ${(renderer.lastFrameDuration||0).toFixed(2)} ms last · ${(renderer.averageFrameDuration||0).toFixed(2)} ms avg · ${(renderer.peakFrameDuration||0).toFixed(2)} ms peak`,
      `Observed updates  ${sample.derived.scheduledFps.toFixed(1)}/s · intervals ${sample.derived.intervalFps.toFixed(1)} fps · p95 ${sample.derived.p95IntervalMs.toFixed(1)} ms`,
      `Tile cache        ${renderer.residentTiles||0} resident · ${renderer.debug?.neededTiles||0} needed`,
      `Tile states       ready ${states.ready||0} · loading ${states.loading||0} · pending ${states.pending||0} · error ${states.error||0}`,
      `Last frame draws  ${frame.tilesDrawn||0} tiles · ${frame.previewDraws||0} previews · ${frame.requiredTiles||0} required`,
      `Last frame work   ${frame.tileRequests||0} tile requests · ${frame.shadowPasses||0} shadow passes · ${frame.seamCount||0} seams`,
      `Visual images     ${renderer.visualImages||0} · people ${renderer.renderedPeople||0}`,
      `JS heap           ${memory?`${formatBytes(memory.usedJSHeapSize)} / ${formatBytes(memory.totalJSHeapSize)}`:'not exposed by browser'}`,
      `Surfaces\n  ${surfaces||'none'}`
    ].join('\n');
  };

  const exportReport=()=>{
    const report={
      schema:'bbp-render-diagnostics-v1',
      appVersion:'3.11.51-connected-plates',
      exportedAt:new Date().toISOString(),
      staticInfo,
      current:collect(),
      samples
    };
    const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');
    anchor.href=url;
    anchor.download=`BBP_Render_Debug_${new Date().toISOString().replace(/[:.]/g,'-')}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };

  const setVisible=value=>{
    visible=Boolean(value);
    root.hidden=!visible;
    toggle.classList.toggle('is-active',visible);
    if(visible)render(collect());
  };
  toggle.addEventListener('click',()=>setVisible(!visible));
  root.querySelector('[data-debug-close-429]')?.addEventListener('click',()=>setVisible(false));
  root.querySelector('[data-debug-export-429]')?.addEventListener('click',exportReport);
  document.addEventListener('keydown',event=>{
    if((event.key==='d'||event.key==='D')&&event.altKey&&event.shiftKey){event.preventDefault();setVisible(!visible);}
  });

  const poll=()=>{
    const sample=collect();
    if(visible)render(sample);
  };
  const timer=setInterval(poll,500);
  window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});
  window.__bbpRenderDiagnostics429={toggle:()=>setVisible(!visible),show:()=>setVisible(true),hide:()=>setVisible(false),export:exportReport,getReport:()=>({staticInfo,samples:[...samples],current:collect()})};
})();
