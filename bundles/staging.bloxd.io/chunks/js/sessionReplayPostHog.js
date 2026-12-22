export const id = 70;
export const ids = [70];
export const modules = {
  10234: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      c: () => yI,
      e: () => SI,
      i: () => KI,
      l: () => fI
    });
    var AI = eI(1029);
    const XI = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      aI = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function KI(II) {
      if ("ios" === II.os) return function(II) {
        if (null !== II.appIosVersion) return {
          version: II.appIosVersion,
          source: "ios_app"
        };
        const LI = (0, AI.g)(II.userAgent);
        if (null !== LI) return {
          version: LI,
          source: "in_app_browser"
        };
        const {
          browser: eI,
          os: XI
        } = II.agent;
        if ("Safari" === eI.name && eI.version) return {
          version: eI.version,
          source: "safari"
        };
        const aI = XI.version;
        if ("iOS" !== XI.name || !aI) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [KI, SI = 0] = aI.split(".").map(Number);
        return KI < 18 || 18 === KI && SI < 6 ? {
          version: aI,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${aI}, frozen from iOS 26`
        }
      }(II);
      const LI = II.hintsPlatformVersion;
      if (LI) return {
        version: LI,
        source: "client_hints"
      };
      const eI = II.agent.os.version;
      return eI ? {
        version: eI,
        source: XI.has(eI) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function SI(II) {
      const LI = KI(II);
      if ("none" === LI.source) return LI.why ? `? (${LI.why})` : "?";
      const eI = "client_hints" === LI.source && "windows" === II.os ? `${fI(LI.version)}, ` : "";
      return `${LI.version} (${eI}${aI[LI.source]})`
    }

    function fI(II) {
      const LI = parseInt(II, 10);
      return LI >= 13 ? "Windows 11" : LI >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function GI(II) {
      var LI;
      return (null !== (LI = II.fullVersionList) && void 0 !== LI ? LI : []).filter((II => {
        let {
          brand: LI
        } = II;
        return !/not.a.brand/i.test(LI)
      }))
    }

    function uI(II) {
      var LI;
      const eI = GI(II),
        AI = null !== (LI = eI.find((II => {
          let {
            brand: LI
          } = II;
          return "Chromium" !== LI
        }))) && void 0 !== LI ? LI : eI[0];
      return null !== AI && void 0 !== AI ? AI : null
    }

    function yI(II) {
      const LI = GI(II).map((II => {
        let {
          brand: LI,
          version: eI
        } = II;
        return `${LI} ${eI}`
      }));
      return `${II.platform} ${II.platformVersion||"?"}, ${LI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
    }
  },
  42863: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      ReplayPostHog: () => Ze
    });
    var AI = eI(5584),
      XI = eI(42868),
      aI = eI(42853);
    class KI {
      constructor(II) {
        this.replay = II, this.unsent = []
      }
      add(II, LI) {
        this.unsent.push({
          tag: II,
          payload: LI
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const SI = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      fI = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      GI = "redacted",
      uI = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      yI = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      TI = /\/play\//i,
      HI = /lobby|party/i;

    function vI(II) {
      try {
        return decodeURIComponent(II)
      } catch {
        return null
      }
    }

    function cI(II) {
      const LI = II.includes("%") ? vI(II) : null;
      if (null === LI || LI === II) return II;
      let eI = JI(`?${LI}`).slice(1);
      return eI === LI && (eI = cI(LI)), eI === LI ? II : encodeURIComponent(eI)
    }

    function JI(II) {
      return II.includes("=") || TI.test(II) ? II.replace(uI, ((II, LI, eI, AI) => {
        var XI;
        const aI = (null !== (XI = vI(eI)) && void 0 !== XI ? XI : eI).toLowerCase();
        if (SI.has(aI)) return `${LI}${eI}=${GI}`;
        if (fI.has(aI) && "" !== AI) return `${LI}${eI}=<masked>`;
        const KI = cI(AI);
        return KI === AI ? II : `${LI}${eI}=${KI}`
      })).replace(yI, `$1${GI}`) : II
    }
    const BI = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function hI(II, LI) {
      return BI.has(II.toLowerCase()) ? JI(LI) : LI
    }

    function pI(II) {
      return HI.test(II) ? GI : JI(II)
    }

    function zI(II) {
      if (II)
        for (const [LI, eI] of Object.entries(II)) "string" === typeof eI && (II[LI] = JI(eI))
    }

    function dI(II) {
      var LI;
      Array.isArray(II.payload) && (II.payload = (LI = II.payload).some((II => "string" === typeof II && HI.test(II))) ? [JSON.stringify(GI)] : LI.map((II => "string" === typeof II ? JI(II) : II))), Array.isArray(II.trace) && (II.trace = II.trace.map((II => "string" === typeof II ? JI(II) : II)))
    }

    function CI(II) {
      if (null === II) return null;
      const LI = II.properties.$snapshot_data;
      return zI(II.properties), zI(II.properties.$set), zI(II.properties.$set_once), zI(II.$set), zI(II.$set_once),
        function(II) {
          if (Array.isArray(II))
            for (const LI of II) {
              const II = null === LI || void 0 === LI ? void 0 : LI.data;
              if (!II || "object" !== typeof II) continue;
              "string" === typeof II.href && (II.href = JI(II.href));
              const eI = II.payload;
              eI && "object" === typeof eI && (LI.type === AI.b.Plugin && "string" === typeof II.plugin && II.plugin.includes("console") ? dI(eI) : zI(eI))
            }
        }(LI), II
    }
    const wI = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      mI = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      UI = new Set(["data-pad-key", "data-pad-repeat"]),
      sI = new Set(["href", "src", "srcset", "xlink:href"]),
      WI = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      FI = "img, picture, video";

    function lI(II, LI, eI) {
      const AI = II.toLowerCase();
      return "style" === AI ? LI.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : sI.has(AI) && "A" !== eI.tagName ? hI(II, LI) : wI.has(AI) || mI.has(AI) || AI.startsWith("data-pad-") && !UI.has(AI) ? LI : LI.replace(/\S/g, "*")
    }

    function nI(II) {
      if (!/^(https?:\/\/|\/)/i.test(II)) return II;
      let LI;
      try {
        LI = new URL(II, "https://bloxd.invalid")
      } catch {
        return II
      }
      const [eI = "", ...AI] = LI.pathname.split("/").slice(1), XI = `/${eI}${AI.some((II=>""!==II))?"/*":""}`;
      return II.startsWith("/") ? XI : `${LI.origin}${XI}`
    }

    function DI(II) {
      if (II)
        for (const [LI, eI] of Object.entries(II)) WI.has(LI) ? delete II[LI] : "string" === typeof eI && (II[LI] = nI(eI))
    }

    function OI(II) {
      ! function(II) {
        if (Array.isArray(II))
          for (const LI of II) {
            const II = null === LI || void 0 === LI ? void 0 : LI.data;
            II && "object" === typeof II && ("string" === typeof II.href && (II.href = nI(II.href)), II.payload && "object" === typeof II.payload && DI(II.payload))
          }
      }(II.properties.$snapshot_data), DI(II.properties), "$screen" === II.event && String(II.properties.$screen_name).startsWith("custom: ") && (II.properties.$screen_name = `custom: ${String(II.properties.game_analytics_id)}`), DI(II.properties.$set), DI(II.properties.$set_once), DI(II.$set), DI(II.$set_once)
    }
    const MI = AI.g.map((II => `.${II}`)).join(", "),
      NI = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      ZI = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      jI = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", MI, NI].join(", ");

    function QI(II, LI) {
      try {
        if (LI && null === LI.closest(jI)) return II
      } catch {}
      return "*".repeat(II.length)
    }

    function iI(II, LI, eI) {
      if (ZI.has(II.toLowerCase())) try {
        if (!eI || null !== eI.closest(NI)) return "*".repeat(LI.length)
      } catch {
        return "*".repeat(LI.length)
      }
      return hI(II, LI)
    }
    const VI = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function EI(II, LI) {
      return null !== LI && void 0 !== LI && LI.closest(MI) && !LI.closest(NI) ? II : II.replace(/\S/g, "*")
    }

    function xI(II) {
      const LI = function(II) {
        return II.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...VI, FI].join(", "),
            maskTextSelector: "*",
            maskTextFn: II.showsChat ? EI : null,
            maskAttributeFn: lI,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...VI, (LI = II.ownOrigins, `img[src^="http"]${LI.map((II=>`:not([src^="${II}/"])`)).join("")}`)].join(", "),
            maskTextSelector: II.showsChat ? NI : `${NI}, ${MI}`,
            maskAttributeFn: iI,
            maskInputFn: II.showsInputs ? QI : null
          }
        };
        var LI
      }(II);
      return {
        api_host: II.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: II.recordingId,
          isIdentifiedID: !1,
          sessionID: II.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...fI],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: II.allowAutomatedBrowsers,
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
        enable_recording_console_log: LI.enable_recording_console_log,
        before_send: LI => {
          const eI = CI(LI);
          return null === eI || (II.anonymised && OI(eI), "$snapshot" === eI.event ? function(II, LI) {
            const {
              $snapshot_data: eI,
              $window_id: AI
            } = II.properties;
            try {
              LI({
                windowId: AI,
                events: eI
              })
            } catch (XI) {
              console.error("Session replay couldn't take a page recording batch.", XI)
            }
          }(eI, II.onDomBatch) : II.onTimelineEvent(eI)), null
        },
        disable_session_recording: !II.recordDom,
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
          ...LI.session_recording
        }
      }
    }

    function YI() {
      return window.__PosthogExtensions__
    }
    var rI = eI(5669),
      RI = eI(6671),
      qI = eI(6682),
      tI = eI(929),
      gI = eI(936),
      PI = eI(5654),
      bI = eI(2225),
      kI = eI(10234),
      oI = eI(10230),
      IL = eI(121),
      LL = eI(946),
      eL = eI(1042),
      AL = eI(954),
      XL = eI(6699);
    const aL = /^\d{1,10}$/,
      KL = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function SL(II) {
      return Object.fromEntries(II.filter((II => null !== II[1] && "" !== II[1])))
    }

    function fL() {
      var II;
      const LI = (0, LL.e)();
      return SL([
        ["device_pixel_ratio", Math.round(100 * (0, AL.f)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (II = ["rec2020", "p3"].find((II => matchMedia(`(color-gamut: ${II})`).matches))) && void 0 !== II ? II : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, IL.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === LI ? null : LI]
      ])
    }

    function GL() {
      const II = (0, IL.getGpuVendor)();
      return SL([
        ["gpu_vendor", II],
        ["gpu_family", (0, gI.x)()],
        ["gpu_class", (0, tI.p)(II)],
        ["gpu_model", (0, gI.B)()]
      ])
    }

    function uL(II) {
      return void 0 !== II && KL.test(II) ? II : null
    }
    class yL {
      constructor(II) {
        this.replay = II, this.refreshHz = null
      }
      start() {
        Promise.all([(0, oI.c)(), (0, XL.w)()]).then((II => {
          let [LI] = II;
          this.tag(function(II) {
            var LI, eI;
            const AI = (0, IL.getOperatingSystem)(),
              XI = uL(null === II || void 0 === II ? void 0 : II.platformVersion),
              aI = null === II ? null : (0, kI.b)(II),
              KI = uL(null === aI || void 0 === aI ? void 0 : aI.version),
              SI = (0, kI.i)({
                os: AI,
                userAgent: navigator.userAgent,
                agent: (0, IL.getUserAgentDetails)(),
                appIosVersion: eL.n,
                hintsPlatformVersion: null !== XI && void 0 !== XI ? XI : void 0
              }),
              fI = "none" === SI.source || "frozen_user_agent" === SI.source ? null : SI;
            return SL([
              ["android_model", (0, XL.c)()],
              ["cpu_architecture", (0, XL.l)()],
              ["os_bitness", "32" === (null === II || void 0 === II ? void 0 : II.bitness) || "64" === (null === II || void 0 === II ? void 0 : II.bitness) ? II.bitness : null],
              ["browser_full_version", null !== aI && null !== KI ? `${aI.brand.slice(0,40)} ${KI}` : null],
              ["real_os_version", null !== (LI = null === fI || void 0 === fI ? void 0 : fI.version) && void 0 !== LI ? LI : null],
              ["real_os_version_source", null !== (eI = null === fI || void 0 === fI ? void 0 : fI.source) && void 0 !== eI ? eI : null],
              ["windows_release", "windows" === AI && null !== XI ? (0, kI.l)(XI) : null]
            ])
          }("string" === typeof LI ? null : LI))
        })), bI.appBridge.ready.then((() => {
          this.tag(function() {
            var II, LI;
            const eI = null !== (II = null === (LI = bI.appBridge.appHello) || void 0 === LI ? void 0 : LI.build) && void 0 !== II ? II : "";
            return SL([
              ["app_version", (0, RI.d)()],
              ["app_build", aL.test(eI) ? eI : null]
            ])
          }())
        })), (0, PI.l)((II => {
          this.onAnalyticsUpdate(II)
        }))
      }
      onAnalyticsUpdate(II) {
        const LI = (0, rI.i)(II, "bf");
        if (void 0 === LI) return;
        const eI = Math.round(LI);
        eI !== this.refreshHz && (this.refreshHz = eI, this.tag(SL([
          ["refresh_hz", eI],
          ["refresh_hz_band", (0, qI.k)(eI)]
        ])))
      }
      tag(II) {
        Object.keys(II).length > 0 && this.replay.setSessionProperties(II)
      }
    }
    var TL = eI(728),
      HL = eI(813);

    function vL() {
      var II;
      const LI = navigator,
        eI = new Date;
      return {
        local_hour: eI.getHours(),
        local_weekday: eI.getDay(),
        ...LI.hardwareConcurrency ? {
          cpu_cores: LI.hardwareConcurrency
        } : {},
        ...LI.deviceMemory ? {
          device_memory_gb: LI.deviceMemory
        } : {},
        ...null !== (II = LI.connection) && void 0 !== II && II.effectiveType ? {
          network_type: LI.connection.effectiveType
        } : {},
        ...fL()
      }
    }

    function cL(II) {
      var LI;
      const eI = II.tags;
      return {
        panel_entry_reason: null !== (LI = eI.recording_reason) && void 0 !== LI ? LI : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === eI.sample_rate ? {} : {
          panel_entry_sample_rate: eI.sample_rate
        }
      }
    }

    function JL(II, LI) {
      return {
        recording_id: II.recordingId,
        recording_scopes: II.scopes.join(","),
        dom_recorded: LI
      }
    }

    function BL(II, LI) {
      const eI = {};
      for (const [AI, XI] of Object.entries(LI)) eI[`${II}${AI}`] = XI;
      return eI
    }
    var hL = eI(1187),
      pL = eI(7145);
    class zL {
      constructor(II) {
        this.options = II, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(II, LI) {
        this.evictExpired(II, LI);
        let eI = this.buckets.get(II);
        var AI, XI;
        (void 0 === eI || LI - eI.startMs >= this.options.windowMs) && (eI = {
          startMs: LI,
          count: 0,
          suppressed: null !== (AI = null === (XI = eI) || void 0 === XI ? void 0 : XI.suppressed) && void 0 !== AI ? AI : 0
        }, this.buckets.set(II, eI));
        if (eI.count >= this.options.maxPerWindow) return eI.suppressed++, null;
        eI.count++;
        const aI = eI.suppressed;
        return eI.suppressed = 0, aI
      }
      evictExpired(II, LI) {
        if (!(LI - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = LI;
          for (const [eI, AI] of this.buckets) {
            const XI = (LI - AI.startMs) / this.options.windowMs;
            eI !== II && XI >= (0 === AI.suppressed ? 1 : 10) && this.buckets.delete(eI)
          }
        }
      }
    }

    function dL(II, LI, eI) {
      const AI = new URL(II);
      return AI.pathname = `${AI.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(LI)}`, AI.searchParams.set("timestamp", String(Math.round(eI - 5e3))), AI.toString()
    }
    class CL {
      constructor(II) {
        this.options = II, this.throttle = new zL({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(II, LI) {
        const eI = Date.now(),
          AI = this.throttle.allow("logged", eI);
        var XI;
        null !== AI && this.options.captureError(II.message || II.name, {
          error_name: II.name || null,
          error_fingerprint: null !== (XI = LI.fingerprint) && void 0 !== XI ? XI : null,
          suppressed_since_last: AI
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: dL(this.options.dashboardHost, this.options.getSessionId(), eI)
          } : {}
        }
      }
    }

    function wL(II) {
      return II < 50 ? "<50" : II < 100 ? "50-100" : II < 200 ? "100-200" : II < 400 ? "200-400" : "400+"
    }
    class mL {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(II, LI) {
        this.gamesJoined.includes(II) || this.gamesJoined.push(II), null === this.firstGame && (this.firstGame = {
          joinedAtMs: LI,
          leftAtMs: null
        })
      }
      gameLeft(II) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = II)
      }
      setFlag(II) {
        return !this.flags.has(II) && (this.flags.add(II), !0)
      }
      setFpsTags(II) {
        this.fpsTags = II
      }
      addHitch(II) {
        return !(II <= this.maxHitchMs) && (this.maxHitchMs = II, !0)
      }
      addPingSample(II) {
        const LI = this.pingTags();
        this.pingSumMs += II, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, II);
        const eI = this.pingTags();
        return (null === LI || void 0 === LI ? void 0 : LI.ping_avg_bucket) !== (null === eI || void 0 === eI ? void 0 : eI.ping_avg_bucket) || (null === LI || void 0 === LI ? void 0 : LI.ping_max_bucket) !== (null === eI || void 0 === eI ? void 0 : eI.ping_max_bucket)
      }
      addUnboundKeyPresses(II) {
        for (const [eI, AI] of II) {
          var LI;
          this.unboundKeyPresses.set(eI, (null !== (LI = this.unboundKeyPresses.get(eI)) && void 0 !== LI ? LI : 0) + AI)
        }
      }
      setPointerDevice(II) {
        const LI = II !== this.pointerDevice;
        return this.pointerDevice = II, LI
      }
      toProperties() {
        var II;
        let LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (II = this.gamesJoined[0]) && void 0 !== II ? II : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(LI),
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
        let II = 0,
          LI = "",
          eI = 0;
        for (const [AI, XI] of this.unboundKeyPresses) II += XI, (XI > eI || XI === eI && AI < LI) && (LI = AI, eI = XI);
        return {
          unbound_key_presses: II,
          top_unbound_key: LI
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: wL(this.pingSumMs / this.pingSamples),
          ping_max_bucket: wL(this.maxPingMs)
        }
      }
      isQuickQuit(II) {
        var LI;
        if (null === this.firstGame) return !1;
        const eI = null !== (LI = this.firstGame.leftAtMs) && void 0 !== LI ? LI : II;
        return null !== eI && eI - this.firstGame.joinedAtMs < AI.v
      }
    }
    var UL = eI(424),
      sL = eI(742),
      WL = eI(441),
      FL = eI(1285),
      lL = eI(733),
      nL = eI(26),
      DL = eI(2532),
      OL = eI(1719),
      ML = eI(29),
      NL = eI(1713),
      ZL = eI(1576),
      jL = eI(1911),
      QL = eI(2981),
      iL = eI(2089),
      VL = eI(42830),
      EL = eI(42825),
      xL = eI(1628);
    class YL {
      constructor(II, LI, eI) {
        this.replay = II, this.quitContext = LI, this.flows = eI, this.errorThrottle = new zL({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new zL({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (II => {
            const LI = II.error;
            this.captureError("error", II.message, II.filename ? `${II.filename}:${II.lineno}:${II.colno}` : null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
          })), window.addEventListener("unhandledrejection", (II => {
            const LI = II.reason;
            this.captureError("unhandled_rejection", LI instanceof Error ? LI.message : String(LI), null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
          })), ML.i.subscribe("unrecoverableError", (II => {
            this.captureError("unrecoverable", II, null, null, !0)
          })),
          function(II) {
            var LI, eI;
            if ("undefined" === typeof PerformanceObserver || null === (LI = null === (eI = PerformanceObserver.supportedEntryTypes) || void 0 === eI ? void 0 : eI.includes("long-animation-frame")) || void 0 === LI || !LI) return;
            let AI = null;
            new PerformanceObserver((LI => {
              for (const aI of LI.getEntries()) {
                var eI, XI;
                const LI = aI,
                  KI = !(null !== AI && LI.startTime - AI.endMs < 50) || LI.duration >= 3 * (null !== (eI = null === (XI = AI) || void 0 === XI ? void 0 : XI.durationMs) && void 0 !== eI ? eI : 0);
                AI = {
                  endMs: LI.startTime + LI.duration,
                  durationMs: LI.duration
                }, !document.hidden && LI.duration >= 100 && KI && II({
                  frameMs: LI.duration,
                  mainThreadMs: (0, xL.n)(LI)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((II => {
            this.onFrameHitch(II)
          }))
      }
      attachToRender() {
        var II;
        if (this.attachedToRender) return;
        const LI = (0, ZL.lb)().gameRender();
        if (null === LI) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", LI.renderer]
          ]),
          ...GL()
        });
        const eI = null !== (II = LI.contextEvents) && void 0 !== II ? II : LI.canvas;
        eI.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), eI.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(II, LI, eI, XI, aI) {
        const KI = pI(LI).slice(0, 300);
        aI && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const SI = this.errorThrottle.allow(`${II}:${KI}`, Date.now());
        null !== SI && (this.replay.captureClientError(II, KI, {
          source: eI,
          error_name: XI,
          suppressed_since_last: SI
        }), this.replay.addReplayMarker(AI.s.error, {
          kind: II,
          message: KI
        }))
      }
      onFrameHitch(II) {
        let {
          frameMs: LI,
          mainThreadMs: eI
        } = II;
        const AI = this.flows.stay;
        if (null === AI || null === AI.playableAtMs || performance.now() - AI.playableAtMs < 2e3) return;
        (0, iL.x)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(LI));
        const XI = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== XI && this.replay.capture("frame_hitch", {
          LG: Math.round(LI),
          main_thread_ms: Math.round(eI),
          game_name_with_variation: AI.name,
          suppressed_since_last: XI
        })
      }
    }
    var rL = eI(9437),
      RL = eI(435),
      qL = eI(1326);
    class tL {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = II, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === LI ? 1 / 0 : II.indexOf(LI)
      }
      reach(II) {
        const LI = this.steps.indexOf(II);
        if (LI > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, LI), null;
        const eI = LI === this.gateIndex ? Math.max(LI, this.heldIndex) : LI;
        return eI <= this.furthestIndex ? null : (this.furthestIndex = eI, eI)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const gL = {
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
    class PL {
      constructor(II) {
        this.threshold = II, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(II) {
        const {
          count: LI,
          windowMs: eI
        } = this.threshold;
        if (!this.armed && II - this.lastAtMs >= eI && (this.armed = !0), this.lastAtMs = II, !this.armed) return !1;
        for (this.times.push(II); this.times.length > 0 && II - this.times[0] >= eI;) this.times.shift();
        return !(this.times.length < LI) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class bL {
      constructor(II) {
        this.onSignal = II, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [LI, eI] of Object.entries(gL)) this.bursts.set(LI, new PL(eI))
      }
      note(II, LI) {
        if (this.bursts.get(II).note(LI)) {
          const {
            count: LI,
            windowMs: eI
          } = gL[II];
          this.signal(II, LI, eI)
        }
      }
      checkIdle(II) {
        let {
          nowMs: LI,
          lastInputAtMs: eI,
          pointerLocked: AI,
          playable: XI,
          visible: aI
        } = II;
        LI - (null !== eI && void 0 !== eI ? eI : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && AI && XI && aI && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const LI = II && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (II ? 1 : 0),
          frustration_signals: LI.join(",")
        }
      }
      signal(II, LI, eI) {
        this.signalCount++, this.seen.includes(II) || this.seen.push(II), this.onSignal(II, LI, eI)
      }
    }
    const kL = rL.k.indexOf("first_input"),
      oL = rL.k.indexOf("first_move"),
      Ie = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Le {
      constructor(II, LI, eI) {
        this.replay = II, this.quitContext = LI, this.deps = eI, this.ladder = new tL(rL.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new zL({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new KI(II), this.frustration = new bL(((II, LI, eI) => {
          this.onFrustration(II, LI, eI)
        })), LI.setFlowProperties((II => this.quitProperties(II)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var II;
        this.reachStep("page_loaded"), ML.i.subscribe("sessionReplayStayOpened", (II => {
          this.resendStay(II)
        })), ML.i.subscribe("pointerLockUpdate", (II => {
          this.pointerLockChanged(II)
        })), ML.i.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), ML.i.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), ML.i.subscribe("controlsTutorialShown", (II => {
          this.controlsTutorialShown(II)
        })), ML.i.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), ML.i.subscribe("appManagerUpdated|menuStack", (II => {
          this.menuStackChanged(II)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (II = (0, VL.c)()) || void 0 === II || II.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(II, LI, eI) {
        const AI = eI && LI === this.lastGameName;
        this.lastGameName = LI, this.stopWatchingMoves();
        const XI = {
          name: LI,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new tL(rL.k, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = XI, this.reachStayStep("joined"), II >= 2 && !AI && this.reachStep("second_game"), XI
      }
      gamePlayable() {
        const II = this.currentStay;
        null !== II && (II.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const II = this.currentStay;
        null === II || null === II.playableAtMs || II.ladder.furthestStepIndex >= kL || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      gy() {
        var II, LI, eI;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (II = this.quitContext.getLastInputAtMs()) && void 0 !== II ? II : 0, null !== (LI = null === (eI = this.currentStay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : 0),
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
          input: Ie[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(II) {
        const LI = this.menuStack;
        this.menuStack = II;
        const eI = (0, qL.D)(II);
        if (null === eI || LI.includes(eI)) return;
        if ("dialog" === eI.kind) return void this.menuOpened(eI.menu, "inventory" === eI.menu ? "first_inventory_open" : null);
        const AI = "pause" === eI.kind || eI.page === RL.r.SETTINGS;
        this.menuOpened("pause" === eI.kind ? "pause" : eI.page, AI ? "first_settings_open" : null), AI && !(0, qL.f)(LI) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(II) {
        II ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(II) {
        const LI = `controls_tutorial_${II}`;
        this.activations.has(LI) || (this.activations.add(LI), this.replay.capture("controls_tutorial_shown", {
          tutorial: II,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const II = this.currentStay;
        null !== II && II.unboundKeyPresses < rL.o && (II.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: II.unboundKeyPresses
        }))
      }
      noteFrustration(II) {
        this.frustration.note(II, this.deps.now())
      }
      quitProperties(II) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(II),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var II;
        return {
          furthest_step: null !== (II = this.ladder.furthest) && void 0 !== II ? II : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(II) {
        null !== this.ladder.reach(II) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(AI.s.step, {
          step: rL.d.indexOf(II)
        }))
      }
      resendStay(II) {
        const LI = this.currentStay;
        var eI;
        null !== LI && LI.name === II && this.deps.publishStayProgress({
          furthestStep: null !== (eI = LI.ladder.furthest) && void 0 !== eI ? eI : void 0,
          unboundKeyPresses: LI.unboundKeyPresses
        })
      }
      reachStayStep(II) {
        var LI;
        const eI = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.ladder;
        void 0 !== eI && null !== eI.reach(II) && this.deps.publishStayProgress({
          furthestStep: eI.furthest
        })
      }
      menuOpened(II, LI) {
        this.replay.capture("menu_opened", {
          menu: II
        }), null !== LI && this.activate(LI)
      }
      activate(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(II) || (this.activations.add(II), this.replay.capture(II, {
          ...LI,
          ...this.timing()
        }))
      }
      timing() {
        var II, LI;
        const eI = this.deps.now(),
          AI = null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.playableAtMs) && void 0 !== II ? II : null;
        return {
          ms_since_page_load: Math.round(eI),
          ms_since_playable: null === AI ? null : Math.round(eI - AI)
        }
      }
      onFrustration(II, LI, eI) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(AI.s.frustration, {
          signal: rL.h.indexOf(II)
        });
        const XI = this.frustrationThrottle.allow(II, Date.now());
        null !== XI && this.replay.capture("frustration_signal", {
          signal: II,
          count: LI,
          window_ms: eI,
          suppressed_since_last: XI
        })
      }
      watchMoves() {
        var II, LI;
        if (0 === this.moveSubscriptions.length && (null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.ladder.furthestStepIndex) && void 0 !== II ? II : 1 / 0) < oL) {
          const II = () => {
            this.moved()
          };
          this.moveSubscriptions = [ML.i.subscribe("usedKeyboard", II), ML.i.subscribe("stickMoved", II)]
        }
      }
      stopWatchingMoves() {
        for (const II of this.moveSubscriptions) ML.i.unsubscribe(II);
        this.moveSubscriptions = []
      }
    }
    const ee = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Ae = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Xe(II) {
      var LI;
      return null !== (LI = Ae.find((LI => II.includes(LI)))) && void 0 !== LI ? LI : "none"
    }

    function ae(II, LI, eI) {
      return null !== II && LI - II < eI
    }
    class Ke {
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
      setFlowProperties(II) {
        this.flowProperties = II
      }
      noteInput(II) {
        this.history.lastInputAtMs = II
      }
      noteHitch(II) {
        this.history.lastHitchAtMs = II
      }
      noteDeath(II) {
        this.history.lastDeathAtMs = II
      }
      noteError(II) {
        this.history.lastErrorAtMs = II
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
      noteAdFinished(II) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = II
      }
      noteLoadStep(II) {
        this.lastLoadStep = II
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(II) {
        const LI = function(II, LI) {
            var eI, AI;
            const XI = [];
            return ae(LI.lastHitchAtMs, II.nowMs, 15e3) && XI.push("quit_after_hitch"), ae(LI.lastDeathAtMs, II.nowMs, 15e3) && XI.push("quit_after_death"), II.loading ? XI.push("quit_during_load") : "page" !== II.quitFrom || II.inGame && !II.menuOpen || XI.push("quit_in_menu"), ae(null !== (eI = LI.lastInputAtMs) && void 0 !== eI ? eI : 0, II.nowMs, 6e4) || XI.push("quit_idle"), (!0 === LI.adPlaying || ae(null !== (AI = LI.lastAdFinishedAtMs) && void 0 !== AI ? AI : null, II.nowMs, 3e4)) && XI.push("quit_after_ad"), XI
          }(II, this.history),
          eI = function(II, LI) {
            var eI;
            return ae(LI.lastDeathAtMs, II, 1e4) || ae(null !== (eI = LI.lastErrorAtMs) && void 0 !== eI ? eI : null, II, 1e4)
          }(II.nowMs, this.history),
          AI = {
            quit_from: II.quitFrom,
            in_game: II.inGame,
            quit_reasons: LI.join(","),
            quit_reason: Xe(LI),
            rage_quit: eI,
            ...this.flowProperties(eI)
          };
        var XI;
        LI.includes("quit_during_load") && (AI.last_load_step = null !== (XI = this.lastLoadStep) && void 0 !== XI ? XI : "none");
        null !== II.gameName && (AI.game_name_with_variation = II.gameName, AI.game_name = (0, WL.Ib)(II.gameName));
        for (const aI of ee) AI[aI] = LI.includes(aI);
        return {
          reasons: LI,
          properties: AI
        }
      }
    }
    class Se {
      constructor(II) {
        this.deps = II, this.quitContext = new Ke, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(II) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", II)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(II) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: II
        })
      }
      gameLeft(II) {
        const LI = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          eI = this.switching,
          AI = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === II) return;
        if (eI || (this.loading = !1), LI) return void this.quitContext.forgetGame();
        const XI = this.quitContext.quit({
          quitFrom: "game",
          gameName: II,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: AI,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), eI ? this.captureSwitch(XI) : this.startPendingQuit(XI)
      }
      gameReplayOpened(II) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(II), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: II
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
      pageHidden(II) {
        if (this.exited) return;
        this.exited = !0;
        const LI = this.pendingQuit;
        null !== LI && (clearTimeout(LI.timer), this.pendingQuit = null, this.deps.onGameQuit(LI.quit), this.deps.captureOnExit("quit_context", LI.quit.properties, LI.atEpochMs));
        const eI = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          AI = this.quitContext.quit(eI);
        this.inGame && this.deps.onGameQuit(AI), this.deps.captureOnExit("quit_context", {
          ...II,
          ...AI.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(II) {
        this.resolvePendingQuitAsSwitch();
        const LI = {
          quit: II,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === LI && (this.pendingQuit = null, this.deps.onGameQuit(II), this.deps.capture("quit_context", II.properties, LI.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = LI
      }
      resolvePendingQuitAsSwitch() {
        const II = this.pendingQuit;
        null !== II && (clearTimeout(II.timer), this.pendingQuit = null, "string" === typeof II.quit.properties.game_name_with_variation && this.captureSwitch(II.quit))
      }
      captureSwitch(II) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: II.properties.game_name_with_variation,
          from_game_name: II.properties.game_name,
          after_death: II.reasons.includes("quit_after_death"),
          after_hitch: II.reasons.includes("quit_after_hitch")
        })
      }
    }
    var fe = eI(9444);
    class Ge {
      constructor(II) {
        this.replay = II, this.pointerLockThrottle = new zL({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(II) {
        II.onUnboundKey((II => {
          this.onUnboundKey(II)
        })), II.onPointerLock((II => {
          const LI = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== LI && this.replay.capture("pointer_lock_changed", {
            locked: II,
            in_game: "inGame" === nL.e.get("gameState"),
            menu_open: (0, iL.x)(),
            suppressed_since_last: LI
          })
        })), ML.i.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(II) {
        var LI, eI;
        const AI = (0, NL.d)().gameNameWithVariation;
        AI !== this.game && (this.flush(!1), this.game = AI);
        const XI = null !== (LI = (0, fe.h)(II)) && void 0 !== LI ? LI : II;
        this.counts.set(XI, (null !== (eI = this.counts.get(XI)) && void 0 !== eI ? eI : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(II) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const LI = (eI = this.counts, [...eI].sort(((II, LI) => LI[1] - II[1] || (II[0] < LI[0] ? -1 : 1))));
        var eI;
        let AI = 0;
        for (const [, aI] of LI) AI += aI;
        const XI = {
          key_counts: Object.fromEntries(LI),
          keys: LI.map((II => {
            let [LI] = II;
            return LI
          })).join(","),
          top_key: LI[0][0],
          presses: AI,
          game_name: null === this.game ? null : (0, WL.Ib)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), II ? this.replay.captureOnExit("unbound_keys", XI) : this.replay.capture("unbound_keys", XI)
      }
    }
    var ue = eI(707);

    function ye(II) {
      var LI, eI;
      return null !== (LI = null === (eI = ue.o[II]) || void 0 === eI ? void 0 : eI.toLowerCase()) && void 0 !== LI ? LI : String(II)
    }
    class Te {
      constructor(II, LI) {
        this.replay = II, this.quitContext = LI, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(II) {
        if (this.steps.has(II)) return;
        const LI = performance.now();
        this.steps.set(II, LI);
        const eI = ye(II);
        this.quitContext.noteLoadStep(eI), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: eI,
          step_number: II,
          ms_since_page_load: Math.round(LI),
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
        let II = null,
          LI = null;
        for (const [AI, XI] of [...this.steps].sort(((II, LI) => II[1] - LI[1]))) null !== LI && (null === II || XI - LI > II.ms) && (II = {
          step: AI,
          ms: XI - LI
        }), LI = XI;
        const eI = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: eI,
          slowest_load_step: null === II ? null : ye(II.step),
          slowest_load_step_ms: null === II ? null : Math.round(II.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var He = eI(767);
    class ve {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(II) {
        if (this.events++, 0 !== II.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: LI,
            deltaY: eI
          } = II;
          0 === LI || 0 === eI || II.shiftKey || this.diagonals++, 0 !== eI && this.addPixelStep(Math.abs(eI))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(II) {
        this.pixelEvents++, 0 === this.notch && II >= 10 && (this.notch = II), (II >= 2 && II === this.previousDelta || this.isWholeNotches(II)) && this.mouseLikeEvents++, this.previousDelta = II
      }
      isWholeNotches(II) {
        if (0 === this.notch || II < 10) return !1;
        const LI = II > this.notch ? II / this.notch : this.notch / II;
        return Math.abs(LI - Math.round(LI)) < .02
      }
      decide() {
        const II = this.pixelEvents >= 20,
          LI = this.sawPinchGesture || this.diagonals > 0,
          eI = this.sawPinchGesture || this.diagonals >= 3 || II && this.mouseLikeEvents <= .3 * this.pixelEvents,
          AI = this.lineEvents >= 3 || II && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return eI && this.lineEvents > 0 || AI && LI ? "unknown" : eI ? "touchpad" : AI ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class ce {
      constructor(II) {
        this.replay = II, this.classifier = new ve, this.listening = new AbortController
      }
      start() {
        const II = (0, He.d)();
        if ("touchOnly" === II) return;
        const LI = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (II => {
          this.settle(this.classifier.addWheel(II))
        }), LI), "mouseOnly" === II && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), LI)
      }
      settle(II) {
        null !== II && (this.listening.abort(), this.replay.setPointerDevice(II))
      }
    }
    const Je = ["keydown", "pointerdown", "touchstart"];

    function Be() {
      return performance.getEntriesByType("navigation")[0]
    }
    class he {
      constructor(II) {
        this.replay = II, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(II) {
            var LI;
            let eI = !1;
            const AI = (LI, AI, XI) => {
              eI || (eI = !0, II(LI, AI, XI))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (LI = PerformanceObserver.supportedEntryTypes) && void 0 !== LI && LI.includes("first-input")) {
              const II = new PerformanceObserver((LI => {
                const [eI] = LI.getEntries();
                II.disconnect(), AI(eI.name, eI.startTime, !0)
              }));
              return void II.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const XI = new AbortController,
              aI = II => {
                XI.abort(), AI(II.type, II.timeStamp, !1)
              };
            for (const KI of Je) window.addEventListener(KI, aI, {
              capture: !0,
              passive: !0,
              signal: XI.signal
            })
          }(((II, LI, eI) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", II],
              ["ms_since_page_load", Math.round(LI)],
              ["buffered", eI]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(II, LI) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", II],
          ["ms_since_playable", Math.round(performance.now() - LI)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const II = Be(),
          LI = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: II ? Math.round(II.responseStart) : null,
          first_contentful_paint_ms: LI ? Math.round(LI.startTime) : null,
          dom_content_loaded_ms: null !== II && void 0 !== II && II.domContentLoadedEventEnd ? Math.round(II.domContentLoadedEventEnd) : null,
          transfer_kb: II ? Math.round(II.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const eI = () => {
          var II, LI;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (II = null === (LI = Be()) || void 0 === LI ? void 0 : LI.loadEventStart) && void 0 !== II ? II : performance.now())
          })
        };
        "complete" === document.readyState ? eI() : window.addEventListener("load", eI, {
          once: !0
        })
      }
    }
    class pe {
      constructor(II, LI) {
        this.replay = II, this.quitContext = LI, this.settings = nL.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        ML.i.subscribe("purchaseStarted", (II => {
          let {
            product: LI
          } = II;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: LI
          })
        })), ML.i.subscribe("purchaseEnded", (II => {
          let {
            outcome: LI
          } = II;
          this.replay.capture("purchase_ended", {
            outcome: LI
          })
        })), ML.i.subscribe("adRequested", (II => {
          let {
            adKind: LI,
            provider: eI
          } = II;
          this.adRequest = {
            adKind: LI,
            provider: eI,
            atMs: performance.now()
          }
        })), ML.i.subscribe("appManagerUpdated|soundOnFromAd", (II => {
          II && null !== this.playingAd ? this.onAdFinished() : II || null !== this.playingAd || this.onAdStarted()
        })), ML.i.subscribe("appManagerUpdated|clientEscMenuOptions", (II => {
          nL.e.isApplyingDefaults ? this.settings = II : this.onSettingsChanged(II)
        }))
      }
      onAdStarted() {
        var II, LI;
        const eI = performance.now(),
          AI = null !== this.adRequest && eI - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (II = null === AI || void 0 === AI ? void 0 : AI.adKind) && void 0 !== II ? II : "unknown",
          provider: null !== (LI = null === AI || void 0 === AI ? void 0 : AI.provider) && void 0 !== LI ? LI : null,
          startedAtMs: eI
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, eI))
      }
      onAdFinished() {
        const II = performance.now(),
          LI = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(II), this.replay.capture("ad_finished", {
          ...this.adProperties(LI, II),
          ad_ms: Math.round(II - LI.startedAtMs)
        })
      }
      adProperties(II, LI) {
        return {
          ad_kind: II.ad_kind,
          provider: II.provider,
          minutes_since_page_load: Math.floor(LI / 6e4),
          in_game: "inGame" === nL.e.get("gameState")
        }
      }
      onSettingsChanged(II) {
        Object.assign(this.pendingSettings, function(II, LI) {
          const eI = {};
          for (const AI of Object.keys(LI)) II[AI] !== LI[AI] && (eI[AI] = LI[AI]);
          return eI
        }(this.settings, II)), this.settings = II, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function ze(II) {
      switch ((0, UL.k)(II)) {
        case sL.c.DISCORD_GUILD:
          return "discord_guild";
        case sL.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, UL.v)(II) ? "public" : "private"
      }
    }
    class de {
      constructor(II) {
        this.replay = II, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new he(II), this.leaves = new Se({
          capture: (LI, eI, AI) => {
            void 0 === AI ? II.capture(LI, eI) : II.captureAt(LI, eI, AI)
          },
          captureOnExit: (LI, eI, AI) => {
            II.captureOnExit(LI, eI, AI)
          },
          onGameQuit: II => {
            let {
              reasons: LI,
              properties: eI
            } = II;
            const AI = eI.game_name_with_variation;
            ML.i.zy("sessionReplayGameQuit", {
              reasons: LI,
              gameName: "string" === typeof AI ? AI : null
            })
          },
          isMenuOpen: iL.x,
          isJoinAbandoned: QL.c,
          now: () => performance.now()
        }), this.joinLoad = new Te(II, this.leaves.quitContext), this.flows = function(II, LI) {
          return new Le(II, LI, {
            now: () => performance.now(),
            isTouchScreen: () => nL.e.get("isTouchScreen"),
            getInputDevice: () => nL.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: II => {
              ML.i.zy("sessionReplayStayProgress", II)
            }
          })
        }(II, this.leaves.quitContext), this.health = new YL(II, this.leaves.quitContext, this.flows)
      }
      start() {
        const II = (0, VL.c)(),
          LI = new Ge(this.replay);
        null !== II && LI.start(II), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const eI = nL.e.get("gameState");
        "inGame" === eI ? this.joinConnectedGame() : "loadingScreen" !== eI && "findingLobby" !== eI || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pe(this.replay, this.leaves.quitContext).start(), new ce(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, ZL.ab)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.eC()
        }), 1e3), window.addEventListener("pagehide", (() => {
          LI.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (II => {
          II.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const II = II => {
          var LI, eI;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(II.timeStamp), this.flows.input();
          const AI = null !== (LI = null === (eI = this.flows.stay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : null;
          this.pageEvents.firstInGameInputSent || null === AI || this.pageEvents.onFirstInGameInput(II.type, AI)
        };
        for (const LI of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(LI, II, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        ML.i.subscribe("joinedGame", (II => {
          let {
            gameNameWithVariation: LI,
            lobbyName: eI
          } = II;
          (0, QL.c)() || this.onJoinedGame(LI, eI)
        })), ML.i.subscribe("leaveGame", (() => {
          var II, LI;
          const eI = null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null;
          this.onLeftGame(), this.leaves.gameLeft(eI)
        })), ML.i.subscribe("replayViewer|replayLoaded", (() => {
          const II = this.flows.stay;
          null !== II && (this.onLeftGame(), this.leaves.gameReplayOpened(II.name))
        })), ML.i.subscribe("matchmakeAndPlayStepCompleted", (II => {
          let {
            step: LI
          } = II;
          this.joinLoad.stepCompleted(LI)
        })), ML.i.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), ML.i.subscribe("joinFailed", (II => {
          let {
            step: LI,
            severity: eI
          } = II;
          this.leaves.joinFailed({
            step: LI,
            severity: eI,
            game_name_with_variation: (0, NL.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), ML.i.subscribe("kickedForAfk", (() => {
          var II, LI;
          this.leaves.kickedForAfk(null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null)
        })), ML.i.subscribe("unwantedLeftGame", (II => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: II.reason,
            can_reconnect: II.canReconnect,
            automatically_reconnect: II.automaticallyReconnect,
            requires_refresh: II.requiresRefresh
          })
        })), ML.i.subscribe("appManagerUpdated|gameState", (II => {
          "loadingScreen" === II ? this.leaves.joinStarted() : "findingLobby" === II ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: nL.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === II ? this.onPlayable() : "landingPage" === II && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), ML.i.subscribe("appManagerUpdated|gameEntrySource", (II => {
          "autoReconnect" !== II && "manualReconnect" !== II || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === II
          })
        })), ML.i.subscribe("sessionReplayPlayerKill", (II => {
          let {
            killstreak: LI
          } = II;
          this.replay.capture("player_kill", {
            killstreak: LI
          })
        }))
      }
      onPlayable() {
        (0, QL.c)() || (0, NL.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, NL.g)()) return;
        const {
          gameNameWithVariation: II,
          lobbyName: LI
        } = (0, NL.d)();
        null !== II && null !== LI ? this.onJoinedGame(II, LI) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(II, LI) {
        this.replay.takeFullSnapshot();
        const eI = (0, UL.v)(LI),
          AI = nL.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, II, "autoReconnect" === AI || "manualReconnect" === AI), "inGame" === nL.e.get("gameState") && this.flows.gamePlayable();
        const XI = jL.clientSidePartyStateManager.getPartyInformation(),
          aI = {
            game_name: (0, WL.Ib)(II),
            game_name_with_variation: II,
            game_number: this.gamesJoined,
            game_analytics_id: (0, FL.f)(II, eI),
            is_custom_game: (0, lL.l)(II),
            lobby_type: ze(LI),
            in_party: null !== XI,
            party_size: null === XI ? 0 : XI.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(II, aI), this.replay.capture("game_joined", {
          ...aI,
          entry_source: AI
        }), this.replay.capture("$screen", {
          $screen_name: aI.is_custom_game ? `custom: ${aI.game_analytics_id}` : aI.game_name
        }), this.subscribeToDeaths(II)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const II = this.flows.stay;
        null !== II && (this.replay.capture("game_left", {
          game_name_with_variation: II.name,
          duration_ms: Date.now() - II.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(II) {
        this.unsubscribeDeaths();
        let LI = !0;
        this.unsubscribeDeaths = DL.gameBridge.subscribe("localPlayerAliveSet", (eI => {
          const XI = LI && !eI;
          if (LI = eI, XI) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [LI, eI, XI] = DL.gameBridge.lookup("localPos", null), aI = {
              x: Math.round(LI),
              y: Math.round(eI),
              z: Math.round(XI)
            }, KI = this.flows.stay, SI = null === KI ? {} : {
              death_number: ++KI.deaths,
              seconds_since_join: Math.round((Date.now() - KI.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...aI,
              game_name_with_variation: II,
              ...SI
            }), this.replay.addReplayMarker(AI.s.death, aI)
          }
        }))
      }
      eC() {
        this.health.attachToRender();
        const II = performance.now(),
          LI = II - this.lastTickMs,
          eI = LI <= 5e3,
          XI = this.flows.stay;
        if (null !== XI && null !== XI.playableAtMs && !document.hidden && eI && XI.visiblePlayedMs < 6e4 && (XI.visiblePlayedMs += LI, XI.visiblePlayedMs >= 6e4)) {
          const LI = Math.round(II);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: XI.name,
            ms_since_page_load: LI,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: LI
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.gy();
        const aI = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(aI && eI && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / LI : null);
        const KI = aI ? (0, OL.e)() : null;
        var SI;
        (null !== KI && this.replay.addPingSample(KI), this.framesThisTick = 0, this.lastTickMs = II, this.ticks++, this.ticks % 2 === 0) && (aI && (this.inputSinceActiveMarker || !0 === (null === (SI = (0, VL.c)()) || void 0 === SI ? void 0 : SI.isHeld())) && this.replay.addReplayMarker(AI.s.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Ce = eI(42791),
      we = eI(1464),
      me = eI(1451),
      Ue = eI(42796),
      se = eI(42874);

    function We(II) {
      return II.map((II => {
        let {
          event: LI
        } = II;
        return LI.uuid
      }))
    }

    function Fe(II) {
      return II.length + 64
    }
    async function le() {
      return new Response("{}")
    }

    function ne(II, LI, eI, AI) {
      return Ue.g.fetch(II, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: LI,
        signal: (0, we.t)(3e4)
      }, eI, void 0, AI)
    }
    class De {
      constructor(II) {
        var LI, eI, AI, XI;
        let aI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = II, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (LI = aI.url) && void 0 !== LI ? LI : `${me.clientSideServerUrls.indexUrl}${Ce.j}`, this.post = null !== (eI = aI.post) && void 0 !== eI ? eI : ne, this.isHidden = null !== (AI = aI.isHidden) && void 0 !== AI ? AI : () => "hidden" === document.visibilityState, this.journal = null !== (XI = aI.journal) && void 0 !== XI ? XI : null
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
      add(II) {
        var LI;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const eI = function(II) {
            const LI = {
              ...II.properties
            };
            return void 0 !== II.$set && (LI.$set = {
              ...II.properties.$set,
              ...II.$set
            }), void 0 !== II.$set_once && (LI.$set_once = {
              ...II.$set_once,
              ...II.properties.$set_once
            }), void 0 !== II.$unset && (LI.$unset = II.$unset), {
              uuid: II.uuid,
              event: II.event,
              timestampMs: II.timestamp.getTime(),
              properties: JSON.stringify(LI)
            }
          }(II),
          AI = (0, Ue.j)(JSON.stringify(eI));
        eI.properties.length > Ce.i || eI.event.length > Ce.f || Fe(this.uploadToken) + AI > Ce.b ? console.warn(`Session replay timeline event ${eI.event.slice(0,Ce.f)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: eI,
          bytes: AI,
          attempts: 0
        }), null === (LI = this.journal) || void 0 === LI || LI.timelineQueued(eI), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((II, LI) => II.event.timestampMs - LI.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const II = this.takeBatch();
          this.refusedTokens.has(II.uploadToken) ? this.settle(II, II.events) : this.send(II, this.unloading || this.isHidden())
        }
      }
      settle(II, LI) {
        var eI;
        II.journalled && LI.length > 0 && (null === (eI = this.journal) || void 0 === eI || eI.timelineSettled(We(LI)))
      }
      rejournal(II, LI) {
        if (!II.journalled) {
          II.journalled = !0;
          for (const {
              event: II
            }
            of LI) {
            var eI;
            null === (eI = this.journal) || void 0 === eI || eI.timelineQueued(II)
          }
        }
      }
      trimToCap() {
        var II;
        let LI = this.retries.length + this.queue.length - 1e3;
        if (LI <= 0) return void(this.overflowWarned = !1);
        const eI = Math.min(LI, this.retries.length),
          AI = this.retries.splice(0, eI);
        LI -= eI, AI.push(...this.queue.splice(0, LI)), null === (II = this.journal) || void 0 === II || II.timelineSettled(We(AI)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const II = this.queue.shift(),
          LI = [II];
        let eI = Fe(II.uploadToken) + II.bytes;
        for (; this.queue.length > 0 && LI.length < Ce.d && this.queue[0].uploadToken === II.uploadToken && eI + this.queue[0].bytes <= 32768;) {
          const II = this.queue.shift();
          LI.push(II), eI += II.bytes
        }
        return {
          uploadToken: II.uploadToken,
          events: LI,
          journalled: !0
        }
      }
      async send(II, LI) {
        const eI = await this.sendOnce(II, LI ? LI => {
          LI ? (this.settle(II, II.events), II.journalled = !1) : this.rejournal(II, II.events)
        } : void 0);
        if ("refused" === eI && this.refusedTokens.add(II.uploadToken), "retryLater" !== eI) return void this.settle(II, II.events);
        const AI = [],
          XI = [];
        for (const aI of II.events)(++aI.attempts < 3 ? AI : XI).push(aI);
        XI.length > 0 && (this.settle(II, XI), console.error(`Session replay timeline: dropped ${XI.length} events after 3 attempts.`)), this.rejournal(II, AI), this.retries.push(...AI), this.trimToCap()
      }
      async sendOnce(II, LI) {
        const eI = {
            uploadToken: II.uploadToken,
            sentAtMs: Date.now(),
            events: II.events.map((II => II.event))
          },
          AI = JSON.stringify(eI);
        let XI, aI;
        try {
          XI = await this.post(this.url, AI, (0, Ue.j)(AI), LI), aI = await (0, se.f)(XI)
        } catch (KI) {
          return console.warn("Session replay timeline upload failed.", KI), "retryLater"
        }
        return "dropped" === aI.outcome ? console.error(`Session replay timeline upload failed with ${XI.status}; dropped ${II.events.length} events.`) : "refused" === aI.outcome && console.warn(`Session replay timeline refused: ${aI.reason}; dropping this recording's events.`), aI.outcome
      }
    }
    var Oe = eI(42774),
      Me = eI(7111),
      Ne = eI(1584);
    class Ze {
      constructor(II) {
        var LI;
        this.tags = new mL, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new KI(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: eI
        } = II;
        this.onDomBatch = II.onDomBatch;
        const SI = null !== II.onDomBatch;
        SI && this.patchRecorder(), this.timeline = new De(eI.uploadToken, II.dryRun ? {
            post: le
          } : {
            journal: II.timelineJournal
          }), this.timeline.start(),
          function(II) {
            const LI = {
                supportedCompression: [XI.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              eI = window;
            eI._POSTHOG_REMOTE_CONFIG = {
              ...eI._POSTHOG_REMOTE_CONFIG,
              [II]: {
                config: LI
              }
            }
          }(II.posthog.projectApiKey), XI.d.init(II.posthog.projectApiKey, xI({
            apiHost: II.posthog.apiHost,
            recordingId: eI.recordingId,
            recordDom: SI,
            ownOrigins: [window.location.origin, new URL(me.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: eI.anonymised,
            showsChat: (0, AI.L)(eI),
            showsInputs: (0, AI.M)(eI),
            allowAutomatedBrowsers: (0, Me.e)((0, Me.m)(), !1),
            onTimelineEvent: II => {
              this.timeline.add(II), "$pageview" === II.event && II.properties.$current_url && this.addReplayMarker("$pageview", {
                href: II.properties.$current_url
              })
            },
            onDomBatch: II => {
              this.takeDomBatch(II)
            }
          })), SI && XI.d.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = eI.recordingId, XI.d.onSessionId((II => {
            II !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${II} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(II, LI) {
            const {
              recording: eI
            } = II, AI = {
              ...eI.tags,
              site_used: HL.siteUsed,
              subsite_used: null !== HL.subsiteUsed && void 0 !== HL.subsiteUsed ? HL.subsiteUsed : "",
              is_iframed: HL.isIframed,
              entry_path: location.pathname,
              ...vL(),
              ...JL(eI, LI),
              client_build: TL.b
            };
            XI.d.register(AI), null !== II.videoStatus && XI.d.register({
              replay_video_status: II.videoStatus
            }), XI.d.setPersonProperties(AI, {
              ...BL("initial_", AI),
              ...cL(eI)
            })
          }(II, SI), new yL(this).start(),
          function(II) {
            if (II) return;
            const LI = II => {
                XI.d.register({
                  replay_visit_key: (0, pL.f)(II)
                })
              },
              eI = (0, hL.peekVisitSessionId)();
            null !== eI && LI(eI), (0, hL.onVisitStarted)(LI)
          }(eI.anonymised), this.fpsMonitor = new aI.c({
            onEpisodeStarted: II => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(II)
              }), ML.i.zy("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: II => {
              this.capture("low_fps_episode", {
                duration_ms: II.durationMs,
                min_fps: II.minFps,
                avg_fps: II.avgFps
              }), ML.i.zy("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new CL({
            dashboardHost: null !== (LI = II.posthog.dashboardHost) && void 0 !== LI ? LI : II.posthog.apiHost,
            recordingId: eI.recordingId,
            getSessionId: () => XI.d.get_session_id(),
            domRecorded: SI,
            captureError: (II, LI) => {
              this.captureClientError("logged", II, LI)
            }
          }), (0, Ne.annotateLoggedErrors)(((II, LI) => this.errorLogLink.annotate(II, LI))), new de(this).start()
      }
      capture(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        XI.d.capture(II, LI)
      }
      captureAt(II, LI, eI) {
        XI.d.capture(II, LI, {
          timestamp: new Date(eI)
        })
      }
      captureOnExit(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        XI.d.capture(II, LI, {
          timestamp: new Date(eI)
        })
      }
      captureClientError(II, LI, eI) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: II,
          message: pI(LI).slice(0, 300),
          source: null,
          error_name: null,
          ...eI
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const II = performance.now() + 1500,
          LI = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= II) && clearInterval(LI)
          }), 100)
      }
      setVideoStatus(II, LI) {
        XI.d.register({
          replay_video_status: II
        });
        const eI = "stopped_cellular" === II ? "cellular" : "stopped_error" === II ? "error" : null;
        null !== eI ? (this.capture("replay_video_stopped", {
          reason: eI,
          detail: null === LI ? null : pI(LI).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: eI
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(II, LI) {
        this.heldMarkers.add(AI.s.videoPaused, {
          paused: II,
          grabMs: Math.round(10 * LI) / 10
        })
      }
      stopDomRecording() {
        XI.d.stopSessionRecording(), XI.d.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), XI.d.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(II) {
        null !== this.onDomBatch ? this.onDomBatch(II) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var II;
        return !(null === (II = XI.d.sessionRecording) || void 0 === II || !II.started) && (YI().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const II = YI().rrwebPlugins,
            LI = II.getRecordConsolePlugin;
          II.getRecordConsolePlugin = () => LI({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const II = YI().rrweb.record,
          LI = II.takeFullSnapshot;
        II.takeFullSnapshot = II => {
          LI(II), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(AI.s.clock, {
          epochMs: (0, Oe.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(II, LI) {
        this.clockMarked && II % LI !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(II) {
        var LI, eI;
        let AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || XI.d.sessionRecordingStarted()) && null !== (LI = null === (eI = XI.d.sessionRecording) || void 0 === eI ? void 0 : eI.tryAddCustomEvent(II, AI)) && void 0 !== LI && LI
      }
      gameJoined(II, LI) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(LI), XI.d.register(LI), this.firstGameJoined || (this.firstGameJoined = !0, XI.d.setPersonProperties(void 0, {
          first_game_ever: LI.game_name,
          first_game_ever_with_variation: LI.game_name_with_variation,
          first_game_ever_analytics_id: LI.game_analytics_id
        })), this.tags.gameJoined(II, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(II) {
        this.tags.setFlag(II) && this.updateTags()
      }
      addHitch(II) {
        this.tags.addHitch(II) && this.updateTags()
      }
      setSessionProperties(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        XI.d.register(II), LI && XI.d.setPersonProperties(II)
      }
      addPingSample(II) {
        this.tags.addPingSample(II) && this.updateTags()
      }
      addFpsSample(II) {
        this.fpsMonitor.addSample(II, Date.now());
        const LI = this.fpsMonitor.getTags();
        null !== LI && (this.tags.setFpsTags(LI), this.updateTags())
      }
      addUnboundKeyPresses(II) {
        this.tags.addUnboundKeyPresses(II), this.updateTags()
      }
      setPointerDevice(II) {
        this.tags.setPointerDevice(II) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const II = this.tags.toProperties(),
          LI = JSON.stringify(II);
        LI !== this.lastTagsJson && (this.lastTagsJson = LI, XI.d.register(II), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, XI.d.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const II of this.gameContextKeys) XI.d.unregister(II);
        this.gameContextKeys = []
      }
    }
  },
  42774: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI
    });
    const AI = 20;
    let XI = Date.now() - performance.now();

    function aI() {
      const II = performance.now(),
        LI = Date.now();
      return Math.abs(LI - (II + XI)) > AI && (XI = LI - II), II + XI
    }
  },
  42796: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      g: () => KI,
      j: () => aI
    });
    var AI = eI(2159);
    const XI = 32768;

    function aI(II) {
      return (new TextEncoder).encode(II).byteLength
    }
    const KI = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(II, LI, eI, XI, aI) {
        if (this.inFlightBytes + eI > 49152) return await fetch(II, LI);
        this.inFlightBytes += eI, this.countLabel(XI, 1), null === aI || void 0 === aI || aI(!0);
        const KI = () => {
          this.inFlightBytes -= eI, this.countLabel(XI, -1)
        };
        let SI;
        try {
          SI = await fetch(II, {
            ...LI,
            keepalive: !0
          })
        } catch (GI) {
          var fI;
          if (KI(), null !== (fI = LI.signal) && void 0 !== fI && fI.aborted || (0, AI.e)()) throw GI;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", GI), null === aI || void 0 === aI || aI(!1), await fetch(II, LI)
        }
        return KI(), SI
      }
      isInFlight(II) {
        var LI;
        return (null !== (LI = this.inFlightLabels.get(II)) && void 0 !== LI ? LI : 0) > 0
      }
      sendBeacon(II, LI) {
        const eI = aI(LI);
        return !(this.inFlightBytes + eI > 57344) && this.beaconSent(navigator.sendBeacon(II, new Blob([LI], {
          type: "text/plain"
        })), eI)
      }
      sendUploadBeacon(II, LI, eI) {
        return !(this.inFlightBytes + eI > 40960) && this.beaconSent(navigator.sendBeacon(II, LI), eI)
      }
      countLabel(II, LI) {
        var eI;
        void 0 !== II && this.inFlightLabels.set(II, (null !== (eI = this.inFlightLabels.get(II)) && void 0 !== eI ? eI : 0) + LI)
      }
      beaconSent(II, LI) {
        return II && (this.inFlightBytes += LI, setTimeout((() => {
          this.inFlightBytes -= LI
        }), 1e4)), II
      }
    }
  },
  42874: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      f: () => SI,
      i: () => KI
    });
    var AI = eI(42796),
      XI = eI(1464);
    const aI = 3e4;

    function KI(II, LI, eI, XI) {
      const aI = (0, AI.j)(JSON.stringify({
          uploadToken: II,
          sentAtMs: XI,
          events: []
        })),
        KI = [];
      let SI = [],
        fI = aI;
      for (const GI of LI) {
        const LI = (0, AI.j)(JSON.stringify(GI)) + 1;
        SI.length > 0 && (SI.length >= eI.maxEvents || fI + LI > eI.maxBodyBytes) && (KI.push({
          uploadToken: II,
          sentAtMs: XI,
          events: SI
        }), SI = [], fI = aI), SI.push(GI), fI += LI
      }
      return SI.length > 0 && KI.push({
        uploadToken: II,
        sentAtMs: XI,
        events: SI
      }), KI
    }
    async function SI(II) {
      if (!II.ok) return {
        outcome: 408 === II.status || 429 === II.status || II.status >= 500 ? "retryLater" : "dropped"
      };
      const LI = await II.json();
      return "rejected" in LI ? {
        outcome: LI.retryable ? "retryLater" : "refused",
        reason: LI.reason
      } : {
        outcome: "sent"
      }
    }
    async function fI(II, LI, eI) {
      const AI = (0, XI.t)(aI);
      try {
        const aI = await fetch(II, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(LI),
            signal: void 0 === eI ? AI : (0, XI.o)([AI, eI])
          }),
          {
            outcome: KI,
            reason: fI
          } = await SI(aI);
        return "refused" === KI || "dropped" === KI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fI&&void 0!==fI?fI:aI.status}`), KI) : "sent" === KI ? "uploaded" : "retryLater"
      } catch (KI) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", KI), "retryLater"
      }
    }
  },
  10230: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    let AI = null;

    function XI() {
      return AI ??= (async () => {
        try {
          const II = navigator.userAgentData;
          return void 0 === II ? "none (the browser has none)" : await II.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (II) {
          return `failed (${String(II)})`
        }
      })(), AI
    }
  },
  42791: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      d: () => aI,
      f: () => KI,
      i: () => SI,
      j: () => AI
    });
    const AI = "/index/replay/timeline",
      XI = 102400,
      aI = 100,
      KI = 64,
      SI = 32768
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);