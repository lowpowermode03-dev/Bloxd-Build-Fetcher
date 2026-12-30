export const id = 72;
export const ids = [72];
export const modules = {
  14429: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      h: () => UK,
      l: () => VK,
      n: () => XK,
      p: () => rK
    });
    var pK = iK(1026);
    const aK = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      AK = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function XK(KK) {
      if ("ios" === KK.os) return function(KK) {
        if (null !== KK.appIosVersion) return {
          version: KK.appIosVersion,
          source: "ios_app"
        };
        const wK = (0, pK.f)(KK.userAgent);
        if (null !== wK) return {
          version: wK,
          source: "in_app_browser"
        };
        const {
          browser: iK,
          os: aK
        } = KK.agent;
        if ("Safari" === iK.name && iK.version) return {
          version: iK.version,
          source: "safari"
        };
        const AK = aK.version;
        if ("iOS" !== aK.name || !AK) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [XK, VK = 0] = AK.split(".").map(Number);
        return XK < 18 || 18 === XK && VK < 6 ? {
          version: AK,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${AK}, frozen from iOS 26`
        }
      }(KK);
      const wK = KK.hintsPlatformVersion;
      if (wK) return {
        version: wK,
        source: "client_hints"
      };
      const iK = KK.agent.os.version;
      return iK ? {
        version: iK,
        source: aK.has(iK) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function VK(KK) {
      const wK = XK(KK);
      if ("none" === wK.source) return wK.why ? `? (${wK.why})` : "?";
      const iK = "client_hints" === wK.source && "windows" === KK.os ? `${rK(wK.version)}, ` : "";
      return `${wK.version} (${iK}${AK[wK.source]})`
    }

    function rK(KK) {
      const wK = parseInt(KK, 10);
      return wK >= 13 ? "Windows 11" : wK >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function QK(KK) {
      var wK;
      return (null !== (wK = KK.fullVersionList) && void 0 !== wK ? wK : []).filter((KK => {
        let {
          brand: wK
        } = KK;
        return !/not.a.brand/i.test(wK)
      }))
    }

    function WK(KK) {
      var wK;
      const iK = QK(KK),
        pK = null !== (wK = iK.find((KK => {
          let {
            brand: wK
          } = KK;
          return "Chromium" !== wK
        }))) && void 0 !== wK ? wK : iK[0];
      return null !== pK && void 0 !== pK ? pK : null
    }

    function UK(KK) {
      const wK = QK(KK).map((KK => {
        let {
          brand: wK,
          version: iK
        } = KK;
        return `${wK} ${iK}`
      }));
      return `${KK.platform} ${KK.platformVersion||"?"}, ${wK.join(", ")||"?"}, ${KK.architecture||"?"} ${KK.bitness||"?"}-bit, model ${KK.model||"?"}, mobile ${KK.mobile}`
    }
  },
  43307: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      ReplayPostHog: () => Fi
    });
    var pK = iK(6341),
      aK = iK(43310),
      AK = iK(43294);
    class XK {
      constructor(KK) {
        this.replay = KK, this.unsent = []
      }
      add(KK, wK) {
        this.unsent.push({
          tag: KK,
          payload: wK
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const VK = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      rK = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      QK = "redacted",
      WK = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      UK = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      vK = /\/play\//i,
      sK = /lobby|party/i;

    function jK(KK) {
      try {
        return decodeURIComponent(KK)
      } catch {
        return null
      }
    }

    function tK(KK) {
      const wK = KK.includes("%") ? jK(KK) : null;
      if (null === wK || wK === KK) return KK;
      let iK = RK(`?${wK}`).slice(1);
      return iK === wK && (iK = tK(wK)), iK === wK ? KK : encodeURIComponent(iK)
    }

    function RK(KK) {
      return KK.includes("=") || vK.test(KK) ? KK.replace(WK, ((KK, wK, iK, pK) => {
        var aK;
        const AK = (null !== (aK = jK(iK)) && void 0 !== aK ? aK : iK).toLowerCase();
        if (VK.has(AK)) return `${wK}${iK}=${QK}`;
        if (rK.has(AK) && "" !== pK) return `${wK}${iK}=<masked>`;
        const XK = tK(pK);
        return XK === pK ? KK : `${wK}${iK}=${XK}`
      })).replace(UK, `$1${QK}`) : KK
    }
    const cK = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function PK(KK, wK) {
      return cK.has(KK.toLowerCase()) ? RK(wK) : wK
    }

    function uK(KK) {
      return sK.test(KK) ? QK : RK(KK)
    }

    function YK(KK) {
      if (KK)
        for (const [wK, iK] of Object.entries(KK)) "string" === typeof iK && (KK[wK] = RK(iK))
    }

    function qK(KK) {
      var wK;
      Array.isArray(KK.payload) && (KK.payload = (wK = KK.payload).some((KK => "string" === typeof KK && sK.test(KK))) ? [JSON.stringify(QK)] : wK.map((KK => "string" === typeof KK ? RK(KK) : KK))), Array.isArray(KK.trace) && (KK.trace = KK.trace.map((KK => "string" === typeof KK ? RK(KK) : KK)))
    }

    function gK(KK) {
      if (null === KK) return null;
      const wK = KK.properties.$snapshot_data;
      return YK(KK.properties), YK(KK.properties.$set), YK(KK.properties.$set_once), YK(KK.$set), YK(KK.$set_once),
        function(KK) {
          if (Array.isArray(KK))
            for (const wK of KK) {
              const KK = null === wK || void 0 === wK ? void 0 : wK.data;
              if (!KK || "object" !== typeof KK) continue;
              "string" === typeof KK.href && (KK.href = RK(KK.href));
              const iK = KK.payload;
              iK && "object" === typeof iK && (wK.type === pK.d.Plugin && "string" === typeof KK.plugin && KK.plugin.includes("console") ? qK(iK) : YK(iK))
            }
        }(wK), KK
    }
    const IK = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      LK = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      HK = new Set(["data-pad-key", "data-pad-repeat"]),
      hK = new Set(["href", "src", "srcset", "xlink:href"]),
      NK = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      bK = "img, picture, video";

    function CK(KK, wK, iK) {
      const pK = KK.toLowerCase();
      return "style" === pK ? wK.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : hK.has(pK) && "A" !== iK.tagName ? PK(KK, wK) : IK.has(pK) || LK.has(pK) || pK.startsWith("data-pad-") && !HK.has(pK) ? wK : wK.replace(/\S/g, "*")
    }

    function DK(KK) {
      if (!/^(https?:\/\/|\/)/i.test(KK)) return KK;
      let wK;
      try {
        wK = new URL(KK, "https://bloxd.invalid")
      } catch {
        return KK
      }
      const [iK = "", ...pK] = wK.pathname.split("/").slice(1), aK = `/${iK}${pK.some((KK=>""!==KK))?"/*":""}`;
      return KK.startsWith("/") ? aK : `${wK.origin}${aK}`
    }

    function JK(KK) {
      if (KK)
        for (const [wK, iK] of Object.entries(KK)) NK.has(wK) ? delete KK[wK] : "string" === typeof iK && (KK[wK] = DK(iK))
    }

    function MK(KK) {
      ! function(KK) {
        if (Array.isArray(KK))
          for (const wK of KK) {
            const KK = null === wK || void 0 === wK ? void 0 : wK.data;
            KK && "object" === typeof KK && ("string" === typeof KK.href && (KK.href = DK(KK.href)), KK.payload && "object" === typeof KK.payload && JK(KK.payload))
          }
      }(KK.properties.$snapshot_data), JK(KK.properties), "$screen" === KK.event && String(KK.properties.$screen_name).startsWith("custom: ") && (KK.properties.$screen_name = `custom: ${String(KK.properties.game_analytics_id)}`), JK(KK.properties.$set), JK(KK.properties.$set_once), JK(KK.$set), JK(KK.$set_once)
    }
    const OK = pK.i.map((KK => `.${KK}`)).join(", "),
      dK = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      fK = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      eK = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", OK, dK].join(", ");

    function oK(KK, wK) {
      try {
        if (wK && null === wK.closest(eK)) return KK
      } catch {}
      return "*".repeat(KK.length)
    }

    function FK(KK, wK, iK) {
      if (fK.has(KK.toLowerCase())) try {
        if (!iK || null !== iK.closest(dK)) return "*".repeat(wK.length)
      } catch {
        return "*".repeat(wK.length)
      }
      return PK(KK, wK)
    }
    const ZK = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function xK(KK, wK) {
      return null !== wK && void 0 !== wK && wK.closest(OK) && !wK.closest(dK) ? KK : KK.replace(/\S/g, "*")
    }

    function yK(KK) {
      const wK = function(KK) {
        return KK.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...ZK, bK].join(", "),
            maskTextSelector: "*",
            maskTextFn: KK.showsChat ? xK : null,
            maskAttributeFn: CK,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...ZK, (wK = KK.ownOrigins, `img[src^="http"]${wK.map((KK=>`:not([src^="${KK}/"])`)).join("")}`)].join(", "),
            maskTextSelector: KK.showsChat ? dK : `${dK}, ${OK}`,
            maskAttributeFn: FK,
            maskInputFn: KK.showsInputs ? oK : null
          }
        };
        var wK
      }(KK);
      return {
        api_host: KK.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: KK.recordingId,
          isIdentifiedID: !1,
          sessionID: KK.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...rK],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: KK.allowAutomatedBrowsers,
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
        enable_recording_console_log: wK.enable_recording_console_log,
        before_send: wK => {
          const iK = gK(wK);
          return null === iK || (KK.anonymised && MK(iK), "$snapshot" === iK.event ? function(KK, wK) {
            const {
              $snapshot_data: iK,
              $window_id: pK
            } = KK.properties;
            try {
              wK({
                windowId: pK,
                events: iK
              })
            } catch (aK) {
              console.error("Session replay couldn't take a page recording batch.", aK)
            }
          }(iK, KK.onDomBatch) : KK.onTimelineEvent(iK)), null
        },
        disable_session_recording: !KK.recordDom,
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
          ...wK.session_recording
        }
      }
    }

    function zK() {
      return window.__PosthogExtensions__
    }
    var SK = iK(6423),
      mK = iK(7522),
      TK = iK(7532),
      GK = iK(900),
      EK = iK(905),
      kK = iK(6402),
      lK = iK(2380),
      nK = iK(14429),
      BK = iK(14420),
      Kw = iK(96),
      ww = iK(923),
      iw = iK(1036),
      pw = iK(929),
      aw = iK(7553);
    const Aw = /^\d{1,10}$/,
      Xw = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Vw(KK) {
      return Object.fromEntries(KK.filter((KK => null !== KK[1] && "" !== KK[1])))
    }

    function rw() {
      var KK;
      const wK = (0, ww.e)();
      return Vw([
        ["device_pixel_ratio", Math.round(100 * (0, pw.g)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (KK = ["rec2020", "p3"].find((KK => matchMedia(`(color-gamut: ${KK})`).matches))) && void 0 !== KK ? KK : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, Kw.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === wK ? null : wK]
      ])
    }

    function Qw() {
      const KK = (0, Kw.getGpuVendor)();
      return Vw([
        ["gpu_vendor", KK],
        ["gpu_family", (0, EK.t)()],
        ["gpu_class", (0, GK.p)(KK)],
        ["gpu_model", (0, EK.x)()]
      ])
    }

    function Ww(KK) {
      return void 0 !== KK && Xw.test(KK) ? KK : null
    }
    class Uw {
      constructor(KK) {
        this.replay = KK, this.refreshHz = null
      }
      start() {
        Promise.all([(0, BK.b)(), (0, aw.s)()]).then((KK => {
          let [wK] = KK;
          this.tag(function(KK) {
            var wK, iK;
            const pK = (0, Kw.getOperatingSystem)(),
              aK = Ww(null === KK || void 0 === KK ? void 0 : KK.platformVersion),
              AK = null === KK ? null : (0, nK.d)(KK),
              XK = Ww(null === AK || void 0 === AK ? void 0 : AK.version),
              VK = (0, nK.n)({
                os: pK,
                userAgent: navigator.userAgent,
                agent: (0, Kw.getUserAgentDetails)(),
                appIosVersion: iw.l,
                hintsPlatformVersion: null !== aK && void 0 !== aK ? aK : void 0
              }),
              rK = "none" === VK.source || "frozen_user_agent" === VK.source ? null : VK;
            return Vw([
              ["android_model", (0, aw.c)()],
              ["cpu_architecture", (0, aw.i)()],
              ["os_bitness", "32" === (null === KK || void 0 === KK ? void 0 : KK.bitness) || "64" === (null === KK || void 0 === KK ? void 0 : KK.bitness) ? KK.bitness : null],
              ["browser_full_version", null !== AK && null !== XK ? `${AK.brand.slice(0,40)} ${XK}` : null],
              ["real_os_version", null !== (wK = null === rK || void 0 === rK ? void 0 : rK.version) && void 0 !== wK ? wK : null],
              ["real_os_version_source", null !== (iK = null === rK || void 0 === rK ? void 0 : rK.source) && void 0 !== iK ? iK : null],
              ["windows_release", "windows" === pK && null !== aK ? (0, nK.p)(aK) : null]
            ])
          }("string" === typeof wK ? null : wK))
        })), lK.appBridge.ready.then((() => {
          this.tag(function() {
            var KK, wK;
            const iK = null !== (KK = null === (wK = lK.appBridge.appHello) || void 0 === wK ? void 0 : wK.build) && void 0 !== KK ? KK : "";
            return Vw([
              ["app_version", (0, mK.e)()],
              ["app_build", Aw.test(iK) ? iK : null]
            ])
          }())
        })), (0, kK.j)((KK => {
          this.onAnalyticsUpdate(KK)
        }))
      }
      onAnalyticsUpdate(KK) {
        const wK = (0, SK.j)(KK, "eQ");
        if (void 0 === wK) return;
        const iK = Math.round(wK);
        iK !== this.refreshHz && (this.refreshHz = iK, this.tag(Vw([
          ["refresh_hz", iK],
          ["refresh_hz_band", (0, TK.l)(iK)]
        ])))
      }
      tag(KK) {
        Object.keys(KK).length > 0 && this.replay.setSessionProperties(KK)
      }
    }
    var vw = iK(432),
      sw = iK(775);

    function jw() {
      var KK;
      const wK = navigator,
        iK = new Date;
      return {
        local_hour: iK.getHours(),
        local_weekday: iK.getDay(),
        ...wK.hardwareConcurrency ? {
          cpu_cores: wK.hardwareConcurrency
        } : {},
        ...wK.deviceMemory ? {
          device_memory_gb: wK.deviceMemory
        } : {},
        ...null !== (KK = wK.connection) && void 0 !== KK && KK.effectiveType ? {
          network_type: wK.connection.effectiveType
        } : {},
        ...rw()
      }
    }

    function tw(KK) {
      var wK;
      const iK = KK.tags;
      return {
        panel_entry_reason: null !== (wK = iK.recording_reason) && void 0 !== wK ? wK : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === iK.sample_rate ? {} : {
          panel_entry_sample_rate: iK.sample_rate
        }
      }
    }

    function Rw(KK, wK) {
      return {
        recording_id: KK.recordingId,
        recording_scopes: KK.scopes.join(","),
        dom_recorded: wK
      }
    }

    function Pw(KK, wK) {
      const iK = {};
      for (const [pK, aK] of Object.entries(wK)) iK[`${KK}${pK}`] = aK;
      return iK
    }
    var uw = iK(1193),
      Yw = iK(8005);
    class qw {
      constructor(KK) {
        this.options = KK, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(KK, wK) {
        this.evictExpired(KK, wK);
        let iK = this.buckets.get(KK);
        var pK, aK;
        (void 0 === iK || wK - iK.startMs >= this.options.windowMs) && (iK = {
          startMs: wK,
          count: 0,
          suppressed: null !== (pK = null === (aK = iK) || void 0 === aK ? void 0 : aK.suppressed) && void 0 !== pK ? pK : 0
        }, this.buckets.set(KK, iK));
        if (iK.count >= this.options.maxPerWindow) return iK.suppressed++, null;
        iK.count++;
        const AK = iK.suppressed;
        return iK.suppressed = 0, AK
      }
      evictExpired(KK, wK) {
        if (!(wK - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = wK;
          for (const [iK, pK] of this.buckets) {
            const aK = (wK - pK.startMs) / this.options.windowMs;
            iK !== KK && aK >= (0 === pK.suppressed ? 1 : 10) && this.buckets.delete(iK)
          }
        }
      }
    }

    function gw(KK, wK, iK) {
      const pK = new URL(KK);
      return pK.pathname = `${pK.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(wK)}`, pK.searchParams.set("timestamp", String(Math.round(iK - 5e3))), pK.toString()
    }
    class Iw {
      constructor(KK) {
        this.options = KK, this.throttle = new qw({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(KK, wK) {
        const iK = Date.now(),
          pK = this.throttle.allow("logged", iK);
        var aK;
        null !== pK && this.options.captureError(KK.message || KK.name, {
          error_name: KK.name || null,
          error_fingerprint: null !== (aK = wK.fingerprint) && void 0 !== aK ? aK : null,
          suppressed_since_last: pK
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: gw(this.options.dashboardHost, this.options.getSessionId(), iK)
          } : {}
        }
      }
    }

    function Lw(KK) {
      return KK < 50 ? "<50" : KK < 100 ? "50-100" : KK < 200 ? "100-200" : KK < 400 ? "200-400" : "400+"
    }
    class Hw {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(KK, wK) {
        this.gamesJoined.includes(KK) || this.gamesJoined.push(KK), null === this.firstGame && (this.firstGame = {
          joinedAtMs: wK,
          leftAtMs: null
        })
      }
      gameLeft(KK) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = KK)
      }
      setFlag(KK) {
        return !this.flags.has(KK) && (this.flags.add(KK), !0)
      }
      setFpsTags(KK) {
        this.fpsTags = KK
      }
      addHitch(KK) {
        return !(KK <= this.maxHitchMs) && (this.maxHitchMs = KK, !0)
      }
      addPingSample(KK) {
        const wK = this.pingTags();
        this.pingSumMs += KK, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, KK);
        const iK = this.pingTags();
        return (null === wK || void 0 === wK ? void 0 : wK.ping_avg_bucket) !== (null === iK || void 0 === iK ? void 0 : iK.ping_avg_bucket) || (null === wK || void 0 === wK ? void 0 : wK.ping_max_bucket) !== (null === iK || void 0 === iK ? void 0 : iK.ping_max_bucket)
      }
      addUnboundKeyPresses(KK) {
        for (const [iK, pK] of KK) {
          var wK;
          this.unboundKeyPresses.set(iK, (null !== (wK = this.unboundKeyPresses.get(iK)) && void 0 !== wK ? wK : 0) + pK)
        }
      }
      setPointerDevice(KK) {
        const wK = KK !== this.pointerDevice;
        return this.pointerDevice = KK, wK
      }
      toProperties() {
        var KK;
        let wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (KK = this.gamesJoined[0]) && void 0 !== KK ? KK : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(wK),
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
        let KK = 0,
          wK = "",
          iK = 0;
        for (const [pK, aK] of this.unboundKeyPresses) KK += aK, (aK > iK || aK === iK && pK < wK) && (wK = pK, iK = aK);
        return {
          unbound_key_presses: KK,
          top_unbound_key: wK
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Lw(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Lw(this.maxPingMs)
        }
      }
      isQuickQuit(KK) {
        var wK;
        if (null === this.firstGame) return !1;
        const iK = null !== (wK = this.firstGame.leftAtMs) && void 0 !== wK ? wK : KK;
        return null !== iK && iK - this.firstGame.joinedAtMs < pK.p
      }
    }
    var hw = iK(710),
      Nw = iK(446),
      bw = iK(146),
      Cw = iK(1309),
      Dw = iK(140),
      Jw = iK(26),
      Mw = iK(2742),
      Ow = iK(1794),
      dw = iK(29),
      fw = iK(1787),
      ew = iK(1616),
      ow = iK(2020),
      Fw = iK(3198),
      Zw = iK(2190),
      xw = iK(43270),
      yw = iK(43263),
      zw = iK(1698);
    class Sw {
      constructor(KK, wK, iK) {
        this.replay = KK, this.quitContext = wK, this.flows = iK, this.errorThrottle = new qw({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new qw({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (KK => {
            const wK = KK.error;
            this.captureError("error", KK.message, KK.filename ? `${KK.filename}:${KK.lineno}:${KK.colno}` : null, wK instanceof Error ? wK.name : null, (0, yw.e)(KK))
          })), window.addEventListener("unhandledrejection", (KK => {
            const wK = KK.reason;
            this.captureError("unhandled_rejection", wK instanceof Error ? wK.message : String(wK), null, wK instanceof Error ? wK.name : null, (0, yw.e)(KK))
          })), dw.m.subscribe("unrecoverableError", (KK => {
            this.captureError("unrecoverable", KK, null, null, !0)
          })),
          function(KK) {
            var wK, iK;
            if ("undefined" === typeof PerformanceObserver || null === (wK = null === (iK = PerformanceObserver.supportedEntryTypes) || void 0 === iK ? void 0 : iK.includes("long-animation-frame")) || void 0 === wK || !wK) return;
            let pK = null;
            new PerformanceObserver((wK => {
              for (const AK of wK.getEntries()) {
                var iK, aK;
                const wK = AK,
                  XK = !(null !== pK && wK.startTime - pK.endMs < 50) || wK.duration >= 3 * (null !== (iK = null === (aK = pK) || void 0 === aK ? void 0 : aK.durationMs) && void 0 !== iK ? iK : 0);
                pK = {
                  endMs: wK.startTime + wK.duration,
                  durationMs: wK.duration
                }, !document.hidden && wK.duration >= 100 && XK && KK({
                  frameMs: wK.duration,
                  mainThreadMs: (0, zw.n)(wK)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((KK => {
            this.onFrameHitch(KK)
          }))
      }
      attachToRender() {
        var KK;
        if (this.attachedToRender) return;
        const wK = (0, ew.sb)().gameRender();
        if (null === wK) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", wK.renderer]
          ]),
          ...Qw()
        });
        const iK = null !== (KK = wK.contextEvents) && void 0 !== KK ? KK : wK.canvas;
        iK.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), iK.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(KK, wK, iK, aK, AK) {
        const XK = uK(wK).slice(0, 300);
        AK && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const VK = this.errorThrottle.allow(`${KK}:${XK}`, Date.now());
        null !== VK && (this.replay.captureClientError(KK, XK, {
          source: iK,
          error_name: aK,
          suppressed_since_last: VK
        }), this.replay.addReplayMarker(pK.n.error, {
          kind: KK,
          message: XK
        }))
      }
      onFrameHitch(KK) {
        let {
          frameMs: wK,
          mainThreadMs: iK
        } = KK;
        const pK = this.flows.stay;
        if (null === pK || null === pK.playableAtMs || performance.now() - pK.playableAtMs < 2e3) return;
        (0, Zw.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(wK));
        const aK = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== aK && this.replay.capture("frame_hitch", {
          ZQ: Math.round(wK),
          main_thread_ms: Math.round(iK),
          game_name_with_variation: pK.name,
          suppressed_since_last: aK
        })
      }
    }
    var mw = iK(10454),
      Tw = iK(438),
      Gw = iK(1353);
    class Ew {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = KK, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === wK ? 1 / 0 : KK.indexOf(wK)
      }
      reach(KK) {
        const wK = this.steps.indexOf(KK);
        if (wK > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, wK), null;
        const iK = wK === this.gateIndex ? Math.max(wK, this.heldIndex) : wK;
        return iK <= this.furthestIndex ? null : (this.furthestIndex = iK, iK)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const kw = {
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
    class lw {
      constructor(KK) {
        this.threshold = KK, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(KK) {
        const {
          count: wK,
          windowMs: iK
        } = this.threshold;
        if (!this.armed && KK - this.lastAtMs >= iK && (this.armed = !0), this.lastAtMs = KK, !this.armed) return !1;
        for (this.times.push(KK); this.times.length > 0 && KK - this.times[0] >= iK;) this.times.shift();
        return !(this.times.length < wK) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class nw {
      constructor(KK) {
        this.onSignal = KK, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [wK, iK] of Object.entries(kw)) this.bursts.set(wK, new lw(iK))
      }
      note(KK, wK) {
        if (this.bursts.get(KK).note(wK)) {
          const {
            count: wK,
            windowMs: iK
          } = kw[KK];
          this.signal(KK, wK, iK)
        }
      }
      checkIdle(KK) {
        let {
          nowMs: wK,
          lastInputAtMs: iK,
          pointerLocked: pK,
          playable: aK,
          visible: AK
        } = KK;
        wK - (null !== iK && void 0 !== iK ? iK : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && pK && aK && AK && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wK = KK && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (KK ? 1 : 0),
          frustration_signals: wK.join(",")
        }
      }
      signal(KK, wK, iK) {
        this.signalCount++, this.seen.includes(KK) || this.seen.push(KK), this.onSignal(KK, wK, iK)
      }
    }
    const Bw = mw.h.indexOf("first_input"),
      Ki = mw.h.indexOf("first_move"),
      wi = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class ii {
      constructor(KK, wK, iK) {
        this.replay = KK, this.quitContext = wK, this.deps = iK, this.ladder = new Ew(mw.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new qw({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new XK(KK), this.frustration = new nw(((KK, wK, iK) => {
          this.onFrustration(KK, wK, iK)
        })), wK.setFlowProperties((KK => this.quitProperties(KK)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var KK;
        this.reachStep("page_loaded"), dw.m.subscribe("sessionReplayStayOpened", (KK => {
          this.resendStay(KK)
        })), dw.m.subscribe("pointerLockUpdate", (KK => {
          this.pointerLockChanged(KK)
        })), dw.m.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), dw.m.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), dw.m.subscribe("controlsTutorialShown", (KK => {
          this.controlsTutorialShown(KK)
        })), dw.m.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), dw.m.subscribe("appManagerUpdated|menuStack", (KK => {
          this.menuStackChanged(KK)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (KK = (0, xw.c)()) || void 0 === KK || KK.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(KK, wK, iK) {
        const pK = iK && wK === this.lastGameName;
        this.lastGameName = wK, this.stopWatchingMoves();
        const aK = {
          name: wK,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Ew(mw.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = aK, this.reachStayStep("joined"), KK >= 2 && !pK && this.reachStep("second_game"), aK
      }
      gamePlayable() {
        const KK = this.currentStay;
        null !== KK && (KK.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const KK = this.currentStay;
        null === KK || null === KK.playableAtMs || KK.ladder.furthestStepIndex >= Bw || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      wv() {
        var KK, wK, iK;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (KK = this.quitContext.getLastInputAtMs()) && void 0 !== KK ? KK : 0, null !== (wK = null === (iK = this.currentStay) || void 0 === iK ? void 0 : iK.playableAtMs) && void 0 !== wK ? wK : 0),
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
          input: wi[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(KK) {
        const wK = this.menuStack;
        this.menuStack = KK;
        const iK = (0, Gw.P)(KK);
        if (null === iK || wK.includes(iK)) return;
        if ("dialog" === iK.kind) return void this.menuOpened(iK.menu, "inventory" === iK.menu ? "first_inventory_open" : null);
        const pK = "pause" === iK.kind || iK.page === Tw.q.SETTINGS;
        this.menuOpened("pause" === iK.kind ? "pause" : iK.page, pK ? "first_settings_open" : null), pK && !(0, Gw.f)(wK) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(KK) {
        KK ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(KK) {
        const wK = `controls_tutorial_${KK}`;
        this.activations.has(wK) || (this.activations.add(wK), this.replay.capture("controls_tutorial_shown", {
          tutorial: KK,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const KK = this.currentStay;
        null !== KK && KK.unboundKeyPresses < mw.j && (KK.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: KK.unboundKeyPresses
        }))
      }
      noteFrustration(KK) {
        this.frustration.note(KK, this.deps.now())
      }
      quitProperties(KK) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(KK),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var KK;
        return {
          furthest_step: null !== (KK = this.ladder.furthest) && void 0 !== KK ? KK : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(KK) {
        null !== this.ladder.reach(KK) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(pK.n.step, {
          step: mw.b.indexOf(KK)
        }))
      }
      resendStay(KK) {
        const wK = this.currentStay;
        var iK;
        null !== wK && wK.name === KK && this.deps.publishStayProgress({
          furthestStep: null !== (iK = wK.ladder.furthest) && void 0 !== iK ? iK : void 0,
          unboundKeyPresses: wK.unboundKeyPresses
        })
      }
      reachStayStep(KK) {
        var wK;
        const iK = null === (wK = this.currentStay) || void 0 === wK ? void 0 : wK.ladder;
        void 0 !== iK && null !== iK.reach(KK) && this.deps.publishStayProgress({
          furthestStep: iK.furthest
        })
      }
      menuOpened(KK, wK) {
        this.replay.capture("menu_opened", {
          menu: KK
        }), null !== wK && this.activate(wK)
      }
      activate(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(KK) || (this.activations.add(KK), this.replay.capture(KK, {
          ...wK,
          ...this.timing()
        }))
      }
      timing() {
        var KK, wK;
        const iK = this.deps.now(),
          pK = null !== (KK = null === (wK = this.currentStay) || void 0 === wK ? void 0 : wK.playableAtMs) && void 0 !== KK ? KK : null;
        return {
          ms_since_page_load: Math.round(iK),
          ms_since_playable: null === pK ? null : Math.round(iK - pK)
        }
      }
      onFrustration(KK, wK, iK) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(pK.n.frustration, {
          signal: mw.f.indexOf(KK)
        });
        const aK = this.frustrationThrottle.allow(KK, Date.now());
        null !== aK && this.replay.capture("frustration_signal", {
          signal: KK,
          count: wK,
          window_ms: iK,
          suppressed_since_last: aK
        })
      }
      watchMoves() {
        var KK, wK;
        if (0 === this.moveSubscriptions.length && (null !== (KK = null === (wK = this.currentStay) || void 0 === wK ? void 0 : wK.ladder.furthestStepIndex) && void 0 !== KK ? KK : 1 / 0) < Ki) {
          const KK = () => {
            this.moved()
          };
          this.moveSubscriptions = [dw.m.subscribe("usedKeyboard", KK), dw.m.subscribe("stickMoved", KK)]
        }
      }
      stopWatchingMoves() {
        for (const KK of this.moveSubscriptions) dw.m.unsubscribe(KK);
        this.moveSubscriptions = []
      }
    }
    const ai = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      Ai = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Xi(KK) {
      var wK;
      return null !== (wK = Ai.find((wK => KK.includes(wK)))) && void 0 !== wK ? wK : "none"
    }

    function Vi(KK, wK, iK) {
      return null !== KK && wK - KK < iK
    }
    class ri {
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
      setFlowProperties(KK) {
        this.flowProperties = KK
      }
      noteInput(KK) {
        this.history.lastInputAtMs = KK
      }
      noteHitch(KK) {
        this.history.lastHitchAtMs = KK
      }
      noteDeath(KK) {
        this.history.lastDeathAtMs = KK
      }
      noteError(KK) {
        this.history.lastErrorAtMs = KK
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
      noteAdFinished(KK) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = KK
      }
      noteLoadStep(KK) {
        this.lastLoadStep = KK
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(KK) {
        const wK = function(KK, wK) {
            var iK, pK;
            const aK = [];
            return Vi(wK.lastHitchAtMs, KK.nowMs, 15e3) && aK.push("quit_after_hitch"), Vi(wK.lastDeathAtMs, KK.nowMs, 15e3) && aK.push("quit_after_death"), KK.loading ? aK.push("quit_during_load") : "page" !== KK.quitFrom || KK.inGame && !KK.menuOpen || aK.push("quit_in_menu"), Vi(null !== (iK = wK.lastInputAtMs) && void 0 !== iK ? iK : 0, KK.nowMs, 6e4) || aK.push("quit_idle"), (!0 === wK.adPlaying || Vi(null !== (pK = wK.lastAdFinishedAtMs) && void 0 !== pK ? pK : null, KK.nowMs, 3e4)) && aK.push("quit_after_ad"), aK
          }(KK, this.history),
          iK = function(KK, wK) {
            var iK;
            return Vi(wK.lastDeathAtMs, KK, 1e4) || Vi(null !== (iK = wK.lastErrorAtMs) && void 0 !== iK ? iK : null, KK, 1e4)
          }(KK.nowMs, this.history),
          pK = {
            quit_from: KK.quitFrom,
            in_game: KK.inGame,
            quit_reasons: wK.join(","),
            quit_reason: Xi(wK),
            rage_quit: iK,
            ...this.flowProperties(iK)
          };
        var aK;
        wK.includes("quit_during_load") && (pK.last_load_step = null !== (aK = this.lastLoadStep) && void 0 !== aK ? aK : "none");
        null !== KK.gameName && (pK.game_name_with_variation = KK.gameName, pK.game_name = (0, bw.yb)(KK.gameName));
        for (const AK of ai) pK[AK] = wK.includes(AK);
        return {
          reasons: wK,
          properties: pK
        }
      }
    }
    class Qi {
      constructor(KK) {
        this.deps = KK, this.quitContext = new ri, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(KK) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", KK)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(KK) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: KK
        })
      }
      gameLeft(KK) {
        const wK = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          iK = this.switching,
          pK = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === KK) return;
        if (iK || (this.loading = !1), wK) return void this.quitContext.forgetGame();
        const aK = this.quitContext.quit({
          quitFrom: "game",
          gameName: KK,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: pK,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), iK ? this.captureSwitch(aK) : this.startPendingQuit(aK)
      }
      gameReplayOpened(KK) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(KK), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: KK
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
      pageHidden(KK) {
        if (this.exited) return;
        this.exited = !0;
        const wK = this.pendingQuit;
        null !== wK && (clearTimeout(wK.timer), this.pendingQuit = null, this.deps.onGameQuit(wK.quit), this.deps.captureOnExit("quit_context", wK.quit.properties, wK.atEpochMs));
        const iK = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          pK = this.quitContext.quit(iK);
        this.inGame && this.deps.onGameQuit(pK), this.deps.captureOnExit("quit_context", {
          ...KK,
          ...pK.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(KK) {
        this.resolvePendingQuitAsSwitch();
        const wK = {
          quit: KK,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === wK && (this.pendingQuit = null, this.deps.onGameQuit(KK), this.deps.capture("quit_context", KK.properties, wK.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = wK
      }
      resolvePendingQuitAsSwitch() {
        const KK = this.pendingQuit;
        null !== KK && (clearTimeout(KK.timer), this.pendingQuit = null, "string" === typeof KK.quit.properties.game_name_with_variation && this.captureSwitch(KK.quit))
      }
      captureSwitch(KK) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: KK.properties.game_name_with_variation,
          from_game_name: KK.properties.game_name,
          after_death: KK.reasons.includes("quit_after_death"),
          after_hitch: KK.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Wi = iK(10465);
    class Ui {
      constructor(KK) {
        this.replay = KK, this.pointerLockThrottle = new qw({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(KK) {
        KK.onUnboundKey((KK => {
          this.onUnboundKey(KK)
        })), KK.onPointerLock((KK => {
          const wK = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== wK && this.replay.capture("pointer_lock_changed", {
            locked: KK,
            in_game: "inGame" === Jw.e.get("gameState"),
            menu_open: (0, Zw.s)(),
            suppressed_since_last: wK
          })
        })), dw.m.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(KK) {
        var wK, iK;
        const pK = (0, fw.b)().gameNameWithVariation;
        pK !== this.game && (this.flush(!1), this.game = pK);
        const aK = null !== (wK = (0, Wi.h)(KK)) && void 0 !== wK ? wK : KK;
        this.counts.set(aK, (null !== (iK = this.counts.get(aK)) && void 0 !== iK ? iK : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(KK) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const wK = (iK = this.counts, [...iK].sort(((KK, wK) => wK[1] - KK[1] || (KK[0] < wK[0] ? -1 : 1))));
        var iK;
        let pK = 0;
        for (const [, AK] of wK) pK += AK;
        const aK = {
          key_counts: Object.fromEntries(wK),
          keys: wK.map((KK => {
            let [wK] = KK;
            return wK
          })).join(","),
          top_key: wK[0][0],
          presses: pK,
          game_name: null === this.game ? null : (0, bw.yb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), KK ? this.replay.captureOnExit("unbound_keys", aK) : this.replay.capture("unbound_keys", aK)
      }
    }
    var vi = iK(414);

    function si(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = vi.m[KK]) || void 0 === iK ? void 0 : iK.toLowerCase()) && void 0 !== wK ? wK : String(KK)
    }
    class ji {
      constructor(KK, wK) {
        this.replay = KK, this.quitContext = wK, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(KK) {
        if (this.steps.has(KK)) return;
        const wK = performance.now();
        this.steps.set(KK, wK);
        const iK = si(KK);
        this.quitContext.noteLoadStep(iK), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: iK,
          step_number: KK,
          ms_since_page_load: Math.round(wK),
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
        let KK = null,
          wK = null;
        for (const [pK, aK] of [...this.steps].sort(((KK, wK) => KK[1] - wK[1]))) null !== wK && (null === KK || aK - wK > KK.ms) && (KK = {
          step: pK,
          ms: aK - wK
        }), wK = aK;
        const iK = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: iK,
          slowest_load_step: null === KK ? null : si(KK.step),
          slowest_load_step_ms: null === KK ? null : Math.round(KK.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var ti = iK(732);
    class Ri {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(KK) {
        if (this.events++, 0 !== KK.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: wK,
            deltaY: iK
          } = KK;
          0 === wK || 0 === iK || KK.shiftKey || this.diagonals++, 0 !== iK && this.addPixelStep(Math.abs(iK))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(KK) {
        this.pixelEvents++, 0 === this.notch && KK >= 10 && (this.notch = KK), (KK >= 2 && KK === this.previousDelta || this.isWholeNotches(KK)) && this.mouseLikeEvents++, this.previousDelta = KK
      }
      isWholeNotches(KK) {
        if (0 === this.notch || KK < 10) return !1;
        const wK = KK > this.notch ? KK / this.notch : this.notch / KK;
        return Math.abs(wK - Math.round(wK)) < .02
      }
      decide() {
        const KK = this.pixelEvents >= 20,
          wK = this.sawPinchGesture || this.diagonals > 0,
          iK = this.sawPinchGesture || this.diagonals >= 3 || KK && this.mouseLikeEvents <= .3 * this.pixelEvents,
          pK = this.lineEvents >= 3 || KK && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return iK && this.lineEvents > 0 || pK && wK ? "unknown" : iK ? "touchpad" : pK ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class ci {
      constructor(KK) {
        this.replay = KK, this.classifier = new Ri, this.listening = new AbortController
      }
      start() {
        const KK = (0, ti.b)();
        if ("touchOnly" === KK) return;
        const wK = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (KK => {
          this.settle(this.classifier.addWheel(KK))
        }), wK), "mouseOnly" === KK && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), wK)
      }
      settle(KK) {
        null !== KK && (this.listening.abort(), this.replay.setPointerDevice(KK))
      }
    }
    const Pi = ["keydown", "pointerdown", "touchstart"];

    function ui() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Yi {
      constructor(KK) {
        this.replay = KK, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(KK) {
            var wK;
            let iK = !1;
            const pK = (wK, pK, aK) => {
              iK || (iK = !0, KK(wK, pK, aK))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (wK = PerformanceObserver.supportedEntryTypes) && void 0 !== wK && wK.includes("first-input")) {
              const KK = new PerformanceObserver((wK => {
                const [iK] = wK.getEntries();
                KK.disconnect(), pK(iK.name, iK.startTime, !0)
              }));
              return void KK.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const aK = new AbortController,
              AK = KK => {
                aK.abort(), pK(KK.type, KK.timeStamp, !1)
              };
            for (const XK of Pi) window.addEventListener(XK, AK, {
              capture: !0,
              passive: !0,
              signal: aK.signal
            })
          }(((KK, wK, iK) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", KK],
              ["ms_since_page_load", Math.round(wK)],
              ["buffered", iK]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(KK, wK) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", KK],
          ["ms_since_playable", Math.round(performance.now() - wK)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const KK = ui(),
          wK = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: KK ? Math.round(KK.responseStart) : null,
          first_contentful_paint_ms: wK ? Math.round(wK.startTime) : null,
          dom_content_loaded_ms: null !== KK && void 0 !== KK && KK.domContentLoadedEventEnd ? Math.round(KK.domContentLoadedEventEnd) : null,
          transfer_kb: KK ? Math.round(KK.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const iK = () => {
          var KK, wK;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (KK = null === (wK = ui()) || void 0 === wK ? void 0 : wK.loadEventStart) && void 0 !== KK ? KK : performance.now())
          })
        };
        "complete" === document.readyState ? iK() : window.addEventListener("load", iK, {
          once: !0
        })
      }
    }
    class qi {
      constructor(KK, wK) {
        this.replay = KK, this.quitContext = wK, this.settings = Jw.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        dw.m.subscribe("purchaseStarted", (KK => {
          let {
            product: wK
          } = KK;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: wK
          })
        })), dw.m.subscribe("purchaseEnded", (KK => {
          let {
            outcome: wK
          } = KK;
          this.replay.capture("purchase_ended", {
            outcome: wK
          })
        })), dw.m.subscribe("adRequested", (KK => {
          let {
            adKind: wK,
            provider: iK
          } = KK;
          this.adRequest = {
            adKind: wK,
            provider: iK,
            atMs: performance.now()
          }
        })), dw.m.subscribe("appManagerUpdated|soundOnFromAd", (KK => {
          KK && null !== this.playingAd ? this.onAdFinished() : KK || null !== this.playingAd || this.onAdStarted()
        })), dw.m.subscribe("appManagerUpdated|clientEscMenuOptions", (KK => {
          Jw.e.isApplyingDefaults ? this.settings = KK : this.onSettingsChanged(KK)
        }))
      }
      onAdStarted() {
        var KK, wK;
        const iK = performance.now(),
          pK = null !== this.adRequest && iK - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (KK = null === pK || void 0 === pK ? void 0 : pK.adKind) && void 0 !== KK ? KK : "unknown",
          provider: null !== (wK = null === pK || void 0 === pK ? void 0 : pK.provider) && void 0 !== wK ? wK : null,
          startedAtMs: iK
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, iK))
      }
      onAdFinished() {
        const KK = performance.now(),
          wK = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(KK), this.replay.capture("ad_finished", {
          ...this.adProperties(wK, KK),
          ad_ms: Math.round(KK - wK.startedAtMs)
        })
      }
      adProperties(KK, wK) {
        return {
          ad_kind: KK.ad_kind,
          provider: KK.provider,
          minutes_since_page_load: Math.floor(wK / 6e4),
          in_game: "inGame" === Jw.e.get("gameState")
        }
      }
      onSettingsChanged(KK) {
        Object.assign(this.pendingSettings, function(KK, wK) {
          const iK = {};
          for (const pK of Object.keys(wK)) KK[pK] !== wK[pK] && (iK[pK] = wK[pK]);
          return iK
        }(this.settings, KK)), this.settings = KK, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function gi(KK) {
      switch ((0, hw.q)(KK)) {
        case Nw.e.DISCORD_GUILD:
          return "discord_guild";
        case Nw.e.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, hw.B)(KK) ? "public" : "private"
      }
    }
    class Ii {
      constructor(KK) {
        this.replay = KK, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Yi(KK), this.leaves = new Qi({
          capture: (wK, iK, pK) => {
            void 0 === pK ? KK.capture(wK, iK) : KK.captureAt(wK, iK, pK)
          },
          captureOnExit: (wK, iK, pK) => {
            KK.captureOnExit(wK, iK, pK)
          },
          onGameQuit: KK => {
            let {
              reasons: wK,
              properties: iK
            } = KK;
            const pK = iK.game_name_with_variation;
            dw.m.OU("sessionReplayGameQuit", {
              reasons: wK,
              gameName: "string" === typeof pK ? pK : null
            })
          },
          isMenuOpen: Zw.s,
          isJoinAbandoned: Fw.f,
          now: () => performance.now()
        }), this.joinLoad = new ji(KK, this.leaves.quitContext), this.flows = function(KK, wK) {
          return new ii(KK, wK, {
            now: () => performance.now(),
            isTouchScreen: () => Jw.e.get("isTouchScreen"),
            getInputDevice: () => Jw.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: KK => {
              dw.m.OU("sessionReplayStayProgress", KK)
            }
          })
        }(KK, this.leaves.quitContext), this.health = new Sw(KK, this.leaves.quitContext, this.flows)
      }
      start() {
        const KK = (0, xw.c)(),
          wK = new Ui(this.replay);
        null !== KK && wK.start(KK), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const iK = Jw.e.get("gameState");
        "inGame" === iK ? this.joinConnectedGame() : "loadingScreen" !== iK && "findingLobby" !== iK || this.leaves.joinStarted(), this.subscribeToGameFlow(), new qi(this.replay, this.leaves.quitContext).start(), new ci(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, ew.fb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.vI()
        }), 1e3), window.addEventListener("pagehide", (() => {
          wK.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (KK => {
          KK.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const KK = KK => {
          var wK, iK;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(KK.timeStamp), this.flows.input();
          const pK = null !== (wK = null === (iK = this.flows.stay) || void 0 === iK ? void 0 : iK.playableAtMs) && void 0 !== wK ? wK : null;
          this.pageEvents.firstInGameInputSent || null === pK || this.pageEvents.onFirstInGameInput(KK.type, pK)
        };
        for (const wK of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(wK, KK, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        dw.m.subscribe("joinedGame", (KK => {
          let {
            gameNameWithVariation: wK,
            lobbyName: iK
          } = KK;
          (0, Fw.f)() || this.onJoinedGame(wK, iK)
        })), dw.m.subscribe("leaveGame", (() => {
          var KK, wK;
          const iK = null !== (KK = null === (wK = this.flows.stay) || void 0 === wK ? void 0 : wK.name) && void 0 !== KK ? KK : null;
          this.onLeftGame(), this.leaves.gameLeft(iK)
        })), dw.m.subscribe("replayViewer|replayLoaded", (() => {
          const KK = this.flows.stay;
          null !== KK && (this.onLeftGame(), this.leaves.gameReplayOpened(KK.name))
        })), dw.m.subscribe("matchmakeAndPlayStepCompleted", (KK => {
          let {
            step: wK
          } = KK;
          this.joinLoad.stepCompleted(wK)
        })), dw.m.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), dw.m.subscribe("joinFailed", (KK => {
          let {
            step: wK,
            severity: iK
          } = KK;
          this.leaves.joinFailed({
            step: wK,
            severity: iK,
            game_name_with_variation: (0, fw.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), dw.m.subscribe("kickedForAfk", (() => {
          var KK, wK;
          this.leaves.kickedForAfk(null !== (KK = null === (wK = this.flows.stay) || void 0 === wK ? void 0 : wK.name) && void 0 !== KK ? KK : null)
        })), dw.m.subscribe("unwantedLeftGame", (KK => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: KK.reason,
            can_reconnect: KK.canReconnect,
            automatically_reconnect: KK.automaticallyReconnect,
            requires_refresh: KK.requiresRefresh
          })
        })), dw.m.subscribe("appManagerUpdated|gameState", (KK => {
          "loadingScreen" === KK ? this.leaves.joinStarted() : "findingLobby" === KK ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Jw.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === KK ? this.onPlayable() : "landingPage" === KK && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), dw.m.subscribe("appManagerUpdated|gameEntrySource", (KK => {
          "autoReconnect" !== KK && "manualReconnect" !== KK || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === KK
          })
        })), dw.m.subscribe("sessionReplayPlayerKill", (KK => {
          let {
            killstreak: wK
          } = KK;
          this.replay.capture("player_kill", {
            killstreak: wK
          })
        }))
      }
      onPlayable() {
        (0, Fw.f)() || (0, fw.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, fw.f)()) return;
        const {
          gameNameWithVariation: KK,
          lobbyName: wK
        } = (0, fw.b)();
        null !== KK && null !== wK ? this.onJoinedGame(KK, wK) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(KK, wK) {
        this.replay.takeFullSnapshot();
        const iK = (0, hw.B)(wK),
          pK = Jw.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, KK, "autoReconnect" === pK || "manualReconnect" === pK), "inGame" === Jw.e.get("gameState") && this.flows.gamePlayable();
        const aK = ow.clientSidePartyStateManager.getPartyInformation(),
          AK = {
            game_name: (0, bw.yb)(KK),
            game_name_with_variation: KK,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Cw.d)(KK, iK),
            is_custom_game: (0, Dw.l)(KK),
            lobby_type: gi(wK),
            in_party: null !== aK,
            party_size: null === aK ? 0 : aK.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(KK, AK), this.replay.capture("game_joined", {
          ...AK,
          entry_source: pK
        }), this.replay.capture("$screen", {
          $screen_name: AK.is_custom_game ? `custom: ${AK.game_analytics_id}` : AK.game_name
        }), this.subscribeToDeaths(KK)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const KK = this.flows.stay;
        null !== KK && (this.replay.capture("game_left", {
          game_name_with_variation: KK.name,
          duration_ms: Date.now() - KK.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(KK) {
        this.unsubscribeDeaths();
        let wK = !0;
        this.unsubscribeDeaths = Mw.gameBridge.subscribe("localPlayerAliveSet", (iK => {
          const aK = wK && !iK;
          if (wK = iK, aK) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [wK, iK, aK] = Mw.gameBridge.lookup("localPos", null), AK = {
              x: Math.round(wK),
              y: Math.round(iK),
              z: Math.round(aK)
            }, XK = this.flows.stay, VK = null === XK ? {} : {
              death_number: ++XK.deaths,
              seconds_since_join: Math.round((Date.now() - XK.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...AK,
              game_name_with_variation: KK,
              ...VK
            }), this.replay.addReplayMarker(pK.n.death, AK)
          }
        }))
      }
      vI() {
        this.health.attachToRender();
        const KK = performance.now(),
          wK = KK - this.lastTickMs,
          iK = wK <= 5e3,
          aK = this.flows.stay;
        if (null !== aK && null !== aK.playableAtMs && !document.hidden && iK && aK.visiblePlayedMs < 6e4 && (aK.visiblePlayedMs += wK, aK.visiblePlayedMs >= 6e4)) {
          const wK = Math.round(KK);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: aK.name,
            ms_since_page_load: wK,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: wK
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.wv();
        const AK = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(AK && iK && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / wK : null);
        const XK = AK ? (0, Ow.i)() : null;
        var VK;
        (null !== XK && this.replay.addPingSample(XK), this.framesThisTick = 0, this.lastTickMs = KK, this.ticks++, this.ticks % 2 === 0) && (AK && (this.inputSinceActiveMarker || !0 === (null === (VK = (0, xw.c)()) || void 0 === VK ? void 0 : VK.isHeld())) && this.replay.addReplayMarker(pK.n.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Li = iK(43224),
      Hi = iK(1517),
      Ni = iK(1505),
      bi = iK(43229),
      Ci = iK(43314);

    function Di(KK) {
      return KK.map((KK => {
        let {
          event: wK
        } = KK;
        return wK.uuid
      }))
    }

    function Ji(KK) {
      return KK.length + 64
    }
    async function Mi() {
      return new Response("{}")
    }

    function Oi(KK, wK, iK, pK) {
      return bi.e.fetch(KK, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: wK,
        signal: (0, Hi.v)(3e4)
      }, iK, void 0, pK)
    }
    class di {
      constructor(KK) {
        var wK, iK, pK, aK;
        let AK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = KK, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (wK = AK.url) && void 0 !== wK ? wK : `${Ni.clientSideServerUrls.indexUrl}${Li.k}`, this.post = null !== (iK = AK.post) && void 0 !== iK ? iK : Oi, this.isHidden = null !== (pK = AK.isHidden) && void 0 !== pK ? pK : () => "hidden" === document.visibilityState, this.journal = null !== (aK = AK.journal) && void 0 !== aK ? aK : null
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
      add(KK) {
        var wK;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const iK = function(KK) {
            const wK = {
              ...KK.properties
            };
            return void 0 !== KK.$set && (wK.$set = {
              ...KK.properties.$set,
              ...KK.$set
            }), void 0 !== KK.$set_once && (wK.$set_once = {
              ...KK.$set_once,
              ...KK.properties.$set_once
            }), void 0 !== KK.$unset && (wK.$unset = KK.$unset), {
              uuid: KK.uuid,
              event: KK.event,
              timestampMs: KK.timestamp.getTime(),
              properties: JSON.stringify(wK)
            }
          }(KK),
          pK = (0, bi.h)(JSON.stringify(iK));
        iK.properties.length > Li.j || iK.event.length > Li.f || Ji(this.uploadToken) + pK > Li.b ? console.warn(`Session replay timeline event ${iK.event.slice(0,Li.f)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: iK,
          bytes: pK,
          attempts: 0
        }), null === (wK = this.journal) || void 0 === wK || wK.timelineQueued(iK), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((KK, wK) => KK.event.timestampMs - wK.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const KK = this.takeBatch();
          this.refusedTokens.has(KK.uploadToken) ? this.settle(KK, KK.events) : this.send(KK, this.unloading || this.isHidden())
        }
      }
      settle(KK, wK) {
        var iK;
        KK.journalled && wK.length > 0 && (null === (iK = this.journal) || void 0 === iK || iK.timelineSettled(Di(wK)))
      }
      rejournal(KK, wK) {
        if (!KK.journalled) {
          KK.journalled = !0;
          for (const {
              event: KK
            }
            of wK) {
            var iK;
            null === (iK = this.journal) || void 0 === iK || iK.timelineQueued(KK)
          }
        }
      }
      trimToCap() {
        var KK;
        let wK = this.retries.length + this.queue.length - 1e3;
        if (wK <= 0) return void(this.overflowWarned = !1);
        const iK = Math.min(wK, this.retries.length),
          pK = this.retries.splice(0, iK);
        wK -= iK, pK.push(...this.queue.splice(0, wK)), null === (KK = this.journal) || void 0 === KK || KK.timelineSettled(Di(pK)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const KK = this.queue.shift(),
          wK = [KK];
        let iK = Ji(KK.uploadToken) + KK.bytes;
        for (; this.queue.length > 0 && wK.length < Li.c && this.queue[0].uploadToken === KK.uploadToken && iK + this.queue[0].bytes <= 32768;) {
          const KK = this.queue.shift();
          wK.push(KK), iK += KK.bytes
        }
        return {
          uploadToken: KK.uploadToken,
          events: wK,
          journalled: !0
        }
      }
      async send(KK, wK) {
        const iK = await this.sendOnce(KK, wK ? wK => {
          wK ? (this.settle(KK, KK.events), KK.journalled = !1) : this.rejournal(KK, KK.events)
        } : void 0);
        if ("refused" === iK && this.refusedTokens.add(KK.uploadToken), "retryLater" !== iK) return void this.settle(KK, KK.events);
        const pK = [],
          aK = [];
        for (const AK of KK.events)(++AK.attempts < 3 ? pK : aK).push(AK);
        aK.length > 0 && (this.settle(KK, aK), console.error(`Session replay timeline: dropped ${aK.length} events after 3 attempts.`)), this.rejournal(KK, pK), this.retries.push(...pK), this.trimToCap()
      }
      async sendOnce(KK, wK) {
        const iK = {
            uploadToken: KK.uploadToken,
            sentAtMs: Date.now(),
            events: KK.events.map((KK => KK.event))
          },
          pK = JSON.stringify(iK);
        let aK, AK;
        try {
          aK = await this.post(this.url, pK, (0, bi.h)(pK), wK), AK = await (0, Ci.c)(aK)
        } catch (XK) {
          return console.warn("Session replay timeline upload failed.", XK), "retryLater"
        }
        return "dropped" === AK.outcome ? console.error(`Session replay timeline upload failed with ${aK.status}; dropped ${KK.events.length} events.`) : "refused" === AK.outcome && console.warn(`Session replay timeline refused: ${AK.reason}; dropping this recording's events.`), AK.outcome
      }
    }
    var fi = iK(43205),
      ei = iK(7973),
      oi = iK(1625);
    class Fi {
      constructor(KK) {
        var wK;
        this.tags = new Hw, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new XK(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: iK
        } = KK;
        this.onDomBatch = KK.onDomBatch;
        const VK = null !== KK.onDomBatch;
        VK && this.patchRecorder(), this.timeline = new di(iK.uploadToken, KK.dryRun ? {
            post: Mi
          } : {
            journal: KK.timelineJournal
          }), this.timeline.start(),
          function(KK) {
            const wK = {
                supportedCompression: [aK.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              iK = window;
            iK._POSTHOG_REMOTE_CONFIG = {
              ...iK._POSTHOG_REMOTE_CONFIG,
              [KK]: {
                config: wK
              }
            }
          }(KK.posthog.projectApiKey), aK.i.init(KK.posthog.projectApiKey, yK({
            apiHost: KK.posthog.apiHost,
            recordingId: iK.recordingId,
            recordDom: VK,
            ownOrigins: [window.location.origin, new URL(Ni.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: iK.anonymised,
            showsChat: (0, pK.A)(iK),
            showsInputs: (0, pK.B)(iK),
            allowAutomatedBrowsers: (0, ei.b)((0, ei.h)(), !1),
            onTimelineEvent: KK => {
              this.timeline.add(KK), "$pageview" === KK.event && KK.properties.$current_url && this.addReplayMarker("$pageview", {
                href: KK.properties.$current_url
              })
            },
            onDomBatch: KK => {
              this.takeDomBatch(KK)
            }
          })), VK && aK.i.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = iK.recordingId, aK.i.onSessionId((KK => {
            KK !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${KK} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(KK, wK) {
            const {
              recording: iK
            } = KK, pK = {
              ...iK.tags,
              site_used: sw.siteUsed,
              subsite_used: null !== sw.subsiteUsed && void 0 !== sw.subsiteUsed ? sw.subsiteUsed : "",
              is_iframed: sw.isIframed,
              entry_path: location.pathname,
              ...jw(),
              ...Rw(iK, wK),
              client_build: vw.b
            };
            aK.i.register(pK), null !== KK.videoStatus && aK.i.register({
              replay_video_status: KK.videoStatus
            }), aK.i.setPersonProperties(pK, {
              ...Pw("initial_", pK),
              ...tw(iK)
            })
          }(KK, VK), new Uw(this).start(),
          function(KK) {
            if (KK) return;
            const wK = KK => {
                aK.i.register({
                  replay_visit_key: (0, Yw.e)(KK)
                })
              },
              iK = (0, uw.v)();
            null !== iK && wK(iK), (0, uw.u)(wK)
          }(iK.anonymised), this.fpsMonitor = new AK.c({
            onEpisodeStarted: KK => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(KK)
              }), dw.m.OU("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: KK => {
              this.capture("low_fps_episode", {
                duration_ms: KK.durationMs,
                min_fps: KK.minFps,
                avg_fps: KK.avgFps
              }), dw.m.OU("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Iw({
            dashboardHost: null !== (wK = KK.posthog.dashboardHost) && void 0 !== wK ? wK : KK.posthog.apiHost,
            recordingId: iK.recordingId,
            getSessionId: () => aK.i.get_session_id(),
            domRecorded: VK,
            captureError: (KK, wK) => {
              this.captureClientError("logged", KK, wK)
            }
          }), (0, oi.annotateLoggedErrors)(((KK, wK) => this.errorLogLink.annotate(KK, wK))), new Ii(this).start()
      }
      capture(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        aK.i.capture(KK, wK)
      }
      captureAt(KK, wK, iK) {
        aK.i.capture(KK, wK, {
          timestamp: new Date(iK)
        })
      }
      captureOnExit(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        aK.i.capture(KK, wK, {
          timestamp: new Date(iK)
        })
      }
      captureClientError(KK, wK, iK) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: KK,
          message: uK(wK).slice(0, 300),
          source: null,
          error_name: null,
          ...iK
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const KK = performance.now() + 1500,
          wK = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= KK) && clearInterval(wK)
          }), 100)
      }
      setVideoStatus(KK, wK) {
        aK.i.register({
          replay_video_status: KK
        });
        const iK = "stopped_cellular" === KK ? "cellular" : "stopped_error" === KK ? "error" : null;
        null !== iK ? (this.capture("replay_video_stopped", {
          reason: iK,
          detail: null === wK ? null : uK(wK).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: iK
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(KK, wK) {
        this.heldMarkers.add(pK.n.videoPaused, {
          paused: KK,
          grabMs: Math.round(10 * wK) / 10
        })
      }
      stopDomRecording() {
        aK.i.stopSessionRecording(), aK.i.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), aK.i.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(KK) {
        null !== this.onDomBatch ? this.onDomBatch(KK) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var KK;
        return !(null === (KK = aK.i.sessionRecording) || void 0 === KK || !KK.started) && (zK().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const KK = zK().rrwebPlugins,
            wK = KK.getRecordConsolePlugin;
          KK.getRecordConsolePlugin = () => wK({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const KK = zK().rrweb.record,
          wK = KK.takeFullSnapshot;
        KK.takeFullSnapshot = KK => {
          wK(KK), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(pK.n.clock, {
          epochMs: (0, fi.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(KK, wK) {
        this.clockMarked && KK % wK !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(KK) {
        var wK, iK;
        let pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || aK.i.sessionRecordingStarted()) && null !== (wK = null === (iK = aK.i.sessionRecording) || void 0 === iK ? void 0 : iK.tryAddCustomEvent(KK, pK)) && void 0 !== wK && wK
      }
      gameJoined(KK, wK) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(wK), aK.i.register(wK), this.firstGameJoined || (this.firstGameJoined = !0, aK.i.setPersonProperties(void 0, {
          first_game_ever: wK.game_name,
          first_game_ever_with_variation: wK.game_name_with_variation,
          first_game_ever_analytics_id: wK.game_analytics_id
        })), this.tags.gameJoined(KK, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(KK) {
        this.tags.setFlag(KK) && this.updateTags()
      }
      addHitch(KK) {
        this.tags.addHitch(KK) && this.updateTags()
      }
      setSessionProperties(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        aK.i.register(KK), wK && aK.i.setPersonProperties(KK)
      }
      addPingSample(KK) {
        this.tags.addPingSample(KK) && this.updateTags()
      }
      addFpsSample(KK) {
        this.fpsMonitor.addSample(KK, Date.now());
        const wK = this.fpsMonitor.getTags();
        null !== wK && (this.tags.setFpsTags(wK), this.updateTags())
      }
      addUnboundKeyPresses(KK) {
        this.tags.addUnboundKeyPresses(KK), this.updateTags()
      }
      setPointerDevice(KK) {
        this.tags.setPointerDevice(KK) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const KK = this.tags.toProperties(),
          wK = JSON.stringify(KK);
        wK !== this.lastTagsJson && (this.lastTagsJson = wK, aK.i.register(KK), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, aK.i.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const KK of this.gameContextKeys) aK.i.unregister(KK);
        this.gameContextKeys = []
      }
    }
  },
  43205: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    const pK = 20;
    let aK = Date.now() - performance.now();

    function AK() {
      const KK = performance.now(),
        wK = Date.now();
      return Math.abs(wK - (KK + aK)) > pK && (aK = wK - KK), KK + aK
    }
  },
  43229: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      e: () => XK,
      h: () => AK
    });
    var pK = iK(2279);
    const aK = 32768;

    function AK(KK) {
      return (new TextEncoder).encode(KK).byteLength
    }
    const XK = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(KK, wK, iK, aK, AK) {
        if (this.inFlightBytes + iK > 49152) return await fetch(KK, wK);
        this.inFlightBytes += iK, this.countLabel(aK, 1), null === AK || void 0 === AK || AK(!0);
        const XK = () => {
          this.inFlightBytes -= iK, this.countLabel(aK, -1)
        };
        let VK;
        try {
          VK = await fetch(KK, {
            ...wK,
            keepalive: !0
          })
        } catch (QK) {
          var rK;
          if (XK(), null !== (rK = wK.signal) && void 0 !== rK && rK.aborted || (0, pK.e)()) throw QK;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", QK), null === AK || void 0 === AK || AK(!1), await fetch(KK, wK)
        }
        return XK(), VK
      }
      isInFlight(KK) {
        var wK;
        return (null !== (wK = this.inFlightLabels.get(KK)) && void 0 !== wK ? wK : 0) > 0
      }
      sendBeacon(KK, wK) {
        const iK = AK(wK);
        return !(this.inFlightBytes + iK > 57344) && this.beaconSent(navigator.sendBeacon(KK, new Blob([wK], {
          type: "text/plain"
        })), iK)
      }
      sendUploadBeacon(KK, wK, iK) {
        return !(this.inFlightBytes + iK > 40960) && this.beaconSent(navigator.sendBeacon(KK, wK), iK)
      }
      countLabel(KK, wK) {
        var iK;
        void 0 !== KK && this.inFlightLabels.set(KK, (null !== (iK = this.inFlightLabels.get(KK)) && void 0 !== iK ? iK : 0) + wK)
      }
      beaconSent(KK, wK) {
        return KK && (this.inFlightBytes += wK, setTimeout((() => {
          this.inFlightBytes -= wK
        }), 1e4)), KK
      }
    }
  },
  43314: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => VK,
      d: () => XK
    });
    var pK = iK(43229),
      aK = iK(1517);
    const AK = 3e4;

    function XK(KK, wK, iK, aK) {
      const AK = (0, pK.h)(JSON.stringify({
          uploadToken: KK,
          sentAtMs: aK,
          events: []
        })),
        XK = [];
      let VK = [],
        rK = AK;
      for (const QK of wK) {
        const wK = (0, pK.h)(JSON.stringify(QK)) + 1;
        VK.length > 0 && (VK.length >= iK.maxEvents || rK + wK > iK.maxBodyBytes) && (XK.push({
          uploadToken: KK,
          sentAtMs: aK,
          events: VK
        }), VK = [], rK = AK), VK.push(QK), rK += wK
      }
      return VK.length > 0 && XK.push({
        uploadToken: KK,
        sentAtMs: aK,
        events: VK
      }), XK
    }
    async function VK(KK) {
      if (!KK.ok) return {
        outcome: 408 === KK.status || 429 === KK.status || KK.status >= 500 ? "retryLater" : "dropped"
      };
      const wK = await KK.json();
      return "rejected" in wK ? {
        outcome: wK.retryable ? "retryLater" : "refused",
        reason: wK.reason
      } : {
        outcome: "sent"
      }
    }
    async function rK(KK, wK, iK) {
      const pK = (0, aK.v)(AK);
      try {
        const AK = await fetch(KK, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(wK),
            signal: void 0 === iK ? pK : (0, aK.n)([pK, iK])
          }),
          {
            outcome: XK,
            reason: rK
          } = await VK(AK);
        return "refused" === XK || "dropped" === XK ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==rK&&void 0!==rK?rK:AK.status}`), XK) : "sent" === XK ? "uploaded" : "retryLater"
      } catch (XK) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", XK), "retryLater"
      }
    }
  },
  14420: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    let pK = null;

    function aK() {
      return pK ??= (async () => {
        try {
          const KK = navigator.userAgentData;
          return void 0 === KK ? "none (the browser has none)" : await KK.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (KK) {
          return `failed (${String(KK)})`
        }
      })(), pK
    }
  },
  43224: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      c: () => AK,
      f: () => XK,
      j: () => VK,
      k: () => pK
    });
    const pK = "/index/replay/timeline",
      aK = 102400,
      AK = 100,
      XK = 64,
      VK = 32768
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);