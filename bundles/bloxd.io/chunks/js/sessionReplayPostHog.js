export const id = 70;
export const ids = [70];
export const modules = {
  10222: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE,
      e: () => IE,
      i: () => UE,
      j: () => lE,
      k: () => DE
    });
    var uE = XE(1091);
    const OE = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      pE = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function lE(EE) {
      if ("ios" === EE.os) return function(EE) {
        if (null !== EE.appIosVersion) return {
          version: EE.appIosVersion,
          source: "ios_app"
        };
        const mE = (0, uE.d)(EE.userAgent);
        if (null !== mE) return {
          version: mE,
          source: "in_app_browser"
        };
        const {
          browser: XE,
          os: OE
        } = EE.agent;
        if ("Safari" === XE.name && XE.version) return {
          version: XE.version,
          source: "safari"
        };
        const pE = OE.version;
        if ("iOS" !== OE.name || !pE) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [lE, UE = 0] = pE.split(".").map(Number);
        return lE < 18 || 18 === lE && UE < 6 ? {
          version: pE,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${pE}, frozen from iOS 26`
        }
      }(EE);
      const mE = EE.hintsPlatformVersion;
      if (mE) return {
        version: mE,
        source: "client_hints"
      };
      const XE = EE.agent.os.version;
      return XE ? {
        version: XE,
        source: OE.has(XE) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function UE(EE) {
      const mE = lE(EE);
      if ("none" === mE.source) return mE.why ? `? (${mE.why})` : "?";
      const XE = "client_hints" === mE.source && "windows" === EE.os ? `${DE(mE.version)}, ` : "";
      return `${mE.version} (${XE}${pE[mE.source]})`
    }

    function DE(EE) {
      const mE = parseInt(EE, 10);
      return mE >= 13 ? "Windows 11" : mE >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function qE(EE) {
      var mE;
      return (null !== (mE = EE.fullVersionList) && void 0 !== mE ? mE : []).filter((EE => {
        let {
          brand: mE
        } = EE;
        return !/not.a.brand/i.test(mE)
      }))
    }

    function CE(EE) {
      var mE;
      const XE = qE(EE),
        uE = null !== (mE = XE.find((EE => {
          let {
            brand: mE
          } = EE;
          return "Chromium" !== mE
        }))) && void 0 !== mE ? mE : XE[0];
      return null !== uE && void 0 !== uE ? uE : null
    }

    function IE(EE) {
      const mE = qE(EE).map((EE => {
        let {
          brand: mE,
          version: XE
        } = EE;
        return `${mE} ${XE}`
      }));
      return `${EE.platform} ${EE.platformVersion||"?"}, ${mE.join(", ")||"?"}, ${EE.architecture||"?"} ${EE.bitness||"?"}-bit, model ${EE.model||"?"}, mobile ${EE.mobile}`
    }
  },
  42447: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      ReplayPostHog: () => WX
    });
    var uE = XE(5659),
      OE = XE(42449),
      pE = XE(42438);
    class lE {
      constructor(EE) {
        this.replay = EE, this.unsent = []
      }
      add(EE, mE) {
        this.unsent.push({
          tag: EE,
          payload: mE
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const UE = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      DE = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      qE = "redacted",
      CE = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      IE = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      cE = /\/play\//i,
      LE = /lobby|party/i;

    function ME(EE) {
      try {
        return decodeURIComponent(EE)
      } catch {
        return null
      }
    }

    function eE(EE) {
      const mE = EE.includes("%") ? ME(EE) : null;
      if (null === mE || mE === EE) return EE;
      let XE = AE(`?${mE}`).slice(1);
      return XE === mE && (XE = eE(mE)), XE === mE ? EE : encodeURIComponent(XE)
    }

    function AE(EE) {
      return EE.includes("=") || cE.test(EE) ? EE.replace(CE, ((EE, mE, XE, uE) => {
        var OE;
        const pE = (null !== (OE = ME(XE)) && void 0 !== OE ? OE : XE).toLowerCase();
        if (UE.has(pE)) return `${mE}${XE}=${qE}`;
        if (DE.has(pE) && "" !== uE) return `${mE}${XE}=<masked>`;
        const lE = eE(uE);
        return lE === uE ? EE : `${mE}${XE}=${lE}`
      })).replace(IE, `$1${qE}`) : EE
    }
    const PE = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function oE(EE, mE) {
      return PE.has(EE.toLowerCase()) ? AE(mE) : mE
    }

    function JE(EE) {
      return LE.test(EE) ? qE : AE(EE)
    }

    function TE(EE) {
      if (EE)
        for (const [mE, XE] of Object.entries(EE)) "string" === typeof XE && (EE[mE] = AE(XE))
    }

    function yE(EE) {
      var mE;
      Array.isArray(EE.payload) && (EE.payload = (mE = EE.payload).some((EE => "string" === typeof EE && LE.test(EE))) ? [JSON.stringify(qE)] : mE.map((EE => "string" === typeof EE ? AE(EE) : EE))), Array.isArray(EE.trace) && (EE.trace = EE.trace.map((EE => "string" === typeof EE ? AE(EE) : EE)))
    }

    function bE(EE) {
      if (null === EE) return null;
      const mE = EE.properties.$snapshot_data;
      return TE(EE.properties), TE(EE.properties.$set), TE(EE.properties.$set_once), TE(EE.$set), TE(EE.$set_once),
        function(EE) {
          if (Array.isArray(EE))
            for (const mE of EE) {
              const EE = null === mE || void 0 === mE ? void 0 : mE.data;
              if (!EE || "object" !== typeof EE) continue;
              "string" === typeof EE.href && (EE.href = AE(EE.href));
              const XE = EE.payload;
              XE && "object" === typeof XE && (mE.type === uE.d.Plugin && "string" === typeof EE.plugin && EE.plugin.includes("console") ? yE(XE) : TE(XE))
            }
        }(mE), EE
    }
    const HE = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      hE = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      jE = new Set(["data-pad-key", "data-pad-repeat"]),
      zE = new Set(["href", "src", "srcset", "xlink:href"]),
      QE = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      SE = "img, picture, video";

    function iE(EE, mE, XE) {
      const uE = EE.toLowerCase();
      return "style" === uE ? mE.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : zE.has(uE) && "A" !== XE.tagName ? oE(EE, mE) : HE.has(uE) || hE.has(uE) || uE.startsWith("data-pad-") && !jE.has(uE) ? mE : mE.replace(/\S/g, "*")
    }

    function sE(EE) {
      if (!/^(https?:\/\/|\/)/i.test(EE)) return EE;
      let mE;
      try {
        mE = new URL(EE, "https://bloxd.invalid")
      } catch {
        return EE
      }
      const [XE = "", ...uE] = mE.pathname.split("/").slice(1), OE = `/${XE}${uE.some((EE=>""!==EE))?"/*":""}`;
      return EE.startsWith("/") ? OE : `${mE.origin}${OE}`
    }

    function RE(EE) {
      if (EE)
        for (const [mE, XE] of Object.entries(EE)) QE.has(mE) ? delete EE[mE] : "string" === typeof XE && (EE[mE] = sE(XE))
    }

    function BE(EE) {
      ! function(EE) {
        if (Array.isArray(EE))
          for (const mE of EE) {
            const EE = null === mE || void 0 === mE ? void 0 : mE.data;
            EE && "object" === typeof EE && ("string" === typeof EE.href && (EE.href = sE(EE.href)), EE.payload && "object" === typeof EE.payload && RE(EE.payload))
          }
      }(EE.properties.$snapshot_data), RE(EE.properties), "$screen" === EE.event && String(EE.properties.$screen_name).startsWith("custom: ") && (EE.properties.$screen_name = `custom: ${String(EE.properties.game_analytics_id)}`), RE(EE.properties.$set), RE(EE.properties.$set_once), RE(EE.$set), RE(EE.$set_once)
    }
    const fE = uE.l.map((EE => `.${EE}`)).join(", "),
      KE = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      gE = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      WE = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", fE, KE].join(", ");

    function xE(EE, mE) {
      try {
        if (mE && null === mE.closest(WE)) return EE
      } catch {}
      return "*".repeat(EE.length)
    }

    function NE(EE, mE, XE) {
      if (gE.has(EE.toLowerCase())) try {
        if (!XE || null !== XE.closest(KE)) return "*".repeat(mE.length)
      } catch {
        return "*".repeat(mE.length)
      }
      return oE(EE, mE)
    }
    const FE = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function wE(EE, mE) {
      return null !== mE && void 0 !== mE && mE.closest(fE) && !mE.closest(KE) ? EE : EE.replace(/\S/g, "*")
    }

    function GE(EE) {
      const mE = function(EE) {
        return EE.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...FE, SE].join(", "),
            maskTextSelector: "*",
            maskTextFn: EE.showsChat ? wE : null,
            maskAttributeFn: iE,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...FE, (mE = EE.ownOrigins, `img[src^="http"]${mE.map((EE=>`:not([src^="${EE}/"])`)).join("")}`)].join(", "),
            maskTextSelector: EE.showsChat ? KE : `${KE}, ${fE}`,
            maskAttributeFn: NE,
            maskInputFn: EE.showsInputs ? xE : null
          }
        };
        var mE
      }(EE);
      return {
        api_host: EE.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: EE.recordingId,
          isIdentifiedID: !1,
          sessionID: EE.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...DE],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: EE.allowAutomatedBrowsers,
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
        enable_recording_console_log: mE.enable_recording_console_log,
        before_send: mE => {
          const XE = bE(mE);
          return null === XE || (EE.anonymised && BE(XE), "$snapshot" === XE.event ? function(EE, mE) {
            const {
              $snapshot_data: XE,
              $window_id: uE
            } = EE.properties;
            try {
              mE({
                windowId: uE,
                events: XE
              })
            } catch (OE) {
              console.error("Session replay couldn't take a page recording batch.", OE)
            }
          }(XE, EE.onDomBatch) : EE.onTimelineEvent(XE)), null
        },
        disable_session_recording: !EE.recordDom,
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
          ...mE.session_recording
        }
      }
    }

    function vE() {
      return window.__PosthogExtensions__
    }
    var nE = XE(5901),
      VE = XE(6853),
      YE = XE(5856),
      kE = XE(974),
      rE = XE(981),
      ZE = XE(5883),
      dE = XE(2322),
      aE = XE(10222),
      tE = XE(10217),
      Em = XE(129),
      mm = XE(992),
      Xm = XE(1101),
      um = XE(1001),
      Om = XE(6887);
    const pm = /^\d{1,10}$/,
      lm = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Um(EE) {
      return Object.fromEntries(EE.filter((EE => null !== EE[1] && "" !== EE[1])))
    }

    function Dm() {
      var EE;
      const mE = (0, mm.c)();
      return Um([
        ["device_pixel_ratio", Math.round(100 * (0, um.f)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (EE = ["rec2020", "p3"].find((EE => matchMedia(`(color-gamut: ${EE})`).matches))) && void 0 !== EE ? EE : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, Em.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === mE ? null : mE]
      ])
    }

    function qm() {
      const EE = (0, Em.getGpuVendor)();
      return Um([
        ["gpu_vendor", EE],
        ["gpu_family", (0, rE.w)()],
        ["gpu_class", (0, kE.p)(EE)],
        ["gpu_model", (0, rE.z)()]
      ])
    }

    function Cm(EE) {
      return void 0 !== EE && lm.test(EE) ? EE : null
    }
    class Im {
      constructor(EE) {
        this.replay = EE, this.refreshHz = null
      }
      start() {
        Promise.all([(0, tE.b)(), (0, Om.u)()]).then((EE => {
          let [mE] = EE;
          this.tag(function(EE) {
            var mE, XE;
            const uE = (0, Em.getOperatingSystem)(),
              OE = Cm(null === EE || void 0 === EE ? void 0 : EE.platformVersion),
              pE = null === EE ? null : (0, aE.b)(EE),
              lE = Cm(null === pE || void 0 === pE ? void 0 : pE.version),
              UE = (0, aE.j)({
                os: uE,
                userAgent: navigator.userAgent,
                agent: (0, Em.getUserAgentDetails)(),
                appIosVersion: Xm.i,
                hintsPlatformVersion: null !== OE && void 0 !== OE ? OE : void 0
              }),
              DE = "none" === UE.source || "frozen_user_agent" === UE.source ? null : UE;
            return Um([
              ["android_model", (0, Om.e)()],
              ["cpu_architecture", (0, Om.k)()],
              ["os_bitness", "32" === (null === EE || void 0 === EE ? void 0 : EE.bitness) || "64" === (null === EE || void 0 === EE ? void 0 : EE.bitness) ? EE.bitness : null],
              ["browser_full_version", null !== pE && null !== lE ? `${pE.brand.slice(0,40)} ${lE}` : null],
              ["real_os_version", null !== (mE = null === DE || void 0 === DE ? void 0 : DE.version) && void 0 !== mE ? mE : null],
              ["real_os_version_source", null !== (XE = null === DE || void 0 === DE ? void 0 : DE.source) && void 0 !== XE ? XE : null],
              ["windows_release", "windows" === uE && null !== OE ? (0, aE.k)(OE) : null]
            ])
          }("string" === typeof mE ? null : mE))
        })), dE.appBridge.ready.then((() => {
          this.tag(function() {
            var EE, mE;
            const XE = null !== (EE = null === (mE = dE.appBridge.appHello) || void 0 === mE ? void 0 : mE.build) && void 0 !== EE ? EE : "";
            return Um([
              ["app_version", (0, VE.c)()],
              ["app_build", pm.test(XE) ? XE : null]
            ])
          }())
        })), (0, ZE.p)((EE => {
          this.onAnalyticsUpdate(EE)
        }))
      }
      onAnalyticsUpdate(EE) {
        const mE = (0, nE.i)(EE, "Sl");
        if (void 0 === mE) return;
        const XE = Math.round(mE);
        XE !== this.refreshHz && (this.refreshHz = XE, this.tag(Um([
          ["refresh_hz", XE],
          ["refresh_hz_band", (0, YE.n)(XE)]
        ])))
      }
      tag(EE) {
        Object.keys(EE).length > 0 && this.replay.setSessionProperties(EE)
      }
    }
    var cm = XE(765),
      Lm = XE(848);

    function Mm() {
      var EE;
      const mE = navigator,
        XE = new Date;
      return {
        local_hour: XE.getHours(),
        local_weekday: XE.getDay(),
        ...mE.hardwareConcurrency ? {
          cpu_cores: mE.hardwareConcurrency
        } : {},
        ...mE.deviceMemory ? {
          device_memory_gb: mE.deviceMemory
        } : {},
        ...null !== (EE = mE.connection) && void 0 !== EE && EE.effectiveType ? {
          network_type: mE.connection.effectiveType
        } : {},
        ...Dm()
      }
    }

    function em(EE) {
      var mE;
      const XE = EE.tags;
      return {
        panel_entry_reason: null !== (mE = XE.recording_reason) && void 0 !== mE ? mE : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === XE.sample_rate ? {} : {
          panel_entry_sample_rate: XE.sample_rate
        }
      }
    }

    function Am(EE, mE) {
      return {
        recording_id: EE.recordingId,
        recording_scopes: EE.scopes.join(","),
        dom_recorded: mE
      }
    }

    function Pm(EE, mE) {
      const XE = {};
      for (const [uE, OE] of Object.entries(mE)) XE[`${EE}${uE}`] = OE;
      return XE
    }
    var om = XE(1246),
      Jm = XE(7318);
    class Tm {
      constructor(EE) {
        this.options = EE, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(EE, mE) {
        this.evictExpired(EE, mE);
        let XE = this.buckets.get(EE);
        var uE, OE;
        (void 0 === XE || mE - XE.startMs >= this.options.windowMs) && (XE = {
          startMs: mE,
          count: 0,
          suppressed: null !== (uE = null === (OE = XE) || void 0 === OE ? void 0 : OE.suppressed) && void 0 !== uE ? uE : 0
        }, this.buckets.set(EE, XE));
        if (XE.count >= this.options.maxPerWindow) return XE.suppressed++, null;
        XE.count++;
        const pE = XE.suppressed;
        return XE.suppressed = 0, pE
      }
      evictExpired(EE, mE) {
        if (!(mE - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = mE;
          for (const [XE, uE] of this.buckets) {
            const OE = (mE - uE.startMs) / this.options.windowMs;
            XE !== EE && OE >= (0 === uE.suppressed ? 1 : 10) && this.buckets.delete(XE)
          }
        }
      }
    }

    function ym(EE, mE, XE) {
      const uE = new URL(EE);
      return uE.pathname = `${uE.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(mE)}`, uE.searchParams.set("timestamp", String(Math.round(XE - 5e3))), uE.toString()
    }
    class bm {
      constructor(EE) {
        this.options = EE, this.throttle = new Tm({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(EE, mE) {
        const XE = Date.now(),
          uE = this.throttle.allow("logged", XE);
        var OE;
        null !== uE && this.options.captureError(EE.message || EE.name, {
          error_name: EE.name || null,
          error_fingerprint: null !== (OE = mE.fingerprint) && void 0 !== OE ? OE : null,
          suppressed_since_last: uE
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: ym(this.options.dashboardHost, this.options.getSessionId(), XE)
          } : {}
        }
      }
    }

    function Hm(EE) {
      return EE < 50 ? "<50" : EE < 100 ? "50-100" : EE < 200 ? "100-200" : EE < 400 ? "200-400" : "400+"
    }
    class hm {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(EE, mE) {
        this.gamesJoined.includes(EE) || this.gamesJoined.push(EE), null === this.firstGame && (this.firstGame = {
          joinedAtMs: mE,
          leftAtMs: null
        })
      }
      gameLeft(EE) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = EE)
      }
      setFlag(EE) {
        return !this.flags.has(EE) && (this.flags.add(EE), !0)
      }
      setFpsTags(EE) {
        this.fpsTags = EE
      }
      addHitch(EE) {
        return !(EE <= this.maxHitchMs) && (this.maxHitchMs = EE, !0)
      }
      addPingSample(EE) {
        const mE = this.pingTags();
        this.pingSumMs += EE, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, EE);
        const XE = this.pingTags();
        return (null === mE || void 0 === mE ? void 0 : mE.ping_avg_bucket) !== (null === XE || void 0 === XE ? void 0 : XE.ping_avg_bucket) || (null === mE || void 0 === mE ? void 0 : mE.ping_max_bucket) !== (null === XE || void 0 === XE ? void 0 : XE.ping_max_bucket)
      }
      addUnboundKeyPresses(EE) {
        for (const [XE, uE] of EE) {
          var mE;
          this.unboundKeyPresses.set(XE, (null !== (mE = this.unboundKeyPresses.get(XE)) && void 0 !== mE ? mE : 0) + uE)
        }
      }
      setPointerDevice(EE) {
        const mE = EE !== this.pointerDevice;
        return this.pointerDevice = EE, mE
      }
      toProperties() {
        var EE;
        let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (EE = this.gamesJoined[0]) && void 0 !== EE ? EE : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(mE),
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
        let EE = 0,
          mE = "",
          XE = 0;
        for (const [uE, OE] of this.unboundKeyPresses) EE += OE, (OE > XE || OE === XE && uE < mE) && (mE = uE, XE = OE);
        return {
          unbound_key_presses: EE,
          top_unbound_key: mE
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Hm(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Hm(this.maxPingMs)
        }
      }
      isQuickQuit(EE) {
        var mE;
        if (null === this.firstGame) return !1;
        const XE = null !== (mE = this.firstGame.leftAtMs) && void 0 !== mE ? mE : EE;
        return null !== XE && XE - this.firstGame.joinedAtMs < uE.t
      }
    }
    var jm = XE(441),
      zm = XE(775),
      Qm = XE(460),
      Sm = XE(1362),
      im = XE(769),
      sm = XE(25),
      Rm = XE(2630),
      Bm = XE(1824),
      fm = XE(33),
      Km = XE(1817),
      gm = XE(1661),
      Wm = XE(2041),
      xm = XE(3012),
      Nm = XE(2200),
      Fm = XE(42411),
      wm = XE(42403),
      Gm = XE(1740);
    class nm {
      constructor(EE, mE, XE) {
        this.replay = EE, this.quitContext = mE, this.flows = XE, this.errorThrottle = new Tm({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Tm({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (EE => {
            const mE = EE.error;
            this.captureError("error", EE.message, EE.filename ? `${EE.filename}:${EE.lineno}:${EE.colno}` : null, mE instanceof Error ? mE.name : null, (0, wm.b)(EE))
          })), window.addEventListener("unhandledrejection", (EE => {
            const mE = EE.reason;
            this.captureError("unhandled_rejection", mE instanceof Error ? mE.message : String(mE), null, mE instanceof Error ? mE.name : null, (0, wm.b)(EE))
          })), fm.n.subscribe("unrecoverableError", (EE => {
            this.captureError("unrecoverable", EE, null, null, !0)
          })),
          function(EE) {
            var mE, XE;
            if ("undefined" === typeof PerformanceObserver || null === (mE = null === (XE = PerformanceObserver.supportedEntryTypes) || void 0 === XE ? void 0 : XE.includes("long-animation-frame")) || void 0 === mE || !mE) return;
            let uE = null;
            new PerformanceObserver((mE => {
              for (const pE of mE.getEntries()) {
                var XE, OE;
                const mE = pE,
                  lE = !(null !== uE && mE.startTime - uE.endMs < 50) || mE.duration >= 3 * (null !== (XE = null === (OE = uE) || void 0 === OE ? void 0 : OE.durationMs) && void 0 !== XE ? XE : 0);
                uE = {
                  endMs: mE.startTime + mE.duration,
                  durationMs: mE.duration
                }, !document.hidden && mE.duration >= 100 && lE && EE({
                  frameMs: mE.duration,
                  mainThreadMs: (0, Gm.o)(mE)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((EE => {
            this.onFrameHitch(EE)
          }))
      }
      attachToRender() {
        var EE;
        if (this.attachedToRender) return;
        const mE = (0, gm.fb)().gameRender();
        if (null === mE) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", mE.renderer]
          ]),
          ...qm()
        });
        const XE = null !== (EE = mE.contextEvents) && void 0 !== EE ? EE : mE.canvas;
        XE.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), XE.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(EE, mE, XE, OE, pE) {
        const lE = JE(mE).slice(0, 300);
        pE && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const UE = this.errorThrottle.allow(`${EE}:${lE}`, Date.now());
        null !== UE && (this.replay.captureClientError(EE, lE, {
          source: XE,
          error_name: OE,
          suppressed_since_last: UE
        }), this.replay.addReplayMarker(uE.s.error, {
          kind: EE,
          message: lE
        }))
      }
      onFrameHitch(EE) {
        let {
          frameMs: mE,
          mainThreadMs: XE
        } = EE;
        const uE = this.flows.stay;
        if (null === uE || null === uE.playableAtMs || performance.now() - uE.playableAtMs < 2e3) return;
        (0, Nm.v)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(mE));
        const OE = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== OE && this.replay.capture("frame_hitch", {
          Rl: Math.round(mE),
          main_thread_ms: Math.round(XE),
          game_name_with_variation: uE.name,
          suppressed_since_last: OE
        })
      }
    }
    var Vm = XE(9625),
      Ym = XE(452),
      km = XE(1401);
    class rm {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = EE, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === mE ? 1 / 0 : EE.indexOf(mE)
      }
      reach(EE) {
        const mE = this.steps.indexOf(EE);
        if (mE > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, mE), null;
        const XE = mE === this.gateIndex ? Math.max(mE, this.heldIndex) : mE;
        return XE <= this.furthestIndex ? null : (this.furthestIndex = XE, XE)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Zm = {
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
    class dm {
      constructor(EE) {
        this.threshold = EE, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(EE) {
        const {
          count: mE,
          windowMs: XE
        } = this.threshold;
        if (!this.armed && EE - this.lastAtMs >= XE && (this.armed = !0), this.lastAtMs = EE, !this.armed) return !1;
        for (this.times.push(EE); this.times.length > 0 && EE - this.times[0] >= XE;) this.times.shift();
        return !(this.times.length < mE) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class am {
      constructor(EE) {
        this.onSignal = EE, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [mE, XE] of Object.entries(Zm)) this.bursts.set(mE, new dm(XE))
      }
      note(EE, mE) {
        if (this.bursts.get(EE).note(mE)) {
          const {
            count: mE,
            windowMs: XE
          } = Zm[EE];
          this.signal(EE, mE, XE)
        }
      }
      checkIdle(EE) {
        let {
          nowMs: mE,
          lastInputAtMs: XE,
          pointerLocked: uE,
          playable: OE,
          visible: pE
        } = EE;
        mE - (null !== XE && void 0 !== XE ? XE : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && uE && OE && pE && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const mE = EE && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (EE ? 1 : 0),
          frustration_signals: mE.join(",")
        }
      }
      signal(EE, mE, XE) {
        this.signalCount++, this.seen.includes(EE) || this.seen.push(EE), this.onSignal(EE, mE, XE)
      }
    }
    const tm = Vm.j.indexOf("first_input"),
      EX = Vm.j.indexOf("first_move"),
      mX = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class XX {
      constructor(EE, mE, XE) {
        this.replay = EE, this.quitContext = mE, this.deps = XE, this.ladder = new rm(Vm.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Tm({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new lE(EE), this.frustration = new am(((EE, mE, XE) => {
          this.onFrustration(EE, mE, XE)
        })), mE.setFlowProperties((EE => this.quitProperties(EE)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var EE;
        this.reachStep("page_loaded"), fm.n.subscribe("sessionReplayStayOpened", (EE => {
          this.resendStay(EE)
        })), fm.n.subscribe("pointerLockUpdate", (EE => {
          this.pointerLockChanged(EE)
        })), fm.n.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), fm.n.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), fm.n.subscribe("controlsTutorialShown", (EE => {
          this.controlsTutorialShown(EE)
        })), fm.n.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), fm.n.subscribe("appManagerUpdated|menuStack", (EE => {
          this.menuStackChanged(EE)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (EE = (0, Fm.c)()) || void 0 === EE || EE.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(EE, mE, XE) {
        const uE = XE && mE === this.lastGameName;
        this.lastGameName = mE, this.stopWatchingMoves();
        const OE = {
          name: mE,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new rm(Vm.j, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = OE, this.reachStayStep("joined"), EE >= 2 && !uE && this.reachStep("second_game"), OE
      }
      gamePlayable() {
        const EE = this.currentStay;
        null !== EE && (EE.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const EE = this.currentStay;
        null === EE || null === EE.playableAtMs || EE.ladder.furthestStepIndex >= tm || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      KI() {
        var EE, mE, XE;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (EE = this.quitContext.getLastInputAtMs()) && void 0 !== EE ? EE : 0, null !== (mE = null === (XE = this.currentStay) || void 0 === XE ? void 0 : XE.playableAtMs) && void 0 !== mE ? mE : 0),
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
          input: mX[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(EE) {
        const mE = this.menuStack;
        this.menuStack = EE;
        const XE = (0, km.N)(EE);
        if (null === XE || mE.includes(XE)) return;
        if ("dialog" === XE.kind) return void this.menuOpened(XE.menu, "inventory" === XE.menu ? "first_inventory_open" : null);
        const uE = "pause" === XE.kind || XE.page === Ym.o.SETTINGS;
        this.menuOpened("pause" === XE.kind ? "pause" : XE.page, uE ? "first_settings_open" : null), uE && !(0, km.h)(mE) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(EE) {
        EE ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(EE) {
        const mE = `controls_tutorial_${EE}`;
        this.activations.has(mE) || (this.activations.add(mE), this.replay.capture("controls_tutorial_shown", {
          tutorial: EE,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const EE = this.currentStay;
        null !== EE && EE.unboundKeyPresses < Vm.n && (EE.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: EE.unboundKeyPresses
        }))
      }
      noteFrustration(EE) {
        this.frustration.note(EE, this.deps.now())
      }
      quitProperties(EE) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(EE),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var EE;
        return {
          furthest_step: null !== (EE = this.ladder.furthest) && void 0 !== EE ? EE : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(EE) {
        null !== this.ladder.reach(EE) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(uE.s.step, {
          step: Vm.d.indexOf(EE)
        }))
      }
      resendStay(EE) {
        const mE = this.currentStay;
        var XE;
        null !== mE && mE.name === EE && this.deps.publishStayProgress({
          furthestStep: null !== (XE = mE.ladder.furthest) && void 0 !== XE ? XE : void 0,
          unboundKeyPresses: mE.unboundKeyPresses
        })
      }
      reachStayStep(EE) {
        var mE;
        const XE = null === (mE = this.currentStay) || void 0 === mE ? void 0 : mE.ladder;
        void 0 !== XE && null !== XE.reach(EE) && this.deps.publishStayProgress({
          furthestStep: XE.furthest
        })
      }
      menuOpened(EE, mE) {
        this.replay.capture("menu_opened", {
          menu: EE
        }), null !== mE && this.activate(mE)
      }
      activate(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(EE) || (this.activations.add(EE), this.replay.capture(EE, {
          ...mE,
          ...this.timing()
        }))
      }
      timing() {
        var EE, mE;
        const XE = this.deps.now(),
          uE = null !== (EE = null === (mE = this.currentStay) || void 0 === mE ? void 0 : mE.playableAtMs) && void 0 !== EE ? EE : null;
        return {
          ms_since_page_load: Math.round(XE),
          ms_since_playable: null === uE ? null : Math.round(XE - uE)
        }
      }
      onFrustration(EE, mE, XE) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(uE.s.frustration, {
          signal: Vm.g.indexOf(EE)
        });
        const OE = this.frustrationThrottle.allow(EE, Date.now());
        null !== OE && this.replay.capture("frustration_signal", {
          signal: EE,
          count: mE,
          window_ms: XE,
          suppressed_since_last: OE
        })
      }
      watchMoves() {
        var EE, mE;
        if (0 === this.moveSubscriptions.length && (null !== (EE = null === (mE = this.currentStay) || void 0 === mE ? void 0 : mE.ladder.furthestStepIndex) && void 0 !== EE ? EE : 1 / 0) < EX) {
          const EE = () => {
            this.moved()
          };
          this.moveSubscriptions = [fm.n.subscribe("usedKeyboard", EE), fm.n.subscribe("stickMoved", EE)]
        }
      }
      stopWatchingMoves() {
        for (const EE of this.moveSubscriptions) fm.n.unsubscribe(EE);
        this.moveSubscriptions = []
      }
    }
    const uX = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      OX = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function pX(EE) {
      var mE;
      return null !== (mE = OX.find((mE => EE.includes(mE)))) && void 0 !== mE ? mE : "none"
    }

    function lX(EE, mE, XE) {
      return null !== EE && mE - EE < XE
    }
    class UX {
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
      setFlowProperties(EE) {
        this.flowProperties = EE
      }
      noteInput(EE) {
        this.history.lastInputAtMs = EE
      }
      noteHitch(EE) {
        this.history.lastHitchAtMs = EE
      }
      noteDeath(EE) {
        this.history.lastDeathAtMs = EE
      }
      noteError(EE) {
        this.history.lastErrorAtMs = EE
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
      noteAdFinished(EE) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = EE
      }
      noteLoadStep(EE) {
        this.lastLoadStep = EE
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(EE) {
        const mE = function(EE, mE) {
            var XE, uE;
            const OE = [];
            return lX(mE.lastHitchAtMs, EE.nowMs, 15e3) && OE.push("quit_after_hitch"), lX(mE.lastDeathAtMs, EE.nowMs, 15e3) && OE.push("quit_after_death"), EE.loading ? OE.push("quit_during_load") : "page" !== EE.quitFrom || EE.inGame && !EE.menuOpen || OE.push("quit_in_menu"), lX(null !== (XE = mE.lastInputAtMs) && void 0 !== XE ? XE : 0, EE.nowMs, 6e4) || OE.push("quit_idle"), (!0 === mE.adPlaying || lX(null !== (uE = mE.lastAdFinishedAtMs) && void 0 !== uE ? uE : null, EE.nowMs, 3e4)) && OE.push("quit_after_ad"), OE
          }(EE, this.history),
          XE = function(EE, mE) {
            var XE;
            return lX(mE.lastDeathAtMs, EE, 1e4) || lX(null !== (XE = mE.lastErrorAtMs) && void 0 !== XE ? XE : null, EE, 1e4)
          }(EE.nowMs, this.history),
          uE = {
            quit_from: EE.quitFrom,
            in_game: EE.inGame,
            quit_reasons: mE.join(","),
            quit_reason: pX(mE),
            rage_quit: XE,
            ...this.flowProperties(XE)
          };
        var OE;
        mE.includes("quit_during_load") && (uE.last_load_step = null !== (OE = this.lastLoadStep) && void 0 !== OE ? OE : "none");
        null !== EE.gameName && (uE.game_name_with_variation = EE.gameName, uE.game_name = (0, Qm.Ab)(EE.gameName));
        for (const pE of uX) uE[pE] = mE.includes(pE);
        return {
          reasons: mE,
          properties: uE
        }
      }
    }
    class DX {
      constructor(EE) {
        this.deps = EE, this.quitContext = new UX, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(EE) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", EE)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(EE) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: EE
        })
      }
      gameLeft(EE) {
        const mE = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          XE = this.switching,
          uE = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === EE) return;
        if (XE || (this.loading = !1), mE) return void this.quitContext.forgetGame();
        const OE = this.quitContext.quit({
          quitFrom: "game",
          gameName: EE,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: uE,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), XE ? this.captureSwitch(OE) : this.startPendingQuit(OE)
      }
      gameReplayOpened(EE) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(EE), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: EE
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
      pageHidden(EE) {
        if (this.exited) return;
        this.exited = !0;
        const mE = this.pendingQuit;
        null !== mE && (clearTimeout(mE.timer), this.pendingQuit = null, this.deps.onGameQuit(mE.quit), this.deps.captureOnExit("quit_context", mE.quit.properties, mE.atEpochMs));
        const XE = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          uE = this.quitContext.quit(XE);
        this.inGame && this.deps.onGameQuit(uE), this.deps.captureOnExit("quit_context", {
          ...EE,
          ...uE.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(EE) {
        this.resolvePendingQuitAsSwitch();
        const mE = {
          quit: EE,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === mE && (this.pendingQuit = null, this.deps.onGameQuit(EE), this.deps.capture("quit_context", EE.properties, mE.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = mE
      }
      resolvePendingQuitAsSwitch() {
        const EE = this.pendingQuit;
        null !== EE && (clearTimeout(EE.timer), this.pendingQuit = null, "string" === typeof EE.quit.properties.game_name_with_variation && this.captureSwitch(EE.quit))
      }
      captureSwitch(EE) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: EE.properties.game_name_with_variation,
          from_game_name: EE.properties.game_name,
          after_death: EE.reasons.includes("quit_after_death"),
          after_hitch: EE.reasons.includes("quit_after_hitch")
        })
      }
    }
    var qX = XE(9635);
    class CX {
      constructor(EE) {
        this.replay = EE, this.pointerLockThrottle = new Tm({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(EE) {
        EE.onUnboundKey((EE => {
          this.onUnboundKey(EE)
        })), EE.onPointerLock((EE => {
          const mE = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== mE && this.replay.capture("pointer_lock_changed", {
            locked: EE,
            in_game: "inGame" === sm.e.get("gameState"),
            menu_open: (0, Nm.v)(),
            suppressed_since_last: mE
          })
        })), fm.n.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(EE) {
        var mE, XE;
        const uE = (0, Km.d)().gameNameWithVariation;
        uE !== this.game && (this.flush(!1), this.game = uE);
        const OE = null !== (mE = (0, qX.f)(EE)) && void 0 !== mE ? mE : EE;
        this.counts.set(OE, (null !== (XE = this.counts.get(OE)) && void 0 !== XE ? XE : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(EE) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const mE = (XE = this.counts, [...XE].sort(((EE, mE) => mE[1] - EE[1] || (EE[0] < mE[0] ? -1 : 1))));
        var XE;
        let uE = 0;
        for (const [, pE] of mE) uE += pE;
        const OE = {
          key_counts: Object.fromEntries(mE),
          keys: mE.map((EE => {
            let [mE] = EE;
            return mE
          })).join(","),
          top_key: mE[0][0],
          presses: uE,
          game_name: null === this.game ? null : (0, Qm.Ab)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), EE ? this.replay.captureOnExit("unbound_keys", OE) : this.replay.capture("unbound_keys", OE)
      }
    }
    var IX = XE(739);

    function cX(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = IX.o[EE]) || void 0 === XE ? void 0 : XE.toLowerCase()) && void 0 !== mE ? mE : String(EE)
    }
    class LX {
      constructor(EE, mE) {
        this.replay = EE, this.quitContext = mE, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(EE) {
        if (this.steps.has(EE)) return;
        const mE = performance.now();
        this.steps.set(EE, mE);
        const XE = cX(EE);
        this.quitContext.noteLoadStep(XE), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: XE,
          step_number: EE,
          ms_since_page_load: Math.round(mE),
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
        let EE = null,
          mE = null;
        for (const [uE, OE] of [...this.steps].sort(((EE, mE) => EE[1] - mE[1]))) null !== mE && (null === EE || OE - mE > EE.ms) && (EE = {
          step: uE,
          ms: OE - mE
        }), mE = OE;
        const XE = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: XE,
          slowest_load_step: null === EE ? null : cX(EE.step),
          slowest_load_step_ms: null === EE ? null : Math.round(EE.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var MX = XE(799);
    class eX {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(EE) {
        if (this.events++, 0 !== EE.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: mE,
            deltaY: XE
          } = EE;
          0 === mE || 0 === XE || EE.shiftKey || this.diagonals++, 0 !== XE && this.addPixelStep(Math.abs(XE))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(EE) {
        this.pixelEvents++, 0 === this.notch && EE >= 10 && (this.notch = EE), (EE >= 2 && EE === this.previousDelta || this.isWholeNotches(EE)) && this.mouseLikeEvents++, this.previousDelta = EE
      }
      isWholeNotches(EE) {
        if (0 === this.notch || EE < 10) return !1;
        const mE = EE > this.notch ? EE / this.notch : this.notch / EE;
        return Math.abs(mE - Math.round(mE)) < .02
      }
      decide() {
        const EE = this.pixelEvents >= 20,
          mE = this.sawPinchGesture || this.diagonals > 0,
          XE = this.sawPinchGesture || this.diagonals >= 3 || EE && this.mouseLikeEvents <= .3 * this.pixelEvents,
          uE = this.lineEvents >= 3 || EE && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return XE && this.lineEvents > 0 || uE && mE ? "unknown" : XE ? "touchpad" : uE ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class AX {
      constructor(EE) {
        this.replay = EE, this.classifier = new eX, this.listening = new AbortController
      }
      start() {
        const EE = (0, MX.d)();
        if ("touchOnly" === EE) return;
        const mE = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (EE => {
          this.settle(this.classifier.addWheel(EE))
        }), mE), "mouseOnly" === EE && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), mE)
      }
      settle(EE) {
        null !== EE && (this.listening.abort(), this.replay.setPointerDevice(EE))
      }
    }
    const PX = ["keydown", "pointerdown", "touchstart"];

    function oX() {
      return performance.getEntriesByType("navigation")[0]
    }
    class JX {
      constructor(EE) {
        this.replay = EE, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(EE) {
            var mE;
            let XE = !1;
            const uE = (mE, uE, OE) => {
              XE || (XE = !0, EE(mE, uE, OE))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (mE = PerformanceObserver.supportedEntryTypes) && void 0 !== mE && mE.includes("first-input")) {
              const EE = new PerformanceObserver((mE => {
                const [XE] = mE.getEntries();
                EE.disconnect(), uE(XE.name, XE.startTime, !0)
              }));
              return void EE.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const OE = new AbortController,
              pE = EE => {
                OE.abort(), uE(EE.type, EE.timeStamp, !1)
              };
            for (const lE of PX) window.addEventListener(lE, pE, {
              capture: !0,
              passive: !0,
              signal: OE.signal
            })
          }(((EE, mE, XE) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", EE],
              ["ms_since_page_load", Math.round(mE)],
              ["buffered", XE]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(EE, mE) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", EE],
          ["ms_since_playable", Math.round(performance.now() - mE)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const EE = oX(),
          mE = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: EE ? Math.round(EE.responseStart) : null,
          first_contentful_paint_ms: mE ? Math.round(mE.startTime) : null,
          dom_content_loaded_ms: null !== EE && void 0 !== EE && EE.domContentLoadedEventEnd ? Math.round(EE.domContentLoadedEventEnd) : null,
          transfer_kb: EE ? Math.round(EE.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const XE = () => {
          var EE, mE;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (EE = null === (mE = oX()) || void 0 === mE ? void 0 : mE.loadEventStart) && void 0 !== EE ? EE : performance.now())
          })
        };
        "complete" === document.readyState ? XE() : window.addEventListener("load", XE, {
          once: !0
        })
      }
    }
    class TX {
      constructor(EE, mE) {
        this.replay = EE, this.quitContext = mE, this.settings = sm.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        fm.n.subscribe("purchaseStarted", (EE => {
          let {
            product: mE
          } = EE;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: mE
          })
        })), fm.n.subscribe("purchaseEnded", (EE => {
          let {
            outcome: mE
          } = EE;
          this.replay.capture("purchase_ended", {
            outcome: mE
          })
        })), fm.n.subscribe("adRequested", (EE => {
          let {
            adKind: mE,
            provider: XE
          } = EE;
          this.adRequest = {
            adKind: mE,
            provider: XE,
            atMs: performance.now()
          }
        })), fm.n.subscribe("appManagerUpdated|soundOnFromAd", (EE => {
          EE && null !== this.playingAd ? this.onAdFinished() : EE || null !== this.playingAd || this.onAdStarted()
        })), fm.n.subscribe("appManagerUpdated|clientEscMenuOptions", (EE => {
          sm.e.isApplyingDefaults ? this.settings = EE : this.onSettingsChanged(EE)
        }))
      }
      onAdStarted() {
        var EE, mE;
        const XE = performance.now(),
          uE = null !== this.adRequest && XE - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (EE = null === uE || void 0 === uE ? void 0 : uE.adKind) && void 0 !== EE ? EE : "unknown",
          provider: null !== (mE = null === uE || void 0 === uE ? void 0 : uE.provider) && void 0 !== mE ? mE : null,
          startedAtMs: XE
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, XE))
      }
      onAdFinished() {
        const EE = performance.now(),
          mE = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(EE), this.replay.capture("ad_finished", {
          ...this.adProperties(mE, EE),
          ad_ms: Math.round(EE - mE.startedAtMs)
        })
      }
      adProperties(EE, mE) {
        return {
          ad_kind: EE.ad_kind,
          provider: EE.provider,
          minutes_since_page_load: Math.floor(mE / 6e4),
          in_game: "inGame" === sm.e.get("gameState")
        }
      }
      onSettingsChanged(EE) {
        Object.assign(this.pendingSettings, function(EE, mE) {
          const XE = {};
          for (const uE of Object.keys(mE)) EE[uE] !== mE[uE] && (XE[uE] = mE[uE]);
          return XE
        }(this.settings, EE)), this.settings = EE, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function yX(EE) {
      switch ((0, jm.m)(EE)) {
        case zm.e.DISCORD_GUILD:
          return "discord_guild";
        case zm.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, jm.y)(EE) ? "public" : "private"
      }
    }
    class bX {
      constructor(EE) {
        this.replay = EE, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new JX(EE), this.leaves = new DX({
          capture: (mE, XE, uE) => {
            void 0 === uE ? EE.capture(mE, XE) : EE.captureAt(mE, XE, uE)
          },
          captureOnExit: (mE, XE, uE) => {
            EE.captureOnExit(mE, XE, uE)
          },
          onGameQuit: EE => {
            let {
              reasons: mE,
              properties: XE
            } = EE;
            const uE = XE.game_name_with_variation;
            fm.n.DI("sessionReplayGameQuit", {
              reasons: mE,
              gameName: "string" === typeof uE ? uE : null
            })
          },
          isMenuOpen: Nm.v,
          isJoinAbandoned: xm.c,
          now: () => performance.now()
        }), this.joinLoad = new LX(EE, this.leaves.quitContext), this.flows = function(EE, mE) {
          return new XX(EE, mE, {
            now: () => performance.now(),
            isTouchScreen: () => sm.e.get("isTouchScreen"),
            getInputDevice: () => sm.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: EE => {
              fm.n.DI("sessionReplayStayProgress", EE)
            }
          })
        }(EE, this.leaves.quitContext), this.health = new nm(EE, this.leaves.quitContext, this.flows)
      }
      start() {
        const EE = (0, Fm.c)(),
          mE = new CX(this.replay);
        null !== EE && mE.start(EE), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const XE = sm.e.get("gameState");
        "inGame" === XE ? this.joinConnectedGame() : "loadingScreen" !== XE && "findingLobby" !== XE || this.leaves.joinStarted(), this.subscribeToGameFlow(), new TX(this.replay, this.leaves.quitContext).start(), new AX(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, gm.W)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.Ry()
        }), 1e3), window.addEventListener("pagehide", (() => {
          mE.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (EE => {
          EE.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const EE = EE => {
          var mE, XE;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(EE.timeStamp), this.flows.input();
          const uE = null !== (mE = null === (XE = this.flows.stay) || void 0 === XE ? void 0 : XE.playableAtMs) && void 0 !== mE ? mE : null;
          this.pageEvents.firstInGameInputSent || null === uE || this.pageEvents.onFirstInGameInput(EE.type, uE)
        };
        for (const mE of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(mE, EE, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        fm.n.subscribe("joinedGame", (EE => {
          let {
            gameNameWithVariation: mE,
            lobbyName: XE
          } = EE;
          (0, xm.c)() || this.onJoinedGame(mE, XE)
        })), fm.n.subscribe("leaveGame", (() => {
          var EE, mE;
          const XE = null !== (EE = null === (mE = this.flows.stay) || void 0 === mE ? void 0 : mE.name) && void 0 !== EE ? EE : null;
          this.onLeftGame(), this.leaves.gameLeft(XE)
        })), fm.n.subscribe("replayViewer|replayLoaded", (() => {
          const EE = this.flows.stay;
          null !== EE && (this.onLeftGame(), this.leaves.gameReplayOpened(EE.name))
        })), fm.n.subscribe("matchmakeAndPlayStepCompleted", (EE => {
          let {
            step: mE
          } = EE;
          this.joinLoad.stepCompleted(mE)
        })), fm.n.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), fm.n.subscribe("joinFailed", (EE => {
          let {
            step: mE,
            severity: XE
          } = EE;
          this.leaves.joinFailed({
            step: mE,
            severity: XE,
            game_name_with_variation: (0, Km.d)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), fm.n.subscribe("kickedForAfk", (() => {
          var EE, mE;
          this.leaves.kickedForAfk(null !== (EE = null === (mE = this.flows.stay) || void 0 === mE ? void 0 : mE.name) && void 0 !== EE ? EE : null)
        })), fm.n.subscribe("unwantedLeftGame", (EE => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: EE.reason,
            can_reconnect: EE.canReconnect,
            automatically_reconnect: EE.automaticallyReconnect,
            requires_refresh: EE.requiresRefresh
          })
        })), fm.n.subscribe("appManagerUpdated|gameState", (EE => {
          "loadingScreen" === EE ? this.leaves.joinStarted() : "findingLobby" === EE ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: sm.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === EE ? this.onPlayable() : "landingPage" === EE && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), fm.n.subscribe("appManagerUpdated|gameEntrySource", (EE => {
          "autoReconnect" !== EE && "manualReconnect" !== EE || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === EE
          })
        })), fm.n.subscribe("sessionReplayPlayerKill", (EE => {
          let {
            killstreak: mE
          } = EE;
          this.replay.capture("player_kill", {
            killstreak: mE
          })
        }))
      }
      onPlayable() {
        (0, xm.c)() || (0, Km.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Km.e)()) return;
        const {
          gameNameWithVariation: EE,
          lobbyName: mE
        } = (0, Km.d)();
        null !== EE && null !== mE ? this.onJoinedGame(EE, mE) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(EE, mE) {
        this.replay.takeFullSnapshot();
        const XE = (0, jm.y)(mE),
          uE = sm.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, EE, "autoReconnect" === uE || "manualReconnect" === uE), "inGame" === sm.e.get("gameState") && this.flows.gamePlayable();
        const OE = Wm.clientSidePartyStateManager.getPartyInformation(),
          pE = {
            game_name: (0, Qm.Ab)(EE),
            game_name_with_variation: EE,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Sm.g)(EE, XE),
            is_custom_game: (0, im.k)(EE),
            lobby_type: yX(mE),
            in_party: null !== OE,
            party_size: null === OE ? 0 : OE.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(EE, pE), this.replay.capture("game_joined", {
          ...pE,
          entry_source: uE
        }), this.replay.capture("$screen", {
          $screen_name: pE.is_custom_game ? `custom: ${pE.game_analytics_id}` : pE.game_name
        }), this.subscribeToDeaths(EE)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const EE = this.flows.stay;
        null !== EE && (this.replay.capture("game_left", {
          game_name_with_variation: EE.name,
          duration_ms: Date.now() - EE.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(EE) {
        this.unsubscribeDeaths();
        let mE = !0;
        this.unsubscribeDeaths = Rm.gameBridge.subscribe("localPlayerAliveSet", (XE => {
          const OE = mE && !XE;
          if (mE = XE, OE) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [mE, XE, OE] = Rm.gameBridge.lookup("localPos", null), pE = {
              x: Math.round(mE),
              y: Math.round(XE),
              z: Math.round(OE)
            }, lE = this.flows.stay, UE = null === lE ? {} : {
              death_number: ++lE.deaths,
              seconds_since_join: Math.round((Date.now() - lE.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...pE,
              game_name_with_variation: EE,
              ...UE
            }), this.replay.addReplayMarker(uE.s.death, pE)
          }
        }))
      }
      Ry() {
        this.health.attachToRender();
        const EE = performance.now(),
          mE = EE - this.lastTickMs,
          XE = mE <= 5e3,
          OE = this.flows.stay;
        if (null !== OE && null !== OE.playableAtMs && !document.hidden && XE && OE.visiblePlayedMs < 6e4 && (OE.visiblePlayedMs += mE, OE.visiblePlayedMs >= 6e4)) {
          const mE = Math.round(EE);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: OE.name,
            ms_since_page_load: mE,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: mE
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.KI();
        const pE = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(pE && XE && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / mE : null);
        const lE = pE ? (0, Bm.f)() : null;
        var UE;
        (null !== lE && this.replay.addPingSample(lE), this.framesThisTick = 0, this.lastTickMs = EE, this.ticks++, this.ticks % 2 === 0) && (pE && (this.inputSinceActiveMarker || !0 === (null === (UE = (0, Fm.c)()) || void 0 === UE ? void 0 : UE.isHeld())) && this.replay.addReplayMarker(uE.s.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var HX = XE(42370),
      hX = XE(1562),
      jX = XE(1547),
      zX = XE(42376),
      QX = XE(42452);

    function SX(EE) {
      return EE.map((EE => {
        let {
          event: mE
        } = EE;
        return mE.uuid
      }))
    }

    function iX(EE) {
      return EE.length + 64
    }
    async function sX() {
      return new Response("{}")
    }

    function RX(EE, mE, XE, uE) {
      return zX.g.fetch(EE, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: mE,
        signal: (0, hX.y)(3e4)
      }, XE, void 0, uE)
    }
    class BX {
      constructor(EE) {
        var mE, XE, uE, OE;
        let pE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = EE, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (mE = pE.url) && void 0 !== mE ? mE : `${jX.clientSideServerUrls.indexUrl}${HX.p}`, this.post = null !== (XE = pE.post) && void 0 !== XE ? XE : RX, this.isHidden = null !== (uE = pE.isHidden) && void 0 !== uE ? uE : () => "hidden" === document.visibilityState, this.journal = null !== (OE = pE.journal) && void 0 !== OE ? OE : null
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
      add(EE) {
        var mE;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const XE = function(EE) {
            const mE = {
              ...EE.properties
            };
            return void 0 !== EE.$set && (mE.$set = {
              ...EE.properties.$set,
              ...EE.$set
            }), void 0 !== EE.$set_once && (mE.$set_once = {
              ...EE.$set_once,
              ...EE.properties.$set_once
            }), void 0 !== EE.$unset && (mE.$unset = EE.$unset), {
              uuid: EE.uuid,
              event: EE.event,
              timestampMs: EE.timestamp.getTime(),
              properties: JSON.stringify(mE)
            }
          }(EE),
          uE = (0, zX.i)(JSON.stringify(XE));
        XE.properties.length > HX.n || XE.event.length > HX.j || iX(this.uploadToken) + uE > HX.c ? console.warn(`Session replay timeline event ${XE.event.slice(0,HX.j)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: XE,
          bytes: uE,
          attempts: 0
        }), null === (mE = this.journal) || void 0 === mE || mE.timelineQueued(XE), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((EE, mE) => EE.event.timestampMs - mE.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const EE = this.takeBatch();
          this.refusedTokens.has(EE.uploadToken) ? this.settle(EE, EE.events) : this.send(EE, this.unloading || this.isHidden())
        }
      }
      settle(EE, mE) {
        var XE;
        EE.journalled && mE.length > 0 && (null === (XE = this.journal) || void 0 === XE || XE.timelineSettled(SX(mE)))
      }
      rejournal(EE, mE) {
        if (!EE.journalled) {
          EE.journalled = !0;
          for (const {
              event: EE
            }
            of mE) {
            var XE;
            null === (XE = this.journal) || void 0 === XE || XE.timelineQueued(EE)
          }
        }
      }
      trimToCap() {
        var EE;
        let mE = this.retries.length + this.queue.length - 1e3;
        if (mE <= 0) return void(this.overflowWarned = !1);
        const XE = Math.min(mE, this.retries.length),
          uE = this.retries.splice(0, XE);
        mE -= XE, uE.push(...this.queue.splice(0, mE)), null === (EE = this.journal) || void 0 === EE || EE.timelineSettled(SX(uE)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const EE = this.queue.shift(),
          mE = [EE];
        let XE = iX(EE.uploadToken) + EE.bytes;
        for (; this.queue.length > 0 && mE.length < HX.f && this.queue[0].uploadToken === EE.uploadToken && XE + this.queue[0].bytes <= 32768;) {
          const EE = this.queue.shift();
          mE.push(EE), XE += EE.bytes
        }
        return {
          uploadToken: EE.uploadToken,
          events: mE,
          journalled: !0
        }
      }
      async send(EE, mE) {
        const XE = await this.sendOnce(EE, mE ? mE => {
          mE ? (this.settle(EE, EE.events), EE.journalled = !1) : this.rejournal(EE, EE.events)
        } : void 0);
        if ("refused" === XE && this.refusedTokens.add(EE.uploadToken), "retryLater" !== XE) return void this.settle(EE, EE.events);
        const uE = [],
          OE = [];
        for (const pE of EE.events)(++pE.attempts < 3 ? uE : OE).push(pE);
        OE.length > 0 && (this.settle(EE, OE), console.error(`Session replay timeline: dropped ${OE.length} events after 3 attempts.`)), this.rejournal(EE, uE), this.retries.push(...uE), this.trimToCap()
      }
      async sendOnce(EE, mE) {
        const XE = {
            uploadToken: EE.uploadToken,
            sentAtMs: Date.now(),
            events: EE.events.map((EE => EE.event))
          },
          uE = JSON.stringify(XE);
        let OE, pE;
        try {
          OE = await this.post(this.url, uE, (0, zX.i)(uE), mE), pE = await (0, QX.e)(OE)
        } catch (lE) {
          return console.warn("Session replay timeline upload failed.", lE), "retryLater"
        }
        return "dropped" === pE.outcome ? console.error(`Session replay timeline upload failed with ${OE.status}; dropped ${EE.events.length} events.`) : "refused" === pE.outcome && console.warn(`Session replay timeline refused: ${pE.reason}; dropping this recording's events.`), pE.outcome
      }
    }
    var fX = XE(42353),
      KX = XE(7296),
      gX = XE(1663);
    class WX {
      constructor(EE) {
        var mE;
        this.tags = new hm, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new lE(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: XE
        } = EE;
        this.onDomBatch = EE.onDomBatch;
        const UE = null !== EE.onDomBatch;
        UE && this.patchRecorder(), this.timeline = new BX(XE.uploadToken, EE.dryRun ? {
            post: sX
          } : {
            journal: EE.timelineJournal
          }), this.timeline.start(),
          function(EE) {
            const mE = {
                supportedCompression: [OE.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              XE = window;
            XE._POSTHOG_REMOTE_CONFIG = {
              ...XE._POSTHOG_REMOTE_CONFIG,
              [EE]: {
                config: mE
              }
            }
          }(EE.posthog.projectApiKey), OE.e.init(EE.posthog.projectApiKey, GE({
            apiHost: EE.posthog.apiHost,
            recordingId: XE.recordingId,
            recordDom: UE,
            ownOrigins: [window.location.origin, new URL(jX.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: XE.anonymised,
            showsChat: (0, uE.G)(XE),
            showsInputs: (0, uE.J)(XE),
            allowAutomatedBrowsers: (0, KX.e)((0, KX.m)(), !1),
            onTimelineEvent: EE => {
              this.timeline.add(EE), "$pageview" === EE.event && EE.properties.$current_url && this.addReplayMarker("$pageview", {
                href: EE.properties.$current_url
              })
            },
            onDomBatch: EE => {
              this.takeDomBatch(EE)
            }
          })), UE && OE.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = XE.recordingId, OE.e.onSessionId((EE => {
            EE !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${EE} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(EE, mE) {
            const {
              recording: XE
            } = EE, uE = {
              ...XE.tags,
              site_used: Lm.siteUsed,
              subsite_used: null !== Lm.subsiteUsed && void 0 !== Lm.subsiteUsed ? Lm.subsiteUsed : "",
              is_iframed: Lm.isIframed,
              entry_path: location.pathname,
              ...Mm(),
              ...Am(XE, mE),
              client_build: cm.d
            };
            OE.e.register(uE), null !== EE.videoStatus && OE.e.register({
              replay_video_status: EE.videoStatus
            }), OE.e.setPersonProperties(uE, {
              ...Pm("initial_", uE),
              ...em(XE)
            })
          }(EE, UE), new Im(this).start(),
          function(EE) {
            if (EE) return;
            const mE = EE => {
                OE.e.register({
                  replay_visit_key: (0, Jm.g)(EE)
                })
              },
              XE = (0, om.peekVisitSessionId)();
            null !== XE && mE(XE), (0, om.onVisitStarted)(mE)
          }(XE.anonymised), this.fpsMonitor = new pE.e({
            onEpisodeStarted: EE => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(EE)
              }), fm.n.DI("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: EE => {
              this.capture("low_fps_episode", {
                duration_ms: EE.durationMs,
                min_fps: EE.minFps,
                avg_fps: EE.avgFps
              }), fm.n.DI("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new bm({
            dashboardHost: null !== (mE = EE.posthog.dashboardHost) && void 0 !== mE ? mE : EE.posthog.apiHost,
            recordingId: XE.recordingId,
            getSessionId: () => OE.e.get_session_id(),
            domRecorded: UE,
            captureError: (EE, mE) => {
              this.captureClientError("logged", EE, mE)
            }
          }), (0, gX.annotateLoggedErrors)(((EE, mE) => this.errorLogLink.annotate(EE, mE))), new bX(this).start()
      }
      capture(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        OE.e.capture(EE, mE)
      }
      captureAt(EE, mE, XE) {
        OE.e.capture(EE, mE, {
          timestamp: new Date(XE)
        })
      }
      captureOnExit(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        OE.e.capture(EE, mE, {
          timestamp: new Date(XE)
        })
      }
      captureClientError(EE, mE, XE) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: EE,
          message: JE(mE).slice(0, 300),
          source: null,
          error_name: null,
          ...XE
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const EE = performance.now() + 1500,
          mE = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= EE) && clearInterval(mE)
          }), 100)
      }
      setVideoStatus(EE, mE) {
        OE.e.register({
          replay_video_status: EE
        });
        const XE = "stopped_cellular" === EE ? "cellular" : "stopped_error" === EE ? "error" : null;
        null !== XE ? (this.capture("replay_video_stopped", {
          reason: XE,
          detail: null === mE ? null : JE(mE).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: XE
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(EE, mE) {
        this.heldMarkers.add(uE.s.videoPaused, {
          paused: EE,
          grabMs: Math.round(10 * mE) / 10
        })
      }
      stopDomRecording() {
        OE.e.stopSessionRecording(), OE.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), OE.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(EE) {
        null !== this.onDomBatch ? this.onDomBatch(EE) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var EE;
        return !(null === (EE = OE.e.sessionRecording) || void 0 === EE || !EE.started) && (vE().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const EE = vE().rrwebPlugins,
            mE = EE.getRecordConsolePlugin;
          EE.getRecordConsolePlugin = () => mE({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const EE = vE().rrweb.record,
          mE = EE.takeFullSnapshot;
        EE.takeFullSnapshot = EE => {
          mE(EE), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(uE.s.clock, {
          epochMs: (0, fX.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(EE, mE) {
        this.clockMarked && EE % mE !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(EE) {
        var mE, XE;
        let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || OE.e.sessionRecordingStarted()) && null !== (mE = null === (XE = OE.e.sessionRecording) || void 0 === XE ? void 0 : XE.tryAddCustomEvent(EE, uE)) && void 0 !== mE && mE
      }
      gameJoined(EE, mE) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(mE), OE.e.register(mE), this.firstGameJoined || (this.firstGameJoined = !0, OE.e.setPersonProperties(void 0, {
          first_game_ever: mE.game_name,
          first_game_ever_with_variation: mE.game_name_with_variation,
          first_game_ever_analytics_id: mE.game_analytics_id
        })), this.tags.gameJoined(EE, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(EE) {
        this.tags.setFlag(EE) && this.updateTags()
      }
      addHitch(EE) {
        this.tags.addHitch(EE) && this.updateTags()
      }
      setSessionProperties(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        OE.e.register(EE), mE && OE.e.setPersonProperties(EE)
      }
      addPingSample(EE) {
        this.tags.addPingSample(EE) && this.updateTags()
      }
      addFpsSample(EE) {
        this.fpsMonitor.addSample(EE, Date.now());
        const mE = this.fpsMonitor.getTags();
        null !== mE && (this.tags.setFpsTags(mE), this.updateTags())
      }
      addUnboundKeyPresses(EE) {
        this.tags.addUnboundKeyPresses(EE), this.updateTags()
      }
      setPointerDevice(EE) {
        this.tags.setPointerDevice(EE) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const EE = this.tags.toProperties(),
          mE = JSON.stringify(EE);
        mE !== this.lastTagsJson && (this.lastTagsJson = mE, OE.e.register(EE), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, OE.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const EE of this.gameContextKeys) OE.e.unregister(EE);
        this.gameContextKeys = []
      }
    }
  },
  42353: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE
    });
    const uE = 20;
    let OE = Date.now() - performance.now();

    function pE() {
      const EE = performance.now(),
        mE = Date.now();
      return Math.abs(mE - (EE + OE)) > uE && (OE = mE - EE), EE + OE
    }
  },
  42376: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      g: () => lE,
      i: () => pE
    });
    var uE = XE(2269);
    const OE = 32768;

    function pE(EE) {
      return (new TextEncoder).encode(EE).byteLength
    }
    const lE = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(EE, mE, XE, OE, pE) {
        if (this.inFlightBytes + XE > 49152) return await fetch(EE, mE);
        this.inFlightBytes += XE, this.countLabel(OE, 1), null === pE || void 0 === pE || pE(!0);
        const lE = () => {
          this.inFlightBytes -= XE, this.countLabel(OE, -1)
        };
        let UE;
        try {
          UE = await fetch(EE, {
            ...mE,
            keepalive: !0
          })
        } catch (qE) {
          var DE;
          if (lE(), null !== (DE = mE.signal) && void 0 !== DE && DE.aborted || (0, uE.c)()) throw qE;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", qE), null === pE || void 0 === pE || pE(!1), await fetch(EE, mE)
        }
        return lE(), UE
      }
      isInFlight(EE) {
        var mE;
        return (null !== (mE = this.inFlightLabels.get(EE)) && void 0 !== mE ? mE : 0) > 0
      }
      sendBeacon(EE, mE) {
        const XE = pE(mE);
        return !(this.inFlightBytes + XE > 57344) && this.beaconSent(navigator.sendBeacon(EE, new Blob([mE], {
          type: "text/plain"
        })), XE)
      }
      sendUploadBeacon(EE, mE, XE) {
        return !(this.inFlightBytes + XE > 40960) && this.beaconSent(navigator.sendBeacon(EE, mE), XE)
      }
      countLabel(EE, mE) {
        var XE;
        void 0 !== EE && this.inFlightLabels.set(EE, (null !== (XE = this.inFlightLabels.get(EE)) && void 0 !== XE ? XE : 0) + mE)
      }
      beaconSent(EE, mE) {
        return EE && (this.inFlightBytes += mE, setTimeout((() => {
          this.inFlightBytes -= mE
        }), 1e4)), EE
      }
    }
  },
  42452: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      e: () => UE,
      g: () => lE
    });
    var uE = XE(42376),
      OE = XE(1562);
    const pE = 3e4;

    function lE(EE, mE, XE, OE) {
      const pE = (0, uE.i)(JSON.stringify({
          uploadToken: EE,
          sentAtMs: OE,
          events: []
        })),
        lE = [];
      let UE = [],
        DE = pE;
      for (const qE of mE) {
        const mE = (0, uE.i)(JSON.stringify(qE)) + 1;
        UE.length > 0 && (UE.length >= XE.maxEvents || DE + mE > XE.maxBodyBytes) && (lE.push({
          uploadToken: EE,
          sentAtMs: OE,
          events: UE
        }), UE = [], DE = pE), UE.push(qE), DE += mE
      }
      return UE.length > 0 && lE.push({
        uploadToken: EE,
        sentAtMs: OE,
        events: UE
      }), lE
    }
    async function UE(EE) {
      if (!EE.ok) return {
        outcome: 408 === EE.status || 429 === EE.status || EE.status >= 500 ? "retryLater" : "dropped"
      };
      const mE = await EE.json();
      return "rejected" in mE ? {
        outcome: mE.retryable ? "retryLater" : "refused",
        reason: mE.reason
      } : {
        outcome: "sent"
      }
    }
    async function DE(EE, mE, XE) {
      const uE = (0, OE.y)(pE);
      try {
        const pE = await fetch(EE, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(mE),
            signal: void 0 === XE ? uE : (0, OE.q)([uE, XE])
          }),
          {
            outcome: lE,
            reason: DE
          } = await UE(pE);
        return "refused" === lE || "dropped" === lE ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==DE&&void 0!==DE?DE:pE.status}`), lE) : "sent" === lE ? "uploaded" : "retryLater"
      } catch (lE) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", lE), "retryLater"
      }
    }
  },
  10217: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    let uE = null;

    function OE() {
      return uE ??= (async () => {
        try {
          const EE = navigator.userAgentData;
          return void 0 === EE ? "none (the browser has none)" : await EE.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (EE) {
          return `failed (${String(EE)})`
        }
      })(), uE
    }
  },
  42370: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      f: () => pE,
      j: () => lE,
      n: () => UE,
      p: () => uE
    });
    const uE = "/index/replay/timeline",
      OE = 102400,
      pE = 100,
      lE = 64,
      UE = 32768
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);