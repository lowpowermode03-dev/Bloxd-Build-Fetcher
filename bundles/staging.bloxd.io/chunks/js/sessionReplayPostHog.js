export const id = 70;
export const ids = [70];
export const modules = {
  10424: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      g: () => rF,
      h: () => pF,
      l: () => ZF,
      n: () => uF
    });
    var EF = yF(994);
    const VF = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      UF = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function ZF(FF) {
      if ("ios" === FF.os) return function(FF) {
        if (null !== FF.appIosVersion) return {
          version: FF.appIosVersion,
          source: "ios_app"
        };
        const LF = (0, EF.d)(FF.userAgent);
        if (null !== LF) return {
          version: LF,
          source: "in_app_browser"
        };
        const {
          browser: yF,
          os: VF
        } = FF.agent;
        if ("Safari" === yF.name && yF.version) return {
          version: yF.version,
          source: "safari"
        };
        const UF = VF.version;
        if ("iOS" !== VF.name || !UF) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [ZF, pF = 0] = UF.split(".").map(Number);
        return ZF < 18 || 18 === ZF && pF < 6 ? {
          version: UF,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${UF}, frozen from iOS 26`
        }
      }(FF);
      const LF = FF.hintsPlatformVersion;
      if (LF) return {
        version: LF,
        source: "client_hints"
      };
      const yF = FF.agent.os.version;
      return yF ? {
        version: yF,
        source: VF.has(yF) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function pF(FF) {
      const LF = ZF(FF);
      if ("none" === LF.source) return LF.why ? `? (${LF.why})` : "?";
      const yF = "client_hints" === LF.source && "windows" === FF.os ? `${uF(LF.version)}, ` : "";
      return `${LF.version} (${yF}${UF[LF.source]})`
    }

    function uF(FF) {
      const LF = parseInt(FF, 10);
      return LF >= 13 ? "Windows 11" : LF >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function HF(FF) {
      var LF;
      return (null !== (LF = FF.fullVersionList) && void 0 !== LF ? LF : []).filter((FF => {
        let {
          brand: LF
        } = FF;
        return !/not.a.brand/i.test(LF)
      }))
    }

    function NF(FF) {
      var LF;
      const yF = HF(FF),
        EF = null !== (LF = yF.find((FF => {
          let {
            brand: LF
          } = FF;
          return "Chromium" !== LF
        }))) && void 0 !== LF ? LF : yF[0];
      return null !== EF && void 0 !== EF ? EF : null
    }

    function rF(FF) {
      const LF = HF(FF).map((FF => {
        let {
          brand: LF,
          version: yF
        } = FF;
        return `${LF} ${yF}`
      }));
      return `${FF.platform} ${FF.platformVersion||"?"}, ${LF.join(", ")||"?"}, ${FF.architecture||"?"} ${FF.bitness||"?"}-bit, model ${FF.model||"?"}, mobile ${FF.mobile}`
    }
  },
  42981: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      ReplayPostHog: () => Ky
    });
    var EF = yF(5716),
      VF = yF(42990),
      UF = yF(42973);
    class ZF {
      constructor(FF) {
        this.replay = FF, this.unsent = []
      }
      add(FF, LF) {
        this.unsent.push({
          tag: FF,
          payload: LF
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const pF = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      uF = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      HF = "redacted",
      NF = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      rF = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      AF = /\/play\//i,
      CF = /lobby|party/i;

    function JF(FF) {
      try {
        return decodeURIComponent(FF)
      } catch {
        return null
      }
    }

    function GF(FF) {
      const LF = FF.includes("%") ? JF(FF) : null;
      if (null === LF || LF === FF) return FF;
      let yF = eF(`?${LF}`).slice(1);
      return yF === LF && (yF = GF(LF)), yF === LF ? FF : encodeURIComponent(yF)
    }

    function eF(FF) {
      return FF.includes("=") || AF.test(FF) ? FF.replace(NF, ((FF, LF, yF, EF) => {
        var VF;
        const UF = (null !== (VF = JF(yF)) && void 0 !== VF ? VF : yF).toLowerCase();
        if (pF.has(UF)) return `${LF}${yF}=${HF}`;
        if (uF.has(UF) && "" !== EF) return `${LF}${yF}=<masked>`;
        const ZF = GF(EF);
        return ZF === EF ? FF : `${LF}${yF}=${ZF}`
      })).replace(rF, `$1${HF}`) : FF
    }
    const bF = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function vF(FF, LF) {
      return bF.has(FF.toLowerCase()) ? eF(LF) : LF
    }

    function QF(FF) {
      return CF.test(FF) ? HF : eF(FF)
    }

    function MF(FF) {
      if (FF)
        for (const [LF, yF] of Object.entries(FF)) "string" === typeof yF && (FF[LF] = eF(yF))
    }

    function wF(FF) {
      var LF;
      Array.isArray(FF.payload) && (FF.payload = (LF = FF.payload).some((FF => "string" === typeof FF && CF.test(FF))) ? [JSON.stringify(HF)] : LF.map((FF => "string" === typeof FF ? eF(FF) : FF))), Array.isArray(FF.trace) && (FF.trace = FF.trace.map((FF => "string" === typeof FF ? eF(FF) : FF)))
    }

    function aF(FF) {
      if (null === FF) return null;
      const LF = FF.properties.$snapshot_data;
      return MF(FF.properties), MF(FF.properties.$set), MF(FF.properties.$set_once), MF(FF.$set), MF(FF.$set_once),
        function(FF) {
          if (Array.isArray(FF))
            for (const LF of FF) {
              const FF = null === LF || void 0 === LF ? void 0 : LF.data;
              if (!FF || "object" !== typeof FF) continue;
              "string" === typeof FF.href && (FF.href = eF(FF.href));
              const yF = FF.payload;
              yF && "object" === typeof yF && (LF.type === EF.d.Plugin && "string" === typeof FF.plugin && FF.plugin.includes("console") ? wF(yF) : MF(yF))
            }
        }(LF), FF
    }
    const RF = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      qF = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      gF = new Set(["data-pad-key", "data-pad-repeat"]),
      fF = new Set(["href", "src", "srcset", "xlink:href"]),
      tF = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      XF = "img, picture, video";

    function kF(FF, LF, yF) {
      const EF = FF.toLowerCase();
      return "style" === EF ? LF.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : fF.has(EF) && "A" !== yF.tagName ? vF(FF, LF) : RF.has(EF) || qF.has(EF) || EF.startsWith("data-pad-") && !gF.has(EF) ? LF : LF.replace(/\S/g, "*")
    }

    function PF(FF) {
      if (!/^(https?:\/\/|\/)/i.test(FF)) return FF;
      let LF;
      try {
        LF = new URL(FF, "https://bloxd.invalid")
      } catch {
        return FF
      }
      const [yF = "", ...EF] = LF.pathname.split("/").slice(1), VF = `/${yF}${EF.some((FF=>""!==FF))?"/*":""}`;
      return FF.startsWith("/") ? VF : `${LF.origin}${VF}`
    }

    function nF(FF) {
      if (FF)
        for (const [LF, yF] of Object.entries(FF)) tF.has(LF) ? delete FF[LF] : "string" === typeof yF && (FF[LF] = PF(yF))
    }

    function IF(FF) {
      ! function(FF) {
        if (Array.isArray(FF))
          for (const LF of FF) {
            const FF = null === LF || void 0 === LF ? void 0 : LF.data;
            FF && "object" === typeof FF && ("string" === typeof FF.href && (FF.href = PF(FF.href)), FF.payload && "object" === typeof FF.payload && nF(FF.payload))
          }
      }(FF.properties.$snapshot_data), nF(FF.properties), "$screen" === FF.event && String(FF.properties.$screen_name).startsWith("custom: ") && (FF.properties.$screen_name = `custom: ${String(FF.properties.game_analytics_id)}`), nF(FF.properties.$set), nF(FF.properties.$set_once), nF(FF.$set), nF(FF.$set_once)
    }
    const DF = EF.i.map((FF => `.${FF}`)).join(", "),
      WF = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      KF = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      cF = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", DF, WF].join(", ");

    function mF(FF, LF) {
      try {
        if (LF && null === LF.closest(cF)) return FF
      } catch {}
      return "*".repeat(FF.length)
    }

    function hF(FF, LF, yF) {
      if (KF.has(FF.toLowerCase())) try {
        if (!yF || null !== yF.closest(WF)) return "*".repeat(LF.length)
      } catch {
        return "*".repeat(LF.length)
      }
      return vF(FF, LF)
    }
    const zF = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function BF(FF, LF) {
      return null !== LF && void 0 !== LF && LF.closest(DF) && !LF.closest(WF) ? FF : FF.replace(/\S/g, "*")
    }

    function oF(FF) {
      const LF = function(FF) {
        return FF.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...zF, XF].join(", "),
            maskTextSelector: "*",
            maskTextFn: FF.showsChat ? BF : null,
            maskAttributeFn: kF,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...zF, (LF = FF.ownOrigins, `img[src^="http"]${LF.map((FF=>`:not([src^="${FF}/"])`)).join("")}`)].join(", "),
            maskTextSelector: FF.showsChat ? WF : `${WF}, ${DF}`,
            maskAttributeFn: hF,
            maskInputFn: FF.showsInputs ? mF : null
          }
        };
        var LF
      }(FF);
      return {
        api_host: FF.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: FF.recordingId,
          isIdentifiedID: !1,
          sessionID: FF.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...uF],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: FF.allowAutomatedBrowsers,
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
        enable_recording_console_log: LF.enable_recording_console_log,
        before_send: LF => {
          const yF = aF(LF);
          return null === yF || (FF.anonymised && IF(yF), "$snapshot" === yF.event ? function(FF, LF) {
            const {
              $snapshot_data: yF,
              $window_id: EF
            } = FF.properties;
            try {
              LF({
                windowId: EF,
                events: yF
              })
            } catch (VF) {
              console.error("Session replay couldn't take a page recording batch.", VF)
            }
          }(yF, FF.onDomBatch) : FF.onTimelineEvent(yF)), null
        },
        disable_session_recording: !FF.recordDom,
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
          ...LF.session_recording
        }
      }
    }

    function sF() {
      return window.__PosthogExtensions__
    }
    var SF = yF(5792),
      lF = yF(6799),
      OF = yF(6814),
      jF = yF(905),
      YF = yF(909),
      xF = yF(5771),
      TF = yF(2309),
      iF = yF(10424),
      dF = yF(10415),
      FL = yF(104),
      LL = yF(922),
      yL = yF(1003),
      EL = yF(930),
      VL = yF(6834);
    const UL = /^\d{1,10}$/,
      ZL = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function pL(FF) {
      return Object.fromEntries(FF.filter((FF => null !== FF[1] && "" !== FF[1])))
    }

    function uL() {
      var FF;
      const LF = (0, LL.b)();
      return pL([
        ["device_pixel_ratio", Math.round(100 * (0, EL.g)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (FF = ["rec2020", "p3"].find((FF => matchMedia(`(color-gamut: ${FF})`).matches))) && void 0 !== FF ? FF : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, FL.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === LF ? null : LF]
      ])
    }

    function HL() {
      const FF = (0, FL.getGpuVendor)();
      return pL([
        ["gpu_vendor", FF],
        ["gpu_family", (0, YF.y)()],
        ["gpu_class", (0, jF.n)(FF)],
        ["gpu_model", (0, YF.C)()]
      ])
    }

    function NL(FF) {
      return void 0 !== FF && ZL.test(FF) ? FF : null
    }
    class rL {
      constructor(FF) {
        this.replay = FF, this.refreshHz = null
      }
      start() {
        Promise.all([(0, dF.d)(), (0, VL.w)()]).then((FF => {
          let [LF] = FF;
          this.tag(function(FF) {
            var LF, yF;
            const EF = (0, FL.getOperatingSystem)(),
              VF = NL(null === FF || void 0 === FF ? void 0 : FF.platformVersion),
              UF = null === FF ? null : (0, iF.e)(FF),
              ZF = NL(null === UF || void 0 === UF ? void 0 : UF.version),
              pF = (0, iF.l)({
                os: EF,
                userAgent: navigator.userAgent,
                agent: (0, FL.getUserAgentDetails)(),
                appIosVersion: yL.m,
                hintsPlatformVersion: null !== VF && void 0 !== VF ? VF : void 0
              }),
              uF = "none" === pF.source || "frozen_user_agent" === pF.source ? null : pF;
            return pL([
              ["android_model", (0, VL.b)()],
              ["cpu_architecture", (0, VL.k)()],
              ["os_bitness", "32" === (null === FF || void 0 === FF ? void 0 : FF.bitness) || "64" === (null === FF || void 0 === FF ? void 0 : FF.bitness) ? FF.bitness : null],
              ["browser_full_version", null !== UF && null !== ZF ? `${UF.brand.slice(0,40)} ${ZF}` : null],
              ["real_os_version", null !== (LF = null === uF || void 0 === uF ? void 0 : uF.version) && void 0 !== LF ? LF : null],
              ["real_os_version_source", null !== (yF = null === uF || void 0 === uF ? void 0 : uF.source) && void 0 !== yF ? yF : null],
              ["windows_release", "windows" === EF && null !== VF ? (0, iF.n)(VF) : null]
            ])
          }("string" === typeof LF ? null : LF))
        })), TF.appBridge.ready.then((() => {
          this.tag(function() {
            var FF, LF;
            const yF = null !== (FF = null === (LF = TF.appBridge.appHello) || void 0 === LF ? void 0 : LF.build) && void 0 !== FF ? FF : "";
            return pL([
              ["app_version", (0, lF.e)()],
              ["app_build", UL.test(yF) ? yF : null]
            ])
          }())
        })), (0, xF.o)((FF => {
          this.onAnalyticsUpdate(FF)
        }))
      }
      onAnalyticsUpdate(FF) {
        const LF = (0, SF.i)(FF, "su");
        if (void 0 === LF) return;
        const yF = Math.round(LF);
        yF !== this.refreshHz && (this.refreshHz = yF, this.tag(pL([
          ["refresh_hz", yF],
          ["refresh_hz_band", (0, OF.m)(yF)]
        ])))
      }
      tag(FF) {
        Object.keys(FF).length > 0 && this.replay.setSessionProperties(FF)
      }
    }
    var AL = yF(705),
      CL = yF(784);

    function JL() {
      var FF;
      const LF = navigator,
        yF = new Date;
      return {
        local_hour: yF.getHours(),
        local_weekday: yF.getDay(),
        ...LF.hardwareConcurrency ? {
          cpu_cores: LF.hardwareConcurrency
        } : {},
        ...LF.deviceMemory ? {
          device_memory_gb: LF.deviceMemory
        } : {},
        ...null !== (FF = LF.connection) && void 0 !== FF && FF.effectiveType ? {
          network_type: LF.connection.effectiveType
        } : {},
        ...uL()
      }
    }

    function GL(FF) {
      var LF;
      const yF = FF.tags;
      return {
        panel_entry_reason: null !== (LF = yF.recording_reason) && void 0 !== LF ? LF : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === yF.sample_rate ? {} : {
          panel_entry_sample_rate: yF.sample_rate
        }
      }
    }

    function eL(FF, LF) {
      return {
        recording_id: FF.recordingId,
        recording_scopes: FF.scopes.join(","),
        dom_recorded: LF
      }
    }

    function bL(FF, LF) {
      const yF = {};
      for (const [EF, VF] of Object.entries(LF)) yF[`${FF}${EF}`] = VF;
      return yF
    }
    var vL = yF(1153),
      QL = yF(7273);
    class ML {
      constructor(FF) {
        this.options = FF, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(FF, LF) {
        this.evictExpired(FF, LF);
        let yF = this.buckets.get(FF);
        var EF, VF;
        (void 0 === yF || LF - yF.startMs >= this.options.windowMs) && (yF = {
          startMs: LF,
          count: 0,
          suppressed: null !== (EF = null === (VF = yF) || void 0 === VF ? void 0 : VF.suppressed) && void 0 !== EF ? EF : 0
        }, this.buckets.set(FF, yF));
        if (yF.count >= this.options.maxPerWindow) return yF.suppressed++, null;
        yF.count++;
        const UF = yF.suppressed;
        return yF.suppressed = 0, UF
      }
      evictExpired(FF, LF) {
        if (!(LF - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = LF;
          for (const [yF, EF] of this.buckets) {
            const VF = (LF - EF.startMs) / this.options.windowMs;
            yF !== FF && VF >= (0 === EF.suppressed ? 1 : 10) && this.buckets.delete(yF)
          }
        }
      }
    }

    function wL(FF, LF, yF) {
      const EF = new URL(FF);
      return EF.pathname = `${EF.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(LF)}`, EF.searchParams.set("timestamp", String(Math.round(yF - 5e3))), EF.toString()
    }
    class aL {
      constructor(FF) {
        this.options = FF, this.throttle = new ML({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(FF, LF) {
        const yF = Date.now(),
          EF = this.throttle.allow("logged", yF);
        var VF;
        null !== EF && this.options.captureError(FF.message || FF.name, {
          error_name: FF.name || null,
          error_fingerprint: null !== (VF = LF.fingerprint) && void 0 !== VF ? VF : null,
          suppressed_since_last: EF
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: wL(this.options.dashboardHost, this.options.getSessionId(), yF)
          } : {}
        }
      }
    }

    function RL(FF) {
      return FF < 50 ? "<50" : FF < 100 ? "50-100" : FF < 200 ? "100-200" : FF < 400 ? "200-400" : "400+"
    }
    class qL {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(FF, LF) {
        this.gamesJoined.includes(FF) || this.gamesJoined.push(FF), null === this.firstGame && (this.firstGame = {
          joinedAtMs: LF,
          leftAtMs: null
        })
      }
      gameLeft(FF) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = FF)
      }
      setFlag(FF) {
        return !this.flags.has(FF) && (this.flags.add(FF), !0)
      }
      setFpsTags(FF) {
        this.fpsTags = FF
      }
      addHitch(FF) {
        return !(FF <= this.maxHitchMs) && (this.maxHitchMs = FF, !0)
      }
      addPingSample(FF) {
        const LF = this.pingTags();
        this.pingSumMs += FF, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, FF);
        const yF = this.pingTags();
        return (null === LF || void 0 === LF ? void 0 : LF.ping_avg_bucket) !== (null === yF || void 0 === yF ? void 0 : yF.ping_avg_bucket) || (null === LF || void 0 === LF ? void 0 : LF.ping_max_bucket) !== (null === yF || void 0 === yF ? void 0 : yF.ping_max_bucket)
      }
      addUnboundKeyPresses(FF) {
        for (const [yF, EF] of FF) {
          var LF;
          this.unboundKeyPresses.set(yF, (null !== (LF = this.unboundKeyPresses.get(yF)) && void 0 !== LF ? LF : 0) + EF)
        }
      }
      setPointerDevice(FF) {
        const LF = FF !== this.pointerDevice;
        return this.pointerDevice = FF, LF
      }
      toProperties() {
        var FF;
        let LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (FF = this.gamesJoined[0]) && void 0 !== FF ? FF : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(LF),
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
        let FF = 0,
          LF = "",
          yF = 0;
        for (const [EF, VF] of this.unboundKeyPresses) FF += VF, (VF > yF || VF === yF && EF < LF) && (LF = EF, yF = VF);
        return {
          unbound_key_presses: FF,
          top_unbound_key: LF
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: RL(this.pingSumMs / this.pingSamples),
          ping_max_bucket: RL(this.maxPingMs)
        }
      }
      isQuickQuit(FF) {
        var LF;
        if (null === this.firstGame) return !1;
        const yF = null !== (LF = this.firstGame.leftAtMs) && void 0 !== LF ? LF : FF;
        return null !== yF && yF - this.firstGame.joinedAtMs < EF.s
      }
    }
    var gL = yF(419),
      fL = yF(716),
      tL = yF(439),
      XL = yF(1275),
      kL = yF(713),
      PL = yF(15),
      nL = yF(2639),
      IL = yF(1768),
      DL = yF(22),
      WL = yF(1765),
      KL = yF(1609),
      cL = yF(1991),
      mL = yF(3031),
      hL = yF(2172),
      zL = yF(42947),
      BL = yF(42939),
      oL = yF(1693);
    class sL {
      constructor(FF, LF, yF) {
        this.replay = FF, this.quitContext = LF, this.flows = yF, this.errorThrottle = new ML({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ML({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (FF => {
            const LF = FF.error;
            this.captureError("error", FF.message, FF.filename ? `${FF.filename}:${FF.lineno}:${FF.colno}` : null, LF instanceof Error ? LF.name : null, (0, BL.e)(FF))
          })), window.addEventListener("unhandledrejection", (FF => {
            const LF = FF.reason;
            this.captureError("unhandled_rejection", LF instanceof Error ? LF.message : String(LF), null, LF instanceof Error ? LF.name : null, (0, BL.e)(FF))
          })), DL.j.subscribe("unrecoverableError", (FF => {
            this.captureError("unrecoverable", FF, null, null, !0)
          })),
          function(FF) {
            var LF, yF;
            if ("undefined" === typeof PerformanceObserver || null === (LF = null === (yF = PerformanceObserver.supportedEntryTypes) || void 0 === yF ? void 0 : yF.includes("long-animation-frame")) || void 0 === LF || !LF) return;
            let EF = null;
            new PerformanceObserver((LF => {
              for (const UF of LF.getEntries()) {
                var yF, VF;
                const LF = UF,
                  ZF = !(null !== EF && LF.startTime - EF.endMs < 50) || LF.duration >= 3 * (null !== (yF = null === (VF = EF) || void 0 === VF ? void 0 : VF.durationMs) && void 0 !== yF ? yF : 0);
                EF = {
                  endMs: LF.startTime + LF.duration,
                  durationMs: LF.duration
                }, !document.hidden && LF.duration >= 100 && ZF && FF({
                  frameMs: LF.duration,
                  mainThreadMs: (0, oL.k)(LF)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((FF => {
            this.onFrameHitch(FF)
          }))
      }
      attachToRender() {
        var FF;
        if (this.attachedToRender) return;
        const LF = (0, KL.kb)().gameRender();
        if (null === LF) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", LF.renderer]
          ]),
          ...HL()
        });
        const yF = null !== (FF = LF.contextEvents) && void 0 !== FF ? FF : LF.canvas;
        yF.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), yF.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(FF, LF, yF, VF, UF) {
        const ZF = QF(LF).slice(0, 300);
        UF && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const pF = this.errorThrottle.allow(`${FF}:${ZF}`, Date.now());
        null !== pF && (this.replay.captureClientError(FF, ZF, {
          source: yF,
          error_name: VF,
          suppressed_since_last: pF
        }), this.replay.addReplayMarker(EF.q.error, {
          kind: FF,
          message: ZF
        }))
      }
      onFrameHitch(FF) {
        let {
          frameMs: LF,
          mainThreadMs: yF
        } = FF;
        const EF = this.flows.stay;
        if (null === EF || null === EF.playableAtMs || performance.now() - EF.playableAtMs < 2e3) return;
        (0, hL.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(LF));
        const VF = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== VF && this.replay.capture("frame_hitch", {
          Ou: Math.round(LF),
          main_thread_ms: Math.round(yF),
          game_name_with_variation: EF.name,
          suppressed_since_last: VF
        })
      }
    }
    var SL = yF(9575),
      lL = yF(430),
      OL = yF(1325);
    class jL {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = FF, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === LF ? 1 / 0 : FF.indexOf(LF)
      }
      reach(FF) {
        const LF = this.steps.indexOf(FF);
        if (LF > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, LF), null;
        const yF = LF === this.gateIndex ? Math.max(LF, this.heldIndex) : LF;
        return yF <= this.furthestIndex ? null : (this.furthestIndex = yF, yF)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const YL = {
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
    class xL {
      constructor(FF) {
        this.threshold = FF, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(FF) {
        const {
          count: LF,
          windowMs: yF
        } = this.threshold;
        if (!this.armed && FF - this.lastAtMs >= yF && (this.armed = !0), this.lastAtMs = FF, !this.armed) return !1;
        for (this.times.push(FF); this.times.length > 0 && FF - this.times[0] >= yF;) this.times.shift();
        return !(this.times.length < LF) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class TL {
      constructor(FF) {
        this.onSignal = FF, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [LF, yF] of Object.entries(YL)) this.bursts.set(LF, new xL(yF))
      }
      note(FF, LF) {
        if (this.bursts.get(FF).note(LF)) {
          const {
            count: LF,
            windowMs: yF
          } = YL[FF];
          this.signal(FF, LF, yF)
        }
      }
      checkIdle(FF) {
        let {
          nowMs: LF,
          lastInputAtMs: yF,
          pointerLocked: EF,
          playable: VF,
          visible: UF
        } = FF;
        LF - (null !== yF && void 0 !== yF ? yF : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && EF && VF && UF && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const LF = FF && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (FF ? 1 : 0),
          frustration_signals: LF.join(",")
        }
      }
      signal(FF, LF, yF) {
        this.signalCount++, this.seen.includes(FF) || this.seen.push(FF), this.onSignal(FF, LF, yF)
      }
    }
    const iL = SL.i.indexOf("first_input"),
      dL = SL.i.indexOf("first_move"),
      Fy = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Ly {
      constructor(FF, LF, yF) {
        this.replay = FF, this.quitContext = LF, this.deps = yF, this.ladder = new jL(SL.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ML({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new ZF(FF), this.frustration = new TL(((FF, LF, yF) => {
          this.onFrustration(FF, LF, yF)
        })), LF.setFlowProperties((FF => this.quitProperties(FF)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var FF;
        this.reachStep("page_loaded"), DL.j.subscribe("sessionReplayStayOpened", (FF => {
          this.resendStay(FF)
        })), DL.j.subscribe("pointerLockUpdate", (FF => {
          this.pointerLockChanged(FF)
        })), DL.j.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), DL.j.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), DL.j.subscribe("controlsTutorialShown", (FF => {
          this.controlsTutorialShown(FF)
        })), DL.j.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), DL.j.subscribe("appManagerUpdated|menuStack", (FF => {
          this.menuStackChanged(FF)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (FF = (0, zL.e)()) || void 0 === FF || FF.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(FF, LF, yF) {
        const EF = yF && LF === this.lastGameName;
        this.lastGameName = LF, this.stopWatchingMoves();
        const VF = {
          name: LF,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new jL(SL.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = VF, this.reachStayStep("joined"), FF >= 2 && !EF && this.reachStep("second_game"), VF
      }
      gamePlayable() {
        const FF = this.currentStay;
        null !== FF && (FF.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const FF = this.currentStay;
        null === FF || null === FF.playableAtMs || FF.ladder.furthestStepIndex >= iL || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      Kr() {
        var FF, LF, yF;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (FF = this.quitContext.getLastInputAtMs()) && void 0 !== FF ? FF : 0, null !== (LF = null === (yF = this.currentStay) || void 0 === yF ? void 0 : yF.playableAtMs) && void 0 !== LF ? LF : 0),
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
          input: Fy[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(FF) {
        const LF = this.menuStack;
        this.menuStack = FF;
        const yF = (0, OL.Q)(FF);
        if (null === yF || LF.includes(yF)) return;
        if ("dialog" === yF.kind) return void this.menuOpened(yF.menu, "inventory" === yF.menu ? "first_inventory_open" : null);
        const EF = "pause" === yF.kind || yF.page === lL.m.SETTINGS;
        this.menuOpened("pause" === yF.kind ? "pause" : yF.page, EF ? "first_settings_open" : null), EF && !(0, OL.f)(LF) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(FF) {
        FF ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(FF) {
        const LF = `controls_tutorial_${FF}`;
        this.activations.has(LF) || (this.activations.add(LF), this.replay.capture("controls_tutorial_shown", {
          tutorial: FF,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const FF = this.currentStay;
        null !== FF && FF.unboundKeyPresses < SL.m && (FF.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: FF.unboundKeyPresses
        }))
      }
      noteFrustration(FF) {
        this.frustration.note(FF, this.deps.now())
      }
      quitProperties(FF) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(FF),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var FF;
        return {
          furthest_step: null !== (FF = this.ladder.furthest) && void 0 !== FF ? FF : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(FF) {
        null !== this.ladder.reach(FF) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(EF.q.step, {
          step: SL.d.indexOf(FF)
        }))
      }
      resendStay(FF) {
        const LF = this.currentStay;
        var yF;
        null !== LF && LF.name === FF && this.deps.publishStayProgress({
          furthestStep: null !== (yF = LF.ladder.furthest) && void 0 !== yF ? yF : void 0,
          unboundKeyPresses: LF.unboundKeyPresses
        })
      }
      reachStayStep(FF) {
        var LF;
        const yF = null === (LF = this.currentStay) || void 0 === LF ? void 0 : LF.ladder;
        void 0 !== yF && null !== yF.reach(FF) && this.deps.publishStayProgress({
          furthestStep: yF.furthest
        })
      }
      menuOpened(FF, LF) {
        this.replay.capture("menu_opened", {
          menu: FF
        }), null !== LF && this.activate(LF)
      }
      activate(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(FF) || (this.activations.add(FF), this.replay.capture(FF, {
          ...LF,
          ...this.timing()
        }))
      }
      timing() {
        var FF, LF;
        const yF = this.deps.now(),
          EF = null !== (FF = null === (LF = this.currentStay) || void 0 === LF ? void 0 : LF.playableAtMs) && void 0 !== FF ? FF : null;
        return {
          ms_since_page_load: Math.round(yF),
          ms_since_playable: null === EF ? null : Math.round(yF - EF)
        }
      }
      onFrustration(FF, LF, yF) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(EF.q.frustration, {
          signal: SL.e.indexOf(FF)
        });
        const VF = this.frustrationThrottle.allow(FF, Date.now());
        null !== VF && this.replay.capture("frustration_signal", {
          signal: FF,
          count: LF,
          window_ms: yF,
          suppressed_since_last: VF
        })
      }
      watchMoves() {
        var FF, LF;
        if (0 === this.moveSubscriptions.length && (null !== (FF = null === (LF = this.currentStay) || void 0 === LF ? void 0 : LF.ladder.furthestStepIndex) && void 0 !== FF ? FF : 1 / 0) < dL) {
          const FF = () => {
            this.moved()
          };
          this.moveSubscriptions = [DL.j.subscribe("usedKeyboard", FF), DL.j.subscribe("stickMoved", FF)]
        }
      }
      stopWatchingMoves() {
        for (const FF of this.moveSubscriptions) DL.j.unsubscribe(FF);
        this.moveSubscriptions = []
      }
    }
    const yy = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Ey = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Vy(FF) {
      var LF;
      return null !== (LF = Ey.find((LF => FF.includes(LF)))) && void 0 !== LF ? LF : "none"
    }

    function Uy(FF, LF, yF) {
      return null !== FF && LF - FF < yF
    }
    class Zy {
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
      setFlowProperties(FF) {
        this.flowProperties = FF
      }
      noteInput(FF) {
        this.history.lastInputAtMs = FF
      }
      noteHitch(FF) {
        this.history.lastHitchAtMs = FF
      }
      noteDeath(FF) {
        this.history.lastDeathAtMs = FF
      }
      noteError(FF) {
        this.history.lastErrorAtMs = FF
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
      noteAdFinished(FF) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = FF
      }
      noteLoadStep(FF) {
        this.lastLoadStep = FF
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(FF) {
        const LF = function(FF, LF) {
            var yF, EF;
            const VF = [];
            return Uy(LF.lastHitchAtMs, FF.nowMs, 15e3) && VF.push("quit_after_hitch"), Uy(LF.lastDeathAtMs, FF.nowMs, 15e3) && VF.push("quit_after_death"), FF.loading ? VF.push("quit_during_load") : "page" !== FF.quitFrom || FF.inGame && !FF.menuOpen || VF.push("quit_in_menu"), Uy(null !== (yF = LF.lastInputAtMs) && void 0 !== yF ? yF : 0, FF.nowMs, 6e4) || VF.push("quit_idle"), (!0 === LF.adPlaying || Uy(null !== (EF = LF.lastAdFinishedAtMs) && void 0 !== EF ? EF : null, FF.nowMs, 3e4)) && VF.push("quit_after_ad"), VF
          }(FF, this.history),
          yF = function(FF, LF) {
            var yF;
            return Uy(LF.lastDeathAtMs, FF, 1e4) || Uy(null !== (yF = LF.lastErrorAtMs) && void 0 !== yF ? yF : null, FF, 1e4)
          }(FF.nowMs, this.history),
          EF = {
            quit_from: FF.quitFrom,
            in_game: FF.inGame,
            quit_reasons: LF.join(","),
            quit_reason: Vy(LF),
            rage_quit: yF,
            ...this.flowProperties(yF)
          };
        var VF;
        LF.includes("quit_during_load") && (EF.last_load_step = null !== (VF = this.lastLoadStep) && void 0 !== VF ? VF : "none");
        null !== FF.gameName && (EF.game_name_with_variation = FF.gameName, EF.game_name = (0, tL.Cb)(FF.gameName));
        for (const UF of yy) EF[UF] = LF.includes(UF);
        return {
          reasons: LF,
          properties: EF
        }
      }
    }
    class py {
      constructor(FF) {
        this.deps = FF, this.quitContext = new Zy, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(FF) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", FF)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(FF) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: FF
        })
      }
      gameLeft(FF) {
        const LF = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          yF = this.switching,
          EF = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === FF) return;
        if (yF || (this.loading = !1), LF) return void this.quitContext.forgetGame();
        const VF = this.quitContext.quit({
          quitFrom: "game",
          gameName: FF,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: EF,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), yF ? this.captureSwitch(VF) : this.startPendingQuit(VF)
      }
      gameReplayOpened(FF) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(FF), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: FF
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
      pageHidden(FF) {
        if (this.exited) return;
        this.exited = !0;
        const LF = this.pendingQuit;
        null !== LF && (clearTimeout(LF.timer), this.pendingQuit = null, this.deps.onGameQuit(LF.quit), this.deps.captureOnExit("quit_context", LF.quit.properties, LF.atEpochMs));
        const yF = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          EF = this.quitContext.quit(yF);
        this.inGame && this.deps.onGameQuit(EF), this.deps.captureOnExit("quit_context", {
          ...FF,
          ...EF.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(FF) {
        this.resolvePendingQuitAsSwitch();
        const LF = {
          quit: FF,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === LF && (this.pendingQuit = null, this.deps.onGameQuit(FF), this.deps.capture("quit_context", FF.properties, LF.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = LF
      }
      resolvePendingQuitAsSwitch() {
        const FF = this.pendingQuit;
        null !== FF && (clearTimeout(FF.timer), this.pendingQuit = null, "string" === typeof FF.quit.properties.game_name_with_variation && this.captureSwitch(FF.quit))
      }
      captureSwitch(FF) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: FF.properties.game_name_with_variation,
          from_game_name: FF.properties.game_name,
          after_death: FF.reasons.includes("quit_after_death"),
          after_hitch: FF.reasons.includes("quit_after_hitch")
        })
      }
    }
    var uy = yF(9586);
    class Hy {
      constructor(FF) {
        this.replay = FF, this.pointerLockThrottle = new ML({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(FF) {
        FF.onUnboundKey((FF => {
          this.onUnboundKey(FF)
        })), FF.onPointerLock((FF => {
          const LF = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== LF && this.replay.capture("pointer_lock_changed", {
            locked: FF,
            in_game: "inGame" === PL.b.get("gameState"),
            menu_open: (0, hL.p)(),
            suppressed_since_last: LF
          })
        })), DL.j.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(FF) {
        var LF, yF;
        const EF = (0, WL.b)().gameNameWithVariation;
        EF !== this.game && (this.flush(!1), this.game = EF);
        const VF = null !== (LF = (0, uy.i)(FF)) && void 0 !== LF ? LF : FF;
        this.counts.set(VF, (null !== (yF = this.counts.get(VF)) && void 0 !== yF ? yF : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(FF) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const LF = (yF = this.counts, [...yF].sort(((FF, LF) => LF[1] - FF[1] || (FF[0] < LF[0] ? -1 : 1))));
        var yF;
        let EF = 0;
        for (const [, UF] of LF) EF += UF;
        const VF = {
          key_counts: Object.fromEntries(LF),
          keys: LF.map((FF => {
            let [LF] = FF;
            return LF
          })).join(","),
          top_key: LF[0][0],
          presses: EF,
          game_name: null === this.game ? null : (0, tL.Cb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), FF ? this.replay.captureOnExit("unbound_keys", VF) : this.replay.capture("unbound_keys", VF)
      }
    }
    var Ny = yF(683);

    function ry(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = Ny.q[FF]) || void 0 === yF ? void 0 : yF.toLowerCase()) && void 0 !== LF ? LF : String(FF)
    }
    class Ay {
      constructor(FF, LF) {
        this.replay = FF, this.quitContext = LF, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(FF) {
        if (this.steps.has(FF)) return;
        const LF = performance.now();
        this.steps.set(FF, LF);
        const yF = ry(FF);
        this.quitContext.noteLoadStep(yF), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: yF,
          step_number: FF,
          ms_since_page_load: Math.round(LF),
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
        let FF = null,
          LF = null;
        for (const [EF, VF] of [...this.steps].sort(((FF, LF) => FF[1] - LF[1]))) null !== LF && (null === FF || VF - LF > FF.ms) && (FF = {
          step: EF,
          ms: VF - LF
        }), LF = VF;
        const yF = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: yF,
          slowest_load_step: null === FF ? null : ry(FF.step),
          slowest_load_step_ms: null === FF ? null : Math.round(FF.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var Cy = yF(736);
    class Jy {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(FF) {
        if (this.events++, 0 !== FF.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: LF,
            deltaY: yF
          } = FF;
          0 === LF || 0 === yF || FF.shiftKey || this.diagonals++, 0 !== yF && this.addPixelStep(Math.abs(yF))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(FF) {
        this.pixelEvents++, 0 === this.notch && FF >= 10 && (this.notch = FF), (FF >= 2 && FF === this.previousDelta || this.isWholeNotches(FF)) && this.mouseLikeEvents++, this.previousDelta = FF
      }
      isWholeNotches(FF) {
        if (0 === this.notch || FF < 10) return !1;
        const LF = FF > this.notch ? FF / this.notch : this.notch / FF;
        return Math.abs(LF - Math.round(LF)) < .02
      }
      decide() {
        const FF = this.pixelEvents >= 20,
          LF = this.sawPinchGesture || this.diagonals > 0,
          yF = this.sawPinchGesture || this.diagonals >= 3 || FF && this.mouseLikeEvents <= .3 * this.pixelEvents,
          EF = this.lineEvents >= 3 || FF && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return yF && this.lineEvents > 0 || EF && LF ? "unknown" : yF ? "touchpad" : EF ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Gy {
      constructor(FF) {
        this.replay = FF, this.classifier = new Jy, this.listening = new AbortController
      }
      start() {
        const FF = (0, Cy.c)();
        if ("touchOnly" === FF) return;
        const LF = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (FF => {
          this.settle(this.classifier.addWheel(FF))
        }), LF), "mouseOnly" === FF && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), LF)
      }
      settle(FF) {
        null !== FF && (this.listening.abort(), this.replay.setPointerDevice(FF))
      }
    }
    const ey = ["keydown", "pointerdown", "touchstart"];

    function by() {
      return performance.getEntriesByType("navigation")[0]
    }
    class vy {
      constructor(FF) {
        this.replay = FF, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(FF) {
            var LF;
            let yF = !1;
            const EF = (LF, EF, VF) => {
              yF || (yF = !0, FF(LF, EF, VF))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (LF = PerformanceObserver.supportedEntryTypes) && void 0 !== LF && LF.includes("first-input")) {
              const FF = new PerformanceObserver((LF => {
                const [yF] = LF.getEntries();
                FF.disconnect(), EF(yF.name, yF.startTime, !0)
              }));
              return void FF.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const VF = new AbortController,
              UF = FF => {
                VF.abort(), EF(FF.type, FF.timeStamp, !1)
              };
            for (const ZF of ey) window.addEventListener(ZF, UF, {
              capture: !0,
              passive: !0,
              signal: VF.signal
            })
          }(((FF, LF, yF) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", FF],
              ["ms_since_page_load", Math.round(LF)],
              ["buffered", yF]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(FF, LF) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", FF],
          ["ms_since_playable", Math.round(performance.now() - LF)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const FF = by(),
          LF = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: FF ? Math.round(FF.responseStart) : null,
          first_contentful_paint_ms: LF ? Math.round(LF.startTime) : null,
          dom_content_loaded_ms: null !== FF && void 0 !== FF && FF.domContentLoadedEventEnd ? Math.round(FF.domContentLoadedEventEnd) : null,
          transfer_kb: FF ? Math.round(FF.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const yF = () => {
          var FF, LF;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (FF = null === (LF = by()) || void 0 === LF ? void 0 : LF.loadEventStart) && void 0 !== FF ? FF : performance.now())
          })
        };
        "complete" === document.readyState ? yF() : window.addEventListener("load", yF, {
          once: !0
        })
      }
    }
    class Qy {
      constructor(FF, LF) {
        this.replay = FF, this.quitContext = LF, this.settings = PL.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        DL.j.subscribe("purchaseStarted", (FF => {
          let {
            product: LF
          } = FF;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: LF
          })
        })), DL.j.subscribe("purchaseEnded", (FF => {
          let {
            outcome: LF
          } = FF;
          this.replay.capture("purchase_ended", {
            outcome: LF
          })
        })), DL.j.subscribe("adRequested", (FF => {
          let {
            adKind: LF,
            provider: yF
          } = FF;
          this.adRequest = {
            adKind: LF,
            provider: yF,
            atMs: performance.now()
          }
        })), DL.j.subscribe("appManagerUpdated|soundOnFromAd", (FF => {
          FF && null !== this.playingAd ? this.onAdFinished() : FF || null !== this.playingAd || this.onAdStarted()
        })), DL.j.subscribe("appManagerUpdated|clientEscMenuOptions", (FF => {
          PL.b.isApplyingDefaults ? this.settings = FF : this.onSettingsChanged(FF)
        }))
      }
      onAdStarted() {
        var FF, LF;
        const yF = performance.now(),
          EF = null !== this.adRequest && yF - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (FF = null === EF || void 0 === EF ? void 0 : EF.adKind) && void 0 !== FF ? FF : "unknown",
          provider: null !== (LF = null === EF || void 0 === EF ? void 0 : EF.provider) && void 0 !== LF ? LF : null,
          startedAtMs: yF
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, yF))
      }
      onAdFinished() {
        const FF = performance.now(),
          LF = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(FF), this.replay.capture("ad_finished", {
          ...this.adProperties(LF, FF),
          ad_ms: Math.round(FF - LF.startedAtMs)
        })
      }
      adProperties(FF, LF) {
        return {
          ad_kind: FF.ad_kind,
          provider: FF.provider,
          minutes_since_page_load: Math.floor(LF / 6e4),
          in_game: "inGame" === PL.b.get("gameState")
        }
      }
      onSettingsChanged(FF) {
        Object.assign(this.pendingSettings, function(FF, LF) {
          const yF = {};
          for (const EF of Object.keys(LF)) FF[EF] !== LF[EF] && (yF[EF] = LF[EF]);
          return yF
        }(this.settings, FF)), this.settings = FF, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function My(FF) {
      switch ((0, gL.j)(FF)) {
        case fL.d.DISCORD_GUILD:
          return "discord_guild";
        case fL.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, gL.v)(FF) ? "public" : "private"
      }
    }
    class wy {
      constructor(FF) {
        this.replay = FF, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new vy(FF), this.leaves = new py({
          capture: (LF, yF, EF) => {
            void 0 === EF ? FF.capture(LF, yF) : FF.captureAt(LF, yF, EF)
          },
          captureOnExit: (LF, yF, EF) => {
            FF.captureOnExit(LF, yF, EF)
          },
          onGameQuit: FF => {
            let {
              reasons: LF,
              properties: yF
            } = FF;
            const EF = yF.game_name_with_variation;
            DL.j.Hr("sessionReplayGameQuit", {
              reasons: LF,
              gameName: "string" === typeof EF ? EF : null
            })
          },
          isMenuOpen: hL.p,
          isJoinAbandoned: mL.d,
          now: () => performance.now()
        }), this.joinLoad = new Ay(FF, this.leaves.quitContext), this.flows = function(FF, LF) {
          return new Ly(FF, LF, {
            now: () => performance.now(),
            isTouchScreen: () => PL.b.get("isTouchScreen"),
            getInputDevice: () => PL.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: FF => {
              DL.j.Hr("sessionReplayStayProgress", FF)
            }
          })
        }(FF, this.leaves.quitContext), this.health = new sL(FF, this.leaves.quitContext, this.flows)
      }
      start() {
        const FF = (0, zL.e)(),
          LF = new Hy(this.replay);
        null !== FF && LF.start(FF), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const yF = PL.b.get("gameState");
        "inGame" === yF ? this.joinConnectedGame() : "loadingScreen" !== yF && "findingLobby" !== yF || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Qy(this.replay, this.leaves.quitContext).start(), new Gy(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, KL.Y)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.rM()
        }), 1e3), window.addEventListener("pagehide", (() => {
          LF.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (FF => {
          FF.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const FF = FF => {
          var LF, yF;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(FF.timeStamp), this.flows.input();
          const EF = null !== (LF = null === (yF = this.flows.stay) || void 0 === yF ? void 0 : yF.playableAtMs) && void 0 !== LF ? LF : null;
          this.pageEvents.firstInGameInputSent || null === EF || this.pageEvents.onFirstInGameInput(FF.type, EF)
        };
        for (const LF of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(LF, FF, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        DL.j.subscribe("joinedGame", (FF => {
          let {
            gameNameWithVariation: LF,
            lobbyName: yF
          } = FF;
          (0, mL.d)() || this.onJoinedGame(LF, yF)
        })), DL.j.subscribe("leaveGame", (() => {
          var FF, LF;
          const yF = null !== (FF = null === (LF = this.flows.stay) || void 0 === LF ? void 0 : LF.name) && void 0 !== FF ? FF : null;
          this.onLeftGame(), this.leaves.gameLeft(yF)
        })), DL.j.subscribe("replayViewer|replayLoaded", (() => {
          const FF = this.flows.stay;
          null !== FF && (this.onLeftGame(), this.leaves.gameReplayOpened(FF.name))
        })), DL.j.subscribe("matchmakeAndPlayStepCompleted", (FF => {
          let {
            step: LF
          } = FF;
          this.joinLoad.stepCompleted(LF)
        })), DL.j.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), DL.j.subscribe("joinFailed", (FF => {
          let {
            step: LF,
            severity: yF
          } = FF;
          this.leaves.joinFailed({
            step: LF,
            severity: yF,
            game_name_with_variation: (0, WL.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), DL.j.subscribe("kickedForAfk", (() => {
          var FF, LF;
          this.leaves.kickedForAfk(null !== (FF = null === (LF = this.flows.stay) || void 0 === LF ? void 0 : LF.name) && void 0 !== FF ? FF : null)
        })), DL.j.subscribe("unwantedLeftGame", (FF => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: FF.reason,
            can_reconnect: FF.canReconnect,
            automatically_reconnect: FF.automaticallyReconnect,
            requires_refresh: FF.requiresRefresh
          })
        })), DL.j.subscribe("appManagerUpdated|gameState", (FF => {
          "loadingScreen" === FF ? this.leaves.joinStarted() : "findingLobby" === FF ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: PL.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === FF ? this.onPlayable() : "landingPage" === FF && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), DL.j.subscribe("appManagerUpdated|gameEntrySource", (FF => {
          "autoReconnect" !== FF && "manualReconnect" !== FF || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === FF
          })
        })), DL.j.subscribe("sessionReplayPlayerKill", (FF => {
          let {
            killstreak: LF
          } = FF;
          this.replay.capture("player_kill", {
            killstreak: LF
          })
        }))
      }
      onPlayable() {
        (0, mL.d)() || (0, WL.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, WL.f)()) return;
        const {
          gameNameWithVariation: FF,
          lobbyName: LF
        } = (0, WL.b)();
        null !== FF && null !== LF ? this.onJoinedGame(FF, LF) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(FF, LF) {
        this.replay.takeFullSnapshot();
        const yF = (0, gL.v)(LF),
          EF = PL.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, FF, "autoReconnect" === EF || "manualReconnect" === EF), "inGame" === PL.b.get("gameState") && this.flows.gamePlayable();
        const VF = cL.clientSidePartyStateManager.getPartyInformation(),
          UF = {
            game_name: (0, tL.Cb)(FF),
            game_name_with_variation: FF,
            game_number: this.gamesJoined,
            game_analytics_id: (0, XL.i)(FF, yF),
            is_custom_game: (0, kL.e)(FF),
            lobby_type: My(LF),
            in_party: null !== VF,
            party_size: null === VF ? 0 : VF.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(FF, UF), this.replay.capture("game_joined", {
          ...UF,
          entry_source: EF
        }), this.replay.capture("$screen", {
          $screen_name: UF.is_custom_game ? `custom: ${UF.game_analytics_id}` : UF.game_name
        }), this.subscribeToDeaths(FF)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const FF = this.flows.stay;
        null !== FF && (this.replay.capture("game_left", {
          game_name_with_variation: FF.name,
          duration_ms: Date.now() - FF.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(FF) {
        this.unsubscribeDeaths();
        let LF = !0;
        this.unsubscribeDeaths = nL.gameBridge.subscribe("localPlayerAliveSet", (yF => {
          const VF = LF && !yF;
          if (LF = yF, VF) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [LF, yF, VF] = nL.gameBridge.lookup("localPos", null), UF = {
              x: Math.round(LF),
              y: Math.round(yF),
              z: Math.round(VF)
            }, ZF = this.flows.stay, pF = null === ZF ? {} : {
              death_number: ++ZF.deaths,
              seconds_since_join: Math.round((Date.now() - ZF.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...UF,
              game_name_with_variation: FF,
              ...pF
            }), this.replay.addReplayMarker(EF.q.death, UF)
          }
        }))
      }
      rM() {
        this.health.attachToRender();
        const FF = performance.now(),
          LF = FF - this.lastTickMs,
          yF = LF <= 5e3,
          VF = this.flows.stay;
        if (null !== VF && null !== VF.playableAtMs && !document.hidden && yF && VF.visiblePlayedMs < 6e4 && (VF.visiblePlayedMs += LF, VF.visiblePlayedMs >= 6e4)) {
          const LF = Math.round(FF);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: VF.name,
            ms_since_page_load: LF,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: LF
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.Kr();
        const UF = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(UF && yF && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / LF : null);
        const ZF = UF ? (0, IL.f)() : null;
        var pF;
        (null !== ZF && this.replay.addPingSample(ZF), this.framesThisTick = 0, this.lastTickMs = FF, this.ticks++, this.ticks % 2 === 0) && (UF && (this.inputSinceActiveMarker || !0 === (null === (pF = (0, zL.e)()) || void 0 === pF ? void 0 : pF.isHeld())) && this.replay.addReplayMarker(EF.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var ay = yF(42891),
      Ry = yF(1494),
      qy = yF(1484),
      gy = yF(42897),
      fy = yF(42998);

    function ty(FF) {
      return FF.map((FF => {
        let {
          event: LF
        } = FF;
        return LF.uuid
      }))
    }

    function Xy(FF) {
      return FF.length + 64
    }
    async function ky() {
      return new Response("{}")
    }

    function Py(FF, LF, yF, EF) {
      return gy.e.fetch(FF, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: LF,
        signal: (0, Ry.C)(3e4)
      }, yF, void 0, EF)
    }
    class ny {
      constructor(FF) {
        var LF, yF, EF, VF;
        let UF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = FF, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (LF = UF.url) && void 0 !== LF ? LF : `${qy.clientSideServerUrls.indexUrl}${ay.q}`, this.post = null !== (yF = UF.post) && void 0 !== yF ? yF : Py, this.isHidden = null !== (EF = UF.isHidden) && void 0 !== EF ? EF : () => "hidden" === document.visibilityState, this.journal = null !== (VF = UF.journal) && void 0 !== VF ? VF : null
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
      add(FF) {
        var LF;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const yF = function(FF) {
            const LF = {
              ...FF.properties
            };
            return void 0 !== FF.$set && (LF.$set = {
              ...FF.properties.$set,
              ...FF.$set
            }), void 0 !== FF.$set_once && (LF.$set_once = {
              ...FF.$set_once,
              ...FF.properties.$set_once
            }), void 0 !== FF.$unset && (LF.$unset = FF.$unset), {
              uuid: FF.uuid,
              event: FF.event,
              timestampMs: FF.timestamp.getTime(),
              properties: JSON.stringify(LF)
            }
          }(FF),
          EF = (0, gy.f)(JSON.stringify(yF));
        yF.properties.length > ay.p || yF.event.length > ay.m || Xy(this.uploadToken) + EF > ay.e ? console.warn(`Session replay timeline event ${yF.event.slice(0,ay.m)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: yF,
          bytes: EF,
          attempts: 0
        }), null === (LF = this.journal) || void 0 === LF || LF.timelineQueued(yF), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((FF, LF) => FF.event.timestampMs - LF.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const FF = this.takeBatch();
          this.refusedTokens.has(FF.uploadToken) ? this.settle(FF, FF.events) : this.send(FF, this.unloading || this.isHidden())
        }
      }
      settle(FF, LF) {
        var yF;
        FF.journalled && LF.length > 0 && (null === (yF = this.journal) || void 0 === yF || yF.timelineSettled(ty(LF)))
      }
      rejournal(FF, LF) {
        if (!FF.journalled) {
          FF.journalled = !0;
          for (const {
              event: FF
            }
            of LF) {
            var yF;
            null === (yF = this.journal) || void 0 === yF || yF.timelineQueued(FF)
          }
        }
      }
      trimToCap() {
        var FF;
        let LF = this.retries.length + this.queue.length - 1e3;
        if (LF <= 0) return void(this.overflowWarned = !1);
        const yF = Math.min(LF, this.retries.length),
          EF = this.retries.splice(0, yF);
        LF -= yF, EF.push(...this.queue.splice(0, LF)), null === (FF = this.journal) || void 0 === FF || FF.timelineSettled(ty(EF)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const FF = this.queue.shift(),
          LF = [FF];
        let yF = Xy(FF.uploadToken) + FF.bytes;
        for (; this.queue.length > 0 && LF.length < ay.i && this.queue[0].uploadToken === FF.uploadToken && yF + this.queue[0].bytes <= 32768;) {
          const FF = this.queue.shift();
          LF.push(FF), yF += FF.bytes
        }
        return {
          uploadToken: FF.uploadToken,
          events: LF,
          journalled: !0
        }
      }
      async send(FF, LF) {
        const yF = await this.sendOnce(FF, LF ? LF => {
          LF ? (this.settle(FF, FF.events), FF.journalled = !1) : this.rejournal(FF, FF.events)
        } : void 0);
        if ("refused" === yF && this.refusedTokens.add(FF.uploadToken), "retryLater" !== yF) return void this.settle(FF, FF.events);
        const EF = [],
          VF = [];
        for (const UF of FF.events)(++UF.attempts < 3 ? EF : VF).push(UF);
        VF.length > 0 && (this.settle(FF, VF), console.error(`Session replay timeline: dropped ${VF.length} events after 3 attempts.`)), this.rejournal(FF, EF), this.retries.push(...EF), this.trimToCap()
      }
      async sendOnce(FF, LF) {
        const yF = {
            uploadToken: FF.uploadToken,
            sentAtMs: Date.now(),
            events: FF.events.map((FF => FF.event))
          },
          EF = JSON.stringify(yF);
        let VF, UF;
        try {
          VF = await this.post(this.url, EF, (0, gy.f)(EF), LF), UF = await (0, fy.h)(VF)
        } catch (ZF) {
          return console.warn("Session replay timeline upload failed.", ZF), "retryLater"
        }
        return "dropped" === UF.outcome ? console.error(`Session replay timeline upload failed with ${VF.status}; dropped ${FF.events.length} events.`) : "refused" === UF.outcome && console.warn(`Session replay timeline refused: ${UF.reason}; dropping this recording's events.`), UF.outcome
      }
    }
    var Iy = yF(42873),
      Dy = yF(7246),
      Wy = yF(1616);
    class Ky {
      constructor(FF) {
        var LF;
        this.tags = new qL, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new ZF(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: yF
        } = FF;
        this.onDomBatch = FF.onDomBatch;
        const pF = null !== FF.onDomBatch;
        pF && this.patchRecorder(), this.timeline = new ny(yF.uploadToken, FF.dryRun ? {
            post: ky
          } : {
            journal: FF.timelineJournal
          }), this.timeline.start(),
          function(FF) {
            const LF = {
                supportedCompression: [VF.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              yF = window;
            yF._POSTHOG_REMOTE_CONFIG = {
              ...yF._POSTHOG_REMOTE_CONFIG,
              [FF]: {
                config: LF
              }
            }
          }(FF.posthog.projectApiKey), VF.d.init(FF.posthog.projectApiKey, oF({
            apiHost: FF.posthog.apiHost,
            recordingId: yF.recordingId,
            recordDom: pF,
            ownOrigins: [window.location.origin, new URL(qy.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: yF.anonymised,
            showsChat: (0, EF.G)(yF),
            showsInputs: (0, EF.H)(yF),
            allowAutomatedBrowsers: (0, Dy.c)((0, Dy.e)(), !1),
            onTimelineEvent: FF => {
              this.timeline.add(FF), "$pageview" === FF.event && FF.properties.$current_url && this.addReplayMarker("$pageview", {
                href: FF.properties.$current_url
              })
            },
            onDomBatch: FF => {
              this.takeDomBatch(FF)
            }
          })), pF && VF.d.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = yF.recordingId, VF.d.onSessionId((FF => {
            FF !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${FF} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(FF, LF) {
            const {
              recording: yF
            } = FF, EF = {
              ...yF.tags,
              site_used: CL.siteUsed,
              subsite_used: null !== CL.subsiteUsed && void 0 !== CL.subsiteUsed ? CL.subsiteUsed : "",
              is_iframed: CL.isIframed,
              entry_path: location.pathname,
              ...JL(),
              ...eL(yF, LF),
              client_build: AL.d
            };
            VF.d.register(EF), null !== FF.videoStatus && VF.d.register({
              replay_video_status: FF.videoStatus
            }), VF.d.setPersonProperties(EF, {
              ...bL("initial_", EF),
              ...GL(yF)
            })
          }(FF, pF), new rL(this).start(),
          function(FF) {
            if (FF) return;
            const LF = FF => {
                VF.d.register({
                  replay_visit_key: (0, QL.c)(FF)
                })
              },
              yF = (0, vL.peekVisitSessionId)();
            null !== yF && LF(yF), (0, vL.onVisitStarted)(LF)
          }(yF.anonymised), this.fpsMonitor = new UF.b({
            onEpisodeStarted: FF => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(FF)
              }), DL.j.Hr("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: FF => {
              this.capture("low_fps_episode", {
                duration_ms: FF.durationMs,
                min_fps: FF.minFps,
                avg_fps: FF.avgFps
              }), DL.j.Hr("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new aL({
            dashboardHost: null !== (LF = FF.posthog.dashboardHost) && void 0 !== LF ? LF : FF.posthog.apiHost,
            recordingId: yF.recordingId,
            getSessionId: () => VF.d.get_session_id(),
            domRecorded: pF,
            captureError: (FF, LF) => {
              this.captureClientError("logged", FF, LF)
            }
          }), (0, Wy.annotateLoggedErrors)(((FF, LF) => this.errorLogLink.annotate(FF, LF))), new wy(this).start()
      }
      capture(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        VF.d.capture(FF, LF)
      }
      captureAt(FF, LF, yF) {
        VF.d.capture(FF, LF, {
          timestamp: new Date(yF)
        })
      }
      captureOnExit(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        VF.d.capture(FF, LF, {
          timestamp: new Date(yF)
        })
      }
      captureClientError(FF, LF, yF) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: FF,
          message: QF(LF).slice(0, 300),
          source: null,
          error_name: null,
          ...yF
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const FF = performance.now() + 1500,
          LF = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= FF) && clearInterval(LF)
          }), 100)
      }
      setVideoStatus(FF, LF) {
        VF.d.register({
          replay_video_status: FF
        });
        const yF = "stopped_cellular" === FF ? "cellular" : "stopped_error" === FF ? "error" : null;
        null !== yF ? (this.capture("replay_video_stopped", {
          reason: yF,
          detail: null === LF ? null : QF(LF).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: yF
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(FF, LF) {
        this.heldMarkers.add(EF.q.videoPaused, {
          paused: FF,
          grabMs: Math.round(10 * LF) / 10
        })
      }
      stopDomRecording() {
        VF.d.stopSessionRecording(), VF.d.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), VF.d.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(FF) {
        null !== this.onDomBatch ? this.onDomBatch(FF) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var FF;
        return !(null === (FF = VF.d.sessionRecording) || void 0 === FF || !FF.started) && (sF().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const FF = sF().rrwebPlugins,
            LF = FF.getRecordConsolePlugin;
          FF.getRecordConsolePlugin = () => LF({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const FF = sF().rrweb.record,
          LF = FF.takeFullSnapshot;
        FF.takeFullSnapshot = FF => {
          LF(FF), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(EF.q.clock, {
          epochMs: (0, Iy.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(FF, LF) {
        this.clockMarked && FF % LF !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(FF) {
        var LF, yF;
        let EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || VF.d.sessionRecordingStarted()) && null !== (LF = null === (yF = VF.d.sessionRecording) || void 0 === yF ? void 0 : yF.tryAddCustomEvent(FF, EF)) && void 0 !== LF && LF
      }
      gameJoined(FF, LF) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(LF), VF.d.register(LF), this.firstGameJoined || (this.firstGameJoined = !0, VF.d.setPersonProperties(void 0, {
          first_game_ever: LF.game_name,
          first_game_ever_with_variation: LF.game_name_with_variation,
          first_game_ever_analytics_id: LF.game_analytics_id
        })), this.tags.gameJoined(FF, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(FF) {
        this.tags.setFlag(FF) && this.updateTags()
      }
      addHitch(FF) {
        this.tags.addHitch(FF) && this.updateTags()
      }
      setSessionProperties(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        VF.d.register(FF), LF && VF.d.setPersonProperties(FF)
      }
      addPingSample(FF) {
        this.tags.addPingSample(FF) && this.updateTags()
      }
      addFpsSample(FF) {
        this.fpsMonitor.addSample(FF, Date.now());
        const LF = this.fpsMonitor.getTags();
        null !== LF && (this.tags.setFpsTags(LF), this.updateTags())
      }
      addUnboundKeyPresses(FF) {
        this.tags.addUnboundKeyPresses(FF), this.updateTags()
      }
      setPointerDevice(FF) {
        this.tags.setPointerDevice(FF) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const FF = this.tags.toProperties(),
          LF = JSON.stringify(FF);
        LF !== this.lastTagsJson && (this.lastTagsJson = LF, VF.d.register(FF), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, VF.d.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const FF of this.gameContextKeys) VF.d.unregister(FF);
        this.gameContextKeys = []
      }
    }
  },
  42873: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF
    });
    const EF = 20;
    let VF = Date.now() - performance.now();

    function UF() {
      const FF = performance.now(),
        LF = Date.now();
      return Math.abs(LF - (FF + VF)) > EF && (VF = LF - FF), FF + VF
    }
  },
  42897: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => ZF,
      f: () => UF
    });
    var EF = yF(2243);
    const VF = 32768;

    function UF(FF) {
      return (new TextEncoder).encode(FF).byteLength
    }
    const ZF = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(FF, LF, yF, VF, UF) {
        if (this.inFlightBytes + yF > 49152) return await fetch(FF, LF);
        this.inFlightBytes += yF, this.countLabel(VF, 1), null === UF || void 0 === UF || UF(!0);
        const ZF = () => {
          this.inFlightBytes -= yF, this.countLabel(VF, -1)
        };
        let pF;
        try {
          pF = await fetch(FF, {
            ...LF,
            keepalive: !0
          })
        } catch (HF) {
          var uF;
          if (ZF(), null !== (uF = LF.signal) && void 0 !== uF && uF.aborted || (0, EF.c)()) throw HF;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", HF), null === UF || void 0 === UF || UF(!1), await fetch(FF, LF)
        }
        return ZF(), pF
      }
      isInFlight(FF) {
        var LF;
        return (null !== (LF = this.inFlightLabels.get(FF)) && void 0 !== LF ? LF : 0) > 0
      }
      sendBeacon(FF, LF) {
        const yF = UF(LF);
        return !(this.inFlightBytes + yF > 57344) && this.beaconSent(navigator.sendBeacon(FF, new Blob([LF], {
          type: "text/plain"
        })), yF)
      }
      sendUploadBeacon(FF, LF, yF) {
        return !(this.inFlightBytes + yF > 40960) && this.beaconSent(navigator.sendBeacon(FF, LF), yF)
      }
      countLabel(FF, LF) {
        var yF;
        void 0 !== FF && this.inFlightLabels.set(FF, (null !== (yF = this.inFlightLabels.get(FF)) && void 0 !== yF ? yF : 0) + LF)
      }
      beaconSent(FF, LF) {
        return FF && (this.inFlightBytes += LF, setTimeout((() => {
          this.inFlightBytes -= LF
        }), 1e4)), FF
      }
    }
  },
  42998: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF,
      h: () => pF,
      k: () => ZF
    });
    var EF = yF(42897),
      VF = yF(1494);
    const UF = 3e4;

    function ZF(FF, LF, yF, VF) {
      const UF = (0, EF.f)(JSON.stringify({
          uploadToken: FF,
          sentAtMs: VF,
          events: []
        })),
        ZF = [];
      let pF = [],
        uF = UF;
      for (const HF of LF) {
        const LF = (0, EF.f)(JSON.stringify(HF)) + 1;
        pF.length > 0 && (pF.length >= yF.maxEvents || uF + LF > yF.maxBodyBytes) && (ZF.push({
          uploadToken: FF,
          sentAtMs: VF,
          events: pF
        }), pF = [], uF = UF), pF.push(HF), uF += LF
      }
      return pF.length > 0 && ZF.push({
        uploadToken: FF,
        sentAtMs: VF,
        events: pF
      }), ZF
    }
    async function pF(FF) {
      if (!FF.ok) return {
        outcome: 408 === FF.status || 429 === FF.status || FF.status >= 500 ? "retryLater" : "dropped"
      };
      const LF = await FF.json();
      return "rejected" in LF ? {
        outcome: LF.retryable ? "retryLater" : "refused",
        reason: LF.reason
      } : {
        outcome: "sent"
      }
    }
    async function uF(FF, LF, yF) {
      const EF = (0, VF.C)(UF);
      try {
        const UF = await fetch(FF, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(LF),
            signal: void 0 === yF ? EF : (0, VF.n)([EF, yF])
          }),
          {
            outcome: ZF,
            reason: uF
          } = await pF(UF);
        return "refused" === ZF || "dropped" === ZF ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uF&&void 0!==uF?uF:UF.status}`), ZF) : "sent" === ZF ? "uploaded" : "retryLater"
      } catch (ZF) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", ZF), "retryLater"
      }
    }
  },
  10415: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    let EF = null;

    function VF() {
      return EF ??= (async () => {
        try {
          const FF = navigator.userAgentData;
          return void 0 === FF ? "none (the browser has none)" : await FF.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (FF) {
          return `failed (${String(FF)})`
        }
      })(), EF
    }
  },
  42891: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      i: () => UF,
      m: () => ZF,
      p: () => pF,
      q: () => EF
    });
    const EF = "/index/replay/timeline",
      VF = 102400,
      UF = 100,
      ZF = 64,
      pF = 32768
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);