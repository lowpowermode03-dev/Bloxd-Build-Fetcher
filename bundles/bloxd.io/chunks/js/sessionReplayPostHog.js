export const id = 71;
export const ids = [71];
export const modules = {
  10753: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      g: () => Si,
      k: () => li,
      l: () => mi,
      n: () => Gi
    });
    var ei = Ui(1058);
    const Ri = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Wi = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function mi(ii) {
      if ("ios" === ii.os) return function(ii) {
        if (null !== ii.appIosVersion) return {
          version: ii.appIosVersion,
          source: "ios_app"
        };
        const ui = (0, ei.c)(ii.userAgent);
        if (null !== ui) return {
          version: ui,
          source: "in_app_browser"
        };
        const {
          browser: Ui,
          os: Ri
        } = ii.agent;
        if ("Safari" === Ui.name && Ui.version) return {
          version: Ui.version,
          source: "safari"
        };
        const Wi = Ri.version;
        if ("iOS" !== Ri.name || !Wi) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [mi, li = 0] = Wi.split(".").map(Number);
        return mi < 18 || 18 === mi && li < 6 ? {
          version: Wi,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Wi}, frozen from iOS 26`
        }
      }(ii);
      const ui = ii.hintsPlatformVersion;
      if (ui) return {
        version: ui,
        source: "client_hints"
      };
      const Ui = ii.agent.os.version;
      return Ui ? {
        version: Ui,
        source: Ri.has(Ui) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function li(ii) {
      const ui = mi(ii);
      if ("none" === ui.source) return ui.why ? `? (${ui.why})` : "?";
      const Ui = "client_hints" === ui.source && "windows" === ii.os ? `${Gi(ui.version)}, ` : "";
      return `${ui.version} (${Ui}${Wi[ui.source]})`
    }

    function Gi(ii) {
      const ui = parseInt(ii, 10);
      return ui >= 13 ? "Windows 11" : ui >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Ii(ii) {
      var ui;
      return (null !== (ui = ii.fullVersionList) && void 0 !== ui ? ui : []).filter((ii => {
        let {
          brand: ui
        } = ii;
        return !/not.a.brand/i.test(ui)
      }))
    }

    function vi(ii) {
      var ui;
      const Ui = Ii(ii),
        ei = null !== (ui = Ui.find((ii => {
          let {
            brand: ui
          } = ii;
          return "Chromium" !== ui
        }))) && void 0 !== ui ? ui : Ui[0];
      return null !== ei && void 0 !== ei ? ei : null
    }

    function Si(ii) {
      const ui = Ii(ii).map((ii => {
        let {
          brand: ui,
          version: Ui
        } = ii;
        return `${ui} ${Ui}`
      }));
      return `${ii.platform} ${ii.platformVersion||"?"}, ${ui.join(", ")||"?"}, ${ii.architecture||"?"} ${ii.bitness||"?"}-bit, model ${ii.model||"?"}, mobile ${ii.mobile}`
    }
  },
  42834: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      ReplayPostHog: () => KU
    });
    var ei = Ui(6019),
      Ri = Ui(42838),
      Wi = Ui(42823);
    class mi {
      constructor(ii) {
        this.replay = ii, this.unsent = []
      }
      add(ii, ui) {
        this.unsent.push({
          tag: ii,
          payload: ui
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const li = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Gi = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Ii = "redacted",
      vi = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Si = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Pi = /\/play\//i,
      Di = /lobby|party/i;

    function Zi(ii) {
      try {
        return decodeURIComponent(ii)
      } catch {
        return null
      }
    }

    function Xi(ii) {
      const ui = ii.includes("%") ? Zi(ii) : null;
      if (null === ui || ui === ii) return ii;
      let Ui = Qi(`?${ui}`).slice(1);
      return Ui === ui && (Ui = Xi(ui)), Ui === ui ? ii : encodeURIComponent(Ui)
    }

    function Qi(ii) {
      return ii.includes("=") || Pi.test(ii) ? ii.replace(vi, ((ii, ui, Ui, ei) => {
        var Ri;
        const Wi = (null !== (Ri = Zi(Ui)) && void 0 !== Ri ? Ri : Ui).toLowerCase();
        if (li.has(Wi)) return `${ui}${Ui}=${Ii}`;
        if (Gi.has(Wi) && "" !== ei) return `${ui}${Ui}=<masked>`;
        const mi = Xi(ei);
        return mi === ei ? ii : `${ui}${Ui}=${mi}`
      })).replace(Si, `$1${Ii}`) : ii
    }
    const zi = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Yi(ii, ui) {
      return zi.has(ii.toLowerCase()) ? Qi(ui) : ui
    }

    function di(ii) {
      return Di.test(ii) ? Ii : Qi(ii)
    }

    function si(ii) {
      if (ii)
        for (const [ui, Ui] of Object.entries(ii)) "string" === typeof Ui && (ii[ui] = Qi(Ui))
    }

    function Oi(ii) {
      var ui;
      Array.isArray(ii.payload) && (ii.payload = (ui = ii.payload).some((ii => "string" === typeof ii && Di.test(ii))) ? [JSON.stringify(Ii)] : ui.map((ii => "string" === typeof ii ? Qi(ii) : ii))), Array.isArray(ii.trace) && (ii.trace = ii.trace.map((ii => "string" === typeof ii ? Qi(ii) : ii)))
    }

    function ti(ii) {
      if (null === ii) return null;
      const ui = ii.properties.$snapshot_data;
      return si(ii.properties), si(ii.properties.$set), si(ii.properties.$set_once), si(ii.$set), si(ii.$set_once),
        function(ii) {
          if (Array.isArray(ii))
            for (const ui of ii) {
              const ii = null === ui || void 0 === ui ? void 0 : ui.data;
              if (!ii || "object" !== typeof ii) continue;
              "string" === typeof ii.href && (ii.href = Qi(ii.href));
              const Ui = ii.payload;
              Ui && "object" === typeof Ui && (ui.type === ei.e.Plugin && "string" === typeof ii.plugin && ii.plugin.includes("console") ? Oi(Ui) : si(Ui))
            }
        }(ui), ii
    }
    const Ti = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      qi = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      gi = new Set(["data-pad-key", "data-pad-repeat"]),
      ri = new Set(["href", "src", "srcset", "xlink:href"]),
      ki = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      ji = "img, picture, video";

    function ni(ii, ui, Ui) {
      const ei = ii.toLowerCase();
      return "style" === ei ? ui.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ri.has(ei) && "A" !== Ui.tagName ? Yi(ii, ui) : Ti.has(ei) || qi.has(ei) || ei.startsWith("data-pad-") && !gi.has(ei) ? ui : ui.replace(/\S/g, "*")
    }

    function Vi(ii) {
      if (!/^(https?:\/\/|\/)/i.test(ii)) return ii;
      let ui;
      try {
        ui = new URL(ii, "https://bloxd.invalid")
      } catch {
        return ii
      }
      const [Ui = "", ...ei] = ui.pathname.split("/").slice(1), Ri = `/${Ui}${ei.some((ii=>""!==ii))?"/*":""}`;
      return ii.startsWith("/") ? Ri : `${ui.origin}${Ri}`
    }

    function Hi(ii) {
      if (ii)
        for (const [ui, Ui] of Object.entries(ii)) ki.has(ui) ? delete ii[ui] : "string" === typeof Ui && (ii[ui] = Vi(Ui))
    }

    function Ei(ii) {
      ! function(ii) {
        if (Array.isArray(ii))
          for (const ui of ii) {
            const ii = null === ui || void 0 === ui ? void 0 : ui.data;
            ii && "object" === typeof ii && ("string" === typeof ii.href && (ii.href = Vi(ii.href)), ii.payload && "object" === typeof ii.payload && Hi(ii.payload))
          }
      }(ii.properties.$snapshot_data), Hi(ii.properties), "$screen" === ii.event && String(ii.properties.$screen_name).startsWith("custom: ") && (ii.properties.$screen_name = `custom: ${String(ii.properties.game_analytics_id)}`), Hi(ii.properties.$set), Hi(ii.properties.$set_once), Hi(ii.$set), Hi(ii.$set_once)
    }
    const fi = ei.l.map((ii => `.${ii}`)).join(", "),
      Ni = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      yi = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      Ki = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", fi, Ni].join(", ");

    function ci(ii, ui) {
      try {
        if (ui && null === ui.closest(Ki)) return ii
      } catch {}
      return "*".repeat(ii.length)
    }

    function oi(ii, ui, Ui) {
      if (yi.has(ii.toLowerCase())) try {
        if (!Ui || null !== Ui.closest(Ni)) return "*".repeat(ui.length)
      } catch {
        return "*".repeat(ui.length)
      }
      return Yi(ii, ui)
    }
    const Fi = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function xi(ii, ui) {
      return null !== ui && void 0 !== ui && ui.closest(fi) && !ui.closest(Ni) ? ii : ii.replace(/\S/g, "*")
    }

    function ai(ii) {
      const ui = function(ii) {
        return ii.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...Fi, ji].join(", "),
            maskTextSelector: "*",
            maskTextFn: ii.showsChat ? xi : null,
            maskAttributeFn: ni,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...Fi, (ui = ii.ownOrigins, `img[src^="http"]${ui.map((ii=>`:not([src^="${ii}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ii.showsChat ? Ni : `${Ni}, ${fi}`,
            maskAttributeFn: oi,
            maskInputFn: ii.showsInputs ? ci : null
          }
        };
        var ui
      }(ii);
      return {
        api_host: ii.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: ii.recordingId,
          isIdentifiedID: !1,
          sessionID: ii.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Gi],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: ii.allowAutomatedBrowsers,
        capture_pageview: !0,
        capture_pageleave: !0,
        autocapture: !1,
        rageclick: !1,
        capture_dead_clicks: !1,
        capture_heatmaps: !1,
        capture_exceptions: !1,
        capture_performance: !1,
        disable_surveys: !0,
        disable_product_tours: !0,
        disable_conversations: !0,
        disable_web_experiments: !0,
        advanced_disable_feature_flags: !0,
        advanced_disable_flags: !0,
        enable_recording_console_log: ui.enable_recording_console_log,
        before_send: ui => {
          const Ui = ti(ui);
          return null === Ui || (ii.anonymised && Ei(Ui), "$snapshot" === Ui.event ? function(ii, ui) {
            const {
              $snapshot_data: Ui,
              $window_id: ei
            } = ii.properties;
            try {
              ui({
                windowId: ei,
                events: Ui
              })
            } catch (Ri) {
              console.error("Session replay couldn't take a page recording batch.", Ri)
            }
          }(Ui, ii.onDomBatch) : ii.onTimelineEvent(Ui)), null
        },
        disable_session_recording: !ii.recordDom,
        session_recording: {
          captureCanvas: {
            recordCanvas: !1
          },
          inlineStylesheetBudgetRules: 200,
          maskAllInputs: !0,
          recordCrossOriginIframes: !1,
          recordHeaders: !1,
          recordBody: !1,
          sampling: {
            mousemove: 100
          },
          full_snapshot_interval_millis: 9e5,
          session_idle_threshold_ms: 18e5,
          sampleRate: 1,
          ...ui.session_recording
        }
      }
    }

    function Ai() {
      return window.__PosthogExtensions__
    }
    var Mi = Ui(6116),
      bi = Ui(7129),
      Ji = Ui(7141),
      wi = Ui(962),
      Bi = Ui(966),
      Li = Ui(6099),
      Ci = Ui(2319),
      iu = Ui(10753),
      uu = Ui(10748),
      Uu = Ui(121),
      eu = Ui(978),
      Ru = Ui(1070),
      Wu = Ui(983),
      mu = Ui(7160);
    const lu = /^\d{1,10}$/,
      Gu = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Iu(ii) {
      return Object.fromEntries(ii.filter((ii => null !== ii[1] && "" !== ii[1])))
    }

    function vu() {
      var ii;
      const ui = (0, eu.e)();
      return Iu([
        ["device_pixel_ratio", Math.round(100 * (0, Wu.f)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (ii = ["rec2020", "p3"].find((ii => matchMedia(`(color-gamut: ${ii})`).matches))) && void 0 !== ii ? ii : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, Uu.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === ui ? null : ui]
      ])
    }

    function Su() {
      const ii = (0, Uu.getGpuVendor)();
      return Iu([
        ["gpu_vendor", ii],
        ["gpu_family", (0, Bi.p)()],
        ["gpu_class", (0, wi.p)(ii)],
        ["gpu_model", (0, Bi.t)()]
      ])
    }

    function Pu(ii) {
      return void 0 !== ii && Gu.test(ii) ? ii : null
    }
    class Du {
      constructor(ii) {
        this.replay = ii, this.refreshHz = null
      }
      start() {
        Promise.all([(0, uu.b)(), (0, mu.r)()]).then((ii => {
          let [ui] = ii;
          this.tag(function(ii) {
            var ui, Ui;
            const ei = (0, Uu.getOperatingSystem)(),
              Ri = Pu(null === ii || void 0 === ii ? void 0 : ii.platformVersion),
              Wi = null === ii ? null : (0, iu.e)(ii),
              mi = Pu(null === Wi || void 0 === Wi ? void 0 : Wi.version),
              li = (0, iu.l)({
                os: ei,
                userAgent: navigator.userAgent,
                agent: (0, Uu.getUserAgentDetails)(),
                appIosVersion: Ru.p,
                hintsPlatformVersion: null !== Ri && void 0 !== Ri ? Ri : void 0
              }),
              Gi = "none" === li.source || "frozen_user_agent" === li.source ? null : li;
            return Iu([
              ["android_model", (0, mu.d)()],
              ["cpu_architecture", (0, mu.i)()],
              ["os_bitness", "32" === (null === ii || void 0 === ii ? void 0 : ii.bitness) || "64" === (null === ii || void 0 === ii ? void 0 : ii.bitness) ? ii.bitness : null],
              ["browser_full_version", null !== Wi && null !== mi ? `${Wi.brand.slice(0,40)} ${mi}` : null],
              ["real_os_version", null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.version) && void 0 !== ui ? ui : null],
              ["real_os_version_source", null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.source) && void 0 !== Ui ? Ui : null],
              ["windows_release", "windows" === ei && null !== Ri ? (0, iu.n)(Ri) : null]
            ])
          }("string" === typeof ui ? null : ui))
        })), Ci.appBridge.ready.then((() => {
          this.tag(function() {
            var ii, ui;
            const Ui = null !== (ii = null === (ui = Ci.appBridge.appHello) || void 0 === ui ? void 0 : ui.build) && void 0 !== ii ? ii : "";
            return Iu([
              ["app_version", (0, bi.d)()],
              ["app_build", lu.test(Ui) ? Ui : null]
            ])
          }())
        })), (0, Li.j)((ii => {
          this.onAnalyticsUpdate(ii)
        }))
      }
      onAnalyticsUpdate(ii) {
        const ui = (0, Mi.g)(ii, "qm");
        if (void 0 === ui) return;
        const Ui = Math.round(ui);
        Ui !== this.refreshHz && (this.refreshHz = Ui, this.tag(Iu([
          ["refresh_hz", Ui],
          ["refresh_hz_band", (0, Ji.j)(Ui)]
        ])))
      }
      tag(ii) {
        Object.keys(ii).length > 0 && this.replay.setSessionProperties(ii)
      }
    }
    var Zu = Ui(467),
      Xu = Ui(829);

    function Qu() {
      var ii;
      const ui = navigator,
        Ui = new Date;
      return {
        local_hour: Ui.getHours(),
        local_weekday: Ui.getDay(),
        ...ui.hardwareConcurrency ? {
          cpu_cores: ui.hardwareConcurrency
        } : {},
        ...ui.deviceMemory ? {
          device_memory_gb: ui.deviceMemory
        } : {},
        ...null !== (ii = ui.connection) && void 0 !== ii && ii.effectiveType ? {
          network_type: ui.connection.effectiveType
        } : {},
        ...vu()
      }
    }

    function zu(ii) {
      var ui;
      const Ui = ii.tags;
      return {
        panel_entry_reason: null !== (ui = Ui.recording_reason) && void 0 !== ui ? ui : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Ui.sample_rate ? {} : {
          panel_entry_sample_rate: Ui.sample_rate
        }
      }
    }

    function Yu(ii, ui) {
      return {
        recording_id: ii.recordingId,
        recording_scopes: ii.scopes.join(","),
        dom_recorded: ui
      }
    }

    function du(ii, ui) {
      const Ui = {};
      for (const [ei, Ri] of Object.entries(ui)) Ui[`${ii}${ei}`] = Ri;
      return Ui
    }
    var su = Ui(1198),
      Ou = Ui(7564);
    class tu {
      constructor(ii) {
        this.options = ii, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ii, ui) {
        this.evictExpired(ii, ui);
        let Ui = this.buckets.get(ii);
        var ei, Ri;
        (void 0 === Ui || ui - Ui.startMs >= this.options.windowMs) && (Ui = {
          startMs: ui,
          count: 0,
          suppressed: null !== (ei = null === (Ri = Ui) || void 0 === Ri ? void 0 : Ri.suppressed) && void 0 !== ei ? ei : 0
        }, this.buckets.set(ii, Ui));
        if (Ui.count >= this.options.maxPerWindow) return Ui.suppressed++, null;
        Ui.count++;
        const Wi = Ui.suppressed;
        return Ui.suppressed = 0, Wi
      }
      evictExpired(ii, ui) {
        if (!(ui - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = ui;
          for (const [Ui, ei] of this.buckets) {
            const Ri = (ui - ei.startMs) / this.options.windowMs;
            Ui !== ii && Ri >= (0 === ei.suppressed ? 1 : 10) && this.buckets.delete(Ui)
          }
        }
      }
    }

    function Tu(ii, ui, Ui) {
      const ei = new URL(ii);
      return ei.pathname = `${ei.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ui)}`, ei.searchParams.set("timestamp", String(Math.round(Ui - 5e3))), ei.toString()
    }
    class qu {
      constructor(ii) {
        this.options = ii, this.throttle = new tu({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ii, ui) {
        const Ui = Date.now(),
          ei = this.throttle.allow("logged", Ui);
        var Ri;
        null !== ei && this.options.captureError(ii.message || ii.name, {
          error_name: ii.name || null,
          error_fingerprint: null !== (Ri = ui.fingerprint) && void 0 !== Ri ? Ri : null,
          suppressed_since_last: ei
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Tu(this.options.dashboardHost, this.options.getSessionId(), Ui)
          } : {}
        }
      }
    }

    function hu(ii) {
      return ii < 50 ? "<50" : ii < 100 ? "50-100" : ii < 200 ? "100-200" : ii < 400 ? "200-400" : "400+"
    }
    class gu {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ii, ui) {
        this.gamesJoined.includes(ii) || this.gamesJoined.push(ii), null === this.firstGame && (this.firstGame = {
          joinedAtMs: ui,
          leftAtMs: null
        })
      }
      gameLeft(ii) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = ii)
      }
      setFlag(ii) {
        return !this.flags.has(ii) && (this.flags.add(ii), !0)
      }
      setFpsTags(ii) {
        this.fpsTags = ii
      }
      addHitch(ii) {
        return !(ii <= this.maxHitchMs) && (this.maxHitchMs = ii, !0)
      }
      addPingSample(ii) {
        const ui = this.pingTags();
        this.pingSumMs += ii, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ii);
        const Ui = this.pingTags();
        return (null === ui || void 0 === ui ? void 0 : ui.ping_avg_bucket) !== (null === Ui || void 0 === Ui ? void 0 : Ui.ping_avg_bucket) || (null === ui || void 0 === ui ? void 0 : ui.ping_max_bucket) !== (null === Ui || void 0 === Ui ? void 0 : Ui.ping_max_bucket)
      }
      addUnboundKeyPresses(ii) {
        for (const [Ui, ei] of ii) {
          var ui;
          this.unboundKeyPresses.set(Ui, (null !== (ui = this.unboundKeyPresses.get(Ui)) && void 0 !== ui ? ui : 0) + ei)
        }
      }
      setPointerDevice(ii) {
        const ui = ii !== this.pointerDevice;
        return this.pointerDevice = ii, ui
      }
      toProperties() {
        var ii;
        let ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ii = this.gamesJoined[0]) && void 0 !== ii ? ii : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(ui),
            had_error: this.flags.has("had_error"),
            disconnected: this.flags.has("disconnected"),
            purchase_intent: this.flags.has("purchase_intent"),
            ad_shown: this.flags.has("ad_shown"),
            max_hitch_ms: this.maxHitchMs,
            pointer_device: this.pointerDevice,
            ...this.unboundKeyTags()
          },
          ...this.fpsTags,
          ...this.pingTags()
        }
      }
      unboundKeyTags() {
        let ii = 0,
          ui = "",
          Ui = 0;
        for (const [ei, Ri] of this.unboundKeyPresses) ii += Ri, (Ri > Ui || Ri === Ui && ei < ui) && (ui = ei, Ui = Ri);
        return {
          unbound_key_presses: ii,
          top_unbound_key: ui
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: hu(this.pingSumMs / this.pingSamples),
          ping_max_bucket: hu(this.maxPingMs)
        }
      }
      isQuickQuit(ii) {
        var ui;
        if (null === this.firstGame) return !1;
        const Ui = null !== (ui = this.firstGame.leftAtMs) && void 0 !== ui ? ui : ii;
        return null !== Ui && Ui - this.firstGame.joinedAtMs < ei.v
      }
    }
    var ru = Ui(764),
      ku = Ui(489),
      ju = Ui(171),
      nu = Ui(1294),
      Vu = Ui(162),
      Hu = Ui(22),
      Eu = Ui(2616),
      fu = Ui(1774),
      Nu = Ui(31),
      yu = Ui(1771),
      Ku = Ui(1609),
      cu = Ui(2005),
      ou = Ui(3062),
      Fu = Ui(2190),
      xu = Ui(42809),
      au = Ui(42804),
      Au = Ui(1673);
    class Mu {
      constructor(ii, ui, Ui) {
        this.replay = ii, this.quitContext = ui, this.flows = Ui, this.errorThrottle = new tu({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new tu({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ii => {
            const ui = ii.error;
            this.captureError("error", ii.message, ii.filename ? `${ii.filename}:${ii.lineno}:${ii.colno}` : null, ui instanceof Error ? ui.name : null, (0, au.c)(ii))
          })), window.addEventListener("unhandledrejection", (ii => {
            const ui = ii.reason;
            this.captureError("unhandled_rejection", ui instanceof Error ? ui.message : String(ui), null, ui instanceof Error ? ui.name : null, (0, au.c)(ii))
          })), Nu.h.subscribe("unrecoverableError", (ii => {
            this.captureError("unrecoverable", ii, null, null, !0)
          })),
          function(ii) {
            var ui, Ui;
            if ("undefined" === typeof PerformanceObserver || null === (ui = null === (Ui = PerformanceObserver.supportedEntryTypes) || void 0 === Ui ? void 0 : Ui.includes("long-animation-frame")) || void 0 === ui || !ui) return;
            let ei = null;
            new PerformanceObserver((ui => {
              for (const Wi of ui.getEntries()) {
                var Ui, Ri;
                const ui = Wi,
                  mi = !(null !== ei && ui.startTime - ei.endMs < 50) || ui.duration >= 3 * (null !== (Ui = null === (Ri = ei) || void 0 === Ri ? void 0 : Ri.durationMs) && void 0 !== Ui ? Ui : 0);
                ei = {
                  endMs: ui.startTime + ui.duration,
                  durationMs: ui.duration
                }, !document.hidden && ui.duration >= 100 && mi && ii({
                  frameMs: ui.duration,
                  mainThreadMs: (0, Au.n)(ui)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((ii => {
            this.onFrameHitch(ii)
          }))
      }
      attachToRender() {
        var ii;
        if (this.attachedToRender) return;
        const ui = (0, Ku.jb)().gameRender();
        if (null === ui) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", ui.renderer]
          ]),
          ...Su()
        });
        const Ui = null !== (ii = ui.contextEvents) && void 0 !== ii ? ii : ui.canvas;
        Ui.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Ui.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ii, ui, Ui, Ri, Wi) {
        const mi = di(ui).slice(0, 300);
        Wi && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const li = this.errorThrottle.allow(`${ii}:${mi}`, Date.now());
        null !== li && (this.replay.captureClientError(ii, mi, {
          source: Ui,
          error_name: Ri,
          suppressed_since_last: li
        }), this.replay.addReplayMarker(ei.s.error, {
          kind: ii,
          message: mi
        }))
      }
      onFrameHitch(ii) {
        let {
          frameMs: ui,
          mainThreadMs: Ui
        } = ii;
        const ei = this.flows.stay;
        if (null === ei || null === ei.playableAtMs || performance.now() - ei.playableAtMs < 2e3) return;
        (0, Fu.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ui));
        const Ri = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Ri && this.replay.capture("frame_hitch", {
          rm: Math.round(ui),
          main_thread_ms: Math.round(Ui),
          game_name_with_variation: ei.name,
          suppressed_since_last: Ri
        })
      }
    }
    var bu = Ui(9887),
      Ju = Ui(476),
      wu = Ui(1347);
    class Bu {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ii, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === ui ? 1 / 0 : ii.indexOf(ui)
      }
      reach(ii) {
        const ui = this.steps.indexOf(ii);
        if (ui > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, ui), null;
        const Ui = ui === this.gateIndex ? Math.max(ui, this.heldIndex) : ui;
        return Ui <= this.furthestIndex ? null : (this.furthestIndex = Ui, Ui)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const pu = {
      unbound_key_burst: {
        count: 4,
        windowMs: 5e3
      },
      menu_toggling: {
        count: 4,
        windowMs: 1e4
      },
      block_change_refused: {
        count: 3,
        windowMs: 1e4
      },
      pointer_lock_failed: {
        count: 2,
        windowMs: 1e4
      }
    };
    class Lu {
      constructor(ii) {
        this.threshold = ii, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ii) {
        const {
          count: ui,
          windowMs: Ui
        } = this.threshold;
        if (!this.armed && ii - this.lastAtMs >= Ui && (this.armed = !0), this.lastAtMs = ii, !this.armed) return !1;
        for (this.times.push(ii); this.times.length > 0 && ii - this.times[0] >= Ui;) this.times.shift();
        return !(this.times.length < ui) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Cu {
      constructor(ii) {
        this.onSignal = ii, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [ui, Ui] of Object.entries(pu)) this.bursts.set(ui, new Lu(Ui))
      }
      note(ii, ui) {
        if (this.bursts.get(ii).note(ui)) {
          const {
            count: ui,
            windowMs: Ui
          } = pu[ii];
          this.signal(ii, ui, Ui)
        }
      }
      checkIdle(ii) {
        let {
          nowMs: ui,
          lastInputAtMs: Ui,
          pointerLocked: ei,
          playable: Ri,
          visible: Wi
        } = ii;
        ui - (null !== Ui && void 0 !== Ui ? Ui : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && ei && Ri && Wi && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ui = ii && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ii ? 1 : 0),
          frustration_signals: ui.join(",")
        }
      }
      signal(ii, ui, Ui) {
        this.signalCount++, this.seen.includes(ii) || this.seen.push(ii), this.onSignal(ii, ui, Ui)
      }
    }
    const iU = bu.j.indexOf("first_input"),
      uU = bu.j.indexOf("first_move"),
      UU = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class eU {
      constructor(ii, ui, Ui) {
        this.replay = ii, this.quitContext = ui, this.deps = Ui, this.ladder = new Bu(bu.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new tu({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new mi(ii), this.frustration = new Cu(((ii, ui, Ui) => {
          this.onFrustration(ii, ui, Ui)
        })), ui.setFlowProperties((ii => this.quitProperties(ii)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ii;
        this.reachStep("page_loaded"), Nu.h.subscribe("sessionReplayStayOpened", (ii => {
          this.resendStay(ii)
        })), Nu.h.subscribe("pointerLockUpdate", (ii => {
          this.pointerLockChanged(ii)
        })), Nu.h.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Nu.h.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Nu.h.subscribe("controlsTutorialShown", (ii => {
          this.controlsTutorialShown(ii)
        })), Nu.h.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), Nu.h.subscribe("appManagerUpdated|menuStack", (ii => {
          this.menuStackChanged(ii)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ii = (0, xu.c)()) || void 0 === ii || ii.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ii, ui, Ui) {
        const ei = Ui && ui === this.lastGameName;
        this.lastGameName = ui, this.stopWatchingMoves();
        const Ri = {
          name: ui,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Bu(bu.j, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Ri, this.reachStayStep("joined"), ii >= 2 && !ei && this.reachStep("second_game"), Ri
      }
      gamePlayable() {
        const ii = this.currentStay;
        null !== ii && (ii.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ii = this.currentStay;
        null === ii || null === ii.playableAtMs || ii.ladder.furthestStepIndex >= iU || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      xS() {
        var ii, ui, Ui;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ii = this.quitContext.getLastInputAtMs()) && void 0 !== ii ? ii : 0, null !== (ui = null === (Ui = this.currentStay) || void 0 === Ui ? void 0 : Ui.playableAtMs) && void 0 !== ui ? ui : 0),
          pointerLocked: this.deps.isPointerLocked() && "gamepad" !== this.deps.getInputDevice(),
          playable: this.isPlayable(),
          visible: this.deps.isPageVisible()
        })
      }
      pointerLocked() {
        this.isPlayable() && (this.everPointerLocked = !0, this.activate("first_pointer_lock"), this.reachStep("pointer_locked"), this.reachStayStep("pointer_locked"))
      }
      pointerLockFailed() {
        this.isPlayable() && this.deps.now() - this.pointerUnlockedAtMs >= 1500 && this.noteFrustration("pointer_lock_failed")
      }
      moved() {
        this.stopWatchingMoves(), this.activate("first_move", {
          input: UU[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(ii) {
        const ui = this.menuStack;
        this.menuStack = ii;
        const Ui = (0, wu.M)(ii);
        if (null === Ui || ui.includes(Ui)) return;
        if ("dialog" === Ui.kind) return void this.menuOpened(Ui.menu, "inventory" === Ui.menu ? "first_inventory_open" : null);
        const ei = "pause" === Ui.kind || Ui.page === Ju.r.SETTINGS;
        this.menuOpened("pause" === Ui.kind ? "pause" : Ui.page, ei ? "first_settings_open" : null), ei && !(0, wu.h)(ui) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(ii) {
        ii ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ii) {
        const ui = `controls_tutorial_${ii}`;
        this.activations.has(ui) || (this.activations.add(ui), this.replay.capture("controls_tutorial_shown", {
          tutorial: ii,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ii = this.currentStay;
        null !== ii && ii.unboundKeyPresses < bu.m && (ii.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: ii.unboundKeyPresses
        }))
      }
      noteFrustration(ii) {
        this.frustration.note(ii, this.deps.now())
      }
      quitProperties(ii) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(ii),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var ii;
        return {
          furthest_step: null !== (ii = this.ladder.furthest) && void 0 !== ii ? ii : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(ii) {
        null !== this.ladder.reach(ii) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(ei.s.step, {
          step: bu.e.indexOf(ii)
        }))
      }
      resendStay(ii) {
        const ui = this.currentStay;
        var Ui;
        null !== ui && ui.name === ii && this.deps.publishStayProgress({
          furthestStep: null !== (Ui = ui.ladder.furthest) && void 0 !== Ui ? Ui : void 0,
          unboundKeyPresses: ui.unboundKeyPresses
        })
      }
      reachStayStep(ii) {
        var ui;
        const Ui = null === (ui = this.currentStay) || void 0 === ui ? void 0 : ui.ladder;
        void 0 !== Ui && null !== Ui.reach(ii) && this.deps.publishStayProgress({
          furthestStep: Ui.furthest
        })
      }
      menuOpened(ii, ui) {
        this.replay.capture("menu_opened", {
          menu: ii
        }), null !== ui && this.activate(ui)
      }
      activate(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ii) || (this.activations.add(ii), this.replay.capture(ii, {
          ...ui,
          ...this.timing()
        }))
      }
      timing() {
        var ii, ui;
        const Ui = this.deps.now(),
          ei = null !== (ii = null === (ui = this.currentStay) || void 0 === ui ? void 0 : ui.playableAtMs) && void 0 !== ii ? ii : null;
        return {
          ms_since_page_load: Math.round(Ui),
          ms_since_playable: null === ei ? null : Math.round(Ui - ei)
        }
      }
      onFrustration(ii, ui, Ui) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(ei.s.frustration, {
          signal: bu.g.indexOf(ii)
        });
        const Ri = this.frustrationThrottle.allow(ii, Date.now());
        null !== Ri && this.replay.capture("frustration_signal", {
          signal: ii,
          count: ui,
          window_ms: Ui,
          suppressed_since_last: Ri
        })
      }
      watchMoves() {
        var ii, ui;
        if (0 === this.moveSubscriptions.length && (null !== (ii = null === (ui = this.currentStay) || void 0 === ui ? void 0 : ui.ladder.furthestStepIndex) && void 0 !== ii ? ii : 1 / 0) < uU) {
          const ii = () => {
            this.moved()
          };
          this.moveSubscriptions = [Nu.h.subscribe("usedKeyboard", ii), Nu.h.subscribe("stickMoved", ii)]
        }
      }
      stopWatchingMoves() {
        for (const ii of this.moveSubscriptions) Nu.h.unsubscribe(ii);
        this.moveSubscriptions = []
      }
    }
    const RU = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      WU = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function mU(ii) {
      var ui;
      return null !== (ui = WU.find((ui => ii.includes(ui)))) && void 0 !== ui ? ui : "none"
    }

    function lU(ii, ui, Ui) {
      return null !== ii && ui - ii < Ui
    }
    class GU {
      constructor() {
        this.history = {
          lastHitchAtMs: null,
          lastDeathAtMs: null,
          lastInputAtMs: null,
          lastErrorAtMs: null,
          lastAdFinishedAtMs: null,
          adPlaying: !1
        }, this.lastLoadStep = null, this.flowProperties = () => ({})
      }
      setFlowProperties(ii) {
        this.flowProperties = ii
      }
      noteInput(ii) {
        this.history.lastInputAtMs = ii
      }
      noteHitch(ii) {
        this.history.lastHitchAtMs = ii
      }
      noteDeath(ii) {
        this.history.lastDeathAtMs = ii
      }
      noteError(ii) {
        this.history.lastErrorAtMs = ii
      }
      getLastInputAtMs() {
        return this.history.lastInputAtMs
      }
      forgetGame() {
        this.history.lastDeathAtMs = null, this.history.lastHitchAtMs = null, this.history.lastErrorAtMs = null
      }
      noteAdStarted() {
        this.history.adPlaying = !0
      }
      noteAdFinished(ii) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = ii
      }
      noteLoadStep(ii) {
        this.lastLoadStep = ii
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(ii) {
        const ui = function(ii, ui) {
            var Ui, ei;
            const Ri = [];
            return lU(ui.lastHitchAtMs, ii.nowMs, 15e3) && Ri.push("quit_after_hitch"), lU(ui.lastDeathAtMs, ii.nowMs, 15e3) && Ri.push("quit_after_death"), ii.loading ? Ri.push("quit_during_load") : "page" !== ii.quitFrom || ii.inGame && !ii.menuOpen || Ri.push("quit_in_menu"), lU(null !== (Ui = ui.lastInputAtMs) && void 0 !== Ui ? Ui : 0, ii.nowMs, 6e4) || Ri.push("quit_idle"), (!0 === ui.adPlaying || lU(null !== (ei = ui.lastAdFinishedAtMs) && void 0 !== ei ? ei : null, ii.nowMs, 3e4)) && Ri.push("quit_after_ad"), Ri
          }(ii, this.history),
          Ui = function(ii, ui) {
            var Ui;
            return lU(ui.lastDeathAtMs, ii, 1e4) || lU(null !== (Ui = ui.lastErrorAtMs) && void 0 !== Ui ? Ui : null, ii, 1e4)
          }(ii.nowMs, this.history),
          ei = {
            quit_from: ii.quitFrom,
            in_game: ii.inGame,
            quit_reasons: ui.join(","),
            quit_reason: mU(ui),
            rage_quit: Ui,
            ...this.flowProperties(Ui)
          };
        var Ri;
        ui.includes("quit_during_load") && (ei.last_load_step = null !== (Ri = this.lastLoadStep) && void 0 !== Ri ? Ri : "none");
        null !== ii.gameName && (ei.game_name_with_variation = ii.gameName, ei.game_name = (0, ju.Lb)(ii.gameName));
        for (const Wi of RU) ei[Wi] = ui.includes(Wi);
        return {
          reasons: ui,
          properties: ei
        }
      }
    }
    class IU {
      constructor(ii) {
        this.deps = ii, this.quitContext = new GU, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
      }
      joinStarted() {
        this.loading = !0, this.nextLeaveIsNotAQuit = !1, this.inGame && (this.switching = !0), this.resolvePendingQuitAsSwitch()
      }
      gameJoined() {
        this.inGame = !0, this.switching = !1
      }
      gamePlayable() {
        this.loading = !1
      }
      joinFailed(ii) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", ii)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(ii) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: ii
        })
      }
      gameLeft(ii) {
        const ui = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Ui = this.switching,
          ei = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ii) return;
        if (Ui || (this.loading = !1), ui) return void this.quitContext.forgetGame();
        const Ri = this.quitContext.quit({
          quitFrom: "game",
          gameName: ii,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: ei,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Ui ? this.captureSwitch(Ri) : this.startPendingQuit(Ri)
      }
      gameReplayOpened(ii) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(ii), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: ii
        })
      }
      playPageLeft() {
        this.loading && !this.inGame && (this.loading = !1, this.startPendingQuit(this.quitContext.quit({
          quitFrom: "game",
          gameName: null,
          nowMs: this.deps.now(),
          inGame: !1,
          loading: !0,
          menuOpen: !1
        })))
      }
      pageHidden(ii) {
        if (this.exited) return;
        this.exited = !0;
        const ui = this.pendingQuit;
        null !== ui && (clearTimeout(ui.timer), this.pendingQuit = null, this.deps.onGameQuit(ui.quit), this.deps.captureOnExit("quit_context", ui.quit.properties, ui.atEpochMs));
        const Ui = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          ei = this.quitContext.quit(Ui);
        this.inGame && this.deps.onGameQuit(ei), this.deps.captureOnExit("quit_context", {
          ...ii,
          ...ei.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ii) {
        this.resolvePendingQuitAsSwitch();
        const ui = {
          quit: ii,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === ui && (this.pendingQuit = null, this.deps.onGameQuit(ii), this.deps.capture("quit_context", ii.properties, ui.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = ui
      }
      resolvePendingQuitAsSwitch() {
        const ii = this.pendingQuit;
        null !== ii && (clearTimeout(ii.timer), this.pendingQuit = null, "string" === typeof ii.quit.properties.game_name_with_variation && this.captureSwitch(ii.quit))
      }
      captureSwitch(ii) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: ii.properties.game_name_with_variation,
          from_game_name: ii.properties.game_name,
          after_death: ii.reasons.includes("quit_after_death"),
          after_hitch: ii.reasons.includes("quit_after_hitch")
        })
      }
    }
    var vU = Ui(9900);
    class SU {
      constructor(ii) {
        this.replay = ii, this.pointerLockThrottle = new tu({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ii) {
        ii.onUnboundKey((ii => {
          this.onUnboundKey(ii)
        })), ii.onPointerLock((ii => {
          const ui = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== ui && this.replay.capture("pointer_lock_changed", {
            locked: ii,
            in_game: "inGame" === Hu.c.get("gameState"),
            menu_open: (0, Fu.q)(),
            suppressed_since_last: ui
          })
        })), Nu.h.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ii) {
        var ui, Ui;
        const ei = (0, yu.b)().gameNameWithVariation;
        ei !== this.game && (this.flush(!1), this.game = ei);
        const Ri = null !== (ui = (0, vU.i)(ii)) && void 0 !== ui ? ui : ii;
        this.counts.set(Ri, (null !== (Ui = this.counts.get(Ri)) && void 0 !== Ui ? Ui : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ii) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const ui = (Ui = this.counts, [...Ui].sort(((ii, ui) => ui[1] - ii[1] || (ii[0] < ui[0] ? -1 : 1))));
        var Ui;
        let ei = 0;
        for (const [, Wi] of ui) ei += Wi;
        const Ri = {
          key_counts: Object.fromEntries(ui),
          keys: ui.map((ii => {
            let [ui] = ii;
            return ui
          })).join(","),
          top_key: ui[0][0],
          presses: ei,
          game_name: null === this.game ? null : (0, ju.Lb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ii ? this.replay.captureOnExit("unbound_keys", Ri) : this.replay.capture("unbound_keys", Ri)
      }
    }
    var PU = Ui(433);

    function DU(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = PU.i[ii]) || void 0 === Ui ? void 0 : Ui.toLowerCase()) && void 0 !== ui ? ui : String(ii)
    }
    class ZU {
      constructor(ii, ui) {
        this.replay = ii, this.quitContext = ui, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ii) {
        if (this.steps.has(ii)) return;
        const ui = performance.now();
        this.steps.set(ii, ui);
        const Ui = DU(ii);
        this.quitContext.noteLoadStep(Ui), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Ui,
          step_number: ii,
          ms_since_page_load: Math.round(ui),
          ms_since_load_start: null === this.startedAtMs ? null : Date.now() - this.startedAtMs
        })
      }
      ended() {
        this.startedAtMs = null, this.resetSteps()
      }
      forgetStart() {
        this.startedAtMs = null
      }
      playable() {
        let ii = null,
          ui = null;
        for (const [ei, Ri] of [...this.steps].sort(((ii, ui) => ii[1] - ui[1]))) null !== ui && (null === ii || Ri - ui > ii.ms) && (ii = {
          step: ei,
          ms: Ri - ui
        }), ui = Ri;
        const Ui = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Ui,
          slowest_load_step: null === ii ? null : DU(ii.step),
          slowest_load_step_ms: null === ii ? null : Math.round(ii.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var XU = Ui(785);
    class QU {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ii) {
        if (this.events++, 0 !== ii.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: ui,
            deltaY: Ui
          } = ii;
          0 === ui || 0 === Ui || ii.shiftKey || this.diagonals++, 0 !== Ui && this.addPixelStep(Math.abs(Ui))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(ii) {
        this.pixelEvents++, 0 === this.notch && ii >= 10 && (this.notch = ii), (ii >= 2 && ii === this.previousDelta || this.isWholeNotches(ii)) && this.mouseLikeEvents++, this.previousDelta = ii
      }
      isWholeNotches(ii) {
        if (0 === this.notch || ii < 10) return !1;
        const ui = ii > this.notch ? ii / this.notch : this.notch / ii;
        return Math.abs(ui - Math.round(ui)) < .02
      }
      decide() {
        const ii = this.pixelEvents >= 20,
          ui = this.sawPinchGesture || this.diagonals > 0,
          Ui = this.sawPinchGesture || this.diagonals >= 3 || ii && this.mouseLikeEvents <= .3 * this.pixelEvents,
          ei = this.lineEvents >= 3 || ii && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Ui && this.lineEvents > 0 || ei && ui ? "unknown" : Ui ? "touchpad" : ei ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class zU {
      constructor(ii) {
        this.replay = ii, this.classifier = new QU, this.listening = new AbortController
      }
      start() {
        const ii = (0, XU.d)();
        if ("touchOnly" === ii) return;
        const ui = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ii => {
          this.settle(this.classifier.addWheel(ii))
        }), ui), "mouseOnly" === ii && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), ui)
      }
      settle(ii) {
        null !== ii && (this.listening.abort(), this.replay.setPointerDevice(ii))
      }
    }
    const YU = ["keydown", "pointerdown", "touchstart"];

    function dU() {
      return performance.getEntriesByType("navigation")[0]
    }
    class sU {
      constructor(ii) {
        this.replay = ii, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ii) {
            var ui;
            let Ui = !1;
            const ei = (ui, ei, Ri) => {
              Ui || (Ui = !0, ii(ui, ei, Ri))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (ui = PerformanceObserver.supportedEntryTypes) && void 0 !== ui && ui.includes("first-input")) {
              const ii = new PerformanceObserver((ui => {
                const [Ui] = ui.getEntries();
                ii.disconnect(), ei(Ui.name, Ui.startTime, !0)
              }));
              return void ii.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Ri = new AbortController,
              Wi = ii => {
                Ri.abort(), ei(ii.type, ii.timeStamp, !1)
              };
            for (const mi of YU) window.addEventListener(mi, Wi, {
              capture: !0,
              passive: !0,
              signal: Ri.signal
            })
          }(((ii, ui, Ui) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ii],
              ["ms_since_page_load", Math.round(ui)],
              ["buffered", Ui]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ii, ui) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ii],
          ["ms_since_playable", Math.round(performance.now() - ui)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ii = dU(),
          ui = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ii ? Math.round(ii.responseStart) : null,
          first_contentful_paint_ms: ui ? Math.round(ui.startTime) : null,
          dom_content_loaded_ms: null !== ii && void 0 !== ii && ii.domContentLoadedEventEnd ? Math.round(ii.domContentLoadedEventEnd) : null,
          transfer_kb: ii ? Math.round(ii.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Ui = () => {
          var ii, ui;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ii = null === (ui = dU()) || void 0 === ui ? void 0 : ui.loadEventStart) && void 0 !== ii ? ii : performance.now())
          })
        };
        "complete" === document.readyState ? Ui() : window.addEventListener("load", Ui, {
          once: !0
        })
      }
    }
    class OU {
      constructor(ii, ui) {
        this.replay = ii, this.quitContext = ui, this.settings = Hu.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Nu.h.subscribe("purchaseStarted", (ii => {
          let {
            product: ui
          } = ii;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: ui
          })
        })), Nu.h.subscribe("purchaseEnded", (ii => {
          let {
            outcome: ui
          } = ii;
          this.replay.capture("purchase_ended", {
            outcome: ui
          })
        })), Nu.h.subscribe("adRequested", (ii => {
          let {
            adKind: ui,
            provider: Ui
          } = ii;
          this.adRequest = {
            adKind: ui,
            provider: Ui,
            atMs: performance.now()
          }
        })), Nu.h.subscribe("appManagerUpdated|soundOnFromAd", (ii => {
          ii && null !== this.playingAd ? this.onAdFinished() : ii || null !== this.playingAd || this.onAdStarted()
        })), Nu.h.subscribe("appManagerUpdated|clientEscMenuOptions", (ii => {
          Hu.c.isApplyingDefaults ? this.settings = ii : this.onSettingsChanged(ii)
        }))
      }
      onAdStarted() {
        var ii, ui;
        const Ui = performance.now(),
          ei = null !== this.adRequest && Ui - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ii = null === ei || void 0 === ei ? void 0 : ei.adKind) && void 0 !== ii ? ii : "unknown",
          provider: null !== (ui = null === ei || void 0 === ei ? void 0 : ei.provider) && void 0 !== ui ? ui : null,
          startedAtMs: Ui
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Ui))
      }
      onAdFinished() {
        const ii = performance.now(),
          ui = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ii), this.replay.capture("ad_finished", {
          ...this.adProperties(ui, ii),
          ad_ms: Math.round(ii - ui.startedAtMs)
        })
      }
      adProperties(ii, ui) {
        return {
          ad_kind: ii.ad_kind,
          provider: ii.provider,
          minutes_since_page_load: Math.floor(ui / 6e4),
          in_game: "inGame" === Hu.c.get("gameState")
        }
      }
      onSettingsChanged(ii) {
        Object.assign(this.pendingSettings, function(ii, ui) {
          const Ui = {};
          for (const ei of Object.keys(ui)) ii[ei] !== ui[ei] && (Ui[ei] = ui[ei]);
          return Ui
        }(this.settings, ii)), this.settings = ii, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function tU(ii) {
      switch ((0, ru.q)(ii)) {
        case ku.e.DISCORD_GUILD:
          return "discord_guild";
        case ku.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, ru.G)(ii) ? "public" : "private"
      }
    }
    class TU {
      constructor(ii) {
        this.replay = ii, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new sU(ii), this.leaves = new IU({
          capture: (ui, Ui, ei) => {
            void 0 === ei ? ii.capture(ui, Ui) : ii.captureAt(ui, Ui, ei)
          },
          captureOnExit: (ui, Ui, ei) => {
            ii.captureOnExit(ui, Ui, ei)
          },
          onGameQuit: ii => {
            let {
              reasons: ui,
              properties: Ui
            } = ii;
            const ei = Ui.game_name_with_variation;
            Nu.h.dS("sessionReplayGameQuit", {
              reasons: ui,
              gameName: "string" === typeof ei ? ei : null
            })
          },
          isMenuOpen: Fu.q,
          isJoinAbandoned: ou.c,
          now: () => performance.now()
        }), this.joinLoad = new ZU(ii, this.leaves.quitContext), this.flows = function(ii, ui) {
          return new eU(ii, ui, {
            now: () => performance.now(),
            isTouchScreen: () => Hu.c.get("isTouchScreen"),
            getInputDevice: () => Hu.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ii => {
              Nu.h.dS("sessionReplayStayProgress", ii)
            }
          })
        }(ii, this.leaves.quitContext), this.health = new Mu(ii, this.leaves.quitContext, this.flows)
      }
      start() {
        const ii = (0, xu.c)(),
          ui = new SU(this.replay);
        null !== ii && ui.start(ii), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Ui = Hu.c.get("gameState");
        "inGame" === Ui ? this.joinConnectedGame() : "loadingScreen" !== Ui && "findingLobby" !== Ui || this.leaves.joinStarted(), this.subscribeToGameFlow(), new OU(this.replay, this.leaves.quitContext).start(), new zU(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Ku.cb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.EY()
        }), 1e3), window.addEventListener("pagehide", (() => {
          ui.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ii => {
          ii.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ii = ii => {
          var ui, Ui;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ii.timeStamp), this.flows.input();
          const ei = null !== (ui = null === (Ui = this.flows.stay) || void 0 === Ui ? void 0 : Ui.playableAtMs) && void 0 !== ui ? ui : null;
          this.pageEvents.firstInGameInputSent || null === ei || this.pageEvents.onFirstInGameInput(ii.type, ei)
        };
        for (const ui of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(ui, ii, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Nu.h.subscribe("joinedGame", (ii => {
          let {
            gameNameWithVariation: ui,
            lobbyName: Ui
          } = ii;
          (0, ou.c)() || this.onJoinedGame(ui, Ui)
        })), Nu.h.subscribe("leaveGame", (() => {
          var ii, ui;
          const Ui = null !== (ii = null === (ui = this.flows.stay) || void 0 === ui ? void 0 : ui.name) && void 0 !== ii ? ii : null;
          this.onLeftGame(), this.leaves.gameLeft(Ui)
        })), Nu.h.subscribe("replayViewer|replayLoaded", (() => {
          const ii = this.flows.stay;
          null !== ii && (this.onLeftGame(), this.leaves.gameReplayOpened(ii.name))
        })), Nu.h.subscribe("matchmakeAndPlayStepCompleted", (ii => {
          let {
            step: ui
          } = ii;
          this.joinLoad.stepCompleted(ui)
        })), Nu.h.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Nu.h.subscribe("joinFailed", (ii => {
          let {
            step: ui,
            severity: Ui
          } = ii;
          this.leaves.joinFailed({
            step: ui,
            severity: Ui,
            game_name_with_variation: (0, yu.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Nu.h.subscribe("kickedForAfk", (() => {
          var ii, ui;
          this.leaves.kickedForAfk(null !== (ii = null === (ui = this.flows.stay) || void 0 === ui ? void 0 : ui.name) && void 0 !== ii ? ii : null)
        })), Nu.h.subscribe("unwantedLeftGame", (ii => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ii.reason,
            can_reconnect: ii.canReconnect,
            automatically_reconnect: ii.automaticallyReconnect,
            requires_refresh: ii.requiresRefresh
          })
        })), Nu.h.subscribe("appManagerUpdated|gameState", (ii => {
          "loadingScreen" === ii ? this.leaves.joinStarted() : "findingLobby" === ii ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Hu.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ii ? this.onPlayable() : "landingPage" === ii && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Nu.h.subscribe("appManagerUpdated|gameEntrySource", (ii => {
          "autoReconnect" !== ii && "manualReconnect" !== ii || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ii
          })
        })), Nu.h.subscribe("sessionReplayPlayerKill", (ii => {
          let {
            killstreak: ui
          } = ii;
          this.replay.capture("player_kill", {
            killstreak: ui
          })
        }))
      }
      onPlayable() {
        (0, ou.c)() || (0, yu.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, yu.d)()) return;
        const {
          gameNameWithVariation: ii,
          lobbyName: ui
        } = (0, yu.b)();
        null !== ii && null !== ui ? this.onJoinedGame(ii, ui) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ii, ui) {
        this.replay.takeFullSnapshot();
        const Ui = (0, ru.G)(ui),
          ei = Hu.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ii, "autoReconnect" === ei || "manualReconnect" === ei), "inGame" === Hu.c.get("gameState") && this.flows.gamePlayable();
        const Ri = cu.clientSidePartyStateManager.getPartyInformation(),
          Wi = {
            game_name: (0, ju.Lb)(ii),
            game_name_with_variation: ii,
            game_number: this.gamesJoined,
            game_analytics_id: (0, nu.e)(ii, Ui),
            is_custom_game: (0, Vu.j)(ii),
            lobby_type: tU(ui),
            in_party: null !== Ri,
            party_size: null === Ri ? 0 : Ri.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ii, Wi), this.replay.capture("game_joined", {
          ...Wi,
          entry_source: ei
        }), this.replay.capture("$screen", {
          $screen_name: Wi.is_custom_game ? `custom: ${Wi.game_analytics_id}` : Wi.game_name
        }), this.subscribeToDeaths(ii)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const ii = this.flows.stay;
        null !== ii && (this.replay.capture("game_left", {
          game_name_with_variation: ii.name,
          duration_ms: Date.now() - ii.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(ii) {
        this.unsubscribeDeaths();
        let ui = !0;
        this.unsubscribeDeaths = Eu.gameBridge.subscribe("localPlayerAliveSet", (Ui => {
          const Ri = ui && !Ui;
          if (ui = Ui, Ri) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [ui, Ui, Ri] = Eu.gameBridge.lookup("localPos", null), Wi = {
              x: Math.round(ui),
              y: Math.round(Ui),
              z: Math.round(Ri)
            }, mi = this.flows.stay, li = null === mi ? {} : {
              death_number: ++mi.deaths,
              seconds_since_join: Math.round((Date.now() - mi.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Wi,
              game_name_with_variation: ii,
              ...li
            }), this.replay.addReplayMarker(ei.s.death, Wi)
          }
        }))
      }
      EY() {
        this.health.attachToRender();
        const ii = performance.now(),
          ui = ii - this.lastTickMs,
          Ui = ui <= 5e3,
          Ri = this.flows.stay;
        if (null !== Ri && null !== Ri.playableAtMs && !document.hidden && Ui && Ri.visiblePlayedMs < 6e4 && (Ri.visiblePlayedMs += ui, Ri.visiblePlayedMs >= 6e4)) {
          const ui = Math.round(ii);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Ri.name,
            ms_since_page_load: ui,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: ui
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.xS();
        const Wi = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Wi && Ui && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ui : null);
        const mi = Wi ? (0, fu.e)() : null;
        var li;
        (null !== mi && this.replay.addPingSample(mi), this.framesThisTick = 0, this.lastTickMs = ii, this.ticks++, this.ticks % 2 === 0) && (Wi && (this.inputSinceActiveMarker || !0 === (null === (li = (0, xu.c)()) || void 0 === li ? void 0 : li.isHeld())) && this.replay.addReplayMarker(ei.s.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var qU = Ui(42769),
      hU = Ui(1495),
      gU = Ui(1478),
      rU = Ui(42773),
      kU = Ui(42841);

    function jU(ii) {
      return ii.map((ii => {
        let {
          event: ui
        } = ii;
        return ui.uuid
      }))
    }

    function nU(ii) {
      return ii.length + 64
    }
    async function VU() {
      return new Response("{}")
    }

    function HU(ii, ui, Ui, ei) {
      return rU.f.fetch(ii, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: ui,
        signal: (0, hU.o)(3e4)
      }, Ui, void 0, ei)
    }
    class EU {
      constructor(ii) {
        var ui, Ui, ei, Ri;
        let Wi = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ii, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ui = Wi.url) && void 0 !== ui ? ui : `${gU.clientSideServerUrls.indexUrl}${qU.i}`, this.post = null !== (Ui = Wi.post) && void 0 !== Ui ? Ui : HU, this.isHidden = null !== (ei = Wi.isHidden) && void 0 !== ei ? ei : () => "hidden" === document.visibilityState, this.journal = null !== (Ri = Wi.journal) && void 0 !== Ri ? Ri : null
      }
      start() {
        setInterval((() => {
          this.flush()
        }), 1e4), document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        })), window.addEventListener("pagehide", (() => {
          this.unloading = !0, this.flush()
        })), window.addEventListener("pageshow", (() => {
          this.unloading = !1
        }))
      }
      add(ii) {
        var ui;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Ui = function(ii) {
            const ui = {
              ...ii.properties
            };
            return void 0 !== ii.$set && (ui.$set = {
              ...ii.properties.$set,
              ...ii.$set
            }), void 0 !== ii.$set_once && (ui.$set_once = {
              ...ii.$set_once,
              ...ii.properties.$set_once
            }), void 0 !== ii.$unset && (ui.$unset = ii.$unset), {
              uuid: ii.uuid,
              event: ii.event,
              timestampMs: ii.timestamp.getTime(),
              properties: JSON.stringify(ui)
            }
          }(ii),
          ei = (0, rU.j)(JSON.stringify(Ui));
        Ui.properties.length > qU.h || Ui.event.length > qU.f || nU(this.uploadToken) + ei > qU.d ? console.warn(`Session replay timeline event ${Ui.event.slice(0,qU.f)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Ui,
          bytes: ei,
          attempts: 0
        }), null === (ui = this.journal) || void 0 === ui || ui.timelineQueued(Ui), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ii, ui) => ii.event.timestampMs - ui.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ii = this.takeBatch();
          this.refusedTokens.has(ii.uploadToken) ? this.settle(ii, ii.events) : this.send(ii, this.unloading || this.isHidden())
        }
      }
      settle(ii, ui) {
        var Ui;
        ii.journalled && ui.length > 0 && (null === (Ui = this.journal) || void 0 === Ui || Ui.timelineSettled(jU(ui)))
      }
      rejournal(ii, ui) {
        if (!ii.journalled) {
          ii.journalled = !0;
          for (const {
              event: ii
            }
            of ui) {
            var Ui;
            null === (Ui = this.journal) || void 0 === Ui || Ui.timelineQueued(ii)
          }
        }
      }
      trimToCap() {
        var ii;
        let ui = this.retries.length + this.queue.length - 1e3;
        if (ui <= 0) return void(this.overflowWarned = !1);
        const Ui = Math.min(ui, this.retries.length),
          ei = this.retries.splice(0, Ui);
        ui -= Ui, ei.push(...this.queue.splice(0, ui)), null === (ii = this.journal) || void 0 === ii || ii.timelineSettled(jU(ei)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ii = this.queue.shift(),
          ui = [ii];
        let Ui = nU(ii.uploadToken) + ii.bytes;
        for (; this.queue.length > 0 && ui.length < qU.e && this.queue[0].uploadToken === ii.uploadToken && Ui + this.queue[0].bytes <= 32768;) {
          const ii = this.queue.shift();
          ui.push(ii), Ui += ii.bytes
        }
        return {
          uploadToken: ii.uploadToken,
          events: ui,
          journalled: !0
        }
      }
      async send(ii, ui) {
        const Ui = await this.sendOnce(ii, ui ? ui => {
          ui ? (this.settle(ii, ii.events), ii.journalled = !1) : this.rejournal(ii, ii.events)
        } : void 0);
        if ("refused" === Ui && this.refusedTokens.add(ii.uploadToken), "retryLater" !== Ui) return void this.settle(ii, ii.events);
        const ei = [],
          Ri = [];
        for (const Wi of ii.events)(++Wi.attempts < 3 ? ei : Ri).push(Wi);
        Ri.length > 0 && (this.settle(ii, Ri), console.error(`Session replay timeline: dropped ${Ri.length} events after 3 attempts.`)), this.rejournal(ii, ei), this.retries.push(...ei), this.trimToCap()
      }
      async sendOnce(ii, ui) {
        const Ui = {
            uploadToken: ii.uploadToken,
            sentAtMs: Date.now(),
            events: ii.events.map((ii => ii.event))
          },
          ei = JSON.stringify(Ui);
        let Ri, Wi;
        try {
          Ri = await this.post(this.url, ei, (0, rU.j)(ei), ui), Wi = await (0, kU.e)(Ri)
        } catch (mi) {
          return console.warn("Session replay timeline upload failed.", mi), "retryLater"
        }
        return "dropped" === Wi.outcome ? console.error(`Session replay timeline upload failed with ${Ri.status}; dropped ${ii.events.length} events.`) : "refused" === Wi.outcome && console.warn(`Session replay timeline refused: ${Wi.reason}; dropping this recording's events.`), Wi.outcome
      }
    }
    var fU = Ui(42757),
      NU = Ui(7549),
      yU = Ui(1612);
    class KU {
      constructor(ii) {
        var ui;
        this.tags = new gu, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new mi(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Ui
        } = ii;
        this.onDomBatch = ii.onDomBatch;
        const li = null !== ii.onDomBatch;
        li && this.patchRecorder(), this.timeline = new EU(Ui.uploadToken, ii.dryRun ? {
            post: VU
          } : {
            journal: ii.timelineJournal
          }), this.timeline.start(),
          function(ii) {
            const ui = {
                supportedCompression: [Ri.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Ui = window;
            Ui._POSTHOG_REMOTE_CONFIG = {
              ...Ui._POSTHOG_REMOTE_CONFIG,
              [ii]: {
                config: ui
              }
            }
          }(ii.posthog.projectApiKey), Ri.e.init(ii.posthog.projectApiKey, ai({
            apiHost: ii.posthog.apiHost,
            recordingId: Ui.recordingId,
            recordDom: li,
            ownOrigins: [window.location.origin, new URL(gU.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Ui.anonymised,
            showsChat: (0, ei.G)(Ui),
            showsInputs: (0, ei.H)(Ui),
            allowAutomatedBrowsers: (0, NU.c)((0, NU.g)(), !1),
            onTimelineEvent: ii => {
              this.timeline.add(ii), "$pageview" === ii.event && ii.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ii.properties.$current_url
              })
            },
            onDomBatch: ii => {
              this.takeDomBatch(ii)
            }
          })), li && Ri.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Ui.recordingId, Ri.e.onSessionId((ii => {
            ii !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ii} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ii, ui) {
            const {
              recording: Ui
            } = ii, ei = {
              ...Ui.tags,
              site_used: Xu.siteUsed,
              subsite_used: null !== Xu.subsiteUsed && void 0 !== Xu.subsiteUsed ? Xu.subsiteUsed : "",
              is_iframed: Xu.isIframed,
              entry_path: location.pathname,
              ...Qu(),
              ...Yu(Ui, ui),
              client_build: Zu.b
            };
            Ri.e.register(ei), null !== ii.videoStatus && Ri.e.register({
              replay_video_status: ii.videoStatus
            }), Ri.e.setPersonProperties(ei, {
              ...du("initial_", ei),
              ...zu(Ui)
            })
          }(ii, li), new Du(this).start(),
          function(ii) {
            if (ii) return;
            const ui = ii => {
                Ri.e.register({
                  replay_visit_key: (0, Ou.f)(ii)
                })
              },
              Ui = (0, su.peekVisitSessionId)();
            null !== Ui && ui(Ui), (0, su.onVisitStarted)(ui)
          }(Ui.anonymised), this.fpsMonitor = new Wi.c({
            onEpisodeStarted: ii => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ii)
              }), Nu.h.dS("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ii => {
              this.capture("low_fps_episode", {
                duration_ms: ii.durationMs,
                min_fps: ii.minFps,
                avg_fps: ii.avgFps
              }), Nu.h.dS("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new qu({
            dashboardHost: null !== (ui = ii.posthog.dashboardHost) && void 0 !== ui ? ui : ii.posthog.apiHost,
            recordingId: Ui.recordingId,
            getSessionId: () => Ri.e.get_session_id(),
            domRecorded: li,
            captureError: (ii, ui) => {
              this.captureClientError("logged", ii, ui)
            }
          }), (0, yU.annotateLoggedErrors)(((ii, ui) => this.errorLogLink.annotate(ii, ui))), new TU(this).start()
      }
      capture(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Ri.e.capture(ii, ui)
      }
      captureAt(ii, ui, Ui) {
        Ri.e.capture(ii, ui, {
          timestamp: new Date(Ui)
        })
      }
      captureOnExit(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Ri.e.capture(ii, ui, {
          timestamp: new Date(Ui)
        })
      }
      captureClientError(ii, ui, Ui) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ii,
          message: di(ui).slice(0, 300),
          source: null,
          error_name: null,
          ...Ui
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ii = performance.now() + 1500,
          ui = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ii) && clearInterval(ui)
          }), 100)
      }
      setVideoStatus(ii, ui) {
        Ri.e.register({
          replay_video_status: ii
        });
        const Ui = "stopped_cellular" === ii ? "cellular" : "stopped_error" === ii ? "error" : null;
        null !== Ui ? (this.capture("replay_video_stopped", {
          reason: Ui,
          detail: null === ui ? null : di(ui).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Ui
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ii, ui) {
        this.heldMarkers.add(ei.s.videoPaused, {
          paused: ii,
          grabMs: Math.round(10 * ui) / 10
        })
      }
      stopDomRecording() {
        Ri.e.stopSessionRecording(), Ri.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Ri.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ii) {
        null !== this.onDomBatch ? this.onDomBatch(ii) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ii;
        return !(null === (ii = Ri.e.sessionRecording) || void 0 === ii || !ii.started) && (Ai().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ii = Ai().rrwebPlugins,
            ui = ii.getRecordConsolePlugin;
          ii.getRecordConsolePlugin = () => ui({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ii = Ai().rrweb.record,
          ui = ii.takeFullSnapshot;
        ii.takeFullSnapshot = ii => {
          ui(ii), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(ei.s.clock, {
          epochMs: (0, fU.d)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ii, ui) {
        this.clockMarked && ii % ui !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ii) {
        var ui, Ui;
        let ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Ri.e.sessionRecordingStarted()) && null !== (ui = null === (Ui = Ri.e.sessionRecording) || void 0 === Ui ? void 0 : Ui.tryAddCustomEvent(ii, ei)) && void 0 !== ui && ui
      }
      gameJoined(ii, ui) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(ui), Ri.e.register(ui), this.firstGameJoined || (this.firstGameJoined = !0, Ri.e.setPersonProperties(void 0, {
          first_game_ever: ui.game_name,
          first_game_ever_with_variation: ui.game_name_with_variation,
          first_game_ever_analytics_id: ui.game_analytics_id
        })), this.tags.gameJoined(ii, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(ii) {
        this.tags.setFlag(ii) && this.updateTags()
      }
      addHitch(ii) {
        this.tags.addHitch(ii) && this.updateTags()
      }
      setSessionProperties(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Ri.e.register(ii), ui && Ri.e.setPersonProperties(ii)
      }
      addPingSample(ii) {
        this.tags.addPingSample(ii) && this.updateTags()
      }
      addFpsSample(ii) {
        this.fpsMonitor.addSample(ii, Date.now());
        const ui = this.fpsMonitor.getTags();
        null !== ui && (this.tags.setFpsTags(ui), this.updateTags())
      }
      addUnboundKeyPresses(ii) {
        this.tags.addUnboundKeyPresses(ii), this.updateTags()
      }
      setPointerDevice(ii) {
        this.tags.setPointerDevice(ii) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ii = this.tags.toProperties(),
          ui = JSON.stringify(ii);
        ui !== this.lastTagsJson && (this.lastTagsJson = ui, Ri.e.register(ii), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Ri.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ii of this.gameContextKeys) Ri.e.unregister(ii);
        this.gameContextKeys = []
      }
    }
  },
  42757: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    const ei = 20;
    let Ri = Date.now() - performance.now();

    function Wi() {
      const ii = performance.now(),
        ui = Date.now();
      return Math.abs(ui - (ii + Ri)) > ei && (Ri = ui - ii), ii + Ri
    }
  },
  42773: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => mi,
      j: () => Wi
    });
    var ei = Ui(2252);
    const Ri = 32768;

    function Wi(ii) {
      return (new TextEncoder).encode(ii).byteLength
    }
    const mi = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ii, ui, Ui, Ri, Wi) {
        if (this.inFlightBytes + Ui > 49152) return await fetch(ii, ui);
        this.inFlightBytes += Ui, this.countLabel(Ri, 1), null === Wi || void 0 === Wi || Wi(!0);
        const mi = () => {
          this.inFlightBytes -= Ui, this.countLabel(Ri, -1)
        };
        let li;
        try {
          li = await fetch(ii, {
            ...ui,
            keepalive: !0
          })
        } catch (Ii) {
          var Gi;
          if (mi(), null !== (Gi = ui.signal) && void 0 !== Gi && Gi.aborted || (0, ei.b)()) throw Ii;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Ii), null === Wi || void 0 === Wi || Wi(!1), await fetch(ii, ui)
        }
        return mi(), li
      }
      isInFlight(ii) {
        var ui;
        return (null !== (ui = this.inFlightLabels.get(ii)) && void 0 !== ui ? ui : 0) > 0
      }
      sendBeacon(ii, ui) {
        const Ui = Wi(ui);
        return !(this.inFlightBytes + Ui > 57344) && this.beaconSent(navigator.sendBeacon(ii, new Blob([ui], {
          type: "text/plain"
        })), Ui)
      }
      sendUploadBeacon(ii, ui, Ui) {
        return !(this.inFlightBytes + Ui > 40960) && this.beaconSent(navigator.sendBeacon(ii, ui), Ui)
      }
      countLabel(ii, ui) {
        var Ui;
        void 0 !== ii && this.inFlightLabels.set(ii, (null !== (Ui = this.inFlightLabels.get(ii)) && void 0 !== Ui ? Ui : 0) + ui)
      }
      beaconSent(ii, ui) {
        return ii && (this.inFlightBytes += ui, setTimeout((() => {
          this.inFlightBytes -= ui
        }), 1e4)), ii
      }
    }
  },
  42841: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      e: () => li,
      f: () => mi
    });
    var ei = Ui(42773),
      Ri = Ui(1495);
    const Wi = 3e4;

    function mi(ii, ui, Ui, Ri) {
      const Wi = (0, ei.j)(JSON.stringify({
          uploadToken: ii,
          sentAtMs: Ri,
          events: []
        })),
        mi = [];
      let li = [],
        Gi = Wi;
      for (const Ii of ui) {
        const ui = (0, ei.j)(JSON.stringify(Ii)) + 1;
        li.length > 0 && (li.length >= Ui.maxEvents || Gi + ui > Ui.maxBodyBytes) && (mi.push({
          uploadToken: ii,
          sentAtMs: Ri,
          events: li
        }), li = [], Gi = Wi), li.push(Ii), Gi += ui
      }
      return li.length > 0 && mi.push({
        uploadToken: ii,
        sentAtMs: Ri,
        events: li
      }), mi
    }
    async function li(ii) {
      if (!ii.ok) return {
        outcome: 408 === ii.status || 429 === ii.status || ii.status >= 500 ? "retryLater" : "dropped"
      };
      const ui = await ii.json();
      return "rejected" in ui ? {
        outcome: ui.retryable ? "retryLater" : "refused",
        reason: ui.reason
      } : {
        outcome: "sent"
      }
    }
    async function Gi(ii, ui, Ui) {
      const ei = (0, Ri.o)(Wi);
      try {
        const Wi = await fetch(ii, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(ui),
            signal: void 0 === Ui ? ei : (0, Ri.k)([ei, Ui])
          }),
          {
            outcome: mi,
            reason: Gi
          } = await li(Wi);
        return "refused" === mi || "dropped" === mi ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gi&&void 0!==Gi?Gi:Wi.status}`), mi) : "sent" === mi ? "uploaded" : "retryLater"
      } catch (mi) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", mi), "retryLater"
      }
    }
  },
  10748: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    let ei = null;

    function Ri() {
      return ei ??= (async () => {
        try {
          const ii = navigator.userAgentData;
          return void 0 === ii ? "none (the browser has none)" : await ii.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ii) {
          return `failed (${String(ii)})`
        }
      })(), ei
    }
  },
  42769: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      e: () => Wi,
      f: () => mi,
      h: () => li,
      i: () => ei
    });
    const ei = "/index/replay/timeline",
      Ri = 102400,
      Wi = 100,
      mi = 64,
      li = 32768
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);