export const id = 72;
export const ids = [72];
export const modules = {
  14422: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU,
      f: () => AU,
      i: () => HU,
      k: () => dU,
      l: () => hU
    });
    var EU = aU(1104);
    const cU = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      XU = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function dU(UU) {
      if ("ios" === UU.os) return sU(UU);
      const pU = UU.hintsPlatformVersion;
      if (pU) return {
        version: pU,
        source: "client_hints"
      };
      const aU = UU.agent.os.version;
      return aU ? {
        version: aU,
        source: cU.has(aU) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function HU(UU) {
      const pU = dU(UU);
      if ("none" === pU.source) return pU.why ? `? (${pU.why})` : "?";
      const aU = "client_hints" === pU.source && "windows" === UU.os ? `${hU(pU.version)}, ` : "";
      return `${pU.version} (${aU}${XU[pU.source]})`
    }

    function sU(UU) {
      if (null !== UU.appIosVersion) return {
        version: UU.appIosVersion,
        source: "ios_app"
      };
      const pU = (0, EU.g)(UU.userAgent);
      if (null !== pU) return {
        version: pU,
        source: "in_app_browser"
      };
      const {
        browser: aU,
        os: cU
      } = UU.agent;
      if ("Safari" === aU.name && aU.version) return {
        version: aU.version,
        source: "safari"
      };
      const XU = cU.version;
      if ("iOS" !== cU.name || !XU) return {
        source: "none",
        why: "a desktop user agent"
      };
      const [dU, HU = 0] = XU.split(".").map(Number);
      return dU < 18 || 18 === dU && HU < 6 ? {
        version: XU,
        source: "user_agent"
      } : {
        source: "none",
        why: `the user agent says ${XU}, frozen from iOS 26`
      }
    }

    function hU(UU) {
      const pU = parseInt(UU, 10);
      return pU >= 13 ? "Windows 11" : pU >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function DU(UU) {
      var pU;
      return (null !== (pU = UU.fullVersionList) && void 0 !== pU ? pU : []).filter((UU => {
        let {
          brand: pU
        } = UU;
        return !/not.a.brand/i.test(pU)
      }))
    }

    function vU(UU) {
      var pU;
      const aU = DU(UU),
        EU = null !== (pU = aU.find((UU => {
          let {
            brand: pU
          } = UU;
          return "Chromium" !== pU
        }))) && void 0 !== pU ? pU : aU[0];
      return null !== EU && void 0 !== EU ? EU : null
    }

    function AU(UU) {
      const pU = DU(UU).map((UU => {
        let {
          brand: pU,
          version: aU
        } = UU;
        return `${pU} ${aU}`
      }));
      return `${UU.platform} ${UU.platformVersion||"?"}, ${pU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
    }
  },
  43831: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ReplayPostHog: () => pE
    });
    var EU = aU(6496),
      cU = aU(43838),
      XU = aU(43823);
    class dU {
      constructor(UU) {
        this.replay = UU, this.unsent = []
      }
      add(UU, pU) {
        this.unsent.push({
          tag: UU,
          payload: pU
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const HU = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      sU = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      hU = "redacted",
      DU = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      vU = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      AU = /\/play\//i,
      nU = /lobby|party/i;

    function MU(UU) {
      try {
        return decodeURIComponent(UU)
      } catch {
        return null
      }
    }

    function KU(UU) {
      const pU = UU.includes("%") ? MU(UU) : null;
      if (null === pU || pU === UU) return UU;
      let aU = VU(`?${pU}`).slice(1);
      return aU === pU && (aU = KU(pU)), aU === pU ? UU : encodeURIComponent(aU)
    }

    function VU(UU) {
      return UU.includes("=") || AU.test(UU) ? UU.replace(DU, ((UU, pU, aU, EU) => {
        var cU;
        const XU = (null !== (cU = MU(aU)) && void 0 !== cU ? cU : aU).toLowerCase();
        if (HU.has(XU)) return `${pU}${aU}=${hU}`;
        if (sU.has(XU) && "" !== EU) return `${pU}${aU}=<masked>`;
        const dU = KU(EU);
        return dU === EU ? UU : `${pU}${aU}=${dU}`
      })).replace(vU, `$1${hU}`) : UU
    }
    const bU = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function CU(UU, pU) {
      return bU.has(UU.toLowerCase()) ? VU(pU) : pU
    }

    function rU(UU) {
      return nU.test(UU) ? hU : VU(UU)
    }

    function TU(UU) {
      if (UU)
        for (const [pU, aU] of Object.entries(UU)) "string" === typeof aU && (UU[pU] = VU(aU))
    }

    function fU(UU) {
      var pU;
      Array.isArray(UU.payload) && (UU.payload = (pU = UU.payload).some((UU => "string" === typeof UU && nU.test(UU))) ? [JSON.stringify(hU)] : pU.map((UU => "string" === typeof UU ? VU(UU) : UU))), Array.isArray(UU.trace) && (UU.trace = UU.trace.map((UU => "string" === typeof UU ? VU(UU) : UU)))
    }

    function WU(UU) {
      if (Array.isArray(UU))
        for (const pU of UU) {
          const UU = null === pU || void 0 === pU ? void 0 : pU.data;
          if (!UU || "object" !== typeof UU) continue;
          "string" === typeof UU.href && (UU.href = VU(UU.href));
          const aU = UU.payload;
          aU && "object" === typeof aU && (pU.type === EU.e.Plugin && "string" === typeof UU.plugin && UU.plugin.includes("console") ? fU(aU) : TU(aU))
        }
    }

    function qU(UU) {
      if (null === UU) return null;
      const pU = UU.properties.$snapshot_data;
      return TU(UU.properties), TU(UU.properties.$set), TU(UU.properties.$set_once), TU(UU.$set), TU(UU.$set_once), WU(pU), UU
    }
    const lU = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      RU = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      FU = new Set(["data-pad-key", "data-pad-repeat"]),
      PU = new Set(["href", "src", "srcset", "xlink:href"]),
      IU = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      ZU = "img, picture, video";

    function xU(UU, pU, aU) {
      const EU = UU.toLowerCase();
      return "style" === EU ? pU.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : PU.has(EU) && "A" !== aU.tagName ? CU(UU, pU) : lU.has(EU) || RU.has(EU) || EU.startsWith("data-pad-") && !FU.has(EU) ? pU : pU.replace(/\S/g, "*")
    }

    function zU(UU) {
      if (!/^(https?:\/\/|\/)/i.test(UU)) return UU;
      let pU;
      try {
        pU = new URL(UU, "https://bloxd.invalid")
      } catch {
        return UU
      }
      const [aU = "", ...EU] = pU.pathname.split("/").slice(1), cU = `/${aU}${EU.some((UU=>""!==UU))?"/*":""}`;
      return UU.startsWith("/") ? cU : `${pU.origin}${cU}`
    }

    function BU(UU) {
      if (UU)
        for (const [pU, aU] of Object.entries(UU)) IU.has(pU) ? delete UU[pU] : "string" === typeof aU && (UU[pU] = zU(aU))
    }

    function uU(UU) {
      if (Array.isArray(UU))
        for (const pU of UU) {
          const UU = null === pU || void 0 === pU ? void 0 : pU.data;
          UU && "object" === typeof UU && ("string" === typeof UU.href && (UU.href = zU(UU.href)), UU.payload && "object" === typeof UU.payload && BU(UU.payload))
        }
    }

    function YU(UU) {
      uU(UU.properties.$snapshot_data), BU(UU.properties), "$screen" === UU.event && String(UU.properties.$screen_name).startsWith("custom: ") && (UU.properties.$screen_name = `custom: ${String(UU.properties.game_analytics_id)}`), BU(UU.properties.$set), BU(UU.properties.$set_once), BU(UU.$set), BU(UU.$set_once)
    }
    const NU = EU.h.map((UU => `.${UU}`)).join(", "),
      LU = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      GU = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      SU = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", NU, LU].join(", ");

    function iU(UU, pU) {
      try {
        if (pU && null === pU.closest(SU)) return UU
      } catch {}
      return "*".repeat(UU.length)
    }

    function jU(UU, pU, aU) {
      if (GU.has(UU.toLowerCase())) try {
        if (!aU || null !== aU.closest(LU)) return "*".repeat(pU.length)
      } catch {
        return "*".repeat(pU.length)
      }
      return CU(UU, pU)
    }
    const eU = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function QU(UU) {
      const pU = {
          supportedCompression: [cU.d.GZipJS],
          hasFeatureFlags: !1,
          sessionRecording: {
            endpoint: "/s/"
          },
          siteApps: [],
          toolbarParams: {},
          toolbarVersion: "toolbar",
          isAuthenticated: !1
        },
        aU = window;
      aU._POSTHOG_REMOTE_CONFIG = {
        ...aU._POSTHOG_REMOTE_CONFIG,
        [UU]: {
          config: pU
        }
      }
    }

    function tU(UU, pU) {
      const {
        $snapshot_data: aU,
        $window_id: EU
      } = UU.properties;
      try {
        pU({
          windowId: EU,
          events: aU
        })
      } catch (cU) {
        console.error("Session replay couldn't take a page recording batch.", cU)
      }
    }

    function JU(UU, pU) {
      return null !== pU && void 0 !== pU && pU.closest(NU) && !pU.closest(LU) ? UU : UU.replace(/\S/g, "*")
    }

    function yU(UU) {
      return UU.anonymised ? {
        enable_recording_console_log: !1,
        session_recording: {
          blockSelector: [...eU, ZU].join(", "),
          maskTextSelector: "*",
          maskTextFn: UU.showsChat ? JU : null,
          maskAttributeFn: xU,
          maskInputFn: null
        }
      } : {
        enable_recording_console_log: !0,
        session_recording: {
          blockSelector: [...eU, (pU = UU.ownOrigins, `img[src^="http"]${pU.map((UU=>`:not([src^="${UU}/"])`)).join("")}`)].join(", "),
          maskTextSelector: UU.showsChat ? LU : `${LU}, ${NU}`,
          maskAttributeFn: jU,
          maskInputFn: UU.showsInputs ? iU : null
        }
      };
      var pU
    }

    function kU(UU) {
      const pU = yU(UU);
      return {
        api_host: UU.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: UU.recordingId,
          isIdentifiedID: !1,
          sessionID: UU.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...sU],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: UU.allowAutomatedBrowsers,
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
        enable_recording_console_log: pU.enable_recording_console_log,
        before_send: pU => {
          const aU = qU(pU);
          return null === aU || (UU.anonymised && YU(aU), "$snapshot" === aU.event ? tU(aU, UU.onDomBatch) : UU.onTimelineEvent(aU)), null
        },
        disable_session_recording: !UU.recordDom,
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
          ...pU.session_recording
        }
      }
    }

    function oU() {
      return window.__PosthogExtensions__
    }

    function gU() {
      const UU = oU().rrwebPlugins,
        pU = UU.getRecordConsolePlugin;
      UU.getRecordConsolePlugin = () => pU({
        level: ["warn", "error", "assert"]
      })
    }
    var mU = aU(6571),
      wU = aU(7640),
      OU = aU(7650),
      Up = aU(993),
      pp = aU(996),
      ap = aU(6551),
      Ep = aU(2395),
      cp = aU(14422),
      Xp = aU(14415),
      dp = aU(106),
      Hp = aU(1002),
      sp = aU(1120),
      hp = aU(1007),
      Dp = aU(7669);
    const vp = /^\d{1,10}$/,
      Ap = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function np(UU) {
      return Object.fromEntries(UU.filter((UU => null !== UU[1] && "" !== UU[1])))
    }

    function Mp() {
      var UU;
      const pU = (0, Hp.b)();
      return np([
        ["device_pixel_ratio", Math.round(100 * (0, hp.c)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (UU = ["rec2020", "p3"].find((UU => matchMedia(`(color-gamut: ${UU})`).matches))) && void 0 !== UU ? UU : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, dp.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === pU ? null : pU]
      ])
    }

    function Kp() {
      const UU = (0, dp.getGpuVendor)();
      return np([
        ["gpu_vendor", UU],
        ["gpu_family", (0, pp.x)()],
        ["gpu_class", (0, Up.t)(UU)],
        ["gpu_model", (0, pp.A)()]
      ])
    }

    function Vp(UU) {
      return void 0 !== UU && Ap.test(UU) ? UU : null
    }

    function bp(UU) {
      var pU, aU;
      const EU = (0, dp.getOperatingSystem)(),
        cU = Vp(null === UU || void 0 === UU ? void 0 : UU.platformVersion),
        XU = null === UU ? null : (0, cp.e)(UU),
        dU = Vp(null === XU || void 0 === XU ? void 0 : XU.version),
        HU = (0, cp.k)({
          os: EU,
          userAgent: navigator.userAgent,
          agent: (0, dp.getUserAgentDetails)(),
          appIosVersion: sp.m,
          hintsPlatformVersion: null !== cU && void 0 !== cU ? cU : void 0
        }),
        sU = "none" === HU.source || "frozen_user_agent" === HU.source ? null : HU;
      return np([
        ["android_model", (0, Dp.i)()],
        ["cpu_architecture", (0, Dp.q)()],
        ["os_bitness", "32" === (null === UU || void 0 === UU ? void 0 : UU.bitness) || "64" === (null === UU || void 0 === UU ? void 0 : UU.bitness) ? UU.bitness : null],
        ["browser_full_version", null !== XU && null !== dU ? `${XU.brand.slice(0,40)} ${dU}` : null],
        ["real_os_version", null !== (pU = null === sU || void 0 === sU ? void 0 : sU.version) && void 0 !== pU ? pU : null],
        ["real_os_version_source", null !== (aU = null === sU || void 0 === sU ? void 0 : sU.source) && void 0 !== aU ? aU : null],
        ["windows_release", "windows" === EU && null !== cU ? (0, cp.l)(cU) : null]
      ])
    }

    function Cp() {
      var UU, pU;
      const aU = null !== (UU = null === (pU = Ep.appBridge.appHello) || void 0 === pU ? void 0 : pU.build) && void 0 !== UU ? UU : "";
      return np([
        ["app_version", (0, wU.e)()],
        ["app_build", vp.test(aU) ? aU : null]
      ])
    }
    class rp {
      constructor(UU) {
        this.replay = UU, this.refreshHz = null
      }
      start() {
        Promise.all([(0, Xp.e)(), (0, Dp.s)()]).then((UU => {
          let [pU] = UU;
          this.tag(bp("string" === typeof pU ? null : pU))
        })), Ep.appBridge.ready.then((() => {
          this.tag(Cp())
        })), (0, ap.m)((UU => {
          this.onAnalyticsUpdate(UU)
        }))
      }
      onAnalyticsUpdate(UU) {
        const pU = (0, mU.g)(UU, "kh");
        if (void 0 === pU) return;
        const aU = Math.round(pU);
        aU !== this.refreshHz && (this.refreshHz = aU, this.tag(np([
          ["refresh_hz", aU],
          ["refresh_hz_band", (0, OU.l)(aU)]
        ])))
      }
      tag(UU) {
        Object.keys(UU).length > 0 && this.replay.setSessionProperties(UU)
      }
    }
    var Tp = aU(463),
      fp = aU(871);

    function Wp() {
      var UU;
      const pU = navigator,
        aU = new Date;
      return {
        local_hour: aU.getHours(),
        local_weekday: aU.getDay(),
        ...pU.hardwareConcurrency ? {
          cpu_cores: pU.hardwareConcurrency
        } : {},
        ...pU.deviceMemory ? {
          device_memory_gb: pU.deviceMemory
        } : {},
        ...null !== (UU = pU.connection) && void 0 !== UU && UU.effectiveType ? {
          network_type: pU.connection.effectiveType
        } : {},
        ...Mp()
      }
    }

    function qp(UU) {
      var pU;
      const aU = UU.tags;
      return {
        panel_entry_reason: null !== (pU = aU.recording_reason) && void 0 !== pU ? pU : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === aU.sample_rate ? {} : {
          panel_entry_sample_rate: aU.sample_rate
        }
      }
    }

    function lp(UU, pU) {
      return {
        recording_id: UU.recordingId,
        recording_scopes: UU.scopes.join(","),
        dom_recorded: pU
      }
    }

    function Rp(UU, pU) {
      const aU = {};
      for (const [EU, cU] of Object.entries(pU)) aU[`${UU}${EU}`] = cU;
      return aU
    }

    function Fp(UU, pU) {
      const {
        recording: aU
      } = UU, EU = {
        ...aU.tags,
        site_used: fp.siteUsed,
        subsite_used: null !== fp.subsiteUsed && void 0 !== fp.subsiteUsed ? fp.subsiteUsed : "",
        is_iframed: fp.isIframed,
        entry_path: location.pathname,
        ...Wp(),
        ...lp(aU, pU),
        client_build: Tp.b
      };
      cU.f.register(EU), null !== UU.videoStatus && cU.f.register({
        replay_video_status: UU.videoStatus
      }), cU.f.setPersonProperties(EU, {
        ...Rp("initial_", EU),
        ...qp(aU)
      })
    }
    var Pp = aU(1274),
      Ip = aU(8113);

    function Zp(UU) {
      if (UU) return;
      const pU = UU => {
          cU.f.register({
            replay_visit_key: (0, Ip.e)(UU)
          })
        },
        aU = (0, Pp.x)();
      null !== aU && pU(aU), (0, Pp.t)(pU)
    }
    class xp {
      constructor(UU) {
        this.options = UU, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(UU, pU) {
        this.evictExpired(UU, pU);
        let aU = this.buckets.get(UU);
        var EU, cU;
        (void 0 === aU || pU - aU.startMs >= this.options.windowMs) && (aU = {
          startMs: pU,
          count: 0,
          suppressed: null !== (EU = null === (cU = aU) || void 0 === cU ? void 0 : cU.suppressed) && void 0 !== EU ? EU : 0
        }, this.buckets.set(UU, aU));
        if (aU.count >= this.options.maxPerWindow) return aU.suppressed++, null;
        aU.count++;
        const XU = aU.suppressed;
        return aU.suppressed = 0, XU
      }
      evictExpired(UU, pU) {
        if (!(pU - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = pU;
          for (const [aU, EU] of this.buckets) {
            const cU = (pU - EU.startMs) / this.options.windowMs;
            aU !== UU && cU >= (0 === EU.suppressed ? 1 : 10) && this.buckets.delete(aU)
          }
        }
      }
    }

    function zp(UU, pU, aU) {
      const EU = new URL(UU);
      return EU.pathname = `${EU.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(pU)}`, EU.searchParams.set("timestamp", String(Math.round(aU - 5e3))), EU.toString()
    }
    class Bp {
      constructor(UU) {
        this.options = UU, this.throttle = new xp({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(UU, pU) {
        const aU = Date.now(),
          EU = this.throttle.allow("logged", aU);
        var cU;
        null !== EU && this.options.captureError(UU.message || UU.name, {
          error_name: UU.name || null,
          error_fingerprint: null !== (cU = pU.fingerprint) && void 0 !== cU ? cU : null,
          suppressed_since_last: EU
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: zp(this.options.dashboardHost, this.options.getSessionId(), aU)
          } : {}
        }
      }
    }

    function Yp(UU) {
      return UU < 50 ? "<50" : UU < 100 ? "50-100" : UU < 200 ? "100-200" : UU < 400 ? "200-400" : "400+"
    }
    class Np {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(UU, pU) {
        this.gamesJoined.includes(UU) || this.gamesJoined.push(UU), null === this.firstGame && (this.firstGame = {
          joinedAtMs: pU,
          leftAtMs: null
        })
      }
      gameLeft(UU) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = UU)
      }
      setFlag(UU) {
        return !this.flags.has(UU) && (this.flags.add(UU), !0)
      }
      setFpsTags(UU) {
        this.fpsTags = UU
      }
      addHitch(UU) {
        return !(UU <= this.maxHitchMs) && (this.maxHitchMs = UU, !0)
      }
      addPingSample(UU) {
        const pU = this.pingTags();
        this.pingSumMs += UU, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, UU);
        const aU = this.pingTags();
        return (null === pU || void 0 === pU ? void 0 : pU.ping_avg_bucket) !== (null === aU || void 0 === aU ? void 0 : aU.ping_avg_bucket) || (null === pU || void 0 === pU ? void 0 : pU.ping_max_bucket) !== (null === aU || void 0 === aU ? void 0 : aU.ping_max_bucket)
      }
      addUnboundKeyPresses(UU) {
        for (const [aU, EU] of UU) {
          var pU;
          this.unboundKeyPresses.set(aU, (null !== (pU = this.unboundKeyPresses.get(aU)) && void 0 !== pU ? pU : 0) + EU)
        }
      }
      setPointerDevice(UU) {
        const pU = UU !== this.pointerDevice;
        return this.pointerDevice = UU, pU
      }
      toProperties() {
        var UU;
        let pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (UU = this.gamesJoined[0]) && void 0 !== UU ? UU : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(pU),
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
        let UU = 0,
          pU = "",
          aU = 0;
        for (const [EU, cU] of this.unboundKeyPresses) UU += cU, (cU > aU || cU === aU && EU < pU) && (pU = EU, aU = cU);
        return {
          unbound_key_presses: UU,
          top_unbound_key: pU
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Yp(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Yp(this.maxPingMs)
        }
      }
      isQuickQuit(UU) {
        var pU;
        if (null === this.firstGame) return !1;
        const aU = null !== (pU = this.firstGame.leftAtMs) && void 0 !== pU ? pU : UU;
        return null !== aU && aU - this.firstGame.joinedAtMs < EU.r
      }
    }
    var Lp = aU(768),
      Gp = aU(473),
      Sp = aU(153),
      ip = aU(1398),
      jp = aU(144),
      ep = aU(28),
      Qp = aU(2760),
      tp = aU(1849),
      Jp = aU(31),
      yp = aU(1846),
      kp = aU(1715),
      op = aU(2061),
      gp = aU(3261),
      mp = aU(2231),
      wp = aU(43801),
      Op = aU(43793),
      Ua = aU(1784);

    function pa(UU) {
      var pU, aU;
      if ("undefined" === typeof PerformanceObserver || null === (pU = null === (aU = PerformanceObserver.supportedEntryTypes) || void 0 === aU ? void 0 : aU.includes("long-animation-frame")) || void 0 === pU || !pU) return;
      let EU = null;
      new PerformanceObserver((pU => {
        for (const XU of pU.getEntries()) {
          var aU, cU;
          const pU = XU,
            dU = !(null !== EU && pU.startTime - EU.endMs < 50) || pU.duration >= 3 * (null !== (aU = null === (cU = EU) || void 0 === cU ? void 0 : cU.durationMs) && void 0 !== aU ? aU : 0);
          EU = {
            endMs: pU.startTime + pU.duration,
            durationMs: pU.duration
          }, !document.hidden && pU.duration >= 100 && dU && UU({
            frameMs: pU.duration,
            mainThreadMs: (0, Ua.p)(pU)
          })
        }
      })).observe({
        type: "long-animation-frame"
      })
    }
    class aa {
      constructor(UU, pU, aU) {
        this.replay = UU, this.quitContext = pU, this.flows = aU, this.errorThrottle = new xp({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new xp({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (UU => {
          const pU = UU.error;
          this.captureError("error", UU.message, UU.filename ? `${UU.filename}:${UU.lineno}:${UU.colno}` : null, pU instanceof Error ? pU.name : null, (0, Op.e)(UU))
        })), window.addEventListener("unhandledrejection", (UU => {
          const pU = UU.reason;
          this.captureError("unhandled_rejection", pU instanceof Error ? pU.message : String(pU), null, pU instanceof Error ? pU.name : null, (0, Op.e)(UU))
        })), Jp.n.subscribe("unrecoverableError", (UU => {
          this.captureError("unrecoverable", UU, null, null, !0)
        })), pa((UU => {
          this.onFrameHitch(UU)
        }))
      }
      attachToRender() {
        var UU;
        if (this.attachedToRender) return;
        const pU = (0, kp.Bb)().gameRender();
        if (null === pU) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", pU.renderer]
          ]),
          ...Kp()
        });
        const aU = null !== (UU = pU.contextEvents) && void 0 !== UU ? UU : pU.canvas;
        aU.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), aU.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(UU, pU, aU, cU, XU) {
        const dU = rU(pU).slice(0, 300);
        XU && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const HU = this.errorThrottle.allow(`${UU}:${dU}`, Date.now());
        null !== HU && (this.replay.captureClientError(UU, dU, {
          source: aU,
          error_name: cU,
          suppressed_since_last: HU
        }), this.replay.addReplayMarker(EU.o.error, {
          kind: UU,
          message: dU
        }))
      }
      onFrameHitch(UU) {
        let {
          frameMs: pU,
          mainThreadMs: aU
        } = UU;
        const EU = this.flows.stay;
        if (null === EU || null === EU.playableAtMs || performance.now() - EU.playableAtMs < 2e3) return;
        (0, mp.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(pU));
        const cU = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== cU && this.replay.capture("frame_hitch", {
          wh: Math.round(pU),
          main_thread_ms: Math.round(aU),
          game_name_with_variation: EU.name,
          suppressed_since_last: cU
        })
      }
    }
    var Ea = aU(10472),
      ca = aU(467),
      Xa = aU(1436);
    class da {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = UU, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === pU ? 1 / 0 : UU.indexOf(pU)
      }
      reach(UU) {
        const pU = this.steps.indexOf(UU);
        if (pU > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, pU), null;
        const aU = pU === this.gateIndex ? Math.max(pU, this.heldIndex) : pU;
        return aU <= this.furthestIndex ? null : (this.furthestIndex = aU, aU)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Ha = {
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
    class sa {
      constructor(UU) {
        this.threshold = UU, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(UU) {
        const {
          count: pU,
          windowMs: aU
        } = this.threshold;
        if (!this.armed && UU - this.lastAtMs >= aU && (this.armed = !0), this.lastAtMs = UU, !this.armed) return !1;
        for (this.times.push(UU); this.times.length > 0 && UU - this.times[0] >= aU;) this.times.shift();
        return !(this.times.length < pU) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class ha {
      constructor(UU) {
        this.onSignal = UU, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [pU, aU] of Object.entries(Ha)) this.bursts.set(pU, new sa(aU))
      }
      note(UU, pU) {
        if (this.bursts.get(UU).note(pU)) {
          const {
            count: pU,
            windowMs: aU
          } = Ha[UU];
          this.signal(UU, pU, aU)
        }
      }
      checkIdle(UU) {
        let {
          nowMs: pU,
          lastInputAtMs: aU,
          pointerLocked: EU,
          playable: cU,
          visible: XU
        } = UU;
        pU - (null !== aU && void 0 !== aU ? aU : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && EU && cU && XU && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pU = UU && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (UU ? 1 : 0),
          frustration_signals: pU.join(",")
        }
      }
      signal(UU, pU, aU) {
        this.signalCount++, this.seen.includes(UU) || this.seen.push(UU), this.onSignal(UU, pU, aU)
      }
    }
    const Da = Ea.e.indexOf("first_input"),
      va = Ea.e.indexOf("first_move"),
      Aa = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class na {
      constructor(UU, pU, aU) {
        this.replay = UU, this.quitContext = pU, this.deps = aU, this.ladder = new da(Ea.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new xp({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new dU(UU), this.frustration = new ha(((UU, pU, aU) => {
          this.onFrustration(UU, pU, aU)
        })), pU.setFlowProperties((UU => this.quitProperties(UU)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var UU;
        this.reachStep("page_loaded"), Jp.n.subscribe("sessionReplayStayOpened", (UU => {
          this.resendStay(UU)
        })), Jp.n.subscribe("pointerLockUpdate", (UU => {
          this.pointerLockChanged(UU)
        })), Jp.n.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Jp.n.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Jp.n.subscribe("controlsTutorialShown", (UU => {
          this.controlsTutorialShown(UU)
        })), Jp.n.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), Jp.n.subscribe("appManagerUpdated|menuStack", (UU => {
          this.menuStackChanged(UU)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (UU = (0, wp.d)()) || void 0 === UU || UU.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(UU, pU, aU) {
        const EU = aU && pU === this.lastGameName;
        this.lastGameName = pU, this.stopWatchingMoves();
        const cU = {
          name: pU,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new da(Ea.e, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = cU, this.reachStayStep("joined"), UU >= 2 && !EU && this.reachStep("second_game"), cU
      }
      gamePlayable() {
        const UU = this.currentStay;
        null !== UU && (UU.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const UU = this.currentStay;
        null === UU || null === UU.playableAtMs || UU.ladder.furthestStepIndex >= Da || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      rA() {
        var UU, pU, aU;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (UU = this.quitContext.getLastInputAtMs()) && void 0 !== UU ? UU : 0, null !== (pU = null === (aU = this.currentStay) || void 0 === aU ? void 0 : aU.playableAtMs) && void 0 !== pU ? pU : 0),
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
          input: Aa[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(UU) {
        const pU = this.menuStack;
        this.menuStack = UU;
        const aU = (0, Xa.M)(UU);
        if (null === aU || pU.includes(aU)) return;
        if ("dialog" === aU.kind) return void this.menuOpened(aU.menu, "inventory" === aU.menu ? "first_inventory_open" : null);
        const EU = "pause" === aU.kind || aU.page === ca.t.SETTINGS;
        this.menuOpened("pause" === aU.kind ? "pause" : aU.page, EU ? "first_settings_open" : null), EU && !(0, Xa.h)(pU) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(UU) {
        UU ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(UU) {
        const pU = `controls_tutorial_${UU}`;
        this.activations.has(pU) || (this.activations.add(pU), this.replay.capture("controls_tutorial_shown", {
          tutorial: UU,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const UU = this.currentStay;
        null !== UU && UU.unboundKeyPresses < Ea.f && (UU.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: UU.unboundKeyPresses
        }))
      }
      noteFrustration(UU) {
        this.frustration.note(UU, this.deps.now())
      }
      quitProperties(UU) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(UU),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var UU;
        return {
          furthest_step: null !== (UU = this.ladder.furthest) && void 0 !== UU ? UU : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(UU) {
        null !== this.ladder.reach(UU) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(EU.o.step, {
          step: Ea.b.indexOf(UU)
        }))
      }
      resendStay(UU) {
        const pU = this.currentStay;
        var aU;
        null !== pU && pU.name === UU && this.deps.publishStayProgress({
          furthestStep: null !== (aU = pU.ladder.furthest) && void 0 !== aU ? aU : void 0,
          unboundKeyPresses: pU.unboundKeyPresses
        })
      }
      reachStayStep(UU) {
        var pU;
        const aU = null === (pU = this.currentStay) || void 0 === pU ? void 0 : pU.ladder;
        void 0 !== aU && null !== aU.reach(UU) && this.deps.publishStayProgress({
          furthestStep: aU.furthest
        })
      }
      menuOpened(UU, pU) {
        this.replay.capture("menu_opened", {
          menu: UU
        }), null !== pU && this.activate(pU)
      }
      activate(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(UU) || (this.activations.add(UU), this.replay.capture(UU, {
          ...pU,
          ...this.timing()
        }))
      }
      timing() {
        var UU, pU;
        const aU = this.deps.now(),
          EU = null !== (UU = null === (pU = this.currentStay) || void 0 === pU ? void 0 : pU.playableAtMs) && void 0 !== UU ? UU : null;
        return {
          ms_since_page_load: Math.round(aU),
          ms_since_playable: null === EU ? null : Math.round(aU - EU)
        }
      }
      onFrustration(UU, pU, aU) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(EU.o.frustration, {
          signal: Ea.c.indexOf(UU)
        });
        const cU = this.frustrationThrottle.allow(UU, Date.now());
        null !== cU && this.replay.capture("frustration_signal", {
          signal: UU,
          count: pU,
          window_ms: aU,
          suppressed_since_last: cU
        })
      }
      watchMoves() {
        var UU, pU;
        if (0 === this.moveSubscriptions.length && (null !== (UU = null === (pU = this.currentStay) || void 0 === pU ? void 0 : pU.ladder.furthestStepIndex) && void 0 !== UU ? UU : 1 / 0) < va) {
          const UU = () => {
            this.moved()
          };
          this.moveSubscriptions = [Jp.n.subscribe("usedKeyboard", UU), Jp.n.subscribe("stickMoved", UU)]
        }
      }
      stopWatchingMoves() {
        for (const UU of this.moveSubscriptions) Jp.n.unsubscribe(UU);
        this.moveSubscriptions = []
      }
    }

    function Ma(UU, pU) {
      return new na(UU, pU, {
        now: () => performance.now(),
        isTouchScreen: () => ep.e.get("isTouchScreen"),
        getInputDevice: () => ep.e.get("activeInputDevice"),
        isPointerLocked: () => null !== document.pointerLockElement,
        isPageVisible: () => !document.hidden,
        publishStayProgress: UU => {
          Jp.n.Ov("sessionReplayStayProgress", UU)
        }
      })
    }
    const Ka = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Va = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function ba(UU) {
      var pU;
      return null !== (pU = Va.find((pU => UU.includes(pU)))) && void 0 !== pU ? pU : "none"
    }

    function Ca(UU, pU, aU) {
      return null !== UU && pU - UU < aU
    }

    function ra(UU, pU) {
      var aU, EU;
      const cU = [];
      return Ca(pU.lastHitchAtMs, UU.nowMs, 15e3) && cU.push("quit_after_hitch"), Ca(pU.lastDeathAtMs, UU.nowMs, 15e3) && cU.push("quit_after_death"), UU.loading ? cU.push("quit_during_load") : "page" !== UU.quitFrom || UU.inGame && !UU.menuOpen || cU.push("quit_in_menu"), Ca(null !== (aU = pU.lastInputAtMs) && void 0 !== aU ? aU : 0, UU.nowMs, 6e4) || cU.push("quit_idle"), (!0 === pU.adPlaying || Ca(null !== (EU = pU.lastAdFinishedAtMs) && void 0 !== EU ? EU : null, UU.nowMs, 3e4)) && cU.push("quit_after_ad"), cU
    }

    function Ta(UU, pU) {
      var aU;
      return Ca(pU.lastDeathAtMs, UU, 1e4) || Ca(null !== (aU = pU.lastErrorAtMs) && void 0 !== aU ? aU : null, UU, 1e4)
    }
    class fa {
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
      setFlowProperties(UU) {
        this.flowProperties = UU
      }
      noteInput(UU) {
        this.history.lastInputAtMs = UU
      }
      noteHitch(UU) {
        this.history.lastHitchAtMs = UU
      }
      noteDeath(UU) {
        this.history.lastDeathAtMs = UU
      }
      noteError(UU) {
        this.history.lastErrorAtMs = UU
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
      noteAdFinished(UU) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = UU
      }
      noteLoadStep(UU) {
        this.lastLoadStep = UU
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(UU) {
        const pU = ra(UU, this.history),
          aU = Ta(UU.nowMs, this.history),
          EU = {
            quit_from: UU.quitFrom,
            in_game: UU.inGame,
            quit_reasons: pU.join(","),
            quit_reason: ba(pU),
            rage_quit: aU,
            ...this.flowProperties(aU)
          };
        var cU;
        pU.includes("quit_during_load") && (EU.last_load_step = null !== (cU = this.lastLoadStep) && void 0 !== cU ? cU : "none");
        null !== UU.gameName && (EU.game_name_with_variation = UU.gameName, EU.game_name = (0, Sp.Mb)(UU.gameName));
        for (const XU of Ka) EU[XU] = pU.includes(XU);
        return {
          reasons: pU,
          properties: EU
        }
      }
    }
    class Wa {
      constructor(UU) {
        this.deps = UU, this.quitContext = new fa, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(UU) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", UU)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(UU) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: UU
        })
      }
      gameLeft(UU) {
        const pU = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          aU = this.switching,
          EU = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === UU) return;
        if (aU || (this.loading = !1), pU) return void this.quitContext.forgetGame();
        const cU = this.quitContext.quit({
          quitFrom: "game",
          gameName: UU,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: EU,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), aU ? this.captureSwitch(cU) : this.startPendingQuit(cU)
      }
      gameReplayOpened(UU) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(UU), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: UU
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
      pageHidden(UU) {
        if (this.exited) return;
        this.exited = !0;
        const pU = this.pendingQuit;
        null !== pU && (clearTimeout(pU.timer), this.pendingQuit = null, this.deps.onGameQuit(pU.quit), this.deps.captureOnExit("quit_context", pU.quit.properties, pU.atEpochMs));
        const aU = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          EU = this.quitContext.quit(aU);
        this.inGame && this.deps.onGameQuit(EU), this.deps.captureOnExit("quit_context", {
          ...UU,
          ...EU.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(UU) {
        this.resolvePendingQuitAsSwitch();
        const pU = {
          quit: UU,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === pU && (this.pendingQuit = null, this.deps.onGameQuit(UU), this.deps.capture("quit_context", UU.properties, pU.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = pU
      }
      resolvePendingQuitAsSwitch() {
        const UU = this.pendingQuit;
        null !== UU && (clearTimeout(UU.timer), this.pendingQuit = null, "string" === typeof UU.quit.properties.game_name_with_variation && this.captureSwitch(UU.quit))
      }
      captureSwitch(UU) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: UU.properties.game_name_with_variation,
          from_game_name: UU.properties.game_name,
          after_death: UU.reasons.includes("quit_after_death"),
          after_hitch: UU.reasons.includes("quit_after_hitch")
        })
      }
    }
    var qa = aU(10481);
    class la {
      constructor(UU) {
        this.replay = UU, this.pointerLockThrottle = new xp({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(UU) {
        UU.onUnboundKey((UU => {
          this.onUnboundKey(UU)
        })), UU.onPointerLock((UU => {
          const pU = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== pU && this.replay.capture("pointer_lock_changed", {
            locked: UU,
            in_game: "inGame" === ep.e.get("gameState"),
            menu_open: (0, mp.s)(),
            suppressed_since_last: pU
          })
        })), Jp.n.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(UU) {
        var pU, aU;
        const EU = (0, yp.b)().gameNameWithVariation;
        EU !== this.game && (this.flush(!1), this.game = EU);
        const cU = null !== (pU = (0, qa.j)(UU)) && void 0 !== pU ? pU : UU;
        this.counts.set(cU, (null !== (aU = this.counts.get(cU)) && void 0 !== aU ? aU : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(UU) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const pU = (aU = this.counts, [...aU].sort(((UU, pU) => pU[1] - UU[1] || (UU[0] < pU[0] ? -1 : 1))));
        var aU;
        let EU = 0;
        for (const [, XU] of pU) EU += XU;
        const cU = {
          key_counts: Object.fromEntries(pU),
          keys: pU.map((UU => {
            let [pU] = UU;
            return pU
          })).join(","),
          top_key: pU[0][0],
          presses: EU,
          game_name: null === this.game ? null : (0, Sp.Mb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), UU ? this.replay.captureOnExit("unbound_keys", cU) : this.replay.capture("unbound_keys", cU)
      }
    }
    var Ra = aU(434);

    function Fa(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = Ra.l[UU]) || void 0 === aU ? void 0 : aU.toLowerCase()) && void 0 !== pU ? pU : String(UU)
    }
    class Pa {
      constructor(UU, pU) {
        this.replay = UU, this.quitContext = pU, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(UU) {
        if (this.steps.has(UU)) return;
        const pU = performance.now();
        this.steps.set(UU, pU);
        const aU = Fa(UU);
        this.quitContext.noteLoadStep(aU), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: aU,
          step_number: UU,
          ms_since_page_load: Math.round(pU),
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
        let UU = null,
          pU = null;
        for (const [EU, cU] of [...this.steps].sort(((UU, pU) => UU[1] - pU[1]))) null !== pU && (null === UU || cU - pU > UU.ms) && (UU = {
          step: EU,
          ms: cU - pU
        }), pU = cU;
        const aU = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: aU,
          slowest_load_step: null === UU ? null : Fa(UU.step),
          slowest_load_step_ms: null === UU ? null : Math.round(UU.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var Ia = aU(823);
    class Za {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(UU) {
        if (this.events++, 0 !== UU.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: pU,
            deltaY: aU
          } = UU;
          0 === pU || 0 === aU || UU.shiftKey || this.diagonals++, 0 !== aU && this.addPixelStep(Math.abs(aU))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(UU) {
        this.pixelEvents++, 0 === this.notch && UU >= 10 && (this.notch = UU), (UU >= 2 && UU === this.previousDelta || this.isWholeNotches(UU)) && this.mouseLikeEvents++, this.previousDelta = UU
      }
      isWholeNotches(UU) {
        if (0 === this.notch || UU < 10) return !1;
        const pU = UU > this.notch ? UU / this.notch : this.notch / UU;
        return Math.abs(pU - Math.round(pU)) < .02
      }
      decide() {
        const UU = this.pixelEvents >= 20,
          pU = this.sawPinchGesture || this.diagonals > 0,
          aU = this.sawPinchGesture || this.diagonals >= 3 || UU && this.mouseLikeEvents <= .3 * this.pixelEvents,
          EU = this.lineEvents >= 3 || UU && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return aU && this.lineEvents > 0 || EU && pU ? "unknown" : aU ? "touchpad" : EU ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class xa {
      constructor(UU) {
        this.replay = UU, this.classifier = new Za, this.listening = new AbortController
      }
      start() {
        const UU = (0, Ia.c)();
        if ("touchOnly" === UU) return;
        const pU = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (UU => {
          this.settle(this.classifier.addWheel(UU))
        }), pU), "mouseOnly" === UU && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), pU)
      }
      settle(UU) {
        null !== UU && (this.listening.abort(), this.replay.setPointerDevice(UU))
      }
    }
    const za = ["keydown", "pointerdown", "touchstart"];

    function Ba(UU) {
      var pU;
      let aU = !1;
      const EU = (pU, EU, cU) => {
        aU || (aU = !0, UU(pU, EU, cU))
      };
      if ("undefined" !== typeof PerformanceObserver && null !== (pU = PerformanceObserver.supportedEntryTypes) && void 0 !== pU && pU.includes("first-input")) {
        const UU = new PerformanceObserver((pU => {
          const [aU] = pU.getEntries();
          UU.disconnect(), EU(aU.name, aU.startTime, !0)
        }));
        return void UU.observe({
          type: "first-input",
          buffered: !0
        })
      }
      const cU = new AbortController,
        XU = UU => {
          cU.abort(), EU(UU.type, UU.timeStamp, !1)
        };
      for (const dU of za) window.addEventListener(dU, XU, {
        capture: !0,
        passive: !0,
        signal: cU.signal
      })
    }

    function ua() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Ya {
      constructor(UU) {
        this.replay = UU, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          Ba(((UU, pU, aU) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", UU],
              ["ms_since_page_load", Math.round(pU)],
              ["buffered", aU]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(UU, pU) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", UU],
          ["ms_since_playable", Math.round(performance.now() - pU)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const UU = ua(),
          pU = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: UU ? Math.round(UU.responseStart) : null,
          first_contentful_paint_ms: pU ? Math.round(pU.startTime) : null,
          dom_content_loaded_ms: null !== UU && void 0 !== UU && UU.domContentLoadedEventEnd ? Math.round(UU.domContentLoadedEventEnd) : null,
          transfer_kb: UU ? Math.round(UU.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const aU = () => {
          var UU, pU;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (UU = null === (pU = ua()) || void 0 === pU ? void 0 : pU.loadEventStart) && void 0 !== UU ? UU : performance.now())
          })
        };
        "complete" === document.readyState ? aU() : window.addEventListener("load", aU, {
          once: !0
        })
      }
    }

    function Na(UU, pU) {
      const aU = {};
      for (const EU of Object.keys(pU)) UU[EU] !== pU[EU] && (aU[EU] = pU[EU]);
      return aU
    }
    class La {
      constructor(UU, pU) {
        this.replay = UU, this.quitContext = pU, this.settings = ep.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Jp.n.subscribe("purchaseStarted", (UU => {
          let {
            product: pU
          } = UU;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: pU
          })
        })), Jp.n.subscribe("purchaseEnded", (UU => {
          let {
            outcome: pU
          } = UU;
          this.replay.capture("purchase_ended", {
            outcome: pU
          })
        })), Jp.n.subscribe("adRequested", (UU => {
          let {
            adKind: pU,
            provider: aU
          } = UU;
          this.adRequest = {
            adKind: pU,
            provider: aU,
            atMs: performance.now()
          }
        })), Jp.n.subscribe("appManagerUpdated|soundOnFromAd", (UU => {
          UU && null !== this.playingAd ? this.onAdFinished() : UU || null !== this.playingAd || this.onAdStarted()
        })), Jp.n.subscribe("appManagerUpdated|clientEscMenuOptions", (UU => {
          ep.e.isApplyingDefaults ? this.settings = UU : this.onSettingsChanged(UU)
        }))
      }
      onAdStarted() {
        var UU, pU;
        const aU = performance.now(),
          EU = null !== this.adRequest && aU - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (UU = null === EU || void 0 === EU ? void 0 : EU.adKind) && void 0 !== UU ? UU : "unknown",
          provider: null !== (pU = null === EU || void 0 === EU ? void 0 : EU.provider) && void 0 !== pU ? pU : null,
          startedAtMs: aU
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, aU))
      }
      onAdFinished() {
        const UU = performance.now(),
          pU = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(UU), this.replay.capture("ad_finished", {
          ...this.adProperties(pU, UU),
          ad_ms: Math.round(UU - pU.startedAtMs)
        })
      }
      adProperties(UU, pU) {
        return {
          ad_kind: UU.ad_kind,
          provider: UU.provider,
          minutes_since_page_load: Math.floor(pU / 6e4),
          in_game: "inGame" === ep.e.get("gameState")
        }
      }
      onSettingsChanged(UU) {
        Object.assign(this.pendingSettings, Na(this.settings, UU)), this.settings = UU, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Ga(UU) {
      switch ((0, Lp.k)(UU)) {
        case Gp.e.DISCORD_GUILD:
          return "discord_guild";
        case Gp.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Lp.y)(UU) ? "public" : "private"
      }
    }
    class Sa {
      constructor(UU) {
        this.replay = UU, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Ya(UU), this.leaves = new Wa({
          capture: (pU, aU, EU) => {
            void 0 === EU ? UU.capture(pU, aU) : UU.captureAt(pU, aU, EU)
          },
          captureOnExit: (pU, aU, EU) => {
            UU.captureOnExit(pU, aU, EU)
          },
          onGameQuit: UU => {
            let {
              reasons: pU,
              properties: aU
            } = UU;
            const EU = aU.game_name_with_variation;
            Jp.n.Ov("sessionReplayGameQuit", {
              reasons: pU,
              gameName: "string" === typeof EU ? EU : null
            })
          },
          isMenuOpen: mp.s,
          isJoinAbandoned: gp.i,
          now: () => performance.now()
        }), this.joinLoad = new Pa(UU, this.leaves.quitContext), this.flows = Ma(UU, this.leaves.quitContext), this.health = new aa(UU, this.leaves.quitContext, this.flows)
      }
      start() {
        const UU = (0, wp.d)(),
          pU = new la(this.replay);
        null !== UU && pU.start(UU), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const aU = ep.e.get("gameState");
        "inGame" === aU ? this.joinConnectedGame() : "loadingScreen" !== aU && "findingLobby" !== aU || this.leaves.joinStarted(), this.subscribeToGameFlow(), new La(this.replay, this.leaves.quitContext).start(), new xa(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, kp.sb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.ZC()
        }), 1e3), window.addEventListener("pagehide", (() => {
          pU.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (UU => {
          UU.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const UU = UU => {
          var pU, aU;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(UU.timeStamp), this.flows.input();
          const EU = null !== (pU = null === (aU = this.flows.stay) || void 0 === aU ? void 0 : aU.playableAtMs) && void 0 !== pU ? pU : null;
          this.pageEvents.firstInGameInputSent || null === EU || this.pageEvents.onFirstInGameInput(UU.type, EU)
        };
        for (const pU of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(pU, UU, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Jp.n.subscribe("joinedGame", (UU => {
          let {
            gameNameWithVariation: pU,
            lobbyName: aU
          } = UU;
          (0, gp.i)() || this.onJoinedGame(pU, aU)
        })), Jp.n.subscribe("leaveGame", (() => {
          var UU, pU;
          const aU = null !== (UU = null === (pU = this.flows.stay) || void 0 === pU ? void 0 : pU.name) && void 0 !== UU ? UU : null;
          this.onLeftGame(), this.leaves.gameLeft(aU)
        })), Jp.n.subscribe("replayViewer|replayLoaded", (() => {
          const UU = this.flows.stay;
          null !== UU && (this.onLeftGame(), this.leaves.gameReplayOpened(UU.name))
        })), Jp.n.subscribe("matchmakeAndPlayStepCompleted", (UU => {
          let {
            step: pU
          } = UU;
          this.joinLoad.stepCompleted(pU)
        })), Jp.n.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Jp.n.subscribe("joinFailed", (UU => {
          let {
            step: pU,
            severity: aU
          } = UU;
          this.leaves.joinFailed({
            step: pU,
            severity: aU,
            game_name_with_variation: (0, yp.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Jp.n.subscribe("kickedForAfk", (() => {
          var UU, pU;
          this.leaves.kickedForAfk(null !== (UU = null === (pU = this.flows.stay) || void 0 === pU ? void 0 : pU.name) && void 0 !== UU ? UU : null)
        })), Jp.n.subscribe("unwantedLeftGame", (UU => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: UU.reason,
            can_reconnect: UU.canReconnect,
            automatically_reconnect: UU.automaticallyReconnect,
            requires_refresh: UU.requiresRefresh
          })
        })), Jp.n.subscribe("appManagerUpdated|gameState", (UU => {
          "loadingScreen" === UU ? this.leaves.joinStarted() : "findingLobby" === UU ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: ep.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === UU ? this.onPlayable() : "landingPage" === UU && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Jp.n.subscribe("appManagerUpdated|gameEntrySource", (UU => {
          "autoReconnect" !== UU && "manualReconnect" !== UU || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === UU
          })
        })), Jp.n.subscribe("sessionReplayPlayerKill", (UU => {
          let {
            killstreak: pU
          } = UU;
          this.replay.capture("player_kill", {
            killstreak: pU
          })
        }))
      }
      onPlayable() {
        (0, gp.i)() || (0, yp.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, yp.f)()) return;
        const {
          gameNameWithVariation: UU,
          lobbyName: pU
        } = (0, yp.b)();
        null !== UU && null !== pU ? this.onJoinedGame(UU, pU) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(UU, pU) {
        this.replay.takeFullSnapshot();
        const aU = (0, Lp.y)(pU),
          EU = ep.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, UU, "autoReconnect" === EU || "manualReconnect" === EU), "inGame" === ep.e.get("gameState") && this.flows.gamePlayable();
        const cU = op.clientSidePartyStateManager.getPartyInformation(),
          XU = {
            game_name: (0, Sp.Mb)(UU),
            game_name_with_variation: UU,
            game_number: this.gamesJoined,
            game_analytics_id: (0, ip.f)(UU, aU),
            is_custom_game: (0, jp.i)(UU),
            lobby_type: Ga(pU),
            in_party: null !== cU,
            party_size: null === cU ? 0 : cU.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(UU, XU), this.replay.capture("game_joined", {
          ...XU,
          entry_source: EU
        }), this.replay.capture("$screen", {
          $screen_name: XU.is_custom_game ? `custom: ${XU.game_analytics_id}` : XU.game_name
        }), this.subscribeToDeaths(UU)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const UU = this.flows.stay;
        null !== UU && (this.replay.capture("game_left", {
          game_name_with_variation: UU.name,
          duration_ms: Date.now() - UU.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(UU) {
        this.unsubscribeDeaths();
        let pU = !0;
        this.unsubscribeDeaths = Qp.gameBridge.subscribe("localPlayerAliveSet", (aU => {
          const cU = pU && !aU;
          if (pU = aU, cU) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [pU, aU, cU] = Qp.gameBridge.lookup("localPos", null), XU = {
              x: Math.round(pU),
              y: Math.round(aU),
              z: Math.round(cU)
            }, dU = this.flows.stay, HU = null === dU ? {} : {
              death_number: ++dU.deaths,
              seconds_since_join: Math.round((Date.now() - dU.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...XU,
              game_name_with_variation: UU,
              ...HU
            }), this.replay.addReplayMarker(EU.o.death, XU)
          }
        }))
      }
      ZC() {
        this.health.attachToRender();
        const UU = performance.now(),
          pU = UU - this.lastTickMs,
          aU = pU <= 5e3,
          cU = this.flows.stay;
        if (null !== cU && null !== cU.playableAtMs && !document.hidden && aU && cU.visiblePlayedMs < 6e4 && (cU.visiblePlayedMs += pU, cU.visiblePlayedMs >= 6e4)) {
          const pU = Math.round(UU);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: cU.name,
            ms_since_page_load: pU,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: pU
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.rA();
        const XU = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(XU && aU && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / pU : null);
        const dU = XU ? (0, tp.c)() : null;
        var HU;
        (null !== dU && this.replay.addPingSample(dU), this.framesThisTick = 0, this.lastTickMs = UU, this.ticks++, this.ticks % 2 === 0) && (XU && (this.inputSinceActiveMarker || !0 === (null === (HU = (0, wp.d)()) || void 0 === HU ? void 0 : HU.isHeld())) && this.replay.addReplayMarker(EU.o.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var ia = aU(43772),
      ja = aU(1572),
      ea = aU(1577),
      Qa = aU(43774),
      ta = aU(43847);

    function Ja(UU) {
      const pU = {
        ...UU.properties
      };
      return void 0 !== UU.$set && (pU.$set = {
        ...UU.properties.$set,
        ...UU.$set
      }), void 0 !== UU.$set_once && (pU.$set_once = {
        ...UU.$set_once,
        ...UU.properties.$set_once
      }), void 0 !== UU.$unset && (pU.$unset = UU.$unset), {
        uuid: UU.uuid,
        event: UU.event,
        timestampMs: UU.timestamp.getTime(),
        properties: JSON.stringify(pU)
      }
    }

    function ya(UU) {
      return UU.map((UU => {
        let {
          event: pU
        } = UU;
        return pU.uuid
      }))
    }

    function ka(UU) {
      return UU.length + 64
    }
    async function oa() {
      return new Response("{}")
    }

    function ga(UU, pU, aU, EU) {
      return Qa.e.fetch(UU, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: pU,
        signal: (0, ja.A)(3e4)
      }, aU, void 0, EU)
    }
    class ma {
      constructor(UU) {
        var pU, aU, EU, cU;
        let XU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = UU, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (pU = XU.url) && void 0 !== pU ? pU : `${ea.clientSideServerUrls.indexUrl}${ia.o}`, this.post = null !== (aU = XU.post) && void 0 !== aU ? aU : ga, this.isHidden = null !== (EU = XU.isHidden) && void 0 !== EU ? EU : () => "hidden" === document.visibilityState, this.journal = null !== (cU = XU.journal) && void 0 !== cU ? cU : null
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
      add(UU) {
        var pU;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const aU = Ja(UU),
          EU = (0, Qa.h)(JSON.stringify(aU));
        aU.properties.length > ia.l || aU.event.length > ia.j || ka(this.uploadToken) + EU > ia.e ? console.warn(`Session replay timeline event ${aU.event.slice(0,ia.j)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: aU,
          bytes: EU,
          attempts: 0
        }), null === (pU = this.journal) || void 0 === pU || pU.timelineQueued(aU), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((UU, pU) => UU.event.timestampMs - pU.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const UU = this.takeBatch();
          this.refusedTokens.has(UU.uploadToken) ? this.settle(UU, UU.events) : this.send(UU, this.unloading || this.isHidden())
        }
      }
      settle(UU, pU) {
        var aU;
        UU.journalled && pU.length > 0 && (null === (aU = this.journal) || void 0 === aU || aU.timelineSettled(ya(pU)))
      }
      rejournal(UU, pU) {
        if (!UU.journalled) {
          UU.journalled = !0;
          for (const {
              event: UU
            }
            of pU) {
            var aU;
            null === (aU = this.journal) || void 0 === aU || aU.timelineQueued(UU)
          }
        }
      }
      trimToCap() {
        var UU;
        let pU = this.retries.length + this.queue.length - 1e3;
        if (pU <= 0) return void(this.overflowWarned = !1);
        const aU = Math.min(pU, this.retries.length),
          EU = this.retries.splice(0, aU);
        pU -= aU, EU.push(...this.queue.splice(0, pU)), null === (UU = this.journal) || void 0 === UU || UU.timelineSettled(ya(EU)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const UU = this.queue.shift(),
          pU = [UU];
        let aU = ka(UU.uploadToken) + UU.bytes;
        for (; this.queue.length > 0 && pU.length < ia.g && this.queue[0].uploadToken === UU.uploadToken && aU + this.queue[0].bytes <= 32768;) {
          const UU = this.queue.shift();
          pU.push(UU), aU += UU.bytes
        }
        return {
          uploadToken: UU.uploadToken,
          events: pU,
          journalled: !0
        }
      }
      async send(UU, pU) {
        const aU = await this.sendOnce(UU, pU ? pU => {
          pU ? (this.settle(UU, UU.events), UU.journalled = !1) : this.rejournal(UU, UU.events)
        } : void 0);
        if ("refused" === aU && this.refusedTokens.add(UU.uploadToken), "retryLater" !== aU) return void this.settle(UU, UU.events);
        const EU = [],
          cU = [];
        for (const XU of UU.events)(++XU.attempts < 3 ? EU : cU).push(XU);
        cU.length > 0 && (this.settle(UU, cU), console.error(`Session replay timeline: dropped ${cU.length} events after 3 attempts.`)), this.rejournal(UU, EU), this.retries.push(...EU), this.trimToCap()
      }
      async sendOnce(UU, pU) {
        const aU = {
            uploadToken: UU.uploadToken,
            sentAtMs: Date.now(),
            events: UU.events.map((UU => UU.event))
          },
          EU = JSON.stringify(aU);
        let cU, XU;
        try {
          cU = await this.post(this.url, EU, (0, Qa.h)(EU), pU), XU = await (0, ta.e)(cU)
        } catch (dU) {
          return console.warn("Session replay timeline upload failed.", dU), "retryLater"
        }
        return "dropped" === XU.outcome ? console.error(`Session replay timeline upload failed with ${cU.status}; dropped ${UU.events.length} events.`) : "refused" === XU.outcome && console.warn(`Session replay timeline refused: ${XU.reason}; dropping this recording's events.`), XU.outcome
      }
    }
    var wa = aU(43752),
      Oa = aU(8080),
      UE = aU(1718);
    class pE {
      constructor(UU) {
        var pU;
        this.tags = new Np, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new dU(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: aU
        } = UU;
        this.onDomBatch = UU.onDomBatch;
        const HU = null !== UU.onDomBatch;
        HU && this.patchRecorder(), this.timeline = new ma(aU.uploadToken, UU.dryRun ? {
          post: oa
        } : {
          journal: UU.timelineJournal
        }), this.timeline.start(), QU(UU.posthog.projectApiKey), cU.f.init(UU.posthog.projectApiKey, kU({
          apiHost: UU.posthog.apiHost,
          recordingId: aU.recordingId,
          recordDom: HU,
          ownOrigins: [window.location.origin, new URL(ea.clientSideServerUrls.s3Url, window.location.href).origin],
          anonymised: aU.anonymised,
          showsChat: (0, EU.E)(aU),
          showsInputs: (0, EU.G)(aU),
          allowAutomatedBrowsers: (0, Oa.b)((0, Oa.h)(), !1),
          onTimelineEvent: UU => {
            this.timeline.add(UU), "$pageview" === UU.event && UU.properties.$current_url && this.addReplayMarker("$pageview", {
              href: UU.properties.$current_url
            })
          },
          onDomBatch: UU => {
            this.takeDomBatch(UU)
          }
        })), HU && cU.f.startSessionRecording({
          sampling: !0
        }), this.expectedSessionId = aU.recordingId, cU.f.onSessionId((UU => {
          UU !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${UU} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
        })), Fp(UU, HU), new rp(this).start(), Zp(aU.anonymised), this.fpsMonitor = new XU.c({
          onEpisodeStarted: UU => {
            this.capture("low_fps_started", {
              avg_fps: Math.round(UU)
            }), Jp.n.Ov("sessionReplayLowFps", {
              low: !0
            })
          },
          onEpisodeEnded: UU => {
            this.capture("low_fps_episode", {
              duration_ms: UU.durationMs,
              min_fps: UU.minFps,
              avg_fps: UU.avgFps
            }), Jp.n.Ov("sessionReplayLowFps", {
              low: !1
            })
          }
        }), this.errorLogLink = new Bp({
          dashboardHost: null !== (pU = UU.posthog.dashboardHost) && void 0 !== pU ? pU : UU.posthog.apiHost,
          recordingId: aU.recordingId,
          getSessionId: () => cU.f.get_session_id(),
          domRecorded: HU,
          captureError: (UU, pU) => {
            this.captureClientError("logged", UU, pU)
          }
        }), (0, UE.annotateLoggedErrors)(((UU, pU) => this.errorLogLink.annotate(UU, pU))), new Sa(this).start()
      }
      capture(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        cU.f.capture(UU, pU)
      }
      captureAt(UU, pU, aU) {
        cU.f.capture(UU, pU, {
          timestamp: new Date(aU)
        })
      }
      captureOnExit(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        cU.f.capture(UU, pU, {
          timestamp: new Date(aU)
        })
      }
      captureClientError(UU, pU, aU) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: UU,
          message: rU(pU).slice(0, 300),
          source: null,
          error_name: null,
          ...aU
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const UU = performance.now() + 1500,
          pU = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= UU) && clearInterval(pU)
          }), 100)
      }
      setVideoStatus(UU, pU) {
        cU.f.register({
          replay_video_status: UU
        });
        const aU = "stopped_cellular" === UU ? "cellular" : "stopped_error" === UU ? "error" : null;
        null !== aU ? (this.capture("replay_video_stopped", {
          reason: aU,
          detail: null === pU ? null : rU(pU).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: aU
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(UU, pU) {
        this.heldMarkers.add(EU.o.videoPaused, {
          paused: UU,
          grabMs: Math.round(10 * pU) / 10
        })
      }
      stopDomRecording() {
        cU.f.stopSessionRecording(), cU.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), cU.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(UU) {
        null !== this.onDomBatch ? this.onDomBatch(UU) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var UU;
        return !(null === (UU = cU.f.sessionRecording) || void 0 === UU || !UU.started) && (oU().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, gU(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const UU = oU().rrweb.record,
          pU = UU.takeFullSnapshot;
        UU.takeFullSnapshot = UU => {
          pU(UU), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(EU.o.clock, {
          epochMs: (0, wa.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(UU, pU) {
        this.clockMarked && UU % pU !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(UU) {
        var pU, aU;
        let EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || cU.f.sessionRecordingStarted()) && null !== (pU = null === (aU = cU.f.sessionRecording) || void 0 === aU ? void 0 : aU.tryAddCustomEvent(UU, EU)) && void 0 !== pU && pU
      }
      gameJoined(UU, pU) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(pU), cU.f.register(pU), this.firstGameJoined || (this.firstGameJoined = !0, cU.f.setPersonProperties(void 0, {
          first_game_ever: pU.game_name,
          first_game_ever_with_variation: pU.game_name_with_variation,
          first_game_ever_analytics_id: pU.game_analytics_id
        })), this.tags.gameJoined(UU, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(UU) {
        this.tags.setFlag(UU) && this.updateTags()
      }
      addHitch(UU) {
        this.tags.addHitch(UU) && this.updateTags()
      }
      setSessionProperties(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        cU.f.register(UU), pU && cU.f.setPersonProperties(UU)
      }
      addPingSample(UU) {
        this.tags.addPingSample(UU) && this.updateTags()
      }
      addFpsSample(UU) {
        this.fpsMonitor.addSample(UU, Date.now());
        const pU = this.fpsMonitor.getTags();
        null !== pU && (this.tags.setFpsTags(pU), this.updateTags())
      }
      addUnboundKeyPresses(UU) {
        this.tags.addUnboundKeyPresses(UU), this.updateTags()
      }
      setPointerDevice(UU) {
        this.tags.setPointerDevice(UU) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const UU = this.tags.toProperties(),
          pU = JSON.stringify(UU);
        pU !== this.lastTagsJson && (this.lastTagsJson = pU, cU.f.register(UU), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, cU.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const UU of this.gameContextKeys) cU.f.unregister(UU);
        this.gameContextKeys = []
      }
    }
  },
  43752: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    const EU = 20;
    let cU = Date.now() - performance.now();

    function XU() {
      const UU = performance.now(),
        pU = Date.now();
      return Math.abs(pU - (UU + cU)) > EU && (cU = pU - UU), UU + cU
    }
  },
  43774: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      e: () => dU,
      h: () => XU
    });
    var EU = aU(2331);
    const cU = 32768;

    function XU(UU) {
      return (new TextEncoder).encode(UU).byteLength
    }
    const dU = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(UU, pU, aU, cU, XU) {
        if (this.inFlightBytes + aU > 49152) return await fetch(UU, pU);
        this.inFlightBytes += aU, this.countLabel(cU, 1), null === XU || void 0 === XU || XU(!0);
        const dU = () => {
          this.inFlightBytes -= aU, this.countLabel(cU, -1)
        };
        let HU;
        try {
          HU = await fetch(UU, {
            ...pU,
            keepalive: !0
          })
        } catch (hU) {
          var sU;
          if (dU(), null !== (sU = pU.signal) && void 0 !== sU && sU.aborted || (0, EU.c)()) throw hU;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", hU), null === XU || void 0 === XU || XU(!1), await fetch(UU, pU)
        }
        return dU(), HU
      }
      isInFlight(UU) {
        var pU;
        return (null !== (pU = this.inFlightLabels.get(UU)) && void 0 !== pU ? pU : 0) > 0
      }
      sendBeacon(UU, pU) {
        const aU = XU(pU);
        return !(this.inFlightBytes + aU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([pU], {
          type: "text/plain"
        })), aU)
      }
      sendUploadBeacon(UU, pU, aU) {
        return !(this.inFlightBytes + aU > 40960) && this.beaconSent(navigator.sendBeacon(UU, pU), aU)
      }
      countLabel(UU, pU) {
        var aU;
        void 0 !== UU && this.inFlightLabels.set(UU, (null !== (aU = this.inFlightLabels.get(UU)) && void 0 !== aU ? aU : 0) + pU)
      }
      beaconSent(UU, pU) {
        return UU && (this.inFlightBytes += pU, setTimeout((() => {
          this.inFlightBytes -= pU
        }), 1e4)), UU
      }
    }
  },
  43847: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => HU,
      g: () => dU
    });
    var EU = aU(43774),
      cU = aU(1572);
    const XU = 3e4;

    function dU(UU, pU, aU, cU) {
      const XU = (0, EU.h)(JSON.stringify({
          uploadToken: UU,
          sentAtMs: cU,
          events: []
        })),
        dU = [];
      let HU = [],
        sU = XU;
      for (const hU of pU) {
        const pU = (0, EU.h)(JSON.stringify(hU)) + 1;
        HU.length > 0 && (HU.length >= aU.maxEvents || sU + pU > aU.maxBodyBytes) && (dU.push({
          uploadToken: UU,
          sentAtMs: cU,
          events: HU
        }), HU = [], sU = XU), HU.push(hU), sU += pU
      }
      return HU.length > 0 && dU.push({
        uploadToken: UU,
        sentAtMs: cU,
        events: HU
      }), dU
    }
    async function HU(UU) {
      if (!UU.ok) return {
        outcome: 408 === UU.status || 429 === UU.status || UU.status >= 500 ? "retryLater" : "dropped"
      };
      const pU = await UU.json();
      return "rejected" in pU ? {
        outcome: pU.retryable ? "retryLater" : "refused",
        reason: pU.reason
      } : {
        outcome: "sent"
      }
    }
    async function sU(UU, pU, aU) {
      const EU = (0, cU.A)(XU);
      try {
        const XU = await fetch(UU, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(pU),
            signal: void 0 === aU ? EU : (0, cU.l)([EU, aU])
          }),
          {
            outcome: dU,
            reason: sU
          } = await HU(XU);
        return "refused" === dU || "dropped" === dU ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==sU&&void 0!==sU?sU:XU.status}`), dU) : "sent" === dU ? "uploaded" : "retryLater"
      } catch (dU) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", dU), "retryLater"
      }
    }
  },
  14415: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    let EU = null;

    function cU() {
      return EU ??= (async () => {
        try {
          const UU = navigator.userAgentData;
          return void 0 === UU ? "none (the browser has none)" : await UU.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (UU) {
          return `failed (${String(UU)})`
        }
      })(), EU
    }
  },
  43772: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => XU,
      j: () => dU,
      l: () => HU,
      o: () => EU
    });
    const EU = "/index/replay/timeline",
      cU = 102400,
      XU = 100,
      dU = 64,
      HU = 32768
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);