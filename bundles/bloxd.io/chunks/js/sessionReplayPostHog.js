export const id = 72;
export const ids = [72];
export const modules = {
  14290: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      d: () => uD,
      e: () => vD,
      f: () => TD,
      h: () => nD
    });
    var cD = aD(1053);
    const mD = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      kD = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function TD(DD) {
      if ("ios" === DD.os) return function(DD) {
        if (null !== DD.appIosVersion) return {
          version: DD.appIosVersion,
          source: "ios_app"
        };
        const ED = (0, cD.e)(DD.userAgent);
        if (null !== ED) return {
          version: ED,
          source: "in_app_browser"
        };
        const {
          browser: aD,
          os: mD
        } = DD.agent;
        if ("Safari" === aD.name && aD.version) return {
          version: aD.version,
          source: "safari"
        };
        const kD = mD.version;
        if ("iOS" !== mD.name || !kD) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [TD, vD = 0] = kD.split(".").map(Number);
        return TD < 18 || 18 === TD && vD < 6 ? {
          version: kD,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${kD}, frozen from iOS 26`
        }
      }(DD);
      const ED = DD.hintsPlatformVersion;
      if (ED) return {
        version: ED,
        source: "client_hints"
      };
      const aD = DD.agent.os.version;
      return aD ? {
        version: aD,
        source: mD.has(aD) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function vD(DD) {
      const ED = TD(DD);
      if ("none" === ED.source) return ED.why ? `? (${ED.why})` : "?";
      const aD = "client_hints" === ED.source && "windows" === DD.os ? `${nD(ED.version)}, ` : "";
      return `${ED.version} (${aD}${kD[ED.source]})`
    }

    function nD(DD) {
      const ED = parseInt(DD, 10);
      return ED >= 13 ? "Windows 11" : ED >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function sD(DD) {
      var ED;
      return (null !== (ED = DD.fullVersionList) && void 0 !== ED ? ED : []).filter((DD => {
        let {
          brand: ED
        } = DD;
        return !/not.a.brand/i.test(ED)
      }))
    }

    function ID(DD) {
      var ED;
      const aD = sD(DD),
        cD = null !== (ED = aD.find((DD => {
          let {
            brand: ED
          } = DD;
          return "Chromium" !== ED
        }))) && void 0 !== ED ? ED : aD[0];
      return null !== cD && void 0 !== cD ? cD : null
    }

    function uD(DD) {
      const ED = sD(DD).map((DD => {
        let {
          brand: ED,
          version: aD
        } = DD;
        return `${ED} ${aD}`
      }));
      return `${DD.platform} ${DD.platformVersion||"?"}, ${ED.join(", ")||"?"}, ${DD.architecture||"?"} ${DD.bitness||"?"}-bit, model ${DD.model||"?"}, mobile ${DD.mobile}`
    }
  },
  43630: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      ReplayPostHog: () => Ra
    });
    var cD = aD(6374),
      mD = aD(43639),
      kD = aD(43623);
    class TD {
      constructor(DD) {
        this.replay = DD, this.unsent = []
      }
      add(DD, ED) {
        this.unsent.push({
          tag: DD,
          payload: ED
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const vD = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      nD = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      sD = "redacted",
      ID = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      uD = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      yD = /\/play\//i,
      SD = /lobby|party/i;

    function CD(DD) {
      try {
        return decodeURIComponent(DD)
      } catch {
        return null
      }
    }

    function FD(DD) {
      const ED = DD.includes("%") ? CD(DD) : null;
      if (null === ED || ED === DD) return DD;
      let aD = jD(`?${ED}`).slice(1);
      return aD === ED && (aD = FD(ED)), aD === ED ? DD : encodeURIComponent(aD)
    }

    function jD(DD) {
      return DD.includes("=") || yD.test(DD) ? DD.replace(ID, ((DD, ED, aD, cD) => {
        var mD;
        const kD = (null !== (mD = CD(aD)) && void 0 !== mD ? mD : aD).toLowerCase();
        if (vD.has(kD)) return `${ED}${aD}=${sD}`;
        if (nD.has(kD) && "" !== cD) return `${ED}${aD}=<masked>`;
        const TD = FD(cD);
        return TD === cD ? DD : `${ED}${aD}=${TD}`
      })).replace(uD, `$1${sD}`) : DD
    }
    const VD = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function eD(DD, ED) {
      return VD.has(DD.toLowerCase()) ? jD(ED) : ED
    }

    function bD(DD) {
      return SD.test(DD) ? sD : jD(DD)
    }

    function WD(DD) {
      if (DD)
        for (const [ED, aD] of Object.entries(DD)) "string" === typeof aD && (DD[ED] = jD(aD))
    }

    function wD(DD) {
      var ED;
      Array.isArray(DD.payload) && (DD.payload = (ED = DD.payload).some((DD => "string" === typeof DD && SD.test(DD))) ? [JSON.stringify(sD)] : ED.map((DD => "string" === typeof DD ? jD(DD) : DD))), Array.isArray(DD.trace) && (DD.trace = DD.trace.map((DD => "string" === typeof DD ? jD(DD) : DD)))
    }

    function MD(DD) {
      if (null === DD) return null;
      const ED = DD.properties.$snapshot_data;
      return WD(DD.properties), WD(DD.properties.$set), WD(DD.properties.$set_once), WD(DD.$set), WD(DD.$set_once),
        function(DD) {
          if (Array.isArray(DD))
            for (const ED of DD) {
              const DD = null === ED || void 0 === ED ? void 0 : ED.data;
              if (!DD || "object" !== typeof DD) continue;
              "string" === typeof DD.href && (DD.href = jD(DD.href));
              const aD = DD.payload;
              aD && "object" === typeof aD && (ED.type === cD.c.Plugin && "string" === typeof DD.plugin && DD.plugin.includes("console") ? wD(aD) : WD(aD))
            }
        }(ED), DD
    }
    const AD = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      PD = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ND = new Set(["data-pad-key", "data-pad-repeat"]),
      GD = new Set(["href", "src", "srcset", "xlink:href"]),
      tD = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      KD = "img, picture, video";

    function HD(DD, ED, aD) {
      const cD = DD.toLowerCase();
      return "style" === cD ? ED.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : GD.has(cD) && "A" !== aD.tagName ? eD(DD, ED) : AD.has(cD) || PD.has(cD) || cD.startsWith("data-pad-") && !ND.has(cD) ? ED : ED.replace(/\S/g, "*")
    }

    function QD(DD) {
      if (!/^(https?:\/\/|\/)/i.test(DD)) return DD;
      let ED;
      try {
        ED = new URL(DD, "https://bloxd.invalid")
      } catch {
        return DD
      }
      const [aD = "", ...cD] = ED.pathname.split("/").slice(1), mD = `/${aD}${cD.some((DD=>""!==DD))?"/*":""}`;
      return DD.startsWith("/") ? mD : `${ED.origin}${mD}`
    }

    function rD(DD) {
      if (DD)
        for (const [ED, aD] of Object.entries(DD)) tD.has(ED) ? delete DD[ED] : "string" === typeof aD && (DD[ED] = QD(aD))
    }

    function qD(DD) {
      ! function(DD) {
        if (Array.isArray(DD))
          for (const ED of DD) {
            const DD = null === ED || void 0 === ED ? void 0 : ED.data;
            DD && "object" === typeof DD && ("string" === typeof DD.href && (DD.href = QD(DD.href)), DD.payload && "object" === typeof DD.payload && rD(DD.payload))
          }
      }(DD.properties.$snapshot_data), rD(DD.properties), "$screen" === DD.event && String(DD.properties.$screen_name).startsWith("custom: ") && (DD.properties.$screen_name = `custom: ${String(DD.properties.game_analytics_id)}`), rD(DD.properties.$set), rD(DD.properties.$set_once), rD(DD.$set), rD(DD.$set_once)
    }
    const BD = cD.i.map((DD => `.${DD}`)).join(", "),
      JD = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      RD = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      XD = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", BD, JD].join(", ");

    function oD(DD, ED) {
      try {
        if (ED && null === ED.closest(XD)) return DD
      } catch {}
      return "*".repeat(DD.length)
    }

    function LD(DD, ED, aD) {
      if (RD.has(DD.toLowerCase())) try {
        if (!aD || null !== aD.closest(JD)) return "*".repeat(ED.length)
      } catch {
        return "*".repeat(ED.length)
      }
      return eD(DD, ED)
    }
    const xD = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function iD(DD, ED) {
      return null !== ED && void 0 !== ED && ED.closest(BD) && !ED.closest(JD) ? DD : DD.replace(/\S/g, "*")
    }

    function zD(DD) {
      const ED = function(DD) {
        return DD.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...xD, KD].join(", "),
            maskTextSelector: "*",
            maskTextFn: DD.showsChat ? iD : null,
            maskAttributeFn: HD,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...xD, (ED = DD.ownOrigins, `img[src^="http"]${ED.map((DD=>`:not([src^="${DD}/"])`)).join("")}`)].join(", "),
            maskTextSelector: DD.showsChat ? JD : `${JD}, ${BD}`,
            maskAttributeFn: LD,
            maskInputFn: DD.showsInputs ? oD : null
          }
        };
        var ED
      }(DD);
      return {
        api_host: DD.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: DD.recordingId,
          isIdentifiedID: !1,
          sessionID: DD.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...nD],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: DD.allowAutomatedBrowsers,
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
        enable_recording_console_log: ED.enable_recording_console_log,
        before_send: ED => {
          const aD = MD(ED);
          return null === aD || (DD.anonymised && qD(aD), "$snapshot" === aD.event ? function(DD, ED) {
            const {
              $snapshot_data: aD,
              $window_id: cD
            } = DD.properties;
            try {
              ED({
                windowId: cD,
                events: aD
              })
            } catch (mD) {
              console.error("Session replay couldn't take a page recording batch.", mD)
            }
          }(aD, DD.onDomBatch) : DD.onTimelineEvent(aD)), null
        },
        disable_session_recording: !DD.recordDom,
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
          ...ED.session_recording
        }
      }
    }

    function fD() {
      return window.__PosthogExtensions__
    }
    var lD = aD(6455),
      hD = aD(7570),
      YD = aD(7581),
      UD = aD(918),
      pD = aD(925),
      gD = aD(6435),
      ZD = aD(2388),
      OD = aD(14290),
      dD = aD(14287),
      DE = aD(104),
      EE = aD(938),
      aE = aD(1062),
      cE = aD(944),
      mE = aD(7599);
    const kE = /^\d{1,10}$/,
      TE = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function vE(DD) {
      return Object.fromEntries(DD.filter((DD => null !== DD[1] && "" !== DD[1])))
    }

    function nE() {
      var DD;
      const ED = (0, EE.d)();
      return vE([
        ["device_pixel_ratio", Math.round(100 * (0, cE.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (DD = ["rec2020", "p3"].find((DD => matchMedia(`(color-gamut: ${DD})`).matches))) && void 0 !== DD ? DD : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, DE.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === ED ? null : ED]
      ])
    }

    function sE() {
      const DD = (0, DE.getGpuVendor)();
      return vE([
        ["gpu_vendor", DD],
        ["gpu_family", (0, pD.t)()],
        ["gpu_class", (0, UD.r)(DD)],
        ["gpu_model", (0, pD.w)()]
      ])
    }

    function IE(DD) {
      return void 0 !== DD && TE.test(DD) ? DD : null
    }
    class uE {
      constructor(DD) {
        this.replay = DD, this.refreshHz = null
      }
      start() {
        Promise.all([(0, dD.e)(), (0, mE.v)()]).then((DD => {
          let [ED] = DD;
          this.tag(function(DD) {
            var ED, aD;
            const cD = (0, DE.getOperatingSystem)(),
              mD = IE(null === DD || void 0 === DD ? void 0 : DD.platformVersion),
              kD = null === DD ? null : (0, OD.c)(DD),
              TD = IE(null === kD || void 0 === kD ? void 0 : kD.version),
              vD = (0, OD.f)({
                os: cD,
                userAgent: navigator.userAgent,
                agent: (0, DE.getUserAgentDetails)(),
                appIosVersion: aE.o,
                hintsPlatformVersion: null !== mD && void 0 !== mD ? mD : void 0
              }),
              nD = "none" === vD.source || "frozen_user_agent" === vD.source ? null : vD;
            return vE([
              ["android_model", (0, mE.f)()],
              ["cpu_architecture", (0, mE.n)()],
              ["os_bitness", "32" === (null === DD || void 0 === DD ? void 0 : DD.bitness) || "64" === (null === DD || void 0 === DD ? void 0 : DD.bitness) ? DD.bitness : null],
              ["browser_full_version", null !== kD && null !== TD ? `${kD.brand.slice(0,40)} ${TD}` : null],
              ["real_os_version", null !== (ED = null === nD || void 0 === nD ? void 0 : nD.version) && void 0 !== ED ? ED : null],
              ["real_os_version_source", null !== (aD = null === nD || void 0 === nD ? void 0 : nD.source) && void 0 !== aD ? aD : null],
              ["windows_release", "windows" === cD && null !== mD ? (0, OD.h)(mD) : null]
            ])
          }("string" === typeof ED ? null : ED))
        })), ZD.appBridge.ready.then((() => {
          this.tag(function() {
            var DD, ED;
            const aD = null !== (DD = null === (ED = ZD.appBridge.appHello) || void 0 === ED ? void 0 : ED.build) && void 0 !== DD ? DD : "";
            return vE([
              ["app_version", (0, hD.d)()],
              ["app_build", kE.test(aD) ? aD : null]
            ])
          }())
        })), (0, gD.k)((DD => {
          this.onAnalyticsUpdate(DD)
        }))
      }
      onAnalyticsUpdate(DD) {
        const ED = (0, lD.h)(DD, "vs");
        if (void 0 === ED) return;
        const aD = Math.round(ED);
        aD !== this.refreshHz && (this.refreshHz = aD, this.tag(vE([
          ["refresh_hz", aD],
          ["refresh_hz_band", (0, YD.g)(aD)]
        ])))
      }
      tag(DD) {
        Object.keys(DD).length > 0 && this.replay.setSessionProperties(DD)
      }
    }
    var yE = aD(436),
      SE = aD(806);

    function CE() {
      var DD;
      const ED = navigator,
        aD = new Date;
      return {
        local_hour: aD.getHours(),
        local_weekday: aD.getDay(),
        ...ED.hardwareConcurrency ? {
          cpu_cores: ED.hardwareConcurrency
        } : {},
        ...ED.deviceMemory ? {
          device_memory_gb: ED.deviceMemory
        } : {},
        ...null !== (DD = ED.connection) && void 0 !== DD && DD.effectiveType ? {
          network_type: ED.connection.effectiveType
        } : {},
        ...nE()
      }
    }

    function FE(DD) {
      var ED;
      const aD = DD.tags;
      return {
        panel_entry_reason: null !== (ED = aD.recording_reason) && void 0 !== ED ? ED : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === aD.sample_rate ? {} : {
          panel_entry_sample_rate: aD.sample_rate
        }
      }
    }

    function jE(DD, ED) {
      return {
        recording_id: DD.recordingId,
        recording_scopes: DD.scopes.join(","),
        dom_recorded: ED
      }
    }

    function VE(DD, ED) {
      const aD = {};
      for (const [cD, mD] of Object.entries(ED)) aD[`${DD}${cD}`] = mD;
      return aD
    }
    var eE = aD(1254),
      bE = aD(7969);
    class WE {
      constructor(DD) {
        this.options = DD, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(DD, ED) {
        this.evictExpired(DD, ED);
        let aD = this.buckets.get(DD);
        var cD, mD;
        (void 0 === aD || ED - aD.startMs >= this.options.windowMs) && (aD = {
          startMs: ED,
          count: 0,
          suppressed: null !== (cD = null === (mD = aD) || void 0 === mD ? void 0 : mD.suppressed) && void 0 !== cD ? cD : 0
        }, this.buckets.set(DD, aD));
        if (aD.count >= this.options.maxPerWindow) return aD.suppressed++, null;
        aD.count++;
        const kD = aD.suppressed;
        return aD.suppressed = 0, kD
      }
      evictExpired(DD, ED) {
        if (!(ED - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = ED;
          for (const [aD, cD] of this.buckets) {
            const mD = (ED - cD.startMs) / this.options.windowMs;
            aD !== DD && mD >= (0 === cD.suppressed ? 1 : 10) && this.buckets.delete(aD)
          }
        }
      }
    }

    function wE(DD, ED, aD) {
      const cD = new URL(DD);
      return cD.pathname = `${cD.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ED)}`, cD.searchParams.set("timestamp", String(Math.round(aD - 5e3))), cD.toString()
    }
    class ME {
      constructor(DD) {
        this.options = DD, this.throttle = new WE({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(DD, ED) {
        const aD = Date.now(),
          cD = this.throttle.allow("logged", aD);
        var mD;
        null !== cD && this.options.captureError(DD.message || DD.name, {
          error_name: DD.name || null,
          error_fingerprint: null !== (mD = ED.fingerprint) && void 0 !== mD ? mD : null,
          suppressed_since_last: cD
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: wE(this.options.dashboardHost, this.options.getSessionId(), aD)
          } : {}
        }
      }
    }

    function AE(DD) {
      return DD < 50 ? "<50" : DD < 100 ? "50-100" : DD < 200 ? "100-200" : DD < 400 ? "200-400" : "400+"
    }
    class PE {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(DD, ED) {
        this.gamesJoined.includes(DD) || this.gamesJoined.push(DD), null === this.firstGame && (this.firstGame = {
          joinedAtMs: ED,
          leftAtMs: null
        })
      }
      gameLeft(DD) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = DD)
      }
      setFlag(DD) {
        return !this.flags.has(DD) && (this.flags.add(DD), !0)
      }
      setFpsTags(DD) {
        this.fpsTags = DD
      }
      addHitch(DD) {
        return !(DD <= this.maxHitchMs) && (this.maxHitchMs = DD, !0)
      }
      addPingSample(DD) {
        const ED = this.pingTags();
        this.pingSumMs += DD, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, DD);
        const aD = this.pingTags();
        return (null === ED || void 0 === ED ? void 0 : ED.ping_avg_bucket) !== (null === aD || void 0 === aD ? void 0 : aD.ping_avg_bucket) || (null === ED || void 0 === ED ? void 0 : ED.ping_max_bucket) !== (null === aD || void 0 === aD ? void 0 : aD.ping_max_bucket)
      }
      addUnboundKeyPresses(DD) {
        for (const [aD, cD] of DD) {
          var ED;
          this.unboundKeyPresses.set(aD, (null !== (ED = this.unboundKeyPresses.get(aD)) && void 0 !== ED ? ED : 0) + cD)
        }
      }
      setPointerDevice(DD) {
        const ED = DD !== this.pointerDevice;
        return this.pointerDevice = DD, ED
      }
      toProperties() {
        var DD;
        let ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (DD = this.gamesJoined[0]) && void 0 !== DD ? DD : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(ED),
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
        let DD = 0,
          ED = "",
          aD = 0;
        for (const [cD, mD] of this.unboundKeyPresses) DD += mD, (mD > aD || mD === aD && cD < ED) && (ED = cD, aD = mD);
        return {
          unbound_key_presses: DD,
          top_unbound_key: ED
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: AE(this.pingSumMs / this.pingSamples),
          ping_max_bucket: AE(this.maxPingMs)
        }
      }
      isQuickQuit(DD) {
        var ED;
        if (null === this.firstGame) return !1;
        const aD = null !== (ED = this.firstGame.leftAtMs) && void 0 !== ED ? ED : DD;
        return null !== aD && aD - this.firstGame.joinedAtMs < cD.v
      }
    }
    var NE = aD(715),
      GE = aD(453),
      tE = aD(148),
      KE = aD(1366),
      HE = aD(144),
      QE = aD(25),
      rE = aD(2772),
      qE = aD(1819),
      BE = aD(28),
      JE = aD(1815),
      RE = aD(1656),
      XE = aD(2069),
      oE = aD(3205),
      LE = aD(2238),
      xE = aD(43598),
      iE = aD(43591),
      zE = aD(1723);
    class fE {
      constructor(DD, ED, aD) {
        this.replay = DD, this.quitContext = ED, this.flows = aD, this.errorThrottle = new WE({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new WE({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (DD => {
            const ED = DD.error;
            this.captureError("error", DD.message, DD.filename ? `${DD.filename}:${DD.lineno}:${DD.colno}` : null, ED instanceof Error ? ED.name : null, (0, iE.d)(DD))
          })), window.addEventListener("unhandledrejection", (DD => {
            const ED = DD.reason;
            this.captureError("unhandled_rejection", ED instanceof Error ? ED.message : String(ED), null, ED instanceof Error ? ED.name : null, (0, iE.d)(DD))
          })), BE.l.subscribe("unrecoverableError", (DD => {
            this.captureError("unrecoverable", DD, null, null, !0)
          })),
          function(DD) {
            var ED, aD;
            if ("undefined" === typeof PerformanceObserver || null === (ED = null === (aD = PerformanceObserver.supportedEntryTypes) || void 0 === aD ? void 0 : aD.includes("long-animation-frame")) || void 0 === ED || !ED) return;
            let cD = null;
            new PerformanceObserver((ED => {
              for (const kD of ED.getEntries()) {
                var aD, mD;
                const ED = kD,
                  TD = !(null !== cD && ED.startTime - cD.endMs < 50) || ED.duration >= 3 * (null !== (aD = null === (mD = cD) || void 0 === mD ? void 0 : mD.durationMs) && void 0 !== aD ? aD : 0);
                cD = {
                  endMs: ED.startTime + ED.duration,
                  durationMs: ED.duration
                }, !document.hidden && ED.duration >= 100 && TD && DD({
                  frameMs: ED.duration,
                  mainThreadMs: (0, zE.m)(ED)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((DD => {
            this.onFrameHitch(DD)
          }))
      }
      attachToRender() {
        var DD;
        if (this.attachedToRender) return;
        const ED = (0, RE.zb)().gameRender();
        if (null === ED) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", ED.renderer]
          ]),
          ...sE()
        });
        const aD = null !== (DD = ED.contextEvents) && void 0 !== DD ? DD : ED.canvas;
        aD.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), aD.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(DD, ED, aD, mD, kD) {
        const TD = bD(ED).slice(0, 300);
        kD && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const vD = this.errorThrottle.allow(`${DD}:${TD}`, Date.now());
        null !== vD && (this.replay.captureClientError(DD, TD, {
          source: aD,
          error_name: mD,
          suppressed_since_last: vD
        }), this.replay.addReplayMarker(cD.t.error, {
          kind: DD,
          message: TD
        }))
      }
      onFrameHitch(DD) {
        let {
          frameMs: ED,
          mainThreadMs: aD
        } = DD;
        const cD = this.flows.stay;
        if (null === cD || null === cD.playableAtMs || performance.now() - cD.playableAtMs < 2e3) return;
        (0, LE.t)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ED));
        const mD = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== mD && this.replay.capture("frame_hitch", {
          ys: Math.round(ED),
          main_thread_ms: Math.round(aD),
          game_name_with_variation: cD.name,
          suppressed_since_last: mD
        })
      }
    }
    var lE = aD(10390),
      hE = aD(442),
      YE = aD(1415);
    class UE {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = DD, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === ED ? 1 / 0 : DD.indexOf(ED)
      }
      reach(DD) {
        const ED = this.steps.indexOf(DD);
        if (ED > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, ED), null;
        const aD = ED === this.gateIndex ? Math.max(ED, this.heldIndex) : ED;
        return aD <= this.furthestIndex ? null : (this.furthestIndex = aD, aD)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const pE = {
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
    class gE {
      constructor(DD) {
        this.threshold = DD, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(DD) {
        const {
          count: ED,
          windowMs: aD
        } = this.threshold;
        if (!this.armed && DD - this.lastAtMs >= aD && (this.armed = !0), this.lastAtMs = DD, !this.armed) return !1;
        for (this.times.push(DD); this.times.length > 0 && DD - this.times[0] >= aD;) this.times.shift();
        return !(this.times.length < ED) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class ZE {
      constructor(DD) {
        this.onSignal = DD, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [ED, aD] of Object.entries(pE)) this.bursts.set(ED, new gE(aD))
      }
      note(DD, ED) {
        if (this.bursts.get(DD).note(ED)) {
          const {
            count: ED,
            windowMs: aD
          } = pE[DD];
          this.signal(DD, ED, aD)
        }
      }
      checkIdle(DD) {
        let {
          nowMs: ED,
          lastInputAtMs: aD,
          pointerLocked: cD,
          playable: mD,
          visible: kD
        } = DD;
        ED - (null !== aD && void 0 !== aD ? aD : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && cD && mD && kD && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ED = DD && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (DD ? 1 : 0),
          frustration_signals: ED.join(",")
        }
      }
      signal(DD, ED, aD) {
        this.signalCount++, this.seen.includes(DD) || this.seen.push(DD), this.onSignal(DD, ED, aD)
      }
    }
    const OE = lE.i.indexOf("first_input"),
      dE = lE.i.indexOf("first_move"),
      Da = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Ea {
      constructor(DD, ED, aD) {
        this.replay = DD, this.quitContext = ED, this.deps = aD, this.ladder = new UE(lE.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new WE({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new TD(DD), this.frustration = new ZE(((DD, ED, aD) => {
          this.onFrustration(DD, ED, aD)
        })), ED.setFlowProperties((DD => this.quitProperties(DD)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var DD;
        this.reachStep("page_loaded"), BE.l.subscribe("sessionReplayStayOpened", (DD => {
          this.resendStay(DD)
        })), BE.l.subscribe("pointerLockUpdate", (DD => {
          this.pointerLockChanged(DD)
        })), BE.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), BE.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), BE.l.subscribe("controlsTutorialShown", (DD => {
          this.controlsTutorialShown(DD)
        })), BE.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), BE.l.subscribe("appManagerUpdated|menuStack", (DD => {
          this.menuStackChanged(DD)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (DD = (0, xE.d)()) || void 0 === DD || DD.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(DD, ED, aD) {
        const cD = aD && ED === this.lastGameName;
        this.lastGameName = ED, this.stopWatchingMoves();
        const mD = {
          name: ED,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new UE(lE.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = mD, this.reachStayStep("joined"), DD >= 2 && !cD && this.reachStep("second_game"), mD
      }
      gamePlayable() {
        const DD = this.currentStay;
        null !== DD && (DD.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const DD = this.currentStay;
        null === DD || null === DD.playableAtMs || DD.ladder.furthestStepIndex >= OE || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      My() {
        var DD, ED, aD;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (DD = this.quitContext.getLastInputAtMs()) && void 0 !== DD ? DD : 0, null !== (ED = null === (aD = this.currentStay) || void 0 === aD ? void 0 : aD.playableAtMs) && void 0 !== ED ? ED : 0),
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
          input: Da[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(DD) {
        const ED = this.menuStack;
        this.menuStack = DD;
        const aD = (0, YE.O)(DD);
        if (null === aD || ED.includes(aD)) return;
        if ("dialog" === aD.kind) return void this.menuOpened(aD.menu, "inventory" === aD.menu ? "first_inventory_open" : null);
        const cD = "pause" === aD.kind || aD.page === hE.p.SETTINGS;
        this.menuOpened("pause" === aD.kind ? "pause" : aD.page, cD ? "first_settings_open" : null), cD && !(0, YE.d)(ED) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(DD) {
        DD ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(DD) {
        const ED = `controls_tutorial_${DD}`;
        this.activations.has(ED) || (this.activations.add(ED), this.replay.capture("controls_tutorial_shown", {
          tutorial: DD,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const DD = this.currentStay;
        null !== DD && DD.unboundKeyPresses < lE.j && (DD.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: DD.unboundKeyPresses
        }))
      }
      noteFrustration(DD) {
        this.frustration.note(DD, this.deps.now())
      }
      quitProperties(DD) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(DD),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var DD;
        return {
          furthest_step: null !== (DD = this.ladder.furthest) && void 0 !== DD ? DD : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(DD) {
        null !== this.ladder.reach(DD) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(cD.t.step, {
          step: lE.e.indexOf(DD)
        }))
      }
      resendStay(DD) {
        const ED = this.currentStay;
        var aD;
        null !== ED && ED.name === DD && this.deps.publishStayProgress({
          furthestStep: null !== (aD = ED.ladder.furthest) && void 0 !== aD ? aD : void 0,
          unboundKeyPresses: ED.unboundKeyPresses
        })
      }
      reachStayStep(DD) {
        var ED;
        const aD = null === (ED = this.currentStay) || void 0 === ED ? void 0 : ED.ladder;
        void 0 !== aD && null !== aD.reach(DD) && this.deps.publishStayProgress({
          furthestStep: aD.furthest
        })
      }
      menuOpened(DD, ED) {
        this.replay.capture("menu_opened", {
          menu: DD
        }), null !== ED && this.activate(ED)
      }
      activate(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(DD) || (this.activations.add(DD), this.replay.capture(DD, {
          ...ED,
          ...this.timing()
        }))
      }
      timing() {
        var DD, ED;
        const aD = this.deps.now(),
          cD = null !== (DD = null === (ED = this.currentStay) || void 0 === ED ? void 0 : ED.playableAtMs) && void 0 !== DD ? DD : null;
        return {
          ms_since_page_load: Math.round(aD),
          ms_since_playable: null === cD ? null : Math.round(aD - cD)
        }
      }
      onFrustration(DD, ED, aD) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(cD.t.frustration, {
          signal: lE.h.indexOf(DD)
        });
        const mD = this.frustrationThrottle.allow(DD, Date.now());
        null !== mD && this.replay.capture("frustration_signal", {
          signal: DD,
          count: ED,
          window_ms: aD,
          suppressed_since_last: mD
        })
      }
      watchMoves() {
        var DD, ED;
        if (0 === this.moveSubscriptions.length && (null !== (DD = null === (ED = this.currentStay) || void 0 === ED ? void 0 : ED.ladder.furthestStepIndex) && void 0 !== DD ? DD : 1 / 0) < dE) {
          const DD = () => {
            this.moved()
          };
          this.moveSubscriptions = [BE.l.subscribe("usedKeyboard", DD), BE.l.subscribe("stickMoved", DD)]
        }
      }
      stopWatchingMoves() {
        for (const DD of this.moveSubscriptions) BE.l.unsubscribe(DD);
        this.moveSubscriptions = []
      }
    }
    const aa = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      ca = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function ma(DD) {
      var ED;
      return null !== (ED = ca.find((ED => DD.includes(ED)))) && void 0 !== ED ? ED : "none"
    }

    function ka(DD, ED, aD) {
      return null !== DD && ED - DD < aD
    }
    class Ta {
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
      setFlowProperties(DD) {
        this.flowProperties = DD
      }
      noteInput(DD) {
        this.history.lastInputAtMs = DD
      }
      noteHitch(DD) {
        this.history.lastHitchAtMs = DD
      }
      noteDeath(DD) {
        this.history.lastDeathAtMs = DD
      }
      noteError(DD) {
        this.history.lastErrorAtMs = DD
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
      noteAdFinished(DD) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = DD
      }
      noteLoadStep(DD) {
        this.lastLoadStep = DD
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(DD) {
        const ED = function(DD, ED) {
            var aD, cD;
            const mD = [];
            return ka(ED.lastHitchAtMs, DD.nowMs, 15e3) && mD.push("quit_after_hitch"), ka(ED.lastDeathAtMs, DD.nowMs, 15e3) && mD.push("quit_after_death"), DD.loading ? mD.push("quit_during_load") : "page" !== DD.quitFrom || DD.inGame && !DD.menuOpen || mD.push("quit_in_menu"), ka(null !== (aD = ED.lastInputAtMs) && void 0 !== aD ? aD : 0, DD.nowMs, 6e4) || mD.push("quit_idle"), (!0 === ED.adPlaying || ka(null !== (cD = ED.lastAdFinishedAtMs) && void 0 !== cD ? cD : null, DD.nowMs, 3e4)) && mD.push("quit_after_ad"), mD
          }(DD, this.history),
          aD = function(DD, ED) {
            var aD;
            return ka(ED.lastDeathAtMs, DD, 1e4) || ka(null !== (aD = ED.lastErrorAtMs) && void 0 !== aD ? aD : null, DD, 1e4)
          }(DD.nowMs, this.history),
          cD = {
            quit_from: DD.quitFrom,
            in_game: DD.inGame,
            quit_reasons: ED.join(","),
            quit_reason: ma(ED),
            rage_quit: aD,
            ...this.flowProperties(aD)
          };
        var mD;
        ED.includes("quit_during_load") && (cD.last_load_step = null !== (mD = this.lastLoadStep) && void 0 !== mD ? mD : "none");
        null !== DD.gameName && (cD.game_name_with_variation = DD.gameName, cD.game_name = (0, tE.Gb)(DD.gameName));
        for (const kD of aa) cD[kD] = ED.includes(kD);
        return {
          reasons: ED,
          properties: cD
        }
      }
    }
    class va {
      constructor(DD) {
        this.deps = DD, this.quitContext = new Ta, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(DD) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", DD)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(DD) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: DD
        })
      }
      gameLeft(DD) {
        const ED = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          aD = this.switching,
          cD = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === DD) return;
        if (aD || (this.loading = !1), ED) return void this.quitContext.forgetGame();
        const mD = this.quitContext.quit({
          quitFrom: "game",
          gameName: DD,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: cD,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), aD ? this.captureSwitch(mD) : this.startPendingQuit(mD)
      }
      gameReplayOpened(DD) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(DD), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: DD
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
      pageHidden(DD) {
        if (this.exited) return;
        this.exited = !0;
        const ED = this.pendingQuit;
        null !== ED && (clearTimeout(ED.timer), this.pendingQuit = null, this.deps.onGameQuit(ED.quit), this.deps.captureOnExit("quit_context", ED.quit.properties, ED.atEpochMs));
        const aD = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          cD = this.quitContext.quit(aD);
        this.inGame && this.deps.onGameQuit(cD), this.deps.captureOnExit("quit_context", {
          ...DD,
          ...cD.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(DD) {
        this.resolvePendingQuitAsSwitch();
        const ED = {
          quit: DD,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === ED && (this.pendingQuit = null, this.deps.onGameQuit(DD), this.deps.capture("quit_context", DD.properties, ED.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = ED
      }
      resolvePendingQuitAsSwitch() {
        const DD = this.pendingQuit;
        null !== DD && (clearTimeout(DD.timer), this.pendingQuit = null, "string" === typeof DD.quit.properties.game_name_with_variation && this.captureSwitch(DD.quit))
      }
      captureSwitch(DD) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: DD.properties.game_name_with_variation,
          from_game_name: DD.properties.game_name,
          after_death: DD.reasons.includes("quit_after_death"),
          after_hitch: DD.reasons.includes("quit_after_hitch")
        })
      }
    }
    var na = aD(10402);
    class sa {
      constructor(DD) {
        this.replay = DD, this.pointerLockThrottle = new WE({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(DD) {
        DD.onUnboundKey((DD => {
          this.onUnboundKey(DD)
        })), DD.onPointerLock((DD => {
          const ED = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== ED && this.replay.capture("pointer_lock_changed", {
            locked: DD,
            in_game: "inGame" === QE.d.get("gameState"),
            menu_open: (0, LE.t)(),
            suppressed_since_last: ED
          })
        })), BE.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(DD) {
        var ED, aD;
        const cD = (0, JE.e)().gameNameWithVariation;
        cD !== this.game && (this.flush(!1), this.game = cD);
        const mD = null !== (ED = (0, na.e)(DD)) && void 0 !== ED ? ED : DD;
        this.counts.set(mD, (null !== (aD = this.counts.get(mD)) && void 0 !== aD ? aD : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(DD) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const ED = (aD = this.counts, [...aD].sort(((DD, ED) => ED[1] - DD[1] || (DD[0] < ED[0] ? -1 : 1))));
        var aD;
        let cD = 0;
        for (const [, kD] of ED) cD += kD;
        const mD = {
          key_counts: Object.fromEntries(ED),
          keys: ED.map((DD => {
            let [ED] = DD;
            return ED
          })).join(","),
          top_key: ED[0][0],
          presses: cD,
          game_name: null === this.game ? null : (0, tE.Gb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), DD ? this.replay.captureOnExit("unbound_keys", mD) : this.replay.capture("unbound_keys", mD)
      }
    }
    var Ia = aD(412);

    function ua(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = Ia.p[DD]) || void 0 === aD ? void 0 : aD.toLowerCase()) && void 0 !== ED ? ED : String(DD)
    }
    class ya {
      constructor(DD, ED) {
        this.replay = DD, this.quitContext = ED, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(DD) {
        if (this.steps.has(DD)) return;
        const ED = performance.now();
        this.steps.set(DD, ED);
        const aD = ua(DD);
        this.quitContext.noteLoadStep(aD), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: aD,
          step_number: DD,
          ms_since_page_load: Math.round(ED),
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
        let DD = null,
          ED = null;
        for (const [cD, mD] of [...this.steps].sort(((DD, ED) => DD[1] - ED[1]))) null !== ED && (null === DD || mD - ED > DD.ms) && (DD = {
          step: cD,
          ms: mD - ED
        }), ED = mD;
        const aD = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: aD,
          slowest_load_step: null === DD ? null : ua(DD.step),
          slowest_load_step_ms: null === DD ? null : Math.round(DD.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var Sa = aD(759);
    class Ca {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(DD) {
        if (this.events++, 0 !== DD.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: ED,
            deltaY: aD
          } = DD;
          0 === ED || 0 === aD || DD.shiftKey || this.diagonals++, 0 !== aD && this.addPixelStep(Math.abs(aD))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(DD) {
        this.pixelEvents++, 0 === this.notch && DD >= 10 && (this.notch = DD), (DD >= 2 && DD === this.previousDelta || this.isWholeNotches(DD)) && this.mouseLikeEvents++, this.previousDelta = DD
      }
      isWholeNotches(DD) {
        if (0 === this.notch || DD < 10) return !1;
        const ED = DD > this.notch ? DD / this.notch : this.notch / DD;
        return Math.abs(ED - Math.round(ED)) < .02
      }
      decide() {
        const DD = this.pixelEvents >= 20,
          ED = this.sawPinchGesture || this.diagonals > 0,
          aD = this.sawPinchGesture || this.diagonals >= 3 || DD && this.mouseLikeEvents <= .3 * this.pixelEvents,
          cD = this.lineEvents >= 3 || DD && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return aD && this.lineEvents > 0 || cD && ED ? "unknown" : aD ? "touchpad" : cD ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Fa {
      constructor(DD) {
        this.replay = DD, this.classifier = new Ca, this.listening = new AbortController
      }
      start() {
        const DD = (0, Sa.d)();
        if ("touchOnly" === DD) return;
        const ED = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (DD => {
          this.settle(this.classifier.addWheel(DD))
        }), ED), "mouseOnly" === DD && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), ED)
      }
      settle(DD) {
        null !== DD && (this.listening.abort(), this.replay.setPointerDevice(DD))
      }
    }
    const ja = ["keydown", "pointerdown", "touchstart"];

    function Va() {
      return performance.getEntriesByType("navigation")[0]
    }
    class ea {
      constructor(DD) {
        this.replay = DD, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(DD) {
            var ED;
            let aD = !1;
            const cD = (ED, cD, mD) => {
              aD || (aD = !0, DD(ED, cD, mD))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (ED = PerformanceObserver.supportedEntryTypes) && void 0 !== ED && ED.includes("first-input")) {
              const DD = new PerformanceObserver((ED => {
                const [aD] = ED.getEntries();
                DD.disconnect(), cD(aD.name, aD.startTime, !0)
              }));
              return void DD.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const mD = new AbortController,
              kD = DD => {
                mD.abort(), cD(DD.type, DD.timeStamp, !1)
              };
            for (const TD of ja) window.addEventListener(TD, kD, {
              capture: !0,
              passive: !0,
              signal: mD.signal
            })
          }(((DD, ED, aD) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", DD],
              ["ms_since_page_load", Math.round(ED)],
              ["buffered", aD]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(DD, ED) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", DD],
          ["ms_since_playable", Math.round(performance.now() - ED)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const DD = Va(),
          ED = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: DD ? Math.round(DD.responseStart) : null,
          first_contentful_paint_ms: ED ? Math.round(ED.startTime) : null,
          dom_content_loaded_ms: null !== DD && void 0 !== DD && DD.domContentLoadedEventEnd ? Math.round(DD.domContentLoadedEventEnd) : null,
          transfer_kb: DD ? Math.round(DD.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const aD = () => {
          var DD, ED;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (DD = null === (ED = Va()) || void 0 === ED ? void 0 : ED.loadEventStart) && void 0 !== DD ? DD : performance.now())
          })
        };
        "complete" === document.readyState ? aD() : window.addEventListener("load", aD, {
          once: !0
        })
      }
    }
    class ba {
      constructor(DD, ED) {
        this.replay = DD, this.quitContext = ED, this.settings = QE.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        BE.l.subscribe("purchaseStarted", (DD => {
          let {
            product: ED
          } = DD;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: ED
          })
        })), BE.l.subscribe("purchaseEnded", (DD => {
          let {
            outcome: ED
          } = DD;
          this.replay.capture("purchase_ended", {
            outcome: ED
          })
        })), BE.l.subscribe("adRequested", (DD => {
          let {
            adKind: ED,
            provider: aD
          } = DD;
          this.adRequest = {
            adKind: ED,
            provider: aD,
            atMs: performance.now()
          }
        })), BE.l.subscribe("appManagerUpdated|soundOnFromAd", (DD => {
          DD && null !== this.playingAd ? this.onAdFinished() : DD || null !== this.playingAd || this.onAdStarted()
        })), BE.l.subscribe("appManagerUpdated|clientEscMenuOptions", (DD => {
          QE.d.isApplyingDefaults ? this.settings = DD : this.onSettingsChanged(DD)
        }))
      }
      onAdStarted() {
        var DD, ED;
        const aD = performance.now(),
          cD = null !== this.adRequest && aD - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (DD = null === cD || void 0 === cD ? void 0 : cD.adKind) && void 0 !== DD ? DD : "unknown",
          provider: null !== (ED = null === cD || void 0 === cD ? void 0 : cD.provider) && void 0 !== ED ? ED : null,
          startedAtMs: aD
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, aD))
      }
      onAdFinished() {
        const DD = performance.now(),
          ED = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(DD), this.replay.capture("ad_finished", {
          ...this.adProperties(ED, DD),
          ad_ms: Math.round(DD - ED.startedAtMs)
        })
      }
      adProperties(DD, ED) {
        return {
          ad_kind: DD.ad_kind,
          provider: DD.provider,
          minutes_since_page_load: Math.floor(ED / 6e4),
          in_game: "inGame" === QE.d.get("gameState")
        }
      }
      onSettingsChanged(DD) {
        Object.assign(this.pendingSettings, function(DD, ED) {
          const aD = {};
          for (const cD of Object.keys(ED)) DD[cD] !== ED[cD] && (aD[cD] = ED[cD]);
          return aD
        }(this.settings, DD)), this.settings = DD, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Wa(DD) {
      switch ((0, NE.n)(DD)) {
        case GE.c.DISCORD_GUILD:
          return "discord_guild";
        case GE.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, NE.y)(DD) ? "public" : "private"
      }
    }
    class wa {
      constructor(DD) {
        this.replay = DD, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new ea(DD), this.leaves = new va({
          capture: (ED, aD, cD) => {
            void 0 === cD ? DD.capture(ED, aD) : DD.captureAt(ED, aD, cD)
          },
          captureOnExit: (ED, aD, cD) => {
            DD.captureOnExit(ED, aD, cD)
          },
          onGameQuit: DD => {
            let {
              reasons: ED,
              properties: aD
            } = DD;
            const cD = aD.game_name_with_variation;
            BE.l.Ou("sessionReplayGameQuit", {
              reasons: ED,
              gameName: "string" === typeof cD ? cD : null
            })
          },
          isMenuOpen: LE.t,
          isJoinAbandoned: oE.e,
          now: () => performance.now()
        }), this.joinLoad = new ya(DD, this.leaves.quitContext), this.flows = function(DD, ED) {
          return new Ea(DD, ED, {
            now: () => performance.now(),
            isTouchScreen: () => QE.d.get("isTouchScreen"),
            getInputDevice: () => QE.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: DD => {
              BE.l.Ou("sessionReplayStayProgress", DD)
            }
          })
        }(DD, this.leaves.quitContext), this.health = new fE(DD, this.leaves.quitContext, this.flows)
      }
      start() {
        const DD = (0, xE.d)(),
          ED = new sa(this.replay);
        null !== DD && ED.start(DD), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const aD = QE.d.get("gameState");
        "inGame" === aD ? this.joinConnectedGame() : "loadingScreen" !== aD && "findingLobby" !== aD || this.leaves.joinStarted(), this.subscribeToGameFlow(), new ba(this.replay, this.leaves.quitContext).start(), new Fa(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, RE.pb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.wW()
        }), 1e3), window.addEventListener("pagehide", (() => {
          ED.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (DD => {
          DD.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const DD = DD => {
          var ED, aD;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(DD.timeStamp), this.flows.input();
          const cD = null !== (ED = null === (aD = this.flows.stay) || void 0 === aD ? void 0 : aD.playableAtMs) && void 0 !== ED ? ED : null;
          this.pageEvents.firstInGameInputSent || null === cD || this.pageEvents.onFirstInGameInput(DD.type, cD)
        };
        for (const ED of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(ED, DD, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        BE.l.subscribe("joinedGame", (DD => {
          let {
            gameNameWithVariation: ED,
            lobbyName: aD
          } = DD;
          (0, oE.e)() || this.onJoinedGame(ED, aD)
        })), BE.l.subscribe("leaveGame", (() => {
          var DD, ED;
          const aD = null !== (DD = null === (ED = this.flows.stay) || void 0 === ED ? void 0 : ED.name) && void 0 !== DD ? DD : null;
          this.onLeftGame(), this.leaves.gameLeft(aD)
        })), BE.l.subscribe("replayViewer|replayLoaded", (() => {
          const DD = this.flows.stay;
          null !== DD && (this.onLeftGame(), this.leaves.gameReplayOpened(DD.name))
        })), BE.l.subscribe("matchmakeAndPlayStepCompleted", (DD => {
          let {
            step: ED
          } = DD;
          this.joinLoad.stepCompleted(ED)
        })), BE.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), BE.l.subscribe("joinFailed", (DD => {
          let {
            step: ED,
            severity: aD
          } = DD;
          this.leaves.joinFailed({
            step: ED,
            severity: aD,
            game_name_with_variation: (0, JE.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), BE.l.subscribe("kickedForAfk", (() => {
          var DD, ED;
          this.leaves.kickedForAfk(null !== (DD = null === (ED = this.flows.stay) || void 0 === ED ? void 0 : ED.name) && void 0 !== DD ? DD : null)
        })), BE.l.subscribe("unwantedLeftGame", (DD => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: DD.reason,
            can_reconnect: DD.canReconnect,
            automatically_reconnect: DD.automaticallyReconnect,
            requires_refresh: DD.requiresRefresh
          })
        })), BE.l.subscribe("appManagerUpdated|gameState", (DD => {
          "loadingScreen" === DD ? this.leaves.joinStarted() : "findingLobby" === DD ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: QE.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === DD ? this.onPlayable() : "landingPage" === DD && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), BE.l.subscribe("appManagerUpdated|gameEntrySource", (DD => {
          "autoReconnect" !== DD && "manualReconnect" !== DD || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === DD
          })
        })), BE.l.subscribe("sessionReplayPlayerKill", (DD => {
          let {
            killstreak: ED
          } = DD;
          this.replay.capture("player_kill", {
            killstreak: ED
          })
        }))
      }
      onPlayable() {
        (0, oE.e)() || (0, JE.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, JE.f)()) return;
        const {
          gameNameWithVariation: DD,
          lobbyName: ED
        } = (0, JE.e)();
        null !== DD && null !== ED ? this.onJoinedGame(DD, ED) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(DD, ED) {
        this.replay.takeFullSnapshot();
        const aD = (0, NE.y)(ED),
          cD = QE.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, DD, "autoReconnect" === cD || "manualReconnect" === cD), "inGame" === QE.d.get("gameState") && this.flows.gamePlayable();
        const mD = XE.clientSidePartyStateManager.getPartyInformation(),
          kD = {
            game_name: (0, tE.Gb)(DD),
            game_name_with_variation: DD,
            game_number: this.gamesJoined,
            game_analytics_id: (0, KE.f)(DD, aD),
            is_custom_game: (0, HE.k)(DD),
            lobby_type: Wa(ED),
            in_party: null !== mD,
            party_size: null === mD ? 0 : mD.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(DD, kD), this.replay.capture("game_joined", {
          ...kD,
          entry_source: cD
        }), this.replay.capture("$screen", {
          $screen_name: kD.is_custom_game ? `custom: ${kD.game_analytics_id}` : kD.game_name
        }), this.subscribeToDeaths(DD)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const DD = this.flows.stay;
        null !== DD && (this.replay.capture("game_left", {
          game_name_with_variation: DD.name,
          duration_ms: Date.now() - DD.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(DD) {
        this.unsubscribeDeaths();
        let ED = !0;
        this.unsubscribeDeaths = rE.gameBridge.subscribe("localPlayerAliveSet", (aD => {
          const mD = ED && !aD;
          if (ED = aD, mD) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [ED, aD, mD] = rE.gameBridge.lookup("localPos", null), kD = {
              x: Math.round(ED),
              y: Math.round(aD),
              z: Math.round(mD)
            }, TD = this.flows.stay, vD = null === TD ? {} : {
              death_number: ++TD.deaths,
              seconds_since_join: Math.round((Date.now() - TD.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...kD,
              game_name_with_variation: DD,
              ...vD
            }), this.replay.addReplayMarker(cD.t.death, kD)
          }
        }))
      }
      wW() {
        this.health.attachToRender();
        const DD = performance.now(),
          ED = DD - this.lastTickMs,
          aD = ED <= 5e3,
          mD = this.flows.stay;
        if (null !== mD && null !== mD.playableAtMs && !document.hidden && aD && mD.visiblePlayedMs < 6e4 && (mD.visiblePlayedMs += ED, mD.visiblePlayedMs >= 6e4)) {
          const ED = Math.round(DD);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: mD.name,
            ms_since_page_load: ED,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: ED
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.My();
        const kD = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(kD && aD && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ED : null);
        const TD = kD ? (0, qE.f)() : null;
        var vD;
        (null !== TD && this.replay.addPingSample(TD), this.framesThisTick = 0, this.lastTickMs = DD, this.ticks++, this.ticks % 2 === 0) && (kD && (this.inputSinceActiveMarker || !0 === (null === (vD = (0, xE.d)()) || void 0 === vD ? void 0 : vD.isHeld())) && this.replay.addReplayMarker(cD.t.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Ma = aD(43551),
      Aa = aD(1546),
      Pa = aD(1530),
      Na = aD(43553),
      Ga = aD(43646);

    function ta(DD) {
      return DD.map((DD => {
        let {
          event: ED
        } = DD;
        return ED.uuid
      }))
    }

    function Ka(DD) {
      return DD.length + 64
    }
    async function Ha() {
      return new Response("{}")
    }

    function Qa(DD, ED, aD, cD) {
      return Na.f.fetch(DD, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: ED,
        signal: (0, Aa.F)(3e4)
      }, aD, void 0, cD)
    }
    class ra {
      constructor(DD) {
        var ED, aD, cD, mD;
        let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = DD, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ED = kD.url) && void 0 !== ED ? ED : `${Pa.clientSideServerUrls.indexUrl}${Ma.r}`, this.post = null !== (aD = kD.post) && void 0 !== aD ? aD : Qa, this.isHidden = null !== (cD = kD.isHidden) && void 0 !== cD ? cD : () => "hidden" === document.visibilityState, this.journal = null !== (mD = kD.journal) && void 0 !== mD ? mD : null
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
      add(DD) {
        var ED;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const aD = function(DD) {
            const ED = {
              ...DD.properties
            };
            return void 0 !== DD.$set && (ED.$set = {
              ...DD.properties.$set,
              ...DD.$set
            }), void 0 !== DD.$set_once && (ED.$set_once = {
              ...DD.$set_once,
              ...DD.properties.$set_once
            }), void 0 !== DD.$unset && (ED.$unset = DD.$unset), {
              uuid: DD.uuid,
              event: DD.event,
              timestampMs: DD.timestamp.getTime(),
              properties: JSON.stringify(ED)
            }
          }(DD),
          cD = (0, Na.g)(JSON.stringify(aD));
        aD.properties.length > Ma.n || aD.event.length > Ma.l || Ka(this.uploadToken) + cD > Ma.e ? console.warn(`Session replay timeline event ${aD.event.slice(0,Ma.l)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: aD,
          bytes: cD,
          attempts: 0
        }), null === (ED = this.journal) || void 0 === ED || ED.timelineQueued(aD), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((DD, ED) => DD.event.timestampMs - ED.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const DD = this.takeBatch();
          this.refusedTokens.has(DD.uploadToken) ? this.settle(DD, DD.events) : this.send(DD, this.unloading || this.isHidden())
        }
      }
      settle(DD, ED) {
        var aD;
        DD.journalled && ED.length > 0 && (null === (aD = this.journal) || void 0 === aD || aD.timelineSettled(ta(ED)))
      }
      rejournal(DD, ED) {
        if (!DD.journalled) {
          DD.journalled = !0;
          for (const {
              event: DD
            }
            of ED) {
            var aD;
            null === (aD = this.journal) || void 0 === aD || aD.timelineQueued(DD)
          }
        }
      }
      trimToCap() {
        var DD;
        let ED = this.retries.length + this.queue.length - 1e3;
        if (ED <= 0) return void(this.overflowWarned = !1);
        const aD = Math.min(ED, this.retries.length),
          cD = this.retries.splice(0, aD);
        ED -= aD, cD.push(...this.queue.splice(0, ED)), null === (DD = this.journal) || void 0 === DD || DD.timelineSettled(ta(cD)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const DD = this.queue.shift(),
          ED = [DD];
        let aD = Ka(DD.uploadToken) + DD.bytes;
        for (; this.queue.length > 0 && ED.length < Ma.i && this.queue[0].uploadToken === DD.uploadToken && aD + this.queue[0].bytes <= 32768;) {
          const DD = this.queue.shift();
          ED.push(DD), aD += DD.bytes
        }
        return {
          uploadToken: DD.uploadToken,
          events: ED,
          journalled: !0
        }
      }
      async send(DD, ED) {
        const aD = await this.sendOnce(DD, ED ? ED => {
          ED ? (this.settle(DD, DD.events), DD.journalled = !1) : this.rejournal(DD, DD.events)
        } : void 0);
        if ("refused" === aD && this.refusedTokens.add(DD.uploadToken), "retryLater" !== aD) return void this.settle(DD, DD.events);
        const cD = [],
          mD = [];
        for (const kD of DD.events)(++kD.attempts < 3 ? cD : mD).push(kD);
        mD.length > 0 && (this.settle(DD, mD), console.error(`Session replay timeline: dropped ${mD.length} events after 3 attempts.`)), this.rejournal(DD, cD), this.retries.push(...cD), this.trimToCap()
      }
      async sendOnce(DD, ED) {
        const aD = {
            uploadToken: DD.uploadToken,
            sentAtMs: Date.now(),
            events: DD.events.map((DD => DD.event))
          },
          cD = JSON.stringify(aD);
        let mD, kD;
        try {
          mD = await this.post(this.url, cD, (0, Na.g)(cD), ED), kD = await (0, Ga.h)(mD)
        } catch (TD) {
          return console.warn("Session replay timeline upload failed.", TD), "retryLater"
        }
        return "dropped" === kD.outcome ? console.error(`Session replay timeline upload failed with ${mD.status}; dropped ${DD.events.length} events.`) : "refused" === kD.outcome && console.warn(`Session replay timeline refused: ${kD.reason}; dropping this recording's events.`), kD.outcome
      }
    }
    var qa = aD(43530),
      Ba = aD(7948),
      Ja = aD(1665);
    class Ra {
      constructor(DD) {
        var ED;
        this.tags = new PE, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new TD(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: aD
        } = DD;
        this.onDomBatch = DD.onDomBatch;
        const vD = null !== DD.onDomBatch;
        vD && this.patchRecorder(), this.timeline = new ra(aD.uploadToken, DD.dryRun ? {
            post: Ha
          } : {
            journal: DD.timelineJournal
          }), this.timeline.start(),
          function(DD) {
            const ED = {
                supportedCompression: [mD.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              aD = window;
            aD._POSTHOG_REMOTE_CONFIG = {
              ...aD._POSTHOG_REMOTE_CONFIG,
              [DD]: {
                config: ED
              }
            }
          }(DD.posthog.projectApiKey), mD.f.init(DD.posthog.projectApiKey, zD({
            apiHost: DD.posthog.apiHost,
            recordingId: aD.recordingId,
            recordDom: vD,
            ownOrigins: [window.location.origin, new URL(Pa.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: aD.anonymised,
            showsChat: (0, cD.H)(aD),
            showsInputs: (0, cD.J)(aD),
            allowAutomatedBrowsers: (0, Ba.c)((0, Ba.h)(), !1),
            onTimelineEvent: DD => {
              this.timeline.add(DD), "$pageview" === DD.event && DD.properties.$current_url && this.addReplayMarker("$pageview", {
                href: DD.properties.$current_url
              })
            },
            onDomBatch: DD => {
              this.takeDomBatch(DD)
            }
          })), vD && mD.f.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = aD.recordingId, mD.f.onSessionId((DD => {
            DD !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${DD} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(DD, ED) {
            const {
              recording: aD
            } = DD, cD = {
              ...aD.tags,
              site_used: SE.siteUsed,
              subsite_used: null !== SE.subsiteUsed && void 0 !== SE.subsiteUsed ? SE.subsiteUsed : "",
              is_iframed: SE.isIframed,
              entry_path: location.pathname,
              ...CE(),
              ...jE(aD, ED),
              client_build: yE.d
            };
            mD.f.register(cD), null !== DD.videoStatus && mD.f.register({
              replay_video_status: DD.videoStatus
            }), mD.f.setPersonProperties(cD, {
              ...VE("initial_", cD),
              ...FE(aD)
            })
          }(DD, vD), new uE(this).start(),
          function(DD) {
            if (DD) return;
            const ED = DD => {
                mD.f.register({
                  replay_visit_key: (0, bE.g)(DD)
                })
              },
              aD = (0, eE.v)();
            null !== aD && ED(aD), (0, eE.u)(ED)
          }(aD.anonymised), this.fpsMonitor = new kD.c({
            onEpisodeStarted: DD => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(DD)
              }), BE.l.Ou("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: DD => {
              this.capture("low_fps_episode", {
                duration_ms: DD.durationMs,
                min_fps: DD.minFps,
                avg_fps: DD.avgFps
              }), BE.l.Ou("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new ME({
            dashboardHost: null !== (ED = DD.posthog.dashboardHost) && void 0 !== ED ? ED : DD.posthog.apiHost,
            recordingId: aD.recordingId,
            getSessionId: () => mD.f.get_session_id(),
            domRecorded: vD,
            captureError: (DD, ED) => {
              this.captureClientError("logged", DD, ED)
            }
          }), (0, Ja.annotateLoggedErrors)(((DD, ED) => this.errorLogLink.annotate(DD, ED))), new wa(this).start()
      }
      capture(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        mD.f.capture(DD, ED)
      }
      captureAt(DD, ED, aD) {
        mD.f.capture(DD, ED, {
          timestamp: new Date(aD)
        })
      }
      captureOnExit(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        mD.f.capture(DD, ED, {
          timestamp: new Date(aD)
        })
      }
      captureClientError(DD, ED, aD) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: DD,
          message: bD(ED).slice(0, 300),
          source: null,
          error_name: null,
          ...aD
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const DD = performance.now() + 1500,
          ED = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= DD) && clearInterval(ED)
          }), 100)
      }
      setVideoStatus(DD, ED) {
        mD.f.register({
          replay_video_status: DD
        });
        const aD = "stopped_cellular" === DD ? "cellular" : "stopped_error" === DD ? "error" : null;
        null !== aD ? (this.capture("replay_video_stopped", {
          reason: aD,
          detail: null === ED ? null : bD(ED).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: aD
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(DD, ED) {
        this.heldMarkers.add(cD.t.videoPaused, {
          paused: DD,
          grabMs: Math.round(10 * ED) / 10
        })
      }
      stopDomRecording() {
        mD.f.stopSessionRecording(), mD.f.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), mD.f.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(DD) {
        null !== this.onDomBatch ? this.onDomBatch(DD) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var DD;
        return !(null === (DD = mD.f.sessionRecording) || void 0 === DD || !DD.started) && (fD().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const DD = fD().rrwebPlugins,
            ED = DD.getRecordConsolePlugin;
          DD.getRecordConsolePlugin = () => ED({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const DD = fD().rrweb.record,
          ED = DD.takeFullSnapshot;
        DD.takeFullSnapshot = DD => {
          ED(DD), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(cD.t.clock, {
          epochMs: (0, qa.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(DD, ED) {
        this.clockMarked && DD % ED !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(DD) {
        var ED, aD;
        let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || mD.f.sessionRecordingStarted()) && null !== (ED = null === (aD = mD.f.sessionRecording) || void 0 === aD ? void 0 : aD.tryAddCustomEvent(DD, cD)) && void 0 !== ED && ED
      }
      gameJoined(DD, ED) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(ED), mD.f.register(ED), this.firstGameJoined || (this.firstGameJoined = !0, mD.f.setPersonProperties(void 0, {
          first_game_ever: ED.game_name,
          first_game_ever_with_variation: ED.game_name_with_variation,
          first_game_ever_analytics_id: ED.game_analytics_id
        })), this.tags.gameJoined(DD, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(DD) {
        this.tags.setFlag(DD) && this.updateTags()
      }
      addHitch(DD) {
        this.tags.addHitch(DD) && this.updateTags()
      }
      setSessionProperties(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        mD.f.register(DD), ED && mD.f.setPersonProperties(DD)
      }
      addPingSample(DD) {
        this.tags.addPingSample(DD) && this.updateTags()
      }
      addFpsSample(DD) {
        this.fpsMonitor.addSample(DD, Date.now());
        const ED = this.fpsMonitor.getTags();
        null !== ED && (this.tags.setFpsTags(ED), this.updateTags())
      }
      addUnboundKeyPresses(DD) {
        this.tags.addUnboundKeyPresses(DD), this.updateTags()
      }
      setPointerDevice(DD) {
        this.tags.setPointerDevice(DD) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const DD = this.tags.toProperties(),
          ED = JSON.stringify(DD);
        ED !== this.lastTagsJson && (this.lastTagsJson = ED, mD.f.register(DD), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, mD.f.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const DD of this.gameContextKeys) mD.f.unregister(DD);
        this.gameContextKeys = []
      }
    }
  },
  43530: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD
    });
    const cD = 20;
    let mD = Date.now() - performance.now();

    function kD() {
      const DD = performance.now(),
        ED = Date.now();
      return Math.abs(ED - (DD + mD)) > cD && (mD = ED - DD), DD + mD
    }
  },
  43553: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      f: () => TD,
      g: () => kD
    });
    var cD = aD(2320);
    const mD = 32768;

    function kD(DD) {
      return (new TextEncoder).encode(DD).byteLength
    }
    const TD = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(DD, ED, aD, mD, kD) {
        if (this.inFlightBytes + aD > 49152) return await fetch(DD, ED);
        this.inFlightBytes += aD, this.countLabel(mD, 1), null === kD || void 0 === kD || kD(!0);
        const TD = () => {
          this.inFlightBytes -= aD, this.countLabel(mD, -1)
        };
        let vD;
        try {
          vD = await fetch(DD, {
            ...ED,
            keepalive: !0
          })
        } catch (sD) {
          var nD;
          if (TD(), null !== (nD = ED.signal) && void 0 !== nD && nD.aborted || (0, cD.b)()) throw sD;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", sD), null === kD || void 0 === kD || kD(!1), await fetch(DD, ED)
        }
        return TD(), vD
      }
      isInFlight(DD) {
        var ED;
        return (null !== (ED = this.inFlightLabels.get(DD)) && void 0 !== ED ? ED : 0) > 0
      }
      sendBeacon(DD, ED) {
        const aD = kD(ED);
        return !(this.inFlightBytes + aD > 57344) && this.beaconSent(navigator.sendBeacon(DD, new Blob([ED], {
          type: "text/plain"
        })), aD)
      }
      sendUploadBeacon(DD, ED, aD) {
        return !(this.inFlightBytes + aD > 40960) && this.beaconSent(navigator.sendBeacon(DD, ED), aD)
      }
      countLabel(DD, ED) {
        var aD;
        void 0 !== DD && this.inFlightLabels.set(DD, (null !== (aD = this.inFlightLabels.get(DD)) && void 0 !== aD ? aD : 0) + ED)
      }
      beaconSent(DD, ED) {
        return DD && (this.inFlightBytes += ED, setTimeout((() => {
          this.inFlightBytes -= ED
        }), 1e4)), DD
      }
    }
  },
  43646: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      h: () => vD,
      j: () => TD
    });
    var cD = aD(43553),
      mD = aD(1546);
    const kD = 3e4;

    function TD(DD, ED, aD, mD) {
      const kD = (0, cD.g)(JSON.stringify({
          uploadToken: DD,
          sentAtMs: mD,
          events: []
        })),
        TD = [];
      let vD = [],
        nD = kD;
      for (const sD of ED) {
        const ED = (0, cD.g)(JSON.stringify(sD)) + 1;
        vD.length > 0 && (vD.length >= aD.maxEvents || nD + ED > aD.maxBodyBytes) && (TD.push({
          uploadToken: DD,
          sentAtMs: mD,
          events: vD
        }), vD = [], nD = kD), vD.push(sD), nD += ED
      }
      return vD.length > 0 && TD.push({
        uploadToken: DD,
        sentAtMs: mD,
        events: vD
      }), TD
    }
    async function vD(DD) {
      if (!DD.ok) return {
        outcome: 408 === DD.status || 429 === DD.status || DD.status >= 500 ? "retryLater" : "dropped"
      };
      const ED = await DD.json();
      return "rejected" in ED ? {
        outcome: ED.retryable ? "retryLater" : "refused",
        reason: ED.reason
      } : {
        outcome: "sent"
      }
    }
    async function nD(DD, ED, aD) {
      const cD = (0, mD.F)(kD);
      try {
        const kD = await fetch(DD, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(ED),
            signal: void 0 === aD ? cD : (0, mD.r)([cD, aD])
          }),
          {
            outcome: TD,
            reason: nD
          } = await vD(kD);
        return "refused" === TD || "dropped" === TD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==nD&&void 0!==nD?nD:kD.status}`), TD) : "sent" === TD ? "uploaded" : "retryLater"
      } catch (TD) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", TD), "retryLater"
      }
    }
  },
  14287: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    let cD = null;

    function mD() {
      return cD ??= (async () => {
        try {
          const DD = navigator.userAgentData;
          return void 0 === DD ? "none (the browser has none)" : await DD.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (DD) {
          return `failed (${String(DD)})`
        }
      })(), cD
    }
  },
  43551: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      i: () => kD,
      l: () => TD,
      n: () => vD,
      r: () => cD
    });
    const cD = "/index/replay/timeline",
      mD = 102400,
      kD = 100,
      TD = 64,
      vD = 32768
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);