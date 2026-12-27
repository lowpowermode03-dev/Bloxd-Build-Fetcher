export const id = 71;
export const ids = [71];
export const modules = {
  13985: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      f: () => IZ,
      j: () => yZ,
      l: () => pZ,
      m: () => rZ
    });
    var aZ = QZ(1065);
    const sZ = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      GZ = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function pZ(ZZ) {
      if ("ios" === ZZ.os) return function(ZZ) {
        if (null !== ZZ.appIosVersion) return {
          version: ZZ.appIosVersion,
          source: "ios_app"
        };
        const fZ = (0, aZ.h)(ZZ.userAgent);
        if (null !== fZ) return {
          version: fZ,
          source: "in_app_browser"
        };
        const {
          browser: QZ,
          os: sZ
        } = ZZ.agent;
        if ("Safari" === QZ.name && QZ.version) return {
          version: QZ.version,
          source: "safari"
        };
        const GZ = sZ.version;
        if ("iOS" !== sZ.name || !GZ) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [pZ, yZ = 0] = GZ.split(".").map(Number);
        return pZ < 18 || 18 === pZ && yZ < 6 ? {
          version: GZ,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${GZ}, frozen from iOS 26`
        }
      }(ZZ);
      const fZ = ZZ.hintsPlatformVersion;
      if (fZ) return {
        version: fZ,
        source: "client_hints"
      };
      const QZ = ZZ.agent.os.version;
      return QZ ? {
        version: QZ,
        source: sZ.has(QZ) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function yZ(ZZ) {
      const fZ = pZ(ZZ);
      if ("none" === fZ.source) return fZ.why ? `? (${fZ.why})` : "?";
      const QZ = "client_hints" === fZ.source && "windows" === ZZ.os ? `${rZ(fZ.version)}, ` : "";
      return `${fZ.version} (${QZ}${GZ[fZ.source]})`
    }

    function rZ(ZZ) {
      const fZ = parseInt(ZZ, 10);
      return fZ >= 13 ? "Windows 11" : fZ >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function NZ(ZZ) {
      var fZ;
      return (null !== (fZ = ZZ.fullVersionList) && void 0 !== fZ ? fZ : []).filter((ZZ => {
        let {
          brand: fZ
        } = ZZ;
        return !/not.a.brand/i.test(fZ)
      }))
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = NZ(ZZ),
        aZ = null !== (fZ = QZ.find((ZZ => {
          let {
            brand: fZ
          } = ZZ;
          return "Chromium" !== fZ
        }))) && void 0 !== fZ ? fZ : QZ[0];
      return null !== aZ && void 0 !== aZ ? aZ : null
    }

    function IZ(ZZ) {
      const fZ = NZ(ZZ).map((ZZ => {
        let {
          brand: fZ,
          version: QZ
        } = ZZ;
        return `${fZ} ${QZ}`
      }));
      return `${ZZ.platform} ${ZZ.platformVersion||"?"}, ${fZ.join(", ")||"?"}, ${ZZ.architecture||"?"} ${ZZ.bitness||"?"}-bit, model ${ZZ.model||"?"}, mobile ${ZZ.mobile}`
    }
  },
  43395: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      ReplayPostHog: () => UQ
    });
    var aZ = QZ(6124),
      sZ = QZ(43398),
      GZ = QZ(43390);
    class pZ {
      constructor(ZZ) {
        this.replay = ZZ, this.unsent = []
      }
      add(ZZ, fZ) {
        this.unsent.push({
          tag: ZZ,
          payload: fZ
        }), this.send()
      }
      send() {
        for (; this.unsent.length > 0 && this.replay.addReplayMarker(this.unsent[0].tag, this.unsent[0].payload, !0);) this.unsent.shift()
      }
    }
    const yZ = new Set(["partycode", "lobby", "vm", "invite", "invitecode", "code", "token", "access_token", "id_token", "refresh_token", "auth", "key", "state", "ticket", "jointicket", "secret", "password", "sig", "signature"]),
      rZ = new Set(["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "_gl", "yclid", "srsltid", "mc_eid", "s_kwcid", "ef_id", "_hsenc", "mkt_tok"]),
      NZ = "redacted",
      gZ = /([?&#])([^=&#?\s"']+)=([^&#?\s"'<>\\]*)/g,
      IZ = /(\/play\/[^/?#\s"'<>\\]+\/)[^/?#\s"'<>\\]+/gi,
      CZ = /\/play\//i,
      KZ = /lobby|party/i;

    function vZ(ZZ) {
      try {
        return decodeURIComponent(ZZ)
      } catch {
        return null
      }
    }

    function uZ(ZZ) {
      const fZ = ZZ.includes("%") ? vZ(ZZ) : null;
      if (null === fZ || fZ === ZZ) return ZZ;
      let QZ = qZ(`?${fZ}`).slice(1);
      return QZ === fZ && (QZ = uZ(fZ)), QZ === fZ ? ZZ : encodeURIComponent(QZ)
    }

    function qZ(ZZ) {
      return ZZ.includes("=") || CZ.test(ZZ) ? ZZ.replace(gZ, ((ZZ, fZ, QZ, aZ) => {
        var sZ;
        const GZ = (null !== (sZ = vZ(QZ)) && void 0 !== sZ ? sZ : QZ).toLowerCase();
        if (yZ.has(GZ)) return `${fZ}${QZ}=${NZ}`;
        if (rZ.has(GZ) && "" !== aZ) return `${fZ}${QZ}=<masked>`;
        const pZ = uZ(aZ);
        return pZ === aZ ? ZZ : `${fZ}${QZ}=${pZ}`
      })).replace(IZ, `$1${NZ}`) : ZZ
    }
    const zZ = new Set(["href", "src", "srcset", "action", "formaction", "poster", "xlink:href"]);

    function hZ(ZZ, fZ) {
      return zZ.has(ZZ.toLowerCase()) ? qZ(fZ) : fZ
    }

    function oZ(ZZ) {
      return KZ.test(ZZ) ? NZ : qZ(ZZ)
    }

    function nZ(ZZ) {
      if (ZZ)
        for (const [fZ, QZ] of Object.entries(ZZ)) "string" === typeof QZ && (ZZ[fZ] = qZ(QZ))
    }

    function JZ(ZZ) {
      var fZ;
      Array.isArray(ZZ.payload) && (ZZ.payload = (fZ = ZZ.payload).some((ZZ => "string" === typeof ZZ && KZ.test(ZZ))) ? [JSON.stringify(NZ)] : fZ.map((ZZ => "string" === typeof ZZ ? qZ(ZZ) : ZZ))), Array.isArray(ZZ.trace) && (ZZ.trace = ZZ.trace.map((ZZ => "string" === typeof ZZ ? qZ(ZZ) : ZZ)))
    }

    function cZ(ZZ) {
      if (null === ZZ) return null;
      const fZ = ZZ.properties.$snapshot_data;
      return nZ(ZZ.properties), nZ(ZZ.properties.$set), nZ(ZZ.properties.$set_once), nZ(ZZ.$set), nZ(ZZ.$set_once),
        function(ZZ) {
          if (Array.isArray(ZZ))
            for (const fZ of ZZ) {
              const ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.data;
              if (!ZZ || "object" !== typeof ZZ) continue;
              "string" === typeof ZZ.href && (ZZ.href = qZ(ZZ.href));
              const QZ = ZZ.payload;
              QZ && "object" === typeof QZ && (fZ.type === aZ.e.Plugin && "string" === typeof ZZ.plugin && ZZ.plugin.includes("console") ? JZ(QZ) : nZ(QZ))
            }
        }(fZ), ZZ
    }
    const bZ = new Set(["class", "id", "rel", "type", "role", "tabindex", "width", "height", "dir", "lang", "disabled", "hidden", "checked", "selected", "readonly", "draggable", "media", "charset", "crossorigin", "aria-hidden", "aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-disabled", "xmlns", "viewbox", "d", "fill", "stroke", "stroke-width", "transform", "x", "y", "cx", "cy", "r", "points", "x1", "y1", "x2", "y2", "rx", "ry", "opacity", "fill-rule", "clip-rule", "stroke-linecap", "stroke-linejoin", "preserveaspectratio", "xmlns:xlink", "colspan", "rowspan"]),
      AZ = new Set(["_csstext", "rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]),
      WZ = new Set(["data-pad-key", "data-pad-repeat"]),
      SZ = new Set(["href", "src", "srcset", "xlink:href"]),
      LZ = new Set(["title", "$title", "message", "detail", "game_display_name"]),
      eZ = "img, picture, video";

    function MZ(ZZ, fZ, QZ) {
      const aZ = ZZ.toLowerCase();
      return "style" === aZ ? fZ.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : SZ.has(aZ) && "A" !== QZ.tagName ? hZ(ZZ, fZ) : bZ.has(aZ) || AZ.has(aZ) || aZ.startsWith("data-pad-") && !WZ.has(aZ) ? fZ : fZ.replace(/\S/g, "*")
    }

    function XZ(ZZ) {
      if (!/^(https?:\/\/|\/)/i.test(ZZ)) return ZZ;
      let fZ;
      try {
        fZ = new URL(ZZ, "https://bloxd.invalid")
      } catch {
        return ZZ
      }
      const [QZ = "", ...aZ] = fZ.pathname.split("/").slice(1), sZ = `/${QZ}${aZ.some((ZZ=>""!==ZZ))?"/*":""}`;
      return ZZ.startsWith("/") ? sZ : `${fZ.origin}${sZ}`
    }

    function dZ(ZZ) {
      if (ZZ)
        for (const [fZ, QZ] of Object.entries(ZZ)) LZ.has(fZ) ? delete ZZ[fZ] : "string" === typeof QZ && (ZZ[fZ] = XZ(QZ))
    }

    function EZ(ZZ) {
      ! function(ZZ) {
        if (Array.isArray(ZZ))
          for (const fZ of ZZ) {
            const ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.data;
            ZZ && "object" === typeof ZZ && ("string" === typeof ZZ.href && (ZZ.href = XZ(ZZ.href)), ZZ.payload && "object" === typeof ZZ.payload && dZ(ZZ.payload))
          }
      }(ZZ.properties.$snapshot_data), dZ(ZZ.properties), "$screen" === ZZ.event && String(ZZ.properties.$screen_name).startsWith("custom: ") && (ZZ.properties.$screen_name = `custom: ${String(ZZ.properties.game_analytics_id)}`), dZ(ZZ.properties.$set), dZ(ZZ.properties.$set_once), dZ(ZZ.$set), dZ(ZZ.$set_once)
    }
    const tZ = aZ.k.map((ZZ => `.${ZZ}`)).join(", "),
      iZ = [".AccountRecoveryBody", ".GiftCardRedeemCode", ".GiftCardCodeList", ".GiftCardPrintFields", ".GiftCardPrintCard", ".PadKeyboardPreviewText", ".PadKeyboardPhraseRow", "[data-replay-mask-text]"].join(", "),
      HZ = new Set(["aria-label", "title", "alt", "placeholder", "value", "aria-valuetext"]),
      PZ = ['[type="password" i]', "[data-rr-is-password]", '[autocomplete~="current-password" i]', '[autocomplete~="new-password" i]', '[autocomplete~="one-time-code" i]', '[autocomplete*="cc-" i]', "[data-replay-mask-input]", "[data-replay-redact]", tZ, iZ].join(", ");

    function UZ(ZZ, fZ) {
      try {
        if (fZ && null === fZ.closest(PZ)) return ZZ
      } catch {}
      return "*".repeat(ZZ.length)
    }

    function kZ(ZZ, fZ, QZ) {
      if (HZ.has(ZZ.toLowerCase())) try {
        if (!QZ || null !== QZ.closest(iZ)) return "*".repeat(fZ.length)
      } catch {
        return "*".repeat(fZ.length)
      }
      return hZ(ZZ, fZ)
    }
    const VZ = ["iframe", "script", 'link:not([rel~="stylesheet"])', ".AdBannerContainer > [id]", "#GenericVideoInner", "ins.adsbygoogle", '[id^="google_ads_"]', ".PartyInviteQr"];

    function DZ(ZZ, fZ) {
      return null !== fZ && void 0 !== fZ && fZ.closest(tZ) && !fZ.closest(iZ) ? ZZ : ZZ.replace(/\S/g, "*")
    }

    function YZ(ZZ) {
      const fZ = function(ZZ) {
        return ZZ.anonymised ? {
          enable_recording_console_log: !1,
          session_recording: {
            blockSelector: [...VZ, eZ].join(", "),
            maskTextSelector: "*",
            maskTextFn: ZZ.showsChat ? DZ : null,
            maskAttributeFn: MZ,
            maskInputFn: null
          }
        } : {
          enable_recording_console_log: !0,
          session_recording: {
            blockSelector: [...VZ, (fZ = ZZ.ownOrigins, `img[src^="http"]${fZ.map((ZZ=>`:not([src^="${ZZ}/"])`)).join("")}`)].join(", "),
            maskTextSelector: ZZ.showsChat ? iZ : `${iZ}, ${tZ}`,
            maskAttributeFn: kZ,
            maskInputFn: ZZ.showsInputs ? UZ : null
          }
        };
        var fZ
      }(ZZ);
      return {
        api_host: ZZ.apiHost,
        persistence: "memory",
        bootstrap: {
          distinctID: ZZ.recordingId,
          isIdentifiedID: !1,
          sessionID: ZZ.recordingId
        },
        person_profiles: "always",
        mask_personal_data_properties: !0,
        custom_personal_data_properties: [...rZ],
        session_idle_timeout_seconds: 36e3,
        disable_external_dependency_loading: !0,
        opt_out_useragent_filter: ZZ.allowAutomatedBrowsers,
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
        enable_recording_console_log: fZ.enable_recording_console_log,
        before_send: fZ => {
          const QZ = cZ(fZ);
          return null === QZ || (ZZ.anonymised && EZ(QZ), "$snapshot" === QZ.event ? function(ZZ, fZ) {
            const {
              $snapshot_data: QZ,
              $window_id: aZ
            } = ZZ.properties;
            try {
              fZ({
                windowId: aZ,
                events: QZ
              })
            } catch (sZ) {
              console.error("Session replay couldn't take a page recording batch.", sZ)
            }
          }(QZ, ZZ.onDomBatch) : ZZ.onTimelineEvent(QZ)), null
        },
        disable_session_recording: !ZZ.recordDom,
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
          ...fZ.session_recording
        }
      }
    }

    function OZ() {
      return window.__PosthogExtensions__
    }
    var FZ = QZ(6211),
      TZ = QZ(7273),
      RZ = QZ(7288),
      mZ = QZ(957),
      lZ = QZ(965),
      xZ = QZ(6195),
      wZ = QZ(2282),
      jZ = QZ(13985),
      BZ = QZ(13979),
      Zf = QZ(116),
      ff = QZ(977),
      Qf = QZ(1078),
      af = QZ(979),
      sf = QZ(7313);
    const Gf = /^\d{1,10}$/,
      pf = /^\d{1,6}(\.\d{1,6}){0,3}$/;

    function yf(ZZ) {
      return Object.fromEntries(ZZ.filter((ZZ => null !== ZZ[1] && "" !== ZZ[1])))
    }

    function rf() {
      var ZZ;
      const fZ = (0, ff.e)();
      return yf([
        ["device_pixel_ratio", Math.round(100 * (0, af.f)()) / 100],
        ["max_touch_points", navigator.maxTouchPoints],
        ["display_gamut", null !== (ZZ = ["rec2020", "p3"].find((ZZ => matchMedia(`(color-gamut: ${ZZ})`).matches))) && void 0 !== ZZ ? ZZ : "srgb"],
        ["display_hdr", matchMedia("(dynamic-range: high)").matches],
        ["webgpu_supported", (0, Zf.getWebGpuSupported)()],
        ["ios_device_class", "not_ios" === fZ ? null : fZ]
      ])
    }

    function Nf() {
      const ZZ = (0, Zf.getGpuVendor)();
      return yf([
        ["gpu_vendor", ZZ],
        ["gpu_family", (0, lZ.x)()],
        ["gpu_class", (0, mZ.k)(ZZ)],
        ["gpu_model", (0, lZ.y)()]
      ])
    }

    function gf(ZZ) {
      return void 0 !== ZZ && pf.test(ZZ) ? ZZ : null
    }
    class If {
      constructor(ZZ) {
        this.replay = ZZ, this.refreshHz = null
      }
      start() {
        Promise.all([(0, BZ.c)(), (0, sf.u)()]).then((ZZ => {
          let [fZ] = ZZ;
          this.tag(function(ZZ) {
            var fZ, QZ;
            const aZ = (0, Zf.getOperatingSystem)(),
              sZ = gf(null === ZZ || void 0 === ZZ ? void 0 : ZZ.platformVersion),
              GZ = null === ZZ ? null : (0, jZ.e)(ZZ),
              pZ = gf(null === GZ || void 0 === GZ ? void 0 : GZ.version),
              yZ = (0, jZ.l)({
                os: aZ,
                userAgent: navigator.userAgent,
                agent: (0, Zf.getUserAgentDetails)(),
                appIosVersion: Qf.l,
                hintsPlatformVersion: null !== sZ && void 0 !== sZ ? sZ : void 0
              }),
              rZ = "none" === yZ.source || "frozen_user_agent" === yZ.source ? null : yZ;
            return yf([
              ["android_model", (0, sf.e)()],
              ["cpu_architecture", (0, sf.m)()],
              ["os_bitness", "32" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.bitness) || "64" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.bitness) ? ZZ.bitness : null],
              ["browser_full_version", null !== GZ && null !== pZ ? `${GZ.brand.slice(0,40)} ${pZ}` : null],
              ["real_os_version", null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.version) && void 0 !== fZ ? fZ : null],
              ["real_os_version_source", null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.source) && void 0 !== QZ ? QZ : null],
              ["windows_release", "windows" === aZ && null !== sZ ? (0, jZ.m)(sZ) : null]
            ])
          }("string" === typeof fZ ? null : fZ))
        })), wZ.appBridge.ready.then((() => {
          this.tag(function() {
            var ZZ, fZ;
            const QZ = null !== (ZZ = null === (fZ = wZ.appBridge.appHello) || void 0 === fZ ? void 0 : fZ.build) && void 0 !== ZZ ? ZZ : "";
            return yf([
              ["app_version", (0, TZ.c)()],
              ["app_build", Gf.test(QZ) ? QZ : null]
            ])
          }())
        })), (0, xZ.l)((ZZ => {
          this.onAnalyticsUpdate(ZZ)
        }))
      }
      onAnalyticsUpdate(ZZ) {
        const fZ = (0, FZ.h)(ZZ, "jy");
        if (void 0 === fZ) return;
        const QZ = Math.round(fZ);
        QZ !== this.refreshHz && (this.refreshHz = QZ, this.tag(yf([
          ["refresh_hz", QZ],
          ["refresh_hz_band", (0, RZ.j)(QZ)]
        ])))
      }
      tag(ZZ) {
        Object.keys(ZZ).length > 0 && this.replay.setSessionProperties(ZZ)
      }
    }
    var Cf = QZ(475),
      Kf = QZ(826);

    function vf() {
      var ZZ;
      const fZ = navigator,
        QZ = new Date;
      return {
        local_hour: QZ.getHours(),
        local_weekday: QZ.getDay(),
        ...fZ.hardwareConcurrency ? {
          cpu_cores: fZ.hardwareConcurrency
        } : {},
        ...fZ.deviceMemory ? {
          device_memory_gb: fZ.deviceMemory
        } : {},
        ...null !== (ZZ = fZ.connection) && void 0 !== ZZ && ZZ.effectiveType ? {
          network_type: fZ.connection.effectiveType
        } : {},
        ...rf()
      }
    }

    function uf(ZZ) {
      var fZ;
      const QZ = ZZ.tags;
      return {
        panel_entry_reason: null !== (fZ = QZ.recording_reason) && void 0 !== fZ ? fZ : "unknown",
        panel_entry_date: (new Date).toISOString().slice(0, 10),
        ...void 0 === QZ.sample_rate ? {} : {
          panel_entry_sample_rate: QZ.sample_rate
        }
      }
    }

    function qf(ZZ, fZ) {
      return {
        recording_id: ZZ.recordingId,
        recording_scopes: ZZ.scopes.join(","),
        dom_recorded: fZ
      }
    }

    function zf(ZZ, fZ) {
      const QZ = {};
      for (const [aZ, sZ] of Object.entries(fZ)) QZ[`${ZZ}${aZ}`] = sZ;
      return QZ
    }
    var hf = QZ(1230),
      of = QZ(7754);
    class nf {
      constructor(ZZ) {
        this.options = ZZ, this.buckets = new Map, this.lastEvictionMs = -1 / 0
      }
      allow(ZZ, fZ) {
        this.evictExpired(ZZ, fZ);
        let QZ = this.buckets.get(ZZ);
        var aZ, sZ;
        (void 0 === QZ || fZ - QZ.startMs >= this.options.windowMs) && (QZ = {
          startMs: fZ,
          count: 0,
          suppressed: null !== (aZ = null === (sZ = QZ) || void 0 === sZ ? void 0 : sZ.suppressed) && void 0 !== aZ ? aZ : 0
        }, this.buckets.set(ZZ, QZ));
        if (QZ.count >= this.options.maxPerWindow) return QZ.suppressed++, null;
        QZ.count++;
        const GZ = QZ.suppressed;
        return QZ.suppressed = 0, GZ
      }
      evictExpired(ZZ, fZ) {
        if (!(fZ - this.lastEvictionMs < this.options.windowMs)) {
          this.lastEvictionMs = fZ;
          for (const [QZ, aZ] of this.buckets) {
            const sZ = (fZ - aZ.startMs) / this.options.windowMs;
            QZ !== ZZ && sZ >= (0 === aZ.suppressed ? 1 : 10) && this.buckets.delete(QZ)
          }
        }
      }
    }

    function Jf(ZZ, fZ, QZ) {
      const aZ = new URL(ZZ);
      return aZ.pathname = `${aZ.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(fZ)}`, aZ.searchParams.set("timestamp", String(Math.round(QZ - 5e3))), aZ.toString()
    }
    class bf {
      constructor(ZZ) {
        this.options = ZZ, this.throttle = new nf({
          maxPerWindow: 3,
          windowMs: 6e4
        })
      }
      annotate(ZZ, fZ) {
        const QZ = Date.now(),
          aZ = this.throttle.allow("logged", QZ);
        var sZ;
        null !== aZ && this.options.captureError(ZZ.message || ZZ.name, {
          error_name: ZZ.name || null,
          error_fingerprint: null !== (sZ = fZ.fingerprint) && void 0 !== sZ ? sZ : null,
          suppressed_since_last: aZ
        });
        return {
          replay_recording_id: this.options.recordingId,
          ...this.options.domRecorded ? {
            replay_url: Jf(this.options.dashboardHost, this.options.getSessionId(), QZ)
          } : {}
        }
      }
    }

    function Af(ZZ) {
      return ZZ < 50 ? "<50" : ZZ < 100 ? "50-100" : ZZ < 200 ? "100-200" : ZZ < 400 ? "200-400" : "400+"
    }
    class Wf {
      constructor() {
        this.gamesJoined = [], this.flags = new Set, this.firstGame = null, this.fpsTags = null, this.maxHitchMs = 0, this.pingSumMs = 0, this.pingSamples = 0, this.maxPingMs = 0, this.unboundKeyPresses = new Map, this.pointerDevice = "unknown"
      }
      gameJoined(ZZ, fZ) {
        this.gamesJoined.includes(ZZ) || this.gamesJoined.push(ZZ), null === this.firstGame && (this.firstGame = {
          joinedAtMs: fZ,
          leftAtMs: null
        })
      }
      gameLeft(ZZ) {
        null !== this.firstGame && null === this.firstGame.leftAtMs && (this.firstGame.leftAtMs = ZZ)
      }
      setFlag(ZZ) {
        return !this.flags.has(ZZ) && (this.flags.add(ZZ), !0)
      }
      setFpsTags(ZZ) {
        this.fpsTags = ZZ
      }
      addHitch(ZZ) {
        return !(ZZ <= this.maxHitchMs) && (this.maxHitchMs = ZZ, !0)
      }
      addPingSample(ZZ) {
        const fZ = this.pingTags();
        this.pingSumMs += ZZ, this.pingSamples++, this.maxPingMs = Math.max(this.maxPingMs, ZZ);
        const QZ = this.pingTags();
        return (null === fZ || void 0 === fZ ? void 0 : fZ.ping_avg_bucket) !== (null === QZ || void 0 === QZ ? void 0 : QZ.ping_avg_bucket) || (null === fZ || void 0 === fZ ? void 0 : fZ.ping_max_bucket) !== (null === QZ || void 0 === QZ ? void 0 : QZ.ping_max_bucket)
      }
      addUnboundKeyPresses(ZZ) {
        for (const [QZ, aZ] of ZZ) {
          var fZ;
          this.unboundKeyPresses.set(QZ, (null !== (fZ = this.unboundKeyPresses.get(QZ)) && void 0 !== fZ ? fZ : 0) + aZ)
        }
      }
      setPointerDevice(ZZ) {
        const fZ = ZZ !== this.pointerDevice;
        return this.pointerDevice = ZZ, fZ
      }
      toProperties() {
        var ZZ;
        let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return {
          ...{
            first_game: null !== (ZZ = this.gamesJoined[0]) && void 0 !== ZZ ? ZZ : "",
            games_joined: this.gamesJoined.join(","),
            games_joined_count: this.gamesJoined.length,
            quick_quit: this.isQuickQuit(fZ),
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
        let ZZ = 0,
          fZ = "",
          QZ = 0;
        for (const [aZ, sZ] of this.unboundKeyPresses) ZZ += sZ, (sZ > QZ || sZ === QZ && aZ < fZ) && (fZ = aZ, QZ = sZ);
        return {
          unbound_key_presses: ZZ,
          top_unbound_key: fZ
        }
      }
      pingTags() {
        return 0 === this.pingSamples ? null : {
          ping_avg_bucket: Af(this.pingSumMs / this.pingSamples),
          ping_max_bucket: Af(this.maxPingMs)
        }
      }
      isQuickQuit(ZZ) {
        var fZ;
        if (null === this.firstGame) return !1;
        const QZ = null !== (fZ = this.firstGame.leftAtMs) && void 0 !== fZ ? fZ : ZZ;
        return null !== QZ && QZ - this.firstGame.joinedAtMs < aZ.r
      }
    }
    var Sf = QZ(746),
      Lf = QZ(493),
      ef = QZ(167),
      Mf = QZ(1331),
      Xf = QZ(164),
      df = QZ(20),
      Ef = QZ(2637),
      tf = QZ(1762),
      Hf = QZ(23),
      Pf = QZ(1756),
      Uf = QZ(1614),
      kf = QZ(1959),
      Vf = QZ(3093),
      Df = QZ(2126),
      Yf = QZ(43375),
      Of = QZ(43368),
      Ff = QZ(1678);
    class Tf {
      constructor(ZZ, fZ, QZ) {
        this.replay = ZZ, this.quitContext = fZ, this.flows = QZ, this.errorThrottle = new nf({
          maxPerWindow: 3,
          windowMs: 6e4
        }), this.hitchThrottle = new nf({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.attachedToRender = !1
      }
      start() {
        window.addEventListener("error", (ZZ => {
            const fZ = ZZ.error;
            this.captureError("error", ZZ.message, ZZ.filename ? `${ZZ.filename}:${ZZ.lineno}:${ZZ.colno}` : null, fZ instanceof Error ? fZ.name : null, (0, Of.c)(ZZ))
          })), window.addEventListener("unhandledrejection", (ZZ => {
            const fZ = ZZ.reason;
            this.captureError("unhandled_rejection", fZ instanceof Error ? fZ.message : String(fZ), null, fZ instanceof Error ? fZ.name : null, (0, Of.c)(ZZ))
          })), Hf.l.subscribe("unrecoverableError", (ZZ => {
            this.captureError("unrecoverable", ZZ, null, null, !0)
          })),
          function(ZZ) {
            var fZ, QZ;
            if ("undefined" === typeof PerformanceObserver || null === (fZ = null === (QZ = PerformanceObserver.supportedEntryTypes) || void 0 === QZ ? void 0 : QZ.includes("long-animation-frame")) || void 0 === fZ || !fZ) return;
            let aZ = null;
            new PerformanceObserver((fZ => {
              for (const GZ of fZ.getEntries()) {
                var QZ, sZ;
                const fZ = GZ,
                  pZ = !(null !== aZ && fZ.startTime - aZ.endMs < 50) || fZ.duration >= 3 * (null !== (QZ = null === (sZ = aZ) || void 0 === sZ ? void 0 : sZ.durationMs) && void 0 !== QZ ? QZ : 0);
                aZ = {
                  endMs: fZ.startTime + fZ.duration,
                  durationMs: fZ.duration
                }, !document.hidden && fZ.duration >= 100 && pZ && ZZ({
                  frameMs: fZ.duration,
                  mainThreadMs: (0, Ff.k)(fZ)
                })
              }
            })).observe({
              type: "long-animation-frame"
            })
          }((ZZ => {
            this.onFrameHitch(ZZ)
          }))
      }
      attachToRender() {
        var ZZ;
        if (this.attachedToRender) return;
        const fZ = (0, Uf.ub)().gameRender();
        if (null === fZ) return;
        this.attachedToRender = !0, this.replay.setSessionProperties({
          ...Object.fromEntries([
            ["renderer", fZ.renderer]
          ]),
          ...Nf()
        });
        const QZ = null !== (ZZ = fZ.contextEvents) && void 0 !== ZZ ? ZZ : fZ.canvas;
        QZ.addEventListener("webglcontextlost", (() => {
          this.replay.setFlag("had_error"), this.replay.capture("webgl_context_lost")
        })), QZ.addEventListener("webglcontextrestored", (() => {
          this.replay.capture("webgl_context_restored")
        }))
      }
      captureError(ZZ, fZ, QZ, sZ, GZ) {
        const pZ = oZ(fZ).slice(0, 300);
        GZ && null !== this.flows.stay && this.quitContext.noteError(performance.now());
        const yZ = this.errorThrottle.allow(`${ZZ}:${pZ}`, Date.now());
        null !== yZ && (this.replay.captureClientError(ZZ, pZ, {
          source: QZ,
          error_name: sZ,
          suppressed_since_last: yZ
        }), this.replay.addReplayMarker(aZ.p.error, {
          kind: ZZ,
          message: pZ
        }))
      }
      onFrameHitch(ZZ) {
        let {
          frameMs: fZ,
          mainThreadMs: QZ
        } = ZZ;
        const aZ = this.flows.stay;
        if (null === aZ || null === aZ.playableAtMs || performance.now() - aZ.playableAtMs < 2e3) return;
        (0, Df.o)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(fZ));
        const sZ = this.hitchThrottle.allow("frame_hitch", Date.now());
        null !== sZ && this.replay.capture("frame_hitch", {
          Qr: Math.round(fZ),
          main_thread_ms: Math.round(QZ),
          game_name_with_variation: aZ.name,
          suppressed_since_last: sZ
        })
      }
    }
    var Rf = QZ(10155),
      mf = QZ(481),
      lf = QZ(1381);
    class xf {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.steps = ZZ, this.furthestIndex = -1, this.heldIndex = -1, this.gateIndex = void 0, this.gateIndex = null === fZ ? 1 / 0 : ZZ.indexOf(fZ)
      }
      reach(ZZ) {
        const fZ = this.steps.indexOf(ZZ);
        if (fZ > this.gateIndex && this.furthestIndex < this.gateIndex) return this.heldIndex = Math.max(this.heldIndex, fZ), null;
        const QZ = fZ === this.gateIndex ? Math.max(fZ, this.heldIndex) : fZ;
        return QZ <= this.furthestIndex ? null : (this.furthestIndex = QZ, QZ)
      }
      get furthest() {
        return -1 === this.furthestIndex ? null : this.steps[this.furthestIndex]
      }
      get furthestStepIndex() {
        return this.furthestIndex
      }
    }
    const wf = {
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
    class jf {
      constructor(ZZ) {
        this.threshold = ZZ, this.times = [], this.armed = !0, this.lastAtMs = -1 / 0
      }
      note(ZZ) {
        const {
          count: fZ,
          windowMs: QZ
        } = this.threshold;
        if (!this.armed && ZZ - this.lastAtMs >= QZ && (this.armed = !0), this.lastAtMs = ZZ, !this.armed) return !1;
        for (this.times.push(ZZ); this.times.length > 0 && ZZ - this.times[0] >= QZ;) this.times.shift();
        return !(this.times.length < fZ) && (this.times.length = 0, this.armed = !1, !0)
      }
    }
    class Bf {
      constructor(ZZ) {
        this.onSignal = ZZ, this.bursts = new Map, this.seen = [], this.signalCount = 0, this.idleCounted = !1;
        for (const [fZ, QZ] of Object.entries(wf)) this.bursts.set(fZ, new jf(QZ))
      }
      note(ZZ, fZ) {
        if (this.bursts.get(ZZ).note(fZ)) {
          const {
            count: fZ,
            windowMs: QZ
          } = wf[ZZ];
          this.signal(ZZ, fZ, QZ)
        }
      }
      checkIdle(ZZ) {
        let {
          nowMs: fZ,
          lastInputAtMs: QZ,
          pointerLocked: aZ,
          playable: sZ,
          visible: GZ
        } = ZZ;
        fZ - (null !== QZ && void 0 !== QZ ? QZ : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && aZ && sZ && GZ && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
      }
      tags() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const fZ = ZZ && !this.seen.includes("rage_quit") ? [...this.seen, "rage_quit"] : this.seen;
        return {
          frustration_score: this.signalCount + (ZZ ? 1 : 0),
          frustration_signals: fZ.join(",")
        }
      }
      signal(ZZ, fZ, QZ) {
        this.signalCount++, this.seen.includes(ZZ) || this.seen.push(ZZ), this.onSignal(ZZ, fZ, QZ)
      }
    }
    const ZQ = Rf.l.indexOf("first_input"),
      fQ = Rf.l.indexOf("first_move"),
      QQ = {
        keyboardMouse: "keyboard",
        touch: "touch",
        gamepad: "pad"
      };
    class aQ {
      constructor(ZZ, fZ, QZ) {
        this.replay = ZZ, this.quitContext = fZ, this.deps = QZ, this.ladder = new xf(Rf.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new nf({
          maxPerWindow: 5,
          windowMs: 6e4
        }), this.activations = new Set, this.currentStay = null, this.moveSubscriptions = [], this.everPlayable = !1, this.everPointerLocked = !1, this.pointerUnlockedAtMs = -1 / 0, this.menuStack = [], this.lastGameName = null, this.stepMarkers = void 0, this.stepMarkers = new pZ(ZZ), this.frustration = new Bf(((ZZ, fZ, QZ) => {
          this.onFrustration(ZZ, fZ, QZ)
        })), fZ.setFlowProperties((ZZ => this.quitProperties(ZZ)))
      }
      get stay() {
        return this.currentStay
      }
      start() {
        var ZZ;
        this.reachStep("page_loaded"), Hf.l.subscribe("sessionReplayStayOpened", (ZZ => {
          this.resendStay(ZZ)
        })), Hf.l.subscribe("pointerLockUpdate", (ZZ => {
          this.pointerLockChanged(ZZ)
        })), Hf.l.subscribe("localBlockMined", (() => {
          this.blockBroken()
        })), Hf.l.subscribe("blockChangeRefused", (() => {
          this.noteFrustration("block_change_refused")
        })), Hf.l.subscribe("controlsTutorialShown", (ZZ => {
          this.controlsTutorialShown(ZZ)
        })), Hf.l.subscribe("showShopTouchTutorial", (() => {
          this.controlsTutorialShown("shop")
        })), Hf.l.subscribe("appManagerUpdated|menuStack", (ZZ => {
          this.menuStackChanged(ZZ)
        })), document.addEventListener("pointerlockerror", (() => {
          this.pointerLockFailed()
        })), null === (ZZ = (0, Yf.e)()) || void 0 === ZZ || ZZ.onUnboundKey((() => {
          this.unboundKeyPressed()
        }))
      }
      gameLoading() {
        this.reachStep("game_loading")
      }
      gameJoined(ZZ, fZ, QZ) {
        const aZ = QZ && fZ === this.lastGameName;
        this.lastGameName = fZ, this.stopWatchingMoves();
        const sZ = {
          name: fZ,
          joinedAtMs: Date.now(),
          playableAtMs: null,
          visiblePlayedMs: 0,
          deaths: 0,
          ladder: new xf(Rf.l, "first_move"),
          unboundKeyPresses: 0
        };
        return this.currentStay = sZ, this.reachStayStep("joined"), ZZ >= 2 && !aZ && this.reachStep("second_game"), sZ
      }
      gamePlayable() {
        const ZZ = this.currentStay;
        null !== ZZ && (ZZ.playableAtMs = this.deps.now(), this.everPlayable = !0, this.reachStep("game_playable"), this.reachStayStep("game_playable"), this.deps.isPointerLocked() && this.pointerLocked(), this.watchMoves())
      }
      input() {
        const ZZ = this.currentStay;
        null === ZZ || null === ZZ.playableAtMs || ZZ.ladder.furthestStepIndex >= ZQ || (this.reachStep("first_input"), this.reachStayStep("first_input"))
      }
      played60s() {
        this.reachStep("played_60s"), this.reachStayStep("played_60s")
      }
      gameLeft() {
        this.stopWatchingMoves(), this.currentStay = null
      }
      oC() {
        var ZZ, fZ, QZ;
        this.stepMarkers.send(), this.frustration.checkIdle({
          nowMs: this.deps.now(),
          lastInputAtMs: Math.max(null !== (ZZ = this.quitContext.getLastInputAtMs()) && void 0 !== ZZ ? ZZ : 0, null !== (fZ = null === (QZ = this.currentStay) || void 0 === QZ ? void 0 : QZ.playableAtMs) && void 0 !== fZ ? fZ : 0),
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
          input: QQ[this.deps.getInputDevice()]
        }), this.reachStep("first_move"), this.reachStayStep("first_move")
      }
      blockBroken() {
        this.isPlayable() && (this.activate("first_block_broken"), this.reachStep("first_block"), this.reachStayStep("first_block"))
      }
      menuStackChanged(ZZ) {
        const fZ = this.menuStack;
        this.menuStack = ZZ;
        const QZ = (0, lf.L)(ZZ);
        if (null === QZ || fZ.includes(QZ)) return;
        if ("dialog" === QZ.kind) return void this.menuOpened(QZ.menu, "inventory" === QZ.menu ? "first_inventory_open" : null);
        const aZ = "pause" === QZ.kind || QZ.page === mf.s.SETTINGS;
        this.menuOpened("pause" === QZ.kind ? "pause" : QZ.page, aZ ? "first_settings_open" : null), aZ && !(0, lf.h)(fZ) && null !== this.currentStay && this.noteFrustration("menu_toggling")
      }
      pointerLockChanged(ZZ) {
        ZZ ? this.pointerLocked() : this.pointerUnlockedAtMs = this.deps.now()
      }
      controlsTutorialShown(ZZ) {
        const fZ = `controls_tutorial_${ZZ}`;
        this.activations.has(fZ) || (this.activations.add(fZ), this.replay.capture("controls_tutorial_shown", {
          tutorial: ZZ,
          ...this.timing()
        }))
      }
      unboundKeyPressed() {
        this.noteFrustration("unbound_key_burst");
        const ZZ = this.currentStay;
        null !== ZZ && ZZ.unboundKeyPresses < Rf.p && (ZZ.unboundKeyPresses++, this.deps.publishStayProgress({
          unboundKeyPresses: ZZ.unboundKeyPresses
        }))
      }
      noteFrustration(ZZ) {
        this.frustration.note(ZZ, this.deps.now())
      }
      quitProperties(ZZ) {
        return {
          ...this.ladderTags(),
          ...this.frustration.tags(ZZ),
          never_pointer_locked: this.everPlayable && !this.everPointerLocked && !this.deps.isTouchScreen() && "gamepad" !== this.deps.getInputDevice()
        }
      }
      isPlayable() {
        return null !== this.currentStay && null !== this.currentStay.playableAtMs
      }
      ladderTags() {
        var ZZ;
        return {
          furthest_step: null !== (ZZ = this.ladder.furthest) && void 0 !== ZZ ? ZZ : "",
          furthest_step_index: this.ladder.furthestStepIndex
        }
      }
      reachStep(ZZ) {
        null !== this.ladder.reach(ZZ) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(aZ.p.step, {
          step: Rf.e.indexOf(ZZ)
        }))
      }
      resendStay(ZZ) {
        const fZ = this.currentStay;
        var QZ;
        null !== fZ && fZ.name === ZZ && this.deps.publishStayProgress({
          furthestStep: null !== (QZ = fZ.ladder.furthest) && void 0 !== QZ ? QZ : void 0,
          unboundKeyPresses: fZ.unboundKeyPresses
        })
      }
      reachStayStep(ZZ) {
        var fZ;
        const QZ = null === (fZ = this.currentStay) || void 0 === fZ ? void 0 : fZ.ladder;
        void 0 !== QZ && null !== QZ.reach(ZZ) && this.deps.publishStayProgress({
          furthestStep: QZ.furthest
        })
      }
      menuOpened(ZZ, fZ) {
        this.replay.capture("menu_opened", {
          menu: ZZ
        }), null !== fZ && this.activate(fZ)
      }
      activate(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.activations.has(ZZ) || (this.activations.add(ZZ), this.replay.capture(ZZ, {
          ...fZ,
          ...this.timing()
        }))
      }
      timing() {
        var ZZ, fZ;
        const QZ = this.deps.now(),
          aZ = null !== (ZZ = null === (fZ = this.currentStay) || void 0 === fZ ? void 0 : fZ.playableAtMs) && void 0 !== ZZ ? ZZ : null;
        return {
          ms_since_page_load: Math.round(QZ),
          ms_since_playable: null === aZ ? null : Math.round(QZ - aZ)
        }
      }
      onFrustration(ZZ, fZ, QZ) {
        this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(aZ.p.frustration, {
          signal: Rf.i.indexOf(ZZ)
        });
        const sZ = this.frustrationThrottle.allow(ZZ, Date.now());
        null !== sZ && this.replay.capture("frustration_signal", {
          signal: ZZ,
          count: fZ,
          window_ms: QZ,
          suppressed_since_last: sZ
        })
      }
      watchMoves() {
        var ZZ, fZ;
        if (0 === this.moveSubscriptions.length && (null !== (ZZ = null === (fZ = this.currentStay) || void 0 === fZ ? void 0 : fZ.ladder.furthestStepIndex) && void 0 !== ZZ ? ZZ : 1 / 0) < fQ) {
          const ZZ = () => {
            this.moved()
          };
          this.moveSubscriptions = [Hf.l.subscribe("usedKeyboard", ZZ), Hf.l.subscribe("stickMoved", ZZ)]
        }
      }
      stopWatchingMoves() {
        for (const ZZ of this.moveSubscriptions) Hf.l.unsubscribe(ZZ);
        this.moveSubscriptions = []
      }
    }
    const sQ = ["quit_after_hitch", "quit_after_death", "quit_during_load", "quit_in_menu", "quit_idle", "quit_after_ad"],
      GQ = ["quit_during_load", "quit_after_ad", "quit_after_death", "quit_after_hitch", "quit_idle", "quit_in_menu"];

    function pQ(ZZ) {
      var fZ;
      return null !== (fZ = GQ.find((fZ => ZZ.includes(fZ)))) && void 0 !== fZ ? fZ : "none"
    }

    function yQ(ZZ, fZ, QZ) {
      return null !== ZZ && fZ - ZZ < QZ
    }
    class rQ {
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
      setFlowProperties(ZZ) {
        this.flowProperties = ZZ
      }
      noteInput(ZZ) {
        this.history.lastInputAtMs = ZZ
      }
      noteHitch(ZZ) {
        this.history.lastHitchAtMs = ZZ
      }
      noteDeath(ZZ) {
        this.history.lastDeathAtMs = ZZ
      }
      noteError(ZZ) {
        this.history.lastErrorAtMs = ZZ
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
      noteAdFinished(ZZ) {
        this.history.adPlaying = !1, this.history.lastAdFinishedAtMs = ZZ
      }
      noteLoadStep(ZZ) {
        this.lastLoadStep = ZZ
      }
      getLastLoadStep() {
        return this.lastLoadStep
      }
      quit(ZZ) {
        const fZ = function(ZZ, fZ) {
            var QZ, aZ;
            const sZ = [];
            return yQ(fZ.lastHitchAtMs, ZZ.nowMs, 15e3) && sZ.push("quit_after_hitch"), yQ(fZ.lastDeathAtMs, ZZ.nowMs, 15e3) && sZ.push("quit_after_death"), ZZ.loading ? sZ.push("quit_during_load") : "page" !== ZZ.quitFrom || ZZ.inGame && !ZZ.menuOpen || sZ.push("quit_in_menu"), yQ(null !== (QZ = fZ.lastInputAtMs) && void 0 !== QZ ? QZ : 0, ZZ.nowMs, 6e4) || sZ.push("quit_idle"), (!0 === fZ.adPlaying || yQ(null !== (aZ = fZ.lastAdFinishedAtMs) && void 0 !== aZ ? aZ : null, ZZ.nowMs, 3e4)) && sZ.push("quit_after_ad"), sZ
          }(ZZ, this.history),
          QZ = function(ZZ, fZ) {
            var QZ;
            return yQ(fZ.lastDeathAtMs, ZZ, 1e4) || yQ(null !== (QZ = fZ.lastErrorAtMs) && void 0 !== QZ ? QZ : null, ZZ, 1e4)
          }(ZZ.nowMs, this.history),
          aZ = {
            quit_from: ZZ.quitFrom,
            in_game: ZZ.inGame,
            quit_reasons: fZ.join(","),
            quit_reason: pQ(fZ),
            rage_quit: QZ,
            ...this.flowProperties(QZ)
          };
        var sZ;
        fZ.includes("quit_during_load") && (aZ.last_load_step = null !== (sZ = this.lastLoadStep) && void 0 !== sZ ? sZ : "none");
        null !== ZZ.gameName && (aZ.game_name_with_variation = ZZ.gameName, aZ.game_name = (0, ef.Lb)(ZZ.gameName));
        for (const GZ of sQ) aZ[GZ] = fZ.includes(GZ);
        return {
          reasons: fZ,
          properties: aZ
        }
      }
    }
    class NQ {
      constructor(ZZ) {
        this.deps = ZZ, this.quitContext = new rQ, this.loading = !1, this.inGame = !1, this.switching = !1, this.nextLeaveIsNotAQuit = !1, this.pendingQuit = null, this.exited = !1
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
      joinFailed(ZZ) {
        this.loading = !1, this.nextLeaveIsNotAQuit = this.inGame, this.deps.capture("join_failed", ZZ)
      }
      disconnected() {
        this.nextLeaveIsNotAQuit = !0
      }
      kickedForAfk(ZZ) {
        this.nextLeaveIsNotAQuit = !0, this.deps.capture("kicked_afk", {
          game_name_with_variation: ZZ
        })
      }
      gameLeft(ZZ) {
        const fZ = this.nextLeaveIsNotAQuit || this.deps.isJoinAbandoned(),
          QZ = this.switching,
          aZ = this.loading;
        if (this.nextLeaveIsNotAQuit = !1, this.switching = !1, this.inGame = !1, null === ZZ) return;
        if (QZ || (this.loading = !1), fZ) return void this.quitContext.forgetGame();
        const sZ = this.quitContext.quit({
          quitFrom: "game",
          gameName: ZZ,
          nowMs: this.deps.now(),
          inGame: !0,
          loading: aZ,
          menuOpen: !1
        });
        this.quitContext.forgetGame(), QZ ? this.captureSwitch(sZ) : this.startPendingQuit(sZ)
      }
      gameReplayOpened(ZZ) {
        this.nextLeaveIsNotAQuit = !0, this.gameLeft(ZZ), this.deps.capture("game_replay_opened", {
          from_game_name_with_variation: ZZ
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
      pageHidden(ZZ) {
        if (this.exited) return;
        this.exited = !0;
        const fZ = this.pendingQuit;
        null !== fZ && (clearTimeout(fZ.timer), this.pendingQuit = null, this.deps.onGameQuit(fZ.quit), this.deps.captureOnExit("quit_context", fZ.quit.properties, fZ.atEpochMs));
        const QZ = {
            quitFrom: "page",
            gameName: null,
            nowMs: this.deps.now(),
            inGame: this.inGame,
            loading: this.loading,
            menuOpen: this.deps.isMenuOpen()
          },
          aZ = this.quitContext.quit(QZ);
        this.inGame && this.deps.onGameQuit(aZ), this.deps.captureOnExit("quit_context", {
          ...ZZ,
          ...aZ.properties
        })
      }
      pageRestored() {
        this.exited = !1, this.deps.capture("page_restored", {})
      }
      startPendingQuit(ZZ) {
        this.resolvePendingQuitAsSwitch();
        const fZ = {
          quit: ZZ,
          atEpochMs: Date.now(),
          timer: setTimeout((() => {
            this.pendingQuit === fZ && (this.pendingQuit = null, this.deps.onGameQuit(ZZ), this.deps.capture("quit_context", ZZ.properties, fZ.atEpochMs))
          }), 1e4)
        };
        this.pendingQuit = fZ
      }
      resolvePendingQuitAsSwitch() {
        const ZZ = this.pendingQuit;
        null !== ZZ && (clearTimeout(ZZ.timer), this.pendingQuit = null, "string" === typeof ZZ.quit.properties.game_name_with_variation && this.captureSwitch(ZZ.quit))
      }
      captureSwitch(ZZ) {
        this.deps.capture("game_switched", {
          from_game_name_with_variation: ZZ.properties.game_name_with_variation,
          from_game_name: ZZ.properties.game_name,
          after_death: ZZ.reasons.includes("quit_after_death"),
          after_hitch: ZZ.reasons.includes("quit_after_hitch")
        })
      }
    }
    var gQ = QZ(10163);
    class IQ {
      constructor(ZZ) {
        this.replay = ZZ, this.pointerLockThrottle = new nf({
          maxPerWindow: 10,
          windowMs: 6e4
        }), this.counts = new Map, this.game = null, this.timer = null
      }
      start(ZZ) {
        ZZ.onUnboundKey((ZZ => {
          this.onUnboundKey(ZZ)
        })), ZZ.onPointerLock((ZZ => {
          const fZ = this.pointerLockThrottle.allow("pointer_lock_changed", Date.now());
          null !== fZ && this.replay.capture("pointer_lock_changed", {
            locked: ZZ,
            in_game: "inGame" === df.e.get("gameState"),
            menu_open: (0, Df.o)(),
            suppressed_since_last: fZ
          })
        })), Hf.l.subscribe("leaveGame", (() => {
          this.flush(!1)
        })), document.addEventListener("visibilitychange", (() => {
          document.hidden && this.flush(!0)
        }))
      }
      onUnboundKey(ZZ) {
        var fZ, QZ;
        const aZ = (0, Pf.e)().gameNameWithVariation;
        aZ !== this.game && (this.flush(!1), this.game = aZ);
        const sZ = null !== (fZ = (0, gQ.h)(ZZ)) && void 0 !== fZ ? fZ : ZZ;
        this.counts.set(sZ, (null !== (QZ = this.counts.get(sZ)) && void 0 !== QZ ? QZ : 0) + 1), this.timer ??= setTimeout((() => {
          this.flush(!1)
        }), 1e4 - Date.now() % 1e4)
      }
      flush(ZZ) {
        if (null !== this.timer && (clearTimeout(this.timer), this.timer = null), 0 === this.counts.size) return;
        const fZ = (QZ = this.counts, [...QZ].sort(((ZZ, fZ) => fZ[1] - ZZ[1] || (ZZ[0] < fZ[0] ? -1 : 1))));
        var QZ;
        let aZ = 0;
        for (const [, GZ] of fZ) aZ += GZ;
        const sZ = {
          key_counts: Object.fromEntries(fZ),
          keys: fZ.map((ZZ => {
            let [fZ] = ZZ;
            return fZ
          })).join(","),
          top_key: fZ[0][0],
          presses: aZ,
          game_name: null === this.game ? null : (0, ef.Lb)(this.game),
          game_name_with_variation: this.game
        };
        this.replay.addUnboundKeyPresses(this.counts), this.counts.clear(), ZZ ? this.replay.captureOnExit("unbound_keys", sZ) : this.replay.capture("unbound_keys", sZ)
      }
    }
    var CQ = QZ(459);

    function KQ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = CQ.n[ZZ]) || void 0 === QZ ? void 0 : QZ.toLowerCase()) && void 0 !== fZ ? fZ : String(ZZ)
    }
    class vQ {
      constructor(ZZ, fZ) {
        this.replay = ZZ, this.quitContext = fZ, this.startedAtMs = null, this.steps = new Map, this.firstGamePlayable = !1
      }
      started() {
        this.startedAtMs = Date.now()
      }
      stepCompleted(ZZ) {
        if (this.steps.has(ZZ)) return;
        const fZ = performance.now();
        this.steps.set(ZZ, fZ);
        const QZ = KQ(ZZ);
        this.quitContext.noteLoadStep(QZ), this.firstGamePlayable || this.replay.capture("game_load_step", {
          load_step: QZ,
          step_number: ZZ,
          ms_since_page_load: Math.round(fZ),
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
        let ZZ = null,
          fZ = null;
        for (const [aZ, sZ] of [...this.steps].sort(((ZZ, fZ) => ZZ[1] - fZ[1]))) null !== fZ && (null === ZZ || sZ - fZ > ZZ.ms) && (ZZ = {
          step: aZ,
          ms: sZ - fZ
        }), fZ = sZ;
        const QZ = null === this.startedAtMs ? null : Date.now() - this.startedAtMs;
        return this.firstGamePlayable = !0, this.ended(), {
          load_ms: QZ,
          slowest_load_step: null === ZZ ? null : KQ(ZZ.step),
          slowest_load_step_ms: null === ZZ ? null : Math.round(ZZ.ms)
        }
      }
      resetSteps() {
        this.steps.clear(), this.quitContext.noteLoadStep(null)
      }
    }
    var uQ = QZ(774);
    class qQ {
      constructor() {
        this.events = 0, this.lineEvents = 0, this.diagonals = 0, this.sawPinchGesture = !1, this.pixelEvents = 0, this.mouseLikeEvents = 0, this.previousDelta = 0, this.notch = 0
      }
      addWheel(ZZ) {
        if (this.events++, 0 !== ZZ.deltaMode) this.lineEvents++;
        else {
          const {
            deltaX: fZ,
            deltaY: QZ
          } = ZZ;
          0 === fZ || 0 === QZ || ZZ.shiftKey || this.diagonals++, 0 !== QZ && this.addPixelStep(Math.abs(QZ))
        }
        return this.decide()
      }
      addPinchGesture() {
        return this.sawPinchGesture = !0, this.decide()
      }
      addPixelStep(ZZ) {
        this.pixelEvents++, 0 === this.notch && ZZ >= 10 && (this.notch = ZZ), (ZZ >= 2 && ZZ === this.previousDelta || this.isWholeNotches(ZZ)) && this.mouseLikeEvents++, this.previousDelta = ZZ
      }
      isWholeNotches(ZZ) {
        if (0 === this.notch || ZZ < 10) return !1;
        const fZ = ZZ > this.notch ? ZZ / this.notch : this.notch / ZZ;
        return Math.abs(fZ - Math.round(fZ)) < .02
      }
      decide() {
        const ZZ = this.pixelEvents >= 20,
          fZ = this.sawPinchGesture || this.diagonals > 0,
          QZ = this.sawPinchGesture || this.diagonals >= 3 || ZZ && this.mouseLikeEvents <= .3 * this.pixelEvents,
          aZ = this.lineEvents >= 3 || ZZ && this.mouseLikeEvents >= .8 * this.pixelEvents;
        return QZ && this.lineEvents > 0 || aZ && fZ ? "unknown" : QZ ? "touchpad" : aZ ? "wheel_mouse" : this.events >= 300 ? "unknown" : null
      }
    }
    class zQ {
      constructor(ZZ) {
        this.replay = ZZ, this.classifier = new qQ, this.listening = new AbortController
      }
      start() {
        const ZZ = (0, uQ.c)();
        if ("touchOnly" === ZZ) return;
        const fZ = {
          passive: !0,
          signal: this.listening.signal
        };
        window.addEventListener("wheel", (ZZ => {
          this.settle(this.classifier.addWheel(ZZ))
        }), fZ), "mouseOnly" === ZZ && window.addEventListener("gesturestart", (() => {
          this.settle(this.classifier.addPinchGesture())
        }), fZ)
      }
      settle(ZZ) {
        null !== ZZ && (this.listening.abort(), this.replay.setPointerDevice(ZZ))
      }
    }
    const hQ = ["keydown", "pointerdown", "touchstart"];

    function oQ() {
      return performance.getEntriesByType("navigation")[0]
    }
    class nQ {
      constructor(ZZ) {
        this.replay = ZZ, this.firstInGameInputSent = !1
      }
      startFirstInputWatch() {
        setTimeout((() => {
          ! function(ZZ) {
            var fZ;
            let QZ = !1;
            const aZ = (fZ, aZ, sZ) => {
              QZ || (QZ = !0, ZZ(fZ, aZ, sZ))
            };
            if ("undefined" !== typeof PerformanceObserver && null !== (fZ = PerformanceObserver.supportedEntryTypes) && void 0 !== fZ && fZ.includes("first-input")) {
              const ZZ = new PerformanceObserver((fZ => {
                const [QZ] = fZ.getEntries();
                ZZ.disconnect(), aZ(QZ.name, QZ.startTime, !0)
              }));
              return void ZZ.observe({
                type: "first-input",
                buffered: !0
              })
            }
            const sZ = new AbortController,
              GZ = ZZ => {
                sZ.abort(), aZ(ZZ.type, ZZ.timeStamp, !1)
              };
            for (const pZ of hQ) window.addEventListener(pZ, GZ, {
              capture: !0,
              passive: !0,
              signal: sZ.signal
            })
          }(((ZZ, fZ, QZ) => {
            this.replay.capture("first_input", Object.fromEntries([
              ["input_type", ZZ],
              ["ms_since_page_load", Math.round(fZ)],
              ["buffered", QZ]
            ]))
          }))
        }), 100)
      }
      onFirstInGameInput(ZZ, fZ) {
        this.firstInGameInputSent = !0, this.replay.capture("first_ingame_input", Object.fromEntries([
          ["input_type", ZZ],
          ["ms_since_playable", Math.round(performance.now() - fZ)],
          ["ms_since_page_load", Math.round(performance.now())]
        ]))
      }
      capturePageLoadTiming() {
        const ZZ = oQ(),
          fZ = performance.getEntriesByName("first-contentful-paint")[0];
        this.replay.capture("page_load_timing", {
          ttfb_ms: ZZ ? Math.round(ZZ.responseStart) : null,
          first_contentful_paint_ms: fZ ? Math.round(fZ.startTime) : null,
          dom_content_loaded_ms: null !== ZZ && void 0 !== ZZ && ZZ.domContentLoadedEventEnd ? Math.round(ZZ.domContentLoadedEventEnd) : null,
          transfer_kb: ZZ ? Math.round(ZZ.transferSize / 1024) : null,
          recording_started_ms: Math.round(performance.now())
        });
        const QZ = () => {
          var ZZ, fZ;
          this.replay.capture("page_load_finished", {
            load_ms: Math.round(null !== (ZZ = null === (fZ = oQ()) || void 0 === fZ ? void 0 : fZ.loadEventStart) && void 0 !== ZZ ? ZZ : performance.now())
          })
        };
        "complete" === document.readyState ? QZ() : window.addEventListener("load", QZ, {
          once: !0
        })
      }
    }
    class JQ {
      constructor(ZZ, fZ) {
        this.replay = ZZ, this.quitContext = fZ, this.settings = df.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
      }
      start() {
        Hf.l.subscribe("purchaseStarted", (ZZ => {
          let {
            product: fZ
          } = ZZ;
          this.replay.setFlag("purchase_intent"), this.replay.capture("purchase_started", {
            product: fZ
          })
        })), Hf.l.subscribe("purchaseEnded", (ZZ => {
          let {
            outcome: fZ
          } = ZZ;
          this.replay.capture("purchase_ended", {
            outcome: fZ
          })
        })), Hf.l.subscribe("adRequested", (ZZ => {
          let {
            adKind: fZ,
            provider: QZ
          } = ZZ;
          this.adRequest = {
            adKind: fZ,
            provider: QZ,
            atMs: performance.now()
          }
        })), Hf.l.subscribe("appManagerUpdated|soundOnFromAd", (ZZ => {
          ZZ && null !== this.playingAd ? this.onAdFinished() : ZZ || null !== this.playingAd || this.onAdStarted()
        })), Hf.l.subscribe("appManagerUpdated|clientEscMenuOptions", (ZZ => {
          df.e.isApplyingDefaults ? this.settings = ZZ : this.onSettingsChanged(ZZ)
        }))
      }
      onAdStarted() {
        var ZZ, fZ;
        const QZ = performance.now(),
          aZ = null !== this.adRequest && QZ - this.adRequest.atMs < 6e4 ? this.adRequest : null;
        this.adRequest = null, this.playingAd = {
          ad_kind: null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.adKind) && void 0 !== ZZ ? ZZ : "unknown",
          provider: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.provider) && void 0 !== fZ ? fZ : null,
          startedAtMs: QZ
        }, this.replay.setFlag("ad_shown"), this.quitContext.noteAdStarted(), this.replay.capture("ad_started", this.adProperties(this.playingAd, QZ))
      }
      onAdFinished() {
        const ZZ = performance.now(),
          fZ = this.playingAd;
        this.playingAd = null, this.quitContext.noteAdFinished(ZZ), this.replay.capture("ad_finished", {
          ...this.adProperties(fZ, ZZ),
          ad_ms: Math.round(ZZ - fZ.startedAtMs)
        })
      }
      adProperties(ZZ, fZ) {
        return {
          ad_kind: ZZ.ad_kind,
          provider: ZZ.provider,
          minutes_since_page_load: Math.floor(fZ / 6e4),
          in_game: "inGame" === df.e.get("gameState")
        }
      }
      onSettingsChanged(ZZ) {
        Object.assign(this.pendingSettings, function(ZZ, fZ) {
          const QZ = {};
          for (const aZ of Object.keys(fZ)) ZZ[aZ] !== fZ[aZ] && (QZ[aZ] = fZ[aZ]);
          return QZ
        }(this.settings, ZZ)), this.settings = ZZ, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
          this.settingsTimer = null, Object.keys(this.pendingSettings).length > 0 && (this.replay.capture("settings_changed", {
            changed_settings: Object.keys(this.pendingSettings),
            values: this.pendingSettings
          }), this.pendingSettings = {})
        }), 2e3)
      }
    }

    function cQ(ZZ) {
      switch ((0, Sf.r)(ZZ)) {
        case Lf.d.DISCORD_GUILD:
          return "discord_guild";
        case Lf.d.DISCORD_DM:
          return "discord_dm";
        default:
          return (0, Sf.F)(ZZ) ? "public" : "private"
      }
    }
    class bQ {
      constructor(ZZ) {
        this.replay = ZZ, this.framesThisTick = 0, this.lastTickMs = performance.now(), this.ticks = 0, this.gamesJoined = 0, this.pageEvents = void 0, this.flows = void 0, this.health = void 0, this.leaves = void 0, this.joinLoad = void 0, this.unsubscribeDeaths = () => {}, this.inputSinceActiveMarker = !1, this.firstMinutePlayedSent = !1, this.pageEvents = new nQ(ZZ), this.leaves = new NQ({
          capture: (fZ, QZ, aZ) => {
            void 0 === aZ ? ZZ.capture(fZ, QZ) : ZZ.captureAt(fZ, QZ, aZ)
          },
          captureOnExit: (fZ, QZ, aZ) => {
            ZZ.captureOnExit(fZ, QZ, aZ)
          },
          onGameQuit: ZZ => {
            let {
              reasons: fZ,
              properties: QZ
            } = ZZ;
            const aZ = QZ.game_name_with_variation;
            Hf.l.jI("sessionReplayGameQuit", {
              reasons: fZ,
              gameName: "string" === typeof aZ ? aZ : null
            })
          },
          isMenuOpen: Df.o,
          isJoinAbandoned: Vf.h,
          now: () => performance.now()
        }), this.joinLoad = new vQ(ZZ, this.leaves.quitContext), this.flows = function(ZZ, fZ) {
          return new aQ(ZZ, fZ, {
            now: () => performance.now(),
            isTouchScreen: () => df.e.get("isTouchScreen"),
            getInputDevice: () => df.e.get("activeInputDevice"),
            isPointerLocked: () => null !== document.pointerLockElement,
            isPageVisible: () => !document.hidden,
            publishStayProgress: ZZ => {
              Hf.l.jI("sessionReplayStayProgress", ZZ)
            }
          })
        }(ZZ, this.leaves.quitContext), this.health = new Tf(ZZ, this.leaves.quitContext, this.flows)
      }
      start() {
        const ZZ = (0, Yf.e)(),
          fZ = new IQ(this.replay);
        null !== ZZ && fZ.start(ZZ), this.pageEvents.capturePageLoadTiming(), this.flows.start();
        const QZ = df.e.get("gameState");
        "inGame" === QZ ? this.joinConnectedGame() : "loadingScreen" !== QZ && "findingLobby" !== QZ || this.leaves.joinStarted(), this.subscribeToGameFlow(), new JQ(this.replay, this.leaves.quitContext).start(), new zQ(this.replay).start(), this.health.start(), this.trackInput(), this.pageEvents.startFirstInputWatch(), (0, Uf.fb)((() => {
          this.framesThisTick++
        })), setInterval((() => {
          this.zW()
        }), 1e3), window.addEventListener("pagehide", (() => {
          fZ.flush(!0), this.leaves.pageHidden(this.replay.finalTags())
        })), window.addEventListener("pageshow", (ZZ => {
          ZZ.persisted && this.leaves.pageRestored()
        }))
      }
      trackInput() {
        const ZZ = ZZ => {
          var fZ, QZ;
          this.inputSinceActiveMarker = !0, this.leaves.quitContext.noteInput(ZZ.timeStamp), this.flows.input();
          const aZ = null !== (fZ = null === (QZ = this.flows.stay) || void 0 === QZ ? void 0 : QZ.playableAtMs) && void 0 !== fZ ? fZ : null;
          this.pageEvents.firstInGameInputSent || null === aZ || this.pageEvents.onFirstInGameInput(ZZ.type, aZ)
        };
        for (const fZ of ["keydown", "pointerdown", "pointermove", "wheel"]) window.addEventListener(fZ, ZZ, {
          capture: !0,
          passive: !0
        })
      }
      subscribeToGameFlow() {
        Hf.l.subscribe("joinedGame", (ZZ => {
          let {
            gameNameWithVariation: fZ,
            lobbyName: QZ
          } = ZZ;
          (0, Vf.h)() || this.onJoinedGame(fZ, QZ)
        })), Hf.l.subscribe("leaveGame", (() => {
          var ZZ, fZ;
          const QZ = null !== (ZZ = null === (fZ = this.flows.stay) || void 0 === fZ ? void 0 : fZ.name) && void 0 !== ZZ ? ZZ : null;
          this.onLeftGame(), this.leaves.gameLeft(QZ)
        })), Hf.l.subscribe("replayViewer|replayLoaded", (() => {
          const ZZ = this.flows.stay;
          null !== ZZ && (this.onLeftGame(), this.leaves.gameReplayOpened(ZZ.name))
        })), Hf.l.subscribe("matchmakeAndPlayStepCompleted", (ZZ => {
          let {
            step: fZ
          } = ZZ;
          this.joinLoad.stepCompleted(fZ)
        })), Hf.l.subscribe("leftPlayPage", (() => {
          this.leaves.playPageLeft(), this.joinLoad.ended()
        })), Hf.l.subscribe("joinFailed", (ZZ => {
          let {
            step: fZ,
            severity: QZ
          } = ZZ;
          this.leaves.joinFailed({
            step: fZ,
            severity: QZ,
            game_name_with_variation: (0, Pf.e)().requestedGameNameWithVariation,
            last_load_step: this.leaves.quitContext.getLastLoadStep()
          }), this.joinLoad.ended()
        })), Hf.l.subscribe("kickedForAfk", (() => {
          var ZZ, fZ;
          this.leaves.kickedForAfk(null !== (ZZ = null === (fZ = this.flows.stay) || void 0 === fZ ? void 0 : fZ.name) && void 0 !== ZZ ? ZZ : null)
        })), Hf.l.subscribe("unwantedLeftGame", (ZZ => {
          this.leaves.disconnected(), this.replay.setFlag("disconnected"), this.replay.capture("disconnected", {
            reason: ZZ.reason,
            can_reconnect: ZZ.canReconnect,
            automatically_reconnect: ZZ.automaticallyReconnect,
            requires_refresh: ZZ.requiresRefresh
          })
        })), Hf.l.subscribe("appManagerUpdated|gameState", (ZZ => {
          "loadingScreen" === ZZ ? this.leaves.joinStarted() : "findingLobby" === ZZ ? (this.leaves.joinStarted(), this.joinLoad.started(), this.replay.capture("game_loading_started", {
            entry_source: df.e.get("gameEntrySource")
          }), this.flows.gameLoading()) : "inGame" === ZZ ? this.onPlayable() : "landingPage" === ZZ && (this.replay.capture("homepage_viewed"), this.replay.capture("$screen", {
            $screen_name: "homepage"
          }))
        })), Hf.l.subscribe("appManagerUpdated|gameEntrySource", (ZZ => {
          "autoReconnect" !== ZZ && "manualReconnect" !== ZZ || this.replay.capture("reconnect_attempted", {
            automatic: "autoReconnect" === ZZ
          })
        })), Hf.l.subscribe("sessionReplayPlayerKill", (ZZ => {
          let {
            killstreak: fZ
          } = ZZ;
          this.replay.capture("player_kill", {
            killstreak: fZ
          })
        }))
      }
      onPlayable() {
        (0, Vf.h)() || (0, Pf.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
          ms_since_page_load: Math.round(performance.now()),
          ...this.joinLoad.playable()
        }), this.leaves.gamePlayable(), this.flows.gamePlayable())
      }
      joinConnectedGame() {
        if ((0, Pf.f)()) return;
        const {
          gameNameWithVariation: ZZ,
          lobbyName: fZ
        } = (0, Pf.e)();
        null !== ZZ && null !== fZ ? this.onJoinedGame(ZZ, fZ) : console.warn("Session replay found a game playable with no game joined; not labelling it")
      }
      onJoinedGame(ZZ, fZ) {
        this.replay.takeFullSnapshot();
        const QZ = (0, Sf.F)(fZ),
          aZ = df.e.get("gameEntrySource");
        this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ZZ, "autoReconnect" === aZ || "manualReconnect" === aZ), "inGame" === df.e.get("gameState") && this.flows.gamePlayable();
        const sZ = kf.clientSidePartyStateManager.getPartyInformation(),
          GZ = {
            game_name: (0, ef.Lb)(ZZ),
            game_name_with_variation: ZZ,
            game_number: this.gamesJoined,
            game_analytics_id: (0, Mf.g)(ZZ, QZ),
            is_custom_game: (0, Xf.l)(ZZ),
            lobby_type: cQ(fZ),
            in_party: null !== sZ,
            party_size: null === sZ ? 0 : sZ.memberSocialPreviews.length + 1
          };
        this.replay.gameJoined(ZZ, GZ), this.replay.capture("game_joined", {
          ...GZ,
          entry_source: aZ
        }), this.replay.capture("$screen", {
          $screen_name: GZ.is_custom_game ? `custom: ${GZ.game_analytics_id}` : GZ.game_name
        }), this.subscribeToDeaths(ZZ)
      }
      onLeftGame() {
        this.joinLoad.forgetStart();
        const ZZ = this.flows.stay;
        null !== ZZ && (this.replay.capture("game_left", {
          game_name_with_variation: ZZ.name,
          duration_ms: Date.now() - ZZ.joinedAtMs
        }), this.flows.gameLeft(), this.replay.gameLeft(), this.unsubscribeDeaths(), this.unsubscribeDeaths = () => {})
      }
      subscribeToDeaths(ZZ) {
        this.unsubscribeDeaths();
        let fZ = !0;
        this.unsubscribeDeaths = Ef.gameBridge.subscribe("localPlayerAliveSet", (QZ => {
          const sZ = fZ && !QZ;
          if (fZ = QZ, sZ) {
            this.leaves.quitContext.noteDeath(performance.now());
            const [fZ, QZ, sZ] = Ef.gameBridge.lookup("localPos", null), GZ = {
              x: Math.round(fZ),
              y: Math.round(QZ),
              z: Math.round(sZ)
            }, pZ = this.flows.stay, yZ = null === pZ ? {} : {
              death_number: ++pZ.deaths,
              seconds_since_join: Math.round((Date.now() - pZ.joinedAtMs) / 1e3)
            };
            this.replay.capture("player_died", {
              ...GZ,
              game_name_with_variation: ZZ,
              ...yZ
            }), this.replay.addReplayMarker(aZ.p.death, GZ)
          }
        }))
      }
      zW() {
        this.health.attachToRender();
        const ZZ = performance.now(),
          fZ = ZZ - this.lastTickMs,
          QZ = fZ <= 5e3,
          sZ = this.flows.stay;
        if (null !== sZ && null !== sZ.playableAtMs && !document.hidden && QZ && sZ.visiblePlayedMs < 6e4 && (sZ.visiblePlayedMs += fZ, sZ.visiblePlayedMs >= 6e4)) {
          const fZ = Math.round(ZZ);
          this.replay.capture("game_played_60s", {
            game_name_with_variation: sZ.name,
            ms_since_page_load: fZ,
            ...this.firstMinutePlayedSent ? {} : {
              ttff_ms: fZ
            }
          }), this.firstMinutePlayedSent = !0, this.flows.played60s()
        }
        this.flows.oC();
        const GZ = null !== this.flows.stay && !document.hidden;
        this.replay.addFpsSample(GZ && QZ && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / fZ : null);
        const pZ = GZ ? (0, tf.e)() : null;
        var yZ;
        (null !== pZ && this.replay.addPingSample(pZ), this.framesThisTick = 0, this.lastTickMs = ZZ, this.ticks++, this.ticks % 2 === 0) && (GZ && (this.inputSinceActiveMarker || !0 === (null === (yZ = (0, Yf.e)()) || void 0 === yZ ? void 0 : yZ.isHeld())) && this.replay.addReplayMarker(aZ.p.active), this.inputSinceActiveMarker = !1);
        this.replay.sendDueMarkers(this.ticks, 30)
      }
    }
    var AQ = QZ(43329),
      WQ = QZ(1532),
      SQ = QZ(1514),
      LQ = QZ(43336),
      eQ = QZ(43402);

    function MQ(ZZ) {
      return ZZ.map((ZZ => {
        let {
          event: fZ
        } = ZZ;
        return fZ.uuid
      }))
    }

    function XQ(ZZ) {
      return ZZ.length + 64
    }
    async function dQ() {
      return new Response("{}")
    }

    function EQ(ZZ, fZ, QZ, aZ) {
      return LQ.e.fetch(ZZ, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: fZ,
        signal: (0, WQ.v)(3e4)
      }, QZ, void 0, aZ)
    }
    class tQ {
      constructor(ZZ) {
        var fZ, QZ, aZ, sZ;
        let GZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.uploadToken = ZZ, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (fZ = GZ.url) && void 0 !== fZ ? fZ : `${SQ.clientSideServerUrls.indexUrl}${AQ.m}`, this.post = null !== (QZ = GZ.post) && void 0 !== QZ ? QZ : EQ, this.isHidden = null !== (aZ = GZ.isHidden) && void 0 !== aZ ? aZ : () => "hidden" === document.visibilityState, this.journal = null !== (sZ = GZ.journal) && void 0 !== sZ ? sZ : null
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
      add(ZZ) {
        var fZ;
        if (this.refusedTokens.has(this.uploadToken)) return;
        const QZ = function(ZZ) {
            const fZ = {
              ...ZZ.properties
            };
            return void 0 !== ZZ.$set && (fZ.$set = {
              ...ZZ.properties.$set,
              ...ZZ.$set
            }), void 0 !== ZZ.$set_once && (fZ.$set_once = {
              ...ZZ.$set_once,
              ...ZZ.properties.$set_once
            }), void 0 !== ZZ.$unset && (fZ.$unset = ZZ.$unset), {
              uuid: ZZ.uuid,
              event: ZZ.event,
              timestampMs: ZZ.timestamp.getTime(),
              properties: JSON.stringify(fZ)
            }
          }(ZZ),
          aZ = (0, LQ.f)(JSON.stringify(QZ));
        QZ.properties.length > AQ.i || QZ.event.length > AQ.h || XQ(this.uploadToken) + aZ > AQ.d ? console.warn(`Session replay timeline event ${QZ.event.slice(0,AQ.h)} is too large for index-server; dropped.`) : (this.queue.push({
          uploadToken: this.uploadToken,
          event: QZ,
          bytes: aZ,
          attempts: 0
        }), null === (fZ = this.journal) || void 0 === fZ || fZ.timelineQueued(QZ), this.trimToCap(), this.queue.length >= 50 ? this.sendQueued() : (this.unloading || this.isHidden()) && this.sendSoon())
      }
      sendSoon() {
        this.sendScheduled || (this.sendScheduled = !0, queueMicrotask((() => {
          this.sendScheduled = !1, this.sendQueued()
        })))
      }
      flush() {
        this.retries.length > 0 && (this.queue = [...this.retries, ...this.queue].sort(((ZZ, fZ) => ZZ.event.timestampMs - fZ.event.timestampMs)), this.retries = []), this.sendQueued()
      }
      sendQueued() {
        for (; this.queue.length > 0;) {
          const ZZ = this.takeBatch();
          this.refusedTokens.has(ZZ.uploadToken) ? this.settle(ZZ, ZZ.events) : this.send(ZZ, this.unloading || this.isHidden())
        }
      }
      settle(ZZ, fZ) {
        var QZ;
        ZZ.journalled && fZ.length > 0 && (null === (QZ = this.journal) || void 0 === QZ || QZ.timelineSettled(MQ(fZ)))
      }
      rejournal(ZZ, fZ) {
        if (!ZZ.journalled) {
          ZZ.journalled = !0;
          for (const {
              event: ZZ
            }
            of fZ) {
            var QZ;
            null === (QZ = this.journal) || void 0 === QZ || QZ.timelineQueued(ZZ)
          }
        }
      }
      trimToCap() {
        var ZZ;
        let fZ = this.retries.length + this.queue.length - 1e3;
        if (fZ <= 0) return void(this.overflowWarned = !1);
        const QZ = Math.min(fZ, this.retries.length),
          aZ = this.retries.splice(0, QZ);
        fZ -= QZ, aZ.push(...this.queue.splice(0, fZ)), null === (ZZ = this.journal) || void 0 === ZZ || ZZ.timelineSettled(MQ(aZ)), this.overflowWarned || (this.overflowWarned = !0, console.warn("Session replay timeline queue is full; dropping its oldest events until it drains."))
      }
      takeBatch() {
        const ZZ = this.queue.shift(),
          fZ = [ZZ];
        let QZ = XQ(ZZ.uploadToken) + ZZ.bytes;
        for (; this.queue.length > 0 && fZ.length < AQ.g && this.queue[0].uploadToken === ZZ.uploadToken && QZ + this.queue[0].bytes <= 32768;) {
          const ZZ = this.queue.shift();
          fZ.push(ZZ), QZ += ZZ.bytes
        }
        return {
          uploadToken: ZZ.uploadToken,
          events: fZ,
          journalled: !0
        }
      }
      async send(ZZ, fZ) {
        const QZ = await this.sendOnce(ZZ, fZ ? fZ => {
          fZ ? (this.settle(ZZ, ZZ.events), ZZ.journalled = !1) : this.rejournal(ZZ, ZZ.events)
        } : void 0);
        if ("refused" === QZ && this.refusedTokens.add(ZZ.uploadToken), "retryLater" !== QZ) return void this.settle(ZZ, ZZ.events);
        const aZ = [],
          sZ = [];
        for (const GZ of ZZ.events)(++GZ.attempts < 3 ? aZ : sZ).push(GZ);
        sZ.length > 0 && (this.settle(ZZ, sZ), console.error(`Session replay timeline: dropped ${sZ.length} events after 3 attempts.`)), this.rejournal(ZZ, aZ), this.retries.push(...aZ), this.trimToCap()
      }
      async sendOnce(ZZ, fZ) {
        const QZ = {
            uploadToken: ZZ.uploadToken,
            sentAtMs: Date.now(),
            events: ZZ.events.map((ZZ => ZZ.event))
          },
          aZ = JSON.stringify(QZ);
        let sZ, GZ;
        try {
          sZ = await this.post(this.url, aZ, (0, LQ.f)(aZ), fZ), GZ = await (0, eQ.e)(sZ)
        } catch (pZ) {
          return console.warn("Session replay timeline upload failed.", pZ), "retryLater"
        }
        return "dropped" === GZ.outcome ? console.error(`Session replay timeline upload failed with ${sZ.status}; dropped ${ZZ.events.length} events.`) : "refused" === GZ.outcome && console.warn(`Session replay timeline refused: ${GZ.reason}; dropping this recording's events.`), GZ.outcome
      }
    }
    var iQ = QZ(43311),
      HQ = QZ(7721),
      PQ = QZ(1621);
    class UQ {
      constructor(ZZ) {
        var fZ;
        this.tags = new Wf, this.fpsMonitor = void 0, this.errorLogLink = void 0, this.lastTagsJson = "", this.clockMarked = !1, this.heldMarkers = new pZ(this), this.personUpdateTimer = null, this.expectedSessionId = "", this.recorderPatched = !1, this.gameContextKeys = [], this.firstGameJoined = !1, this.timeline = void 0, this.onDomBatch = void 0;
        const {
          recording: QZ
        } = ZZ;
        this.onDomBatch = ZZ.onDomBatch;
        const yZ = null !== ZZ.onDomBatch;
        yZ && this.patchRecorder(), this.timeline = new tQ(QZ.uploadToken, ZZ.dryRun ? {
            post: dQ
          } : {
            journal: ZZ.timelineJournal
          }), this.timeline.start(),
          function(ZZ) {
            const fZ = {
                supportedCompression: [sZ.e.GZipJS],
                hasFeatureFlags: !1,
                sessionRecording: {
                  endpoint: "/s/"
                },
                siteApps: [],
                toolbarParams: {},
                toolbarVersion: "toolbar",
                isAuthenticated: !1
              },
              QZ = window;
            QZ._POSTHOG_REMOTE_CONFIG = {
              ...QZ._POSTHOG_REMOTE_CONFIG,
              [ZZ]: {
                config: fZ
              }
            }
          }(ZZ.posthog.projectApiKey), sZ.g.init(ZZ.posthog.projectApiKey, YZ({
            apiHost: ZZ.posthog.apiHost,
            recordingId: QZ.recordingId,
            recordDom: yZ,
            ownOrigins: [window.location.origin, new URL(SQ.clientSideServerUrls.s3Url, window.location.href).origin],
            anonymised: QZ.anonymised,
            showsChat: (0, aZ.H)(QZ),
            showsInputs: (0, aZ.L)(QZ),
            allowAutomatedBrowsers: (0, HQ.c)((0, HQ.i)(), !1),
            onTimelineEvent: ZZ => {
              this.timeline.add(ZZ), "$pageview" === ZZ.event && ZZ.properties.$current_url && this.addReplayMarker("$pageview", {
                href: ZZ.properties.$current_url
              })
            },
            onDomBatch: ZZ => {
              this.takeDomBatch(ZZ)
            }
          })), yZ && sZ.g.startSessionRecording({
            sampling: !0
          }), this.expectedSessionId = QZ.recordingId, sZ.g.onSessionId((ZZ => {
            ZZ !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ZZ} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
          })),
          function(ZZ, fZ) {
            const {
              recording: QZ
            } = ZZ, aZ = {
              ...QZ.tags,
              site_used: Kf.siteUsed,
              subsite_used: null !== Kf.subsiteUsed && void 0 !== Kf.subsiteUsed ? Kf.subsiteUsed : "",
              is_iframed: Kf.isIframed,
              entry_path: location.pathname,
              ...vf(),
              ...qf(QZ, fZ),
              client_build: Cf.d
            };
            sZ.g.register(aZ), null !== ZZ.videoStatus && sZ.g.register({
              replay_video_status: ZZ.videoStatus
            }), sZ.g.setPersonProperties(aZ, {
              ...zf("initial_", aZ),
              ...uf(QZ)
            })
          }(ZZ, yZ), new If(this).start(),
          function(ZZ) {
            if (ZZ) return;
            const fZ = ZZ => {
                sZ.g.register({
                  replay_visit_key: (0, of.g)(ZZ)
                })
              },
              QZ = (0, hf.peekVisitSessionId)();
            null !== QZ && fZ(QZ), (0, hf.onVisitStarted)(fZ)
          }(QZ.anonymised), this.fpsMonitor = new GZ.d({
            onEpisodeStarted: ZZ => {
              this.capture("low_fps_started", {
                avg_fps: Math.round(ZZ)
              }), Hf.l.jI("sessionReplayLowFps", {
                low: !0
              })
            },
            onEpisodeEnded: ZZ => {
              this.capture("low_fps_episode", {
                duration_ms: ZZ.durationMs,
                min_fps: ZZ.minFps,
                avg_fps: ZZ.avgFps
              }), Hf.l.jI("sessionReplayLowFps", {
                low: !1
              })
            }
          }), this.errorLogLink = new bf({
            dashboardHost: null !== (fZ = ZZ.posthog.dashboardHost) && void 0 !== fZ ? fZ : ZZ.posthog.apiHost,
            recordingId: QZ.recordingId,
            getSessionId: () => sZ.g.get_session_id(),
            domRecorded: yZ,
            captureError: (ZZ, fZ) => {
              this.captureClientError("logged", ZZ, fZ)
            }
          }), (0, PQ.annotateLoggedErrors)(((ZZ, fZ) => this.errorLogLink.annotate(ZZ, fZ))), new bQ(this).start()
      }
      capture(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        sZ.g.capture(ZZ, fZ)
      }
      captureAt(ZZ, fZ, QZ) {
        sZ.g.capture(ZZ, fZ, {
          timestamp: new Date(QZ)
        })
      }
      captureOnExit(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        sZ.g.capture(ZZ, fZ, {
          timestamp: new Date(QZ)
        })
      }
      captureClientError(ZZ, fZ, QZ) {
        this.setFlag("had_error"), this.capture("client_error", {
          kind: ZZ,
          message: oZ(fZ).slice(0, 300),
          source: null,
          error_name: null,
          ...QZ
        })
      }
      takeFullSnapshot() {
        if (this.tryFullSnapshot()) return;
        const ZZ = performance.now() + 1500,
          fZ = setInterval((() => {
            (this.tryFullSnapshot() || performance.now() >= ZZ) && clearInterval(fZ)
          }), 100)
      }
      setVideoStatus(ZZ, fZ) {
        sZ.g.register({
          replay_video_status: ZZ
        });
        const QZ = "stopped_cellular" === ZZ ? "cellular" : "stopped_error" === ZZ ? "error" : null;
        null !== QZ ? (this.capture("replay_video_stopped", {
          reason: QZ,
          detail: null === fZ ? null : oZ(fZ).slice(0, 300)
        }), this.addReplayMarker("replay_video_stopped", {
          reason: QZ
        })) : this.capture("replay_video_status_changed")
      }
      setVideoPaused(ZZ, fZ) {
        this.heldMarkers.add(aZ.p.videoPaused, {
          paused: ZZ,
          grabMs: Math.round(10 * fZ) / 10
        })
      }
      stopDomRecording() {
        sZ.g.stopSessionRecording(), sZ.g.register({
          dom_recorded: !1
        })
      }
      optOut() {
        this.stopDomRecording(), sZ.g.set_config({
          before_send: () => null
        })
      }
      takeDomBatch(ZZ) {
        null !== this.onDomBatch ? this.onDomBatch(ZZ) : console.warn("Session replay: posthog-js recorded the page of an events-only recording; dropped it")
      }
      tryFullSnapshot() {
        var ZZ;
        return !(null === (ZZ = sZ.g.sessionRecording) || void 0 === ZZ || !ZZ.started) && (OZ().rrweb.record.takeFullSnapshot(), !0)
      }
      patchRecorder() {
        this.recorderPatched || (this.recorderPatched = !0, function() {
          const ZZ = OZ().rrwebPlugins,
            fZ = ZZ.getRecordConsolePlugin;
          ZZ.getRecordConsolePlugin = () => fZ({
            level: ["warn", "error", "assert"]
          })
        }(), this.markClockOnFullSnapshots())
      }
      markClockOnFullSnapshots() {
        const ZZ = OZ().rrweb.record,
          fZ = ZZ.takeFullSnapshot;
        ZZ.takeFullSnapshot = ZZ => {
          fZ(ZZ), this.markClock()
        }
      }
      markClock() {
        this.clockMarked = this.addReplayMarker(aZ.p.clock, {
          epochMs: (0, iQ.e)(),
          perfNowMs: performance.now()
        }) || this.clockMarked
      }
      sendDueMarkers(ZZ, fZ) {
        this.clockMarked && ZZ % fZ !== 0 || this.markClock(), this.heldMarkers.send()
      }
      addReplayMarker(ZZ) {
        var fZ, QZ;
        let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || sZ.g.sessionRecordingStarted()) && null !== (fZ = null === (QZ = sZ.g.sessionRecording) || void 0 === QZ ? void 0 : QZ.tryAddCustomEvent(ZZ, aZ)) && void 0 !== fZ && fZ
      }
      gameJoined(ZZ, fZ) {
        this.unregisterGameContext(), this.gameContextKeys = Object.keys(fZ), sZ.g.register(fZ), this.firstGameJoined || (this.firstGameJoined = !0, sZ.g.setPersonProperties(void 0, {
          first_game_ever: fZ.game_name,
          first_game_ever_with_variation: fZ.game_name_with_variation,
          first_game_ever_analytics_id: fZ.game_analytics_id
        })), this.tags.gameJoined(ZZ, Date.now()), this.updateTags()
      }
      gameLeft() {
        this.unregisterGameContext(), this.tags.gameLeft(Date.now()), this.fpsMonitor.endEpisode(Date.now()), this.updateTags()
      }
      setFlag(ZZ) {
        this.tags.setFlag(ZZ) && this.updateTags()
      }
      addHitch(ZZ) {
        this.tags.addHitch(ZZ) && this.updateTags()
      }
      setSessionProperties(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        sZ.g.register(ZZ), fZ && sZ.g.setPersonProperties(ZZ)
      }
      addPingSample(ZZ) {
        this.tags.addPingSample(ZZ) && this.updateTags()
      }
      addFpsSample(ZZ) {
        this.fpsMonitor.addSample(ZZ, Date.now());
        const fZ = this.fpsMonitor.getTags();
        null !== fZ && (this.tags.setFpsTags(fZ), this.updateTags())
      }
      addUnboundKeyPresses(ZZ) {
        this.tags.addUnboundKeyPresses(ZZ), this.updateTags()
      }
      setPointerDevice(ZZ) {
        this.tags.setPointerDevice(ZZ) && this.updateTags()
      }
      finalTags() {
        return this.fpsMonitor.endEpisode(Date.now()), this.tags.toProperties(Date.now())
      }
      updateTags() {
        const ZZ = this.tags.toProperties(),
          fZ = JSON.stringify(ZZ);
        fZ !== this.lastTagsJson && (this.lastTagsJson = fZ, sZ.g.register(ZZ), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
          this.personUpdateTimer = null, sZ.g.setPersonProperties(this.tags.toProperties())
        }), 0)))
      }
      unregisterGameContext() {
        for (const ZZ of this.gameContextKeys) sZ.g.unregister(ZZ);
        this.gameContextKeys = []
      }
    }
  },
  43311: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    const aZ = 20;
    let sZ = Date.now() - performance.now();

    function GZ() {
      const ZZ = performance.now(),
        fZ = Date.now();
      return Math.abs(fZ - (ZZ + sZ)) > aZ && (sZ = fZ - ZZ), ZZ + sZ
    }
  },
  43336: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      e: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(2198);
    const sZ = 32768;

    function GZ(ZZ) {
      return (new TextEncoder).encode(ZZ).byteLength
    }
    const pZ = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ZZ, fZ, QZ, sZ, GZ) {
        if (this.inFlightBytes + QZ > 49152) return await fetch(ZZ, fZ);
        this.inFlightBytes += QZ, this.countLabel(sZ, 1), null === GZ || void 0 === GZ || GZ(!0);
        const pZ = () => {
          this.inFlightBytes -= QZ, this.countLabel(sZ, -1)
        };
        let yZ;
        try {
          yZ = await fetch(ZZ, {
            ...fZ,
            keepalive: !0
          })
        } catch (NZ) {
          var rZ;
          if (pZ(), null !== (rZ = fZ.signal) && void 0 !== rZ && rZ.aborted || (0, aZ.c)()) throw NZ;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", NZ), null === GZ || void 0 === GZ || GZ(!1), await fetch(ZZ, fZ)
        }
        return pZ(), yZ
      }
      isInFlight(ZZ) {
        var fZ;
        return (null !== (fZ = this.inFlightLabels.get(ZZ)) && void 0 !== fZ ? fZ : 0) > 0
      }
      sendBeacon(ZZ, fZ) {
        const QZ = GZ(fZ);
        return !(this.inFlightBytes + QZ > 57344) && this.beaconSent(navigator.sendBeacon(ZZ, new Blob([fZ], {
          type: "text/plain"
        })), QZ)
      }
      sendUploadBeacon(ZZ, fZ, QZ) {
        return !(this.inFlightBytes + QZ > 40960) && this.beaconSent(navigator.sendBeacon(ZZ, fZ), QZ)
      }
      countLabel(ZZ, fZ) {
        var QZ;
        void 0 !== ZZ && this.inFlightLabels.set(ZZ, (null !== (QZ = this.inFlightLabels.get(ZZ)) && void 0 !== QZ ? QZ : 0) + fZ)
      }
      beaconSent(ZZ, fZ) {
        return ZZ && (this.inFlightBytes += fZ, setTimeout((() => {
          this.inFlightBytes -= fZ
        }), 1e4)), ZZ
      }
    }
  },
  43402: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      e: () => yZ,
      g: () => pZ
    });
    var aZ = QZ(43336),
      sZ = QZ(1532);
    const GZ = 3e4;

    function pZ(ZZ, fZ, QZ, sZ) {
      const GZ = (0, aZ.f)(JSON.stringify({
          uploadToken: ZZ,
          sentAtMs: sZ,
          events: []
        })),
        pZ = [];
      let yZ = [],
        rZ = GZ;
      for (const NZ of fZ) {
        const fZ = (0, aZ.f)(JSON.stringify(NZ)) + 1;
        yZ.length > 0 && (yZ.length >= QZ.maxEvents || rZ + fZ > QZ.maxBodyBytes) && (pZ.push({
          uploadToken: ZZ,
          sentAtMs: sZ,
          events: yZ
        }), yZ = [], rZ = GZ), yZ.push(NZ), rZ += fZ
      }
      return yZ.length > 0 && pZ.push({
        uploadToken: ZZ,
        sentAtMs: sZ,
        events: yZ
      }), pZ
    }
    async function yZ(ZZ) {
      if (!ZZ.ok) return {
        outcome: 408 === ZZ.status || 429 === ZZ.status || ZZ.status >= 500 ? "retryLater" : "dropped"
      };
      const fZ = await ZZ.json();
      return "rejected" in fZ ? {
        outcome: fZ.retryable ? "retryLater" : "refused",
        reason: fZ.reason
      } : {
        outcome: "sent"
      }
    }
    async function rZ(ZZ, fZ, QZ) {
      const aZ = (0, sZ.v)(GZ);
      try {
        const GZ = await fetch(ZZ, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(fZ),
            signal: void 0 === QZ ? aZ : (0, sZ.m)([aZ, QZ])
          }),
          {
            outcome: pZ,
            reason: rZ
          } = await yZ(GZ);
        return "refused" === pZ || "dropped" === pZ ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==rZ&&void 0!==rZ?rZ:GZ.status}`), pZ) : "sent" === pZ ? "uploaded" : "retryLater"
      } catch (pZ) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", pZ), "retryLater"
      }
    }
  },
  13979: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    let aZ = null;

    function sZ() {
      return aZ ??= (async () => {
        try {
          const ZZ = navigator.userAgentData;
          return void 0 === ZZ ? "none (the browser has none)" : await ZZ.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ZZ) {
          return `failed (${String(ZZ)})`
        }
      })(), aZ
    }
  },
  43329: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ,
      h: () => pZ,
      i: () => yZ,
      m: () => aZ
    });
    const aZ = "/index/replay/timeline",
      sZ = 102400,
      GZ = 100,
      pZ = 64,
      yZ = 32768
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);