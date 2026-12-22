export const id = 70;
export const ids = [70];
export const modules = {
  10469: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      f: () => jk,
      h: () => Hk,
      i: () => xk,
      m: () => Jk
    });
    var Qk = Gk(1034);
    const hk = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      ck = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function xk(kk) {
      if ("ios" === kk.os) return function(kk) {
        if (null !== kk.appIosVersion) return {
          version: kk.appIosVersion,
          source: "ios_app"
        };
        const mk = (0, Qk.h)(kk.userAgent);
        if (null !== mk) return {
          version: mk,
          source: "in_app_browser"
        };
        const {
          browser: Gk,
          os: hk
        } = kk.agent;
        if ("Safari" === Gk.name && Gk.version) return {
          version: Gk.version,
          source: "safari"
        };
        const ck = hk.version;
        if ("iOS" !== hk.name || !ck) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [xk, Hk = 0] = ck.split(".").map(Number);
        return xk < 18 || 18 === xk && Hk < 6 ? {
          version: ck,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${ck}, frozen from iOS 26`
        }
      }(kk);
      const mk = kk.hintsPlatformVersion;
      if (mk) return {
        version: mk,
        source: "client_hints"
      };
      const Gk = kk.agent.os.version;
      return Gk ? {
        version: Gk,
        source: hk.has(Gk) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Hk(kk) {
      const mk = xk(kk);
      if ("none" === mk.source) return mk.why ? `? (${mk.why})` : "?";
      const Gk = "client_hints" === mk.source && "windows" === kk.os ? `${Jk(mk.version)}, ` : "";
      return `${mk.version} (${Gk}${ck[mk.source]})`
    }

    function Jk(kk) {
      const mk = parseInt(kk, 10);
      return mk >= 13 ? "Windows 11" : mk >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function dk(kk) {
      var mk;
      return (null !== (mk = kk.fullVersionList) && void 0 !== mk ? mk : []).filter((kk => {
        let {
          brand: mk
        } = kk;
        return !/not.a.brand/i.test(mk)
      }))
    }

    function Zk(kk) {
      var mk;
      const Gk = dk(kk),
        Qk = null !== (mk = Gk.find((kk => {
          let {
            brand: mk
          } = kk;
          return "Chromium" !== mk
        }))) && void 0 !== mk ? mk : Gk[0];
      return null !== Qk && void 0 !== Qk ? Qk : null
    }

    function jk(kk) {
      const mk = dk(kk).map((kk => {
        let {
          brand: mk,
          version: Gk
        } = kk;
        return `${mk} ${Gk}`
      }));
      return `${kk.platform} ${kk.platformVersion||"?"}, ${mk.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
    }
  },
  42881: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      ReplayPostHog: () => OG
    });
    var Qk = Gk(5744),
      hk = Gk(42884),
      ck = Gk(42871);
    class xk {
      constructor(kk) {
        this.replay = kk, this.unsent = []
      }
      add(kk, mk) {
        this.unsent.push({
          tag: kk,
          payload: mk
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Hk = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Jk = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      dk = "redacted",
      Zk = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      jk = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Mk = /\/play\//i,
      nk = /lobby|party/i;

    function ek(kk) {
      try {
        return decodeURIComponent(kk)
      } catch {
        return null
      }
    }

    function Xk(kk) {
      const mk = kk.includes("%") ? ek(kk) : null;
      if (null === mk || mk === kk) return kk;
      let Gk = Uk(`?${mk}`).slice(1);
      return Gk === mk && (Gk = Xk(mk)), Gk === mk ? kk : encodeURIComponent(Gk)
    }

    function Uk(kk) {
      return kk.includes("=") || Mk.test(kk) ? kk.replace(Zk, ((kk, mk, Gk, Qk) => {
        var hk;
        const ck = (null !== (hk = ek(Gk)) && void 0 !== hk ? hk : Gk).toLowerCase();
        if (Hk.has(ck)) return `${mk}${Gk}=${dk}`;
        if (Jk.has(ck) && "" !== Qk) return `${mk}${Gk}=<masked>`;
        const xk = Xk(Qk);
        return xk === Qk ? kk : `${mk}${Gk}=${xk}`
      })).replace(jk, `$1${dk}`) : kk
    }
    const gk = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function lk(kk, mk) {
      return gk.has(kk.toLowerCase()) ? Uk(mk) : mk
    }

    function pk(kk) {
      return nk.test(kk) ? dk : Uk(kk)
    }

    function qk(kk) {
      if (kk)
        for (const [mk, Gk] of Object.entries(kk)) "string" === typeof Gk && (kk[mk] = Uk(Gk))
    }

    function Ck(kk) {
      var mk;
      Array.isArray(kk.payload) && (kk.payload = (mk = kk.payload).some((kk => "string" === typeof kk && nk.test(kk))) ? [JSON.stringify(dk)] : mk.map((kk => "string" === typeof kk ? Uk(kk) : kk))), Array.isArray(kk.trace) && (kk.trace = kk.trace.map((kk => "string" === typeof kk ? Uk(kk) : kk)))
    }

    function Rk(kk) {
      if (null === kk) return null;
      const mk = kk.properties.$snapshot_data;
      return qk(kk.properties), qk(kk.properties.$set), qk(kk.properties.$set_once), qk(kk.$set), qk(kk.$set_once),
        function(kk) {
          if (Array.isArray(kk))
            for (const mk of kk) {
              const kk = null === mk || void 0 === mk ? void 0 : mk.data;
              if (!kk || "object" !== typeof kk) continue;
              "string" === typeof kk.href && (kk.href = Uk(kk.href));
              const Gk = kk.payload;
              Gk && "object" === typeof Gk && (mk.type === Qk.b.Plugin && "string" === typeof kk.plugin && kk.plugin.includes("console") ? Ck(Gk) : qk(Gk))
            }
        }(mk), kk
    }
    const Pk = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Lk = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      ik = new Set(["data-pad-key", "data-pad-repeat"]),
      Ik = new Set(["href", "src", "srcset", "xlink:href"]),
      Tk = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      vk = "img, picture, video";

    function Sk(kk, mk, Gk) {
      const Qk = kk.toLowerCase();
      return "style" === Qk ? mk.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Ik.has(Qk) && "A" !== Gk.tagName ? lk(kk, mk) : Pk.has(Qk) || Lk.has(Qk) || Qk.startsWith("data-pad-") && !ik.has(Qk) ? mk : mk.replace(/\S/g, "*")
    }

    function uk(kk) {
      if (!/^(https?:\/\/|\/)/i.test(kk)) return kk;
      let mk;
      try {
        mk = new URL(kk, "https://bloxd.invalid")
      } catch {
        return kk
      }
      const [Gk = "", ...Qk] = mk.pathname.split("/").slice(1), hk = `/${Gk}${Qk.some((kk=>""!==kk))?"/*":""}`;
      return kk.startsWith("/") ? hk : `${mk.origin}${hk}`
    }

    function Dk(kk) {
      if (kk)
        for (const [mk, Gk] of Object.entries(kk)) Tk.has(mk) ? delete kk[mk] : "string" === typeof Gk && (kk[mk] = uk(Gk))
    }

    function ak(kk) {
      ! function(kk) {
        if (Array.isArray(kk))
          for (const mk of kk) {
            const kk = null === mk || void 0 === mk ? void 0 : mk.data;
            kk && "object" === typeof kk && ("string" === typeof kk.href && (kk.href = uk(kk.href)), kk.payload && "object" === typeof kk.payload && Dk(kk.payload))
          }
      }(kk.properties.$snapshot_data), Dk(kk.properties), "$screen" === kk.event && String(kk.properties.$screen_name).startsWith("custom: ") && (kk.properties.$screen_name = `custom: ${String(kk.properties.game_analytics_id)}`), Dk(kk.properties.$set), Dk(kk.properties.$set_once), Dk(kk.$set), Dk(kk.$set_once)
    }
    const wk = Qk.i.map((kk => `.${kk}`)).join(", "),
      Ek = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      Yk = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      Ok = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", wk, Ek].join(", ");

    function Kk(kk, mk) {
      try {
        if (mk && null === mk.closest(Ok)) return kk
      } catch {}
      return "*".repeat(kk.length)
    }

    function bk(kk, mk, Gk) {
      if (Yk.has(kk.toLowerCase())) try {
        if (!Gk || null !== Gk.closest(Ek)) return "*".repeat(mk.length)
      } catch {
        return "*".repeat(mk.length)
      }
      return lk(kk, mk)
    }
    const tk = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function Bk(kk, mk) {
      return null !== mk && void 0 !== mk && mk.closest(wk) && !mk.closest(Ek) ? kk : kk.replace(/\S/g, "*")
    }

    function Nk(kk) {
      const mk = function(kk) {
        return kk.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...tk, vk].join(", "),
            maskTextSelector: "*",
            maskTextFn: kk.showsChat ? Bk : null,
            maskAttributeFn: Sk,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...tk, (mk = kk.ownOrigins, `img[src^="http"]${mk.map((kk=>`:not([src^="${kk}/"])`)).join("")}`)].join(", "),
            maskTextSelector: kk.showsChat ? Ek : `${Ek}, ${wk}`,
            maskAttributeFn: bk,
            maskInputFn: kk.showsInputs ? Kk : null
          }
        };
        var mk
      }(kk);
      return {
        api_host: kk.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: kk.recordingId,
          isIdentifiedID: !1,
          sessionID: kk.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Jk],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: kk.allowAutomatedBrowsers,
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
        enable_recording_console_log: mk.enable_recording_console_log,
        before_send: mk => {
          const Gk = Rk(mk);
          return null === Gk || (kk.anonymised && ak(Gk), "$snapshot" === Gk.event ? function(kk, mk) {
            const {
              $snapshot_data: Gk,
              $window_id: Qk
            } = kk.properties;
            try {
              mk({
                windowId: Qk,
                events: Gk
              })
            } catch (hk) {
              console.error("Session replay couldn't take a page recording batch.", hk)
            }
          }(Gk, kk.onDomBatch) : kk.onTimelineEvent(Gk)), null
        },
        disable_session_recording: !kk.recordDom,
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
          ...mk.session_recording
        }
      }
    }

    function Wk() {
      return window.__PosthogExtensions__
    }
    var Vk = Gk(5828),
      zk = Gk(6795),
      Ak = Gk(6810),
      yk = Gk(939),
      Fk = Gk(948),
      fk = Gk(5812),
      rk = Gk(2231),
      sk = Gk(10469),
      km = Gk(10465),
      mm = Gk(110),
      Gm = Gk(952),
      Qm = Gk(1048),
      hm = Gk(960),
      cm = Gk(6829);
    const xm = /^\d{1,10}$/,
      Hm = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Jm(kk) {
      return Object.fromEntries(kk.filter((kk => null !== kk[1] && "" !== kk[1])))
    }

    function dm() {
      var kk;
      const mk = (0, Gm.b)();
      return Jm([
        ["device_pixel_ratio", Math.round(100 * (0, hm.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (kk = ["rec2020", "p3"].find((kk => matchMedia(`(color-gamut: ${kk})`).matches))) && void 0 !== kk ? kk : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, mm.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === mk ? null : mk]
      ])
    }

    function Zm() {
      const kk = (0, mm.getGpuVendor)();
      return Jm([
        ["gpu_vendor", kk],
        ["gpu_family", (0, Fk.x)()],
        ["gpu_class", (0, yk.q)(kk)],
        ["gpu_model", (0, Fk.A)()]
      ])
    }

    function jm(kk) {
      return void 0 !== kk && Hm.test(kk) ? kk : null
    }
    class Mm {
      constructor(kk) {
        this.replay = kk, this.refreshHz = null
      }
      start() {
        Promise.all([(0, km.b)(), (0, cm.m)()]).then((kk => {
          let [mk] = kk;
          this.tag(function(kk) {
            var mk, Gk;
            const Qk = (0, mm.getOperatingSystem)(),
              hk = jm(null === kk || void 0 === kk ? void 0 : kk.platformVersion),
              ck = null === kk ? null : (0, sk.c)(kk),
              xk = jm(null === ck || void 0 === ck ? void 0 : ck.version),
              Hk = (0, sk.i)({
                os: Qk,
                userAgent: navigator.userAgent,
                agent: (0, mm.getUserAgentDetails)(),
                appIosVersion: Qm.p,
                hintsPlatformVersion: null !== hk && void 0 !== hk ? hk : void 0
              }),
              Jk = "none" === Hk.source || "frozen_user_agent" === Hk.source ? null : Hk;
            return Jm([
              ["android_model", (0, cm.b)()],
              ["cpu_architecture", (0, cm.f)()],
              ["os_bitness", "32" === (null === kk || void 0 === kk ? void 0 : kk.bitness) || "64" === (null === kk || void 0 === kk ? void 0 : kk.bitness) ? kk.bitness : null],
              ["browser_full_version", null !== ck && null !== xk ? `${ck.brand.slice(0,40)} ${xk}` : null],
              ["real_os_version", null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.version) && void 0 !== mk ? mk : null],
              ["real_os_version_source", null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.source) && void 0 !== Gk ? Gk : null],
              ["windows_release", "windows" === Qk && null !== hk ? (0, sk.m)(hk) : null]
            ])
          }("string" === typeof mk ? null : mk))
        })), rk.appBridge.ready.then((() => {
          this.tag(function() {
            var kk, mk;
            const Gk = null !== (kk = null === (mk = rk.appBridge.appHello) || void 0 === mk ? void 0 : mk.build) && void 0 !== kk ? kk : "";
            return Jm([
              ["app_version", (0, zk.c)()],
              ["app_build", xm.test(Gk) ? Gk : null]
            ])
          }())
        })), (0, fk.l)((kk => {
          this.onAnalyticsUpdate(kk)
        }))
      }
      onAnalyticsUpdate(kk) {
        const mk = (0, Vk.k)(kk, "dd");
        if (void 0 === mk) return;
        const Gk = Math.round(mk);
        Gk !== this.refreshHz && (this.refreshHz = Gk, this.tag(Jm([
          ["refresh_hz", Gk],
          ["refresh_hz_band", (0, Ak.m)(Gk)]
        ])))
      }
      tag(kk) {
        Object.keys(kk).length > 0 && this.replay.setSessionProperties(kk)
      }
    }
    var nm = Gk(749),
      em = Gk(822);

    function Xm() {
      var kk;
      const mk = navigator,
        Gk = new Date;
      return {
        local_hour: Gk.getHours(),
        local_weekday: Gk.getDay(),
        ...mk.hardwareConcurrency ? {
          cpu_cores: mk.hardwareConcurrency
        } : {},
        ...mk.deviceMemory ? {
          device_memory_gb: mk.deviceMemory
        } : {},
        ...null !== (kk = mk.connection) && void 0 !== kk && kk.effectiveType ? {
          network_type: mk.connection.effectiveType
        } : {},
        ...dm()
      }
    }

    function Um(kk) {
      var mk;
      const Gk = kk.tags;
      return {
        panel_entry_reason: null !== (mk = Gk.recording_reason) && void 0 !== mk ? mk : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Gk.sample_rate ? {} : {
          panel_entry_sample_rate: Gk.sample_rate
        }
      }
    }

    function gm(kk, mk) {
      return {
        recording_id: kk.recordingId,
        recording_scopes: kk.scopes.join(","),
        dom_recorded: mk
      }
    }

    function lm(kk, mk) {
      const Gk = {};
      for (const [Qk, hk] of Object.entries(mk)) Gk[`${kk}${Qk}`] = hk;
      return Gk
    }
    var pm = Gk(1164),
      qm = Gk(7284);
    class Cm {
      constructor(kk) {
        this.options = kk, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(kk, mk) {
        this.evictExpired(kk, mk);
        let Gk = this.buckets.get(kk);
        var Qk, hk;
        (void 0 === Gk || mk - Gk.startMs >= this.options.windowMs) && (Gk = {
          startMs: mk,
          count: 0,
          suppressed: null !== (Qk = null === (hk = Gk) || void 0 === hk ? void 0 : hk.suppressed) && void 0 !== Qk ? Qk : 0
        }, this.buckets.set(kk, Gk));
        if (Gk.count >= this.options.maxPerWindow) return Gk.suppressed++, null;
        Gk.count++;
        const ck = Gk.suppressed;
        return Gk.suppressed = 0, ck
      }
      evictExpired(kk, mk) {
        if (!(mk - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = mk;
          for (const [Gk, Qk] of this.buckets) {
            const hk = (mk - Qk.startMs) / this.options.windowMs;
            Gk !== kk && hk >= (0 === Qk.suppressed ? 1 : 10) && this.buckets.delete(Gk)
          }
        }
      }
    }

    function om(kk, mk, Gk) {
      const Qk = new URL(kk);
      return Qk.pathname = `${Qk.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(mk)}`, Qk.searchParams.set("timestamp", String(Math.round(Gk - 5e3))), Qk.toString()
    }
    class Rm {
      constructor(kk) {
        this.options = kk, this.throttle = new Cm({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(kk, mk) {
        const Gk = Date.now(),
          Qk = this.throttle.allow("logged", Gk);
        var hk;
        null !== Qk && this.options.captureError(kk.message || kk.name, {
          error_name: kk.name || null,
          error_fingerprint: null !== (hk = mk.fingerprint) && void 0 !== hk ? hk : null,
          suppressed_since_last: Qk
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: om(this.options.dashboardHost, this.options.getSessionId(), Gk)
          } : {}
        }
      }
    }

    function Pm(kk) {
      return kk < 50 ? "<50" : kk < 100 ? "50-100" : kk < 200 ? "100-200" : kk < 400 ? "200-400" : "400+"
    }
    class Lm {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(kk, mk) {
        this.gamesJoined.includes(kk) || this.gamesJoined.push(kk), null === this.firstGame && (this.firstGame = {
          joinedAtMs: mk,
          leftAtMs: null
        })
      }
      gameLeft(kk) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = kk)
      }
      setFlag(kk) {
        return !this.flags.has(kk) && (this.flags.add(kk), !0)
      }
      setFpsTags(kk) {
        this.fpsTags = kk
      }
      addHitch(kk) {
        return !(kk <= this.maxHitchMs) && (this.maxHitchMs = kk, !0)
      }
      addPingSample(kk) {
        const mk = this.pingTags();
        this.pingSumMs += kk, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, kk);
        const Gk = this.pingTags();
        return (null === mk || void 0 === mk ? void 0 : mk.ping_avg_bucket) !== (null === Gk || void 0 === Gk ? void 0 : Gk.ping_avg_bucket) || (null === mk || void 0 === mk ? void 0 : mk.ping_max_bucket) !== (null === Gk || void 0 === Gk ? void 0 : Gk.ping_max_bucket)
      }
      addUnboundKeyPresses(kk) {
        for (const [Gk, Qk] of kk) {
          var mk;
          this.unboundKeyPresses.set(Gk, (null !== (mk = this.unboundKeyPresses.get(Gk)) && void 0 !== mk ? mk : 0) + Qk)
        }
      }
      setPointerDevice(kk) {
        const mk = kk !== this.pointerDevice;
        return this.pointerDevice = kk, mk
      }
      toProperties() {
        var kk;
        let mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (kk = this.gamesJoined[0]) && void 0 !== kk ? kk : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(mk),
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
        let kk = 0,
          mk = "",
          Gk = 0;
        for (const [Qk, hk] of this.unboundKeyPresses) kk += hk, (hk > Gk || hk === Gk && Qk < mk) && (mk = Qk, Gk = hk);
        return {
          unbound_key_presses: kk,
          top_unbound_key: mk
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Pm(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Pm(this.maxPingMs)
        }
      }
      isQuickQuit(kk) {
        var mk;
        if (null === this.firstGame) return !1;
        const Gk = null !== (mk = this.firstGame.leftAtMs) && void 0 !== mk ? mk : kk;
        return null !== Gk && Gk - this.firstGame.joinedAtMs < Qk.o
      }
    }
    var im = Gk(434),
      Im = Gk(760),
      Tm = Gk(450),
      Sm = Gk(1266),
      um = Gk(757),
      Dm = Gk(19),
      am = Gk(2579),
      wm = Gk(1731),
      Em = Gk(27),
      Ym = Gk(1724),
      Om = Gk(1553),
      Km = Gk(1962),
      bm = Gk(3030),
      tm = Gk(2113),
      Bm = Gk(42850),
      Nm = Gk(42847),
      Wm = Gk(1633);
    class Vm {
      constructor(kk, mk, Gk) {
        this.replay = kk, this.quitContext = mk, this.flows = Gk, this.errorThrottle = new Cm({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Cm({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (kk => {
            const mk = kk.error;
            this.captureError("error", kk.message, kk.filename ? `${kk.filename}:${kk.lineno}:${kk.colno}` : null, mk instanceof Error ? mk.name : null, (0, Nm.d)(kk))
          })), window.addEventListener("unhandledrejection", (kk => {
            const mk = kk.reason;
            this.captureError("unhandled_rejection", mk instanceof Error ? mk.message : String(mk), null, mk instanceof Error ? mk.name : null, (0, Nm.d)(kk))
          })), Em.l.subscribe("unrecoverableError", (kk => {
            this.captureError("unrecoverable", kk, null, null, !0)
          })),
          function(kk) {
            var mk, Gk;
            if ("undefined" === typeof PerformanceObserver || null === (mk = null === (Gk = PerformanceObserver.supportedEntryTypes) || void 0 === Gk ? void 0 : Gk.includes("long-animation-frame")) || void 0 === mk || !mk) return;
            let Qk = null;
            new PerformanceObserver((mk => {
              for (const ck of mk.getEntries()) {
                var Gk, hk;
                const mk = ck,
                  xk = !(null !== Qk && mk.startTime - Qk.endMs < 50) || mk.duration >= 3 * (null !== (Gk = null === (hk = Qk) || void 0 === hk ? void 0 : hk.durationMs) && void 0 !== Gk ? Gk : 0);
                Qk = {
                  endMs: mk.startTime + mk.duration,
                  durationMs: mk.duration
                }, !document.hidden && mk.duration >= 100 && xk && kk({
                  frameMs: mk.duration,
                  mainThreadMs: (0, Wm.o)(mk)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((kk => {
            this.onFrameHitch(kk)
          }))
      }
      attachToRender() {
        var kk;
        if (this.attachedToRender) return;
        const mk = (0, Om.Z)().gameRender();
        if (null === mk) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", mk.renderer]
          ]),
          ...Zm()
        });
        const Gk = null !== (kk = mk.contextEvents) && void 0 !== kk ? kk : mk.canvas;
        Gk.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Gk.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(kk, mk, Gk, hk, ck) {
        const xk = pk(mk).slice(0, 300);
        ck && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Hk = this.errorThrottle.allow(`${kk}:${xk}`, Date.now());
        null !== Hk && (this.replay.captureClientError(kk, xk, {
          source: Gk,
          error_name: hk,
          suppressed_since_last: Hk
        }), this.replay.addReplayMarker(Qk.n.error, {
          kind: kk,
          message: xk
        }))
      }
      onFrameHitch(kk) {
        let {
          frameMs: mk,
          mainThreadMs: Gk
        } = kk;
        const Qk = this.flows.stay;
        if (null === Qk || null === Qk.playableAtMs || performance.now() - Qk.playableAtMs < 2e3) return;
        (0, tm.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(mk));
        const hk = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== hk && this.replay.capture("frame_hitch", {
          Md: Math.round(mk),
          main_thread_ms: Math.round(Gk),
          game_name_with_variation: Qk.name,
          suppressed_since_last: hk
        })
      }
    }
    var zm = Gk(9648),
      Am = Gk(439),
      ym = Gk(1307);
    class Fm {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = kk, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === mk ? 1 / 0 : kk.indexOf(mk)
      }
      reach(kk) {
        const mk = this.steps.indexOf(kk);
        if (mk > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, mk), null;
        const Gk = mk === this.gateIndex ? Math.max(mk, this.heldIndex) : mk;
        return Gk <= this.furthestIndex ? null : (this.furthestIndex = Gk, Gk)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const fm = {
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
    class rm {
      constructor(kk) {
        this.threshold = kk, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(kk) {
        const {
          count: mk,
          windowMs: Gk
        } = this.threshold;
        if (!this.armed && kk - this.lastAtMs >= Gk && (this.armed = !0), this.lastAtMs = kk, !this.armed) return !1;
        for (this.times.push(kk); this.times.length > 0 && kk - this.times[0] >= Gk;) this.times.shift();
        return !(this.times.length < mk) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class sm {
      constructor(kk) {
        this.onSignal = kk, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [mk, Gk] of Object.entries(fm)) this.bursts.set(mk, new rm(Gk))
      }
      note(kk, mk) {
        if (this.bursts.get(kk).note(mk)) {
          const {
            count: mk,
            windowMs: Gk
          } = fm[kk];
          this.signal(kk, mk, Gk)
        }
      }
      checkIdle(kk) {
        let {
          nowMs: mk,
          lastInputAtMs: Gk,
          pointerLocked: Qk,
          playable: hk,
          visible: ck
        } = kk;
        mk - (null !== Gk && void 0 !== Gk ? Gk : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Qk && hk && ck && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const mk = kk && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (kk ? 1 : 0),
          frustration_signals: mk.join(",")
        }
      }
      signal(kk, mk, Gk) {
        this.signalCount++, this.seen.includes(kk) || this.seen.push(kk), this.onSignal(kk, mk, Gk)
      }
    }
    const kG = zm.d.indexOf("first_input"),
      mG = zm.d.indexOf("first_move"),
      GG = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class QG {
      constructor(kk, mk, Gk) {
        this.replay = kk, this.quitContext = mk, this.deps = Gk, this.ladder = new Fm(zm.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Cm({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new xk(kk), this.frustration = new sm(((kk, mk, Gk) => {
          this.onFrustration(kk, mk, Gk)
        })), mk.setFlowProperties((kk => this.quitProperties(kk)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var kk;
        this.reachStep("page_loaded"), Em.l.subscribe("sessionReplayStayOpened", (kk => {
          this.resendStay(kk)
        })), Em.l.subscribe("pointerLockUpdate", (kk => {
          this.pointerLockChanged(kk)
        })), Em.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Em.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Em.l.subscribe("controlsTutorialShown", (kk => {
          this.controlsTutorialShown(kk)
        })), Em.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), Em.l.subscribe("appManagerUpdated|menuStack", (kk => {
          this.menuStackChanged(kk)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (kk = (0, Bm.b)()) || void 0 === kk || kk.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(kk, mk, Gk) {
        const Qk = Gk && mk === this.lastGameName;
        this.lastGameName = mk, this.stopWatchingMoves();
        const hk = {
          name: mk,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new Fm(zm.d, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = hk, this.reachStayStep("joined"), kk >= 2 && !Qk && this.reachStep("second_game"), hk
      }
      gamePlayable() {
        const kk = this.currentStay;
        null !== kk && (kk.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const kk = this.currentStay;
        null === kk || null === kk.playableAtMs || kk.ladder.furthestStepIndex >= kG || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      kM() {
        var kk, mk, Gk;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (kk = this.quitContext.getLastInputAtMs()) && void 0 !== kk ? kk : 0, null !== (mk = null === (Gk = this.currentStay) || void 0 === Gk ? void 0 : Gk.playableAtMs) && void 0 !== mk ? mk : 0),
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
          input: GG[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(kk) {
        const mk = this.menuStack;
        this.menuStack = kk;
        const Gk = (0, ym.G)(kk);
        if (null === Gk || mk.includes(Gk)) return;
        if ("dialog" === Gk.kind) return void this.menuOpened(Gk.menu, "inventory" === Gk.menu ? "first_inventory_open" : null);
        const Qk = "pause" === Gk.kind || Gk.page === Am.p.SETTINGS;
        this.menuOpened("pause" === Gk.kind ? "pause" : Gk.page, Qk ? "first_settings_open" : null), Qk && !(0, ym.e)(mk) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(kk) {
        kk ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(kk) {
        const mk = `controls_tutorial_${kk}`;
        this.activations.has(mk) || (this.activations.add(mk), this.replay.capture("controls_tutorial_shown", {
          tutorial: kk,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const kk = this.currentStay;
        null !== kk && kk.unboundKeyPresses < zm.g && (kk.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: kk.unboundKeyPresses
        }))
      }
      noteFrustration(kk) {
        this.frustration.note(kk, this.deps.now())
      }
      quitProperties(kk) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(kk),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var kk;
        return {
          furthest_step: null !== (kk = this.ladder.furthest) && void 0 !== kk ? kk : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(kk) {
        null !== this.ladder.reach(kk) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Qk.n.step, {
          step: zm.b.indexOf(kk)
        }))
      }
      resendStay(kk) {
        const mk = this.currentStay;
        var Gk;
        null !== mk && mk.name === kk && this.deps.publishStayProgress({
          furthestStep: null !== (Gk = mk.ladder.furthest) && void 0 !== Gk ? Gk : void 0,
          unboundKeyPresses: mk.unboundKeyPresses
        })
      }
      reachStayStep(kk) {
        var mk;
        const Gk = null === (mk = this.currentStay) || void 0 === mk ? void 0 : mk.ladder;
        void 0 !== Gk && null !== Gk.reach(kk) && this.deps.publishStayProgress({
          furthestStep: Gk.furthest
        })
      }
      menuOpened(kk, mk) {
        this.replay.capture("menu_opened", {
          menu: kk
        }), null !== mk && this.activate(mk)
      }
      activate(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(kk) || (this.activations.add(kk), this.replay.capture(kk, {
          ...mk,
          ...this.timing()
        }))
      }
      timing() {
        var kk, mk;
        const Gk = this.deps.now(),
          Qk = null !== (kk = null === (mk = this.currentStay) || void 0 === mk ? void 0 : mk.playableAtMs) && void 0 !== kk ? kk : null;
        return {
          ms_since_page_load: Math.round(Gk),
          ms_since_playable: null === Qk ? null : Math.round(Gk - Qk)
        }
      }
      onFrustration(kk, mk, Gk) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Qk.n.frustration, {
          signal: zm.c.indexOf(kk)
        });
        const hk = this.frustrationThrottle.allow(kk, Date.now());
        null !== hk && this.replay.capture("frustration_signal", {
          signal: kk,
          count: mk,
          window_ms: Gk,
          suppressed_since_last: hk
        })
      }
      watchMoves() {
        var kk, mk;
        if (0 === this.moveSubscriptions.length && (null !== (kk = null === (mk = this.currentStay) || void 0 === mk ? void 0 : mk.ladder.furthestStepIndex) && void 0 !== kk ? kk : 1 / 0) < mG) {
          const kk = () => {
            this.moved()
          };
          this.moveSubscriptions = [Em.l.subscribe("usedKeyboard", kk), Em.l.subscribe("stickMoved", kk)]
        }
      }
      stopWatchingMoves() {
        for (const kk of this.moveSubscriptions) Em.l.unsubscribe(kk);
        this.moveSubscriptions = []
      }
    }
    const hG = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      cG = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function xG(kk) {
      var mk;
      return null !== (mk = cG.find((mk => kk.includes(mk)))) && void 0 !== mk ? mk : "none"
    }

    function HG(kk, mk, Gk) {
      return null !== kk && mk - kk < Gk
    }
    class JG {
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
      setFlowProperties(kk) {
        this.flowProperties = kk
      }
      noteInput(kk) {
        this.history.lastInputAtMs = kk
      }
      noteHitch(kk) {
        this.history.lastHitchAtMs = kk
      }
      noteDeath(kk) {
        this.history.lastDeathAtMs = kk
      }
      noteError(kk) {
        this.history.lastErrorAtMs = kk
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
      noteAdFinished(kk) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = kk
      }
      noteLoadStep(kk) {
        this.lastLoadStep = kk
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(kk) {
        const mk = function(kk, mk) {
            var Gk, Qk;
            const hk = [];
            return HG(mk.lastHitchAtMs, kk.nowMs, 15e3) && hk.push("quit_after_hitch"), HG(mk.lastDeathAtMs, kk.nowMs, 15e3) && hk.push("quit_after_death"), kk.loading ? hk.push("quit_during_load") : "page" !== kk.quitFrom || kk.inGame && !kk.menuOpen || hk.push("quit_in_menu"), HG(null !== (Gk = mk.lastInputAtMs) && void 0 !== Gk ? Gk : 0, kk.nowMs, 6e4) || hk.push("quit_idle"), (!0 === mk.adPlaying || HG(null !== (Qk = mk.lastAdFinishedAtMs) && void 0 !== Qk ? Qk : null, kk.nowMs, 3e4)) && hk.push("quit_after_ad"), hk
          }(kk, this.history),
          Gk = function(kk, mk) {
            var Gk;
            return HG(mk.lastDeathAtMs, kk, 1e4) || HG(null !== (Gk = mk.lastErrorAtMs) && void 0 !== Gk ? Gk : null, kk, 1e4)
          }(kk.nowMs, this.history),
          Qk = {
            quit_from: kk.quitFrom,
            in_game: kk.inGame,
            quit_reasons: mk.join(","),
            quit_reason: xG(mk),
            rage_quit: Gk,
            ...this.flowProperties(Gk)
          };
        var hk;
        mk.includes("quit_during_load") && (Qk.last_load_step = null !== (hk = this.lastLoadStep) && void 0 !== hk ? hk : "none");
        null !== kk.gameName && (Qk.game_name_with_variation = kk.gameName, Qk.game_name = (0, Tm.Cb)(kk.gameName));
        for (const ck of hG) Qk[ck] = mk.includes(ck);
        return {
          reasons: mk,
          properties: Qk
        }
      }
    }
    class dG {
      constructor(kk) {
        this.deps = kk, this.quitContext = new JG, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(kk) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", kk)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(kk) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: kk
        })
      }
      gameLeft(kk) {
        const mk = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Gk = this.switching,
          Qk = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === kk) return;
        if (Gk || (this.loading = !1), mk) return void this.quitContext.forgetGame();
        const hk = this.quitContext.quit({
          quitFrom: "game",
          gameName: kk,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: Qk,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Gk ? this.captureSwitch(hk) : this.startPendingQuit(hk)
      }
      gameReplayOpened(kk) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(kk), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: kk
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
      pageHidden(kk) {
        if (this.exited) return;
        this.exited = !0;
        const mk = this.pendingQuit;
        null !== mk && (clearTimeout(mk.timer), this.pendingQuit = null, this.deps.onGameQuit(mk.quit), this.deps.captureOnExit("quit_context", mk.quit.properties, mk.atEpochMs));
        const Gk = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          Qk = this.quitContext.quit(Gk);
        this.inGame && this.deps.onGameQuit(Qk), this.deps.captureOnExit("quit_context", {
          ...kk,
          ...Qk.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(kk) {
        this.resolvePendingQuitAsSwitch();
        const mk = {
          quit: kk,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === mk && (this.pendingQuit = null, this.deps.onGameQuit(kk), this.deps.capture("quit_context", kk.properties, mk.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = mk
      }
      resolvePendingQuitAsSwitch() {
        const kk = this.pendingQuit;
        null !== kk && (clearTimeout(kk.timer), this.pendingQuit = null, "string" === typeof kk.quit.properties.game_name_with_variation && this.captureSwitch(kk.quit))
      }
      captureSwitch(kk) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: kk.properties.game_name_with_variation,
          from_game_name: kk.properties.game_name,
          after_death: kk.reasons.includes("quit_after_death"),
          after_hitch: kk.reasons.includes("quit_after_hitch")
        })
      }
    }
    var ZG = Gk(9655);
    class jG {
      constructor(kk) {
        this.replay = kk, this.pointerLockThrottle = new Cm({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(kk) {
        kk.onUnboundKey((kk => {
          this.onUnboundKey(kk)
        })), kk.onPointerLock((kk => {
          const mk = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== mk && this.replay.capture("pointer_lock_changed", {
            locked: kk,
            in_game: "inGame" === Dm.b.get("gameState"),
            menu_open: (0, tm.p)(),
            suppressed_since_last: mk
          })
        })), Em.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(kk) {
        var mk, Gk;
        const Qk = (0, Ym.c)().gameNameWithVariation;
        Qk !== this.game && (this.flush(!1), this.game = Qk);
        const hk = null !== (mk = (0, ZG.k)(kk)) && void 0 !== mk ? mk : kk;
        this.counts.set(hk, (null !== (Gk = this.counts.get(hk)) && void 0 !== Gk ? Gk : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(kk) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const mk = (Gk = this.counts, [...Gk].sort(((kk, mk) => mk[1] - kk[1] || (kk[0] < mk[0] ? -1 : 1))));
        var Gk;
        let Qk = 0;
        for (const [, ck] of mk) Qk += ck;
        const hk = {
          key_counts: Object.fromEntries(mk),
          keys: mk.map((kk => {
            let [mk] = kk;
            return mk
          })).join(","),
          top_key: mk[0][0],
          presses: Qk,
          game_name: null === this.game ? null : (0, Tm.Cb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), kk ? this.replay.captureOnExit("unbound_keys", hk) : this.replay.capture("unbound_keys", hk)
      }
    }
    var MG = Gk(730);

    function nG(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = MG.i[kk]) || void 0 === Gk ? void 0 : Gk.toLowerCase()) && void 0 !== mk ? mk : String(kk)
    }
    class eG {
      constructor(kk, mk) {
        this.replay = kk, this.quitContext = mk, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(kk) {
        if (this.steps.has(kk)) return;
        const mk = performance.now();
        this.steps.set(kk, mk);
        const Gk = nG(kk);
        this.quitContext.noteLoadStep(Gk), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Gk,
          step_number: kk,
          ms_since_page_load: Math.round(mk),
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
        let kk = null,
          mk = null;
        for (const [Qk, hk] of [...this.steps].sort(((kk, mk) => kk[1] - mk[1]))) null !== mk && (null === kk || hk - mk > kk.ms) && (kk = {
          step: Qk,
          ms: hk - mk
        }), mk = hk;
        const Gk = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Gk,
          slowest_load_step: null === kk ? null : nG(kk.step),
          slowest_load_step_ms: null === kk ? null : Math.round(kk.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var XG = Gk(780);
    class UG {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(kk) {
        if (this.events++, 0 !== kk.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: mk,
            deltaY: Gk
          } = kk;
          0 === mk || 0 === Gk || kk.shiftKey || this.diagonals++, 0 !== Gk && this.addPixelStep(Math.abs(Gk))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(kk) {
        this.pixelEvents++, 0 === this.notch && kk >= 10 && (this.notch = kk), (kk >= 2 && kk === this.previousDelta || this.isWholeNotches(kk)) && this.mouseLikeEvents++, this.previousDelta = kk
      }
      isWholeNotches(kk) {
        if (0 === this.notch || kk < 10) return !1;
        const mk = kk > this.notch ? kk / this.notch : this.notch / kk;
        return Math.abs(mk - Math.round(mk)) < .02
      }
      decide() {
        const kk = this.pixelEvents >= 20,
          mk = this.sawPinchGesture || this.diagonals > 0,
          Gk = this.sawPinchGesture || this.diagonals >= 3 || kk && this.mouseLikeEvents <= .3 * this.pixelEvents,
          Qk = this.lineEvents >= 3 || kk && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Gk && this.lineEvents > 0 || Qk && mk ? "unknown" : Gk ? "touchpad" : Qk ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class gG {
      constructor(kk) {
        this.replay = kk, this.classifier = new UG, this.listening = new AbortController
      }
      start() {
        const kk = (0, XG.b)();
        if ("touchOnly" === kk) return;
        const mk = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (kk => {
          this.settle(this.classifier.addWheel(kk))
        }), mk), "mouseOnly" === kk && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), mk)
      }
      settle(kk) {
        null !== kk && (this.listening.abort(), this.replay.setPointerDevice(kk))
      }
    }
    const lG = ["keydown", "pointerdown", "touchstart"];

    function pG() {
      return performance.getEntriesByType("navigation")[0]
    }
    class qG {
      constructor(kk) {
        this.replay = kk, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(kk) {
            var mk;
            let Gk = !1;
            const Qk = (mk, Qk, hk) => {
              Gk || (Gk = !0, kk(mk, Qk, hk))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (mk = PerformanceObserver.supportedEntryTypes) && void 0 !== mk && mk.includes("first-input")) {
              const kk = new PerformanceObserver((mk => {
                const [Gk] = mk.getEntries();
                kk.disconnect(), Qk(Gk.name, Gk.startTime, !0)
              }));
              return void kk.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const hk = new AbortController,
              ck = kk => {
                hk.abort(), Qk(kk.type, kk.timeStamp, !1)
              };
            for (const xk of lG) window.addEventListener(xk, ck, {
              capture: !0,
              passive: !0,
              signal: hk.signal
            })
          }(((kk, mk, Gk) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", kk],
              ["ms_since_page_load", Math.round(mk)],
              ["buffered", Gk]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(kk, mk) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", kk],
          ["ms_since_playable", Math.round(performance.now() - mk)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const kk = pG(),
          mk = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: kk ? Math.round(kk.responseStart) : null,
          first_contentful_paint_ms: mk ? Math.round(mk.startTime) : null,
          dom_content_loaded_ms: null !== kk && void 0 !== kk && kk.domContentLoadedEventEnd ? Math.round(kk.domContentLoadedEventEnd) : null,
          transfer_kb: kk ? Math.round(kk.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Gk = () => {
          var kk, mk;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (kk = null === (mk = pG()) || void 0 === mk ? void 0 : mk.loadEventStart) && void 0 !== kk ? kk : performance.now())
          })
        };
        "complete" === document.readyState ? Gk() : window.addEventListener("load", Gk, {
          once: !0
        })
      }
    }
    class CG {
      constructor(kk, mk) {
        this.replay = kk, this.quitContext = mk, this.settings = Dm.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Em.l.subscribe("purchaseStarted", (kk => {
          let {
            product: mk
          } = kk;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: mk
          })
        })), Em.l.subscribe("purchaseEnded", (kk => {
          let {
            outcome: mk
          } = kk;
          this.replay.capture("purchase_ended", {
            outcome: mk
          })
        })), Em.l.subscribe("adRequested", (kk => {
          let {
            adKind: mk,
            provider: Gk
          } = kk;
          this.adRequest = {
            adKind: mk,
            provider: Gk,
            atMs: performance.now()
          }
        })), Em.l.subscribe("appManagerUpdated|soundOnFromAd", (kk => {
          kk && null !== this.playingAd ? this.onAdFinished() : kk || null !== this.playingAd || this.onAdStarted()
        })), Em.l.subscribe("appManagerUpdated|clientEscMenuOptions", (kk => {
          Dm.b.isApplyingDefaults ? this.settings = kk : this.onSettingsChanged(kk)
        }))
      }
      onAdStarted() {
        var kk, mk;
        const Gk = performance.now(),
          Qk = null !== this.adRequest && Gk - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.adKind) && void 0 !== kk ? kk : "unknown",
          provider: null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.provider) && void 0 !== mk ? mk : null,
          startedAtMs: Gk
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Gk))
      }
      onAdFinished() {
        const kk = performance.now(),
          mk = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(kk), this.replay.capture("ad_finished", {
          ...this.adProperties(mk, kk),
          ad_ms: Math.round(kk - mk.startedAtMs)
        })
      }
      adProperties(kk, mk) {
        return {
          ad_kind: kk.ad_kind,
          provider: kk.provider,
          minutes_since_page_load: Math.floor(mk / 6e4),
          in_game: "inGame" === Dm.b.get("gameState")
        }
      }
      onSettingsChanged(kk) {
        Object.assign(this.pendingSettings, function(kk, mk) {
          const Gk = {};
          for (const Qk of Object.keys(mk)) kk[Qk] !== mk[Qk] && (Gk[Qk] = mk[Qk]);
          return Gk
        }(this.settings, kk)), this.settings = kk, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function oG(kk) {
      switch ((0, im.h)(kk)) {
        case Im.d.DISCORD_GUILD:
          return "discord_guild";
        case Im.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, im.t)(kk) ? "public" : "private"
      }
    }
    class RG {
      constructor(kk) {
        this.replay = kk, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new qG(kk), this.leaves = new dG({
          capture: (mk, Gk, Qk) => {
            void 0 === Qk ? kk.capture(mk, Gk) : kk.captureAt(mk, Gk, Qk)
          },
          captureOnExit: (mk, Gk, Qk) => {
            kk.captureOnExit(mk, Gk, Qk)
          },
          onGameQuit: kk => {
            let {
              reasons: mk,
              properties: Gk
            } = kk;
            const Qk = Gk.game_name_with_variation;
            Em.l.Ij("sessionReplayGameQuit", {
              reasons: mk,
              gameName: "string" === typeof Qk ? Qk : null
            })
          },
          isMenuOpen: tm.p,
          isJoinAbandoned: bm.f,
          now: () => performance.now()
        }), this.joinLoad = new eG(kk, this.leaves.quitContext), this.flows = function(kk, mk) {
          return new QG(kk, mk, {
            now: () => performance.now(),
            isTouchScreen: () => Dm.b.get("isTouchScreen"),
            getInputDevice: () => Dm.b.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: kk => {
              Em.l.Ij("sessionReplayStayProgress", kk)
            }
          })
        }(kk, this.leaves.quitContext), this.health = new Vm(kk, this.leaves.quitContext, this.flows)
      }
      start() {
        const kk = (0, Bm.b)(),
          mk = new jG(this.replay);
        null !== kk && mk.start(kk), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Gk = Dm.b.get("gameState");
        "inGame" === Gk ? this.joinConnectedGame() : "loadingScreen" !== Gk && "findingLobby" !== Gk || this.leaves.joinStarted(), this.subscribeToGameFlow(), new CG(this.replay, this.leaves.quitContext).start(), new gG(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Om.S)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.pC()
        }), 1e3), window.addEventListener("pagehide", (() => {
          mk.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (kk => {
          kk.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const kk = kk => {
          var mk, Gk;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(kk.timeStamp), this.flows.input();
          const Qk = null !== (mk = null === (Gk = this.flows.stay) || void 0 === Gk ? void 0 : Gk.playableAtMs) && void 0 !== mk ? mk : null;
          this.pageEvents.firstInGameInputSent || null === Qk || this.pageEvents.onFirstInGameInput(kk.type, Qk)
        };
        for (const mk of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(mk, kk, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Em.l.subscribe("joinedGame", (kk => {
          let {
            gameNameWithVariation: mk,
            lobbyName: Gk
          } = kk;
          (0, bm.f)() || this.onJoinedGame(mk, Gk)
        })), Em.l.subscribe("leaveGame", (() => {
          var kk, mk;
          const Gk = null !== (kk = null === (mk = this.flows.stay) || void 0 === mk ? void 0 : mk.name) && void 0 !== kk ? kk : null;
          this.onLeftGame(), this.leaves.gameLeft(Gk)
        })), Em.l.subscribe("replayViewer|replayLoaded", (() => {
          const kk = this.flows.stay;
          null !== kk && (this.onLeftGame(), this.leaves.gameReplayOpened(kk.name))
        })), Em.l.subscribe("matchmakeAndPlayStepCompleted", (kk => {
          let {
            step: mk
          } = kk;
          this.joinLoad.stepCompleted(mk)
        })), Em.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Em.l.subscribe("joinFailed", (kk => {
          let {
            step: mk,
            severity: Gk
          } = kk;
          this.leaves.joinFailed({
            step: mk,
            severity: Gk,
            game_name_with_variation: (0, Ym.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Em.l.subscribe("kickedForAfk", (() => {
          var kk, mk;
          this.leaves.kickedForAfk(null !== (kk = null === (mk = this.flows.stay) || void 0 === mk ? void 0 : mk.name) && void 0 !== kk ? kk : null)
        })), Em.l.subscribe("unwantedLeftGame", (kk => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: kk.reason,
            can_reconnect: kk.canReconnect,
            automatically_reconnect: kk.automaticallyReconnect,
            requires_refresh: kk.requiresRefresh
          })
        })), Em.l.subscribe("appManagerUpdated|gameState", (kk => {
          "loadingScreen" === kk ? this.leaves.joinStarted() : "findingLobby" === kk ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Dm.b.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === kk ? this.onPlayable() : "landingPage" === kk && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Em.l.subscribe("appManagerUpdated|gameEntrySource", (kk => {
          "autoReconnect" !== kk && "manualReconnect" !== kk || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === kk
          })
        })), Em.l.subscribe("sessionReplayPlayerKill", (kk => {
          let {
            killstreak: mk
          } = kk;
          this.replay.capture("player_kill", {
            killstreak: mk
          })
        }))
      }
      onPlayable() {
        (0, bm.f)() || (0, Ym.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Ym.g)()) return;
        const {
          gameNameWithVariation: kk,
          lobbyName: mk
        } = (0, Ym.c)();
        null !== kk && null !== mk ? this.onJoinedGame(kk, mk) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(kk, mk) {
        this.replay.takeFullSnapshot();
        const Gk = (0, im.t)(mk),
          Qk = Dm.b.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, kk, "autoReconnect" === Qk || "manualReconnect" === Qk), "inGame" === Dm.b.get("gameState") && this.flows.gamePlayable();
        const hk = Km.clientSidePartyStateManager.getPartyInformation(),
          ck = {
            game_name: (0, Tm.Cb)(kk),
            game_name_with_variation: kk,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Sm.f)(kk, Gk),
            is_custom_game: (0, um.j)(kk),
            lobby_type: oG(mk),
            in_party: null !== hk,
            party_size: null === hk ? 0 : hk.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(kk, ck), this.replay.capture("game_joined", {
          ...ck,
          entry_source: Qk
        }), this.replay.capture("$screen", {
          $screen_name: ck.is_custom_game ? `custom: ${ck.game_analytics_id}` : ck.game_name
        }), this.subscribeToDeaths(kk)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const kk = this.flows.stay;
        null !== kk && (this.replay.capture("game_left", {
          game_name_with_variation: kk.name,
          duration_ms: Date.now() - kk.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(kk) {
        this.unsubscribeDeaths();
        let mk = !0;
        this.unsubscribeDeaths = am.gameBridge.subscribe("localPlayerAliveSet", (Gk => {
          const hk = mk && !Gk;
          if (mk = Gk, hk) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [mk, Gk, hk] = am.gameBridge.lookup("localPos", null), ck = {
              x: Math.round(mk),
              y: Math.round(Gk),
              z: Math.round(hk)
            }, xk = this.flows.stay, Hk = null === xk ? {} : {
              death_number: ++xk.deaths,
              seconds_since_join: Math.round((Date.now() - xk.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...ck,
              game_name_with_variation: kk,
              ...Hk
            }), this.replay.addReplayMarker(Qk.n.death, ck)
          }
        }))
      }
      pC() {
        this.health.attachToRender();
        const kk = performance.now(),
          mk = kk - this.lastTickMs,
          Gk = mk <= 5e3,
          hk = this.flows.stay;
        if (null !== hk && null !== hk.playableAtMs && !document.hidden && Gk && hk.visiblePlayedMs < 6e4 && (hk.visiblePlayedMs += mk, hk.visiblePlayedMs >= 6e4)) {
          const mk = Math.round(kk);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: hk.name,
            ms_since_page_load: mk,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: mk
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.kM();
        const ck = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(ck && Gk && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / mk : null);
        const xk = ck ? (0, wm.f)() : null;
        var Hk;
        (null !== xk && this.replay.addPingSample(xk), this.framesThisTick = 0, this.lastTickMs = kk, this.ticks++, this.ticks % 2 === 0) && (ck && (this.inputSinceActiveMarker || !0 === (null === (Hk = (0, Bm.b)()) || void 0 === Hk ? void 0 : Hk.isHeld())) && this.replay.addReplayMarker(Qk.n.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var PG = Gk(42817),
      LG = Gk(1450),
      iG = Gk(1439),
      IG = Gk(42820),
      TG = Gk(42887);

    function vG(kk) {
      return kk.map((kk => {
        let {
          event: mk
        } = kk;
        return mk.uuid
      }))
    }

    function SG(kk) {
      return kk.length + 64
    }
    async function uG() {
      return new Response("{}")
    }

    function DG(kk, mk, Gk, Qk) {
      return IG.e.fetch(kk, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: mk,
        signal: (0, LG.A)(3e4)
      }, Gk, void 0, Qk)
    }
    class aG {
      constructor(kk) {
        var mk, Gk, Qk, hk;
        let ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = kk, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (mk = ck.url) && void 0 !== mk ? mk : `${iG.clientSideServerUrls.indexUrl}${PG.m}`, this.post = null !== (Gk = ck.post) && void 0 !== Gk ? Gk : DG, this.isHidden = null !== (Qk = ck.isHidden) && void 0 !== Qk ? Qk : () => "hidden" === document.visibilityState, this.journal = null !== (hk = ck.journal) && void 0 !== hk ? hk : null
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
      add(kk) {
        var mk;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Gk = function(kk) {
            const mk = {
              ...kk.properties
            };
            return void 0 !== kk.$set && (mk.$set = {
              ...kk.properties.$set,
              ...kk.$set
            }), void 0 !== kk.$set_once && (mk.$set_once = {
              ...kk.$set_once,
              ...kk.properties.$set_once
            }), void 0 !== kk.$unset && (mk.$unset = kk.$unset), {
              uuid: kk.uuid,
              event: kk.event,
              timestampMs: kk.timestamp.getTime(),
              properties: JSON.stringify(mk)
            }
          }(kk),
          Qk = (0, IG.f)(JSON.stringify(Gk));
        Gk.properties.length > PG.l || Gk.event.length > PG.h || SG(this.uploadToken) + Qk > PG.b ? console.warn(`Session replay timeline event ${Gk.event.slice(0,PG.h)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Gk,
          bytes: Qk,
          attempts: 0
        }), null === (mk = this.journal) || void 0 === mk || mk.timelineQueued(Gk), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((kk, mk) => kk.event.timestampMs - mk.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const kk = this.takeBatch();
          this.refusedTokens.has(kk.uploadToken) ? this.settle(kk, kk.events) : this.send(kk, this.unloading || this.isHidden())
        }
      }
      settle(kk, mk) {
        var Gk;
        kk.journalled && mk.length > 0 && (null === (Gk = this.journal) || void 0 === Gk || Gk.timelineSettled(vG(mk)))
      }
      rejournal(kk, mk) {
        if (!kk.journalled) {
          kk.journalled = !0;
          for (const {
              event: kk
            }
            of mk) {
            var Gk;
            null === (Gk = this.journal) || void 0 === Gk || Gk.timelineQueued(kk)
          }
        }
      }
      trimToCap() {
        var kk;
        let mk = this.retries.length + this.queue.length - 1e3;
        if (mk <= 0) return void(this.overflowWarned = !1);
        const Gk = Math.min(mk, this.retries.length),
          Qk = this.retries.splice(0, Gk);
        mk -= Gk, Qk.push(...this.queue.splice(0, mk)), null === (kk = this.journal) || void 0 === kk || kk.timelineSettled(vG(Qk)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const kk = this.queue.shift(),
          mk = [kk];
        let Gk = SG(kk.uploadToken) + kk.bytes;
        for (; this.queue.length > 0 && mk.length < PG.d && this.queue[0].uploadToken === kk.uploadToken && Gk + this.queue[0].bytes <= 32768;) {
          const kk = this.queue.shift();
          mk.push(kk), Gk += kk.bytes
        }
        return {
          uploadToken: kk.uploadToken,
          events: mk,
          journalled: !0
        }
      }
      async send(kk, mk) {
        const Gk = await this.sendOnce(kk, mk ? mk => {
          mk ? (this.settle(kk, kk.events), kk.journalled = !1) : this.rejournal(kk, kk.events)
        } : void 0);
        if ("refused" === Gk && this.refusedTokens.add(kk.uploadToken), "retryLater" !== Gk) return void this.settle(kk, kk.events);
        const Qk = [],
          hk = [];
        for (const ck of kk.events)(++ck.attempts < 3 ? Qk : hk).push(ck);
        hk.length > 0 && (this.settle(kk, hk), console.error(`Session replay timeline: dropped ${hk.length} events after 3 attempts.`)), this.rejournal(kk, Qk), this.retries.push(...Qk), this.trimToCap()
      }
      async sendOnce(kk, mk) {
        const Gk = {
            uploadToken: kk.uploadToken,
            sentAtMs: Date.now(),
            events: kk.events.map((kk => kk.event))
          },
          Qk = JSON.stringify(Gk);
        let hk, ck;
        try {
          hk = await this.post(this.url, Qk, (0, IG.f)(Qk), mk), ck = await (0, TG.h)(hk)
        } catch (xk) {
          return console.warn("Session replay timeline upload failed.", xk), "retryLater"
        }
        return "dropped" === ck.outcome ? console.error(`Session replay timeline upload failed with ${hk.status}; dropped ${kk.events.length} events.`) : "refused" === ck.outcome && console.warn(`Session replay timeline refused: ${ck.reason}; dropping this recording's events.`), ck.outcome
      }
    }
    var wG = Gk(42802),
      EG = Gk(7252),
      YG = Gk(1561);
    class OG {
      constructor(kk) {
        var mk;
        this.tags = new Lm, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new xk(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Gk
        } = kk;
        this.onDomBatch = kk.onDomBatch;
        const Hk = null !== kk.onDomBatch;
        Hk && this.patchRecorder(), this.timeline = new aG(Gk.uploadToken, kk.dryRun ? {
            post: uG
          } : {
            journal: kk.timelineJournal
          }), this.timeline.start(),
          function(kk) {
            const mk = {
                supportedCompression: [hk.c.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Gk = window;
            Gk._POSTHOG_REMOTE_CONFIG = {
              ...Gk._POSTHOG_REMOTE_CONFIG,
              [kk]: {
                config: mk
              }
            }
          }(kk.posthog.projectApiKey), hk.g.init(kk.posthog.projectApiKey, Nk({
            apiHost: kk.posthog.apiHost,
            recordingId: Gk.recordingId,
            recordDom: Hk,
            ownOrigins: [window.location.origin, new URL(iG.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Gk.anonymised,
            showsChat: (0, Qk.B)(Gk),
            showsInputs: (0, Qk.D)(Gk),
            allowAutomatedBrowsers: (0, EG.e)((0, EG.i)(), !1),
            onTimelineEvent: kk => {
              this.timeline.add(kk), "$pageview" === kk.event && kk.properties.$current_url && this.addReplayMarker("$pageview", {
                href: kk.properties.$current_url
              })
            },
            onDomBatch: kk => {
              this.takeDomBatch(kk)
            }
          })), Hk && hk.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Gk.recordingId, hk.g.onSessionId((kk => {
            kk !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${kk} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(kk, mk) {
            const {
              recording: Gk
            } = kk, Qk = {
              ...Gk.tags,
              site_used: em.siteUsed,
              subsite_used: null !== em.subsiteUsed && void 0 !== em.subsiteUsed ? em.subsiteUsed : "",
              is_iframed: em.isIframed,
              entry_path: location.pathname,
              ...Xm(),
              ...gm(Gk, mk),
              client_build: nm.c
            };
            hk.g.register(Qk), null !== kk.videoStatus && hk.g.register({
              replay_video_status: kk.videoStatus
            }), hk.g.setPersonProperties(Qk, {
              ...lm("initial_", Qk),
              ...Um(Gk)
            })
          }(kk, Hk), new Mm(this).start(),
          function(kk) {
            if (kk) return;
            const mk = kk => {
                hk.g.register({
                  replay_visit_key: (0, qm.h)(kk)
                })
              },
              Gk = (0, pm.peekVisitSessionId)();
            null !== Gk && mk(Gk), (0, pm.onVisitStarted)(mk)
          }(Gk.anonymised), this.fpsMonitor = new ck.b({
            onEpisodeStarted: kk => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(kk)
              }), Em.l.Ij("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: kk => {
              this.capture("low_fps_episode", {
                duration_ms: kk.durationMs,
                min_fps: kk.minFps,
                avg_fps: kk.avgFps
              }), Em.l.Ij("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Rm({
            dashboardHost: null !== (mk = kk.posthog.dashboardHost) && void 0 !== mk ? mk : kk.posthog.apiHost,
            recordingId: Gk.recordingId,
            getSessionId: () => hk.g.get_session_id(),
            domRecorded: Hk,
            captureError: (kk, mk) => {
              this.captureClientError("logged", kk, mk)
            }
          }), (0, YG.annotateLoggedErrors)(((kk, mk) => this.errorLogLink.annotate(kk, mk))), new RG(this).start()
      }
      capture(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        hk.g.capture(kk, mk)
      }
      captureAt(kk, mk, Gk) {
        hk.g.capture(kk, mk, {
          timestamp: new Date(Gk)
        })
      }
      captureOnExit(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        hk.g.capture(kk, mk, {
          timestamp: new Date(Gk)
        })
      }
      captureClientError(kk, mk, Gk) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: kk,
          message: pk(mk).slice(0, 300),
          source: null,
          error_name: null,
          ...Gk
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const kk = performance.now() + 1500,
          mk = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= kk) && clearInterval(mk)
          }), 100)
      }
      setVideoStatus(kk, mk) {
        hk.g.register({
          replay_video_status: kk
        });
        const Gk = "stopped_cellular" === kk ? "cellular" : "stopped_error" === kk ? "error" : null;
        null !== Gk ? (this.capture("replay_video_stopped", {
          reason: Gk,
          detail: null === mk ? null : pk(mk).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Gk
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(kk, mk) {
        this.heldMarkers.add(Qk.n.videoPaused, {
          paused: kk,
          grabMs: Math.round(10 * mk) / 10
        })
      }
      stopDomRecording() {
        hk.g.stopSessionRecording(), hk.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), hk.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(kk) {
        null !== this.onDomBatch ? this.onDomBatch(kk) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var kk;
        return !(null === (kk = hk.g.sessionRecording) || void 0 === kk || !kk.started) && (Wk().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const kk = Wk().rrwebPlugins,
            mk = kk.getRecordConsolePlugin;
          kk.getRecordConsolePlugin = () => mk({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const kk = Wk().rrweb.record,
          mk = kk.takeFullSnapshot;
        kk.takeFullSnapshot = kk => {
          mk(kk), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(Qk.n.clock, {
          epochMs: (0, wG.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(kk, mk) {
        this.clockMarked && kk % mk !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(kk) {
        var mk, Gk;
        let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || hk.g.sessionRecordingStarted()) && null !== (mk = null === (Gk = hk.g.sessionRecording) || void 0 === Gk ? void 0 : Gk.tryAddCustomEvent(kk, Qk)) && void 0 !== mk && mk
      }
      gameJoined(kk, mk) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(mk), hk.g.register(mk), this.firstGameJoined || (this.firstGameJoined = !0, hk.g.setPersonProperties(void 0, {
          first_game_ever: mk.game_name,
          first_game_ever_with_variation: mk.game_name_with_variation,
          first_game_ever_analytics_id: mk.game_analytics_id
        })), this.tags.gameJoined(kk, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(kk) {
        this.tags.setFlag(kk) && this.updateTags()
      }
      addHitch(kk) {
        this.tags.addHitch(kk) && this.updateTags()
      }
      setSessionProperties(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        hk.g.register(kk), mk && hk.g.setPersonProperties(kk)
      }
      addPingSample(kk) {
        this.tags.addPingSample(kk) && this.updateTags()
      }
      addFpsSample(kk) {
        this.fpsMonitor.addSample(kk, Date.now());
        const mk = this.fpsMonitor.getTags();
        null !== mk && (this.tags.setFpsTags(mk), this.updateTags())
      }
      addUnboundKeyPresses(kk) {
        this.tags.addUnboundKeyPresses(kk), this.updateTags()
      }
      setPointerDevice(kk) {
        this.tags.setPointerDevice(kk) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const kk = this.tags.toProperties(),
          mk = JSON.stringify(kk);
        mk !== this.lastTagsJson && (this.lastTagsJson = mk, hk.g.register(kk), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, hk.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const kk of this.gameContextKeys) hk.g.unregister(kk);
        this.gameContextKeys = []
      }
    }
  },
  42802: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck
    });
    const Qk = 20;
    let hk = Date.now() - performance.now();

    function ck() {
      const kk = performance.now(),
        mk = Date.now();
      return Math.abs(mk - (kk + hk)) > Qk && (hk = mk - kk), kk + hk
    }
  },
  42820: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      e: () => xk,
      f: () => ck
    });
    var Qk = Gk(2180);
    const hk = 32768;

    function ck(kk) {
      return (new TextEncoder).encode(kk).byteLength
    }
    const xk = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(kk, mk, Gk, hk, ck) {
        if (this.inFlightBytes + Gk > 49152) return await fetch(kk, mk);
        this.inFlightBytes += Gk, this.countLabel(hk, 1), null === ck || void 0 === ck || ck(!0);
        const xk = () => {
          this.inFlightBytes -= Gk, this.countLabel(hk, -1)
        };
        let Hk;
        try {
          Hk = await fetch(kk, {
            ...mk,
            keepalive: !0
          })
        } catch (dk) {
          var Jk;
          if (xk(), null !== (Jk = mk.signal) && void 0 !== Jk && Jk.aborted || (0, Qk.b)()) throw dk;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", dk), null === ck || void 0 === ck || ck(!1), await fetch(kk, mk)
        }
        return xk(), Hk
      }
      isInFlight(kk) {
        var mk;
        return (null !== (mk = this.inFlightLabels.get(kk)) && void 0 !== mk ? mk : 0) > 0
      }
      sendBeacon(kk, mk) {
        const Gk = ck(mk);
        return !(this.inFlightBytes + Gk > 57344) && this.beaconSent(navigator.sendBeacon(kk, new Blob([mk], {
          type: "text/plain"
        })), Gk)
      }
      sendUploadBeacon(kk, mk, Gk) {
        return !(this.inFlightBytes + Gk > 40960) && this.beaconSent(navigator.sendBeacon(kk, mk), Gk)
      }
      countLabel(kk, mk) {
        var Gk;
        void 0 !== kk && this.inFlightLabels.set(kk, (null !== (Gk = this.inFlightLabels.get(kk)) && void 0 !== Gk ? Gk : 0) + mk)
      }
      beaconSent(kk, mk) {
        return kk && (this.inFlightBytes += mk, setTimeout((() => {
          this.inFlightBytes -= mk
        }), 1e4)), kk
      }
    }
  },
  42887: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      h: () => Hk,
      j: () => xk
    });
    var Qk = Gk(42820),
      hk = Gk(1450);
    const ck = 3e4;

    function xk(kk, mk, Gk, hk) {
      const ck = (0, Qk.f)(JSON.stringify({
          uploadToken: kk,
          sentAtMs: hk,
          events: []
        })),
        xk = [];
      let Hk = [],
        Jk = ck;
      for (const dk of mk) {
        const mk = (0, Qk.f)(JSON.stringify(dk)) + 1;
        Hk.length > 0 && (Hk.length >= Gk.maxEvents || Jk + mk > Gk.maxBodyBytes) && (xk.push({
          uploadToken: kk,
          sentAtMs: hk,
          events: Hk
        }), Hk = [], Jk = ck), Hk.push(dk), Jk += mk
      }
      return Hk.length > 0 && xk.push({
        uploadToken: kk,
        sentAtMs: hk,
        events: Hk
      }), xk
    }
    async function Hk(kk) {
      if (!kk.ok) return {
        outcome: 408 === kk.status || 429 === kk.status || kk.status >= 500 ? "retryLater" : "dropped"
      };
      const mk = await kk.json();
      return "rejected" in mk ? {
        outcome: mk.retryable ? "retryLater" : "refused",
        reason: mk.reason
      } : {
        outcome: "sent"
      }
    }
    async function Jk(kk, mk, Gk) {
      const Qk = (0, hk.A)(ck);
      try {
        const ck = await fetch(kk, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(mk),
            signal: void 0 === Gk ? Qk : (0, hk.q)([Qk, Gk])
          }),
          {
            outcome: xk,
            reason: Jk
          } = await Hk(ck);
        return "refused" === xk || "dropped" === xk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Jk&&void 0!==Jk?Jk:ck.status}`), xk) : "sent" === xk ? "uploaded" : "retryLater"
      } catch (xk) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", xk), "retryLater"
      }
    }
  },
  10465: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    let Qk = null;

    function hk() {
      return Qk ??= (async () => {
        try {
          const kk = navigator.userAgentData;
          return void 0 === kk ? "none (the browser has none)" : await kk.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (kk) {
          return `failed (${String(kk)})`
        }
      })(), Qk
    }
  },
  42817: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck,
      h: () => xk,
      l: () => Hk,
      m: () => Qk
    });
    const Qk = "/index/replay/timeline",
      hk = 102400,
      ck = 100,
      xk = 64,
      Hk = 32768
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);