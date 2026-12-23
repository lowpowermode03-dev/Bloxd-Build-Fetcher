export const id = 70;
export const ids = [70];
export const modules = {
  10489: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      c: () => XV,
      e: () => KV,
      i: () => fV,
      l: () => yV
    });
    var kV = FV(1087);
    const iV = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      lV = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function fV(VV) {
      if ("ios" === VV.os) return function(VV) {
        if (null !== VV.appIosVersion) return {
          version: VV.appIosVersion,
          source: "ios_app"
        };
        const GV = (0, kV.i)(VV.userAgent);
        if (null !== GV) return {
          version: GV,
          source: "in_app_browser"
        };
        const {
          browser: FV,
          os: iV
        } = VV.agent;
        if ("Safari" === FV.name && FV.version) return {
          version: FV.version,
          source: "safari"
        };
        const lV = iV.version;
        if ("iOS" !== iV.name || !lV) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [fV, KV = 0] = lV.split(".").map(Number);
        return fV < 18 || 18 === fV && KV < 6 ? {
          version: lV,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${lV}, frozen from iOS 26`
        }
      }(VV);
      const GV = VV.hintsPlatformVersion;
      if (GV) return {
        version: GV,
        source: "client_hints"
      };
      const FV = VV.agent.os.version;
      return FV ? {
        version: FV,
        source: iV.has(FV) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function KV(VV) {
      const GV = fV(VV);
      if ("none" === GV.source) return GV.why ? `? (${GV.why})` : "?";
      const FV = "client_hints" === GV.source && "windows" === VV.os ? `${yV(GV.version)}, ` : "";
      return `${GV.version} (${FV}${lV[GV.source]})`
    }

    function yV(VV) {
      const GV = parseInt(VV, 10);
      return GV >= 13 ? "Windows 11" : GV >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function IV(VV) {
      var GV;
      return (null !== (GV = VV.fullVersionList) && void 0 !== GV ? GV : []).filter((VV => {
        let {
          brand: GV
        } = VV;
        return !/not.a.brand/i.test(GV)
      }))
    }

    function dV(VV) {
      var GV;
      const FV = IV(VV),
        kV = null !== (GV = FV.find((VV => {
          let {
            brand: GV
          } = VV;
          return "Chromium" !== GV
        }))) && void 0 !== GV ? GV : FV[0];
      return null !== kV && void 0 !== kV ? kV : null
    }

    function XV(VV) {
      const GV = IV(VV).map((VV => {
        let {
          brand: GV,
          version: FV
        } = VV;
        return `${GV} ${FV}`
      }));
      return `${VV.platform} ${VV.platformVersion||"?"}, ${GV.join(", ")||"?"}, ${VV.architecture||"?"} ${VV.bitness||"?"}-bit, model ${VV.model||"?"}, mobile ${VV.mobile}`
    }
  },
  42844: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      ReplayPostHog: () => EF
    });
    var kV = FV(5734),
      iV = FV(42846),
      lV = FV(42831);
    class fV {
      constructor(VV) {
        this.replay = VV, this.unsent = []
      }
      add(VV, GV) {
        this.unsent.push({
          tag: VV,
          payload: GV
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const KV = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      yV = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      IV = "redacted",
      dV = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      XV = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      MV = /\/play\//i,
      LV = /lobby|party/i;

    function jV(VV) {
      try {
        return decodeURIComponent(VV)
      } catch {
        return null
      }
    }

    function RV(VV) {
      const GV = VV.includes("%") ? jV(VV) : null;
      if (null === GV || GV === VV) return VV;
      let FV = eV(`?${GV}`).slice(1);
      return FV === GV && (FV = RV(GV)), FV === GV ? VV : encodeURIComponent(FV)
    }

    function eV(VV) {
      return VV.includes("=") || MV.test(VV) ? VV.replace(dV, ((VV, GV, FV, kV) => {
        var iV;
        const lV = (null !== (iV = jV(FV)) && void 0 !== iV ? iV : FV).toLowerCase();
        if (KV.has(lV)) return `${GV}${FV}=${IV}`;
        if (yV.has(lV) && "" !== kV) return `${GV}${FV}=<masked>`;
        const fV = RV(kV);
        return fV === kV ? VV : `${GV}${FV}=${fV}`
      })).replace(XV, `$1${IV}`) : VV
    }
    const gV = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function YV(VV, GV) {
      return gV.has(VV.toLowerCase()) ? eV(GV) : GV
    }

    function wV(VV) {
      return LV.test(VV) ? IV : eV(VV)
    }

    function oV(VV) {
      if (VV)
        for (const [GV, FV] of Object.entries(VV)) "string" === typeof FV && (VV[GV] = eV(FV))
    }

    function OV(VV) {
      var GV;
      Array.isArray(VV.payload) && (VV.payload = (GV = VV.payload).some((VV => "string" === typeof VV && LV.test(VV))) ? [JSON.stringify(IV)] : GV.map((VV => "string" === typeof VV ? eV(VV) : VV))), Array.isArray(VV.trace) && (VV.trace = VV.trace.map((VV => "string" === typeof VV ? eV(VV) : VV)))
    }

    function tV(VV) {
      if (null === VV) return null;
      const GV = VV.properties.$snapshot_data;
      return oV(VV.properties), oV(VV.properties.$set), oV(VV.properties.$set_once), oV(VV.$set), oV(VV.$set_once),
        function(VV) {
          if (Array.isArray(VV))
            for (const GV of VV) {
              const VV = null === GV || void 0 === GV ? void 0 : GV.data;
              if (!VV || "object" !== typeof VV) continue;
              "string" === typeof VV.href && (VV.href = eV(VV.href));
              const FV = VV.payload;
              FV && "object" === typeof FV && (GV.type === kV.c.Plugin && "string" === typeof VV.plugin && VV.plugin.includes("console") ? OV(FV) : oV(FV))
            }
        }(GV), VV
    }
    const qV = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      AV = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      TV = new Set(["data-pad-key", "data-pad-repeat"]),
      cV = new Set(["href", "src", "srcset", "xlink:href"]),
      pV = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      aV = "img, picture, video";

    function BV(VV, GV, FV) {
      const kV = VV.toLowerCase();
      return "style" === kV ? GV.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : cV.has(kV) && "A" !== FV.tagName ? YV(VV, GV) : qV.has(kV) || AV.has(kV) || kV.startsWith("data-pad-") && !TV.has(kV) ? GV : GV.replace(/\S/g, "*")
    }

    function mV(VV) {
      if (!/^(https?:\/\/|\/)/i.test(VV)) return VV;
      let GV;
      try {
        GV = new URL(VV, "https://bloxd.invalid")
      } catch {
        return VV
      }
      const [FV = "", ...kV] = GV.pathname.split("/").slice(1), iV = `/${FV}${kV.some((VV=>""!==VV))?"/*":""}`;
      return VV.startsWith("/") ? iV : `${GV.origin}${iV}`
    }

    function DV(VV) {
      if (VV)
        for (const [GV, FV] of Object.entries(VV)) pV.has(GV) ? delete VV[GV] : "string" === typeof FV && (VV[GV] = mV(FV))
    }

    function CV(VV) {
      ! function(VV) {
        if (Array.isArray(VV))
          for (const GV of VV) {
            const VV = null === GV || void 0 === GV ? void 0 : GV.data;
            VV && "object" === typeof VV && ("string" === typeof VV.href && (VV.href = mV(VV.href)), VV.payload && "object" === typeof VV.payload && DV(VV.payload))
          }
      }(VV.properties.$snapshot_data), DV(VV.properties), "$screen" === VV.event && String(VV.properties.$screen_name).startsWith("custom: ") && (VV.properties.$screen_name = `custom: ${String(VV.properties.game_analytics_id)}`), DV(VV.properties.$set), DV(VV.properties.$set_once), DV(VV.$set), DV(VV.$set_once)
    }
    const UV = kV.e.map((VV => `.${VV}`)).join(", "),
      JV = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      EV = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      uV = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", UV, JV].join(", ");

    function rV(VV, GV) {
      try {
        if (GV && null === GV.closest(uV)) return VV
      } catch {}
      return "*".repeat(VV.length)
    }

    function ZV(VV, GV, FV) {
      if (EV.has(VV.toLowerCase())) try {
        if (!FV || null !== FV.closest(JV)) return "*".repeat(GV.length)
      } catch {
        return "*".repeat(GV.length)
      }
      return YV(VV, GV)
    }
    const WV = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function vV(VV, GV) {
      return null !== GV && void 0 !== GV && GV.closest(UV) && !GV.closest(JV) ? VV : VV.replace(/\S/g, "*")
    }

    function SV(VV) {
      const GV = function(VV) {
        return VV.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...WV, aV].join(", "),
            maskTextSelector: "*",
            maskTextFn: VV.showsChat ? vV : null,
            maskAttributeFn: BV,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...WV, (GV = VV.ownOrigins, `img[src^="http"]${GV.map((VV=>`:not([src^="${VV}/"])`)).join("")}`)].join(", "),
            maskTextSelector: VV.showsChat ? JV : `${JV}, ${UV}`,
            maskAttributeFn: ZV,
            maskInputFn: VV.showsInputs ? rV : null
          }
        };
        var GV
      }(VV);
      return {
        api_host: VV.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: VV.recordingId,
          isIdentifiedID: !1,
          sessionID: VV.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...yV],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: VV.allowAutomatedBrowsers,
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
        enable_recording_console_log: GV.enable_recording_console_log,
        before_send: GV => {
          const FV = tV(GV);
          return null === FV || (VV.anonymised && CV(FV), "$snapshot" === FV.event ? function(VV, GV) {
            const {
              $snapshot_data: FV,
              $window_id: kV
            } = VV.properties;
            try {
              GV({
                windowId: kV,
                events: FV
              })
            } catch (iV) {
              console.error("Session replay couldn't take a page recording batch.", iV)
            }
          }(FV, VV.onDomBatch) : VV.onTimelineEvent(FV)), null
        },
        disable_session_recording: !VV.recordDom,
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
          ...GV.session_recording
        }
      }
    }

    function PV() {
      return window.__PosthogExtensions__
    }
    var HV = FV(5802),
      nV = FV(6850),
      xV = FV(6862),
      sV = FV(983),
      NV = FV(989),
      zV = FV(5790),
      bV = FV(2366),
      hV = FV(10489),
      QV = FV(10484),
      VG = FV(116),
      GG = FV(997),
      FG = FV(1098),
      kG = FV(1e3),
      iG = FV(6887);
    const lG = /^\d{1,10}$/,
      fG = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function KG(VV) {
      return Object.fromEntries(VV.filter((VV => null !== VV[1] && "" !== VV[1])))
    }

    function yG() {
      var VV;
      const GV = (0, GG.e)();
      return KG([
        ["device_pixel_ratio", Math.round(100 * (0, kG.g)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (VV = ["rec2020", "p3"].find((VV => matchMedia(`(color-gamut: ${VV})`).matches))) && void 0 !== VV ? VV : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, VG.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === GV ? null : GV]
      ])
    }

    function IG() {
      const VV = (0, VG.getGpuVendor)();
      return KG([
        ["gpu_vendor", VV],
        ["gpu_family", (0, NV.u)()],
        ["gpu_class", (0, sV.m)(VV)],
        ["gpu_model", (0, NV.v)()]
      ])
    }

    function dG(VV) {
      return void 0 !== VV && fG.test(VV) ? VV : null
    }
    class XG {
      constructor(VV) {
        this.replay = VV, this.refreshHz = null
      }
      start() {
        Promise.all([(0, QV.e)(), (0, iG.y)()]).then((VV => {
          let [GV] = VV;
          this.tag(function(VV) {
            var GV, FV;
            const kV = (0, VG.getOperatingSystem)(),
              iV = dG(null === VV || void 0 === VV ? void 0 : VV.platformVersion),
              lV = null === VV ? null : (0, hV.b)(VV),
              fV = dG(null === lV || void 0 === lV ? void 0 : lV.version),
              KV = (0, hV.i)({
                os: kV,
                userAgent: navigator.userAgent,
                agent: (0, VG.getUserAgentDetails)(),
                appIosVersion: FG.k,
                hintsPlatformVersion: null !== iV && void 0 !== iV ? iV : void 0
              }),
              yV = "none" === KV.source || "frozen_user_agent" === KV.source ? null : KV;
            return KG([
              ["android_model", (0, iG.e)()],
              ["cpu_architecture", (0, iG.l)()],
              ["os_bitness", "32" === (null === VV || void 0 === VV ? void 0 : VV.bitness) || "64" === (null === VV || void 0 === VV ? void 0 : VV.bitness) ? VV.bitness : null],
              ["browser_full_version", null !== lV && null !== fV ? `${lV.brand.slice(0,40)} ${fV}` : null],
              ["real_os_version", null !== (GV = null === yV || void 0 === yV ? void 0 : yV.version) && void 0 !== GV ? GV : null],
              ["real_os_version_source", null !== (FV = null === yV || void 0 === yV ? void 0 : yV.source) && void 0 !== FV ? FV : null],
              ["windows_release", "windows" === kV && null !== iV ? (0, hV.l)(iV) : null]
            ])
          }("string" === typeof GV ? null : GV))
        })), bV.appBridge.ready.then((() => {
          this.tag(function() {
            var VV, GV;
            const FV = null !== (VV = null === (GV = bV.appBridge.appHello) || void 0 === GV ? void 0 : GV.build) && void 0 !== VV ? VV : "";
            return KG([
              ["app_version", (0, nV.c)()],
              ["app_build", lG.test(FV) ? FV : null]
            ])
          }())
        })), (0, zV.k)((VV => {
          this.onAnalyticsUpdate(VV)
        }))
      }
      onAnalyticsUpdate(VV) {
        const GV = (0, HV.h)(VV, "ny");
        if (void 0 === GV) return;
        const FV = Math.round(GV);
        FV !== this.refreshHz && (this.refreshHz = FV, this.tag(KG([
          ["refresh_hz", FV],
          ["refresh_hz_band", (0, xV.o)(FV)]
        ])))
      }
      tag(VV) {
        Object.keys(VV).length > 0 && this.replay.setSessionProperties(VV)
      }
    }
    var MG = FV(479),
      LG = FV(862);

    function jG() {
      var VV;
      const GV = navigator,
        FV = new Date;
      return {
        local_hour: FV.getHours(),
        local_weekday: FV.getDay(),
        ...GV.hardwareConcurrency ? {
          cpu_cores: GV.hardwareConcurrency
        } : {},
        ...GV.deviceMemory ? {
          device_memory_gb: GV.deviceMemory
        } : {},
        ...null !== (VV = GV.connection) && void 0 !== VV && VV.effectiveType ? {
          network_type: GV.connection.effectiveType
        } : {},
        ...yG()
      }
    }

    function RG(VV) {
      var GV;
      const FV = VV.tags;
      return {
        panel_entry_reason: null !== (GV = FV.recording_reason) && void 0 !== GV ? GV : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === FV.sample_rate ? {} : {
          panel_entry_sample_rate: FV.sample_rate
        }
      }
    }

    function eG(VV, GV) {
      return {
        recording_id: VV.recordingId,
        recording_scopes: VV.scopes.join(","),
        dom_recorded: GV
      }
    }

    function gG(VV, GV) {
      const FV = {};
      for (const [kV, iV] of Object.entries(GV)) FV[`${VV}${kV}`] = iV;
      return FV
    }
    var YG = FV(1257),
      wG = FV(7332);
    class oG {
      constructor(VV) {
        this.options = VV, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(VV, GV) {
        this.evictExpired(VV, GV);
        let FV = this.buckets.get(VV);
        var kV, iV;
        (void 0 === FV || GV - FV.startMs >= this.options.windowMs) && (FV = {
          startMs: GV,
          count: 0,
          suppressed: null !== (kV = null === (iV = FV) || void 0 === iV ? void 0 : iV.suppressed) && void 0 !== kV ? kV : 0
        }, this.buckets.set(VV, FV));
        if (FV.count >= this.options.maxPerWindow) return FV.suppressed++, null;
        FV.count++;
        const lV = FV.suppressed;
        return FV.suppressed = 0, lV
      }
      evictExpired(VV, GV) {
        if (!(GV - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = GV;
          for (const [FV, kV] of this.buckets) {
            const iV = (GV - kV.startMs) / this.options.windowMs;
            FV !== VV && iV >= (0 === kV.suppressed ? 1 : 10) && this.buckets.delete(FV)
          }
        }
      }
    }

    function OG(VV, GV, FV) {
      const kV = new URL(VV);
      return kV.pathname = `${kV.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(GV)}`, kV.searchParams.set("timestamp", String(Math.round(FV - 5e3))), kV.toString()
    }
    class tG {
      constructor(VV) {
        this.options = VV, this.throttle = new oG({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(VV, GV) {
        const FV = Date.now(),
          kV = this.throttle.allow("logged", FV);
        var iV;
        null !== kV && this.options.captureError(VV.message || VV.name, {
          error_name: VV.name || null,
          error_fingerprint: null !== (iV = GV.fingerprint) && void 0 !== iV ? iV : null,
          suppressed_since_last: kV
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: OG(this.options.dashboardHost, this.options.getSessionId(), FV)
          } : {}
        }
      }
    }

    function qG(VV) {
      return VV < 50 ? "<50" : VV < 100 ? "50-100" : VV < 200 ? "100-200" : VV < 400 ? "200-400" : "400+"
    }
    class AG {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(VV, GV) {
        this.gamesJoined.includes(VV) || this.gamesJoined.push(VV), null === this.firstGame && (this.firstGame = {
          joinedAtMs: GV,
          leftAtMs: null
        })
      }
      gameLeft(VV) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = VV)
      }
      setFlag(VV) {
        return !this.flags.has(VV) && (this.flags.add(VV), !0)
      }
      setFpsTags(VV) {
        this.fpsTags = VV
      }
      addHitch(VV) {
        return !(VV <= this.maxHitchMs) && (this.maxHitchMs = VV, !0)
      }
      addPingSample(VV) {
        const GV = this.pingTags();
        this.pingSumMs += VV, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, VV);
        const FV = this.pingTags();
        return (null === GV || void 0 === GV ? void 0 : GV.ping_avg_bucket) !== (null === FV || void 0 === FV ? void 0 : FV.ping_avg_bucket) || (null === GV || void 0 === GV ? void 0 : GV.ping_max_bucket) !== (null === FV || void 0 === FV ? void 0 : FV.ping_max_bucket)
      }
      addUnboundKeyPresses(VV) {
        for (const [FV, kV] of VV) {
          var GV;
          this.unboundKeyPresses.set(FV, (null !== (GV = this.unboundKeyPresses.get(FV)) && void 0 !== GV ? GV : 0) + kV)
        }
      }
      setPointerDevice(VV) {
        const GV = VV !== this.pointerDevice;
        return this.pointerDevice = VV, GV
      }
      toProperties() {
        var VV;
        let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (VV = this.gamesJoined[0]) && void 0 !== VV ? VV : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(GV),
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
        let VV = 0,
          GV = "",
          FV = 0;
        for (const [kV, iV] of this.unboundKeyPresses) VV += iV, (iV > FV || iV === FV && kV < GV) && (GV = kV, FV = iV);
        return {
          unbound_key_presses: VV,
          top_unbound_key: GV
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: qG(this.pingSumMs / this.pingSamples),
          ping_max_bucket: qG(this.maxPingMs)
        }
      }
      isQuickQuit(VV) {
        var GV;
        if (null === this.firstGame) return !1;
        const FV = null !== (GV = this.firstGame.leftAtMs) && void 0 !== GV ? GV : VV;
        return null !== FV && FV - this.firstGame.joinedAtMs < kV.m
      }
    }
    var TG = FV(786),
      cG = FV(491),
      pG = FV(169),
      aG = FV(1387),
      BG = FV(167),
      mG = FV(21),
      DG = FV(2645),
      CG = FV(1841),
      UG = FV(27),
      JG = FV(1837),
      EG = FV(1695),
      uG = FV(2027),
      rG = FV(3063),
      ZG = FV(2208),
      WG = FV(42802),
      vG = FV(42793),
      SG = FV(1766);
    class PG {
      constructor(VV, GV, FV) {
        this.replay = VV, this.quitContext = GV, this.flows = FV, this.errorThrottle = new oG({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new oG({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (VV => {
            const GV = VV.error;
            this.captureError("error", VV.message, VV.filename ? `${VV.filename}:${VV.lineno}:${VV.colno}` : null, GV instanceof Error ? GV.name : null, (0, vG.d)(VV))
          })), window.addEventListener("unhandledrejection", (VV => {
            const GV = VV.reason;
            this.captureError("unhandled_rejection", GV instanceof Error ? GV.message : String(GV), null, GV instanceof Error ? GV.name : null, (0, vG.d)(VV))
          })), UG.i.subscribe("unrecoverableError", (VV => {
            this.captureError("unrecoverable", VV, null, null, !0)
          })),
          function(VV) {
            var GV, FV;
            if ("undefined" === typeof PerformanceObserver || null === (GV = null === (FV = PerformanceObserver.supportedEntryTypes) || void 0 === FV ? void 0 : FV.includes("long-animation-frame")) || void 0 === GV || !GV) return;
            let kV = null;
            new PerformanceObserver((GV => {
              for (const lV of GV.getEntries()) {
                var FV, iV;
                const GV = lV,
                  fV = !(null !== kV && GV.startTime - kV.endMs < 50) || GV.duration >= 3 * (null !== (FV = null === (iV = kV) || void 0 === iV ? void 0 : iV.durationMs) && void 0 !== FV ? FV : 0);
                kV = {
                  endMs: GV.startTime + GV.duration,
                  durationMs: GV.duration
                }, !document.hidden && GV.duration >= 100 && fV && VV({
                  frameMs: GV.duration,
                  mainThreadMs: (0, SG.p)(GV)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((VV => {
            this.onFrameHitch(VV)
          }))
      }
      attachToRender() {
        var VV;
        if (this.attachedToRender) return;
        const GV = (0, EG.jb)().gameRender();
        if (null === GV) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", GV.renderer]
          ]),
          ...IG()
        });
        const FV = null !== (VV = GV.contextEvents) && void 0 !== VV ? VV : GV.canvas;
        FV.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), FV.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(VV, GV, FV, iV, lV) {
        const fV = wV(GV).slice(0, 300);
        lV && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const KV = this.errorThrottle.allow(`${VV}:${fV}`, Date.now());
        null !== KV && (this.replay.captureClientError(VV, fV, {
          source: FV,
          error_name: iV,
          suppressed_since_last: KV
        }), this.replay.addReplayMarker(kV.k.error, {
          kind: VV,
          message: fV
        }))
      }
      onFrameHitch(VV) {
        let {
          frameMs: GV,
          mainThreadMs: FV
        } = VV;
        const kV = this.flows.stay;
        if (null === kV || null === kV.playableAtMs || performance.now() - kV.playableAtMs < 2e3) return;
        (0, ZG.n)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(GV));
        const iV = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== iV && this.replay.capture("frame_hitch", {
          zy: Math.round(GV),
          main_thread_ms: Math.round(FV),
          game_name_with_variation: kV.name,
          suppressed_since_last: iV
        })
      }
    }
    var HG = FV(9686),
      nG = FV(481),
      xG = FV(1428);
    class sG {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = VV, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === GV ? 1 / 0 : VV.indexOf(GV)
      }
      reach(VV) {
        const GV = this.steps.indexOf(VV);
        if (GV > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, GV), null;
        const FV = GV === this.gateIndex ? Math.max(GV, this.heldIndex) : GV;
        return FV <= this.furthestIndex ? null : (this.furthestIndex = FV, FV)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const NG = {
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
    class zG {
      constructor(VV) {
        this.threshold = VV, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(VV) {
        const {
          count: GV,
          windowMs: FV
        } = this.threshold;
        if (!this.armed && VV - this.lastAtMs >= FV && (this.armed = !0), this.lastAtMs = VV, !this.armed) return !1;
        for (this.times.push(VV); this.times.length > 0 && VV - this.times[0] >= FV;) this.times.shift();
        return !(this.times.length < GV) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class bG {
      constructor(VV) {
        this.onSignal = VV, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [GV, FV] of Object.entries(NG)) this.bursts.set(GV, new zG(FV))
      }
      note(VV, GV) {
        if (this.bursts.get(VV).note(GV)) {
          const {
            count: GV,
            windowMs: FV
          } = NG[VV];
          this.signal(VV, GV, FV)
        }
      }
      checkIdle(VV) {
        let {
          nowMs: GV,
          lastInputAtMs: FV,
          pointerLocked: kV,
          playable: iV,
          visible: lV
        } = VV;
        GV - (null !== FV && void 0 !== FV ? FV : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && kV && iV && lV && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const GV = VV && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (VV ? 1 : 0),
          frustration_signals: GV.join(",")
        }
      }
      signal(VV, GV, FV) {
        this.signalCount++, this.seen.includes(VV) || this.seen.push(VV), this.onSignal(VV, GV, FV)
      }
    }
    const hG = HG.i.indexOf("first_input"),
      QG = HG.i.indexOf("first_move"),
      VF = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class GF {
      constructor(VV, GV, FV) {
        this.replay = VV, this.quitContext = GV, this.deps = FV, this.ladder = new sG(HG.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new oG({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new fV(VV), this.frustration = new bG(((VV, GV, FV) => {
          this.onFrustration(VV, GV, FV)
        })), GV.setFlowProperties((VV => this.quitProperties(VV)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var VV;
        this.reachStep("page_loaded"), UG.i.subscribe("sessionReplayStayOpened", (VV => {
          this.resendStay(VV)
        })), UG.i.subscribe("pointerLockUpdate", (VV => {
          this.pointerLockChanged(VV)
        })), UG.i.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), UG.i.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), UG.i.subscribe("controlsTutorialShown", (VV => {
          this.controlsTutorialShown(VV)
        })), UG.i.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), UG.i.subscribe("appManagerUpdated|menuStack", (VV => {
          this.menuStackChanged(VV)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (VV = (0, WG.b)()) || void 0 === VV || VV.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(VV, GV, FV) {
        const kV = FV && GV === this.lastGameName;
        this.lastGameName = GV, this.stopWatchingMoves();
        const iV = {
          name: GV,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new sG(HG.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = iV, this.reachStayStep("joined"), VV >= 2 && !kV && this.reachStep("second_game"), iV
      }
      gamePlayable() {
        const VV = this.currentStay;
        null !== VV && (VV.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const VV = this.currentStay;
        null === VV || null === VV.playableAtMs || VV.ladder.furthestStepIndex >= hG || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      PX() {
        var VV, GV, FV;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (VV = this.quitContext.getLastInputAtMs()) && void 0 !== VV ? VV : 0, null !== (GV = null === (FV = this.currentStay) || void 0 === FV ? void 0 : FV.playableAtMs) && void 0 !== GV ? GV : 0),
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
          input: VF[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(VV) {
        const GV = this.menuStack;
        this.menuStack = VV;
        const FV = (0, xG.Q)(VV);
        if (null === FV || GV.includes(FV)) return;
        if ("dialog" === FV.kind) return void this.menuOpened(FV.menu, "inventory" === FV.menu ? "first_inventory_open" : null);
        const kV = "pause" === FV.kind || FV.page === nG.j.SETTINGS;
        this.menuOpened("pause" === FV.kind ? "pause" : FV.page, kV ? "first_settings_open" : null), kV && !(0, xG.i)(GV) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(VV) {
        VV ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(VV) {
        const GV = `controls_tutorial_${VV}`;
        this.activations.has(GV) || (this.activations.add(GV), this.replay.capture("controls_tutorial_shown", {
          tutorial: VV,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const VV = this.currentStay;
        null !== VV && VV.unboundKeyPresses < HG.k && (VV.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: VV.unboundKeyPresses
        }))
      }
      noteFrustration(VV) {
        this.frustration.note(VV, this.deps.now())
      }
      quitProperties(VV) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(VV),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var VV;
        return {
          furthest_step: null !== (VV = this.ladder.furthest) && void 0 !== VV ? VV : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(VV) {
        null !== this.ladder.reach(VV) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(kV.k.step, {
          step: HG.c.indexOf(VV)
        }))
      }
      resendStay(VV) {
        const GV = this.currentStay;
        var FV;
        null !== GV && GV.name === VV && this.deps.publishStayProgress({
          furthestStep: null !== (FV = GV.ladder.furthest) && void 0 !== FV ? FV : void 0,
          unboundKeyPresses: GV.unboundKeyPresses
        })
      }
      reachStayStep(VV) {
        var GV;
        const FV = null === (GV = this.currentStay) || void 0 === GV ? void 0 : GV.ladder;
        void 0 !== FV && null !== FV.reach(VV) && this.deps.publishStayProgress({
          furthestStep: FV.furthest
        })
      }
      menuOpened(VV, GV) {
        this.replay.capture("menu_opened", {
          menu: VV
        }), null !== GV && this.activate(GV)
      }
      activate(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(VV) || (this.activations.add(VV), this.replay.capture(VV, {
          ...GV,
          ...this.timing()
        }))
      }
      timing() {
        var VV, GV;
        const FV = this.deps.now(),
          kV = null !== (VV = null === (GV = this.currentStay) || void 0 === GV ? void 0 : GV.playableAtMs) && void 0 !== VV ? VV : null;
        return {
          ms_since_page_load: Math.round(FV),
          ms_since_playable: null === kV ? null : Math.round(FV - kV)
        }
      }
      onFrustration(VV, GV, FV) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(kV.k.frustration, {
          signal: HG.g.indexOf(VV)
        });
        const iV = this.frustrationThrottle.allow(VV, Date.now());
        null !== iV && this.replay.capture("frustration_signal", {
          signal: VV,
          count: GV,
          window_ms: FV,
          suppressed_since_last: iV
        })
      }
      watchMoves() {
        var VV, GV;
        if (0 === this.moveSubscriptions.length && (null !== (VV = null === (GV = this.currentStay) || void 0 === GV ? void 0 : GV.ladder.furthestStepIndex) && void 0 !== VV ? VV : 1 / 0) < QG) {
          const VV = () => {
            this.moved()
          };
          this.moveSubscriptions = [UG.i.subscribe("usedKeyboard", VV), UG.i.subscribe("stickMoved", VV)]
        }
      }
      stopWatchingMoves() {
        for (const VV of this.moveSubscriptions) UG.i.unsubscribe(VV);
        this.moveSubscriptions = []
      }
    }
    const FF = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      kF = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function iF(VV) {
      var GV;
      return null !== (GV = kF.find((GV => VV.includes(GV)))) && void 0 !== GV ? GV : "none"
    }

    function lF(VV, GV, FV) {
      return null !== VV && GV - VV < FV
    }
    class fF {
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
      setFlowProperties(VV) {
        this.flowProperties = VV
      }
      noteInput(VV) {
        this.history.lastInputAtMs = VV
      }
      noteHitch(VV) {
        this.history.lastHitchAtMs = VV
      }
      noteDeath(VV) {
        this.history.lastDeathAtMs = VV
      }
      noteError(VV) {
        this.history.lastErrorAtMs = VV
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
      noteAdFinished(VV) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = VV
      }
      noteLoadStep(VV) {
        this.lastLoadStep = VV
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(VV) {
        const GV = function(VV, GV) {
            var FV, kV;
            const iV = [];
            return lF(GV.lastHitchAtMs, VV.nowMs, 15e3) && iV.push("quit_after_hitch"), lF(GV.lastDeathAtMs, VV.nowMs, 15e3) && iV.push("quit_after_death"), VV.loading ? iV.push("quit_during_load") : "page" !== VV.quitFrom || VV.inGame && !VV.menuOpen || iV.push("quit_in_menu"), lF(null !== (FV = GV.lastInputAtMs) && void 0 !== FV ? FV : 0, VV.nowMs, 6e4) || iV.push("quit_idle"), (!0 === GV.adPlaying || lF(null !== (kV = GV.lastAdFinishedAtMs) && void 0 !== kV ? kV : null, VV.nowMs, 3e4)) && iV.push("quit_after_ad"), iV
          }(VV, this.history),
          FV = function(VV, GV) {
            var FV;
            return lF(GV.lastDeathAtMs, VV, 1e4) || lF(null !== (FV = GV.lastErrorAtMs) && void 0 !== FV ? FV : null, VV, 1e4)
          }(VV.nowMs, this.history),
          kV = {
            quit_from: VV.quitFrom,
            in_game: VV.inGame,
            quit_reasons: GV.join(","),
            quit_reason: iF(GV),
            rage_quit: FV,
            ...this.flowProperties(FV)
          };
        var iV;
        GV.includes("quit_during_load") && (kV.last_load_step = null !== (iV = this.lastLoadStep) && void 0 !== iV ? iV : "none");
        null !== VV.gameName && (kV.game_name_with_variation = VV.gameName, kV.game_name = (0, pG.Ab)(VV.gameName));
        for (const lV of FF) kV[lV] = GV.includes(lV);
        return {
          reasons: GV,
          properties: kV
        }
      }
    }
    class KF {
      constructor(VV) {
        this.deps = VV, this.quitContext = new fF, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(VV) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", VV)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(VV) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: VV
        })
      }
      gameLeft(VV) {
        const GV = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          FV = this.switching,
          kV = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === VV) return;
        if (FV || (this.loading = !1), GV) return void this.quitContext.forgetGame();
        const iV = this.quitContext.quit({
          quitFrom: "game",
          gameName: VV,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: kV,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), FV ? this.captureSwitch(iV) : this.startPendingQuit(iV)
      }
      gameReplayOpened(VV) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(VV), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: VV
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
      pageHidden(VV) {
        if (this.exited) return;
        this.exited = !0;
        const GV = this.pendingQuit;
        null !== GV && (clearTimeout(GV.timer), this.pendingQuit = null, this.deps.onGameQuit(GV.quit), this.deps.captureOnExit("quit_context", GV.quit.properties, GV.atEpochMs));
        const FV = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          kV = this.quitContext.quit(FV);
        this.inGame && this.deps.onGameQuit(kV), this.deps.captureOnExit("quit_context", {
          ...VV,
          ...kV.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(VV) {
        this.resolvePendingQuitAsSwitch();
        const GV = {
          quit: VV,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === GV && (this.pendingQuit = null, this.deps.onGameQuit(VV), this.deps.capture("quit_context", VV.properties, GV.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = GV
      }
      resolvePendingQuitAsSwitch() {
        const VV = this.pendingQuit;
        null !== VV && (clearTimeout(VV.timer), this.pendingQuit = null, "string" === typeof VV.quit.properties.game_name_with_variation && this.captureSwitch(VV.quit))
      }
      captureSwitch(VV) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: VV.properties.game_name_with_variation,
          from_game_name: VV.properties.game_name,
          after_death: VV.reasons.includes("quit_after_death"),
          after_hitch: VV.reasons.includes("quit_after_hitch")
        })
      }
    }
    var yF = FV(9696);
    class IF {
      constructor(VV) {
        this.replay = VV, this.pointerLockThrottle = new oG({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(VV) {
        VV.onUnboundKey((VV => {
          this.onUnboundKey(VV)
        })), VV.onPointerLock((VV => {
          const GV = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== GV && this.replay.capture("pointer_lock_changed", {
            locked: VV,
            in_game: "inGame" === mG.e.get("gameState"),
            menu_open: (0, ZG.n)(),
            suppressed_since_last: GV
          })
        })), UG.i.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(VV) {
        var GV, FV;
        const kV = (0, JG.b)().gameNameWithVariation;
        kV !== this.game && (this.flush(!1), this.game = kV);
        const iV = null !== (GV = (0, yF.h)(VV)) && void 0 !== GV ? GV : VV;
        this.counts.set(iV, (null !== (FV = this.counts.get(iV)) && void 0 !== FV ? FV : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(VV) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const GV = (FV = this.counts, [...FV].sort(((VV, GV) => GV[1] - VV[1] || (VV[0] < GV[0] ? -1 : 1))));
        var FV;
        let kV = 0;
        for (const [, lV] of GV) kV += lV;
        const iV = {
          key_counts: Object.fromEntries(GV),
          keys: GV.map((VV => {
            let [GV] = VV;
            return GV
          })).join(","),
          top_key: GV[0][0],
          presses: kV,
          game_name: null === this.game ? null : (0, pG.Ab)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), VV ? this.replay.captureOnExit("unbound_keys", iV) : this.replay.capture("unbound_keys", iV)
      }
    }
    var dF = FV(453);

    function XF(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = dF.o[VV]) || void 0 === FV ? void 0 : FV.toLowerCase()) && void 0 !== GV ? GV : String(VV)
    }
    class MF {
      constructor(VV, GV) {
        this.replay = VV, this.quitContext = GV, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(VV) {
        if (this.steps.has(VV)) return;
        const GV = performance.now();
        this.steps.set(VV, GV);
        const FV = XF(VV);
        this.quitContext.noteLoadStep(FV), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: FV,
          step_number: VV,
          ms_since_page_load: Math.round(GV),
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
        let VV = null,
          GV = null;
        for (const [kV, iV] of [...this.steps].sort(((VV, GV) => VV[1] - GV[1]))) null !== GV && (null === VV || iV - GV > VV.ms) && (VV = {
          step: kV,
          ms: iV - GV
        }), GV = iV;
        const FV = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: FV,
          slowest_load_step: null === VV ? null : XF(VV.step),
          slowest_load_step_ms: null === VV ? null : Math.round(VV.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var LF = FV(813);
    class jF {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(VV) {
        if (this.events++, 0 !== VV.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: GV,
            deltaY: FV
          } = VV;
          0 === GV || 0 === FV || VV.shiftKey || this.diagonals++, 0 !== FV && this.addPixelStep(Math.abs(FV))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(VV) {
        this.pixelEvents++, 0 === this.notch && VV >= 10 && (this.notch = VV), (VV >= 2 && VV === this.previousDelta || this.isWholeNotches(VV)) && this.mouseLikeEvents++, this.previousDelta = VV
      }
      isWholeNotches(VV) {
        if (0 === this.notch || VV < 10) return !1;
        const GV = VV > this.notch ? VV / this.notch : this.notch / VV;
        return Math.abs(GV - Math.round(GV)) < .02
      }
      decide() {
        const VV = this.pixelEvents >= 20,
          GV = this.sawPinchGesture || this.diagonals > 0,
          FV = this.sawPinchGesture || this.diagonals >= 3 || VV && this.mouseLikeEvents <= .3 * this.pixelEvents,
          kV = this.lineEvents >= 3 || VV && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return FV && this.lineEvents > 0 || kV && GV ? "unknown" : FV ? "touchpad" : kV ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class RF {
      constructor(VV) {
        this.replay = VV, this.classifier = new jF, this.listening = new AbortController
      }
      start() {
        const VV = (0, LF.b)();
        if ("touchOnly" === VV) return;
        const GV = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (VV => {
          this.settle(this.classifier.addWheel(VV))
        }), GV), "mouseOnly" === VV && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), GV)
      }
      settle(VV) {
        null !== VV && (this.listening.abort(), this.replay.setPointerDevice(VV))
      }
    }
    const eF = ["keydown", "pointerdown", "touchstart"];

    function gF() {
      return performance.getEntriesByType("navigation")[0]
    }
    class YF {
      constructor(VV) {
        this.replay = VV, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(VV) {
            var GV;
            let FV = !1;
            const kV = (GV, kV, iV) => {
              FV || (FV = !0, VV(GV, kV, iV))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (GV = PerformanceObserver.supportedEntryTypes) && void 0 !== GV && GV.includes("first-input")) {
              const VV = new PerformanceObserver((GV => {
                const [FV] = GV.getEntries();
                VV.disconnect(), kV(FV.name, FV.startTime, !0)
              }));
              return void VV.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const iV = new AbortController,
              lV = VV => {
                iV.abort(), kV(VV.type, VV.timeStamp, !1)
              };
            for (const fV of eF) window.addEventListener(fV, lV, {
              capture: !0,
              passive: !0,
              signal: iV.signal
            })
          }(((VV, GV, FV) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", VV],
              ["ms_since_page_load", Math.round(GV)],
              ["buffered", FV]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(VV, GV) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", VV],
          ["ms_since_playable", Math.round(performance.now() - GV)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const VV = gF(),
          GV = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: VV ? Math.round(VV.responseStart) : null,
          first_contentful_paint_ms: GV ? Math.round(GV.startTime) : null,
          dom_content_loaded_ms: null !== VV && void 0 !== VV && VV.domContentLoadedEventEnd ? Math.round(VV.domContentLoadedEventEnd) : null,
          transfer_kb: VV ? Math.round(VV.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const FV = () => {
          var VV, GV;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (VV = null === (GV = gF()) || void 0 === GV ? void 0 : GV.loadEventStart) && void 0 !== VV ? VV : performance.now())
          })
        };
        "complete" === document.readyState ? FV() : window.addEventListener("load", FV, {
          once: !0
        })
      }
    }
    class wF {
      constructor(VV, GV) {
        this.replay = VV, this.quitContext = GV, this.settings = mG.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        UG.i.subscribe("purchaseStarted", (VV => {
          let {
            product: GV
          } = VV;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: GV
          })
        })), UG.i.subscribe("purchaseEnded", (VV => {
          let {
            outcome: GV
          } = VV;
          this.replay.capture("purchase_ended", {
            outcome: GV
          })
        })), UG.i.subscribe("adRequested", (VV => {
          let {
            adKind: GV,
            provider: FV
          } = VV;
          this.adRequest = {
            adKind: GV,
            provider: FV,
            atMs: performance.now()
          }
        })), UG.i.subscribe("appManagerUpdated|soundOnFromAd", (VV => {
          VV && null !== this.playingAd ? this.onAdFinished() : VV || null !== this.playingAd || this.onAdStarted()
        })), UG.i.subscribe("appManagerUpdated|clientEscMenuOptions", (VV => {
          mG.e.isApplyingDefaults ? this.settings = VV : this.onSettingsChanged(VV)
        }))
      }
      onAdStarted() {
        var VV, GV;
        const FV = performance.now(),
          kV = null !== this.adRequest && FV - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (VV = null === kV || void 0 === kV ? void 0 : kV.adKind) && void 0 !== VV ? VV : "unknown",
          provider: null !== (GV = null === kV || void 0 === kV ? void 0 : kV.provider) && void 0 !== GV ? GV : null,
          startedAtMs: FV
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, FV))
      }
      onAdFinished() {
        const VV = performance.now(),
          GV = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(VV), this.replay.capture("ad_finished", {
          ...this.adProperties(GV, VV),
          ad_ms: Math.round(VV - GV.startedAtMs)
        })
      }
      adProperties(VV, GV) {
        return {
          ad_kind: VV.ad_kind,
          provider: VV.provider,
          minutes_since_page_load: Math.floor(GV / 6e4),
          in_game: "inGame" === mG.e.get("gameState")
        }
      }
      onSettingsChanged(VV) {
        Object.assign(this.pendingSettings, function(VV, GV) {
          const FV = {};
          for (const kV of Object.keys(GV)) VV[kV] !== GV[kV] && (FV[kV] = GV[kV]);
          return FV
        }(this.settings, VV)), this.settings = VV, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function oF(VV) {
      switch ((0, TG.o)(VV)) {
        case cG.c.DISCORD_GUILD:
          return "discord_guild";
        case cG.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, TG.B)(VV) ? "public" : "private"
      }
    }
    class OF {
      constructor(VV) {
        this.replay = VV, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new YF(VV), this.leaves = new KF({
          capture: (GV, FV, kV) => {
            void 0 === kV ? VV.capture(GV, FV) : VV.captureAt(GV, FV, kV)
          },
          captureOnExit: (GV, FV, kV) => {
            VV.captureOnExit(GV, FV, kV)
          },
          onGameQuit: VV => {
            let {
              reasons: GV,
              properties: FV
            } = VV;
            const kV = FV.game_name_with_variation;
            UG.i.wX("sessionReplayGameQuit", {
              reasons: GV,
              gameName: "string" === typeof kV ? kV : null
            })
          },
          isMenuOpen: ZG.n,
          isJoinAbandoned: rG.d,
          now: () => performance.now()
        }), this.joinLoad = new MF(VV, this.leaves.quitContext), this.flows = function(VV, GV) {
          return new GF(VV, GV, {
            now: () => performance.now(),
            isTouchScreen: () => mG.e.get("isTouchScreen"),
            getInputDevice: () => mG.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: VV => {
              UG.i.wX("sessionReplayStayProgress", VV)
            }
          })
        }(VV, this.leaves.quitContext), this.health = new PG(VV, this.leaves.quitContext, this.flows)
      }
      start() {
        const VV = (0, WG.b)(),
          GV = new IF(this.replay);
        null !== VV && GV.start(VV), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const FV = mG.e.get("gameState");
        "inGame" === FV ? this.joinConnectedGame() : "loadingScreen" !== FV && "findingLobby" !== FV || this.leaves.joinStarted(), this.subscribeToGameFlow(), new wF(this.replay, this.leaves.quitContext).start(), new RF(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, EG.db)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.Jw()
        }), 1e3), window.addEventListener("pagehide", (() => {
          GV.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (VV => {
          VV.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const VV = VV => {
          var GV, FV;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(VV.timeStamp), this.flows.input();
          const kV = null !== (GV = null === (FV = this.flows.stay) || void 0 === FV ? void 0 : FV.playableAtMs) && void 0 !== GV ? GV : null;
          this.pageEvents.firstInGameInputSent || null === kV || this.pageEvents.onFirstInGameInput(VV.type, kV)
        };
        for (const GV of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(GV, VV, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        UG.i.subscribe("joinedGame", (VV => {
          let {
            gameNameWithVariation: GV,
            lobbyName: FV
          } = VV;
          (0, rG.d)() || this.onJoinedGame(GV, FV)
        })), UG.i.subscribe("leaveGame", (() => {
          var VV, GV;
          const FV = null !== (VV = null === (GV = this.flows.stay) || void 0 === GV ? void 0 : GV.name) && void 0 !== VV ? VV : null;
          this.onLeftGame(), this.leaves.gameLeft(FV)
        })), UG.i.subscribe("replayViewer|replayLoaded", (() => {
          const VV = this.flows.stay;
          null !== VV && (this.onLeftGame(), this.leaves.gameReplayOpened(VV.name))
        })), UG.i.subscribe("matchmakeAndPlayStepCompleted", (VV => {
          let {
            step: GV
          } = VV;
          this.joinLoad.stepCompleted(GV)
        })), UG.i.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), UG.i.subscribe("joinFailed", (VV => {
          let {
            step: GV,
            severity: FV
          } = VV;
          this.leaves.joinFailed({
            step: GV,
            severity: FV,
            game_name_with_variation: (0, JG.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), UG.i.subscribe("kickedForAfk", (() => {
          var VV, GV;
          this.leaves.kickedForAfk(null !== (VV = null === (GV = this.flows.stay) || void 0 === GV ? void 0 : GV.name) && void 0 !== VV ? VV : null)
        })), UG.i.subscribe("unwantedLeftGame", (VV => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: VV.reason,
            can_reconnect: VV.canReconnect,
            automatically_reconnect: VV.automaticallyReconnect,
            requires_refresh: VV.requiresRefresh
          })
        })), UG.i.subscribe("appManagerUpdated|gameState", (VV => {
          "loadingScreen" === VV ? this.leaves.joinStarted() : "findingLobby" === VV ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: mG.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === VV ? this.onPlayable() : "landingPage" === VV && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), UG.i.subscribe("appManagerUpdated|gameEntrySource", (VV => {
          "autoReconnect" !== VV && "manualReconnect" !== VV || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === VV
          })
        })), UG.i.subscribe("sessionReplayPlayerKill", (VV => {
          let {
            killstreak: GV
          } = VV;
          this.replay.capture("player_kill", {
            killstreak: GV
          })
        }))
      }
      onPlayable() {
        (0, rG.d)() || (0, JG.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, JG.d)()) return;
        const {
          gameNameWithVariation: VV,
          lobbyName: GV
        } = (0, JG.b)();
        null !== VV && null !== GV ? this.onJoinedGame(VV, GV) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(VV, GV) {
        this.replay.takeFullSnapshot();
        const FV = (0, TG.B)(GV),
          kV = mG.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, VV, "autoReconnect" === kV || "manualReconnect" === kV), "inGame" === mG.e.get("gameState") && this.flows.gamePlayable();
        const iV = uG.clientSidePartyStateManager.getPartyInformation(),
          lV = {
            game_name: (0, pG.Ab)(VV),
            game_name_with_variation: VV,
            game_number: this.gamesJoined,
            game_analytics_id: (0, aG.f)(VV, FV),
            is_custom_game: (0, BG.j)(VV),
            lobby_type: oF(GV),
            in_party: null !== iV,
            party_size: null === iV ? 0 : iV.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(VV, lV), this.replay.capture("game_joined", {
          ...lV,
          entry_source: kV
        }), this.replay.capture("$screen", {
          $screen_name: lV.is_custom_game ? `custom: ${lV.game_analytics_id}` : lV.game_name
        }), this.subscribeToDeaths(VV)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const VV = this.flows.stay;
        null !== VV && (this.replay.capture("game_left", {
          game_name_with_variation: VV.name,
          duration_ms: Date.now() - VV.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(VV) {
        this.unsubscribeDeaths();
        let GV = !0;
        this.unsubscribeDeaths = DG.gameBridge.subscribe("localPlayerAliveSet", (FV => {
          const iV = GV && !FV;
          if (GV = FV, iV) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [GV, FV, iV] = DG.gameBridge.lookup("localPos", null), lV = {
              x: Math.round(GV),
              y: Math.round(FV),
              z: Math.round(iV)
            }, fV = this.flows.stay, KV = null === fV ? {} : {
              death_number: ++fV.deaths,
              seconds_since_join: Math.round((Date.now() - fV.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...lV,
              game_name_with_variation: VV,
              ...KV
            }), this.replay.addReplayMarker(kV.k.death, lV)
          }
        }))
      }
      Jw() {
        this.health.attachToRender();
        const VV = performance.now(),
          GV = VV - this.lastTickMs,
          FV = GV <= 5e3,
          iV = this.flows.stay;
        if (null !== iV && null !== iV.playableAtMs && !document.hidden && FV && iV.visiblePlayedMs < 6e4 && (iV.visiblePlayedMs += GV, iV.visiblePlayedMs >= 6e4)) {
          const GV = Math.round(VV);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: iV.name,
            ms_since_page_load: GV,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: GV
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.PX();
        const lV = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(lV && FV && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / GV : null);
        const fV = lV ? (0, CG.d)() : null;
        var KV;
        (null !== fV && this.replay.addPingSample(fV), this.framesThisTick = 0, this.lastTickMs = VV, this.ticks++, this.ticks % 2 === 0) && (lV && (this.inputSinceActiveMarker || !0 === (null === (KV = (0, WG.b)()) || void 0 === KV ? void 0 : KV.isHeld())) && this.replay.addReplayMarker(kV.k.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var tF = FV(42759),
      qF = FV(1591),
      AF = FV(1572),
      TF = FV(42766),
      cF = FV(42855);

    function pF(VV) {
      return VV.map((VV => {
        let {
          event: GV
        } = VV;
        return GV.uuid
      }))
    }

    function aF(VV) {
      return VV.length + 64
    }
    async function BF() {
      return new Response("{}")
    }

    function mF(VV, GV, FV, kV) {
      return TF.f.fetch(VV, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: GV,
        signal: (0, qF.w)(3e4)
      }, FV, void 0, kV)
    }
    class DF {
      constructor(VV) {
        var GV, FV, kV, iV;
        let lV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = VV, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (GV = lV.url) && void 0 !== GV ? GV : `${AF.clientSideServerUrls.indexUrl}${tF.k}`, this.post = null !== (FV = lV.post) && void 0 !== FV ? FV : mF, this.isHidden = null !== (kV = lV.isHidden) && void 0 !== kV ? kV : () => "hidden" === document.visibilityState, this.journal = null !== (iV = lV.journal) && void 0 !== iV ? iV : null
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
      add(VV) {
        var GV;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const FV = function(VV) {
            const GV = {
              ...VV.properties
            };
            return void 0 !== VV.$set && (GV.$set = {
              ...VV.properties.$set,
              ...VV.$set
            }), void 0 !== VV.$set_once && (GV.$set_once = {
              ...VV.$set_once,
              ...VV.properties.$set_once
            }), void 0 !== VV.$unset && (GV.$unset = VV.$unset), {
              uuid: VV.uuid,
              event: VV.event,
              timestampMs: VV.timestamp.getTime(),
              properties: JSON.stringify(GV)
            }
          }(VV),
          kV = (0, TF.h)(JSON.stringify(FV));
        FV.properties.length > tF.i || FV.event.length > tF.g || aF(this.uploadToken) + kV > tF.b ? console.warn(`Session replay timeline event ${FV.event.slice(0,tF.g)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: FV,
          bytes: kV,
          attempts: 0
        }), null === (GV = this.journal) || void 0 === GV || GV.timelineQueued(FV), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((VV, GV) => VV.event.timestampMs - GV.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const VV = this.takeBatch();
          this.refusedTokens.has(VV.uploadToken) ? this.settle(VV, VV.events) : this.send(VV, this.unloading || this.isHidden())
        }
      }
      settle(VV, GV) {
        var FV;
        VV.journalled && GV.length > 0 && (null === (FV = this.journal) || void 0 === FV || FV.timelineSettled(pF(GV)))
      }
      rejournal(VV, GV) {
        if (!VV.journalled) {
          VV.journalled = !0;
          for (const {
              event: VV
            }
            of GV) {
            var FV;
            null === (FV = this.journal) || void 0 === FV || FV.timelineQueued(VV)
          }
        }
      }
      trimToCap() {
        var VV;
        let GV = this.retries.length + this.queue.length - 1e3;
        if (GV <= 0) return void(this.overflowWarned = !1);
        const FV = Math.min(GV, this.retries.length),
          kV = this.retries.splice(0, FV);
        GV -= FV, kV.push(...this.queue.splice(0, GV)), null === (VV = this.journal) || void 0 === VV || VV.timelineSettled(pF(kV)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const VV = this.queue.shift(),
          GV = [VV];
        let FV = aF(VV.uploadToken) + VV.bytes;
        for (; this.queue.length > 0 && GV.length < tF.d && this.queue[0].uploadToken === VV.uploadToken && FV + this.queue[0].bytes <= 32768;) {
          const VV = this.queue.shift();
          GV.push(VV), FV += VV.bytes
        }
        return {
          uploadToken: VV.uploadToken,
          events: GV,
          journalled: !0
        }
      }
      async send(VV, GV) {
        const FV = await this.sendOnce(VV, GV ? GV => {
          GV ? (this.settle(VV, VV.events), VV.journalled = !1) : this.rejournal(VV, VV.events)
        } : void 0);
        if ("refused" === FV && this.refusedTokens.add(VV.uploadToken), "retryLater" !== FV) return void this.settle(VV, VV.events);
        const kV = [],
          iV = [];
        for (const lV of VV.events)(++lV.attempts < 3 ? kV : iV).push(lV);
        iV.length > 0 && (this.settle(VV, iV), console.error(`Session replay timeline: dropped ${iV.length} events after 3 attempts.`)), this.rejournal(VV, kV), this.retries.push(...kV), this.trimToCap()
      }
      async sendOnce(VV, GV) {
        const FV = {
            uploadToken: VV.uploadToken,
            sentAtMs: Date.now(),
            events: VV.events.map((VV => VV.event))
          },
          kV = JSON.stringify(FV);
        let iV, lV;
        try {
          iV = await this.post(this.url, kV, (0, TF.h)(kV), GV), lV = await (0, cF.i)(iV)
        } catch (fV) {
          return console.warn("Session replay timeline upload failed.", fV), "retryLater"
        }
        return "dropped" === lV.outcome ? console.error(`Session replay timeline upload failed with ${iV.status}; dropped ${VV.events.length} events.`) : "refused" === lV.outcome && console.warn(`Session replay timeline refused: ${lV.reason}; dropping this recording's events.`), lV.outcome
      }
    }
    var CF = FV(42744),
      UF = FV(7304),
      JF = FV(1699);
    class EF {
      constructor(VV) {
        var GV;
        this.tags = new AG, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new fV(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: FV
        } = VV;
        this.onDomBatch = VV.onDomBatch;
        const KV = null !== VV.onDomBatch;
        KV && this.patchRecorder(), this.timeline = new DF(FV.uploadToken, VV.dryRun ? {
            post: BF
          } : {
            journal: VV.timelineJournal
          }), this.timeline.start(),
          function(VV) {
            const GV = {
                supportedCompression: [iV.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              FV = window;
            FV._POSTHOG_REMOTE_CONFIG = {
              ...FV._POSTHOG_REMOTE_CONFIG,
              [VV]: {
                config: GV
              }
            }
          }(VV.posthog.projectApiKey), iV.g.init(VV.posthog.projectApiKey, SV({
            apiHost: VV.posthog.apiHost,
            recordingId: FV.recordingId,
            recordDom: KV,
            ownOrigins: [window.location.origin, new URL(AF.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: FV.anonymised,
            showsChat: (0, kV.C)(FV),
            showsInputs: (0, kV.G)(FV),
            allowAutomatedBrowsers: (0, UF.b)((0, UF.h)(), !1),
            onTimelineEvent: VV => {
              this.timeline.add(VV), "$pageview" === VV.event && VV.properties.$current_url && this.addReplayMarker("$pageview", {
                href: VV.properties.$current_url
              })
            },
            onDomBatch: VV => {
              this.takeDomBatch(VV)
            }
          })), KV && iV.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = FV.recordingId, iV.g.onSessionId((VV => {
            VV !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${VV} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(VV, GV) {
            const {
              recording: FV
            } = VV, kV = {
              ...FV.tags,
              site_used: LG.siteUsed,
              subsite_used: null !== LG.subsiteUsed && void 0 !== LG.subsiteUsed ? LG.subsiteUsed : "",
              is_iframed: LG.isIframed,
              entry_path: location.pathname,
              ...jG(),
              ...eG(FV, GV),
              client_build: MG.e
            };
            iV.g.register(kV), null !== VV.videoStatus && iV.g.register({
              replay_video_status: VV.videoStatus
            }), iV.g.setPersonProperties(kV, {
              ...gG("initial_", kV),
              ...RG(FV)
            })
          }(VV, KV), new XG(this).start(),
          function(VV) {
            if (VV) return;
            const GV = VV => {
                iV.g.register({
                  replay_visit_key: (0, wG.d)(VV)
                })
              },
              FV = (0, YG.peekVisitSessionId)();
            null !== FV && GV(FV), (0, YG.onVisitStarted)(GV)
          }(FV.anonymised), this.fpsMonitor = new lV.e({
            onEpisodeStarted: VV => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(VV)
              }), UG.i.wX("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: VV => {
              this.capture("low_fps_episode", {
                duration_ms: VV.durationMs,
                min_fps: VV.minFps,
                avg_fps: VV.avgFps
              }), UG.i.wX("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new tG({
            dashboardHost: null !== (GV = VV.posthog.dashboardHost) && void 0 !== GV ? GV : VV.posthog.apiHost,
            recordingId: FV.recordingId,
            getSessionId: () => iV.g.get_session_id(),
            domRecorded: KV,
            captureError: (VV, GV) => {
              this.captureClientError("logged", VV, GV)
            }
          }), (0, JF.annotateLoggedErrors)(((VV, GV) => this.errorLogLink.annotate(VV, GV))), new OF(this).start()
      }
      capture(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        iV.g.capture(VV, GV)
      }
      captureAt(VV, GV, FV) {
        iV.g.capture(VV, GV, {
          timestamp: new Date(FV)
        })
      }
      captureOnExit(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        iV.g.capture(VV, GV, {
          timestamp: new Date(FV)
        })
      }
      captureClientError(VV, GV, FV) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: VV,
          message: wV(GV).slice(0, 300),
          source: null,
          error_name: null,
          ...FV
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const VV = performance.now() + 1500,
          GV = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= VV) && clearInterval(GV)
          }), 100)
      }
      setVideoStatus(VV, GV) {
        iV.g.register({
          replay_video_status: VV
        });
        const FV = "stopped_cellular" === VV ? "cellular" : "stopped_error" === VV ? "error" : null;
        null !== FV ? (this.capture("replay_video_stopped", {
          reason: FV,
          detail: null === GV ? null : wV(GV).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: FV
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(VV, GV) {
        this.heldMarkers.add(kV.k.videoPaused, {
          paused: VV,
          grabMs: Math.round(10 * GV) / 10
        })
      }
      stopDomRecording() {
        iV.g.stopSessionRecording(), iV.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), iV.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(VV) {
        null !== this.onDomBatch ? this.onDomBatch(VV) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var VV;
        return !(null === (VV = iV.g.sessionRecording) || void 0 === VV || !VV.started) && (PV().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const VV = PV().rrwebPlugins,
            GV = VV.getRecordConsolePlugin;
          VV.getRecordConsolePlugin = () => GV({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const VV = PV().rrweb.record,
          GV = VV.takeFullSnapshot;
        VV.takeFullSnapshot = VV => {
          GV(VV), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(kV.k.clock, {
          epochMs: (0, CF.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(VV, GV) {
        this.clockMarked && VV % GV !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(VV) {
        var GV, FV;
        let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || iV.g.sessionRecordingStarted()) && null !== (GV = null === (FV = iV.g.sessionRecording) || void 0 === FV ? void 0 : FV.tryAddCustomEvent(VV, kV)) && void 0 !== GV && GV
      }
      gameJoined(VV, GV) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(GV), iV.g.register(GV), this.firstGameJoined || (this.firstGameJoined = !0, iV.g.setPersonProperties(void 0, {
          first_game_ever: GV.game_name,
          first_game_ever_with_variation: GV.game_name_with_variation,
          first_game_ever_analytics_id: GV.game_analytics_id
        })), this.tags.gameJoined(VV, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(VV) {
        this.tags.setFlag(VV) && this.updateTags()
      }
      addHitch(VV) {
        this.tags.addHitch(VV) && this.updateTags()
      }
      setSessionProperties(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        iV.g.register(VV), GV && iV.g.setPersonProperties(VV)
      }
      addPingSample(VV) {
        this.tags.addPingSample(VV) && this.updateTags()
      }
      addFpsSample(VV) {
        this.fpsMonitor.addSample(VV, Date.now());
        const GV = this.fpsMonitor.getTags();
        null !== GV && (this.tags.setFpsTags(GV), this.updateTags())
      }
      addUnboundKeyPresses(VV) {
        this.tags.addUnboundKeyPresses(VV), this.updateTags()
      }
      setPointerDevice(VV) {
        this.tags.setPointerDevice(VV) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const VV = this.tags.toProperties(),
          GV = JSON.stringify(VV);
        GV !== this.lastTagsJson && (this.lastTagsJson = GV, iV.g.register(VV), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, iV.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const VV of this.gameContextKeys) iV.g.unregister(VV);
        this.gameContextKeys = []
      }
    }
  },
  42744: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    const kV = 20;
    let iV = Date.now() - performance.now();

    function lV() {
      const VV = performance.now(),
        GV = Date.now();
      return Math.abs(GV - (VV + iV)) > kV && (iV = GV - VV), VV + iV
    }
  },
  42766: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      f: () => fV,
      h: () => lV
    });
    var kV = FV(2290);
    const iV = 32768;

    function lV(VV) {
      return (new TextEncoder).encode(VV).byteLength
    }
    const fV = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(VV, GV, FV, iV, lV) {
        if (this.inFlightBytes + FV > 49152) return await fetch(VV, GV);
        this.inFlightBytes += FV, this.countLabel(iV, 1), null === lV || void 0 === lV || lV(!0);
        const fV = () => {
          this.inFlightBytes -= FV, this.countLabel(iV, -1)
        };
        let KV;
        try {
          KV = await fetch(VV, {
            ...GV,
            keepalive: !0
          })
        } catch (IV) {
          var yV;
          if (fV(), null !== (yV = GV.signal) && void 0 !== yV && yV.aborted || (0, kV.e)()) throw IV;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", IV), null === lV || void 0 === lV || lV(!1), await fetch(VV, GV)
        }
        return fV(), KV
      }
      isInFlight(VV) {
        var GV;
        return (null !== (GV = this.inFlightLabels.get(VV)) && void 0 !== GV ? GV : 0) > 0
      }
      sendBeacon(VV, GV) {
        const FV = lV(GV);
        return !(this.inFlightBytes + FV > 57344) && this.beaconSent(navigator.sendBeacon(VV, new Blob([GV], {
          type: "text/plain"
        })), FV)
      }
      sendUploadBeacon(VV, GV, FV) {
        return !(this.inFlightBytes + FV > 40960) && this.beaconSent(navigator.sendBeacon(VV, GV), FV)
      }
      countLabel(VV, GV) {
        var FV;
        void 0 !== VV && this.inFlightLabels.set(VV, (null !== (FV = this.inFlightLabels.get(VV)) && void 0 !== FV ? FV : 0) + GV)
      }
      beaconSent(VV, GV) {
        return VV && (this.inFlightBytes += GV, setTimeout((() => {
          this.inFlightBytes -= GV
        }), 1e4)), VV
      }
    }
  },
  42855: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => KV,
      j: () => fV
    });
    var kV = FV(42766),
      iV = FV(1591);
    const lV = 3e4;

    function fV(VV, GV, FV, iV) {
      const lV = (0, kV.h)(JSON.stringify({
          uploadToken: VV,
          sentAtMs: iV,
          events: []
        })),
        fV = [];
      let KV = [],
        yV = lV;
      for (const IV of GV) {
        const GV = (0, kV.h)(JSON.stringify(IV)) + 1;
        KV.length > 0 && (KV.length >= FV.maxEvents || yV + GV > FV.maxBodyBytes) && (fV.push({
          uploadToken: VV,
          sentAtMs: iV,
          events: KV
        }), KV = [], yV = lV), KV.push(IV), yV += GV
      }
      return KV.length > 0 && fV.push({
        uploadToken: VV,
        sentAtMs: iV,
        events: KV
      }), fV
    }
    async function KV(VV) {
      if (!VV.ok) return {
        outcome: 408 === VV.status || 429 === VV.status || VV.status >= 500 ? "retryLater" : "dropped"
      };
      const GV = await VV.json();
      return "rejected" in GV ? {
        outcome: GV.retryable ? "retryLater" : "refused",
        reason: GV.reason
      } : {
        outcome: "sent"
      }
    }
    async function yV(VV, GV, FV) {
      const kV = (0, iV.w)(lV);
      try {
        const lV = await fetch(VV, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(GV),
            signal: void 0 === FV ? kV : (0, iV.m)([kV, FV])
          }),
          {
            outcome: fV,
            reason: yV
          } = await KV(lV);
        return "refused" === fV || "dropped" === fV ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==yV&&void 0!==yV?yV:lV.status}`), fV) : "sent" === fV ? "uploaded" : "retryLater"
      } catch (fV) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", fV), "retryLater"
      }
    }
  },
  10484: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    let kV = null;

    function iV() {
      return kV ??= (async () => {
        try {
          const VV = navigator.userAgentData;
          return void 0 === VV ? "none (the browser has none)" : await VV.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (VV) {
          return `failed (${String(VV)})`
        }
      })(), kV
    }
  },
  42759: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      d: () => lV,
      g: () => fV,
      i: () => KV,
      k: () => kV
    });
    const kV = "/index/replay/timeline",
      iV = 102400,
      lV = 100,
      fV = 64,
      KV = 32768
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);