// THE ROAD TO DOOM - REACTIVE CORE APPLICATION ENGINE

(function () {
  "use strict";

  const STORAGE_KEY = "RTD_STATE_V2";
  const DEFAULT_STATE = {
    watchedIds: [],
    ratings: {},
    activeTab: "watchlist",
    filterUniverse: "all",
    sortOrder: "release",
    unwatchedOnly: false,
    essentialOnly: false,
    searchQuery: "",
    spoilersVisible: true,
    soundEnabled: true,
    ambientPlaying: false,
    doomClicks: 0,
    unlockedBadges: [],
    activeTrailerUrl: null,
    selectedItemDetails: null,
    selectedStubForEdit: null,
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Could not load saved state", e);
    }
    return { ...DEFAULT_STATE };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not save state", e);
    }
    updateBadgeStatuses();
  }

  // --- CONSISTENT 16PX STROKE-1.5 ICON SET ---
  const ICONS = {
    play: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    ticket: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>`,
    chevron: `<svg class="w-4 h-4 shrink-0 ui-transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    check: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    starFilled: `<svg class="w-3.5 h-3.5 shrink-0 text-[#d4a24c]" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    printer: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    search: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    eye: `<svg class="w-3.5 h-3.5 shrink-0 text-[#85858b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg class="w-3.5 h-3.5 shrink-0 text-[#85858b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`,
    volumeOn: `<svg class="w-3.5 h-3.5 shrink-0 text-[#85858b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
    volumeOff: `<svg class="w-3.5 h-3.5 shrink-0 text-[#85858b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`,
    music: `<svg class="w-3.5 h-3.5 shrink-0 text-[#85858b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  };

  const VIEW_META = {
    watchlist: {
      title: "Watchlist",
      subtitle: "All MCU films, legacy crossovers, and required multiverse series through Avengers: Doomsday",
    },
    fasttrack: {
      title: "Fast track",
      subtitle: "Direct narrative spine covering the core multiverse setup and Avengers: Doomsday",
    },
    doomsday: {
      title: "Doomsday dossier",
      subtitle: "Theatrical release overview, cast breakdown, reception, and Secret Wars setup",
    },
    characters: {
      title: "Characters",
      subtitle: "Key heroes, variants, and antagonists featured in Avengers: Doomsday",
    },
    wall: {
      title: "Stub wall",
      subtitle: "Collectible ticket stubs and personal notes for every completed title",
    },
    badges: {
      title: "Badges",
      subtitle: "Milestones unlocked across phases, legacy sagas, and narrative tracks",
    },
    lore: {
      title: "Comic lore",
      subtitle: "Background from Secret Wars (1984), Jonathan Hickman's Secret Wars (2015), and Incursions",
    },
    creator: {
      title: "Creator",
      subtitle: "Project notes and developer profile",
    },
  };

  // --- AUDIO SYNTHESIZER (Web Audio API - Zero dependencies) ---
  const AudioEngine = {
    ctx: null,
    ambientOsc: null,
    ambientGain: null,

    init() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.ctx = new AudioContext();
        }
      }
    },

    playClick() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
      } catch (e) {}
    },

    playDoomChime() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const freqs = [220, 277.18, 329.63, 440];
        freqs.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.04);
          gain.gain.setValueAtTime(0.08, now + idx * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + idx * 0.04);
          osc.stop(now + 0.55);
        });
      } catch (e) {}
    },

    playAchievement() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
        notes.forEach((note, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(note, now + i * 0.07);
          gain.gain.setValueAtTime(0.08, now + i * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.25);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + i * 0.07);
          osc.stop(now + i * 0.07 + 0.25);
        });
      } catch (e) {}
    },

    toggleAmbient() {
      this.init();
      if (!this.ctx) return;
      if (state.ambientPlaying) {
        if (this.ambientOsc) {
          try {
            this.ambientGain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);
            setTimeout(() => {
              if (this.ambientOsc) {
                this.ambientOsc.stop();
                this.ambientOsc.disconnect();
                this.ambientOsc = null;
              }
            }, 850);
          } catch (e) {}
        }
        state.ambientPlaying = false;
      } else {
        try {
          if (this.ctx.state === "suspended") {
            this.ctx.resume();
          }
          this.ambientOsc = this.ctx.createOscillator();
          this.ambientGain = this.ctx.createGain();
          this.ambientOsc.type = "sine";
          this.ambientOsc.frequency.setValueAtTime(65.41, this.ctx.currentTime);

          const filter = this.ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(200, this.ctx.currentTime);

          this.ambientGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
          this.ambientGain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 1.5);

          this.ambientOsc.connect(filter);
          filter.connect(this.ambientGain);
          this.ambientGain.connect(this.ctx.destination);
          this.ambientOsc.start();
          state.ambientPlaying = true;
        } catch (e) {
          console.warn(e);
        }
      }
      renderHeaderAudioButton();
    },
  };

  // --- MOBILE SIDEBAR ---
  window.toggleMobileSidebar = function (open) {
    const sidebar = document.getElementById("app-sidebar");
    const overlay = document.getElementById("mobile-drawer-overlay");
    if (!sidebar || !overlay) return;
    if (open) {
      sidebar.classList.remove("-translate-x-full");
      overlay.classList.remove("hidden");
    } else {
      sidebar.classList.add("-translate-x-full");
      overlay.classList.add("hidden");
    }
  };

  // --- COUNTDOWN ENGINE (Secret Wars countdown + Doomsday live status) ---
  function updateCountdown() {
    const target = new Date(window.DOOM_DATA.targetReleaseDate).getTime();
    const doomsdayStart = new Date(window.DOOM_DATA.doomsdayReleaseDate || "2026-12-18T00:00:00Z").getTime();
    const now = new Date().getTime();
    const diff = target - now;
    const doomsdayReleased = now >= doomsdayStart;

    const daysEl = document.getElementById("countdown-days");
    const hoursEl = document.getElementById("countdown-hours");
    const minsEl = document.getElementById("countdown-mins");
    const secsEl = document.getElementById("countdown-secs");
    const sidebarInline = document.getElementById("sidebar-countdown-inline");
    const mobileChip = document.getElementById("mobile-countdown-chip");
    const daysBanner = document.getElementById("doomsday-days-banner");

    if (daysBanner) {
      daysBanner.innerText = doomsdayReleased
        ? "Doomsday in theaters · Dec 18, 2026"
        : "Release: Dec 18, 2026";
    }

    if (diff <= 0) {
      if (daysEl) daysEl.innerText = "00";
      if (hoursEl) hoursEl.innerText = "00";
      if (minsEl) minsEl.innerText = "00";
      if (secsEl) secsEl.innerText = "00";
      if (sidebarInline) sidebarInline.innerText = "Secret Wars out";
      if (mobileChip) mobileChip.innerText = "In theaters";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const dStr = String(days).padStart(2, "0");
    const hStr = String(hours).padStart(2, "0");
    const mStr = String(minutes).padStart(2, "0");
    const sStr = String(seconds).padStart(2, "0");

    if (daysEl) daysEl.innerText = dStr;
    if (hoursEl) hoursEl.innerText = hStr;
    if (minsEl) minsEl.innerText = mStr;
    if (secsEl) secsEl.innerText = sStr;
    if (sidebarInline) sidebarInline.innerText = `SW ${days}d ${hStr}h`;
    if (mobileChip) mobileChip.innerText = doomsdayReleased ? "Doomsday out" : `${days}d left`;
  }

  // --- PROGRESS CALCULATOR ---
  function updateStats() {
    const allItems = window.DOOM_DATA.items;
    const watched = state.watchedIds;

    const totalCount = allItems.length;
    const watchedCount = watched.length;
    const percentage = totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0;

    let totalMinutes = 0;
    let watchedMinutes = 0;

    allItems.forEach((item) => {
      totalMinutes += item.runtime;
      if (watched.includes(item.id)) {
        watchedMinutes += item.runtime;
      }
    });

    const totalHours = Math.floor(totalMinutes / 60);
    const totalMinsRem = totalMinutes % 60;
    const remainingMinutes = totalMinutes - watchedMinutes;
    const remainingHours = Math.floor(remainingMinutes / 60);
    const remainingMinsRem = remainingMinutes % 60;
    const watchedHours = Math.floor(watchedMinutes / 60);
    const watchedMinsRem = watchedMinutes % 60;

    const shortRoadTotal = window.DOOM_DATA.shortRoadIds.length;
    const shortRoadWatched = window.DOOM_DATA.shortRoadIds.filter((id) => watched.includes(id)).length;
    const shortRoadPercentage = Math.round((shortRoadWatched / shortRoadTotal) * 100);

    const progressFill = document.getElementById("global-progress-fill");
    if (progressFill) progressFill.style.width = `${percentage}%`;

    const sidebarPct = document.getElementById("sidebar-percentage");
    if (sidebarPct) sidebarPct.innerText = `${percentage}%`;

    const statCountEl = document.getElementById("stat-watched-count");
    if (statCountEl) statCountEl.innerText = `${watchedCount} / ${totalCount}`;

    const statPctEl = document.getElementById("stat-percentage");
    if (statPctEl) statPctEl.innerText = `${percentage}% of ${totalCount} titles`;

    const statRemainingTimeEl = document.getElementById("stat-remaining-time");
    if (statRemainingTimeEl) statRemainingTimeEl.innerText = `${remainingHours}h ${remainingMinsRem}m`;

    const statTotalRuntimeEl = document.getElementById("stat-total-runtime");
    if (statTotalRuntimeEl) statTotalRuntimeEl.innerText = `of ${totalHours}h ${totalMinsRem}m total`;

    const statWatchedTimeEl = document.getElementById("stat-watched-time");
    if (statWatchedTimeEl) statWatchedTimeEl.innerText = `${watchedHours}h ${watchedMinsRem}m watched`;

    const fastTrackStatEl = document.getElementById("stat-fast-track");
    if (fastTrackStatEl) fastTrackStatEl.innerText = `${shortRoadWatched} / ${shortRoadTotal}`;

    const fastTrackPctEl = document.getElementById("stat-fast-track-pct");
    if (fastTrackPctEl) fastTrackPctEl.innerText = `${shortRoadPercentage}% of direct milestones`;

    const navWatchlistCount = document.getElementById("nav-watchlist-count");
    if (navWatchlistCount) navWatchlistCount.innerText = totalCount;

    const navFastCountEl = document.getElementById("nav-fasttrack-count");
    if (navFastCountEl) navFastCountEl.innerText = shortRoadTotal;

    const navStubCount = document.getElementById("nav-stub-count");
    if (navStubCount) navStubCount.innerText = watchedCount;

    const unlockedCount = window.DOOM_DATA.badges.filter((b) => {
      try {
        return b.condition(state, allItems);
      } catch (e) {
        return false;
      }
    }).length;
    const navBadgesCount = document.getElementById("nav-badges-count");
    if (navBadgesCount) navBadgesCount.innerText = `${unlockedCount}/${window.DOOM_DATA.badges.length}`;
  }

  // --- ITEM TOGGLING ---
  window.toggleWatched = function (itemId) {
    const index = state.watchedIds.indexOf(itemId);
    if (index > -1) {
      state.watchedIds.splice(index, 1);
      AudioEngine.playClick();
    } else {
      state.watchedIds.push(itemId);
      AudioEngine.playDoomChime();
    }
    saveState();
    updateStats();
    renderActiveTab();
    checkBadgesForNotification();
  };

  // --- SPOILER TOGGLING ---
  window.toggleSpoilers = function () {
    state.spoilersVisible = !state.spoilersVisible;
    saveState();
    renderSpoilerButton();
    renderActiveTab();
  };

  function renderSpoilerButton() {
    const btn = document.getElementById("toggle-spoilers-btn");
    if (!btn) return;
    if (state.spoilersVisible) {
      btn.innerHTML = `${ICONS.eye}<span>Spoilers</span>`;
      btn.classList.remove("text-[#85858b]");
      btn.classList.add("text-[#ededed]");
      document.body.classList.remove("spoilers-hidden");
    } else {
      btn.innerHTML = `${ICONS.eyeOff}<span>Hidden</span>`;
      btn.classList.remove("text-[#ededed]");
      btn.classList.add("text-[#85858b]");
      document.body.classList.add("spoilers-hidden");
    }
  }

  // --- SOUND TOGGLING ---
  window.toggleSound = function () {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    renderSoundButton();
  };

  function renderSoundButton() {
    const btn = document.getElementById("toggle-sound-btn");
    if (!btn) return;
    btn.innerHTML = state.soundEnabled
      ? `${ICONS.volumeOn}<span>SFX on</span>`
      : `${ICONS.volumeOff}<span>SFX off</span>`;
  }

  window.toggleAmbientMusic = function () {
    AudioEngine.toggleAmbient();
  };

  function renderHeaderAudioButton() {
    const btn = document.getElementById("toggle-ambient-btn");
    if (!btn) return;
    if (state.ambientPlaying) {
      btn.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-[#34a86e] shrink-0"></span><span>Drone on</span>`;
      btn.classList.add("text-[#ededed]", "border-[rgba(52,168,110,0.4)]");
    } else {
      btn.innerHTML = `${ICONS.music}<span>Drone off</span>`;
      btn.classList.remove("text-[#ededed]", "border-[rgba(52,168,110,0.4)]");
    }
  }

  // --- DOOM MASK EASTER EGG ---
  window.handleDoomMaskClick = function () {
    state.doomClicks = (state.doomClicks || 0) + 1;
    AudioEngine.playDoomChime();

    if (state.doomClicks === 5) {
      showToast("Secret badge unlocked: Kneel Before Doom");
      AudioEngine.playAchievement();
    }
    saveState();
    updateStats();
  };

  // --- FILTER & SORT ---
  window.setFilter = function (filter) {
    state.filterUniverse = filter;
    saveState();
    renderFilterButtons();
    renderWatchlist();
  };

  window.resetAllFilters = function () {
    state.filterUniverse = "all";
    state.unwatchedOnly = false;
    state.essentialOnly = false;
    state.searchQuery = "";
    const searchEl = document.getElementById("title-search-input");
    if (searchEl) searchEl.value = "";
    saveState();
    renderFilterButtons();
    renderUnwatchedButton();
    renderWatchlist();
  };

  window.setSortOrder = function (order) {
    state.sortOrder = order;
    saveState();
    renderWatchlist();
  };

  window.toggleUnwatched = function () {
    state.unwatchedOnly = !state.unwatchedOnly;
    saveState();
    renderUnwatchedButton();
    renderWatchlist();
  };

  function renderUnwatchedButton() {
    const btn = document.getElementById("unwatched-toggle-btn");
    if (!btn) return;
    if (state.unwatchedOnly) {
      btn.classList.add("bg-[#232325]", "border-[rgba(52,168,110,0.45)]", "text-[#ededed]");
      btn.classList.remove("bg-[#141415]", "border-[rgba(237,237,237,0.08)]", "text-[#a1a1a6]");
    } else {
      btn.classList.remove("bg-[#232325]", "border-[rgba(52,168,110,0.45)]", "text-[#ededed]");
      btn.classList.add("bg-[#141415]", "border-[rgba(237,237,237,0.08)]", "text-[#a1a1a6]");
    }
  }

  window.toggleEssentialOnly = function () {
    state.essentialOnly = !state.essentialOnly;
    saveState();
    renderWatchlist();
  };

  window.handleSearch = function (e) {
    state.searchQuery = e.target.value.toLowerCase().trim();
    renderWatchlist();
  };

  // --- TAB NAVIGATION ---
  window.switchTab = function (tabName, silent = false) {
    state.activeTab = tabName;
    if (!silent) {
      AudioEngine.playClick();
    }
    saveState();
    window.toggleMobileSidebar(false);

    document.querySelectorAll(".nav-tab-btn").forEach((btn) => {
      if (btn.dataset.tab === tabName) {
        btn.classList.add("nav-item-active");
        btn.classList.remove("text-[#a1a1a6]", "hover:bg-[#19191b]");
      } else {
        btn.classList.remove("nav-item-active");
        btn.classList.add("text-[#a1a1a6]", "hover:bg-[#19191b]");
      }
    });

    document.querySelectorAll(".tab-content-panel").forEach((panel) => {
      panel.classList.add("hidden");
    });

    const activePanel = document.getElementById(`tab-panel-${tabName}`);
    if (activePanel) {
      activePanel.classList.remove("hidden");
      activePanel.classList.remove("ui-enter");
      void activePanel.offsetWidth;
      activePanel.classList.add("ui-enter");
    }

    const meta = VIEW_META[tabName] || VIEW_META.watchlist;
    const titleEl = document.getElementById("page-view-title");
    const subEl = document.getElementById("page-view-subtitle");
    if (titleEl) titleEl.innerText = meta.title;
    if (subEl) subEl.innerText = meta.subtitle;

    renderActiveTab();
    if (!silent) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  function renderActiveTab() {
    if (state.activeTab === "watchlist") {
      renderWatchlist();
    } else if (state.activeTab === "fasttrack") {
      renderFastTrack();
    } else if (state.activeTab === "doomsday") {
      renderDoomsdayDossier();
    } else if (state.activeTab === "characters") {
      renderCharacters();
    } else if (state.activeTab === "wall") {
      renderStubWall();
    } else if (state.activeTab === "badges") {
      renderBadges();
    } else if (state.activeTab === "lore") {
      renderLore();
    } else if (state.activeTab === "creator") {
      renderCreator();
    }
  }

  // --- CREATOR & SUPPORT RENDER ---
  function renderCreator() {
    const container = document.getElementById("creator-container");
    if (!container) return;

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="lg:col-span-2 surface-card rounded-[12px] p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(237,237,237,0.08)]">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-[10px] bg-[#232325] border border-[rgba(237,237,237,0.12)] flex items-center justify-center text-[16px] font-medium text-[#ededed] font-mono-tabular">
                ST
              </div>
              <div>
                <h2 class="text-[20px] font-medium text-[#ededed]">Sarthak Tiwari</h2>
                <p class="text-[13px] text-[#a1a1a6]">14-year-old developer</p>
              </div>
            </div>
            <span class="text-[12px] font-mono-tabular px-2.5 py-1 rounded-[6px] bg-[#232325] border border-[rgba(237,237,237,0.08)] text-[#a1a1a6]">
              Creator of doomsdaywatch.lol
            </span>
          </div>

          <div class="space-y-3 text-[14px] text-[#a1a1a6] leading-[1.6]">
            <p>
              I am Sarthak Tiwari, a 14-year-old student and developer. I built <span class="text-[#ededed]">The Road to Doom</span> to give Marvel fans a focused watchlist for Avengers: Doomsday and Secret Wars without forcing viewers through dozens of unrelated spin-offs.
            </p>
            <p>
              Every theatrical MCU film, the legacy Spider-Verse and Fox X-Men entries, and only the narratively required series (such as Loki, WandaVision, Agatha All Along, and VisionQuest) are indexed with release order, chronological order, Web Audio synthesis, and ticket stub archiving.
            </p>
          </div>
        </div>

        <div class="surface-card rounded-[12px] p-6 flex flex-col justify-between gap-6">
          <div class="space-y-2">
            <h3 class="text-[16px] font-medium text-[#ededed]">Support the project</h3>
            <p class="text-[13px] text-[#a1a1a6] leading-[1.55]">
              If this watchlist helped you plan your rewatch before Doomsday, you can support future open-source builds via Buy Me A Chai.
            </p>
          </div>

          <div class="pt-2 flex flex-wrap items-center gap-3">
            <a href="https://buymeachai.ezee.li/Sarthakbroke" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-2.5 py-1 rounded-[8px] bg-[#19191b] border border-[rgba(237,237,237,0.16)] hover:border-[rgba(237,237,237,0.28)] ui-transition">
              <img src="https://buymeachai.ezee.li/assets/images/buymeachai-button.png" alt="Buy Me A Chai" width="168" class="block">
            </a>
            <a href="https://github.com/Sarthakfullstack/Doomsdaywatch" target="_blank" rel="noopener noreferrer" class="h-9 px-3.5 rounded-[8px] bg-[#232325] border border-[rgba(237,237,237,0.08)] hover:border-[rgba(237,237,237,0.16)] text-[13px] font-medium text-[#ededed] inline-flex items-center ui-transition">
              Star on GitHub
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // --- FILTER BUTTONS RENDER ---
  function renderFilterButtons() {
    const all = window.DOOM_DATA.items;
    const filters = [
      { id: "all", label: "All titles", count: all.length },
      { id: "essential", label: "Essential road", count: all.filter((i) => i.essential).length },
      { id: "official", label: "Official countdown", count: all.filter((i) => i.officialCountdown).length },
      { id: "mcu", label: "MCU canon", count: all.filter((i) => i.universe === "mcu").length },
      { id: "xmen", label: "Fox mutants", count: all.filter((i) => i.universe === "xmen").length },
      { id: "sony", label: "Sony Spider-Verse", count: all.filter((i) => i.universe === "sony").length },
      { id: "movies", label: "Movies only", count: all.filter((i) => i.type === "movie").length },
      { id: "series", label: "Required series", count: all.filter((i) => i.type === "series").length },
      { id: "phase1", label: "Phase 1", count: all.filter((i) => i.phase === "Phase 1").length },
      { id: "phase2", label: "Phase 2", count: all.filter((i) => i.phase === "Phase 2").length },
      { id: "phase3", label: "Phase 3", count: all.filter((i) => i.phase === "Phase 3").length },
      { id: "phase4", label: "Phase 4", count: all.filter((i) => i.phase === "Phase 4").length },
      { id: "phase5", label: "Phase 5", count: all.filter((i) => i.phase === "Phase 5").length },
      { id: "phase6", label: "Phase 6", count: all.filter((i) => i.phase === "Phase 6").length },
    ];

    const container = document.getElementById("filter-buttons-container");
    if (!container) return;

    container.innerHTML = filters
      .map((f) => {
        const active = state.filterUniverse === f.id;
        return `
        <button
          type="button"
          onclick="window.setFilter('${f.id}')"
          class="h-7 px-2.5 rounded-[6px] text-[12px] font-medium flex items-center gap-1.5 border ui-transition ${
            active
              ? "bg-[#232325] border-[rgba(52,168,110,0.45)] text-[#ededed]"
              : "bg-[#141415] border-[rgba(237,237,237,0.08)] text-[#a1a1a6] hover:text-[#ededed] hover:border-[rgba(237,237,237,0.14)]"
          }">
          ${active ? `<span class="w-1.5 h-1.5 rounded-full bg-[#34a86e] shrink-0"></span>` : ""}
          <span>${f.label}</span>
          <span class="font-mono-tabular text-[11px] text-[#85858b]">${f.count}</span>
        </button>
      `;
      })
      .join("");
  }

  // --- WATCHLIST RENDER ENGINE ---
  function renderWatchlist() {
    const listContainer = document.getElementById("watchlist-items-container");
    if (!listContainer) return;

    let items = [...window.DOOM_DATA.items];

    if (state.filterUniverse === "essential") {
      items = items.filter((i) => i.essential);
    } else if (state.filterUniverse === "official") {
      items = items.filter((i) => i.officialCountdown);
    } else if (state.filterUniverse === "mcu") {
      items = items.filter((i) => i.universe === "mcu");
    } else if (state.filterUniverse === "xmen") {
      items = items.filter((i) => i.universe === "xmen");
    } else if (state.filterUniverse === "sony") {
      items = items.filter((i) => i.universe === "sony");
    } else if (state.filterUniverse === "movies") {
      items = items.filter((i) => i.type === "movie");
    } else if (state.filterUniverse === "series") {
      items = items.filter((i) => i.type === "series");
    } else if (state.filterUniverse.startsWith("phase")) {
      const phaseNum = state.filterUniverse.replace("phase", "Phase ");
      items = items.filter((i) => i.phase === phaseNum);
    }

    if (state.unwatchedOnly) {
      items = items.filter((i) => !state.watchedIds.includes(i.id));
    }

    if (state.essentialOnly) {
      items = items.filter((i) => i.essential);
    }

    if (state.searchQuery) {
      const q = state.searchQuery;
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.year.toString().includes(q) ||
          (i.synopsis && i.synopsis.toLowerCase().includes(q)) ||
          (i.keyCharacters && i.keyCharacters.some((c) => c.toLowerCase().includes(q))) ||
          (i.doomConnection && i.doomConnection.toLowerCase().includes(q))
      );
    }

    if (state.sortOrder === "release") {
      items.sort((a, b) => new Date(a.releaseDate) - new Date(b.releaseDate));
    } else if (state.sortOrder === "story") {
      items.sort((a, b) => a.storyOrder - b.storyOrder);
    } else if (state.sortOrder === "newest") {
      items.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
    } else if (state.sortOrder === "title") {
      items.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (items.length === 0) {
      listContainer.innerHTML = `
        <div class="surface-card rounded-[12px] p-8 text-center space-y-3">
          <div class="w-9 h-9 rounded-[8px] bg-[#232325] border border-[rgba(237,237,237,0.08)] mx-auto flex items-center justify-center text-[#85858b]">
            ${ICONS.search}
          </div>
          <div>
            <h3 class="text-[15px] font-medium text-[#ededed]">No matching titles</h3>
            <p class="text-[13px] text-[#85858b] mt-1">Adjust your search terms or clear active filters</p>
          </div>
          <button type="button" onclick="window.resetAllFilters()" class="h-9 px-4 rounded-[8px] bg-[#ededed] hover:bg-white text-[13px] font-medium text-[#141415] ui-transition">Reset filters</button>
        </div>
      `;
      return;
    }

    function getGroupLabel(it) {
      if (state.sortOrder === "story") {
        if (it.storyOrder <= 23) return "Infinity Saga — Earth-616 chronology";
        if (it.storyOrder < 31.1) return "Multiverse Saga — Post-Endgame and early Phase 4";
        if (it.storyOrder < 32) return "Multiverse side quest — Raimi and Webb Spider-Verse";
        if (it.storyOrder < 38.01) return "Multiverse Saga — Incursions and cosmic threats";
        if (it.storyOrder < 39) return "Multiverse side quest — Fox X-Men and Deadpool (Earth-10005)";
        return "Road to Doomsday — Final convergence (Phase 5 and 6)";
      }
      const singleUniverseView =
        state.filterUniverse === "mcu" ||
        state.filterUniverse === "xmen" ||
        state.filterUniverse === "sony" ||
        state.filterUniverse.startsWith("phase");
      if (singleUniverseView) {
        return it.phase || "Multiverse and legacy";
      }
      if (it.year <= 2007) return "Pre-MCU legacy era (2000–2007)";
      if (it.year <= 2019) return "Infinity Saga era (2008–2019)";
      return "Multiverse Saga era (2020–2027)";
    }

    let html = "";
    let currentGroup = null;

    items.forEach((item) => {
      const isWatched = state.watchedIds.includes(item.id);
      const isShortRoad = window.DOOM_DATA.shortRoadIds.includes(item.id);
      const hours = Math.floor(item.runtime / 60);
      const mins = item.runtime % 60;
      const timeStr = `${hours}h ${String(mins).padStart(2, "0")}m`;
      const universeLabel = item.universe === "mcu" ? "MCU" : item.universe === "xmen" ? "Fox X-Men" : "Sony";

      const groupKey = getGroupLabel(item);
      if (groupKey !== currentGroup && state.sortOrder !== "newest" && state.sortOrder !== "title") {
        currentGroup = groupKey;
        const groupItems = items.filter((it) => getGroupLabel(it) === currentGroup);
        const groupWatched = groupItems.filter((it) => state.watchedIds.includes(it.id)).length;

        html += `
          <div class="pt-6 pb-2 flex items-baseline justify-between gap-3 px-1">
            <h3 class="text-[13px] font-medium text-[#a1a1a6]">${currentGroup}</h3>
            <span class="text-[12px] font-mono-tabular text-[#85858b]">${groupWatched} / ${groupItems.length} watched</span>
          </div>
        `;
      }

      html += `
        <div class="surface-card rounded-[12px] overflow-hidden ui-transition hover:border-[rgba(237,237,237,0.14)]" id="card-item-${item.id}">
          <div class="flex items-center gap-3 px-4 py-3">
            <!-- Checkbox -->
            <button
              type="button"
              onclick="window.toggleWatched('${item.id}')"
              class="shrink-0 w-5 h-5 rounded-[6px] border flex items-center justify-center ui-transition ${
                isWatched
                  ? "bg-[#34a86e] border-[#34a86e] text-[#0f0f10]"
                  : "bg-[#141415] border-[rgba(237,237,237,0.16)] hover:border-[rgba(237,237,237,0.3)] text-transparent"
              }"
              aria-label="Mark ${item.title} as watched">
              ${ICONS.check}
            </button>

            <!-- Title & inline metadata -->
            <div class="min-w-0 flex-1 cursor-pointer" onclick="window.toggleCardDetails('${item.id}')">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                ${isShortRoad ? `<span class="w-1.5 h-1.5 rounded-full bg-[#34a86e] shrink-0" title="Essential Fast Track milestone"></span>` : ""}
                <h4 class="text-[14px] font-medium ${isWatched ? "text-[#85858b] line-through" : "text-[#ededed]"}">
                  ${item.title}
                </h4>
                <span class="text-[12px] font-mono-tabular text-[#85858b]">${item.year}</span>
                ${
                  item.type === "series"
                    ? `<span class="text-[11px] px-1.5 py-0.5 rounded-[4px] bg-[#232325] border border-[rgba(237,237,237,0.08)] text-[#a1a1a6]">Series</span>`
                    : ""
                }
                ${
                  item.officialCountdown
                    ? `<span class="text-[11px] px-1.5 py-0.5 rounded-[4px] bg-[#141415] border border-[rgba(237,237,237,0.08)] text-[#85858b]">Official list</span>`
                    : ""
                }
              </div>
              <div class="flex flex-wrap items-center gap-2 mt-0.5 text-[12px] text-[#85858b]">
                <span>${universeLabel}</span>
                <span>·</span>
                <span>${item.phase}</span>
                ${item.incursionRisk && item.incursionRisk !== "None" ? `<span>·</span><span>Incursion: ${item.incursionRisk}</span>` : ""}
              </div>
            </div>

            <!-- Right-aligned runtime & actions -->
            <div class="flex items-center gap-1 shrink-0">
              <span class="hidden sm:inline-block w-16 text-right font-mono-tabular text-[12px] text-[#85858b] mr-2">${timeStr}</span>

              ${
                item.trailerUrl
                  ? `
                <button
                  type="button"
                  onclick="window.openTrailerModal('${item.trailerUrl}', '${encodeURIComponent(item.title)}')"
                  title="Watch trailer"
                  aria-label="Watch trailer for ${item.title}"
                  class="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#85858b] hover:text-[#ededed] hover:bg-[#232325] ui-transition">
                  ${ICONS.play}
                </button>
              `
                  : ""
              }

              <button
                type="button"
                onclick="window.openStubEditor('${item.id}')"
                title="Edit stub and rating"
                aria-label="Edit stub for ${item.title}"
                class="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#85858b] hover:text-[#ededed] hover:bg-[#232325] ui-transition">
                ${ICONS.ticket}
              </button>

              <button
                type="button"
                onclick="window.toggleCardDetails('${item.id}')"
                aria-label="Toggle details for ${item.title}"
                class="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#85858b] hover:text-[#ededed] hover:bg-[#232325] ui-transition"
                id="toggle-btn-${item.id}">
                <span id="arrow-${item.id}" class="inline-flex ui-transition">${ICONS.chevron}</span>
              </button>
            </div>
          </div>

          <!-- Expandable Dossier Drawer -->
          <div class="hidden border-t border-[rgba(237,237,237,0.08)] bg-[#141415] p-4 space-y-4" id="details-${item.id}">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 class="text-[12px] font-medium text-[#85858b] mb-1">Synopsis</h5>
                <p class="text-[13px] text-[#a1a1a6] leading-[1.55] spoiler-text">${item.synopsis || "No synopsis available."}</p>
              </div>
              <div>
                <h5 class="text-[12px] font-medium text-[#85858b] mb-1">Connection to Avengers: Doomsday</h5>
                <p class="text-[13px] text-[#ededed] leading-[1.55] spoiler-text">${item.doomConnection || "Key character progression and multiversal groundwork."}</p>
              </div>
            </div>

            ${
              item.postCredits && item.postCredits !== "None"
                ? `
              <div class="pt-3 border-t border-[rgba(237,237,237,0.08)]">
                <h5 class="text-[12px] font-medium text-[#85858b] mb-1">Post-credits scene</h5>
                <p class="text-[13px] text-[#a1a1a6] leading-[1.5] spoiler-text">${item.postCredits}</p>
              </div>
            `
                : ""
            }

            ${
              item.keyCharacters && item.keyCharacters.length > 0
                ? `
              <div class="pt-3 border-t border-[rgba(237,237,237,0.08)]">
                <h5 class="text-[12px] font-medium text-[#85858b] mb-2">Key characters</h5>
                <div class="flex flex-wrap gap-1.5">
                  ${item.keyCharacters
                    .map(
                      (char) => `<span class="text-[12px] px-2 py-0.5 rounded-[4px] bg-[#19191b] border border-[rgba(237,237,237,0.08)] text-[#a1a1a6]">${char}</span>`
                    )
                    .join("")}
                </div>
              </div>
            `
                : ""
            }

            ${
              state.ratings[item.id]
                ? `
              <div class="pt-3 border-t border-[rgba(237,237,237,0.08)] flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <div class="flex items-center gap-2">
                  <span class="inline-flex items-center gap-0.5">${ICONS.starFilled.repeat(state.ratings[item.id].rating || 0)}</span>
                  ${state.ratings[item.id].review ? `<span class="text-[#a1a1a6]">"${state.ratings[item.id].review}"</span>` : ""}
                </div>
                <button type="button" onclick="window.openStubEditor('${item.id}')" class="text-[#ededed] hover:underline">Edit stub</button>
              </div>
            `
                : ""
            }
          </div>
        </div>
      `;
    });

    listContainer.innerHTML = html;
  }

  window.toggleCardDetails = function (itemId) {
    const details = document.getElementById(`details-${itemId}`);
    const arrow = document.getElementById(`arrow-${itemId}`);
    if (details) {
      if (details.classList.contains("hidden")) {
        details.classList.remove("hidden");
        if (arrow) arrow.classList.add("rotate-180");
      } else {
        details.classList.add("hidden");
        if (arrow) arrow.classList.remove("rotate-180");
      }
    }
  };

  // --- FAST TRACK SHORT ROAD RENDER ---
  function renderFastTrack() {
    const container = document.getElementById("fasttrack-items-container");
    if (!container) return;

    const shortIds = window.DOOM_DATA.shortRoadIds;
    const allItems = window.DOOM_DATA.items;
    const fastItems = shortIds.map((id) => allItems.find((i) => i.id === id)).filter(Boolean);

    const totalFastRuntime = fastItems.reduce((acc, it) => acc + it.runtime, 0);
    const totalFastHours = Math.floor(totalFastRuntime / 60);
    const totalFastMins = totalFastRuntime % 60;
    const completedCount = fastItems.filter((i) => state.watchedIds.includes(i.id)).length;

    let html = `
      <div class="surface-card rounded-[12px] p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div class="space-y-1.5">
          <div class="flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-[#34a86e]"></span>
            <h3 class="text-[16px] font-medium text-[#ededed]">Shortest narrative path (${fastItems.length} milestones)</h3>
          </div>
          <p class="text-[13px] text-[#a1a1a6]">
            Total runtime: <span class="font-mono-tabular text-[#ededed]">${totalFastHours}h ${totalFastMins}m</span> across the core multiversal spine leading into Doomsday.
          </p>
          <button
            type="button"
            onclick="window.setFilter('official'); window.switchTab('watchlist');"
            class="mt-1 inline-flex items-center gap-1.5 text-[12px] text-[#a1a1a6] hover:text-[#ededed] underline underline-offset-4">
            Compare with Disney+ Official Countdown list
          </button>
        </div>

        <div class="text-left sm:text-right">
          <div class="text-[24px] font-medium text-[#ededed] font-mono-tabular leading-none">${completedCount} / ${fastItems.length}</div>
          <div class="text-[12px] text-[#85858b] mt-1">Milestones completed</div>
        </div>
      </div>

      <div class="space-y-3 relative before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-px before:bg-[rgba(237,237,237,0.08)]">
    `;

    fastItems.forEach((item, index) => {
      const isWatched = state.watchedIds.includes(item.id);
      const hours = Math.floor(item.runtime / 60);
      const mins = item.runtime % 60;

      html += `
        <div class="relative flex items-start gap-4">
          <div class="relative z-10 w-8 h-8 rounded-full border flex shrink-0 items-center justify-center font-mono-tabular text-[12px] ui-transition ${
            isWatched
              ? "bg-[#34a86e] border-[#34a86e] text-[#0f0f10] font-medium"
              : "bg-[#19191b] border-[rgba(237,237,237,0.14)] text-[#a1a1a6]"
          }">
            ${index + 1}
          </div>

          <div class="surface-card flex-1 rounded-[12px] p-4 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 class="text-[15px] font-medium ${isWatched ? "text-[#85858b] line-through" : "text-[#ededed]"}">
                  ${item.title}
                </h4>
                <div class="flex items-center gap-2 text-[12px] font-mono-tabular text-[#85858b] mt-0.5">
                  <span>${item.year}</span>
                  <span>·</span>
                  <span>${hours}h ${String(mins).padStart(2, "0")}m</span>
                  <span>·</span>
                  <span>${item.type === "series" ? "Series" : "Movie"}</span>
                </div>
              </div>

              <button
                type="button"
                onclick="window.toggleWatched('${item.id}')"
                class="h-8 px-3 text-[12px] font-medium rounded-[8px] ui-transition ${
                  isWatched
                    ? "bg-[#232325] border border-[rgba(52,168,110,0.4)] text-[#ededed]"
                    : "bg-[#ededed] hover:bg-white text-[#141415]"
                }">
                ${isWatched ? "Watched" : "Mark watched"}
              </button>
            </div>

            <p class="text-[13px] text-[#a1a1a6] leading-[1.55] spoiler-text">${item.doomConnection}</p>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }

  // --- DOOMSDAY DOSSIER RENDER ---
  function renderDoomsdayDossier() {
    const container = document.getElementById("doomsday-dossier-container");
    if (!container) return;

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Key Specs -->
        <div class="surface-card rounded-[12px] p-6 space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 class="text-[22px] font-medium text-[#ededed]">Avengers: Doomsday</h2>
              <p class="text-[13px] text-[#a1a1a6] mt-1">
                Directed by Anthony and Joe Russo · Written by Stephen McFeely and Michael Waldron · Marvel Studios
              </p>
            </div>
            <span class="text-[12px] font-mono-tabular px-2.5 py-1 rounded-[6px] bg-[#232325] border border-[rgba(52,168,110,0.4)] text-[#4cc38a] flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[#34a86e]"></span>
              In theaters
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[rgba(237,237,237,0.08)]">
            <div>
              <span class="block text-[12px] text-[#85858b]">Release date</span>
              <span class="text-[14px] font-medium text-[#ededed] font-mono-tabular mt-0.5 block">Dec 18, 2026</span>
            </div>
            <div>
              <span class="block text-[12px] text-[#85858b]">Runtime</span>
              <span class="text-[14px] font-medium text-[#ededed] font-mono-tabular mt-0.5 block">150 min (153 PLF)</span>
            </div>
            <div>
              <span class="block text-[12px] text-[#85858b]">Antagonist</span>
              <span class="text-[14px] font-medium text-[#ededed] mt-0.5 block">Victor Von Doom (RDJ)</span>
            </div>
            <div>
              <span class="block text-[12px] text-[#85858b]">Next chapter</span>
              <span class="text-[14px] font-medium text-[#ededed] font-mono-tabular mt-0.5 block">Secret Wars · Dec 17, 2027</span>
            </div>
          </div>
        </div>

        <!-- Trailer Section -->
        <div class="surface-card rounded-[12px] p-5 space-y-3">
          <h3 class="text-[14px] font-medium text-[#ededed]">Official trailer</h3>
          <div class="aspect-video w-full overflow-hidden rounded-[8px] border border-[rgba(237,237,237,0.08)] bg-black">
            <iframe
              src="https://www.youtube-nocookie.com/embed/-JrbS8ZpTFQ?rel=0"
              title="Avengers: Doomsday trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              class="h-full w-full">
            </iframe>
          </div>
        </div>

        <!-- Release Briefing & Spoiler-Guarded Breakdown -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="surface-card p-5 rounded-[12px] space-y-2">
            <h4 class="text-[15px] font-medium text-[#ededed]">Theatrical reception</h4>
            <p class="text-[13px] text-[#a1a1a6] leading-[1.6]">
              Opened globally on December 18, 2026 (with December 17 previews in India and international markets). Reviews praise Robert Downey Jr.'s Doctor Doom and the multi-universe crossover scale while noting the heavy setup load ahead of Secret Wars.
            </p>
          </div>

          <div class="surface-card p-5 rounded-[12px] space-y-2">
            <h4 class="text-[15px] font-medium text-[#ededed]">Mid-credits &amp; Secret Wars</h4>
            <p class="text-[13px] text-[#a1a1a6] leading-[1.6] spoiler-text">
              The credits open with a dedicated tribute to Sir Patrick Stewart. A mid-credits scene brings an Earth-1438 Iron Man variant (RDJ) onto Battleworld with memories of the collapsed multiverse, setting up Doom vs. Stark in Secret Wars.
            </p>
          </div>

          <div class="surface-card p-5 rounded-[12px] space-y-2">
            <h4 class="text-[15px] font-medium text-[#ededed]">Infinity Vision stinger</h4>
            <p class="text-[13px] text-[#a1a1a6] leading-[1.6] spoiler-text">
              Exclusive to Infinity Vision and select PLF screenings, a brief final post-credits shot shows an army of Red Hulks riding prehistoric creatures (including Devil Dinosaur) inside the Savage Land region of Battleworld.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // --- CHARACTERS MATRIX RENDER ---
  function renderCharacters() {
    const container = document.getElementById("characters-matrix-container");
    if (!container) return;

    const chars = window.DOOM_DATA.characters;

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${chars
          .map(
            (c) => `
          <div class="surface-card rounded-[12px] p-5 flex flex-col justify-between gap-4">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h4 class="text-[15px] font-medium text-[#ededed]">${c.name}</h4>
                  <p class="text-[13px] text-[#a1a1a6]">${c.actor}</p>
                </div>
                <span class="text-[11px] font-mono-tabular px-2 py-0.5 rounded-[4px] bg-[#232325] border border-[rgba(237,237,237,0.08)] text-[#a1a1a6] shrink-0">
                  ${c.threatLevel}
                </span>
              </div>

              <div class="space-y-1.5 text-[12px] pt-2 border-t border-[rgba(237,237,237,0.08)]">
                <div class="flex gap-2">
                  <span class="text-[#85858b] min-w-[68px]">Universe</span>
                  <span class="text-[#ededed]">${c.universe}</span>
                </div>
                <div class="flex gap-2">
                  <span class="text-[#85858b] min-w-[68px]">Status</span>
                  <span class="text-[#a1a1a6]">${c.status}</span>
                </div>
              </div>

              <div class="p-3 rounded-[8px] bg-[#141415] border border-[rgba(237,237,237,0.08)] text-[13px] text-[#a1a1a6] leading-[1.55]">
                ${c.mcuRole}
              </div>
            </div>

            <div class="pt-3 border-t border-[rgba(237,237,237,0.08)]">
              <span class="text-[12px] text-[#85858b] block mb-1.5">Key appearances</span>
              <div class="flex flex-wrap gap-1.5">
                ${c.essentialAppearances.map((app) => `<span class="text-[11px] px-2 py-0.5 bg-[#232325] rounded-[4px] text-[#a1a1a6] border border-[rgba(237,237,237,0.08)]">${app}</span>`).join("")}
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // --- STUB WALL & TICKET GENERATOR ---
  function renderStubWall() {
    const container = document.getElementById("stub-wall-container");
    if (!container) return;

    const watchedItems = window.DOOM_DATA.items.filter((i) => state.watchedIds.includes(i.id));

    if (watchedItems.length === 0) {
      container.innerHTML = `
        <div class="surface-card rounded-[12px] p-10 text-center space-y-4">
          <div class="w-10 h-10 rounded-[8px] bg-[#232325] border border-[rgba(237,237,237,0.08)] mx-auto flex items-center justify-center text-[#85858b]">
            ${ICONS.ticket}
          </div>
          <div class="space-y-1">
            <h3 class="text-[16px] font-medium text-[#ededed]">Your stub wall is empty</h3>
            <p class="text-[13px] text-[#85858b] max-w-md mx-auto">
              Mark titles as watched to generate ticket stubs, record watch dates, and save your own ratings.
            </p>
          </div>
          <button type="button" onclick="window.switchTab('watchlist')" class="h-9 px-4 bg-[#ededed] hover:bg-white text-[13px] font-medium rounded-[8px] text-[#141415] ui-transition">
            Open watchlist
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
        <span class="text-[13px] font-mono-tabular text-[#85858b]">${watchedItems.length} stubs collected</span>
        <button type="button" onclick="window.printStubWall()" class="h-8 px-3 bg-[#232325] border border-[rgba(237,237,237,0.08)] hover:border-[rgba(237,237,237,0.16)] text-[12px] font-medium rounded-[8px] text-[#ededed] flex items-center gap-2 ui-transition no-print">
          ${ICONS.printer}
          <span>Print stubs</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4" id="printable-stub-wall">
        ${watchedItems
          .map((item, idx) => {
            const userRating = state.ratings[item.id] || { rating: 5, review: "", dateWatched: "2026" };
            const stars = ICONS.starFilled.repeat(Math.max(1, Math.min(5, userRating.rating || 5)));
            const ticketNo = String(idx + 1).padStart(4, "0");
            return `
            <div class="ticket-stub rounded-[12px] p-5 flex flex-col justify-between gap-4">
              <div class="ticket-notch-left"></div>
              <div class="ticket-notch-right"></div>

              <div>
                <div class="flex items-start justify-between gap-3 pb-3 mb-3 border-b border-[rgba(237,237,237,0.08)]">
                  <div class="min-w-0">
                    <span class="text-[11px] font-mono-tabular text-[#34a86e] block mb-0.5">Admit one · #${ticketNo}</span>
                    <h4 class="text-[16px] font-medium text-[#ededed] truncate">${item.title}</h4>
                    <span class="text-[12px] font-mono-tabular text-[#85858b]">${item.year} · ${item.phase}</span>
                  </div>
                  <div class="text-right shrink-0">
                    <div class="inline-flex items-center gap-0.5">${stars}</div>
                    <span class="block text-[11px] font-mono-tabular text-[#85858b] mt-1">${userRating.dateWatched || "Watched"}</span>
                  </div>
                </div>

                <p class="text-[13px] leading-[1.55] ${userRating.review ? "text-[#a1a1a6]" : "text-[#85858b]"}">
                  ${userRating.review ? `"${userRating.review}"` : "No review note added"}
                </p>
              </div>

              <div class="pt-3 border-t border-dashed border-[rgba(237,237,237,0.12)] flex items-center justify-between text-[12px] text-[#85858b]">
                <span class="font-mono-tabular">Earth-616 archive</span>
                <button type="button" onclick="window.openStubEditor('${item.id}')" class="text-[#ededed] hover:underline no-print">
                  Edit stub
                </button>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  window.printStubWall = function () {
    window.print();
  };

  // --- STUB EDITOR MODAL ---
  window.openStubEditor = function (itemId) {
    const item = window.DOOM_DATA.items.find((i) => i.id === itemId);
    if (!item) return;

    state.selectedStubForEdit = itemId;
    const current = state.ratings[itemId] || { rating: 5, review: "", dateWatched: new Date().toISOString().split("T")[0] };

    const modal = document.getElementById("stub-editor-modal");
    const content = document.getElementById("stub-editor-content");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="surface-card rounded-[16px] p-6 bg-[#19191b]">
        <h3 class="text-[18px] font-medium text-[#ededed]">${item.title}</h3>
        <p class="text-[13px] text-[#85858b] mt-0.5 mb-5">Update rating, watch date, and personal note</p>

        <div class="space-y-4">
          <div>
            <label for="stub-rating-select" class="block text-[12px] font-medium text-[#a1a1a6] mb-1.5">Rating</label>
            <select id="stub-rating-select" class="w-full h-9 bg-[#141415] border border-[rgba(237,237,237,0.08)] rounded-[8px] px-3 text-[13px] text-[#ededed] focus:border-[#34a86e] outline-none">
              <option value="5" ${current.rating == 5 ? "selected" : ""}>5 / 5 — Essential</option>
              <option value="4" ${current.rating == 4 ? "selected" : ""}>4 / 5 — Great</option>
              <option value="3" ${current.rating == 3 ? "selected" : ""}>3 / 5 — Good</option>
              <option value="2" ${current.rating == 2 ? "selected" : ""}>2 / 5 — Fair</option>
              <option value="1" ${current.rating == 1 ? "selected" : ""}>1 / 5 — Skip</option>
            </select>
          </div>

          <div>
            <label for="stub-date-input" class="block text-[12px] font-medium text-[#a1a1a6] mb-1.5">Date watched</label>
            <input type="date" id="stub-date-input" value="${current.dateWatched || ""}" class="w-full h-9 bg-[#141415] border border-[rgba(237,237,237,0.08)] rounded-[8px] px-3 text-[13px] font-mono-tabular text-[#ededed] focus:border-[#34a86e] outline-none"/>
          </div>

          <div>
            <label for="stub-review-input" class="block text-[12px] font-medium text-[#a1a1a6] mb-1.5">Notes</label>
            <textarea id="stub-review-input" rows="3" placeholder="Write a short note or favorite scene" class="w-full bg-[#141415] border border-[rgba(237,237,237,0.08)] rounded-[8px] p-3 text-[13px] text-[#ededed] placeholder:text-[#85858b] focus:border-[#34a86e] outline-none">${current.review || ""}</textarea>
          </div>

          <div class="flex items-center justify-end gap-2 pt-3 border-t border-[rgba(237,237,237,0.08)]">
            <button type="button" onclick="window.closeStubEditor()" class="h-9 px-3.5 text-[13px] text-[#a1a1a6] hover:text-[#ededed]">Cancel</button>
            <button type="button" onclick="window.saveStubDetails('${itemId}')" class="h-9 px-4 bg-[#ededed] hover:bg-white text-[13px] font-medium text-[#141415] rounded-[8px] ui-transition">Save stub</button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  };

  window.closeStubEditor = function () {
    const modal = document.getElementById("stub-editor-modal");
    if (modal) modal.classList.add("hidden");
  };

  window.saveStubDetails = function (itemId) {
    const rating = parseInt(document.getElementById("stub-rating-select").value, 10) || 5;
    const dateWatched = document.getElementById("stub-date-input").value;
    const review = document.getElementById("stub-review-input").value.trim();

    state.ratings[itemId] = { rating, dateWatched, review };
    if (!state.watchedIds.includes(itemId)) {
      state.watchedIds.push(itemId);
    }
    saveState();
    closeStubEditor();
    updateStats();
    renderActiveTab();
    checkBadgesForNotification();
    showToast("Ticket stub saved");
  };

  // --- BADGES RENDER ---
  function formatBadgeTitle(raw) {
    if (!raw) return "";
    return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
  }

  function renderBadges() {
    const container = document.getElementById("badges-container");
    if (!container) return;

    const badges = window.DOOM_DATA.badges;
    const allItems = window.DOOM_DATA.items;

    let unlockedCount = 0;

    const badgeCards = badges.map((badge) => {
      let isUnlocked = false;
      try {
        isUnlocked = badge.condition(state, allItems);
      } catch (e) {
        console.warn(e);
      }

      if (isUnlocked) unlockedCount++;

      return `
        <div class="surface-card rounded-[12px] p-4 flex flex-col justify-between gap-2 ${
          isUnlocked ? "border-[rgba(52,168,110,0.4)]" : "opacity-65"
        }">
          <div class="flex items-center justify-between gap-3">
            <span class="text-[14px] font-medium flex items-center gap-2 ${isUnlocked ? "text-[#ededed]" : "text-[#a1a1a6]"}">
              <span class="w-1.5 h-1.5 rounded-full ${isUnlocked ? "bg-[#34a86e]" : "bg-[#85858b]/40"}"></span>
              ${formatBadgeTitle(badge.title)}
            </span>
            <span class="text-[11px] font-mono-tabular px-2 py-0.5 rounded-[4px] ${
              isUnlocked ? "bg-[#232325] text-[#4cc38a] border border-[rgba(52,168,110,0.35)]" : "bg-[#141415] text-[#85858b] border border-[rgba(237,237,237,0.08)]"
            }">
              ${isUnlocked ? "Unlocked" : "Locked"}
            </span>
          </div>
          <p class="text-[13px] text-[#a1a1a6] leading-[1.5]">${badge.description}</p>
        </div>
      `;
    });

    const pct = Math.round((unlockedCount / badges.length) * 100);

    container.innerHTML = `
      <div class="surface-card rounded-[12px] p-5 mb-5 space-y-3">
        <div class="flex items-center justify-between gap-4">
          <span class="text-[13px] text-[#a1a1a6]">Achievement progress</span>
          <span class="text-[14px] font-mono-tabular text-[#ededed]">${unlockedCount} / ${badges.length} (${pct}%)</span>
        </div>
        <div class="h-1.5 w-full rounded-full bg-[#141415] overflow-hidden">
          <div class="h-full bg-[#34a86e] transition-[width] duration-300" style="width: ${pct}%"></div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${badgeCards.join("")}
      </div>
    `;
  }

  function updateBadgeStatuses() {
    if (!window.DOOM_DATA || !Array.isArray(window.DOOM_DATA.badges)) return;
    if (!Array.isArray(state.unlockedBadges)) {
      state.unlockedBadges = [];
    }
  }

  function checkBadgesForNotification() {
    if (!window.DOOM_DATA || !Array.isArray(window.DOOM_DATA.badges)) return;
    if (!Array.isArray(state.unlockedBadges)) {
      state.unlockedBadges = [];
    }
    const allItems = window.DOOM_DATA.items;
    const newlyUnlocked = [];

    window.DOOM_DATA.badges.forEach((badge) => {
      try {
        const isUnlocked = badge.condition(state, allItems);
        if (isUnlocked && !state.unlockedBadges.includes(badge.id)) {
          state.unlockedBadges.push(badge.id);
          newlyUnlocked.push(badge);
        }
      } catch (e) {}
    });

    if (newlyUnlocked.length > 0) {
      saveState();
      AudioEngine.playAchievement();
      showToast(`Badge unlocked: ${formatBadgeTitle(newlyUnlocked[0].title)}`);
    }
  }

  // --- COMIC LORE RENDER ---
  function renderLore() {
    const container = document.getElementById("comic-lore-container");
    if (!container) return;

    const lore = window.DOOM_DATA.lore;

    container.innerHTML = `
      <div class="space-y-4">
        <div class="surface-card rounded-[12px] p-6 space-y-4">
          <div>
            <span class="text-[12px] text-[#85858b]">Primary comic inspiration</span>
            <h3 class="text-[18px] font-medium text-[#ededed] mt-0.5">${lore.secretWars2015.title}</h3>
          </div>
          <p class="text-[14px] text-[#a1a1a6] leading-[1.6]">${lore.secretWars2015.summary}</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <div class="p-4 rounded-[8px] bg-[#141415] border border-[rgba(237,237,237,0.08)] space-y-1.5">
              <h4 class="text-[13px] font-medium text-[#ededed]">God Emperor Doom</h4>
              <p class="text-[13px] text-[#a1a1a6] leading-[1.55]">${lore.secretWars2015.godEmperorDoom}</p>
            </div>

            <div class="p-4 rounded-[8px] bg-[#141415] border border-[rgba(237,237,237,0.08)] space-y-1.5">
              <h4 class="text-[13px] font-medium text-[#ededed]">The resolution</h4>
              <p class="text-[13px] text-[#a1a1a6] leading-[1.55]">${lore.secretWars2015.theResolution}</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="surface-card rounded-[12px] p-6 space-y-2.5">
            <span class="text-[12px] text-[#85858b]">1984 crossover origin</span>
            <h3 class="text-[16px] font-medium text-[#ededed]">${lore.secretWars1984.title}</h3>
            <p class="text-[13px] text-[#a1a1a6] leading-[1.6]">${lore.secretWars1984.summary}</p>
            <p class="text-[13px] text-[#ededed] leading-[1.6] pt-1">${lore.secretWars1984.doomTriumph}</p>
          </div>

          <div class="surface-card rounded-[12px] p-6 space-y-2.5">
            <span class="text-[12px] text-[#85858b]">Multiversal mechanics</span>
            <h3 class="text-[16px] font-medium text-[#ededed]">${lore.incursionsConcept.title}</h3>
            <p class="text-[13px] text-[#a1a1a6] leading-[1.6]">${lore.incursionsConcept.definition}</p>
            <p class="text-[13px] text-[#ededed] leading-[1.6] pt-1">${lore.incursionsConcept.mcuTriggers}</p>
          </div>
        </div>
      </div>
    `;
  }

  // --- TRAILER MODAL ---
  window.openTrailerModal = function (url, title) {
    const modal = document.getElementById("trailer-modal");
    const iframe = document.getElementById("trailer-iframe");
    const titleEl = document.getElementById("trailer-modal-title");

    if (modal && iframe) {
      iframe.src = `${url}?autoplay=1`;
      if (titleEl) titleEl.innerText = decodeURIComponent(title);
      modal.classList.remove("hidden");
    }
  };

  window.closeTrailerModal = function () {
    const modal = document.getElementById("trailer-modal");
    const iframe = document.getElementById("trailer-iframe");
    if (modal && iframe) {
      iframe.src = "";
      modal.classList.add("hidden");
    }
  };

  // --- EXPORT & IMPORT BACKUP ---
  window.openBackupModal = function () {
    const modal = document.getElementById("backup-modal");
    const textarea = document.getElementById("backup-json-textarea");
    if (modal && textarea) {
      textarea.value = JSON.stringify(state, null, 2);
      modal.classList.remove("hidden");
    }
  };

  window.closeBackupModal = function () {
    const modal = document.getElementById("backup-modal");
    if (modal) modal.classList.add("hidden");
  };

  window.copyBackupJson = function () {
    const textarea = document.getElementById("backup-json-textarea");
    if (textarea) {
      textarea.select();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(textarea.value);
      }
      showToast("Progress JSON copied to clipboard");
    }
  };

  window.restoreBackupJson = function () {
    const textarea = document.getElementById("backup-json-textarea");
    if (!textarea) return;
    try {
      const parsed = JSON.parse(textarea.value);
      if (parsed && Array.isArray(parsed.watchedIds)) {
        state = { ...DEFAULT_STATE, ...parsed };
        saveState();
        closeBackupModal();
        updateStats();
        renderActiveTab();
        showToast("Progress restored");
      } else {
        alert("Invalid backup data format.");
      }
    } catch (e) {
      alert("Invalid JSON format.");
    }
  };

  window.resetAllProgress = function () {
    if (confirm("Are you sure you want to reset all watch progress and ratings? This cannot be undone.")) {
      state = { ...DEFAULT_STATE };
      saveState();
      updateStats();
      renderActiveTab();
      showToast("Watchlist progress reset");
    }
  };

  window.shareProgress = async function () {
    const total = window.DOOM_DATA.items.length;
    const watched = state.watchedIds.length;
    const shortTotal = window.DOOM_DATA.shortRoadIds.length;
    const shortWatched = window.DOOM_DATA.shortRoadIds.filter((id) => state.watchedIds.includes(id)).length;
    const pct = total > 0 ? Math.round((watched / total) * 100) : 0;

    const text = `The Road to Doom: ${watched}/${total} watched (${pct}%), ${shortWatched}/${shortTotal} Fast Track milestones complete — https://doomsdaywatch.lol/`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "The Road to Doom — Watchlist Progress",
          text,
          url: "https://doomsdaywatch.lol/",
        });
        return;
      } catch (e) {}
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        showToast("Progress link copied to clipboard");
        return;
      } catch (e) {}
    }
    showToast("Share: https://doomsdaywatch.lol/");
  };

  // --- TOAST NOTIFICATIONS ---
  function showToast(msg) {
    const toast = document.getElementById("global-toast");
    const textEl = document.getElementById("global-toast-text");
    if (!toast) return;
    if (textEl) {
      textEl.innerText = msg;
    } else {
      toast.innerText = msg;
    }
    toast.classList.remove("opacity-0", "translate-y-2");
    toast.classList.add("opacity-100", "translate-y-0");

    setTimeout(() => {
      toast.classList.remove("opacity-100", "translate-y-0");
      toast.classList.add("opacity-0", "translate-y-2");
    }, 3000);
  }

  // --- INITIALIZATION ---
  window.addEventListener("DOMContentLoaded", () => {
    if (!Array.isArray(state.unlockedBadges)) {
      state.unlockedBadges = [];
    }
    window.DOOM_DATA.badges.forEach((badge) => {
      try {
        if (badge.condition(state, window.DOOM_DATA.items) && !state.unlockedBadges.includes(badge.id)) {
          state.unlockedBadges.push(badge.id);
        }
      } catch (e) {}
    });

    updateCountdown();
    setInterval(updateCountdown, 1000);

    const sortSelect = document.getElementById("sorting-select");
    if (sortSelect && state.sortOrder) {
      sortSelect.value = state.sortOrder;
    }

    const searchInput = document.getElementById("title-search-input");
    if (searchInput && state.searchQuery) {
      searchInput.value = state.searchQuery;
    }

    renderSpoilerButton();
    renderSoundButton();
    renderHeaderAudioButton();
    renderUnwatchedButton();
    renderFilterButtons();
    updateStats();
    window.switchTab(state.activeTab || "watchlist", true);
  });
})();
