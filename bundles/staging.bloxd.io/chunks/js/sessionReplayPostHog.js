export const id = 72;
export const ids = [72];
export const modules = {
  14150: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      c: () => ym,
      d: () => gm,
      f: () => nm,
      h: () => Ym
    });
    var am = Qm(1048);
    const Xm = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Om = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function nm(mm) {
      if ("ios" === mm.os) return function(mm) {
        if (null !== mm.appIosVersion) return {
          version: mm.appIosVersion,
          source: "ios_app"
        };
        const xm = (0, am.f)(mm.userAgent);
        if (null !== xm) return {
          version: xm,
          source: "in_app_browser"
        };
        const {
          browser: Qm,
          os: Xm
        } = mm.agent;
        if ("Safari" === Qm.name && Qm.version) return {
          version: Qm.version,
          source: "safari"
        };
        const Om = Xm.version;
        if ("iOS" !== Xm.name || !Om) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [nm, gm = 0] = Om.split(".").map(Number);
        return nm < 18 || 18 === nm && gm < 6 ? {
          version: Om,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Om}, frozen from iOS 26`
        }
      }(mm);
      const xm = mm.hintsPlatformVersion;
      if (xm) return {
        version: xm,
        source: "client_hints"
      };
      const Qm = mm.agent.os.version;
      return Qm ? {
        version: Qm,
        source: Xm.has(Qm) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function gm(mm) {
      const xm = nm(mm);
      if ("none" === xm.source) return xm.why ? `? (${xm.why})` : "?";
      const Qm = "client_hints" === xm.source && "windows" === mm.os ? `${Ym(xm.version)}, ` : "";
      return `${xm.version} (${Qm}${Om[xm.source]})`
    }

    function Ym(mm) {
      const xm = parseInt(mm, 10);
      return xm >= 13 ? "Windows 11" : xm >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function cm(mm) {
      var xm;
      return (null !== (xm = mm.fullVersionList) && void 0 !== xm ? xm : []).filter((mm => {
        let {
          brand: xm
        } = mm;
        return !/not.a.brand/i.test(xm)
      }))
    }

    function Km(mm) {
      var xm;
      const Qm = cm(mm),
        am = null !== (xm = Qm.find((mm => {
          let {
            brand: xm
          } = mm;
          return "Chromium" !== xm
        }))) && void 0 !== xm ? xm : Qm[0];
      return null !== am && void 0 !== am ? am : null
    }

    function ym(mm) {
      const xm = cm(mm).map((mm => {
        let {
          brand: xm,
          version: Qm
        } = mm;
        return `${xm} ${Qm}`
      }));
      return `${mm.platform} ${mm.platformVersion||"?"}, ${xm.join(", ")||"?"}, ${mm.architecture||"?"} ${mm.bitness||"?"}-bit, model ${mm.model||"?"}, mobile ${mm.mobile}`
    }
  },
  43298: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      ReplayPostHog: () => wQ
    });
    var am = Qm(6388),
      Xm = Qm(43304),
      Om = Qm(43283);
    class nm {
      constructor(mm) {
        this.replay = mm, this.unsent = []
      }
      add(mm, xm) {
        this.unsent.push({
          tag: mm,
          payload: xm
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const gm = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Ym = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      cm = "redacted",
      Km = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      ym = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      em = /\/play\//i,
      Fm = /lobby|party/i;

    function bm(mm) {
      try {
        return decodeURIComponent(mm)
      } catch {
        return null
      }
    }

    function Vm(mm) {
      const xm = mm.includes("%") ? bm(mm) : null;
      if (null === xm || xm === mm) return mm;
      let Qm = Dm(`?${xm}`).slice(1);
      return Qm === xm && (Qm = Vm(xm)), Qm === xm ? mm : encodeURIComponent(Qm)
    }

    function Dm(mm) {
      return mm.includes("=") || em.test(mm) ? mm.replace(Km, ((mm, xm, Qm, am) => {
        var Xm;
        const Om = (null !== (Xm = bm(Qm)) && void 0 !== Xm ? Xm : Qm).toLowerCase();
        if (gm.has(Om)) return `${xm}${Qm}=${cm}`;
        if (Ym.has(Om) && "" !== am) return `${xm}${Qm}=<masked>`;
        const nm = Vm(am);
        return nm === am ? mm : `${xm}${Qm}=${nm}`
      })).replace(ym, `$1${cm}`) : mm
    }
    const um = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Pm(mm, xm) {
      return um.has(mm.toLowerCase()) ? Dm(xm) : xm
    }

    function tm(mm) {
      return Fm.test(mm) ? cm : Dm(mm)
    }

    function Jm(mm) {
      if (mm)
        for (const [xm, Qm] of Object.entries(mm)) "string" === typeof Qm && (mm[xm] = Dm(Qm))
    }

    function Am(mm) {
      var xm;
      Array.isArray(mm.payload) && (mm.payload = (xm = mm.payload).some((mm => "string" === typeof mm && Fm.test(mm))) ? [JSON.stringify(cm)] : xm.map((mm => "string" === typeof mm ? Dm(mm) : mm))), Array.isArray(mm.trace) && (mm.trace = mm.trace.map((mm => "string" === typeof mm ? Dm(mm) : mm)))
    }

    function Zm(mm) {
      if (null === mm) return null;
      const xm = mm.properties.$snapshot_data;
      return Jm(mm.properties), Jm(mm.properties.$set), Jm(mm.properties.$set_once), Jm(mm.$set), Jm(mm.$set_once),
        function(mm) {
          if (Array.isArray(mm))
            for (const xm of mm) {
              const mm = null === xm || void 0 === xm ? void 0 : xm.data;
              if (!mm || "object" !== typeof mm) continue;
              "string" === typeof mm.href && (mm.href = Dm(mm.href));
              const Qm = mm.payload;
              Qm && "object" === typeof Qm && (xm.type === am.d.Plugin && "string" === typeof mm.plugin && mm.plugin.includes("console") ? Am(Qm) : Jm(Qm))
            }
        }(xm), mm
    }
    const km = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      om = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Sm = new Set(["data-pad-key", "data-pad-repeat"]),
      Tm = new Set(["href", "src", "srcset", "xlink:href"]),
      rm = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      dm = "img, picture, video";

    function sm(mm, xm, Qm) {
      const am = mm.toLowerCase();
      return "style" === am ? xm.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Tm.has(am) && "A" !== Qm.tagName ? Pm(mm, xm) : km.has(am) || om.has(am) || am.startsWith("data-pad-") && !Sm.has(am) ? xm : xm.replace(/\S/g, "*")
    }

    function Gm(mm) {
      if (!/^(https?:\/\/|\/)/i.test(mm)) return mm;
      let xm;
      try {
        xm = new URL(mm, "https://bloxd.invalid")
      } catch {
        return mm
      }
      const [Qm = "", ...am] = xm.pathname.split("/").slice(1), Xm = `/${Qm}${am.some((mm=>""!==mm))?"/*":""}`;
      return mm.startsWith("/") ? Xm : `${xm.origin}${Xm}`
    }

    function fm(mm) {
      if (mm)
        for (const [xm, Qm] of Object.entries(mm)) rm.has(xm) ? delete mm[xm] : "string" === typeof Qm && (mm[xm] = Gm(Qm))
    }

    function hm(mm) {
      ! function(mm) {
        if (Array.isArray(mm))
          for (const xm of mm) {
            const mm = null === xm || void 0 === xm ? void 0 : xm.data;
            mm && "object" === typeof mm && ("string" === typeof mm.href && (mm.href = Gm(mm.href)), mm.payload && "object" === typeof mm.payload && fm(mm.payload))
          }
      }(mm.properties.$snapshot_data), fm(mm.properties), "$screen" === mm.event && String(mm.properties.$screen_name).startsWith("custom: ") && (mm.properties.$screen_name = `custom: ${String(mm.properties.game_analytics_id)}`), fm(mm.properties.$set), fm(mm.properties.$set_once), fm(mm.$set), fm(mm.$set_once)
    }
    const Um = am.i.map((mm => `.${mm}`)).join(", "),
      Nm = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      wm = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      Im = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", Um, Nm].join(", ");

    function Em(mm, xm) {
      try {
        if (xm && null === xm.closest(Im)) return mm
      } catch {}
      return "*".repeat(mm.length)
    }

    function Bm(mm, xm, Qm) {
      if (wm.has(mm.toLowerCase())) try {
        if (!Qm || null !== Qm.closest(Nm)) return "*".repeat(xm.length)
      } catch {
        return "*".repeat(xm.length)
      }
      return Pm(mm, xm)
    }
    const pm = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function lm(mm, xm) {
      return null !== xm && void 0 !== xm && xm.closest(Um) && !xm.closest(Nm) ? mm : mm.replace(/\S/g, "*")
    }

    function Mm(mm) {
      const xm = function(mm) {
        return mm.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...pm, dm].join(", "),
            maskTextSelector: "*",
            maskTextFn: mm.showsChat ? lm : null,
            maskAttributeFn: sm,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...pm, (xm = mm.ownOrigins, `img[src^="http"]${xm.map((mm=>`:not([src^="${mm}/"])`)).join("")}`)].join(", "),
            maskTextSelector: mm.showsChat ? Nm : `${Nm}, ${Um}`,
            maskAttributeFn: Bm,
            maskInputFn: mm.showsInputs ? Em : null
          }
        };
        var xm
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
        custom_personal_data_properties: [...Ym],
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
        enable_recording_console_log: xm.enable_recording_console_log,
        before_send: xm => {
          const Qm = Zm(xm);
          return null === Qm || (mm.anonymised && hm(Qm), "$snapshot" === Qm.event ? function(mm, xm) {
            const {
              $snapshot_data: Qm,
              $window_id: am
            } = mm.properties;
            try {
              xm({
                windowId: am,
                events: Qm
              })
            } catch (Xm) {
              console.error("Session replay couldn't take a page recording batch.", Xm)
            }
          }(Qm, mm.onDomBatch) : mm.onTimelineEvent(Qm)), null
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
          ...xm.session_recording
        }
      }
    }

    function im() {
      return window.__PosthogExtensions__
    }
    var Wm = Qm(6446),
      jm = Qm(7504),
      qm = Qm(7520),
      zm = Qm(936),
      Lm = Qm(941),
      Cm = Qm(6434),
      Rm = Qm(2345),
      Hm = Qm(14150),
      mx = Qm(14148),
      xx = Qm(89),
      Qx = Qm(950),
      ax = Qm(1055),
      Xx = Qm(954),
      Ox = Qm(7528);
    const nx = /^\d{1,10}$/,
      gx = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Yx(mm) {
      return Object.fromEntries(mm.filter((mm => null !== mm[1] && "" !== mm[1])))
    }

    function vx() {
      var mm;
      const xm = (0, Qx.c)();
      return Yx([
        ["device_pixel_ratio", Math.round(100 * (0, Xx.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (mm = ["rec2020", "p3"].find((mm => matchMedia(`(color-gamut: ${mm})`).matches))) && void 0 !== mm ? mm : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, xx.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === xm ? null : xm]
      ])
    }

    function cx() {
      const mm = (0, xx.getGpuVendor)();
      return Yx([
        ["gpu_vendor", mm],
        ["gpu_family", (0, Lm.y)()],
        ["gpu_class", (0, zm.u)(mm)],
        ["gpu_model", (0, Lm.C)()]
      ])
    }

    function Kx(mm) {
      return void 0 !== mm && gx.test(mm) ? mm : null
    }
    class yx {
      constructor(mm) {
        this.replay = mm, this.refreshHz = null
      }
      start() {
        Promise.all([(0, mx.d)(), (0, Ox.p)()]).then((mm => {
          let [xm] = mm;
          this.tag(function(mm) {
            var xm, Qm;
            const am = (0, xx.getOperatingSystem)(),
              Xm = Kx(null === mm || void 0 === mm ? void 0 : mm.platformVersion),
              Om = null === mm ? null : (0, Hm.b)(mm),
              nm = Kx(null === Om || void 0 === Om ? void 0 : Om.version),
              gm = (0, Hm.f)({
                os: am,
                userAgent: navigator.userAgent,
                agent: (0, xx.getUserAgentDetails)(),
                appIosVersion: ax.n,
                hintsPlatformVersion: null !== Xm && void 0 !== Xm ? Xm : void 0
              }),
              Ym = "none" === gm.source || "frozen_user_agent" === gm.source ? null : gm;
            return Yx([
              ["android_model", (0, Ox.e)()],
              ["cpu_architecture", (0, Ox.k)()],
              ["os_bitness", "32" === (null === mm || void 0 === mm ? void 0 : mm.bitness) || "64" === (null === mm || void 0 === mm ? void 0 : mm.bitness) ? mm.bitness : null],
              ["browser_full_version", null !== Om && null !== nm ? `${Om.brand.slice(0,40)} ${nm}` : null],
              ["real_os_version", null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.version) && void 0 !== xm ? xm : null],
              ["real_os_version_source", null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.source) && void 0 !== Qm ? Qm : null],
              ["windows_release", "windows" === am && null !== Xm ? (0, Hm.h)(Xm) : null]
            ])
          }("string" === typeof xm ? null : xm))
        })), Rm.appBridge.ready.then((() => {
          this.tag(function() {
            var mm, xm;
            const Qm = null !== (mm = null === (xm = Rm.appBridge.appHello) || void 0 === xm ? void 0 : xm.build) && void 0 !== mm ? mm : "";
            return Yx([
              ["app_version", (0, jm.d)()],
              ["app_build", nx.test(Qm) ? Qm : null]
            ])
          }())
        })), (0, Cm.r)((mm => {
          this.onAnalyticsUpdate(mm)
        }))
      }
      onAnalyticsUpdate(mm) {
        const xm = (0, Wm.j)(mm, "vv");
        if (void 0 === xm) return;
        const Qm = Math.round(xm);
        Qm !== this.refreshHz && (this.refreshHz = Qm, this.tag(Yx([
          ["refresh_hz", Qm],
          ["refresh_hz_band", (0, qm.j)(Qm)]
        ])))
      }
      tag(mm) {
        Object.keys(mm).length > 0 && this.replay.setSessionProperties(mm)
      }
    }
    var ex = Qm(451),
      Fx = Qm(822);

    function bx() {
      var mm;
      const xm = navigator,
        Qm = new Date;
      return {
        local_hour: Qm.getHours(),
        local_weekday: Qm.getDay(),
        ...xm.hardwareConcurrency ? {
          cpu_cores: xm.hardwareConcurrency
        } : {},
        ...xm.deviceMemory ? {
          device_memory_gb: xm.deviceMemory
        } : {},
        ...null !== (mm = xm.connection) && void 0 !== mm && mm.effectiveType ? {
          network_type: xm.connection.effectiveType
        } : {},
        ...vx()
      }
    }

    function Vx(mm) {
      var xm;
      const Qm = mm.tags;
      return {
        panel_entry_reason: null !== (xm = Qm.recording_reason) && void 0 !== xm ? xm : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Qm.sample_rate ? {} : {
          panel_entry_sample_rate: Qm.sample_rate
        }
      }
    }

    function Dx(mm, xm) {
      return {
        recording_id: mm.recordingId,
        recording_scopes: mm.scopes.join(","),
        dom_recorded: xm
      }
    }

    function ux(mm, xm) {
      const Qm = {};
      for (const [am, Xm] of Object.entries(xm)) Qm[`${mm}${am}`] = Xm;
      return Qm
    }
    var Px = Qm(1189),
      tx = Qm(7963);
    class Jx {
      constructor(mm) {
        this.options = mm, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(mm, xm) {
        this.evictExpired(mm, xm);
        let Qm = this.buckets.get(mm);
        var am, Xm;
        (void 0 === Qm || xm - Qm.startMs >= this.options.windowMs) && (Qm = {
          startMs: xm,
          count: 0,
          suppressed: null !== (am = null === (Xm = Qm) || void 0 === Xm ? void 0 : Xm.suppressed) && void 0 !== am ? am : 0
        }, this.buckets.set(mm, Qm));
        if (Qm.count >= this.options.maxPerWindow) return Qm.suppressed++, null;
        Qm.count++;
        const Om = Qm.suppressed;
        return Qm.suppressed = 0, Om
      }
      evictExpired(mm, xm) {
        if (!(xm - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = xm;
          for (const [Qm, am] of this.buckets) {
            const Xm = (xm - am.startMs) / this.options.windowMs;
            Qm !== mm && Xm >= (0 === am.suppressed ? 1 : 10) && this.buckets.delete(Qm)
          }
        }
      }
    }

    function Ax(mm, xm, Qm) {
      const am = new URL(mm);
      return am.pathname = `${am.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(xm)}`, am.searchParams.set("timestamp", String(Math.round(Qm - 5e3))), am.toString()
    }
    class Zx {
      constructor(mm) {
        this.options = mm, this.throttle = new Jx({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(mm, xm) {
        const Qm = Date.now(),
          am = this.throttle.allow("logged", Qm);
        var Xm;
        null !== am && this.options.captureError(mm.message || mm.name, {
          error_name: mm.name || null,
          error_fingerprint: null !== (Xm = xm.fingerprint) && void 0 !== Xm ? Xm : null,
          suppressed_since_last: am
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Ax(this.options.dashboardHost, this.options.getSessionId(), Qm)
          } : {}
        }
      }
    }

    function kx(mm) {
      return mm < 50 ? "<50" : mm < 100 ? "50-100" : mm < 200 ? "100-200" : mm < 400 ? "200-400" : "400+"
    }
    class ox {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(mm, xm) {
        this.gamesJoined.includes(mm) || this.gamesJoined.push(mm), null === this.firstGame && (this.firstGame = {
          joinedAtMs: xm,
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
        const xm = this.pingTags();
        this.pingSumMs += mm, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, mm);
        const Qm = this.pingTags();
        return (null === xm || void 0 === xm ? void 0 : xm.ping_avg_bucket) !== (null === Qm || void 0 === Qm ? void 0 : Qm.ping_avg_bucket) || (null === xm || void 0 === xm ? void 0 : xm.ping_max_bucket) !== (null === Qm || void 0 === Qm ? void 0 : Qm.ping_max_bucket)
      }
      addUnboundKeyPresses(mm) {
        for (const [Qm, am] of mm) {
          var xm;
          this.unboundKeyPresses.set(Qm, (null !== (xm = this.unboundKeyPresses.get(Qm)) && void 0 !== xm ? xm : 0) + am)
        }
      }
      setPointerDevice(mm) {
        const xm = mm !== this.pointerDevice;
        return this.pointerDevice = mm, xm
      }
      toProperties() {
        var mm;
        let xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (mm = this.gamesJoined[0]) && void 0 !== mm ? mm : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(xm),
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
          xm = "",
          Qm = 0;
        for (const [am, Xm] of this.unboundKeyPresses) mm += Xm, (Xm > Qm || Xm === Qm && am < xm) && (xm = am, Qm = Xm);
        return {
          unbound_key_presses: mm,
          top_unbound_key: xm
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: kx(this.pingSumMs / this.pingSamples),
          ping_max_bucket: kx(this.maxPingMs)
        }
      }
      isQuickQuit(mm) {
        var xm;
        if (null === this.firstGame) return !1;
        const Qm = null !== (xm = this.firstGame.leftAtMs) && void 0 !== xm ? xm : mm;
        return null !== Qm && Qm - this.firstGame.joinedAtMs < am.s
      }
    }
    var Sx = Qm(715),
      Tx = Qm(463),
      rx = Qm(135),
      dx = Qm(1319),
      sx = Qm(127),
      Gx = Qm(16),
      fx = Qm(2695),
      hx = Qm(1753),
      Ux = Qm(23),
      Nx = Qm(1747),
      wx = Qm(1588),
      Ix = Qm(1999),
      Ex = Qm(3161),
      Bx = Qm(2162),
      px = Qm(43262),
      lx = Qm(43254),
      Mx = Qm(1670);
    class ix {
      constructor(mm, xm, Qm) {
        this.replay = mm, this.quitContext = xm, this.flows = Qm, this.errorThrottle = new Jx({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Jx({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (mm => {
            const xm = mm.error;
            this.captureError("error", mm.message, mm.filename ? `${mm.filename}:${mm.lineno}:${mm.colno}` : null, xm instanceof Error ? xm.name : null, (0, lx.b)(mm))
          })), window.addEventListener("unhandledrejection", (mm => {
            const xm = mm.reason;
            this.captureError("unhandled_rejection", xm instanceof Error ? xm.message : String(xm), null, xm instanceof Error ? xm.name : null, (0, lx.b)(mm))
          })), Ux.k.subscribe("unrecoverableError", (mm => {
            this.captureError("unrecoverable", mm, null, null, !0)
          })),
          function(mm) {
            var xm, Qm;
            if ("undefined" === typeof PerformanceObserver || null === (xm = null === (Qm = PerformanceObserver.supportedEntryTypes) || void 0 === Qm ? void 0 : Qm.includes("long-animation-frame")) || void 0 === xm || !xm) return;
            let am = null;
            new PerformanceObserver((xm => {
              for (const Om of xm.getEntries()) {
                var Qm, Xm;
                const xm = Om,
                  nm = !(null !== am && xm.startTime - am.endMs < 50) || xm.duration >= 3 * (null !== (Qm = null === (Xm = am) || void 0 === Xm ? void 0 : Xm.durationMs) && void 0 !== Qm ? Qm : 0);
                am = {
                  endMs: xm.startTime + xm.duration,
                  durationMs: xm.duration
                }, !document.hidden && xm.duration >= 100 && nm && mm({
                  frameMs: xm.duration,
                  mainThreadMs: (0, Mx.l)(xm)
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
        const xm = (0, wx.vb)().gameRender();
        if (null === xm) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", xm.renderer]
          ]),
          ...cx()
        });
        const Qm = null !== (mm = xm.contextEvents) && void 0 !== mm ? mm : xm.canvas;
        Qm.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Qm.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(mm, xm, Qm, Xm, Om) {
        const nm = tm(xm).slice(0, 300);
        Om && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const gm = this.errorThrottle.allow(`${mm}:${nm}`, Date.now());
        null !== gm && (this.replay.captureClientError(mm, nm, {
          source: Qm,
          error_name: Xm,
          suppressed_since_last: gm
        }), this.replay.addReplayMarker(am.r.error, {
          kind: mm,
          message: nm
        }))
      }
      onFrameHitch(mm) {
        let {
          frameMs: xm,
          mainThreadMs: Qm
        } = mm;
        const am = this.flows.stay;
        if (null === am || null === am.playableAtMs || performance.now() - am.playableAtMs < 2e3) return;
        (0, Bx.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(xm));
        const Xm = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Xm && this.replay.capture("frame_hitch", {
          yv: Math.round(xm),
          main_thread_ms: Math.round(Qm),
          game_name_with_variation: am.name,
          suppressed_since_last: Xm
        })
      }
    }
    var Wx = Qm(10295),
      jx = Qm(454),
      qx = Qm(1361);
    class zx {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = mm, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === xm ? 1 / 0 : mm.indexOf(xm)
      }
      reach(mm) {
        const xm = this.steps.indexOf(mm);
        if (xm > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, xm), null;
        const Qm = xm === this.gateIndex ? Math.max(xm, this.heldIndex) : xm;
        return Qm <= this.furthestIndex ? null : (this.furthestIndex = Qm, Qm)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Lx = {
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
    class Cx {
      constructor(mm) {
        this.threshold = mm, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(mm) {
        const {
          count: xm,
          windowMs: Qm
        } = this.threshold;
        if (!this.armed && mm - this.lastAtMs >= Qm && (this.armed = !0), this.lastAtMs = mm, !this.armed) return !1;
        for (this.times.push(mm); this.times.length > 0 && mm - this.times[0] >= Qm;) this.times.shift();
        return !(this.times.length < xm) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Rx {
      constructor(mm) {
        this.onSignal = mm, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [xm, Qm] of Object.entries(Lx)) this.bursts.set(xm, new Cx(Qm))
      }
      note(mm, xm) {
        if (this.bursts.get(mm).note(xm)) {
          const {
            count: xm,
            windowMs: Qm
          } = Lx[mm];
          this.signal(mm, xm, Qm)
        }
      }
      checkIdle(mm) {
        let {
          nowMs: xm,
          lastInputAtMs: Qm,
          pointerLocked: am,
          playable: Xm,
          visible: Om
        } = mm;
        xm - (null !== Qm && void 0 !== Qm ? Qm : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && am && Xm && Om && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const xm = mm && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (mm ? 1 : 0),
          frustration_signals: xm.join(",")
        }
      }
      signal(mm, xm, Qm) {
        this.signalCount++, this.seen.includes(mm) || this.seen.push(mm), this.onSignal(mm, xm, Qm)
      }
    }
    const Hx = Wx.g.indexOf("first_input"),
      mQ = Wx.g.indexOf("first_move"),
      xQ = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class QQ {
      constructor(mm, xm, Qm) {
        this.replay = mm, this.quitContext = xm, this.deps = Qm, this.ladder = new zx(Wx.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Jx({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new nm(mm), this.frustration = new Rx(((mm, xm, Qm) => {
          this.onFrustration(mm, xm, Qm)
        })), xm.setFlowProperties((mm => this.quitProperties(mm)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var mm;
        this.reachStep("page_loaded"), Ux.k.subscribe("sessionReplayStayOpened", (mm => {
          this.resendStay(mm)
        })), Ux.k.subscribe("pointerLockUpdate", (mm => {
          this.pointerLockChanged(mm)
        })), Ux.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Ux.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Ux.k.subscribe("controlsTutorialShown", (mm => {
          this.controlsTutorialShown(mm)
        })), Ux.k.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), Ux.k.subscribe("appManagerUpdated|menuStack", (mm => {
          this.menuStackChanged(mm)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (mm = (0, px.b)()) || void 0 === mm || mm.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(mm, xm, Qm) {
        const am = Qm && xm === this.lastGameName;
        this.lastGameName = xm, this.stopWatchingMoves();
        const Xm = {
          name: xm,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new zx(Wx.g, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Xm, this.reachStayStep("joined"), mm >= 2 && !am && this.reachStep("second_game"), Xm
      }
      gamePlayable() {
        const mm = this.currentStay;
        null !== mm && (mm.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const mm = this.currentStay;
        null === mm || null === mm.playableAtMs || mm.ladder.furthestStepIndex >= Hx || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Py() {
        var mm, xm, Qm;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (mm = this.quitContext.getLastInputAtMs()) && void 0 !== mm ? mm : 0, null !== (xm = null === (Qm = this.currentStay) || void 0 === Qm ? void 0 : Qm.playableAtMs) && void 0 !== xm ? xm : 0),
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
          input: xQ[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(mm) {
        const xm = this.menuStack;
        this.menuStack = mm;
        const Qm = (0, qx.M)(mm);
        if (null === Qm || xm.includes(Qm)) return;
        if ("dialog" === Qm.kind) return void this.menuOpened(Qm.menu, "inventory" === Qm.menu ? "first_inventory_open" : null);
        const am = "pause" === Qm.kind || Qm.page === jx.r.SETTINGS;
        this.menuOpened("pause" === Qm.kind ? "pause" : Qm.page, am ? "first_settings_open" : null), am && !(0, qx.j)(xm) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(mm) {
        mm ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(mm) {
        const xm = `controls_tutorial_${mm}`;
        this.activations.has(xm) || (this.activations.add(xm), this.replay.capture("controls_tutorial_shown", {
          tutorial: mm,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const mm = this.currentStay;
        null !== mm && mm.unboundKeyPresses < Wx.i && (mm.unboundKeyPresses++, this.deps.publishStayProgress({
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
        null !== this.ladder.reach(mm) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(am.r.step, {
          step: Wx.e.indexOf(mm)
        }))
      }
      resendStay(mm) {
        const xm = this.currentStay;
        var Qm;
        null !== xm && xm.name === mm && this.deps.publishStayProgress({
          furthestStep: null !== (Qm = xm.ladder.furthest) && void 0 !== Qm ? Qm : void 0,
          unboundKeyPresses: xm.unboundKeyPresses
        })
      }
      reachStayStep(mm) {
        var xm;
        const Qm = null === (xm = this.currentStay) || void 0 === xm ? void 0 : xm.ladder;
        void 0 !== Qm && null !== Qm.reach(mm) && this.deps.publishStayProgress({
          furthestStep: Qm.furthest
        })
      }
      menuOpened(mm, xm) {
        this.replay.capture("menu_opened", {
          menu: mm
        }), null !== xm && this.activate(xm)
      }
      activate(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(mm) || (this.activations.add(mm), this.replay.capture(mm, {
          ...xm,
          ...this.timing()
        }))
      }
      timing() {
        var mm, xm;
        const Qm = this.deps.now(),
          am = null !== (mm = null === (xm = this.currentStay) || void 0 === xm ? void 0 : xm.playableAtMs) && void 0 !== mm ? mm : null;
        return {
          ms_since_page_load: Math.round(Qm),
          ms_since_playable: null === am ? null : Math.round(Qm - am)
        }
      }
      onFrustration(mm, xm, Qm) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(am.r.frustration, {
          signal: Wx.f.indexOf(mm)
        });
        const Xm = this.frustrationThrottle.allow(mm, Date.now());
        null !== Xm && this.replay.capture("frustration_signal", {
          signal: mm,
          count: xm,
          window_ms: Qm,
          suppressed_since_last: Xm
        })
      }
      watchMoves() {
        var mm, xm;
        if (0 === this.moveSubscriptions.length && (null !== (mm = null === (xm = this.currentStay) || void 0 === xm ? void 0 : xm.ladder.furthestStepIndex) && void 0 !== mm ? mm : 1 / 0) < mQ) {
          const mm = () => {
            this.moved()
          };
          this.moveSubscriptions = [Ux.k.subscribe("usedKeyboard", mm), Ux.k.subscribe("stickMoved", mm)]
        }
      }
      stopWatchingMoves() {
        for (const mm of this.moveSubscriptions) Ux.k.unsubscribe(mm);
        this.moveSubscriptions = []
      }
    }
    const aQ = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      XQ = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function OQ(mm) {
      var xm;
      return null !== (xm = XQ.find((xm => mm.includes(xm)))) && void 0 !== xm ? xm : "none"
    }

    function nQ(mm, xm, Qm) {
      return null !== mm && xm - mm < Qm
    }
    class gQ {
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
        const xm = function(mm, xm) {
            var Qm, am;
            const Xm = [];
            return nQ(xm.lastHitchAtMs, mm.nowMs, 15e3) && Xm.push("quit_after_hitch"), nQ(xm.lastDeathAtMs, mm.nowMs, 15e3) && Xm.push("quit_after_death"), mm.loading ? Xm.push("quit_during_load") : "page" !== mm.quitFrom || mm.inGame && !mm.menuOpen || Xm.push("quit_in_menu"), nQ(null !== (Qm = xm.lastInputAtMs) && void 0 !== Qm ? Qm : 0, mm.nowMs, 6e4) || Xm.push("quit_idle"), (!0 === xm.adPlaying || nQ(null !== (am = xm.lastAdFinishedAtMs) && void 0 !== am ? am : null, mm.nowMs, 3e4)) && Xm.push("quit_after_ad"), Xm
          }(mm, this.history),
          Qm = function(mm, xm) {
            var Qm;
            return nQ(xm.lastDeathAtMs, mm, 1e4) || nQ(null !== (Qm = xm.lastErrorAtMs) && void 0 !== Qm ? Qm : null, mm, 1e4)
          }(mm.nowMs, this.history),
          am = {
            quit_from: mm.quitFrom,
            in_game: mm.inGame,
            quit_reasons: xm.join(","),
            quit_reason: OQ(xm),
            rage_quit: Qm,
            ...this.flowProperties(Qm)
          };
        var Xm;
        xm.includes("quit_during_load") && (am.last_load_step = null !== (Xm = this.lastLoadStep) && void 0 !== Xm ? Xm : "none");
        null !== mm.gameName && (am.game_name_with_variation = mm.gameName, am.game_name = (0, rx.qb)(mm.gameName));
        for (const Om of aQ) am[Om] = xm.includes(Om);
        return {
          reasons: xm,
          properties: am
        }
      }
    }
    class YQ {
      constructor(mm) {
        this.deps = mm, this.quitContext = new gQ, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
        const xm = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Qm = this.switching,
          am = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === mm) return;
        if (Qm || (this.loading = !1), xm) return void this.quitContext.forgetGame();
        const Xm = this.quitContext.quit({
          quitFrom: "game",
          gameName: mm,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: am,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Qm ? this.captureSwitch(Xm) : this.startPendingQuit(Xm)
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
        const xm = this.pendingQuit;
        null !== xm && (clearTimeout(xm.timer), this.pendingQuit = null, this.deps.onGameQuit(xm.quit), this.deps.captureOnExit("quit_context", xm.quit.properties, xm.atEpochMs));
        const Qm = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          am = this.quitContext.quit(Qm);
        this.inGame && this.deps.onGameQuit(am), this.deps.captureOnExit("quit_context", {
          ...mm,
          ...am.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(mm) {
        this.resolvePendingQuitAsSwitch();
        const xm = {
          quit: mm,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === xm && (this.pendingQuit = null, this.deps.onGameQuit(mm), this.deps.capture("quit_context", mm.properties, xm.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = xm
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
    var vQ = Qm(10308);
    class cQ {
      constructor(mm) {
        this.replay = mm, this.pointerLockThrottle = new Jx({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(mm) {
        mm.onUnboundKey((mm => {
          this.onUnboundKey(mm)
        })), mm.onPointerLock((mm => {
          const xm = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== xm && this.replay.capture("pointer_lock_changed", {
            locked: mm,
            in_game: "inGame" === Gx.e.get("gameState"),
            menu_open: (0, Bx.s)(),
            suppressed_since_last: xm
          })
        })), Ux.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(mm) {
        var xm, Qm;
        const am = (0, Nx.e)().gameNameWithVariation;
        am !== this.game && (this.flush(!1), this.game = am);
        const Xm = null !== (xm = (0, vQ.f)(mm)) && void 0 !== xm ? xm : mm;
        this.counts.set(Xm, (null !== (Qm = this.counts.get(Xm)) && void 0 !== Qm ? Qm : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(mm) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const xm = (Qm = this.counts, [...Qm].sort(((mm, xm) => xm[1] - mm[1] || (mm[0] < xm[0] ? -1 : 1))));
        var Qm;
        let am = 0;
        for (const [, Om] of xm) am += Om;
        const Xm = {
          key_counts: Object.fromEntries(xm),
          keys: xm.map((mm => {
            let [xm] = mm;
            return xm
          })).join(","),
          top_key: xm[0][0],
          presses: am,
          game_name: null === this.game ? null : (0, rx.qb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), mm ? this.replay.captureOnExit("unbound_keys", Xm) : this.replay.capture("unbound_keys", Xm)
      }
    }
    var KQ = Qm(433);

    function yQ(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = KQ.k[mm]) || void 0 === Qm ? void 0 : Qm.toLowerCase()) && void 0 !== xm ? xm : String(mm)
    }
    class eQ {
      constructor(mm, xm) {
        this.replay = mm, this.quitContext = xm, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(mm) {
        if (this.steps.has(mm)) return;
        const xm = performance.now();
        this.steps.set(mm, xm);
        const Qm = yQ(mm);
        this.quitContext.noteLoadStep(Qm), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Qm,
          step_number: mm,
          ms_since_page_load: Math.round(xm),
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
          xm = null;
        for (const [am, Xm] of [...this.steps].sort(((mm, xm) => mm[1] - xm[1]))) null !== xm && (null === mm || Xm - xm > mm.ms) && (mm = {
          step: am,
          ms: Xm - xm
        }), xm = Xm;
        const Qm = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Qm,
          slowest_load_step: null === mm ? null : yQ(mm.step),
          slowest_load_step_ms: null === mm ? null : Math.round(mm.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var FQ = Qm(765);
    class bQ {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(mm) {
        if (this.events++, 0 !== mm.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: xm,
            deltaY: Qm
          } = mm;
          0 === xm || 0 === Qm || mm.shiftKey || this.diagonals++, 0 !== Qm && this.addPixelStep(Math.abs(Qm))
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
        const xm = mm > this.notch ? mm / this.notch : this.notch / mm;
        return Math.abs(xm - Math.round(xm)) < .02
      }
      decide() {
        const mm = this.pixelEvents >= 20,
          xm = this.sawPinchGesture || this.diagonals > 0,
          Qm = this.sawPinchGesture || this.diagonals >= 3 || mm && this.mouseLikeEvents <= .3 * this.pixelEvents,
          am = this.lineEvents >= 3 || mm && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Qm && this.lineEvents > 0 || am && xm ? "unknown" : Qm ? "touchpad" : am ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class VQ {
      constructor(mm) {
        this.replay = mm, this.classifier = new bQ, this.listening = new AbortController
      }
      start() {
        const mm = (0, FQ.c)();
        if ("touchOnly" === mm) return;
        const xm = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (mm => {
          this.settle(this.classifier.addWheel(mm))
        }), xm), "mouseOnly" === mm && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), xm)
      }
      settle(mm) {
        null !== mm && (this.listening.abort(), this.replay.setPointerDevice(mm))
      }
    }
    const DQ = ["keydown", "pointerdown", "touchstart"];

    function uQ() {
      return performance.getEntriesByType("navigation")[0]
    }
    class PQ {
      constructor(mm) {
        this.replay = mm, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(mm) {
            var xm;
            let Qm = !1;
            const am = (xm, am, Xm) => {
              Qm || (Qm = !0, mm(xm, am, Xm))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (xm = PerformanceObserver.supportedEntryTypes) && void 0 !== xm && xm.includes("first-input")) {
              const mm = new PerformanceObserver((xm => {
                const [Qm] = xm.getEntries();
                mm.disconnect(), am(Qm.name, Qm.startTime, !0)
              }));
              return void mm.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Xm = new AbortController,
              Om = mm => {
                Xm.abort(), am(mm.type, mm.timeStamp, !1)
              };
            for (const nm of DQ) window.addEventListener(nm, Om, {
              capture: !0,
              passive: !0,
              signal: Xm.signal
            })
          }(((mm, xm, Qm) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", mm],
              ["ms_since_page_load", Math.round(xm)],
              ["buffered", Qm]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(mm, xm) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", mm],
          ["ms_since_playable", Math.round(performance.now() - xm)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const mm = uQ(),
          xm = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: mm ? Math.round(mm.responseStart) : null,
          first_contentful_paint_ms: xm ? Math.round(xm.startTime) : null,
          dom_content_loaded_ms: null !== mm && void 0 !== mm && mm.domContentLoadedEventEnd ? Math.round(mm.domContentLoadedEventEnd) : null,
          transfer_kb: mm ? Math.round(mm.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Qm = () => {
          var mm, xm;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (mm = null === (xm = uQ()) || void 0 === xm ? void 0 : xm.loadEventStart) && void 0 !== mm ? mm : performance.now())
          })
        };
        "complete" === document.readyState ? Qm() : window.addEventListener("load", Qm, {
          once: !0
        })
      }
    }
    class tQ {
      constructor(mm, xm) {
        this.replay = mm, this.quitContext = xm, this.settings = Gx.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Ux.k.subscribe("purchaseStarted", (mm => {
          let {
            product: xm
          } = mm;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: xm
          })
        })), Ux.k.subscribe("purchaseEnded", (mm => {
          let {
            outcome: xm
          } = mm;
          this.replay.capture("purchase_ended", {
            outcome: xm
          })
        })), Ux.k.subscribe("adRequested", (mm => {
          let {
            adKind: xm,
            provider: Qm
          } = mm;
          this.adRequest = {
            adKind: xm,
            provider: Qm,
            atMs: performance.now()
          }
        })), Ux.k.subscribe("appManagerUpdated|soundOnFromAd", (mm => {
          mm && null !== this.playingAd ? this.onAdFinished() : mm || null !== this.playingAd || this.onAdStarted()
        })), Ux.k.subscribe("appManagerUpdated|clientEscMenuOptions", (mm => {
          Gx.e.isApplyingDefaults ? this.settings = mm : this.onSettingsChanged(mm)
        }))
      }
      onAdStarted() {
        var mm, xm;
        const Qm = performance.now(),
          am = null !== this.adRequest && Qm - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (mm = null === am || void 0 === am ? void 0 : am.adKind) && void 0 !== mm ? mm : "unknown",
          provider: null !== (xm = null === am || void 0 === am ? void 0 : am.provider) && void 0 !== xm ? xm : null,
          startedAtMs: Qm
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Qm))
      }
      onAdFinished() {
        const mm = performance.now(),
          xm = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(mm), this.replay.capture("ad_finished", {
          ...this.adProperties(xm, mm),
          ad_ms: Math.round(mm - xm.startedAtMs)
        })
      }
      adProperties(mm, xm) {
        return {
          ad_kind: mm.ad_kind,
          provider: mm.provider,
          minutes_since_page_load: Math.floor(xm / 6e4),
          in_game: "inGame" === Gx.e.get("gameState")
        }
      }
      onSettingsChanged(mm) {
        Object.assign(this.pendingSettings, function(mm, xm) {
          const Qm = {};
          for (const am of Object.keys(xm)) mm[am] !== xm[am] && (Qm[am] = xm[am]);
          return Qm
        }(this.settings, mm)), this.settings = mm, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function JQ(mm) {
      switch ((0, Sx.i)(mm)) {
        case Tx.b.DISCORD_GUILD:
          return "discord_guild";
        case Tx.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Sx.w)(mm) ? "public" : "private"
      }
    }
    class AQ {
      constructor(mm) {
        this.replay = mm, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new PQ(mm), this.leaves = new YQ({
          capture: (xm, Qm, am) => {
            void 0 === am ? mm.capture(xm, Qm) : mm.captureAt(xm, Qm, am)
          },
          captureOnExit: (xm, Qm, am) => {
            mm.captureOnExit(xm, Qm, am)
          },
          onGameQuit: mm => {
            let {
              reasons: xm,
              properties: Qm
            } = mm;
            const am = Qm.game_name_with_variation;
            Ux.k.LK("sessionReplayGameQuit", {
              reasons: xm,
              gameName: "string" === typeof am ? am : null
            })
          },
          isMenuOpen: Bx.s,
          isJoinAbandoned: Ex.e,
          now: () => performance.now()
        }), this.joinLoad = new eQ(mm, this.leaves.quitContext), this.flows = function(mm, xm) {
          return new QQ(mm, xm, {
            now: () => performance.now(),
            isTouchScreen: () => Gx.e.get("isTouchScreen"),
            getInputDevice: () => Gx.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: mm => {
              Ux.k.LK("sessionReplayStayProgress", mm)
            }
          })
        }(mm, this.leaves.quitContext), this.health = new ix(mm, this.leaves.quitContext, this.flows)
      }
      start() {
        const mm = (0, px.b)(),
          xm = new cQ(this.replay);
        null !== mm && xm.start(mm), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Qm = Gx.e.get("gameState");
        "inGame" === Qm ? this.joinConnectedGame() : "loadingScreen" !== Qm && "findingLobby" !== Qm || this.leaves.joinStarted(), this.subscribeToGameFlow(), new tQ(this.replay, this.leaves.quitContext).start(), new VQ(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, wx.lb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.qP()
        }), 1e3), window.addEventListener("pagehide", (() => {
          xm.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (mm => {
          mm.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const mm = mm => {
          var xm, Qm;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(mm.timeStamp), this.flows.input();
          const am = null !== (xm = null === (Qm = this.flows.stay) || void 0 === Qm ? void 0 : Qm.playableAtMs) && void 0 !== xm ? xm : null;
          this.pageEvents.firstInGameInputSent || null === am || this.pageEvents.onFirstInGameInput(mm.type, am)
        };
        for (const xm of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(xm, mm, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Ux.k.subscribe("joinedGame", (mm => {
          let {
            gameNameWithVariation: xm,
            lobbyName: Qm
          } = mm;
          (0, Ex.e)() || this.onJoinedGame(xm, Qm)
        })), Ux.k.subscribe("leaveGame", (() => {
          var mm, xm;
          const Qm = null !== (mm = null === (xm = this.flows.stay) || void 0 === xm ? void 0 : xm.name) && void 0 !== mm ? mm : null;
          this.onLeftGame(), this.leaves.gameLeft(Qm)
        })), Ux.k.subscribe("replayViewer|replayLoaded", (() => {
          const mm = this.flows.stay;
          null !== mm && (this.onLeftGame(), this.leaves.gameReplayOpened(mm.name))
        })), Ux.k.subscribe("matchmakeAndPlayStepCompleted", (mm => {
          let {
            step: xm
          } = mm;
          this.joinLoad.stepCompleted(xm)
        })), Ux.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Ux.k.subscribe("joinFailed", (mm => {
          let {
            step: xm,
            severity: Qm
          } = mm;
          this.leaves.joinFailed({
            step: xm,
            severity: Qm,
            game_name_with_variation: (0, Nx.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Ux.k.subscribe("kickedForAfk", (() => {
          var mm, xm;
          this.leaves.kickedForAfk(null !== (mm = null === (xm = this.flows.stay) || void 0 === xm ? void 0 : xm.name) && void 0 !== mm ? mm : null)
        })), Ux.k.subscribe("unwantedLeftGame", (mm => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: mm.reason,
            can_reconnect: mm.canReconnect,
            automatically_reconnect: mm.automaticallyReconnect,
            requires_refresh: mm.requiresRefresh
          })
        })), Ux.k.subscribe("appManagerUpdated|gameState", (mm => {
          "loadingScreen" === mm ? this.leaves.joinStarted() : "findingLobby" === mm ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Gx.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === mm ? this.onPlayable() : "landingPage" === mm && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Ux.k.subscribe("appManagerUpdated|gameEntrySource", (mm => {
          "autoReconnect" !== mm && "manualReconnect" !== mm || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === mm
          })
        })), Ux.k.subscribe("sessionReplayPlayerKill", (mm => {
          let {
            killstreak: xm
          } = mm;
          this.replay.capture("player_kill", {
            killstreak: xm
          })
        }))
      }
      onPlayable() {
        (0, Ex.e)() || (0, Nx.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Nx.g)()) return;
        const {
          gameNameWithVariation: mm,
          lobbyName: xm
        } = (0, Nx.e)();
        null !== mm && null !== xm ? this.onJoinedGame(mm, xm) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(mm, xm) {
        this.replay.takeFullSnapshot();
        const Qm = (0, Sx.w)(xm),
          am = Gx.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, mm, "autoReconnect" === am || "manualReconnect" === am), "inGame" === Gx.e.get("gameState") && this.flows.gamePlayable();
        const Xm = Ix.clientSidePartyStateManager.getPartyInformation(),
          Om = {
            game_name: (0, rx.qb)(mm),
            game_name_with_variation: mm,
            game_number: this.gamesJoined,
            game_analytics_id: (0, dx.h)(mm, Qm),
            is_custom_game: (0, sx.g)(mm),
            lobby_type: JQ(xm),
            in_party: null !== Xm,
            party_size: null === Xm ? 0 : Xm.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(mm, Om), this.replay.capture("game_joined", {
          ...Om,
          entry_source: am
        }), this.replay.capture("$screen", {
          $screen_name: Om.is_custom_game ? `custom: ${Om.game_analytics_id}` : Om.game_name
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
        let xm = !0;
        this.unsubscribeDeaths = fx.gameBridge.subscribe("localPlayerAliveSet", (Qm => {
          const Xm = xm && !Qm;
          if (xm = Qm, Xm) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [xm, Qm, Xm] = fx.gameBridge.lookup("localPos", null), Om = {
              x: Math.round(xm),
              y: Math.round(Qm),
              z: Math.round(Xm)
            }, nm = this.flows.stay, gm = null === nm ? {} : {
              death_number: ++nm.deaths,
              seconds_since_join: Math.round((Date.now() - nm.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Om,
              game_name_with_variation: mm,
              ...gm
            }), this.replay.addReplayMarker(am.r.death, Om)
          }
        }))
      }
      qP() {
        this.health.attachToRender();
        const mm = performance.now(),
          xm = mm - this.lastTickMs,
          Qm = xm <= 5e3,
          Xm = this.flows.stay;
        if (null !== Xm && null !== Xm.playableAtMs && !document.hidden && Qm && Xm.visiblePlayedMs < 6e4 && (Xm.visiblePlayedMs += xm, Xm.visiblePlayedMs >= 6e4)) {
          const xm = Math.round(mm);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Xm.name,
            ms_since_page_load: xm,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: xm
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Py();
        const Om = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Om && Qm && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / xm : null);
        const nm = Om ? (0, hx.f)() : null;
        var gm;
        (null !== nm && this.replay.addPingSample(nm), this.framesThisTick = 0, this.lastTickMs = mm, this.ticks++, this.ticks % 2 === 0) && (Om && (this.inputSinceActiveMarker || !0 === (null === (gm = (0, px.b)()) || void 0 === gm ? void 0 : gm.isHeld())) && this.replay.addReplayMarker(am.r.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var ZQ = Qm(43224),
      kQ = Qm(1493),
      oQ = Qm(1485),
      SQ = Qm(43233),
      TQ = Qm(43313);

    function rQ(mm) {
      return mm.map((mm => {
        let {
          event: xm
        } = mm;
        return xm.uuid
      }))
    }

    function dQ(mm) {
      return mm.length + 64
    }
    async function sQ() {
      return new Response("{}")
    }

    function GQ(mm, xm, Qm, am) {
      return SQ.g.fetch(mm, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: xm,
        signal: (0, kQ.y)(3e4)
      }, Qm, void 0, am)
    }
    class fQ {
      constructor(mm) {
        var xm, Qm, am, Xm;
        let Om = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = mm, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (xm = Om.url) && void 0 !== xm ? xm : `${oQ.clientSideServerUrls.indexUrl}${ZQ.q}`, this.post = null !== (Qm = Om.post) && void 0 !== Qm ? Qm : GQ, this.isHidden = null !== (am = Om.isHidden) && void 0 !== am ? am : () => "hidden" === document.visibilityState, this.journal = null !== (Xm = Om.journal) && void 0 !== Xm ? Xm : null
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
        var xm;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Qm = function(mm) {
            const xm = {
              ...mm.properties
            };
            return void 0 !== mm.$set && (xm.$set = {
              ...mm.properties.$set,
              ...mm.$set
            }), void 0 !== mm.$set_once && (xm.$set_once = {
              ...mm.$set_once,
              ...mm.properties.$set_once
            }), void 0 !== mm.$unset && (xm.$unset = mm.$unset), {
              uuid: mm.uuid,
              event: mm.event,
              timestampMs: mm.timestamp.getTime(),
              properties: JSON.stringify(xm)
            }
          }(mm),
          am = (0, SQ.i)(JSON.stringify(Qm));
        Qm.properties.length > ZQ.m || Qm.event.length > ZQ.i || dQ(this.uploadToken) + am > ZQ.d ? console.warn(`Session replay timeline event ${Qm.event.slice(0,ZQ.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Qm,
          bytes: am,
          attempts: 0
        }), null === (xm = this.journal) || void 0 === xm || xm.timelineQueued(Qm), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((mm, xm) => mm.event.timestampMs - xm.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const mm = this.takeBatch();
          this.refusedTokens.has(mm.uploadToken) ? this.settle(mm, mm.events) : this.send(mm, this.unloading || this.isHidden())
        }
      }
      settle(mm, xm) {
        var Qm;
        mm.journalled && xm.length > 0 && (null === (Qm = this.journal) || void 0 === Qm || Qm.timelineSettled(rQ(xm)))
      }
      rejournal(mm, xm) {
        if (!mm.journalled) {
          mm.journalled = !0;
          for (const {
              event: mm
            }
            of xm) {
            var Qm;
            null === (Qm = this.journal) || void 0 === Qm || Qm.timelineQueued(mm)
          }
        }
      }
      trimToCap() {
        var mm;
        let xm = this.retries.length + this.queue.length - 1e3;
        if (xm <= 0) return void(this.overflowWarned = !1);
        const Qm = Math.min(xm, this.retries.length),
          am = this.retries.splice(0, Qm);
        xm -= Qm, am.push(...this.queue.splice(0, xm)), null === (mm = this.journal) || void 0 === mm || mm.timelineSettled(rQ(am)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const mm = this.queue.shift(),
          xm = [mm];
        let Qm = dQ(mm.uploadToken) + mm.bytes;
        for (; this.queue.length > 0 && xm.length < ZQ.e && this.queue[0].uploadToken === mm.uploadToken && Qm + this.queue[0].bytes <= 32768;) {
          const mm = this.queue.shift();
          xm.push(mm), Qm += mm.bytes
        }
        return {
          uploadToken: mm.uploadToken,
          events: xm,
          journalled: !0
        }
      }
      async send(mm, xm) {
        const Qm = await this.sendOnce(mm, xm ? xm => {
          xm ? (this.settle(mm, mm.events), mm.journalled = !1) : this.rejournal(mm, mm.events)
        } : void 0);
        if ("refused" === Qm && this.refusedTokens.add(mm.uploadToken), "retryLater" !== Qm) return void this.settle(mm, mm.events);
        const am = [],
          Xm = [];
        for (const Om of mm.events)(++Om.attempts < 3 ? am : Xm).push(Om);
        Xm.length > 0 && (this.settle(mm, Xm), console.error(`Session replay timeline: dropped ${Xm.length} events after 3 attempts.`)), this.rejournal(mm, am), this.retries.push(...am), this.trimToCap()
      }
      async sendOnce(mm, xm) {
        const Qm = {
            uploadToken: mm.uploadToken,
            sentAtMs: Date.now(),
            events: mm.events.map((mm => mm.event))
          },
          am = JSON.stringify(Qm);
        let Xm, Om;
        try {
          Xm = await this.post(this.url, am, (0, SQ.i)(am), xm), Om = await (0, TQ.h)(Xm)
        } catch (nm) {
          return console.warn("Session replay timeline upload failed.", nm), "retryLater"
        }
        return "dropped" === Om.outcome ? console.error(`Session replay timeline upload failed with ${Xm.status}; dropped ${mm.events.length} events.`) : "refused" === Om.outcome && console.warn(`Session replay timeline refused: ${Om.reason}; dropping this recording's events.`), Om.outcome
      }
    }
    var hQ = Qm(43207),
      UQ = Qm(7925),
      NQ = Qm(1595);
    class wQ {
      constructor(mm) {
        var xm;
        this.tags = new ox, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new nm(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Qm
        } = mm;
        this.onDomBatch = mm.onDomBatch;
        const gm = null !== mm.onDomBatch;
        gm && this.patchRecorder(), this.timeline = new fQ(Qm.uploadToken, mm.dryRun ? {
            post: sQ
          } : {
            journal: mm.timelineJournal
          }), this.timeline.start(),
          function(mm) {
            const xm = {
                supportedCompression: [Xm.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Qm = window;
            Qm._POSTHOG_REMOTE_CONFIG = {
              ...Qm._POSTHOG_REMOTE_CONFIG,
              [mm]: {
                config: xm
              }
            }
          }(mm.posthog.projectApiKey), Xm.g.init(mm.posthog.projectApiKey, Mm({
            apiHost: mm.posthog.apiHost,
            recordingId: Qm.recordingId,
            recordDom: gm,
            ownOrigins: [window.location.origin, new URL(oQ.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Qm.anonymised,
            showsChat: (0, am.G)(Qm),
            showsInputs: (0, am.I)(Qm),
            allowAutomatedBrowsers: (0, UQ.b)((0, UQ.f)(), !1),
            onTimelineEvent: mm => {
              this.timeline.add(mm), "$pageview" === mm.event && mm.properties.$current_url && this.addReplayMarker("$pageview", {
                href: mm.properties.$current_url
              })
            },
            onDomBatch: mm => {
              this.takeDomBatch(mm)
            }
          })), gm && Xm.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Qm.recordingId, Xm.g.onSessionId((mm => {
            mm !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${mm} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(mm, xm) {
            const {
              recording: Qm
            } = mm, am = {
              ...Qm.tags,
              site_used: Fx.siteUsed,
              subsite_used: null !== Fx.subsiteUsed && void 0 !== Fx.subsiteUsed ? Fx.subsiteUsed : "",
              is_iframed: Fx.isIframed,
              entry_path: location.pathname,
              ...bx(),
              ...Dx(Qm, xm),
              client_build: ex.c
            };
            Xm.g.register(am), null !== mm.videoStatus && Xm.g.register({
              replay_video_status: mm.videoStatus
            }), Xm.g.setPersonProperties(am, {
              ...ux("initial_", am),
              ...Vx(Qm)
            })
          }(mm, gm), new yx(this).start(),
          function(mm) {
            if (mm) return;
            const xm = mm => {
                Xm.g.register({
                  replay_visit_key: (0, tx.g)(mm)
                })
              },
              Qm = (0, Px.s)();
            null !== Qm && xm(Qm), (0, Px.o)(xm)
          }(Qm.anonymised), this.fpsMonitor = new Om.b({
            onEpisodeStarted: mm => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(mm)
              }), Ux.k.LK("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: mm => {
              this.capture("low_fps_episode", {
                duration_ms: mm.durationMs,
                min_fps: mm.minFps,
                avg_fps: mm.avgFps
              }), Ux.k.LK("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Zx({
            dashboardHost: null !== (xm = mm.posthog.dashboardHost) && void 0 !== xm ? xm : mm.posthog.apiHost,
            recordingId: Qm.recordingId,
            getSessionId: () => Xm.g.get_session_id(),
            domRecorded: gm,
            captureError: (mm, xm) => {
              this.captureClientError("logged", mm, xm)
            }
          }), (0, NQ.annotateLoggedErrors)(((mm, xm) => this.errorLogLink.annotate(mm, xm))), new AQ(this).start()
      }
      capture(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Xm.g.capture(mm, xm)
      }
      captureAt(mm, xm, Qm) {
        Xm.g.capture(mm, xm, {
          timestamp: new Date(Qm)
        })
      }
      captureOnExit(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Xm.g.capture(mm, xm, {
          timestamp: new Date(Qm)
        })
      }
      captureClientError(mm, xm, Qm) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: mm,
          message: tm(xm).slice(0, 300),
          source: null,
          error_name: null,
          ...Qm
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const mm = performance.now() + 1500,
          xm = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= mm) && clearInterval(xm)
          }), 100)
      }
      setVideoStatus(mm, xm) {
        Xm.g.register({
          replay_video_status: mm
        });
        const Qm = "stopped_cellular" === mm ? "cellular" : "stopped_error" === mm ? "error" : null;
        null !== Qm ? (this.capture("replay_video_stopped", {
          reason: Qm,
          detail: null === xm ? null : tm(xm).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Qm
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(mm, xm) {
        this.heldMarkers.add(am.r.videoPaused, {
          paused: mm,
          grabMs: Math.round(10 * xm) / 10
        })
      }
      stopDomRecording() {
        Xm.g.stopSessionRecording(), Xm.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Xm.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(mm) {
        null !== this.onDomBatch ? this.onDomBatch(mm) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var mm;
        return !(null === (mm = Xm.g.sessionRecording) || void 0 === mm || !mm.started) && (im().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const mm = im().rrwebPlugins,
            xm = mm.getRecordConsolePlugin;
          mm.getRecordConsolePlugin = () => xm({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const mm = im().rrweb.record,
          xm = mm.takeFullSnapshot;
        mm.takeFullSnapshot = mm => {
          xm(mm), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(am.r.clock, {
          epochMs: (0, hQ.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(mm, xm) {
        this.clockMarked && mm % xm !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(mm) {
        var xm, Qm;
        let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Xm.g.sessionRecordingStarted()) && null !== (xm = null === (Qm = Xm.g.sessionRecording) || void 0 === Qm ? void 0 : Qm.tryAddCustomEvent(mm, am)) && void 0 !== xm && xm
      }
      gameJoined(mm, xm) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(xm), Xm.g.register(xm), this.firstGameJoined || (this.firstGameJoined = !0, Xm.g.setPersonProperties(void 0, {
          first_game_ever: xm.game_name,
          first_game_ever_with_variation: xm.game_name_with_variation,
          first_game_ever_analytics_id: xm.game_analytics_id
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
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Xm.g.register(mm), xm && Xm.g.setPersonProperties(mm)
      }
      addPingSample(mm) {
        this.tags.addPingSample(mm) && this.updateTags()
      }
      addFpsSample(mm) {
        this.fpsMonitor.addSample(mm, Date.now());
        const xm = this.fpsMonitor.getTags();
        null !== xm && (this.tags.setFpsTags(xm), this.updateTags())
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
          xm = JSON.stringify(mm);
        xm !== this.lastTagsJson && (this.lastTagsJson = xm, Xm.g.register(mm), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Xm.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const mm of this.gameContextKeys) Xm.g.unregister(mm);
        this.gameContextKeys = []
      }
    }
  },
  43207: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    const am = 20;
    let Xm = Date.now() - performance.now();

    function Om() {
      const mm = performance.now(),
        xm = Date.now();
      return Math.abs(xm - (mm + Xm)) > am && (Xm = xm - mm), mm + Xm
    }
  },
  43233: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      g: () => nm,
      i: () => Om
    });
    var am = Qm(2253);
    const Xm = 32768;

    function Om(mm) {
      return (new TextEncoder).encode(mm).byteLength
    }
    const nm = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(mm, xm, Qm, Xm, Om) {
        if (this.inFlightBytes + Qm > 49152) return await fetch(mm, xm);
        this.inFlightBytes += Qm, this.countLabel(Xm, 1), null === Om || void 0 === Om || Om(!0);
        const nm = () => {
          this.inFlightBytes -= Qm, this.countLabel(Xm, -1)
        };
        let gm;
        try {
          gm = await fetch(mm, {
            ...xm,
            keepalive: !0
          })
        } catch (cm) {
          var Ym;
          if (nm(), null !== (Ym = xm.signal) && void 0 !== Ym && Ym.aborted || (0, am.e)()) throw cm;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", cm), null === Om || void 0 === Om || Om(!1), await fetch(mm, xm)
        }
        return nm(), gm
      }
      isInFlight(mm) {
        var xm;
        return (null !== (xm = this.inFlightLabels.get(mm)) && void 0 !== xm ? xm : 0) > 0
      }
      sendBeacon(mm, xm) {
        const Qm = Om(xm);
        return !(this.inFlightBytes + Qm > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([xm], {
          type: "text/plain"
        })), Qm)
      }
      sendUploadBeacon(mm, xm, Qm) {
        return !(this.inFlightBytes + Qm > 40960) && this.beaconSent(navigator.sendBeacon(mm, xm), Qm)
      }
      countLabel(mm, xm) {
        var Qm;
        void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Qm = this.inFlightLabels.get(mm)) && void 0 !== Qm ? Qm : 0) + xm)
      }
      beaconSent(mm, xm) {
        return mm && (this.inFlightBytes += xm, setTimeout((() => {
          this.inFlightBytes -= xm
        }), 1e4)), mm
      }
    }
  },
  43313: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      h: () => gm,
      j: () => nm
    });
    var am = Qm(43233),
      Xm = Qm(1493);
    const Om = 3e4;

    function nm(mm, xm, Qm, Xm) {
      const Om = (0, am.i)(JSON.stringify({
          uploadToken: mm,
          sentAtMs: Xm,
          events: []
        })),
        nm = [];
      let gm = [],
        Ym = Om;
      for (const cm of xm) {
        const xm = (0, am.i)(JSON.stringify(cm)) + 1;
        gm.length > 0 && (gm.length >= Qm.maxEvents || Ym + xm > Qm.maxBodyBytes) && (nm.push({
          uploadToken: mm,
          sentAtMs: Xm,
          events: gm
        }), gm = [], Ym = Om), gm.push(cm), Ym += xm
      }
      return gm.length > 0 && nm.push({
        uploadToken: mm,
        sentAtMs: Xm,
        events: gm
      }), nm
    }
    async function gm(mm) {
      if (!mm.ok) return {
        outcome: 408 === mm.status || 429 === mm.status || mm.status >= 500 ? "retryLater" : "dropped"
      };
      const xm = await mm.json();
      return "rejected" in xm ? {
        outcome: xm.retryable ? "retryLater" : "refused",
        reason: xm.reason
      } : {
        outcome: "sent"
      }
    }
    async function Ym(mm, xm, Qm) {
      const am = (0, Xm.y)(Om);
      try {
        const Om = await fetch(mm, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(xm),
            signal: void 0 === Qm ? am : (0, Xm.o)([am, Qm])
          }),
          {
            outcome: nm,
            reason: Ym
          } = await gm(Om);
        return "refused" === nm || "dropped" === nm ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ym&&void 0!==Ym?Ym:Om.status}`), nm) : "sent" === nm ? "uploaded" : "retryLater"
      } catch (nm) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", nm), "retryLater"
      }
    }
  },
  14148: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    let am = null;

    function Xm() {
      return am ??= (async () => {
        try {
          const mm = navigator.userAgentData;
          return void 0 === mm ? "none (the browser has none)" : await mm.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (mm) {
          return `failed (${String(mm)})`
        }
      })(), am
    }
  },
  43224: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      e: () => Om,
      i: () => nm,
      m: () => gm,
      q: () => am
    });
    const am = "/index/replay/timeline",
      Xm = 102400,
      Om = 100,
      nm = 64,
      gm = 32768
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);