export const id = 71;
export const ids = [71];
export const modules = {
  10735: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => xt,
      f: () => Lt,
      h: () => gt,
      l: () => Yt
    });
    var kt = Bt(1037);
    const St = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Nt = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function gt(tt) {
      if ("ios" === tt.os) return function(tt) {
        if (null !== tt.appIosVersion) return {
          version: tt.appIosVersion,
          source: "ios_app"
        };
        const rt = (0, kt.i)(tt.userAgent);
        if (null !== rt) return {
          version: rt,
          source: "in_app_browser"
        };
        const {
          browser: Bt,
          os: St
        } = tt.agent;
        if ("Safari" === Bt.name && Bt.version) return {
          version: Bt.version,
          source: "safari"
        };
        const Nt = St.version;
        if ("iOS" !== St.name || !Nt) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [gt, Lt = 0] = Nt.split(".").map(Number);
        return gt < 18 || 18 === gt && Lt < 6 ? {
          version: Nt,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Nt}, frozen from iOS 26`
        }
      }(tt);
      const rt = tt.hintsPlatformVersion;
      if (rt) return {
        version: rt,
        source: "client_hints"
      };
      const Bt = tt.agent.os.version;
      return Bt ? {
        version: Bt,
        source: St.has(Bt) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Lt(tt) {
      const rt = gt(tt);
      if ("none" === rt.source) return rt.why ? `? (${rt.why})` : "?";
      const Bt = "client_hints" === rt.source && "windows" === tt.os ? `${Yt(rt.version)}, ` : "";
      return `${rt.version} (${Bt}${Nt[rt.source]})`
    }

    function Yt(tt) {
      const rt = parseInt(tt, 10);
      return rt >= 13 ? "Windows 11" : rt >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Dt(tt) {
      var rt;
      return (null !== (rt = tt.fullVersionList) && void 0 !== rt ? rt : []).filter((tt => {
        let {
          brand: rt
        } = tt;
        return !/not.a.brand/i.test(rt)
      }))
    }

    function dt(tt) {
      var rt;
      const Bt = Dt(tt),
        kt = null !== (rt = Bt.find((tt => {
          let {
            brand: rt
          } = tt;
          return "Chromium" !== rt
        }))) && void 0 !== rt ? rt : Bt[0];
      return null !== kt && void 0 !== kt ? kt : null
    }

    function xt(tt) {
      const rt = Dt(tt).map((tt => {
        let {
          brand: rt,
          version: Bt
        } = tt;
        return `${rt} ${Bt}`
      }));
      return `${tt.platform} ${tt.platformVersion||"?"}, ${rt.join(", ")||"?"}, ${tt.architecture||"?"} ${tt.bitness||"?"}-bit, model ${tt.model||"?"}, mobile ${tt.mobile}`
    }
  },
  42933: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      ReplayPostHog: () => VB
    });
    var kt = Bt(5879),
      St = Bt(42941),
      Nt = Bt(42920);
    class gt {
      constructor(tt) {
        this.replay = tt, this.unsent = []
      }
      add(tt, rt) {
        this.unsent.push({
          tag: tt,
          payload: rt
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const Lt = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Yt = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Dt = "redacted",
      dt = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      xt = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      nt = /\/play\//i,
      Ut = /lobby|party/i;

    function Mt(tt) {
      try {
        return decodeURIComponent(tt)
      } catch {
        return null
      }
    }

    function it(tt) {
      const rt = tt.includes("%") ? Mt(tt) : null;
      if (null === rt || rt === tt) return tt;
      let Bt = Wt(`?${rt}`).slice(1);
      return Bt === rt && (Bt = it(rt)), Bt === rt ? tt : encodeURIComponent(Bt)
    }

    function Wt(tt) {
      return tt.includes("=") || nt.test(tt) ? tt.replace(dt, ((tt, rt, Bt, kt) => {
        var St;
        const Nt = (null !== (St = Mt(Bt)) && void 0 !== St ? St : Bt).toLowerCase();
        if (Lt.has(Nt)) return `${rt}${Bt}=${Dt}`;
        if (Yt.has(Nt) && "" !== kt) return `${rt}${Bt}=<masked>`;
        const gt = it(kt);
        return gt === kt ? tt : `${rt}${Bt}=${gt}`
      })).replace(xt, `$1${Dt}`) : tt
    }
    const ft = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Kt(tt, rt) {
      return ft.has(tt.toLowerCase()) ? Wt(rt) : rt
    }

    function Zt(tt) {
      return Ut.test(tt) ? Dt : Wt(tt)
    }

    function Xt(tt) {
      if (tt)
        for (const [rt, Bt] of Object.entries(tt)) "string" === typeof Bt && (tt[rt] = Wt(Bt))
    }

    function Qt(tt) {
      var rt;
      Array.isArray(tt.payload) && (tt.payload = (rt = tt.payload).some((tt => "string" === typeof tt && Ut.test(tt))) ? [JSON.stringify(Dt)] : rt.map((tt => "string" === typeof tt ? Wt(tt) : tt))), Array.isArray(tt.trace) && (tt.trace = tt.trace.map((tt => "string" === typeof tt ? Wt(tt) : tt)))
    }

    function wt(tt) {
      if (null === tt) return null;
      const rt = tt.properties.$snapshot_data;
      return Xt(tt.properties), Xt(tt.properties.$set), Xt(tt.properties.$set_once), Xt(tt.$set), Xt(tt.$set_once),
        function(tt) {
          if (Array.isArray(tt))
            for (const rt of tt) {
              const tt = null === rt || void 0 === rt ? void 0 : rt.data;
              if (!tt || "object" !== typeof tt) continue;
              "string" === typeof tt.href && (tt.href = Wt(tt.href));
              const Bt = tt.payload;
              Bt && "object" === typeof Bt && (rt.type === kt.d.Plugin && "string" === typeof tt.plugin && tt.plugin.includes("console") ? Qt(Bt) : Xt(Bt))
            }
        }(rt), tt
    }
    const ht = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Ot = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      jt = new Set(["data-pad-key", "data-pad-repeat"]),
      Pt = new Set(["href", "src", "srcset", "xlink:href"]),
      ct = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      bt = "img, picture, video";

    function mt(tt, rt, Bt) {
      const kt = tt.toLowerCase();
      return "style" === kt ? rt.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Pt.has(kt) && "A" !== Bt.tagName ? Kt(tt, rt) : ht.has(kt) || Ot.has(kt) || kt.startsWith("data-pad-") && !jt.has(kt) ? rt : rt.replace(/\S/g, "*")
    }

    function yt(tt) {
      if (!/^(https?:\/\/|\/)/i.test(tt)) return tt;
      let rt;
      try {
        rt = new URL(tt, "https://bloxd.invalid")
      } catch {
        return tt
      }
      const [Bt = "", ...kt] = rt.pathname.split("/").slice(1), St = `/${Bt}${kt.some((tt=>""!==tt))?"/*":""}`;
      return tt.startsWith("/") ? St : `${rt.origin}${St}`
    }

    function Ft(tt) {
      if (tt)
        for (const [rt, Bt] of Object.entries(tt)) ct.has(rt) ? delete tt[rt] : "string" === typeof Bt && (tt[rt] = yt(Bt))
    }

    function pt(tt) {
      ! function(tt) {
        if (Array.isArray(tt))
          for (const rt of tt) {
            const tt = null === rt || void 0 === rt ? void 0 : rt.data;
            tt && "object" === typeof tt && ("string" === typeof tt.href && (tt.href = yt(tt.href)), tt.payload && "object" === typeof tt.payload && Ft(tt.payload))
          }
      }(tt.properties.$snapshot_data), Ft(tt.properties), "$screen" === tt.event && String(tt.properties.$screen_name).startsWith("custom: ") && (tt.properties.$screen_name = `custom: ${String(tt.properties.game_analytics_id)}`), Ft(tt.properties.$set), Ft(tt.properties.$set_once), Ft(tt.$set), Ft(tt.$set_once)
    }
    const st = kt.l.map((tt => `.${tt}`)).join(", "),
      Ct = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      Vt = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      Tt = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", st, Ct].join(", ");

    function ut(tt, rt) {
      try {
        if (rt && null === rt.closest(Tt)) return tt
      } catch {}
      return "*".repeat(tt.length)
    }

    function Jt(tt, rt, Bt) {
      if (Vt.has(tt.toLowerCase())) try {
        if (!Bt || null !== Bt.closest(Ct)) return "*".repeat(rt.length)
      } catch {
        return "*".repeat(rt.length)
      }
      return Kt(tt, rt)
    }
    const At = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function qt(tt, rt) {
      return null !== rt && void 0 !== rt && rt.closest(st) && !rt.closest(Ct) ? tt : tt.replace(/\S/g, "*")
    }

    function zt(tt) {
      const rt = function(tt) {
        return tt.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...At, bt].join(", "),
            maskTextSelector: "*",
            maskTextFn: tt.showsChat ? qt : null,
            maskAttributeFn: mt,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...At, (rt = tt.ownOrigins, `img[src^="http"]${rt.map((tt=>`:not([src^="${tt}/"])`)).join("")}`)].join(", "),
            maskTextSelector: tt.showsChat ? Ct : `${Ct}, ${st}`,
            maskAttributeFn: Jt,
            maskInputFn: tt.showsInputs ? ut : null
          }
        };
        var rt
      }(tt);
      return {
        api_host: tt.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: tt.recordingId,
          isIdentifiedID: !1,
          sessionID: tt.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Yt],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: tt.allowAutomatedBrowsers,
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
        enable_recording_console_log: rt.enable_recording_console_log,
        before_send: rt => {
          const Bt = wt(rt);
          return null === Bt || (tt.anonymised && pt(Bt), "$snapshot" === Bt.event ? function(tt, rt) {
            const {
              $snapshot_data: Bt,
              $window_id: kt
            } = tt.properties;
            try {
              rt({
                windowId: kt,
                events: Bt
              })
            } catch (St) {
              console.error("Session replay couldn't take a page recording batch.", St)
            }
          }(Bt, tt.onDomBatch) : tt.onTimelineEvent(Bt)), null
        },
        disable_session_recording: !tt.recordDom,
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
          ...rt.session_recording
        }
      }
    }

    function lt() {
      return window.__PosthogExtensions__
    }
    var ot = Bt(5973),
      et = Bt(6948),
      Ht = Bt(6963),
      vt = Bt(967),
      It = Bt(969),
      Gt = Bt(5947),
      Rt = Bt(2256),
      Et = Bt(10735),
      tr = Bt(10731),
      rr = Bt(112),
      Br = Bt(976),
      kr = Bt(1049),
      Sr = Bt(978),
      Nr = Bt(6977);
    const gr = /^\d{1,10}$/,
      Lr = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function Yr(tt) {
      return Object.fromEntries(tt.filter((tt => null !== tt[1] && "" !== tt[1])))
    }

    function Dr() {
      var tt;
      const rt = (0, Br.b)();
      return Yr([
        ["device_pixel_ratio", Math.round(100 * (0, Sr.e)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (tt = ["rec2020", "p3"].find((tt => matchMedia(`(color-gamut: ${tt})`).matches))) && void 0 !== tt ? tt : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, rr.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === rt ? null : rt]
      ])
    }

    function dr() {
      const tt = (0, rr.getGpuVendor)();
      return Yr([
        ["gpu_vendor", tt],
        ["gpu_family", (0, It.t)()],
        ["gpu_class", (0, vt.m)(tt)],
        ["gpu_model", (0, It.x)()]
      ])
    }

    function xr(tt) {
      return void 0 !== tt && Lr.test(tt) ? tt : null
    }
    class nr {
      constructor(tt) {
        this.replay = tt, this.refreshHz = null
      }
      start() {
        Promise.all([(0, tr.d)(), (0, Nr.w)()]).then((tt => {
          let [rt] = tt;
          this.tag(function(tt) {
            var rt, Bt;
            const kt = (0, rr.getOperatingSystem)(),
              St = xr(null === tt || void 0 === tt ? void 0 : tt.platformVersion),
              Nt = null === tt ? null : (0, Et.b)(tt),
              gt = xr(null === Nt || void 0 === Nt ? void 0 : Nt.version),
              Lt = (0, Et.h)({
                os: kt,
                userAgent: navigator.userAgent,
                agent: (0, rr.getUserAgentDetails)(),
                appIosVersion: kr.o,
                hintsPlatformVersion: null !== St && void 0 !== St ? St : void 0
              }),
              Yt = "none" === Lt.source || "frozen_user_agent" === Lt.source ? null : Lt;
            return Yr([
              ["android_model", (0, Nr.b)()],
              ["cpu_architecture", (0, Nr.l)()],
              ["os_bitness", "32" === (null === tt || void 0 === tt ? void 0 : tt.bitness) || "64" === (null === tt || void 0 === tt ? void 0 : tt.bitness) ? tt.bitness : null],
              ["browser_full_version", null !== Nt && null !== gt ? `${Nt.brand.slice(0,40)} ${gt}` : null],
              ["real_os_version", null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.version) && void 0 !== rt ? rt : null],
              ["real_os_version_source", null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.source) && void 0 !== Bt ? Bt : null],
              ["windows_release", "windows" === kt && null !== St ? (0, Et.l)(St) : null]
            ])
          }("string" === typeof rt ? null : rt))
        })), Rt.appBridge.ready.then((() => {
          this.tag(function() {
            var tt, rt;
            const Bt = null !== (tt = null === (rt = Rt.appBridge.appHello) || void 0 === rt ? void 0 : rt.build) && void 0 !== tt ? tt : "";
            return Yr([
              ["app_version", (0, et.e)()],
              ["app_build", gr.test(Bt) ? Bt : null]
            ])
          }())
        })), (0, Gt.o)((tt => {
          this.onAnalyticsUpdate(tt)
        }))
      }
      onAnalyticsUpdate(tt) {
        const rt = (0, ot.l)(tt, "mg");
        if (void 0 === rt) return;
        const Bt = Math.round(rt);
        Bt !== this.refreshHz && (this.refreshHz = Bt, this.tag(Yr([
          ["refresh_hz", Bt],
          ["refresh_hz_band", (0, Ht.g)(Bt)]
        ])))
      }
      tag(tt) {
        Object.keys(tt).length > 0 && this.replay.setSessionProperties(tt)
      }
    }
    var Ur = Bt(469),
      Mr = Bt(855);

    function ir() {
      var tt;
      const rt = navigator,
        Bt = new Date;
      return {
        local_hour: Bt.getHours(),
        local_weekday: Bt.getDay(),
        ...rt.hardwareConcurrency ? {
          cpu_cores: rt.hardwareConcurrency
        } : {},
        ...rt.deviceMemory ? {
          device_memory_gb: rt.deviceMemory
        } : {},
        ...null !== (tt = rt.connection) && void 0 !== tt && tt.effectiveType ? {
          network_type: rt.connection.effectiveType
        } : {},
        ...Dr()
      }
    }

    function Wr(tt) {
      var rt;
      const Bt = tt.tags;
      return {
        panel_entry_reason: null !== (rt = Bt.recording_reason) && void 0 !== rt ? rt : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Bt.sample_rate ? {} : {
          panel_entry_sample_rate: Bt.sample_rate
        }
      }
    }

    function fr(tt, rt) {
      return {
        recording_id: tt.recordingId,
        recording_scopes: tt.scopes.join(","),
        dom_recorded: rt
      }
    }

    function Kr(tt, rt) {
      const Bt = {};
      for (const [kt, St] of Object.entries(rt)) Bt[`${tt}${kt}`] = St;
      return Bt
    }
    var Zr = Bt(1187),
      Xr = Bt(7463);
    class Qr {
      constructor(tt) {
        this.options = tt, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(tt, rt) {
        this.evictExpired(tt, rt);
        let Bt = this.buckets.get(tt);
        var kt, St;
        (void 0 === Bt || rt - Bt.startMs >= this.options.windowMs) && (Bt = {
          startMs: rt,
          count: 0,
          suppressed: null !== (kt = null === (St = Bt) || void 0 === St ? void 0 : St.suppressed) && void 0 !== kt ? kt : 0
        }, this.buckets.set(tt, Bt));
        if (Bt.count >= this.options.maxPerWindow) return Bt.suppressed++, null;
        Bt.count++;
        const Nt = Bt.suppressed;
        return Bt.suppressed = 0, Nt
      }
      evictExpired(tt, rt) {
        if (!(rt - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = rt;
          for (const [Bt, kt] of this.buckets) {
            const St = (rt - kt.startMs) / this.options.windowMs;
            Bt !== tt && St >= (0 === kt.suppressed ? 1 : 10) && this.buckets.delete(Bt)
          }
        }
      }
    }

    function wr(tt, rt, Bt) {
      const kt = new URL(tt);
      return kt.pathname = `${kt.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(rt)}`, kt.searchParams.set("timestamp", String(Math.round(Bt - 5e3))), kt.toString()
    }
    class hr {
      constructor(tt) {
        this.options = tt, this.throttle = new Qr({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(tt, rt) {
        const Bt = Date.now(),
          kt = this.throttle.allow("logged", Bt);
        var St;
        null !== kt && this.options.captureError(tt.message || tt.name, {
          error_name: tt.name || null,
          error_fingerprint: null !== (St = rt.fingerprint) && void 0 !== St ? St : null,
          suppressed_since_last: kt
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: wr(this.options.dashboardHost, this.options.getSessionId(), Bt)
          } : {}
        }
      }
    }

    function Or(tt) {
      return tt < 50 ? "<50" : tt < 100 ? "50-100" : tt < 200 ? "100-200" : tt < 400 ? "200-400" : "400+"
    }
    class jr {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(tt, rt) {
        this.gamesJoined.includes(tt) || this.gamesJoined.push(tt), null === this.firstGame && (this.firstGame = {
          joinedAtMs: rt,
          leftAtMs: null
        })
      }
      gameLeft(tt) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = tt)
      }
      setFlag(tt) {
        return !this.flags.has(tt) && (this.flags.add(tt), !0)
      }
      setFpsTags(tt) {
        this.fpsTags = tt
      }
      addHitch(tt) {
        return !(tt <= this.maxHitchMs) && (this.maxHitchMs = tt, !0)
      }
      addPingSample(tt) {
        const rt = this.pingTags();
        this.pingSumMs += tt, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, tt);
        const Bt = this.pingTags();
        return (null === rt || void 0 === rt ? void 0 : rt.ping_avg_bucket) !== (null === Bt || void 0 === Bt ? void 0 : Bt.ping_avg_bucket) || (null === rt || void 0 === rt ? void 0 : rt.ping_max_bucket) !== (null === Bt || void 0 === Bt ? void 0 : Bt.ping_max_bucket)
      }
      addUnboundKeyPresses(tt) {
        for (const [Bt, kt] of tt) {
          var rt;
          this.unboundKeyPresses.set(Bt, (null !== (rt = this.unboundKeyPresses.get(Bt)) && void 0 !== rt ? rt : 0) + kt)
        }
      }
      setPointerDevice(tt) {
        const rt = tt !== this.pointerDevice;
        return this.pointerDevice = tt, rt
      }
      toProperties() {
        var tt;
        let rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (tt = this.gamesJoined[0]) && void 0 !== tt ? tt : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(rt),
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
        let tt = 0,
          rt = "",
          Bt = 0;
        for (const [kt, St] of this.unboundKeyPresses) tt += St, (St > Bt || St === Bt && kt < rt) && (rt = kt, Bt = St);
        return {
          unbound_key_presses: tt,
          top_unbound_key: rt
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Or(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Or(this.maxPingMs)
        }
      }
      isQuickQuit(tt) {
        var rt;
        if (null === this.firstGame) return !1;
        const Bt = null !== (rt = this.firstGame.leftAtMs) && void 0 !== rt ? rt : tt;
        return null !== Bt && Bt - this.firstGame.joinedAtMs < kt.w
      }
    }
    var Pr = Bt(778),
      cr = Bt(482),
      br = Bt(155),
      mr = Bt(1289),
      yr = Bt(153),
      Fr = Bt(13),
      pr = Bt(2571),
      ar = Bt(1761),
      sr = Bt(19),
      Cr = Bt(1759),
      Vr = Bt(1590),
      Tr = Bt(1966),
      ur = Bt(3019),
      Jr = Bt(2127),
      Ar = Bt(42900),
      qr = Bt(42896),
      zr = Bt(1664);
    class lr {
      constructor(tt, rt, Bt) {
        this.replay = tt, this.quitContext = rt, this.flows = Bt, this.errorThrottle = new Qr({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new Qr({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (tt => {
            const rt = tt.error;
            this.captureError("error", tt.message, tt.filename ? `${tt.filename}:${tt.lineno}:${tt.colno}` : null, rt instanceof Error ? rt.name : null, (0, qr.e)(tt))
          })), window.addEventListener("unhandledrejection", (tt => {
            const rt = tt.reason;
            this.captureError("unhandled_rejection", rt instanceof Error ? rt.message : String(rt), null, rt instanceof Error ? rt.name : null, (0, qr.e)(tt))
          })), sr.g.subscribe("unrecoverableError", (tt => {
            this.captureError("unrecoverable", tt, null, null, !0)
          })),
          function(tt) {
            var rt, Bt;
            if ("undefined" === typeof PerformanceObserver || null === (rt = null === (Bt = PerformanceObserver.supportedEntryTypes) || void 0 === Bt ? void 0 : Bt.includes("long-animation-frame")) || void 0 === rt || !rt) return;
            let kt = null;
            new PerformanceObserver((rt => {
              for (const Nt of rt.getEntries()) {
                var Bt, St;
                const rt = Nt,
                  gt = !(null !== kt && rt.startTime - kt.endMs < 50) || rt.duration >= 3 * (null !== (Bt = null === (St = kt) || void 0 === St ? void 0 : St.durationMs) && void 0 !== Bt ? Bt : 0);
                kt = {
                  endMs: rt.startTime + rt.duration,
                  durationMs: rt.duration
                }, !document.hidden && rt.duration >= 100 && gt && tt({
                  frameMs: rt.duration,
                  mainThreadMs: (0, zr.m)(rt)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((tt => {
            this.onFrameHitch(tt)
          }))
      }
      attachToRender() {
        var tt;
        if (this.attachedToRender) return;
        const rt = (0, Vr.rb)().gameRender();
        if (null === rt) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", rt.renderer]
          ]),
          ...dr()
        });
        const Bt = null !== (tt = rt.contextEvents) && void 0 !== tt ? tt : rt.canvas;
        Bt.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Bt.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(tt, rt, Bt, St, Nt) {
        const gt = Zt(rt).slice(0, 300);
        Nt && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const Lt = this.errorThrottle.allow(`${tt}:${gt}`, Date.now());
        null !== Lt && (this.replay.captureClientError(tt, gt, {
          source: Bt,
          error_name: St,
          suppressed_since_last: Lt
        }), this.replay.addReplayMarker(kt.s.error, {
          kind: tt,
          message: gt
        }))
      }
      onFrameHitch(tt) {
        let {
          frameMs: rt,
          mainThreadMs: Bt
        } = tt;
        const kt = this.flows.stay;
        if (null === kt || null === kt.playableAtMs || performance.now() - kt.playableAtMs < 2e3) return;
        (0, Jr.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(rt));
        const St = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== St && this.replay.capture("frame_hitch", {
          pg: Math.round(rt),
          main_thread_ms: Math.round(Bt),
          game_name_with_variation: kt.name,
          suppressed_since_last: St
        })
      }
    }
    var or = Bt(9890),
      er = Bt(471),
      Hr = Bt(1326);
    class vr {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = tt, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === rt ? 1 / 0 : tt.indexOf(rt)
      }
      reach(tt) {
        const rt = this.steps.indexOf(tt);
        if (rt > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, rt), null;
        const Bt = rt === this.gateIndex ? Math.max(rt, this.heldIndex) : rt;
        return Bt <= this.furthestIndex ? null : (this.furthestIndex = Bt, Bt)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Ir = {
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
    class Gr {
      constructor(tt) {
        this.threshold = tt, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(tt) {
        const {
          count: rt,
          windowMs: Bt
        } = this.threshold;
        if (!this.armed && tt - this.lastAtMs >= Bt && (this.armed = !0), this.lastAtMs = tt, !this.armed) return !1;
        for (this.times.push(tt); this.times.length > 0 && tt - this.times[0] >= Bt;) this.times.shift();
        return !(this.times.length < rt) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Rr {
      constructor(tt) {
        this.onSignal = tt, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [rt, Bt] of Object.entries(Ir)) this.bursts.set(rt, new Gr(Bt))
      }
      note(tt, rt) {
        if (this.bursts.get(tt).note(rt)) {
          const {
            count: rt,
            windowMs: Bt
          } = Ir[tt];
          this.signal(tt, rt, Bt)
        }
      }
      checkIdle(tt) {
        let {
          nowMs: rt,
          lastInputAtMs: Bt,
          pointerLocked: kt,
          playable: St,
          visible: Nt
        } = tt;
        rt - (null !== Bt && void 0 !== Bt ? Bt : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && kt && St && Nt && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const rt = tt && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (tt ? 1 : 0),
          frustration_signals: rt.join(",")
        }
      }
      signal(tt, rt, Bt) {
        this.signalCount++, this.seen.includes(tt) || this.seen.push(tt), this.onSignal(tt, rt, Bt)
      }
    }
    const Er = or.h.indexOf("first_input"),
      tB = or.h.indexOf("first_move"),
      rB = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class BB {
      constructor(tt, rt, Bt) {
        this.replay = tt, this.quitContext = rt, this.deps = Bt, this.ladder = new vr(or.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Qr({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new gt(tt), this.frustration = new Rr(((tt, rt, Bt) => {
          this.onFrustration(tt, rt, Bt)
        })), rt.setFlowProperties((tt => this.quitProperties(tt)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var tt;
        this.reachStep("page_loaded"), sr.g.subscribe("sessionReplayStayOpened", (tt => {
          this.resendStay(tt)
        })), sr.g.subscribe("pointerLockUpdate", (tt => {
          this.pointerLockChanged(tt)
        })), sr.g.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), sr.g.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), sr.g.subscribe("controlsTutorialShown", (tt => {
          this.controlsTutorialShown(tt)
        })), sr.g.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), sr.g.subscribe("appManagerUpdated|menuStack", (tt => {
          this.menuStackChanged(tt)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (tt = (0, Ar.c)()) || void 0 === tt || tt.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(tt, rt, Bt) {
        const kt = Bt && rt === this.lastGameName;
        this.lastGameName = rt, this.stopWatchingMoves();
        const St = {
          name: rt,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new vr(or.h, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = St, this.reachStayStep("joined"), tt >= 2 && !kt && this.reachStep("second_game"), St
      }
      gamePlayable() {
        const tt = this.currentStay;
        null !== tt && (tt.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const tt = this.currentStay;
        null === tt || null === tt.playableAtMs || tt.ladder.furthestStepIndex >= Er || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      kn() {
        var tt, rt, Bt;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (tt = this.quitContext.getLastInputAtMs()) && void 0 !== tt ? tt : 0, null !== (rt = null === (Bt = this.currentStay) || void 0 === Bt ? void 0 : Bt.playableAtMs) && void 0 !== rt ? rt : 0),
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
          input: rB[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(tt) {
        const rt = this.menuStack;
        this.menuStack = tt;
        const Bt = (0, Hr.P)(tt);
        if (null === Bt || rt.includes(Bt)) return;
        if ("dialog" === Bt.kind) return void this.menuOpened(Bt.menu, "inventory" === Bt.menu ? "first_inventory_open" : null);
        const kt = "pause" === Bt.kind || Bt.page === er.j.SETTINGS;
        this.menuOpened("pause" === Bt.kind ? "pause" : Bt.page, kt ? "first_settings_open" : null), kt && !(0, Hr.f)(rt) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(tt) {
        tt ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(tt) {
        const rt = `controls_tutorial_${tt}`;
        this.activations.has(rt) || (this.activations.add(rt), this.replay.capture("controls_tutorial_shown", {
          tutorial: tt,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const tt = this.currentStay;
        null !== tt && tt.unboundKeyPresses < or.j && (tt.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: tt.unboundKeyPresses
        }))
      }
      noteFrustration(tt) {
        this.frustration.note(tt, this.deps.now())
      }
      quitProperties(tt) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(tt),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var tt;
        return {
          furthest_step: null !== (tt = this.ladder.furthest) && void 0 !== tt ? tt : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(tt) {
        null !== this.ladder.reach(tt) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(kt.s.step, {
          step: or.b.indexOf(tt)
        }))
      }
      resendStay(tt) {
        const rt = this.currentStay;
        var Bt;
        null !== rt && rt.name === tt && this.deps.publishStayProgress({
          furthestStep: null !== (Bt = rt.ladder.furthest) && void 0 !== Bt ? Bt : void 0,
          unboundKeyPresses: rt.unboundKeyPresses
        })
      }
      reachStayStep(tt) {
        var rt;
        const Bt = null === (rt = this.currentStay) || void 0 === rt ? void 0 : rt.ladder;
        void 0 !== Bt && null !== Bt.reach(tt) && this.deps.publishStayProgress({
          furthestStep: Bt.furthest
        })
      }
      menuOpened(tt, rt) {
        this.replay.capture("menu_opened", {
          menu: tt
        }), null !== rt && this.activate(rt)
      }
      activate(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(tt) || (this.activations.add(tt), this.replay.capture(tt, {
          ...rt,
          ...this.timing()
        }))
      }
      timing() {
        var tt, rt;
        const Bt = this.deps.now(),
          kt = null !== (tt = null === (rt = this.currentStay) || void 0 === rt ? void 0 : rt.playableAtMs) && void 0 !== tt ? tt : null;
        return {
          ms_since_page_load: Math.round(Bt),
          ms_since_playable: null === kt ? null : Math.round(Bt - kt)
        }
      }
      onFrustration(tt, rt, Bt) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(kt.s.frustration, {
          signal: or.d.indexOf(tt)
        });
        const St = this.frustrationThrottle.allow(tt, Date.now());
        null !== St && this.replay.capture("frustration_signal", {
          signal: tt,
          count: rt,
          window_ms: Bt,
          suppressed_since_last: St
        })
      }
      watchMoves() {
        var tt, rt;
        if (0 === this.moveSubscriptions.length && (null !== (tt = null === (rt = this.currentStay) || void 0 === rt ? void 0 : rt.ladder.furthestStepIndex) && void 0 !== tt ? tt : 1 / 0) < tB) {
          const tt = () => {
            this.moved()
          };
          this.moveSubscriptions = [sr.g.subscribe("usedKeyboard", tt), sr.g.subscribe("stickMoved", tt)]
        }
      }
      stopWatchingMoves() {
        for (const tt of this.moveSubscriptions) sr.g.unsubscribe(tt);
        this.moveSubscriptions = []
      }
    }
    const kB = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      SB = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function NB(tt) {
      var rt;
      return null !== (rt = SB.find((rt => tt.includes(rt)))) && void 0 !== rt ? rt : "none"
    }

    function gB(tt, rt, Bt) {
      return null !== tt && rt - tt < Bt
    }
    class LB {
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
      setFlowProperties(tt) {
        this.flowProperties = tt
      }
      noteInput(tt) {
        this.history.lastInputAtMs = tt
      }
      noteHitch(tt) {
        this.history.lastHitchAtMs = tt
      }
      noteDeath(tt) {
        this.history.lastDeathAtMs = tt
      }
      noteError(tt) {
        this.history.lastErrorAtMs = tt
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
      noteAdFinished(tt) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = tt
      }
      noteLoadStep(tt) {
        this.lastLoadStep = tt
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(tt) {
        const rt = function(tt, rt) {
            var Bt, kt;
            const St = [];
            return gB(rt.lastHitchAtMs, tt.nowMs, 15e3) && St.push("quit_after_hitch"), gB(rt.lastDeathAtMs, tt.nowMs, 15e3) && St.push("quit_after_death"), tt.loading ? St.push("quit_during_load") : "page" !== tt.quitFrom || tt.inGame && !tt.menuOpen || St.push("quit_in_menu"), gB(null !== (Bt = rt.lastInputAtMs) && void 0 !== Bt ? Bt : 0, tt.nowMs, 6e4) || St.push("quit_idle"), (!0 === rt.adPlaying || gB(null !== (kt = rt.lastAdFinishedAtMs) && void 0 !== kt ? kt : null, tt.nowMs, 3e4)) && St.push("quit_after_ad"), St
          }(tt, this.history),
          Bt = function(tt, rt) {
            var Bt;
            return gB(rt.lastDeathAtMs, tt, 1e4) || gB(null !== (Bt = rt.lastErrorAtMs) && void 0 !== Bt ? Bt : null, tt, 1e4)
          }(tt.nowMs, this.history),
          kt = {
            quit_from: tt.quitFrom,
            in_game: tt.inGame,
            quit_reasons: rt.join(","),
            quit_reason: NB(rt),
            rage_quit: Bt,
            ...this.flowProperties(Bt)
          };
        var St;
        rt.includes("quit_during_load") && (kt.last_load_step = null !== (St = this.lastLoadStep) && void 0 !== St ? St : "none");
        null !== tt.gameName && (kt.game_name_with_variation = tt.gameName, kt.game_name = (0, br.Ab)(tt.gameName));
        for (const Nt of kB) kt[Nt] = rt.includes(Nt);
        return {
          reasons: rt,
          properties: kt
        }
      }
    }
    class YB {
      constructor(tt) {
        this.deps = tt, this.quitContext = new LB, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(tt) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", tt)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(tt) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: tt
        })
      }
      gameLeft(tt) {
        const rt = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Bt = this.switching,
          kt = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === tt) return;
        if (Bt || (this.loading = !1), rt) return void this.quitContext.forgetGame();
        const St = this.quitContext.quit({
          quitFrom: "game",
          gameName: tt,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: kt,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Bt ? this.captureSwitch(St) : this.startPendingQuit(St)
      }
      gameReplayOpened(tt) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(tt), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: tt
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
      pageHidden(tt) {
        if (this.exited) return;
        this.exited = !0;
        const rt = this.pendingQuit;
        null !== rt && (clearTimeout(rt.timer), this.pendingQuit = null, this.deps.onGameQuit(rt.quit), this.deps.captureOnExit("quit_context", rt.quit.properties, rt.atEpochMs));
        const Bt = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          kt = this.quitContext.quit(Bt);
        this.inGame && this.deps.onGameQuit(kt), this.deps.captureOnExit("quit_context", {
          ...tt,
          ...kt.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(tt) {
        this.resolvePendingQuitAsSwitch();
        const rt = {
          quit: tt,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === rt && (this.pendingQuit = null, this.deps.onGameQuit(tt), this.deps.capture("quit_context", tt.properties, rt.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = rt
      }
      resolvePendingQuitAsSwitch() {
        const tt = this.pendingQuit;
        null !== tt && (clearTimeout(tt.timer), this.pendingQuit = null, "string" === typeof tt.quit.properties.game_name_with_variation && this.captureSwitch(tt.quit))
      }
      captureSwitch(tt) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: tt.properties.game_name_with_variation,
          from_game_name: tt.properties.game_name,
          after_death: tt.reasons.includes("quit_after_death"),
          after_hitch: tt.reasons.includes("quit_after_hitch")
        })
      }
    }
    var DB = Bt(9898);
    class dB {
      constructor(tt) {
        this.replay = tt, this.pointerLockThrottle = new Qr({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(tt) {
        tt.onUnboundKey((tt => {
          this.onUnboundKey(tt)
        })), tt.onPointerLock((tt => {
          const rt = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== rt && this.replay.capture("pointer_lock_changed", {
            locked: tt,
            in_game: "inGame" === Fr.e.get("gameState"),
            menu_open: (0, Jr.s)(),
            suppressed_since_last: rt
          })
        })), sr.g.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(tt) {
        var rt, Bt;
        const kt = (0, Cr.b)().gameNameWithVariation;
        kt !== this.game && (this.flush(!1), this.game = kt);
        const St = null !== (rt = (0, DB.j)(tt)) && void 0 !== rt ? rt : tt;
        this.counts.set(St, (null !== (Bt = this.counts.get(St)) && void 0 !== Bt ? Bt : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(tt) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const rt = (Bt = this.counts, [...Bt].sort(((tt, rt) => rt[1] - tt[1] || (tt[0] < rt[0] ? -1 : 1))));
        var Bt;
        let kt = 0;
        for (const [, Nt] of rt) kt += Nt;
        const St = {
          key_counts: Object.fromEntries(rt),
          keys: rt.map((tt => {
            let [rt] = tt;
            return rt
          })).join(","),
          top_key: rt[0][0],
          presses: kt,
          game_name: null === this.game ? null : (0, br.Ab)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), tt ? this.replay.captureOnExit("unbound_keys", St) : this.replay.capture("unbound_keys", St)
      }
    }
    var xB = Bt(459);

    function nB(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = xB.n[tt]) || void 0 === Bt ? void 0 : Bt.toLowerCase()) && void 0 !== rt ? rt : String(tt)
    }
    class UB {
      constructor(tt, rt) {
        this.replay = tt, this.quitContext = rt, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(tt) {
        if (this.steps.has(tt)) return;
        const rt = performance.now();
        this.steps.set(tt, rt);
        const Bt = nB(tt);
        this.quitContext.noteLoadStep(Bt), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Bt,
          step_number: tt,
          ms_since_page_load: Math.round(rt),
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
        let tt = null,
          rt = null;
        for (const [kt, St] of [...this.steps].sort(((tt, rt) => tt[1] - rt[1]))) null !== rt && (null === tt || St - rt > tt.ms) && (tt = {
          step: kt,
          ms: St - rt
        }), rt = St;
        const Bt = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Bt,
          slowest_load_step: null === tt ? null : nB(tt.step),
          slowest_load_step_ms: null === tt ? null : Math.round(tt.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var MB = Bt(811);
    class iB {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(tt) {
        if (this.events++, 0 !== tt.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: rt,
            deltaY: Bt
          } = tt;
          0 === rt || 0 === Bt || tt.shiftKey || this.diagonals++, 0 !== Bt && this.addPixelStep(Math.abs(Bt))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(tt) {
        this.pixelEvents++, 0 === this.notch && tt >= 10 && (this.notch = tt), (tt >= 2 && tt === this.previousDelta || this.isWholeNotches(tt)) && this.mouseLikeEvents++, this.previousDelta = tt
      }
      isWholeNotches(tt) {
        if (0 === this.notch || tt < 10) return !1;
        const rt = tt > this.notch ? tt / this.notch : this.notch / tt;
        return Math.abs(rt - Math.round(rt)) < .02
      }
      decide() {
        const tt = this.pixelEvents >= 20,
          rt = this.sawPinchGesture || this.diagonals > 0,
          Bt = this.sawPinchGesture || this.diagonals >= 3 || tt && this.mouseLikeEvents <= .3 * this.pixelEvents,
          kt = this.lineEvents >= 3 || tt && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Bt && this.lineEvents > 0 || kt && rt ? "unknown" : Bt ? "touchpad" : kt ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class WB {
      constructor(tt) {
        this.replay = tt, this.classifier = new iB, this.listening = new AbortController
      }
      start() {
        const tt = (0, MB.b)();
        if ("touchOnly" === tt) return;
        const rt = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (tt => {
          this.settle(this.classifier.addWheel(tt))
        }), rt), "mouseOnly" === tt && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), rt)
      }
      settle(tt) {
        null !== tt && (this.listening.abort(), this.replay.setPointerDevice(tt))
      }
    }
    const fB = ["keydown", "pointerdown", "touchstart"];

    function KB() {
      return performance.getEntriesByType("navigation")[0]
    }
    class ZB {
      constructor(tt) {
        this.replay = tt, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(tt) {
            var rt;
            let Bt = !1;
            const kt = (rt, kt, St) => {
              Bt || (Bt = !0, tt(rt, kt, St))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (rt = PerformanceObserver.supportedEntryTypes) && void 0 !== rt && rt.includes("first-input")) {
              const tt = new PerformanceObserver((rt => {
                const [Bt] = rt.getEntries();
                tt.disconnect(), kt(Bt.name, Bt.startTime, !0)
              }));
              return void tt.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const St = new AbortController,
              Nt = tt => {
                St.abort(), kt(tt.type, tt.timeStamp, !1)
              };
            for (const gt of fB) window.addEventListener(gt, Nt, {
              capture: !0,
              passive: !0,
              signal: St.signal
            })
          }(((tt, rt, Bt) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", tt],
              ["ms_since_page_load", Math.round(rt)],
              ["buffered", Bt]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(tt, rt) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", tt],
          ["ms_since_playable", Math.round(performance.now() - rt)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const tt = KB(),
          rt = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: tt ? Math.round(tt.responseStart) : null,
          first_contentful_paint_ms: rt ? Math.round(rt.startTime) : null,
          dom_content_loaded_ms: null !== tt && void 0 !== tt && tt.domContentLoadedEventEnd ? Math.round(tt.domContentLoadedEventEnd) : null,
          transfer_kb: tt ? Math.round(tt.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Bt = () => {
          var tt, rt;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (tt = null === (rt = KB()) || void 0 === rt ? void 0 : rt.loadEventStart) && void 0 !== tt ? tt : performance.now())
          })
        };
        "complete" === document.readyState ? Bt() : window.addEventListener("load", Bt, {
          once: !0
        })
      }
    }
    class XB {
      constructor(tt, rt) {
        this.replay = tt, this.quitContext = rt, this.settings = Fr.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        sr.g.subscribe("purchaseStarted", (tt => {
          let {
            product: rt
          } = tt;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: rt
          })
        })), sr.g.subscribe("purchaseEnded", (tt => {
          let {
            outcome: rt
          } = tt;
          this.replay.capture("purchase_ended", {
            outcome: rt
          })
        })), sr.g.subscribe("adRequested", (tt => {
          let {
            adKind: rt,
            provider: Bt
          } = tt;
          this.adRequest = {
            adKind: rt,
            provider: Bt,
            atMs: performance.now()
          }
        })), sr.g.subscribe("appManagerUpdated|soundOnFromAd", (tt => {
          tt && null !== this.playingAd ? this.onAdFinished() : tt || null !== this.playingAd || this.onAdStarted()
        })), sr.g.subscribe("appManagerUpdated|clientEscMenuOptions", (tt => {
          Fr.e.isApplyingDefaults ? this.settings = tt : this.onSettingsChanged(tt)
        }))
      }
      onAdStarted() {
        var tt, rt;
        const Bt = performance.now(),
          kt = null !== this.adRequest && Bt - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (tt = null === kt || void 0 === kt ? void 0 : kt.adKind) && void 0 !== tt ? tt : "unknown",
          provider: null !== (rt = null === kt || void 0 === kt ? void 0 : kt.provider) && void 0 !== rt ? rt : null,
          startedAtMs: Bt
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Bt))
      }
      onAdFinished() {
        const tt = performance.now(),
          rt = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(tt), this.replay.capture("ad_finished", {
          ...this.adProperties(rt, tt),
          ad_ms: Math.round(tt - rt.startedAtMs)
        })
      }
      adProperties(tt, rt) {
        return {
          ad_kind: tt.ad_kind,
          provider: tt.provider,
          minutes_since_page_load: Math.floor(rt / 6e4),
          in_game: "inGame" === Fr.e.get("gameState")
        }
      }
      onSettingsChanged(tt) {
        Object.assign(this.pendingSettings, function(tt, rt) {
          const Bt = {};
          for (const kt of Object.keys(rt)) tt[kt] !== rt[kt] && (Bt[kt] = rt[kt]);
          return Bt
        }(this.settings, tt)), this.settings = tt, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function QB(tt) {
      switch ((0, Pr.o)(tt)) {
        case cr.b.DISCORD_GUILD:
          return "discord_guild";
        case cr.b.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Pr.A)(tt) ? "public" : "private"
      }
    }
    class wB {
      constructor(tt) {
        this.replay = tt, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new ZB(tt), this.leaves = new YB({
          capture: (rt, Bt, kt) => {
            void 0 === kt ? tt.capture(rt, Bt) : tt.captureAt(rt, Bt, kt)
          },
          captureOnExit: (rt, Bt, kt) => {
            tt.captureOnExit(rt, Bt, kt)
          },
          onGameQuit: tt => {
            let {
              reasons: rt,
              properties: Bt
            } = tt;
            const kt = Bt.game_name_with_variation;
            sr.g.Fx("sessionReplayGameQuit", {
              reasons: rt,
              gameName: "string" === typeof kt ? kt : null
            })
          },
          isMenuOpen: Jr.s,
          isJoinAbandoned: ur.e,
          now: () => performance.now()
        }), this.joinLoad = new UB(tt, this.leaves.quitContext), this.flows = function(tt, rt) {
          return new BB(tt, rt, {
            now: () => performance.now(),
            isTouchScreen: () => Fr.e.get("isTouchScreen"),
            getInputDevice: () => Fr.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: tt => {
              sr.g.Fx("sessionReplayStayProgress", tt)
            }
          })
        }(tt, this.leaves.quitContext), this.health = new lr(tt, this.leaves.quitContext, this.flows)
      }
      start() {
        const tt = (0, Ar.c)(),
          rt = new dB(this.replay);
        null !== tt && rt.start(tt), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Bt = Fr.e.get("gameState");
        "inGame" === Bt ? this.joinConnectedGame() : "loadingScreen" !== Bt && "findingLobby" !== Bt || this.leaves.joinStarted(), this.subscribeToGameFlow(), new XB(this.replay, this.leaves.quitContext).start(), new WB(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Vr.fb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.lK()
        }), 1e3), window.addEventListener("pagehide", (() => {
          rt.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (tt => {
          tt.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const tt = tt => {
          var rt, Bt;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(tt.timeStamp), this.flows.input();
          const kt = null !== (rt = null === (Bt = this.flows.stay) || void 0 === Bt ? void 0 : Bt.playableAtMs) && void 0 !== rt ? rt : null;
          this.pageEvents.firstInGameInputSent || null === kt || this.pageEvents.onFirstInGameInput(tt.type, kt)
        };
        for (const rt of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(rt, tt, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        sr.g.subscribe("joinedGame", (tt => {
          let {
            gameNameWithVariation: rt,
            lobbyName: Bt
          } = tt;
          (0, ur.e)() || this.onJoinedGame(rt, Bt)
        })), sr.g.subscribe("leaveGame", (() => {
          var tt, rt;
          const Bt = null !== (tt = null === (rt = this.flows.stay) || void 0 === rt ? void 0 : rt.name) && void 0 !== tt ? tt : null;
          this.onLeftGame(), this.leaves.gameLeft(Bt)
        })), sr.g.subscribe("replayViewer|replayLoaded", (() => {
          const tt = this.flows.stay;
          null !== tt && (this.onLeftGame(), this.leaves.gameReplayOpened(tt.name))
        })), sr.g.subscribe("matchmakeAndPlayStepCompleted", (tt => {
          let {
            step: rt
          } = tt;
          this.joinLoad.stepCompleted(rt)
        })), sr.g.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), sr.g.subscribe("joinFailed", (tt => {
          let {
            step: rt,
            severity: Bt
          } = tt;
          this.leaves.joinFailed({
            step: rt,
            severity: Bt,
            game_name_with_variation: (0, Cr.b)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), sr.g.subscribe("kickedForAfk", (() => {
          var tt, rt;
          this.leaves.kickedForAfk(null !== (tt = null === (rt = this.flows.stay) || void 0 === rt ? void 0 : rt.name) && void 0 !== tt ? tt : null)
        })), sr.g.subscribe("unwantedLeftGame", (tt => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: tt.reason,
            can_reconnect: tt.canReconnect,
            automatically_reconnect: tt.automaticallyReconnect,
            requires_refresh: tt.requiresRefresh
          })
        })), sr.g.subscribe("appManagerUpdated|gameState", (tt => {
          "loadingScreen" === tt ? this.leaves.joinStarted() : "findingLobby" === tt ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Fr.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === tt ? this.onPlayable() : "landingPage" === tt && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), sr.g.subscribe("appManagerUpdated|gameEntrySource", (tt => {
          "autoReconnect" !== tt && "manualReconnect" !== tt || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === tt
          })
        })), sr.g.subscribe("sessionReplayPlayerKill", (tt => {
          let {
            killstreak: rt
          } = tt;
          this.replay.capture("player_kill", {
            killstreak: rt
          })
        }))
      }
      onPlayable() {
        (0, ur.e)() || (0, Cr.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Cr.e)()) return;
        const {
          gameNameWithVariation: tt,
          lobbyName: rt
        } = (0, Cr.b)();
        null !== tt && null !== rt ? this.onJoinedGame(tt, rt) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(tt, rt) {
        this.replay.takeFullSnapshot();
        const Bt = (0, Pr.A)(rt),
          kt = Fr.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, tt, "autoReconnect" === kt || "manualReconnect" === kt), "inGame" === Fr.e.get("gameState") && this.flows.gamePlayable();
        const St = Tr.clientSidePartyStateManager.getPartyInformation(),
          Nt = {
            game_name: (0, br.Ab)(tt),
            game_name_with_variation: tt,
            game_number: this.gamesJoined,
            game_analytics_id: (0, mr.g)(tt, Bt),
            is_custom_game: (0, yr.j)(tt),
            lobby_type: QB(rt),
            in_party: null !== St,
            party_size: null === St ? 0 : St.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(tt, Nt), this.replay.capture("game_joined", {
          ...Nt,
          entry_source: kt
        }), this.replay.capture("$screen", {
          $screen_name: Nt.is_custom_game ? `custom: ${Nt.game_analytics_id}` : Nt.game_name
        }), this.subscribeToDeaths(tt)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const tt = this.flows.stay;
        null !== tt && (this.replay.capture("game_left", {
          game_name_with_variation: tt.name,
          duration_ms: Date.now() - tt.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(tt) {
        this.unsubscribeDeaths();
        let rt = !0;
        this.unsubscribeDeaths = pr.gameBridge.subscribe("localPlayerAliveSet", (Bt => {
          const St = rt && !Bt;
          if (rt = Bt, St) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [rt, Bt, St] = pr.gameBridge.lookup("localPos", null), Nt = {
              x: Math.round(rt),
              y: Math.round(Bt),
              z: Math.round(St)
            }, gt = this.flows.stay, Lt = null === gt ? {} : {
              death_number: ++gt.deaths,
              seconds_since_join: Math.round((Date.now() - gt.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...Nt,
              game_name_with_variation: tt,
              ...Lt
            }), this.replay.addReplayMarker(kt.s.death, Nt)
          }
        }))
      }
      lK() {
        this.health.attachToRender();
        const tt = performance.now(),
          rt = tt - this.lastTickMs,
          Bt = rt <= 5e3,
          St = this.flows.stay;
        if (null !== St && null !== St.playableAtMs && !document.hidden && Bt && St.visiblePlayedMs < 6e4 && (St.visiblePlayedMs += rt, St.visiblePlayedMs >= 6e4)) {
          const rt = Math.round(tt);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: St.name,
            ms_since_page_load: rt,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: rt
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.kn();
        const Nt = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(Nt && Bt && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / rt : null);
        const gt = Nt ? (0, ar.f)() : null;
        var Lt;
        (null !== gt && this.replay.addPingSample(gt), this.framesThisTick = 0, this.lastTickMs = tt, this.ticks++, this.ticks % 2 === 0) && (Nt && (this.inputSinceActiveMarker || !0 === (null === (Lt = (0, Ar.c)()) || void 0 === Lt ? void 0 : Lt.isHeld())) && this.replay.addReplayMarker(kt.s.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var hB = Bt(42859),
      OB = Bt(1487),
      jB = Bt(1465),
      PB = Bt(42864),
      cB = Bt(42943);

    function bB(tt) {
      return tt.map((tt => {
        let {
          event: rt
        } = tt;
        return rt.uuid
      }))
    }

    function mB(tt) {
      return tt.length + 64
    }
    async function yB() {
      return new Response("{}")
    }

    function FB(tt, rt, Bt, kt) {
      return PB.e.fetch(tt, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: rt,
        signal: (0, OB.t)(3e4)
      }, Bt, void 0, kt)
    }
    class pB {
      constructor(tt) {
        var rt, Bt, kt, St;
        let Nt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = tt, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (rt = Nt.url) && void 0 !== rt ? rt : `${jB.clientSideServerUrls.indexUrl}${hB.l}`, this.post = null !== (Bt = Nt.post) && void 0 !== Bt ? Bt : FB, this.isHidden = null !== (kt = Nt.isHidden) && void 0 !== kt ? kt : () => "hidden" === document.visibilityState, this.journal = null !== (St = Nt.journal) && void 0 !== St ? St : null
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
      add(tt) {
        var rt;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Bt = function(tt) {
            const rt = {
              ...tt.properties
            };
            return void 0 !== tt.$set && (rt.$set = {
              ...tt.properties.$set,
              ...tt.$set
            }), void 0 !== tt.$set_once && (rt.$set_once = {
              ...tt.$set_once,
              ...tt.properties.$set_once
            }), void 0 !== tt.$unset && (rt.$unset = tt.$unset), {
              uuid: tt.uuid,
              event: tt.event,
              timestampMs: tt.timestamp.getTime(),
              properties: JSON.stringify(rt)
            }
          }(tt),
          kt = (0, PB.i)(JSON.stringify(Bt));
        Bt.properties.length > hB.i || Bt.event.length > hB.g || mB(this.uploadToken) + kt > hB.c ? console.warn(`Session replay timeline event ${Bt.event.slice(0,hB.g)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Bt,
          bytes: kt,
          attempts: 0
        }), null === (rt = this.journal) || void 0 === rt || rt.timelineQueued(Bt), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((tt, rt) => tt.event.timestampMs - rt.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const tt = this.takeBatch();
          this.refusedTokens.has(tt.uploadToken) ? this.settle(tt, tt.events) : this.send(tt, this.unloading || this.isHidden())
        }
      }
      settle(tt, rt) {
        var Bt;
        tt.journalled && rt.length > 0 && (null === (Bt = this.journal) || void 0 === Bt || Bt.timelineSettled(bB(rt)))
      }
      rejournal(tt, rt) {
        if (!tt.journalled) {
          tt.journalled = !0;
          for (const {
              event: tt
            }
            of rt) {
            var Bt;
            null === (Bt = this.journal) || void 0 === Bt || Bt.timelineQueued(tt)
          }
        }
      }
      trimToCap() {
        var tt;
        let rt = this.retries.length + this.queue.length - 1e3;
        if (rt <= 0) return void(this.overflowWarned = !1);
        const Bt = Math.min(rt, this.retries.length),
          kt = this.retries.splice(0, Bt);
        rt -= Bt, kt.push(...this.queue.splice(0, rt)), null === (tt = this.journal) || void 0 === tt || tt.timelineSettled(bB(kt)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const tt = this.queue.shift(),
          rt = [tt];
        let Bt = mB(tt.uploadToken) + tt.bytes;
        for (; this.queue.length > 0 && rt.length < hB.d && this.queue[0].uploadToken === tt.uploadToken && Bt + this.queue[0].bytes <= 32768;) {
          const tt = this.queue.shift();
          rt.push(tt), Bt += tt.bytes
        }
        return {
          uploadToken: tt.uploadToken,
          events: rt,
          journalled: !0
        }
      }
      async send(tt, rt) {
        const Bt = await this.sendOnce(tt, rt ? rt => {
          rt ? (this.settle(tt, tt.events), tt.journalled = !1) : this.rejournal(tt, tt.events)
        } : void 0);
        if ("refused" === Bt && this.refusedTokens.add(tt.uploadToken), "retryLater" !== Bt) return void this.settle(tt, tt.events);
        const kt = [],
          St = [];
        for (const Nt of tt.events)(++Nt.attempts < 3 ? kt : St).push(Nt);
        St.length > 0 && (this.settle(tt, St), console.error(`Session replay timeline: dropped ${St.length} events after 3 attempts.`)), this.rejournal(tt, kt), this.retries.push(...kt), this.trimToCap()
      }
      async sendOnce(tt, rt) {
        const Bt = {
            uploadToken: tt.uploadToken,
            sentAtMs: Date.now(),
            events: tt.events.map((tt => tt.event))
          },
          kt = JSON.stringify(Bt);
        let St, Nt;
        try {
          St = await this.post(this.url, kt, (0, PB.i)(kt), rt), Nt = await (0, cB.d)(St)
        } catch (gt) {
          return console.warn("Session replay timeline upload failed.", gt), "retryLater"
        }
        return "dropped" === Nt.outcome ? console.error(`Session replay timeline upload failed with ${St.status}; dropped ${tt.events.length} events.`) : "refused" === Nt.outcome && console.warn(`Session replay timeline refused: ${Nt.reason}; dropping this recording's events.`), Nt.outcome
      }
    }
    var aB = Bt(42835),
      sB = Bt(7433),
      CB = Bt(1595);
    class VB {
      constructor(tt) {
        var rt;
        this.tags = new jr, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new gt(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Bt
        } = tt;
        this.onDomBatch = tt.onDomBatch;
        const Lt = null !== tt.onDomBatch;
        Lt && this.patchRecorder(), this.timeline = new pB(Bt.uploadToken, tt.dryRun ? {
            post: yB
          } : {
            journal: tt.timelineJournal
          }), this.timeline.start(),
          function(tt) {
            const rt = {
                supportedCompression: [St.d.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Bt = window;
            Bt._POSTHOG_REMOTE_CONFIG = {
              ...Bt._POSTHOG_REMOTE_CONFIG,
              [tt]: {
                config: rt
              }
            }
          }(tt.posthog.projectApiKey), St.e.init(tt.posthog.projectApiKey, zt({
            apiHost: tt.posthog.apiHost,
            recordingId: Bt.recordingId,
            recordDom: Lt,
            ownOrigins: [window.location.origin, new URL(jB.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Bt.anonymised,
            showsChat: (0, kt.F)(Bt),
            showsInputs: (0, kt.H)(Bt),
            allowAutomatedBrowsers: (0, sB.b)((0, sB.h)(), !1),
            onTimelineEvent: tt => {
              this.timeline.add(tt), "$pageview" === tt.event && tt.properties.$current_url && this.addReplayMarker("$pageview", {
                href: tt.properties.$current_url
              })
            },
            onDomBatch: tt => {
              this.takeDomBatch(tt)
            }
          })), Lt && St.e.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Bt.recordingId, St.e.onSessionId((tt => {
            tt !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${tt} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(tt, rt) {
            const {
              recording: Bt
            } = tt, kt = {
              ...Bt.tags,
              site_used: Mr.siteUsed,
              subsite_used: null !== Mr.subsiteUsed && void 0 !== Mr.subsiteUsed ? Mr.subsiteUsed : "",
              is_iframed: Mr.isIframed,
              entry_path: location.pathname,
              ...ir(),
              ...fr(Bt, rt),
              client_build: Ur.d
            };
            St.e.register(kt), null !== tt.videoStatus && St.e.register({
              replay_video_status: tt.videoStatus
            }), St.e.setPersonProperties(kt, {
              ...Kr("initial_", kt),
              ...Wr(Bt)
            })
          }(tt, Lt), new nr(this).start(),
          function(tt) {
            if (tt) return;
            const rt = tt => {
                St.e.register({
                  replay_visit_key: (0, Xr.d)(tt)
                })
              },
              Bt = (0, Zr.peekVisitSessionId)();
            null !== Bt && rt(Bt), (0, Zr.onVisitStarted)(rt)
          }(Bt.anonymised), this.fpsMonitor = new Nt.b({
            onEpisodeStarted: tt => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(tt)
              }), sr.g.Fx("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: tt => {
              this.capture("low_fps_episode", {
                duration_ms: tt.durationMs,
                min_fps: tt.minFps,
                avg_fps: tt.avgFps
              }), sr.g.Fx("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new hr({
            dashboardHost: null !== (rt = tt.posthog.dashboardHost) && void 0 !== rt ? rt : tt.posthog.apiHost,
            recordingId: Bt.recordingId,
            getSessionId: () => St.e.get_session_id(),
            domRecorded: Lt,
            captureError: (tt, rt) => {
              this.captureClientError("logged", tt, rt)
            }
          }), (0, CB.annotateLoggedErrors)(((tt, rt) => this.errorLogLink.annotate(tt, rt))), new wB(this).start()
      }
      capture(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        St.e.capture(tt, rt)
      }
      captureAt(tt, rt, Bt) {
        St.e.capture(tt, rt, {
          timestamp: new Date(Bt)
        })
      }
      captureOnExit(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        St.e.capture(tt, rt, {
          timestamp: new Date(Bt)
        })
      }
      captureClientError(tt, rt, Bt) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: tt,
          message: Zt(rt).slice(0, 300),
          source: null,
          error_name: null,
          ...Bt
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const tt = performance.now() + 1500,
          rt = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= tt) && clearInterval(rt)
          }), 100)
      }
      setVideoStatus(tt, rt) {
        St.e.register({
          replay_video_status: tt
        });
        const Bt = "stopped_cellular" === tt ? "cellular" : "stopped_error" === tt ? "error" : null;
        null !== Bt ? (this.capture("replay_video_stopped", {
          reason: Bt,
          detail: null === rt ? null : Zt(rt).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Bt
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(tt, rt) {
        this.heldMarkers.add(kt.s.videoPaused, {
          paused: tt,
          grabMs: Math.round(10 * rt) / 10
        })
      }
      stopDomRecording() {
        St.e.stopSessionRecording(), St.e.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), St.e.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(tt) {
        null !== this.onDomBatch ? this.onDomBatch(tt) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var tt;
        return !(null === (tt = St.e.sessionRecording) || void 0 === tt || !tt.started) && (lt().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const tt = lt().rrwebPlugins,
            rt = tt.getRecordConsolePlugin;
          tt.getRecordConsolePlugin = () => rt({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const tt = lt().rrweb.record,
          rt = tt.takeFullSnapshot;
        tt.takeFullSnapshot = tt => {
          rt(tt), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(kt.s.clock, {
          epochMs: (0, aB.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(tt, rt) {
        this.clockMarked && tt % rt !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(tt) {
        var rt, Bt;
        let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || St.e.sessionRecordingStarted()) && null !== (rt = null === (Bt = St.e.sessionRecording) || void 0 === Bt ? void 0 : Bt.tryAddCustomEvent(tt, kt)) && void 0 !== rt && rt
      }
      gameJoined(tt, rt) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(rt), St.e.register(rt), this.firstGameJoined || (this.firstGameJoined = !0, St.e.setPersonProperties(void 0, {
          first_game_ever: rt.game_name,
          first_game_ever_with_variation: rt.game_name_with_variation,
          first_game_ever_analytics_id: rt.game_analytics_id
        })), this.tags.gameJoined(tt, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(tt) {
        this.tags.setFlag(tt) && this.updateTags()
      }
      addHitch(tt) {
        this.tags.addHitch(tt) && this.updateTags()
      }
      setSessionProperties(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        St.e.register(tt), rt && St.e.setPersonProperties(tt)
      }
      addPingSample(tt) {
        this.tags.addPingSample(tt) && this.updateTags()
      }
      addFpsSample(tt) {
        this.fpsMonitor.addSample(tt, Date.now());
        const rt = this.fpsMonitor.getTags();
        null !== rt && (this.tags.setFpsTags(rt), this.updateTags())
      }
      addUnboundKeyPresses(tt) {
        this.tags.addUnboundKeyPresses(tt), this.updateTags()
      }
      setPointerDevice(tt) {
        this.tags.setPointerDevice(tt) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const tt = this.tags.toProperties(),
          rt = JSON.stringify(tt);
        rt !== this.lastTagsJson && (this.lastTagsJson = rt, St.e.register(tt), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, St.e.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const tt of this.gameContextKeys) St.e.unregister(tt);
        this.gameContextKeys = []
      }
    }
  },
  42835: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt
    });
    const kt = 20;
    let St = Date.now() - performance.now();

    function Nt() {
      const tt = performance.now(),
        rt = Date.now();
      return Math.abs(rt - (tt + St)) > kt && (St = rt - tt), tt + St
    }
  },
  42864: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      e: () => gt,
      i: () => Nt
    });
    var kt = Bt(2207);
    const St = 32768;

    function Nt(tt) {
      return (new TextEncoder).encode(tt).byteLength
    }
    const gt = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(tt, rt, Bt, St, Nt) {
        if (this.inFlightBytes + Bt > 49152) return await fetch(tt, rt);
        this.inFlightBytes += Bt, this.countLabel(St, 1), null === Nt || void 0 === Nt || Nt(!0);
        const gt = () => {
          this.inFlightBytes -= Bt, this.countLabel(St, -1)
        };
        let Lt;
        try {
          Lt = await fetch(tt, {
            ...rt,
            keepalive: !0
          })
        } catch (Dt) {
          var Yt;
          if (gt(), null !== (Yt = rt.signal) && void 0 !== Yt && Yt.aborted || (0, kt.e)()) throw Dt;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Dt), null === Nt || void 0 === Nt || Nt(!1), await fetch(tt, rt)
        }
        return gt(), Lt
      }
      isInFlight(tt) {
        var rt;
        return (null !== (rt = this.inFlightLabels.get(tt)) && void 0 !== rt ? rt : 0) > 0
      }
      sendBeacon(tt, rt) {
        const Bt = Nt(rt);
        return !(this.inFlightBytes + Bt > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([rt], {
          type: "text/plain"
        })), Bt)
      }
      sendUploadBeacon(tt, rt, Bt) {
        return !(this.inFlightBytes + Bt > 40960) && this.beaconSent(navigator.sendBeacon(tt, rt), Bt)
      }
      countLabel(tt, rt) {
        var Bt;
        void 0 !== tt && this.inFlightLabels.set(tt, (null !== (Bt = this.inFlightLabels.get(tt)) && void 0 !== Bt ? Bt : 0) + rt)
      }
      beaconSent(tt, rt) {
        return tt && (this.inFlightBytes += rt, setTimeout((() => {
          this.inFlightBytes -= rt
        }), 1e4)), tt
      }
    }
  },
  42943: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      d: () => Lt,
      h: () => gt
    });
    var kt = Bt(42864),
      St = Bt(1487);
    const Nt = 3e4;

    function gt(tt, rt, Bt, St) {
      const Nt = (0, kt.i)(JSON.stringify({
          uploadToken: tt,
          sentAtMs: St,
          events: []
        })),
        gt = [];
      let Lt = [],
        Yt = Nt;
      for (const Dt of rt) {
        const rt = (0, kt.i)(JSON.stringify(Dt)) + 1;
        Lt.length > 0 && (Lt.length >= Bt.maxEvents || Yt + rt > Bt.maxBodyBytes) && (gt.push({
          uploadToken: tt,
          sentAtMs: St,
          events: Lt
        }), Lt = [], Yt = Nt), Lt.push(Dt), Yt += rt
      }
      return Lt.length > 0 && gt.push({
        uploadToken: tt,
        sentAtMs: St,
        events: Lt
      }), gt
    }
    async function Lt(tt) {
      if (!tt.ok) return {
        outcome: 408 === tt.status || 429 === tt.status || tt.status >= 500 ? "retryLater" : "dropped"
      };
      const rt = await tt.json();
      return "rejected" in rt ? {
        outcome: rt.retryable ? "retryLater" : "refused",
        reason: rt.reason
      } : {
        outcome: "sent"
      }
    }
    async function Yt(tt, rt, Bt) {
      const kt = (0, St.t)(Nt);
      try {
        const Nt = await fetch(tt, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(rt),
            signal: void 0 === Bt ? kt : (0, St.l)([kt, Bt])
          }),
          {
            outcome: gt,
            reason: Yt
          } = await Lt(Nt);
        return "refused" === gt || "dropped" === gt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Yt&&void 0!==Yt?Yt:Nt.status}`), gt) : "sent" === gt ? "uploaded" : "retryLater"
      } catch (gt) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", gt), "retryLater"
      }
    }
  },
  10731: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    let kt = null;

    function St() {
      return kt ??= (async () => {
        try {
          const tt = navigator.userAgentData;
          return void 0 === tt ? "none (the browser has none)" : await tt.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (tt) {
          return `failed (${String(tt)})`
        }
      })(), kt
    }
  },
  42859: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      d: () => Nt,
      g: () => gt,
      i: () => Lt,
      l: () => kt
    });
    const kt = "/index/replay/timeline",
      St = 102400,
      Nt = 100,
      gt = 64,
      Lt = 32768
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);