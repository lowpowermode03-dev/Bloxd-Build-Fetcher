export const id = 72;
export const ids = [72];
export const modules = {
  14184: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      e: () => oh,
      i: () => vh,
      m: () => Oh,
      p: () => Zh
    });
    var xh = Bh(1032);
    const Vh = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      kh = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Oh(hh) {
      if ("ios" === hh.os) return function(hh) {
        if (null !== hh.appIosVersion) return {
          version: hh.appIosVersion,
          source: "ios_app"
        };
        const bh = (0, xh.f)(hh.userAgent);
        if (null !== bh) return {
          version: bh,
          source: "in_app_browser"
        };
        const {
          browser: Bh,
          os: Vh
        } = hh.agent;
        if ("Safari" === Bh.name && Bh.version) return {
          version: Bh.version,
          source: "safari"
        };
        const kh = Vh.version;
        if ("iOS" !== Vh.name || !kh) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Oh, vh = 0] = kh.split(".").map(Number);
        return Oh < 18 || 18 === Oh && vh < 6 ? {
          version: kh,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${kh}, frozen from iOS 26`
        }
      }(hh);
      const bh = hh.hintsPlatformVersion;
      if (bh) return {
        version: bh,
        source: "client_hints"
      };
      const Bh = hh.agent.os.version;
      return Bh ? {
        version: Bh,
        source: Vh.has(Bh) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function vh(hh) {
      const bh = Oh(hh);
      if ("none" === bh.source) return bh.why ? `? (${bh.why})` : "?";
      const Bh = "client_hints" === bh.source && "windows" === hh.os ? `${Zh(bh.version)}, ` : "";
      return `${bh.version} (${Bh}${kh[bh.source]})`
    }

    function Zh(hh) {
      const bh = parseInt(hh, 10);
      return bh >= 13 ? "Windows 11" : bh >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Rh(hh) {
      var bh;
      return (null !== (bh = hh.fullVersionList) && void 0 !== bh ? bh : []).filter((hh => {
        let {
          brand: bh
        } = hh;
        return !/not.a.brand/i.test(bh)
      }))
    }

    function nh(hh) {
      var bh;
      const Bh = Rh(hh),
        xh = null !== (bh = Bh.find((hh => {
          let {
            brand: bh
          } = hh;
          return "Chromium" !== bh
        }))) && void 0 !== bh ? bh : Bh[0];
      return null !== xh && void 0 !== xh ? xh : null
    }

    function oh(hh) {
      const bh = Rh(hh).map((hh => {
        let {
          brand: bh,
          version: Bh
        } = hh;
        return `${bh} ${Bh}`
      }));
      return `${hh.platform} ${hh.platformVersion||"?"}, ${bh.join(", ")||"?"}, ${hh.architecture||"?"} ${hh.bitness||"?"}-bit, model ${hh.model||"?"}, mobile ${hh.mobile}`
    }
  },
  43300: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      ReplayPostHog: () => FB
    });
    var xh = Bh(6183),
      Vh = Bh(43304),
      kh = Bh(43286);
    class Oh {
      constructor(hh) {
        this.replay = hh, this.unsent = []
      }
      add(hh, bh) {
        this.unsent.push({
          tag: hh,
          payload: bh
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const vh = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      Zh = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      Rh = "redacted",
      nh = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      oh = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      Wh = /\/play\//i,
      Th = /lobby|party/i;

    function Hh(hh) {
      try {
        return decodeURIComponent(hh)
      } catch {
        return null
      }
    }

    function th(hh) {
      const bh = hh.includes("%") ? Hh(hh) : null;
      if (null === bh || bh === hh) return hh;
      let Bh = fh(`?${bh}`).slice(1);
      return Bh === bh && (Bh = th(bh)), Bh === bh ? hh : encodeURIComponent(Bh)
    }

    function fh(hh) {
      return hh.includes("=") || Wh.test(hh) ? hh.replace(nh, ((hh, bh, Bh, xh) => {
        var Vh;
        const kh = (null !== (Vh = Hh(Bh)) && void 0 !== Vh ? Vh : Bh).toLowerCase();
        if (vh.has(kh)) return `${bh}${Bh}=${Rh}`;
        if (Zh.has(kh) && "" !== xh) return `${bh}${Bh}=<masked>`;
        const Oh = th(xh);
        return Oh === xh ? hh : `${bh}${Bh}=${Oh}`
      })).replace(oh, `$1${Rh}`) : hh
    }
    const Xh = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function Kh(hh, bh) {
      return Xh.has(hh.toLowerCase()) ? fh(bh) : bh
    }

    function mh(hh) {
      return Th.test(hh) ? Rh : fh(hh)
    }

    function wh(hh) {
      if (hh)
        for (const [bh, Bh] of Object.entries(hh)) "string" === typeof Bh && (hh[bh] = fh(Bh))
    }

    function lh(hh) {
      var bh;
      Array.isArray(hh.payload) && (hh.payload = (bh = hh.payload).some((hh => "string" === typeof hh && Th.test(hh))) ? [JSON.stringify(Rh)] : bh.map((hh => "string" === typeof hh ? fh(hh) : hh))), Array.isArray(hh.trace) && (hh.trace = hh.trace.map((hh => "string" === typeof hh ? fh(hh) : hh)))
    }

    function Ch(hh) {
      if (null === hh) return null;
      const bh = hh.properties.$snapshot_data;
      return wh(hh.properties), wh(hh.properties.$set), wh(hh.properties.$set_once), wh(hh.$set), wh(hh.$set_once),
        function(hh) {
          if (Array.isArray(hh))
            for (const bh of hh) {
              const hh = null === bh || void 0 === bh ? void 0 : bh.data;
              if (!hh || "object" !== typeof hh) continue;
              "string" === typeof hh.href && (hh.href = fh(hh.href));
              const Bh = hh.payload;
              Bh && "object" === typeof Bh && (bh.type === xh.c.Plugin && "string" === typeof hh.plugin && hh.plugin.includes("console") ? lh(Bh) : wh(Bh))
            }
        }(bh), hh
    }
    const ih = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      Yh = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      Qh = new Set(["data-pad-key", "data-pad-repeat"]),
      Lh = new Set(["href", "src", "srcset", "xlink:href"]),
      ph = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      dh = "img, picture, video";

    function Ih(hh, bh, Bh) {
      const xh = hh.toLowerCase();
      return "style" === xh ? bh.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Lh.has(xh) && "A" !== Bh.tagName ? Kh(hh, bh) : ih.has(xh) || Yh.has(xh) || xh.startsWith("data-pad-") && !Qh.has(xh) ? bh : bh.replace(/\S/g, "*")
    }

    function Jh(hh) {
      if (!/^(https?:\/\/|\/)/i.test(hh)) return hh;
      let bh;
      try {
        bh = new URL(hh, "https://bloxd.invalid")
      } catch {
        return hh
      }
      const [Bh = "", ...xh] = bh.pathname.split("/").slice(1), Vh = `/${Bh}${xh.some((hh=>""!==hh))?"/*":""}`;
      return hh.startsWith("/") ? Vh : `${bh.origin}${Vh}`
    }

    function Sh(hh) {
      if (hh)
        for (const [bh, Bh] of Object.entries(hh)) ph.has(bh) ? delete hh[bh] : "string" === typeof Bh && (hh[bh] = Jh(Bh))
    }

    function ah(hh) {
      ! function(hh) {
        if (Array.isArray(hh))
          for (const bh of hh) {
            const hh = null === bh || void 0 === bh ? void 0 : bh.data;
            hh && "object" === typeof hh && ("string" === typeof hh.href && (hh.href = Jh(hh.href)), hh.payload && "object" === typeof hh.payload && Sh(hh.payload))
          }
      }(hh.properties.$snapshot_data), Sh(hh.properties), "$screen" === hh.event && String(hh.properties.$screen_name).startsWith("custom: ") && (hh.properties.$screen_name = `custom: ${String(hh.properties.game_analytics_id)}`), Sh(hh.properties.$set), Sh(hh.properties.$set_once), Sh(hh.$set), Sh(hh.$set_once)
    }
    const Nh = xh.f.map((hh => `.${hh}`)).join(", "),
      gh = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      Fh = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      sh = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", Nh, gh].join(", ");

    function qh(hh, bh) {
      try {
        if (bh && null === bh.closest(sh)) return hh
      } catch {}
      return "*".repeat(hh.length)
    }

    function zh(hh, bh, Bh) {
      if (Fh.has(hh.toLowerCase())) try {
        if (!Bh || null !== Bh.closest(gh)) return "*".repeat(bh.length)
      } catch {
        return "*".repeat(bh.length)
      }
      return Kh(hh, bh)
    }
    const ch = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function Dh(hh, bh) {
      return null !== bh && void 0 !== bh && bh.closest(Nh) && !bh.closest(gh) ? hh : hh.replace(/\S/g, "*")
    }

    function jh(hh) {
      const bh = function(hh) {
        return hh.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...ch, dh].join(", "),
            maskTextSelector: "*",
            maskTextFn: hh.showsChat ? Dh : null,
            maskAttributeFn: Ih,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...ch, (bh = hh.ownOrigins, `img[src^="http"]${bh.map((hh=>`:not([src^="${hh}/"])`)).join("")}`)].join(", "),
            maskTextSelector: hh.showsChat ? gh : `${gh}, ${Nh}`,
            maskAttributeFn: zh,
            maskInputFn: hh.showsInputs ? qh : null
          }
        };
        var bh
      }(hh);
      return {
        api_host: hh.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: hh.recordingId,
          isIdentifiedID: !1,
          sessionID: hh.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...Zh],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: hh.allowAutomatedBrowsers,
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
        enable_recording_console_log: bh.enable_recording_console_log,
        before_send: bh => {
          const Bh = Ch(bh);
          return null === Bh || (hh.anonymised && ah(Bh), "$snapshot" === Bh.event ? function(hh, bh) {
            const {
              $snapshot_data: Bh,
              $window_id: xh
            } = hh.properties;
            try {
              bh({
                windowId: xh,
                events: Bh
              })
            } catch (Vh) {
              console.error("Session replay couldn't take a page recording batch.", Vh)
            }
          }(Bh, hh.onDomBatch) : hh.onTimelineEvent(Bh)), null
        },
        disable_session_recording: !hh.recordDom,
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
          ...bh.session_recording
        }
      }
    }

    function eh() {
      return window.__PosthogExtensions__
    }
    var Gh = Bh(6260),
      yh = Bh(7317),
      Ph = Bh(7331),
      rh = Bh(925),
      Uh = Bh(933),
      Ah = Bh(6239),
      Mh = Bh(2280),
      Eh = Bh(14184),
      uh = Bh(14179),
      hb = Bh(87),
      bb = Bh(944),
      Bb = Bh(1043),
      xb = Bh(946),
      Vb = Bh(7359);
    const kb = /^\d{1,10}$/,
      Ob = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function vb(hh) {
      return Object.fromEntries(hh.filter((hh => null !== hh[1] && "" !== hh[1])))
    }

    function Zb() {
      var hh;
      const bh = (0, bb.e)();
      return vb([
        ["device_pixel_ratio", Math.round(100 * (0, xb.g)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (hh = ["rec2020", "p3"].find((hh => matchMedia(`(color-gamut: ${hh})`).matches))) && void 0 !== hh ? hh : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, hb.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === bh ? null : bh]
      ])
    }

    function Rb() {
      const hh = (0, hb.getGpuVendor)();
      return vb([
        ["gpu_vendor", hh],
        ["gpu_family", (0, Uh.x)()],
        ["gpu_class", (0, rh.p)(hh)],
        ["gpu_model", (0, Uh.y)()]
      ])
    }

    function nb(hh) {
      return void 0 !== hh && Ob.test(hh) ? hh : null
    }
    class ob {
      constructor(hh) {
        this.replay = hh, this.refreshHz = null
      }
      start() {
        Promise.all([(0, uh.b)(), (0, Vb.q)()]).then((hh => {
          let [bh] = hh;
          this.tag(function(hh) {
            var bh, Bh;
            const xh = (0, hb.getOperatingSystem)(),
              Vh = nb(null === hh || void 0 === hh ? void 0 : hh.platformVersion),
              kh = null === hh ? null : (0, Eh.c)(hh),
              Oh = nb(null === kh || void 0 === kh ? void 0 : kh.version),
              vh = (0, Eh.m)({
                os: xh,
                userAgent: navigator.userAgent,
                agent: (0, hb.getUserAgentDetails)(),
                appIosVersion: Bb.p,
                hintsPlatformVersion: null !== Vh && void 0 !== Vh ? Vh : void 0
              }),
              Zh = "none" === vh.source || "frozen_user_agent" === vh.source ? null : vh;
            return vb([
              ["android_model", (0, Vb.b)()],
              ["cpu_architecture", (0, Vb.i)()],
              ["os_bitness", "32" === (null === hh || void 0 === hh ? void 0 : hh.bitness) || "64" === (null === hh || void 0 === hh ? void 0 : hh.bitness) ? hh.bitness : null],
              ["browser_full_version", null !== kh && null !== Oh ? `${kh.brand.slice(0,40)} ${Oh}` : null],
              ["real_os_version", null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.version) && void 0 !== bh ? bh : null],
              ["real_os_version_source", null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.source) && void 0 !== Bh ? Bh : null],
              ["windows_release", "windows" === xh && null !== Vh ? (0, Eh.p)(Vh) : null]
            ])
          }("string" === typeof bh ? null : bh))
        })), Mh.appBridge.ready.then((() => {
          this.tag(function() {
            var hh, bh;
            const Bh = null !== (hh = null === (bh = Mh.appBridge.appHello) || void 0 === bh ? void 0 : bh.build) && void 0 !== hh ? hh : "";
            return vb([
              ["app_version", (0, yh.e)()],
              ["app_build", kb.test(Bh) ? Bh : null]
            ])
          }())
        })), (0, Ah.p)((hh => {
          this.onAnalyticsUpdate(hh)
        }))
      }
      onAnalyticsUpdate(hh) {
        const bh = (0, Gh.i)(hh, "jR");
        if (void 0 === bh) return;
        const Bh = Math.round(bh);
        Bh !== this.refreshHz && (this.refreshHz = Bh, this.tag(vb([
          ["refresh_hz", Bh],
          ["refresh_hz_band", (0, Ph.h)(Bh)]
        ])))
      }
      tag(hh) {
        Object.keys(hh).length > 0 && this.replay.setSessionProperties(hh)
      }
    }
    var Wb = Bh(423),
      Tb = Bh(810);

    function Hb() {
      var hh;
      const bh = navigator,
        Bh = new Date;
      return {
        local_hour: Bh.getHours(),
        local_weekday: Bh.getDay(),
        ...bh.hardwareConcurrency ? {
          cpu_cores: bh.hardwareConcurrency
        } : {},
        ...bh.deviceMemory ? {
          device_memory_gb: bh.deviceMemory
        } : {},
        ...null !== (hh = bh.connection) && void 0 !== hh && hh.effectiveType ? {
          network_type: bh.connection.effectiveType
        } : {},
        ...Zb()
      }
    }

    function tb(hh) {
      var bh;
      const Bh = hh.tags;
      return {
        panel_entry_reason: null !== (bh = Bh.recording_reason) && void 0 !== bh ? bh : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === Bh.sample_rate ? {} : {
          panel_entry_sample_rate: Bh.sample_rate
        }
      }
    }

    function fb(hh, bh) {
      return {
        recording_id: hh.recordingId,
        recording_scopes: hh.scopes.join(","),
        dom_recorded: bh
      }
    }

    function Xb(hh, bh) {
      const Bh = {};
      for (const [xh, Vh] of Object.entries(bh)) Bh[`${hh}${xh}`] = Vh;
      return Bh
    }
    var Kb = Bh(1189),
      mb = Bh(7781);
    class wb {
      constructor(hh) {
        this.options = hh, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(hh, bh) {
        this.evictExpired(hh, bh);
        let Bh = this.buckets.get(hh);
        var xh, Vh;
        (void 0 === Bh || bh - Bh.startMs >= this.options.windowMs) && (Bh = {
          startMs: bh,
          count: 0,
          suppressed: null !== (xh = null === (Vh = Bh) || void 0 === Vh ? void 0 : Vh.suppressed) && void 0 !== xh ? xh : 0
        }, this.buckets.set(hh, Bh));
        if (Bh.count >= this.options.maxPerWindow) return Bh.suppressed++, null;
        Bh.count++;
        const kh = Bh.suppressed;
        return Bh.suppressed = 0, kh
      }
      evictExpired(hh, bh) {
        if (!(bh - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = bh;
          for (const [Bh, xh] of this.buckets) {
            const Vh = (bh - xh.startMs) / this.options.windowMs;
            Bh !== hh && Vh >= (0 === xh.suppressed ? 1 : 10) && this.buckets.delete(Bh)
          }
        }
      }
    }

    function lb(hh, bh, Bh) {
      const xh = new URL(hh);
      return xh.pathname = `${xh.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(bh)}`, xh.searchParams.set("timestamp", String(Math.round(Bh - 5e3))), xh.toString()
    }
    class Cb {
      constructor(hh) {
        this.options = hh, this.throttle = new wb({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(hh, bh) {
        const Bh = Date.now(),
          xh = this.throttle.allow("logged", Bh);
        var Vh;
        null !== xh && this.options.captureError(hh.message || hh.name, {
          error_name: hh.name || null,
          error_fingerprint: null !== (Vh = bh.fingerprint) && void 0 !== Vh ? Vh : null,
          suppressed_since_last: xh
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: lb(this.options.dashboardHost, this.options.getSessionId(), Bh)
          } : {}
        }
      }
    }

    function ib(hh) {
      return hh < 50 ? "<50" : hh < 100 ? "50-100" : hh < 200 ? "100-200" : hh < 400 ? "200-400" : "400+"
    }
    class Yb {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(hh, bh) {
        this.gamesJoined.includes(hh) || this.gamesJoined.push(hh), null === this.firstGame && (this.firstGame = {
          joinedAtMs: bh,
          leftAtMs: null
        })
      }
      gameLeft(hh) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = hh)
      }
      setFlag(hh) {
        return !this.flags.has(hh) && (this.flags.add(hh), !0)
      }
      setFpsTags(hh) {
        this.fpsTags = hh
      }
      addHitch(hh) {
        return !(hh <= this.maxHitchMs) && (this.maxHitchMs = hh, !0)
      }
      addPingSample(hh) {
        const bh = this.pingTags();
        this.pingSumMs += hh, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, hh);
        const Bh = this.pingTags();
        return (null === bh || void 0 === bh ? void 0 : bh.ping_avg_bucket) !== (null === Bh || void 0 === Bh ? void 0 : Bh.ping_avg_bucket) || (null === bh || void 0 === bh ? void 0 : bh.ping_max_bucket) !== (null === Bh || void 0 === Bh ? void 0 : Bh.ping_max_bucket)
      }
      addUnboundKeyPresses(hh) {
        for (const [Bh, xh] of hh) {
          var bh;
          this.unboundKeyPresses.set(Bh, (null !== (bh = this.unboundKeyPresses.get(Bh)) && void 0 !== bh ? bh : 0) + xh)
        }
      }
      setPointerDevice(hh) {
        const bh = hh !== this.pointerDevice;
        return this.pointerDevice = hh, bh
      }
      toProperties() {
        var hh;
        let bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (hh = this.gamesJoined[0]) && void 0 !== hh ? hh : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(bh),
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
        let hh = 0,
          bh = "",
          Bh = 0;
        for (const [xh, Vh] of this.unboundKeyPresses) hh += Vh, (Vh > Bh || Vh === Bh && xh < bh) && (bh = xh, Bh = Vh);
        return {
          unbound_key_presses: hh,
          top_unbound_key: bh
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: ib(this.pingSumMs / this.pingSamples),
          ping_max_bucket: ib(this.maxPingMs)
        }
      }
      isQuickQuit(hh) {
        var bh;
        if (null === this.firstGame) return !1;
        const Bh = null !== (bh = this.firstGame.leftAtMs) && void 0 !== bh ? bh : hh;
        return null !== Bh && Bh - this.firstGame.joinedAtMs < xh.n
      }
    }
    var Qb = Bh(734),
      Lb = Bh(437),
      pb = Bh(133),
      db = Bh(1305),
      Ib = Bh(128),
      Jb = Bh(19),
      Sb = Bh(2639),
      ab = Bh(1757),
      Nb = Bh(23),
      gb = Bh(1748),
      Fb = Bh(1594),
      sb = Bh(1968),
      qb = Bh(3072),
      zb = Bh(2129),
      cb = Bh(43263),
      Db = Bh(43261),
      jb = Bh(1668);
    class eb {
      constructor(hh, bh, Bh) {
        this.replay = hh, this.quitContext = bh, this.flows = Bh, this.errorThrottle = new wb({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new wb({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (hh => {
            const bh = hh.error;
            this.captureError("error", hh.message, hh.filename ? `${hh.filename}:${hh.lineno}:${hh.colno}` : null, bh instanceof Error ? bh.name : null, (0, Db.c)(hh))
          })), window.addEventListener("unhandledrejection", (hh => {
            const bh = hh.reason;
            this.captureError("unhandled_rejection", bh instanceof Error ? bh.message : String(bh), null, bh instanceof Error ? bh.name : null, (0, Db.c)(hh))
          })), Nb.i.subscribe("unrecoverableError", (hh => {
            this.captureError("unrecoverable", hh, null, null, !0)
          })),
          function(hh) {
            var bh, Bh;
            if ("undefined" === typeof PerformanceObserver || null === (bh = null === (Bh = PerformanceObserver.supportedEntryTypes) || void 0 === Bh ? void 0 : Bh.includes("long-animation-frame")) || void 0 === bh || !bh) return;
            let xh = null;
            new PerformanceObserver((bh => {
              for (const kh of bh.getEntries()) {
                var Bh, Vh;
                const bh = kh,
                  Oh = !(null !== xh && bh.startTime - xh.endMs < 50) || bh.duration >= 3 * (null !== (Bh = null === (Vh = xh) || void 0 === Vh ? void 0 : Vh.durationMs) && void 0 !== Bh ? Bh : 0);
                xh = {
                  endMs: bh.startTime + bh.duration,
                  durationMs: bh.duration
                }, !document.hidden && bh.duration >= 100 && Oh && hh({
                  frameMs: bh.duration,
                  mainThreadMs: (0, jb.l)(bh)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((hh => {
            this.onFrameHitch(hh)
          }))
      }
      attachToRender() {
        var hh;
        if (this.attachedToRender) return;
        const bh = (0, Fb.Jb)().gameRender();
        if (null === bh) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", bh.renderer]
          ]),
          ...Rb()
        });
        const Bh = null !== (hh = bh.contextEvents) && void 0 !== hh ? hh : bh.canvas;
        Bh.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), Bh.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(hh, bh, Bh, Vh, kh) {
        const Oh = mh(bh).slice(0, 300);
        kh && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const vh = this.errorThrottle.allow(`${hh}:${Oh}`, Date.now());
        null !== vh && (this.replay.captureClientError(hh, Oh, {
          source: Bh,
          error_name: Vh,
          suppressed_since_last: vh
        }), this.replay.addReplayMarker(xh.l.error, {
          kind: hh,
          message: Oh
        }))
      }
      onFrameHitch(hh) {
        let {
          frameMs: bh,
          mainThreadMs: Bh
        } = hh;
        const xh = this.flows.stay;
        if (null === xh || null === xh.playableAtMs || performance.now() - xh.playableAtMs < 2e3) return;
        (0, zb.t)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(bh));
        const Vh = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== Vh && this.replay.capture("frame_hitch", {
          yR: Math.round(bh),
          main_thread_ms: Math.round(Bh),
          game_name_with_variation: xh.name,
          suppressed_since_last: Vh
        })
      }
    }
    var Gb = Bh(10172),
      yb = Bh(429),
      Pb = Bh(1342);
    class rb {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = hh, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === bh ? 1 / 0 : hh.indexOf(bh)
      }
      reach(hh) {
        const bh = this.steps.indexOf(hh);
        if (bh > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, bh), null;
        const Bh = bh === this.gateIndex ? Math.max(bh, this.heldIndex) : bh;
        return Bh <= this.furthestIndex ? null : (this.furthestIndex = Bh, Bh)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const Ub = {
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
    class Ab {
      constructor(hh) {
        this.threshold = hh, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(hh) {
        const {
          count: bh,
          windowMs: Bh
        } = this.threshold;
        if (!this.armed && hh - this.lastAtMs >= Bh && (this.armed = !0), this.lastAtMs = hh, !this.armed) return !1;
        for (this.times.push(hh); this.times.length > 0 && hh - this.times[0] >= Bh;) this.times.shift();
        return !(this.times.length < bh) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Mb {
      constructor(hh) {
        this.onSignal = hh, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [bh, Bh] of Object.entries(Ub)) this.bursts.set(bh, new Ab(Bh))
      }
      note(hh, bh) {
        if (this.bursts.get(hh).note(bh)) {
          const {
            count: bh,
            windowMs: Bh
          } = Ub[hh];
          this.signal(hh, bh, Bh)
        }
      }
      checkIdle(hh) {
        let {
          nowMs: bh,
          lastInputAtMs: Bh,
          pointerLocked: xh,
          playable: Vh,
          visible: kh
        } = hh;
        bh - (null !== Bh && void 0 !== Bh ? Bh : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && xh && Vh && kh && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const bh = hh && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (hh ? 1 : 0),
          frustration_signals: bh.join(",")
        }
      }
      signal(hh, bh, Bh) {
        this.signalCount++, this.seen.includes(hh) || this.seen.push(hh), this.onSignal(hh, bh, Bh)
      }
    }
    const Eb = Gb.i.indexOf("first_input"),
      ub = Gb.i.indexOf("first_move"),
      hB = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class bB {
      constructor(hh, bh, Bh) {
        this.replay = hh, this.quitContext = bh, this.deps = Bh, this.ladder = new rb(Gb.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new wb({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new Oh(hh), this.frustration = new Mb(((hh, bh, Bh) => {
          this.onFrustration(hh, bh, Bh)
        })), bh.setFlowProperties((hh => this.quitProperties(hh)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var hh;
        this.reachStep("page_loaded"), Nb.i.subscribe("sessionReplayStayOpened", (hh => {
          this.resendStay(hh)
        })), Nb.i.subscribe("pointerLockUpdate", (hh => {
          this.pointerLockChanged(hh)
        })), Nb.i.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Nb.i.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Nb.i.subscribe("controlsTutorialShown", (hh => {
          this.controlsTutorialShown(hh)
        })), Nb.i.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), Nb.i.subscribe("appManagerUpdated|menuStack", (hh => {
          this.menuStackChanged(hh)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (hh = (0, cb.c)()) || void 0 === hh || hh.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(hh, bh, Bh) {
        const xh = Bh && bh === this.lastGameName;
        this.lastGameName = bh, this.stopWatchingMoves();
        const Vh = {
          name: bh,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new rb(Gb.i, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = Vh, this.reachStayStep("joined"), hh >= 2 && !xh && this.reachStep("second_game"), Vh
      }
      gamePlayable() {
        const hh = this.currentStay;
        null !== hh && (hh.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const hh = this.currentStay;
        null === hh || null === hh.playableAtMs || hh.ladder.furthestStepIndex >= Eb || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      pW() {
        var hh, bh, Bh;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (hh = this.quitContext.getLastInputAtMs()) && void 0 !== hh ? hh : 0, null !== (bh = null === (Bh = this.currentStay) || void 0 === Bh ? void 0 : Bh.playableAtMs) && void 0 !== bh ? bh : 0),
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
          input: hB[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(hh) {
        const bh = this.menuStack;
        this.menuStack = hh;
        const Bh = (0, Pb.I)(hh);
        if (null === Bh || bh.includes(Bh)) return;
        if ("dialog" === Bh.kind) return void this.menuOpened(Bh.menu, "inventory" === Bh.menu ? "first_inventory_open" : null);
        const xh = "pause" === Bh.kind || Bh.page === yb.o.SETTINGS;
        this.menuOpened("pause" === Bh.kind ? "pause" : Bh.page, xh ? "first_settings_open" : null), xh && !(0, Pb.i)(bh) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(hh) {
        hh ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(hh) {
        const bh = `controls_tutorial_${hh}`;
        this.activations.has(bh) || (this.activations.add(bh), this.replay.capture("controls_tutorial_shown", {
          tutorial: hh,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const hh = this.currentStay;
        null !== hh && hh.unboundKeyPresses < Gb.k && (hh.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: hh.unboundKeyPresses
        }))
      }
      noteFrustration(hh) {
        this.frustration.note(hh, this.deps.now())
      }
      quitProperties(hh) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(hh),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var hh;
        return {
          furthest_step: null !== (hh = this.ladder.furthest) && void 0 !== hh ? hh : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(hh) {
        null !== this.ladder.reach(hh) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(xh.l.step, {
          step: Gb.e.indexOf(hh)
        }))
      }
      resendStay(hh) {
        const bh = this.currentStay;
        var Bh;
        null !== bh && bh.name === hh && this.deps.publishStayProgress({
          furthestStep: null !== (Bh = bh.ladder.furthest) && void 0 !== Bh ? Bh : void 0,
          unboundKeyPresses: bh.unboundKeyPresses
        })
      }
      reachStayStep(hh) {
        var bh;
        const Bh = null === (bh = this.currentStay) || void 0 === bh ? void 0 : bh.ladder;
        void 0 !== Bh && null !== Bh.reach(hh) && this.deps.publishStayProgress({
          furthestStep: Bh.furthest
        })
      }
      menuOpened(hh, bh) {
        this.replay.capture("menu_opened", {
          menu: hh
        }), null !== bh && this.activate(bh)
      }
      activate(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(hh) || (this.activations.add(hh), this.replay.capture(hh, {
          ...bh,
          ...this.timing()
        }))
      }
      timing() {
        var hh, bh;
        const Bh = this.deps.now(),
          xh = null !== (hh = null === (bh = this.currentStay) || void 0 === bh ? void 0 : bh.playableAtMs) && void 0 !== hh ? hh : null;
        return {
          ms_since_page_load: Math.round(Bh),
          ms_since_playable: null === xh ? null : Math.round(Bh - xh)
        }
      }
      onFrustration(hh, bh, Bh) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(xh.l.frustration, {
          signal: Gb.h.indexOf(hh)
        });
        const Vh = this.frustrationThrottle.allow(hh, Date.now());
        null !== Vh && this.replay.capture("frustration_signal", {
          signal: hh,
          count: bh,
          window_ms: Bh,
          suppressed_since_last: Vh
        })
      }
      watchMoves() {
        var hh, bh;
        if (0 === this.moveSubscriptions.length && (null !== (hh = null === (bh = this.currentStay) || void 0 === bh ? void 0 : bh.ladder.furthestStepIndex) && void 0 !== hh ? hh : 1 / 0) < ub) {
          const hh = () => {
            this.moved()
          };
          this.moveSubscriptions = [Nb.i.subscribe("usedKeyboard", hh), Nb.i.subscribe("stickMoved", hh)]
        }
      }
      stopWatchingMoves() {
        for (const hh of this.moveSubscriptions) Nb.i.unsubscribe(hh);
        this.moveSubscriptions = []
      }
    }
    const BB = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      xB = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function VB(hh) {
      var bh;
      return null !== (bh = xB.find((bh => hh.includes(bh)))) && void 0 !== bh ? bh : "none"
    }

    function kB(hh, bh, Bh) {
      return null !== hh && bh - hh < Bh
    }
    class OB {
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
      setFlowProperties(hh) {
        this.flowProperties = hh
      }
      noteInput(hh) {
        this.history.lastInputAtMs = hh
      }
      noteHitch(hh) {
        this.history.lastHitchAtMs = hh
      }
      noteDeath(hh) {
        this.history.lastDeathAtMs = hh
      }
      noteError(hh) {
        this.history.lastErrorAtMs = hh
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
      noteAdFinished(hh) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = hh
      }
      noteLoadStep(hh) {
        this.lastLoadStep = hh
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(hh) {
        const bh = function(hh, bh) {
            var Bh, xh;
            const Vh = [];
            return kB(bh.lastHitchAtMs, hh.nowMs, 15e3) && Vh.push("quit_after_hitch"), kB(bh.lastDeathAtMs, hh.nowMs, 15e3) && Vh.push("quit_after_death"), hh.loading ? Vh.push("quit_during_load") : "page" !== hh.quitFrom || hh.inGame && !hh.menuOpen || Vh.push("quit_in_menu"), kB(null !== (Bh = bh.lastInputAtMs) && void 0 !== Bh ? Bh : 0, hh.nowMs, 6e4) || Vh.push("quit_idle"), (!0 === bh.adPlaying || kB(null !== (xh = bh.lastAdFinishedAtMs) && void 0 !== xh ? xh : null, hh.nowMs, 3e4)) && Vh.push("quit_after_ad"), Vh
          }(hh, this.history),
          Bh = function(hh, bh) {
            var Bh;
            return kB(bh.lastDeathAtMs, hh, 1e4) || kB(null !== (Bh = bh.lastErrorAtMs) && void 0 !== Bh ? Bh : null, hh, 1e4)
          }(hh.nowMs, this.history),
          xh = {
            quit_from: hh.quitFrom,
            in_game: hh.inGame,
            quit_reasons: bh.join(","),
            quit_reason: VB(bh),
            rage_quit: Bh,
            ...this.flowProperties(Bh)
          };
        var Vh;
        bh.includes("quit_during_load") && (xh.last_load_step = null !== (Vh = this.lastLoadStep) && void 0 !== Vh ? Vh : "none");
        null !== hh.gameName && (xh.game_name_with_variation = hh.gameName, xh.game_name = (0, pb.wb)(hh.gameName));
        for (const kh of BB) xh[kh] = bh.includes(kh);
        return {
          reasons: bh,
          properties: xh
        }
      }
    }
    class vB {
      constructor(hh) {
        this.deps = hh, this.quitContext = new OB, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(hh) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", hh)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(hh) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: hh
        })
      }
      gameLeft(hh) {
        const bh = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          Bh = this.switching,
          xh = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === hh) return;
        if (Bh || (this.loading = !1), bh) return void this.quitContext.forgetGame();
        const Vh = this.quitContext.quit({
          quitFrom: "game",
          gameName: hh,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: xh,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), Bh ? this.captureSwitch(Vh) : this.startPendingQuit(Vh)
      }
      gameReplayOpened(hh) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(hh), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: hh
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
      pageHidden(hh) {
        if (this.exited) return;
        this.exited = !0;
        const bh = this.pendingQuit;
        null !== bh && (clearTimeout(bh.timer), this.pendingQuit = null, this.deps.onGameQuit(bh.quit), this.deps.captureOnExit("quit_context", bh.quit.properties, bh.atEpochMs));
        const Bh = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          xh = this.quitContext.quit(Bh);
        this.inGame && this.deps.onGameQuit(xh), this.deps.captureOnExit("quit_context", {
          ...hh,
          ...xh.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(hh) {
        this.resolvePendingQuitAsSwitch();
        const bh = {
          quit: hh,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === bh && (this.pendingQuit = null, this.deps.onGameQuit(hh), this.deps.capture("quit_context", hh.properties, bh.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = bh
      }
      resolvePendingQuitAsSwitch() {
        const hh = this.pendingQuit;
        null !== hh && (clearTimeout(hh.timer), this.pendingQuit = null, "string" === typeof hh.quit.properties.game_name_with_variation && this.captureSwitch(hh.quit))
      }
      captureSwitch(hh) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: hh.properties.game_name_with_variation,
          from_game_name: hh.properties.game_name,
          after_death: hh.reasons.includes("quit_after_death"),
          after_hitch: hh.reasons.includes("quit_after_hitch")
        })
      }
    }
    var ZB = Bh(10179);
    class RB {
      constructor(hh) {
        this.replay = hh, this.pointerLockThrottle = new wb({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(hh) {
        hh.onUnboundKey((hh => {
          this.onUnboundKey(hh)
        })), hh.onPointerLock((hh => {
          const bh = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== bh && this.replay.capture("pointer_lock_changed", {
            locked: hh,
            in_game: "inGame" === Jb.d.get("gameState"),
            menu_open: (0, zb.t)(),
            suppressed_since_last: bh
          })
        })), Nb.i.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(hh) {
        var bh, Bh;
        const xh = (0, gb.c)().gameNameWithVariation;
        xh !== this.game && (this.flush(!1), this.game = xh);
        const Vh = null !== (bh = (0, ZB.j)(hh)) && void 0 !== bh ? bh : hh;
        this.counts.set(Vh, (null !== (Bh = this.counts.get(Vh)) && void 0 !== Bh ? Bh : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(hh) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const bh = (Bh = this.counts, [...Bh].sort(((hh, bh) => bh[1] - hh[1] || (hh[0] < bh[0] ? -1 : 1))));
        var Bh;
        let xh = 0;
        for (const [, kh] of bh) xh += kh;
        const Vh = {
          key_counts: Object.fromEntries(bh),
          keys: bh.map((hh => {
            let [bh] = hh;
            return bh
          })).join(","),
          top_key: bh[0][0],
          presses: xh,
          game_name: null === this.game ? null : (0, pb.wb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), hh ? this.replay.captureOnExit("unbound_keys", Vh) : this.replay.capture("unbound_keys", Vh)
      }
    }
    var nB = Bh(395);

    function oB(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = nB.j[hh]) || void 0 === Bh ? void 0 : Bh.toLowerCase()) && void 0 !== bh ? bh : String(hh)
    }
    class WB {
      constructor(hh, bh) {
        this.replay = hh, this.quitContext = bh, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(hh) {
        if (this.steps.has(hh)) return;
        const bh = performance.now();
        this.steps.set(hh, bh);
        const Bh = oB(hh);
        this.quitContext.noteLoadStep(Bh), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: Bh,
          step_number: hh,
          ms_since_page_load: Math.round(bh),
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
        let hh = null,
          bh = null;
        for (const [xh, Vh] of [...this.steps].sort(((hh, bh) => hh[1] - bh[1]))) null !== bh && (null === hh || Vh - bh > hh.ms) && (hh = {
          step: xh,
          ms: Vh - bh
        }), bh = Vh;
        const Bh = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: Bh,
          slowest_load_step: null === hh ? null : oB(hh.step),
          slowest_load_step_ms: null === hh ? null : Math.round(hh.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var TB = Bh(757);
    class HB {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(hh) {
        if (this.events++, 0 !== hh.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: bh,
            deltaY: Bh
          } = hh;
          0 === bh || 0 === Bh || hh.shiftKey || this.diagonals++, 0 !== Bh && this.addPixelStep(Math.abs(Bh))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(hh) {
        this.pixelEvents++, 0 === this.notch && hh >= 10 && (this.notch = hh), (hh >= 2 && hh === this.previousDelta || this.isWholeNotches(hh)) && this.mouseLikeEvents++, this.previousDelta = hh
      }
      isWholeNotches(hh) {
        if (0 === this.notch || hh < 10) return !1;
        const bh = hh > this.notch ? hh / this.notch : this.notch / hh;
        return Math.abs(bh - Math.round(bh)) < .02
      }
      decide() {
        const hh = this.pixelEvents >= 20,
          bh = this.sawPinchGesture || this.diagonals > 0,
          Bh = this.sawPinchGesture || this.diagonals >= 3 || hh && this.mouseLikeEvents <= .3 * this.pixelEvents,
          xh = this.lineEvents >= 3 || hh && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return Bh && this.lineEvents > 0 || xh && bh ? "unknown" : Bh ? "touchpad" : xh ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class tB {
      constructor(hh) {
        this.replay = hh, this.classifier = new HB, this.listening = new AbortController
      }
      start() {
        const hh = (0, TB.b)();
        if ("touchOnly" === hh) return;
        const bh = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (hh => {
          this.settle(this.classifier.addWheel(hh))
        }), bh), "mouseOnly" === hh && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), bh)
      }
      settle(hh) {
        null !== hh && (this.listening.abort(), this.replay.setPointerDevice(hh))
      }
    }
    const fB = ["keydown", "pointerdown", "touchstart"];

    function XB() {
      return performance.getEntriesByType("navigation")[0]
    }
    class KB {
      constructor(hh) {
        this.replay = hh, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(hh) {
            var bh;
            let Bh = !1;
            const xh = (bh, xh, Vh) => {
              Bh || (Bh = !0, hh(bh, xh, Vh))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (bh = PerformanceObserver.supportedEntryTypes) && void 0 !== bh && bh.includes("first-input")) {
              const hh = new PerformanceObserver((bh => {
                const [Bh] = bh.getEntries();
                hh.disconnect(), xh(Bh.name, Bh.startTime, !0)
              }));
              return void hh.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const Vh = new AbortController,
              kh = hh => {
                Vh.abort(), xh(hh.type, hh.timeStamp, !1)
              };
            for (const Oh of fB) window.addEventListener(Oh, kh, {
              capture: !0,
              passive: !0,
              signal: Vh.signal
            })
          }(((hh, bh, Bh) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", hh],
              ["ms_since_page_load", Math.round(bh)],
              ["buffered", Bh]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(hh, bh) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", hh],
          ["ms_since_playable", Math.round(performance.now() - bh)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const hh = XB(),
          bh = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: hh ? Math.round(hh.responseStart) : null,
          first_contentful_paint_ms: bh ? Math.round(bh.startTime) : null,
          dom_content_loaded_ms: null !== hh && void 0 !== hh && hh.domContentLoadedEventEnd ? Math.round(hh.domContentLoadedEventEnd) : null,
          transfer_kb: hh ? Math.round(hh.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const Bh = () => {
          var hh, bh;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (hh = null === (bh = XB()) || void 0 === bh ? void 0 : bh.loadEventStart) && void 0 !== hh ? hh : performance.now())
          })
        };
        "complete" === document.readyState ? Bh() : window.addEventListener("load", Bh, {
          once: !0
        })
      }
    }
    class mB {
      constructor(hh, bh) {
        this.replay = hh, this.quitContext = bh, this.settings = Jb.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Nb.i.subscribe("purchaseStarted", (hh => {
          let {
            product: bh
          } = hh;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: bh
          })
        })), Nb.i.subscribe("purchaseEnded", (hh => {
          let {
            outcome: bh
          } = hh;
          this.replay.capture("purchase_ended", {
            outcome: bh
          })
        })), Nb.i.subscribe("adRequested", (hh => {
          let {
            adKind: bh,
            provider: Bh
          } = hh;
          this.adRequest = {
            adKind: bh,
            provider: Bh,
            atMs: performance.now()
          }
        })), Nb.i.subscribe("appManagerUpdated|soundOnFromAd", (hh => {
          hh && null !== this.playingAd ? this.onAdFinished() : hh || null !== this.playingAd || this.onAdStarted()
        })), Nb.i.subscribe("appManagerUpdated|clientEscMenuOptions", (hh => {
          Jb.d.isApplyingDefaults ? this.settings = hh : this.onSettingsChanged(hh)
        }))
      }
      onAdStarted() {
        var hh, bh;
        const Bh = performance.now(),
          xh = null !== this.adRequest && Bh - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (hh = null === xh || void 0 === xh ? void 0 : xh.adKind) && void 0 !== hh ? hh : "unknown",
          provider: null !== (bh = null === xh || void 0 === xh ? void 0 : xh.provider) && void 0 !== bh ? bh : null,
          startedAtMs: Bh
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, Bh))
      }
      onAdFinished() {
        const hh = performance.now(),
          bh = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(hh), this.replay.capture("ad_finished", {
          ...this.adProperties(bh, hh),
          ad_ms: Math.round(hh - bh.startedAtMs)
        })
      }
      adProperties(hh, bh) {
        return {
          ad_kind: hh.ad_kind,
          provider: hh.provider,
          minutes_since_page_load: Math.floor(bh / 6e4),
          in_game: "inGame" === Jb.d.get("gameState")
        }
      }
      onSettingsChanged(hh) {
        Object.assign(this.pendingSettings, function(hh, bh) {
          const Bh = {};
          for (const xh of Object.keys(bh)) hh[xh] !== bh[xh] && (Bh[xh] = bh[xh]);
          return Bh
        }(this.settings, hh)), this.settings = hh, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function wB(hh) {
      switch ((0, Qb.k)(hh)) {
        case Lb.c.DISCORD_GUILD:
          return "discord_guild";
        case Lb.c.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Qb.t)(hh) ? "public" : "private"
      }
    }
    class lB {
      constructor(hh) {
        this.replay = hh, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new KB(hh), this.leaves = new vB({
          capture: (bh, Bh, xh) => {
            void 0 === xh ? hh.capture(bh, Bh) : hh.captureAt(bh, Bh, xh)
          },
          captureOnExit: (bh, Bh, xh) => {
            hh.captureOnExit(bh, Bh, xh)
          },
          onGameQuit: hh => {
            let {
              reasons: bh,
              properties: Bh
            } = hh;
            const xh = Bh.game_name_with_variation;
            Nb.i.OW("sessionReplayGameQuit", {
              reasons: bh,
              gameName: "string" === typeof xh ? xh : null
            })
          },
          isMenuOpen: zb.t,
          isJoinAbandoned: qb.i,
          now: () => performance.now()
        }), this.joinLoad = new WB(hh, this.leaves.quitContext), this.flows = function(hh, bh) {
          return new bB(hh, bh, {
            now: () => performance.now(),
            isTouchScreen: () => Jb.d.get("isTouchScreen"),
            getInputDevice: () => Jb.d.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: hh => {
              Nb.i.OW("sessionReplayStayProgress", hh)
            }
          })
        }(hh, this.leaves.quitContext), this.health = new eb(hh, this.leaves.quitContext, this.flows)
      }
      start() {
        const hh = (0, cb.c)(),
          bh = new RB(this.replay);
        null !== hh && bh.start(hh), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const Bh = Jb.d.get("gameState");
        "inGame" === Bh ? this.joinConnectedGame() : "loadingScreen" !== Bh && "findingLobby" !== Bh || this.leaves.joinStarted(), this.subscribeToGameFlow(), new mB(this.replay, this.leaves.quitContext).start(), new tB(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Fb.Cb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.ZC()
        }), 1e3), window.addEventListener("pagehide", (() => {
          bh.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (hh => {
          hh.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const hh = hh => {
          var bh, Bh;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(hh.timeStamp), this.flows.input();
          const xh = null !== (bh = null === (Bh = this.flows.stay) || void 0 === Bh ? void 0 : Bh.playableAtMs) && void 0 !== bh ? bh : null;
          this.pageEvents.firstInGameInputSent || null === xh || this.pageEvents.onFirstInGameInput(hh.type, xh)
        };
        for (const bh of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(bh, hh, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Nb.i.subscribe("joinedGame", (hh => {
          let {
            gameNameWithVariation: bh,
            lobbyName: Bh
          } = hh;
          (0, qb.i)() || this.onJoinedGame(bh, Bh)
        })), Nb.i.subscribe("leaveGame", (() => {
          var hh, bh;
          const Bh = null !== (hh = null === (bh = this.flows.stay) || void 0 === bh ? void 0 : bh.name) && void 0 !== hh ? hh : null;
          this.onLeftGame(), this.leaves.gameLeft(Bh)
        })), Nb.i.subscribe("replayViewer|replayLoaded", (() => {
          const hh = this.flows.stay;
          null !== hh && (this.onLeftGame(), this.leaves.gameReplayOpened(hh.name))
        })), Nb.i.subscribe("matchmakeAndPlayStepCompleted", (hh => {
          let {
            step: bh
          } = hh;
          this.joinLoad.stepCompleted(bh)
        })), Nb.i.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Nb.i.subscribe("joinFailed", (hh => {
          let {
            step: bh,
            severity: Bh
          } = hh;
          this.leaves.joinFailed({
            step: bh,
            severity: Bh,
            game_name_with_variation: (0, gb.c)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Nb.i.subscribe("kickedForAfk", (() => {
          var hh, bh;
          this.leaves.kickedForAfk(null !== (hh = null === (bh = this.flows.stay) || void 0 === bh ? void 0 : bh.name) && void 0 !== hh ? hh : null)
        })), Nb.i.subscribe("unwantedLeftGame", (hh => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: hh.reason,
            can_reconnect: hh.canReconnect,
            automatically_reconnect: hh.automaticallyReconnect,
            requires_refresh: hh.requiresRefresh
          })
        })), Nb.i.subscribe("appManagerUpdated|gameState", (hh => {
          "loadingScreen" === hh ? this.leaves.joinStarted() : "findingLobby" === hh ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: Jb.d.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === hh ? this.onPlayable() : "landingPage" === hh && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Nb.i.subscribe("appManagerUpdated|gameEntrySource", (hh => {
          "autoReconnect" !== hh && "manualReconnect" !== hh || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === hh
          })
        })), Nb.i.subscribe("sessionReplayPlayerKill", (hh => {
          let {
            killstreak: bh
          } = hh;
          this.replay.capture("player_kill", {
            killstreak: bh
          })
        }))
      }
      onPlayable() {
        (0, qb.i)() || (0, gb.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, gb.e)()) return;
        const {
          gameNameWithVariation: hh,
          lobbyName: bh
        } = (0, gb.c)();
        null !== hh && null !== bh ? this.onJoinedGame(hh, bh) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(hh, bh) {
        this.replay.takeFullSnapshot();
        const Bh = (0, Qb.t)(bh),
          xh = Jb.d.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, hh, "autoReconnect" === xh || "manualReconnect" === xh), "inGame" === Jb.d.get("gameState") && this.flows.gamePlayable();
        const Vh = sb.clientSidePartyStateManager.getPartyInformation(),
          kh = {
            game_name: (0, pb.wb)(hh),
            game_name_with_variation: hh,
            game_number: this.gamesJoined,
            game_analytics_id: (0, db.i)(hh, Bh),
            is_custom_game: (0, Ib.i)(hh),
            lobby_type: wB(bh),
            in_party: null !== Vh,
            party_size: null === Vh ? 0 : Vh.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(hh, kh), this.replay.capture("game_joined", {
          ...kh,
          entry_source: xh
        }), this.replay.capture("$screen", {
          $screen_name: kh.is_custom_game ? `custom: ${kh.game_analytics_id}` : kh.game_name
        }), this.subscribeToDeaths(hh)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const hh = this.flows.stay;
        null !== hh && (this.replay.capture("game_left", {
          game_name_with_variation: hh.name,
          duration_ms: Date.now() - hh.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(hh) {
        this.unsubscribeDeaths();
        let bh = !0;
        this.unsubscribeDeaths = Sb.gameBridge.subscribe("localPlayerAliveSet", (Bh => {
          const Vh = bh && !Bh;
          if (bh = Bh, Vh) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [bh, Bh, Vh] = Sb.gameBridge.lookup("localPos", null), kh = {
              x: Math.round(bh),
              y: Math.round(Bh),
              z: Math.round(Vh)
            }, Oh = this.flows.stay, vh = null === Oh ? {} : {
              death_number: ++Oh.deaths,
              seconds_since_join: Math.round((Date.now() - Oh.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...kh,
              game_name_with_variation: hh,
              ...vh
            }), this.replay.addReplayMarker(xh.l.death, kh)
          }
        }))
      }
      ZC() {
        this.health.attachToRender();
        const hh = performance.now(),
          bh = hh - this.lastTickMs,
          Bh = bh <= 5e3,
          Vh = this.flows.stay;
        if (null !== Vh && null !== Vh.playableAtMs && !document.hidden && Bh && Vh.visiblePlayedMs < 6e4 && (Vh.visiblePlayedMs += bh, Vh.visiblePlayedMs >= 6e4)) {
          const bh = Math.round(hh);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: Vh.name,
            ms_since_page_load: bh,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: bh
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.pW();
        const kh = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(kh && Bh && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / bh : null);
        const Oh = kh ? (0, ab.f)() : null;
        var vh;
        (null !== Oh && this.replay.addPingSample(Oh), this.framesThisTick = 0, this.lastTickMs = hh, this.ticks++, this.ticks % 2 === 0) && (kh && (this.inputSinceActiveMarker || !0 === (null === (vh = (0, cb.c)()) || void 0 === vh ? void 0 : vh.isHeld())) && this.replay.addReplayMarker(xh.l.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var CB = Bh(43234),
      iB = Bh(1493),
      YB = Bh(1473),
      QB = Bh(43237),
      LB = Bh(43311);

    function pB(hh) {
      return hh.map((hh => {
        let {
          event: bh
        } = hh;
        return bh.uuid
      }))
    }

    function dB(hh) {
      return hh.length + 64
    }
    async function IB() {
      return new Response("{}")
    }

    function JB(hh, bh, Bh, xh) {
      return QB.e.fetch(hh, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: bh,
        signal: (0, iB.z)(3e4)
      }, Bh, void 0, xh)
    }
    class SB {
      constructor(hh) {
        var bh, Bh, xh, Vh;
        let kh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = hh, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (bh = kh.url) && void 0 !== bh ? bh : `${YB.clientSideServerUrls.indexUrl}${CB.n}`, this.post = null !== (Bh = kh.post) && void 0 !== Bh ? Bh : JB, this.isHidden = null !== (xh = kh.isHidden) && void 0 !== xh ? xh : () => "hidden" === document.visibilityState, this.journal = null !== (Vh = kh.journal) && void 0 !== Vh ? Vh : null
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
      add(hh) {
        var bh;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const Bh = function(hh) {
            const bh = {
              ...hh.properties
            };
            return void 0 !== hh.$set && (bh.$set = {
              ...hh.properties.$set,
              ...hh.$set
            }), void 0 !== hh.$set_once && (bh.$set_once = {
              ...hh.$set_once,
              ...hh.properties.$set_once
            }), void 0 !== hh.$unset && (bh.$unset = hh.$unset), {
              uuid: hh.uuid,
              event: hh.event,
              timestampMs: hh.timestamp.getTime(),
              properties: JSON.stringify(bh)
            }
          }(hh),
          xh = (0, QB.g)(JSON.stringify(Bh));
        Bh.properties.length > CB.m || Bh.event.length > CB.i || dB(this.uploadToken) + xh > CB.d ? console.warn(`Session replay timeline event ${Bh.event.slice(0,CB.i)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: Bh,
          bytes: xh,
          attempts: 0
        }), null === (bh = this.journal) || void 0 === bh || bh.timelineQueued(Bh), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((hh, bh) => hh.event.timestampMs - bh.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const hh = this.takeBatch();
          this.refusedTokens.has(hh.uploadToken) ? this.settle(hh, hh.events) : this.send(hh, this.unloading || this.isHidden())
        }
      }
      settle(hh, bh) {
        var Bh;
        hh.journalled && bh.length > 0 && (null === (Bh = this.journal) || void 0 === Bh || Bh.timelineSettled(pB(bh)))
      }
      rejournal(hh, bh) {
        if (!hh.journalled) {
          hh.journalled = !0;
          for (const {
              event: hh
            }
            of bh) {
            var Bh;
            null === (Bh = this.journal) || void 0 === Bh || Bh.timelineQueued(hh)
          }
        }
      }
      trimToCap() {
        var hh;
        let bh = this.retries.length + this.queue.length - 1e3;
        if (bh <= 0) return void(this.overflowWarned = !1);
        const Bh = Math.min(bh, this.retries.length),
          xh = this.retries.splice(0, Bh);
        bh -= Bh, xh.push(...this.queue.splice(0, bh)), null === (hh = this.journal) || void 0 === hh || hh.timelineSettled(pB(xh)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const hh = this.queue.shift(),
          bh = [hh];
        let Bh = dB(hh.uploadToken) + hh.bytes;
        for (; this.queue.length > 0 && bh.length < CB.g && this.queue[0].uploadToken === hh.uploadToken && Bh + this.queue[0].bytes <= 32768;) {
          const hh = this.queue.shift();
          bh.push(hh), Bh += hh.bytes
        }
        return {
          uploadToken: hh.uploadToken,
          events: bh,
          journalled: !0
        }
      }
      async send(hh, bh) {
        const Bh = await this.sendOnce(hh, bh ? bh => {
          bh ? (this.settle(hh, hh.events), hh.journalled = !1) : this.rejournal(hh, hh.events)
        } : void 0);
        if ("refused" === Bh && this.refusedTokens.add(hh.uploadToken), "retryLater" !== Bh) return void this.settle(hh, hh.events);
        const xh = [],
          Vh = [];
        for (const kh of hh.events)(++kh.attempts < 3 ? xh : Vh).push(kh);
        Vh.length > 0 && (this.settle(hh, Vh), console.error(`Session replay timeline: dropped ${Vh.length} events after 3 attempts.`)), this.rejournal(hh, xh), this.retries.push(...xh), this.trimToCap()
      }
      async sendOnce(hh, bh) {
        const Bh = {
            uploadToken: hh.uploadToken,
            sentAtMs: Date.now(),
            events: hh.events.map((hh => hh.event))
          },
          xh = JSON.stringify(Bh);
        let Vh, kh;
        try {
          Vh = await this.post(this.url, xh, (0, QB.g)(xh), bh), kh = await (0, LB.e)(Vh)
        } catch (Oh) {
          return console.warn("Session replay timeline upload failed.", Oh), "retryLater"
        }
        return "dropped" === kh.outcome ? console.error(`Session replay timeline upload failed with ${Vh.status}; dropped ${hh.events.length} events.`) : "refused" === kh.outcome && console.warn(`Session replay timeline refused: ${kh.reason}; dropping this recording's events.`), kh.outcome
      }
    }
    var aB = Bh(43212),
      NB = Bh(7740),
      gB = Bh(1600);
    class FB {
      constructor(hh) {
        var bh;
        this.tags = new Yb, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new Oh(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: Bh
        } = hh;
        this.onDomBatch = hh.onDomBatch;
        const vh = null !== hh.onDomBatch;
        vh && this.patchRecorder(), this.timeline = new SB(Bh.uploadToken, hh.dryRun ? {
            post: IB
          } : {
            journal: hh.timelineJournal
          }), this.timeline.start(),
          function(hh) {
            const bh = {
                supportedCompression: [Vh.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              Bh = window;
            Bh._POSTHOG_REMOTE_CONFIG = {
              ...Bh._POSTHOG_REMOTE_CONFIG,
              [hh]: {
                config: bh
              }
            }
          }(hh.posthog.projectApiKey), Vh.h.init(hh.posthog.projectApiKey, jh({
            apiHost: hh.posthog.apiHost,
            recordingId: Bh.recordingId,
            recordDom: vh,
            ownOrigins: [window.location.origin, new URL(YB.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: Bh.anonymised,
            showsChat: (0, xh.y)(Bh),
            showsInputs: (0, xh.z)(Bh),
            allowAutomatedBrowsers: (0, NB.c)((0, NB.i)(), !1),
            onTimelineEvent: hh => {
              this.timeline.add(hh), "$pageview" === hh.event && hh.properties.$current_url && this.addReplayMarker("$pageview", {
                href: hh.properties.$current_url
              })
            },
            onDomBatch: hh => {
              this.takeDomBatch(hh)
            }
          })), vh && Vh.h.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = Bh.recordingId, Vh.h.onSessionId((hh => {
            hh !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${hh} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(hh, bh) {
            const {
              recording: Bh
            } = hh, xh = {
              ...Bh.tags,
              site_used: Tb.siteUsed,
              subsite_used: null !== Tb.subsiteUsed && void 0 !== Tb.subsiteUsed ? Tb.subsiteUsed : "",
              is_iframed: Tb.isIframed,
              entry_path: location.pathname,
              ...Hb(),
              ...fb(Bh, bh),
              client_build: Wb.c
            };
            Vh.h.register(xh), null !== hh.videoStatus && Vh.h.register({
              replay_video_status: hh.videoStatus
            }), Vh.h.setPersonProperties(xh, {
              ...Xb("initial_", xh),
              ...tb(Bh)
            })
          }(hh, vh), new ob(this).start(),
          function(hh) {
            if (hh) return;
            const bh = hh => {
                Vh.h.register({
                  replay_visit_key: (0, mb.e)(hh)
                })
              },
              Bh = (0, Kb.B)();
            null !== Bh && bh(Bh), (0, Kb.y)(bh)
          }(Bh.anonymised), this.fpsMonitor = new kh.e({
            onEpisodeStarted: hh => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(hh)
              }), Nb.i.OW("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: hh => {
              this.capture("low_fps_episode", {
                duration_ms: hh.durationMs,
                min_fps: hh.minFps,
                avg_fps: hh.avgFps
              }), Nb.i.OW("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new Cb({
            dashboardHost: null !== (bh = hh.posthog.dashboardHost) && void 0 !== bh ? bh : hh.posthog.apiHost,
            recordingId: Bh.recordingId,
            getSessionId: () => Vh.h.get_session_id(),
            domRecorded: vh,
            captureError: (hh, bh) => {
              this.captureClientError("logged", hh, bh)
            }
          }), (0, gB.annotateLoggedErrors)(((hh, bh) => this.errorLogLink.annotate(hh, bh))), new lB(this).start()
      }
      capture(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Vh.h.capture(hh, bh)
      }
      captureAt(hh, bh, Bh) {
        Vh.h.capture(hh, bh, {
          timestamp: new Date(Bh)
        })
      }
      captureOnExit(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        Vh.h.capture(hh, bh, {
          timestamp: new Date(Bh)
        })
      }
      captureClientError(hh, bh, Bh) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: hh,
          message: mh(bh).slice(0, 300),
          source: null,
          error_name: null,
          ...Bh
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const hh = performance.now() + 1500,
          bh = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= hh) && clearInterval(bh)
          }), 100)
      }
      setVideoStatus(hh, bh) {
        Vh.h.register({
          replay_video_status: hh
        });
        const Bh = "stopped_cellular" === hh ? "cellular" : "stopped_error" === hh ? "error" : null;
        null !== Bh ? (this.capture("replay_video_stopped", {
          reason: Bh,
          detail: null === bh ? null : mh(bh).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: Bh
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(hh, bh) {
        this.heldMarkers.add(xh.l.videoPaused, {
          paused: hh,
          grabMs: Math.round(10 * bh) / 10
        })
      }
      stopDomRecording() {
        Vh.h.stopSessionRecording(), Vh.h.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), Vh.h.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(hh) {
        null !== this.onDomBatch ? this.onDomBatch(hh) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var hh;
        return !(null === (hh = Vh.h.sessionRecording) || void 0 === hh || !hh.started) && (eh().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const hh = eh().rrwebPlugins,
            bh = hh.getRecordConsolePlugin;
          hh.getRecordConsolePlugin = () => bh({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const hh = eh().rrweb.record,
          bh = hh.takeFullSnapshot;
        hh.takeFullSnapshot = hh => {
          bh(hh), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(xh.l.clock, {
          epochMs: (0, aB.b)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(hh, bh) {
        this.clockMarked && hh % bh !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(hh) {
        var bh, Bh;
        let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Vh.h.sessionRecordingStarted()) && null !== (bh = null === (Bh = Vh.h.sessionRecording) || void 0 === Bh ? void 0 : Bh.tryAddCustomEvent(hh, xh)) && void 0 !== bh && bh
      }
      gameJoined(hh, bh) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(bh), Vh.h.register(bh), this.firstGameJoined || (this.firstGameJoined = !0, Vh.h.setPersonProperties(void 0, {
          first_game_ever: bh.game_name,
          first_game_ever_with_variation: bh.game_name_with_variation,
          first_game_ever_analytics_id: bh.game_analytics_id
        })), this.tags.gameJoined(hh, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(hh) {
        this.tags.setFlag(hh) && this.updateTags()
      }
      addHitch(hh) {
        this.tags.addHitch(hh) && this.updateTags()
      }
      setSessionProperties(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Vh.h.register(hh), bh && Vh.h.setPersonProperties(hh)
      }
      addPingSample(hh) {
        this.tags.addPingSample(hh) && this.updateTags()
      }
      addFpsSample(hh) {
        this.fpsMonitor.addSample(hh, Date.now());
        const bh = this.fpsMonitor.getTags();
        null !== bh && (this.tags.setFpsTags(bh), this.updateTags())
      }
      addUnboundKeyPresses(hh) {
        this.tags.addUnboundKeyPresses(hh), this.updateTags()
      }
      setPointerDevice(hh) {
        this.tags.setPointerDevice(hh) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const hh = this.tags.toProperties(),
          bh = JSON.stringify(hh);
        bh !== this.lastTagsJson && (this.lastTagsJson = bh, Vh.h.register(hh), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, Vh.h.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const hh of this.gameContextKeys) Vh.h.unregister(hh);
        this.gameContextKeys = []
      }
    }
  },
  43212: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    const xh = 20;
    let Vh = Date.now() - performance.now();

    function kh() {
      const hh = performance.now(),
        bh = Date.now();
      return Math.abs(bh - (hh + Vh)) > xh && (Vh = bh - hh), hh + Vh
    }
  },
  43237: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => Oh,
      g: () => kh
    });
    var xh = Bh(2206);
    const Vh = 32768;

    function kh(hh) {
      return (new TextEncoder).encode(hh).byteLength
    }
    const Oh = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(hh, bh, Bh, Vh, kh) {
        if (this.inFlightBytes + Bh > 49152) return await fetch(hh, bh);
        this.inFlightBytes += Bh, this.countLabel(Vh, 1), null === kh || void 0 === kh || kh(!0);
        const Oh = () => {
          this.inFlightBytes -= Bh, this.countLabel(Vh, -1)
        };
        let vh;
        try {
          vh = await fetch(hh, {
            ...bh,
            keepalive: !0
          })
        } catch (Rh) {
          var Zh;
          if (Oh(), null !== (Zh = bh.signal) && void 0 !== Zh && Zh.aborted || (0, xh.d)()) throw Rh;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Rh), null === kh || void 0 === kh || kh(!1), await fetch(hh, bh)
        }
        return Oh(), vh
      }
      isInFlight(hh) {
        var bh;
        return (null !== (bh = this.inFlightLabels.get(hh)) && void 0 !== bh ? bh : 0) > 0
      }
      sendBeacon(hh, bh) {
        const Bh = kh(bh);
        return !(this.inFlightBytes + Bh > 57344) && this.beaconSent(navigator.sendBeacon(hh, new Blob([bh], {
          type: "text/plain"
        })), Bh)
      }
      sendUploadBeacon(hh, bh, Bh) {
        return !(this.inFlightBytes + Bh > 40960) && this.beaconSent(navigator.sendBeacon(hh, bh), Bh)
      }
      countLabel(hh, bh) {
        var Bh;
        void 0 !== hh && this.inFlightLabels.set(hh, (null !== (Bh = this.inFlightLabels.get(hh)) && void 0 !== Bh ? Bh : 0) + bh)
      }
      beaconSent(hh, bh) {
        return hh && (this.inFlightBytes += bh, setTimeout((() => {
          this.inFlightBytes -= bh
        }), 1e4)), hh
      }
    }
  },
  43311: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      e: () => vh,
      f: () => Oh
    });
    var xh = Bh(43237),
      Vh = Bh(1493);
    const kh = 3e4;

    function Oh(hh, bh, Bh, Vh) {
      const kh = (0, xh.g)(JSON.stringify({
          uploadToken: hh,
          sentAtMs: Vh,
          events: []
        })),
        Oh = [];
      let vh = [],
        Zh = kh;
      for (const Rh of bh) {
        const bh = (0, xh.g)(JSON.stringify(Rh)) + 1;
        vh.length > 0 && (vh.length >= Bh.maxEvents || Zh + bh > Bh.maxBodyBytes) && (Oh.push({
          uploadToken: hh,
          sentAtMs: Vh,
          events: vh
        }), vh = [], Zh = kh), vh.push(Rh), Zh += bh
      }
      return vh.length > 0 && Oh.push({
        uploadToken: hh,
        sentAtMs: Vh,
        events: vh
      }), Oh
    }
    async function vh(hh) {
      if (!hh.ok) return {
        outcome: 408 === hh.status || 429 === hh.status || hh.status >= 500 ? "retryLater" : "dropped"
      };
      const bh = await hh.json();
      return "rejected" in bh ? {
        outcome: bh.retryable ? "retryLater" : "refused",
        reason: bh.reason
      } : {
        outcome: "sent"
      }
    }
    async function Zh(hh, bh, Bh) {
      const xh = (0, Vh.z)(kh);
      try {
        const kh = await fetch(hh, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(bh),
            signal: void 0 === Bh ? xh : (0, Vh.p)([xh, Bh])
          }),
          {
            outcome: Oh,
            reason: Zh
          } = await vh(kh);
        return "refused" === Oh || "dropped" === Oh ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Zh&&void 0!==Zh?Zh:kh.status}`), Oh) : "sent" === Oh ? "uploaded" : "retryLater"
      } catch (Oh) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Oh), "retryLater"
      }
    }
  },
  14179: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    let xh = null;

    function Vh() {
      return xh ??= (async () => {
        try {
          const hh = navigator.userAgentData;
          return void 0 === hh ? "none (the browser has none)" : await hh.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (hh) {
          return `failed (${String(hh)})`
        }
      })(), xh
    }
  },
  43234: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh,
      i: () => Oh,
      m: () => vh,
      n: () => xh
    });
    const xh = "/index/replay/timeline",
      Vh = 102400,
      kh = 100,
      Oh = 64,
      vh = 32768
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);