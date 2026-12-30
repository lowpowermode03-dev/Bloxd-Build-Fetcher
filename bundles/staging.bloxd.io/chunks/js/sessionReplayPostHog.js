export const id = 72;
export const ids = [72];
export const modules = {
  14154: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      h: () => Hw,
      k: () => Ow,
      o: () => vw,
      s: () => Ww
    });
    var sw = xw(1113);
    const Kw = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      ow = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function vw(ww) {
      if ("ios" === ww.os) return function(ww) {
        if (null !== ww.appIosVersion) return {
          version: ww.appIosVersion,
          source: "ios_app"
        };
        const dw = (0, sw.i)(ww.userAgent);
        if (null !== dw) return {
          version: dw,
          source: "in_app_browser"
        };
        const {
          browser: xw,
          os: Kw
        } = ww.agent;
        if ("Safari" === xw.name && xw.version) return {
          version: xw.version,
          source: "safari"
        };
        const ow = Kw.version;
        if ("iOS" !== Kw.name || !ow) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [vw, Ow = 0] = ow.split(".").map(Number);
        return vw < 18 || 18 === vw && Ow < 6 ? {
          version: ow,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${ow}, frozen from iOS 26`
        }
      }(ww);
      const dw = ww.hintsPlatformVersion;
      if (dw) return {
        version: dw,
        source: "client_hints"
      };
      const xw = ww.agent.os.version;
      return xw ? {
        version: xw,
        source: Kw.has(xw) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Ow(ww) {
      const dw = vw(ww);
      if ("none" === dw.source) return dw.why ? `? (${dw.why})` : "?";
      const xw = "client_hints" === dw.source && "windows" === ww.os ? `${Ww(dw.version)}, ` : "";
      return `${dw.version} (${xw}${ow[dw.source]})`
    }

    function Ww(ww) {
      const dw = parseInt(ww, 10);
      return dw >= 13 ? "Windows 11" : dw >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Sw(ww) {
      var dw;
      return (null !== (dw = ww.fullVersionList) && void 0 !== dw ? dw : []).filter((ww => {
        let {
          brand: dw
        } = ww;
        return !/not.a.brand/i.test(dw)
      }))
    }

    function Cw(ww) {
      var dw;
      const xw = Sw(ww),
        sw = null !== (dw = xw.find((ww => {
          let {
            brand: dw
          } = ww;
          return "Chromium" !== dw
        }))) && void 0 !== dw ? dw : xw[0];
      return null !== sw && void 0 !== sw ? sw : null
    }

    function Hw(ww) {
      const dw = Sw(ww).map((ww => {
        let {
          brand: dw,
          version: xw
        } = ww;
        return `${dw} ${xw}`
      }));
      return `${ww.platform} ${ww.platformVersion||"?"}, ${dw.join(", ")||"?"}, ${ww.architecture||"?"} ${ww.bitness||"?"}-bit, model ${ww.model||"?"}, mobile ${ww.mobile}`
    }
  },
  43362: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      ReplayPostHog: () => rx
    });
    var sw = xw(6292),
      Kw = xw(43368),
      ow = xw(43352);
    class vw {
      constructor(ww) {
        this.replay = ww, this.unsent = []
      }
      add(ww, dw) {
        this.unsent.push({
          tag: ww,
          payload: dw
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Ow = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Ww = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Sw = "redacted",
      Cw = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      Hw = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      bw = /\/play\//i,
      mw = /lobby|party/i;

    function Dw(ww) {
      try {
        return decodeURIComponent(ww)
      } catch {
        return null
      }
    }

    function Yw(ww) {
      const dw = ww.includes("%") ? Dw(ww) : null;
      if (null === dw || dw === ww) return ww;
      let xw = tw(`?${dw}`).slice(1);
      return xw === dw && (xw = Yw(dw)), xw === dw ? ww : encodeURIComponent(xw)
    }

    function tw(ww) {
      return ww.includes("=") || bw.test(ww) ? ww.replace(Cw, ((ww, dw, xw, sw) => {
        var Kw;
        const ow = (null !== (Kw = Dw(xw)) && void 0 !== Kw ? Kw : xw).toLowerCase();
        if (Ow.has(ow)) return `${dw}${xw}=${Sw}`;
        if (Ww.has(ow) && "" !== sw) return `${dw}${xw}=<masked>`;
        const vw = Yw(sw);
        return vw === sw ? ww : `${dw}${xw}=${vw}`
      })).replace(Hw, `$1${Sw}`) : ww
    }
    const Mw = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function nw(ww, dw) {
      return Mw.has(ww.toLowerCase()) ? tw(dw) : dw
    }

    function Vw(ww) {
      return mw.test(ww) ? Sw : tw(ww)
    }

    function Iw(ww) {
      if (ww)
        for (const [dw, xw] of Object.entries(ww)) "string" === typeof xw && (ww[dw] = tw(xw))
    }

    function Nw(ww) {
      var dw;
      Array.isArray(ww.payload) && (ww.payload = (dw = ww.payload).some((ww => "string" === typeof ww && mw.test(ww))) ? [JSON.stringify(Sw)] : dw.map((ww => "string" === typeof ww ? tw(ww) : ww))), Array.isArray(ww.trace) && (ww.trace = ww.trace.map((ww => "string" === typeof ww ? tw(ww) : ww)))
    }

    function Pw(ww) {
      if (null === ww) return null;
      const dw = ww.properties.$snapshot_data;
      return Iw(ww.properties), Iw(ww.properties.$set), Iw(ww.properties.$set_once), Iw(ww.$set), Iw(ww.$set_once),
        function(ww) {
          if (Array.isArray(ww))
            for (const dw of ww) {
              const ww = null === dw || void 0 === dw ? void 0 : dw.data;
              if (!ww || "object" !== typeof ww) continue;
              "string" === typeof ww.href && (ww.href = tw(ww.href));
              const xw = ww.payload;
              xw && "object" === typeof xw && (dw.type === sw.e.Plugin && "string" === typeof ww.plugin && ww.plugin.includes("console") ? Nw(xw) : Iw(xw))
            }
        }(dw), ww
    }
    const yw = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Ew = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      fw = new Set(["data-pad-key", "data-pad-repeat"]),
      Jw = new Set(["href", "src", "srcset", "xlink:href"]),
      pw = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      Tw = "img, picture, video";

    function Uw(ww, dw, xw) {
      const sw = ww.toLowerCase();
      return "style" === sw ? dw.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Jw.has(sw) && "A" !== xw.tagName ? nw(ww, dw) : yw.has(sw) || Ew.has(sw) || sw.startsWith("data-pad-") && !fw.has(sw) ? dw : dw.replace(/\S/g, "*")
    }

    function iw(ww) {
      if (!/^(https?:\/\/|\/)/i.test(ww)) return ww;
      let dw;
      try {
        dw = new URL(ww, "https://bloxd.invalid")
      } catch {
        return ww
      }
      const [xw = "", ...sw] = dw.pathname.split("/").slice(1), Kw = `/${xw}${sw.some((ww=>""!==ww))?"/*":""}`;
      return ww.startsWith("/") ? Kw : `${dw.origin}${Kw}`
    }

    function aw(ww) {
      if (ww)
        for (const [dw, xw] of Object.entries(ww)) pw.has(dw) ? delete ww[dw] : "string" === typeof xw && (ww[dw] = iw(xw))
    }

    function Aw(ww) {
      ! function(ww) {
        if (Array.isArray(ww))
          for (const dw of ww) {
            const ww = null === dw || void 0 === dw ? void 0 : dw.data;
            ww && "object" === typeof ww && ("string" === typeof ww.href && (ww.href = iw(ww.href)), ww.payload && "object" === typeof ww.payload && aw(ww.payload))
          }
      }(ww.properties.$snapshot_data), aw(ww.properties), "$screen" === ww.event && String(ww.properties.$screen_name).startsWith("custom: ") && (ww.properties.$screen_name = `custom: ${String(ww.properties.game_analytics_id)}`), aw(ww.properties.$set), aw(ww.properties.$set_once), aw(ww.$set), aw(ww.$set_once)
    }
    const jw = sw.j.map((ww => `.${ww}`)).join(", "),
      hw = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      qw = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      uw = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", jw, hw].join(", ");

    function rw(ww, dw) {
      try {
        if (dw && null === dw.closest(uw)) return ww
      } catch {}
      return "*".repeat(ww.length)
    }

    function lw(ww, dw, xw) {
      if (qw.has(ww.toLowerCase())) try {
        if (!xw || null !== xw.closest(hw)) return "*".repeat(dw.length)
      } catch {
        return "*".repeat(dw.length)
      }
      return nw(ww, dw)
    }
    const kw = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function Qw(ww, dw) {
      return null !== dw && void 0 !== dw && dw.closest(jw) && !dw.closest(hw) ? ww : ww.replace(/\S/g, "*")
    }

    function Rw(ww) {
      const dw = function(ww) {
        return ww.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...kw, Tw].join(", "),
            maskTextSelector: "*",
            maskTextFn: ww.showsChat ? Qw : null,
            maskAttributeFn: Uw,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...kw, (dw = ww.ownOrigins, `img[src^="http"]${dw.map((ww=>`:not([src^="${ww}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ww.showsChat ? hw : `${hw}, ${jw}`,
            maskAttributeFn: lw,
            maskInputFn: ww.showsInputs ? rw : null
          }
        };
        var dw
      }(ww);
      return {
        api_host: ww.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: ww.recordingId,
          isIdentifiedID: !1,
          sessionID: ww.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Ww],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: ww.allowAutomatedBrowsers,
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
        enable_recording_console_log: dw.enable_recording_console_log,
        before_send: dw => {
          const xw = Pw(dw);
          return null === xw || (ww.anonymised && Aw(xw), "$snapshot" === xw.event ? function(ww, dw) {
            const {
              $snapshot_data: xw,
              $window_id: sw
            } = ww.properties;
            try {
              dw({
                windowId: sw,
                events: xw
              })
            } catch (Kw) {
              console.error("Session replay couldn't take a page recording batch.", Kw)
            }
          }(xw, ww.onDomBatch) : ww.onTimelineEvent(xw)), null
        },
        disable_session_recording: !ww.recordDom,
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
          ...dw.session_recording
        }
      }
    }

    function zw() {
      return window.__PosthogExtensions__
    }
    var ew = xw(6369),
      Gw = xw(7453),
      Fw = xw(7465),
      Zw = xw(997),
      Xw = xw(1005),
      Bw = xw(6347),
      Lw = xw(2488),
      gw = xw(14154),
      wd = xw(14150),
      dd = xw(106),
      xd = xw(1019),
      sd = xw(1120),
      Kd = xw(1023),
      od = xw(7486);
    const vd = /^\d{1,10}$/,
      Od = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Wd(ww) {
      return Object.fromEntries(ww.filter((ww => null !== ww[1] && "" !== ww[1])))
    }

    function Sd() {
      var ww;
      const dw = (0, xd.b)();
      return Wd([
        ["device_pixel_ratio", Math.round(100 * (0, Kd.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (ww = ["rec2020", "p3"].find((ww => matchMedia(`(color-gamut: ${ww})`).matches))) && void 0 !== ww ? ww : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, dd.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === dw ? null : dw]
      ])
    }

    function Cd() {
      const ww = (0, dd.getGpuVendor)();
      return Wd([
        ["gpu_vendor", ww],
        ["gpu_family", (0, Xw.y)()],
        ["gpu_class", (0, Zw.r)(ww)],
        ["gpu_model", (0, Xw.B)()]
      ])
    }

    function Hd(ww) {
      return void 0 !== ww && Od.test(ww) ? ww : null
    }
    class bd {
      constructor(ww) {
        this.replay = ww, this.refreshHz = null
      }
      start() {
        Promise.all([(0, wd.c)(), (0, od.w)()]).then((ww => {
          let [dw] = ww;
          this.tag(function(ww) {
            var dw, xw;
            const sw = (0, dd.getOperatingSystem)(),
              Kw = Hd(null === ww || void 0 === ww ? void 0 : ww.platformVersion),
              ow = null === ww ? null : (0, gw.e)(ww),
              vw = Hd(null === ow || void 0 === ow ? void 0 : ow.version),
              Ow = (0, gw.o)({
                os: sw,
                userAgent: navigator.userAgent,
                agent: (0, dd.getUserAgentDetails)(),
                appIosVersion: sd.h,
                hintsPlatformVersion: null !== Kw && void 0 !== Kw ? Kw : void 0
              }),
              Ww = "none" === Ow.source || "frozen_user_agent" === Ow.source ? null : Ow;
            return Wd([
              ["android_model", (0, od.c)()],
              ["cpu_architecture", (0, od.l)()],
              ["os_bitness", "32" === (null === ww || void 0 === ww ? void 0 : ww.bitness) || "64" === (null === ww || void 0 === ww ? void 0 : ww.bitness) ? ww.bitness : null],
              ["browser_full_version", null !== ow && null !== vw ? `${ow.brand.slice(0,40)} ${vw}` : null],
              ["real_os_version", null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.version) && void 0 !== dw ? dw : null],
              ["real_os_version_source", null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.source) && void 0 !== xw ? xw : null],
              ["windows_release", "windows" === sw && null !== Kw ? (0, gw.s)(Kw) : null]
            ])
          }("string" === typeof dw ? null : dw))
        })), Lw.appBridge.ready.then((() => {
          this.tag(function() {
            var ww, dw;
            const xw = null !== (ww = null === (dw = Lw.appBridge.appHello) || void 0 === dw ? void 0 : dw.build) && void 0 !== ww ? ww : "";
            return Wd([
              ["app_version", (0, Gw.b)()],
              ["app_build", vd.test(xw) ? xw : null]
            ])
          }())
        })), (0, Bw.l)((ww => {
          this.onAnalyticsUpdate(ww)
        }))
      }
      onAnalyticsUpdate(ww) {
        const dw = (0, ew.h)(ww, "DC");
        if (void 0 === dw) return;
        const xw = Math.round(dw);
        xw !== this.refreshHz && (this.refreshHz = xw, this.tag(Wd([
          ["refresh_hz", xw],
          ["refresh_hz_band", (0, Fw.m)(xw)]
        ])))
      }
      tag(ww) {
        Object.keys(ww).length > 0 && this.replay.setSessionProperties(ww)
      }
    }
    var md = xw(483),
      Dd = xw(879);

    function Yd() {
      var ww;
      const dw = navigator,
        xw = new Date;
      return {
        local_hour: xw.getHours(),
        local_weekday: xw.getDay(),
        ...dw.hardwareConcurrency ? {
          cpu_cores: dw.hardwareConcurrency
        } : {},
        ...dw.deviceMemory ? {
          device_memory_gb: dw.deviceMemory
        } : {},
        ...null !== (ww = dw.connection) && void 0 !== ww && ww.effectiveType ? {
          network_type: dw.connection.effectiveType
        } : {},
        ...Sd()
      }
    }

    function td(ww) {
      var dw;
      const xw = ww.tags;
      return {
        panel_entry_reason: null !== (dw = xw.recording_reason) && void 0 !== dw ? dw : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === xw.sample_rate ? {} : {
          panel_entry_sample_rate: xw.sample_rate
        }
      }
    }

    function cd(ww, dw) {
      return {
        recording_id: ww.recordingId,
        recording_scopes: ww.scopes.join(","),
        dom_recorded: dw
      }
    }

    function Md(ww, dw) {
      const xw = {};
      for (const [sw, Kw] of Object.entries(dw)) xw[`${ww}${sw}`] = Kw;
      return xw
    }
    var nd = xw(1263),
      Vd = xw(7928);
    class Id {
      constructor(ww) {
        this.options = ww, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ww, dw) {
        this.evictExpired(ww, dw);
        let xw = this.buckets.get(ww);
        var sw, Kw;
        (void 0 === xw || dw - xw.startMs >= this.options.windowMs) && (xw = {
          startMs: dw,
          count: 0,
          suppressed: null !== (sw = null === (Kw = xw) || void 0 === Kw ? void 0 : Kw.suppressed) && void 0 !== sw ? sw : 0
        }, this.buckets.set(ww, xw));
        if (xw.count >= this.options.maxPerWindow) return xw.suppressed++, null;
        xw.count++;
        const ow = xw.suppressed;
        return xw.suppressed = 0, ow
      }
      evictExpired(ww, dw) {
        if (!(dw - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = dw;
          for (const [xw, sw] of this.buckets) {
            const Kw = (dw - sw.startMs) / this.options.windowMs;
            xw !== ww && Kw >= (0 === sw.suppressed ? 1 : 10) && this.buckets.delete(xw)
          }
        }
      }
    }

    function Nd(ww, dw, xw) {
      const sw = new URL(ww);
      return sw.pathname = `${sw.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(dw)}`, sw.searchParams.set("timestamp", String(Math.round(xw - 5e3))), sw.toString()
    }
    class Pd {
      constructor(ww) {
        this.options = ww, this.throttle = new Id({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ww, dw) {
        const xw = Date.now(),
          sw = this.throttle.allow("logged", xw);
        var Kw;
        null !== sw && this.options.captureError(ww.message || ww.name, {
          error_name: ww.name || null,
          error_fingerprint: null !== (Kw = dw.fingerprint) && void 0 !== Kw ? Kw : null,
          suppressed_since_last: sw
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Nd(this.options.dashboardHost, this.options.getSessionId(), xw)
          } : {}
        }
      }
    }

    function yd(ww) {
      return ww < 50 ? "<50" : ww < 100 ? "50-100" : ww < 200 ? "100-200" : ww < 400 ? "200-400" : "400+"
    }
    class Ed {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ww, dw) {
        this.gamesJoined.includes(ww) || this.gamesJoined.push(ww), null === this.firstGame && (this.firstGame = {
          joinedAtMs: dw,
          leftAtMs: null
        })
      }
      gameLeft(ww) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = ww)
      }
      setFlag(ww) {
        return !this.flags.has(ww) && (this.flags.add(ww), !0)
      }
      setFpsTags(ww) {
        this.fpsTags = ww
      }
      addHitch(ww) {
        return !(ww <= this.maxHitchMs) && (this.maxHitchMs = ww, !0)
      }
      addPingSample(ww) {
        const dw = this.pingTags();
        this.pingSumMs += ww, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ww);
        const xw = this.pingTags();
        return (null === dw || void 0 === dw ? void 0 : dw.ping_avg_bucket) !== (null === xw || void 0 === xw ? void 0 : xw.ping_avg_bucket) || (null === dw || void 0 === dw ? void 0 : dw.ping_max_bucket) !== (null === xw || void 0 === xw ? void 0 : xw.ping_max_bucket)
      }
      addUnboundKeyPresses(ww) {
        for (const [xw, sw] of ww) {
          var dw;
          this.unboundKeyPresses.set(xw, (null !== (dw = this.unboundKeyPresses.get(xw)) && void 0 !== dw ? dw : 0) + sw)
        }
      }
      setPointerDevice(ww) {
        const dw = ww !== this.pointerDevice;
        return this.pointerDevice = ww, dw
      }
      toProperties() {
        var ww;
        let dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ww = this.gamesJoined[0]) && void 0 !== ww ? ww : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(dw),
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
        let ww = 0,
          dw = "",
          xw = 0;
        for (const [sw, Kw] of this.unboundKeyPresses) ww += Kw, (Kw > xw || Kw === xw && sw < dw) && (dw = sw, xw = Kw);
        return {
          unbound_key_presses: ww,
          top_unbound_key: dw
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: yd(this.pingSumMs / this.pingSamples),
          ping_max_bucket: yd(this.maxPingMs)
        }
      }
      isQuickQuit(ww) {
        var dw;
        if (null === this.firstGame) return !1;
        const xw = null !== (dw = this.firstGame.leftAtMs) && void 0 !== dw ? dw : ww;
        return null !== xw && xw - this.firstGame.joinedAtMs < sw.r
      }
    }
    var fd = xw(801),
      Jd = xw(499),
      pd = xw(161),
      Td = xw(1390),
      Ud = xw(156),
      Ad = xw(14),
      jd = xw(2826),
      hd = xw(1851),
      qd = xw(17),
      ud = xw(1847),
      rd = xw(1693),
      ld = xw(2109),
      kd = xw(3252),
      Qd = xw(2303),
      Rd = xw(43332),
      zd = xw(43323),
      ed = xw(1760);
    class Gd {
      constructor(ww, dw, xw) {
        this.replay = ww, this.quitContext = dw, this.flows = xw, this.errorThrottle = new Id({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Id({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ww => {
            const dw = ww.error;
            this.captureError("error", ww.message, ww.filename ? `${ww.filename}:${ww.lineno}:${ww.colno}` : null, dw instanceof Error ? dw.name : null, (0, zd.d)(ww))
          })), window.addEventListener("unhandledrejection", (ww => {
            const dw = ww.reason;
            this.captureError("unhandled_rejection", dw instanceof Error ? dw.message : String(dw), null, dw instanceof Error ? dw.name : null, (0, zd.d)(ww))
          })), qd.m.subscribe("unrecoverableError", (ww => {
            this.captureError("unrecoverable", ww, null, null, !0)
          })),
          function(ww) {
            var dw, xw;
            if ("undefined" === typeof PerformanceObserver || null === (dw = null === (xw = PerformanceObserver.supportedEntryTypes) || void 0 === xw ? void 0 : xw.includes("long-animation-frame")) || void 0 === dw || !dw) return;
            let sw = null;
            new PerformanceObserver((dw => {
              for (const ow of dw.getEntries()) {
                var xw, Kw;
                const dw = ow,
                  vw = !(null !== sw && dw.startTime - sw.endMs < 50) || dw.duration >= 3 * (null !== (xw = null === (Kw = sw) || void 0 === Kw ? void 0 : Kw.durationMs) && void 0 !== xw ? xw : 0);
                sw = {
                  endMs: dw.startTime + dw.duration,
                  durationMs: dw.duration
                }, !document.hidden && dw.duration >= 100 && vw && ww({
                  frameMs: dw.duration,
                  mainThreadMs: (0, ed.j)(dw)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((ww => {
            this.onFrameHitch(ww)
          }))
      }
      attachToRender() {
        var ww;
        if (this.attachedToRender) return;
        const dw = (0, rd.Bb)().gameRender();
        if (null === dw) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", dw.renderer]
          ]),
          ...Cd()
        });
        const xw = null !== (ww = dw.contextEvents) && void 0 !== ww ? ww : dw.canvas;
        xw.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), xw.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ww, dw, xw, Kw, ow) {
        const vw = Vw(dw).slice(0, 300);
        ow && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Ow = this.errorThrottle.allow(`${ww}:${vw}`, Date.now());
        null !== Ow && (this.replay.captureClientError(ww, vw, {
          source: xw,
          error_name: Kw,
          suppressed_since_last: Ow
        }), this.replay.addReplayMarker(sw.q.error, {
          kind: ww,
          message: vw
        }))
      }
      onFrameHitch(ww) {
        let {
          frameMs: dw,
          mainThreadMs: xw
        } = ww;
        const sw = this.flows.stay;
        if (null === sw || null === sw.playableAtMs || performance.now() - sw.playableAtMs < 2e3) return;
        (0, Qd.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(dw));
        const Kw = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Kw && this.replay.capture("frame_hitch", {
          cC: Math.round(dw),
          main_thread_ms: Math.round(xw),
          game_name_with_variation: sw.name,
          suppressed_since_last: Kw
        })
      }
    }
    var Fd = xw(10262),
      Zd = xw(486),
      Xd = xw(1428);
    class Bd {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ww, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === dw ? 1 / 0 : ww.indexOf(dw)
      }
      reach(ww) {
        const dw = this.steps.indexOf(ww);
        if (dw > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, dw), null;
        const xw = dw === this.gateIndex ? Math.max(dw, this.heldIndex) : dw;
        return xw <= this.furthestIndex ? null : (this.furthestIndex = xw, xw)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Ld = {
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
    class gd {
      constructor(ww) {
        this.threshold = ww, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ww) {
        const {
          count: dw,
          windowMs: xw
        } = this.threshold;
        if (!this.armed && ww - this.lastAtMs >= xw && (this.armed = !0), this.lastAtMs = ww, !this.armed) return !1;
        for (this.times.push(ww); this.times.length > 0 && ww - this.times[0] >= xw;) this.times.shift();
        return !(this.times.length < dw) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class wx {
      constructor(ww) {
        this.onSignal = ww, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [dw, xw] of Object.entries(Ld)) this.bursts.set(dw, new gd(xw))
      }
      note(ww, dw) {
        if (this.bursts.get(ww).note(dw)) {
          const {
            count: dw,
            windowMs: xw
          } = Ld[ww];
          this.signal(ww, dw, xw)
        }
      }
      checkIdle(ww) {
        let {
          nowMs: dw,
          lastInputAtMs: xw,
          pointerLocked: sw,
          playable: Kw,
          visible: ow
        } = ww;
        dw - (null !== xw && void 0 !== xw ? xw : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && sw && Kw && ow && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const dw = ww && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ww ? 1 : 0),
          frustration_signals: dw.join(",")
        }
      }
      signal(ww, dw, xw) {
        this.signalCount++, this.seen.includes(ww) || this.seen.push(ww), this.onSignal(ww, dw, xw)
      }
    }
    const dx = Fd.f.indexOf("first_input"),
      xx = Fd.f.indexOf("first_move"),
      sx = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class Kx {
      constructor(ww, dw, xw) {
        this.replay = ww, this.quitContext = dw, this.deps = xw, this.ladder = new Bd(Fd.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Id({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new vw(ww), this.frustration = new wx(((ww, dw, xw) => {
          this.onFrustration(ww, dw, xw)
        })), dw.setFlowProperties((ww => this.quitProperties(ww)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ww;
        this.reachStep("page_loaded"), qd.m.subscribe("sessionReplayStayOpened", (ww => {
          this.resendStay(ww)
        })), qd.m.subscribe("pointerLockUpdate", (ww => {
          this.pointerLockChanged(ww)
        })), qd.m.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), qd.m.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), qd.m.subscribe("controlsTutorialShown", (ww => {
          this.controlsTutorialShown(ww)
        })), qd.m.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), qd.m.subscribe("appManagerUpdated|menuStack", (ww => {
          this.menuStackChanged(ww)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ww = (0, Rd.b)()) || void 0 === ww || ww.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ww, dw, xw) {
        const sw = xw && dw === this.lastGameName;
        this.lastGameName = dw, this.stopWatchingMoves();
        const Kw = {
          name: dw,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Bd(Fd.f, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Kw, this.reachStayStep("joined"), ww >= 2 && !sw && this.reachStep("second_game"), Kw
      }
      gamePlayable() {
        const ww = this.currentStay;
        null !== ww && (ww.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ww = this.currentStay;
        null === ww || null === ww.playableAtMs || ww.ladder.furthestStepIndex >= dx || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      rb() {
        var ww, dw, xw;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ww = this.quitContext.getLastInputAtMs()) && void 0 !== ww ? ww : 0, null !== (dw = null === (xw = this.currentStay) || void 0 === xw ? void 0 : xw.playableAtMs) && void 0 !== dw ? dw : 0),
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
          input: sx[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(ww) {
        const dw = this.menuStack;
        this.menuStack = ww;
        const xw = (0, Xd.V)(ww);
        if (null === xw || dw.includes(xw)) return;
        if ("dialog" === xw.kind) return void this.menuOpened(xw.menu, "inventory" === xw.menu ? "first_inventory_open" : null);
        const sw = "pause" === xw.kind || xw.page === Zd.r.SETTINGS;
        this.menuOpened("pause" === xw.kind ? "pause" : xw.page, sw ? "first_settings_open" : null), sw && !(0, Xd.j)(dw) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(ww) {
        ww ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ww) {
        const dw = `controls_tutorial_${ww}`;
        this.activations.has(dw) || (this.activations.add(dw), this.replay.capture("controls_tutorial_shown", {
          tutorial: ww,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ww = this.currentStay;
        null !== ww && ww.unboundKeyPresses < Fd.j && (ww.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: ww.unboundKeyPresses
        }))
      }
      noteFrustration(ww) {
        this.frustration.note(ww, this.deps.now())
      }
      quitProperties(ww) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(ww),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var ww;
        return {
          furthest_step: null !== (ww = this.ladder.furthest) && void 0 !== ww ? ww : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(ww) {
        null !== this.ladder.reach(ww) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(sw.q.step, {
          step: Fd.d.indexOf(ww)
        }))
      }
      resendStay(ww) {
        const dw = this.currentStay;
        var xw;
        null !== dw && dw.name === ww && this.deps.publishStayProgress({
          furthestStep: null !== (xw = dw.ladder.furthest) && void 0 !== xw ? xw : void 0,
          unboundKeyPresses: dw.unboundKeyPresses
        })
      }
      reachStayStep(ww) {
        var dw;
        const xw = null === (dw = this.currentStay) || void 0 === dw ? void 0 : dw.ladder;
        void 0 !== xw && null !== xw.reach(ww) && this.deps.publishStayProgress({
          furthestStep: xw.furthest
        })
      }
      menuOpened(ww, dw) {
        this.replay.capture("menu_opened", {
          menu: ww
        }), null !== dw && this.activate(dw)
      }
      activate(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ww) || (this.activations.add(ww), this.replay.capture(ww, {
          ...dw,
          ...this.timing()
        }))
      }
      timing() {
        var ww, dw;
        const xw = this.deps.now(),
          sw = null !== (ww = null === (dw = this.currentStay) || void 0 === dw ? void 0 : dw.playableAtMs) && void 0 !== ww ? ww : null;
        return {
          ms_since_page_load: Math.round(xw),
          ms_since_playable: null === sw ? null : Math.round(xw - sw)
        }
      }
      onFrustration(ww, dw, xw) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(sw.q.frustration, {
          signal: Fd.e.indexOf(ww)
        });
        const Kw = this.frustrationThrottle.allow(ww, Date.now());
        null !== Kw && this.replay.capture("frustration_signal", {
          signal: ww,
          count: dw,
          window_ms: xw,
          suppressed_since_last: Kw
        })
      }
      watchMoves() {
        var ww, dw;
        if (0 === this.moveSubscriptions.length && (null !== (ww = null === (dw = this.currentStay) || void 0 === dw ? void 0 : dw.ladder.furthestStepIndex) && void 0 !== ww ? ww : 1 / 0) < xx) {
          const ww = () => {
            this.moved()
          };
          this.moveSubscriptions = [qd.m.subscribe("usedKeyboard", ww), qd.m.subscribe("stickMoved", ww)]
        }
      }
      stopWatchingMoves() {
        for (const ww of this.moveSubscriptions) qd.m.unsubscribe(ww);
        this.moveSubscriptions = []
      }
    }
    const ox = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      vx = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function Ox(ww) {
      var dw;
      return null !== (dw = vx.find((dw => ww.includes(dw)))) && void 0 !== dw ? dw : "none"
    }

    function Wx(ww, dw, xw) {
      return null !== ww && dw - ww < xw
    }
    class Sx {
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
      setFlowProperties(ww) {
        this.flowProperties = ww
      }
      noteInput(ww) {
        this.history.lastInputAtMs = ww
      }
      noteHitch(ww) {
        this.history.lastHitchAtMs = ww
      }
      noteDeath(ww) {
        this.history.lastDeathAtMs = ww
      }
      noteError(ww) {
        this.history.lastErrorAtMs = ww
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
      noteAdFinished(ww) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = ww
      }
      noteLoadStep(ww) {
        this.lastLoadStep = ww
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(ww) {
        const dw = function(ww, dw) {
            var xw, sw;
            const Kw = [];
            return Wx(dw.lastHitchAtMs, ww.nowMs, 15e3) && Kw.push("quit_after_hitch"), Wx(dw.lastDeathAtMs, ww.nowMs, 15e3) && Kw.push("quit_after_death"), ww.loading ? Kw.push("quit_during_load") : "page" !== ww.quitFrom || ww.inGame && !ww.menuOpen || Kw.push("quit_in_menu"), Wx(null !== (xw = dw.lastInputAtMs) && void 0 !== xw ? xw : 0, ww.nowMs, 6e4) || Kw.push("quit_idle"), (!0 === dw.adPlaying || Wx(null !== (sw = dw.lastAdFinishedAtMs) && void 0 !== sw ? sw : null, ww.nowMs, 3e4)) && Kw.push("quit_after_ad"), Kw
          }(ww, this.history),
          xw = function(ww, dw) {
            var xw;
            return Wx(dw.lastDeathAtMs, ww, 1e4) || Wx(null !== (xw = dw.lastErrorAtMs) && void 0 !== xw ? xw : null, ww, 1e4)
          }(ww.nowMs, this.history),
          sw = {
            quit_from: ww.quitFrom,
            in_game: ww.inGame,
            quit_reasons: dw.join(","),
            quit_reason: Ox(dw),
            rage_quit: xw,
            ...this.flowProperties(xw)
          };
        var Kw;
        dw.includes("quit_during_load") && (sw.last_load_step = null !== (Kw = this.lastLoadStep) && void 0 !== Kw ? Kw : "none");
        null !== ww.gameName && (sw.game_name_with_variation = ww.gameName, sw.game_name = (0, pd.Ib)(ww.gameName));
        for (const ow of ox) sw[ow] = dw.includes(ow);
        return {
          reasons: dw,
          properties: sw
        }
      }
    }
    class Cx {
      constructor(ww) {
        this.deps = ww, this.quitContext = new Sx, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(ww) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", ww)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(ww) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: ww
        })
      }
      gameLeft(ww) {
        const dw = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          xw = this.switching,
          sw = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ww) return;
        if (xw || (this.loading = !1), dw) return void this.quitContext.forgetGame();
        const Kw = this.quitContext.quit({
          quitFrom: "game",
          gameName: ww,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: sw,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), xw ? this.captureSwitch(Kw) : this.startPendingQuit(Kw)
      }
      gameReplayOpened(ww) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(ww), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: ww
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
      pageHidden(ww) {
        if (this.exited) return;
        this.exited = !0;
        const dw = this.pendingQuit;
        null !== dw && (clearTimeout(dw.timer), this.pendingQuit = null, this.deps.onGameQuit(dw.quit), this.deps.captureOnExit("quit_context", dw.quit.properties, dw.atEpochMs));
        const xw = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          sw = this.quitContext.quit(xw);
        this.inGame && this.deps.onGameQuit(sw), this.deps.captureOnExit("quit_context", {
          ...ww,
          ...sw.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ww) {
        this.resolvePendingQuitAsSwitch();
        const dw = {
          quit: ww,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === dw && (this.pendingQuit = null, this.deps.onGameQuit(ww), this.deps.capture("quit_context", ww.properties, dw.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = dw
      }
      resolvePendingQuitAsSwitch() {
        const ww = this.pendingQuit;
        null !== ww && (clearTimeout(ww.timer), this.pendingQuit = null, "string" === typeof ww.quit.properties.game_name_with_variation && this.captureSwitch(ww.quit))
      }
      captureSwitch(ww) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: ww.properties.game_name_with_variation,
          from_game_name: ww.properties.game_name,
          after_death: ww.reasons.includes("quit_after_death"),
          after_hitch: ww.reasons.includes("quit_after_hitch")
        })
      }
    }
    var Hx = xw(10271);
    class bx {
      constructor(ww) {
        this.replay = ww, this.pointerLockThrottle = new Id({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ww) {
        ww.onUnboundKey((ww => {
          this.onUnboundKey(ww)
        })), ww.onPointerLock((ww => {
          const dw = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== dw && this.replay.capture("pointer_lock_changed", {
            locked: ww,
            in_game: "inGame" === Ad.c.get("gameState"),
            menu_open: (0, Qd.q)(),
            suppressed_since_last: dw
          })
        })), qd.m.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ww) {
        var dw, xw;
        const sw = (0, ud.e)().gameNameWithVariation;
        sw !== this.game && (this.flush(!1), this.game = sw);
        const Kw = null !== (dw = (0, Hx.i)(ww)) && void 0 !== dw ? dw : ww;
        this.counts.set(Kw, (null !== (xw = this.counts.get(Kw)) && void 0 !== xw ? xw : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ww) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const dw = (xw = this.counts, [...xw].sort(((ww, dw) => dw[1] - ww[1] || (ww[0] < dw[0] ? -1 : 1))));
        var xw;
        let sw = 0;
        for (const [, ow] of dw) sw += ow;
        const Kw = {
          key_counts: Object.fromEntries(dw),
          keys: dw.map((ww => {
            let [dw] = ww;
            return dw
          })).join(","),
          top_key: dw[0][0],
          presses: sw,
          game_name: null === this.game ? null : (0, pd.Ib)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ww ? this.replay.captureOnExit("unbound_keys", Kw) : this.replay.capture("unbound_keys", Kw)
      }
    }
    var mx = xw(456);

    function Dx(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = mx.n[ww]) || void 0 === xw ? void 0 : xw.toLowerCase()) && void 0 !== dw ? dw : String(ww)
    }
    class Yx {
      constructor(ww, dw) {
        this.replay = ww, this.quitContext = dw, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ww) {
        if (this.steps.has(ww)) return;
        const dw = performance.now();
        this.steps.set(ww, dw);
        const xw = Dx(ww);
        this.quitContext.noteLoadStep(xw), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: xw,
          step_number: ww,
          ms_since_page_load: Math.round(dw),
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
        let ww = null,
          dw = null;
        for (const [sw, Kw] of [...this.steps].sort(((ww, dw) => ww[1] - dw[1]))) null !== dw && (null === ww || Kw - dw > ww.ms) && (ww = {
          step: sw,
          ms: Kw - dw
        }), dw = Kw;
        const xw = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: xw,
          slowest_load_step: null === ww ? null : Dx(ww.step),
          slowest_load_step_ms: null === ww ? null : Math.round(ww.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var tx = xw(836);
    class cx {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ww) {
        if (this.events++, 0 !== ww.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: dw,
            deltaY: xw
          } = ww;
          0 === dw || 0 === xw || ww.shiftKey || this.diagonals++, 0 !== xw && this.addPixelStep(Math.abs(xw))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(ww) {
        this.pixelEvents++, 0 === this.notch && ww >= 10 && (this.notch = ww), (ww >= 2 && ww === this.previousDelta || this.isWholeNotches(ww)) && this.mouseLikeEvents++, this.previousDelta = ww
      }
      isWholeNotches(ww) {
        if (0 === this.notch || ww < 10) return !1;
        const dw = ww > this.notch ? ww / this.notch : this.notch / ww;
        return Math.abs(dw - Math.round(dw)) < .02
      }
      decide() {
        const ww = this.pixelEvents >= 20,
          dw = this.sawPinchGesture || this.diagonals > 0,
          xw = this.sawPinchGesture || this.diagonals >= 3 || ww && this.mouseLikeEvents <= .3 * this.pixelEvents,
          sw = this.lineEvents >= 3 || ww && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return xw && this.lineEvents > 0 || sw && dw ? "unknown" : xw ? "touchpad" : sw ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class Mx {
      constructor(ww) {
        this.replay = ww, this.classifier = new cx, this.listening = new AbortController
      }
      start() {
        const ww = (0, tx.d)();
        if ("touchOnly" === ww) return;
        const dw = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ww => {
          this.settle(this.classifier.addWheel(ww))
        }), dw), "mouseOnly" === ww && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), dw)
      }
      settle(ww) {
        null !== ww && (this.listening.abort(), this.replay.setPointerDevice(ww))
      }
    }
    const nx = ["keydown", "pointerdown", "touchstart"];

    function Vx() {
      return performance.getEntriesByType("navigation")[0]
    }
    class Ix {
      constructor(ww) {
        this.replay = ww, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ww) {
            var dw;
            let xw = !1;
            const sw = (dw, sw, Kw) => {
              xw || (xw = !0, ww(dw, sw, Kw))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (dw = PerformanceObserver.supportedEntryTypes) && void 0 !== dw && dw.includes("first-input")) {
              const ww = new PerformanceObserver((dw => {
                const [xw] = dw.getEntries();
                ww.disconnect(), sw(xw.name, xw.startTime, !0)
              }));
              return void ww.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Kw = new AbortController,
              ow = ww => {
                Kw.abort(), sw(ww.type, ww.timeStamp, !1)
              };
            for (const vw of nx) window.addEventListener(vw, ow, {
              capture: !0,
              passive: !0,
              signal: Kw.signal
            })
          }(((ww, dw, xw) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ww],
              ["ms_since_page_load", Math.round(dw)],
              ["buffered", xw]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ww, dw) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ww],
          ["ms_since_playable", Math.round(performance.now() - dw)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ww = Vx(),
          dw = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ww ? Math.round(ww.responseStart) : null,
          first_contentful_paint_ms: dw ? Math.round(dw.startTime) : null,
          dom_content_loaded_ms: null !== ww && void 0 !== ww && ww.domContentLoadedEventEnd ? Math.round(ww.domContentLoadedEventEnd) : null,
          transfer_kb: ww ? Math.round(ww.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const xw = () => {
          var ww, dw;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ww = null === (dw = Vx()) || void 0 === dw ? void 0 : dw.loadEventStart) && void 0 !== ww ? ww : performance.now())
          })
        };
        "complete" === document.readyState ? xw() : window.addEventListener("load", xw, {
          once: !0
        })
      }
    }
    class Nx {
      constructor(ww, dw) {
        this.replay = ww, this.quitContext = dw, this.settings = Ad.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        qd.m.subscribe("purchaseStarted", (ww => {
          let {
            product: dw
          } = ww;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: dw
          })
        })), qd.m.subscribe("purchaseEnded", (ww => {
          let {
            outcome: dw
          } = ww;
          this.replay.capture("purchase_ended", {
            outcome: dw
          })
        })), qd.m.subscribe("adRequested", (ww => {
          let {
            adKind: dw,
            provider: xw
          } = ww;
          this.adRequest = {
            adKind: dw,
            provider: xw,
            atMs: performance.now()
          }
        })), qd.m.subscribe("appManagerUpdated|soundOnFromAd", (ww => {
          ww && null !== this.playingAd ? this.onAdFinished() : ww || null !== this.playingAd || this.onAdStarted()
        })), qd.m.subscribe("appManagerUpdated|clientEscMenuOptions", (ww => {
          Ad.c.isApplyingDefaults ? this.settings = ww : this.onSettingsChanged(ww)
        }))
      }
      onAdStarted() {
        var ww, dw;
        const xw = performance.now(),
          sw = null !== this.adRequest && xw - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ww = null === sw || void 0 === sw ? void 0 : sw.adKind) && void 0 !== ww ? ww : "unknown",
          provider: null !== (dw = null === sw || void 0 === sw ? void 0 : sw.provider) && void 0 !== dw ? dw : null,
          startedAtMs: xw
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, xw))
      }
      onAdFinished() {
        const ww = performance.now(),
          dw = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ww), this.replay.capture("ad_finished", {
          ...this.adProperties(dw, ww),
          ad_ms: Math.round(ww - dw.startedAtMs)
        })
      }
      adProperties(ww, dw) {
        return {
          ad_kind: ww.ad_kind,
          provider: ww.provider,
          minutes_since_page_load: Math.floor(dw / 6e4),
          in_game: "inGame" === Ad.c.get("gameState")
        }
      }
      onSettingsChanged(ww) {
        Object.assign(this.pendingSettings, function(ww, dw) {
          const xw = {};
          for (const sw of Object.keys(dw)) ww[sw] !== dw[sw] && (xw[sw] = dw[sw]);
          return xw
        }(this.settings, ww)), this.settings = ww, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function Px(ww) {
      switch ((0, fd.o)(ww)) {
        case Jd.b.DISCORD_GUILD:
          return "discord_guild";
        case Jd.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, fd.D)(ww) ? "public" : "private"
      }
    }
    class yx {
      constructor(ww) {
        this.replay = ww, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new Ix(ww), this.leaves = new Cx({
          capture: (dw, xw, sw) => {
            void 0 === sw ? ww.capture(dw, xw) : ww.captureAt(dw, xw, sw)
          },
          captureOnExit: (dw, xw, sw) => {
            ww.captureOnExit(dw, xw, sw)
          },
          onGameQuit: ww => {
            let {
              reasons: dw,
              properties: xw
            } = ww;
            const sw = xw.game_name_with_variation;
            qd.m.Mb("sessionReplayGameQuit", {
              reasons: dw,
              gameName: "string" === typeof sw ? sw : null
            })
          },
          isMenuOpen: Qd.q,
          isJoinAbandoned: kd.i,
          now: () => performance.now()
        }), this.joinLoad = new Yx(ww, this.leaves.quitContext), this.flows = function(ww, dw) {
          return new Kx(ww, dw, {
            now: () => performance.now(),
            isTouchScreen: () => Ad.c.get("isTouchScreen"),
            getInputDevice: () => Ad.c.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ww => {
              qd.m.Mb("sessionReplayStayProgress", ww)
            }
          })
        }(ww, this.leaves.quitContext), this.health = new Gd(ww, this.leaves.quitContext, this.flows)
      }
      start() {
        const ww = (0, Rd.b)(),
          dw = new bx(this.replay);
        null !== ww && dw.start(ww), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const xw = Ad.c.get("gameState");
        "inGame" === xw ? this.joinConnectedGame() : "loadingScreen" !== xw && "findingLobby" !== xw || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Nx(this.replay, this.leaves.quitContext).start(), new Mx(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, rd.nb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.vI()
        }), 1e3), window.addEventListener("pagehide", (() => {
          dw.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ww => {
          ww.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ww = ww => {
          var dw, xw;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ww.timeStamp), this.flows.input();
          const sw = null !== (dw = null === (xw = this.flows.stay) || void 0 === xw ? void 0 : xw.playableAtMs) && void 0 !== dw ? dw : null;
          this.pageEvents.firstInGameInputSent || null === sw || this.pageEvents.onFirstInGameInput(ww.type, sw)
        };
        for (const dw of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(dw, ww, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        qd.m.subscribe("joinedGame", (ww => {
          let {
            gameNameWithVariation: dw,
            lobbyName: xw
          } = ww;
          (0, kd.i)() || this.onJoinedGame(dw, xw)
        })), qd.m.subscribe("leaveGame", (() => {
          var ww, dw;
          const xw = null !== (ww = null === (dw = this.flows.stay) || void 0 === dw ? void 0 : dw.name) && void 0 !== ww ? ww : null;
          this.onLeftGame(), this.leaves.gameLeft(xw)
        })), qd.m.subscribe("replayViewer|replayLoaded", (() => {
          const ww = this.flows.stay;
          null !== ww && (this.onLeftGame(), this.leaves.gameReplayOpened(ww.name))
        })), qd.m.subscribe("matchmakeAndPlayStepCompleted", (ww => {
          let {
            step: dw
          } = ww;
          this.joinLoad.stepCompleted(dw)
        })), qd.m.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), qd.m.subscribe("joinFailed", (ww => {
          let {
            step: dw,
            severity: xw
          } = ww;
          this.leaves.joinFailed({
            step: dw,
            severity: xw,
            game_name_with_variation: (0, ud.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), qd.m.subscribe("kickedForAfk", (() => {
          var ww, dw;
          this.leaves.kickedForAfk(null !== (ww = null === (dw = this.flows.stay) || void 0 === dw ? void 0 : dw.name) && void 0 !== ww ? ww : null)
        })), qd.m.subscribe("unwantedLeftGame", (ww => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ww.reason,
            can_reconnect: ww.canReconnect,
            automatically_reconnect: ww.automaticallyReconnect,
            requires_refresh: ww.requiresRefresh
          })
        })), qd.m.subscribe("appManagerUpdated|gameState", (ww => {
          "loadingScreen" === ww ? this.leaves.joinStarted() : "findingLobby" === ww ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Ad.c.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ww ? this.onPlayable() : "landingPage" === ww && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), qd.m.subscribe("appManagerUpdated|gameEntrySource", (ww => {
          "autoReconnect" !== ww && "manualReconnect" !== ww || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ww
          })
        })), qd.m.subscribe("sessionReplayPlayerKill", (ww => {
          let {
            killstreak: dw
          } = ww;
          this.replay.capture("player_kill", {
            killstreak: dw
          })
        }))
      }
      onPlayable() {
        (0, kd.i)() || (0, ud.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, ud.f)()) return;
        const {
          gameNameWithVariation: ww,
          lobbyName: dw
        } = (0, ud.e)();
        null !== ww && null !== dw ? this.onJoinedGame(ww, dw) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ww, dw) {
        this.replay.takeFullSnapshot();
        const xw = (0, fd.D)(dw),
          sw = Ad.c.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ww, "autoReconnect" === sw || "manualReconnect" === sw), "inGame" === Ad.c.get("gameState") && this.flows.gamePlayable();
        const Kw = ld.clientSidePartyStateManager.getPartyInformation(),
          ow = {
            game_name: (0, pd.Ib)(ww),
            game_name_with_variation: ww,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Td.g)(ww, xw),
            is_custom_game: (0, Ud.m)(ww),
            lobby_type: Px(dw),
            in_party: null !== Kw,
            party_size: null === Kw ? 0 : Kw.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ww, ow), this.replay.capture("game_joined", {
          ...ow,
          entry_source: sw
        }), this.replay.capture("$screen", {
          $screen_name: ow.is_custom_game ? `custom: ${ow.game_analytics_id}` : ow.game_name
        }), this.subscribeToDeaths(ww)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const ww = this.flows.stay;
        null !== ww && (this.replay.capture("game_left", {
          game_name_with_variation: ww.name,
          duration_ms: Date.now() - ww.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(ww) {
        this.unsubscribeDeaths();
        let dw = !0;
        this.unsubscribeDeaths = jd.gameBridge.subscribe("localPlayerAliveSet", (xw => {
          const Kw = dw && !xw;
          if (dw = xw, Kw) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [dw, xw, Kw] = jd.gameBridge.lookup("localPos", null), ow = {
              x: Math.round(dw),
              y: Math.round(xw),
              z: Math.round(Kw)
            }, vw = this.flows.stay, Ow = null === vw ? {} : {
              death_number: ++vw.deaths,
              seconds_since_join: Math.round((Date.now() - vw.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...ow,
              game_name_with_variation: ww,
              ...Ow
            }), this.replay.addReplayMarker(sw.q.death, ow)
          }
        }))
      }
      vI() {
        this.health.attachToRender();
        const ww = performance.now(),
          dw = ww - this.lastTickMs,
          xw = dw <= 5e3,
          Kw = this.flows.stay;
        if (null !== Kw && null !== Kw.playableAtMs && !document.hidden && xw && Kw.visiblePlayedMs < 6e4 && (Kw.visiblePlayedMs += dw, Kw.visiblePlayedMs >= 6e4)) {
          const dw = Math.round(ww);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Kw.name,
            ms_since_page_load: dw,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: dw
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.rb();
        const ow = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(ow && xw && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / dw : null);
        const vw = ow ? (0, hd.g)() : null;
        var Ow;
        (null !== vw && this.replay.addPingSample(vw), this.framesThisTick = 0, this.lastTickMs = ww, this.ticks++, this.ticks % 2 === 0) && (ow && (this.inputSinceActiveMarker || !0 === (null === (Ow = (0, Rd.b)()) || void 0 === Ow ? void 0 : Ow.isHeld())) && this.replay.addReplayMarker(sw.q.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var Ex = xw(43279),
      fx = xw(1600),
      Jx = xw(1584),
      px = xw(43282),
      Tx = xw(43374);

    function Ux(ww) {
      return ww.map((ww => {
        let {
          event: dw
        } = ww;
        return dw.uuid
      }))
    }

    function ix(ww) {
      return ww.length + 64
    }
    async function ax() {
      return new Response("{}")
    }

    function Ax(ww, dw, xw, sw) {
      return px.e.fetch(ww, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: dw,
        signal: (0, fx.q)(3e4)
      }, xw, void 0, sw)
    }
    class jx {
      constructor(ww) {
        var dw, xw, sw, Kw;
        let ow = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ww, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (dw = ow.url) && void 0 !== dw ? dw : `${Jx.clientSideServerUrls.indexUrl}${Ex.n}`, this.post = null !== (xw = ow.post) && void 0 !== xw ? xw : Ax, this.isHidden = null !== (sw = ow.isHidden) && void 0 !== sw ? sw : () => "hidden" === document.visibilityState, this.journal = null !== (Kw = ow.journal) && void 0 !== Kw ? Kw : null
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
      add(ww) {
        var dw;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const xw = function(ww) {
            const dw = {
              ...ww.properties
            };
            return void 0 !== ww.$set && (dw.$set = {
              ...ww.properties.$set,
              ...ww.$set
            }), void 0 !== ww.$set_once && (dw.$set_once = {
              ...ww.$set_once,
              ...ww.properties.$set_once
            }), void 0 !== ww.$unset && (dw.$unset = ww.$unset), {
              uuid: ww.uuid,
              event: ww.event,
              timestampMs: ww.timestamp.getTime(),
              properties: JSON.stringify(dw)
            }
          }(ww),
          sw = (0, px.h)(JSON.stringify(xw));
        xw.properties.length > Ex.l || xw.event.length > Ex.i || ix(this.uploadToken) + sw > Ex.d ? console.warn(`Session replay timeline event ${xw.event.slice(0,Ex.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: xw,
          bytes: sw,
          attempts: 0
        }), null === (dw = this.journal) || void 0 === dw || dw.timelineQueued(xw), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ww, dw) => ww.event.timestampMs - dw.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ww = this.takeBatch();
          this.refusedTokens.has(ww.uploadToken) ? this.settle(ww, ww.events) : this.send(ww, this.unloading || this.isHidden())
        }
      }
      settle(ww, dw) {
        var xw;
        ww.journalled && dw.length > 0 && (null === (xw = this.journal) || void 0 === xw || xw.timelineSettled(Ux(dw)))
      }
      rejournal(ww, dw) {
        if (!ww.journalled) {
          ww.journalled = !0;
          for (const {
              event: ww
            }
            of dw) {
            var xw;
            null === (xw = this.journal) || void 0 === xw || xw.timelineQueued(ww)
          }
        }
      }
      trimToCap() {
        var ww;
        let dw = this.retries.length + this.queue.length - 1e3;
        if (dw <= 0) return void(this.overflowWarned = !1);
        const xw = Math.min(dw, this.retries.length),
          sw = this.retries.splice(0, xw);
        dw -= xw, sw.push(...this.queue.splice(0, dw)), null === (ww = this.journal) || void 0 === ww || ww.timelineSettled(Ux(sw)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ww = this.queue.shift(),
          dw = [ww];
        let xw = ix(ww.uploadToken) + ww.bytes;
        for (; this.queue.length > 0 && dw.length < Ex.f && this.queue[0].uploadToken === ww.uploadToken && xw + this.queue[0].bytes <= 32768;) {
          const ww = this.queue.shift();
          dw.push(ww), xw += ww.bytes
        }
        return {
          uploadToken: ww.uploadToken,
          events: dw,
          journalled: !0
        }
      }
      async send(ww, dw) {
        const xw = await this.sendOnce(ww, dw ? dw => {
          dw ? (this.settle(ww, ww.events), ww.journalled = !1) : this.rejournal(ww, ww.events)
        } : void 0);
        if ("refused" === xw && this.refusedTokens.add(ww.uploadToken), "retryLater" !== xw) return void this.settle(ww, ww.events);
        const sw = [],
          Kw = [];
        for (const ow of ww.events)(++ow.attempts < 3 ? sw : Kw).push(ow);
        Kw.length > 0 && (this.settle(ww, Kw), console.error(`Session replay timeline: dropped ${Kw.length} events after 3 attempts.`)), this.rejournal(ww, sw), this.retries.push(...sw), this.trimToCap()
      }
      async sendOnce(ww, dw) {
        const xw = {
            uploadToken: ww.uploadToken,
            sentAtMs: Date.now(),
            events: ww.events.map((ww => ww.event))
          },
          sw = JSON.stringify(xw);
        let Kw, ow;
        try {
          Kw = await this.post(this.url, sw, (0, px.h)(sw), dw), ow = await (0, Tx.e)(Kw)
        } catch (vw) {
          return console.warn("Session replay timeline upload failed.", vw), "retryLater"
        }
        return "dropped" === ow.outcome ? console.error(`Session replay timeline upload failed with ${Kw.status}; dropped ${ww.events.length} events.`) : "refused" === ow.outcome && console.warn(`Session replay timeline refused: ${ow.reason}; dropping this recording's events.`), ow.outcome
      }
    }
    var hx = xw(43257),
      qx = xw(7896),
      ux = xw(1696);
    class rx {
      constructor(ww) {
        var dw;
        this.tags = new Ed, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new vw(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: xw
        } = ww;
        this.onDomBatch = ww.onDomBatch;
        const Ow = null !== ww.onDomBatch;
        Ow && this.patchRecorder(), this.timeline = new jx(xw.uploadToken, ww.dryRun ? {
            post: ax
          } : {
            journal: ww.timelineJournal
          }), this.timeline.start(),
          function(ww) {
            const dw = {
                supportedCompression: [Kw.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              xw = window;
            xw._POSTHOG_REMOTE_CONFIG = {
              ...xw._POSTHOG_REMOTE_CONFIG,
              [ww]: {
                config: dw
              }
            }
          }(ww.posthog.projectApiKey), Kw.i.init(ww.posthog.projectApiKey, Rw({
            apiHost: ww.posthog.apiHost,
            recordingId: xw.recordingId,
            recordDom: Ow,
            ownOrigins: [window.location.origin, new URL(Jx.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: xw.anonymised,
            showsChat: (0, sw.D)(xw),
            showsInputs: (0, sw.E)(xw),
            allowAutomatedBrowsers: (0, qx.e)((0, qx.m)(), !1),
            onTimelineEvent: ww => {
              this.timeline.add(ww), "$pageview" === ww.event && ww.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ww.properties.$current_url
              })
            },
            onDomBatch: ww => {
              this.takeDomBatch(ww)
            }
          })), Ow && Kw.i.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = xw.recordingId, Kw.i.onSessionId((ww => {
            ww !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ww} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ww, dw) {
            const {
              recording: xw
            } = ww, sw = {
              ...xw.tags,
              site_used: Dd.siteUsed,
              subsite_used: null !== Dd.subsiteUsed && void 0 !== Dd.subsiteUsed ? Dd.subsiteUsed : "",
              is_iframed: Dd.isIframed,
              entry_path: location.pathname,
              ...Yd(),
              ...cd(xw, dw),
              client_build: md.e
            };
            Kw.i.register(sw), null !== ww.videoStatus && Kw.i.register({
              replay_video_status: ww.videoStatus
            }), Kw.i.setPersonProperties(sw, {
              ...Md("initial_", sw),
              ...td(xw)
            })
          }(ww, Ow), new bd(this).start(),
          function(ww) {
            if (ww) return;
            const dw = ww => {
                Kw.i.register({
                  replay_visit_key: (0, Vd.f)(ww)
                })
              },
              xw = (0, nd.v)();
            null !== xw && dw(xw), (0, nd.r)(dw)
          }(xw.anonymised), this.fpsMonitor = new ow.c({
            onEpisodeStarted: ww => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ww)
              }), qd.m.Mb("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ww => {
              this.capture("low_fps_episode", {
                duration_ms: ww.durationMs,
                min_fps: ww.minFps,
                avg_fps: ww.avgFps
              }), qd.m.Mb("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Pd({
            dashboardHost: null !== (dw = ww.posthog.dashboardHost) && void 0 !== dw ? dw : ww.posthog.apiHost,
            recordingId: xw.recordingId,
            getSessionId: () => Kw.i.get_session_id(),
            domRecorded: Ow,
            captureError: (ww, dw) => {
              this.captureClientError("logged", ww, dw)
            }
          }), (0, ux.annotateLoggedErrors)(((ww, dw) => this.errorLogLink.annotate(ww, dw))), new yx(this).start()
      }
      capture(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Kw.i.capture(ww, dw)
      }
      captureAt(ww, dw, xw) {
        Kw.i.capture(ww, dw, {
          timestamp: new Date(xw)
        })
      }
      captureOnExit(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Kw.i.capture(ww, dw, {
          timestamp: new Date(xw)
        })
      }
      captureClientError(ww, dw, xw) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ww,
          message: Vw(dw).slice(0, 300),
          source: null,
          error_name: null,
          ...xw
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ww = performance.now() + 1500,
          dw = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ww) && clearInterval(dw)
          }), 100)
      }
      setVideoStatus(ww, dw) {
        Kw.i.register({
          replay_video_status: ww
        });
        const xw = "stopped_cellular" === ww ? "cellular" : "stopped_error" === ww ? "error" : null;
        null !== xw ? (this.capture("replay_video_stopped", {
          reason: xw,
          detail: null === dw ? null : Vw(dw).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: xw
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ww, dw) {
        this.heldMarkers.add(sw.q.videoPaused, {
          paused: ww,
          grabMs: Math.round(10 * dw) / 10
        })
      }
      stopDomRecording() {
        Kw.i.stopSessionRecording(), Kw.i.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Kw.i.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ww) {
        null !== this.onDomBatch ? this.onDomBatch(ww) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ww;
        return !(null === (ww = Kw.i.sessionRecording) || void 0 === ww || !ww.started) && (zw().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ww = zw().rrwebPlugins,
            dw = ww.getRecordConsolePlugin;
          ww.getRecordConsolePlugin = () => dw({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ww = zw().rrweb.record,
          dw = ww.takeFullSnapshot;
        ww.takeFullSnapshot = ww => {
          dw(ww), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(sw.q.clock, {
          epochMs: (0, hx.c)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ww, dw) {
        this.clockMarked && ww % dw !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ww) {
        var dw, xw;
        let sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Kw.i.sessionRecordingStarted()) && null !== (dw = null === (xw = Kw.i.sessionRecording) || void 0 === xw ? void 0 : xw.tryAddCustomEvent(ww, sw)) && void 0 !== dw && dw
      }
      gameJoined(ww, dw) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(dw), Kw.i.register(dw), this.firstGameJoined || (this.firstGameJoined = !0, Kw.i.setPersonProperties(void 0, {
          first_game_ever: dw.game_name,
          first_game_ever_with_variation: dw.game_name_with_variation,
          first_game_ever_analytics_id: dw.game_analytics_id
        })), this.tags.gameJoined(ww, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(ww) {
        this.tags.setFlag(ww) && this.updateTags()
      }
      addHitch(ww) {
        this.tags.addHitch(ww) && this.updateTags()
      }
      setSessionProperties(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Kw.i.register(ww), dw && Kw.i.setPersonProperties(ww)
      }
      addPingSample(ww) {
        this.tags.addPingSample(ww) && this.updateTags()
      }
      addFpsSample(ww) {
        this.fpsMonitor.addSample(ww, Date.now());
        const dw = this.fpsMonitor.getTags();
        null !== dw && (this.tags.setFpsTags(dw), this.updateTags())
      }
      addUnboundKeyPresses(ww) {
        this.tags.addUnboundKeyPresses(ww), this.updateTags()
      }
      setPointerDevice(ww) {
        this.tags.setPointerDevice(ww) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ww = this.tags.toProperties(),
          dw = JSON.stringify(ww);
        dw !== this.lastTagsJson && (this.lastTagsJson = dw, Kw.i.register(ww), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Kw.i.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ww of this.gameContextKeys) Kw.i.unregister(ww);
        this.gameContextKeys = []
      }
    }
  },
  43257: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    const sw = 20;
    let Kw = Date.now() - performance.now();

    function ow() {
      const ww = performance.now(),
        dw = Date.now();
      return Math.abs(dw - (ww + Kw)) > sw && (Kw = dw - ww), ww + Kw
    }
  },
  43282: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => vw,
      h: () => ow
    });
    var sw = xw(2399);
    const Kw = 32768;

    function ow(ww) {
      return (new TextEncoder).encode(ww).byteLength
    }
    const vw = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ww, dw, xw, Kw, ow) {
        if (this.inFlightBytes + xw > 49152) return await fetch(ww, dw);
        this.inFlightBytes += xw, this.countLabel(Kw, 1), null === ow || void 0 === ow || ow(!0);
        const vw = () => {
          this.inFlightBytes -= xw, this.countLabel(Kw, -1)
        };
        let Ow;
        try {
          Ow = await fetch(ww, {
            ...dw,
            keepalive: !0
          })
        } catch (Sw) {
          var Ww;
          if (vw(), null !== (Ww = dw.signal) && void 0 !== Ww && Ww.aborted || (0, sw.d)()) throw Sw;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Sw), null === ow || void 0 === ow || ow(!1), await fetch(ww, dw)
        }
        return vw(), Ow
      }
      isInFlight(ww) {
        var dw;
        return (null !== (dw = this.inFlightLabels.get(ww)) && void 0 !== dw ? dw : 0) > 0
      }
      sendBeacon(ww, dw) {
        const xw = ow(dw);
        return !(this.inFlightBytes + xw > 57344) && this.beaconSent(navigator.sendBeacon(ww, new Blob([dw], {
          type: "text/plain"
        })), xw)
      }
      sendUploadBeacon(ww, dw, xw) {
        return !(this.inFlightBytes + xw > 40960) && this.beaconSent(navigator.sendBeacon(ww, dw), xw)
      }
      countLabel(ww, dw) {
        var xw;
        void 0 !== ww && this.inFlightLabels.set(ww, (null !== (xw = this.inFlightLabels.get(ww)) && void 0 !== xw ? xw : 0) + dw)
      }
      beaconSent(ww, dw) {
        return ww && (this.inFlightBytes += dw, setTimeout((() => {
          this.inFlightBytes -= dw
        }), 1e4)), ww
      }
    }
  },
  43374: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => Ow,
      i: () => vw
    });
    var sw = xw(43282),
      Kw = xw(1600);
    const ow = 3e4;

    function vw(ww, dw, xw, Kw) {
      const ow = (0, sw.h)(JSON.stringify({
          uploadToken: ww,
          sentAtMs: Kw,
          events: []
        })),
        vw = [];
      let Ow = [],
        Ww = ow;
      for (const Sw of dw) {
        const dw = (0, sw.h)(JSON.stringify(Sw)) + 1;
        Ow.length > 0 && (Ow.length >= xw.maxEvents || Ww + dw > xw.maxBodyBytes) && (vw.push({
          uploadToken: ww,
          sentAtMs: Kw,
          events: Ow
        }), Ow = [], Ww = ow), Ow.push(Sw), Ww += dw
      }
      return Ow.length > 0 && vw.push({
        uploadToken: ww,
        sentAtMs: Kw,
        events: Ow
      }), vw
    }
    async function Ow(ww) {
      if (!ww.ok) return {
        outcome: 408 === ww.status || 429 === ww.status || ww.status >= 500 ? "retryLater" : "dropped"
      };
      const dw = await ww.json();
      return "rejected" in dw ? {
        outcome: dw.retryable ? "retryLater" : "refused",
        reason: dw.reason
      } : {
        outcome: "sent"
      }
    }
    async function Ww(ww, dw, xw) {
      const sw = (0, Kw.q)(ow);
      try {
        const ow = await fetch(ww, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(dw),
            signal: void 0 === xw ? sw : (0, Kw.k)([sw, xw])
          }),
          {
            outcome: vw,
            reason: Ww
          } = await Ow(ow);
        return "refused" === vw || "dropped" === vw ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ww&&void 0!==Ww?Ww:ow.status}`), vw) : "sent" === vw ? "uploaded" : "retryLater"
      } catch (vw) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", vw), "retryLater"
      }
    }
  },
  14150: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    let sw = null;

    function Kw() {
      return sw ??= (async () => {
        try {
          const ww = navigator.userAgentData;
          return void 0 === ww ? "none (the browser has none)" : await ww.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ww) {
          return `failed (${String(ww)})`
        }
      })(), sw
    }
  },
  43279: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      f: () => ow,
      i: () => vw,
      l: () => Ow,
      n: () => sw
    });
    const sw = "/index/replay/timeline",
      Kw = 102400,
      ow = 100,
      vw = 64,
      Ow = 32768
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);