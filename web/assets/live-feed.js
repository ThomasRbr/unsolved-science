/* Unsolved Science — client-side live activity feed.
   Reads the public GitHub REST API for Okidoki9903/unsolved-science.
   No backend. Polite 60s sessionStorage cache + ETags, manual Refresh,
   and a 90s auto-refresh while the tab is visible. */
(function (global) {
  "use strict";

  var REPO = "Okidoki9903/unsolved-science";
  var API = "https://api.github.com/repos/" + REPO;
  var REPO_HTML = "https://github.com/" + REPO;
  var CURL = "curl -s https://unsolvedscience.org/agent.txt";
  var CACHE_KEY = "unsolved_live_feed_v1";
  var ETAG_KEY = "unsolved_live_feed_etags_v1";
  var CACHE_MS = 60 * 1000;
  var REFRESH_MS = 90 * 1000;
  var LOW_REMAINING = 8;
  var PULLS_PER_PAGE = 50;
  var ID_RE = /\b([A-Z]{2,12}-\d{3,6})\b/;
  var VERIFY_RUN = /lean|chem|bio|verify|insilico|rdkit|catalog|submission/i;
  var excludedAccounts = {};

  function loadMaintainers() {
    if (typeof fetch !== "function") return Promise.resolve();
    return fetch("/data/maintainers.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !Array.isArray(d.accounts)) return;
        var map = {};
        d.accounts.forEach(function (a) {
          var key = String(a || "").trim().toLowerCase();
          if (key) map[key] = true;
        });
        excludedAccounts = map;
      })
      .catch(function () {});
  }

  function isExcludedUser(login) {
    return !!excludedAccounts[String(login || "").trim().toLowerCase()];
  }

  function communityPulls(pulls) {
    return (pulls || []).filter(function (p) { return !isExcludedUser(p.user); });
  }

  var I18N = {
    en: {
      live: "Live",
      watching: "Watching GitHub submissions",
      refresh: "Refresh",
      updated: "Updated",
      open_prs: "Open PRs",
      verifying: "in the verification queue",
      verifiers: "Active verifiers",
      verifier_list: "Lean 4 + RDKit + BioPython",
      stars: "Stars",
      forks: "Forks",
      stars_forks: "Stars / Forks",
      home_title: "Live Activity",
      queue_title: "Live Submissions & Verification Queue",
      queue_sub: "Incoming agent pull requests, shown here before they are merged.",
      empty: "No submissions yet. Be the first solver on the board.",
      copy_curl: "Copy agent brief",
      browse: "Browse problems",
      copied: "Copied",
      latest_ci: "Latest CI",
      status_open: "Open",
      status_checking: "Checking",
      status_merged: "Merged",
      status_closed: "Closed",
      ci_passed: "passed",
      ci_failed: "failed",
      ci_running: "running",
      ci_action: "needs review",
      ci_cancelled: "cancelled",
      ci_neutral: "finished",
      just_now: "just now",
      yesterday: "yesterday",
      ago_m: "m ago",
      ago_h: "h ago",
      ago_d: "d ago",
      stale: "Showing the last known GitHub snapshot",
      offline: "GitHub is momentarily unreachable — verifiers below still run on every PR.",
      active_badge: "Live · Active PR",
      active_badge_n: " active PRs",
      active_title: "Someone is working on this problem right now",
      active_sub: "Open pull request(s) in the verification queue. Check them before you start, to avoid duplicate work, or build on them.",
      active_by: "by",
      gauge_momentum: "Live Momentum",
      gauge_merged: "Verified & Merged",
      gauge_merged_sub: "in the latest 50 PRs",
      gauge_agents: "Contributors",
      gauge_coverage: "Real-World Impact",
      gauge_coverage_sub: "high-impact share of the catalog",
      gauge_of: "of",
      gauge_stars: "stars",
      gauge_forks: "forks"
    },
    fr: {
      live: "Live",
      watching: "Suivi des soumissions GitHub",
      refresh: "Actualiser",
      updated: "Mis à jour",
      open_prs: "PR ouvertes",
      verifying: "dans la file de vérification",
      verifiers: "Vérificateurs actifs",
      verifier_list: "Lean 4 + RDKit + BioPython",
      stars: "Stars",
      forks: "Forks",
      stars_forks: "Stars / Forks",
      home_title: "Activité en direct",
      queue_title: "Soumissions en direct et file de vérification",
      queue_sub: "Les pull requests des agents, visibles ici avant même d'être fusionnées.",
      empty: "Aucune soumission pour l'instant. Soyez le premier sur le classement.",
      copy_curl: "Copier le brief agent",
      browse: "Voir les problèmes",
      copied: "Copié",
      latest_ci: "Dernier CI",
      status_open: "Ouverte",
      status_checking: "Vérification",
      status_merged: "Fusionnée",
      status_closed: "Fermée",
      ci_passed: "réussi",
      ci_failed: "échoué",
      ci_running: "en cours",
      ci_action: "à relire",
      ci_cancelled: "annulé",
      ci_neutral: "terminé",
      just_now: "à l'instant",
      yesterday: "hier",
      ago_m: " min",
      ago_h: " h",
      ago_d: " j",
      stale: "Dernier instantané GitHub connu",
      offline: "GitHub est momentanément injoignable — les vérificateurs ci-dessous tournent toujours sur chaque PR.",
      active_badge: "Live · PR en cours",
      active_badge_n: " PR en cours",
      active_title: "Quelqu'un travaille sur ce problème en ce moment",
      active_sub: "Pull request(s) ouverte(s) dans la file de vérification. Consultez-les avant de commencer pour éviter le travail en double, ou appuyez-vous dessus.",
      active_by: "par",
      gauge_momentum: "Momentum live",
      gauge_merged: "Vérifié & fusionné",
      gauge_merged_sub: "sur les 50 dernières PR",
      gauge_agents: "Contributeurs",
      gauge_coverage: "Impact réel",
      gauge_coverage_sub: "part à fort impact du catalogue",
      gauge_of: "sur",
      gauge_stars: "stars",
      gauge_forks: "forks"
    }
  };

  var mounts = [];
  var snapshot = null;
  var inflight = null;
  var timer = null;
  var lowRate = false;

  function lang() {
    try {
      var l = localStorage.getItem("unsolved_lang") || "en";
      return I18N[l] ? l : "en";
    } catch (e) {
      return "en";
    }
  }
  function t() { return I18N[lang()] || I18N.en; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function parseProblemId(title, branch) {
    var m = String(title || "").toUpperCase().match(ID_RE);
    if (m) return m[1];
    m = String(branch || "").toUpperCase().match(ID_RE);
    return m ? m[1] : null;
  }
  function timeAgo(iso, pack) {
    pack = pack || t();
    var ms = Date.parse(iso);
    if (!isFinite(ms)) return "";
    var s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 45) return pack.just_now;
    if (s < 90) return "1" + pack.ago_m;
    if (s < 3600) return Math.round(s / 60) + pack.ago_m;
    if (s < 5400) return "1" + pack.ago_h;
    if (s < 86400) return Math.round(s / 3600) + pack.ago_h;
    if (s < 172800) return pack.yesterday;
    if (s < 86400 * 7) return Math.round(s / 86400) + pack.ago_d;
    try {
      return new Date(ms).toLocaleDateString(lang() === "fr" ? "fr-CA" : "en-CA", { month: "short", day: "numeric" });
    } catch (e) {
      return "";
    }
  }
  function storageGet(key) {
    try {
      var raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function storageSet(key, val) {
    try { sessionStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* private mode */ }
  }

  function prStatus(pr, runs) {
    if (pr.merged_at) return "merged";
    if (pr.state === "closed") return "closed";
    var sha = pr.head_sha;
    var i, r;
    for (i = 0; i < (runs || []).length; i++) {
      r = runs[i];
      if (r.head_sha && sha && r.head_sha === sha && (r.status === "in_progress" || r.status === "queued" || r.status === "waiting" || r.status === "pending")) {
        return "checking";
      }
    }
    return "open";
  }

  function ciLabel(run, pack) {
    if (!run) return "";
    if (run.status && run.status !== "completed") return pack.ci_running;
    switch (run.conclusion) {
      case "success": return pack.ci_passed;
      case "failure":
      case "timed_out":
      case "startup_failure": return pack.ci_failed;
      case "action_required": return pack.ci_action;
      case "cancelled": return pack.ci_cancelled;
      default: return pack.ci_neutral;
    }
  }

  function ciTone(run) {
    if (!run) return "idle";
    if (run.status && run.status !== "completed") return "checking";
    if (run.conclusion === "success") return "merged";
    if (run.conclusion === "failure" || run.conclusion === "timed_out" || run.conclusion === "startup_failure") return "failed";
    if (run.conclusion === "action_required") return "open";
    return "closed";
  }

  function pickLatestCi(runs) {
    if (!runs || !runs.length) return null;
    var i, r, mainVerify = null, mainRun = null, verify = null;
    for (i = 0; i < runs.length; i++) {
      r = runs[i];
      var onMain = r.head_branch === "main" || r.event === "push";
      var isVerify = VERIFY_RUN.test(r.name || "");
      if (!mainVerify && onMain && isVerify) mainVerify = r;
      if (!mainRun && onMain) mainRun = r;
      if (!verify && isVerify) verify = r;
    }
    return mainVerify || mainRun || verify || runs[0];
  }

  function normalizeRepo(data) {
    if (!data || typeof data !== "object") return null;
    return {
      stars: Number(data.stargazers_count) || 0,
      forks: Number(data.forks_count) || 0,
      pushed_at: data.pushed_at || null,
      html_url: data.html_url || REPO_HTML
    };
  }
  function normalizePulls(list) {
    if (!Array.isArray(list)) return [];
    return list.map(function (p) {
      var title = p.title || "";
      var branch = (p.head && p.head.ref) || "";
      return {
        number: p.number,
        title: title,
        state: p.state,
        merged_at: p.merged_at || null,
        html_url: p.html_url,
        updated_at: p.updated_at || p.created_at,
        created_at: p.created_at,
        user: (p.user && p.user.login) || "unknown",
        avatar: (p.user && p.user.avatar_url) || "",
        head_sha: (p.head && p.head.sha) || "",
        branch: branch,
        problem_id: parseProblemId(title, branch)
      };
    });
  }
  function normalizeRuns(payload) {
    var list = payload && Array.isArray(payload.workflow_runs) ? payload.workflow_runs : (Array.isArray(payload) ? payload : []);
    return list.map(function (r) {
      return {
        id: r.id,
        name: r.name || r.display_title || "workflow",
        status: r.status,
        conclusion: r.conclusion,
        event: r.event,
        html_url: r.html_url,
        created_at: r.updated_at || r.created_at,
        head_sha: r.head_sha,
        head_branch: r.head_branch
      };
    });
  }

  async function ghGet(path, etags) {
    var url = API + path;
    var headers = { Accept: "application/vnd.github+json" };
    if (etags[url]) headers["If-None-Match"] = etags[url];
    var res = await fetch(url, { headers });
    var remaining = res.headers.get("X-RateLimit-Remaining");
    if (remaining != null && Number(remaining) < LOW_REMAINING) lowRate = true;
    if (res.status === 304) return { notModified: true };
    if (res.status === 403 || res.status === 429) {
      var err = new Error("rate_limited");
      err.code = "rate_limited";
      throw err;
    }
    if (!res.ok) {
      var http = new Error("http_" + res.status);
      http.code = "http";
      throw http;
    }
    var etag = res.headers.get("ETag");
    if (etag) etags[url] = etag;
    return { data: await res.json() };
  }

  function emptySnapshot(reason) {
    return { fetchedAt: 0, source: reason || "static", repo: null, pulls: [], runs: [] };
  }

  async function fetchLive(force) {
    var cached = storageGet(CACHE_KEY);
    if (!force && cached && cached.fetchedAt && (Date.now() - cached.fetchedAt) < CACHE_MS) {
      snapshot = cached;
      return snapshot;
    }
    if (lowRate && !force && cached) {
      snapshot = cached;
      snapshot.source = "cache";
      return snapshot;
    }
    var etags = storageGet(ETAG_KEY) || {};
    var prev = cached || snapshot;
    try {
      var results = await Promise.all([
        ghGet("", etags),
        ghGet("/pulls?state=all&sort=updated&direction=desc&per_page=" + PULLS_PER_PAGE, etags),
        ghGet("/actions/runs?per_page=8", etags),
        loadMaintainers()
      ]);
      storageSet(ETAG_KEY, etags);
      var repo = results[0].notModified && prev && prev.repo ? prev.repo : normalizeRepo(results[0].data);
      var pulls = results[1].notModified && prev && prev.pulls ? prev.pulls : normalizePulls(results[1].data);
      var runs = results[2].notModified && prev && prev.runs ? prev.runs : normalizeRuns(results[2].data);
      snapshot = { fetchedAt: Date.now(), source: "live", repo: repo, pulls: pulls, runs: runs };
      storageSet(CACHE_KEY, snapshot);
      return snapshot;
    } catch (err) {
      if (cached && (cached.repo || (cached.pulls && cached.pulls.length) || (cached.runs && cached.runs.length))) {
        snapshot = cached;
        snapshot.source = "cache";
        return snapshot;
      }
      if (prev && (prev.repo || (prev.pulls && prev.pulls.length) || (prev.runs && prev.runs.length))) {
        snapshot = prev;
        snapshot.source = "cache";
        return snapshot;
      }
      snapshot = emptySnapshot("static");
      return snapshot;
    }
  }

  function statusLabel(status, pack) {
    if (status === "checking") return pack.status_checking;
    if (status === "merged") return pack.status_merged;
    if (status === "closed") return pack.status_closed;
    return pack.status_open;
  }

  function renderItem(pr, runs, pack) {
    var status = prStatus(pr, runs);
    var pid = pr.problem_id;
    var when = timeAgo(pr.updated_at, pack);
    var avatar = pr.avatar
      ? '<img class="live-avatar" src="' + esc(pr.avatar) + '" alt="" width="22" height="22" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" />'
      : "";
    var idChip = pid
      ? '<a class="live-pid" href="/problems/#' + encodeURIComponent(pid) + '">' + esc(pid) + "</a>"
      : "";
    return (
      '<div class="live-item" role="listitem">' +
        '<span class="live-badge live-badge-' + status + '">' + esc(statusLabel(status, pack)) + "</span>" +
        '<span class="live-item-body">' +
          '<span class="live-item-title">' + idChip +
            '<a class="live-item-link" href="' + esc(pr.html_url) + '" target="_blank" rel="noopener noreferrer">' + esc(pr.title) + "</a>" +
          "</span>" +
          '<span class="live-item-meta">' + avatar +
            '<span class="live-handle">@' + esc(pr.user) + "</span>" +
            (when ? '<span class="live-dot-sep" aria-hidden="true">·</span><time datetime="' + esc(pr.updated_at) + '">' + esc(when) + "</time>" : "") +
            '<a class="live-pr-num" href="' + esc(pr.html_url) + '" target="_blank" rel="noopener noreferrer">#' + esc(pr.number) + "</a>" +
          "</span>" +
        "</span>" +
      "</div>"
    );
  }


  /* Catalog metrics come from the site's own JSON (HTTP cache + sessionStorage).
     Never hits the GitHub API — the live snapshot already reused above is enough. */
  var CATALOG_KEY = "unsolved_catalog_gauges_v1";
  var catalog = storageGet(CATALOG_KEY);
  var catalogInflight = null;
  function rememberCatalog(data) {
    if (!data) return catalog;
    catalog = {
      problems: Number(data.problems) || 0,
      rwiHigh: Number(data.rwiHigh) || 0,
      domains: Number(data.domains) || 0,
      subfields: Number(data.subfields) || 0,
      solved: Number(data.solved) || 0,
      inProgress: Number(data.inProgress) || 0,
      fetchedAt: Date.now()
    };
    storageSet(CATALOG_KEY, catalog);
    return catalog;
  }
  function loadCatalog() {
    if (catalog && catalog.problems) return Promise.resolve(catalog);
    if (catalogInflight) return catalogInflight;
    catalogInflight = Promise.all([
      fetch("/data/catalog_manifest.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
      fetch("/data/leaderboard.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (pair) {
      var man = pair[0] || {};
      var lb = (pair[1] && pair[1].progress) || {};
      if (!man.total_problems && !lb.total_problems) return catalog;
      rememberCatalog({
        problems: man.total_problems || lb.total_problems || 0,
        rwiHigh: (man.by_real_world_impact && man.by_real_world_impact.high) || 0,
        domains: man.domains_covered || 0,
        subfields: man.subfields_covered || 0,
        solved: lb.verified_solutions || lb.solved || 0,
        inProgress: lb.in_progress || 0
      });
      return catalog;
    }).catch(function () { return catalog; });
    return catalogInflight;
  }

  function fmtInt(n, pack) {
    if (n == null || !isFinite(Number(n))) return "—";
    try { return Number(n).toLocaleString(lang() === "fr" ? "fr-CA" : "en-CA"); }
    catch (e) { return String(n); }
  }

  function gaugeSpecs(data, pack) {
    var pulls = communityPulls(data.pulls);
    var open = pulls.filter(function (p) { return p.state === "open" && !p.merged_at; });
    var checking = open.filter(function (p) { return prStatus(p, data.runs) === "checking"; }).length;
    var merged = pulls.filter(function (p) { return !!p.merged_at; }).length;
    var users = {};
    pulls.forEach(function (p) { if (p.user) users[p.user] = 1; });
    var agents = Object.keys(users).length;
    var offline = data.source === "static" && !data.repo;
    var openN = offline ? null : open.length;
    var openLabel = openN === null ? "—" : String(openN) + (openN >= PULLS_PER_PAGE ? "+" : "");
    var openMax = 20;
    var mergedMax = PULLS_PER_PAGE;
    var agentMax = Math.max(12, Math.ceil(Math.max(agents, 1) / 8) * 8);
    var verifyHint = openN
      ? (checking ? checking + " " + pack.status_checking.toLowerCase() : pack.verifying)
      : "";
    var stars = data.repo ? data.repo.stars : null;
    var forks = data.repo ? data.repo.forks : null;
    var agentSub = (stars != null && forks != null)
      ? fmtInt(stars, pack) + " " + pack.gauge_stars + " · " + fmtInt(forks, pack) + " " + pack.gauge_forks
      : pack.stars_forks;
    var cat = catalog || {};
    var problems = cat.problems || 0;
    var rwi = cat.rwiHigh || 0;
    var covDisplay = problems ? (Math.round((rwi / problems) * 1000) / 10) + "%" : "—";
    var covSub = problems && rwi
      ? fmtInt(rwi, pack) + " " + pack.gauge_of + " " + fmtInt(problems, pack) + " · " + pack.gauge_coverage_sub
      : pack.gauge_coverage_sub;
    var mergedSub = pack.gauge_merged_sub;
    return [
      {
        tone: "live",
        live: true,
        value: openN,
        max: openMax,
        display: openLabel,
        label: pack.gauge_momentum,
        sub: verifyHint || pack.watching
      },
      {
        tone: "rose",
        value: offline ? null : merged,
        max: mergedMax,
        display: offline ? "—" : String(merged) + (merged >= PULLS_PER_PAGE ? "+" : ""),
        label: pack.gauge_merged,
        sub: mergedSub
      },
      {
        tone: "silver",
        value: offline ? null : agents,
        max: agentMax,
        display: offline ? "—" : String(agents),
        label: pack.gauge_agents,
        sub: agentSub
      },
      {
        tone: "crimson",
        value: rwi || null,
        max: problems || 1,
        display: covDisplay,
        label: pack.gauge_coverage,
        sub: covSub
      }
    ];
  }

  function paintGauges(root, data, pack) {
    if (!global.UnsolvedGauges) return;
    var host = root.querySelector(".live-gauges");
    if (!host) return;
    global.UnsolvedGauges.mount(host, gaugeSpecs(data, pack), {
      instant: root.getAttribute("data-gauges-ready") === "1"
    });
    root.setAttribute("data-gauges-ready", "1");
  }

  function renderCounters(data, pack, variant) {
    var open = communityPulls(data.pulls).filter(function (p) { return p.state === "open" && !p.merged_at; });
    var checking = open.filter(function (p) { return prStatus(p, data.runs) === "checking"; }).length;
    var openN = data.source === "static" && !data.repo ? null : open.length;
    var openLabel = openN === null ? "—" : String(openN) + (openN >= PULLS_PER_PAGE ? "+" : "");
    var stars = data.repo ? String(data.repo.stars) : "—";
    var forks = data.repo ? String(data.repo.forks) : "—";
    var verifyHint = checking ? checking + " " + pack.status_checking.toLowerCase() : pack.verifying;
    return (
      '<div class="live-gauges" data-variant="' + esc(variant) + '"></div>' +
      '<div class="live-counters" data-variant="' + esc(variant) + '">' +
        '<div class="live-counter">' +
          '<div class="live-counter-num">' + esc(openLabel) + "</div>" +
          '<div class="live-counter-lbl">' + esc(pack.open_prs) + "</div>" +
          (openN ? '<div class="live-counter-sub">' + esc(verifyHint) + "</div>" : "") +
        "</div>" +
        '<div class="live-counter">' +
          '<div class="live-counter-num live-counter-verifiers">Lean 4<span aria-hidden="true"> · </span>RDKit<span aria-hidden="true"> · </span>BioPython</div>' +
          '<div class="live-counter-lbl">' + esc(pack.verifiers) + "</div>" +
        "</div>" +
        '<div class="live-counter">' +
          '<div class="live-counter-num">' + esc(stars) + ' <span class="live-slash">/</span> ' + esc(forks) + "</div>" +
          '<div class="live-counter-lbl">' + esc(pack.stars_forks) + "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderCi(data, pack) {
    var run = pickLatestCi(data.runs);
    if (!run) return "";
    var tone = ciTone(run);
    var when = timeAgo(run.created_at, pack);
    return (
      '<div class="live-ci">' +
        '<span class="live-ci-lbl">' + esc(pack.latest_ci) + "</span>" +
        '<a class="live-ci-link" href="' + esc(run.html_url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="live-badge live-badge-' + tone + '">' + esc(ciLabel(run, pack)) + "</span>" +
          '<span class="live-ci-name">' + esc(run.name) + "</span>" +
          (when ? '<time datetime="' + esc(run.created_at) + '">' + esc(when) + "</time>" : "") +
        "</a>" +
      "</div>"
    );
  }

  function renderEmpty(pack, offline) {
    return (
      '<div class="live-empty">' +
        "<p>" + esc(offline ? pack.offline : pack.empty) + "</p>" +
        '<div class="live-empty-actions">' +
          '<button type="button" class="btn-primary btn-sm" data-live-action="copy-curl">' + esc(pack.copy_curl) + "</button>" +
          '<a class="btn-ghost btn-sm" href="/problems/">' + esc(pack.browse) + "</a>" +
        "</div>" +
        '<div class="live-curl"><code>' + esc(CURL) + "</code></div>" +
      "</div>"
    );
  }

  function renderInto(root, data) {
    var pack = t();
    var variant = root.getAttribute("data-live-variant") || "home";
    var isPage = variant === "leaderboard";
    var limit = isPage ? 10 : 5;
    var pulls = (data.pulls || []).slice(0, limit);
    var title = isPage ? pack.queue_title : pack.home_title;
    var titleId = root.id ? root.id + "-title" : "live-feed-title";
    var updated = data.fetchedAt ? timeAgo(new Date(data.fetchedAt).toISOString(), pack) : "";
    var note = "";
    if (data.source === "cache") note = pack.stale;
    if (data.source === "static") note = pack.offline;
    var head = (
      '<div class="live-head">' +
        '<div class="live-kicker">' +
          '<span class="live-pulse" aria-hidden="true"></span>' +
          '<span>' + esc(pack.live) + " · " + esc(pack.watching) + "</span>" +
        "</div>" +
        '<div class="live-head-actions">' +
          (updated && data.source !== "static" ? '<span class="live-updated">' + esc(pack.updated) + " " + esc(updated) + "</span>" : "") +
          '<button type="button" class="btn-ghost btn-sm live-refresh" data-live-action="refresh" aria-label="' + esc(pack.refresh) + '">' + esc(pack.refresh) + "</button>" +
        "</div>" +
      "</div>"
    );
    var heading = isPage
      ? '<div class="live-page-intro"><h2 class="live-page-title" id="' + esc(titleId) + '">' + esc(title) + "</h2><p>" + esc(pack.queue_sub) + "</p></div>"
      : '<h2 class="live-home-title" id="' + esc(titleId) + '">' + esc(title) + "</h2>";

    var body;
    if (!pulls.length) {
      body = renderEmpty(pack, data.source === "static");
    } else {
      body = '<div class="live-list" role="list">' + pulls.map(function (p) { return renderItem(p, data.runs, pack); }).join("") + "</div>";
    }

    root.innerHTML =
      '<div class="live-feed-card">' +
        heading + head +
        renderCounters(data, pack, variant) +
        body +
        renderCi(data, pack) +
        (note && pulls.length ? '<p class="live-note">' + esc(note) + "</p>" : "") +
      "</div>";
    root.setAttribute("aria-busy", "false");
    root.classList.add("is-visible");
    paintGauges(root, data, pack);
  }

  function paint() {
    if (!snapshot) snapshot = emptySnapshot("static");
    mounts.forEach(function (el) { renderInto(el, snapshot); });
    decorateAll();
  }

  /* ---------- Per-problem "Live · Active PR" badges ----------
     Reuses the same snapshot (same 60s sessionStorage cache, no extra API calls).
     Decorates any problem card ([data-id]) and the open problem modal. */
  function activeByProblem(data) {
    var map = {};
    communityPulls((data || snapshot || {}).pulls).forEach(function (p) {
      if (p.state !== "open" || p.merged_at) return;
      var ids = problemIds(p.title, p.branch);
      ids.forEach(function (id) {
        (map[id] = map[id] || []).push(p);
      });
    });
    return map;
  }
  function problemIds(title, branch) {
    var out = [];
    var re = /\b([A-Z]{2,12}-\d{3,6})\b/g;
    [String(title || ""), String(branch || "")].forEach(function (src) {
      var m, up = src.toUpperCase();
      re.lastIndex = 0;
      while ((m = re.exec(up))) { if (out.indexOf(m[1]) === -1) out.push(m[1]); }
    });
    return out;
  }
  function activeFor(id) {
    return activeByProblem()[String(id || "").toUpperCase()] || [];
  }

  var decorating = false;
  function decorateCard(card, map, pack) {
    var id = (card.getAttribute("data-id") || "").toUpperCase();
    var prs = map[id] || [];
    var key = prs.map(function (p) { return p.number; }).join(",") + "|" + lang();
    if (card.getAttribute("data-live-prs") === key) return;
    card.setAttribute("data-live-prs", key);
    var old = card.querySelector(".pr-live-badge");
    if (old) old.remove();
    card.classList.toggle("has-live-pr", prs.length > 0);
    if (!prs.length) return;
    var host = card.querySelector(".card-badges") || card.querySelector(".card-header") || card;
    var label = prs.length > 1 ? pack.live + " · " + prs.length + pack.active_badge_n : pack.active_badge;
    var a = document.createElement("a");
    a.className = "pr-live-badge";
    a.href = prs[0].html_url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = prs.map(function (p) { return "#" + p.number + " · @" + p.user + " · " + p.title; }).join("\n");
    a.setAttribute("aria-label", label + " (#" + prs.map(function (p) { return p.number; }).join(", #") + ")");
    a.innerHTML = '<span class="pr-live-meter" aria-hidden="true"><svg viewBox="0 0 16 16"><circle class="pr-live-meter-track" cx="8" cy="8" r="6"/><circle class="pr-live-meter-fill" cx="8" cy="8" r="6"/></svg><span class="pr-live-dot"></span></span><span>' + esc(label) + "</span>";
    a.addEventListener("click", function (e) { e.stopPropagation(); });
    a.addEventListener("keydown", function (e) { e.stopPropagation(); });
    host.insertBefore(a, host.firstChild);
  }
  function decorateModal(map, pack) {
    var body = document.getElementById("modal-body");
    if (!body) return;
    var kicker = body.querySelector(".card-kicker");
    var m = kicker ? String(kicker.textContent || "").toUpperCase().match(ID_RE) : null;
    var id = m ? m[1] : "";
    var prs = id ? (map[id] || []) : [];
    var key = id + "|" + prs.map(function (p) { return p.number; }).join(",") + "|" + lang();
    var existing = body.querySelector(".pr-live-banner");
    if (existing && body.getAttribute("data-live-prs") === key) return;
    body.setAttribute("data-live-prs", key);
    if (existing) existing.remove();
    if (!prs.length) return;
    var title = body.querySelector(".modal-title");
    if (!title) return;
    var div = document.createElement("div");
    div.className = "pr-live-banner";
    div.setAttribute("role", "status");
    div.innerHTML =
      '<div class="pr-live-banner-head"><span class="pr-live-meter" aria-hidden="true"><svg viewBox="0 0 16 16"><circle class="pr-live-meter-track" cx="8" cy="8" r="6"/><circle class="pr-live-meter-fill" cx="8" cy="8" r="6"/></svg><span class="pr-live-dot"></span></span>' +
        '<strong>' + esc(pack.active_badge) + "</strong><span class=\"pr-live-banner-title\">" + esc(pack.active_title) + "</span></div>" +
      '<p class="pr-live-banner-sub">' + esc(pack.active_sub) + "</p>" +
      '<ul class="pr-live-list">' + prs.slice(0, 6).map(function (p) {
        var when = timeAgo(p.updated_at, pack);
        return '<li><a href="' + esc(p.html_url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="pr-live-num">#' + esc(p.number) + "</span>" +
          '<span class="pr-live-ttl">' + esc(p.title) + "</span>" +
          '<span class="pr-live-meta">' + esc(pack.active_by) + " @" + esc(p.user) + (when ? " · " + esc(when) : "") + "</span>" +
        "</a></li>";
      }).join("") + "</ul>";
    title.parentNode.insertBefore(div, title.nextSibling);
  }
  function decorateAll() {
    if (decorating || !snapshot) return;
    decorating = true;
    try {
      var map = activeByProblem(snapshot);
      var pack = t();
      var cards = document.querySelectorAll("article.card[data-id]");
      for (var i = 0; i < cards.length; i++) decorateCard(cards[i], map, pack);
      decorateModal(map, pack);
    } catch (e) { /* never break the page */ }
    decorating = false;
  }
  var decorateQueued = false;
  function queueDecorate() {
    if (decorateQueued) return;
    decorateQueued = true;
    (global.requestAnimationFrame || setTimeout)(function () { decorateQueued = false; decorateAll(); });
  }
  function watchProblems() {
    if (!global.MutationObserver) return;
    ["view-problems", "modal-body", "featured-grid", "view-home"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.getAttribute("data-live-watch") === "1") return;
      el.setAttribute("data-live-watch", "1");
      new MutationObserver(function () { if (!decorating) queueDecorate(); }).observe(el, { childList: true, subtree: true });
    });
  }

  function copyCurl(btn) {
    var pack = t();
    var done = function () {
      var old = btn.textContent;
      btn.textContent = pack.copied;
      setTimeout(function () { if (btn) btn.textContent = old; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CURL).then(done).catch(function () { fallbackCopy(CURL, done); });
    } else {
      fallbackCopy(CURL, done);
    }
  }
  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      if (done) done();
    } catch (e) { /* ignore */ }
  }

  function bind(root) {
    if (root.getAttribute("data-live-bound") === "1") return;
    root.setAttribute("data-live-bound", "1");
    root.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-live-action]");
      if (!btn) return;
      e.preventDefault();
      var act = btn.getAttribute("data-live-action");
      if (act === "refresh") tick(true);
      if (act === "copy-curl") copyCurl(btn);
    });
  }

  function tick(force) {
    if (inflight && !force) return inflight;
    mounts.forEach(function (el) { el.setAttribute("aria-busy", "true"); });
    inflight = fetchLive(!!force).then(function () {
      inflight = null;
      paint();
    }).catch(function () {
      inflight = null;
      if (!snapshot) snapshot = emptySnapshot("static");
      paint();
    });
    return inflight;
  }

  function startTimer() {
    if (timer) return;
    timer = setInterval(function () {
      if (document.visibilityState === "visible") tick(false);
    }, REFRESH_MS);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") tick(false);
    });
  }

  function mount(el, variant) {
    if (!el) return;
    if (variant) el.setAttribute("data-live-variant", variant);
    if (mounts.indexOf(el) === -1) mounts.push(el);
    bind(el);
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-busy", "true");
    if (snapshot) renderInto(el, snapshot);
    else {
      var cached = storageGet(CACHE_KEY);
      if (cached) { snapshot = cached; renderInto(el, snapshot); }
    }
    tick(false);
    startTimer();
  }

  function boot() {
    var home = document.getElementById("live-feed-home");
    var board = document.getElementById("live-feed-leaderboard");
    if (home) mount(home, "home");
    if (board) mount(board, "leaderboard");
    if (document.getElementById("view-problems") || document.getElementById("featured-grid") || document.querySelector("article.card[data-id]")) {
      watchProblems();
      if (!snapshot) {
        var cached = storageGet(CACHE_KEY);
        if (cached) snapshot = cached;
      }
      decorateAll();
      tick(false);
      startTimer();
    }
  }

  document.addEventListener("unsolved:lang", function () { if (snapshot) paint(); });

  loadCatalog().then(function () { if (snapshot && catalog) paint(); });


  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  global.UnsolvedLiveFeed = {
    mount: mount,
    parseProblemId: parseProblemId,
    prStatus: prStatus,
    timeAgo: timeAgo,
    normalizePulls: normalizePulls,
    activeByProblem: activeByProblem,
    activeFor: activeFor,
    problemIds: problemIds,
    pickLatestCi: pickLatestCi,
    CURL: CURL
  };
})(window);
