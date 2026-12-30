export const id = 72;
export const ids = [72];
export const modules = {
  14252: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      e: () => hm,
      g: () => Bm,
      i: () => Dm,
      l: () => Pm
    });
    var dm = Um(1042);
    const xm = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Am = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Dm(mm) {
      if ("ios" === mm.os) return function(mm) {
        if (null !== mm.appIosVersion) return {
          version: mm.appIosVersion,
          source: "ios_app"
        };
        const Hm = (0, dm.g)(mm.userAgent);
        if (null !== Hm) return {
          version: Hm,
          source: "in_app_browser"
        };
        const {
          browser: Um,
          os: xm
        } = mm.agent;
        if ("Safari" === Um.name && Um.version) return {
          version: Um.version,
          source: "safari"
        };
        const Am = xm.version;
        if ("iOS" !== xm.name || !Am) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Dm, Bm = 0] = Am.split(".").map(Number);
        return Dm < 18 || 18 === Dm && Bm < 6 ? {
          version: Am,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Am}, frozen from iOS 26`
        }
      }(mm);
      const Hm = mm.hintsPlatformVersion;
      if (Hm) return {
        version: Hm,
        source: "client_hints"
      };
      const Um = mm.agent.os.version;
      return Um ? {
        version: Um,
        source: xm.has(Um) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Bm(mm) {
      const Hm = Dm(mm);
      if ("none" === Hm.source) return Hm.why ? `? (${Hm.why})` : "?";
      const Um = "client_hints" === Hm.source && "windows" === mm.os ? `${Pm(Hm.version)}, ` : "";
      return `${Hm.version} (${Um}${Am[Hm.source]})`
    }

    function Pm(mm) {
      const Hm = parseInt(mm, 10);
      return Hm >= 13 ? "Windows 11" : Hm >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Lm(mm) {
      var Hm;
      return (null !== (Hm = mm.fullVersionList) && void 0 !== Hm ? Hm : []).filter((mm => {
        let {
          brand: Hm
        } = mm;
        return !/not.a.brand/i.test(Hm)
      }))
    }

    function Fm(mm) {
      var Hm;
      const Um = Lm(mm),
        dm = null !== (Hm = Um.find((mm => {
          let {
            brand: Hm
          } = mm;
          return "Chromium" !== Hm
        }))) && void 0 !== Hm ? Hm : Um[0];
      return null !== dm && void 0 !== dm ? dm : null
    }

    function hm(mm) {
      const Hm = Lm(mm).map((mm => {
        let {
          brand: Hm,
          version: Um
        } = mm;
        return `${Hm} ${Um}`
      }));
      return `${mm.platform} ${mm.platformVersion||"?"}, ${Hm.join(", ")||"?"}, ${mm.architecture||"?"} ${mm.bitness||"?"}-bit, model ${mm.model||"?"}, mobile ${mm.mobile}`
    }
  },
  43645: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      ReplayPostHog: () => uU
    });
    var dm = Um(6290),
      xm = Um(43648),
      Am = Um(43638);
    class Dm {
      constructor(mm) {
        this.replay = mm, this.unsent = []
      }
      add(mm, Hm) {
        this.unsent.push({
          tag: mm,
          payload: Hm
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Bm = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Pm = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Lm = "redacted",
      Fm = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      hm = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      bm = /\/play\//i,
      am = /lobby|party/i;

    function km(mm) {
      try {
        return decodeURIComponent(mm)
      } catch {
        return null
      }
    }

    function Rm(mm) {
      const Hm = mm.includes("%") ? km(mm) : null;
      if (null === Hm || Hm === mm) return mm;
      let Um = lm(`?${Hm}`).slice(1);
      return Um === Hm && (Um = Rm(Hm)), Um === Hm ? mm : encodeURIComponent(Um)
    }

    function lm(mm) {
      return mm.includes("=") || bm.test(mm) ? mm.replace(Fm, ((mm, Hm, Um, dm) => {
        var xm;
        const Am = (null !== (xm = km(Um)) && void 0 !== xm ? xm : Um).toLowerCase();
        if (Bm.has(Am)) return `${Hm}${Um}=${Lm}`;
        if (Pm.has(Am) && "" !== dm) return `${Hm}${Um}=<masked>`;
        const Dm = Rm(dm);
        return Dm === dm ? mm : `${Hm}${Um}=${Dm}`
      })).replace(hm, `$1${Lm}`) : mm
    }
    const Im = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Nm(mm, Hm) {
      return Im.has(mm.toLowerCase()) ? lm(Hm) : Hm
    }

    function sm(mm) {
      return am.test(mm) ? Lm : lm(mm)
    }

    function pm(mm) {
      if (mm)
        for (const [Hm, Um] of Object.entries(mm)) "string" === typeof Um && (mm[Hm] = lm(Um))
    }

    function Mm(mm) {
      var Hm;
      Array.isArray(mm.payload) && (mm.payload = (Hm = mm.payload).some((mm => "string" === typeof mm && am.test(mm))) ? [JSON.stringify(Lm)] : Hm.map((mm => "string" === typeof mm ? lm(mm) : mm))), Array.isArray(mm.trace) && (mm.trace = mm.trace.map((mm => "string" === typeof mm ? lm(mm) : mm)))
    }

    function Km(mm) {
      if (null === mm) return null;
      const Hm = mm.properties.$snapshot_data;
      return pm(mm.properties), pm(mm.properties.$set), pm(mm.properties.$set_once), pm(mm.$set), pm(mm.$set_once),
        function(mm) {
          if (Array.isArray(mm))
            for (const Hm of mm) {
              const mm = null === Hm || void 0 === Hm ? void 0 : Hm.data;
              if (!mm || "object" !== typeof mm) continue;
              "string" === typeof mm.href && (mm.href = lm(mm.href));
              const Um = mm.payload;
              Um && "object" === typeof Um && (Hm.type === dm.d.Plugin && "string" === typeof mm.plugin && mm.plugin.includes("console") ? Mm(Um) : pm(Um))
            }
        }(Hm), mm
    }
    const Qm = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      qm = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      cm = new Set(["data-pad-key", "data-pad-repeat"]),
      Xm = new Set(["href", "src", "srcset", "xlink:href"]),
      tm = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      jm = "img, picture, video";

    function Zm(mm, Hm, Um) {
      const dm = mm.toLowerCase();
      return "style" === dm ? Hm.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Xm.has(dm) && "A" !== Um.tagName ? Nm(mm, Hm) : Qm.has(dm) || qm.has(dm) || dm.startsWith("data-pad-") && !cm.has(dm) ? Hm : Hm.replace(/\S/g, "*")
    }

    function Cm(mm) {
      if (!/^(https?:\/\/|\/)/i.test(mm)) return mm;
      let Hm;
      try {
        Hm = new URL(mm, "https://bloxd.invalid")
      } catch {
        return mm
      }
      const [Um = "", ...dm] = Hm.pathname.split("/").slice(1), xm = `/${Um}${dm.some((mm=>""!==mm))?"/*":""}`;
      return mm.startsWith("/") ? xm : `${Hm.origin}${xm}`
    }

    function nm(mm) {
      if (mm)
        for (const [Hm, Um] of Object.entries(mm)) tm.has(Hm) ? delete mm[Hm] : "string" === typeof Um && (mm[Hm] = Cm(Um))
    }

    function om(mm) {
      ! function(mm) {
        if (Array.isArray(mm))
          for (const Hm of mm) {
            const mm = null === Hm || void 0 === Hm ? void 0 : Hm.data;
            mm && "object" === typeof mm && ("string" === typeof mm.href && (mm.href = Cm(mm.href)), mm.payload && "object" === typeof mm.payload && nm(mm.payload))
          }
      }(mm.properties.$snapshot_data), nm(mm.properties), "$screen" === mm.event && String(mm.properties.$screen_name).startsWith("custom: ") && (mm.properties.$screen_name = `custom: ${String(mm.properties.game_analytics_id)}`), nm(mm.properties.$set), nm(mm.properties.$set_once), nm(mm.$set), nm(mm.$set_once)
    }
    const zm = dm.h.map((mm => `.${mm}`)).join(", "),
      Jm = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      um = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      Tm = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", zm, Jm].join(", ");

    function em(mm, Hm) {
      try {
        if (Hm && null === Hm.closest(Tm)) return mm
      } catch {}
      return "*".repeat(mm.length)
    }

    function Sm(mm, Hm, Um) {
      if (um.has(mm.toLowerCase())) try {
        if (!Um || null !== Um.closest(Jm)) return "*".repeat(Hm.length)
      } catch {
        return "*".repeat(Hm.length)
      }
      return Nm(mm, Hm)
    }
    const rm = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function gm(mm, Hm) {
      return null !== Hm && void 0 !== Hm && Hm.closest(zm) && !Hm.closest(Jm) ? mm : mm.replace(/\S/g, "*")
    }

    function ym(mm) {
      const Hm = function(mm) {
        return mm.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...rm, jm].join(", "),
            maskTextSelector: "*",
            maskTextFn: mm.showsChat ? gm : null,
            maskAttributeFn: Zm,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...rm, (Hm = mm.ownOrigins, `img[src^="http"]${Hm.map((mm=>`:not([src^="${mm}/"])`)).join("")}`)].join(", "),
            maskTextSelector: mm.showsChat ? Jm : `${Jm}, ${zm}`,
            maskAttributeFn: Sm,
            maskInputFn: mm.showsInputs ? em : null
          }
        };
        var Hm
      }(mm);
      return {
        api_host: mm.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: mm.recordingId,
          isIdentifiedID: !1,
          sessionID: mm.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Pm],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: mm.allowAutomatedBrowsers,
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
        enable_recording_console_log: Hm.enable_recording_console_log,
        before_send: Hm => {
          const Um = Km(Hm);
          return null === Um || (mm.anonymised && om(Um), "$snapshot" === Um.event ? function(mm, Hm) {
            const {
              $snapshot_data: Um,
              $window_id: dm
            } = mm.properties;
            try {
              Hm({
                windowId: dm,
                events: Um
              })
            } catch (xm) {
              console.error("Session replay couldn't take a page recording batch.", xm)
            }
          }(Um, mm.onDomBatch) : mm.onTimelineEvent(Um)), null
        },
        disable_session_recording: !mm.recordDom,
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
          ...Hm.session_recording
        }
      }
    }

    function Em() {
      return window.__PosthogExtensions__
    }
    var Vm = Um(6368),
      Wm = Um(7450),
      Om = Um(7469),
      fm = Um(934),
      Gm = Um(936),
      wm = Um(6350),
      Ym = Um(2347),
      im = Um(14252),
      mH = Um(14249),
      HH = Um(92),
      UH = Um(945),
      dH = Um(1052),
      xH = Um(950),
      AH = Um(7494);
    const DH = /^\d{1,10}$/,
      BH = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function PH(mm) {
      return Object.fromEntries(mm.filter((mm => null !== mm[1] && "" !== mm[1])))
    }

    function LH() {
      var mm;
      const Hm = (0, UH.b)();
      return PH([
        ["device_pixel_ratio", Math.round(100 * (0, xH.f)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (mm = ["rec2020", "p3"].find((mm => matchMedia(`(color-gamut: ${mm})`).matches))) && void 0 !== mm ? mm : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, HH.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === Hm ? null : Hm]
      ])
    }

    function FH() {
      const mm = (0, HH.getGpuVendor)();
      return PH([
        ["gpu_vendor", mm],
        ["gpu_family", (0, Gm.x)()],
        ["gpu_class", (0, fm.m)(mm)],
        ["gpu_model", (0, Gm.A)()]
      ])
    }

    function hH(mm) {
      return void 0 !== mm && BH.test(mm) ? mm : null
    }
    class bH {
      constructor(mm) {
        this.replay = mm, this.refreshHz = null
      }
      start() {
        Promise.all([(0, mH.b)(), (0, AH.t)()]).then((mm => {
          let [Hm] = mm;
          this.tag(function(mm) {
            var Hm, Um;
            const dm = (0, HH.getOperatingSystem)(),
              xm = hH(null === mm || void 0 === mm ? void 0 : mm.platformVersion),
              Am = null === mm ? null : (0, im.b)(mm),
              Dm = hH(null === Am || void 0 === Am ? void 0 : Am.version),
              Bm = (0, im.i)({
                os: dm,
                userAgent: navigator.userAgent,
                agent: (0, HH.getUserAgentDetails)(),
                appIosVersion: dH.k,
                hintsPlatformVersion: null !== xm && void 0 !== xm ? xm : void 0
              }),
              Pm = "none" === Bm.source || "frozen_user_agent" === Bm.source ? null : Bm;
            return PH([
              ["android_model", (0, AH.d)()],
              ["cpu_architecture", (0, AH.i)()],
              ["os_bitness", "32" === (null === mm || void 0 === mm ? void 0 : mm.bitness) || "64" === (null === mm || void 0 === mm ? void 0 : mm.bitness) ? mm.bitness : null],
              ["browser_full_version", null !== Am && null !== Dm ? `${Am.brand.slice(0,40)} ${Dm}` : null],
              ["real_os_version", null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.version) && void 0 !== Hm ? Hm : null],
              ["real_os_version_source", null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.source) && void 0 !== Um ? Um : null],
              ["windows_release", "windows" === dm && null !== xm ? (0, im.l)(xm) : null]
            ])
          }("string" === typeof Hm ? null : Hm))
        })), Ym.appBridge.ready.then((() => {
          this.tag(function() {
            var mm, Hm;
            const Um = null !== (mm = null === (Hm = Ym.appBridge.appHello) || void 0 === Hm ? void 0 : Hm.build) && void 0 !== mm ? mm : "";
            return PH([
              ["app_version", (0, Wm.e)()],
              ["app_build", DH.test(Um) ? Um : null]
            ])
          }())
        })), (0, wm.h)((mm => {
          this.onAnalyticsUpdate(mm)
        }))
      }
      onAnalyticsUpdate(mm) {
        const Hm = (0, Vm.j)(mm, "VL");
        if (void 0 === Hm) return;
        const Um = Math.round(Hm);
        Um !== this.refreshHz && (this.refreshHz = Um, this.tag(PH([
          ["refresh_hz", Um],
          ["refresh_hz_band", (0, Om.k)(Um)]
        ])))
      }
      tag(mm) {
        Object.keys(mm).length > 0 && this.replay.setSessionProperties(mm)
      }
    }
    var aH = Um(478),
      kH = Um(843);

    function RH() {
      var mm;
      const Hm = navigator,
        Um = new Date;
      return {
        local_hour: Um.getHours(),
        local_weekday: Um.getDay(),
        ...Hm.hardwareConcurrency ? {
          cpu_cores: Hm.hardwareConcurrency
        } : {},
        ...Hm.deviceMemory ? {
          device_memory_gb: Hm.deviceMemory
        } : {},
        ...null !== (mm = Hm.connection) && void 0 !== mm && mm.effectiveType ? {
          network_type: Hm.connection.effectiveType
        } : {},
        ...LH()
      }
    }

    function lH(mm) {
      var Hm;
      const Um = mm.tags;
      return {
        panel_entry_reason: null !== (Hm = Um.recording_reason) && void 0 !== Hm ? Hm : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Um.sample_rate ? {} : {
          panel_entry_sample_rate: Um.sample_rate
        }
      }
    }

    function IH(mm, Hm) {
      return {
        recording_id: mm.recordingId,
        recording_scopes: mm.scopes.join(","),
        dom_recorded: Hm
      }
    }

    function NH(mm, Hm) {
      const Um = {};
      for (const [dm, xm] of Object.entries(Hm)) Um[`${mm}${dm}`] = xm;
      return Um
    }
    var sH = Um(1197),
      pH = Um(7948);
    class MH {
      constructor(mm) {
        this.options = mm, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(mm, Hm) {
        this.evictExpired(mm, Hm);
        let Um = this.buckets.get(mm);
        var dm, xm;
        (void 0 === Um || Hm - Um.startMs >= this.options.windowMs) && (Um = {
          startMs: Hm,
          count: 0,
          suppressed: null !== (dm = null === (xm = Um) || void 0 === xm ? void 0 : xm.suppressed) && void 0 !== dm ? dm : 0
        }, this.buckets.set(mm, Um));
        if (Um.count >= this.options.maxPerWindow) return Um.suppressed++, null;
        Um.count++;
        const Am = Um.suppressed;
        return Um.suppressed = 0, Am
      }
      evictExpired(mm, Hm) {
        if (!(Hm - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = Hm;
          for (const [Um, dm] of this.buckets) {
            const xm = (Hm - dm.startMs) / this.options.windowMs;
            Um !== mm && xm >= (0 === dm.suppressed ? 1 : 10) && this.buckets.delete(Um)
          }
        }
      }
    }

    function KH(mm, Hm, Um) {
      const dm = new URL(mm);
      return dm.pathname = `${dm.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Hm)}`, dm.searchParams.set("timestamp", String(Math.round(Um - 5e3))), dm.toString()
    }
    class QH {
      constructor(mm) {
        this.options = mm, this.throttle = new MH({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(mm, Hm) {
        const Um = Date.now(),
          dm = this.throttle.allow("logged", Um);
        var xm;
        null !== dm && this.options.captureError(mm.message || mm.name, {
          error_name: mm.name || null,
          error_fingerprint: null !== (xm = Hm.fingerprint) && void 0 !== xm ? xm : null,
          suppressed_since_last: dm
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: KH(this.options.dashboardHost, this.options.getSessionId(), Um)
          } : {}
        }
      }
    }

    function qH(mm) {
      return mm < 50 ? "<50" : mm < 100 ? "50-100" : mm < 200 ? "100-200" : mm < 400 ? "200-400" : "400+"
    }
    class cH {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(mm, Hm) {
        this.gamesJoined.includes(mm) || this.gamesJoined.push(mm), null === this.firstGame && (this.firstGame = {
          joinedAtMs: Hm,
          leftAtMs: null
        })
      }
      gameLeft(mm) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = mm)
      }
      setFlag(mm) {
        return !this.flags.has(mm) && (this.flags.add(mm), !0)
      }
      setFpsTags(mm) {
        this.fpsTags = mm
      }
      addHitch(mm) {
        return !(mm <= this.maxHitchMs) && (this.maxHitchMs = mm, !0)
      }
      addPingSample(mm) {
        const Hm = this.pingTags();
        this.pingSumMs += mm, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, mm);
        const Um = this.pingTags();
        return (null === Hm || void 0 === Hm ? void 0 : Hm.ping_avg_bucket) !== (null === Um || void 0 === Um ? void 0 : Um.ping_avg_bucket) || (null === Hm || void 0 === Hm ? void 0 : Hm.ping_max_bucket) !== (null === Um || void 0 === Um ? void 0 : Um.ping_max_bucket)
      }
      addUnboundKeyPresses(mm) {
        for (const [Um, dm] of mm) {
          var Hm;
          this.unboundKeyPresses.set(Um, (null !== (Hm = this.unboundKeyPresses.get(Um)) && void 0 !== Hm ? Hm : 0) + dm)
        }
      }
      setPointerDevice(mm) {
        const Hm = mm !== this.pointerDevice;
        return this.pointerDevice = mm, Hm
      }
      toProperties() {
        var mm;
        let Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (mm = this.gamesJoined[0]) && void 0 !== mm ? mm : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(Hm),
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
        let mm = 0,
          Hm = "",
          Um = 0;
        for (const [dm, xm] of this.unboundKeyPresses) mm += xm, (xm > Um || xm === Um && dm < Hm) && (Hm = dm, Um = xm);
        return {
          unbound_key_presses: mm,
          top_unbound_key: Hm
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: qH(this.pingSumMs / this.pingSamples),
          ping_max_bucket: qH(this.maxPingMs)
        }
      }
      isQuickQuit(mm) {
        var Hm;
        if (null === this.firstGame) return !1;
        const Um = null !== (Hm = this.firstGame.leftAtMs) && void 0 !== Hm ? Hm : mm;
        return null !== Um && Um - this.firstGame.joinedAtMs < dm.s
      }
    }
    var vH = Um(780),
      XH = Um(492),
      tH = Um(151),
      jH = Um(1299),
      ZH = Um(144),
      CH = Um(14),
      nH = Um(2704),
      oH = Um(1764),
      zH = Um(17),
      JH = Um(1762),
      uH = Um(1603),
      TH = Um(1991),
      eH = Um(3187),
      SH = Um(2179),
      rH = Um(43619),
      gH = Um(43617),
      yH = Um(1669);
    class EH {
      constructor(mm, Hm, Um) {
        this.replay = mm, this.quitContext = Hm, this.flows = Um, this.errorThrottle = new MH({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new MH({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (mm => {
            const Hm = mm.error;
            this.captureError("error", mm.message, mm.filename ? `${mm.filename}:${mm.lineno}:${mm.colno}` : null, Hm instanceof Error ? Hm.name : null, (0, gH.b)(mm))
          })), window.addEventListener("unhandledrejection", (mm => {
            const Hm = mm.reason;
            this.captureError("unhandled_rejection", Hm instanceof Error ? Hm.message : String(Hm), null, Hm instanceof Error ? Hm.name : null, (0, gH.b)(mm))
          })), zH.l.subscribe("unrecoverableError", (mm => {
            this.captureError("unrecoverable", mm, null, null, !0)
          })),
          function(mm) {
            var Hm, Um;
            if ("undefined" === typeof PerformanceObserver || null === (Hm = null === (Um = PerformanceObserver.supportedEntryTypes) || void 0 === Um ? void 0 : Um.includes("long-animation-frame")) || void 0 === Hm || !Hm) return;
            let dm = null;
            new PerformanceObserver((Hm => {
              for (const Am of Hm.getEntries()) {
                var Um, xm;
                const Hm = Am,
                  Dm = !(null !== dm && Hm.startTime - dm.endMs < 50) || Hm.duration >= 3 * (null !== (Um = null === (xm = dm) || void 0 === xm ? void 0 : xm.durationMs) && void 0 !== Um ? Um : 0);
                dm = {
                  endMs: Hm.startTime + Hm.duration,
                  durationMs: Hm.duration
                }, !document.hidden && Hm.duration >= 100 && Dm && mm({
                  frameMs: Hm.duration,
                  mainThreadMs: (0, yH.m)(Hm)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((mm => {
            this.onFrameHitch(mm)
          }))
      }
      attachToRender() {
        var mm;
        if (this.attachedToRender) return;
        const Hm = (0, uH.vb)().gameRender();
        if (null === Hm) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", Hm.renderer]
          ]),
          ...FH()
        });
        const Um = null !== (mm = Hm.contextEvents) && void 0 !== mm ? mm : Hm.canvas;
        Um.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Um.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(mm, Hm, Um, xm, Am) {
        const Dm = sm(Hm).slice(0, 300);
        Am && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Bm = this.errorThrottle.allow(`${mm}:${Dm}`, Date.now());
        null !== Bm && (this.replay.captureClientError(mm, Dm, {
          source: Um,
          error_name: xm,
          suppressed_since_last: Bm
        }), this.replay.addReplayMarker(dm.q.error, {
          kind: mm,
          message: Dm
        }))
      }
      onFrameHitch(mm) {
        let {
          frameMs: Hm,
          mainThreadMs: Um
        } = mm;
        const dm = this.flows.stay;
        if (null === dm || null === dm.playableAtMs || performance.now() - dm.playableAtMs < 2e3) return;
        (0, SH.o)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Hm));
        const xm = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== xm && this.replay.capture("frame_hitch", {
          fL: Math.round(Hm),
          main_thread_ms: Math.round(Um),
          game_name_with_variation: dm.name,
          suppressed_since_last: xm
        })
      }
    }
    var VH = Um(10343),
      WH = Um(483),
      OH = Um(1336);
    class fH {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = mm, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === Hm ? 1 / 0 : mm.indexOf(Hm)
      }
      reach(mm) {
        const Hm = this.steps.indexOf(mm);
        if (Hm > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, Hm), null;
        const Um = Hm === this.gateIndex ? Math.max(Hm, this.heldIndex) : Hm;
        return Um <= this.furthestIndex ? null : (this.furthestIndex = Um, Um)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const GH = {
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
    class wH {
      constructor(mm) {
        this.threshold = mm, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(mm) {
        const {
          count: Hm,
          windowMs: Um
        } = this.threshold;
        if (!this.armed && mm - this.lastAtMs >= Um && (this.armed = !0), this.lastAtMs = mm, !this.armed) return !1;
        for (this.times.push(mm); this.times.length > 0 && mm - this.times[0] >= Um;) this.times.shift();
        return !(this.times.length < Hm) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class YH {
      constructor(mm) {
        this.onSignal = mm, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [Hm, Um] of Object.entries(GH)) this.bursts.set(Hm, new wH(Um))
      }
      note(mm, Hm) {
        if (this.bursts.get(mm).note(Hm)) {
          const {
            count: Hm,
            windowMs: Um
          } = GH[mm];
          this.signal(mm, Hm, Um)
        }
      }
      checkIdle(mm) {
        let {
          nowMs: Hm,
          lastInputAtMs: Um,
          pointerLocked: dm,
          playable: xm,
          visible: Am
        } = mm;
        Hm - (null !== Um && void 0 !== Um ? Um : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && dm && xm && Am && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hm = mm && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (mm ? 1 : 0),
          frustration_signals: Hm.join(",")
        }
      }
      signal(mm, Hm, Um) {
        this.signalCount++, this.seen.includes(mm) || this.seen.push(mm), this.onSignal(mm, Hm, Um)
      }
    }
    const iH = VH.g.indexOf("first_input"),
      mU = VH.g.indexOf("first_move"),
      HU = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class UU {
      constructor(mm, Hm, Um) {
        this.replay = mm, this.quitContext = Hm, this.deps = Um, this.ladder = new fH(VH.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new MH({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Dm(mm), this.frustration = new YH(((mm, Hm, Um) => {
          this.onFrustration(mm, Hm, Um)
        })), Hm.setFlowProperties((mm => this.quitProperties(mm)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var mm;
        this.reachStep("page_loaded"), zH.l.subscribe("sessionReplayStayOpened", (mm => {
          this.resendStay(mm)
        })), zH.l.subscribe("pointerLockUpdate", (mm => {
          this.pointerLockChanged(mm)
        })), zH.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), zH.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), zH.l.subscribe("controlsTutorialShown", (mm => {
          this.controlsTutorialShown(mm)
        })), zH.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), zH.l.subscribe("appManagerUpdated|menuStack", (mm => {
          this.menuStackChanged(mm)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (mm = (0, rH.d)()) || void 0 === mm || mm.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(mm, Hm, Um) {
        const dm = Um && Hm === this.lastGameName;
        this.lastGameName = Hm, this.stopWatchingMoves();
        const xm = {
          name: Hm,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new fH(VH.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = xm, this.reachStayStep("joined"), mm >= 2 && !dm && this.reachStep("second_game"), xm
      }
      gamePlayable() {
        const mm = this.currentStay;
        null !== mm && (mm.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const mm = this.currentStay;
        null === mm || null === mm.playableAtMs || mm.ladder.furthestStepIndex >= iH || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Rb() {
        var mm, Hm, Um;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (mm = this.quitContext.getLastInputAtMs()) && void 0 !== mm ? mm : 0, null !== (Hm = null === (Um = this.currentStay) || void 0 === Um ? void 0 : Um.playableAtMs) && void 0 !== Hm ? Hm : 0),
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
          input: HU[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(mm) {
        const Hm = this.menuStack;
        this.menuStack = mm;
        const Um = (0, OH.T)(mm);
        if (null === Um || Hm.includes(Um)) return;
        if ("dialog" === Um.kind) return void this.menuOpened(Um.menu, "inventory" === Um.menu ? "first_inventory_open" : null);
        const dm = "pause" === Um.kind || Um.page === WH.q.SETTINGS;
        this.menuOpened("pause" === Um.kind ? "pause" : Um.page, dm ? "first_settings_open" : null), dm && !(0, OH.i)(Hm) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(mm) {
        mm ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(mm) {
        const Hm = `controls_tutorial_${mm}`;
        this.activations.has(Hm) || (this.activations.add(Hm), this.replay.capture("controls_tutorial_shown", {
          tutorial: mm,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const mm = this.currentStay;
        null !== mm && mm.unboundKeyPresses < VH.j && (mm.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: mm.unboundKeyPresses
        }))
      }
      noteFrustration(mm) {
        this.frustration.note(mm, this.deps.now())
      }
      quitProperties(mm) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(mm),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var mm;
        return {
          furthest_step: null !== (mm = this.ladder.furthest) && void 0 !== mm ? mm : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(mm) {
        null !== this.ladder.reach(mm) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(dm.q.step, {
          step: VH.c.indexOf(mm)
        }))
      }
      resendStay(mm) {
        const Hm = this.currentStay;
        var Um;
        null !== Hm && Hm.name === mm && this.deps.publishStayProgress({
          furthestStep: null !== (Um = Hm.ladder.furthest) && void 0 !== Um ? Um : void 0,
          unboundKeyPresses: Hm.unboundKeyPresses
        })
      }
      reachStayStep(mm) {
        var Hm;
        const Um = null === (Hm = this.currentStay) || void 0 === Hm ? void 0 : Hm.ladder;
        void 0 !== Um && null !== Um.reach(mm) && this.deps.publishStayProgress({
          furthestStep: Um.furthest
        })
      }
      menuOpened(mm, Hm) {
        this.replay.capture("menu_opened", {
          menu: mm
        }), null !== Hm && this.activate(Hm)
      }
      activate(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(mm) || (this.activations.add(mm), this.replay.capture(mm, {
          ...Hm,
          ...this.timing()
        }))
      }
      timing() {
        var mm, Hm;
        const Um = this.deps.now(),
          dm = null !== (mm = null === (Hm = this.currentStay) || void 0 === Hm ? void 0 : Hm.playableAtMs) && void 0 !== mm ? mm : null;
        return {
          ms_since_page_load: Math.round(Um),
          ms_since_playable: null === dm ? null : Math.round(Um - dm)
        }
      }
      onFrustration(mm, Hm, Um) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(dm.q.frustration, {
          signal: VH.e.indexOf(mm)
        });
        const xm = this.frustrationThrottle.allow(mm, Date.now());
        null !== xm && this.replay.capture("frustration_signal", {
          signal: mm,
          count: Hm,
          window_ms: Um,
          suppressed_since_last: xm
        })
      }
      watchMoves() {
        var mm, Hm;
        if (0 === this.moveSubscriptions.length && (null !== (mm = null === (Hm = this.currentStay) || void 0 === Hm ? void 0 : Hm.ladder.furthestStepIndex) && void 0 !== mm ? mm : 1 / 0) < mU) {
          const mm = () => {
            this.moved()
          };
          this.moveSubscriptions = [zH.l.subscribe("usedKeyboard", mm), zH.l.subscribe("stickMoved", mm)]
        }
      }
      stopWatchingMoves() {
        for (const mm of this.moveSubscriptions) zH.l.unsubscribe(mm);
        this.moveSubscriptions = []
      }
    }
    const dU = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      xU = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function AU(mm) {
      var Hm;
      return null !== (Hm = xU.find((Hm => mm.includes(Hm)))) && void 0 !== Hm ? Hm : "none"
    }

    function DU(mm, Hm, Um) {
      return null !== mm && Hm - mm < Um
    }
    class BU {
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
      setFlowProperties(mm) {
        this.flowProperties = mm
      }
      noteInput(mm) {
        this.history.lastInputAtMs = mm
      }
      noteHitch(mm) {
        this.history.lastHitchAtMs = mm
      }
      noteDeath(mm) {
        this.history.lastDeathAtMs = mm
      }
      noteError(mm) {
        this.history.lastErrorAtMs = mm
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
      noteAdFinished(mm) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = mm
      }
      noteLoadStep(mm) {
        this.lastLoadStep = mm
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(mm) {
        const Hm = function(mm, Hm) {
            var Um, dm;
            const xm = [];
            return DU(Hm.lastHitchAtMs, mm.nowMs, 15e3) && xm.push("quit_after_hitch"), DU(Hm.lastDeathAtMs, mm.nowMs, 15e3) && xm.push("quit_after_death"), mm.loading ? xm.push("quit_during_load") : "page" !== mm.quitFrom || mm.inGame && !mm.menuOpen || xm.push("quit_in_menu"), DU(null !== (Um = Hm.lastInputAtMs) && void 0 !== Um ? Um : 0, mm.nowMs, 6e4) || xm.push("quit_idle"), (!0 === Hm.adPlaying || DU(null !== (dm = Hm.lastAdFinishedAtMs) && void 0 !== dm ? dm : null, mm.nowMs, 3e4)) && xm.push("quit_after_ad"), xm
          }(mm, this.history),
          Um = function(mm, Hm) {
            var Um;
            return DU(Hm.lastDeathAtMs, mm, 1e4) || DU(null !== (Um = Hm.lastErrorAtMs) && void 0 !== Um ? Um : null, mm, 1e4)
          }(mm.nowMs, this.history),
          dm = {
            quit_from: mm.quitFrom,
            in_game: mm.inGame,
            quit_reasons: Hm.join(","),
            quit_reason: AU(Hm),
            rage_quit: Um,
            ...this.flowProperties(Um)
          };
        var xm;
        Hm.includes("quit_during_load") && (dm.last_load_step = null !== (xm = this.lastLoadStep) && void 0 !== xm ? xm : "none");
        null !== mm.gameName && (dm.game_name_with_variation = mm.gameName, dm.game_name = (0, tH.Db)(mm.gameName));
        for (const Am of dU) dm[Am] = Hm.includes(Am);
        return {
          reasons: Hm,
          properties: dm
        }
      }
    }
    class PU {
      constructor(mm) {
        this.deps = mm, this.quitContext = new BU, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(mm) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", mm)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(mm) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: mm
        })
      }
      gameLeft(mm) {
        const Hm = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Um = this.switching,
          dm = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === mm) return;
        if (Um || (this.loading = !1), Hm) return void this.quitContext.forgetGame();
        const xm = this.quitContext.quit({
          quitFrom: "game",
          gameName: mm,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: dm,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Um ? this.captureSwitch(xm) : this.startPendingQuit(xm)
      }
      gameReplayOpened(mm) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(mm), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: mm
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
      pageHidden(mm) {
        if (this.exited) return;
        this.exited = !0;
        const Hm = this.pendingQuit;
        null !== Hm && (clearTimeout(Hm.timer), this.pendingQuit = null, this.deps.onGameQuit(Hm.quit), this.deps.captureOnExit("quit_context", Hm.quit.properties, Hm.atEpochMs));
        const Um = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          dm = this.quitContext.quit(Um);
        this.inGame && this.deps.onGameQuit(dm), this.deps.captureOnExit("quit_context", {
          ...mm,
          ...dm.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(mm) {
        this.resolvePendingQuitAsSwitch();
        const Hm = {
          quit: mm,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === Hm && (this.pendingQuit = null, this.deps.onGameQuit(mm), this.deps.capture("quit_context", mm.properties, Hm.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = Hm
      }
      resolvePendingQuitAsSwitch() {
        const mm = this.pendingQuit;
        null !== mm && (clearTimeout(mm.timer), this.pendingQuit = null, "string" === typeof mm.quit.properties.game_name_with_variation && this.captureSwitch(mm.quit))
      }
      captureSwitch(mm) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: mm.properties.game_name_with_variation,
          from_game_name: mm.properties.game_name,
          after_death: mm.reasons.includes("quit_after_death"),
          after_hitch: mm.reasons.includes("quit_after_hitch")
        })
      }
    }
    var LU = Um(10353);
    class FU {
      constructor(mm) {
        this.replay = mm, this.pointerLockThrottle = new MH({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(mm) {
        mm.onUnboundKey((mm => {
          this.onUnboundKey(mm)
        })), mm.onPointerLock((mm => {
          const Hm = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== Hm && this.replay.capture("pointer_lock_changed", {
            locked: mm,
            in_game: "inGame" === CH.d.get("gameState"),
            menu_open: (0, SH.o)(),
            suppressed_since_last: Hm
          })
        })), zH.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(mm) {
        var Hm, Um;
        const dm = (0, JH.b)().gameNameWithVariation;
        dm !== this.game && (this.flush(!1), this.game = dm);
        const xm = null !== (Hm = (0, LU.e)(mm)) && void 0 !== Hm ? Hm : mm;
        this.counts.set(xm, (null !== (Um = this.counts.get(xm)) && void 0 !== Um ? Um : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(mm) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const Hm = (Um = this.counts, [...Um].sort(((mm, Hm) => Hm[1] - mm[1] || (mm[0] < Hm[0] ? -1 : 1))));
        var Um;
        let dm = 0;
        for (const [, Am] of Hm) dm += Am;
        const xm = {
          key_counts: Object.fromEntries(Hm),
          keys: Hm.map((mm => {
            let [Hm] = mm;
            return Hm
          })).join(","),
          top_key: Hm[0][0],
          presses: dm,
          game_name: null === this.game ? null : (0, tH.Db)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), mm ? this.replay.captureOnExit("unbound_keys", xm) : this.replay.capture("unbound_keys", xm)
      }
    }
    var hU = Um(454);

    function bU(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = hU.n[mm]) || void 0 === Um ? void 0 : Um.toLowerCase()) && void 0 !== Hm ? Hm : String(mm)
    }
    class aU {
      constructor(mm, Hm) {
        this.replay = mm, this.quitContext = Hm, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(mm) {
        if (this.steps.has(mm)) return;
        const Hm = performance.now();
        this.steps.set(mm, Hm);
        const Um = bU(mm);
        this.quitContext.noteLoadStep(Um), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Um,
          step_number: mm,
          ms_since_page_load: Math.round(Hm),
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
        let mm = null,
          Hm = null;
        for (const [dm, xm] of [...this.steps].sort(((mm, Hm) => mm[1] - Hm[1]))) null !== Hm && (null === mm || xm - Hm > mm.ms) && (mm = {
          step: dm,
          ms: xm - Hm
        }), Hm = xm;
        const Um = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Um,
          slowest_load_step: null === mm ? null : bU(mm.step),
          slowest_load_step_ms: null === mm ? null : Math.round(mm.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var kU = Um(801);
    class RU {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(mm) {
        if (this.events++, 0 !== mm.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: Hm,
            deltaY: Um
          } = mm;
          0 === Hm || 0 === Um || mm.shiftKey || this.diagonals++, 0 !== Um && this.addPixelStep(Math.abs(Um))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(mm) {
        this.pixelEvents++, 0 === this.notch && mm >= 10 && (this.notch = mm), (mm >= 2 && mm === this.previousDelta || this.isWholeNotches(mm)) && this.mouseLikeEvents++, this.previousDelta = mm
      }
      isWholeNotches(mm) {
        if (0 === this.notch || mm < 10) return !1;
        const Hm = mm > this.notch ? mm / this.notch : this.notch / mm;
        return Math.abs(Hm - Math.round(Hm)) < .02
      }
      decide() {
        const mm = this.pixelEvents >= 20,
          Hm = this.sawPinchGesture || this.diagonals > 0,
          Um = this.sawPinchGesture || this.diagonals >= 3 || mm && this.mouseLikeEvents <= .3 * this.pixelEvents,
          dm = this.lineEvents >= 3 || mm && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Um && this.lineEvents > 0 || dm && Hm ? "unknown" : Um ? "touchpad" : dm ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class lU {
      constructor(mm) {
        this.replay = mm, this.classifier = new RU, this.listening = new AbortController
      }
      start() {
        const mm = (0, kU.c)();
        if ("touchOnly" === mm) return;
        const Hm = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (mm => {
          this.settle(this.classifier.addWheel(mm))
        }), Hm), "mouseOnly" === mm && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), Hm)
      }
      settle(mm) {
        null !== mm && (this.listening.abort(), this.replay.setPointerDevice(mm))
      }
    }
    const IU = ["keydown", "pointerdown", "touchstart"];

    function NU() {
      return performance.getEntriesByType("navigation")[0]
    }
    class sU {
      constructor(mm) {
        this.replay = mm, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(mm) {
            var Hm;
            let Um = !1;
            const dm = (Hm, dm, xm) => {
              Um || (Um = !0, mm(Hm, dm, xm))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (Hm = PerformanceObserver.supportedEntryTypes) && void 0 !== Hm && Hm.includes("first-input")) {
              const mm = new PerformanceObserver((Hm => {
                const [Um] = Hm.getEntries();
                mm.disconnect(), dm(Um.name, Um.startTime, !0)
              }));
              return void mm.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const xm = new AbortController,
              Am = mm => {
                xm.abort(), dm(mm.type, mm.timeStamp, !1)
              };
            for (const Dm of IU) window.addEventListener(Dm, Am, {
              capture: !0,
              passive: !0,
              signal: xm.signal
            })
          }(((mm, Hm, Um) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", mm],
              ["ms_since_page_load", Math.round(Hm)],
              ["buffered", Um]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(mm, Hm) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", mm],
          ["ms_since_playable", Math.round(performance.now() - Hm)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const mm = NU(),
          Hm = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: mm ? Math.round(mm.responseStart) : null,
          first_contentful_paint_ms: Hm ? Math.round(Hm.startTime) : null,
          dom_content_loaded_ms: null !== mm && void 0 !== mm && mm.domContentLoadedEventEnd ? Math.round(mm.domContentLoadedEventEnd) : null,
          transfer_kb: mm ? Math.round(mm.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Um = () => {
          var mm, Hm;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (mm = null === (Hm = NU()) || void 0 === Hm ? void 0 : Hm.loadEventStart) && void 0 !== mm ? mm : performance.now())
          })
        };
        "complete" === document.readyState ? Um() : window.addEventListener("load", Um, {
          once: !0
        })
      }
    }
    class pU {
      constructor(mm, Hm) {
        this.replay = mm, this.quitContext = Hm, this.settings = CH.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        zH.l.subscribe("purchaseStarted", (mm => {
          let {
            product: Hm
          } = mm;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: Hm
          })
        })), zH.l.subscribe("purchaseEnded", (mm => {
          let {
            outcome: Hm
          } = mm;
          this.replay.capture("purchase_ended", {
            outcome: Hm
          })
        })), zH.l.subscribe("adRequested", (mm => {
          let {
            adKind: Hm,
            provider: Um
          } = mm;
          this.adRequest = {
            adKind: Hm,
            provider: Um,
            atMs: performance.now()
          }
        })), zH.l.subscribe("appManagerUpdated|soundOnFromAd", (mm => {
          mm && null !== this.playingAd ? this.onAdFinished() : mm || null !== this.playingAd || this.onAdStarted()
        })), zH.l.subscribe("appManagerUpdated|clientEscMenuOptions", (mm => {
          CH.d.isApplyingDefaults ? this.settings = mm : this.onSettingsChanged(mm)
        }))
      }
      onAdStarted() {
        var mm, Hm;
        const Um = performance.now(),
          dm = null !== this.adRequest && Um - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (mm = null === dm || void 0 === dm ? void 0 : dm.adKind) && void 0 !== mm ? mm : "unknown",
          provider: null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.provider) && void 0 !== Hm ? Hm : null,
          startedAtMs: Um
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Um))
      }
      onAdFinished() {
        const mm = performance.now(),
          Hm = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(mm), this.replay.capture("ad_finished", {
          ...this.adProperties(Hm, mm),
          ad_ms: Math.round(mm - Hm.startedAtMs)
        })
      }
      adProperties(mm, Hm) {
        return {
          ad_kind: mm.ad_kind,
          provider: mm.provider,
          minutes_since_page_load: Math.floor(Hm / 6e4),
          in_game: "inGame" === CH.d.get("gameState")
        }
      }
      onSettingsChanged(mm) {
        Object.assign(this.pendingSettings, function(mm, Hm) {
          const Um = {};
          for (const dm of Object.keys(Hm)) mm[dm] !== Hm[dm] && (Um[dm] = Hm[dm]);
          return Um
        }(this.settings, mm)), this.settings = mm, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function MU(mm) {
      switch ((0, vH.o)(mm)) {
        case XH.e.DISCORD_GUILD:
          return "discord_guild";
        case XH.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, vH.C)(mm) ? "public" : "private"
      }
    }
    class KU {
      constructor(mm) {
        this.replay = mm, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new sU(mm), this.leaves = new PU({
          capture: (Hm, Um, dm) => {
            void 0 === dm ? mm.capture(Hm, Um) : mm.captureAt(Hm, Um, dm)
          },
          captureOnExit: (Hm, Um, dm) => {
            mm.captureOnExit(Hm, Um, dm)
          },
          onGameQuit: mm => {
            let {
              reasons: Hm,
              properties: Um
            } = mm;
            const dm = Um.game_name_with_variation;
            zH.l.Oh("sessionReplayGameQuit", {
              reasons: Hm,
              gameName: "string" === typeof dm ? dm : null
            })
          },
          isMenuOpen: SH.o,
          isJoinAbandoned: eH.e,
          now: () => performance.now()
        }), this.joinLoad = new aU(mm, this.leaves.quitContext), this.flows = function(mm, Hm) {
          return new UU(mm, Hm, {
            now: () => performance.now(),
            isTouchScreen: () => CH.d.get("isTouchScreen"),
            getInputDevice: () => CH.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: mm => {
              zH.l.Oh("sessionReplayStayProgress", mm)
            }
          })
        }(mm, this.leaves.quitContext), this.health = new EH(mm, this.leaves.quitContext, this.flows)
      }
      start() {
        const mm = (0, rH.d)(),
          Hm = new FU(this.replay);
        null !== mm && Hm.start(mm), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Um = CH.d.get("gameState");
        "inGame" === Um ? this.joinConnectedGame() : "loadingScreen" !== Um && "findingLobby" !== Um || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pU(this.replay, this.leaves.quitContext).start(), new lU(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, uH.jb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.qN()
        }), 1e3), window.addEventListener("pagehide", (() => {
          Hm.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (mm => {
          mm.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const mm = mm => {
          var Hm, Um;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(mm.timeStamp), this.flows.input();
          const dm = null !== (Hm = null === (Um = this.flows.stay) || void 0 === Um ? void 0 : Um.playableAtMs) && void 0 !== Hm ? Hm : null;
          this.pageEvents.firstInGameInputSent || null === dm || this.pageEvents.onFirstInGameInput(mm.type, dm)
        };
        for (const Hm of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(Hm, mm, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        zH.l.subscribe("joinedGame", (mm => {
          let {
            gameNameWithVariation: Hm,
            lobbyName: Um
          } = mm;
          (0, eH.e)() || this.onJoinedGame(Hm, Um)
        })), zH.l.subscribe("leaveGame", (() => {
          var mm, Hm;
          const Um = null !== (mm = null === (Hm = this.flows.stay) || void 0 === Hm ? void 0 : Hm.name) && void 0 !== mm ? mm : null;
          this.onLeftGame(), this.leaves.gameLeft(Um)
        })), zH.l.subscribe("replayViewer|replayLoaded", (() => {
          const mm = this.flows.stay;
          null !== mm && (this.onLeftGame(), this.leaves.gameReplayOpened(mm.name))
        })), zH.l.subscribe("matchmakeAndPlayStepCompleted", (mm => {
          let {
            step: Hm
          } = mm;
          this.joinLoad.stepCompleted(Hm)
        })), zH.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), zH.l.subscribe("joinFailed", (mm => {
          let {
            step: Hm,
            severity: Um
          } = mm;
          this.leaves.joinFailed({
            step: Hm,
            severity: Um,
            game_name_with_variation: (0, JH.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), zH.l.subscribe("kickedForAfk", (() => {
          var mm, Hm;
          this.leaves.kickedForAfk(null !== (mm = null === (Hm = this.flows.stay) || void 0 === Hm ? void 0 : Hm.name) && void 0 !== mm ? mm : null)
        })), zH.l.subscribe("unwantedLeftGame", (mm => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: mm.reason,
            can_reconnect: mm.canReconnect,
            automatically_reconnect: mm.automaticallyReconnect,
            requires_refresh: mm.requiresRefresh
          })
        })), zH.l.subscribe("appManagerUpdated|gameState", (mm => {
          "loadingScreen" === mm ? this.leaves.joinStarted() : "findingLobby" === mm ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: CH.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === mm ? this.onPlayable() : "landingPage" === mm && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), zH.l.subscribe("appManagerUpdated|gameEntrySource", (mm => {
          "autoReconnect" !== mm && "manualReconnect" !== mm || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === mm
          })
        })), zH.l.subscribe("sessionReplayPlayerKill", (mm => {
          let {
            killstreak: Hm
          } = mm;
          this.replay.capture("player_kill", {
            killstreak: Hm
          })
        }))
      }
      onPlayable() {
        (0, eH.e)() || (0, JH.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, JH.d)()) return;
        const {
          gameNameWithVariation: mm,
          lobbyName: Hm
        } = (0, JH.b)();
        null !== mm && null !== Hm ? this.onJoinedGame(mm, Hm) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(mm, Hm) {
        this.replay.takeFullSnapshot();
        const Um = (0, vH.C)(Hm),
          dm = CH.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, mm, "autoReconnect" === dm || "manualReconnect" === dm), "inGame" === CH.d.get("gameState") && this.flows.gamePlayable();
        const xm = TH.clientSidePartyStateManager.getPartyInformation(),
          Am = {
            game_name: (0, tH.Db)(mm),
            game_name_with_variation: mm,
            game_number: this.gamesJoined,
            game_analytics_id: (0, jH.i)(mm, Um),
            is_custom_game: (0, ZH.i)(mm),
            lobby_type: MU(Hm),
            in_party: null !== xm,
            party_size: null === xm ? 0 : xm.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(mm, Am), this.replay.capture("game_joined", {
          ...Am,
          entry_source: dm
        }), this.replay.capture("$screen", {
          $screen_name: Am.is_custom_game ? `custom: ${Am.game_analytics_id}` : Am.game_name
        }), this.subscribeToDeaths(mm)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const mm = this.flows.stay;
        null !== mm && (this.replay.capture("game_left", {
          game_name_with_variation: mm.name,
          duration_ms: Date.now() - mm.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(mm) {
        this.unsubscribeDeaths();
        let Hm = !0;
        this.unsubscribeDeaths = nH.gameBridge.subscribe("localPlayerAliveSet", (Um => {
          const xm = Hm && !Um;
          if (Hm = Um, xm) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [Hm, Um, xm] = nH.gameBridge.lookup("localPos", null), Am = {
              x: Math.round(Hm),
              y: Math.round(Um),
              z: Math.round(xm)
            }, Dm = this.flows.stay, Bm = null === Dm ? {} : {
              death_number: ++Dm.deaths,
              seconds_since_join: Math.round((Date.now() - Dm.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Am,
              game_name_with_variation: mm,
              ...Bm
            }), this.replay.addReplayMarker(dm.q.death, Am)
          }
        }))
      }
      qN() {
        this.health.attachToRender();
        const mm = performance.now(),
          Hm = mm - this.lastTickMs,
          Um = Hm <= 5e3,
          xm = this.flows.stay;
        if (null !== xm && null !== xm.playableAtMs && !document.hidden && Um && xm.visiblePlayedMs < 6e4 && (xm.visiblePlayedMs += Hm, xm.visiblePlayedMs >= 6e4)) {
          const Hm = Math.round(mm);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: xm.name,
            ms_since_page_load: Hm,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: Hm
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Rb();
        const Am = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Am && Um && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Hm : null);
        const Dm = Am ? (0, oH.c)() : null;
        var Bm;
        (null !== Dm && this.replay.addPingSample(Dm), this.framesThisTick = 0, this.lastTickMs = mm, this.ticks++, this.ticks % 2 === 0) && (Am && (this.inputSinceActiveMarker || !0 === (null === (Bm = (0, rH.d)()) || void 0 === Bm ? void 0 : Bm.isHeld())) && this.replay.addReplayMarker(dm.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var QU = Um(43575),
      qU = Um(1493),
      cU = Um(1478),
      vU = Um(43579),
      XU = Um(43655);

    function tU(mm) {
      return mm.map((mm => {
        let {
          event: Hm
        } = mm;
        return Hm.uuid
      }))
    }

    function jU(mm) {
      return mm.length + 64
    }
    async function ZU() {
      return new Response("{}")
    }

    function CU(mm, Hm, Um, dm) {
      return vU.g.fetch(mm, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: Hm,
        signal: (0, qU.D)(3e4)
      }, Um, void 0, dm)
    }
    class nU {
      constructor(mm) {
        var Hm, Um, dm, xm;
        let Am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = mm, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Hm = Am.url) && void 0 !== Hm ? Hm : `${cU.clientSideServerUrls.indexUrl}${QU.l}`, this.post = null !== (Um = Am.post) && void 0 !== Um ? Um : CU, this.isHidden = null !== (dm = Am.isHidden) && void 0 !== dm ? dm : () => "hidden" === document.visibilityState, this.journal = null !== (xm = Am.journal) && void 0 !== xm ? xm : null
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
      add(mm) {
        var Hm;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Um = function(mm) {
            const Hm = {
              ...mm.properties
            };
            return void 0 !== mm.$set && (Hm.$set = {
              ...mm.properties.$set,
              ...mm.$set
            }), void 0 !== mm.$set_once && (Hm.$set_once = {
              ...mm.$set_once,
              ...mm.properties.$set_once
            }), void 0 !== mm.$unset && (Hm.$unset = mm.$unset), {
              uuid: mm.uuid,
              event: mm.event,
              timestampMs: mm.timestamp.getTime(),
              properties: JSON.stringify(Hm)
            }
          }(mm),
          dm = (0, vU.j)(JSON.stringify(Um));
        Um.properties.length > QU.j || Um.event.length > QU.g || jU(this.uploadToken) + dm > QU.d ? console.warn(`Session replay timeline event ${Um.event.slice(0,QU.g)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Um,
          bytes: dm,
          attempts: 0
        }), null === (Hm = this.journal) || void 0 === Hm || Hm.timelineQueued(Um), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((mm, Hm) => mm.event.timestampMs - Hm.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const mm = this.takeBatch();
          this.refusedTokens.has(mm.uploadToken) ? this.settle(mm, mm.events) : this.send(mm, this.unloading || this.isHidden())
        }
      }
      settle(mm, Hm) {
        var Um;
        mm.journalled && Hm.length > 0 && (null === (Um = this.journal) || void 0 === Um || Um.timelineSettled(tU(Hm)))
      }
      rejournal(mm, Hm) {
        if (!mm.journalled) {
          mm.journalled = !0;
          for (const {
              event: mm
            }
            of Hm) {
            var Um;
            null === (Um = this.journal) || void 0 === Um || Um.timelineQueued(mm)
          }
        }
      }
      trimToCap() {
        var mm;
        let Hm = this.retries.length + this.queue.length - 1e3;
        if (Hm <= 0) return void(this.overflowWarned = !1);
        const Um = Math.min(Hm, this.retries.length),
          dm = this.retries.splice(0, Um);
        Hm -= Um, dm.push(...this.queue.splice(0, Hm)), null === (mm = this.journal) || void 0 === mm || mm.timelineSettled(tU(dm)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const mm = this.queue.shift(),
          Hm = [mm];
        let Um = jU(mm.uploadToken) + mm.bytes;
        for (; this.queue.length > 0 && Hm.length < QU.e && this.queue[0].uploadToken === mm.uploadToken && Um + this.queue[0].bytes <= 32768;) {
          const mm = this.queue.shift();
          Hm.push(mm), Um += mm.bytes
        }
        return {
          uploadToken: mm.uploadToken,
          events: Hm,
          journalled: !0
        }
      }
      async send(mm, Hm) {
        const Um = await this.sendOnce(mm, Hm ? Hm => {
          Hm ? (this.settle(mm, mm.events), mm.journalled = !1) : this.rejournal(mm, mm.events)
        } : void 0);
        if ("refused" === Um && this.refusedTokens.add(mm.uploadToken), "retryLater" !== Um) return void this.settle(mm, mm.events);
        const dm = [],
          xm = [];
        for (const Am of mm.events)(++Am.attempts < 3 ? dm : xm).push(Am);
        xm.length > 0 && (this.settle(mm, xm), console.error(`Session replay timeline: dropped ${xm.length} events after 3 attempts.`)), this.rejournal(mm, dm), this.retries.push(...dm), this.trimToCap()
      }
      async sendOnce(mm, Hm) {
        const Um = {
            uploadToken: mm.uploadToken,
            sentAtMs: Date.now(),
            events: mm.events.map((mm => mm.event))
          },
          dm = JSON.stringify(Um);
        let xm, Am;
        try {
          xm = await this.post(this.url, dm, (0, vU.j)(dm), Hm), Am = await (0, XU.e)(xm)
        } catch (Dm) {
          return console.warn("Session replay timeline upload failed.", Dm), "retryLater"
        }
        return "dropped" === Am.outcome ? console.error(`Session replay timeline upload failed with ${xm.status}; dropped ${mm.events.length} events.`) : "refused" === Am.outcome && console.warn(`Session replay timeline refused: ${Am.reason}; dropping this recording's events.`), Am.outcome
      }
    }
    var oU = Um(43554),
      zU = Um(7927),
      JU = Um(1607);
    class uU {
      constructor(mm) {
        var Hm;
        this.tags = new cH, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Dm(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Um
        } = mm;
        this.onDomBatch = mm.onDomBatch;
        const Bm = null !== mm.onDomBatch;
        Bm && this.patchRecorder(), this.timeline = new nU(Um.uploadToken, mm.dryRun ? {
            post: ZU
          } : {
            journal: mm.timelineJournal
          }), this.timeline.start(),
          function(mm) {
            const Hm = {
                supportedCompression: [xm.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Um = window;
            Um._POSTHOG_REMOTE_CONFIG = {
              ...Um._POSTHOG_REMOTE_CONFIG,
              [mm]: {
                config: Hm
              }
            }
          }(mm.posthog.projectApiKey), xm.h.init(mm.posthog.projectApiKey, ym({
            apiHost: mm.posthog.apiHost,
            recordingId: Um.recordingId,
            recordDom: Bm,
            ownOrigins: [window.location.origin, new URL(cU.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Um.anonymised,
            showsChat: (0, dm.H)(Um),
            showsInputs: (0, dm.I)(Um),
            allowAutomatedBrowsers: (0, zU.d)((0, zU.h)(), !1),
            onTimelineEvent: mm => {
              this.timeline.add(mm), "$pageview" === mm.event && mm.properties.$current_url && this.addReplayMarker("$pageview", {
                href: mm.properties.$current_url
              })
            },
            onDomBatch: mm => {
              this.takeDomBatch(mm)
            }
          })), Bm && xm.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Um.recordingId, xm.h.onSessionId((mm => {
            mm !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${mm} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(mm, Hm) {
            const {
              recording: Um
            } = mm, dm = {
              ...Um.tags,
              site_used: kH.siteUsed,
              subsite_used: null !== kH.subsiteUsed && void 0 !== kH.subsiteUsed ? kH.subsiteUsed : "",
              is_iframed: kH.isIframed,
              entry_path: location.pathname,
              ...RH(),
              ...IH(Um, Hm),
              client_build: aH.d
            };
            xm.h.register(dm), null !== mm.videoStatus && xm.h.register({
              replay_video_status: mm.videoStatus
            }), xm.h.setPersonProperties(dm, {
              ...NH("initial_", dm),
              ...lH(Um)
            })
          }(mm, Bm), new bH(this).start(),
          function(mm) {
            if (mm) return;
            const Hm = mm => {
                xm.h.register({
                  replay_visit_key: (0, pH.f)(mm)
                })
              },
              Um = (0, sH.t)();
            null !== Um && Hm(Um), (0, sH.p)(Hm)
          }(Um.anonymised), this.fpsMonitor = new Am.b({
            onEpisodeStarted: mm => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(mm)
              }), zH.l.Oh("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: mm => {
              this.capture("low_fps_episode", {
                duration_ms: mm.durationMs,
                min_fps: mm.minFps,
                avg_fps: mm.avgFps
              }), zH.l.Oh("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new QH({
            dashboardHost: null !== (Hm = mm.posthog.dashboardHost) && void 0 !== Hm ? Hm : mm.posthog.apiHost,
            recordingId: Um.recordingId,
            getSessionId: () => xm.h.get_session_id(),
            domRecorded: Bm,
            captureError: (mm, Hm) => {
              this.captureClientError("logged", mm, Hm)
            }
          }), (0, JU.annotateLoggedErrors)(((mm, Hm) => this.errorLogLink.annotate(mm, Hm))), new KU(this).start()
      }
      capture(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        xm.h.capture(mm, Hm)
      }
      captureAt(mm, Hm, Um) {
        xm.h.capture(mm, Hm, {
          timestamp: new Date(Um)
        })
      }
      captureOnExit(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        xm.h.capture(mm, Hm, {
          timestamp: new Date(Um)
        })
      }
      captureClientError(mm, Hm, Um) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: mm,
          message: sm(Hm).slice(0, 300),
          source: null,
          error_name: null,
          ...Um
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const mm = performance.now() + 1500,
          Hm = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= mm) && clearInterval(Hm)
          }), 100)
      }
      setVideoStatus(mm, Hm) {
        xm.h.register({
          replay_video_status: mm
        });
        const Um = "stopped_cellular" === mm ? "cellular" : "stopped_error" === mm ? "error" : null;
        null !== Um ? (this.capture("replay_video_stopped", {
          reason: Um,
          detail: null === Hm ? null : sm(Hm).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Um
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(mm, Hm) {
        this.heldMarkers.add(dm.q.videoPaused, {
          paused: mm,
          grabMs: Math.round(10 * Hm) / 10
        })
      }
      stopDomRecording() {
        xm.h.stopSessionRecording(), xm.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), xm.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(mm) {
        null !== this.onDomBatch ? this.onDomBatch(mm) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var mm;
        return !(null === (mm = xm.h.sessionRecording) || void 0 === mm || !mm.started) && (Em().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const mm = Em().rrwebPlugins,
            Hm = mm.getRecordConsolePlugin;
          mm.getRecordConsolePlugin = () => Hm({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const mm = Em().rrweb.record,
          Hm = mm.takeFullSnapshot;
        mm.takeFullSnapshot = mm => {
          Hm(mm), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(dm.q.clock, {
          epochMs: (0, oU.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(mm, Hm) {
        this.clockMarked && mm % Hm !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(mm) {
        var Hm, Um;
        let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || xm.h.sessionRecordingStarted()) && null !== (Hm = null === (Um = xm.h.sessionRecording) || void 0 === Um ? void 0 : Um.tryAddCustomEvent(mm, dm)) && void 0 !== Hm && Hm
      }
      gameJoined(mm, Hm) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(Hm), xm.h.register(Hm), this.firstGameJoined || (this.firstGameJoined = !0, xm.h.setPersonProperties(void 0, {
          first_game_ever: Hm.game_name,
          first_game_ever_with_variation: Hm.game_name_with_variation,
          first_game_ever_analytics_id: Hm.game_analytics_id
        })), this.tags.gameJoined(mm, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(mm) {
        this.tags.setFlag(mm) && this.updateTags()
      }
      addHitch(mm) {
        this.tags.addHitch(mm) && this.updateTags()
      }
      setSessionProperties(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        xm.h.register(mm), Hm && xm.h.setPersonProperties(mm)
      }
      addPingSample(mm) {
        this.tags.addPingSample(mm) && this.updateTags()
      }
      addFpsSample(mm) {
        this.fpsMonitor.addSample(mm, Date.now());
        const Hm = this.fpsMonitor.getTags();
        null !== Hm && (this.tags.setFpsTags(Hm), this.updateTags())
      }
      addUnboundKeyPresses(mm) {
        this.tags.addUnboundKeyPresses(mm), this.updateTags()
      }
      setPointerDevice(mm) {
        this.tags.setPointerDevice(mm) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const mm = this.tags.toProperties(),
          Hm = JSON.stringify(mm);
        Hm !== this.lastTagsJson && (this.lastTagsJson = Hm, xm.h.register(mm), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, xm.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const mm of this.gameContextKeys) xm.h.unregister(mm);
        this.gameContextKeys = []
      }
    }
  },
  43554: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    const dm = 20;
    let xm = Date.now() - performance.now();

    function Am() {
      const mm = performance.now(),
        Hm = Date.now();
      return Math.abs(Hm - (mm + xm)) > dm && (xm = Hm - mm), mm + xm
    }
  },
  43579: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      g: () => Dm,
      j: () => Am
    });
    var dm = Um(2263);
    const xm = 32768;

    function Am(mm) {
      return (new TextEncoder).encode(mm).byteLength
    }
    const Dm = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(mm, Hm, Um, xm, Am) {
        if (this.inFlightBytes + Um > 49152) return await fetch(mm, Hm);
        this.inFlightBytes += Um, this.countLabel(xm, 1), null === Am || void 0 === Am || Am(!0);
        const Dm = () => {
          this.inFlightBytes -= Um, this.countLabel(xm, -1)
        };
        let Bm;
        try {
          Bm = await fetch(mm, {
            ...Hm,
            keepalive: !0
          })
        } catch (Lm) {
          var Pm;
          if (Dm(), null !== (Pm = Hm.signal) && void 0 !== Pm && Pm.aborted || (0, dm.d)()) throw Lm;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Lm), null === Am || void 0 === Am || Am(!1), await fetch(mm, Hm)
        }
        return Dm(), Bm
      }
      isInFlight(mm) {
        var Hm;
        return (null !== (Hm = this.inFlightLabels.get(mm)) && void 0 !== Hm ? Hm : 0) > 0
      }
      sendBeacon(mm, Hm) {
        const Um = Am(Hm);
        return !(this.inFlightBytes + Um > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([Hm], {
          type: "text/plain"
        })), Um)
      }
      sendUploadBeacon(mm, Hm, Um) {
        return !(this.inFlightBytes + Um > 40960) && this.beaconSent(navigator.sendBeacon(mm, Hm), Um)
      }
      countLabel(mm, Hm) {
        var Um;
        void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Um = this.inFlightLabels.get(mm)) && void 0 !== Um ? Um : 0) + Hm)
      }
      beaconSent(mm, Hm) {
        return mm && (this.inFlightBytes += Hm, setTimeout((() => {
          this.inFlightBytes -= Hm
        }), 1e4)), mm
      }
    }
  },
  43655: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      e: () => Bm,
      g: () => Dm
    });
    var dm = Um(43579),
      xm = Um(1493);
    const Am = 3e4;

    function Dm(mm, Hm, Um, xm) {
      const Am = (0, dm.j)(JSON.stringify({
          uploadToken: mm,
          sentAtMs: xm,
          events: []
        })),
        Dm = [];
      let Bm = [],
        Pm = Am;
      for (const Lm of Hm) {
        const Hm = (0, dm.j)(JSON.stringify(Lm)) + 1;
        Bm.length > 0 && (Bm.length >= Um.maxEvents || Pm + Hm > Um.maxBodyBytes) && (Dm.push({
          uploadToken: mm,
          sentAtMs: xm,
          events: Bm
        }), Bm = [], Pm = Am), Bm.push(Lm), Pm += Hm
      }
      return Bm.length > 0 && Dm.push({
        uploadToken: mm,
        sentAtMs: xm,
        events: Bm
      }), Dm
    }
    async function Bm(mm) {
      if (!mm.ok) return {
        outcome: 408 === mm.status || 429 === mm.status || mm.status >= 500 ? "retryLater" : "dropped"
      };
      const Hm = await mm.json();
      return "rejected" in Hm ? {
        outcome: Hm.retryable ? "retryLater" : "refused",
        reason: Hm.reason
      } : {
        outcome: "sent"
      }
    }
    async function Pm(mm, Hm, Um) {
      const dm = (0, xm.D)(Am);
      try {
        const Am = await fetch(mm, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Hm),
            signal: void 0 === Um ? dm : (0, xm.p)([dm, Um])
          }),
          {
            outcome: Dm,
            reason: Pm
          } = await Bm(Am);
        return "refused" === Dm || "dropped" === Dm ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Pm&&void 0!==Pm?Pm:Am.status}`), Dm) : "sent" === Dm ? "uploaded" : "retryLater"
      } catch (Dm) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Dm), "retryLater"
      }
    }
  },
  14249: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    let dm = null;

    function xm() {
      return dm ??= (async () => {
        try {
          const mm = navigator.userAgentData;
          return void 0 === mm ? "none (the browser has none)" : await mm.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (mm) {
          return `failed (${String(mm)})`
        }
      })(), dm
    }
  },
  43575: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      e: () => Am,
      g: () => Dm,
      j: () => Bm,
      l: () => dm
    });
    const dm = "/index/replay/timeline",
      xm = 102400,
      Am = 100,
      Dm = 64,
      Bm = 32768
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);