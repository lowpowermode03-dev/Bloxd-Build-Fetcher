export const id = 72;
export const ids = [72];
export const modules = {
  14500: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      g: () => nC,
      i: () => yC,
      m: () => gC,
      q: () => GC
    });
    var IC = zC(1150);
    const wC = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      cC = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function gC(CC) {
      if ("ios" === CC.os) return kC(CC);
      const FC = CC.hintsPlatformVersion;
      if (FC) return {
        version: FC,
        source: "client_hints"
      };
      const zC = CC.agent.os.version;
      return zC ? {
        version: zC,
        source: wC.has(zC) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function yC(CC) {
      const FC = gC(CC);
      if ("none" === FC.source) return FC.why ? `? (${FC.why})` : "?";
      const zC = "client_hints" === FC.source && "windows" === CC.os ? `${GC(FC.version)}, ` : "";
      return `${FC.version} (${zC}${cC[FC.source]})`
    }

    function kC(CC) {
      if (null !== CC.appIosVersion) return {
        version: CC.appIosVersion,
        source: "ios_app"
      };
      const FC = (0, IC.h)(CC.userAgent);
      if (null !== FC) return {
        version: FC,
        source: "in_app_browser"
      };
      const {
        browser: zC,
        os: wC
      } = CC.agent;
      if ("Safari" === zC.name && zC.version) return {
        version: zC.version,
        source: "safari"
      };
      const cC = wC.version;
      if ("iOS" !== wC.name || !cC) return {
        source: "none",
        why: "a desktop user agent"
      };
      const [gC, yC = 0] = cC.split(".").map(Number);
      return gC < 18 || 18 === gC && yC < 6 ? {
        version: cC,
        source: "user_agent"
      } : {
        source: "none",
        why: `the user agent says ${cC}, frozen from iOS 26`
      }
    }

    function GC(CC) {
      const FC = parseInt(CC, 10);
      return FC >= 13 ? "Windows 11" : FC >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function vC(CC) {
      var FC;
      return (null !== (FC = CC.fullVersionList) && void 0 !== FC ? FC : []).filter((CC => {
        let {
          brand: FC
        } = CC;
        return !/not.a.brand/i.test(FC)
      }))
    }

    function pC(CC) {
      var FC;
      const zC = vC(CC),
        IC = null !== (FC = zC.find((CC => {
          let {
            brand: FC
          } = CC;
          return "Chromium" !== FC
        }))) && void 0 !== FC ? FC : zC[0];
      return null !== IC && void 0 !== IC ? IC : null
    }

    function nC(CC) {
      const FC = vC(CC).map((CC => {
        let {
          brand: FC,
          version: zC
        } = CC;
        return `${FC} ${zC}`
      }));
      return `${CC.platform} ${CC.platformVersion||"?"}, ${FC.join(", ")||"?"}, ${CC.architecture||"?"} ${CC.bitness||"?"}-bit, model ${CC.model||"?"}, mobile ${CC.mobile}`
    }
  },
  43621: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ReplayPostHog: () => CI
    });
    var IC = zC(6469),
      wC = zC(43630),
      cC = zC(43615);
    class gC {
      constructor(CC) {
        this.replay = CC, this.unsent = []
      }
      add(CC, FC) {
        this.unsent.push({
          tag: CC,
          payload: FC
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const yC = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      kC = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      GC = "redacted",
      vC = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      pC = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      nC = /\/play\//i,
      MC = /lobby|party/i;

    function NC(CC) {
      try {
        return decodeURIComponent(CC)
      } catch {
        return null
      }
    }

    function iC(CC) {
      const FC = CC.includes("%") ? NC(CC) : null;
      if (null === FC || FC === CC) return CC;
      let zC = tC(`?${FC}`).slice(1);
      return zC === FC && (zC = iC(FC)), zC === FC ? CC : encodeURIComponent(zC)
    }

    function tC(CC) {
      return CC.includes("=") || nC.test(CC) ? CC.replace(vC, ((CC, FC, zC, IC) => {
        var wC;
        const cC = (null !== (wC = NC(zC)) && void 0 !== wC ? wC : zC).toLowerCase();
        if (yC.has(cC)) return `${FC}${zC}=${GC}`;
        if (kC.has(cC) && "" !== IC) return `${FC}${zC}=<masked>`;
        const gC = iC(IC);
        return gC === IC ? CC : `${FC}${zC}=${gC}`
      })).replace(pC, `$1${GC}`) : CC
    }
    const JC = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function fC(CC, FC) {
      return JC.has(CC.toLowerCase()) ? tC(FC) : FC
    }

    function UC(CC) {
      return MC.test(CC) ? GC : tC(CC)
    }

    function SC(CC) {
      if (CC)
        for (const [FC, zC] of Object.entries(CC)) "string" === typeof zC && (CC[FC] = tC(zC))
    }

    function PC(CC) {
      var FC;
      Array.isArray(CC.payload) && (CC.payload = (FC = CC.payload).some((CC => "string" === typeof CC && MC.test(CC))) ? [JSON.stringify(GC)] : FC.map((CC => "string" === typeof CC ? tC(CC) : CC))), Array.isArray(CC.trace) && (CC.trace = CC.trace.map((CC => "string" === typeof CC ? tC(CC) : CC)))
    }

    function WC(CC) {
      if (Array.isArray(CC))
        for (const FC of CC) {
          const CC = null === FC || void 0 === FC ? void 0 : FC.data;
          if (!CC || "object" !== typeof CC) continue;
          "string" === typeof CC.href && (CC.href = tC(CC.href));
          const zC = CC.payload;
          zC && "object" === typeof zC && (FC.type === IC.e.Plugin && "string" === typeof CC.plugin && CC.plugin.includes("console") ? PC(zC) : SC(zC))
        }
    }

    function VC(CC) {
      if (null === CC) return null;
      const FC = CC.properties.$snapshot_data;
      return SC(CC.properties), SC(CC.properties.$set), SC(CC.properties.$set_once), SC(CC.$set), SC(CC.$set_once), WC(FC), CC
    }
    const aC = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      HC = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      RC = new Set(["data-pad-key", "data-pad-repeat"]),
      OC = new Set(["href", "src", "srcset", "xlink:href"]),
      bC = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      xC = "img, picture, video";

    function ZC(CC, FC, zC) {
      const IC = CC.toLowerCase();
      return "style" === IC ? FC.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : OC.has(IC) && "A" !== zC.tagName ? fC(CC, FC) : aC.has(IC) || HC.has(IC) || IC.startsWith("data-pad-") && !RC.has(IC) ? FC : FC.replace(/\S/g, "*")
    }

    function EC(CC) {
      if (!/^(https?:\/\/|\/)/i.test(CC)) return CC;
      let FC;
      try {
        FC = new URL(CC, "https://bloxd.invalid")
      } catch {
        return CC
      }
      const [zC = "", ...IC] = FC.pathname.split("/").slice(1), wC = `/${zC}${IC.some((CC=>""!==CC))?"/*":""}`;
      return CC.startsWith("/") ? wC : `${FC.origin}${wC}`
    }

    function QC(CC) {
      if (CC)
        for (const [FC, zC] of Object.entries(CC)) bC.has(FC) ? delete CC[FC] : "string" === typeof zC && (CC[FC] = EC(zC))
    }

    function DC(CC) {
      if (Array.isArray(CC))
        for (const FC of CC) {
          const CC = null === FC || void 0 === FC ? void 0 : FC.data;
          CC && "object" === typeof CC && ("string" === typeof CC.href && (CC.href = EC(CC.href)), CC.payload && "object" === typeof CC.payload && QC(CC.payload))
        }
    }

    function uC(CC) {
      DC(CC.properties.$snapshot_data), QC(CC.properties), "$screen" === CC.event && String(CC.properties.$screen_name).startsWith("custom: ") && (CC.properties.$screen_name = `custom: ${String(CC.properties.game_analytics_id)}`), QC(CC.properties.$set), QC(CC.properties.$set_once), QC(CC.$set), QC(CC.$set_once)
    }
    const qC = IC.i.map((CC => `.${CC}`)).join(", "),
      dC = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      hC = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      TC = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", qC, dC].join(", ");

    function BC(CC, FC) {
      try {
        if (FC && null === FC.closest(TC)) return CC
      } catch {}
      return "*".repeat(CC.length)
    }

    function XC(CC, FC, zC) {
      if (hC.has(CC.toLowerCase())) try {
        if (!zC || null !== zC.closest(dC)) return "*".repeat(FC.length)
      } catch {
        return "*".repeat(FC.length)
      }
      return fC(CC, FC)
    }
    const mC = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function LC(CC) {
      const FC = {
          supportedCompression: [wC.c.GZipJS],
          hasFeatureFlags: !1,
          sessionRecording: {
            endpoint: "/s/"
          },
          siteApps: [],
          toolbarParams: {},
          toolbarVersion: "toolbar",
          isAuthenticated: !1
        },
        zC = window;
      zC._POSTHOG_REMOTE_CONFIG = {
        ...zC._POSTHOG_REMOTE_CONFIG,
        [CC]: {
          config: FC
        }
      }
    }

    function lC(CC, FC) {
      const {
        $snapshot_data: zC,
        $window_id: IC
      } = CC.properties;
      try {
        FC({
          windowId: IC,
          events: zC
        })
      } catch (wC) {
        console.error("Session replay couldn't take a page recording batch.", wC)
      }
    }

    function eC(CC, FC) {
      return null !== FC && void 0 !== FC && FC.closest(qC) && !FC.closest(dC) ? CC : CC.replace(/\S/g, "*")
    }

    function sC(CC) {
      return CC.anonymised ? {
        enable_recording_console_log: !1,
        session_recording: {
          blockSelector: [...mC, xC].join(", "),
          maskTextSelector: "*",
          maskTextFn: CC.showsChat ? eC : null,
          maskAttributeFn: ZC,
          maskInputFn: null
        }
      } : {
        enable_recording_console_log: !0,
        session_recording: {
          blockSelector: [...mC, (FC = CC.ownOrigins, `img[src^="http"]${FC.map((CC=>`:not([src^="${CC}/"])`)).join("")}`)].join(", "),
          maskTextSelector: CC.showsChat ? dC : `${dC}, ${qC}`,
          maskAttributeFn: XC,
          maskInputFn: CC.showsInputs ? BC : null
        }
      };
      var FC
    }

    function jC(CC) {
      const FC = sC(CC);
      return {
        api_host: CC.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: CC.recordingId,
          isIdentifiedID: !1,
          sessionID: CC.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...kC],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: CC.allowAutomatedBrowsers,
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
        enable_recording_console_log: FC.enable_recording_console_log,
        before_send: FC => {
          const zC = VC(FC);
          return null === zC || (CC.anonymised && uC(zC), "$snapshot" === zC.event ? lC(zC, CC.onDomBatch) : CC.onTimelineEvent(zC)), null
        },
        disable_session_recording: !CC.recordDom,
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
          ...FC.session_recording
        }
      }
    }

    function KC() {
      return window.__PosthogExtensions__
    }

    function YC() {
      const CC = KC().rrwebPlugins,
        FC = CC.getRecordConsolePlugin;
      CC.getRecordConsolePlugin = () => FC({
        level: ["warn", "error", "assert"]
      })
    }
    var rC = zC(6564),
      AC = zC(7682),
      oC = zC(7704),
      CF = zC(1028),
      FF = zC(1031),
      zF = zC(6540),
      IF = zC(2376),
      wF = zC(14500),
      cF = zC(14495),
      gF = zC(119),
      yF = zC(1037),
      kF = zC(1156),
      GF = zC(1046),
      vF = zC(7717);
    const pF = /^\d{1,10}$/,
      nF = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function MF(CC) {
      return Object.fromEntries(CC.filter((CC => null !== CC[1] && "" !== CC[1])))
    }

    function NF() {
      var CC;
      const FC = (0, yF.c)();
      return MF([
        ["device_pixel_ratio", Math.round(100 * (0, GF.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (CC = ["rec2020", "p3"].find((CC => matchMedia(`(color-gamut: ${CC})`).matches))) && void 0 !== CC ? CC : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, gF.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === FC ? null : FC]
      ])
    }

    function iF() {
      const CC = (0, gF.getGpuVendor)();
      return MF([
        ["gpu_vendor", CC],
        ["gpu_family", (0, FF.w)()],
        ["gpu_class", (0, CF.r)(CC)],
        ["gpu_model", (0, FF.z)()]
      ])
    }

    function tF(CC) {
      return void 0 !== CC && nF.test(CC) ? CC : null
    }

    function JF(CC) {
      var FC, zC;
      const IC = (0, gF.getOperatingSystem)(),
        wC = tF(null === CC || void 0 === CC ? void 0 : CC.platformVersion),
        cC = null === CC ? null : (0, wF.d)(CC),
        gC = tF(null === cC || void 0 === cC ? void 0 : cC.version),
        yC = (0, wF.m)({
          os: IC,
          userAgent: navigator.userAgent,
          agent: (0, gF.getUserAgentDetails)(),
          appIosVersion: kF.o,
          hintsPlatformVersion: null !== wC && void 0 !== wC ? wC : void 0
        }),
        kC = "none" === yC.source || "frozen_user_agent" === yC.source ? null : yC;
      return MF([
        ["android_model", (0, vF.i)()],
        ["cpu_architecture", (0, vF.q)()],
        ["os_bitness", "32" === (null === CC || void 0 === CC ? void 0 : CC.bitness) || "64" === (null === CC || void 0 === CC ? void 0 : CC.bitness) ? CC.bitness : null],
        ["browser_full_version", null !== cC && null !== gC ? `${cC.brand.slice(0,40)} ${gC}` : null],
        ["real_os_version", null !== (FC = null === kC || void 0 === kC ? void 0 : kC.version) && void 0 !== FC ? FC : null],
        ["real_os_version_source", null !== (zC = null === kC || void 0 === kC ? void 0 : kC.source) && void 0 !== zC ? zC : null],
        ["windows_release", "windows" === IC && null !== wC ? (0, wF.q)(wC) : null]
      ])
    }

    function fF() {
      var CC, FC;
      const zC = null !== (CC = null === (FC = IF.appBridge.appHello) || void 0 === FC ? void 0 : FC.build) && void 0 !== CC ? CC : "";
      return MF([
        ["app_version", (0, AC.c)()],
        ["app_build", pF.test(zC) ? zC : null]
      ])
    }
    class UF {
      constructor(CC) {
        this.replay = CC, this.refreshHz = null
      }
      start() {
        Promise.all([(0, cF.d)(), (0, vF.w)()]).then((CC => {
          let [FC] = CC;
          this.tag(JF("string" === typeof FC ? null : FC))
        })), IF.appBridge.ready.then((() => {
          this.tag(fF())
        })), (0, zF.i)((CC => {
          this.onAnalyticsUpdate(CC)
        }))
      }
      onAnalyticsUpdate(CC) {
        const FC = (0, rC.h)(CC, "LG");
        if (void 0 === FC) return;
        const zC = Math.round(FC);
        zC !== this.refreshHz && (this.refreshHz = zC, this.tag(MF([
          ["refresh_hz", zC],
          ["refresh_hz_band", (0, oC.l)(zC)]
        ])))
      }
      tag(CC) {
        Object.keys(CC).length > 0 && this.replay.setSessionProperties(CC)
      }
    }
    var SF = zC(474),
      PF = zC(921);

    function WF() {
      var CC;
      const FC = navigator,
        zC = new Date;
      return {
        local_hour: zC.getHours(),
        local_weekday: zC.getDay(),
        ...FC.hardwareConcurrency ? {
          cpu_cores: FC.hardwareConcurrency
        } : {},
        ...FC.deviceMemory ? {
          device_memory_gb: FC.deviceMemory
        } : {},
        ...null !== (CC = FC.connection) && void 0 !== CC && CC.effectiveType ? {
          network_type: FC.connection.effectiveType
        } : {},
        ...NF()
      }
    }

    function VF(CC) {
      var FC;
      const zC = CC.tags;
      return {
        panel_entry_reason: null !== (FC = zC.recording_reason) && void 0 !== FC ? FC : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === zC.sample_rate ? {} : {
          panel_entry_sample_rate: zC.sample_rate
        }
      }
    }

    function aF(CC, FC) {
      return {
        recording_id: CC.recordingId,
        recording_scopes: CC.scopes.join(","),
        dom_recorded: FC
      }
    }

    function HF(CC, FC) {
      const zC = {};
      for (const [IC, wC] of Object.entries(FC)) zC[`${CC}${IC}`] = wC;
      return zC
    }

    function RF(CC, FC) {
      const {
        recording: zC
      } = CC, IC = {
        ...zC.tags,
        site_used: PF.siteUsed,
        subsite_used: null !== PF.subsiteUsed && void 0 !== PF.subsiteUsed ? PF.subsiteUsed : "",
        is_iframed: PF.isIframed,
        entry_path: location.pathname,
        ...WF(),
        ...aF(zC, FC),
        client_build: SF.e
      };
      wC.g.register(IC), null !== CC.videoStatus && wC.g.register({
        replay_video_status: CC.videoStatus
      }), wC.g.setPersonProperties(IC, {
        ...HF("initial_", IC),
        ...VF(zC)
      })
    }
    var OF = zC(1312),
      bF = zC(8119);

    function xF(CC) {
      if (CC) return;
      const FC = CC => {
          wC.g.register({
            replay_visit_key: (0, bF.h)(CC)
          })
        },
        zC = (0, OF.t)();
      null !== zC && FC(zC), (0, OF.s)(FC)
    }
    class ZF {
      constructor(CC) {
        this.options = CC, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(CC, FC) {
        this.evictExpired(CC, FC);
        let zC = this.buckets.get(CC);
        var IC, wC;
        (void 0 === zC || FC - zC.startMs >= this.options.windowMs) && (zC = {
          startMs: FC,
          count: 0,
          suppressed: null !== (IC = null === (wC = zC) || void 0 === wC ? void 0 : wC.suppressed) && void 0 !== IC ? IC : 0
        }, this.buckets.set(CC, zC));
        if (zC.count >= this.options.maxPerWindow) return zC.suppressed++, null;
        zC.count++;
        const cC = zC.suppressed;
        return zC.suppressed = 0, cC
      }
      evictExpired(CC, FC) {
        if (!(FC - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = FC;
          for (const [zC, IC] of this.buckets) {
            const wC = (FC - IC.startMs) / this.options.windowMs;
            zC !== CC && wC >= (0 === IC.suppressed ? 1 : 10) && this.buckets.delete(zC)
          }
        }
      }
    }

    function EF(CC, FC, zC) {
      const IC = new URL(CC);
      return IC.pathname = `${IC.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(FC)}`, IC.searchParams.set("timestamp", String(Math.round(zC - 5e3))), IC.toString()
    }
    class QF {
      constructor(CC) {
        this.options = CC, this.throttle = new ZF({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(CC, FC) {
        const zC = Date.now(),
          IC = this.throttle.allow("logged", zC);
        var wC;
        null !== IC && this.options.captureError(CC.message || CC.name, {
          error_name: CC.name || null,
          error_fingerprint: null !== (wC = FC.fingerprint) && void 0 !== wC ? wC : null,
          suppressed_since_last: IC
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: EF(this.options.dashboardHost, this.options.getSessionId(), zC)
          } : {}
        }
      }
    }

    function DF(CC) {
      return CC < 50 ? "<50" : CC < 100 ? "50-100" : CC < 200 ? "100-200" : CC < 400 ? "200-400" : "400+"
    }
    class uF {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(CC, FC) {
        this.gamesJoined.includes(CC) || this.gamesJoined.push(CC), null === this.firstGame && (this.firstGame = {
          joinedAtMs: FC,
          leftAtMs: null
        })
      }
      gameLeft(CC) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = CC)
      }
      setFlag(CC) {
        return !this.flags.has(CC) && (this.flags.add(CC), !0)
      }
      setFpsTags(CC) {
        this.fpsTags = CC
      }
      addHitch(CC) {
        return !(CC <= this.maxHitchMs) && (this.maxHitchMs = CC, !0)
      }
      addPingSample(CC) {
        const FC = this.pingTags();
        this.pingSumMs += CC, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, CC);
        const zC = this.pingTags();
        return (null === FC || void 0 === FC ? void 0 : FC.ping_avg_bucket) !== (null === zC || void 0 === zC ? void 0 : zC.ping_avg_bucket) || (null === FC || void 0 === FC ? void 0 : FC.ping_max_bucket) !== (null === zC || void 0 === zC ? void 0 : zC.ping_max_bucket)
      }
      addUnboundKeyPresses(CC) {
        for (const [zC, IC] of CC) {
          var FC;
          this.unboundKeyPresses.set(zC, (null !== (FC = this.unboundKeyPresses.get(zC)) && void 0 !== FC ? FC : 0) + IC)
        }
      }
      setPointerDevice(CC) {
        const FC = CC !== this.pointerDevice;
        return this.pointerDevice = CC, FC
      }
      toProperties() {
        var CC;
        let FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (CC = this.gamesJoined[0]) && void 0 !== CC ? CC : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(FC),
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
        let CC = 0,
          FC = "",
          zC = 0;
        for (const [IC, wC] of this.unboundKeyPresses) CC += wC, (wC > zC || wC === zC && IC < FC) && (FC = IC, zC = wC);
        return {
          unbound_key_presses: CC,
          top_unbound_key: FC
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: DF(this.pingSumMs / this.pingSamples),
          ping_max_bucket: DF(this.maxPingMs)
        }
      }
      isQuickQuit(CC) {
        var FC;
        if (null === this.firstGame) return !1;
        const zC = null !== (FC = this.firstGame.leftAtMs) && void 0 !== FC ? FC : CC;
        return null !== zC && zC - this.firstGame.joinedAtMs < IC.s
      }
    }
    var qF = zC(810),
      dF = zC(491),
      hF = zC(169),
      TF = zC(1398),
      BF = zC(162),
      XF = zC(29),
      mF = zC(2744),
      LF = zC(1821),
      lF = zC(37),
      eF = zC(1817),
      sF = zC(1701),
      jF = zC(2060),
      KF = zC(3249),
      YF = zC(2229),
      rF = zC(43592),
      AF = zC(43584),
      oF = zC(1757);

    function Cz(CC) {
      var FC, zC;
      if ("undefined" === typeof PerformanceObserver || null === (FC = null === (zC = PerformanceObserver.supportedEntryTypes) || void 0 === zC ? void 0 : zC.includes("long-animation-frame")) || void 0 === FC || !FC) return;
      let IC = null;
      new PerformanceObserver((FC => {
        for (const cC of FC.getEntries()) {
          var zC, wC;
          const FC = cC,
            gC = !(null !== IC && FC.startTime - IC.endMs < 50) || FC.duration >= 3 * (null !== (zC = null === (wC = IC) || void 0 === wC ? void 0 : wC.durationMs) && void 0 !== zC ? zC : 0);
          IC = {
            endMs: FC.startTime + FC.duration,
            durationMs: FC.duration
          }, !document.hidden && FC.duration >= 100 && gC && CC({
            frameMs: FC.duration,
            mainThreadMs: (0, oF.j)(FC)
          })
        }
      })).observe({
        type: "long-animation-frame"
      })
    }
    class Fz {
      constructor(CC, FC, zC) {
        this.replay = CC, this.quitContext = FC, this.flows = zC, this.errorThrottle = new ZF({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new ZF({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (CC => {
          const FC = CC.error;
          this.captureError("error", CC.message, CC.filename ? `${CC.filename}:${CC.lineno}:${CC.colno}` : null, FC instanceof Error ? FC.name : null, (0, AF.b)(CC))
        })), window.addEventListener("unhandledrejection", (CC => {
          const FC = CC.reason;
          this.captureError("unhandled_rejection", FC instanceof Error ? FC.message : String(FC), null, FC instanceof Error ? FC.name : null, (0, AF.b)(CC))
        })), lF.k.subscribe("unrecoverableError", (CC => {
          this.captureError("unrecoverable", CC, null, null, !0)
        })), Cz((CC => {
          this.onFrameHitch(CC)
        }))
      }
      attachToRender() {
        var CC;
        if (this.attachedToRender) return;
        const FC = (0, sF.xb)().gameRender();
        if (null === FC) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", FC.renderer]
          ]),
          ...iF()
        });
        const zC = null !== (CC = FC.contextEvents) && void 0 !== CC ? CC : FC.canvas;
        zC.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), zC.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(CC, FC, zC, wC, cC) {
        const gC = UC(FC).slice(0, 300);
        cC && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const yC = this.errorThrottle.allow(`${CC}:${gC}`, Date.now());
        null !== yC && (this.replay.captureClientError(CC, gC, {
          source: zC,
          error_name: wC,
          suppressed_since_last: yC
        }), this.replay.addReplayMarker(IC.q.error, {
          kind: CC,
          message: gC
        }))
      }
      onFrameHitch(CC) {
        let {
          frameMs: FC,
          mainThreadMs: zC
        } = CC;
        const IC = this.flows.stay;
        if (null === IC || null === IC.playableAtMs || performance.now() - IC.playableAtMs < 2e3) return;
        (0, YF.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(FC));
        const wC = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== wC && this.replay.capture("frame_hitch", {
          sG: Math.round(FC),
          main_thread_ms: Math.round(zC),
          game_name_with_variation: IC.name,
          suppressed_since_last: wC
        })
      }
    }
    var zz = zC(10546),
      Iz = zC(481),
      wz = zC(1435);
    class cz {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = CC, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === FC ? 1 / 0 : CC.indexOf(FC)
      }
      reach(CC) {
        const FC = this.steps.indexOf(CC);
        if (FC > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, FC), null;
        const zC = FC === this.gateIndex ? Math.max(FC, this.heldIndex) : FC;
        return zC <= this.furthestIndex ? null : (this.furthestIndex = zC, zC)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const gz = {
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
    class yz {
      constructor(CC) {
        this.threshold = CC, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(CC) {
        const {
          count: FC,
          windowMs: zC
        } = this.threshold;
        if (!this.armed && CC - this.lastAtMs >= zC && (this.armed = !0), this.lastAtMs = CC, !this.armed) return !1;
        for (this.times.push(CC); this.times.length > 0 && CC - this.times[0] >= zC;) this.times.shift();
        return !(this.times.length < FC) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class kz {
      constructor(CC) {
        this.onSignal = CC, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [FC, zC] of Object.entries(gz)) this.bursts.set(FC, new yz(zC))
      }
      note(CC, FC) {
        if (this.bursts.get(CC).note(FC)) {
          const {
            count: FC,
            windowMs: zC
          } = gz[CC];
          this.signal(CC, FC, zC)
        }
      }
      checkIdle(CC) {
        let {
          nowMs: FC,
          lastInputAtMs: zC,
          pointerLocked: IC,
          playable: wC,
          visible: cC
        } = CC;
        FC - (null !== zC && void 0 !== zC ? zC : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && IC && wC && cC && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const FC = CC && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (CC ? 1 : 0),
          frustration_signals: FC.join(",")
        }
      }
      signal(CC, FC, zC) {
        this.signalCount++, this.seen.includes(CC) || this.seen.push(CC), this.onSignal(CC, FC, zC)
      }
    }
    const Gz = zz.j.indexOf("first_input"),
      vz = zz.j.indexOf("first_move"),
      pz = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class nz {
      constructor(CC, FC, zC) {
        this.replay = CC, this.quitContext = FC, this.deps = zC, this.ladder = new cz(zz.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ZF({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new gC(CC), this.frustration = new kz(((CC, FC, zC) => {
          this.onFrustration(CC, FC, zC)
        })), FC.setFlowProperties((CC => this.quitProperties(CC)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var CC;
        this.reachStep("page_loaded"), lF.k.subscribe("sessionReplayStayOpened", (CC => {
          this.resendStay(CC)
        })), lF.k.subscribe("pointerLockUpdate", (CC => {
          this.pointerLockChanged(CC)
        })), lF.k.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), lF.k.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), lF.k.subscribe("controlsTutorialShown", (CC => {
          this.controlsTutorialShown(CC)
        })), lF.k.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), lF.k.subscribe("appManagerUpdated|menuStack", (CC => {
          this.menuStackChanged(CC)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (CC = (0, rF.b)()) || void 0 === CC || CC.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(CC, FC, zC) {
        const IC = zC && FC === this.lastGameName;
        this.lastGameName = FC, this.stopWatchingMoves();
        const wC = {
          name: FC,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new cz(zz.j, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = wC, this.reachStayStep("joined"), CC >= 2 && !IC && this.reachStep("second_game"), wC
      }
      gamePlayable() {
        const CC = this.currentStay;
        null !== CC && (CC.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const CC = this.currentStay;
        null === CC || null === CC.playableAtMs || CC.ladder.furthestStepIndex >= Gz || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      tn() {
        var CC, FC, zC;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (CC = this.quitContext.getLastInputAtMs()) && void 0 !== CC ? CC : 0, null !== (FC = null === (zC = this.currentStay) || void 0 === zC ? void 0 : zC.playableAtMs) && void 0 !== FC ? FC : 0),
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
          input: pz[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(CC) {
        const FC = this.menuStack;
        this.menuStack = CC;
        const zC = (0, wz.H)(CC);
        if (null === zC || FC.includes(zC)) return;
        if ("dialog" === zC.kind) return void this.menuOpened(zC.menu, "inventory" === zC.menu ? "first_inventory_open" : null);
        const IC = "pause" === zC.kind || zC.page === Iz.v.SETTINGS;
        this.menuOpened("pause" === zC.kind ? "pause" : zC.page, IC ? "first_settings_open" : null), IC && !(0, wz.g)(FC) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(CC) {
        CC ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(CC) {
        const FC = `controls_tutorial_${CC}`;
        this.activations.has(FC) || (this.activations.add(FC), this.replay.capture("controls_tutorial_shown", {
          tutorial: CC,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const CC = this.currentStay;
        null !== CC && CC.unboundKeyPresses < zz.l && (CC.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: CC.unboundKeyPresses
        }))
      }
      noteFrustration(CC) {
        this.frustration.note(CC, this.deps.now())
      }
      quitProperties(CC) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(CC),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var CC;
        return {
          furthest_step: null !== (CC = this.ladder.furthest) && void 0 !== CC ? CC : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(CC) {
        null !== this.ladder.reach(CC) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(IC.q.step, {
          step: zz.d.indexOf(CC)
        }))
      }
      resendStay(CC) {
        const FC = this.currentStay;
        var zC;
        null !== FC && FC.name === CC && this.deps.publishStayProgress({
          furthestStep: null !== (zC = FC.ladder.furthest) && void 0 !== zC ? zC : void 0,
          unboundKeyPresses: FC.unboundKeyPresses
        })
      }
      reachStayStep(CC) {
        var FC;
        const zC = null === (FC = this.currentStay) || void 0 === FC ? void 0 : FC.ladder;
        void 0 !== zC && null !== zC.reach(CC) && this.deps.publishStayProgress({
          furthestStep: zC.furthest
        })
      }
      menuOpened(CC, FC) {
        this.replay.capture("menu_opened", {
          menu: CC
        }), null !== FC && this.activate(FC)
      }
      activate(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(CC) || (this.activations.add(CC), this.replay.capture(CC, {
          ...FC,
          ...this.timing()
        }))
      }
      timing() {
        var CC, FC;
        const zC = this.deps.now(),
          IC = null !== (CC = null === (FC = this.currentStay) || void 0 === FC ? void 0 : FC.playableAtMs) && void 0 !== CC ? CC : null;
        return {
          ms_since_page_load: Math.round(zC),
          ms_since_playable: null === IC ? null : Math.round(zC - IC)
        }
      }
      onFrustration(CC, FC, zC) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(IC.q.frustration, {
          signal: zz.g.indexOf(CC)
        });
        const wC = this.frustrationThrottle.allow(CC, Date.now());
        null !== wC && this.replay.capture("frustration_signal", {
          signal: CC,
          count: FC,
          window_ms: zC,
          suppressed_since_last: wC
        })
      }
      watchMoves() {
        var CC, FC;
        if (0 === this.moveSubscriptions.length && (null !== (CC = null === (FC = this.currentStay) || void 0 === FC ? void 0 : FC.ladder.furthestStepIndex) && void 0 !== CC ? CC : 1 / 0) < vz) {
          const CC = () => {
            this.moved()
          };
          this.moveSubscriptions = [lF.k.subscribe("usedKeyboard", CC), lF.k.subscribe("stickMoved", CC)]
        }
      }
      stopWatchingMoves() {
        for (const CC of this.moveSubscriptions) lF.k.unsubscribe(CC);
        this.moveSubscriptions = []
      }
    }

    function Mz(CC, FC) {
      return new nz(CC, FC, {
        now: () => performance.now(),
        isTouchScreen: () => XF.b.get("isTouchScreen"),
        getInputDevice: () => XF.b.get("activeInputDevice"),
        isPointerLocked: () => null !== document.pointerLockElement,
        isPageVisible: () => !document.hidden,
        publishStayProgress: CC => {
          lF.k.sp("sessionReplayStayProgress", CC)
        }
      })
    }
    const Nz = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      iz = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function tz(CC) {
      var FC;
      return null !== (FC = iz.find((FC => CC.includes(FC)))) && void 0 !== FC ? FC : "none"
    }

    function Jz(CC, FC, zC) {
      return null !== CC && FC - CC < zC
    }

    function fz(CC, FC) {
      var zC, IC;
      const wC = [];
      return Jz(FC.lastHitchAtMs, CC.nowMs, 15e3) && wC.push("quit_after_hitch"), Jz(FC.lastDeathAtMs, CC.nowMs, 15e3) && wC.push("quit_after_death"), CC.loading ? wC.push("quit_during_load") : "page" !== CC.quitFrom || CC.inGame && !CC.menuOpen || wC.push("quit_in_menu"), Jz(null !== (zC = FC.lastInputAtMs) && void 0 !== zC ? zC : 0, CC.nowMs, 6e4) || wC.push("quit_idle"), (!0 === FC.adPlaying || Jz(null !== (IC = FC.lastAdFinishedAtMs) && void 0 !== IC ? IC : null, CC.nowMs, 3e4)) && wC.push("quit_after_ad"), wC
    }

    function Uz(CC, FC) {
      var zC;
      return Jz(FC.lastDeathAtMs, CC, 1e4) || Jz(null !== (zC = FC.lastErrorAtMs) && void 0 !== zC ? zC : null, CC, 1e4)
    }
    class Sz {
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
      setFlowProperties(CC) {
        this.flowProperties = CC
      }
      noteInput(CC) {
        this.history.lastInputAtMs = CC
      }
      noteHitch(CC) {
        this.history.lastHitchAtMs = CC
      }
      noteDeath(CC) {
        this.history.lastDeathAtMs = CC
      }
      noteError(CC) {
        this.history.lastErrorAtMs = CC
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
      noteAdFinished(CC) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = CC
      }
      noteLoadStep(CC) {
        this.lastLoadStep = CC
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(CC) {
        const FC = fz(CC, this.history),
          zC = Uz(CC.nowMs, this.history),
          IC = {
            quit_from: CC.quitFrom,
            in_game: CC.inGame,
            quit_reasons: FC.join(","),
            quit_reason: tz(FC),
            rage_quit: zC,
            ...this.flowProperties(zC)
          };
        var wC;
        FC.includes("quit_during_load") && (IC.last_load_step = null !== (wC = this.lastLoadStep) && void 0 !== wC ? wC : "none");
        null !== CC.gameName && (IC.game_name_with_variation = CC.gameName, IC.game_name = (0, hF.Ab)(CC.gameName));
        for (const cC of Nz) IC[cC] = FC.includes(cC);
        return {
          reasons: FC,
          properties: IC
        }
      }
    }
    class Pz {
      constructor(CC) {
        this.deps = CC, this.quitContext = new Sz, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(CC) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", CC)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(CC) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: CC
        })
      }
      gameLeft(CC) {
        const FC = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          zC = this.switching,
          IC = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === CC) return;
        if (zC || (this.loading = !1), FC) return void this.quitContext.forgetGame();
        const wC = this.quitContext.quit({
          quitFrom: "game",
          gameName: CC,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: IC,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), zC ? this.captureSwitch(wC) : this.startPendingQuit(wC)
      }
      gameReplayOpened(CC) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(CC), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: CC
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
      pageHidden(CC) {
        if (this.exited) return;
        this.exited = !0;
        const FC = this.pendingQuit;
        null !== FC && (clearTimeout(FC.timer), this.pendingQuit = null, this.deps.onGameQuit(FC.quit), this.deps.captureOnExit("quit_context", FC.quit.properties, FC.atEpochMs));
        const zC = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          IC = this.quitContext.quit(zC);
        this.inGame && this.deps.onGameQuit(IC), this.deps.captureOnExit("quit_context", {
          ...CC,
          ...IC.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(CC) {
        this.resolvePendingQuitAsSwitch();
        const FC = {
          quit: CC,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === FC && (this.pendingQuit = null, this.deps.onGameQuit(CC), this.deps.capture("quit_context", CC.properties, FC.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = FC
      }
      resolvePendingQuitAsSwitch() {
        const CC = this.pendingQuit;
        null !== CC && (clearTimeout(CC.timer), this.pendingQuit = null, "string" === typeof CC.quit.properties.game_name_with_variation && this.captureSwitch(CC.quit))
      }
      captureSwitch(CC) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: CC.properties.game_name_with_variation,
          from_game_name: CC.properties.game_name,
          after_death: CC.reasons.includes("quit_after_death"),
          after_hitch: CC.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Wz = zC(10555);
    class Vz {
      constructor(CC) {
        this.replay = CC, this.pointerLockThrottle = new ZF({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(CC) {
        CC.onUnboundKey((CC => {
          this.onUnboundKey(CC)
        })), CC.onPointerLock((CC => {
          const FC = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== FC && this.replay.capture("pointer_lock_changed", {
            locked: CC,
            in_game: "inGame" === XF.b.get("gameState"),
            menu_open: (0, YF.q)(),
            suppressed_since_last: FC
          })
        })), lF.k.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(CC) {
        var FC, zC;
        const IC = (0, eF.b)().gameNameWithVariation;
        IC !== this.game && (this.flush(!1), this.game = IC);
        const wC = null !== (FC = (0, Wz.m)(CC)) && void 0 !== FC ? FC : CC;
        this.counts.set(wC, (null !== (zC = this.counts.get(wC)) && void 0 !== zC ? zC : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(CC) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const FC = (zC = this.counts, [...zC].sort(((CC, FC) => FC[1] - CC[1] || (CC[0] < FC[0] ? -1 : 1))));
        var zC;
        let IC = 0;
        for (const [, cC] of FC) IC += cC;
        const wC = {
          key_counts: Object.fromEntries(FC),
          keys: FC.map((CC => {
            let [FC] = CC;
            return FC
          })).join(","),
          top_key: FC[0][0],
          presses: IC,
          game_name: null === this.game ? null : (0, hF.Ab)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), CC ? this.replay.captureOnExit("unbound_keys", wC) : this.replay.capture("unbound_keys", wC)
      }
    }
    var az = zC(453);

    function Hz(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = az.l[CC]) || void 0 === zC ? void 0 : zC.toLowerCase()) && void 0 !== FC ? FC : String(CC)
    }
    class Rz {
      constructor(CC, FC) {
        this.replay = CC, this.quitContext = FC, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(CC) {
        if (this.steps.has(CC)) return;
        const FC = performance.now();
        this.steps.set(CC, FC);
        const zC = Hz(CC);
        this.quitContext.noteLoadStep(zC), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: zC,
          step_number: CC,
          ms_since_page_load: Math.round(FC),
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
        let CC = null,
          FC = null;
        for (const [IC, wC] of [...this.steps].sort(((CC, FC) => CC[1] - FC[1]))) null !== FC && (null === CC || wC - FC > CC.ms) && (CC = {
          step: IC,
          ms: wC - FC
        }), FC = wC;
        const zC = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: zC,
          slowest_load_step: null === CC ? null : Hz(CC.step),
          slowest_load_step_ms: null === CC ? null : Math.round(CC.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var Oz = zC(862);
    class bz {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(CC) {
        if (this.events++, 0 !== CC.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: FC,
            deltaY: zC
          } = CC;
          0 === FC || 0 === zC || CC.shiftKey || this.diagonals++, 0 !== zC && this.addPixelStep(Math.abs(zC))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(CC) {
        this.pixelEvents++, 0 === this.notch && CC >= 10 && (this.notch = CC), (CC >= 2 && CC === this.previousDelta || this.isWholeNotches(CC)) && this.mouseLikeEvents++, this.previousDelta = CC
      }
      isWholeNotches(CC) {
        if (0 === this.notch || CC < 10) return !1;
        const FC = CC > this.notch ? CC / this.notch : this.notch / CC;
        return Math.abs(FC - Math.round(FC)) < .02
      }
      decide() {
        const CC = this.pixelEvents >= 20,
          FC = this.sawPinchGesture || this.diagonals > 0,
          zC = this.sawPinchGesture || this.diagonals >= 3 || CC && this.mouseLikeEvents <= .3 * this.pixelEvents,
          IC = this.lineEvents >= 3 || CC && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return zC && this.lineEvents > 0 || IC && FC ? "unknown" : zC ? "touchpad" : IC ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class xz {
      constructor(CC) {
        this.replay = CC, this.classifier = new bz, this.listening = new AbortController
      }
      start() {
        const CC = (0, Oz.d)();
        if ("touchOnly" === CC) return;
        const FC = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (CC => {
          this.settle(this.classifier.addWheel(CC))
        }), FC), "mouseOnly" === CC && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), FC)
      }
      settle(CC) {
        null !== CC && (this.listening.abort(), this.replay.setPointerDevice(CC))
      }
    }
    const Zz = ["keydown", "pointerdown", "touchstart"];

    function Ez(CC) {
      var FC;
      let zC = !1;
      const IC = (FC, IC, wC) => {
        zC || (zC = !0, CC(FC, IC, wC))
      };
      if ("undefined" !== typeof PerformanceObserver && null !== (FC = PerformanceObserver.supportedEntryTypes) && void 0 !== FC && FC.includes("first-input")) {
        const CC = new PerformanceObserver((FC => {
          const [zC] = FC.getEntries();
          CC.disconnect(), IC(zC.name, zC.startTime, !0)
        }));
        return void CC.observe({
          type: "first-input",
          buffered: !0
        })
      }
      const wC = new AbortController,
        cC = CC => {
          wC.abort(), IC(CC.type, CC.timeStamp, !1)
        };
      for (const gC of Zz) window.addEventListener(gC, cC, {
        capture: !0,
        passive: !0,
        signal: wC.signal
      })
    }

    function Qz() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Dz {
      constructor(CC) {
        this.replay = CC, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          Ez(((CC, FC, zC) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", CC],
              ["ms_since_page_load", Math.round(FC)],
              ["buffered", zC]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(CC, FC) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", CC],
          ["ms_since_playable", Math.round(performance.now() - FC)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const CC = Qz(),
          FC = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: CC ? Math.round(CC.responseStart) : null,
          first_contentful_paint_ms: FC ? Math.round(FC.startTime) : null,
          dom_content_loaded_ms: null !== CC && void 0 !== CC && CC.domContentLoadedEventEnd ? Math.round(CC.domContentLoadedEventEnd) : null,
          transfer_kb: CC ? Math.round(CC.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const zC = () => {
          var CC, FC;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (CC = null === (FC = Qz()) || void 0 === FC ? void 0 : FC.loadEventStart) && void 0 !== CC ? CC : performance.now())
          })
        };
        "complete" === document.readyState ? zC() : window.addEventListener("load", zC, {
          once: !0
        })
      }
    }

    function uz(CC, FC) {
      const zC = {};
      for (const IC of Object.keys(FC)) CC[IC] !== FC[IC] && (zC[IC] = FC[IC]);
      return zC
    }
    class qz {
      constructor(CC, FC) {
        this.replay = CC, this.quitContext = FC, this.settings = XF.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        lF.k.subscribe("purchaseStarted", (CC => {
          let {
            product: FC
          } = CC;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: FC
          })
        })), lF.k.subscribe("purchaseEnded", (CC => {
          let {
            outcome: FC
          } = CC;
          this.replay.capture("purchase_ended", {
            outcome: FC
          })
        })), lF.k.subscribe("adRequested", (CC => {
          let {
            adKind: FC,
            provider: zC
          } = CC;
          this.adRequest = {
            adKind: FC,
            provider: zC,
            atMs: performance.now()
          }
        })), lF.k.subscribe("appManagerUpdated|soundOnFromAd", (CC => {
          CC && null !== this.playingAd ? this.onAdFinished() : CC || null !== this.playingAd || this.onAdStarted()
        })), lF.k.subscribe("appManagerUpdated|clientEscMenuOptions", (CC => {
          XF.b.isApplyingDefaults ? this.settings = CC : this.onSettingsChanged(CC)
        }))
      }
      onAdStarted() {
        var CC, FC;
        const zC = performance.now(),
          IC = null !== this.adRequest && zC - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (CC = null === IC || void 0 === IC ? void 0 : IC.adKind) && void 0 !== CC ? CC : "unknown",
          provider: null !== (FC = null === IC || void 0 === IC ? void 0 : IC.provider) && void 0 !== FC ? FC : null,
          startedAtMs: zC
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, zC))
      }
      onAdFinished() {
        const CC = performance.now(),
          FC = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(CC), this.replay.capture("ad_finished", {
          ...this.adProperties(FC, CC),
          ad_ms: Math.round(CC - FC.startedAtMs)
        })
      }
      adProperties(CC, FC) {
        return {
          ad_kind: CC.ad_kind,
          provider: CC.provider,
          minutes_since_page_load: Math.floor(FC / 6e4),
          in_game: "inGame" === XF.b.get("gameState")
        }
      }
      onSettingsChanged(CC) {
        Object.assign(this.pendingSettings, uz(this.settings, CC)), this.settings = CC, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function dz(CC) {
      switch ((0, qF.o)(CC)) {
        case dF.c.DISCORD_GUILD:
          return "discord_guild";
        case dF.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, qF.A)(CC) ? "public" : "private"
      }
    }
    class hz {
      constructor(CC) {
        this.replay = CC, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Dz(CC), this.leaves = new Pz({
          capture: (FC, zC, IC) => {
            void 0 === IC ? CC.capture(FC, zC) : CC.captureAt(FC, zC, IC)
          },
          captureOnExit: (FC, zC, IC) => {
            CC.captureOnExit(FC, zC, IC)
          },
          onGameQuit: CC => {
            let {
              reasons: FC,
              properties: zC
            } = CC;
            const IC = zC.game_name_with_variation;
            lF.k.sp("sessionReplayGameQuit", {
              reasons: FC,
              gameName: "string" === typeof IC ? IC : null
            })
          },
          isMenuOpen: YF.q,
          isJoinAbandoned: KF.g,
          now: () => performance.now()
        }), this.joinLoad = new Rz(CC, this.leaves.quitContext), this.flows = Mz(CC, this.leaves.quitContext), this.health = new Fz(CC, this.leaves.quitContext, this.flows)
      }
      start() {
        const CC = (0, rF.b)(),
          FC = new Vz(this.replay);
        null !== CC && FC.start(CC), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const zC = XF.b.get("gameState");
        "inGame" === zC ? this.joinConnectedGame() : "loadingScreen" !== zC && "findingLobby" !== zC || this.leaves.joinStarted(), this.subscribeToGameFlow(), new qz(this.replay, this.leaves.quitContext).start(), new xz(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, sF.pb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.FW()
        }), 1e3), window.addEventListener("pagehide", (() => {
          FC.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (CC => {
          CC.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const CC = CC => {
          var FC, zC;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(CC.timeStamp), this.flows.input();
          const IC = null !== (FC = null === (zC = this.flows.stay) || void 0 === zC ? void 0 : zC.playableAtMs) && void 0 !== FC ? FC : null;
          this.pageEvents.firstInGameInputSent || null === IC || this.pageEvents.onFirstInGameInput(CC.type, IC)
        };
        for (const FC of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(FC, CC, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        lF.k.subscribe("joinedGame", (CC => {
          let {
            gameNameWithVariation: FC,
            lobbyName: zC
          } = CC;
          (0, KF.g)() || this.onJoinedGame(FC, zC)
        })), lF.k.subscribe("leaveGame", (() => {
          var CC, FC;
          const zC = null !== (CC = null === (FC = this.flows.stay) || void 0 === FC ? void 0 : FC.name) && void 0 !== CC ? CC : null;
          this.onLeftGame(), this.leaves.gameLeft(zC)
        })), lF.k.subscribe("replayViewer|replayLoaded", (() => {
          const CC = this.flows.stay;
          null !== CC && (this.onLeftGame(), this.leaves.gameReplayOpened(CC.name))
        })), lF.k.subscribe("matchmakeAndPlayStepCompleted", (CC => {
          let {
            step: FC
          } = CC;
          this.joinLoad.stepCompleted(FC)
        })), lF.k.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), lF.k.subscribe("joinFailed", (CC => {
          let {
            step: FC,
            severity: zC
          } = CC;
          this.leaves.joinFailed({
            step: FC,
            severity: zC,
            game_name_with_variation: (0, eF.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), lF.k.subscribe("kickedForAfk", (() => {
          var CC, FC;
          this.leaves.kickedForAfk(null !== (CC = null === (FC = this.flows.stay) || void 0 === FC ? void 0 : FC.name) && void 0 !== CC ? CC : null)
        })), lF.k.subscribe("unwantedLeftGame", (CC => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: CC.reason,
            can_reconnect: CC.canReconnect,
            automatically_reconnect: CC.automaticallyReconnect,
            requires_refresh: CC.requiresRefresh
          })
        })), lF.k.subscribe("appManagerUpdated|gameState", (CC => {
          "loadingScreen" === CC ? this.leaves.joinStarted() : "findingLobby" === CC ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: XF.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === CC ? this.onPlayable() : "landingPage" === CC && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), lF.k.subscribe("appManagerUpdated|gameEntrySource", (CC => {
          "autoReconnect" !== CC && "manualReconnect" !== CC || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === CC
          })
        })), lF.k.subscribe("sessionReplayPlayerKill", (CC => {
          let {
            killstreak: FC
          } = CC;
          this.replay.capture("player_kill", {
            killstreak: FC
          })
        }))
      }
      onPlayable() {
        (0, KF.g)() || (0, eF.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, eF.e)()) return;
        const {
          gameNameWithVariation: CC,
          lobbyName: FC
        } = (0, eF.b)();
        null !== CC && null !== FC ? this.onJoinedGame(CC, FC) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(CC, FC) {
        this.replay.takeFullSnapshot();
        const zC = (0, qF.A)(FC),
          IC = XF.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, CC, "autoReconnect" === IC || "manualReconnect" === IC), "inGame" === XF.b.get("gameState") && this.flows.gamePlayable();
        const wC = jF.clientSidePartyStateManager.getPartyInformation(),
          cC = {
            game_name: (0, hF.Ab)(CC),
            game_name_with_variation: CC,
            game_number: this.gamesJoined,
            game_analytics_id: (0, TF.c)(CC, zC),
            is_custom_game: (0, BF.k)(CC),
            lobby_type: dz(FC),
            in_party: null !== wC,
            party_size: null === wC ? 0 : wC.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(CC, cC), this.replay.capture("game_joined", {
          ...cC,
          entry_source: IC
        }), this.replay.capture("$screen", {
          $screen_name: cC.is_custom_game ? `custom: ${cC.game_analytics_id}` : cC.game_name
        }), this.subscribeToDeaths(CC)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const CC = this.flows.stay;
        null !== CC && (this.replay.capture("game_left", {
          game_name_with_variation: CC.name,
          duration_ms: Date.now() - CC.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(CC) {
        this.unsubscribeDeaths();
        let FC = !0;
        this.unsubscribeDeaths = mF.gameBridge.subscribe("localPlayerAliveSet", (zC => {
          const wC = FC && !zC;
          if (FC = zC, wC) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [FC, zC, wC] = mF.gameBridge.lookup("localPos", null), cC = {
              x: Math.round(FC),
              y: Math.round(zC),
              z: Math.round(wC)
            }, gC = this.flows.stay, yC = null === gC ? {} : {
              death_number: ++gC.deaths,
              seconds_since_join: Math.round((Date.now() - gC.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...cC,
              game_name_with_variation: CC,
              ...yC
            }), this.replay.addReplayMarker(IC.q.death, cC)
          }
        }))
      }
      FW() {
        this.health.attachToRender();
        const CC = performance.now(),
          FC = CC - this.lastTickMs,
          zC = FC <= 5e3,
          wC = this.flows.stay;
        if (null !== wC && null !== wC.playableAtMs && !document.hidden && zC && wC.visiblePlayedMs < 6e4 && (wC.visiblePlayedMs += FC, wC.visiblePlayedMs >= 6e4)) {
          const FC = Math.round(CC);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: wC.name,
            ms_since_page_load: FC,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: FC
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.tn();
        const cC = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(cC && zC && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / FC : null);
        const gC = cC ? (0, LF.e)() : null;
        var yC;
        (null !== gC && this.replay.addPingSample(gC), this.framesThisTick = 0, this.lastTickMs = CC, this.ticks++, this.ticks % 2 === 0) && (cC && (this.inputSinceActiveMarker || !0 === (null === (yC = (0, rF.b)()) || void 0 === yC ? void 0 : yC.isHeld())) && this.replay.addReplayMarker(IC.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Tz = zC(43548),
      Bz = zC(1555),
      Xz = zC(1558),
      mz = zC(43555),
      Lz = zC(43639);

    function lz(CC) {
      const FC = {
        ...CC.properties
      };
      return void 0 !== CC.$set && (FC.$set = {
        ...CC.properties.$set,
        ...CC.$set
      }), void 0 !== CC.$set_once && (FC.$set_once = {
        ...CC.$set_once,
        ...CC.properties.$set_once
      }), void 0 !== CC.$unset && (FC.$unset = CC.$unset), {
        uuid: CC.uuid,
        event: CC.event,
        timestampMs: CC.timestamp.getTime(),
        properties: JSON.stringify(FC)
      }
    }

    function ez(CC) {
      return CC.map((CC => {
        let {
          event: FC
        } = CC;
        return FC.uuid
      }))
    }

    function sz(CC) {
      return CC.length + 64
    }
    async function jz() {
      return new Response("{}")
    }

    function Kz(CC, FC, zC, IC) {
      return mz.h.fetch(CC, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: FC,
        signal: (0, Bz.n)(3e4)
      }, zC, void 0, IC)
    }
    class Yz {
      constructor(CC) {
        var FC, zC, IC, wC;
        let cC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = CC, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (FC = cC.url) && void 0 !== FC ? FC : `${Xz.clientSideServerUrls.indexUrl}${Tz.j}`, this.post = null !== (zC = cC.post) && void 0 !== zC ? zC : Kz, this.isHidden = null !== (IC = cC.isHidden) && void 0 !== IC ? IC : () => "hidden" === document.visibilityState, this.journal = null !== (wC = cC.journal) && void 0 !== wC ? wC : null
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
      add(CC) {
        var FC;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const zC = lz(CC),
          IC = (0, mz.j)(JSON.stringify(zC));
        zC.properties.length > Tz.h || zC.event.length > Tz.d || sz(this.uploadToken) + IC > Tz.b ? console.warn(`Session replay timeline event ${zC.event.slice(0,Tz.d)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: zC,
          bytes: IC,
          attempts: 0
        }), null === (FC = this.journal) || void 0 === FC || FC.timelineQueued(zC), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((CC, FC) => CC.event.timestampMs - FC.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const CC = this.takeBatch();
          this.refusedTokens.has(CC.uploadToken) ? this.settle(CC, CC.events) : this.send(CC, this.unloading || this.isHidden())
        }
      }
      settle(CC, FC) {
        var zC;
        CC.journalled && FC.length > 0 && (null === (zC = this.journal) || void 0 === zC || zC.timelineSettled(ez(FC)))
      }
      rejournal(CC, FC) {
        if (!CC.journalled) {
          CC.journalled = !0;
          for (const {
              event: CC
            }
            of FC) {
            var zC;
            null === (zC = this.journal) || void 0 === zC || zC.timelineQueued(CC)
          }
        }
      }
      trimToCap() {
        var CC;
        let FC = this.retries.length + this.queue.length - 1e3;
        if (FC <= 0) return void(this.overflowWarned = !1);
        const zC = Math.min(FC, this.retries.length),
          IC = this.retries.splice(0, zC);
        FC -= zC, IC.push(...this.queue.splice(0, FC)), null === (CC = this.journal) || void 0 === CC || CC.timelineSettled(ez(IC)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const CC = this.queue.shift(),
          FC = [CC];
        let zC = sz(CC.uploadToken) + CC.bytes;
        for (; this.queue.length > 0 && FC.length < Tz.c && this.queue[0].uploadToken === CC.uploadToken && zC + this.queue[0].bytes <= 32768;) {
          const CC = this.queue.shift();
          FC.push(CC), zC += CC.bytes
        }
        return {
          uploadToken: CC.uploadToken,
          events: FC,
          journalled: !0
        }
      }
      async send(CC, FC) {
        const zC = await this.sendOnce(CC, FC ? FC => {
          FC ? (this.settle(CC, CC.events), CC.journalled = !1) : this.rejournal(CC, CC.events)
        } : void 0);
        if ("refused" === zC && this.refusedTokens.add(CC.uploadToken), "retryLater" !== zC) return void this.settle(CC, CC.events);
        const IC = [],
          wC = [];
        for (const cC of CC.events)(++cC.attempts < 3 ? IC : wC).push(cC);
        wC.length > 0 && (this.settle(CC, wC), console.error(`Session replay timeline: dropped ${wC.length} events after 3 attempts.`)), this.rejournal(CC, IC), this.retries.push(...IC), this.trimToCap()
      }
      async sendOnce(CC, FC) {
        const zC = {
            uploadToken: CC.uploadToken,
            sentAtMs: Date.now(),
            events: CC.events.map((CC => CC.event))
          },
          IC = JSON.stringify(zC);
        let wC, cC;
        try {
          wC = await this.post(this.url, IC, (0, mz.j)(IC), FC), cC = await (0, Lz.h)(wC)
        } catch (gC) {
          return console.warn("Session replay timeline upload failed.", gC), "retryLater"
        }
        return "dropped" === cC.outcome ? console.error(`Session replay timeline upload failed with ${wC.status}; dropped ${CC.events.length} events.`) : "refused" === cC.outcome && console.warn(`Session replay timeline refused: ${cC.reason}; dropping this recording's events.`), cC.outcome
      }
    }
    var rz = zC(43530),
      Az = zC(8089),
      oz = zC(1707);
    class CI {
      constructor(CC) {
        var FC;
        this.tags = new uF, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new gC(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: zC
        } = CC;
        this.onDomBatch = CC.onDomBatch;
        const yC = null !== CC.onDomBatch;
        yC && this.patchRecorder(), this.timeline = new Yz(zC.uploadToken, CC.dryRun ? {
          post: jz
        } : {
          journal: CC.timelineJournal
        }), this.timeline.start(), LC(CC.posthog.projectApiKey), wC.g.init(CC.posthog.projectApiKey, jC({
          apiHost: CC.posthog.apiHost,
          recordingId: zC.recordingId,
          recordDom: yC,
          ownOrigins: [window.location.origin, new URL(Xz.clientSideServerUrls.s3Url, window.location.href).origin],
          anonymised: zC.anonymised,
          showsChat: (0, IC.D)(zC),
          showsInputs: (0, IC.H)(zC),
          allowAutomatedBrowsers: (0, Az.e)((0, Az.k)(), !1),
          onTimelineEvent: CC => {
            this.timeline.add(CC), "$pageview" === CC.event && CC.properties.$current_url && this.addReplayMarker("$pageview", {
              href: CC.properties.$current_url
            })
          },
          onDomBatch: CC => {
            this.takeDomBatch(CC)
          }
        })), yC && wC.g.startSessionRecording({
          sampling: !0
        }), this.expectedSessionId = zC.recordingId, wC.g.onSessionId((CC => {
          CC !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${CC} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
        })), RF(CC, yC), new UF(this).start(), xF(zC.anonymised), this.fpsMonitor = new cC.e({
          onEpisodeStarted: CC => {
            this.capture("low_fps_started", {
              avg_fps: Math.round(CC)
            }), lF.k.sp("sessionReplayLowFps", {
              low: !0
            })
          },
          onEpisodeEnded: CC => {
            this.capture("low_fps_episode", {
              duration_ms: CC.durationMs,
              min_fps: CC.minFps,
              avg_fps: CC.avgFps
            }), lF.k.sp("sessionReplayLowFps", {
              low: !1
            })
          }
        }), this.errorLogLink = new QF({
          dashboardHost: null !== (FC = CC.posthog.dashboardHost) && void 0 !== FC ? FC : CC.posthog.apiHost,
          recordingId: zC.recordingId,
          getSessionId: () => wC.g.get_session_id(),
          domRecorded: yC,
          captureError: (CC, FC) => {
            this.captureClientError("logged", CC, FC)
          }
        }), (0, oz.annotateLoggedErrors)(((CC, FC) => this.errorLogLink.annotate(CC, FC))), new hz(this).start()
      }
      capture(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        wC.g.capture(CC, FC)
      }
      captureAt(CC, FC, zC) {
        wC.g.capture(CC, FC, {
          timestamp: new Date(zC)
        })
      }
      captureOnExit(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        wC.g.capture(CC, FC, {
          timestamp: new Date(zC)
        })
      }
      captureClientError(CC, FC, zC) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: CC,
          message: UC(FC).slice(0, 300),
          source: null,
          error_name: null,
          ...zC
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const CC = performance.now() + 1500,
          FC = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= CC) && clearInterval(FC)
          }), 100)
      }
      setVideoStatus(CC, FC) {
        wC.g.register({
          replay_video_status: CC
        });
        const zC = "stopped_cellular" === CC ? "cellular" : "stopped_error" === CC ? "error" : null;
        null !== zC ? (this.capture("replay_video_stopped", {
          reason: zC,
          detail: null === FC ? null : UC(FC).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: zC
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(CC, FC) {
        this.heldMarkers.add(IC.q.videoPaused, {
          paused: CC,
          grabMs: Math.round(10 * FC) / 10
        })
      }
      stopDomRecording() {
        wC.g.stopSessionRecording(), wC.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), wC.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(CC) {
        null !== this.onDomBatch ? this.onDomBatch(CC) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var CC;
        return !(null === (CC = wC.g.sessionRecording) || void 0 === CC || !CC.started) && (KC().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, YC(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const CC = KC().rrweb.record,
          FC = CC.takeFullSnapshot;
        CC.takeFullSnapshot = CC => {
          FC(CC), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(IC.q.clock, {
          epochMs: (0, rz.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(CC, FC) {
        this.clockMarked && CC % FC !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(CC) {
        var FC, zC;
        let IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || wC.g.sessionRecordingStarted()) && null !== (FC = null === (zC = wC.g.sessionRecording) || void 0 === zC ? void 0 : zC.tryAddCustomEvent(CC, IC)) && void 0 !== FC && FC
      }
      gameJoined(CC, FC) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(FC), wC.g.register(FC), this.firstGameJoined || (this.firstGameJoined = !0, wC.g.setPersonProperties(void 0, {
          first_game_ever: FC.game_name,
          first_game_ever_with_variation: FC.game_name_with_variation,
          first_game_ever_analytics_id: FC.game_analytics_id
        })), this.tags.gameJoined(CC, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(CC) {
        this.tags.setFlag(CC) && this.updateTags()
      }
      addHitch(CC) {
        this.tags.addHitch(CC) && this.updateTags()
      }
      setSessionProperties(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        wC.g.register(CC), FC && wC.g.setPersonProperties(CC)
      }
      addPingSample(CC) {
        this.tags.addPingSample(CC) && this.updateTags()
      }
      addFpsSample(CC) {
        this.fpsMonitor.addSample(CC, Date.now());
        const FC = this.fpsMonitor.getTags();
        null !== FC && (this.tags.setFpsTags(FC), this.updateTags())
      }
      addUnboundKeyPresses(CC) {
        this.tags.addUnboundKeyPresses(CC), this.updateTags()
      }
      setPointerDevice(CC) {
        this.tags.setPointerDevice(CC) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const CC = this.tags.toProperties(),
          FC = JSON.stringify(CC);
        FC !== this.lastTagsJson && (this.lastTagsJson = FC, wC.g.register(CC), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, wC.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const CC of this.gameContextKeys) wC.g.unregister(CC);
        this.gameContextKeys = []
      }
    }
  },
  43530: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    const IC = 20;
    let wC = Date.now() - performance.now();

    function cC() {
      const CC = performance.now(),
        FC = Date.now();
      return Math.abs(FC - (CC + wC)) > IC && (wC = FC - CC), CC + wC
    }
  },
  43555: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      h: () => gC,
      j: () => cC
    });
    var IC = zC(2295);
    const wC = 32768;

    function cC(CC) {
      return (new TextEncoder).encode(CC).byteLength
    }
    const gC = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(CC, FC, zC, wC, cC) {
        if (this.inFlightBytes + zC > 49152) return await fetch(CC, FC);
        this.inFlightBytes += zC, this.countLabel(wC, 1), null === cC || void 0 === cC || cC(!0);
        const gC = () => {
          this.inFlightBytes -= zC, this.countLabel(wC, -1)
        };
        let yC;
        try {
          yC = await fetch(CC, {
            ...FC,
            keepalive: !0
          })
        } catch (GC) {
          var kC;
          if (gC(), null !== (kC = FC.signal) && void 0 !== kC && kC.aborted || (0, IC.c)()) throw GC;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", GC), null === cC || void 0 === cC || cC(!1), await fetch(CC, FC)
        }
        return gC(), yC
      }
      isInFlight(CC) {
        var FC;
        return (null !== (FC = this.inFlightLabels.get(CC)) && void 0 !== FC ? FC : 0) > 0
      }
      sendBeacon(CC, FC) {
        const zC = cC(FC);
        return !(this.inFlightBytes + zC > 57344) && this.beaconSent(navigator.sendBeacon(CC, new Blob([FC], {
          type: "text/plain"
        })), zC)
      }
      sendUploadBeacon(CC, FC, zC) {
        return !(this.inFlightBytes + zC > 40960) && this.beaconSent(navigator.sendBeacon(CC, FC), zC)
      }
      countLabel(CC, FC) {
        var zC;
        void 0 !== CC && this.inFlightLabels.set(CC, (null !== (zC = this.inFlightLabels.get(CC)) && void 0 !== zC ? zC : 0) + FC)
      }
      beaconSent(CC, FC) {
        return CC && (this.inFlightBytes += FC, setTimeout((() => {
          this.inFlightBytes -= FC
        }), 1e4)), CC
      }
    }
  },
  43639: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      h: () => yC,
      j: () => gC
    });
    var IC = zC(43555),
      wC = zC(1555);
    const cC = 3e4;

    function gC(CC, FC, zC, wC) {
      const cC = (0, IC.j)(JSON.stringify({
          uploadToken: CC,
          sentAtMs: wC,
          events: []
        })),
        gC = [];
      let yC = [],
        kC = cC;
      for (const GC of FC) {
        const FC = (0, IC.j)(JSON.stringify(GC)) + 1;
        yC.length > 0 && (yC.length >= zC.maxEvents || kC + FC > zC.maxBodyBytes) && (gC.push({
          uploadToken: CC,
          sentAtMs: wC,
          events: yC
        }), yC = [], kC = cC), yC.push(GC), kC += FC
      }
      return yC.length > 0 && gC.push({
        uploadToken: CC,
        sentAtMs: wC,
        events: yC
      }), gC
    }
    async function yC(CC) {
      if (!CC.ok) return {
        outcome: 408 === CC.status || 429 === CC.status || CC.status >= 500 ? "retryLater" : "dropped"
      };
      const FC = await CC.json();
      return "rejected" in FC ? {
        outcome: FC.retryable ? "retryLater" : "refused",
        reason: FC.reason
      } : {
        outcome: "sent"
      }
    }
    async function kC(CC, FC, zC) {
      const IC = (0, wC.n)(cC);
      try {
        const cC = await fetch(CC, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(FC),
            signal: void 0 === zC ? IC : (0, wC.g)([IC, zC])
          }),
          {
            outcome: gC,
            reason: kC
          } = await yC(cC);
        return "refused" === gC || "dropped" === gC ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==kC&&void 0!==kC?kC:cC.status}`), gC) : "sent" === gC ? "uploaded" : "retryLater"
      } catch (gC) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", gC), "retryLater"
      }
    }
  },
  14495: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    let IC = null;

    function wC() {
      return IC ??= (async () => {
        try {
          const CC = navigator.userAgentData;
          return void 0 === CC ? "none (the browser has none)" : await CC.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (CC) {
          return `failed (${String(CC)})`
        }
      })(), IC
    }
  },
  43548: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => cC,
      d: () => gC,
      h: () => yC,
      j: () => IC
    });
    const IC = "/index/replay/timeline",
      wC = 102400,
      cC = 100,
      gC = 64,
      yC = 32768
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);