export const id = 336;
export const ids = [336];
export const modules = {
  43304: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fR,
      h: () => rT
    });
    const xh = "0.9.4",
      Vh = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: xh
      };
    var kh = Vh;
    const Oh = "$early_access_features",
      vh = "$active_feature_flags",
      Zh = "$feature_flag_details",
      Rh = "$feature_flag_errors",
      nh = "$feature_flag_evaluated_at",
      oh = "$feature_flag_request_id",
      Wh = "$minimal_flag_called_events",
      Th = "$enabled_feature_flags",
      Hh = "$stored_group_properties",
      th = "$stored_person_properties",
      fh = "$flag_call_reported",
      Xh = "$flag_call_reported_session_id",
      Kh = "$feature_flag_payloads",
      mh = "$override_feature_flags",
      wh = "$override_feature_flag_payloads",
      lh = "visibilitychange",
      Ch = "$people_distinct_id",
      ih = "distinct_id",
      Yh = "$device_id",
      Qh = "$device_model",
      Lh = "__alias",
      ph = "__cmpns",
      dh = "$fbc",
      Ih = "$fbc_persistence",
      Jh = "$fbp",
      Sh = "$fbp_persistence",
      ah = "__timers",
      Nh = "$autocapture_disabled_server_side",
      gh = "$heatmaps_enabled_server_side",
      Fh = "$exception_capture_enabled_server_side",
      sh = "$error_tracking_suppression_rules",
      qh = "$error_tracking_capture_extension_exceptions",
      zh = "$web_vitals_enabled_server_side",
      ch = "$dead_clicks_enabled_server_side",
      Dh = "$product_tours_enabled_server_side",
      jh = "$logs_capture_enabled_server_side",
      eh = "$web_vitals_allowed_metrics",
      Gh = "$session_recording_remote_config",
      yh = "$session_recording_enabled_server_side",
      Ph = "$replay_sample_rate",
      rh = "$replay_override_sampling",
      Uh = "$replay_override_linked_flag",
      Ah = "$replay_override_url_trigger",
      Mh = "$replay_override_event_trigger",
      Eh = "$sesid",
      uh = "$session_is_sampled",
      hb = "$session_past_minimum_duration",
      bb = "$session_recording_url_trigger_activated_session",
      Bb = "$session_recording_event_trigger_activated_session",
      xb = "$debug_first_full_snapshot_timestamp",
      Vb = "$sess_rec_flush_size",
      kb = "$groups",
      Ob = "$surveys",
      vb = "$surveys_loaded_at",
      Zb = "$surveys_activated",
      Rb = "$surveys_activated_session",
      nb = "$surveys_activated_timestamps",
      ob = "ph_product_tours",
      Wb = "$product_tours_activated",
      Tb = "$product_tours_activated_session",
      Hb = "$conversations_widget_session_id",
      tb = "$conversations_ticket_id",
      fb = "$conversations_widget_state",
      Xb = "$conversations_user_traits",
      Kb = "$user_state",
      mb = "$client_session_props",
      wb = "$capture_rate_limit",
      lb = "$initial_campaign_params",
      Cb = "$initial_referrer_info",
      ib = "$initial_person_info",
      Yb = "$epp",
      Qb = "$posthog_cookieless",
      Lb = "$cookieless_mode",
      pb = "$sdk_debug_extensions_init_method",
      db = "$sdk_debug_extensions_init_time_ms",
      Ib = "$sdk_debug_recording_script_not_loaded",
      Jb = "$sdk_debug_replay_stale_config",
      Sb = "$sdk_debug_replay_event_trigger_status",
      ab = "$sdk_debug_replay_linked_flag_trigger_status",
      Nb = "$sdk_debug_replay_matched_recording_trigger_groups",
      gb = "$sdk_debug_replay_pending_trigger_conditions",
      Fb = "$sdk_debug_replay_remote_trigger_matching_config",
      sb = "$sdk_debug_replay_trigger_groups_count",
      qb = "$sdk_debug_replay_url_trigger_status",
      zb = "$session_recording_start_reason",
      cb = "PostHog loadExternalDependency extension not found.",
      Db = "anonymous",
      jb = "identified",
      eb = "identified_only",
      Gb = "beforeunload",
      yb = "$pageview",
      Pb = "$pageleave",
      rb = "$identify",
      Ub = "$groupidentify",
      Ab = "u" > typeof window ? window : void 0,
      Mb = "u" > typeof globalThis ? globalThis : Ab,
      Eb = null == Mb ? void 0 : Mb.navigator,
      ub = null == Mb ? void 0 : Mb.document,
      hB = null == Mb ? void 0 : Mb.location,
      bB = null == Mb ? void 0 : Mb.fetch,
      BB = (null == Mb ? void 0 : Mb.XMLHttpRequest) && "withCredentials" in new Mb.XMLHttpRequest ? Mb.XMLHttpRequest : void 0,
      xB = null == Mb ? void 0 : Mb.AbortController,
      VB = null == Mb ? void 0 : Mb.CompressionStream,
      kB = null == Eb ? void 0 : Eb.userAgent,
      OB = "undefined" != typeof globalThis ? globalThis : Ab;
    OB && "undefined" == typeof self && (OB.self = OB), OB && "undefined" == typeof File && (OB.File = function() {});
    const vB = null != Ab ? Ab : {};
    var ZB = function(hh) {
        return hh.AnonymousId = "anonymous_id", hh.DistinctId = "distinct_id", hh.Props = "props", hh.EnablePersonProcessing = "enable_person_processing", hh.PersonMode = "person_mode", hh.FeatureFlagDetails = "feature_flag_details", hh.FeatureFlags = "feature_flags", hh.FeatureFlagPayloads = "feature_flag_payloads", hh.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", hh.BootstrapFeatureFlags = "bootstrap_feature_flags", hh.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", hh.OverrideFeatureFlags = "override_feature_flags", hh.Queue = "queue", hh.AiQueue = "ai_queue", hh.AiCaptureQueue = "ai_capture_queue", hh.LogsQueue = "logs_queue", hh.OptedOut = "opted_out", hh.SessionId = "session_id", hh.SessionStartTimestamp = "session_start_timestamp", hh.SessionLastTimestamp = "session_timestamp", hh.PersonProperties = "person_properties", hh.GroupProperties = "group_properties", hh.InstalledAppBuild = "installed_app_build", hh.InstalledAppVersion = "installed_app_version", hh.SessionReplay = "session_replay", hh.PushRegistered = "push_registered", hh.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", hh.SurveyLastSeenDate = "survey_last_seen_date", hh.SurveysInProgress = "surveys_in_progress", hh.SurveysSeen = "surveys_seen", hh.Surveys = "surveys", hh.RemoteConfig = "remote_config", hh.FlagsEndpointWasHit = "flags_endpoint_was_hit", hh.DeviceId = "device_id", hh
      }({}),
      RB = function(hh) {
        return hh.GZipJS = "gzip-js", hh.Base64 = "base64", hh
      }({});
    const nB = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      oB = ["token"];

    function WB(hh, bh) {
      return -1 !== hh.indexOf(bh)
    }
    const TB = function(hh) {
        return hh.trim()
      },
      HB = function(hh) {
        return hh.replace(/^\$/, "")
      };

    function tB(hh) {
      var bh;
      const Bh = [];
      return null !== (bh = JSON.stringify(hh, (function(hh, bh) {
        if ("bigint" == typeof bh) return bh.toString();
        if ("function" != typeof bh && "symbol" != typeof bh) {
          if (bh instanceof Error) return {
            name: bh.name,
            message: bh.message,
            stack: bh.stack
          };
          if (bh && "object" == typeof bh) {
            for (; Bh.length > 0 && Bh[Bh.length - 1] !== this;) Bh.pop();
            if (Bh.includes(bh)) return "[Circular]";
            Bh.push(bh)
          }
          return bh
        }
      }))) && void 0 !== bh ? bh : "null"
    }
    const fB = Object.prototype,
      XB = fB.hasOwnProperty,
      KB = fB.toString,
      mB = Array.isArray || function(hh) {
        return "[object Array]" === KB.call(hh)
      },
      wB = hh => "function" == typeof hh,
      lB = hh => hh === Object(hh) && !mB(hh),
      CB = hh => {
        if (lB(hh)) {
          for (const bh in hh)
            if (XB.call(hh, bh)) return !1;
          return !0
        }
        return !1
      },
      iB = hh => void 0 === hh,
      YB = hh => "[object String]" == KB.call(hh),
      QB = hh => YB(hh) && 0 === hh.trim().length,
      LB = hh => null === hh,
      pB = hh => iB(hh) || LB(hh),
      dB = hh => "[object Number]" == KB.call(hh) && hh == hh,
      IB = hh => dB(hh) && hh > 0,
      JB = hh => "[object Boolean]" === KB.call(hh),
      SB = hh => WB(nB, hh),
      aB = hh => WB(oB, hh);

    function NB(hh) {
      return null === hh || "object" != typeof hh
    }

    function gB(hh, bh) {
      return {}.toString.call(hh) === `[object ${bh}]`
    }

    function FB(hh) {
      switch ({}.toString.call(hh)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return qB(hh, Error)
      }
    }

    function sB(hh) {
      return "u" > typeof Event && qB(hh, Event)
    }

    function qB(hh, bh) {
      try {
        return hh instanceof bh
      } catch (hh) {
        return !1
      }
    }
    const zB = [!0, "true", 1, "1", "yes"],
      cB = hh => WB(zB, hh),
      DB = [!1, "false", 0, "0", "no"];

    function jB(hh, bh, Bh, xh, Vh, kh, Oh) {
      try {
        var vh = hh[kh](Oh),
          Zh = vh.value
      } catch (hh) {
        return void Bh(hh)
      }
      vh.done ? bh(Zh) : Promise.resolve(Zh).then(xh, Vh)
    }

    function eB(hh) {
      return function() {
        var bh = this,
          Bh = arguments;
        return new Promise((function(xh, Vh) {
          var kh = hh.apply(bh, Bh);

          function Oh(hh) {
            jB(kh, xh, Vh, Oh, vh, "next", hh)
          }

          function vh(hh) {
            jB(kh, xh, Vh, Oh, vh, "throw", hh)
          }
          Oh(void 0)
        }))
      }
    }
    const GB = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      yB = new Map,
      PB = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!hh) return !1;
        const Bh = function(hh, bh) {
            let Bh = "";
            for (let xh = 0; bh.length > xh; xh++) {
              const hh = bh[xh];
              Bh += hh.length + ":" + hh
            }
            return hh.length + ":" + hh + "|" + bh.length + ":" + Bh
          }(hh, bh),
          xh = yB.get(Bh);
        if (void 0 !== xh) return xh;
        const Vh = hh.toLowerCase(),
          kh = GB.concat(bh).some((hh => -1 !== Vh.indexOf(hh.toLowerCase())));
        return 256 > yB.size || yB.clear(), yB.set(Bh, kh), kh
      };

    function rB(hh, bh, Bh, xh, Vh) {
      return bh > Bh && (xh.warn("min cannot be greater than max."), bh = Bh), dB(hh) ? hh > Bh ? (xh.warn(" cannot be  greater than max: " + Bh + ". Using max value instead."), Bh) : bh > hh ? (xh.warn(" cannot be less than min: " + bh + ". Using min value instead."), bh) : hh : (xh.warn(" must be a number. using max or fallback. max: " + Bh + ", fallback: " + Vh), rB(null != Vh ? Vh : Bh, bh, Bh, xh))
    }
    var UB = class {
      constructor(hh) {
        this._buckets = {}, this._onBucketRateLimited = hh._onBucketRateLimited, this._bucketSize = rB(hh.bucketSize, 0, 100, hh._logger), this._refillRate = rB(hh.refillRate, 0, this._bucketSize, hh._logger), this._refillInterval = rB(hh.refillInterval, 0, 864e5, hh._logger)
      }
      _applyRefill(hh, bh) {
        const Bh = Math.floor((bh - hh.lastAccess) / this._refillInterval);
        Bh > 0 && (hh.tokens = Math.min(hh.tokens + Bh * this._refillRate, this._bucketSize), hh.lastAccess = hh.lastAccess + Bh * this._refillInterval)
      }
      consumeRateLimit(hh) {
        var bh;
        const Bh = Date.now(),
          xh = String(hh);
        let Vh = this._buckets[xh];
        return Vh ? this._applyRefill(Vh, Bh) : (Vh = {
          tokens: this._bucketSize,
          lastAccess: Bh
        }, this._buckets[xh] = Vh), 0 === Vh.tokens || (Vh.tokens--, 0 === Vh.tokens && (null === (bh = this._onBucketRateLimited) || void 0 === bh || bh.call(this, hh)), 0 === Vh.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const AB = "Mobile",
      MB = "Android",
      EB = "Tablet",
      uB = "Android Tablet",
      hx = "iPad",
      bx = "Apple Watch",
      Bx = "Safari",
      xx = "BlackBerry",
      Vx = "Samsung Internet",
      kx = "Chrome",
      Ox = "Chrome iOS",
      vx = "Internet Explorer",
      Zx = "Internet Explorer Mobile",
      Rx = "Opera",
      nx = "Microsoft Edge",
      ox = "Firefox",
      Wx = "Firefox iOS",
      Tx = "Nintendo",
      Hx = "PlayStation",
      tx = "Xbox",
      fx = "Android Mobile",
      Xx = "Mobile Safari",
      Kx = "Windows",
      mx = "Windows Phone",
      wx = "Nokia",
      lx = "Ouya",
      Cx = "Generic " + AB.toLowerCase(),
      ix = "Generic " + EB.toLowerCase(),
      Yx = "Konqueror",
      Qx = "Oculus Browser",
      Lx = "Vivaldi",
      px = "Yandex",
      dx = "Whale",
      Ix = "DuckDuckGo",
      Jx = "Pale Moon",
      Sx = "Waterfox",
      ax = "Brave",
      Nx = "Claude",
      gx = "Codex",
      Fx = "ChatGPT",
      sx = "Google Search App",
      qx = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      zx = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      cx = new RegExp(tx, "i"),
      Dx = new RegExp("PlayStation \\w+", "i"),
      jx = new RegExp("Nintendo \\w+", "i"),
      ex = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Gx = {
        "NT3.51": "NT 3.11",
        "NT4.0": "NT 4.0",
        "5.0": "2000",
        5.1: "XP",
        5.2: "XP",
        "6.0": "Vista",
        6.1: "7",
        6.2: "8",
        6.3: "8.1",
        6.4: "10",
        "10.0": "10"
      },
      yx = function(hh, bh, Bh, xh) {
        bh = bh || "";
        const Vh = function(hh) {
          return (null == hh ? void 0 : hh.brave) ? ax : null
        }(Bh);
        return Vh || ((null == xh ? void 0 : xh.detectGoogleSearchApp) && WB(hh, "GSA/") ? sx : WB(hh, " OPR/") && WB(hh, "Mini") ? "Opera Mini" : WB(hh, " OPR/") ? Rx : ex.test(hh) ? xx : WB(hh, "IEMobile") || WB(hh, "WPDesktop") ? Zx : WB(hh, "OculusBrowser") ? Qx : WB(hh, "SamsungBrowser") ? Vx : WB(hh, "Edge") || WB(hh, "Edg/") ? nx : WB(hh, "Vivaldi/") ? Lx : WB(hh, "YaBrowser/") ? px : WB(hh, "Whale/") ? dx : WB(hh, "DuckDuckGo/") || WB(hh, "Ddg/") ? Ix : WB(hh, "Claude/") ? Nx : WB(hh, "Codex/") ? gx : WB(hh, "ChatGPT/") ? Fx : WB(hh, "FBIOS") ? "Facebook Mobile" : WB(hh, "UCWEB") || WB(hh, "UCBrowser") ? "UC Browser" : WB(hh, "CriOS") ? Ox : WB(hh, "CrMo") || WB(hh, kx) ? kx : WB(hh, MB) && WB(hh, Bx) ? fx : WB(hh, "FxiOS") ? Wx : WB(hh.toLowerCase(), Yx.toLowerCase()) ? Yx : WB(hh, "Brave/") ? ax : ((hh, bh) => bh && WB(bh, "Apple") || function(hh) {
          return WB(hh, Bx) && !WB(hh, kx) && !WB(hh, MB)
        }(hh))(hh, bh) ? WB(hh, AB) ? Xx : Bx : WB(hh, "PaleMoon/") ? Jx : WB(hh, "Waterfox/") ? Sx : WB(hh, ox) ? ox : WB(hh, "MSIE") || WB(hh, "Trident/") ? vx : WB(hh, "Gecko") ? ox : "")
      },
      Px = {
        [Zx]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [nx]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [kx]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Ox]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Bx]: [qx],
        [Xx]: [qx],
        [Rx]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [ox]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Wx]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Yx]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [xx]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), qx],
        [fx]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Vx]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Qx]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Lx]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [px]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [dx]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [ax]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Nx]: [zx],
        [gx]: [zx],
        [Fx]: [zx],
        [Ix]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Jx]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Sx]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [sx]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [vx]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      rx = function(hh, bh, Bh, xh) {
        const Vh = yx(hh, bh, Bh, xh),
          kh = Px[Vh];
        if (iB(kh)) return null;
        for (let Oh = 0; kh.length > Oh; Oh++) {
          const bh = hh.match(kh[Oh]);
          if (bh) return parseFloat(bh[bh.length - 2])
        }
        return null
      },
      Ux = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), hh => [tx, hh && hh[1] || ""]],
        [new RegExp(Tx, "i"), [Tx, ""]],
        [new RegExp(Hx, "i"), [Hx, ""]],
        [ex, [xx, ""]],
        [new RegExp(Kx, "i"), (hh, bh) => {
          if (/Phone/.test(bh) || /WPDesktop/.test(bh)) return [mx, ""];
          if (new RegExp(AB).test(bh) && !/IEMobile\b/.test(bh)) return ["Windows Mobile", ""];
          const Bh = /Windows NT ([0-9.]+)/i.exec(bh);
          if (Bh && Bh[1]) {
            let hh = Gx[Bh[1]] || "";
            return /arm/i.test(bh) && (hh = "RT"), [Kx, hh]
          }
          return [Kx, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, hh => hh && hh[3] ? ["iOS", [hh[3], hh[4], hh[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, hh => {
          let bh = "";
          return hh && hh.length >= 3 && (bh = iB(hh[2]) ? hh[3] : hh[2]), ["watchOS", bh]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), hh => hh && hh[2] ? [MB, [hh[2], hh[3], hh[4] || "0"].join(".")] : [MB, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, hh => {
          const bh = ["Mac OS X", ""];
          return hh && hh[1] && (bh[1] = [hh[1], hh[2], hh[3] || "0"].join(".")), bh
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Ax = function(hh) {
        for (let bh = 0; Ux.length > bh; bh++) {
          const [Bh, xh] = Ux[bh], Vh = Bh.exec(hh), kh = Vh && (wB(xh) ? xh(Vh, hh) : xh);
          if (kh) return kh
        }
        return ["", ""]
      },
      Mx = function(hh) {
        return jx.test(hh) ? Tx : Dx.test(hh) ? Hx : cx.test(hh) ? tx : new RegExp(lx, "i").test(hh) ? lx : new RegExp("(Windows Phone|WPDesktop)", "i").test(hh) ? mx : /iPad/.test(hh) ? hx : /iPod/.test(hh) ? "iPod Touch" : /iPhone/.test(hh) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(hh) ? bx : ex.test(hh) ? xx : /(kobo)\s(ereader|touch)/i.test(hh) ? "Kobo" : new RegExp(wx, "i").test(hh) ? wx : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(hh) || /(kf[a-z]+)( bui|\)).+silk\//i.test(hh) ? "Kindle Fire" : /(Android|ZTE)/i.test(hh) ? new RegExp(AB).test(hh) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(hh) || /pixel[\daxl ]{1,6}/i.test(hh) && !/pixel c/i.test(hh) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(hh) || /lmy47v/i.test(hh) && !/QTAQZ3/i.test(hh) ? MB : uB : new RegExp("(pda|Mobile)", "i").test(hh) ? Cx : new RegExp(EB, "i").test(hh) && !new RegExp("Tablet pc", "i").test(hh) ? ix : ""
      },
      Ex = function(hh, bh) {
        var Bh;
        const xh = Mx(hh);
        return xh === hx || xh === uB || "Kobo" === xh || "Kindle Fire" === xh || xh === ix ? EB : xh === Tx || xh === tx || xh === Hx || xh === lx ? "Console" : xh === bx ? "Wearable" : xh ? AB : "Android" === (null == bh ? void 0 : bh.userAgentDataPlatform) && (null !== (Bh = null == bh ? void 0 : bh.maxTouchPoints) && void 0 !== Bh ? Bh : 0) > 0 ? 600 > Math.min(null !== (Vh = null == bh ? void 0 : bh.screenWidth) && void 0 !== Vh ? Vh : 0, null !== (kh = null == bh ? void 0 : bh.screenHeight) && void 0 !== kh ? kh : 0) / (null !== (Oh = null == bh ? void 0 : bh.devicePixelRatio) && void 0 !== Oh ? Oh : 1) ? AB : EB : "Desktop";
        var Vh, kh, Oh
      },
      ux = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      hV = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", ux],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", ux],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", ux],
        [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
        [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
        [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
        [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
        [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
        [/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
        [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
        [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
        [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
        [/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"],
        [/\bNAVER\(inapp; search;/i, "Naver", /\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i],
        [/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]
      ],
      bV = "[Truncated]",
      BV = "[Unserializable]";

    function xV(hh) {
      let bh = "";
      for (let Bh = 0; hh.length > Bh; Bh++) {
        const xh = hh.charCodeAt(Bh);
        if (55296 > xh || xh > 56319) bh += 56320 > xh || xh > 57343 ? hh[Bh] : "\ufffd";
        else {
          const xh = hh.charCodeAt(Bh + 1);
          56320 > xh || xh > 57343 ? bh += "\ufffd" : (bh += hh[Bh] + hh[Bh + 1], Bh++)
        }
      }
      return bh
    }

    function VV(hh, bh) {
      if (!bh) return hh;
      let Bh = [];
      try {
        Bh = Object.keys(bh)
      } catch (hh) {
        Bh = []
      }
      for (const xh of Bh) {
        let Bh;
        try {
          Bh = bh[xh]
        } catch (hh) {
          Bh = BV
        }
        Object.defineProperty(hh, xh, {
          value: Bh,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return hh
    }
    Date, Date;
    const kV = 3e5;
    var OV = class {
      record(hh) {
        if ("too-large" === hh.kind) return;
        if ("retry-later" !== hh.kind) return void this.reset();
        if (!hh.retryAfterMs) return;
        const bh = this.isOpen(),
          Bh = Date.now(),
          xh = Math.min(hh.retryAfterMs, kV);
        if (!bh) return this._installedAt = Bh, void(this._until = Bh + xh);
        this._until = Math.max(this._until, Math.min(Bh + xh, this._installedAt + kV))
      }
      remainingMs() {
        const hh = Date.now();
        if (this._installedAt - 5e3 > hh) return this.reset(), 0;
        const bh = Math.min(kV, Math.max(0, this._until - hh));
        return 0 === bh && this.reset(), bh
      }
      isOpen() {
        return this.remainingMs() > 0
      }
      reset() {
        this._until = 0, this._installedAt = 0
      }
      constructor() {
        this._until = 0, this._installedAt = 0
      }
    };
    const vV = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function ZV(hh, bh) {
      return "string" == typeof(Bh = hh) && vV.test(Bh) ? hh : bh();
      var Bh
    }

    function RV(hh, bh) {
      const Bh = new Error(bh);
      try {
        Object.defineProperty(Bh, "name", {
          value: hh,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (hh) {}
      return Bh
    }

    function nV(hh) {
      return hh ? hh.split("#")[0] : hh
    }

    function oV(hh) {
      try {
        return hh()
      } catch (hh) {
        return
      }
    }

    function WV(hh, bh) {
      const Bh = setTimeout(hh, bh);
      return null != Bh && Bh.unref && (null == Bh || Bh.unref()), Bh
    }

    function TV(hh, bh, Bh) {
      return HV.apply(this, arguments)
    }

    function HV() {
      return (HV = eB((function*(hh, bh, Bh) {
        let xh;
        try {
          return yield Promise.race([hh, new Promise(((hh, Vh) => {
            xh = WV((() => {
              try {
                null == Bh || Bh(), hh()
              } catch (hh) {
                Vh(hh)
              }
            }), bh)
          }))])
        } finally {
          clearTimeout(xh)
        }
      }))).apply(this, arguments)
    }

    function tV(hh) {
      return tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
        return typeof hh
      } : function(hh) {
        return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
      }, tV(hh)
    }

    function fV(hh, bh, Bh) {
      return (bh = function(hh) {
        var bh = function(hh) {
          if ("object" != tV(hh) || !hh) return hh;
          var bh = hh[Symbol.toPrimitive];
          if (void 0 !== bh) {
            var Bh = bh.call(hh, "string");
            if ("object" != tV(Bh)) return Bh;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(hh)
        }(hh);
        return "symbol" == tV(bh) ? bh : bh + ""
      }(bh)) in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }

    function XV(hh, bh) {
      var Bh = Object.keys(hh);
      if (Object.getOwnPropertySymbols) {
        var xh = Object.getOwnPropertySymbols(hh);
        bh && (xh = xh.filter((function(bh) {
          return Object.getOwnPropertyDescriptor(hh, bh).enumerable
        }))), Bh.push.apply(Bh, xh)
      }
      return Bh
    }

    function KV(hh) {
      for (var bh = 1; arguments.length > bh; bh++) {
        var Bh = null != arguments[bh] ? arguments[bh] : {};
        bh % 2 ? XV(Object(Bh), !0).forEach((function(bh) {
          fV(hh, bh, Bh[bh])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : XV(Object(Bh)).forEach((function(bh) {
          Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
        }))
      }
      return hh
    }
    let mV, wV, lV, CV;

    function iV(hh) {
      var bh;
      const Bh = globalThis._posthogChunkIds,
        xh = globalThis._debugIds;
      if (!Bh && !xh) return;
      const Vh = Bh ? Object.keys(Bh) : [],
        kh = xh ? Object.keys(xh) : [];
      if (CV && YV(Bh, Vh, wV) && YV(xh, kh, lV)) return CV;
      wV = Bh ? KV({}, Bh) : void 0, lV = xh ? KV({}, xh) : void 0, CV = {}, null !== (bh = mV) && void 0 !== bh || (mV = {});
      const Oh = (bh, Bh) => {
        for (const Vh of bh) {
          const bh = Bh[Vh];
          if (!bh) continue;
          const kh = null == mV ? void 0 : mV[Vh];
          if (kh) {
            CV[kh] = bh;
            continue
          }
          const Oh = hh(Vh);
          for (let hh = Oh.length - 1; hh >= 0; hh--) {
            var xh;
            const Bh = null === (xh = Oh[hh]) || void 0 === xh ? void 0 : xh.filename;
            if (Bh) {
              CV[Bh] = bh, mV[Vh] = Bh;
              break
            }
          }
        }
      };
      return xh && Oh(kh, xh), Bh && Oh(Vh, Bh), CV
    }

    function YV(hh, bh, Bh) {
      return hh && Bh ? bh.length === Object.keys(Bh).length && bh.every((bh => hh[bh] === Bh[bh])) : hh === Bh
    }
    var QV = class {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = hh, this.stackParser = bh, this.modifiers = Bh
      }
      buildFromUnknown(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = bh && bh.mechanism || {
            handled: !0,
            type: "generic"
          },
          xh = this.buildCoercingContext(Bh, bh, 0).apply(hh),
          Vh = this.buildParsingContext(bh),
          kh = this.parseStacktrace(xh, Vh);
        return {
          $exception_list: this.convertToExceptionList(kh, Bh),
          $exception_level: "error"
        }
      }
      modifyFrames(hh) {
        var bh = this;
        return eB((function*() {
          for (const Bh of hh) Bh.stacktrace && Bh.stacktrace.frames && mB(Bh.stacktrace.frames) && (Bh.stacktrace.frames = yield bh.applyModifiers(Bh.stacktrace.frames));
          return hh
        }))()
      }
      coerceFallback(hh) {
        var bh;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (bh = hh.syntheticException) || void 0 === bh ? void 0 : bh.stack,
          synthetic: !0
        }
      }
      parseStacktrace(hh, bh) {
        var Bh;
        let xh, Vh;
        if (null != hh.cause && (xh = this.parseStacktrace(hh.cause, bh)), "" != hh.stack && null != hh.stack) try {
          Vh = this.applyChunkIds(this.stackParser(hh.stack, hh.synthetic ? bh.skipFirstLines : 0), bh.chunkIdMap)
        } catch (hh) {}
        return KV(KV({}, hh), {}, {
          cause: xh,
          stack: Vh,
          errors: null === (Bh = hh.errors) || void 0 === Bh ? void 0 : Bh.map((hh => this.parseStacktrace(hh, bh)))
        })
      }
      applyChunkIds(hh, bh) {
        return hh.map((hh => (hh.filename && bh && (hh.chunk_id = bh[hh.filename]), hh)))
      }
      applyCoercers(hh, bh) {
        for (const Bh of this.coercers)
          if (Bh.match(hh)) return Bh.coerce(hh, bh);
        return this.coerceFallback(bh)
      }
      applyModifiers(hh) {
        var bh = this;
        return eB((function*() {
          let Bh = hh;
          for (const hh of bh.modifiers) Bh = yield hh(Bh);
          return Bh
        }))()
      }
      convertToExceptionList(hh, bh) {
        const Bh = [],
          xh = (hh, Vh, kh) => {
            var Oh;
            const vh = Bh.length,
              Zh = void 0 === Vh ? KV(KV({
                type: "string" == typeof bh.type && bh.type.length > 0 ? bh.type : "generic"
              }, "boolean" == typeof bh.handled ? {
                handled: bh.handled
              } : void 0 === bh.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof bh.synthetic ? bh.synthetic : hh.synthetic,
                exception_id: vh
              }) : {
                type: "chained",
                source: kh,
                synthetic: hh.synthetic,
                exception_id: vh,
                parent_id: Vh
              },
              Rh = {
                type: hh.type,
                value: hh.value,
                mechanism: Zh
              };
            hh.stack && (Rh.stacktrace = {
              type: "raw",
              frames: hh.stack
            }), Bh.push(Rh), hh.cause && xh(hh.cause, vh, "cause");
            for (const bh of null !== (Oh = hh.errors) && void 0 !== Oh ? Oh : []) xh(bh, vh, "member")
          };
        return xh(hh), Bh
      }
      buildParsingContext(hh) {
        var bh;
        return {
          chunkIdMap: iV(this.stackParser),
          skipFirstLines: null !== (bh = hh.skipFirstLines) && void 0 !== bh ? bh : 1
        }
      }
      getAggregateErrors(hh) {
        try {
          if (FB(hh)) {
            let Bh = Object.getPrototypeOf(hh);
            for (let xh = 0; Bh && 100 > xh; xh++) {
              var bh;
              const xh = null === (bh = Object.getOwnPropertyDescriptor(Bh, "constructor")) || void 0 === bh ? void 0 : bh.value;
              if ("function" == typeof xh && "AggregateError" === xh.name) {
                const bh = hh.errors;
                return mB(bh) ? bh : void 0
              }
              Bh = Object.getPrototypeOf(Bh)
            }
          }
        } catch (hh) {}
      }
      buildCoercingContext(hh, bh) {
        var Bh = this;
        let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Vh = 0,
          kh = 0,
          Oh = !1;
        const vh = new Set,
          Zh = [],
          Rh = {},
          nh = function(hh, bh) {
            let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const nh = oh(bh, xh),
              Wh = nh.apply;
            if (nh.apply = bh => {
                Zh.push(hh);
                try {
                  return Wh(bh)
                } finally {
                  Zh.pop()
                }
              }, xh > 4 || xh > 0 && -1 !== Zh.indexOf(hh)) return Bh.coerceFallback(nh);
            const Th = "object" == typeof hh && null !== hh || "function" == typeof hh;
            if (0 === xh && Vh >= 50 || Th && vh.has(hh)) return;
            Th && vh.add(hh), 0 === xh && Vh++;
            const Hh = Bh.getAggregateErrors(hh);
            let th, fh;
            Oh || (Oh = !!Hh);
            try {
              if (th = Bh.applyCoercers(hh, nh), !th) throw Rh
            } catch (hh) {
              if (hh === Rh) return void(0 === xh && Vh--);
              if (!Oh) throw hh;
              th = Bh.coerceFallback(nh)
            }
            if (!Hh || Vh >= 50) return th;
            try {
              fh = Hh.length
            } catch (hh) {
              return th
            }
            if (!Number.isInteger(fh) || 0 > fh || fh > 4294967295) return th;
            const Xh = [];
            for (let Oh = 0; 50 > Vh && 1e3 > kh && fh > Oh; Oh++) {
              let xh;
              kh++;
              try {
                xh = nh.next(Hh[Oh])
              } catch (hh) {
                Vh++, xh = Bh.coerceFallback(oh(bh + 1))
              }
              xh && Xh.push(xh)
            }
            return KV(KV({}, th), {}, {
              errors: Xh
            })
          },
          oh = function(Bh) {
            let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return KV(KV({}, bh), {}, {
              syntheticException: 0 == Bh ? bh.syntheticException : void 0,
              mechanism: 0 == Bh ? hh : {},
              apply(hh) {
                const bh = nh(hh, Bh, xh + 1);
                if (!bh) throw Rh;
                return bh
              },
              next: hh => nh(hh, Bh + 1)
            })
          },
          Wh = oh(xh);
        return KV(KV({}, Wh), {}, {
          apply: hh => {
            var bh;
            return null !== (bh = nh(hh, xh)) && void 0 !== bh ? bh : this.coerceFallback(Wh)
          }
        })
      }
    };
    const LV = /^([a-z][a-z0-9.+-]+):/i,
      pV = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function dV(hh) {
      if (!hh || "<anonymous>" === hh) return !1;
      const bh = LV.exec(hh);
      return !bh || pV.includes(bh[1].toLowerCase())
    }

    function IV(hh, bh, Bh, xh, Vh) {
      const kh = {
        platform: hh,
        filename: bh,
        function: "<anonymous>" === Bh ? "?" : Bh,
        in_app: dV(bh)
      };
      return iB(xh) || (kh.lineno = xh), iB(Vh) || (kh.colno = Vh), kh
    }
    const JV = (hh, bh) => {
        const Bh = -1 !== hh.indexOf("safari-extension"),
          xh = -1 !== hh.indexOf("safari-web-extension");
        return Bh || xh ? [-1 !== hh.indexOf("@") ? hh.split("@")[0] : "?", Bh ? `safari-extension:${bh}` : `safari-web-extension:${bh}`] : [hh, bh]
      },
      SV = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      aV = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      NV = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      gV = (hh, bh) => {
        const Bh = SV.exec(hh);
        if (Bh) {
          const [, hh, xh, Vh] = Bh;
          return IV(bh, hh, "?", +xh, +Vh)
        }
        const xh = aV.exec(hh);
        if (xh) {
          if (xh[2] && 0 === xh[2].indexOf("eval")) {
            const hh = NV.exec(xh[2]);
            hh && (xh[2] = hh[1], xh[3] = hh[2], xh[4] = hh[3])
          }
          const [hh, Bh] = JV(xh[1] || "?", xh[2]);
          return IV(bh, Bh, hh, xh[3] ? +xh[3] : void 0, xh[4] ? +xh[4] : void 0)
        }
      },
      FV = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      sV = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      qV = (hh, bh) => {
        const Bh = FV.exec(hh);
        if (Bh) {
          if (Bh[3] && Bh[3].indexOf(" > eval") > -1) {
            const hh = sV.exec(Bh[3]);
            hh && (Bh[1] = Bh[1] || "eval", Bh[3] = hh[1], Bh[4] = hh[2], Bh[5] = "")
          }
          let hh = Bh[3],
            xh = Bh[1] || "?";
          return [xh, hh] = JV(xh, hh), IV(bh, hh, xh, Bh[4] ? +Bh[4] : void 0, Bh[5] ? +Bh[5] : void 0)
        }
      },
      zV = /\(error: (.*)\)/;

    function cV(hh, bh) {
      return hh.filename === bh.filename && hh.function === bh.function && hh.module === bh.module && hh.lineno === bh.lineno && hh.colno === bh.colno
    }

    function DV(hh) {
      for (let bh = 1; 10 >= bh; bh++) {
        const Bh = hh.length - 2 * bh;
        if (0 > Bh) break;
        let xh = !0;
        for (let Vh = 0; bh > Vh; Vh++)
          if (!cV(hh[Bh + Vh], hh[Bh + bh + Vh])) {
            xh = !1;
            break
          } if (xh) {
          for (let xh = 0; bh > xh; xh++) hh[Bh + xh] = hh[Bh + bh + xh];
          return hh.length = Bh + bh, {
            start: Bh,
            length: bh
          }
        }
      }
    }

    function jV(hh, bh) {
      const Bh = bh.start + bh.length,
        xh = GV(hh, bh);
      xh && hh.splice(Bh + xh === hh.length ? Bh : bh.start, xh)
    }

    function eV(hh, bh) {
      let Bh = bh.start;
      for (; Bh > 0 && cV(hh[Bh - 1], hh[Bh - 1 + bh.length]);) Bh--;
      return bh.start - Bh
    }

    function GV(hh, bh) {
      const Bh = bh.start + bh.length;
      let xh = Bh;
      for (; hh.length > xh && cV(hh[xh], hh[xh - bh.length]);) xh++;
      return xh - Bh
    }

    function yV(hh, bh) {
      const Bh = bh[0];
      let xh = hh.length - (Bh ? eV(hh, Bh) : 0);
      for (const Vh of bh) xh -= GV(hh, Vh);
      return xh
    }

    function PV(hh, bh, Bh) {
      for (let xh = 0; hh.length > xh; xh++) {
        const Vh = hh[(bh + xh) % hh.length],
          kh = hh[(Bh + xh) % hh.length];
        if (Vh !== kh) return kh > Vh
      }
      return !1
    }
    var rV = class {
        match(hh) {
          return this.isDOMException(hh) || this.isDOMError(hh)
        }
        coerce(hh, bh) {
          const Bh = YB(hh.stack);
          return {
            type: this.getType(hh),
            value: this.getValue(hh),
            stack: Bh ? hh.stack : void 0,
            cause: hh.cause ? bh.next(hh.cause) : void 0,
            synthetic: !1
          }
        }
        getType(hh) {
          return this.isDOMError(hh) ? "DOMError" : "DOMException"
        }
        getValue(hh) {
          const bh = hh.name || (this.isDOMError(hh) ? "DOMError" : "DOMException");
          return hh.message ? `${bh}: ${hh.message}` : bh
        }
        isDOMException(hh) {
          return gB(hh, "DOMException")
        }
        isDOMError(hh) {
          return gB(hh, "DOMError")
        }
      },
      UV = class {
        match(hh) {
          return FB(hh)
        }
        coerce(hh, bh) {
          var Bh;
          const xh = this.getStack(hh),
            Vh = void 0 === xh ? null === (Bh = bh.syntheticException) || void 0 === Bh ? void 0 : Bh.stack : void 0,
            kh = !!Vh;
          return {
            type: this.getType(hh),
            value: this.getMessage(hh, bh),
            stack: null != xh ? xh : Vh,
            cause: hh.cause ? bh.next(hh.cause) : void 0,
            synthetic: kh
          }
        }
        getType(hh) {
          return hh.name || hh.constructor.name
        }
        getMessage(hh, bh) {
          const Bh = hh.message;
          return String(Bh.error && "string" == typeof Bh.error.message ? Bh.error.message : Bh)
        }
        getStack(hh) {
          try {
            const bh = hh.stacktrace;
            if ("string" == typeof bh && bh.length > 0) return bh;
            const Bh = hh.stack;
            return "string" == typeof Bh && Bh.length > 0 ? Bh : void 0
          } catch (hh) {
            return
          }
        }
      },
      AV = class {
        match(hh) {
          return !!gB(hh, "ErrorEvent") && (null != hh.error || this._hasUsableMessage(hh))
        }
        coerce(hh, bh) {
          var Bh;
          if (null != hh.error) return bh.apply(hh.error);
          const xh = bh.apply(hh.message);
          return KV(KV({}, xh), {}, {
            stack: null !== (Bh = this._buildLocationStack(hh)) && void 0 !== Bh ? Bh : xh.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(hh) {
          return YB(hh.message) && hh.message.length > 0
        }
        _buildLocationStack(hh) {
          var bh, Bh;
          const xh = hh,
            Vh = null !== (bh = xh.lineno) && void 0 !== bh ? bh : 0,
            kh = null !== (Bh = xh.colno) && void 0 !== Bh ? Bh : 0;
          if (YB(xh.filename) && 0 !== xh.filename.length && 0 !== Vh) return `Error\n    at ${xh.filename}:${Vh}:${kh}`
        }
      };
    const MV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var EV = class {
      match(hh) {
        return "string" == typeof hh
      }
      coerce(hh, bh) {
        var Bh;
        const [xh, Vh] = this.getInfos(hh);
        return {
          type: null != xh ? xh : "Error",
          value: null != Vh ? Vh : hh,
          stack: null === (Bh = bh.syntheticException) || void 0 === Bh ? void 0 : Bh.stack,
          synthetic: !0
        }
      }
      getInfos(hh) {
        let bh = "Error",
          Bh = hh;
        const xh = hh.match(MV);
        return xh && (bh = xh[1], Bh = xh[2]), [bh, Bh]
      }
    };
    const uV = ["fatal", "error", "warning", "log", "info", "debug"];

    function hk(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Bh = Object.keys(hh);
      if (Bh.sort(), !Bh.length) return "[object has no keys]";
      for (let xh = Bh.length; xh > 0; xh--) {
        const hh = Bh.slice(0, xh).join(", ");
        if (bh >= hh.length) return xh === Bh.length ? hh : hh.length > bh ? `${hh.slice(0,bh)}...` : hh
      }
      return ""
    }
    var bk = class {
        match(hh) {
          return "object" == typeof hh && null !== hh
        }
        coerce(hh, bh) {
          var Bh, xh;
          const Vh = this.getErrorPropertyFromObject(hh);
          return Vh ? bh.apply(Vh) : {
            type: this.getType(hh),
            value: this.getValue(hh),
            stack: null !== (Bh = this.getStack(hh)) && void 0 !== Bh ? Bh : null === (xh = bh.syntheticException) || void 0 === xh ? void 0 : xh.stack,
            level: this.isSeverityLevel(hh.level) ? hh.level : "error",
            synthetic: !0
          }
        }
        getType(hh) {
          if (sB(hh)) return hh.constructor.name;
          const bh = "name" in hh ? hh.name : void 0;
          return YB(bh) && !QB(bh) ? bh : "Error"
        }
        getValue(hh) {
          if ("name" in hh && "string" == typeof hh.name) {
            let bh = `'${hh.name}' captured as exception`;
            return "message" in hh && "string" == typeof hh.message && (bh += ` with message: '${hh.message}'`), bh
          }
          if ("message" in hh && "string" == typeof hh.message) return hh.message;
          const bh = this.getObjectClassName(hh);
          return `${bh&&"Object"!==bh?`'${bh}'`:"Object"} captured as exception with keys: ${hk(hh)}`
        }
        isSeverityLevel(hh) {
          return YB(hh) && !QB(hh) && uV.indexOf(hh) >= 0
        }
        getStack(hh) {
          try {
            return YB(hh.stacktrace) && hh.stacktrace.length > 0 ? hh.stacktrace : YB(hh.stack) && hh.stack.length > 0 ? hh.stack : void 0
          } catch (hh) {
            return
          }
        }
        getErrorPropertyFromObject(hh) {
          for (const bh in hh)
            if ({}.hasOwnProperty.call(hh, bh)) {
              const Bh = hh[bh];
              if (FB(Bh)) return Bh
            }
        }
        getObjectClassName(hh) {
          try {
            const bh = Object.getPrototypeOf(hh);
            return bh ? bh.constructor.name : void 0
          } catch (hh) {
            return
          }
        }
      },
      Bk = class {
        match(hh) {
          return sB(hh)
        }
        coerce(hh, bh) {
          var Bh;
          const xh = hh.constructor.name;
          return {
            type: xh,
            value: `${xh} captured as exception with keys: ${hk(hh)}`,
            stack: null === (Bh = bh.syntheticException) || void 0 === Bh ? void 0 : Bh.stack,
            synthetic: !0
          }
        }
      },
      xk = class {
        match(hh) {
          return NB(hh)
        }
        coerce(hh, bh) {
          var Bh;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(hh)}`,
            stack: null === (Bh = bh.syntheticException) || void 0 === Bh ? void 0 : Bh.stack,
            synthetic: !0
          }
        }
      },
      Vk = class {
        match(hh) {
          return gB(hh, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(hh)
        }
        isCustomEventWrappingRejection(hh) {
          if (!sB(hh)) return !1;
          try {
            const bh = hh.detail;
            return null != bh && "object" == typeof bh && "reason" in bh
          } catch (hh) {
            return !1
          }
        }
        coerce(hh, bh) {
          var Bh;
          const xh = this.getUnhandledRejectionReason(hh);
          return NB(xh) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(xh)}`,
            stack: null === (Bh = bh.syntheticException) || void 0 === Bh ? void 0 : Bh.stack,
            synthetic: !0
          } : bh.apply(xh)
        }
        getUnhandledRejectionReason(hh) {
          try {
            if ("reason" in hh) return hh.reason;
            if ("detail" in hh && null != hh.detail && "object" == typeof hh.detail && "reason" in hh.detail) return hh.detail.reason
          } catch (hh) {}
          return hh
        }
      };
    const kk = "$message",
      Ok = "$timestamp",
      vk = new Set([kk, Ok]),
      Zk = {
        enabled: !0,
        max_bytes: 32768
      };

    function Rk(hh) {
      var bh;
      return hh ? {
        enabled: null !== (bh = hh.enabled) && void 0 !== bh ? bh : Zk.enabled,
        max_bytes: Wk(hh.max_bytes, Zk.max_bytes)
      } : KV({}, Zk)
    }
    var nk = class {
      constructor(hh) {
        this._entries = [], this._totalBytes = 0, this._config = Rk(hh)
      }
      setConfig(hh) {
        this._config = Rk(hh), this._trimToMaxBytes()
      }
      add(hh) {
        const bh = function(hh) {
          let bh;
          try {
            bh = tB(hh)
          } catch (hh) {
            return
          }
          try {
            const hh = JSON.parse(bh);
            if (!lB(hh)) return;
            const Bh = hh,
              xh = Bh[kk],
              Vh = Bh[Ok];
            if (!YB(xh) || 0 === xh.trim().length) return;
            if (!YB(Vh) && !dB(Vh)) return;
            return {
              step: Bh,
              json: bh
            }
          } catch (hh) {
            return
          }
        }(hh);
        if (!bh) return;
        const Bh = function(hh) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(hh).length;
          const bh = encodeURIComponent(hh);
          let Bh = 0;
          for (let xh = 0; bh.length > xh; xh++) "%" === bh[xh] ? (Bh += 1, xh += 2) : Bh += 1;
          return Bh
        }(bh.json);
        Bh > this._config.max_bytes || (this._entries.push({
          step: bh.step,
          bytes: Bh
        }), this._totalBytes += Bh, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((hh => hh.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const hh = this._entries.shift();
          hh && (this._totalBytes -= hh.bytes)
        }
      }
    };

    function Wk(hh, bh) {
      if (!dB(hh) || 1 / 0 === hh || -1 / 0 === hh) return bh;
      const Bh = Math.floor(hh);
      return 0 > Bh ? bh : Bh
    }
    const Tk = hh => {
      if ("string" != typeof hh) return hh;
      try {
        return JSON.parse(hh)
      } catch (Vh) {
        return hh
      }
    };

    function Hk(hh) {
      return "string" == typeof hh || hh
    }

    function tk(hh) {
      return "string" == typeof hh ? hh : void 0
    }
    const fk = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Xk = "NativeGzipValidationError",
      Kk = hh => hh.length >= 2 && 31 === hh[0] && 139 === hh[1],
      mk = (hh, bh) => hh === RB.GZipJS || bh === RB.GZipJS || "gzip" === bh,
      wk = hh => !(!hh || "object" != typeof hh) && "NotReadableError" === ("name" in hh ? String(hh.name) : "");
    let lk;
    const Ck = hh => {
        throw RV(Xk, `Native gzip produced invalid output: ${hh}`)
      },
      ik = (Yk = eB((function*(hh, bh) {
        18 > hh.size && Ck("too-short");
        const Bh = new Uint8Array(yield hh.slice(0, 10).arrayBuffer());
        Kk(Bh) && 8 === Bh[2] || Ck("invalid-header");
        const xh = new DataView(yield hh.slice(hh.size - 8).arrayBuffer());
        xh.getUint32(0, !0) !== (hh => {
          const bh = (() => {
            if (lk) return lk;
            lk = [];
            for (let hh = 0; 256 > hh; hh++) {
              let bh = hh;
              for (let hh = 0; 8 > hh; hh++) bh = 1 & bh ? 3988292384 ^ bh >>> 1 : bh >>> 1;
              lk[hh] = bh >>> 0
            }
            return lk
          })();
          let Bh = 4294967295;
          for (let xh = 0; hh.length > xh; xh++) Bh = bh[255 & (Bh ^ hh[xh])] ^ Bh >>> 8;
          return (4294967295 ^ Bh) >>> 0
        })(bh) && Ck("invalid-crc");
        const Vh = bh.length >>> 0;
        xh.getUint32(4, !0) !== Vh && Ck("invalid-size")
      })), function(hh, bh) {
        return Yk.apply(this, arguments)
      });
    var Yk;

    function Qk() {
      return Qk = eB((function*(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Bh = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const bh = (new TextEncoder).encode(hh),
            Bh = new globalThis.CompressionStream("gzip"),
            Vh = Bh.writable.getWriter(),
            kh = Vh.write(bh).then((() => Vh.close())).catch((xh = eB((function*(hh) {
              try {
                yield Vh.abort(hh)
              } catch (hh) {}
              throw hh
            })), function(hh) {
              return xh.apply(this, arguments)
            })),
            Oh = new Response(Bh.readable).blob(),
            [vh] = yield Promise.all([Oh, kh]);
          return yield ik(vh, bh), vh
        } catch (hh) {
          if (null == Bh ? void 0 : Bh.rethrow) throw hh;
          return bh && console.error("Failed to gzip compress data", hh), null
        }
        var xh
      })), Qk.apply(this, arguments)
    }

    function Lk(hh, bh) {
      if (null == hh) return {};
      var Bh, xh, Vh = function(hh, bh) {
        if (null == hh) return {};
        var Bh = {};
        for (var xh in hh)
          if ({}.hasOwnProperty.call(hh, xh)) {
            if (bh.includes(xh)) continue;
            Bh[xh] = hh[xh]
          } return Bh
      }(hh, bh);
      if (Object.getOwnPropertySymbols) {
        var kh = Object.getOwnPropertySymbols(hh);
        for (xh = 0; kh.length > xh; xh++) bh.includes(Bh = kh[xh]) || {}.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
      }
      return Vh
    }
    const pk = "[redacted]",
      dk = /^[A-Za-z0-9+/\n\r]+=*$/,
      Ik = /^[A-Za-z0-9_-]+={0,2}$/,
      Jk = /[-_]/,
      Sk = /^data:[^,\s]*;base64,/i,
      ak = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Nk = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      gk = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Fk = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      sk = /[\s<>"]/,
      qk = new RegExp(Fk.source, "i"),
      zk = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      ck = new RegExp(`^${zk.source}`, "i"),
      Dk = new RegExp(zk.source, "gi"),
      jk = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      ek = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Gk = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      yk = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Pk = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      rk = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Uk = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Ak = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Mk = /\d+/g,
      Ek = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      uk = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function hO(hh) {
      return function(hh) {
        return gk.test(hh)
      }(hh) || jk.test(hh) || ek.test(hh)
    }

    function bO(hh) {
      return hh.split("&", 129).length > 128
    }

    function BO(hh, bh, Bh) {
      return hO(hh) || bh.includes(";") && function(hh) {
        return hh.split(";").some((hh => hO(hh.split("=", 1)[0])))
      }(bh) ? pk : qk.test(bh) ? Bh ? ZO(bh, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : pk : bh
    }

    function xO(hh, bh) {
      const Bh = new URLSearchParams;
      let xh = !1,
        Vh = !1;
      for (const [kh, Oh] of new URLSearchParams(hh)) {
        const hh = RO(kh),
          vh = RO(Oh);
        xh || (xh = hh !== kh || vh !== Oh);
        const Zh = BO(hh, vh, bh);
        xh || (xh = Zh !== vh), Vh = hO(hh) || Zh !== vh, Bh.append(hh, Zh)
      }
      return {
        changed: xh,
        lastFieldSensitive: Vh,
        serialized: Bh.toString()
      }
    }

    function VO(hh, bh) {
      if (!hh.includes("=")) return {
        value: kO(hh, bh),
        lastFieldSensitive: !1
      };
      const Bh = xO(hh, bh);
      return {
        value: Bh.changed ? Bh.serialized : hh,
        lastFieldSensitive: Bh.lastFieldSensitive
      }
    }

    function kO(hh, bh) {
      return bh ? ZO(hh, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : qk.test(hh) ? pk : hh
    }

    function OO(hh, bh, Bh) {
      return "#" === hh ? !bh.fragment && (bh.fragment = !0) : "?" === hh && (bh.fragment ? "=" !== Bh && !bh.fragmentQuery && (bh.fragmentQuery = !0) : !bh.query && (bh.query = !0))
    }

    function vO(hh, bh) {
      var Bh;
      if (hh.length > 8192 && ck.test(hh)) return pk;
      const {
        address: xh,
        suffix: Vh
      } = bh.stripPunctuation ? function(hh) {
        let bh = hh.length;
        for (; bh > 0 && ".,;:!?)]}'".includes(hh[bh - 1]);) bh--;
        return {
          address: hh.slice(0, bh),
          suffix: hh.slice(bh)
        }
      }(hh) : {
        address: hh,
        suffix: ""
      };
      let kh;
      try {
        kh = new URL(xh)
      } catch (hh) {
        return pk + Vh
      }
      const Oh = kh.search.slice(1),
        vh = "" !== kh.hash,
        Zh = function(hh) {
          const bh = hh.slice(1),
            Bh = bh.indexOf("?");
          return 0 > Bh ? {
            head: bh,
            tail: null
          } : {
            head: bh.slice(0, Bh),
            tail: bh.slice(Bh + 1)
          }
        }(kh.hash);
      if (bO(Oh) || bO(Zh.head) || bO(null !== (Bh = Zh.tail) && void 0 !== Bh ? Bh : "")) return pk + Vh;
      let Rh = !1;
      (kh.username || kh.password) && (kh.username = pk, kh.password = "", Rh = !0);
      const nh = xO(Oh, bh.allowNestedUrls);
      nh.changed && (kh.search = nh.serialized, Rh = !0);
      const oh = VO(Zh.head, bh.allowNestedUrls),
        Wh = null === Zh.tail ? null : (Th = Zh.tail, oh.lastFieldSensitive ? {
          value: "" === Th ? "" : pk,
          lastFieldSensitive: !0
        } : VO(Th, bh.allowNestedUrls));
      var Th;
      const Hh = null === Wh ? oh.value : `${oh.value}?${Wh.value}`;
      Hh !== kh.hash.slice(1) && (kh.hash = Hh, Rh = !0);
      const th = vh ? null != Wh ? Wh : oh : nh;
      return (Rh ? RO(kh.toString()) : xh) + (th.lastFieldSensitive ? "" : Vh)
    }

    function ZO(hh, bh) {
      return hh.replace(Fk, (Bh => function(hh, bh) {
        const Bh = function(hh) {
          if (!hh.includes("://")) return [];
          const bh = [...hh.matchAll(Dk)].map((hh => hh.index)),
            Bh = [],
            xh = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Vh = 0,
            kh = !1,
            Oh = "";
          for (let vh = 0; hh.length > vh && bh.length > Vh; vh++) {
            bh[Vh] === vh && (vh > 0 && "=" !== Oh && Bh.push(vh), Vh++);
            const Zh = hh[vh];
            OO(Zh, xh, Oh) ? (Oh = Zh, kh = !0) : kh && "=&".includes(Zh) && (Oh = Zh)
          }
          return Bh
        }(hh);
        if (0 === Bh.length) return vO(hh, bh);
        let xh = "",
          Vh = 0;
        for (const kh of Bh) xh += vO(hh.slice(Vh, kh), KV(KV({}, bh), {}, {
          stripPunctuation: !1
        })), Vh = kh;
        return xh + vO(hh.slice(Vh), bh)
      }(Bh, KV(KV({}, bh), {}, {
        stripPunctuation: bh.stripPunctuation && Bh.length !== hh.length
      }))))
    }

    function RO(hh) {
      return hh.replace(Nk, pk)
    }

    function nO(hh) {
      let bh = 0,
        Bh = !1;
      for (let xh = hh.length - 1; xh >= 0; xh--) {
        let Vh = hh.charCodeAt(xh) - 48;
        if (0 > Vh || Vh > 9) return !1;
        Bh && (Vh *= 2, Vh > 9 && (Vh -= 9)), bh += Vh, Bh = !Bh
      }
      return bh % 10 == 0
    }

    function oO(hh) {
      const bh = [];
      for (let kh = Mk.exec(hh); null !== kh; kh = Mk.exec(hh)) bh.push({
        digits: kh[0],
        start: kh.index,
        end: kh.index + kh[0].length
      });
      let Bh = "",
        xh = 0,
        Vh = 0;
      for (; bh.length > Vh;) {
        let kh = "",
          Oh = -1;
        for (let hh = Vh; bh.length > hh && (kh += bh[hh].digits, 19 >= kh.length); hh++) kh.length >= 13 && nO(kh) && (Oh = hh);
        0 > Oh ? Vh++ : (Bh += hh.slice(xh, bh[Vh].start) + pk, xh = bh[Oh].end, Vh = Oh + 1)
      }
      return Bh + hh.slice(xh)
    }
    const WO = {}.propertyIsEnumerable;

    function TO(hh, bh) {
      try {
        return fO(hh, bh, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (hh) {
        return []
      }
    }

    function HO(hh, bh, Bh, xh) {
      if (0 >= Bh.remainingNodes) return {
        stringValue: bV
      };
      if (Bh.remainingNodes--, JB(hh)) return {
        boolValue: hh
      };
      if ("bigint" == typeof hh) return function(hh, bh) {
        const Bh = hh.toString(),
          xh = BigInt("9223372036854775808");
        return hh >= xh || -xh > hh ? (null == bh || bh.debug(`Attribute ${Bh} is outside the int64 range; encoding it as a string`), {
          stringValue: Bh
        }) : {
          intValue: Bh
        }
      }(hh, bh);
      if ("number" == typeof hh) {
        if (!Number.isFinite(hh)) return {
          stringValue: String(hh)
        };
        if (Number.isInteger(hh)) {
          if (Number.isSafeInteger(hh)) return {
            intValue: String(hh)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(hh)
          };
          const Bh = BigInt(hh).toString();
          return hh >= 0x8000000000000000 || -0x8000000000000000 > hh ? (null == bh || bh.debug(`Attribute ${Bh} is outside the int64 range; encoding it as a string`), {
            stringValue: Bh
          }) : {
            intValue: Bh
          }
        }
        return {
          doubleValue: hh
        }
      }
      if ("string" == typeof hh) return {
        stringValue: xV(hh)
      };
      if ("function" == typeof hh) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof hh) return {
        stringValue: String(hh)
      };
      if ("object" == typeof hh && null !== hh) {
        if (Bh.ancestors.has(hh)) return {
          stringValue: "[Circular]"
        };
        if (xh >= 20) return {
          stringValue: bV
        };
        if (hh instanceof Date) {
          const bh = hh.getTime(),
            Bh = Number.isFinite(bh) ? hh.toISOString() : String(hh);
          return {
            stringValue: "string" == typeof Bh ? xV(Bh) : String(Bh)
          }
        }
        Bh.ancestors.add(hh);
        try {
          try {
            const Vh = hh.toJSON;
            if ("function" == typeof Vh) return HO(Vh.call(hh), bh, Bh, xh + 1)
          } catch (hh) {}
          return mB(hh) ? {
            arrayValue: {
              values: tO(hh, bh, Bh, xh + 1)
            }
          } : {
            kvlistValue: {
              values: fO(hh, bh, Bh, xh + 1)
            }
          }
        } finally {
          Bh.ancestors.delete(hh)
        }
      }
      return {
        stringValue: xV(String(hh))
      }
    }

    function tO(hh, bh, Bh, xh) {
      const Vh = [],
        kh = Math.min(hh.length, 1e3);
      let Oh = 0;
      for (; kh > Oh && Bh.remainingNodes > 0; Oh++) try {
        const kh = Oh in hh ? hh[Oh] : void 0;
        if (pB(kh)) continue;
        Vh.push(HO(kh, bh, Bh, xh))
      } catch (hh) {
        Vh.push({
          stringValue: BV
        })
      }
      return hh.length > Oh && Vh.push({
        stringValue: bV
      }), Vh
    }

    function fO(hh, bh, Bh, xh) {
      const Vh = [];
      for (const kh in hh)
        if (WO.call(hh, kh)) {
          if (!kh) {
            null == bh || bh.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Vh.length >= 1e3 || 0 >= Bh.remainingNodes) {
            null == bh || bh.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Oh = hh[kh];
            if (LB(Oh) || iB(Oh)) continue;
            Vh.push({
              key: xV(kh),
              value: HO(Oh, bh, Bh, xh)
            })
          } catch (hh) {
            Vh.push({
              key: xV(kh),
              value: {
                stringValue: BV
              }
            })
          }
        } return Vh
    }

    function XO(hh, bh, Bh) {
      return KV(KV(KV(KV({}, VV({}, hh.resourceAttributes)), {}, {
        "service.name": hh.serviceName || "unknown_service"
      }, hh.environment && {
        "deployment.environment": hh.environment
      }), hh.serviceVersion && {
        "service.version": hh.serviceVersion
      }), {}, {
        "telemetry.sdk.name": bh,
        "telemetry.sdk.version": Bh
      })
    }
    const KO = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function mO(hh, bh) {
      const Bh = VV({}, hh),
        xh = {};
      for (const Vh of KO)({}).hasOwnProperty.call(Bh, Vh) && (xh[Vh] = Bh[Vh], delete Bh[Vh]);
      return [...TO(Bh, bh), ...TO(xh, bh)]
    }
    const wO = {
        darwin: "macOS",
        win32: "Windows",
        cygwin: "Windows",
        linux: "Linux",
        android: "Android",
        freebsd: "FreeBSD",
        openbsd: "OpenBSD",
        netbsd: "NetBSD",
        sunos: "SunOS",
        aix: "AIX",
        haiku: "Haiku",
        "Mac OS X": "macOS"
      },
      lO = {
        trace: {
          text: "TRACE",
          number: 1
        },
        debug: {
          text: "DEBUG",
          number: 5
        },
        info: {
          text: "INFO",
          number: 9
        },
        warn: {
          text: "WARN",
          number: 13
        },
        error: {
          text: "ERROR",
          number: 17
        },
        fatal: {
          text: "FATAL",
          number: 21
        }
      },
      CO = lO.info;

    function iO(hh) {
      try {
        return xV(String(hh))
      } catch (hh) {
        return BV
      }
    }

    function YO(hh, bh, Bh, xh) {
      const Vh = hh.level || "info",
        {
          text: kh,
          number: Oh
        } = lO[Vh] || CO,
        vh = function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(hh) + "000000"
        }(dB(xh) ? xh : void 0),
        Zh = {};
      bh.distinctId && (Zh.posthogDistinctId = bh.distinctId), bh.sessionId && (Zh.sessionId = bh.sessionId), bh.windowId && (Zh["window.id"] = bh.windowId), pB(bh.sessionStartTimestamp) || (Zh.sessionStartTimestamp = String(bh.sessionStartTimestamp)), pB(bh.lastActivityTimestamp) || (Zh.lastActivityTimestamp = String(bh.lastActivityTimestamp)), bh.currentUrl && (Zh["url.full"] = bh.currentUrl), bh.screenName && (Zh["screen.name"] = bh.screenName), bh.appState && (Zh["app.state"] = bh.appState), bh.activeFeatureFlags && bh.activeFeatureFlags.length > 0 && (Zh.feature_flags = bh.activeFeatureFlags);
      const Rh = KV({}, Zh),
        nh = hh.attributes;
      if (nh) {
        let hh = [];
        try {
          hh = Object.keys(nh)
        } catch (bh) {
          hh = []
        }
        for (const Bh of hh) {
          let hh;
          try {
            hh = nh[Bh]
          } catch (bh) {
            hh = BV
          }
          Object.defineProperty(Rh, Bh, {
            value: hh,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const oh = {
        timeUnixNano: vh,
        observedTimeUnixNano: vh,
        severityNumber: Oh,
        severityText: kh,
        body: {
          stringValue: iO(hh.body)
        },
        attributes: TO(Rh, Bh)
      };
      return hh.trace_id && (oh.traceId = hh.trace_id), hh.span_id && (oh.spanId = hh.span_id), iB(hh.trace_flags) || (oh.flags = hh.trace_flags), oh
    }

    function QO(hh, bh, Bh) {
      return XO(hh, bh, Bh)
    }

    function LO(hh, bh, Bh, xh) {
      return {
        resourceLogs: [{
          resource: {
            attributes: mO(bh)
          },
          scopeLogs: [{
            scope: {
              name: Bh,
              version: xh
            },
            logRecords: hh
          }]
        }]
      }
    }
    var pO = class {
      constructor(hh) {
        this._onFire = hh, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(hh) {
        this.clear(), this._firesAt = Date.now() + hh, this._timer = WV((() => {
          this._timer = void 0, this._onFire()
        }), hh)
      }
      armNoEarlierThan(hh) {
        this._timer && Date.now() + hh <= this._firesAt || this.arm(hh)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function dO() {
      return .75 + .5 * Math.random()
    }

    function IO(hh, bh, Bh, xh) {
      const Vh = Math.min(Math.max(0, bh - 1), 6),
        kh = hh * Math.pow(2, Vh);
      return Math.round((void 0 === xh ? kh : Math.min(kh, Math.max(xh, hh))) * Bh)
    }
    var JO = class {
      constructor(hh, bh, Bh, xh, Vh) {
        let kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Oh = arguments.length > 6 ? arguments[6] : void 0;
        var vh;
        this._instance = hh, this._config = bh, this._logger = Bh, this._getContext = xh, this._onReady = Vh, this._waitForStoragePersist = kh, this._scopeName = Oh, this._flushTimer = new pO((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new OV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = bh.maxBufferSize, this._maxQueueSize = Math.max(null !== (vh = bh.maxQueueSize) && void 0 !== vh ? vh : bh.maxBufferSize, bh.maxBufferSize), this._flushIntervalMs = bh.flushIntervalMs, this._maxBatchRecordsPerPost = bh.maxBatchRecordsPerPost, this._rateCapWindowMs = bh.rateCapWindowMs, this._maxLogsPerInterval = bh.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(ZB.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(hh, bh) {
        var Bh;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == hh ? void 0 : hh.body)) return;
        const xh = this._runBeforeSend(hh);
        if (null === xh) return;
        if (!xh.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Vh = {
          record: YO(xh, null !== (Bh = null == bh ? void 0 : bh.context) && void 0 !== Bh ? Bh : this._getContext(), this._logger, null == bh ? void 0 : bh.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Vh)))
      }
      _runBeforeSend(hh) {
        const bh = this._config.beforeSend;
        if (!bh) return hh;
        const Bh = mB(bh) ? bh : [bh];
        let xh = hh;
        for (const Vh of Bh) try {
          const hh = Vh(xh);
          if (!hh) return this._logger.info("Log was rejected in beforeSend function"), null;
          xh = hh
        } catch (hh) {
          return this._logger.error("Error in beforeSend function for log:", hh), null
        }
        return xh
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const hh = Date.now(),
          bh = hh - this._intervalWindowStart;
        return this._rateCapWindowMs > bh && bh >= 0 || (this._intervalWindowStart = hh, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var hh = this;
        return eB((function*() {
          if (!hh._instance.isDisabled) return hh._flushPromise || (hh._flushPromise = hh._flushInner().finally((() => {
            hh._flushPromise = null
          }))), hh._flushPromise
        }))()
      }
      _flushInner() {
        var hh = this;
        return eB((function*() {
          var bh;
          hh._flushTimer.clear();
          let Bh = null !== (bh = hh._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== bh ? bh : [];
          if (0 === Bh.length) return;
          const xh = Bh.length;
          let Vh = 0;
          for (; Bh.length > 0 && xh > Vh;) {
            var kh, Oh;
            const bh = hh._queueGeneration;
            hh._evictedSinceAdvance = 0;
            const xh = Math.min(Bh.length, hh._maxBatchRecordsPerPost),
              vh = Bh.slice(0, xh),
              Zh = LO(vh.map((hh => hh.record)), hh._buildResourceAttributes(), null !== (kh = hh._scopeName) && void 0 !== kh ? kh : hh._instance.getLibraryId(), hh._instance.getLibraryVersion()),
              Rh = yield hh._instance._sendLogsBatch(Zh);
            if (hh._queueGeneration !== bh) return;
            if ("too-large" === Rh.kind && vh.length > 1) hh._maxBatchRecordsPerPost = Math.max(1, Math.floor(vh.length / 2)), hh._logger.warn(`Logs batch of size ${vh.length} was too large for the ingestion endpoint, reducing batch size to ${hh._maxBatchRecordsPerPost}`);
            else {
              if (hh._retryAfter.record(Rh), hh._flushTimer.pending && hh._flushTimer.arm(Math.max(hh._flushIntervalMs, hh._retryAfter.remainingMs())), "retry-later" === Rh.kind) throw Rh.error;
              if ("too-large" === Rh.kind ? hh._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Rh.kind && hh._config.maxBatchRecordsPerPost > hh._maxBatchRecordsPerPost && (hh._maxBatchRecordsPerPost = Math.min(hh._config.maxBatchRecordsPerPost, hh._maxBatchRecordsPerPost + 1)), yield hh._persistQueueAdvance(vh.length), Bh = null !== (Oh = hh._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== Oh ? Oh : [], Vh += vh.length, "fatal" === Rh.kind) throw Rh.error
            }
          }
        }))()
      }
      _persistQueueAdvance(hh) {
        var bh = this;
        return eB((function*() {
          var Bh;
          const xh = Math.max(0, hh - bh._evictedSinceAdvance),
            Vh = null !== (Bh = bh._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== Bh ? Bh : [];
          bh._instance.setPersistedProperty(ZB.LogsQueue, Vh.slice(xh)), yield bh._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return QO(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(hh) {
        var bh;
        if (this._instance.optedOut) return;
        const Bh = null !== (bh = this._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== bh ? bh : [];
        this._maxQueueSize > Bh.length || (Bh.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Bh.push(hh), this._instance.setPersistedProperty(ZB.LogsQueue, Bh), this._maxBufferSize > Bh.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(IO(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const hh = this._instance.getPersistedProperty(ZB.LogsQueue);
        return !!hh && hh.length > 0
      }
      shutdown(hh) {
        var bh = this;
        return eB((function*() {
          bh._flushTimer.clear();
          const Bh = bh.flush().catch((() => {}));
          void 0 !== hh ? yield TV(Bh, hh): yield Bh
        }))()
      }
      flushWithTimeout(hh) {
        var bh = this;
        return eB((function*() {
          const Bh = bh.flush();
          yield TV(Bh, hh, (() => {
            Bh.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (hh => {
          this._consecutiveFlushFailures++, this._flushJitter = dO(), this._logger.error("PostHog logs flush failed:", hh)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const SO = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function aO(hh) {
      return String(hh) + "000000"
    }

    function NO(hh, bh, Bh, xh) {
      let Vh = "";
      return xh && (Vh = Object.keys(xh).sort().map((hh => `${JSON.stringify(hh)}:${JSON.stringify(xh[hh])}`)).join(",")), `${hh}\0${bh}\0${null!=Bh?Bh:""}\0${Vh}`
    }
    var gO = class {
      constructor(hh, bh, Bh) {
        this._instance = hh, this._config = bh, this._logger = Bh, this._series = new Map, this._flushTimer = new pO((() => this.flush().catch((hh => {
          this._logger.error("Metrics flush failed:", hh)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new OV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Bh = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: hh,
          type: "count",
          value: bh,
          unit: null == Bh ? void 0 : Bh.unit,
          attributes: null == Bh ? void 0 : Bh.attributes
        })
      }
      gauge(hh, bh, Bh) {
        this._capture({
          name: hh,
          type: "gauge",
          value: bh,
          unit: null == Bh ? void 0 : Bh.unit,
          attributes: null == Bh ? void 0 : Bh.attributes
        })
      }
      histogram(hh, bh, Bh) {
        this._capture({
          name: hh,
          type: "histogram",
          value: bh,
          unit: null == Bh ? void 0 : Bh.unit,
          attributes: null == Bh ? void 0 : Bh.attributes
        })
      }
      flush() {
        var hh = this;
        const bh = this._flushPromise,
          Bh = function() {
            var Bh = eB((function*() {
              bh && (yield bh.catch((() => {}))), yield hh._doFlush()
            }));
            return function() {
              return Bh.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Bh && (this._flushPromise = null)
          }));
        return this._flushPromise = Bh, Bh
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const hh = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(hh)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(hh) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const bh = this._runBeforeSend(hh);
        if (null === bh) return;
        if (!bh.name || "string" != typeof bh.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof bh.value || !Number.isFinite(bh.value)) return void this._logger.warn(`Dropping metric '${bh.name}': value must be a finite number`);
        if ("count" === bh.type && 0 > bh.value) return void this._logger.warn(`Dropping count '${bh.name}': counters are monotonic, value must be >= 0`);
        let Bh, xh;
        try {
          Bh = bh.attributes ? KV({}, bh.attributes) : void 0, xh = NO(bh.type, bh.name, bh.unit, Bh)
        } catch (hh) {
          return void this._logger.warn(`Dropping metric '${bh.name}': attributes could not be serialized`, hh)
        }
        let Vh = this._series.get(xh);
        if (!Vh) {
          if (!this._admitNewSeries()) return;
          Vh = {
            name: bh.name,
            type: bh.type,
            unit: bh.unit,
            attributes: Bh,
            windowStartMs: Date.now()
          }, this._series.set(xh, Vh)
        }
        const kh = this._typeByName.get(bh.name);
        void 0 === kh ? this._typeByName.set(bh.name, bh.type) : kh === bh.type || this._typeCollisionWarned.has(bh.name) || (this._typeCollisionWarned.add(bh.name), this._logger.warn(`Metric name '${bh.name}' is already used as a ${kh}; recording it as a ${bh.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Vh, bh.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(hh, bh) {
        switch (hh.type) {
          case "count":
            var Bh;
            hh.total = (null !== (Bh = hh.total) && void 0 !== Bh ? Bh : 0) + bh;
            break;
          case "gauge":
            hh.last = bh;
            break;
          case "histogram": {
            hh.hist || (hh.hist = {
              count: 0,
              sum: 0,
              min: bh,
              max: bh,
              bucketCounts: new Array(SO.length + 1).fill(0)
            });
            const Bh = hh.hist;
            Bh.count += 1, Bh.sum += bh, Bh.min = Math.min(Bh.min, bh), Bh.max = Math.max(Bh.max, bh), Bh.bucketCounts[function(hh, bh) {
              for (let Bh = 0; bh.length > Bh; Bh++)
                if (bh[Bh] >= hh) return Bh;
              return bh.length
            }(bh, SO)] += 1;
            break
          }
        }
      }
      _runBeforeSend(hh) {
        const bh = this._config.beforeSend;
        if (!bh) return hh;
        const Bh = mB(bh) ? bh : [bh];
        let xh = hh;
        for (const Vh of Bh) try {
          const hh = Vh(xh);
          if (!hh) return this._logger.info("Metric was rejected in beforeSend function"), null;
          xh = hh
        } catch (hh) {
          return this._logger.error("Error in beforeSend function for metric:", hh), null
        }
        return xh
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(IO(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var hh = this;
        return eB((function*() {
          if (hh._flushTimer.clear(), 0 === hh._series.size) return;
          const bh = hh._series;
          hh._series = new Map, hh._seriesCapWarned = !1, hh._typeByName = new Map, hh._typeCollisionWarned = new Set;
          const Bh = hh._generation,
            xh = yield hh._instance._sendMetricsBatch(hh._buildPayload(bh));
          if (Bh === hh._generation) switch (hh._retryAfter.record(xh), "retry-later" === xh.kind ? (hh._consecutiveFlushFailures++, hh._flushJitter = dO()) : (hh._consecutiveFlushFailures = 0, hh._flushJitter = 1), hh._flushTimer.pending && hh._flushTimer.arm(hh._nextFlushDelay()), xh.kind) {
            case "ok":
              return;
            case "retry-later":
              return hh._mergeWindowBack(bh), void hh._flushTimer.armNoEarlierThan(hh._nextFlushDelay());
            case "too-large":
              return void hh._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void hh._logger.error("Failed to send metrics batch:", xh.error)
          }
        }))()
      }
      _buildPayload(hh) {
        return bh = this._buildMetrics(hh), Bh = function(hh, bh, Bh) {
          return XO(hh, bh, Bh)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), xh = this._instance.getLibraryId(), Vh = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: mO(Bh)
            },
            scopeMetrics: [{
              scope: {
                name: xh,
                version: Vh
              },
              metrics: bh
            }]
          }]
        };
        var bh, Bh, xh, Vh
      }
      _buildMetrics(hh) {
        const bh = aO(Date.now()),
          Bh = new Map;
        for (const Oh of hh.values()) {
          var xh;
          const hh = NO(Oh.type, Oh.name, Oh.unit, void 0);
          let vh = Bh.get(hh);
          vh || (vh = KV({
            name: Oh.name
          }, Oh.unit && {
            unit: Oh.unit
          }), "count" === Oh.type ? vh.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Oh.type ? vh.gauge = {
            dataPoints: []
          } : vh.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Bh.set(hh, vh));
          const Zh = TO(null !== (xh = Oh.attributes) && void 0 !== xh ? xh : {}, this._logger),
            Rh = aO(Oh.windowStartMs);
          if ("count" === Oh.type) {
            var Vh;
            const hh = {
              attributes: Zh,
              startTimeUnixNano: Rh,
              timeUnixNano: bh,
              asDouble: null !== (Vh = Oh.total) && void 0 !== Vh ? Vh : 0
            };
            vh.sum.dataPoints.push(hh)
          } else if ("gauge" === Oh.type) {
            var kh;
            const hh = {
              attributes: Zh,
              timeUnixNano: bh,
              asDouble: null !== (kh = Oh.last) && void 0 !== kh ? kh : 0
            };
            vh.gauge.dataPoints.push(hh)
          } else Oh.hist && vh.histogram.dataPoints.push({
            attributes: Zh,
            startTimeUnixNano: Rh,
            timeUnixNano: bh,
            count: Oh.hist.count,
            sum: Oh.hist.sum,
            min: Oh.hist.min,
            max: Oh.hist.max,
            bucketCounts: Oh.hist.bucketCounts,
            explicitBounds: SO
          })
        }
        return Array.from(Bh.values())
      }
      _mergeWindowBack(hh) {
        for (const [xh, Vh] of hh) {
          const hh = this._series.get(xh);
          if (hh) switch (hh.windowStartMs = Math.min(hh.windowStartMs, Vh.windowStartMs), hh.type) {
            case "count":
              var bh, Bh;
              hh.total = (null !== (bh = hh.total) && void 0 !== bh ? bh : 0) + (null !== (Bh = Vh.total) && void 0 !== Bh ? Bh : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Vh.hist)
                if (hh.hist) {
                  hh.hist.count += Vh.hist.count, hh.hist.sum += Vh.hist.sum, hh.hist.min = Math.min(hh.hist.min, Vh.hist.min), hh.hist.max = Math.max(hh.hist.max, Vh.hist.max);
                  for (let bh = 0; hh.hist.bucketCounts.length > bh; bh++) hh.hist.bucketCounts[bh] += Vh.hist.bucketCounts[bh]
                } else hh.hist = Vh.hist
          } else this._admitNewSeries() && this._series.set(xh, Vh)
        }
      }
    };
    const FO = function(hh) {
        let {
          debugEnabled: bh
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = {
          _log(Bh) {
            let xh;
            try {
              xh = typeof window > "u" ? void 0 : window
            } catch (hh) {
              return
            }
            for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
            xh && (Vh.DEBUG || xh.POSTHOG_DEBUG || bh) && !iB(xh.console) && xh.console && ("__rrweb_original__" in xh.console[Bh] ? xh.console[Bh].__rrweb_original__ : xh.console[Bh])(hh, ...Oh)
          },
          debug() {
            for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
            Bh._log("debug", ...bh)
          },
          info() {
            for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
            Bh._log("log", ...bh)
          },
          warn() {
            for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
            Bh._log("warn", ...bh)
          },
          error() {
            for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
            Bh._log("error", ...bh)
          },
          critical() {
            for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
            console.error(hh, ...Bh)
          },
          uninitializedWarning(hh) {
            Bh.error(`You must initialize PostHog before calling ${hh}`)
          },
          createLogger: (bh, Bh) => FO(`${hh} ${bh}`, Bh)
        };
        return Bh
      },
      sO = FO("[PostHog.js]"),
      qO = sO.createLogger;

    function zO(hh, bh) {
      mB(hh) && hh.forEach(bh)
    }

    function cO(hh, bh) {
      if (!pB(hh))
        if (mB(hh)) hh.forEach(bh);
        else if ((hh => hh instanceof FormData)(hh)) hh.forEach(((hh, Bh) => bh(hh, Bh)));
      else
        for (const Bh in hh) XB.call(hh, Bh) && bh(hh[Bh], Bh)
    }
    const DO = function(hh) {
      for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
      for (const Vh of Bh)
        for (const bh in Vh) void 0 !== Vh[bh] && (hh[bh] = Vh[bh]);
      return hh
    };

    function jO(hh) {
      const bh = Object.keys(hh);
      let Bh = bh.length;
      const xh = new Array(Bh);
      for (; Bh--;) xh[Bh] = [bh[Bh], hh[bh[Bh]]];
      return xh
    }
    const eO = function(hh) {
        return function() {
          try {
            for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
            return hh.apply(this, Bh)
          } catch (hh) {
            sO.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), sO.critical(hh)
          }
        }
      },
      GO = function(hh) {
        const bh = {};
        return cO(hh, (function(hh, Bh) {
          (YB(hh) && hh.length > 0 || dB(hh)) && (bh[Bh] = hh)
        })), bh
      };

    function yO(hh) {
      const bh = KV({}, hh);
      for (const Bh of ["name", "message", "stack", "cause", "errors"]) try {
        Bh in hh && (bh[Bh] = hh[Bh])
      } catch (hh) {}
      return bh
    }
    const PO = ["herokuapp.com", "vercel.app", "netlify.app"];

    function rO(hh) {
      const bh = null == hh ? void 0 : hh.hostname;
      if (!YB(bh)) return !1;
      const Bh = bh.split(".").slice(-2).join(".");
      for (const xh of PO)
        if (Bh === xh) return !1;
      return !0
    }

    function UO(hh, bh, Bh, xh) {
      const {
        capture: Vh = !1,
        passive: kh = !0
      } = null != xh ? xh : {};
      null == hh || hh.addEventListener(bh, Bh, {
        capture: Vh,
        passive: kh
      })
    }

    function AO(hh) {
      return "ph_toolbar_internal" === hh.name
    }
    const MO = hh => {
      if (ub) {
        try {
          const bh = hh + "=",
            Bh = ub.cookie.split(";").filter((hh => hh.length));
          for (let hh = 0; Bh.length > hh; hh++) {
            let xh = Bh[hh];
            for (;
              " " == xh.charAt(0);) xh = xh.substring(1, xh.length);
            if (0 === xh.indexOf(bh)) return decodeURIComponent(xh.substring(bh.length, xh.length))
          }
        } catch (hh) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(hh) {
      return 0 > hh ? Math.ceil(hh) : Math.floor(hh)
    }), Number.isInteger || (Number.isInteger = function(hh) {
      return dB(hh) && isFinite(hh) && Math.floor(hh) === hh
    });
    var EO = class hh {
        constructor(hh) {
          if (this.bytes = hh, 16 !== hh.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(bh, Bh, xh, Vh) {
          if (!Number.isInteger(bh) || !Number.isInteger(Bh) || !Number.isInteger(xh) || !Number.isInteger(Vh) || 0 > bh || 0 > Bh || 0 > xh || 0 > Vh || bh > 0xffffffffffff || Bh > 4095 || xh > 1073741823 || Vh > 4294967295) throw new RangeError("invalid field value");
          const kh = new Uint8Array(16);
          return kh[0] = bh / Math.pow(2, 40), kh[1] = bh / Math.pow(2, 32), kh[2] = bh / Math.pow(2, 24), kh[3] = bh / Math.pow(2, 16), kh[4] = bh / 256, kh[5] = bh, kh[6] = 112 | Bh >>> 8, kh[7] = Bh, kh[8] = 128 | xh >>> 24, kh[9] = xh >>> 16, kh[10] = xh >>> 8, kh[11] = xh, kh[12] = Vh >>> 24, kh[13] = Vh >>> 16, kh[14] = Vh >>> 8, kh[15] = Vh, new hh(kh)
        }
        toString() {
          let hh = "";
          for (let bh = 0; this.bytes.length > bh; bh++) hh = hh + (this.bytes[bh] >>> 4).toString(16) + (15 & this.bytes[bh]).toString(16), 3 !== bh && 5 !== bh && 7 !== bh && 9 !== bh || (hh += "-");
          if (36 !== hh.length) throw new Error("Invalid UUIDv7 was generated");
          return hh
        }
        clone() {
          return new hh(this.bytes.slice(0))
        }
        equals(hh) {
          return 0 === this.compareTo(hh)
        }
        compareTo(hh) {
          for (let bh = 0; 16 > bh; bh++) {
            const Bh = this.bytes[bh] - hh.bytes[bh];
            if (0 !== Bh) return Math.sign(Bh)
          }
          return 0
        }
      },
      uO = class {
        generate() {
          const hh = this.generateOrAbort();
          if (!iB(hh)) return hh;
          {
            this._timestamp = 0;
            const hh = this.generateOrAbort();
            if (iB(hh)) throw new Error("Could not generate UUID after timestamp reset");
            return hh
          }
        }
        generateOrAbort() {
          const hh = (() => {
            const hh = Date.now();
            return dB(hh) && isFinite(hh) ? Math.min(Math.max(Math.floor(hh), 0), 0xffffffffffff) : 0
          })();
          if (hh > this._timestamp) this._timestamp = hh, this._resetCounter();
          else {
            if (this._timestamp >= hh + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return EO.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new bv
        }
      };
    let hv = hh => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let bh = 0; hh.length > bh; bh++) hh[bh] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return hh
    };
    Ab && !iB(Ab.crypto) && crypto.getRandomValues && (hv = hh => crypto.getRandomValues(hh));
    var bv = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (hv(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Bv;
    const xv = () => Vv().toString(),
      Vv = () => (Bv || (Bv = new uO)).generate();
    let kv = "";
    const Ov = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let vv = null;
    const Zv = {
      _is_supported() {
        if (!LB(vv)) return vv;
        if (vv = !1, ub) try {
          const hh = `__ph_cookie_support_${xv()}`;
          Zv._set(hh, "xyz"), vv = '"xyz"' === MO(hh), Zv._remove(hh)
        } catch (xh) {
          vv = !1
        }
        return vv
      },
      _error(hh) {
        sO.error("cookieStore error: " + hh)
      },
      _get: MO,
      _parse(hh) {
        let bh;
        try {
          bh = JSON.parse(Zv._get(hh)) || {}
        } catch (hh) {}
        return bh
      },
      _set(hh, bh, Bh, xh, Vh) {
        if (!ub) return !1;
        try {
          let kh = "",
            Oh = "";
          const vh = function(hh, bh) {
            if (bh) {
              let bh = function(hh) {
                let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ub;
                if (kv) return kv;
                if (!bh) return "";
                if (["localhost", "127.0.0.1"].includes(hh)) return "";
                const Bh = hh.split(".");
                let xh = Math.min(Bh.length, 8);
                const Vh = "dmn_chk_" + xv();
                for (; !kv && xh--;) {
                  const hh = Bh.slice(xh).join("."),
                    kh = Vh + "=1;domain=." + hh + ";path=/";
                  bh.cookie = kh + ";max-age=3", bh.cookie.includes(Vh) && (bh.cookie = kh + ";max-age=0", kv = hh)
                }
                return kv
              }(hh);
              if (!bh) {
                const Bh = (hh => {
                  const bh = hh.match(Ov);
                  return bh ? bh[0] : ""
                })(hh);
                Bh !== bh && sO.info("Warning: cookie subdomain discovery mismatch", Bh, bh), bh = Bh
              }
              return bh ? "; domain=." + bh : ""
            }
            return ""
          }(ub.location.hostname, xh);
          if (Bh) {
            const hh = new Date;
            hh.setTime(hh.getTime() + 864e5 * Bh), kh = "; expires=" + hh.toUTCString()
          }
          Vh && (Oh = "; secure");
          const Zh = hh + "=" + encodeURIComponent(JSON.stringify(bh)) + kh + "; SameSite=Lax; path=/" + vh + Oh;
          return Zh.length > 3686.4 && sO.warn("cookieStore warning: large cookie, len=" + Zh.length), ub.cookie = Zh, !0
        } catch (hh) {
          return !1
        }
      },
      _remove(hh, bh) {
        if ((null == ub ? void 0 : ub.cookie) && (!bh || !LB(MO(hh)))) try {
          Zv._set(hh, "", -1, bh)
        } catch (hh) {
          return
        }
      }
    };
    let Rv = null;
    const nv = {
        _is_supported() {
          if (!LB(Rv)) return Rv;
          let hh = !0;
          if (iB(Ab)) hh = !1;
          else try {
            const bh = "__mplssupport__";
            nv._set(bh, "xyz"), '"xyz"' !== nv._get(bh) && (hh = !1), nv._remove(bh)
          } catch (Vh) {
            hh = !1
          }
          return hh || sO.error("localStorage unsupported; falling back to cookie store"), Rv = hh, hh
        },
        _error(hh) {
          sO.error("localStorage error: " + hh)
        },
        _get(hh) {
          try {
            return null == Ab ? void 0 : Ab.localStorage.getItem(hh)
          } catch (hh) {
            nv._error(hh)
          }
          return null
        },
        _parse(hh) {
          try {
            return JSON.parse(nv._get(hh)) || {}
          } catch (hh) {}
          return null
        },
        _set(hh, bh) {
          try {
            return null == Ab || Ab.localStorage.setItem(hh, JSON.stringify(bh)), !0
          } catch (hh) {
            nv._error(hh)
          }
          return !1
        },
        _remove(hh) {
          try {
            null == Ab || Ab.localStorage.removeItem(hh)
          } catch (hh) {
            nv._error(hh)
          }
        }
      },
      ov = [th, vh, Th, Zh, Kh, oh, nh, Rh, fh],
      Wv = [Yh, ih, Eh, uh, Yb, ib, Ih, Kb],
      Tv = hh => hh + "_cpm",
      Hv = ["__proto__", "constructor", "prototype"],
      tv = hh => {
        if (!lB(hh)) return {};
        const bh = {};
        return Object.keys(hh).forEach((Bh => {
          -1 === Hv.indexOf(Bh) && (bh[Bh] = hh[Bh])
        })), bh
      },
      fv = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Bh = {};
        return [...Wv, ...bh].forEach((bh => {
          const xh = hh[bh];
          iB(xh) || LB(xh) || "" === xh || (Bh[bh] = xh)
        })), Bh
      },
      Xv = hh => {
        let bh = 5381,
          Bh = 2166136261;
        for (let xh = 0; hh.length > xh; xh++) {
          const Vh = hh.charCodeAt(xh);
          bh = 33 * bh ^ Vh, Bh = Math.imul(Bh ^ Vh, 16777619)
        }
        return hh.length.toString(36) + "." + (bh >>> 0).toString(36) + "." + (Bh >>> 0).toString(36)
      },
      Kv = (hh, bh) => ({
        p: bh,
        f: Xv(JSON.stringify(hh))
      }),
      mv = (hh, bh) => {
        if (!bh) return {
          properties: [],
          isValid: !1
        };
        try {
          const Bh = Zv._parse(Tv(hh)),
            xh = (null == Bh ? void 0 : Bh.f) === Xv(bh) && mB(Bh.p);
          return {
            properties: xh ? Bh.p : [],
            isValid: xh
          }
        } catch (hh) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      wv = (hh, bh) => bh + "|" + (Zv._get(Tv(hh)) || ""),
      lv = {},
      Cv = {
        _is_supported: () => !0,
        _error(hh) {
          sO.error("memoryStorage error: " + hh)
        },
        _get: hh => hh in lv ? lv[hh] : null,
        _parse: hh => hh in lv ? lv[hh] : null,
        _set: (hh, bh) => (lv[hh] = bh, !0),
        _remove(hh) {
          delete lv[hh]
        }
      };
    let iv = null;
    const Yv = {
      _is_supported() {
        if (!LB(iv)) return iv;
        if (iv = !0, iB(Ab)) iv = !1;
        else try {
          const hh = "__support__";
          Yv._set(hh, "xyz"), '"xyz"' !== Yv._get(hh) && (iv = !1), Yv._remove(hh)
        } catch (xh) {
          iv = !1
        }
        return iv
      },
      _error(hh) {
        sO.error("sessionStorage error: ", hh)
      },
      _get(hh) {
        try {
          return null == Ab ? void 0 : Ab.sessionStorage.getItem(hh)
        } catch (hh) {
          Yv._error(hh)
        }
        return null
      },
      _parse(hh) {
        try {
          return JSON.parse(Yv._get(hh)) || null
        } catch (hh) {}
        return null
      },
      _set(hh, bh) {
        try {
          return null == Ab || Ab.sessionStorage.setItem(hh, JSON.stringify(bh)), !0
        } catch (hh) {
          Yv._error(hh)
        }
        return !1
      },
      _remove(hh) {
        try {
          null == Ab || Ab.sessionStorage.removeItem(hh)
        } catch (hh) {
          Yv._error(hh)
        }
      }
    };
    var Qv = class {
      constructor(hh) {
        this._instance = hh
      }
      get _config() {
        return this._instance.config
      }
      get consent() {
        return this._getDnt() ? 0 : this._storedConsent
      }
      isOptedOut() {
        return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
      }
      isOptedIn() {
        return !this.isOptedOut()
      }
      isExplicitlyOptedOut() {
        return 0 === this.consent
      }
      isRejected() {
        return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
      }
      optInOut(hh) {
        this.JBh._set(this._storageKey, hh ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.JBh._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: hh,
          opt_out_capturing_cookie_prefix: bh,
          consent_persistence_name: Bh
        } = this._instance.config;
        return Bh || (bh ? bh + hh : "__ph_opt_in_out_" + hh)
      }
      get _storedConsent() {
        const hh = this.JBh._get(this._storageKey);
        return cB(hh) ? 1 : WB(DB, hh) ? 0 : -1
      }
      get JBh() {
        const hh = this._config.opt_out_capturing_persistence_type,
          bh = "localStorage" === hh ? nv : Zv,
          Bh = bh._is_supported() ? bh : Cv;
        if (!this._persistentStore || this._persistentStore !== Bh) {
          this._persistentStore = Bh;
          const bh = "localStorage" === hh ? Zv : nv;
          bh._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(cB(bh._get(this._storageKey))), bh._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Eb ? void 0 : Eb.doNotTrack, null == Eb ? void 0 : Eb.msDoNotTrack, vB.doNotTrack, null == Eb ? void 0 : Eb.globalPrivacyControl].some((hh => cB(hh)))
      }
    };

    function Lv(hh, bh) {
      var Bh;
      const xh = null == hh || null === (Bh = hh.config) || void 0 === Bh ? void 0 : Bh.get_current_url;
      if (!wB(xh)) return bh;
      try {
        const hh = xh(bh);
        return YB(hh) && hh ? hh : bh
      } catch (hh) {
        return sO.error("Error in get_current_url, falling back to window.location.href", hh), bh
      }
    }

    function pv(hh) {
      var bh;
      return hh instanceof Element && ("__POSTHOG_TOOLBAR__" === hh.id || !!(null === (bh = hh.closest) || void 0 === bh ? void 0 : bh.call(hh, ".toolbar-global-fade-container")))
    }

    function dv(hh) {
      return !!hh && 1 === hh.nodeType
    }

    function Iv(hh, bh) {
      return !!hh && !!hh.tagName && hh.tagName.toLowerCase() === bh.toLowerCase()
    }

    function Jv(hh) {
      return !!hh && 3 === hh.nodeType
    }

    function Sv(hh) {
      return !!hh && 11 === hh.nodeType && dv(hh.host)
    }

    function av(hh) {
      return hh ? TB(hh).split(/\s+/) : []
    }

    function Nv(hh, bh) {
      const Bh = function(hh) {
        var bh;
        const Bh = null == Ab || null === (bh = Ab.location) || void 0 === bh ? void 0 : bh.href;
        return iB(Bh) ? void 0 : Lv(hh, Bh)
      }(bh);
      return !!(Bh && hh && hh.some((hh => Bh.match(hh))))
    }

    function gv(hh) {
      let bh = "";
      switch (typeof hh.className) {
        case "string":
          bh = hh.className;
          break;
        case "object":
          bh = (hh.className && "baseVal" in hh.className ? hh.className.baseVal : null) || hh.getAttribute("class") || "";
          break;
        default:
          bh = ""
      }
      return av(bh)
    }

    function Fv(hh) {
      return pB(hh) ? null : TB(hh).split(/(\s+)/).filter((hh => TZ(hh))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function sv(hh) {
      let bh = "";
      return VZ(hh) && !kZ(hh) && hh.childNodes && hh.childNodes.length && cO(hh.childNodes, (function(hh) {
        var Bh;
        Jv(hh) && hh.textContent && (bh += null !== (Bh = Fv(hh.textContent)) && void 0 !== Bh ? Bh : "")
      })), TB(bh)
    }

    function qv(hh) {
      var bh;
      return iB(hh.target) ? hh.srcElement || null : (null === (bh = hh.target) || void 0 === bh ? void 0 : bh.shadowRoot) ? hh.composedPath()[0] || null : hh.target || null
    }
    const zv = ["a", "button", "form", "input", "select", "textarea", "label"];

    function cv(hh, bh) {
      const Bh = hh.matches || hh.matchesSelector || hh.msMatchesSelector || hh.mozMatchesSelector || hh.webkitMatchesSelector || hh.oMatchesSelector;
      try {
        return !!Bh && Bh.call(hh, bh)
      } catch (hh) {
        return !1
      }
    }

    function Dv(hh, bh) {
      if (iB(bh)) return !0;
      for (const Bh of hh)
        if (bh.some((hh => cv(Bh, hh)))) return !0;
      return !1
    }

    function jv(hh) {
      const bh = hh.parentNode;
      return !(!bh || !dv(bh)) && bh
    }
    const ev = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Gv = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      yv = [...Gv, "+", "-", "\u2212", "\u2013"],
      Pv = yv.length + 10,
      rv = ["button", "a", "input", "select", "textarea", "label"],
      Uv = ["button", "link", "tab", "menuitem", "option"],
      Av = (hh, bh) => /[a-z0-9]/i.test(bh) ? WB(yv, bh) ? new RegExp(`\\b${bh}\\b`).test(hh) : hh.includes(bh) : hh === bh,
      Mv = hh => WB(rv, hh.tagName.toLowerCase()) || WB(Uv, (hh.getAttribute("role") || "").toLowerCase());

    function Ev(hh) {
      let bh = "",
        Bh = "";
      const xh = hh => {
        dv(hh) && VZ(hh) && !kZ(hh) && (bh += ` ${sv(hh)}`, Bh = Bh || hh.getAttribute("aria-label") || "", cO(hh.childNodes, xh))
      };
      xh(hh), bh = TB(bh.replace(/\s+/g, " "));
      const Vh = (TZ(bh) ? bh : "").toLowerCase(),
        kh = hh.getAttribute("aria-label") || (Vh ? "" : Bh);
      return {
        safeText: Vh,
        ariaLabel: TB(kh).toLowerCase()
      }
    }
    const uv = [".ph-no-rageclick", ".ph-no-capture"],
      hZ = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function bZ(hh, bh) {
      if (!Ab || BZ(hh)) return !1;
      let Bh, xh, Vh;
      var kh, Oh;
      if (JB(bh) ? (Bh = !!bh && uv, xh = void 0, Vh = !1) : (Bh = null !== (kh = null == bh ? void 0 : bh.css_selector_ignorelist) && void 0 !== kh ? kh : uv, xh = null == bh ? void 0 : bh.content_ignorelist, Vh = null !== (Oh = null == bh ? void 0 : bh.ignore_text_selection) && void 0 !== Oh && Oh), !1 === Bh) return !1;
      if (Vh && function(hh) {
          return !(!hh || !dv(hh)) && (!!Iv(hh, "textarea") || (Iv(hh, "input") ? WB(hZ, (hh.getAttribute("type") || "").toLowerCase()) : function(hh) {
            var bh;
            if (hh.isContentEditable) return !0;
            const Bh = null === (bh = hh.getAttribute) || void 0 === bh ? void 0 : bh.call(hh, "contenteditable");
            return "true" === Bh || "" === Bh
          }(hh)))
        }(hh)) return !1;
      const {
        targetElementList: vh
      } = xZ(hh, !1);
      return !(xh && function(hh, bh) {
        let Bh, {
          safeText: xh,
          ariaLabel: Vh
        } = bh;
        if (!0 === hh) Bh = Gv;
        else {
          if (!mB(hh)) return !1;
          if (hh.length > Pv) return sO.error(`[PostHog] content_ignorelist array cannot exceed ${Pv} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Bh = hh.map((hh => hh.toLowerCase()))
        }
        return Bh.some((hh => Av(xh, hh) || Av(Vh, hh)))
      }(xh, function(hh, bh) {
        for (const Bh of bh)
          if (Mv(Bh)) return Ev(Bh);
        for (const Bh of bh) {
          try {
            if ("pointer" !== (null == Ab ? void 0 : Ab.getComputedStyle(Bh).getPropertyValue("cursor"))) break
          } catch (hh) {
            break
          }
          const bh = Ev(Bh);
          if (bh.safeText || bh.ariaLabel) return bh
        }
        return Ev(hh)
      }(hh, vh)) || Dv(vh, Bh))
    }
    const BZ = hh => !hh || Iv(hh, "html") || !dv(hh),
      xZ = (hh, bh) => {
        if (!Ab || BZ(hh)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Bh = !1;
        const xh = [hh];
        let Vh = hh;
        for (; Vh.parentNode && !Iv(Vh, "body");) {
          if (Sv(Vh.parentNode)) {
            xh.push(Vh.parentNode.host), Vh = Vh.parentNode.host;
            continue
          }
          const kh = jv(Vh);
          if (!kh) break;
          if (bh || zv.indexOf(kh.tagName.toLowerCase()) > -1) Bh = !0;
          else try {
            const hh = Ab.getComputedStyle(kh);
            hh && "pointer" === hh.getPropertyValue("cursor") && (Bh = !0)
          } catch (hh) {}
          xh.push(kh), Vh = kh
        }
        return {
          parentIsUsefulElement: Bh,
          targetElementList: xh
        }
      };

    function VZ(hh) {
      const bh = new Set;
      let Bh = 0;
      for (let kh = hh; kh.parentNode && !Iv(kh, "body"); kh = kh.parentNode) {
        if (Bh++ >= 1e3 || bh.has(kh)) return !1;
        bh.add(kh);
        const hh = gv(kh);
        if (WB(hh, "ph-sensitive") || WB(hh, "ph-no-capture")) return !1
      }
      if (WB(gv(hh), "ph-include")) return !0;
      const xh = hh.type || "";
      if (YB(xh)) switch (xh.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Vh = hh.name || hh.id || "";
      return !YB(Vh) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Vh.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function kZ(hh) {
      return !!(Iv(hh, "input") && !["button", "checkbox", "submit", "reset"].includes(hh.type) || Iv(hh, "select") || Iv(hh, "textarea") || "true" === hh.getAttribute("contenteditable"))
    }
    const OZ = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      vZ = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      ZZ = [16, 15, 14, 13],
      RZ = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      nZ = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      oZ = /[0-9A-Za-z_]/;

    function WZ(hh) {
      let bh = 0,
        Bh = !1;
      for (let xh = hh.length - 1; xh >= 0; xh--) {
        let Vh = hh.charCodeAt(xh) - 48;
        Bh && (Vh *= 2, Vh > 9 && (Vh -= 9)), bh += Vh, Bh = !Bh
      }
      return bh % 10 == 0
    }

    function TZ(hh) {
      let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (pB(hh)) return !1;
      if (YB(hh)) {
        if (hh = TB(hh), bh ? OZ.test((hh || "").replace(/[- ]/g, "")) : function(hh) {
            let bh;
            for (vZ.lastIndex = 0; bh = vZ.exec(hh);) {
              const hh = bh[2];
              if (!hh) continue;
              const Bh = hh.replace(/[- ]/g, "");
              for (let bh = 0; Bh.length > bh; bh++)
                for (const hh of ZZ) {
                  const xh = bh + hh;
                  if (Bh.length >= xh) {
                    const hh = Bh.slice(bh, xh);
                    if (OZ.test(hh) && WZ(hh)) return !0
                  }
                }
            }
            return !1
          }(hh)) return !1;
        if (bh ? RZ.test(hh) : function(hh) {
            let bh;
            for (nZ.lastIndex = 0; bh = nZ.exec(hh);) {
              const hh = bh[1],
                Bh = bh[3];
              if (!(hh && Bh && oZ.test(hh) && oZ.test(Bh))) return !0
            }
            return !1
          }(hh)) return !1
      }
      return !0
    }

    function HZ(hh) {
      let bh = sv(hh);
      return bh = `${bh} ${tZ(hh)}`.trim(), TZ(bh) ? bh : ""
    }

    function tZ(hh) {
      let bh = "";
      return hh && hh.childNodes && hh.childNodes.length && cO(hh.childNodes, (function(hh) {
        var Bh;
        if (hh && "span" === (null === (Bh = hh.tagName) || void 0 === Bh ? void 0 : Bh.toLowerCase())) try {
          const Bh = sv(hh);
          bh = `${bh} ${Bh}`.trim(), hh.childNodes && hh.childNodes.length && (bh = `${bh} ${tZ(hh)}`.trim())
        } catch (hh) {
          sO.error("[AutoCapture]", hh)
        }
      })), bh
    }

    function fZ(hh) {
      return hh.replace(/"|\\"/g, '\\"')
    }

    function XZ(hh) {
      const bh = hh.attr__class;
      if (bh) return mB(bh) ? bh : av(bh)
    }
    const KZ = qO("[Dead Clicks]"),
      mZ = () => !0,
      wZ = hh => {
        var bh;
        const Bh = !!(null === (bh = hh.instance.persistence) || void 0 === bh ? void 0 : bh.get_property(ch)),
          xh = hh.instance.config.capture_dead_clicks;
        return JB(xh) ? xh : !!lB(xh) || Bh
      };
    var lZ = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(hh, bh, Bh) {
        this.instance = hh, this.isEnabled = bh, this.onCapture = Bh, this.startIfEnabledOrStop()
      }
      onRemoteConfig(hh) {
        if (!hh.ok) return;
        const bh = hh.config;
        "captureDeadClicks" in bh && (this.instance.persistence && this.instance.persistence.register({
          [ch]: bh.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(hh) {
        var bh, Bh, xh;
        (null === (bh = vB.__PosthogExtensions__) || void 0 === bh ? void 0 : bh.initDeadClicksAutocapture) ? hh(): null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (xh = Bh.loadExternalDependency) || void 0 === xh || xh.call(Bh, this.instance, "dead-clicks-autocapture", (bh => {
          bh ? KZ.error("failed to load script", bh) : hh()
        }))
      }
      _start() {
        var hh;
        if (ub) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (hh = vB.__PosthogExtensions__) || void 0 === hh ? void 0 : hh.initDeadClicksAutocapture)) {
            const hh = lB(this.instance.config.capture_dead_clicks) ? KV({}, this.instance.config.capture_dead_clicks) : {};
            hh.__onCapture = this.onCapture, this.onCapture && (hh.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = vB.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, hh), this._lazyLoadedDeadClicksAutocapture.start(ub), KZ.info("starting...")
          }
        } else KZ.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, KZ.info("stopping..."))
      }
    };
    const CZ = qO("[SegmentIntegration]");

    function iZ(hh, bh) {
      let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const xh = hh.config.segment;
      if (!xh) return bh();
      const {
        analytics: Vh,
        filterProperties: kh
      } = (hh => wB(hh.register))(Oh = xh) ? {
        analytics: Oh
      } : Oh;
      var Oh;
      ! function(hh, bh, Bh, xh) {
        const Vh = bh => {
            const Vh = () => bh.anonymousId() || xv();
            hh.config.get_device_id = Vh, xh && bh.id() && (hh.register({
              distinct_id: bh.id(),
              $device_id: Vh()
            }), hh.persistence.set_property(Kb, jb)), Bh(xh ? void 0 : bh.anonymousId() || void 0)
          },
          kh = bh.user();
        "then" in kh && wB(kh.then) ? kh.then(Vh) : Vh(kh)
      }(hh, Vh, (Bh => {
        Vh.register(function(hh, bh) {
          let {
            filterProperties: Bh
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || CZ.warn("This browser does not have Promise support, and can not use the segment integration");
          const xh = (xh, Vh) => {
            if (!Vh) return xh;
            const kh = !!bh && xh.event.anonymousId === bh && !xh.event.userId;
            kh || xh.event.userId || xh.event.anonymousId === hh.get_distinct_id() || (CZ.info("No userId set, resetting PostHog"), hh.reset()), kh || (bh = void 0), xh.event.userId && xh.event.userId !== hh.get_distinct_id() && (CZ.info("UserId set, identifying with PostHog"), hh.identify(xh.event.userId));
            let Oh = hh.calculateEventProperties(Vh, xh.event.properties);
            if (!pB(Bh)) {
              const hh = xh.event.properties || {},
                bh = {};
              for (const Bh of Object.keys(Oh)) XB.call(hh, Bh) || (bh[Bh] = Oh[Bh]);
              const Vh = ((hh, bh) => {
                const Bh = mB(hh) ? hh : [hh];
                let xh = KV({}, bh);
                for (const Vh of Bh) try {
                  if (xh = Vh(xh), pB(xh)) return null
                } catch (hh) {
                  return CZ.error("Error in Segment filterProperties:", hh), null
                }
                return xh
              })(Bh, bh);
              if (pB(Vh)) return xh;
              Oh = Vh
            }
            return xh.event.properties = Object.assign({}, Oh, xh.event.properties), xh
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: hh => xh(hh, hh.event.event),
            page: hh => xh(hh, yb),
            identify: hh => xh(hh, rb),
            screen: hh => xh(hh, "$screen")
          }
        }(hh, Bh, {
          filterProperties: kh
        })).then((() => {
          bh()
        }), (hh => {
          CZ.error("Failed to register the Segment integration", hh), bh()
        }))
      }), Bh)
    }
    const YZ = "posthog-js";

    function QZ(hh) {
      let {
        organization: bh,
        projectId: Bh,
        prefix: xh,
        severityAllowList: Vh = ["error"],
        sendExceptionsToPostHog: kh = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Oh => {
        var vh, Zh, Rh, nh, oh;
        if ("*" !== Vh && !Vh.includes(Oh.level) || !hh.__loaded) return Oh;
        Oh.tags || (Oh.tags = {});
        const Wh = hh.requestRouter.endpointFor("ui", `/project/${hh.config.token}/person/${hh.get_distinct_id()}`);
        Oh.tags["PostHog Person URL"] = Wh, hh.sessionRecordingStarted() && (Oh.tags["PostHog Recording URL"] = hh.get_session_replay_url({
          withTimestamp: !0
        }));
        const Th = (null === (vh = Oh.exception) || void 0 === vh ? void 0 : vh.values) || [],
          Hh = Th.map((hh => KV(KV({}, hh), {}, {
            stacktrace: hh.stacktrace ? KV(KV({}, hh.stacktrace), {}, {
              type: "raw",
              frames: (hh.stacktrace.frames || []).map((hh => KV(KV({}, hh), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          th = {
            $exception_message: (null === (Zh = Th[0]) || void 0 === Zh ? void 0 : Zh.value) || Oh.message,
            $exception_type: null === (Rh = Th[0]) || void 0 === Rh ? void 0 : Rh.type,
            $exception_level: Oh.level,
            $exception_list: Hh,
            $sentry_event_id: Oh.event_id,
            $sentry_exception: Oh.exception,
            $sentry_exception_message: (null === (nh = Th[0]) || void 0 === nh ? void 0 : nh.value) || Oh.message,
            $sentry_exception_type: null === (oh = Th[0]) || void 0 === oh ? void 0 : oh.type,
            $sentry_tags: Oh.tags
          };
        var fh;
        return bh && Bh && (th.$sentry_url = (xh || "https://sentry.io/organizations/") + bh + "/issues/?project=" + Bh + "&query=" + Oh.event_id), kh && (null === (fh = hh.exceptions) || void 0 === fh || fh.sendExceptionEvent(th)), Oh
      }
    }
    var LZ = class {
        constructor(hh, bh, Bh, xh, Vh, kh) {
          this.name = YZ, this.setupOnce = function(Oh) {
            Oh(QZ(hh, {
              organization: bh,
              projectId: Bh,
              prefix: xh,
              severityAllowList: Vh,
              sendExceptionsToPostHog: null == kh || kh
            }))
          }
        }
      },
      pZ = class {
        constructor(hh) {
          this._onSessionIdChange = (hh, bh, Bh) => {
            Bh && (Bh.noSessionId || Bh.activityTimeout || Bh.sessionPastMaximumLength || Bh.crossTabAdoption) && (sO.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: hh,
              changeReason: Bh
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = hh, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var hh;
          this._unsubscribeSessionId = null === (hh = this._instance.sessionManager) || void 0 === hh ? void 0 : hh.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var hh;
          null === (hh = this._unsubscribeSessionId) || void 0 === hh || hh.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(hh, bh) {
          var Bh;
          const xh = this._previousPageViewProperties(hh, bh);
          return this._currentPageview = {
            pathname: null !== (Bh = null == Ab ? void 0 : Ab.location.pathname) && void 0 !== Bh ? Bh : "",
            pageViewId: bh,
            timestamp: hh
          }, this._instance.scrollManager.resetContext(), xh
        }
        doPageLeave(hh) {
          var bh;
          return this._previousPageViewProperties(hh, null === (bh = this._currentPageview) || void 0 === bh ? void 0 : bh.pageViewId)
        }
        doEvent() {
          var hh;
          return {
            $pageview_id: null === (hh = this._currentPageview) || void 0 === hh ? void 0 : hh.pageViewId
          }
        }
        _previousPageViewProperties(hh, bh) {
          const Bh = this._currentPageview;
          if (!Bh) return {
            $pageview_id: bh
          };
          let xh = {
            $pageview_id: bh,
            $prev_pageview_id: Bh.pageViewId
          };
          const Vh = this._instance.scrollManager.getContext();
          if (Vh && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: hh,
              lastScrollY: bh,
              maxScrollY: Bh,
              maxContentHeight: kh,
              lastContentY: Oh,
              maxContentY: vh
            } = Vh;
            if (!(iB(hh) || iB(bh) || iB(Bh) || iB(kh) || iB(Oh) || iB(vh))) {
              hh = Math.ceil(hh), bh = Math.ceil(bh), Bh = Math.ceil(Bh), kh = Math.ceil(kh), Oh = Math.ceil(Oh), vh = Math.ceil(vh);
              const Vh = hh > 1 ? rB(bh / hh, 0, 1, sO) : 1,
                Zh = hh > 1 ? rB(Bh / hh, 0, 1, sO) : 1,
                Rh = kh > 1 ? rB(Oh / kh, 0, 1, sO) : 1,
                nh = kh > 1 ? rB(vh / kh, 0, 1, sO) : 1;
              xh = DO(xh, {
                $prev_pageview_last_scroll: bh,
                $prev_pageview_last_scroll_percentage: Vh,
                $prev_pageview_max_scroll: Bh,
                $prev_pageview_max_scroll_percentage: Zh,
                $prev_pageview_last_content: Oh,
                $prev_pageview_last_content_percentage: Rh,
                $prev_pageview_max_content: vh,
                $prev_pageview_max_content_percentage: nh
              })
            }
          }
          return Bh.pathname && (xh.$prev_pageview_pathname = Bh.pathname), Bh.timestamp && (xh.$prev_pageview_duration = (hh.getTime() - Bh.timestamp.getTime()) / 1e3), xh
        }
      };
    const dZ = ["flags", "surveys"],
      IZ = {
        [Ch]: {
          exposure: "hidden"
        },
        [Lh]: {
          exposure: "hidden"
        },
        [ph]: {
          exposure: "hidden"
        },
        [ah]: {
          exposure: "hidden"
        },
        [Ih]: {
          exposure: "hidden"
        },
        [Sh]: {
          exposure: "hidden"
        },
        [Nh]: {
          exposure: "event"
        },
        [gh]: {
          exposure: "hidden"
        },
        [jh]: {
          exposure: "hidden"
        },
        [Fh]: {
          exposure: "event"
        },
        [sh]: {
          exposure: "hidden"
        },
        [qh]: {
          exposure: "event"
        },
        [zh]: {
          exposure: "event"
        },
        [ch]: {
          exposure: "event"
        },
        [Dh]: {
          exposure: "hidden"
        },
        [eh]: {
          exposure: "event"
        },
        [Gh]: {
          exposure: "hidden"
        },
        [yh]: {
          exposure: "hidden"
        },
        [Eh]: {
          exposure: "hidden"
        },
        [uh]: {
          exposure: "event"
        },
        [Ph]: {
          exposure: "event",
          shouldSkipFromEventProperties: hh => LB(hh)
        },
        [hb]: {
          exposure: "event"
        },
        [bb]: {
          exposure: "event"
        },
        [Bb]: {
          exposure: "event"
        },
        [xb]: {
          exposure: "event"
        },
        [Vb]: {
          exposure: "hidden"
        },
        [Th]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [vh]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Oh]: {
          exposure: "hidden"
        },
        [Zh]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Kh]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [oh]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Wh]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [mh]: {
          exposure: "hidden"
        },
        [wh]: {
          exposure: "hidden"
        },
        [th]: {
          exposure: "hidden"
        },
        [Hh]: {
          exposure: "hidden"
        },
        [Ob]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [vb]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Zb]: {
          exposure: "event"
        },
        [Rb]: {
          exposure: "hidden"
        },
        [nb]: {
          exposure: "hidden"
        },
        [ob]: {
          exposure: "hidden"
        },
        [Wb]: {
          exposure: "hidden"
        },
        [Tb]: {
          exposure: "hidden"
        },
        [Hb]: {
          exposure: "event"
        },
        [tb]: {
          exposure: "event"
        },
        [fb]: {
          exposure: "event"
        },
        [Xb]: {
          exposure: "event"
        },
        [fh]: {
          exposure: "hidden"
        },
        [Xh]: {
          exposure: "hidden"
        },
        [kb]: {
          exposure: "event"
        },
        [Rh]: {
          exposure: "hidden"
        },
        [nh]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Kb]: {
          exposure: "hidden"
        },
        [mb]: {
          exposure: "hidden"
        },
        [wb]: {
          exposure: "hidden"
        },
        [lb]: {
          exposure: "hidden"
        },
        [Cb]: {
          exposure: "hidden"
        },
        [ib]: {
          exposure: "hidden"
        },
        [Yb]: {
          exposure: "hidden"
        },
        [rh]: {
          exposure: "event"
        },
        [Uh]: {
          exposure: "event"
        },
        [Ah]: {
          exposure: "event"
        },
        [Mh]: {
          exposure: "event"
        },
        [pb]: {
          exposure: "event"
        },
        [db]: {
          exposure: "event"
        },
        [Ib]: {
          exposure: "hidden"
        },
        [Jb]: {
          exposure: "hidden"
        },
        [Sb]: {
          exposure: "hidden"
        },
        [ab]: {
          exposure: "hidden"
        },
        [Nb]: {
          exposure: "hidden"
        },
        [gb]: {
          exposure: "hidden"
        },
        [Fb]: {
          exposure: "hidden"
        },
        [sb]: {
          exposure: "hidden"
        },
        [qb]: {
          exposure: "hidden"
        },
        [zb]: {
          exposure: "event"
        }
      },
      JZ = [
        ["$posthog_sr_group_event_trigger_", {
          exposure: "hidden"
        }],
        ["$posthog_sr_group_url_trigger_", {
          exposure: "hidden"
        }],
        ["$posthog_sr_group_sampling_", {
          exposure: "hidden"
        }]
      ],
      SZ = hh => {
        const bh = IZ[hh];
        if (bh) return bh;
        for (const [Bh, xh] of JZ)
          if (0 === hh.indexOf(Bh)) return xh
      };

    function aZ() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (xh) {
        return
      }
    }
    const NZ = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (xh) {
          return !1
        }
      },
      gZ = (hh, bh) => hh >= bh && NZ(),
      FZ = (hh, bh, Bh, xh) => {
        if (0 === hh) {
          if (NZ()) {
            const hh = bh + 1;
            return hh === Bh && xh(), hh
          }
          return bh
        }
        return 0
      },
      sZ = (hh, bh) => {
        try {
          let Bh;
          return JSON.stringify(hh, ((hh, bh) => {
            var xh;
            return FB(bh) ? (null !== (xh = Bh) && void 0 !== xh || (Bh = new WeakMap), Bh.has(bh) || Bh.set(bh, yO(bh)), Bh.get(bh)) : "bigint" == typeof bh ? bh.toString() : bh
          }), bh)
        } catch (bh) {
          return tB(hh)
        }
      },
      qZ = hh => {
        const bh = null == ub ? void 0 : ub.createElement("a");
        return iB(bh) ? null : (bh.href = hh, bh)
      },
      zZ = function(hh, bh) {
        const Bh = ((hh.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let xh;
        for (let Vh = 0; Bh.length > Vh; Vh++) {
          const hh = Bh[Vh].split("=");
          if (hh[0] === bh) {
            xh = hh;
            break
          }
        }
        if (!mB(xh) || 2 > xh.length) return "";
        {
          let hh = xh[1];
          try {
            hh = decodeURIComponent(hh)
          } catch (bh) {
            sO.error("Skipping decoding for malformed query param: " + hh)
          }
          return hh.replace(/\+/g, " ")
        }
      },
      cZ = function(hh, bh, Bh) {
        if (!hh || !bh || !bh.length) return hh;
        const xh = hh.split("#"),
          Vh = xh[1],
          kh = (xh[0] || "").split("?"),
          Oh = kh[1],
          vh = kh[0],
          Zh = (Oh || "").split("&"),
          Rh = [];
        for (let oh = 0; Zh.length > oh; oh++) {
          const hh = Zh[oh].split("=");
          mB(hh) && (bh.includes(hh[0]) ? Rh.push(hh[0] + "=" + Bh) : Rh.push(Zh[oh]))
        }
        let nh = vh;
        return null != Oh && (nh += "?" + Rh.join("&")), null != Vh && (nh += "#" + Vh), nh
      },
      DZ = function(hh, bh) {
        const Bh = hh.match(new RegExp(bh + "=([^&]*)"));
        return Bh ? Bh[1] : null
      },
      jZ = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      eZ = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...jZ],
      GZ = "<masked>",
      yZ = ["li_fat_id"];

    function PZ(hh, bh, Bh) {
      if (!ub) return {};
      const xh = bh ? [...jZ, ...Bh || []] : [],
        Vh = rZ(cZ(ub.URL, xh, GZ), hh),
        kh = function() {
          const hh = {};
          return cO(yZ, (function(bh) {
            const Bh = MO(bh);
            hh[bh] = Bh || null
          })), hh
        }();
      return DO(kh, Vh)
    }

    function rZ(hh, bh) {
      const Bh = eZ.concat(bh || []),
        xh = {};
      return cO(Bh, (function(bh) {
        const Bh = zZ(hh, bh);
        xh[bh] = Bh || null
      })), xh
    }

    function UZ(hh) {
      const bh = function(hh) {
          return hh ? 0 === hh.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === hh.search("https?://(.*)bing.com") ? "bing" : 0 === hh.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === hh.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(hh),
        Bh = "yahoo" != bh ? "q" : "p",
        xh = {};
      if (!LB(bh)) {
        xh.$search_engine = bh;
        const hh = ub ? zZ(ub.referrer, Bh) : "";
        hh.length && (xh.ph_keyword = hh)
      }
      return xh
    }

    function AZ() {
      return navigator.language || navigator.userLanguage
    }

    function MZ() {
      const hh = AZ();
      return "string" == typeof hh ? hh.split("-")[0] : void 0
    }
    const EZ = "$direct";

    function uZ() {
      return (null == ub ? void 0 : ub.referrer) || EZ
    }

    function hR(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const xh = hh ? [...jZ, ...bh || []] : [],
        Vh = Bh ? nV(null == hB ? void 0 : hB.href) : null == hB ? void 0 : hB.href,
        kh = null == Vh ? void 0 : Vh.substring(0, 1e3);
      return {
        r: uZ().substring(0, 1e3),
        u: kh ? cZ(kh, xh, GZ) : void 0
      }
    }

    function bR(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Bh;
      const {
        r: xh,
        u: Vh
      } = hh, kh = bh ? nV(Vh) : Vh, Oh = {
        $referrer: xh,
        $referring_domain: null == xh ? void 0 : xh == EZ ? EZ : null === (Bh = qZ(xh)) || void 0 === Bh ? void 0 : Bh.host
      };
      if (kh) {
        Oh.$current_url = kh;
        const hh = qZ(kh);
        Oh.$host = null == hh ? void 0 : hh.host, Oh.$pathname = null == hh ? void 0 : hh.pathname;
        const bh = rZ(kh);
        DO(Oh, bh)
      }
      if (xh) {
        const hh = UZ(xh);
        DO(Oh, hh)
      }
      return Oh
    }

    function BR() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (xh) {
        return
      }
    }
    const xR = {
        flags: nh,
        surveys: vb
      },
      VR = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      kR = hh => `${hh}_cookie_identity_change_pending`,
      OR = hh => {
        let bh = "",
          Bh = 0;
        for (const xh of hh) {
          const hh = encodeURIComponent(JSON.stringify(xh).slice(1, -1)).length;
          if (Bh + hh > 1e3) break;
          bh += xh, Bh += hh
        }
        return bh
      },
      vR = "main",
      ZR = [Th, vh, Zh, Kh, oh, nh, Wh, th],
      RR = hh => -1 !== ZR.indexOf(hh),
      nR = [Ih, Sh],
      oR = hh => -1 !== nR.indexOf(hh),
      WR = (hh, bh) => {
        try {
          return JSON.stringify(hh) === JSON.stringify(bh)
        } catch (kh) {
          return hh === bh
        }
      },
      TR = hh => {
        if (!hh) return {};
        const bh = JSON.parse(hh);
        return lB(bh) ? bh : {}
      },
      HR = (hh, bh) => {
        cO(hh, ((Bh, xh) => {
          const Vh = SZ(xh);
          Vh && "event" !== Vh.exposure || {}.hasOwnProperty.call(bh, xh) || delete hh[xh]
        }))
      };
    var tR = class {
      constructor(hh, bh) {
        let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !hh.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = hh, this._ownsSplitStorage = Bh, this.props = {}, this._campaign_params_url = void 0, this._name = (hh => {
            let bh = "";
            return hh.token && (bh = hh.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), hh.persistence_name ? "ph_" + hh.persistence_name : "ph_" + bh + "_posthog"
          })(hh), this._disabled = hh.disable_persistence || !!bh, this.JBh = this._buildStorage(hh), this._splitStorage = this._resolveSplitStorage(hh), this.load(xh), this._markLoadedCrossTabFeatureFlagChangesPending(), hh.debug && sO.info("Persistence loaded", hh.persistence, KV({}, this.props)), this.update_config(hh, hh, bh), this.save(), Ab) {
          const hh = () => this.flush();
          UO(Ab, "beforeunload", hh, {
            capture: !1
          }), UO(Ab, "pagehide", hh, {
            capture: !1
          }), this._onStorage = hh => {
            if (this._splitStorageEligible && (!hh.storageArea || hh.storageArea === (null == Ab ? void 0 : Ab.localStorage)) && hh.key)
              if (hh.key !== this._name) {
                if (this._splitStorage) {
                  const bh = dZ.find((bh => hh.key === this._groupEntryName(bh)));
                  bh && this._syncCrossTabFeatureFlagProperties(hh.key, bh)
                }
              } else this._syncCrossTabFeatureFlagProperties(hh.key, vR)
          }, UO(Ab, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(hh) {
        Object.entries(hh).forEach((hh => {
          let [bh, Bh] = hh;
          const xh = this._pendingCrossTabFeatureFlagChanges.get(bh);
          if (!RR(bh) || !0 === xh) return;
          if (!0 === Bh) return void this._setCrossTabFeatureFlagChangesPending(bh, !0);
          const Vh = new Set(xh || []);
          Bh.forEach((hh => Vh.add(hh))), Vh.size && this._setCrossTabFeatureFlagChangesPending(bh, Vh)
        }))
      }
      onCrossTabFeatureFlagChange(hh) {
        return this._crossTabFeatureFlagHandlers.add(hh), () => this._crossTabFeatureFlagHandlers.delete(hh)
      }
      destroy() {
        this._onStorage && Ab && (Ab.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(hh, bh) {
        let Bh, xh, Vh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (xh = nv._get(hh), LB(xh)) {
            const hh = this._slotWriteState(bh);
            return hh.storageValue = null, bh !== vR && (hh.persisted = !1), !1
          }
          Bh = TR(xh)
        } catch (hh) {
          return !1
        }
        const kh = bh === vR ? Bh : nv._parse(this._name);
        if (kh && this._hasCrossTabFeatureFlagIdentityMismatch(kh)) return !1;
        const Oh = this._mergeCrossTabFeatureFlagProperties(Bh, bh, Vh);
        return bh === vR && this._splitStorage && !WR(this._partitionProps().main, Bh) || this._rememberCrossTabStorageFingerprint(Bh, bh, !0, xh), Oh
      }
      _hasCrossTabFeatureFlagIdentityMismatch(hh) {
        const bh = this.props[ih],
          Bh = hh[ih];
        return !iB(bh) && !iB(Bh) && bh !== Bh
      }
      _rememberCrossTabStorageFingerprint(hh, bh, Bh, xh) {
        const Vh = this._slotWriteState(bh);
        Vh.storageValue = xh, bh !== vR && (Vh.persisted = Bh);
        try {
          Vh.fingerprint = this._entryFingerprint(hh, bh)
        } catch (hh) {
          Vh.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(hh, bh, Bh) {
        let xh = !1;
        return ZR.forEach((Bh => {
          var Vh;
          const kh = null === (Vh = SZ(Bh)) || void 0 === Vh ? void 0 : Vh.storageGroup;
          if (bh === vR && this._splitStorage && kh || bh !== vR && kh !== bh) return;
          const Oh = Bh in hh,
            vh = this._mergePendingCrossTabFeatureFlagChanges(Bh, Oh ? hh[Bh] : void 0),
            Zh = this._pendingCrossTabFeatureFlagChanges.has(Bh) ? Bh in this.props : Oh;
          Zh === Bh in this.props && WR(vh, this.props[Bh]) || (Zh ? this._setProp(Bh, vh, !1) : this._deleteProp(Bh, !1), xh = !0)
        })), xh && Bh && this._crossTabFeatureFlagHandlers.forEach((hh => hh())), xh
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const hh = nv._get(this._name),
            bh = this._slotWriteState(vR);
          let Bh, xh = !1,
            Vh = !1;
          if (hh !== bh.storageValue)
            if (LB(hh)) bh.storageValue = null;
            else {
              if (Bh = TR(hh), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Bh), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Vh = this._mergeCrossTabFeatureFlagProperties(Bh, vR, !1), !this._splitStorage || WR(this._partitionProps().main, Bh) ? this._rememberCrossTabStorageFingerprint(Bh, vR, !0, hh) : bh.storageValue = hh, xh = !0
            } return this._splitStorage && dZ.forEach((hh => {
            const bh = nv._get(this._groupEntryName(hh)),
              kh = this._slotWriteState(hh),
              Oh = Bh || {},
              vh = xh && ZR.some((bh => {
                var Bh;
                return (null === (Bh = SZ(bh)) || void 0 === Bh ? void 0 : Bh.storageGroup) === hh && bh in Oh
              }));
            if (bh === kh.storageValue && !vh) return;
            if (LB(bh)) return kh.storageValue = null, kh.persisted = !1, void(vh && (Vh = this._mergeCrossTabFeatureFlagProperties(Oh, hh, !1) || Vh));
            const Zh = TR(bh);
            Vh = this._mergeCrossTabFeatureFlagProperties(Zh, hh, !1) || Vh, this._rememberCrossTabStorageFingerprint(Zh, hh, !0, bh)
          })), Vh
        } catch (xh) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(hh, bh) {
        this._pendingCrossTabFeatureFlagChanges.set(hh, bh);
        const Bh = SZ(hh);
        (null == Bh ? void 0 : Bh.volatile) || (this._slotWriteState((this._splitStorage ? null == Bh ? void 0 : Bh.storageGroup : void 0) || vR).fingerprint = void 0, this._markGroupDirty(hh))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ZR.forEach((hh => this._pendingCrossTabFeatureFlagChanges.set(hh, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const hh = nv._get(this._name),
            bh = TR(hh);
          this._slotWriteState(vR).storageValue = hh, ZR.forEach((hh => {
            var Bh;
            const xh = this._splitStorage ? null === (Bh = SZ(hh)) || void 0 === Bh ? void 0 : Bh.storageGroup : void 0,
              Vh = xh ? nv._get(this._groupEntryName(xh)) : null;
            if (xh) {
              const hh = this._slotWriteState(xh);
              hh.storageValue = Vh, hh.persisted = !LB(Vh)
            }
            const kh = xh && !LB(Vh) ? TR(Vh) : bh;
            hh in this.props ? this._markPendingCrossTabFeatureFlagChanges(hh, kh[hh], this.props[hh]) : hh in kh && this._setCrossTabFeatureFlagChangesPending(hh, !0)
          }))
        } catch (xh) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(hh, bh) {
        const Bh = this._pendingCrossTabFeatureFlagChanges.get(hh);
        if (!Bh) return bh;
        if (!0 === Bh) return this.props[hh];
        if ("$active_feature_flags" === hh) {
          const xh = new Set(mB(bh) ? bh : []),
            Vh = new Set(mB(this.props[hh]) ? this.props[hh] : []);
          return Bh.forEach((hh => Vh.has(hh) ? xh.add(hh) : xh.delete(hh))), Array.from(xh)
        }
        const xh = lB(bh) ? KV({}, bh) : {},
          Vh = lB(this.props[hh]) ? this.props[hh] : {};
        return Bh.forEach((hh => {
          hh in Vh ? xh[hh] = Vh[hh] : delete xh[hh]
        })), xh
      }
      _markPendingCrossTabFeatureFlagChanges(hh, bh, Bh) {
        if (!RR(hh)) return;
        const xh = this._pendingCrossTabFeatureFlagChanges.get(hh);
        if (!0 === xh) return;
        let Vh = bh;
        if (this._splitStorageEligible) try {
          var kh;
          const bh = this._splitStorage ? null === (kh = SZ(hh)) || void 0 === kh ? void 0 : kh.storageGroup : void 0,
            Bh = bh ? this._groupEntryName(bh) : this._name;
          Vh = TR(nv._get(Bh))[hh]
        } catch (hh) {}
        const Oh = new Set(xh || []);
        if ("$active_feature_flags" === hh) {
          if (!iB(bh) && !mB(bh) || !iB(Vh) && !mB(Vh) || !mB(Bh)) return void this._setCrossTabFeatureFlagChangesPending(hh, !0);
          const xh = new Set(bh || []),
            kh = new Set(Vh || []),
            vh = new Set(Bh);
          new Set([...xh, ...vh]).forEach((hh => {
            xh.has(hh) !== vh.has(hh) && Oh.add(hh)
          })), Oh.forEach((hh => {
            kh.has(hh) === vh.has(hh) && Oh.delete(hh)
          }))
        } else {
          if (!lB(Bh)) return void(WR(Vh, Bh) ? this._pendingCrossTabFeatureFlagChanges.delete(hh) : this._setCrossTabFeatureFlagChangesPending(hh, !0));
          {
            if (!iB(bh) && !lB(bh) || iB(bh) && CB(Bh) && iB(Vh)) return void this._setCrossTabFeatureFlagChangesPending(hh, !0);
            const xh = lB(bh) ? bh : {},
              kh = lB(Vh) ? Vh : {};
            new Set([...Object.keys(xh), ...Object.keys(Bh)]).forEach((hh => {
              hh in xh == hh in Bh && WR(xh[hh], Bh[hh]) || Oh.add(hh)
            })), Oh.forEach((hh => {
              hh in kh == hh in Bh && WR(kh[hh], Bh[hh]) && Oh.delete(hh)
            }))
          }
        }
        Oh.size ? this._setCrossTabFeatureFlagChangesPending(hh, Oh) : this._pendingCrossTabFeatureFlagChanges.delete(hh)
      }
      _saveDebounceMs() {
        var hh;
        const bh = null === (hh = this._config) || void 0 === hh ? void 0 : hh.persistence_save_debounce_ms;
        return dB(bh) && bh > 0 ? bh : 0
      }
      _rememberCurrentCookieProperties(hh) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (hh) try {
            const bh = fv(hh, this._config.cookie_persisted_properties || []),
              Bh = Kv(bh, this._config.cookie_persisted_properties || []),
              xh = JSON.stringify(bh) + "|" + JSON.stringify(Bh),
              Vh = Zv._get(this._name) || void 0;
            Vh && wv(this._name, Vh) === xh && (this._lastSeenCookiePropertiesFingerprint = xh, this._lastSeenMainCookieValue = Vh)
          } catch (hh) {} else try {
            const hh = Zv._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = hh ? wv(this._name, hh) : void 0, this._lastSeenMainCookieValue = hh
          } catch (hh) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(hh) {
        let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Bh || this._cookieSyncSuppressed || !hh.cookieWinsOnConflict || "localstorage+cookie" !== hh.persistence.toLowerCase()) return !1;
        try {
          bh = Zv._get(this._name) || void 0
        } catch (hh) {}
        if (!bh || bh === this._lastSeenMainCookieValue) return !1;
        const xh = wv(this._name, bh);
        let Vh;
        try {
          Vh = tv(JSON.parse(bh))
        } catch (hh) {
          return !1
        }
        if ((Zv._get(this._name) || void 0) !== bh) return !1;
        this._lastSeenCookiePropertiesFingerprint = xh, this._lastSeenMainCookieValue = bh;
        const kh = mv(this._name, bh),
          Oh = [...Wv, ...kh.properties],
          Wh = {};
        if (Object.keys(Vh).forEach((hh => {
            const bh = Vh[hh];
            (iB(bh) || LB(bh) || "" === bh || "$user_state" === hh && "anonymous" !== bh && "identified" !== bh) && (Wh[hh] = !0, delete Vh[hh])
          })), CB(Vh)) return !1;
        const Xh = "distinct_id" in Vh || "anonymous" === Vh.$user_state || "identified" === Vh.$user_state,
          mh = this.props,
          wh = mh[ih],
          lh = mh[Kb],
          Ch = DO({}, mh);
        [...Wv, ...hh.cookie_persisted_properties || []].forEach((hh => {
          if (-1 !== Oh.indexOf(hh) && !(hh in Vh) && !Wh[hh] && (Xh || "distinct_id" !== hh && "$user_state" !== hh)) {
            const bh = Ch[hh];
            (kh.isValid || -1 === Wv.indexOf(hh) || !1 !== bh && 0 !== bh) && delete Ch[hh]
          }
        })), this.props = DO(Ch, Vh), ZR.forEach((hh => {
          const bh = hh in this.props;
          hh in mh === bh && WR(mh[hh], this.props[hh]) || (bh ? this._markPendingCrossTabFeatureFlagChanges(hh, mh[hh], this.props[hh]) : this._setCrossTabFeatureFlagChangesPending(hh, !0))
        })), !Xh || "$user_state" in Vh || "$user_state" in this.props || this._setProp(Kb, Db);
        const Yh = this.props[ih],
          Qh = this.props[Kb];
        return !Xh || Yh === wh && Qh === lh || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Yv._set(kR(this._name), !0), this._deleteProp(th), this._deleteProp(vh), this._deleteProp(Th), this._deleteProp(Zh), this._deleteProp(Kh), this._deleteProp(oh), this._deleteProp(nh), this._deleteProp(Rh), this._deleteProp(fh), "anonymous" !== Qh || "identified" !== lh && "anonymous" !== Vh.$user_state && (iB(wh) || Yh === wh) || (HR(this.props, Vh), this._deleteProp(Hh)), "identified" === Qh ? this.props.$user_id = Yh : delete this.props.$user_id, this._deleteProp(Lh)), !0
      }
      consumeCookieIdentityChange() {
        const hh = kR(this._name),
          bh = this._cookieIdentityChangePending || !!Yv._get(hh);
        return this._cookieIdentityChangePending = !1, bh && Yv._remove(hh), bh
      }
      _beginCookieSyncSuppression() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !hh || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (iB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[vR], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          hh ? this._publishSuppressedCookieSnapshot() : iB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(hh) {
        -1 === VR.indexOf(hh.persistence.toLowerCase()) && (sO.critical("Unknown persistence type " + hh.persistence + "; falling back to localStorage+cookie"), hh.persistence = "localStorage+cookie");
        const bh = function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const xh = [...Wv, ...hh];
          return KV(KV({}, nv), {}, {
            _parse(hh) {
              try {
                let kh, Oh = {};
                try {
                  kh = Zv._get(hh) || void 0, Oh = kh ? tv(JSON.parse(kh)) : {}
                } catch (hh) {}
                const vh = JSON.parse(nv._get(hh) || "{}");
                let Zh;
                if (bh) {
                  const bh = mv(hh, kh),
                    Bh = [...Wv, ...bh.properties],
                    Rh = {};
                  Object.keys(Oh).forEach((hh => {
                    const bh = Oh[hh];
                    LB(bh) || "" === bh || "$user_state" === hh && "anonymous" !== bh && "identified" !== bh || (Rh[hh] = bh)
                  }));
                  const nh = "distinct_id" in Rh || "anonymous" === Rh.$user_state || "identified" === Rh.$user_state;
                  if (Object.keys(Rh).length > 0) {
                    var Vh;
                    const hh = vh[ih],
                      kh = null !== (Vh = vh.$user_state) && void 0 !== Vh ? Vh : Db;
                    xh.forEach((hh => {
                      if (-1 !== Bh.indexOf(hh) && !(hh in Oh) && (nh || "distinct_id" !== hh && "$user_state" !== hh)) {
                        const Bh = vh[hh];
                        (bh.isValid || -1 === Wv.indexOf(hh) || !1 !== Bh && 0 !== Bh) && delete vh[hh]
                      }
                    })), !nh || "$user_state" in Oh || "$user_state" in vh || (vh[Kb] = Db), !nh || ("distinct_id" in Rh ? Rh[ih] : vh[ih]) === hh && ("$user_state" in Rh ? Rh[Kb] : vh[Kb]) === kh || (ov.forEach((hh => delete vh[hh])), "identified" === Rh.$user_state && "distinct_id" in Rh ? vh.$user_id = Rh[ih] : delete vh.$user_id, "identified" !== Rh.$user_state && (delete vh[kb], delete vh[Hh]), delete vh.__alias)
                  }
                  Zh = DO(vh, Rh)
                } else Zh = DO(Oh, vh);
                return Bh() || nv._set(hh, Zh), Zh
              } catch (hh) {}
              return null
            },
            _set(Bh, xh, Vh, kh, Oh, vh) {
              const Zh = nv._set(Bh, xh, void 0, void 0, vh);
              try {
                const Rh = fv(xh, hh);
                if (Object.keys(Rh).length) {
                  if (bh) {
                    const bh = Tv(Bh),
                      nh = Kv(Rh, hh);
                    if (Zv._set(bh, nh, Vh, kh, Oh, vh), Zv._get(bh) !== JSON.stringify(nh)) {
                      Zv._remove(bh, kh);
                      const hh = fv(xh);
                      return Zv._set(Bh, hh, Vh, kh, Oh, vh), Zh
                    }
                  }
                  Zv._set(Bh, Rh, Vh, kh, Oh, vh)
                }
              } catch (hh) {
                nv._error(hh)
              }
              return Zh
            },
            _remove(hh, bh) {
              try {
                null == Ab || Ab.localStorage.removeItem(hh), Zv._remove(hh, bh), Zv._remove(Tv(hh), bh)
              } catch (hh) {
                nv._error(hh)
              }
            }
          })
        }(hh.cookie_persisted_properties || [], hh.cookieWinsOnConflict, (() => !!this._disabled));
        let Bh, xh = !1,
          Vh = !1;
        const kh = hh.persistence.toLowerCase();
        return "localstorage" === kh && nv._is_supported() ? (Bh = nv, Vh = !0) : "localstorage+cookie" === kh && bh._is_supported() ? (Bh = bh, Vh = !0, xh = !0) : "sessionstorage" === kh && Yv._is_supported() ? Bh = Yv : "memory" === kh ? Bh = Cv : "cookie" === kh && Zv._is_supported() ? (Bh = Zv, xh = !0) : bh._is_supported() ? (Bh = bh, Vh = !0, xh = !0) : Zv._is_supported() ? (Bh = Zv, xh = !0) : Bh = Cv, this._splitStorageEligible = Vh, this._storesIdentityInCookie = xh, Bh
      }
      _groupEntryName(hh) {
        return `${this._name}__${hh}`
      }
      _resolveSplitStorage(hh) {
        return this._splitStorageEligible && !!hh.split_storage
      }
      properties() {
        const hh = {};
        return cO(this.props, ((bh, Bh) => {
          const xh = SZ(Bh);
          if (!xh || "event" === xh.exposure) {
            var Vh;
            if (null == xh || null === (Vh = xh.shouldSkipFromEventProperties) || void 0 === Vh ? void 0 : Vh.call(xh, bh)) return;
            hh[Bh] = bh
          }
        })), hh
      }
      load() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !hh) return;
        const bh = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Bh = bh ? nv._parse(this._name) : null;
        let xh = {};
        if (bh) try {
          xh = tv(Zv._parse(this._name)), cO(xh, ((hh, bh) => {
            (iB(hh) || LB(hh) || "" === hh) && delete xh[bh]
          }))
        } catch (hh) {}
        const Vh = this.JBh._parse(this._name);
        if (Vh && (this.props = DO({}, Vh)), this._splitStorage && this._loadGroupEntries(), bh && Vh) {
          var kh, Oh;
          const hh = null == Bh ? void 0 : Bh[ih],
            bh = null !== (kh = null == Bh ? void 0 : Bh.$user_state) && void 0 !== kh ? kh : Db,
            vh = Vh[ih],
            Zh = null !== (Oh = Vh.$user_state) && void 0 !== Oh ? Oh : Db;
          if (vh !== hh || Zh !== bh) {
            this._cookieIdentityChangePending = !0, this._disabled || Yv._set(kR(this._name), !0);
            const Bh = DO({}, this.props);
            ov.forEach((hh => delete Bh[hh])), "anonymous" !== Zh || "identified" !== bh && "anonymous" !== xh.$user_state && (iB(hh) || vh === hh) || (HR(Bh, xh), delete Bh[Hh]), this.props = Bh;
            const Vh = new Set;
            ov.forEach((hh => {
              var bh;
              const Bh = null === (bh = SZ(hh)) || void 0 === bh ? void 0 : bh.storageGroup;
              Bh && Vh.add(Bh)
            })), Vh.forEach((hh => {
              if (this._disabled) return;
              const bh = {};
              cO(this.props, ((Bh, xh) => {
                var Vh;
                (null === (Vh = SZ(xh)) || void 0 === Vh ? void 0 : Vh.storageGroup) === hh && (bh[xh] = Bh)
              })), CB(bh) ? (nv._remove(this._groupEntryName(hh)), this._slotState[hh] = {}) : nv._set(this._groupEntryName(hh), bh) && (this._slotState[hh] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(bh, hh)
              })
            }))
          }
        }
        Yv._get(kR(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const hh of dZ) {
          const bh = nv._parse(this._groupEntryName(hh));
          if (bh && !CB(bh)) {
            const Bh = this._slotWriteState(hh);
            Bh.persisted = !0, this._mainCarriesGroupKey(hh) || (Bh.fingerprint = this._entryFingerprint(bh, hh)), this._groupEntryIsStale(hh, bh) || DO(this.props, bh)
          }
        }
      }
      _mainCarriesGroupKey(hh) {
        return Object.keys(this.props).some((bh => {
          var Bh;
          return (null === (Bh = SZ(bh)) || void 0 === Bh ? void 0 : Bh.storageGroup) === hh
        }))
      }
      _groupEntryIsStale(hh, bh) {
        const Bh = xR[hh];
        if (!Bh) return !1;
        const xh = bh[Bh],
          Vh = this.props[Bh];
        return dB(xh) && dB(Vh) && Vh > xh
      }
      refreshKey(hh) {
        var bh;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(hh)) return;
        const Bh = this._splitStorage ? null === (bh = SZ(hh)) || void 0 === bh ? void 0 : bh.storageGroup : void 0,
          xh = Bh ? nv._parse(this._groupEntryName(Bh)) : this.JBh._parse(this._name);
        if (xh && hh in xh) this._setProp(hh, xh[hh], !1);
        else {
          if (Bh) {
            const bh = this.JBh._parse(this._name);
            if (bh && hh in bh) return void this._setProp(hh, bh[hh], !1)
          }
          this._deleteProp(hh, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const hh = this._saveDebounceMs();
        hh > 0 ? iB(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), hh)) : this._writeNow()
      }
      flush() {
        iB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !hh) return;
        hh || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || nR.forEach((hh => this.refreshKey(hh))));
        const bh = !hh && !this._storageMigrationInProgress;
        bh || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Bh = !!bh && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && sO.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Bh && this._crossTabFeatureFlagHandlers.forEach((hh => hh())));
        const xh = this._writeEntry(this.JBh, this._name, this.props, vR);
        "written" === xh && this._rememberCurrentCookieProperties(this.props), "failed" !== xh && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Bh && this._crossTabFeatureFlagHandlers.forEach((hh => hh()))
      }
      _writeNowSplit() {
        const {
          main: hh,
          groups: bh
        } = this._partitionProps(), Bh = this._writeEntry(this.JBh, this._name, hh, vR);
        "written" === Bh && this._rememberCurrentCookieProperties(hh), "failed" !== Bh && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ZR.forEach((hh => {
          var bh;
          (null === (bh = SZ(hh)) || void 0 === bh ? void 0 : bh.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(hh)
        })));
        for (const Vh of dZ) {
          var xh;
          const hh = bh[Vh];
          if (CB(hh) && !(null === (xh = this._slotState[Vh]) || void 0 === xh ? void 0 : xh.persisted)) {
            ZR.forEach((hh => {
              var bh;
              (null === (bh = SZ(hh)) || void 0 === bh ? void 0 : bh.storageGroup) === Vh && this._pendingCrossTabFeatureFlagChanges.delete(hh)
            }));
            continue
          }
          const Bh = this._writeEntry(nv, this._groupEntryName(Vh), hh, Vh);
          "failed" !== Bh && ZR.forEach((hh => {
            const bh = SZ(hh);
            (null == bh ? void 0 : bh.storageGroup) !== Vh || "written" !== Bh && bh.volatile || this._pendingCrossTabFeatureFlagChanges.delete(hh)
          }))
        }
      }
      _partitionProps() {
        const hh = {},
          bh = {
            flags: {},
            surveys: {}
          };
        return cO(this.props, ((Bh, xh) => {
          var Vh;
          const kh = null === (Vh = SZ(xh)) || void 0 === Vh ? void 0 : Vh.storageGroup;
          kh ? bh[kh][xh] = Bh : hh[xh] = Bh
        })), {
          main: hh,
          groups: bh
        }
      }
      _entryFingerprint(hh, bh) {
        if (bh === vR) return JSON.stringify(hh) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Bh = {};
        return cO(hh, ((hh, bh) => {
          var xh;
          Bh[bh] = (null === (xh = SZ(bh)) || void 0 === xh ? void 0 : xh.volatile) ? "__volatile__" : hh
        })), JSON.stringify(Bh)
      }
      _writeEntry(hh, bh, Bh, xh) {
        const Vh = this._slotWriteState(xh);
        if (xh !== vR && !Vh.mN && !iB(Vh.fingerprint)) return "skipped";
        let kh;
        try {
          if (kh = this._entryFingerprint(Bh, xh), kh === Vh.fingerprint) return Vh.mN = !1, "skipped"
        } catch (hh) {
          kh = void 0
        }
        return hh._set(bh, Bh, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Vh.mN = !1, xh !== vR && (Vh.persisted = !0), iB(kh) || (Vh.fingerprint = kh), this._splitStorageEligible && (Vh.storageValue = nv._get(bh)), "written") : (this._config.debug && sO.warn(`failed to persist storage entry "${bh}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: hh = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), iB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.JBh._remove(this._name, !1), this.JBh._remove(this._name, !0), !hh && this._ownsSplitStorage)
          for (const bh of dZ) nv._remove(this._groupEntryName(bh));
        hh ? delete this._slotState[vR] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(hh, bh, Bh) {
        if (lB(hh)) {
          this.syncCookieProperties(), iB(bh) && (bh = "None"), this._expire_days = iB(Bh) ? this._default_expiry : Bh;
          let xh = !1;
          if (cO(hh, ((hh, Bh) => {
              this.props.hasOwnProperty(Bh) && this.props[Bh] !== bh || (this._setProp(Bh, hh), xh = !0)
            })), xh) return this.save(), !0
        }
        return !1
      }
      register(hh, bh) {
        if (lB(hh)) {
          this.syncCookieProperties(), this._expire_days = iB(bh) ? this._default_expiry : bh;
          let Bh = !1;
          if (cO(hh, ((bh, xh) => {
              hh.hasOwnProperty(xh) && (this.props[xh] !== bh || lB(bh) || mB(bh)) && (this._setProp(xh, bh), Bh = !0)
            })), Bh) return this.save(), !0
        }
        return !1
      }
      unregister(hh) {
        this.syncCookieProperties();
        const bh = "string" == typeof hh ? [hh] : hh;
        let Bh = !1;
        for (const xh of bh) xh in this.props && (this._deleteProp(xh), Bh = !0);
        Bh && this.save()
      }
      update_campaign_params() {
        const hh = null == ub ? void 0 : ub.URL;
        if (hh === this._campaign_params_url) return;
        const bh = PZ(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Bh = !CB(GO(bh));
        return Bh && this.register(bh), this._campaign_params_url = hh, Bh ? bh : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const hh = null == ub ? void 0 : ub.referrer;
          return hh ? UZ(hh) : {}
        }())
      }
      update_referrer_info() {
        var hh;
        this.register_once({
          $referrer: uZ(),
          $referring_domain: (null == ub ? void 0 : ub.referrer) && (null === (hh = qZ(ub.referrer)) || void 0 === hh ? void 0 : hh.host) || EZ
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const hh = hR(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [ib]: this._storesIdentityInCookie ? {
            r: OR(hh.r),
            u: hh.u ? OR(hh.u) : void 0
          } : hh
        }, void 0)
      }
      get_initial_props() {
        const hh = {};
        cO([Cb, lb], (bh => {
          const Bh = this.props[bh];
          Bh && cO(Bh, (function(bh, Bh) {
            hh["$initial_" + HB(Bh)] = bh
          }))
        }));
        const bh = this.props[ib];
        if (bh) {
          const Bh = function(hh) {
            const bh = bR(hh, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Bh = {};
            return cO(bh, (function(hh, bh) {
              Bh[`$initial_${HB(bh)}`] = hh
            })), Bh
          }(bh, this._config.disable_capture_url_hashes);
          DO(hh, Bh)
        }
        return hh
      }
      safe_merge(hh) {
        return cO(this.props, (function(bh, Bh) {
          Bh in hh || (hh[Bh] = bh)
        })), hh
      }
      update_config(hh, bh, Bh) {
        const xh = hh.persistence !== bh.persistence,
          Vh = !((hh, bh) => {
            if (hh.length !== bh.length) return !1;
            const Bh = [...hh].sort(),
              xh = [...bh].sort();
            return Bh.every(((hh, bh) => hh === xh[bh]))
          })(hh.cookie_persisted_properties || [], bh.cookie_persisted_properties || []),
          kh = xh || Vh,
          Oh = hh.cookieWinsOnConflict !== bh.cookieWinsOnConflict,
          vh = hh.disable_persistence || !!Bh,
          Zh = !!this._disabled && !vh;
        vh || this._syncCookieProperties(bh, Zh), this._config = hh, !vh && (xh || Vh || Oh) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(KV(KV({}, hh), {}, {
          cookie_persisted_properties: bh.cookie_persisted_properties
        }), Zh));
        const Rh = kh || Oh ? this._buildStorage(hh) : this.JBh;
        this._truncateExistingPersonInfoForCookie();
        const nh = this._resolveSplitStorage(hh),
          oh = kh || nh !== this._splitStorage,
          Wh = !vh && (oh || hh.cross_subdomain_cookie !== this._cross_subdomain || hh.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Zh);
        this._storageMigrationInProgress = oh;
        try {
          if (this._default_expiry = this._expire_days = hh.cookie_expiration, this.set_disabled(vh), this.set_cross_subdomain(hh.cross_subdomain_cookie), this.set_secure(hh.secure_cookie), oh) {
            const hh = this.props;
            this.clear(), this.JBh = Rh, this._splitStorage = nh, this.props = hh, this.save()
          } else Oh && (this.JBh = Rh, vh || (delete this._slotState[vR], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Wh && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const hh = this.props[ib];
        if (!this._storesIdentityInCookie || !lB(hh) || "string" != typeof hh.r) return;
        const bh = OR(hh.r),
          Bh = "string" == typeof hh.u ? OR(hh.u) : hh.u;
        bh === hh.r && Bh === hh.u || this._setProp(ib, KV(KV({}, hh), {}, {
          r: bh,
          u: Bh
        }))
      }
      set_disabled(hh) {
        this._disabled = hh, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(hh) {
        hh !== this._cross_subdomain && (this._cross_subdomain = hh, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(hh) {
        hh !== this._secure && (this._secure = hh, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(hh, bh) {
        const Bh = this.props.__timers || {};
        Bh[hh] = bh, this._setProp(ah, Bh), this.save()
      }
      remove_event_timer(hh) {
        const bh = this.props.__timers || {},
          Bh = bh[hh];
        return iB(Bh) || (delete bh[hh], this._setProp(ah, bh), this.save()), Bh
      }
      get_property(hh) {
        return this.props[hh]
      }
      set_property(hh, bh) {
        this._setProp(hh, bh), this.save()
      }
      _setProp(hh, bh) {
        let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var xh;
        const Vh = this.props[hh];
        this.props[hh] = bh, Bh && ("distinct_id" !== hh && "$user_state" !== hh || Vh === bh || (this._localIdentityChangePending = !0), oR(hh) && !WR(Vh, bh) && this._metaIdentifierChangePending.add(hh), this._markPendingCrossTabFeatureFlagChanges(hh, Vh, bh), (null === (xh = SZ(hh)) || void 0 === xh ? void 0 : xh.volatile) || this._markGroupDirty(hh))
      }
      _deleteProp(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[hh], bh && (RR(hh) && this._setCrossTabFeatureFlagChangesPending(hh, !0), oR(hh) && this._metaIdentifierChangePending.add(hh), this._markGroupDirty(hh))
      }
      _markGroupDirty(hh) {
        var bh;
        const Bh = null === (bh = SZ(hh)) || void 0 === bh ? void 0 : bh.storageGroup;
        Bh && (this._slotWriteState(Bh).mN = !0)
      }
      _slotWriteState(hh) {
        return this._slotState[hh] || (this._slotState[hh] = {})
      }
    };
    const fR = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      XR = "events",
      KR = "cancelEvents",
      mR = "popover",
      wR = "api",
      lR = "widget",
      CR = "survey shown",
      iR = "survey dismissed",
      YR = "survey sent",
      QR = "$survey_id",
      LR = "$survey_iteration",
      pR = "$survey_last_seen_date",
      dR = "popover",
      IR = "inline";

    function JR(hh) {
      let bh = !0;
      return {
        dispose() {
          if (bh) {
            bh = !1;
            const Bh = hh();
            Bh && wB(Bh.then) && Bh.then(void 0, (() => {}))
          }
        }
      }
    }
    const SR = "product tour shown",
      aR = "$product_tour_last_seen_date",
      NR = "$product_tour_type",
      gR = qO("[RateLimiter]");
    var FR = class {
      constructor(hh) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = hh => {
          const bh = hh.text;
          if (bh && bh.length) try {
            (JSON.parse(bh).quota_limited || []).forEach((hh => {
              gR.info(`${hh||"events"} is quota limited.`), this.serverLimits[hh] = (new Date).getTime() + 6e4
            }))
          } catch (hh) {
            return void gR.warn(`could not rate limit - continuing. Error: "${null==hh?void 0:hh.message}"`, {
              text: bh
            })
          }
        }, this.instance = hh, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var hh;
        return (null === (hh = this.instance.config.rate_limiting) || void 0 === hh ? void 0 : hh.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var hh;
        return Math.max((null === (hh = this.instance.config.rate_limiting) || void 0 === hh ? void 0 : hh.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var bh, Bh, xh;
        const {
          captureEventsBurstLimit: Vh,
          captureEventsPerSecond: kh
        } = this, Oh = (new Date).getTime(), vh = null !== (bh = null === (Bh = this.instance.persistence) || void 0 === Bh ? void 0 : Bh.get_property("$capture_rate_limit")) && void 0 !== bh ? bh : {
          tokens: Vh,
          last: Oh
        };
        vh.tokens += (Oh - vh.last) / 1e3 * kh, vh.last = Oh, vh.tokens > Vh && (vh.tokens = Vh);
        const Zh = 1 > vh.tokens;
        if (Zh || hh || (vh.tokens = Math.max(0, vh.tokens - 1)), Zh && !hh) {
          const hh = (dB(vh.dropped) ? vh.dropped : 0) + 1;
          vh.dropped = hh, !this.lastEventRateLimited && this._captureWarning(hh) && (vh.dropped = 0)
        }
        return this.lastEventRateLimited = Zh, null === (xh = this.instance.persistence) || void 0 === xh || xh.set_property("$capture_rate_limit", vh), {
          isRateLimited: Zh,
          remainingTokens: vh.tokens
        }
      }
      _isPropertyAllowed(hh) {
        const bh = this.instance.config.property_denylist;
        return !mB(bh) || !bh.includes(hh)
      }
      _triggeringPage() {
        var hh;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == hB ? void 0 : hB.pathname)) return `${null!==(hh=hB.origin)&&void 0!==hh?hh:""}${hB.pathname}`
      }
      _captureWarning(hh) {
        var bh, Bh;
        const {
          captureEventsBurstLimit: xh,
          captureEventsPerSecond: Vh
        } = this, kh = this._triggeringPage(), Oh = this._isPropertyAllowed("$session_id") ? null === (bh = (Bh = this.instance).get_session_id) || void 0 === bh ? void 0 : bh.call(Bh) : void 0, vh = [`${hh} event(s) dropped since the last warning`, kh ? `triggered on ${kh}` : void 0, Oh ? `session ${Oh}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${vh}. Config is set to ${Vh} events per second and ${xh} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(hh) {
        const bh = this.serverLimits[hh || "events"] || !1;
        return !1 !== bh && (new Date).getTime() < bh
      }
    };
    const sR = qO("[RemoteConfig]");
    var qR = class {
      constructor(hh) {
        this._instance = hh
      }
      get remoteConfig() {
        var hh;
        return null === (hh = vB._POSTHOG_REMOTE_CONFIG) || void 0 === hh || null === (hh = hh[this._instance.config.token]) || void 0 === hh ? void 0 : hh.config
      }
      _loadRemoteConfigJs(hh) {
        var bh, Bh, xh;
        (null === (bh = vB.__PosthogExtensions__) || void 0 === bh ? void 0 : bh.loadExternalDependency) ? null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (xh = Bh.loadExternalDependency) || void 0 === xh || xh.call(Bh, this._instance, "remote-config", (() => hh(this.remoteConfig))): hh()
      }
      _loadRemoteConfigJSON(hh) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: hh
        })
      }
      load() {
        try {
          if (this.remoteConfig) return sR.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void sR.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((hh => {
            if (!hh) return sR.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((hh => {
              this._onRemoteConfig(hh.json, hh)
            }));
            this._onRemoteConfig(hh)
          }))
        } catch (xh) {
          sR.error("Error loading remote config", xh), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(hh, bh) {
        !hh && bh && (0 === bh.statusCode ? bh.error || sR.warn("Failed to fetch remote config from PostHog.") : sR.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(hh ? {
            ok: !0,
            config: hh
          } : {
            ok: !1
          })
        } catch (hh) {
          sR.error("Error applying remote config", hh)
        }
        if (!1 !== (null == hh ? void 0 : hh.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Bh;
          null === (Bh = this._instance.featureFlags) || void 0 === Bh || Bh.ensureFlagsLoaded()
        } catch (hh) {
          sR.error("Error loading feature flags", hh)
        }
      }
    };
    var zR = Uint8Array,
      cR = Uint16Array,
      DR = Uint32Array,
      jR = new zR([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      eR = new zR([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      GR = new zR([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      yR = function(hh, bh) {
        for (var Bh = new cR(31), xh = 0; 31 > xh; ++xh) Bh[xh] = bh += 1 << hh[xh - 1];
        var Vh = new DR(Bh[30]);
        for (xh = 1; 30 > xh; ++xh)
          for (var kh = Bh[xh]; Bh[xh + 1] > kh; ++kh) Vh[kh] = kh - Bh[xh] << 5 | xh;
        return [Bh, Vh]
      },
      PR = yR(jR, 2),
      rR = PR[1];
    PR[0][28] = 258, rR[258] = 28;
    for (var UR = yR(eR, 0)[1], AR = new cR(32768), MR = 0; 32768 > MR; ++MR) {
      var ER = (43690 & MR) >>> 1 | (21845 & MR) << 1;
      AR[MR] = ((65280 & (ER = (61680 & (ER = (52428 & ER) >>> 2 | (13107 & ER) << 2)) >>> 4 | (3855 & ER) << 4)) >>> 8 | (255 & ER) << 8) >>> 1
    }
    var uR = function(hh, bh, Bh) {
        for (var xh = hh.length, Vh = 0, kh = new cR(bh); xh > Vh; ++Vh) ++kh[hh[Vh] - 1];
        var Oh, vh = new cR(bh);
        for (Vh = 0; bh > Vh; ++Vh) vh[Vh] = vh[Vh - 1] + kh[Vh - 1] << 1;
        if (Bh) {
          Oh = new cR(1 << bh);
          var Zh = 15 - bh;
          for (Vh = 0; xh > Vh; ++Vh)
            if (hh[Vh])
              for (var Rh = Vh << 4 | hh[Vh], nh = bh - hh[Vh], oh = vh[hh[Vh] - 1]++ << nh, Wh = oh | (1 << nh) - 1; Wh >= oh; ++oh) Oh[AR[oh] >>> Zh] = Rh
        } else
          for (Oh = new cR(xh), Vh = 0; xh > Vh; ++Vh) Oh[Vh] = AR[vh[hh[Vh] - 1]++] >>> 15 - hh[Vh];
        return Oh
      },
      hn = new zR(288);
    for (MR = 0; 144 > MR; ++MR) hn[MR] = 8;
    for (MR = 144; 256 > MR; ++MR) hn[MR] = 9;
    for (MR = 256; 280 > MR; ++MR) hn[MR] = 7;
    for (MR = 280; 288 > MR; ++MR) hn[MR] = 8;
    var bn = new zR(32);
    for (MR = 0; 32 > MR; ++MR) bn[MR] = 5;
    var Bn = uR(hn, 9, 0),
      xn = uR(bn, 5, 0),
      Vn = function(hh) {
        return (hh / 8 | 0) + (7 & hh && 1)
      },
      kn = function(hh, bh, Bh) {
        (null == bh || 0 > bh) && (bh = 0), (null == Bh || Bh > hh.length) && (Bh = hh.length);
        var xh = new(hh instanceof cR ? cR : hh instanceof DR ? DR : zR)(Bh - bh);
        return xh.set(hh.subarray(bh, Bh)), xh
      },
      On = function(hh, bh, Bh) {
        var xh = bh / 8 | 0;
        hh[xh] |= Bh <<= 7 & bh, hh[xh + 1] |= Bh >>> 8
      },
      vn = function(hh, bh, Bh) {
        var xh = bh / 8 | 0;
        hh[xh] |= Bh <<= 7 & bh, hh[xh + 1] |= Bh >>> 8, hh[xh + 2] |= Bh >>> 16
      },
      Zn = function(hh, bh) {
        for (var Bh = [], xh = 0; hh.length > xh; ++xh) hh[xh] && Bh.push({
          s: xh,
          f: hh[xh]
        });
        var Vh = Bh.length,
          kh = Bh.slice();
        if (!Vh) return [new zR(0), 0];
        if (1 == Vh) {
          var Oh = new zR(Bh[0].s + 1);
          return Oh[Bh[0].s] = 1, [Oh, 1]
        }
        Bh.sort((function(hh, bh) {
          return hh.f - bh.f
        })), Bh.push({
          s: -1,
          f: 25001
        });
        var vh = Bh[0],
          Zh = Bh[1],
          Rh = 0,
          nh = 1,
          oh = 2;
        for (Bh[0] = {
            s: -1,
            f: vh.f + Zh.f,
            l: vh,
            r: Zh
          }; nh != Vh - 1;) vh = Bh[Bh[oh].f > Bh[Rh].f ? Rh++ : oh++], Zh = Bh[Rh != nh && Bh[oh].f > Bh[Rh].f ? Rh++ : oh++], Bh[nh++] = {
          s: -1,
          f: vh.f + Zh.f,
          l: vh,
          r: Zh
        };
        var Wh = kh[0].s;
        for (xh = 1; Vh > xh; ++xh) kh[xh].s > Wh && (Wh = kh[xh].s);
        var Th = new cR(Wh + 1),
          Hh = Rn(Bh[nh - 1], Th, 0);
        if (Hh > bh) {
          xh = 0;
          var th = 0,
            fh = Hh - bh,
            Xh = 1 << fh;
          for (kh.sort((function(hh, bh) {
              return Th[bh.s] - Th[hh.s] || hh.f - bh.f
            })); Vh > xh; ++xh) {
            var Kh = kh[xh].s;
            if (bh >= Th[Kh]) break;
            th += Xh - (1 << Hh - Th[Kh]), Th[Kh] = bh
          }
          for (th >>>= fh; th > 0;) {
            var mh = kh[xh].s;
            bh > Th[mh] ? th -= 1 << bh - Th[mh]++ - 1 : ++xh
          }
          for (; xh >= 0 && th; --xh) {
            var wh = kh[xh].s;
            Th[wh] == bh && (--Th[wh], ++th)
          }
          Hh = bh
        }
        return [new zR(Th), Hh]
      },
      Rn = function(hh, bh, Bh) {
        return -1 == hh.s ? Math.max(Rn(hh.l, bh, Bh + 1), Rn(hh.r, bh, Bh + 1)) : bh[hh.s] = Bh
      },
      nn = function(hh) {
        for (var bh = hh.length; bh && !hh[--bh];);
        for (var Bh = new cR(++bh), xh = 0, Vh = hh[0], kh = 1, Oh = function(hh) {
            Bh[xh++] = hh
          }, vh = 1; bh >= vh; ++vh)
          if (hh[vh] == Vh && vh != bh) ++kh;
          else {
            if (!Vh && kh > 2) {
              for (; kh > 138; kh -= 138) Oh(32754);
              kh > 2 && (Oh(kh > 10 ? kh - 11 << 5 | 28690 : kh - 3 << 5 | 12305), kh = 0)
            } else if (kh > 3) {
              for (Oh(Vh), --kh; kh > 6; kh -= 6) Oh(8304);
              kh > 2 && (Oh(kh - 3 << 5 | 8208), kh = 0)
            }
            for (; kh--;) Oh(Vh);
            kh = 1, Vh = hh[vh]
          } return [Bh.subarray(0, xh), bh]
      },
      Wn = function(hh, bh) {
        for (var Bh = 0, xh = 0; bh.length > xh; ++xh) Bh += hh[xh] * bh[xh];
        return Bh
      },
      Tn = function(hh, bh, Bh) {
        var xh = Bh.length,
          Vh = Vn(bh + 2);
        hh[Vh] = 255 & xh, hh[Vh + 1] = xh >>> 8, hh[Vh + 2] = 255 ^ hh[Vh], hh[Vh + 3] = 255 ^ hh[Vh + 1];
        for (var kh = 0; xh > kh; ++kh) hh[Vh + kh + 4] = Bh[kh];
        return 8 * (Vh + 4 + xh)
      },
      Hn = function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh) {
        On(bh, nh++, Bh), ++Vh[256];
        for (var oh = Zn(Vh, 15), Wh = oh[0], Th = oh[1], Hh = Zn(kh, 15), th = Hh[0], fh = Hh[1], Xh = nn(Wh), Kh = Xh[0], mh = Xh[1], wh = nn(th), lh = wh[0], Ch = wh[1], ih = new cR(19), Yh = 0; Kh.length > Yh; ++Yh) ih[31 & Kh[Yh]]++;
        for (Yh = 0; lh.length > Yh; ++Yh) ih[31 & lh[Yh]]++;
        for (var Qh = Zn(ih, 7), Lh = Qh[0], ph = Qh[1], dh = 19; dh > 4 && !Lh[GR[dh - 1]]; --dh);
        var Ih, Jh, Sh, ah, Nh = Rh + 5 << 3,
          gh = Wn(Vh, hn) + Wn(kh, bn) + Oh,
          Fh = Wn(Vh, Wh) + Wn(kh, th) + Oh + 14 + 3 * dh + Wn(ih, Lh) + (2 * ih[16] + 3 * ih[17] + 7 * ih[18]);
        if (gh >= Nh && Fh >= Nh) return Tn(bh, nh, hh.subarray(Zh, Zh + Rh));
        if (On(bh, nh, 1 + (gh > Fh)), nh += 2, gh > Fh) {
          Ih = uR(Wh, Th, 0), Jh = Wh, Sh = uR(th, fh, 0), ah = th;
          var sh = uR(Lh, ph, 0);
          for (On(bh, nh, mh - 257), On(bh, nh + 5, Ch - 1), On(bh, nh + 10, dh - 4), nh += 14, Yh = 0; dh > Yh; ++Yh) On(bh, nh + 3 * Yh, Lh[GR[Yh]]);
          nh += 3 * dh;
          for (var qh = [Kh, lh], zh = 0; 2 > zh; ++zh) {
            var ch = qh[zh];
            for (Yh = 0; ch.length > Yh; ++Yh) On(bh, nh, sh[Dh = 31 & ch[Yh]]), nh += Lh[Dh], Dh > 15 && (On(bh, nh, ch[Yh] >>> 5 & 127), nh += ch[Yh] >>> 12)
          }
        } else Ih = Bn, Jh = hn, Sh = xn, ah = bn;
        for (Yh = 0; vh > Yh; ++Yh)
          if (xh[Yh] > 255) {
            var Dh;
            vn(bh, nh, Ih[257 + (Dh = xh[Yh] >>> 18 & 31)]), nh += Jh[Dh + 257], Dh > 7 && (On(bh, nh, xh[Yh] >>> 23 & 31), nh += jR[Dh]);
            var jh = 31 & xh[Yh];
            vn(bh, nh, Sh[jh]), nh += ah[jh], jh > 3 && (vn(bh, nh, xh[Yh] >>> 5 & 8191), nh += eR[jh])
          } else vn(bh, nh, Ih[xh[Yh]]), nh += Jh[xh[Yh]];
        return vn(bh, nh, Ih[256]), nh + Jh[256]
      },
      tn = new DR([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      fn = (new zR(0), function() {
        for (var hh = new DR(256), bh = 0; 256 > bh; ++bh) {
          for (var Bh = bh, xh = 9; --xh;) Bh = (1 & Bh && 3988292384) ^ Bh >>> 1;
          hh[bh] = Bh
        }
        return hh
      }()),
      Xn = function(hh, bh, Bh) {
        for (; Bh; ++bh) hh[bh] = Bh, Bh >>>= 8
      };
    const Kn = !!BB || !!bB,
      mn = new WeakMap,
      wn = "text/plain";
    let Cn = 0,
      Yn = !1;
    const Qn = (hh, bh) => {
        const [Bh, xh] = hh.split("#"), [Vh, kh] = Bh.split("?");
        if (!kh) return hh;
        const Oh = kh.split("&").filter((hh => hh.split("=")[0] !== bh)).join("&");
        return `${Vh}${Oh?`?${Oh}`:""}${xh?`#${xh}`:""}`
      },
      Ln = function(hh, bh) {
        let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var xh;
        const [Vh, kh] = hh.split("?"), Oh = KV({}, bh), vh = null !== (xh = null == kh ? void 0 : kh.split("&").map((hh => {
          var bh;
          const [xh, Vh] = hh.split("="), kh = Bh && null !== (bh = Oh[xh]) && void 0 !== bh ? bh : Vh;
          return delete Oh[xh], `${xh}=${kh}`
        }))) && void 0 !== xh ? xh : [], Zh = function(hh) {
          let bh, Bh, xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Vh = [];
          return cO(hh, (function(hh, xh) {
            iB(hh) || iB(xh) || "undefined" === xh || (bh = encodeURIComponent((hh => hh instanceof File)(hh) ? hh.name : hh.toString()), Bh = encodeURIComponent(xh), Vh[Vh.length] = Bh + "=" + bh)
          })), Vh.join(xh)
        }(Oh);
        return Zh && vh.push(Zh), vh.length > 0 ? `${Vh}?${vh.join("&")}` : Vh
      },
      pn = hh => {
        if (hh._encodedBody) return hh._encodedBody;
        const {
          data: bh,
          compression: Bh
        } = hh;
        if (!bh) return;
        if (Bh === fR.GZipJS) {
          const hh = function(hh, bh) {
            void 0 === bh && (bh = {});
            var Bh = function() {
                var hh = 4294967295;
                return {
                  p(bh) {
                    for (var Bh = hh, xh = 0; bh.length > xh; ++xh) Bh = fn[255 & Bh ^ bh[xh]] ^ Bh >>> 8;
                    hh = Bh
                  },
                  d: () => 4294967295 ^ hh
                }
              }(),
              xh = hh.length;
            Bh.p(hh);
            var Vh, kh, Oh, vh, Zh = (vh = 10 + ((Vh = bh).filename && Vh.filename.length + 1 || 0), function(hh, bh, Bh, xh, Vh, kh) {
                var Oh = hh.length,
                  vh = new zR(xh + Oh + 5 * (1 + Math.floor(Oh / 7e3)) + 8),
                  Zh = vh.subarray(xh, vh.length - 8),
                  Rh = 0;
                if (!bh || 8 > Oh)
                  for (var nh = 0; Oh >= nh; nh += 65535) {
                    var oh = nh + 65535;
                    Oh > oh ? Rh = Tn(Zh, Rh, hh.subarray(nh, oh)) : (Zh[nh] = kh, Rh = Tn(Zh, Rh, hh.subarray(nh, Oh)))
                  } else {
                    for (var Wh = tn[bh - 1], Th = Wh >>> 13, Hh = 8191 & Wh, th = (1 << Bh) - 1, fh = new cR(32768), Xh = new cR(th + 1), Kh = Math.ceil(Bh / 3), mh = 2 * Kh, wh = function(bh) {
                        return (hh[bh] ^ hh[bh + 1] << Kh ^ hh[bh + 2] << mh) & th
                      }, lh = new DR(25e3), Ch = new cR(288), ih = new cR(32), Yh = 0, Qh = 0, Lh = (nh = 0, 0), ph = 0, dh = 0; Oh > nh; ++nh) {
                      var Ih = wh(nh),
                        Jh = 32767 & nh,
                        Sh = Xh[Ih];
                      if (fh[Jh] = Sh, Xh[Ih] = Jh, nh >= ph) {
                        var ah = Oh - nh;
                        if ((Yh > 7e3 || Lh > 24576) && ah > 423) {
                          Rh = Hn(hh, Zh, 0, lh, Ch, ih, Qh, Lh, dh, nh - dh, Rh), Lh = Yh = Qh = 0, dh = nh;
                          for (var Nh = 0; 286 > Nh; ++Nh) Ch[Nh] = 0;
                          for (Nh = 0; 30 > Nh; ++Nh) ih[Nh] = 0
                        }
                        var gh = 2,
                          Fh = 0,
                          sh = Hh,
                          qh = Jh - Sh & 32767;
                        if (ah > 2 && Ih == wh(nh - qh))
                          for (var zh = Math.min(Th, ah) - 1, ch = Math.min(32767, nh), Dh = Math.min(258, ah); ch >= qh && --sh && Jh != Sh;) {
                            if (hh[nh + gh] == hh[nh + gh - qh]) {
                              for (var jh = 0; Dh > jh && hh[nh + jh] == hh[nh + jh - qh]; ++jh);
                              if (jh > gh) {
                                if (gh = jh, Fh = qh, jh > zh) break;
                                var eh = Math.min(qh, jh - 2),
                                  Gh = 0;
                                for (Nh = 0; eh > Nh; ++Nh) {
                                  var yh = nh - qh + Nh + 32768 & 32767,
                                    Ph = yh - fh[yh] + 32768 & 32767;
                                  Ph > Gh && (Gh = Ph, Sh = yh)
                                }
                              }
                            }
                            qh += (Jh = Sh) - (Sh = fh[Jh]) + 32768 & 32767
                          }
                        if (Fh) {
                          lh[Lh++] = 268435456 | rR[gh] << 18 | UR[Fh];
                          var rh = 31 & rR[gh],
                            Uh = 31 & UR[Fh];
                          Qh += jR[rh] + eR[Uh], ++Ch[257 + rh], ++ih[Uh], ph = nh + gh, ++Yh
                        } else lh[Lh++] = hh[nh], ++Ch[hh[nh]]
                      }
                    }
                    Rh = Hn(hh, Zh, kh, lh, Ch, ih, Qh, Lh, dh, nh - dh, Rh)
                  }
                return kn(vh, 0, xh + Vn(Rh) + 8)
              }(kh = hh, null == (Oh = bh).level ? 6 : Oh.level, null == Oh.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(kh.length)))) : 12 + Oh.mem, vh, 0, !0)),
              Rh = Zh.length;
            return function(hh, bh) {
              var Bh = bh.filename;
              if (hh[0] = 31, hh[1] = 139, hh[2] = 8, hh[8] = 2 > bh.level ? 4 : 9 == bh.level ? 2 : 0, hh[9] = 3, 0 != bh.mtime && Xn(hh, 4, Math.floor(new Date(bh.mtime || Date.now()) / 1e3)), Bh) {
                hh[3] = 8;
                for (var xh = 0; Bh.length >= xh; ++xh) hh[xh + 10] = Bh.charCodeAt(xh)
              }
            }(Zh, bh), Xn(Zh, Rh - 8, Bh.d()), Xn(Zh, Rh - 4, xh), Zh
          }(function(hh) {
            var bh = hh.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(hh);
            for (var Bh = new zR(hh.length + (hh.length >>> 1)), xh = 0, Vh = function(hh) {
                Bh[xh++] = hh
              }, kh = 0; bh > kh; ++kh) {
              if (xh + 5 > Bh.length) {
                var Oh = new zR(xh + 8 + (bh - kh << 1));
                Oh.set(Bh), Bh = Oh
              }
              var vh = hh.charCodeAt(kh);
              128 > vh ? Vh(vh) : 2048 > vh ? (Vh(192 | vh >>> 6), Vh(128 | 63 & vh)) : vh > 55295 && 57344 > vh ? (Vh(240 | (vh = 65536 + (1047552 & vh) | 1023 & hh.charCodeAt(++kh)) >>> 18), Vh(128 | vh >>> 12 & 63), Vh(128 | vh >>> 6 & 63), Vh(128 | 63 & vh)) : (Vh(224 | vh >>> 12), Vh(128 | vh >>> 6 & 63), Vh(128 | 63 & vh))
            }
            return kn(Bh, 0, xh)
          }(sZ(bh)), {
            mtime: 0
          });
          return {
            contentType: wn,
            body: hh.buffer.slice(hh.byteOffset, hh.byteOffset + hh.byteLength),
            estimatedSize: hh.byteLength
          }
        }
        if (Bh === fR.Base64) {
          const hh = function(hh) {
              return hh ? btoa(encodeURIComponent(hh).replace(/%([0-9A-F]{2})/g, ((hh, bh) => String.fromCharCode(parseInt(bh, 16))))) : hh
            }(sZ(bh)),
            Bh = (hh => "data=" + encodeURIComponent("string" == typeof hh ? hh : sZ(hh)))(hh);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Bh,
            estimatedSize: new Blob([Bh]).size
          }
        }
        const xh = sZ(bh);
        return {
          contentType: "application/json",
          body: xh,
          estimatedSize: new Blob([xh]).size
        }
      },
      dn = hh => {
        const bh = () => "sendBeacon" === hh.transport ? {
          url: Ln(hh.url, {
            compression: fR.Base64
          }),
          encodedBody: pn(KV(KV({}, hh), {}, {
            compression: fR.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Qn(hh.url, "compression"),
          encodedBody: pn(KV(KV({}, hh), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Bh;
        try {
          Bh = pn(hh)
        } catch (Bh) {
          if (mk(hh.compression, zZ(hh.url, "compression"))) return sO.error("Failed to gzip request body, sending uncompressed payload", Bh), bh();
          throw Bh
        }
        return Bh && mk(hh.compression, zZ(hh.url, "compression")) && !((xh = Bh.body) instanceof ArrayBuffer ? Kk(new Uint8Array(xh)) : ArrayBuffer.isView(xh) && Kk(new Uint8Array(xh.buffer, xh.byteOffset, xh.byteLength))) ? (Yn = !0, bh()) : {
          url: hh.url,
          encodedBody: Bh
        };
        var xh
      },
      In = hh => {
        try {
          return dn(hh)
        } catch (kh) {
          var bh;
          return sO.error(kh), void(null === (bh = hh.callback) || void 0 === bh || bh.call(hh, {
            statusCode: 0,
            error: kh
          }))
        }
      },
      Jn = function() {
        var hh = eB((function*(hh) {
          const bh = yield function(hh) {
            return Qk.apply(this, arguments)
          }(sZ(hh.data), kh.DEBUG, {
            rethrow: !0
          });
          if (!bh) return hh;
          const Bh = yield bh.arrayBuffer();
          return KV(KV({}, hh), {}, {
            _encodedBody: {
              contentType: wn,
              body: Bh,
              estimatedSize: Bh.byteLength
            }
          })
        }));
        return function(bh) {
          return hh.apply(this, arguments)
        }
      }(),
      Sn = /Failed to fetch|NetworkError|Load failed/i,
      an = hh => "TypeError" === (null == hh ? void 0 : hh.name) && Sn.test((null == hh ? void 0 : hh.message) || ""),
      Nn = hh => {
        try {
          const bh = function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof hh || !hh) return;
            const Bh = hh.trim(),
              xh = /^\d+\s*,/.test(Bh) ? Bh.slice(0, Bh.indexOf(",")).trim() : Bh;
            if (/^\d+$/.test(xh)) {
              const hh = 1e3 * Math.min(Number(xh), 300);
              return hh > 0 ? hh : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(xh)) return;
            const Vh = /^\w{3} \w{3} /.test(xh) ? xh + " GMT" : xh,
              kh = Date.parse(Vh) - bh;
            return Number.isFinite(kh) && kh > 0 ? Math.min(kh, kV) : void 0
          }(hh());
          return iB(bh) ? void 0 : Math.min(bh, 3e4)
        } catch (hh) {
          return
        }
      },
      gn = hh => {
        const bh = In(hh);
        if (!bh) return;
        const Bh = new BB;
        mn.set(Bh, !0);
        const {
          url: xh,
          encodedBody: Vh
        } = bh;
        Bh.open(hh.method || "GET", xh, !0);
        const {
          contentType: kh,
          body: Oh
        } = null != Vh ? Vh : {};
        cO(hh.headers, (function(hh, bh) {
          Bh.setRequestHeader(bh, hh)
        })), kh && Bh.setRequestHeader("Content-Type", kh), hh.timeout && (Bh.timeout = hh.timeout), Bh.onreadystatechange = () => {
          if (4 === Bh.readyState) {
            var bh;
            const xh = {
              statusCode: Bh.status,
              text: Bh.responseText
            };
            if (200 === Bh.status) try {
              xh.json = JSON.parse(Bh.responseText)
            } catch (hh) {}
            null === (bh = hh.callback) || void 0 === bh || bh.call(hh, xh, Nn((() => Bh.getResponseHeader("Retry-After"))))
          }
        }, Bh.send(Oh)
      },
      Fn = hh => {
        const bh = In(hh);
        if (!bh) return;
        const {
          url: Bh,
          encodedBody: xh
        } = bh, {
          contentType: Vh,
          body: kh,
          estimatedSize: Oh
        } = null != xh ? xh : {}, vh = new Headers;
        cO(hh.headers, (function(hh, bh) {
          vh.append(bh, hh)
        })), Vh && vh.append("Content-Type", Vh);
        let Zh = null,
          Rh = !1;
        if (xB) {
          const bh = new xB;
          Zh = {
            signal: bh.signal,
            timeout: setTimeout((() => {
              Rh = !0;
              try {
                bh.abort(RV("AbortError", "PostHog request timed out" + ((Bh = hh.timeout) ? ` after ${Bh}ms` : "")))
              } catch (hh) {
                oh(hh)
              }
              var Bh
            }), hh.timeout)
          }
        }
        let nh = !1;
        const oh = bh => {
          var Bh;
          nh || (nh = !0, Rh && "AbortError" === (null == bh ? void 0 : bh.name) || an(bh) ? sO.warn(bh) : sO.error(bh), null === (Bh = hh.callback) || void 0 === Bh || Bh.call(hh, {
            statusCode: 0,
            error: bh
          }))
        };
        let Wh = 0;
        const Th = () => {
          Cn -= Wh, Wh = 0, Zh && clearTimeout(Zh.timeout)
        };
        try {
          const bh = KV({
              method: (null == hh ? void 0 : hh.method) || "GET",
              headers: vh,
              referrerPolicy: "strict-origin",
              body: kh,
              signal: null == Zh ? void 0 : Zh.signal
            }, hh.fetchOptions),
            xh = null != Oh ? Oh : iB(kh) ? 0 : void 0;
          bh.keepalive = "POST" === bh.method && !hh._keepaliveDisabled && !1 !== bh.keepalive && bh.body === kh && !iB(xh) && xh >= 0 && 52428.8 > Cn + xh, bh.keepalive && (Wh = xh, Cn += Wh), bB(Bh, bh).then((bh => bh.text().then((Bh => {
            var xh;
            if (nh) return;
            const Vh = {
              statusCode: bh.status,
              text: Bh
            };
            if (200 === bh.status) try {
              Vh.json = JSON.parse(Bh)
            } catch (hh) {
              sO.error(hh)
            }
            nh = !0, Th(), null === (xh = hh.callback) || void 0 === xh || xh.call(hh, Vh, Nn((() => bh.headers.get("Retry-After"))))
          })))).catch((hh => {
            Th(), oh(hh)
          })).finally(Th)
        } catch (hh) {
          Th(), oh(hh)
        }
      },
      sn = hh => {
        try {
          var bh;
          const {
            url: Bh,
            encodedBody: xh
          } = dn(hh), {
            contentType: Vh,
            body: kh,
            estimatedSize: Oh
          } = null != xh ? xh : {};
          if (!kh) return;
          const vh = kh instanceof Blob ? kh : new Blob([kh], {
            type: Vh
          });
          if (Eb.sendBeacon(Bh, vh)) return;
          const Zh = mB(hh.data) ? hh.data : null === (bh = hh.data) || void 0 === bh ? void 0 : bh.batch;
          if (mB(Zh) && Zh.length > 1 && (null != Oh ? Oh : 0) > 16384) {
            const bh = Math.ceil(Zh.length / 2),
              Bh = bh => mB(hh.data) ? bh : KV(KV({}, hh.data), {}, {
                batch: bh
              });
            return sn(KV(KV({}, hh), {}, {
              data: Bh(Zh.slice(0, bh))
            })), void sn(KV(KV({}, hh), {}, {
              data: Bh(Zh.slice(bh))
            }))
          }
          sO.warn(`Beacon of ~${null!=Oh?Oh:0} bytes was rejected by the browser, falling back to ${bB?"fetch":"XHR"}`), bB ? Fn(KV(KV({}, hh), {}, {
            _keepaliveDisabled: !0
          })) : gn(hh)
        } catch (hh) {
          sO.warn("Beacon send failed", hh)
        }
      },
      qn = (hh, bh, Bh, xh) => {
        const Vh = "query" === xh ? "POST" === bh ? "sent_at" : "_" : void 0;
        return Ln(Bh === fR.GZipJS ? Qn(hh, "compression") : hh, KV(KV({}, Vh ? {
          [Vh]: Date.now().toString()
        } : {}), Bh === fR.GZipJS ? {} : {
          compression: Bh
        }))
      },
      zn = (() => {
        const hh = [];
        return bB && hh.push({
          transport: "fetch",
          method: Fn
        }), BB && hh.push({
          transport: "XHR",
          method: gn
        }), (null == Eb ? void 0 : Eb.sendBeacon) && hh.push({
          transport: "sendBeacon",
          method: sn
        }), hh
      })();
    let cn = !Kn && -1 === (null == kB ? void 0 : kB.indexOf("MSIE")) && -1 === (null == kB ? void 0 : kB.indexOf("Mozilla"));

    function Dn(hh, bh, Bh) {
      var xh, Vh, kh;
      Bh && (bh = KV(KV({}, bh), {}, {
        callback: hh => Bh(hh)
      })), hh.__loaded ? cn ? hh.__request_queue.push(bh) : hh.rateLimiter.isServerRateLimited(bh.batchKey) ? bh.fireCallbackOnDrop && (null === (Vh = bh.callback) || void 0 === Vh || Vh.call(bh, {
        statusCode: 429
      })) : (bh.transport = bh.transport || hh.config.api_transport, bh.headers = KV(KV({}, hh.config.request_headers), bh.headers), bh.compression = "best-available" === bh.compression ? null !== (xh = hh.compression) && void 0 !== xh ? xh : bh.compressionFallback : bh.compression, (iB(hh.config.disable_beacon) ? hh.config.__preview_disable_beacon : hh.config.disable_beacon) && (bh.disableTransport = ["sendBeacon"]), bh.fetchOptions = bh.fetchOptions || hh.config.fetch_options, ((hh, bh) => {
        var Bh, xh, Vh;
        const kh = KV(KV({}, hh), {}, {
          callback: null != bh ? bh : bh => {
            var Bh;
            return null === (Bh = hh.callback) || void 0 === Bh ? void 0 : Bh.call(hh, bh)
          }
        });
        kh.timeout = kh.timeout || 6e4;
        const Oh = null !== (Bh = kh.transport) && void 0 !== Bh ? Bh : "fetch";
        "sendBeacon" === Oh && iB(kh.compression) && kh.data && (kh.compression = fR.Base64), "POST" === kh.method && kh.data && ("capture-body" === kh.timestampMode ? kh.data = (hh => {
          var bh, Bh;
          const xh = (mB(hh) ? hh : [hh]).map((hh => KV(KV({}, hh), hh.timestamp instanceof Date && !isNaN(hh.timestamp.getTime()) ? {
              timestamp: hh.timestamp.toISOString()
            } : {}))),
            Vh = xh[0];
          return {
            api_key: null !== (bh = null == Vh || null === (Bh = Vh.properties) || void 0 === Bh ? void 0 : Bh.token) && void 0 !== bh ? bh : null == Vh ? void 0 : Vh.token,
            batch: xh,
            sent_at: (new Date).toISOString()
          }
        })(kh.data) : "body" === kh.timestampMode && (kh.data = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return mB(hh) ? hh.map((hh => KV(KV({}, hh), {}, {
            sent_at: bh
          }))) : KV(KV({}, hh), {}, {
            sent_at: bh
          })
        }(kh.data))), kh.url = qn(kh.url, kh.method, kh.compression, kh.timestampMode);
        const vh = zn.filter((hh => !kh.disableTransport || !hh.transport || !kh.disableTransport.includes(hh.transport))),
          Zh = null !== (xh = null === (Vh = function(hh, bh) {
            for (let Bh = 0; hh.length > Bh; Bh++)
              if (bh(hh[Bh])) return hh[Bh]
          }(vh, (hh => hh.transport === Oh))) || void 0 === Vh ? void 0 : Vh.method) && void 0 !== xh ? xh : vh[0].method;
        if (!Zh) throw new Error("No available transport method");
        const Rh = hh => {
          try {
            Zh(hh)
          } catch (hh) {
            var bh;
            an(hh) ? sO.warn(hh) : sO.error(hh), null === (bh = kh.callback) || void 0 === bh || bh.call(kh, {
              statusCode: 0,
              error: hh
            })
          }
        };
        "sendBeacon" !== Oh && !kh.preferSyncCompression && kh.data && kh.compression === fR.GZipJS && VB && "undefined" != typeof Promise && !Yn ? Jn(kh).then((hh => {
          Rh(hh)
        })).catch((bh => {
          if (wk(bh)) return Yn = !0, void Rh(KV(KV({}, kh), {}, {
            compression: void 0,
            url: qn(hh.url, hh.method, void 0, hh.timestampMode)
          }));
          (hh => {
            if (!hh || "object" != typeof hh) return !1;
            const bh = "name" in hh ? String(hh.name) : "";
            return wk(hh) || bh === Xk
          })(bh) && (Yn = !0), Rh(kh)
        })) : Rh(kh)
      })(bh, ((xh, Vh) => {
        var kh, Oh, vh;
        hh.rateLimiter.checkForLimiting(xh), 400 > xh.statusCode || null === (kh = (Oh = hh.config).on_request_error) || void 0 === kh || kh.call(Oh, xh), Bh ? Bh(xh, Vh) : null === (vh = bh.callback) || void 0 === vh || vh.call(bh, xh)
      }))) : bh.fireCallbackOnDrop && (null === (kh = bh.callback) || void 0 === kh || kh.call(bh, {
        statusCode: 0
      }))
    }
    var jn = class {
      constructor(hh, bh) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = rB((null == bh ? void 0 : bh.flush_interval_ms) || 3e3, 250, 5e3, sO.createLogger("flush interval"), 3e3), this._sendRequest = hh
      }
      enqueue(hh) {
        this._queue.push(hh), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const hh = this._queue.length > 0 ? this._formatQueue() : {},
          bh = Object.values(hh);
        [...bh.filter((hh => 0 === hh.url.indexOf("/e"))), ...bh.filter((hh => 0 !== hh.url.indexOf("/e")))].map((hh => {
          this._sendRequestSafely(KV(KV({}, hh), {}, {
            callback: void 0
          }), "sendBeacon")
        }))
      }
      enable() {
        this._isPaused = !1, this._setFlushTimeout()
      }
      _setFlushTimeout() {
        this._isPaused || (this._flushTimeout = setTimeout((() => {
          this._clearFlushTimeout(), this._flush()
        }), this._flushTimeoutMs))
      }
      _flush() {
        if (this._queue.length > 0) {
          const hh = this._formatQueue();
          for (const bh in hh) this._sendRequestSafely(hh[bh])
        }
      }
      _sendRequestSafely(hh, bh) {
        try {
          this._sendRequest(hh, bh)
        } catch (hh) {
          sO.error(hh)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const hh = {},
          bh = {};
        cO(this._queue, (Bh => {
          var xh;
          const Vh = Bh,
            kh = ((Vh ? Vh.batchKey : null) || Vh.url) + (Vh.batchGroup ? `:${Vh.batchGroup}` : "");
          iB(hh[kh]) && (hh[kh] = KV(KV({}, Vh), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), bh[kh] = []), null === (xh = hh[kh].data) || void 0 === xh || xh.push(Vh.data), Vh.callback && bh[kh].push(Vh.callback)
        }));
        for (const Bh in bh) {
          const xh = bh[Bh];
          xh.length && (hh[Bh].callback = hh => {
            for (const bh of xh) bh(hh)
          })
        }
        return this._queue = [], hh
      }
    };
    const en = ["retriesPerformedSoFar"];
    var Gn = class {
        constructor(hh) {
          this._instance = hh, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!iB(Ab) && "onLine" in Ab.navigator) {
            if (this._areWeOnline = Ab.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, UO(Ab, "online", this._onlineListener), UO(Ab, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(hh, bh) {
          let {
            retriesPerformedSoFar: Bh
          } = hh, xh = Lk(hh, en);
          IB(Bh) && (xh.url = Ln(xh.url, {
            retry_count: Bh
          })), Dn(this._instance, bh ? KV(KV({}, xh), {}, {
            transport: bh
          }) : xh, ((hh, bh) => {
            var Vh;
            if (200 !== hh.statusCode && (400 > hh.statusCode || hh.statusCode >= 500)) {
              if ((0 === hh.statusCode ? 3 : 10) > (null != Bh ? Bh : 0)) return void this._enqueue(KV({
                retriesPerformedSoFar: Bh
              }, xh), bh);
              0 === hh.statusCode && sO.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Bh?Bh:0} retries.`)
            }
            null === (Vh = xh.callback) || void 0 === Vh || Vh.call(xh, hh)
          }))
        }
        _enqueue(hh, bh) {
          const Bh = hh.retriesPerformedSoFar || 0;
          hh.retriesPerformedSoFar = Bh + 1;
          const xh = Math.max(function(hh) {
              const bh = 3e3 * Math.pow(2, hh),
                Bh = bh / 2,
                xh = Math.min(18e5, bh),
                Vh = (Math.random() - .5) * (xh - Bh);
              return Math.ceil(xh + Vh)
            }(Bh), null != bh ? bh : 0),
            Vh = Date.now() + xh;
          this._queue.push({
            retryAt: Vh,
            requestOptions: hh
          });
          let kh = `Enqueued failed request for retry in ${xh}`;
          navigator.onLine || (kh += " (Browser is offline)"), sO.warn(kh), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const hh = Date.now(),
            bh = [],
            Bh = this._queue.filter((Bh => hh > Bh.retryAt || (bh.push(Bh), !1)));
          if (this._queue = bh, Bh.length > 0)
            for (const {
                requestOptions: xh
              }
              of Bh) this.retriableRequest(xh)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, iB(Ab) || (this._onlineListener && (Ab.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Ab.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: hh
            }
            of this._queue) try {
            this._instance._send_request(KV(KV({}, hh), {}, {
              callback: mB(hh.data) ? void 0 : hh.callback,
              transport: "sendBeacon"
            }))
          } catch (xh) {
            sO.error(xh)
          }
          this._queue = []
        }
      },
      yn = class {
        constructor(hh) {
          this._instance = hh, this._updateScrollData = () => {
            var hh, bh, Bh, xh;
            this._context || (this._context = {});
            const Vh = this.scrollElement(),
              kh = this.scrollY(),
              Oh = Vh ? Math.max(0, Vh.scrollHeight - Vh.clientHeight) : 0,
              vh = kh + ((null == Vh ? void 0 : Vh.clientHeight) || 0),
              Zh = (null == Vh ? void 0 : Vh.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(kh), this._context.maxScrollY = Math.max(kh, null !== (hh = this._context.maxScrollY) && void 0 !== hh ? hh : 0), this._context.maxScrollHeight = Math.max(Oh, null !== (bh = this._context.maxScrollHeight) && void 0 !== bh ? bh : 0), this._context.lastContentY = vh, this._context.maxContentY = Math.max(vh, null !== (Bh = this._context.maxContentY) && void 0 !== Bh ? Bh : 0), this._context.maxContentHeight = Math.max(Zh, null !== (xh = this._context.maxContentHeight) && void 0 !== xh ? xh : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const hh = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), hh
        }
        startMeasuringScrollPosition() {
          UO(Ab, "scroll", this._updateScrollData, {
            capture: !0
          }), UO(Ab, "scrollend", this._updateScrollData, {
            capture: !0
          }), UO(Ab, "resize", this._updateScrollData)
        }
        scrollElement() {
          var hh;
          if (!this._scrollRoot) return null == Ab || null === (hh = Ab.document) || void 0 === hh ? void 0 : hh.documentElement;
          {
            const hh = mB(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Bh of hh) {
              var bh;
              const hh = null == Ab || null === (bh = Ab.document) || void 0 === bh ? void 0 : bh.querySelector(Bh);
              if (hh) return hh
            }
          }
        }
        _scrollPosition(hh) {
          var bh, Bh;
          const xh = "y" === hh ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const hh = this.scrollElement();
            return hh && hh[xh] || 0
          }
          return Ab ? "y" === hh ? Ab.scrollY || Ab.pageYOffset || (null === (bh = Ab.document) || void 0 === bh || null === (bh = bh.documentElement) || void 0 === bh ? void 0 : bh.scrollTop) || 0 : Ab.scrollX || Ab.pageXOffset || (null === (Bh = Ab.document) || void 0 === Bh || null === (Bh = Bh.documentElement) || void 0 === Bh ? void 0 : Bh.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Pn = hh => hR(null == hh ? void 0 : hh.config.mask_personal_data_properties, null == hh ? void 0 : hh.config.custom_personal_data_properties, null == hh ? void 0 : hh.config.disable_capture_url_hashes);
    var rn = class {
        constructor(hh, bh, Bh, xh) {
          this._onSessionIdCallback = hh => {
            const bh = this._getStored();
            if (bh && bh.sessionId === hh) return;
            const Bh = {
              sessionId: hh,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [mb]: Bh
            })
          }, this._instance = hh, this._sessionIdManager = bh, this._persistence = Bh, this._sessionSourceParamGenerator = xh || Pn, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[mb]
        }
        getSetOnceProps() {
          var hh;
          const bh = null === (hh = this._getStored()) || void 0 === hh ? void 0 : hh.props;
          return bh ? "r" in bh ? bR(bh, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: bh.referringDomain,
            $pathname: bh.initialPathName,
            utm_source: bh.utm_source,
            utm_campaign: bh.utm_campaign,
            utm_medium: bh.utm_medium,
            utm_content: bh.utm_content,
            utm_term: bh.utm_term
          } : {}
        }
        getSessionProps() {
          const hh = {};
          return cO(GO(this.getSetOnceProps()), ((bh, Bh) => {
            "$current_url" === Bh && (Bh = "url"), hh[`$session_entry_${HB(Bh)}`] = bh
          })), hh
        }
      },
      Un = class {
        on(hh, bh) {
          return this._events[hh] || (this._events[hh] = []), this._events[hh].push(bh), () => {
            this._events[hh] = this._events[hh].filter((hh => hh !== bh))
          }
        }
        emit(hh, bh) {
          for (const Bh of this._events[hh] || []) Bh(bh);
          for (const Bh of this._events["*"] || []) Bh(hh, bh)
        }
        constructor() {
          this._events = {}
        }
      };
    const An = qO("[SessionId]"),
      Mn = 864e5;
    var En = class {
      on(hh, bh) {
        return this._eventEmitter.on(hh, bh)
      }
      constructor(hh, bh, Bh) {
        var xh;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Un, this._sessionHasBeenIdleTooLong = (hh, bh) => !(!IB(hh) || !IB(bh)) && Math.abs(hh - bh) > this.sessionTimeoutMs, !hh.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === hh.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = hh.config, this._persistence = hh.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = bh || xv, this._windowIdGenerator = Bh || xv;
        const Vh = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * rB(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, An.createLogger("session_idle_timeout_seconds"), 1800), hh.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Vh + "_window_id", this._primary_window_exists_storage_key = "ph_" + Vh + "_primary_window_exists", this._canUseSessionStorage()) {
          const hh = Yv._parse(this._window_id_storage_key),
            bh = Yv._parse(this._primary_window_exists_storage_key);
          hh && !bh ? this._windowId = hh : Yv._remove(this._window_id_storage_key), Yv._set(this._primary_window_exists_storage_key, !0)
        }(null === (xh = this._config.bootstrap) || void 0 === xh ? void 0 : xh.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(hh) {
        return iB(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(hh), this._sessionId && hh(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((bh => bh !== hh))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Yv._is_supported()
      }
      _setWindowId(hh) {
        hh !== this._windowId && (this._windowId = hh, this._canUseSessionStorage() && Yv._set(this._window_id_storage_key, hh))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Yv._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(hh) {
        const bh = this._lastPersistedActivityTimestamp;
        return !LB(bh) && !LB(hh) && 5e3 > Math.abs(hh - bh)
      }
      _setSessionId(hh, bh, Bh) {
        const xh = bh !== this._sessionActivityTimestamp,
          Vh = !(hh !== this._sessionId || Bh !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Bh, this._sessionActivityTimestamp = bh, this._sessionId = hh, Vh && !xh || Vh && this._isActivityChangeBelowGranularity(bh) || (this._lastPersistedActivityTimestamp = bh, this._persistence.register({
          [Eh]: [bh, hh, Bh]
        }))
      }
      _useCrossTabRefreshHardening() {
        var hh;
        const bh = null === (hh = this._config) || void 0 === hh ? void 0 : hh.persistence_save_debounce_ms;
        return IB(bh) && bh > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Eh) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var hh;
        if (LB(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, bh, Bh] = this._getSessionId();
        bh === this._sessionId && Bh === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Eh]: [this._sessionActivityTimestamp, null !== (hh = this._sessionId) && void 0 !== hh ? hh : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [hh] = this._getSessionId(), bh = IB(hh) ? hh : 0, Bh = IB(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(bh, Bh)
      }
      _isSessionIdleAfterCrossTabRefresh(hh) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(hh, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const hh = this._persistence.props[Eh];
        return mB(hh) && 2 === hh.length && hh.push(hh[0]), hh || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Bh = (hh => {
              const bh = hh.replace(/-/g, "");
              if (32 !== bh.length) throw new Error("Not a valid UUID");
              if ("7" !== bh[12]) throw new Error("Not a UUIDv7");
              return parseInt(bh.substring(0, 12), 16)
            })(hh);
            return Bh > bh + 6e4 ? void An.error("Bootstrap sessionID cannot be in the future") : Bh
          } catch (hh) {
            return void An.error("Invalid sessionID in bootstrap", hh)
          }
        }(hh);
        return !iB(Bh) && (bh ? this._pendingBootstrapSession = {
          sessionId: hh,
          sessionStartTimestamp: Bh
        } : this._setSessionId(hh, (new Date).getTime(), Bh), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Ab && (Ab.removeEventListener(Gb, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Yv._remove(this._primary_window_exists_storage_key)
        }, UO(Ab, Gb, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const xh = bh || (new Date).getTime(),
          Vh = this._sessionId;
        if (Bh) this._lastCookieSyncTimestamp = xh;
        else if (LB(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > xh || xh - this._lastCookieSyncTimestamp >= 1e3) {
          var kh, Oh;
          null === (kh = (Oh = this._persistence).syncCookieProperties) || void 0 === kh || kh.call(Oh), this._lastCookieSyncTimestamp = xh
        }
        let [, vh, Zh] = this._getSessionId();
        const Rh = !iB(Vh) && vh !== Vh,
          nh = this._freshestActivityTimestamp();
        let oh = this._getWindowId();
        const Wh = this._pendingBootstrapSession,
          Th = !!Wh && (Wh.sessionStartTimestamp > xh + 6e4 || xh - Wh.sessionStartTimestamp > Mn),
          Hh = Wh ? Th : IB(Zh) && Math.abs(xh - Zh) > Mn;
        let th = !1,
          fh = Rh,
          Xh = !vh || !!Wh;
        const Kh = vh;
        let mh = !Xh && !hh && this._sessionHasBeenIdleTooLong(xh, nh);
        if (mh && (mh = this._isSessionIdleAfterCrossTabRefresh(xh), mh || An.info("cross-tab refresh kept the session alive", {
            sessionId: vh
          }), [, vh, Zh] = this._getSessionId(), mh || (Xh = !vh || !!Wh)), Xh || mh || Hh) {
          fh = !1;
          const hh = Wh && !Th;
          vh = hh ? Wh.sessionId : this._sessionIdGenerator(), oh = this._windowIdGenerator(), An.info("new session ID assigned", {
            sessionId: vh,
            windowId: oh,
            bootstrapped: !!hh,
            changeReason: {
              noSessionId: Xh,
              activityTimeout: mh,
              sessionPastMaximumLength: Hh
            }
          }), Zh = hh ? Wh.sessionStartTimestamp : xh, this._pendingBootstrapSession = void 0, th = !0
        } else oh || (oh = this._windowIdGenerator(), th = !0), fh = fh || vh !== Kh, fh && (An.info("adopted cross-tab session id", {
          sessionId: vh,
          windowId: oh
        }), th = !0);
        const wh = IB(nh) && hh && !Hh ? nh : xh,
          lh = IB(Zh) ? Zh : (new Date).getTime();
        this._setWindowId(oh), this._setSessionId(vh, wh, lh), hh || this._resetIdleTimer();
        const Ch = {
          noSessionId: Xh,
          activityTimeout: mh,
          sessionPastMaximumLength: Hh,
          crossTabAdoption: fh
        };
        return th && this._sessionIdChangedHandlers.forEach((hh => hh(vh, oh, Ch))), {
          sessionId: vh,
          windowId: oh,
          sessionStartTimestamp: lh,
          changeReason: th ? Ch : void 0,
          lastActivityTimestamp: nh
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const hh = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: hh
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const un = function(hh, bh) {
      if (!hh) return !1;
      const Bh = hh.userAgent;
      if (Bh && PB(Bh, bh)) return !0;
      try {
        const Bh = null == hh ? void 0 : hh.userAgentData;
        if ((null == Bh ? void 0 : Bh.brands) && Bh.brands.some((hh => PB(null == hh ? void 0 : hh.brand, bh)))) return !0
      } catch (hh) {}
      return !!hh.webdriver
    };

    function ho() {
      return (ho = eB((function*() {
        const hh = null == Eb ? void 0 : Eb.userAgentData;
        if (null == hh ? void 0 : hh.getHighEntropyValues) try {
          const bh = yield hh.getHighEntropyValues(["model"]), Bh = null == bh ? void 0 : bh.model;
          return YB(Bh) && Bh.length > 0 ? Bh : void 0
        } catch (hh) {
          return void sO.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", hh)
        }
      }))).apply(this, arguments)
    }

    function bo(hh, bh) {
      let Bh = `$survey_${bh}/${hh.id}`;
      return hh.current_iteration && hh.current_iteration > 0 && (Bh = `$survey_${bh}/${hh.id}/${hh.current_iteration}`), Bh
    }

    function Bo(hh) {
      var bh;
      return !!(null === (bh = hh.conditions) || void 0 === bh || null === (bh = bh.events) || void 0 === bh || null === (bh = bh.values) || void 0 === bh ? void 0 : bh.length)
    }
    const xo = (hh, bh) => {
        if (!(hh => {
            try {
              new RegExp(hh)
            } catch (hh) {
              return !1
            }
            return !0
          })(bh)) return !1;
        try {
          return new RegExp(bh).test(hh)
        } catch (hh) {
          return !1
        }
      },
      Vo = hh => hh.toLowerCase(),
      ko = {
        exact: (hh, bh) => bh.some((bh => hh.some((hh => bh === hh)))),
        is_not: (hh, bh) => bh.every((bh => hh.every((hh => bh !== hh)))),
        regex: (hh, bh) => bh.some((bh => hh.some((hh => xo(bh, hh))))),
        not_regex: (hh, bh) => bh.every((bh => hh.every((hh => !xo(bh, hh))))),
        icontains: (hh, bh) => bh.map(Vo).some((bh => hh.map(Vo).some((hh => bh.includes(hh))))),
        not_icontains: (hh, bh) => bh.map(Vo).every((bh => hh.map(Vo).every((hh => !bh.includes(hh))))),
        gt: (hh, bh) => bh.some((bh => {
          const Bh = parseFloat(bh);
          return !isNaN(Bh) && hh.some((hh => Bh > parseFloat(hh)))
        })),
        lt: (hh, bh) => bh.some((bh => {
          const Bh = parseFloat(bh);
          return !isNaN(Bh) && hh.some((hh => Bh < parseFloat(hh)))
        }))
      };

    function Oo(hh, bh) {
      return !hh || Object.entries(hh).every((hh => {
        let [Bh, xh] = hh;
        const Vh = null == bh ? void 0 : bh[Bh];
        if (null == Vh) return !1;
        const kh = ko[xh.operator];
        return !!kh && kh(xh.values.map(String), [String(Vh)])
      }))
    }

    function vo(hh, bh, Bh) {
      return sZ({
        distinct_id: hh,
        userPropertiesToSet: bh,
        userPropertiesToSetOnce: Bh
      })
    }
    const Zo = "custom",
      Ro = "i.posthog.com",
      no = /^\/static\//,
      oo = ["/s/", "/e/", "/i/"];
    var Wo = class {
      constructor(hh) {
        this._regionCache = {}, this.instance = hh
      }
      get apiHost() {
        const hh = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === hh ? "https://us.i.posthog.com" : hh
      }
      get flagsApiHost() {
        const hh = this.instance.config.flags_api_host;
        return hh ? hh.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var hh;
        let bh = null === (hh = this.instance.config.ui_host) || void 0 === hh ? void 0 : hh.replace(/\/$/, "");
        return bh || (bh = this.apiHost.replace(`.${Ro}`, ".posthog.com")), "https://app.posthog.com" === bh ? "https://us.posthog.com" : bh
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Zo), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(hh) {
        if (!no.test(hh)) return;
        const bh = this.instance.config.asset_host;
        return "string" == typeof bh && bh.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(hh) {
        const bh = qZ(hh);
        return bh ? bh.protocol + "//" + bh.host + bh.pathname : void 0
      }
      _prepareEndpoint(hh, bh, Bh) {
        if ("ui" === hh) return Bh;
        let xh = Bh;
        const Vh = this.instance.config.rewriteRequestPath;
        if (Vh) {
          var kh;
          const hh = (null === (kh = qZ(Bh)) || void 0 === kh ? void 0 : kh.href) || Bh;
          xh = Vh(new URL(hh)).toString()
        }
        if (Vh && "api" === hh && oo.some((hh => 0 === bh.indexOf(hh)))) {
          const hh = this._urlKey(xh);
          if (hh) {
            const bh = this.apiHost;
            let Bh = this._ingestionEndpoints;
            (null == Bh ? void 0 : Bh.apiHost) === bh && Bh.rewriteRequestPath === Vh || (Bh = {
              apiHost: bh,
              rewriteRequestPath: Vh,
              urls: new Set
            }, this._ingestionEndpoints = Bh), Bh.urls.add(hh)
          }
        }
        return xh
      }
      isIngestionEndpoint(hh) {
        const bh = this._ingestionEndpoints,
          Bh = this._urlKey(hh);
        return (null == bh ? void 0 : bh.apiHost) === this.apiHost && bh.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Bh && bh.urls.has(Bh)
      }
      endpointFor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (bh && (bh = "/" === bh[0] ? bh : `/${bh}`), "ui" === hh) return this._prepareEndpoint(hh, bh, this.uiHost + bh);
        if ("flags" === hh) return this._prepareEndpoint(hh, bh, this.flagsApiHost + bh);
        if ("assets" === hh) {
          const Bh = this._staticAssetHostOverride(bh);
          if (Bh) return this._prepareEndpoint(hh, bh, `${Bh}${bh}`)
        }
        if (this.region === Zo) return this._prepareEndpoint(hh, bh, this.apiHost + bh);
        const Bh = Ro + bh;
        switch (hh) {
          case "assets":
            return this._prepareEndpoint(hh, bh, `https://${this.region}-assets.${Bh}`);
          case "api":
            return this._prepareEndpoint(hh, bh, `https://${this.region}.${Bh}`)
        }
      }
    };
    const To = qO("[Surveys]"),
      Ho = hh => {
        try {
          const bh = (hh => ((hh, bh) => `seenSurvey_${function(hh){return hh.current_iteration&&hh.current_iteration>0?`${hh.id}_${hh.current_iteration}`:hh.id}(bh)}`)(0, hh))(hh);
          if (localStorage.getItem(bh)) return;
          localStorage.setItem(bh, "true")
        } catch (hh) {
          To.error("Failed to persist survey seen state", hh)
        }
      },
      to = [mR, lR, wR],
      fo = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: dR
      },
      Xo = qO("[PostHog ExternalIntegrations]"),
      Ko = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var mo = class {
      constructor(hh) {
        this._instance = hh
      }
      _loadScript(hh, bh) {
        var Bh, xh;
        null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (xh = Bh.loadExternalDependency) || void 0 === xh || xh.call(Bh, this._instance, hh, (hh => {
          if (hh) return Xo.error("failed to load script", hh);
          bh()
        }))
      }
      startIfEnabledOrStop() {
        var hh;
        for (const [Vh, kh] of Object.entries(null !== (hh = this._instance.config.integrations) && void 0 !== hh ? hh : {})) {
          var bh, Bh, xh;
          kh && !(null === (bh = vB.__PosthogExtensions__) || void 0 === bh || null === (bh = bh.integrations) || void 0 === bh ? void 0 : bh[Vh]) && this._loadScript(Ko[Vh], (() => {
            var hh;
            null === (hh = vB.__PosthogExtensions__) || void 0 === hh || null === (hh = hh.integrations) || void 0 === hh || null === (hh = hh[Vh]) || void 0 === hh || hh.start(this._instance)
          })), !kh && (null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (Bh = Bh.integrations) || void 0 === Bh ? void 0 : Bh[Vh]) && (null === (xh = vB.__PosthogExtensions__) || void 0 === xh || null === (xh = xh.integrations) || void 0 === xh || null === (xh = xh[Vh]) || void 0 === xh || xh.stop())
        }
      }
    };
    const wo = "autocapture",
      Co = "featureFlags",
      io = "logs",
      Yo = "surveys";
    var Qo = class {
        constructor(hh) {
          this._instance = hh
        }
        initialize() {}
        get(hh) {
          const bh = this._instance.persistence;
          if ("string" == typeof hh) return null == bh ? void 0 : bh.get_property(hh);
          const Bh = {};
          for (const xh of hh) {
            const hh = null == bh ? void 0 : bh.get_property(xh);
            iB(hh) || (Bh[xh] = hh)
          }
          return Bh
        }
        set(hh, bh) {
          var Bh;
          null === (Bh = this._instance.persistence) || void 0 === Bh || Bh.register("string" == typeof hh ? {
            [hh]: bh
          } : hh)
        }
        remove(hh) {
          var bh;
          null === (bh = this._instance.persistence) || void 0 === bh || bh.unregister(hh)
        }
      },
      Lo = class {
        constructor(hh) {
          this.instance = hh, this._logger = sO, this.kv = new Qo(hh), this.onEvent = hh => JR(this.instance._addCaptureHook(((bh, Bh) => {
            if (Bh) try {
              hh({
                event: bh,
                properties: Bh.properties
              })
            } catch (hh) {
              this._logger.error("Browser extension event listener failed", hh)
            }
          }))), this.onRemoteConfig = hh => {
            const bh = bh => {
                try {
                  hh(bh)
                } catch (hh) {
                  this._logger.error("Browser extension remote config listener failed", hh)
                }
              },
              Bh = this.instance._internalEventEmitter.on("extensionsRemoteConfig", bh);
            return this.instance._lastRemoteConfig && bh(this.instance._lastRemoteConfig), JR(Bh)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var hh;
          return null !== (hh = this.instance.get_property("$device_id")) && void 0 !== hh ? hh : this.distinctId
        }
        get deviceId() {
          const hh = this.instance.get_property(Yh);
          return "string" == typeof hh ? hh : void 0
        }
        get library() {
          return {
            name: kh.LIB_NAME,
            version: kh.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var hh, bh;
          return null !== (hh = null === (bh = this.instance.persistence) || void 0 === bh ? void 0 : bh.get_initial_props()) && void 0 !== hh ? hh : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var hh, bh, Bh, xh, Vh;
            const kh = null === (hh = this.instance.sessionManager) || void 0 === hh ? void 0 : hh.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (bh = null == kh ? void 0 : kh.sessionId) && void 0 !== bh ? bh : "",
              windowId: null !== (Bh = null == kh ? void 0 : kh.windowId) && void 0 !== Bh ? Bh : "",
              sessionStartTimestamp: null !== (xh = null == kh ? void 0 : kh.sessionStartTimestamp) && void 0 !== xh ? xh : 0,
              lastActivityTimestamp: null !== (Vh = null == kh ? void 0 : kh.lastActivityTimestamp) && void 0 !== Vh ? Vh : 0
            }
          } catch (hh) {
            return {
              sessionId: "",
              windowId: "",
              sessionStartTimestamp: 0,
              lastActivityTimestamp: 0
            }
          }
        }
        get isOptedOut() {
          return this.instance.has_opted_out_capturing()
        }
        get canCapture() {
          return wB(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(hh) {
          let bh;
          switch (hh) {
            case Co:
            case "featureFlagsCommon":
              bh = this.instance.featureFlags;
              break;
            case io:
              bh = this.instance.logs;
              break;
            case Yo:
              bh = this.instance.surveys;
              break;
            case wo:
              bh = this.instance.autocapture
          }
          return bh
        }
        capture(hh, bh, Bh) {
          Bh ? this.instance.capture(hh, bh, {
            timestamp: Bh.timestamp,
            uuid: Bh.uuid,
            $set: Bh.set,
            $set_once: Bh.setOnce
          }) : this.instance.capture(hh, bh)
        }
        registerDynamicEventProperties(hh) {
          return JR(this.instance._registerExtensionEventProperties(hh))
        }
        sendRequest(hh) {
          var bh = this;
          return eB((function*(hh) {
            let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var xh;
            const Vh = null !== (xh = Bh.target) && void 0 !== xh ? xh : "api",
              kh = bh.instance.requestRouter.endpointFor(Vh, hh),
              Oh = "api" === Vh && "/i/v1/logs" === hh,
              vh = {
                method: Bh.method,
                url: Bh.query ? Ln(kh, Bh.query) : kh,
                data: Bh.body,
                headers: Bh.headers,
                timeout: Bh.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Bh.transport,
                compression: Bh.compression,
                compressionFallback: "flags" === Bh.target && "best-available" === Bh.compression ? RB.Base64 : void 0,
                timestampMode: Bh.sentAt
              };
            return Oh && (vh.batchKey = "logs"), "sendBeacon" === Bh.transport ? (bh.instance._send_request(vh), {
              statusCode: 202
            }) : new Promise((hh => {
              vh.callback = hh, bh.instance._send_request(vh)
            }))
          })).apply(this, arguments)
        }
      };
    const po = {};
    let Io = 0;
    const Jo = () => {},
      So = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      ao = "Surveys module not available",
      No = "sanitize_properties is deprecated. Use before_send instead",
      go = "Invalid value for property_denylist config: ",
      Fo = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      so = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      qo = hh => "$" === hh.charAt(0) && !WB(so, hh),
      zo = /^[A-Za-z0-9_-]{1,400}$/,
      co = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Do = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      jo = ["token", "distinct_id", Lb],
      eo = "posthog",
      Go = hh => {
        const bh = {};
        return hh && "unset" !== hh ? ("2025-11-30" > hh || (bh.strictMinimumDuration = !0), "2026-05-30" > hh || (bh.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > hh || (bh.streamNetworkBody = !0), "2026-08-30" > hh || (bh.captureJsonLd = !0), bh) : bh
      },
      yo = hh => {
        var bh;
        return KV({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: rO(null == ub ? void 0 : ub.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Jo,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != hh ? hh : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: hB && YB(null == hB ? void 0 : hB.search) && -1 !== hB.search.indexOf("__posthog_debug=true") || !1,
          cookie_expiration: 365,
          upgrade: !1,
          disable_session_recording: !1,
          disable_persistence: !1,
          disable_web_experiments: !0,
          disable_surveys: !1,
          disable_surveys_automatic_display: !1,
          disable_conversations: !1,
          disable_product_tours: !1,
          disableDeviceModel: !1,
          reuseAnonymousId: !1,
          disable_external_dependency_loading: !1,
          strict_script_versioning: "fallback",
          enable_recording_console_log: void 0,
          secure_cookie: "https:" === (null == Ab || null === (bh = Ab.location) || void 0 === bh ? void 0 : bh.protocol),
          ip: !1,
          opt_out_capturing_by_default: !1,
          opt_out_persistence_by_default: !1,
          opt_out_useragent_filter: !1,
          opt_out_capturing_persistence_type: "localStorage",
          consent_persistence_name: null,
          opt_out_capturing_cookie_prefix: null,
          opt_in_site_apps: !1,
          property_denylist: [],
          respect_dnt: !1,
          sanitize_properties: null,
          request_headers: {},
          request_batching: !0,
          properties_string_max_length: 65535,
          mask_all_element_attributes: !1,
          mask_all_text: !1,
          mask_personal_data_properties: !1,
          custom_personal_data_properties: [],
          advanced_disable_flags: !1,
          advanced_disable_decide: !1,
          advanced_disable_feature_flags: !1,
          advanced_disable_feature_flags_on_first_load: !1,
          advanced_only_evaluate_survey_feature_flags: !1,
          advanced_feature_flags_dedup_per_session: !1,
          advanced_enable_surveys: !1,
          advanced_disable_toolbar_metrics: !1,
          feature_flag_request_timeout_ms: 3e3,
          feature_flag_request_max_retries: 1,
          surveys_request_timeout_ms: 1e4,
          on_request_error(hh) {
            sO.error("Bad HTTP status: " + hh.statusCode + " " + hh.text)
          },
          get_device_id: hh => hh,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: eb,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Jo
        }, (hh => ({
          rageclick: hh && hh >= "2026-05-30" ? {
            content_ignorelist: yv,
            ignore_text_selection: !0
          } : !hh || "2025-11-30" > hh || {
            content_ignorelist: !0
          },
          capture_pageview: !hh || "2025-05-24" > hh || "history_change",
          session_recording: Go(hh),
          external_scripts_inject_target: hh && hh >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: hh && hh >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: hh && hh >= "2026-05-30" ? 250 : 0,
          split_storage: !(!hh || "2026-05-30" > hh),
          detect_google_search_app: !(!hh || "2026-05-30" > hh),
          disable_capture_url_hashes: !(!hh || "2026-06-25" > hh),
          cookieWinsOnConflict: !(!hh || "unset" === hh || "2026-08-29" > hh)
        }))(hh))
      },
      Po = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      ro = hh => {
        const bh = {};
        for (const [Vh, kh] of Po) iB(hh[Vh]) || (bh[kh] = hh[Vh]);
        const Bh = DO({}, bh, hh),
          xh = hh.__preview_external_dependency_versioned_paths;
        return iB(xh) || (iB(hh.strict_script_versioning) && (Bh.strict_script_versioning = !!xh), YB(xh) && iB(hh.asset_host) && (Bh.asset_host = xh)), mB(hh.property_blacklist) && (iB(hh.property_denylist) ? Bh.property_denylist = hh.property_blacklist : mB(hh.property_denylist) ? Bh.property_denylist = [...hh.property_blacklist, ...hh.property_denylist] : sO.error(go + hh.property_denylist)), Bh
      };
    var Uo = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(hh) {
          sO.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = hh
        }
      },
      Ao = class hh {
        _removeExtension(hh) {
          if (!hh) return;
          const bh = this._extensions.indexOf(hh); - 1 !== bh && this._extensions.splice(bh, 1)
        }
        _replaceExtension(hh, bh) {
          var Bh;
          return this._removeExtension(hh), this._extensions.push(bh), null === (Bh = bh.initialize) || void 0 === Bh || Bh.call(bh), bh
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const hh = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!hh && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let bh, Bh, xh;
          hh ? (bh = `persistence is set to '${this.config.persistence}'`, Bh = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", xh = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (bh = "persistence is disabled (disable_persistence is true)", Bh = "on every page load", xh = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${bh} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Bh}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${xh}`)
        }
        _syncCookielessIdentity() {
          const hh = this.persistence;
          if (!hh || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || hh.load(!0);
          const bh = this.get_distinct_id();
          if (!bh || "$posthog_cookieless" === bh) {
            const bh = this.config.get_device_id(xv());
            this.register({
              distinct_id: bh,
              $device_id: bh
            }), hh.set_property(Kb, Db)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var hh, bh;
          return null !== (hh = null === (bh = this.featureFlags) || void 0 === bh ? void 0 : bh.hasLoadedFlags) && void 0 !== hh && hh
        }
        get flagsEndpointWasHit() {
          var hh, bh;
          return null !== (hh = null === (bh = this.featureFlags) || void 0 === bh ? void 0 : bh.hasLoadedFlags) && void 0 !== hh && hh
        }
        constructor() {
          var bh;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Uo, this._personProcessingSetOncePropertiesSent = !1, this.version = kh.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Un, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = yo(), this.SentryIntegration = LZ, this.sentryIntegration = hh => function(hh, bh) {
            const Bh = QZ(hh, bh);
            return {
              name: YZ,
              processEvent: hh => Bh(hh)
            }
          }(this, hh), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new yn(this), this.pageViewManager = new pZ(this), this.rateLimiter = new FR(this), this.requestRouter = new Wo(this), this.consent = new Qv(this), this.externalIntegrations = new mo(this);
          const Bh = null !== (bh = hh.__defaultExtensionClasses) && void 0 !== bh ? bh : {};
          this.featureFlags = Bh.featureFlags && new Bh.featureFlags(this), this.toolbar = Bh.toolbar && new Bh.toolbar(this), this.surveys = Bh.surveys && new Bh.surveys(this), this.conversations = Bh.conversations && new Bh.conversations(this), this.logs = Bh.logs && new Bh.logs(this), this.metrics = Bh.metrics && new Bh.metrics(this), this.experiments = Bh.experiments && new Bh.experiments(this), this.exceptions = Bh.exceptions && new Bh.exceptions(this), this.people = {
            set: (hh, bh, Bh) => {
              const xh = YB(hh) ? {
                [hh]: bh
              } : hh;
              this.setPersonProperties(xh), null == Bh || Bh({})
            },
            set_once: (hh, bh, Bh) => {
              const xh = YB(hh) ? {
                [hh]: bh
              } : hh;
              this.setPersonProperties(void 0, xh), null == Bh || Bh({})
            }
          }, this.on("eventCaptured", (hh => sO.info(`send "${null==hh?void 0:hh.event}"`, hh)))
        }
        init(bh, Bh, xh) {
          if (xh && xh !== eo) {
            var Vh;
            const kh = null !== (Vh = po[xh]) && void 0 !== Vh ? Vh : new hh;
            return kh._init(bh, Bh, xh), po[xh] = kh, po[eo][xh] = kh, kh
          }
          return this._init(bh, Bh, xh)
        }
        _init(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          var xh, Vh, Oh;
          const vh = YB(hh) ? hh.trim() : "";
          if (!vh) return sO.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Zh;
          if (this.__loaded) return vh !== (null === (Zh = this.config) || void 0 === Zh ? void 0 : Zh.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${vh}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = yo(bh.defaults), bh.debug = this._checkLocalStorageForDebug(bh.debug), this._originalUserConfig = bh, this._triggered_notifs = [], bh.person_profiles ? this._initialPersonProfilesConfig = bh.person_profiles : bh.process_person && (this._initialPersonProfilesConfig = bh.process_person);
          const Rh = yo(bh.defaults),
            nh = ro(bh),
            oh = DO({}, Rh, nh, {
              name: Bh,
              token: vh
            });
          lB(Rh.rageclick) && lB(nh.rageclick) && (oh.rageclick = DO({}, Rh.rageclick, nh.rageclick)), lB(Rh.session_recording) && lB(nh.session_recording) && (oh.session_recording = DO({}, Rh.session_recording, nh.session_recording)), this.set_config(oh), this.config.on_xhr_error && sO.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = bh.disable_compression ? void 0 : fR.GZipJS;
          const Wh = this._is_persistence_disabled(),
            Th = !this._inCookielessMode();
          if (this.persistence = new tR(this.config, Wh, !0, Th), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new tR(KV(KV({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Wh, !1, Th), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Wh && Yv._is_supported()) {
            const hh = Yv._parse(this._sessionRegisteredPropertiesStorageKey);
            mB(hh) && hh.forEach((hh => {
              YB(hh) && this._sessionRegisteredPropKeys.add(hh)
            }))
          } else Yv._remove(this._sessionRegisteredPropertiesStorageKey);
          const Hh = KV({}, this.persistence.props),
            th = KV({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new jn(((hh, bh) => this._send_retriable_request(hh, bh)), this.config.request_queue_config), this._retryQueue = new Gn(this), this.__request_queue = [];
          const fh = this._inCookielessMode();
          fh || (this.sessionManager = new En(this), this.sessionPropsManager = new rn(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((hh, bh, Bh) => {
            ((null == Bh ? void 0 : Bh.activityTimeout) || (null == Bh ? void 0 : Bh.sessionPastMaximumLength) || (null == Bh ? void 0 : Bh.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (sO.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(fh)
          }), 0)) : (sO.info("Initializing extensions synchronously"), this._initExtensions(fh)), kh.DEBUG = kh.DEBUG || this.config.debug, kh.DEBUG && sO.info("Starting in debug mode", {
            this: this,
            config: bh,
            thisC: KV({}, this.config),
            p: Hh,
            s: th
          }), this.config.identity_distinct_id && !(null === (xh = bh.bootstrap) || void 0 === xh ? void 0 : xh.distinctID) && (bh.bootstrap = KV(KV({}, bh.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Xh = null === (Vh = bh.bootstrap) || void 0 === Vh ? void 0 : Vh.distinctID;
          if (this._hasStableInitialDistinctId = !!Xh && !QB(Xh), null === (Oh = bh.bootstrap) || void 0 === Oh ? void 0 : Oh.distinctID) {
            const hh = bh.bootstrap.distinctID,
              Bh = this.get_distinct_id(),
              xh = this.persistence.get_property(Kb);
            if (bh.bootstrap.isIdentifiedID && null != Bh && Bh !== hh && "anonymous" === xh) this.identify(hh);
            else if (bh.bootstrap.isIdentifiedID && null != Bh && Bh !== hh && "identified" === xh) sO.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Bh = this.config.get_device_id(xv()),
                xh = bh.bootstrap.isIdentifiedID ? Bh : hh;
              this.persistence.set_property(Kb, bh.bootstrap.isIdentifiedID ? jb : Db), this.register({
                distinct_id: hh,
                $device_id: xh
              })
            }
          }
          if (fh) this.register_once({
            distinct_id: Qb,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const hh = this.config.get_device_id(xv());
            this.register_once({
              distinct_id: hh,
              $device_id: hh
            }, ""), this.persistence.set_property(Kb, Db)
          }
          return UO(Ab, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), UO(Ab, "pageshow", (() => {
            var hh;
            this._isPageUnloading = !1, this._isShutdown || null === (hh = this._retryQueue) || void 0 === hh || hh.resume()
          })), bh.segment ? iZ(this, (() => this._loaded())) : this._loaded(), wB(this.config._onCapture) && this.config._onCapture !== Jo && (sO.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (hh => this.config._onCapture(hh.event, hh)))), this.config.ip && sO.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return ho.apply(this, arguments)
          }().then((hh => {
            hh && this.register({
              [Qh]: hh
            })
          })).catch(Jo), this
        }
        _isSharedExtension(hh) {
          const bh = hh;
          return YB(bh.name) && wB(bh.setup)
        }
        _enrollExtension(hh, bh) {
          var Bh = this;
          this._isSharedExtension(hh) ? bh.push(eB((function*() {
            try {
              yield hh.setup(Bh._getBrowserClientAdapter())
            } catch (Bh) {
              sO.error(`Failed to set up extension "${hh.name}"`, Bh);
              try {
                var bh;
                yield null === (bh = hh.dispose) || void 0 === bh ? void 0 : bh.call(hh)
              } catch (bh) {
                sO.error(`Failed to dispose extension "${hh.name}"`, bh)
              }
            }
          }))) : this._extensions.push(hh)
        }
        _enrollFeatureFlags() {
          var bh, Bh, xh, Vh = this;
          const kh = null !== (bh = null === (Bh = this.config.__extensionClasses) || void 0 === Bh ? void 0 : Bh.featureFlags) && void 0 !== bh ? bh : null === (xh = hh.__defaultExtensionClasses) || void 0 === xh ? void 0 : xh.featureFlags;
          var Oh, vh, Zh;
          if (kh)
            if (this.featureFlags && this.featureFlags instanceof kh || (null === (Oh = this._featureFlagsReloadingUnsubscribe) || void 0 === Oh || Oh.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new kh(this)), wB(this.featureFlags.onReloading) && wB(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const hh = this.featureFlags;
                eB((function*() {
                  try {
                    yield hh.setup(Vh._getBrowserClientAdapter())
                  } catch (bh) {
                    sO.error("Failed to set up feature flags", bh);
                    const xh = Vh._featureFlagsReloadingUnsubscribe;
                    Vh._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == xh || xh()
                    } catch (hh) {
                      sO.error("Failed to unsubscribe feature flag reloading", hh)
                    }
                    try {
                      yield hh.dispose()
                    } catch (hh) {
                      sO.error("Failed to dispose feature flags", hh)
                    }
                  }
                }))()
              }
            } else null === (vh = (Zh = this.featureFlags).initialize) || void 0 === vh || vh.call(Zh)
        }
        _initExtensions(bh) {
          const Bh = performance.now(),
            xh = KV(KV({}, hh.__defaultExtensionClasses), this.config.__extensionClasses),
            Vh = [];
          var kh, Oh, vh, Zh, Rh, nh, oh, Wh;
          xh.exceptions && this._extensions.push(this.exceptions = null !== (kh = this.exceptions) && void 0 !== kh ? kh : new xh.exceptions(this)), xh.historyAutocapture && this._extensions.push(this.historyAutocapture = new xh.historyAutocapture(this)), xh.tracingHeaders && this._extensions.push(this.tracingHeaders = new xh.tracingHeaders(this)), xh.siteApps && this._extensions.push(this.siteApps = new xh.siteApps(this)), xh.sessionRecording && !bh && this._extensions.push(this.sessionRecording = new xh.sessionRecording(this)), this.config.disable_scroll_properties || Vh.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), xh.autocapture && this._enrollExtension(this.autocapture = new xh.autocapture(this), Vh), xh.surveys && this._enrollExtension(this.surveys = null !== (Oh = this.surveys) && void 0 !== Oh ? Oh : new xh.surveys(this), Vh), xh.logs && this._enrollExtension(this.logs = null !== (vh = this.logs) && void 0 !== vh ? vh : new xh.logs(this), Vh), xh.metrics && this._extensions.push(this.metrics = null !== (Zh = this.metrics) && void 0 !== Zh ? Zh : new xh.metrics(this)), xh.conversations && this._extensions.push(this.conversations = null !== (Rh = this.conversations) && void 0 !== Rh ? Rh : new xh.conversations(this)), xh.productTours && this._extensions.push(this.productTours = new xh.productTours(this)), xh.heatmaps && this._extensions.push(this.heatmaps = new xh.heatmaps(this)), xh.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new xh.webVitalsAutocapture(this)), xh.exceptionObserver && this._extensions.push(this.exceptionObserver = new xh.exceptionObserver(this)), xh.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new xh.deadClicksAutocapture(this, wZ)), xh.toolbar && this._extensions.push(this.toolbar = null !== (nh = this.toolbar) && void 0 !== nh ? nh : new xh.toolbar(this)), xh.experiments && this._extensions.push(this.experiments = null !== (oh = this.experiments) && void 0 !== oh ? oh : new xh.experiments(this)), xh.webMCP && this._extensions.push(this.webMCP = null !== (Wh = this.webMCP) && void 0 !== Wh ? Wh : new xh.webMCP(this)), this._extensions.forEach((hh => {
            hh.initialize && Vh.push((() => {
              var bh;
              null === (bh = hh.initialize) || void 0 === bh || bh.call(hh)
            }))
          })), Vh.push((() => {
            if (this._pendingRemoteConfig) {
              const hh = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((bh => {
                var Bh;
                return null === (Bh = bh.onRemoteConfig) || void 0 === Bh ? void 0 : Bh.call(bh, hh)
              }))
            }
          })), this._processInitTaskQueue(Vh, Bh)
        }
        _processInitTaskQueue(hh, bh) {
          for (; hh.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - bh >= 30 && hh.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(hh, bh)
            }), 0));
            const Bh = hh.shift();
            if (Bh) try {
              Bh()
            } catch (hh) {
              sO.error("Error initializing extension:", hh)
            }
          }
          const Bh = Math.round(performance.now() - bh);
          this.register_for_session({
            [pb]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [db]: Bh
          }), this.config.__preview_deferred_init_extensions && sO.info(`PostHog extensions initialized (${Bh}ms)`)
        }
        _onRemoteConfig(hh) {
          if (!ub || !ub.body) return sO.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(hh)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = hh), this._lastRemoteConfig = hh, this.compression = void 0, hh.ok) {
            var bh;
            const Bh = hh.config;
            Bh.supportedCompression && !this.config.disable_compression && (this.compression = WB(Bh.supportedCompression, fR.GZipJS) ? fR.GZipJS : WB(Bh.supportedCompression, fR.Base64) ? fR.Base64 : void 0), (null === (bh = Bh.analytics) || void 0 === bh ? void 0 : bh.endpoint) && (this.analyticsDefaultEndpoint = Bh.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : eb
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", hh), this._extensions.forEach((bh => {
            var Bh;
            return null === (Bh = bh.onRemoteConfig) || void 0 === Bh ? void 0 : Bh.call(bh, hh)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (hh) {
            sO.critical("`loaded` function failed", hh)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == hB ? void 0 : hB.hostname)) {
            const hh = hB.hostname,
              bh = this.config.internal_or_test_user_hostname;
            ("string" == typeof bh ? hh === bh : bh.test(hh)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new qR(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var hh;
          this.is_capturing() && this.config.request_batching && (null === (hh = this._requestQueue) || void 0 === hh || hh.enable())
        }
        _dom_loaded() {
          this.is_capturing() && zO(this.__request_queue, (hh => this._send_retriable_request(hh))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var hh, bh, Bh, xh, Vh, kh;
          this._isPageUnloading = !0, null === (hh = this.surveys) || void 0 === hh || null === (bh = hh.handlePageUnload) || void 0 === bh || bh.call(hh), null === (Bh = this.metrics) || void 0 === Bh || Bh.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Pb), null === (xh = this.logs) || void 0 === xh || xh.flushLogs("sendBeacon"), null === (Vh = this._requestQueue) || void 0 === Vh || Vh.unload(), null === (kh = this._retryQueue) || void 0 === kh || kh.unload()) : this._shouldCapturePageleave() && this.capture(Pb, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(hh) {
          Dn(this, hh)
        }
        _send_retriable_request(hh, bh) {
          this._retryQueue ? this._retryQueue.retriableRequest(hh, bh) : this._send_request(bh ? KV(KV({}, hh), {}, {
            transport: bh
          }) : hh)
        }
        _execute_array(hh) {
          Io++;
          try {
            let bh;
            const Bh = [],
              xh = [],
              Vh = [];
            zO(hh, (hh => {
              if (hh)
                if (bh = hh[0], mB(bh)) Vh.push(hh);
                else if (wB(hh)) try {
                hh.call(this)
              } catch (bh) {
                sO.error("Error executing queued PostHog call", hh, bh)
              } else mB(hh) && "alias" === bh ? Bh.push(hh) : mB(hh) && -1 !== bh.indexOf("capture") && wB(this[bh]) ? Vh.push(hh) : xh.push(hh)
            }));
            const kh = function(hh, bh) {
              zO(hh, (function(hh) {
                try {
                  if (mB(hh[0])) {
                    let Bh = bh;
                    cO(hh, (function(hh) {
                      Bh = Bh[hh[0]].apply(Bh, hh.slice(1))
                    }))
                  } else bh[hh[0]].apply(bh, hh.slice(1))
                } catch (bh) {
                  sO.error("Error executing queued PostHog call", hh, bh)
                }
              }))
            };
            kh(Bh, this), kh(xh, this), kh(Vh, this)
          } finally {
            Io--
          }
        }
        push(bh) {
          if (Io > 0 && mB(bh) && YB(bh[0])) {
            const Bh = hh.prototype[bh[0]];
            wB(Bh) && Bh.apply(this, bh.slice(1))
          } else this._execute_array([bh])
        }
        get _facebookClickIdChannel() {
          return {
            property: dh,
            persistenceKey: Ih,
            cookieName: "_fbc",
            pattern: co,
            register: (hh, bh) => {
              var Bh;
              return null === (Bh = this.persistence) || void 0 === Bh ? void 0 : Bh.register({
                [Ih]: {
                  value: hh,
                  delivered: bh
                }
              })
            },
            unregister: () => {
              var hh;
              return null === (hh = this.persistence) || void 0 === hh ? void 0 : hh.unregister(Ih)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Jh,
            persistenceKey: Sh,
            cookieName: "_fbp",
            pattern: Do,
            register: (hh, bh) => {
              var Bh;
              return null === (Bh = this.persistence) || void 0 === Bh ? void 0 : Bh.register({
                [Sh]: {
                  value: hh,
                  delivered: bh
                }
              })
            },
            unregister: () => {
              var hh;
              return null === (hh = this.persistence) || void 0 === hh ? void 0 : hh.unregister(Sh)
            }
          }
        }
        _getPersistedMetaIdentifier(hh) {
          var bh;
          const Bh = null === (bh = this.persistence) || void 0 === bh ? void 0 : bh.get_property(hh.persistenceKey);
          return YB(Bh) && hh.pattern.test(Bh) ? {
            value: Bh,
            delivered: !1
          } : lB(Bh) && YB(Bh.value) && hh.pattern.test(Bh.value) ? {
            value: Bh.value,
            delivered: !0 === Bh.delivered
          } : void 0
        }
        _storeMetaIdentifier(hh, bh, Bh) {
          return bh === (null == Bh ? void 0 : Bh.value) ? {
            value: bh,
            pending: !Bh.delivered
          } : (hh.register(bh, !1), {
            value: bh,
            pending: !0
          })
        }
        _readMetaCookie(hh) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const bh = MO(hh.cookieName);
          return YB(bh) && hh.pattern.test(bh) ? bh : void 0
        }
        _updateFacebookClickId(hh, bh, Bh, xh) {
          if (!this.persistence) return;
          const Vh = this._facebookClickIdChannel;
          this.persistence.refreshKey(Vh.persistenceKey);
          const kh = this._getPersistedMetaIdentifier(Vh);
          if (xh) return void Vh.unregister();
          if (Bh) return YB(bh) && co.test(bh) ? this._storeMetaIdentifier(Vh, bh, kh) : void Vh.unregister();
          const Oh = YB(hh) && zo.test(hh) ? hh : void 0,
            vh = this._readMetaCookie(Vh);
          return vh && ((hh, bh, Bh) => {
            const xh = hh.split(".");
            if (bh) return xh[3] === bh;
            if (!Bh) return !0;
            const Vh = Bh.value.split(".");
            return xh[3] === Vh[3] || Number(xh[2]) > Number(Vh[2])
          })(vh, Oh, kh) ? this._storeMetaIdentifier(Vh, vh, kh) : Oh ? (null == kh ? void 0 : kh.value.split(".")[3]) === Oh ? {
            value: kh.value,
            pending: !kh.delivered
          } : this._storeMetaIdentifier(Vh, `fb.1.${Date.now()}.${Oh}`, kh) : kh ? {
            value: kh.value,
            pending: !kh.delivered
          } : void 0
        }
        _updateFacebookBrowserId(hh, bh, Bh) {
          if (!this.persistence) return;
          const xh = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(xh.persistenceKey);
          const Vh = this._getPersistedMetaIdentifier(xh);
          if (Bh) return void xh.unregister();
          if (bh) return YB(hh) && Do.test(hh) ? this._storeMetaIdentifier(xh, hh, Vh) : void xh.unregister();
          const kh = this._readMetaCookie(xh);
          return kh ? this._storeMetaIdentifier(xh, kh, Vh) : Vh ? {
            value: Vh.value,
            pending: !Vh.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(hh, bh) {
          if (!this.persistence) return;
          this.persistence.refreshKey(hh.persistenceKey);
          const Bh = this._getPersistedMetaIdentifier(hh);
          (null == Bh ? void 0 : Bh.value) !== bh || Bh.delivered || hh.register(bh, !0)
        }
        capture(hh, bh, Bh) {
          var xh, Vh;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void sO.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (iB(hh) || !YB(hh)) return void sO.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === hh && this._inCookielessMode()) return;
          const kh = !this.config.opt_out_useragent_filter && this._is_bot();
          if (kh && !this.config.__preview_capture_bot_pageviews) return;
          const Oh = (null == Bh ? void 0 : Bh.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Oh ? void 0 : Oh.isRateLimited) return void sO.critical("This capture call is ignored due to client rate limiting.");
          let vh;
          (null == bh ? void 0 : bh.$current_url) && !YB(null == bh ? void 0 : bh.$current_url) && (sO.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == bh || delete bh.$current_url), "$exception" !== hh || (null == Bh ? void 0 : Bh._originatedFromCaptureException) || sO.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (vh = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Zh = new Date,
            Rh = (null == Bh ? void 0 : Bh.timestamp) || Zh,
            nh = ZV(null == Bh ? void 0 : Bh.uuid, xv);
          let oh = {
            uuid: nh,
            event: hh,
            properties: this.calculateEventProperties(hh, bh || {}, Rh, nh)
          };
          "$pageview" === hh && this.config.__preview_capture_bot_pageviews && kh && (oh.event = "$bot_pageview", oh.properties.$browser_type = "bot"), Oh && (oh.properties.$lib_rate_limit_remaining_tokens = Oh.remainingTokens);
          const Wh = "$feature_flag_called" === hh && !1 === oh.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Bh ? void 0 : Bh.$set) && !Wh && (oh.$set = null == Bh ? void 0 : Bh.$set);
          const Th = lB(null == bh ? void 0 : bh.$set) ? bh.$set : void 0,
            Hh = mB(null == bh ? void 0 : bh.$unset) ? bh.$unset : [],
            th = (null == Bh ? void 0 : Bh.$unset) || [],
            fh = hh => {
              var bh;
              const xh = !!(null == Bh ? void 0 : Bh.$set) && hh in Bh.$set;
              return {
                hasProvided: xh || !!Th && hh in Th,
                provided: xh ? null == Bh || null === (bh = Bh.$set) || void 0 === bh ? void 0 : bh[hh] : null == Th ? void 0 : Th[hh],
                unset: -1 !== Hh.indexOf(hh) || -1 !== th.indexOf(hh)
              }
            },
            Xh = fh(dh),
            Kh = fh(Jh),
            mh = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Xh.hasProvided,
              update: this._updateFacebookClickId(null == vh ? void 0 : vh.fbclid, Xh.provided, Xh.hasProvided, Xh.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Kh.hasProvided,
              update: this._updateFacebookBrowserId(Kh.provided, Kh.hasProvided, Kh.unset)
            }];
          for (const {
              channel: dh,
              hasProvided: Jh,
              update: Sh
            }
            of mh) Sh && !0 === oh.properties.$process_person_profile && Sh.pending && !Jh && !Wh && (oh.$set = KV({
            [dh.property]: Sh.value
          }, oh.$set));
          const wh = null == Bh ? void 0 : Bh.$unset;
          wh && (oh.$unset = wh);
          const lh = Wh ? void 0 : this._calculate_set_once_properties(null == Bh ? void 0 : Bh.$set_once, hh !== Ub, hh === rb);
          if (lh && (oh.$set_once = lh), (null == Bh ? void 0 : Bh._noTruncate) || (Ch = this.config.properties_string_max_length, oh = function(hh, bh) {
              const Bh = new Set;
              return function hh(xh, Vh) {
                if (xh !== Object(xh)) return bh ? bh(xh) : xh;
                if (Bh.has(xh)) return;
                let kh;
                if (Bh.add(xh), mB(xh)) kh = [], zO(xh, (bh => {
                  kh.push(hh(bh))
                }));
                else {
                  const bh = {};
                  cO(FB(xh) ? yO(xh) : xh, ((xh, Vh) => {
                    Bh.has(xh) || (bh[Vh] = hh(xh, Vh))
                  })), kh = bh
                }
                return kh
              }(hh)
            }(oh, (hh => YB(hh) ? hh.slice(0, Ch) : hh))), oh.timestamp = Rh, iB(null == Bh ? void 0 : Bh.timestamp) || (oh.properties.$event_time_override_provided = !0, oh.properties.$event_time_override_system_time = Zh), Wh && (oh.properties = function(hh) {
              let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Bh = {},
                xh = bh => {
                  void 0 !== hh[bh] && (Bh[bh] = hh[bh])
                };
              return fk.forEach(xh), bh.forEach(xh), Bh
            }(oh.properties, jo)), hh === iR || hh === YR) {
            const Bh = null == bh ? void 0 : bh[QR],
              xh = null == bh ? void 0 : bh[LR];
            Ho({
              id: Bh,
              current_iteration: xh
            }), oh.$set = KV(KV({}, oh.$set), {}, {
              [bo({
                id: Bh,
                current_iteration: xh
              }, hh === YR ? "responded" : "dismissed")]: !0
            })
          } else hh === CR && (oh.$set = KV(KV({}, oh.$set), {}, {
            [pR]: (new Date).toISOString()
          }));
          var Ch;
          if (hh === SR) {
            const hh = null == bh ? void 0 : bh[NR];
            hh && (oh.$set = KV(KV({}, oh.$set), {}, {
              [`${aR}/${hh}`]: (new Date).toISOString()
            }))
          }
          const ih = KV(KV({}, oh.properties.$set), oh.$set);
          if (CB(ih) || this.setPersonPropertiesForFlags(ih), !pB(this.config.before_send)) {
            const hh = this._runBeforeSend(oh);
            if (!hh) return;
            oh = hh, oh.uuid = ZV(oh.uuid, xv)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && qo(hh) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Yh = mh.filter((hh => {
            let {
              channel: bh,
              update: Bh
            } = hh;
            var xh, Vh, kh;
            const Oh = null !== (xh = null === (Vh = oh.$set) || void 0 === Vh ? void 0 : Vh[bh.property]) && void 0 !== xh ? xh : lB(null === (kh = oh.properties) || void 0 === kh ? void 0 : kh.$set) ? oh.properties.$set[bh.property] : void 0;
            return (null == Bh ? void 0 : Bh.pending) && Oh === Bh.value
          }));
          this._internalEventEmitter.emit("eventCaptured", oh);
          const Qh = null !== (xh = null == Bh ? void 0 : Bh._url) && void 0 !== xh ? xh : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Lh = "recordings" === (null == Bh ? void 0 : Bh._batchKey) || /\/s\/(?:\?|$)/.test(Qh),
            ph = KV(KV(KV({
              method: "POST",
              url: Qh,
              data: oh,
              compression: "best-available",
              preferSyncCompression: null == Bh ? void 0 : Bh.send_instantly,
              timestampMode: Lh ? "body" : "capture-body",
              batchKey: null == Bh ? void 0 : Bh._batchKey
            }, Lh && (null === (Vh = oh.properties) || void 0 === Vh ? void 0 : Vh.$session_id) ? {
              batchGroup: oh.properties.$session_id + (oh.properties.$window_id ? `-${oh.properties.$window_id}` : "")
            } : {}), (null == Bh ? void 0 : Bh.transport) ? {
              transport: Bh.transport
            } : {}), Yh.length ? {
              fireCallbackOnDrop: !0,
              callback: hh => {
                if (hh.statusCode >= 200 && 300 > hh.statusCode)
                  for (const {
                      channel: bh,
                      update: Bh
                    }
                    of Yh) this._markMetaIdentifierDelivered(bh, Bh.value)
              }
            } : {});
          if (!this.config.request_batching || Bh && !(null == Bh ? void 0 : Bh._batchKey) || (null == Bh ? void 0 : Bh.send_instantly)) {
            var Ih;
            let hh;
            !ph.transport && !ph.callback && CB(null !== (Ih = this.config.request_headers) && void 0 !== Ih ? Ih : {}) && this._isPageUnloading && (hh = "sendBeacon"), this._send_retriable_request(ph, hh)
          } else this._requestQueue.enqueue(ph);
          return oh
        }
        _addCaptureHook(hh) {
          return this.on("eventCaptured", (bh => hh(bh.event, bh)))
        }
        getExtension(hh) {
          var bh;
          return null === (bh = this._browserClientAdapter) || void 0 === bh ? void 0 : bh.getExtension(hh)
        }
        _getBrowserClientAdapter() {
          var hh;
          return null !== (hh = this._browserClientAdapter) && void 0 !== hh ? hh : this._browserClientAdapter = new Lo(this)
        }
        _registerExtensionEventProperties(hh) {
          this._extensionEventPropertyProducers.push(hh);
          let bh = !0;
          return () => {
            if (!bh) return;
            bh = !1;
            const Bh = this._extensionEventPropertyProducers.indexOf(hh); - 1 !== Bh && this._extensionEventPropertyProducers.splice(Bh, 1)
          }
        }
        _processCookieIdentityChange() {
          let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var bh, Bh, xh;
          return !!(null === (bh = this.persistence) || void 0 === bh ? void 0 : bh.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (xh = this.sessionPersistence) || void 0 === xh || xh.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Bh = this.featureFlags) || void 0 === Bh || Bh.reset(), hh && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(hh, bh, Bh, xh, kh) {
          if (Bh = Bh || new Date, !this.persistence || !this.sessionPersistence) return bh;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Oh = kh ? void 0 : this.persistence.remove_event_timer(hh);
          let vh = KV({}, bh);
          if (vh.token = this.config.token, vh.$config_defaults = this.config.defaults, this._inCookielessMode() && (vh[Lb] = !0), "$snapshot" === hh) {
            const hh = KV(KV({}, this.persistence.properties()), this.sessionPersistence.properties());
            return vh.distinct_id = hh.distinct_id, (!YB(vh.distinct_id) && !dB(vh.distinct_id) || QB(vh.distinct_id)) && sO.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), vh
          }
          const Zh = function(hh, bh, Bh) {
            let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var kh, Oh, vh, Zh;
            if (!kB) return {};
            const Rh = hh ? [...jZ, ...bh || []] : [],
              [nh, oh] = Ax(kB),
              [Wh, Th] = function(hh) {
                for (let bh = 0; hV.length > bh; bh++) {
                  const [Bh, xh, Vh] = hV[bh], kh = hh.match(Bh);
                  if (kh) {
                    const bh = Vh && hh.match(Vh) || kh;
                    return [xh, (null == bh ? void 0 : bh[1]) || ""]
                  }
                }
                return ["", ""]
              }(kB),
              Hh = function() {
                const hh = "u" > typeof navigator ? navigator : void 0;
                return (null == hh ? void 0 : hh.brave) ? {
                  brave: !0
                } : {}
              }(),
              th = {};
            iB(Bh) || (th.detectGoogleSearchApp = Bh);
            const fh = {},
              Xh = null === (kh = navigator) || void 0 === kh || null === (kh = kh.userAgentData) || void 0 === kh ? void 0 : kh.platform,
              Kh = null === (Oh = navigator) || void 0 === Oh ? void 0 : Oh.maxTouchPoints,
              mh = null == Ab || null === (vh = Ab.screen) || void 0 === vh ? void 0 : vh.width,
              wh = null == Ab || null === (Zh = Ab.screen) || void 0 === Zh ? void 0 : Zh.height,
              lh = null == Ab ? void 0 : Ab.devicePixelRatio;
            iB(Xh) || (fh.userAgentDataPlatform = Xh), iB(Kh) || (fh.maxTouchPoints = Kh), iB(mh) || (fh.screenWidth = mh), iB(wh) || (fh.screenHeight = wh), iB(lh) || (fh.devicePixelRatio = lh);
            const Ch = DO(GO({
              $os: nh,
              $os_version: oh,
              $browser: yx(kB, navigator.vendor, Hh, th),
              $webview_app: Wh,
              $webview_app_version: Th,
              $device: Mx(kB),
              $device_type: Ex(kB, fh),
              $timezone: aZ(),
              $timezone_offset: BR()
            }), {
              $current_url: cZ(xh ? nV(null == hB ? void 0 : hB.href) : null == hB ? void 0 : hB.href, Rh, GZ),
              $host: null == hB ? void 0 : hB.host,
              $pathname: null == hB ? void 0 : hB.pathname,
              $raw_user_agent: kB.length > 1e3 ? kB.substring(0, 997) + "..." : kB,
              $browser_version: rx(kB, navigator.vendor, Hh, th),
              $browser_language: AZ(),
              $browser_language_prefix: MZ(),
              $screen_height: null == Ab ? void 0 : Ab.screen.height,
              $screen_width: null == Ab ? void 0 : Ab.screen.width,
              $viewport_height: null == Ab ? void 0 : Ab.innerHeight,
              $viewport_width: null == Ab ? void 0 : Ab.innerWidth,
              $lib: Vh.LIB_NAME,
              $lib_version: Vh.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Vh.SDK_DIST_CHANNEL && (Ch.$sdk_dist_channel = Vh.SDK_DIST_CHANNEL), Ch
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: hh,
              windowId: bh
            } = this.sessionManager.checkAndGetSessionAndWindowId(kh, Bh.getTime(), !0);
            vh.$session_id = hh, vh.$window_id = bh
          }
          this.sessionPropsManager && DO(vh, this.sessionPropsManager.getSessionProps());
          try {
            var Rh;
            if (this.sessionRecording) {
              const bh = this.sessionRecording.sdkDebugProperties,
                Bh = !this._replayDebugPropertiesPaused && qo(hh);
              for (const hh in bh)(Bh || WB(Fo, hh)) && (vh[hh] = bh[hh])
            }
            vh.$sdk_debug_retry_queue_size = null === (Rh = this._retryQueue) || void 0 === Rh ? void 0 : Rh.length
          } catch (hh) {
            vh.$sdk_debug_error_capturing_properties = String(hh)
          }
          let nh;
          if (this.requestRouter.region === Zo && (vh.$lib_custom_api_host = this.config.api_host), nh = "$pageview" !== hh || kh ? "$pageleave" !== hh || kh ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Bh) : this.pageViewManager.doPageView(Bh, xh), vh = DO(vh, nh), "$pageview" === hh && ub && (vh.title = ub.title), !iB(Oh)) {
            const hh = Bh.getTime() - Oh;
            vh.$duration = parseFloat((hh / 1e3).toFixed(3))
          }
          kB && this.config.opt_out_useragent_filter && (vh.$browser_type = this._is_bot() ? "bot" : "browser");
          const oh = this.persistence.properties(),
            Wh = this.sessionPersistence.properties(),
            Th = vh.$groups,
            Hh = oh.$groups;
          lB(Th) && !CB(Th) && (vh.$groups = KV(KV({}, lB(Hh) ? Hh : {}), Th)), cO(["$referrer", "$referring_domain"], (hh => {
            hh in oh && delete Wh[hh]
          }));
          const th = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Vh of this._extensionEventPropertyProducers.slice()) try {
              DO(th, Vh())
            } catch (hh) {
              sO.error("Failed to produce browser extension event properties", hh)
            }
          vh = DO({}, Zh, oh, Wh, KV(KV({}, th), vh)), vh.$is_identified = this._isIdentified(), mB(this.config.property_denylist) ? cO(this.config.property_denylist, (function(hh) {
            delete vh[hh]
          })) : sO.error(go + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const fh = this.config.sanitize_properties;
          fh && (sO.error(No), vh = fh(vh, hh));
          const Xh = this._hasPersonProcessing();
          return vh.$process_person_profile = Xh, Xh && !kh && this._requirePersonProcessing("_calculate_event_properties"), vh
        }
        _calculate_set_once_properties(hh) {
          let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var xh;
          if (!this.persistence || !this._hasPersonProcessing()) return hh;
          if (this._personProcessingSetOncePropertiesSent && !Bh) return hh;
          const Vh = this.persistence.get_initial_props(),
            kh = null === (xh = this.sessionPropsManager) || void 0 === xh ? void 0 : xh.getSetOnceProps();
          let Oh = DO({}, Vh, kh || {}, hh || {});
          const vh = this.config.sanitize_properties;
          return vh && (sO.error(No), Oh = vh(Oh, "$set_once")), bh && (this._personProcessingSetOncePropertiesSent = !0), CB(Oh) ? void 0 : Oh
        }
        register(hh, bh) {
          var Bh;
          null === (Bh = this.persistence) || void 0 === Bh || Bh.register(hh, bh)
        }
        register_once(hh, bh, Bh) {
          var xh;
          null === (xh = this.persistence) || void 0 === xh || xh.register_once(hh, bh, Bh)
        }
        register_for_session(hh) {
          var bh, Bh;
          null === (bh = this.persistence) || void 0 === bh || bh.syncCookieProperties(), this._processCookieIdentityChange(), null === (Bh = this.sessionPersistence) || void 0 === Bh || Bh.register(hh), Object.keys(hh).forEach((hh => this._sessionRegisteredPropKeys.add(hh))), this._persistSessionRegisteredPropKeys()
        }
        unregister(hh) {
          var bh;
          null === (bh = this.persistence) || void 0 === bh || bh.unregister(hh)
        }
        unregister_for_session(hh) {
          var bh;
          null === (bh = this.sessionPersistence) || void 0 === bh || bh.unregister(hh), this._sessionRegisteredPropKeys.delete(hh), this._persistSessionRegisteredPropKeys()
        }
        _register_single(hh, bh) {
          this.register({
            [hh]: bh
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((hh => {
            var bh;
            null === (bh = this.sessionPersistence) || void 0 === bh || bh.unregister(hh)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var hh;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (hh = this.sessionPersistence) || void 0 === hh ? void 0 : hh._disabled) || !Yv._is_supported()) return void Yv._remove(this._sessionRegisteredPropertiesStorageKey);
          const bh = [];
          this._sessionRegisteredPropKeys.forEach((hh => bh.push(hh))), bh.length > 0 ? Yv._set(this._sessionRegisteredPropertiesStorageKey, bh) : Yv._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(hh, bh) {
          var Bh;
          return null === (Bh = this.featureFlags) || void 0 === Bh ? void 0 : Bh.getFeatureFlag(hh, bh)
        }
        getFeatureFlagPayload(hh) {
          var bh;
          return null === (bh = this.featureFlags) || void 0 === bh ? void 0 : bh.getFeatureFlagPayload(hh)
        }
        getFeatureFlagResult(hh, bh) {
          var Bh;
          return null === (Bh = this.featureFlags) || void 0 === Bh ? void 0 : Bh.getFeatureFlagResult(hh, bh)
        }
        getAllFeatureFlags() {
          var hh, bh;
          return null !== (hh = null === (bh = this.featureFlags) || void 0 === bh ? void 0 : bh.getAllFeatureFlags()) && void 0 !== hh ? hh : []
        }
        isFeatureEnabled(hh, bh) {
          var Bh, xh;
          return null !== (Bh = null === (xh = this.featureFlags) || void 0 === xh ? void 0 : xh.isFeatureEnabled(hh, bh)) && void 0 !== Bh ? Bh : null == bh ? void 0 : bh.defaultValue
        }
        reloadFeatureFlags() {
          var hh;
          null === (hh = this.featureFlags) || void 0 === hh || hh.reloadFeatureFlags()
        }
        updateFlags(hh, bh, Bh) {
          var xh;
          null === (xh = this.featureFlags) || void 0 === xh || xh.updateFlags(hh, bh, Bh)
        }
        updateEarlyAccessFeatureEnrollment(hh, bh, Bh) {
          var xh;
          null === (xh = this.featureFlags) || void 0 === xh || xh.updateEarlyAccessFeatureEnrollment(hh, bh, Bh)
        }
        getEarlyAccessFeatures(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          var xh;
          return null === (xh = this.featureFlags) || void 0 === xh ? void 0 : xh.getEarlyAccessFeatures(hh, bh, Bh)
        }
        on(hh, bh) {
          return this._internalEventEmitter.on(hh, bh)
        }
        onFeatureFlags(hh) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(hh) : (hh([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(hh) {
          return this.surveys ? this.surveys.onSurveysLoaded(hh) : (hh([], {
            isLoaded: !1,
            error: ao
          }), () => {})
        }
        onSessionId(hh) {
          var bh, Bh;
          return null !== (bh = null === (Bh = this.sessionManager) || void 0 === Bh ? void 0 : Bh.onSessionId(hh)) && void 0 !== bh ? bh : () => {}
        }
        getSurveys(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(hh, bh) : hh([], {
            isLoaded: !1,
            error: ao
          })
        }
        getActiveMatchingSurveys(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(hh, bh) : hh([], {
            isLoaded: !1,
            error: ao
          })
        }
        onActiveMatchingSurveysChanged(hh) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(hh) : (hh([], {
            isLoaded: !1,
            error: ao
          }), () => {})
        }
        renderSurvey(hh, bh) {
          var Bh;
          null === (Bh = this.surveys) || void 0 === Bh || Bh.renderSurvey(hh, bh)
        }
        displaySurvey(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fo;
          var Bh;
          null === (Bh = this.surveys) || void 0 === Bh || Bh.displaySurvey(hh, bh)
        }
        cancelPendingSurvey(hh) {
          var bh;
          null === (bh = this.surveys) || void 0 === bh || bh.cancelPendingSurvey(hh)
        }
        canRenderSurvey(hh) {
          var bh, Bh;
          return null !== (bh = null === (Bh = this.surveys) || void 0 === Bh ? void 0 : Bh.canRenderSurvey(hh)) && void 0 !== bh ? bh : {
            visible: !1,
            disabledReason: ao
          }
        }
        canRenderSurveyAsync(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Bh, xh;
          return null !== (Bh = null === (xh = this.surveys) || void 0 === xh ? void 0 : xh.canRenderSurveyAsync(hh, bh)) && void 0 !== Bh ? Bh : Promise.resolve({
            visible: !1,
            disabledReason: ao
          })
        }
        _validateIdentifyId(hh) {
          return !hh || QB(hh) ? (sO.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === hh ? (sO.critical(`The string "${hh}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(hh.toLowerCase()) && !["undefined", "null"].includes(hh.toLowerCase()) || (sO.critical(`The string "${hh}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(hh, bh, Bh) {
          if (!this.__loaded || !this.persistence) return sO.uninitializedWarning("posthog.identify");
          if (dB(hh) && (hh = hh.toString(), sO.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(hh)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const xh = this.get_distinct_id(),
            Vh = this.persistence.syncCookieProperties() && this.get_distinct_id() !== xh,
            kh = this._processCookieIdentityChange(!1),
            Oh = this.persistence._beginCookieSyncSuppression();
          let vh = !1;
          try {
            const xh = this.get_distinct_id();
            this.register({
              $user_id: hh
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: xh
            }, ""), hh !== xh && hh !== this.get_property("__alias") && (this.unregister(Lh), this.register({
              distinct_id: hh
            }));
            const Oh = (this.persistence.get_property("$user_state") || "anonymous") === Db,
              Rh = hh !== xh,
              nh = !Rh && Oh;
            if (Rh && Oh) {
              var Zh;
              const Vh = this.config.reuseAnonymousId ? {
                distinct_id: hh
              } : {
                distinct_id: hh,
                $anon_distinct_id: xh
              };
              this.persistence.set_property(Kb, jb), this.setPersonPropertiesForFlags({
                $set: bh || {},
                $set_once: Bh || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Vh, {
                $set: bh || {},
                $set_once: Bh || {}
              }) && (this._cachedPersonProperties = vo(hh, bh, Bh)), null === (Zh = this.featureFlags) || void 0 === Zh || Zh.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : xh)
            } else if (nh) {
              this.persistence.set_property(Kb, jb);
              const xh = bh || {},
                Vh = Bh || {};
              this.setPersonPropertiesForFlags({
                $set: xh,
                $set_once: Vh
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: xh,
                $set_once: Vh
              }) && (this._cachedPersonProperties = vo(hh, bh, Bh))
            } else(bh || Bh) && this.setPersonProperties(bh, Bh);
            Rh || Vh || kh ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(fh)) : nh && (bh || Bh) && this.reloadFeatureFlags(), vh = !0
          } finally {
            Oh && this.persistence._endCookieSyncSuppression(vh)
          }
        }
        setPersonProperties(hh, bh) {
          if (!hh && !bh) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Bh = vo(this.get_distinct_id(), hh, bh);
          this._cachedPersonProperties !== Bh ? (this.setPersonPropertiesForFlags({
            $set: hh || {},
            $set_once: bh || {}
          }, !0), this.capture("$set", {
            $set: hh || {},
            $set_once: bh || {}
          }) && (this._cachedPersonProperties = Bh)) : sO.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(hh) {
          var bh;
          const Bh = (mB(hh) ? hh : [hh]).filter((hh => YB(hh) && hh.length > 0));
          0 !== Bh.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (bh = this.featureFlags) || void 0 === bh || bh.unsetPersonPropertiesForFlags(Bh, !0), this.capture("$set", {
            $unset: Bh
          }), this._cachedPersonProperties = null)
        }
        group(hh, bh, Bh) {
          var xh;
          if (!hh || !bh) return void sO.error("posthog.group requires a group type and group key");
          null === (xh = this.persistence) || void 0 === xh || xh.syncCookieProperties(), this._processCookieIdentityChange();
          const Vh = this.getGroups(),
            kh = Vh[hh] !== bh;
          if (kh && this.resetGroupPropertiesForFlags(hh), this.register({
              $groups: KV(KV({}, Vh), {}, {
                [hh]: bh
              })
            }), (kh || Bh) && this._hasPersonProcessing()) {
            const xh = {
              $group_type: hh,
              $group_key: bh
            };
            Bh && (xh.$group_set = Bh), this.capture(Ub, xh)
          }
          Bh && this.setGroupPropertiesForFlags({
            [hh]: Bh
          }), kh && !Bh && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(hh) {
          let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Bh;
          null === (Bh = this.featureFlags) || void 0 === Bh || Bh.setPersonPropertiesForFlags(hh, bh)
        }
        resetPersonPropertiesForFlags() {
          let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var bh;
          null === (bh = this.featureFlags) || void 0 === bh || bh.resetPersonPropertiesForFlags(hh)
        }
        setGroupPropertiesForFlags(hh) {
          let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Bh;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Bh = this.featureFlags) || void 0 === Bh || Bh.setGroupPropertiesForFlags(hh, bh))
        }
        resetGroupPropertiesForFlags(hh) {
          var bh;
          null === (bh = this.featureFlags) || void 0 === bh || bh.resetGroupPropertiesForFlags(hh)
        }
        reset(hh) {
          const bh = JB(hh) ? hh : null == hh ? void 0 : hh.resetDeviceID,
            Bh = JB(hh) || null == hh ? void 0 : hh.bootstrap;
          this._reset(bh, !1, Bh)
        }
        _reset(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          var xh, Vh, kh, Oh, vh, Zh;
          if (sO.info("reset"), !this.__loaded) return sO.uninitializedWarning("posthog.reset");
          const Rh = null == Bh ? void 0 : Bh.sessionID;
          this.config.bootstrap = Bh || (null === (xh = this._originalUserConfig) || void 0 === xh ? void 0 : xh.bootstrap) || {}, null === (Vh = this.featureFlags) || void 0 === Vh || null === (kh = Vh.updateConfig) || void 0 === kh || kh.call(Vh, this.config, this._shouldDisableFlags());
          const nh = this.get_property(Yh),
            oh = this.get_property(Qh),
            Wh = this.get_property(Gh);
          null === (Oh = this.sessionRecording) || void 0 === Oh || Oh.flushBeforeIdentityReset();
          const Th = this.is_capturing();
          bh || this.consent.reset(), bh || !Th || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Hh = null === (vh = this.persistence) || void 0 === vh || null === (Zh = vh._beginCookieSyncSuppression) || void 0 === Zh ? void 0 : Zh.call(vh),
            th = this._isConsentTransition;
          this._isConsentTransition = th || bh;
          let fh = !1;
          try {
            var Xh, Kh, mh, wh, lh, Ch, ih, Lh, ph, dh, Ih, Jh, Sh;
            if (null === (Xh = this.persistence) || void 0 === Xh || Xh.clear(), null === (Kh = this.sessionPersistence) || void 0 === Kh || Kh.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), iB(Wh) || null === (dh = this.persistence) || void 0 === dh || dh.register({
                $session_recording_remote_config: Wh
              }), null === (mh = this.surveys) || void 0 === mh || mh.reset(), null === (wh = this.featureFlags) || void 0 === wh || wh.reset(), null === (lh = this.conversations) || void 0 === lh || lh.reset(), null === (Ch = this.logs) || void 0 === Ch || Ch.reset(), null === (ih = this.metrics) || void 0 === ih || ih.reset(), null === (Lh = this.persistence) || void 0 === Lh || Lh.set_property("$user_state", "anonymous"), null === (ph = this.sessionManager) || void 0 === ph || ph.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Qb,
              $device_id: null
            }, "");
            else {
              const bh = this.config.get_device_id(xv());
              this.register_once({
                distinct_id: bh,
                $device_id: hh ? bh : nh
              }, ""), hh || iB(oh) || this.register({
                [Qh]: oh
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Bh && (Bh.distinctID && !this._inCookielessMode() && (null === (Sh = this.persistence) || void 0 === Sh || Sh.set_property("$user_state", Bh.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Bh.distinctID
              })), null === (Ih = this.featureFlags) || void 0 === Ih || Ih.initialize(), !pB(Rh) && !(null === (Jh = this.sessionManager) || void 0 === Jh ? void 0 : Jh.setBootstrapSessionId(Rh, !0)))) {
              const hh = KV({}, Bh);
              delete hh.sessionID, this.config.bootstrap = hh
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, fh = !0
          } finally {
            var ah, Nh;
            this._isConsentTransition = th, Hh && (null === (ah = this.persistence) || void 0 === ah || null === (Nh = ah._endCookieSyncSuppression) || void 0 === Nh || Nh.call(ah, fh))
          }
          this.reloadFeatureFlags()
        }
        shutdown(hh) {
          var bh = this;
          return eB((function*() {
            if (!bh.__loaded) return void sO.uninitializedWarning("posthog.shutdown");
            bh._isShutdown = !0, clearTimeout(bh._extensionInitTimeout), bh._extensionInitTimeout = void 0;
            const hh = bh._featureFlagsReloadingUnsubscribe;
            bh._featureFlagsReloadingUnsubscribe = void 0;
            for (const Bh of [() => {
                var hh;
                return null === (hh = bh.sessionRecording) || void 0 === hh ? void 0 : hh.dispose()
              }, () => {
                var hh;
                return null === (hh = bh.logs) || void 0 === hh ? void 0 : hh.flushLogs("sendBeacon")
              }, () => {
                var hh;
                return null === (hh = bh.metrics) || void 0 === hh ? void 0 : hh.flush("sendBeacon")
              }, () => {
                var hh;
                return null === (hh = bh.metrics) || void 0 === hh ? void 0 : hh.dispose()
              }, () => {
                var hh;
                return null === (hh = bh.logs) || void 0 === hh ? void 0 : hh.dispose()
              }, () => {
                var hh;
                return null === (hh = bh.surveys) || void 0 === hh ? void 0 : hh.dispose()
              }, () => {
                var hh;
                return null === (hh = bh.autocapture) || void 0 === hh ? void 0 : hh.dispose()
              }, () => null == hh ? void 0 : hh(), () => {
                var hh;
                return null === (hh = bh._requestQueue) || void 0 === hh ? void 0 : hh.unload()
              }, () => {
                var hh;
                return null === (hh = bh._retryQueue) || void 0 === hh ? void 0 : hh.unload()
              }, () => {
                var hh;
                return null === (hh = bh.featureFlags) || void 0 === hh ? void 0 : hh.destroy()
              }, () => {
                var hh;
                return null === (hh = bh.persistence) || void 0 === hh ? void 0 : hh.destroy()
              }, () => {
                var hh;
                return null === (hh = bh.sessionPersistence) || void 0 === hh ? void 0 : hh.destroy()
              }]) try {
              const hh = Bh();
              hh && wB(hh.then) && hh.then(void 0, (hh => {
                sO.error("Error during shutdown", hh)
              }))
            } catch (hh) {
              sO.error("Error during shutdown", hh)
            }
          }))()
        }
        setIdentity(hh, bh) {
          var Bh;
          delete this.config.identity_claims, this.config.identity_distinct_id = hh, this.config.identity_hash = bh, this.alias(hh), null === (Bh = this.conversations) || void 0 === Bh || Bh._onIdentityChanged()
        }
        clearIdentity() {
          var hh;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (hh = this.conversations) || void 0 === hh || hh._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var hh, bh;
          return null !== (hh = null === (bh = this.sessionManager) || void 0 === bh ? void 0 : bh.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== hh ? hh : ""
        }
        get_session_replay_url(hh) {
          if (!this.sessionManager) return "";
          const {
            sessionId: bh,
            sessionStartTimestamp: Bh
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let xh = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${bh}`);
          if ((null == hh ? void 0 : hh.withTimestamp) && Bh) {
            var Vh;
            const bh = null !== (Vh = hh.timestampLookBack) && void 0 !== Vh ? Vh : 10;
            if (!Bh) return xh;
            xh += `?t=${Math.max(Math.floor(((new Date).getTime()-Bh)/1e3)-bh,0)}`
          }
          return xh
        }
        alias(hh, bh) {
          return hh === this.get_property("$people_distinct_id") ? (sO.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (iB(bh) && (bh = this.get_distinct_id()), hh !== bh ? (this._register_single(Lh, hh), this.capture("$create_alias", {
            alias: hh,
            distinct_id: bh
          })) : (sO.warn("alias matches current distinct_id - skipping api call."), this.identify(hh), -1)) : void 0
        }
        set_config(hh) {
          const bh = KV({}, this.config);
          if (lB(hh)) {
            var Bh, xh, Vh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh;
            DO(this.config, ro(hh));
            const lh = this._is_persistence_disabled();
            if (this.persistence) {
              const hh = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Xh, Kh;
              if (hh && this.sessionPersistence !== this.persistence && (null === (Xh = this.sessionPersistence) || void 0 === Xh || Xh.remove(), null === (Kh = this.sessionPersistence) || void 0 === Kh || Kh.destroy()), this.persistence.update_config(this.config, bh, lh), hh) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new tR(KV(KV({}, this.config), {}, {
                persistence: "sessionStorage"
              }), lh, !1);
              else {
                var mh;
                null === (mh = this.sessionPersistence) || void 0 === mh || mh.update_config(KV(KV({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), KV(KV({}, bh), {}, {
                  persistence: "sessionStorage"
                }), lh)
              }
            }
            const Ch = this._checkLocalStorageForDebug(this.config.debug);
            var wh;
            JB(Ch) && (this.config.debug = Ch), JB(this.config.debug) && (this.config.debug ? (kh.DEBUG = !0, nv._is_supported() && nv._set("ph_debug", !0), sO.info("set_config", {
              config: hh,
              oldConfig: bh,
              newConfig: KV({}, this.config)
            })) : (kh.DEBUG = !1, nv._is_supported() && nv._remove("ph_debug"))), null === (Bh = this.featureFlags) || void 0 === Bh || null === (xh = Bh.updateConfig) || void 0 === xh || xh.call(Bh, this.config, this._shouldDisableFlags()), null === (Vh = this.exceptionObserver) || void 0 === Vh || Vh.onConfigChange(), null === (Oh = this.exceptions) || void 0 === Oh || Oh.onConfigChange(), null === (vh = this.metrics) || void 0 === vh || vh.onConfigChange(), null === (Zh = this.webMCP) || void 0 === Zh || Zh.startIfEnabled(), null === (Rh = this.sessionRecording) || void 0 === Rh || Rh.startIfEnabledOrStop(), null === (nh = this.tracingHeaders) || void 0 === nh || nh.startIfEnabledOrStop(), null === (oh = this.autocapture) || void 0 === oh || oh.startIfEnabled(), null === (Wh = this.heatmaps) || void 0 === Wh || Wh.startIfEnabled(), ("capture_pageview" in hh || "disable_capture_url_hashes" in hh) && (null === (wh = this.historyAutocapture) || void 0 === wh || wh.startIfEnabledOrStop()), null === (Th = this.exceptionObserver) || void 0 === Th || Th.startIfEnabledOrStop(), null === (Hh = this.deadClicksAutocapture) || void 0 === Hh || Hh.startIfEnabledOrStop(), null === (th = this.surveys) || void 0 === th || th.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (fh = this.externalIntegrations) || void 0 === fh || fh.startIfEnabledOrStop(), !bh.segment && this.config.segment && this.persistence && iZ(this, Jo, !1)
          }
        }
        _overrideSDKInfo(hh, bh) {
          kh.LIB_NAME = hh, kh.LIB_VERSION = bh
        }
        startSessionRecording(hh) {
          const bh = !0 === hh,
            Bh = {
              sampling: bh || !!(null == hh ? void 0 : hh.sampling),
              linked_flag: bh || !!(null == hh ? void 0 : hh.linked_flag),
              url_trigger: bh || !!(null == hh ? void 0 : hh.url_trigger),
              event_trigger: bh || !!(null == hh ? void 0 : hh.event_trigger)
            };
          var xh, Vh, kh, Oh, vh;
          Object.values(Bh).some(Boolean) && (null === (xh = this.sessionManager) || void 0 === xh || xh.checkAndGetSessionAndWindowId(), Bh.sampling && (null === (Vh = this.sessionRecording) || void 0 === Vh || Vh.overrideSampling()), Bh.linked_flag && (null === (kh = this.sessionRecording) || void 0 === kh || kh.overrideLinkedFlag()), Bh.url_trigger && (null === (Oh = this.sessionRecording) || void 0 === Oh || Oh.overrideTrigger("url")), Bh.event_trigger && (null === (vh = this.sessionRecording) || void 0 === vh || vh.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var hh;
          return !!(null === (hh = this.sessionRecording) || void 0 === hh ? void 0 : hh.started)
        }
        captureException(hh, bh) {
          try {
            if (!this.exceptions) return;
            const Bh = this.exceptions.buildProperties(hh, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(KV(KV({}, Bh), bh))
          } catch (hh) {
            return
          }
        }
        addExceptionStep(hh, bh) {
          var Bh;
          null === (Bh = this.exceptions) || void 0 === Bh || Bh.addExceptionStep(hh, bh)
        }
        captureLog(hh) {
          var bh;
          null === (bh = this.logs) || void 0 === bh || bh.captureLog(hh)
        }
        get logger() {
          var bh, Bh;
          return null !== (bh = null === (Bh = this.logs) || void 0 === Bh ? void 0 : Bh.logger) && void 0 !== bh ? bh : hh._noopLogger
        }
        startExceptionAutocapture(hh) {
          this.set_config({
            capture_exceptions: null == hh || hh
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(hh) {
          var bh, Bh;
          return null !== (bh = null === (Bh = this.toolbar) || void 0 === Bh ? void 0 : Bh.loadToolbar(hh)) && void 0 !== bh && bh
        }
        get_property(hh) {
          var bh;
          return null === (bh = this.persistence) || void 0 === bh ? void 0 : bh.props[hh]
        }
        getSessionProperty(hh) {
          var bh;
          return null === (bh = this.sessionPersistence) || void 0 === bh ? void 0 : bh.props[hh]
        }
        toString() {
          var hh;
          let bh = null !== (hh = this.config.name) && void 0 !== hh ? hh : eo;
          return bh !== eo && (bh = "posthog." + bh), bh
        }
        _isIdentified() {
          var hh, bh;
          return "identified" === (null === (hh = this.persistence) || void 0 === hh ? void 0 : hh.get_property("$user_state")) || "identified" === (null === (bh = this.sessionPersistence) || void 0 === bh ? void 0 : bh.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var hh, bh;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && CB(this.getGroups()) && !(null === (hh = this.persistence) || void 0 === hh || null === (hh = hh.props) || void 0 === hh ? void 0 : hh.__alias) && !(null === (bh = this.persistence) || void 0 === bh || null === (bh = bh.props) || void 0 === bh ? void 0 : bh.$epp))
        }
        _shouldCapturePageleave() {
          return !0 === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && !!this.config.capture_pageview
        }
        createPersonProfile() {
          this._hasPersonProcessing() || this._requirePersonProcessing("posthog.createPersonProfile") && this.setPersonProperties({}, {})
        }
        setInternalOrTestUser() {
          this._requirePersonProcessing("posthog.setInternalOrTestUser") && this.setPersonProperties({
            $internal_or_test_user: !0
          })
        }
        _requirePersonProcessing(hh) {
          return "never" === this.config.person_profiles ? (sO.error(hh + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Yb, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const hh = this.consent.isOptedOut();
          return this.config.disable_persistence || hh && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var hh, bh;
          const Bh = this._is_persistence_disabled();
          var xh, Vh, kh;
          return this.is_capturing() || null === (xh = this.logs) || void 0 === xh || xh._onOptOut(), (null === (hh = this.persistence) || void 0 === hh ? void 0 : hh._disabled) !== Bh && (null === (Vh = this.persistence) || void 0 === Vh || Vh.set_disabled(Bh)), (null === (bh = this.sessionPersistence) || void 0 === bh ? void 0 : bh._disabled) !== Bh && (null === (kh = this.sessionPersistence) || void 0 === kh || kh.set_disabled(Bh)), this._persistSessionRegisteredPropKeys(), Bh
        }
        opt_in_capturing(bh) {
          var Bh;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var xh, Vh, kh, Oh, vh, Zh;
              null === (xh = this.sessionRecording) || void 0 === xh || xh.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Vh = this.sessionManager) || void 0 === Vh || Vh.destroy(), null === (kh = this.pageViewManager) || void 0 === kh || kh.destroy(), this.sessionManager = new En(this), this.pageViewManager = new pZ(this), this.persistence && (this.sessionPropsManager = new rn(this, this.sessionManager, this.persistence));
              const bh = null !== (Oh = null === (vh = this.config.__extensionClasses) || void 0 === vh ? void 0 : vh.sessionRecording) && void 0 !== Oh ? Oh : null === (Zh = hh.__defaultExtensionClasses) || void 0 === Zh ? void 0 : Zh.sessionRecording;
              var Rh, nh;
              bh && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new bh(this)), this._lastRemoteConfig && (null === (Rh = this.sessionRecording) || void 0 === Rh || null === (nh = Rh.onRemoteConfig) || void 0 === nh || nh.call(Rh, this._lastRemoteConfig)))
            }
            var oh, Wh;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Bh = this.sessionRecording) || void 0 === Bh || Bh.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (oh = this.surveys) || void 0 === oh || oh.loadIfEnabled()), (iB(null == bh ? void 0 : bh.captureEventName) || (null == bh ? void 0 : bh.captureEventName)) && this.capture(null !== (Wh = null == bh ? void 0 : bh.captureEventName) && void 0 !== Wh ? Wh : "$opt_in", null == bh ? void 0 : bh.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else sO.warn(So)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : sO.warn(So)
        }
        _enterCookielessMode() {
          var hh, bh;
          const Bh = this.sessionRecording;
          null == Bh || Bh.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Qb,
            $device_id: null
          }), this._removeExtension(Bh), this.sessionRecording = void 0, null === (hh = this.sessionManager) || void 0 === hh || hh.destroy(), null === (bh = this.pageViewManager) || void 0 === bh || bh.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const hh = this.consent.consent;
          return 1 === hh ? "granted" : 0 === hh ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Eb ? un(Eb, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          ub && ("visible" === ub.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(yb, {
            title: ub.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (ub.removeEventListener(lh, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), UO(ub, lh, this._visibilityStateListener)))
        }
        debug(hh) {
          !1 === hh ? (null == Ab || Ab.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Ab || Ab.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const hh = this._originalUserConfig || {};
          return "advanced_disable_flags" in hh ? !!hh.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (sO.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(hh, bh, Bh, xh, Vh) {
            const kh = bh in hh && !pB(hh[bh]),
              Oh = Bh in hh && !pB(hh[Bh]);
            return kh ? hh[bh] : !!Oh && (Vh && Vh.warn(`Config field '${Bh}' is deprecated. Please use '${bh}' instead. The old field will be removed in a future major version.`), hh[Bh])
          }(hh, "advanced_disable_flags", "advanced_disable_decide", 0, sO)
        }
        _runBeforeSend(hh) {
          var bh;
          if (pB(this.config.before_send)) return hh;
          const Bh = Object.keys(null !== (bh = hh.properties) && void 0 !== bh ? bh : {}).filter(aB),
            xh = mB(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Vh = hh;
          for (const kh of xh) try {
            if (Vh = kh(Vh), pB(Vh)) {
              const bh = `Event '${hh.event}' was rejected in beforeSend function`;
              return SB(hh.event) ? sO.warn(`${bh}. This can cause unexpected behavior.`) : sO.info(bh), null
            }
            Vh.properties && !CB(Vh.properties) || sO.warn(`Event '${hh.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (bh) {
            return sO.error(`Error in beforeSend function for event '${hh.event}':`, bh), null
          }
          for (const kh of Bh)
            if (Vh.properties && pB(Vh.properties[kh])) return sO.warn(`Event '${hh.event}' had its '${kh}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Vh
        }
        getPageViewId() {
          var hh;
          return null === (hh = this.pageViewManager._currentPageview) || void 0 === hh ? void 0 : hh.pageViewId
        }
        captureTraceFeedback(hh, bh) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(hh),
            $ai_feedback_text: bh
          })
        }
        captureTraceMetric(hh, bh, Bh) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(hh),
            $ai_metric_name: bh,
            $ai_metric_value: String(Bh)
          })
        }
        _checkLocalStorageForDebug(hh) {
          const bh = JB(hh) && !hh,
            Bh = nv._is_supported() && "true" === nv._get("ph_debug");
          return !bh && (!!Bh || hh)
        }
      };
    Ao.__defaultExtensionClasses = {}, Ao._noopLogger = (() => {
        const hh = () => {};
        return {
          trace: hh,
          debug: hh,
          info: hh,
          warn: hh,
          error: hh,
          fatal: hh
        }
      })(),
      function(hh, bh) {
        for (let Bh = 0; bh.length > Bh; Bh++) hh.prototype[bh[Bh]] = eO(hh.prototype[bh[Bh]])
      }(Ao, ["identify"]);
    var Mo = class {
      constructor(hh) {
        this.disabled = !1 === hh;
        const bh = lB(hh) ? hh : {};
        this.thresholdPx = bh.threshold_px || 30, this.timeoutMs = bh.timeout_ms || 1e3, this.clickCount = bh.click_count || 3, this.clicks = []
      }
      isRageClick(hh, bh, Bh) {
        if (this.disabled) return !1;
        const xh = this.clicks[this.clicks.length - 1];
        if (xh && Math.abs(hh - xh.x) + Math.abs(bh - xh.y) < this.thresholdPx && this.timeoutMs > Bh - xh.timestamp) {
          if (this.clicks.push({
              x: hh,
              y: bh,
              timestamp: Bh
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: hh,
          y: bh,
          timestamp: Bh
        }];
        return !1
      }
    };
    const Eo = "$copy_autocapture",
      uo = qO("[AutoCapture]");

    function hW(hh, bh) {
      return bh.length > hh ? bh.slice(0, hh) + "..." : bh
    }

    function bW(hh) {
      if (hh.previousElementSibling) return hh.previousElementSibling;
      let bh = hh;
      do {
        bh = bh.previousSibling
      } while (bh && !dv(bh));
      return bh
    }
    var BW = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(hh) {
          var bh;
          if (!VZ(hh)) return !0;
          const Bh = null !== (bh = this._refreshConfig().css_selector_ignorelist) && void 0 !== bh ? bh : ev,
            xh = new Set;
          let Vh = hh;
          for (; Vh;) {
            if (xh.size >= 1e3 || xh.has(Vh)) return !0;
            xh.add(Vh);
            const hh = Vh,
              bh = gv(hh);
            if (WB(bh, "ph-no-capture") || WB(bh, "ph-sensitive") || kZ(hh) || Bh.some((bh => cv(hh, bh)))) return !0;
            const kh = Vh.parentNode;
            Vh = Sv(kh) ? kh.host : kh && dv(kh) ? kh : null
          }
          return !1
        }
        _trackPointer(hh) {
          if (!this.isEnabled || "pointercancel" === hh.type) return void this._clearPointer();
          if ("pointerdown" === hh.type) {
            this._clearPointer();
            const Bh = qv(hh);
            var bh;
            return void(hh.isPrimary && 0 === hh.button && !hh.ctrlKey && Bh && dv(Bh) && (this._pointerDown = {
              target: Bh,
              excluded: this._isExcludedPointerTarget(Bh),
              id: hh.pointerId,
              x: hh.clientX,
              y: hh.clientY,
              released: !1,
              distinctId: null === (bh = this._client) || void 0 === bh ? void 0 : bh.distinctId
            }))
          }
          const Bh = this._pointerDown;
          Bh && (hh.pointerId !== Bh.id || Math.abs(hh.clientX - Bh.x) > 5 || Math.abs(hh.clientY - Bh.y) > 5 ? this._clearPointer() : "pointerup" === hh.type && (Bh.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(hh) {
          var bh;
          const Bh = this._pointerDown;
          this._clearPointer();
          const xh = qv(hh);
          if ((null == Bh ? void 0 : Bh.released) && Bh.target.isConnected && Bh.distinctId === (null === (bh = this._client) || void 0 === bh ? void 0 : bh.distinctId) && hh.pointerId === Bh.id && (hh.detail > 0 || "touch" === hh.pointerType || "pen" === hh.pointerType) && 0 === hh.button && 5 >= Math.abs(hh.clientX - Bh.x) && 5 >= Math.abs(hh.clientY - Bh.y) && xh && (Iv(xh, "html") || Iv(xh, "body"))) {
            var Vh;
            if (Bh.excluded) return null;
            const hh = null !== (Vh = this._refreshConfig().css_selector_ignorelist) && void 0 !== Vh ? Vh : ev;
            return [xh, null == ub ? void 0 : ub.documentElement, null == ub ? void 0 : ub.body].some((bh => {
              if (!bh) return !1;
              const Bh = gv(bh);
              return WB(Bh, "ph-no-capture") || WB(Bh, "ph-sensitive") || !VZ(bh) || kZ(bh) || hh.some((hh => cv(bh, hh)))
            })) ? null : Bh.target
          }
        }
        constructor(hh) {
          this._configSource = hh, this.name = wo, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Mo(this._config.rageclick), this._elementSelectors = null
        }
        setup(hh) {
          this._compileUrlPatterns(), this._client = hh;
          const bh = hh.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? bh.dispose() : (this._remoteConfigSubscription = bh, this.startIfEnabled())
        }
        dispose() {
          var hh;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (hh = this._remoteConfigSubscription) || void 0 === hh || hh.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var hh, bh;
          return this._refreshConfig(), this._config.url_allowlist = null === (hh = this._config.url_allowlist) || void 0 === hh ? void 0 : hh.map((hh => new RegExp(hh))), this._config.url_ignorelist = null === (bh = this._config.url_ignorelist) || void 0 === bh ? void 0 : bh.map((hh => new RegExp(hh))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void uo.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Ab || !ub) return;
          const hh = this._domEventHandler = hh => {
            hh = hh || (null == Ab ? void 0 : Ab.event);
            try {
              if ("blur" === hh.type) return void this._clearPointer();
              if (0 === hh.type.indexOf("pointer")) return void this._trackPointer(hh);
              const bh = "click" === hh.type ? this._recoverClickTarget(hh) : void 0;
              if (LB(bh)) return;
              this._captureEvent(hh, "$autocapture", bh)
            } catch (hh) {
              uo.error("Failed to capture event", hh)
            }
          };
          if (UO(Ab, "blur", hh), UO(ub, "submit", hh, {
              capture: !0
            }), UO(ub, "change", hh, {
              capture: !0
            }), UO(ub, "click", hh, {
              capture: !0
            }), cO(["pointerdown", "pointermove", "pointerup", "pointercancel"], (bh => {
              UO(ub, bh, hh, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const hh = this._copiedTextHandler = hh => {
              hh = hh || (null == Ab ? void 0 : Ab.event);
              try {
                this._captureEvent(hh, Eo)
              } catch (hh) {
                uo.error("Failed to capture clipboard event", hh)
              }
            };
            UO(ub, "copy", hh, {
              capture: !0
            }), UO(ub, "cut", hh, {
              capture: !0
            }), UO(ub, "paste", hh, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Ab || Ab.removeEventListener("blur", this._domEventHandler), cO(["pointerdown", "pointermove", "pointerup", "pointercancel"], (hh => {
            null == ub || ub.removeEventListener(hh, this._domEventHandler, !0)
          })), null == ub || ub.removeEventListener("submit", this._domEventHandler, !0), null == ub || ub.removeEventListener("change", this._domEventHandler, !0), null == ub || ub.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == ub || ub.removeEventListener("copy", this._copiedTextHandler, !0), null == ub || ub.removeEventListener("cut", this._copiedTextHandler, !0), null == ub || ub.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(hh) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !hh.ok) return void this.startIfEnabled();
          const bh = hh.config;
          bh.elementsChainAsString && (this._elementsChainAsString = bh.elementsChainAsString);
          const Bh = bh.autocapture_opt_out;
          var xh;
          JB(Bh) && (null === (xh = this._client) || void 0 === xh || xh.kv.set("$autocapture_disabled_server_side", Bh), this._isDisabledServerSide = Bh), this.startIfEnabled()
        }
        setElementSelectors(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          hh.size ? this._elementSelectorsByOwner.set(bh, new Set(hh)) : this._elementSelectorsByOwner.delete(bh);
          const Bh = new Set;
          this._elementSelectorsByOwner.forEach((hh => {
            hh.forEach((hh => Bh.add(hh)))
          })), this._elementSelectors = Bh
        }
        getElementSelectors(hh, bh) {
          var Bh;
          const xh = [];
          return null === (Bh = this._elementSelectors) || void 0 === Bh || Bh.forEach((Bh => {
            const Vh = null == ub ? void 0 : ub.querySelectorAll(Bh);
            null == Vh || Vh.forEach((Vh => {
              hh !== Vh && bh !== Vh || WB(xh, Bh) || xh.push(Bh)
            }))
          })), xh
        }
        get isEnabled() {
          var hh, bh;
          if (this._disposed) return !1;
          const Bh = null === (hh = this._client) || void 0 === hh ? void 0 : hh.kv.get(Nh),
            xh = this._isDisabledServerSide,
            Vh = this._refreshConfig();
          if (!Vh.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const kh = Vh.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (LB(xh) && !JB(Bh) && !kh) return !1;
          const Oh = null !== (bh = this._isDisabledServerSide) && void 0 !== bh ? bh : !!Bh;
          return !!Vh.enabled && !Oh
        }
        _captureEvent(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let xh = Bh || qv(hh);
          Jv(xh) && (xh = xh.parentNode || null);
          const Vh = this._compileUrlPatterns();
          var kh;
          "$autocapture" === bh && "click" === hh.type && hh instanceof MouseEvent && Vh.rageclick && (null === (kh = this.rageclicks) || void 0 === kh ? void 0 : kh.isRageClick(hh.clientX, hh.clientY, hh.timeStamp || (new Date).getTime())) && bZ(xh, Vh.rageclick) && this._captureEvent(hh, "$rageclick", Bh);
          const Oh = bh === Eo,
            vh = Oh ? KV(KV({}, Vh), {}, {
              dom_event_allowlist: void 0
            }) : Vh;
          if (xh && function(hh, bh, Bh, xh, Vh, kh) {
              var Oh;
              if (!Ab || BZ(hh)) return !1;
              if ((null == Bh ? void 0 : Bh.url_allowlist) && !Nv(Bh.url_allowlist, kh)) return !1;
              if ((null == Bh ? void 0 : Bh.url_ignorelist) && Nv(Bh.url_ignorelist, kh)) return !1;
              if (null == Bh ? void 0 : Bh.dom_event_allowlist) {
                const hh = Bh.dom_event_allowlist;
                if (hh && !hh.some((hh => bh.type === hh))) return !1
              }
              const {
                parentIsUsefulElement: vh,
                targetElementList: Zh
              } = xZ(hh, xh);
              if (! function(hh, bh) {
                  const Bh = null == bh ? void 0 : bh.element_allowlist;
                  if (iB(Bh)) return !0;
                  for (const xh of hh)
                    if (Bh.some((hh => xh.tagName.toLowerCase() === hh))) return !0;
                  return !1
                }(Zh, Bh)) return !1;
              if (!Dv(Zh, null == Bh ? void 0 : Bh.css_selector_allowlist)) return !1;
              if (Dv(Zh, null !== (Oh = null == Bh ? void 0 : Bh.css_selector_ignorelist) && void 0 !== Oh ? Oh : ev)) return !1;
              try {
                const Bh = Ab.getComputedStyle(hh);
                if (Bh && "pointer" === Bh.getPropertyValue("cursor") && "click" === bh.type) return !0
              } catch (hh) {}
              const Rh = hh.tagName.toLowerCase();
              switch (Rh) {
                case "html":
                  return !1;
                case "form":
                  return (Vh || ["submit"]).indexOf(bh.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Vh || ["change", "click"]).indexOf(bh.type) >= 0;
                default:
                  return vh ? (Vh || ["click"]).indexOf(bh.type) >= 0 : (Vh || ["click"]).indexOf(bh.type) >= 0 && (zv.indexOf(Rh) > -1 || "true" === hh.getAttribute("contenteditable"))
              }
            }(xh, hh, vh, Oh, Oh ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Vh.getCurrentUrl
              }
            })) {
            var Zh;
            const {
              props: Bh,
              explicitNoCapture: kh,
              target: Oh
            } = function(hh, bh) {
              let {
                e: Bh,
                maskAllElementAttributes: xh,
                maskAllText: Vh,
                elementAttributeIgnoreList: kh,
                elementsChainAsString: Oh,
                disableCaptureUrlHashes: vh
              } = bh;
              var Zh, Rh;
              if (!dv(hh)) return {
                props: {}
              };
              const nh = [hh],
                oh = new Set([hh]);
              let Wh = hh;
              for (; Wh.parentNode && !Iv(Wh, "body") && 1e3 > nh.length;)
                if (Sv(Wh.parentNode)) {
                  const hh = Wh.parentNode.host;
                  if (oh.has(hh)) break;
                  oh.add(hh), nh.push(hh), Wh = hh
                } else {
                  if (!dv(Wh.parentNode)) break;
                  if (oh.has(Wh.parentNode)) break;
                  oh.add(Wh.parentNode), nh.push(Wh.parentNode), Wh = Wh.parentNode
                } const Th = "click" === Bh.type && "http://www.w3.org/2000/svg" === hh.namespaceURI ? nh.findIndex((hh => Iv(hh, "button") || Iv(hh, "a"))) : -1;
              Th > 0 && (Vh = Vh || nh.slice(0, Th + 1).some((hh => !VZ(hh) || kZ(hh))));
              const Hh = [],
                th = {};
              let fh, Xh = !1,
                Kh = !1;
              if (cO(nh, (hh => {
                  const bh = VZ(hh);
                  if (Iv(hh, "a") && !xh && !(null == kh ? void 0 : kh.includes("href"))) {
                    const Bh = hh.getAttribute("href");
                    Xh = !!(bh && Bh && TZ(Bh)) && (vh ? nV(Bh) : Bh)
                  }
                  WB(gv(hh), "ph-no-capture") && (Kh = !0), Hh.push(function(hh, bh, Bh, xh) {
                    let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const kh = hh.tagName.toLowerCase(),
                      Oh = {
                        tag_name: kh
                      };
                    zv.indexOf(kh) > -1 && !Bh && (Oh.$el_text = "a" === kh.toLowerCase() || "button" === kh.toLowerCase() ? hW(1024, HZ(hh)) : hW(1024, sv(hh)));
                    const vh = gv(hh);
                    bh || (null == xh ? void 0 : xh.includes("class")) || 0 >= vh.length || (Oh.classes = vh.filter((function(hh) {
                      return "" !== hh
                    }))), cO(hh.attributes, (function(Bh) {
                      var kh;
                      if ((!kZ(hh) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Bh.name)) && !(null == xh ? void 0 : xh.includes(Bh.name)) && !bh && TZ(Bh.value) && (!YB(kh = Bh.name) || "_ngcontent" !== kh.substring(0, 10) && "_nghost" !== kh.substring(0, 7))) {
                        let hh = Bh.value;
                        "class" === Bh.name && (hh = av(hh).join(" ")), Oh["attr__" + Bh.name] = hW(1024, "href" === Bh.name && Vh ? nV(hh) : hh)
                      }
                    }));
                    let Zh = 1,
                      Rh = 1,
                      nh = hh;
                    for (; nh = bW(nh);) Zh++, nh.tagName === hh.tagName && Rh++;
                    return Oh.nth_child = Zh, Oh.nth_of_type = Rh, Oh
                  }(hh, xh, Vh, kh, vh)), cO(function(hh) {
                    if (!VZ(hh)) return {};
                    const bh = {};
                    return cO(hh.attributes, (function(hh) {
                      if (hh.name && 0 === hh.name.indexOf("data-ph-capture-attribute")) {
                        const Bh = hh.name.replace("data-ph-capture-attribute-", ""),
                          xh = hh.value;
                        Bh && xh && TZ(xh) && (bh[Bh] = xh)
                      }
                    })), bh
                  }(hh), ((hh, bh) => {
                    ({}).hasOwnProperty.call(th, bh) || (th[bh] = hh)
                  }))
                })), Kh) return {
                props: {},
                explicitNoCapture: Kh
              };
              if (Th > 0 && (hh = nh[Th], Hh.splice(0, Th)), Vh || (Hh[0].$el_text = Iv(hh, "a") || Iv(hh, "button") ? HZ(hh) : sv(hh)), Xh) {
                var mh, wh;
                Hh[0].attr__href = Xh;
                const hh = null === (mh = qZ(Xh)) || void 0 === mh ? void 0 : mh.host,
                  bh = null == Ab || null === (wh = Ab.location) || void 0 === wh ? void 0 : wh.host;
                hh && bh && hh !== bh && (fh = Xh)
              }
              return {
                props: DO((Ch = Bh.type, {
                  $event_type: Ch,
                  $ce_version: 1
                }), Oh ? {} : {
                  $elements: Hh
                }, {
                  $elements_chain: (lh = Hh, mB(lh) ? function(hh) {
                    return hh.map((hh => {
                      var bh, Bh;
                      let xh = "";
                      if (hh.tag_name && (xh += hh.tag_name), hh.attr_class) {
                        hh.attr_class.sort();
                        for (const bh of hh.attr_class) xh += `.${bh.replace(/"/g,"")}`
                      }
                      const Vh = KV(KV(KV(KV({}, hh.text ? {
                          text: hh.text
                        } : {}), {}, {
                          "nth-child": null !== (bh = hh.nth_child) && void 0 !== bh ? bh : 0,
                          "nth-of-type": null !== (Bh = hh.nth_of_type) && void 0 !== Bh ? Bh : 0
                        }, hh.href ? {
                          href: hh.href
                        } : {}), hh.attr_id ? {
                          attr_id: hh.attr_id
                        } : {}), hh.attributes),
                        kh = {};
                      return jO(Vh).sort(((hh, bh) => {
                        let [Bh] = hh, [xh] = bh;
                        return function(hh, bh) {
                          return bh > hh ? -1 : hh > bh ? 1 : 0
                        }(Bh, xh)
                      })).forEach((hh => {
                        let [bh, Bh] = hh;
                        return kh[fZ(bh.toString())] = fZ(Bh.toString())
                      })), xh += ":", xh += jO(kh).map((hh => {
                        let [bh, Bh] = hh;
                        return `${bh}="${Bh}"`
                      })).join(""), xh
                    })).join(";")
                  }(function(hh) {
                    return hh.map((hh => {
                      var bh, Bh;
                      const xh = {
                        text: null === (bh = hh.$el_text) || void 0 === bh ? void 0 : bh.slice(0, 400),
                        tag_name: hh.tag_name,
                        href: null === (Bh = hh.attr__href) || void 0 === Bh ? void 0 : Bh.slice(0, 2048),
                        attr_class: XZ(hh),
                        attr_id: hh.attr__id,
                        nth_child: hh.nth_child,
                        nth_of_type: hh.nth_of_type,
                        attributes: {}
                      };
                      return jO(hh).filter((hh => {
                        let [bh] = hh;
                        return 0 === bh.indexOf("attr__")
                      })).forEach((hh => {
                        let [bh, Bh] = hh;
                        return xh.attributes[bh] = Bh
                      })), xh
                    }))
                  }(lh)) : "")
                }, (null === (Zh = Hh[0]) || void 0 === Zh ? void 0 : Zh.$el_text) ? {
                  $el_text: null === (Rh = Hh[0]) || void 0 === Rh ? void 0 : Rh.$el_text
                } : {}, fh && "click" === Bh.type ? {
                  $external_click_url: fh
                } : {}, th),
                target: hh
              };
              var lh, Ch
            }(xh, {
              e: hh,
              maskAllElementAttributes: Vh.maskAllElementAttributes,
              maskAllText: Vh.maskAllText,
              elementAttributeIgnoreList: Vh.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Vh.disableCaptureUrlHashes
            });
            if (kh) return !1;
            const vh = this.getElementSelectors(xh, Oh);
            if (vh && vh.length > 0 && (Bh.$element_selectors = vh), bh === Eo) {
              const bh = hh.type || "clipboard";
              if ("paste" !== bh) {
                var Rh, nh;
                const hh = null == Ab || null === (Rh = Ab.getSelection()) || void 0 === Rh ? void 0 : Rh.toString(),
                  bh = Fv(hh);
                if (!bh) return !1;
                Bh.$selected_content = bh, Bh.$clipboard_text_length = null !== (nh = null == hh ? void 0 : hh.length) && void 0 !== nh ? nh : 0
              }
              Bh.$copy_type = bh
            }
            return null === (Zh = this._client) || void 0 === Zh || Zh.capture(bh, Bh), !0
          }
        }
        isBrowserSupported() {
          return wB(null == ub ? void 0 : ub.querySelectorAll)
        }
      },
      xW = class {
        constructor(hh) {
          this._instance = hh
        }
        refresh(hh) {
          const bh = this._instance.config,
            Bh = lB(bh.autocapture) ? bh.autocapture : void 0;
          hh.enabled = !!bh.autocapture, hh.rageclick = bh.rageclick, hh.maskAllElementAttributes = bh.mask_all_element_attributes, hh.maskAllText = bh.mask_all_text, hh.disableCaptureUrlHashes = bh.disable_capture_url_hashes, hh.getCurrentUrl = bh.get_current_url, hh.remoteRequestsDisabled = this._instance._shouldDisableFlags(), hh.url_allowlist = null == Bh ? void 0 : Bh.url_allowlist, hh.url_ignorelist = null == Bh ? void 0 : Bh.url_ignorelist, hh.dom_event_allowlist = null == Bh ? void 0 : Bh.dom_event_allowlist, hh.element_allowlist = null == Bh ? void 0 : Bh.element_allowlist, hh.css_selector_allowlist = null == Bh ? void 0 : Bh.css_selector_allowlist, hh.css_selector_ignorelist = null == Bh ? void 0 : Bh.css_selector_ignorelist, hh.element_attribute_ignorelist = null == Bh ? void 0 : Bh.element_attribute_ignorelist, hh.capture_copied_text = null == Bh ? void 0 : Bh.capture_copied_text
        }
      };
    const VW = qO("[ExceptionAutocapture]"),
      kW = () => {},
      OW = hh => {
        var bh;
        if (wB(hh)) return null !== (bh = hh.__posthog_layer__) && void 0 !== bh ? bh : hh.__rrweb_layer__
      };

    function vW(hh, bh, Bh) {
      try {
        if (!(bh in hh)) return kW;
        const xh = {
            next: hh[bh]
          },
          Vh = Bh((function() {
            for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
            return xh.next.apply(this, bh)
          }));
        return wB(Vh) && (Vh.prototype = Vh.prototype || {}, Object.defineProperties(Vh, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: xh
          }
        })), hh[bh] = Vh, () => {
          if (hh[bh] === Vh) return void(hh[bh] = xh.next);
          let Bh = hh[bh],
            kh = OW(Bh);
          for (; kh;) {
            if (kh.next === Vh) return void(kh.next = xh.next);
            Bh = kh.next, kh = OW(Bh)
          }
        }
      } catch (hh) {
        return kW
      }
    }
    const ZW = qO("[TracingHeaders]"),
      RW = qO("[Web Vitals]"),
      nW = 9e5,
      oW = ["CLS", "FCP", "INP", "LCP"],
      WW = ["INP", "LCP"],
      TW = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      HW = "disabled",
      tW = "lazy_loading",
      fW = qO("[SessionRecording]"),
      XW = [Ib, Jb, Sb, ab, Nb, gb, Fb, sb, qb],
      KW = qO("[Heatmaps]");

    function mW(hh) {
      return lB(hh) && "clientX" in hh && "clientY" in hh && dB(hh.clientX) && dB(hh.clientY)
    }
    const wW = qO("[Product Tours]"),
      lW = hh => {
        var bh;
        return !hh.config.disable_product_tours && !!(null === (bh = hh.persistence) || void 0 === bh ? void 0 : bh.get_property(Dh))
      },
      CW = ["$set_once", "$set"],
      iW = qO("[SiteApps]"),
      YW = "Error while initializing PostHog app with config id ",
      QW = (hh, bh) => (null == hh ? void 0 : hh.then) ? hh.then(bh) : bh(hh),
      LW = "SDK is not enabled or survey functionality is not yet loaded",
      pW = "Disabled. Not loading surveys.";
    var dW = class {
      constructor(hh, bh) {
        this._configSource = hh, this._initialClientState = bh, this.name = Yo, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = hh => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!hh.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), To.warn("Remote config unavailable. Not loading surveys.");
          const bh = hh.config.surveys;
          if (pB(bh)) return To.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = JB(bh) ? bh : bh.length > 0, To.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = hh => {
          this._activeMatchingSurveyCallbacks.slice().forEach((bh => this._notifyActiveMatchingSurveyCallback(bh, hh)))
        }
      }
      setup(hh) {
        if (!this._disposed) return this._initializingClient = hh, QW(hh.kv.initialize(), (() => {
          if (this._initializingClient !== hh || this._disposed) return;
          this._initializingClient = void 0, this._client = hh;
          const bh = hh.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? bh.dispose() : (this._remoteConfigSubscription = bh, this.loadIfEnabled())
        }))
      }
      dispose() {
        var hh, bh, Bh, xh, Vh;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (hh = this._remoteConfigSubscription) || void 0 === hh || hh.dispose(), this._remoteConfigSubscription = void 0, null === (bh = this._surveyEventReceiver) || void 0 === bh || bh.dispose(), this._surveyEventReceiver = null, null === (Bh = this._surveyManager) || void 0 === Bh || null === (xh = Bh.dispose) || void 0 === xh || xh.call(Bh), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((hh => {
          hh.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Vh = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Vh || Vh.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((hh => clearTimeout(hh))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var hh, bh;
        null === (hh = this._surveyManager) || void 0 === hh || null === (bh = hh.clearInMemoryInProgressSurveyState) || void 0 === bh || bh.call(hh);
        try {
          var Bh;
          null === (Bh = this._surveyEventReceiver) || void 0 === Bh || Bh.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const hh = [];
          for (let bh = 0; bh < localStorage.length; bh++) {
            const Bh = localStorage.key(bh);
            ((null == Bh ? void 0 : Bh.startsWith("seenSurvey_")) || (null == Bh ? void 0 : Bh.startsWith("inProgressSurvey_"))) && hh.push(Bh)
          }
          hh.forEach((hh => localStorage.removeItem(hh)))
        } catch (hh) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const hh = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void To.info("Already initializing surveys, skipping...");
        if (hh.disableSurveys) return void To.info(pW);
        if (hh.cookielessMode && this._configSource.isOptedOut()) return void To.info("Not loading surveys in cookieless mode without consent.");
        const bh = this._configSource.getExtensions();
        if (!bh) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (iB(this._isSurveysEnabled) && !hh.advancedEnableSurveys) return;
        const Bh = this._isSurveysEnabled || hh.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const hh = bh.generateSurveys;
          if (hh) return this._completeSurveyInitialization(hh, Bh), void(this._isInitializingSurveys = !1);
          const xh = bh.loadExternalDependency;
          if (!xh) return this._handleSurveyLoadError(cb), void(this._isInitializingSurveys = !1);
          xh((hh => {
            try {
              if (this._disposed) return;
              const bh = this._configSource.getExtensions();
              hh || !(null == bh ? void 0 : bh.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", hh) : this._completeSurveyInitialization(bh.generateSurveys, Bh)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (hh) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", hh), hh
        }
      }
      _completeSurveyInitialization(hh, bh) {
        var Bh, xh;
        if (this._disposed) return;
        this._surveyManager = hh(bh), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Vh = null === (Bh = null !== (xh = this._client) && void 0 !== xh ? xh : this._initialClientState) || void 0 === Bh ? void 0 : Bh.kv.get(Ob);
        Vh && this._registerEventOrActionBasedSurveys(Vh), To.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(hh, bh) {
        this._surveyInitializationFailed = !0, To.error(hh, bh), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: hh
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: hh
        })
      }
      onSurveysLoaded(hh) {
        return this._surveyCallbacks.push(hh), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((bh => bh !== hh))
        }
      }
      getSurveys(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Bh;
        const xh = null !== (Bh = this._client) && void 0 !== Bh ? Bh : this._initialClientState;
        if (!xh || this._disposed) return;
        if (this._config.disableSurveys) return To.info(pW), hh([]);
        const Vh = xh.kv.get(Ob);
        if (Vh && !bh) return hh(Vh, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((bh => {
          let {
            surveys: Bh,
            context: xh
          } = bh;
          this._disposed || hh(Bh, xh)
        })).catch((hh => To.error("Error in survey callback", hh)));
        const kh = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: xh.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((hh => {
          try {
            return this._handleSurveyResponse(xh, hh)
          } catch (hh) {
            return To.error("Error processing surveys response", hh), this._handleSurveyResponse(xh, {
              statusCode: 0,
              error: hh
            })
          }
        }), (hh => this._handleSurveyResponse(xh, {
          statusCode: 0,
          error: hh
        })));
        this._getSurveysInFlightPromise = kh;
        const Oh = () => {
          this._getSurveysInFlightPromise === kh && (this._getSurveysInFlightPromise = null)
        };
        kh.then((bh => {
          Oh(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(bh.context), hh(bh.surveys, bh.context))
        }), Oh).catch((hh => To.error("Error in survey callback", hh)))
      }
      _sendSurveysRequest(hh, bh) {
        const Bh = this._client;
        return Bh ? Bh.sendRequest(hh, bh) : new Promise((hh => hh({
          statusCode: 0,
          error: new Error(LW)
        })))
      }
      _handleSurveyResponse(hh, bh) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: LW
          }
        };
        const Bh = bh.statusCode;
        if (200 !== Bh || !bh.json) {
          const hh = `Surveys API could not be loaded, status: ${Bh}`;
          return 0 !== Bh ? To.error(hh) : bh.error || To.warn(hh), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: hh
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const xh = bh.json.surveys || [];
        return hh.kv.set({
          [Ob]: xh,
          [vb]: Date.now()
        }), this._registerEventOrActionBasedSurveys(xh), {
          surveys: xh,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(hh) {
        var bh;
        const Bh = hh.filter((hh => function(hh) {
          return !(!hh.start_date || hh.end_date)
        }(hh) && (Bo(hh) || function(hh) {
          var bh;
          return !!(null === (bh = hh.conditions) || void 0 === bh || null === (bh = bh.actions) || void 0 === bh || null === (bh = bh.values) || void 0 === bh ? void 0 : bh.length)
        }(hh))));
        null === (bh = this._surveyEventReceiver) || void 0 === bh || bh.replace(Bh)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var hh, bh;
        const Bh = null === (hh = null !== (bh = this._client) && void 0 !== bh ? bh : this._initialClientState) || void 0 === hh ? void 0 : hh.kv.get(vb);
        return dB(Bh) && Date.now() - Bh > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return dB(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(hh, bh) {
        var Bh;
        const xh = {
          id: hh,
          current_iteration: null !== (Bh = null == bh ? void 0 : bh.iteration) && void 0 !== Bh ? Bh : null
        };
        Ho(xh);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (hh) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(hh) {
        for (const bh of this._surveyCallbacks) try {
          if (!hh.isLoaded) return bh([], hh);
          this.getSurveys(bh)
        } catch (hh) {
          To.error("Error in survey callback", hh)
        }
      }
      getActiveMatchingSurveys(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!pB(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(hh, bh);
        To.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(hh) {
        var bh, Bh;
        if (this._disposed) return () => {};
        const xh = {
          callback: hh,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(xh), this._startActiveMatchingSurveyConditions();
        const Vh = null === (bh = null !== (Bh = this._client) && void 0 !== Bh ? Bh : this._initialClientState) || void 0 === bh ? void 0 : bh.kv.get(Ob);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Vh && !pB(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(xh, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(xh), () => {
          var hh;
          xh.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((hh => hh !== xh)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (hh = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === hh || hh.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var hh, bh, Bh;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (hh = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== hh || (this._activeMatchingSurveyConditionsUnsubscribe = null === (bh = (Bh = this._configSource).onMatchingConditionsChanged) || void 0 === bh ? void 0 : bh.call(Bh, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(hh, bh) {
        if (this._disposed || !hh.active) return;
        const Bh = ++hh.revision,
          xh = xh => {
            if (!this._disposed && hh.active && Bh === hh.revision) try {
              const Bh = null != bh ? bh : {
                  isLoaded: !0
                },
                Vh = JSON.stringify([xh, Bh]);
              if (Vh === hh.lastResult) return;
              hh.lastResult = Vh, hh.callback(xh, Bh)
            } catch (hh) {
              To.error("Error in active matching surveys callback", hh)
            }
          };
        try {
          bh && !bh.isLoaded ? xh([]) : this.getActiveMatchingSurveys(xh)
        } catch (hh) {
          To.error("Error in active matching surveys callback", hh)
        }
      }
      _getSurveyById(hh) {
        let bh = null;
        return this.getSurveys((Bh => {
          var xh;
          bh = null !== (xh = Bh.find((bh => bh.id === hh))) && void 0 !== xh ? xh : null
        })), bh
      }
      _checkSurveyEligibility(hh) {
        if (pB(this._surveyManager)) return {
          eligible: !1,
          reason: LW
        };
        const bh = "string" == typeof hh ? this._getSurveyById(hh) : hh;
        return bh ? this._surveyManager.checkSurveyEligibility(bh) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(hh) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (pB(this._surveyManager)) return {
          eligible: !1,
          reason: LW
        };
        const bh = "string" == typeof hh ? this._getSurveyById(hh) : hh;
        return bh ? this._surveyManager.checkSurveyRenderability(bh) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(hh) {
        if (pB(this._surveyManager)) return To.warn("init was not called"), {
          visible: !1,
          disabledReason: LW
        };
        const bh = this._checkSurveyRenderability(hh);
        return {
          visible: bh.eligible,
          disabledReason: bh.reason
        }
      }
      canRenderSurveyAsync(hh, bh) {
        return pB(this._surveyManager) ? (To.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: LW
        })) : new Promise((Bh => {
          this.getSurveys((bh => {
            var xh;
            const Vh = null !== (xh = bh.find((bh => bh.id === hh))) && void 0 !== xh ? xh : null;
            if (Vh) {
              const hh = this._checkSurveyRenderability(Vh);
              Bh({
                visible: hh.eligible,
                disabledReason: hh.reason
              })
            } else Bh({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), bh)
        }))
      }
      renderSurvey(hh, bh, Bh) {
        var xh;
        if (!this._configSource.isCapturing()) return;
        if (pB(this._surveyManager)) return void To.warn("init was not called");
        const Vh = "string" == typeof hh ? this._getSurveyById(hh) : hh;
        if (!(null == Vh ? void 0 : Vh.id)) return void To.warn("Survey not found");
        if (!to.includes(Vh.type)) return void To.warn(`Surveys of type ${Vh.type} cannot be rendered in the app`);
        const kh = null == ub ? void 0 : ub.querySelector(bh);
        if (kh) {
          if (null === (xh = Vh.appearance) || void 0 === xh ? void 0 : xh.surveyPopupDelaySeconds) {
            To.info(`Rendering survey ${Vh.id} with delay of ${Vh.appearance.surveyPopupDelaySeconds} seconds`);
            const hh = setTimeout((() => {
              var bh, xh;
              this._renderTimeouts.delete(hh), !this._disposed && this._configSource.isCapturing() && (To.info(`Rendering survey ${Vh.id} with delay of ${null===(bh=Vh.appearance)||void 0===bh?void 0:bh.surveyPopupDelaySeconds} seconds`), null === (xh = this._surveyManager) || void 0 === xh || xh.renderSurvey(Vh, kh, Bh), To.info(`Survey ${Vh.id} rendered`))
            }), 1e3 * Vh.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(hh)
          }
          this._surveyManager.renderSurvey(Vh, kh, Bh)
        } else To.warn("Survey element not found")
      }
      displaySurvey(hh, bh) {
        var Bh;
        if (!this._configSource.isCapturing()) return;
        if (pB(this._surveyManager)) return void To.warn("init was not called");
        const xh = this._getSurveyById(hh);
        if (!xh) return void To.warn("Survey not found");
        let Vh = xh;
        if ((null === (Bh = xh.appearance) || void 0 === Bh ? void 0 : Bh.surveyPopupDelaySeconds) && bh.ignoreDelay && (Vh = KV(KV({}, xh), {}, {
            appearance: KV(KV({}, xh.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), bh.displayType !== dR && bh.initialResponses && To.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === bh.ignoreConditions) {
          const hh = this._checkSurveyEligibility(xh);
          if (!hh.eligible) return void To.warn("Survey is not eligible to be displayed: ", hh.reason)
        }
        bh.displayType !== IR ? this._surveyManager.handlePopoverSurvey(Vh, bh) : this.renderSurvey(Vh, bh.selector, bh.properties)
      }
      cancelPendingSurvey(hh) {
        pB(this._surveyManager) ? To.warn("init was not called") : this._surveyManager.cancelSurvey(hh)
      }
      handlePageUnload() {
        var hh, bh;
        null === (hh = this._surveyManager) || void 0 === hh || null === (bh = hh.handlePageUnload) || void 0 === bh || bh.call(hh)
      }
    };

    function IW(hh, bh, Bh) {
      if (pB(hh)) return !1;
      switch (Bh) {
        case "exact":
          return hh === bh;
        case "contains": {
          const Bh = bh.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Bh, "i").test(hh)
        }
        case "regex":
          try {
            return new RegExp(bh).test(hh)
          } catch (hh) {
            return !1
          }
        default:
          return !1
      }
    }
    var JW = class {
        constructor(hh) {
          this._instance = hh, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Un, this._checkStep = (hh, bh) => this._checkStepEvent(hh, bh) && this._checkStepUrl(hh, bh) && this._checkStepElement(hh, bh) && this._checkStepProperties(hh, bh), this._checkStepEvent = (hh, bh) => !(null == bh ? void 0 : bh.event) || (null == hh ? void 0 : hh.event) === (null == bh ? void 0 : bh.event)
        }
        init() {
          var hh, bh;
          iB(null === (hh = this._instance) || void 0 === hh ? void 0 : hh._addCaptureHook) || (this._captureHookUnsubscribe = null === (bh = this._instance) || void 0 === bh ? void 0 : bh._addCaptureHook(((hh, bh) => {
            this.on(hh, bh)
          })))
        }
        dispose() {
          var hh, bh;
          null === (hh = this._captureHookUnsubscribe) || void 0 === hh || hh.call(this), this._captureHookUnsubscribe = void 0, null === (bh = this._instance) || void 0 === bh || null === (bh = bh.autocapture) || void 0 === bh || bh.setElementSelectors(new Set, this), this._debugEventEmitter = new Un
        }
        register(hh) {
          var bh, Bh;
          if (!iB(null === (bh = this._instance) || void 0 === bh ? void 0 : bh._addCaptureHook) && (hh.forEach((hh => {
              var bh;
              this._actionRegistry.add(hh), null === (bh = hh.steps) || void 0 === bh || bh.forEach((hh => {
                this._actionEvents.add((null == hh ? void 0 : hh.event) || "")
              }))
            })), null === (Bh = this._instance) || void 0 === Bh ? void 0 : Bh.autocapture)) {
            const hh = new Set;
            this._actionRegistry.forEach((bh => {
              var Bh;
              null === (Bh = bh.steps) || void 0 === Bh || Bh.forEach((bh => {
                (null == bh ? void 0 : bh.selector) && hh.add(bh.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(hh, this)
          }
        }
        replace(hh) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(hh)
        }
        on(hh, bh) {
          null != bh && 0 != hh.length && (this._actionEvents.has(hh) || this._actionEvents.has(bh.event)) && this._actionRegistry.forEach((hh => {
            this._checkAction(bh, hh) && this._debugEventEmitter.emit("actionCaptured", hh.name)
          }))
        }
        _addActionHook(hh) {
          this.onAction("actionCaptured", (bh => hh(bh)))
        }
        _checkAction(hh, bh) {
          if (null == (null == bh ? void 0 : bh.steps)) return !1;
          for (const Bh of bh.steps)
            if (this._checkStep(hh, Bh)) return !0;
          return !1
        }
        onAction(hh, bh) {
          return this._debugEventEmitter.on(hh, bh)
        }
        _checkStepUrl(hh, bh) {
          if (null == bh ? void 0 : bh.url) {
            var Bh;
            const xh = null == hh || null === (Bh = hh.properties) || void 0 === Bh ? void 0 : Bh.$current_url;
            if (!xh || "string" != typeof xh) return !1;
            if (!IW(xh, bh.url, bh.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(hh, bh) {
          return !!this._checkStepHref(hh, bh) && !!this._checkStepText(hh, bh) && !!this._checkStepSelector(hh, bh)
        }
        _checkStepHref(hh, bh) {
          var Bh;
          if (!(null == bh ? void 0 : bh.href)) return !0;
          const xh = this._getElementsList(hh);
          if (xh.length > 0) return xh.some((hh => IW(hh.href, bh.href, bh.href_matching || "exact")));
          const Vh = (null == hh || null === (Bh = hh.properties) || void 0 === Bh ? void 0 : Bh.$elements_chain) || "";
          return !!Vh && IW(function(hh) {
            const bh = hh.match(/(?::|")href="(.*?)"/);
            return bh ? bh[1] : ""
          }(Vh), bh.href, bh.href_matching || "exact")
        }
        _checkStepText(hh, bh) {
          var Bh;
          if (!(null == bh ? void 0 : bh.text)) return !0;
          const xh = this._getElementsList(hh);
          if (xh.length > 0) return xh.some((hh => IW(hh.text, bh.text, bh.text_matching || "exact") || IW(hh.$el_text, bh.text, bh.text_matching || "exact")));
          const Vh = (null == hh || null === (Bh = hh.properties) || void 0 === Bh ? void 0 : Bh.$elements_chain) || "";
          return !!Vh && (kh = function(hh) {
            const bh = [],
              Bh = /(?::|")text="(.*?)"/g;
            let xh;
            for (; !pB(xh = Bh.exec(hh));) bh.includes(xh[1]) || bh.push(xh[1]);
            return bh
          }(Vh), Oh = bh.text, vh = bh.text_matching || "exact", kh.some((hh => IW(hh, Oh, vh))));
          var kh, Oh, vh
        }
        _checkStepSelector(hh, bh) {
          var Bh, xh;
          if (!(null == bh ? void 0 : bh.selector)) return !0;
          const Vh = null == hh || null === (Bh = hh.properties) || void 0 === Bh ? void 0 : Bh.$element_selectors;
          if (null == Vh ? void 0 : Vh.includes(bh.selector)) return !0;
          const kh = (null == hh || null === (xh = hh.properties) || void 0 === xh ? void 0 : xh.$elements_chain) || "";
          if (bh.selector_regex && kh) try {
            return new RegExp(bh.selector_regex).test(kh)
          } catch (hh) {
            return !1
          }
          return !1
        }
        _getElementsList(hh) {
          var bh;
          return null == (null == hh || null === (bh = hh.properties) || void 0 === bh ? void 0 : bh.$elements) ? [] : null == hh ? void 0 : hh.properties.$elements
        }
        _checkStepProperties(hh, bh) {
          return !(null == bh ? void 0 : bh.properties) || 0 === bh.properties.length || Oo(bh.properties.reduce(((hh, bh) => {
            const Bh = mB(bh.value) ? bh.value.map(String) : null != bh.value ? [String(bh.value)] : [];
            return hh[bh.key] = {
              values: Bh,
              operator: bh.operator || "exact"
            }, hh
          }), {}), null == hh ? void 0 : hh.properties)
        }
      },
      SW = class {
        constructor(hh, bh) {
          var Bh, xh;
          this._pendingActivatedItems = [], this._instance = hh, this._onActivationChanged = bh, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Bh = this._instance) || void 0 === Bh || null === (xh = Bh.onSessionId) || void 0 === xh ? void 0 : xh.call(Bh, (hh => this._onSessionIdChanged(hh)))
        }
        _shouldPersistArmedActivation(hh) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(hh) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(hh, bh) {
          return !!hh && Oo(hh.propertyFilters, null == bh ? void 0 : bh.properties)
        }
        _buildEventToItemMap(hh, bh) {
          const Bh = new Map;
          return hh.forEach((hh => {
            var xh;
            null === (xh = hh.conditions) || void 0 === xh || null === (xh = xh[bh]) || void 0 === xh || null === (xh = xh.values) || void 0 === xh || xh.forEach((bh => {
              if (null == bh ? void 0 : bh.name) {
                const xh = Bh.get(bh.name) || [];
                xh.push(hh.id), Bh.set(bh.name, xh)
              }
            }))
          })), Bh
        }
        _getMatchingItems(hh, bh, Bh) {
          const xh = (Bh === XR ? this._eventToItems : this._cancelEventToItems).get(hh);
          let Vh = [];
          return this._getItems((hh => {
            Vh = hh.filter((hh => null == xh ? void 0 : xh.includes(hh.id)))
          })), Vh.filter((xh => {
            var Vh;
            const kh = null === (Vh = xh.conditions) || void 0 === Vh || null === (Vh = Vh[Bh]) || void 0 === Vh || null === (Vh = Vh.values) || void 0 === Vh ? void 0 : Vh.find((bh => bh.name === hh));
            return this._doesEventMatchFilter(kh, bh)
          }))
        }
        register(hh) {
          this._register(hh, !1)
        }
        replace(hh) {
          this._register(hh, !0)
        }
        _register(hh, bh) {
          var Bh;
          iB(null === (Bh = this._instance) || void 0 === Bh ? void 0 : Bh._addCaptureHook) || (this._setupEventBasedItems(hh, bh), this._setupActionBasedItems(hh, bh))
        }
        _setupActionBasedItems(hh, bh) {
          const Bh = hh.filter((hh => {
            var bh;
            return null === (bh = hh.conditions) || void 0 === bh || null === (bh = bh.actions) || void 0 === bh || null === (bh = bh.values) || void 0 === bh ? void 0 : bh.length
          }));
          var xh;
          if (bh && this._actionToItems.clear(), 0 === Bh.length) return void(bh && (null === (xh = this._actionMatcher) || void 0 === xh || xh.replace([])));
          this._actionMatcher || (this._actionMatcher = new JW(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((hh => this.onAction(hh))));
          const Vh = [];
          Bh.forEach((hh => {
            var bh;
            null === (bh = hh.conditions) || void 0 === bh || null === (bh = bh.actions) || void 0 === bh || bh.values.forEach((bh => {
              if (Vh.push(bh), bh.name) {
                var Bh;
                const xh = null !== (Bh = this._actionToItems.get(bh.name)) && void 0 !== Bh ? Bh : [];
                xh.includes(hh.id) || xh.push(hh.id), this._actionToItems.set(bh.name, xh)
              }
            }))
          })), bh ? this._actionMatcher.replace(Vh) : this._actionMatcher.register(Vh)
        }
        _mergeItemMaps(hh, bh) {
          bh.forEach(((bh, Bh) => {
            var xh;
            const Vh = null !== (xh = hh.get(Bh)) && void 0 !== xh ? xh : [];
            bh.forEach((hh => {
              Vh.includes(hh) || Vh.push(hh)
            })), hh.set(Bh, Vh)
          }))
        }
        _setupEventBasedItems(hh, bh) {
          var Bh, xh;
          const Vh = hh.filter((hh => {
              var bh, Bh;
              return (null === (bh = hh.conditions) || void 0 === bh ? void 0 : bh.events) && (null === (Bh = hh.conditions) || void 0 === Bh || null === (Bh = Bh.events) || void 0 === Bh || null === (Bh = Bh.values) || void 0 === Bh ? void 0 : Bh.length) > 0
            })),
            kh = hh.filter((hh => {
              var bh, Bh;
              return (null === (bh = hh.conditions) || void 0 === bh ? void 0 : bh.cancelEvents) && (null === (Bh = hh.conditions) || void 0 === Bh || null === (Bh = Bh.cancelEvents) || void 0 === Bh || null === (Bh = Bh.values) || void 0 === Bh ? void 0 : Bh.length) > 0
            })),
            Oh = this._buildEventToItemMap(hh, XR),
            vh = this._buildEventToItemMap(hh, KR);
          bh ? (this._eventToItems = Oh, this._cancelEventToItems = vh) : (this._mergeItemMaps(this._eventToItems, Oh), this._mergeItemMaps(this._cancelEventToItems, vh)), (0 !== Vh.length || 0 !== kh.length || hh.some((hh => {
            var bh;
            return null === (bh = hh.conditions) || void 0 === bh || null === (bh = bh.actions) || void 0 === bh || null === (bh = bh.values) || void 0 === bh ? void 0 : bh.length
          }))) && (null !== (Bh = this._captureHookUnsubscribe) && void 0 !== Bh || (this._captureHookUnsubscribe = null === (xh = this._instance) || void 0 === xh ? void 0 : xh._addCaptureHook(((hh, bh) => {
            this.onEvent(hh, bh)
          }))))
        }
        onEvent(hh, bh) {
          var Bh, xh;
          const Vh = this._getLogger(),
            kh = (null == bh || null === (Bh = bh.properties) || void 0 === Bh ? void 0 : Bh.$survey_id) || (null == bh || null === (xh = bh.properties) || void 0 === xh ? void 0 : xh.$product_tour_id);
          if (kh && this.getActivatedIds().includes(kh)) {
            const Bh = this._activationOutcome(hh, kh, bh);
            if ("consume" === Bh) return Vh.info("event consumed activated item, removing it", {
              event: hh,
              itemId: kh
            }), void this._deactivateItems([kh]);
            if ("persist" === Bh) return Vh.info("shown item promoted to persisted activation", {
              event: hh,
              itemId: kh
            }), this._persistActivation(kh), void this._clearActivationTimestamps([kh])
          }
          if (this._cancelEventToItems.has(hh)) {
            const Bh = this._getMatchingItems(hh, bh, KR);
            Bh.length > 0 && (Vh.info("cancel event matched, cancelling items", {
              event: hh,
              itemsToCancel: Bh.map((hh => hh.id))
            }), this._deactivateItems(Bh.map((hh => hh.id))), Bh.forEach((hh => this._cancelPendingItem(hh.id))))
          }
          if (!this._eventToItems.has(hh)) return;
          Vh.info("event name matched", {
            event: hh,
            eventPayload: bh,
            items: this._eventToItems.get(hh)
          });
          const Oh = this._getMatchingItems(hh, bh, XR);
          this._activateItems(Oh.map((hh => hh.id)))
        }
        onAction(hh) {
          this._actionToItems.has(hh) && this._activateItems(this._actionToItems.get(hh) || [])
        }
        _activateItems(hh) {
          var bh, Bh;
          if (0 === hh.length) return;
          const xh = !!(null === (bh = this._instance) || void 0 === bh || null === (Bh = bh.get_session_id) || void 0 === Bh ? void 0 : Bh.call(bh)),
            Vh = [];
          for (const kh of hh) xh && this._shouldPersistArmedActivation(kh) ? this._persistActivation(kh) && this._recordActivationTimestamp(kh) : Vh.push(kh);
          Vh.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Vh])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(hh) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((bh => bh !== hh));
          const bh = this._getPersistedActivatedIds();
          return !bh.includes(hh) && (this._setActivatedItems([...bh, hh]), this._stampActivationSession(), !0)
        }
        _deactivateItems(hh) {
          const bh = new Set(hh);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((hh => !bh.has(hh)));
          const Bh = this._getRawPersistedActivatedIds(),
            xh = Bh.filter((hh => !bh.has(hh)));
          xh.length !== Bh.length && (this._setActivatedItems(xh), 0 === xh.length && this._clearActivationSession()), this._clearActivationTimestamps(hh), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var hh;
            null === (hh = this._onActivationChanged) || void 0 === hh || hh.call(this)
          } catch (hh) {
            this._getLogger().error("Error while handling activated items change", hh)
          }
        }
        _getRawActivationTimestamps() {
          var hh;
          const bh = this._getActivationTimestampsKey();
          if (!bh) return {};
          const Bh = null === (hh = this._instance) || void 0 === hh || null === (hh = hh.persistence) || void 0 === hh ? void 0 : hh.props[bh];
          return Bh && "object" == typeof Bh ? Bh : {}
        }
        _recordActivationTimestamp(hh) {
          if (!this._getActivationTimestampsKey()) return;
          const bh = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(KV(KV({}, bh), {}, {
            [hh]: Date.now()
          }))
        }
        _clearActivationTimestamps(hh) {
          if (!this._getActivationTimestampsKey()) return;
          const bh = this._getRawActivationTimestamps(),
            Bh = {};
          let xh = !1;
          for (const [Vh, kh] of Object.entries(bh)) hh.includes(Vh) ? xh = !0 : Bh[Vh] = kh;
          xh && (CB(Bh) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Bh))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(hh) {
          if (!this._getPersistedActivatedIds().includes(hh)) return;
          const bh = this._getRawActivationTimestamps()[hh];
          return dB(bh) ? bh : void 0
        }
        _getRawPersistedActivatedIds() {
          var hh;
          const bh = this._getActivatedKey();
          return (null === (hh = this._instance) || void 0 === hh || null === (hh = hh.persistence) || void 0 === hh ? void 0 : hh.props[bh]) || []
        }
        _getPersistedActivatedIds() {
          var hh, bh, Bh;
          const xh = this._getRawPersistedActivatedIds();
          if (0 === xh.length) return [];
          const Vh = null === (hh = this._instance) || void 0 === hh || null === (hh = hh.persistence) || void 0 === hh ? void 0 : hh.props[this._getActivatedSessionKey()],
            kh = null === (bh = this._instance) || void 0 === bh || null === (Bh = bh.get_session_id) || void 0 === Bh ? void 0 : Bh.call(bh);
          return kh && Vh === kh ? xh : []
        }
        _stampActivationSession() {
          var hh, bh;
          const Bh = null === (hh = this._instance) || void 0 === hh || null === (bh = hh.get_session_id) || void 0 === bh ? void 0 : bh.call(hh);
          Bh && this._setActivatedSession(Bh)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(hh) {
          var bh;
          const Bh = null === (bh = this._instance) || void 0 === bh || null === (bh = bh.persistence) || void 0 === bh ? void 0 : bh.props[this._getActivatedSessionKey()];
          if (Bh && Bh !== hh) {
            const hh = this._getRawPersistedActivatedIds(),
              bh = this._getRawActivationTimestamps();
            hh.length > 0 && (this._setActivatedItems([]), hh.filter((hh => dB(bh[hh]))).forEach((hh => this._cancelPendingItem(hh)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), hh.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((hh => !this._isItemPermanentlyIneligible(hh)))
        }
        dispose() {
          var hh, bh, Bh;
          null === (hh = this._sessionIdUnsubscribe) || void 0 === hh || hh.call(this), this._sessionIdUnsubscribe = void 0, null === (bh = this._captureHookUnsubscribe) || void 0 === bh || bh.call(this), this._captureHookUnsubscribe = void 0, null === (Bh = this._actionMatcher) || void 0 === Bh || Bh.dispose(), this._actionMatcher = void 0
        }
        reset() {
          this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
        }
        getEventToItemsMap() {
          return this._eventToItems
        }
        _getActionMatcher() {
          return this._actionMatcher
        }
      },
      aW = class extends SW {
        constructor(hh, bh) {
          super(hh, bh)
        }
        _getActivatedKey() {
          return Zb
        }
        _getActivatedSessionKey() {
          return Rb
        }
        _getActivationTimestampsKey() {
          return nb
        }
        _writeActivationTimestamps(hh) {
          var bh;
          null === (bh = this._instance) || void 0 === bh || null === (bh = bh.persistence) || void 0 === bh || bh.register({
            $surveys_activated_timestamps: hh
          })
        }
        _clearActivationTimestampsStore() {
          var hh;
          null === (hh = this._instance) || void 0 === hh || null === (hh = hh.persistence) || void 0 === hh || hh.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(hh) {
          var bh;
          let Bh;
          this._getItems((bh => {
            Bh = bh.find((bh => bh.id === hh))
          }));
          const xh = null == Bh || null === (bh = Bh.appearance) || void 0 === bh ? void 0 : bh.surveyPopupDelaySeconds;
          return dB(xh) && xh > 0
        }
        _getShownEventName() {
          return CR
        }
        _getItems(hh) {
          var bh;
          null === (bh = this._instance) || void 0 === bh || bh.getSurveys(hh)
        }
        _cancelPendingItem(hh) {
          var bh;
          null === (bh = this._instance) || void 0 === bh || bh.cancelPendingSurvey(hh)
        }
        _getLogger() {
          return To
        }
        _setActivatedItems(hh) {
          var bh;
          null === (bh = this._instance) || void 0 === bh || null === (bh = bh.persistence) || void 0 === bh || bh.register({
            $surveys_activated: hh
          })
        }
        _setActivatedSession(hh) {
          var bh;
          null === (bh = this._instance) || void 0 === bh || null === (bh = bh.persistence) || void 0 === bh || bh.register({
            $surveys_activated_session: hh
          })
        }
        _clearActivatedSession() {
          var hh;
          null === (hh = this._instance) || void 0 === hh || null === (hh = hh.persistence) || void 0 === hh || hh.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(hh, bh, Bh) {
          var xh;
          if (hh === YR && !1 === (null == Bh || null === (xh = Bh.properties) || void 0 === xh ? void 0 : xh.$survey_completed)) return "ignore";
          let Vh;
          return this._getItems((hh => {
            Vh = hh.find((hh => hh.id === bh))
          })), !Vh || function(hh) {
            var bh;
            return Bo(hh) && !!(null === (bh = hh.conditions) || void 0 === bh || null === (bh = bh.events) || void 0 === bh ? void 0 : bh.repeatedActivation) || "always" === hh.schedule
          }(Vh) ? hh === CR ? "consume" : "ignore" : hh === CR ? "persist" : hh === iR || hh === YR ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      NW = class {
        constructor(hh) {
          this._instance = hh
        }
        initialize() {}
        get(hh) {
          if ("string" == typeof hh) return this._instance.get_property(hh);
          const bh = {};
          for (const Bh of hh) {
            const hh = this._instance.get_property(Bh);
            iB(hh) || (bh[Bh] = hh)
          }
          return bh
        }
        set(hh, bh) {
          this._instance.register("string" == typeof hh ? {
            [hh]: bh
          } : hh)
        }
        remove(hh) {
          "string" != typeof hh ? hh.forEach((hh => this._instance.unregister(hh))) : this._instance.unregister(hh)
        }
      },
      gW = class {
        constructor(hh) {
          this._instance = hh
        }
        get() {
          const hh = this._instance.config;
          return {
            disableSurveys: hh.disable_surveys,
            cookielessMode: !!hh.cookieless_mode,
            advancedEnableSurveys: hh.advanced_enable_surveys,
            requestTimeoutMs: hh.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const hh = null == vB ? void 0 : vB.__PosthogExtensions__;
          if (!hh) return;
          const {
            generateSurveys: bh,
            loadExternalDependency: Bh
          } = hh;
          return {
            generateSurveys: bh ? hh => bh(this._instance, hh) : void 0,
            loadExternalDependency: Bh ? hh => Bh(this._instance, "surveys", hh) : void 0
          }
        }
        createEventReceiver(hh) {
          return new aW(this._instance, hh)
        }
        onMatchingConditionsChanged(hh) {
          const bh = this._instance._addCaptureHook((bh => {
              "$pageview" !== bh && bh !== CR && bh !== iR && bh !== YR || hh()
            })),
            Bh = () => hh();
          UO(Ab, "PHSurveyShown", Bh);
          let xh = !1;
          const Vh = this._instance.onFeatureFlags((() => {
            xh && hh()
          }));
          return xh = !0, () => {
            xh = !1, bh(), Vh(), null == Ab || Ab.removeEventListener("PHSurveyShown", Bh)
          }
        }
      };
    const FW = (null == Ab ? void 0 : Ab.location) ? DZ(Ab.location.hash, "__posthog") || DZ(location.hash, "state") : null,
      sW = "_postHogToolbarParams",
      qW = qO("[Toolbar]"),
      zW = qO("[FeatureFlags]"),
      cW = qO("[FeatureFlags]", {
        debugEnabled: !0
      }),
      DW = "\" failed. Feature flags didn't load in time.",
      jW = [502, 504],
      eW = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      GW = "connection_error",
      yW = hh => {
        const bh = {};
        for (let Bh = 0; hh.length > Bh; Bh++) bh[hh[Bh]] = !0;
        return bh
      },
      PW = hh => {
        const bh = {};
        for (const [Bh, xh] of jO(hh || {})) xh && (bh[Bh] = xh);
        return bh
      };
    var rW = class {
      constructor(hh) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = zW, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const hh = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, hh && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var hh, bh;
          const Bh = this._refreshIntervalMs,
            xh = null !== (hh = this._dueRefreshIntervalMs) && void 0 !== hh ? hh : Bh;
          iB(Bh) || iB(xh) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (bh = this._lastRefreshAt) && void 0 !== bh ? bh : 0) < xh || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Bh : Math.min(2 * xh, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var hh;
          "visible" === (null === (hh = this._document) || void 0 === hh ? void 0 : hh.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = hh
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(hh) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (hh) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = hh, this._logger = hh.logger.createLogger("[FeatureFlags]"), QW(hh.kv.initialize(), (() => {
          this._initializingClient === hh && (this._initializingClient = void 0, this._client = hh, this._finishSetup(hh))
        }))
      }
      _finishSetup(hh) {
        var bh;
        if (this._client === hh) return this._window && UO(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = hh.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (bh = this._crossTabPersistence) || void 0 === bh ? void 0 : bh.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var hh;
        const bh = this._config.refreshIntervalMs,
          Bh = !this._config.remoteRequestsDisabled && this._document && !iB(bh) && bh > 0 ? bh : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Bh), Bh !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), iB(Bh) || (this._refreshIntervalMs = Bh, this._dueRefreshIntervalMs = Bh, this._scheduleNextRefresh(), (null === (hh = this._document) || void 0 === hh ? void 0 : hh.addEventListener) && (UO(this._document, lh, this._onVisibilityChange), zO(eW, (hh => {
          UO(this._document, hh, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        iB(this._refreshIntervalMs) || (iB(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var hh, bh;
        iB(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (hh = this._document) || void 0 === hh || null === (bh = hh.removeEventListener) || void 0 === bh || bh.call(hh, "visibilitychange", this._onVisibilityChange), zO(eW, (hh => {
          var bh, Bh;
          null === (bh = this._document) || void 0 === bh || null === (Bh = bh.removeEventListener) || void 0 === Bh || Bh.call(bh, hh, this._onUserInteraction, {
            capture: !0
          })
        }))), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0
      }
      destroy() {
        this._dispose()
      }
      dispose() {
        this._dispose()
      }
      _dispose() {
        var hh, bh, Bh;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Zh"), this._settleReloads(this._activeReloads, "Zh"), this._client && (this._clearDebouncer(), null === (hh = this._dynamicProperties) || void 0 === hh || hh.dispose(), this._dynamicProperties = void 0, null === (bh = this._crossTabPersistenceUnsubscribe) || void 0 === bh || bh.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Bh = this._window) || void 0 === Bh || Bh.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(hh) {
        var bh;
        return this._bootstrapState && hh in this._bootstrapState ? this._bootstrapState[hh] : null === (bh = this._client) || void 0 === bh ? void 0 : bh.kv.get(hh)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var hh;
        return !iB(null === (hh = this._client) || void 0 === hh ? void 0 : hh.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(hh) {
        this._persist((() => {
          var bh;
          return null === (bh = this._client) || void 0 === bh ? void 0 : bh.kv.set(hh)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(hh, bh, Bh) {
        if (!this._crossTabPersistence || !hh.$enabled_feature_flags) return;
        const xh = this._prop("$enabled_feature_flags") || {},
          Vh = hh.$enabled_feature_flags || {},
          kh = bh.flags || bh.featureFlags,
          Oh = bh.flags ? Object.entries(bh.flags).filter((hh => {
            let [, bh] = hh;
            return !(null == bh ? void 0 : bh.failed)
          })).map((hh => {
            let [bh] = hh;
            return bh
          })) : [],
          Rh = !!bh.errorsWhileComputingFlags && !!bh.flags,
          Hh = Rh ? Oh : Bh && !mB(kh) ? Object.keys(kh || {}) : Array.from(new Set([...Object.keys(xh), ...Object.keys(Vh)])),
          th = this._prop("$feature_flag_payloads") || {},
          fh = hh.$feature_flag_payloads || {},
          Xh = Rh || Bh ? Hh : Array.from(new Set([...Object.keys(th), ...Object.keys(fh)])),
          mh = !Rh && !Bh,
          wh = !!mh || Hh,
          lh = !!mh || Xh,
          Ch = {
            [vh]: wh,
            [Th]: wh,
            [Kh]: lh
          };
        hh.$feature_flag_details && (Ch[Zh] = wh);
        for (const vh of [oh, nh, Wh]) iB(hh[vh]) || (Ch[vh] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Ch)
      }
      _remove(hh) {
        this._persist((() => {
          var bh;
          return null === (bh = this._client) || void 0 === bh ? void 0 : bh.kv.remove(hh)
        }))
      }
      _persist(hh) {
        try {
          hh()
        } catch (hh) {
          this._logger.error("Failed to update feature flag persistence", hh)
        }
      }
      _rebuildEventProperties() {
        const hh = {};
        for (const xh of [vh, Kh, oh, mh]) {
          const bh = this._prop(xh);
          iB(bh) || (hh[xh] = bh)
        }
        this._baseEventProperties = hh;
        const bh = KV({}, hh),
          Bh = this._prop(Th);
        if (Bh)
          for (const [xh, Vh] of Object.entries(Bh)) bh[`$feature/${xh}`] = Vh;
        this._eventPropertiesWithFlagValues = bh
      }
      _isCacheStale() {
        const hh = this._config.cacheTtlMs;
        if (!hh || 0 >= hh) return !1;
        const bh = this._prop(nh);
        return "number" != typeof bh || Date.now() - bh > hh
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const hh = this._config.evaluationContexts;
        return (null == hh ? void 0 : hh.length) ? hh.filter((hh => {
          const bh = hh && "string" == typeof hh && hh.trim().length > 0;
          return bh || this._logger.error("Invalid evaluation context found:", hh, "Expected non-empty string"), bh
        })) : []
      }
      _getValidFlagKeys() {
        const hh = this._config.flagKeys;
        if (!iB(hh)) return hh.filter((hh => {
          const bh = hh && "string" == typeof hh && hh.trim().length > 0;
          return bh || this._logger.error("Invalid flag key found:", hh, "Expected non-empty string"), bh
        }))
      }
      initialize() {
        var hh, bh;
        const Bh = this._config,
          xh = null !== (hh = null === (bh = Bh.bootstrap) || void 0 === bh ? void 0 : bh.featureFlags) && void 0 !== hh ? hh : {};
        if (Object.keys(xh).length) {
          var Vh, kh;
          const hh = null !== (Vh = null === (kh = Bh.bootstrap) || void 0 === kh ? void 0 : kh.featureFlagPayloads) && void 0 !== Vh ? Vh : {},
            bh = Object.keys(xh).filter((hh => !iB(xh[hh]))).reduce(((hh, bh) => (hh[bh] = xh[bh], hh)), {}),
            Oh = Object.keys(hh).filter((hh => bh[hh])).reduce(((bh, Bh) => (bh[Bh] = hh[Bh], bh)), {});
          return this._receivedFeatureFlags({
            featureFlags: bh,
            featureFlagPayloads: Oh
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(hh, bh, Bh) {
        var xh, Vh;
        const kh = (null == Bh ? void 0 : Bh.merge) && null !== (xh = this._prop("$enabled_feature_flags")) && void 0 !== xh ? xh : {},
          Oh = (null == Bh ? void 0 : Bh.merge) && null !== (Vh = this._prop("$feature_flag_payloads")) && void 0 !== Vh ? Vh : {},
          vh = KV(KV({}, kh), hh),
          Zh = KV(KV({}, Oh), bh),
          Rh = {};
        for (const [nh, oh] of Object.entries(vh)) Rh[nh] = {
          key: nh,
          enabled: Hk(oh),
          variant: tk(oh),
          reason: void 0,
          metadata: iB(null == Zh ? void 0 : Zh[nh]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Zh[nh]
          }
        };
        this._receivedFeatureFlags({
          flags: Rh
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const hh = this._prop(Zh),
          bh = this._prop(mh),
          Bh = this._prop(wh);
        if (!Bh && !bh) return hh || {};
        const xh = DO({}, hh || {}),
          Vh = [...new Set([...Object.keys(Bh || {}), ...Object.keys(bh || {})])];
        for (const vh of Vh) {
          var kh, Oh;
          const hh = xh[vh],
            Vh = null == bh ? void 0 : bh[vh],
            Zh = iB(Vh) ? null !== (kh = null == hh ? void 0 : hh.enabled) && void 0 !== kh && kh : !!Vh,
            Rh = iB(Vh) ? null == hh ? void 0 : hh.variant : "string" == typeof Vh ? Vh : void 0,
            nh = null == Bh ? void 0 : Bh[vh],
            oh = KV(KV({}, hh), {}, {
              enabled: Zh,
              variant: Zh ? null != Rh ? Rh : null == hh ? void 0 : hh.variant : void 0
            });
          Zh !== (null == hh ? void 0 : hh.enabled) && (oh.original_enabled = null == hh ? void 0 : hh.enabled), Rh !== (null == hh ? void 0 : hh.variant) && (oh.original_variant = null == hh ? void 0 : hh.variant), nh && (oh.metadata = KV(KV({}, null == hh ? void 0 : hh.metadata), {}, {
            payload: nh,
            original_payload: null == hh || null === (Oh = hh.metadata) || void 0 === Oh ? void 0 : Oh.payload
          })), xh[vh] = oh
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: hh,
          overriddenPayloads: Bh,
          finalDetails: xh
        }), this._override_warning = !0), xh
      }
      getAllFeatureFlags() {
        const hh = this.getFlagVariants(),
          bh = this.getFlagPayloads();
        return Object.keys(hh).map((Bh => {
          const xh = hh[Bh];
          return {
            key: Bh,
            enabled: Hk(xh),
            variant: tk(xh),
            payload: Tk(bh[Bh])
          }
        }))
      }
      getFlagVariants() {
        const hh = this._prop(Th),
          bh = this._prop(mh);
        if (!bh) return hh || {};
        const Bh = DO({}, hh || {}),
          xh = Object.keys(bh);
        for (let Vh = 0; xh.length > Vh; Vh++) Bh[xh[Vh]] = bh[xh[Vh]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: hh,
          overriddenFlags: bh,
          finalFlags: Bh
        }), this._override_warning = !0), Bh
      }
      getFlagPayloads() {
        const hh = this._prop(Kh),
          bh = this._prop(wh);
        if (!bh) return hh || {};
        const Bh = DO({}, hh || {}),
          xh = Object.keys(bh);
        for (let Vh = 0; xh.length > Vh; Vh++) Bh[xh[Vh]] = bh[xh[Vh]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: hh,
          overriddenPayloads: bh,
          finalPayloads: Bh
        }), this._override_warning = !0), Bh
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((hh => {
          try {
            hh()
          } catch (hh) {
            this._logger.error("Error while running feature flags reloading callback", hh)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((hh => {
          this._pendingReloads.add(hh), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(hh, bh) {
        hh.forEach((hh => hh({
          status: bh
        }))), hh.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(hh) {
        return this._reloadingHandlers.push(hh), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((bh => bh !== hh))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(hh) {
        this.$anon_distinct_id = hh
      }
      setReloadingPaused(hh) {
        this._reloadingDisabled = hh
      }
      resetFlagCallReported() {
        this._remove(fh)
      }
      _callFlagsEndpoint(hh) {
        var bh;
        this._clearDebouncer();
        const Bh = this._client;
        if (!Bh || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const xh = {
          token: Bh.projectToken,
          distinct_id: Bh.distinctId,
          groups: Bh.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: KV(KV(KV({}, Bh.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Bh.library.name,
            $lib_version: Bh.library.version
          }),
          group_properties: this._prop(Hh),
          timezone: aZ()
        };
        iB(Bh.deviceId) || (xh.$device_id = Bh.deviceId), ((null == hh ? void 0 : hh.disableFlags) || this._config.featureFlagsDisabled) && (xh.disable_flags = !0);
        const Vh = this._getValidEvaluationEnvironments();
        Vh.length && (xh.evaluation_contexts = Vh);
        const kh = this._getValidFlagKeys();
        iB(kh) || (xh.flag_keys = kh);
        const Oh = this._config.onlyEvaluateSurveyFeatureFlags,
          vh = "/flags/?v=2" + (Oh ? "&only_evaluate_survey_feature_flags=true" : ""),
          Zh = this._requestGeneration,
          nh = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = nh, this._requestInFlight = !0;
        const oh = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Wh = hh => {
            var bh, Bh;
            const Vh = null !== (bh = hh.json) && void 0 !== bh ? bh : {},
              kh = 200 !== hh.statusCode;
            if (this._requestInFlight = !1, Zh !== this._requestGeneration) return void oh();
            if (this._trackStatusZeroReachability(hh.statusCode), kh || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), xh.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(nh, "skipped");
            this._flagsLoadedFromRemote = !kh;
            const vh = [];
            hh.error ? vh.push(hh.error instanceof Error && "AbortError" === hh.error.name ? "timeout" : hh.error instanceof Error ? GW : "unknown_error") : 200 !== hh.statusCode && vh.push(`api_error_${hh.statusCode}`), Vh.errorsWhileComputingFlags && vh.push("errors_while_computing_flags");
            const Wh = !!(null === (Bh = Vh.quotaLimited) || void 0 === Bh ? void 0 : Bh.includes("feature_flags"));
            Wh && vh.push("quota_limited"), this._set({
              [Rh]: vh
            }), Wh ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : xh.disable_flags || this._receivedFeatureFlags(Vh, kh, {
              partialResponse: Oh
            }), this._settleReloads(nh, xh.disable_flags ? "skipped" : vh.length || !Vh.flags && !Vh.featureFlags ? "error" : "loaded"), oh()
          },
          Th = hh => {
            this._requestInFlight = !1, Zh === this._requestGeneration ? (this._set({
              [Rh]: [GW]
            }), this._logger.error("Feature flag request failed", hh), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(nh, "error"), oh()) : oh()
          };
        let th = null !== (bh = this._config.requestMaxRetries) && void 0 !== bh ? bh : 1;
        const fh = () => th > 0 && Zh === this._requestGeneration,
          Xh = () => {
            if (Zh !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(nh, "skipped"), void oh();
            try {
              Bh.sendRequest(vh, {
                target: "flags",
                method: "POST",
                body: xh,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((hh => {
                if ((hh => jW.includes(hh.statusCode) || (hh => 0 === hh.statusCode && hh.error instanceof Error && "AbortError" === hh.error.name)(hh))(hh) && fh()) return th--, void setTimeout(Xh, 500);
                Wh(hh)
              })).catch(Th)
            } catch (hh) {
              Th(hh)
            }
          };
        Xh()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return gZ(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(hh) {
        this._consecutiveStatusZeroFailures = FZ(hh, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Bh;
        if (bh.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + hh + DW);
        if (this._checkAndTriggerStaleRefresh()) return;
        const xh = this.getFeatureFlagResult(hh, bh);
        return null !== (Bh = null == xh ? void 0 : xh.variant) && void 0 !== Bh ? Bh : null == xh ? void 0 : xh.enabled
      }
      getFeatureFlagDetails(hh) {
        return this.getFlagsWithDetails()[hh]
      }
      getFeatureFlagPayload(hh) {
        const bh = this.getFeatureFlagResult(hh, {
          send_event: !1
        });
        return null == bh ? void 0 : bh.payload
      }
      getFeatureFlagResult(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (bh.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + hh + DW);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Bh = this.getFlagVariants(),
          xh = hh in Bh,
          Vh = Bh[hh],
          kh = this.getFlagPayloads()[hh],
          Oh = String(Vh),
          vh = this._prop("$feature_flag_request_id") || void 0,
          Zh = this._prop("$feature_flag_evaluated_at") || void 0;
        let Rh, nh = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var oh;
          const hh = null === (oh = this._client) || void 0 === oh || null === (oh = oh.session) || void 0 === oh ? void 0 : oh.sessionId,
            bh = this._prop(Xh);
          hh && hh !== bh && (nh = {}, Rh = hh)
        }
        if (!bh.send_event && "send_event" in bh) Rh && this._set({
          [fh]: nh,
          [Xh]: Rh
        });
        else if (hh in nh && nh[hh].includes(Oh)) Rh && this._set({
          [fh]: nh,
          [Xh]: Rh
        });
        else {
          var Wh, Th, Hh, th, Kh, mh, wh, lh, Ch, ih, Yh, Qh, Lh;
          mB(nh[hh]) ? nh[hh].push(Oh) : nh[hh] = [Oh], this._set(KV({
            [fh]: nh
          }, Rh ? {
            [Xh]: Rh
          } : {}));
          const bh = this.getFeatureFlagDetails(hh),
            Bh = [...null !== (Wh = this._prop("$feature_flag_errors")) && void 0 !== Wh ? Wh : []];
          iB(Vh) && Bh.push("flag_missing");
          const xh = {
            $feature_flag: hh,
            $feature_flag_response: Vh,
            $feature_flag_payload: null != kh ? kh : null,
            $feature_flag_request_id: vh,
            $feature_flag_evaluated_at: Zh,
            $feature_flag_bootstrapped_response: null !== (Th = null === (Hh = this._config.bootstrap) || void 0 === Hh || null === (Hh = Hh.featureFlags) || void 0 === Hh ? void 0 : Hh[hh]) && void 0 !== Th ? Th : null,
            $feature_flag_bootstrapped_payload: null !== (th = null === (Kh = this._config.bootstrap) || void 0 === Kh || null === (Kh = Kh.featureFlagPayloads) || void 0 === Kh ? void 0 : Kh[hh]) && void 0 !== th ? th : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          iB(null == bh || null === (mh = bh.metadata) || void 0 === mh ? void 0 : mh.has_experiment) || (xh.$feature_flag_has_experiment = bh.metadata.has_experiment), iB(null == bh || null === (wh = bh.metadata) || void 0 === wh ? void 0 : wh.version) || (xh.$feature_flag_version = bh.metadata.version);
          const oh = null !== (lh = null == bh || null === (Ch = bh.reason) || void 0 === Ch ? void 0 : Ch.description) && void 0 !== lh ? lh : null == bh || null === (ih = bh.reason) || void 0 === ih ? void 0 : ih.code;
          oh && (xh.$feature_flag_reason = oh), (null == bh || null === (Yh = bh.metadata) || void 0 === Yh ? void 0 : Yh.id) && (xh.$feature_flag_id = bh.metadata.id), iB(null == bh ? void 0 : bh.original_variant) && iB(null == bh ? void 0 : bh.original_enabled) || (xh.$feature_flag_original_response = iB(bh.original_variant) ? bh.original_enabled : bh.original_variant), (null == bh || null === (Qh = bh.metadata) || void 0 === Qh ? void 0 : Qh.original_payload) && (xh.$feature_flag_original_payload = null == bh || null === (Lh = bh.metadata) || void 0 === Lh ? void 0 : Lh.original_payload), Bh.length && (xh.$feature_flag_error = Bh.join(",")), this._captureFeatureFlagCalled(xh)
        }
        return xh ? {
          key: hh,
          enabled: !!Vh,
          variant: "string" == typeof Vh ? Vh : void 0,
          payload: Tk(kh)
        } : void 0
      }
      _captureFeatureFlagCalled(hh) {
        try {
          var bh;
          null === (bh = this._client) || void 0 === bh || bh.capture("$feature_flag_called", hh)
        } catch (hh) {
          this._logger.error("Failed to capture feature flag call", hh)
        }
      }
      getRemoteConfigPayload(hh, bh) {
        this._getRemoteConfigPayload(hh, bh)
      }
      _getRemoteConfigPayload(hh, bh) {
        var Bh = this;
        return eB((function*() {
          const xh = Bh._client;
          if (!xh) return;
          const Vh = {
              distinct_id: xh.distinctId,
              token: xh.projectToken,
              person_properties: {
                $lib: xh.library.name,
                $lib_version: xh.library.version
              }
            },
            kh = Bh._getValidEvaluationEnvironments();
          kh.length && (Vh.evaluation_contexts = kh);
          const Oh = Bh._getValidFlagKeys();
          let vh;
          iB(Oh) || (Vh.flag_keys = Oh);
          try {
            var Zh;
            const bh = null === (Zh = (yield xh.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Vh,
              compression: Bh._config.compression,
              sentAt: "body",
              timeoutMs: Bh._config.requestTimeoutMs
            })).json) || void 0 === Zh ? void 0 : Zh.featureFlagPayloads;
            vh = (null == bh ? void 0 : bh[hh]) || void 0
          } catch (hh) {
            return void Bh._logger.error("Remote config feature flag request failed", hh)
          }
          try {
            bh(vh)
          } catch (hh) {
            Bh._logger.error("Remote config feature flag callback failed", hh)
          }
        }))()
      }
      isFeatureEnabled(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (bh.fresh && !this._flagsLoadedFromRemote) return bh.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + hh + DW), bh.defaultValue;
        const Bh = this.getFeatureFlag(hh, bh);
        return iB(Bh) ? bh.defaultValue : !!Bh
      }
      addFeatureFlagsHandler(hh) {
        this.featureFlagEventHandlers.push(hh)
      }
      removeFeatureFlagsHandler(hh) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((bh => bh !== hh))
      }
      receivedFeatureFlags(hh, bh, Bh) {
        this._receivedFeatureFlags(hh, bh, Bh)
      }
      _receivedFeatureFlags(hh, bh, Bh) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const xh = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Vh = arguments.length > 4 ? arguments[4] : void 0,
            kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : zW;
          const Oh = ((hh, bh) => {
              const Bh = hh.flags;
              if (Bh) {
                const bh = Object.fromEntries(Object.keys(Bh).map((hh => {
                    var bh;
                    return [hh, null !== (bh = Bh[hh].variant) && void 0 !== bh ? bh : Bh[hh].enabled]
                  }))),
                  xh = Object.fromEntries(Object.keys(Bh).filter((hh => Bh[hh].enabled)).filter((hh => {
                    var bh;
                    return !iB(null === (bh = Bh[hh].metadata) || void 0 === bh ? void 0 : bh.payload)
                  })).map((hh => {
                    var bh;
                    return [hh, null === (bh = Bh[hh].metadata) || void 0 === bh ? void 0 : bh.payload]
                  })));
                return KV(KV({}, hh), {}, {
                  featureFlags: bh,
                  featureFlagPayloads: xh
                })
              }
              return hh.featureFlags && bh.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), hh
            })(hh, kh),
            Rh = Oh.flags,
            Hh = Oh.featureFlags,
            th = Oh.featureFlagPayloads;
          if (!Hh) return;
          const fh = hh.requestId,
            Xh = hh.evaluatedAt;
          if (mB(Hh)) {
            kh.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const hh = {};
            if (Hh)
              for (let bh = 0; Hh.length > bh; bh++) hh[Hh[bh]] = !0;
            return {
              [vh]: Hh,
              [Th]: hh,
              [Wh]: !1
            }
          }
          let mh = Hh,
            wh = th,
            lh = Rh;
          if (null == Vh ? void 0 : Vh.partialResponse) {
            const hh = Object.keys(mh),
              Vh = wh || {};
            mh = KV(KV({}, bh), mh), wh = KV(KV({}, Bh), Vh), hh.forEach((hh => {
              hh in Vh || null == wh || delete wh[hh]
            })), lh = KV(KV({}, xh), lh)
          } else if (hh.errorsWhileComputingFlags)
            if (Rh) {
              const hh = new Set(Object.keys(Rh).filter((hh => {
                var bh;
                return !(null === (bh = Rh[hh]) || void 0 === bh ? void 0 : bh.failed)
              })));
              mh = KV(KV({}, bh), Object.fromEntries(Object.entries(mh).filter((bh => {
                let [Bh] = bh;
                return hh.has(Bh)
              }))));
              const Vh = Object.fromEntries(Object.entries(wh || {}).filter((bh => {
                let [Bh] = bh;
                return hh.has(Bh)
              })));
              wh = KV(KV({}, Bh), Vh), hh.forEach((hh => {
                hh in Vh || null == wh || delete wh[hh]
              })), lh = KV(KV({}, xh), Object.fromEntries(Object.entries(lh || {}).filter((bh => {
                let [Bh] = bh;
                return hh.has(Bh)
              }))))
            } else mh = KV(KV({}, bh), mh), wh = KV(KV({}, Bh), wh), lh = KV(KV({}, xh), lh);
          return KV(KV({
            [vh]: Object.keys(PW(mh)),
            [Th]: mh || {},
            [Kh]: wh || {},
            [Zh]: lh || {},
            [Wh]: !0 === hh.minimalFlagCalledEvents
          }, fh ? {
            [oh]: fh
          } : {}), Xh ? {
            [nh]: Xh
          } : {})
        }(hh, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Bh, this._logger);
        if (xh)
          if (!1 === (null == Bh ? void 0 : Bh.persist)) {
            const hh = !iB(this._client.kv.get(Th));
            this._bootstrapState = xh, hh || this._set(xh)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(xh, hh, !!(null == Bh ? void 0 : Bh.partialResponse)), this._set(xh);
        else bh && this._fallBackToPersistedFlags();
        bh || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(bh)
      }
      override(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: hh,
          suppressWarning: bh
        })
      }
      overrideFeatureFlags(hh) {
        this._overrideFeatureFlags(hh)
      }
      _overrideFeatureFlags(hh) {
        if (this._client) {
          if (!1 === hh) return this._remove([mh, wh]), this._fireFeatureFlagsCallbacks(), void cW.info("All overrides cleared");
          if (mB(hh)) return this._set({
            [mh]: yW(hh)
          }), this._fireFeatureFlagsCallbacks(), void cW.info("Flag overrides set", {
            flags: hh
          });
          if (hh && "object" == typeof hh && ("flags" in hh || "payloads" in hh)) {
            var bh;
            const Bh = hh;
            this._override_warning = Boolean(null !== (bh = Bh.suppressWarning) && void 0 !== bh && bh);
            const xh = {},
              Vh = Bh.flags,
              kh = Bh.payloads;
            return Vh && (xh[mh] = mB(Vh) ? yW(Vh) : Vh), kh && (xh[wh] = kh), Object.keys(xh).length && this._set(xh), !1 === Vh && !1 === kh ? this._remove([mh, wh]) : !1 === Vh ? this._remove(mh) : !1 === kh && this._remove(wh), this._fireFeatureFlagsCallbacks(), !1 === Vh ? cW.info("Flag overrides cleared") : Vh && cW.info("Flag overrides set", {
              flags: Vh
            }), void(!1 === kh ? cW.info("Payload overrides cleared") : kh && cW.info("Payload overrides set", {
              payloads: kh
            }))
          }
          if (hh && "object" == typeof hh) return this._set({
            [mh]: hh
          }), this._fireFeatureFlagsCallbacks(), void cW.info("Flag overrides set", {
            flags: hh
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: hh
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(hh) {
        if (this.addFeatureFlagsHandler(hh), this._hasLoadedFlags) {
          const {
            flags: bh,
            flagVariants: Bh
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            hh(bh, Bh)
          } catch (hh) {
            this._logger.error("Error while running feature flags callback", hh)
          }
        }
        return () => this.removeFeatureFlagsHandler(hh)
      }
      updateEarlyAccessFeatureEnrollment(hh, bh, Bh) {
        var xh;
        const Vh = (this._prop("$early_access_features") || []).find((bh => bh.flagKey === hh)),
          kh = {
            [`$feature_enrollment/${hh}`]: bh
          },
          Oh = {
            $feature_flag: hh,
            $feature_enrollment: bh,
            $set: kh
          };
        Vh && (Oh.$early_access_feature_name = Vh.name), Bh && (Oh.$feature_enrollment_stage = Bh);
        const Zh = KV(KV({}, this.getFlagVariants()), {}, {
          [hh]: bh
        });
        null === (xh = this._crossTabPersistence) || void 0 === xh || xh.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [hh],
          $enabled_feature_flags: [hh],
          $stored_person_properties: Object.keys(kh)
        }), this._set({
          [vh]: Object.keys(PW(Zh)),
          [Th]: Zh,
          [th]: KV(KV({}, this._prop("$stored_person_properties") || {}), kh)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Rh;
          null === (Rh = this._client) || void 0 === Rh || Rh.capture("$feature_enrollment_update", Oh)
        } catch (hh) {
          this._logger.error("Failed to capture early access feature enrollment", hh)
        }
      }
      getEarlyAccessFeatures(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = arguments.length > 2 ? arguments[2] : void 0;
        const xh = this._prop(Oh);
        !xh || bh ? this._getEarlyAccessFeatures(hh, Bh) : hh(xh)
      }
      _getEarlyAccessFeatures(hh, bh) {
        var Bh = this;
        return eB((function*() {
          const xh = Bh._client;
          if (!xh) return;
          const Vh = bh ? `&${bh.map((hh=>`stage=${hh}`)).join("&")}` : "";
          let kh;
          try {
            const hh = yield xh.sendRequest(`/api/early_access_features/?token=${xh.projectToken}${Vh}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!hh.json) return;
            kh = hh.json.earlyAccessFeatures, Bh._set({
              [Oh]: kh
            })
          } catch (hh) {
            return void Bh._logger.error("Early access feature request failed", hh)
          }
          try {
            hh(kh)
          } catch (hh) {
            Bh._logger.error("Early access feature callback failed", hh)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const hh = this.getFlags(),
          bh = this.getFlagVariants();
        return {
          flags: hh.filter((hh => bh[hh])),
          flagVariants: Object.keys(bh).filter((hh => bh[hh])).reduce(((hh, Bh) => (hh[Bh] = bh[Bh], hh)), {})
        }
      }
      _fireFeatureFlagsCallbacks(hh) {
        this._rebuildEventProperties();
        const {
          flags: bh,
          flagVariants: Bh
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((xh => {
          try {
            xh(bh, Bh, {
              errorsLoading: hh
            })
          } catch (hh) {
            this._logger.error("Error while running feature flags callback", hh)
          }
        }))
      }
      setPersonPropertiesForFlags(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(hh, bh)
      }
      _setPersonPropertiesForFlags(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bh = this._prop("$stored_person_properties") || {},
          xh = (null == hh ? void 0 : hh.$set) || ((null == hh ? void 0 : hh.$set_once) ? {} : hh),
          Vh = null == hh ? void 0 : hh.$set_once,
          kh = {};
        if (Vh)
          for (const Oh in Vh)({}).hasOwnProperty.call(Vh, Oh) && (Oh in Bh || (kh[Oh] = Vh[Oh]));
        this._set({
          [th]: KV(KV(KV({}, Bh), kh), xh)
        }), bh && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bh = KV({}, this._prop("$stored_person_properties") || {});
        hh.forEach((hh => {
          delete Bh[hh]
        })), this._set({
          [th]: Bh
        }), bh && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(th), hh && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bh = this._prop("$stored_group_properties") || {},
          xh = KV({}, Bh);
        for (const Vh of Object.keys(hh)) xh[Vh] = KV(KV({}, Bh[Vh]), hh[Vh]);
        this._set({
          [Hh]: xh
        }), bh && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(hh) {
        if (hh) {
          const bh = this._prop("$stored_group_properties") || {};
          this._set({
            [Hh]: KV(KV({}, bh), {}, {
              [hh]: {}
            })
          })
        } else this._remove(Hh)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Zh"), this._settleReloads(this._activeReloads, "Zh"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const UW = qO("[FeatureFlags]");
    var AW = class {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(hh, bh)
      }
      update(hh, bh) {
        this._snapshot = ((hh, bh) => {
          var Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
          return {
            bootstrap: {
              featureFlags: null !== (Bh = null === (xh = hh.bootstrap) || void 0 === xh ? void 0 : xh.featureFlags) && void 0 !== Bh ? Bh : void 0,
              featureFlagPayloads: null !== (Vh = null === (kh = hh.bootstrap) || void 0 === kh ? void 0 : kh.featureFlagPayloads) && void 0 !== Vh ? Vh : void 0
            },
            remoteRequestsDisabled: bh,
            featureFlagsDisabled: !!hh.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!hh.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!hh.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: hh.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Oh = hh.remote_config_refresh_interval_ms) && void 0 !== Oh ? Oh : 3e5,
            idleRefreshBackoff: iB(hh.remote_config_refresh_interval_ms),
            requestTimeoutMs: hh.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (vh = hh.feature_flag_request_max_retries) && void 0 !== vh ? vh : 1),
            compression: hh.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Zh = null !== (Rh = hh.evaluation_contexts) && void 0 !== Rh ? Rh : hh.evaluation_environments) && void 0 !== Zh ? Zh : [],
            flagKeys: mB(hh.flag_keys) ? hh.flag_keys : void 0
          }
        })(hh, bh), !hh.evaluation_environments || hh.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (UW.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), iB(hh.flag_keys) || mB(hh.flag_keys) || UW.error("Invalid flag_keys found:", hh.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const MW = hh => FB(hh) && ("RangeError" === hh.name && 0 === hh.message.indexOf("Maximum call stack size exceeded") || "InternalError" === hh.name && "too much recursion" === hh.message),
      EW = qO("[Error tracking]"),
      uW = "webkit-masked-url:",
      hT = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      bT = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", uW],
      BT = ["__firefox__", "__gCrWeb"],
      xT = "Refusing to render web experiment since the viewer is a likely bot",
      VT = {
        icontains: (hh, bh) => bh.toLowerCase().indexOf(hh.toLowerCase()) > -1,
        not_icontains: (hh, bh) => -1 === bh.toLowerCase().indexOf(hh.toLowerCase()),
        regex: (hh, bh) => xo(bh, hh),
        not_regex: (hh, bh) => !xo(bh, hh),
        exact: (hh, bh) => bh === hh,
        is_not: (hh, bh) => bh !== hh
      },
      kT = qO("[Conversations]"),
      OT = "Conversations not available yet.";

    function vT(hh, bh) {
      var Bh, xh, Vh, kh, Oh, vh, Zh;
      const Rh = null !== (Bh = null == hh ? void 0 : hh.flushIntervalMs) && void 0 !== Bh ? Bh : 3e3,
        nh = null !== (xh = null == hh ? void 0 : hh.maxBufferSize) && void 0 !== xh ? xh : 100,
        oh = (null == bh ? void 0 : bh.consoleCapture) ? void 0 : null !== (Vh = null == hh ? void 0 : hh.maxLogsPerInterval) && void 0 !== Vh ? Vh : 1e3,
        Wh = iB(oh) ? Math.max(nh, 2048) : Math.max(nh, oh),
        Th = KV(KV({}, function() {
          let hh = "",
            bh = "";
          try {
            var Bh;
            const xh = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Vh = null == xh || null === (Bh = xh.navigator) || void 0 === Bh ? void 0 : Bh.userAgent;
            Vh && ([hh, bh] = Ax(Vh))
          } catch (hh) {}
          return function(hh, bh) {
            const Bh = function(hh) {
              if (hh) return {}.hasOwnProperty.call(wO, hh) ? wO[hh] : hh
            }(hh);
            return KV(KV({}, Bh ? {
              "os.name": Bh
            } : {}), bh ? {
              "os.version": bh
            } : {})
          }(hh, bh)
        }()), null == hh ? void 0 : hh.resourceAttributes);
      return {
        serviceName: null !== (kh = null !== (Oh = null == Th ? void 0 : Th["service.name"]) && void 0 !== Oh ? Oh : null == hh ? void 0 : hh.serviceName) && void 0 !== kh ? kh : null == bh ? void 0 : bh.serviceNameDefault,
        serviceVersion: null !== (vh = null == Th ? void 0 : Th["service.version"]) && void 0 !== vh ? vh : null == hh ? void 0 : hh.serviceVersion,
        environment: null !== (Zh = null == Th ? void 0 : Th["deployment.environment"]) && void 0 !== Zh ? Zh : null == hh ? void 0 : hh.environment,
        resourceAttributes: Th,
        beforeSend: null == hh ? void 0 : hh.beforeSend,
        flushIntervalMs: Rh,
        maxBufferSize: nh,
        maxQueueSize: Wh,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Rh,
        maxLogsPerInterval: oh,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const ZT = ["debug", "log", "warn", "error", "info"],
      RT = hh => {
        for (; null == hh ? void 0 : hh.__rrweb_original__;) hh = hh.__rrweb_original__;
        return hh
      },
      nT = "console",
      oT = "__posthogHandledLogsRequestError",
      WT = (hh, bh) => {
        const Bh = hh instanceof Error ? hh : new Error(bh);
        return Bh[oT] = !0, Bh
      },
      TT = hh => !!hh && "object" == typeof hh && !0 === hh[oT];
    var HT = class {
      get _coreLogger() {
        var hh = this;
        return KV(KV({}, this._logger), {}, {
          error: function() {
            for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
            Bh.some(TT) || hh._logger.error(...Bh)
          }
        })
      }
      constructor(hh, bh) {
        var Bh;
        this._configSource = hh, this._getSdkContext = bh, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = qO("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var hh, bh;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (hh = this._core) || void 0 === hh || hh.onReconnect(), null === (bh = this._consoleCore) || void 0 === bh || bh.onReconnect())
        }, this._isLogsEnabled = !!(null === (Bh = hh.get()) || void 0 === Bh ? void 0 : Bh.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (xh) {
            this._window = void 0
          }
          this._window && (UO(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(hh, bh, Bh, xh) {
        this._listenForReconnect();
        const Vh = vT(this._configSource.get(), Bh);
        return [new JO(this._createHost(hh, bh), Vh, this._coreLogger, (() => this._getSdkContext()), (hh => hh()), void 0, xh), Vh]
      }
      _getCore() {
        const hh = this._configSource.get();
        var bh;
        return this._core && this._resolvedFrom === hh || (null === (bh = this._core) || void 0 === bh || bh.reset(), this._resolvedFrom = hh, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (hh => {
          this._queue = hh
        }))), this._core
      }
      _getConsoleCore() {
        const hh = this._configSource.get();
        var bh;
        return this._consoleCore && this._consoleResolvedFrom === hh || (null === (bh = this._consoleCore) || void 0 === bh || bh.reset(), this._consoleResolvedFrom = hh, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (hh => {
          this._consoleQueue = hh
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, nT)), this._consoleCore
      }
      setup(hh) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = hh, this._logger = hh.logger.createLogger("[logs]"), QW(hh.kv.initialize(), (() => {
          this._disposed || this._finishSetup(hh)
        }))
      }
      _finishSetup(hh) {
        var bh;
        this._listenForReconnect(), (null === (bh = this._configSource.get()) || void 0 === bh ? void 0 : bh.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && hh.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Bh = !1;
        const xh = hh.onRemoteConfig((hh => {
          var bh;
          Bh = hh.ok && !0 === (null === (bh = hh.config.logs) || void 0 === bh ? void 0 : bh.captureConsoleLogs), this.onRemoteConfig(hh)
        }));
        this._disposed ? xh.dispose() : (this._remoteConfigSubscription = xh, Bh || this.loadIfEnabled())
      }
      dispose() {
        var hh, bh, Bh, xh, Vh, kh, Oh;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (hh = this._remoteConfigSubscription) || void 0 === hh || hh.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (bh = this._window) || void 0 === bh || bh.removeEventListener("online", this._onReconnect), null === (Bh = this._consoleLogsDispose) || void 0 === Bh || Bh.call(this), this._consoleLogsDispose = void 0, null === (xh = this._core) || void 0 === xh || xh.clearQueue(), null === (Vh = this._consoleCore) || void 0 === Vh || Vh.clearQueue(), null === (kh = this._core) || void 0 === kh || kh.reset(), null === (Oh = this._consoleCore) || void 0 === Oh || Oh.reset())
      }
      onRemoteConfig(hh) {
        var bh, Bh;
        if (this._disposed) return;
        const xh = hh.ok ? null === (bh = hh.config.logs) || void 0 === bh ? void 0 : bh.captureConsoleLogs : void 0;
        pB(xh) ? this._stopRecorderStartedByPersistedHint() : (null === (Bh = this._client) || void 0 === Bh || Bh.kv.set(this._configSource.captureHintKey, !!xh), xh ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var hh, bh, Bh, xh;
        this._stopConsoleRecorder(), null === (hh = this._core) || void 0 === hh || hh.clearQueue(), this._queue = [], null === (bh = this._core) || void 0 === bh || bh.reset(), null === (Bh = this._consoleCore) || void 0 === Bh || Bh.clearQueue(), this._consoleQueue = [], null === (xh = this._consoleCore) || void 0 === xh || xh.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(hh) {
        !this._disposed && this._client && this._getCore().captureLog(hh)
      }
      captureConsoleLog(hh) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(hh)
      }
      captureBufferedConsoleLog(hh, bh, Bh) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(hh, {
          context: bh,
          occurredAtMs: Bh
        })
      }
      _onOptOut() {
        var hh;
        this._stopConsoleRecorder(), null === (hh = this._consoleCore) || void 0 === hh || hh.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var hh, bh = this;
        if (this._isRecordingConsole || !(null === (hh = this._window) || void 0 === hh ? void 0 : hh.console)) return;
        const Bh = vT(this._configSource.get()).maxBufferSize;
        let xh = !0;
        this._consoleRecorderUnpatchers.push((() => {
          xh = !1
        }));
        for (const Vh of ZT) {
          let kh;
          try {
            kh = RT(this._window.console[Vh])
          } catch (hh) {
            continue
          }
          kh && this._consoleRecorderUnpatchers.push(vW(this._window.console, Vh, (hh => {
            const Oh = function() {
              for (var kh = arguments.length, Oh = new Array(kh), vh = 0; vh < kh; vh++) Oh[vh] = arguments[vh];
              try {
                xh && bh._recordConsoleEntry(Vh, Oh, Bh)
              } catch (Vh) {}
              return hh.apply(bh._window.console, Oh)
            };
            return Oh.__rrweb_original__ = kh, Oh
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(hh, bh, Bh) {
        var xh;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== bh.length)
          if (null === (xh = this._client) || void 0 === xh ? void 0 : xh.canCapture) {
            if (Bh > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: hh,
                  args: bh,
                  occurredAtMs: Date.now(),
                  context: this._getSdkContext()
                })
              } finally {
                this._isRecordingConsoleEntry = !1
              }
            }
          } else this._stopConsoleRecorder()
      }
      _stopConsoleRecorder() {
        if (this._consoleBuffer = [], this._isRecordingConsole) {
          this._isRecordingConsole = !1, this._consoleRecorderTimeout && (clearTimeout(this._consoleRecorderTimeout), this._consoleRecorderTimeout = void 0);
          for (const hh of this._consoleRecorderUnpatchers) hh();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const hh = this._consoleBuffer;
        return this._stopConsoleRecorder(), hh
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (hh, bh) => this.captureLog({
            body: hh,
            level: "trace",
            attributes: bh
          }),
          debug: (hh, bh) => this.captureLog({
            body: hh,
            level: "debug",
            attributes: bh
          }),
          info: (hh, bh) => this.captureLog({
            body: hh,
            level: "info",
            attributes: bh
          }),
          warn: (hh, bh) => this.captureLog({
            body: hh,
            level: "warn",
            attributes: bh
          }),
          error: (hh, bh) => this.captureLog({
            body: hh,
            level: "error",
            attributes: bh
          }),
          fatal: (hh, bh) => this.captureLog({
            body: hh,
            level: "fatal",
            attributes: bh
          })
        }), this._capture_logger
      }
      flushLogs(hh) {
        this._client && (hh ? this._flushViaTransport(hh) : (this._core && this._core.flush().catch((hh => this._logFlushError(hh))), this._consoleCore && this._consoleCore.flush().catch((hh => this._logFlushError(hh)))))
      }
      flush() {
        var hh = this;
        return eB((function*() {
          var bh, Bh;
          const xh = null === (bh = hh._core) || void 0 === bh ? void 0 : bh.flush().catch((bh => hh._logFlushError(bh))),
            Vh = null === (Bh = hh._consoleCore) || void 0 === Bh ? void 0 : Bh.flush().catch((bh => hh._logFlushError(bh)));
          yield xh, yield Vh
        }))()
      }
      _logFlushError(hh) {
        TT(hh) || this._logger.error("PostHog logs flush failed:", hh)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const hh = this._getConsoleLoader();
        if (hh) {
          this._isLoading = !0;
          try {
            hh(((hh, bh) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (hh || !bh) this._logger.error("Could not load logs script", hh), this._stopConsoleRecorder();
                else {
                  const hh = this._takeConsoleBuffer();
                  this._consoleLogsDispose = bh.initialize(this._client), this._isLoaded = !0, hh.length > 0 && bh.replay(this._client, hh)
                }
            }))
          } catch (hh) {
            throw this._isLoading = !1, hh
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(hh, bh) {
        const Bh = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Bh.canCapture
          },
          getPersistedProperty: bh => bh === ZB.LogsQueue ? hh() : void 0,
          setPersistedProperty(hh, Bh) {
            hh === ZB.LogsQueue && bh(null != Bh ? Bh : [])
          },
          _sendLogsBatch: hh => this._sendLogsBatch(hh),
          getLibraryId: () => Bh.library.name,
          getLibraryVersion: () => Bh.library.version
        }
      }
      _sendLogsBatch(hh) {
        return new Promise((bh => {
          if (gZ(this._consecutiveStatusZeroFailures, 3)) return void bh({
            kind: "fatal",
            error: WT(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Bh = !1;
          const xh = hh => {
              Bh || (Bh = !0, clearTimeout(Vh), bh(hh))
            },
            Vh = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), xh({
                kind: "retry-later",
                error: WT(void 0, "logs request timed out")
              })
            }), 9e4),
            kh = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: hh,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((hh => {
            var bh;
            const Bh = hh.statusCode;
            this._trackEndpointReachability(Bh, kh), Bh >= 200 && 300 > Bh ? xh({
              kind: "ok"
            }) : 413 === Bh ? xh({
              kind: "too-large"
            }) : 0 !== Bh && 408 !== Bh && 429 !== Bh && 500 > Bh ? xh({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Bh}`)
            }) : 0 === Bh ? (hh.error || this._logger.warn("Logs request failed before receiving an HTTP response"), xh({
              kind: "retry-later",
              error: WT(hh.error, "logs request failed before receiving an HTTP response")
            })) : xh({
              kind: "retry-later",
              error: null !== (bh = hh.error) && void 0 !== bh ? bh : new Error(`logs request failed with status ${Bh}`)
            })
          }), (hh => {
            xh({
              kind: "retry-later",
              error: hh
            })
          }))
        }))
      }
      _trackEndpointReachability(hh, bh) {
        (0 !== hh || bh) && (this._consecutiveStatusZeroFailures = FZ(hh, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(hh) {
        this._queue.length > 0 && this._drainQueueViaTransport(hh, this._queue, this._resolvedConfig, this._client.library.name, (hh => {
          this._queue = hh
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(hh, this._consoleQueue, this._consoleResolvedConfig, nT, (hh => {
          this._consoleQueue = hh
        }))
      }
      _drainQueueViaTransport(hh, bh, Bh, xh, Vh) {
        if (0 === bh.length) return;
        const kh = bh.map((hh => hh.record));
        Vh([]);
        const Oh = LO(kh, QO(Bh, this._client.library.name, this._client.library.version), xh, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Oh,
          compression: "best-available",
          transport: hh,
          timeoutMs: 6e4
        }).catch((hh => this._logFlushError(hh)))
      }
    };
    const tT = qO("[NetworkMetrics]"),
      fT = () => {
        var hh;
        return (null == Ab || null === (hh = Ab.performance) || void 0 === hh ? void 0 : hh.now) ? Ab.performance.now() : Date.now()
      },
      XT = {
        "http:": 80,
        "https:": 443
      },
      KT = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      mT = (hh, bh) => {
        var Bh;
        const xh = String(bh);
        return {
          method: String(hh).toUpperCase(),
          url: (null === (Bh = qZ(xh)) || void 0 === Bh ? void 0 : Bh.href) || xh
        }
      },
      wT = function(hh, bh, Bh, xh, Vh, kh) {
        let Oh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var vh, Zh;
          const Rh = Vh();
          if (!Rh) return;
          const nh = Bh || void 0,
            oh = fT() - xh,
            Wh = qZ(bh.url);
          if (Wh && "http:" !== Wh.protocol && "https:" !== Wh.protocol) return;
          const Th = {
              url: (null == Wh ? void 0 : Wh.href) || bh.url,
              method: bh.method
            },
            Hh = wB(Rh.name) ? Rh.name(Th) : YB(Rh.name) ? Rh.name : "http.client.request.duration";
          if (!Hh) return;
          const th = Oh && !nh ? void 0 : ((hh, bh) => hh ? 400 > hh ? void 0 : String(hh) : (null == bh ? void 0 : bh.name) || "_OTHER")(nh, kh),
            fh = KV(KV(KV(KV(KV({}, (hh => {
              const bh = KT.has(hh) ? hh : "_OTHER";
              return KV({
                "http.request.method": bh
              }, "_OTHER" === bh && hh !== bh ? {
                "http.request.method_original": hh
              } : {})
            })(Th.method)), Wh ? (hh => {
              return {
                "server.address": hh.hostname.startsWith("[") && hh.hostname.endsWith("]") ? hh.hostname.slice(1, -1) : hh.hostname,
                "server.port": Number(hh.port) || XT[hh.protocol],
                "url.scheme": hh.protocol.slice(0, -1),
                "url.template": (bh = hh.pathname, bh.split("/").map((hh => (hh => /^\d+$/.test(hh) || hh.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(hh))(hh) ? ":id" : hh)).join("/"))
              };
              var bh
            })(Wh) : {}), nh ? {
              "http.response.status_code": nh
            } : {}), th ? {
              "error.type": th
            } : {}), null === (vh = Rh.attributes) || void 0 === vh ? void 0 : vh.call(Rh, Th, {
              status: nh,
              durationMs: oh
            }));
          null === (Zh = hh.metrics) || void 0 === Zh || Zh.histogram(Hh, oh, {
            unit: "ms",
            attributes: fh
          })
        } catch (hh) {
          tT.error("Failed to record network metric", hh)
        }
      },
      lT = () => {},
      CT = (hh, bh) => wB(null == Ab ? void 0 : Ab.fetch) ? vW(Ab, "fetch", (Bh => function() {
        for (var xh = arguments.length, Vh = new Array(xh), kh = 0; kh < xh; kh++) Vh[kh] = arguments[kh];
        const Oh = fT(),
          vh = Bh.apply(this, Vh);
        if (!bh()) return vh;
        try {
          var Zh, Rh, nh;
          const [Bh, xh] = Vh, kh = mT(null !== (Zh = null !== (Rh = null == xh ? void 0 : xh.method) && void 0 !== Rh ? Rh : null == Bh ? void 0 : Bh.method) && void 0 !== Zh ? Zh : "GET", null !== (nh = null == Bh ? void 0 : Bh.url) && void 0 !== nh ? nh : Bh);
          return vh.then((Bh => (wT(hh, kh, null == Bh ? void 0 : Bh.status, Oh, bh, void 0, !0), Bh)), (Bh => {
            throw wT(hh, kh, void 0, Oh, bh, Bh), Bh
          }))
        } catch (hh) {
          return tT.error("Failed to observe fetch", hh), vh
        }
      })) : lT,
      iT = (hh, bh) => {
        var Bh;
        const xh = null == Ab || null === (Bh = Ab.XMLHttpRequest) || void 0 === Bh ? void 0 : Bh.prototype;
        if (!xh) return lT;
        const Vh = new WeakMap,
          kh = vW(xh, "open", (hh => function() {
            for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
            try {
              (() => mn.has(this))() || Vh.set(this, mT(Bh[0], Bh[1]))
            } catch (hh) {
              tT.error("Failed to observe XHR open", hh)
            }
            return hh.apply(this, Bh)
          })),
          Oh = vW(xh, "send", (Bh => function() {
            let xh;
            try {
              const Bh = Vh.get(this);
              if (Bh && bh()) {
                const Vh = fT();
                xh = () => {
                  this.removeEventListener("loadend", xh), wT(hh, Bh, this.status, Vh, bh)
                }, UO(this, "loadend", xh)
              }
            } catch (hh) {
              tT.error("Failed to observe XHR send", hh)
            }
            try {
              for (var kh = arguments.length, Oh = new Array(kh), vh = 0; vh < kh; vh++) Oh[vh] = arguments[vh];
              return Bh.apply(this, Oh)
            } catch (hh) {
              throw xh && this.removeEventListener("loadend", xh), hh
            }
          }));
        return () => {
          kh(), Oh()
        }
      },
      YT = new WeakMap,
      QT = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      LT = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function pT(hh) {
      if (hh) return !0 === hh ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== hh.intent,
        model: !1 !== hh.model
      }
    }

    function dT(hh, bh) {
      return {}.hasOwnProperty.call(hh, bh)
    }

    function IT(hh, bh) {
      const Bh = Object.create(hh);
      return bh && Object.defineProperty(Bh, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: bh
      }), Bh
    }

    function JT(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!YB(hh)) return;
      const xh = hh.trim();
      return xh ? (Bh ? function(hh, bh) {
        return function(hh) {
          return hh.length >= 10240 && (dk.test(hh) || function(hh) {
            const bh = Sk.exec(hh);
            if (!bh) return !1;
            let Bh;
            try {
              Bh = decodeURIComponent(hh.slice(bh[0].length))
            } catch (hh) {
              return !1
            }
            return ak.test(Bh.replace(/[\r\n]/g, ""))
          }(hh) || Jk.test(hh) && Ik.test(hh))
        }(hh) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(hh, bh, Bh) {
          const xh = 4 * Bh.maxStringLength;
          if (hh.length > xh) {
            const Vh = bh(hh.slice(0, function(hh, bh) {
              let Bh = bh;
              for (; Bh > 0 && !sk.test(hh[Bh - 1]);) Bh--;
              return Bh
            }(hh, xh)));
            if (Vh.length >= 2 * Bh.maxStringLength) return Vh + Bh.truncationSuffix
          }
          return bh(hh)
        }(hh, (hh => function(hh) {
          return ZO(hh, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(hh) {
          let bh = hh.replace(Gk, " ");
          return bh = bh.replace(yk, pk), bh = bh.replace(Pk, pk), bh = bh.replace(rk, `$1${pk}`), bh = bh.replace(Ak, oO), bh = bh.replace(Uk, pk), bh = bh.replace(Ek, `$1${pk}`), bh = bh.replace(uk, `$1${pk}`), bh
        }(RO(hh)))), bh)
      }(xh, LT) : xh).slice(0, bh) : void 0
    }

    function ST(hh) {
      try {
        return lB(hh) && !0 === hh.isError
      } catch (hh) {
        return !1
      }
    }
    const aT = {
        featureFlags: class extends rW {
          constructor(hh) {
            const bh = new AW(hh.config, hh._shouldDisableFlags());
            super(bh), this.name = Co, this._instance = hh, this._mutableConfigSource = bh
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(hh, bh) {
            this._mutableConfigSource.update(hh, bh), this._onConfigUpdated()
          }
        }
      },
      NT = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var hh;
            return !!(null === (hh = this._lazyLoadedSessionRecording) || void 0 === hh ? void 0 : hh.isStarted)
          }
          get status() {
            var hh, bh;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (hh = null === (bh = this._lazyLoadedSessionRecording) || void 0 === bh ? void 0 : bh.status) && void 0 !== hh ? hh : this._recordingStatus
          }
          constructor(hh) {
            if (this._instance = hh, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = HW, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var hh, bh;
                if (!(null == ub ? void 0 : ub.visibilityState) || "visible" === ub.visibilityState) return !0;
                const Bh = null == Ab || null === (hh = Ab.performance) || void 0 === hh || null === (bh = hh.getEntriesByType) || void 0 === bh ? void 0 : bh.call(hh, "visibility-state");
                return !(null == Bh ? void 0 : Bh.length) || Bh.some((hh => "visible" === hh.name))
              })(), this._onVisibilityChange = () => {
                var hh, bh;
                "visible" === (null == ub ? void 0 : ub.visibilityState) && (this._documentWasEverVisible = !0, null === (hh = this._lazyLoadedSessionRecording) || void 0 === hh || null === (bh = hh.setDocumentWasEverVisible) || void 0 === bh || bh.call(hh, !0))
              }, !this._instance.sessionManager) throw fW.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == ub ? void 0 : ub.addEventListener) && UO(ub, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: hh = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var bh;
            this._sessionRecordingDisposed = !0, null == ub || null === (bh = ub.removeEventListener) || void 0 === bh || bh.call(ub, "visibilitychange", this._onVisibilityChange), hh ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var hh;
            const bh = !!(null === (hh = this._instance.get_property("$session_recording_remote_config")) || void 0 === hh ? void 0 : hh.enabled),
              Bh = !this._config.disable_session_recording,
              xh = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Ab && bh && Bh && !xh
          }
          startIfEnabledOrStop(hh) {
            var bh;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (bh = this._lazyLoadedSessionRecording) || void 0 === bh ? void 0 : bh.isStarted)) return;
            const Bh = !iB(Object.assign) && !iB(Array.from);
            this._isRecordingEnabled && Bh ? (this._lazyLoadAndStart(hh), fW.info("starting")) : (this._recordingStatus = HW, this.stopRecording())
          }
          _lazyLoadAndStart(hh) {
            var bh, Bh;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = tW), (null == vB || null === (bh = vB.__PosthogExtensions__) || void 0 === bh || null === (bh = bh.rrweb) || void 0 === bh ? void 0 : bh.record) && (null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh ? void 0 : Bh.initSessionRecording)) this._onScriptLoaded(hh);
              else {
                var xh, Vh;
                const bh = this._instance.sessionManager;
                null === (xh = vB.__PosthogExtensions__) || void 0 === xh || null === (Vh = xh.loadExternalDependency) || void 0 === Vh || Vh.call(xh, this._instance, this._scriptName, (Bh => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === bh) return Bh ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), fW.error("could not load recorder", Bh)) : void this._onScriptLoaded(hh);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var hh, bh;
            null === (hh = this._persistFlagsOnSessionListener) || void 0 === hh || hh.call(this), this._persistFlagsOnSessionListener = void 0, null === (bh = this._lazyLoadedSessionRecording) || void 0 === bh || bh.stop()
          }
          _discardRecording() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var bh, Bh;
            null === (bh = this._persistFlagsOnSessionListener) || void 0 === bh || bh.call(this), this._persistFlagsOnSessionListener = void 0, null === (Bh = this._lazyLoadedSessionRecording) || void 0 === Bh || Bh.discard({
              discardProducerEvents: hh
            })
          }
          _resetSampling() {
            var hh, bh;
            null === (hh = this._persistence) || void 0 === hh || hh.unregister("$session_is_sampled"), null === (bh = this._persistence) || void 0 === bh || bh.unregister("$replay_sample_rate")
          }
          _validateSampleRate(hh, bh) {
            if (pB(hh)) return null;
            const Bh = dB(hh) ? hh : parseFloat(hh);
            return "number" != typeof(xh = Bh) || !Number.isFinite(xh) || 0 > xh || xh > 1 ? (fW.warn(`${bh} must be between 0 and 1. Ignoring invalid value:`, hh), null) : Bh;
            var xh
          }
          _persistRemoteConfig(hh) {
            if (this._persistence) {
              var bh, Bh;
              const xh = this._persistence,
                Vh = () => {
                  var bh;
                  const Bh = !1 === hh.sessionRecording ? void 0 : hh.sessionRecording,
                    Vh = this._validateSampleRate(null === (bh = this._config.session_recording) || void 0 === bh ? void 0 : bh.sampleRate, "session_recording.sampleRate"),
                    kh = this._validateSampleRate(null == Bh ? void 0 : Bh.sampleRate, "remote config sampleRate"),
                    Oh = null != Vh ? Vh : kh;
                  pB(Oh) && this._resetSampling();
                  const vh = null == Bh ? void 0 : Bh.minimumDurationMilliseconds;
                  xh.register({
                    [Gh]: KV(KV({
                      cache_timestamp: Date.now(),
                      enabled: !!Bh
                    }, Bh), {}, {
                      networkPayloadCapture: KV({
                        capturePerformance: hh.capturePerformance
                      }, null == Bh ? void 0 : Bh.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Bh ? void 0 : Bh.recordCanvas,
                        fps: null == Bh ? void 0 : Bh.canvasFps,
                        quality: null == Bh ? void 0 : Bh.canvasQuality
                      },
                      sampleRate: Oh,
                      minimumDurationMilliseconds: iB(vh) ? null : vh,
                      endpoint: null == Bh ? void 0 : Bh.endpoint,
                      triggerMatchType: null == Bh ? void 0 : Bh.triggerMatchType,
                      masking: null == Bh ? void 0 : Bh.masking,
                      urlTriggers: null == Bh ? void 0 : Bh.urlTriggers,
                      version: null == Bh ? void 0 : Bh.version,
                      triggerGroups: null == Bh ? void 0 : Bh.triggerGroups
                    })
                  })
                };
              Vh(), null === (bh = this._persistFlagsOnSessionListener) || void 0 === bh || bh.call(this), this._persistFlagsOnSessionListener = null === (Bh = this._instance.sessionManager) || void 0 === Bh ? void 0 : Bh.onSessionId(Vh)
            }
          }
          onRemoteConfig(hh) {
            const bh = hh.ok ? hh.config : void 0;
            return bh && "sessionRecording" in bh ? !1 === bh.sessionRecording ? (this._persistRemoteConfig(bh), void this._discardRecording()) : (this._persistRemoteConfig(bh), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Jb]: !0
            }), fW.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Bh;
            (null === (Bh = this._lazyLoadedSessionRecording) || void 0 === Bh ? void 0 : Bh.log) ? this._lazyLoadedSessionRecording.log(hh, bh): fW.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var hh, bh;
            const Bh = null === (hh = this._instance) || void 0 === hh || null === (hh = hh.persistence) || void 0 === hh ? void 0 : hh.get_property(Gh);
            return (null == Bh || null === (bh = Bh.scriptConfig) || void 0 === bh ? void 0 : bh.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const hh = this._instance.get_property(Gh);
            if (!hh) return !1;
            let bh;
            try {
              bh = "object" == typeof hh ? hh : JSON.parse(hh)
            } catch (hh) {
              return fW.warn("persisted remote config for session recording is invalid and will be ignored", hh), !1
            }
            return !pB(bh.cache_timestamp) && 36e5 >= Date.now() - bh.cache_timestamp
          }
          _onScriptLoaded(hh) {
            var bh, Bh, xh;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (bh = vB.__PosthogExtensions__) || void 0 === bh ? void 0 : bh.initSessionRecording)) return fW.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Ib]: !0
              });
              var Vh;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Vh = vB.__PosthogExtensions__) || void 0 === Vh ? void 0 : Vh.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", fW.info("persisted remote config is stale, requesting fresh config before starting"), void new qR(this._instance).load()
              }
              this._recordingStatus = tW, null === (Bh = (xh = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Bh || Bh.call(xh, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(hh)
            } else this._recordingStatus = HW
          }
          onRRwebEmit(hh) {
            var bh, Bh;
            null === (bh = this._lazyLoadedSessionRecording) || void 0 === bh || null === (Bh = bh.onRRwebEmit) || void 0 === Bh || Bh.call(bh, hh)
          }
          overrideLinkedFlag() {
            var hh, bh;
            this._lazyLoadedSessionRecording || null === (bh = this._persistence) || void 0 === bh || bh.register({
              $replay_override_linked_flag: !0
            }), null === (hh = this._lazyLoadedSessionRecording) || void 0 === hh || hh.overrideLinkedFlag()
          }
          overrideSampling() {
            var hh, bh;
            this._lazyLoadedSessionRecording || null === (bh = this._persistence) || void 0 === bh || bh.register({
              $replay_override_sampling: !0
            }), null === (hh = this._lazyLoadedSessionRecording) || void 0 === hh || hh.overrideSampling()
          }
          overrideTrigger(hh) {
            var bh, Bh;
            this._lazyLoadedSessionRecording || null === (Bh = this._persistence) || void 0 === Bh || Bh.register({
              ["url" === hh ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (bh = this._lazyLoadedSessionRecording) || void 0 === bh || bh.overrideTrigger(hh)
          }
          get sdkDebugProperties() {
            var hh;
            const bh = {};
            for (const xh of XW) {
              var Bh;
              const hh = null === (Bh = this._instance.sessionPersistence) || void 0 === Bh ? void 0 : Bh.get_property(xh);
              iB(hh) || (bh[xh] = hh)
            }
            return KV(KV({}, bh), (null === (hh = this._lazyLoadedSessionRecording) || void 0 === hh ? void 0 : hh.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(hh, bh) {
            var Bh;
            return !!(null === (Bh = this._lazyLoadedSessionRecording) || void 0 === Bh ? void 0 : Bh.tryAddCustomEvent(hh, bh))
          }
          flushBeforeIdentityReset() {
            var hh, bh;
            null === (hh = this._lazyLoadedSessionRecording) || void 0 === hh || null === (bh = hh.flushBeforeIdentityReset) || void 0 === bh || bh.call(hh)
          }
        }
      },
      gT = {
        autocapture: class extends BW {
          constructor(hh) {
            super(new xW(hh)), this.instance = hh
          }
        },
        historyAutocapture: class {
          constructor(hh) {
            this._isFlushingPageview = !1, this._instance = hh, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const hh = this._getCaptureOptions();
            return !!(hh.path || hh.search || this._shouldCaptureHashChanges(hh))
          }
          startIfEnabled() {
            this.isEnabled && (sO.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, sO.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Ab && Ab.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(hh) {
            var bh;
            if (!Ab || (null === (bh = Ab.history[hh]) || void 0 === bh ? void 0 : bh.__posthog_wrapped__)) return;
            const Bh = this;
            vW(Ab.history, hh, (bh => function(xh, Vh, kh) {
              var Oh;
              Bh._isUrlChanging(kh) && Bh._flushPendingPageview(), bh.call(this, xh, Vh, kh), Bh._capturePageview(hh, !Bh._isFlushingPageview && "popstate" !== (null == Ab || null === (Oh = Ab.event) || void 0 === Oh ? void 0 : Oh.type))
            }))
          }
          _getCurrentLocation() {
            const hh = null == Ab ? void 0 : Ab.location;
            if (null == hh ? void 0 : hh.pathname) return {
              pathname: hh.pathname,
              search: hh.search,
              hash: hh.hash
            }
          }
          _getCaptureOptions() {
            const hh = this._instance.config.capture_pageview;
            return "history_change" === hh ? {
              path: !0
            } : lB(hh) ? hh : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(hh) {
            const bh = this._getCaptureOptions(),
              Bh = this._lastLocation;
            return !(!Bh || !(bh.path && hh.pathname !== Bh.pathname || bh.search && hh.search !== Bh.search || this._shouldCaptureHashChanges(bh) && hh.hash !== Bh.hash))
          }
          _capturePageview(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              bh || this._flushPendingPageview();
              const Bh = this._getCurrentLocation();
              if (!Bh) return;
              if (this._hasLocationChanged(Bh)) {
                const Bh = () => this._instance.capture(yb, {
                  navigation_type: hh
                });
                bh ? (this._pendingPageview = Bh, Promise.resolve().then((() => this._flushPendingPageview()))) : Bh()
              }
              this._lastLocation = Bh
            } catch (bh) {
              sO.error(`Error capturing ${hh} pageview`, bh)
            }
          }
          _isUrlChanging(hh) {
            var bh, Bh;
            return !(pB(hh) || !Ab) && (null === (bh = qZ(String(hh))) || void 0 === bh ? void 0 : bh.href) !== (null === (Bh = Ab.location) || void 0 === Bh ? void 0 : Bh.href)
          }
          _flushPendingPageview() {
            const hh = this._pendingPageview;
            if (hh) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                hh()
              } catch (hh) {
                sO.error("Error capturing deferred pageview", hh)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const hh = () => {
              this._capturePageview("popstate")
            };
            UO(Ab, "popstate", hh), this._popstateListener = () => {
              Ab && Ab.removeEventListener("popstate", hh)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const hh = () => {
              this._capturePageview("hashchange")
            };
            UO(Ab, "hashchange", hh), this._hashchangeListener = () => {
              Ab && Ab.removeEventListener("hashchange", hh)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(hh) {
            var bh;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = hh, this._enabledServerSide = !!(null === (bh = this.instance.persistence) || void 0 === bh ? void 0 : bh.props[gh]), this.rageclicks = new Mo(hh.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let hh = 5e3;
            return lB(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (hh = this._config.capture_heatmaps.flush_interval_milliseconds), hh
          }
          get isEnabled() {
            return pB(this._config.capture_heatmaps) ? pB(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              KW.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var hh;
              clearInterval(null !== (hh = this._flushInterval) && void 0 !== hh ? hh : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(hh) {
            if (!hh.ok) return;
            const bh = hh.config;
            if (!("heatmaps" in bh)) return;
            const Bh = !!bh.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [gh]: Bh
            }), this._enabledServerSide = Bh, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const hh = this._buffer;
            return this._buffer = void 0, hh
          }
          _onDeadClick(hh) {
            mW(hh.originalEvent) && this._onClick(hh.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == ub ? void 0 : ub.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Ab && ub && (this._flushHandler = this._flush.bind(this), UO(Ab, Gb, this._flushHandler), this._onClickHandler = hh => this._onClick(hh || (null == Ab ? void 0 : Ab.event)), UO(ub, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = hh => this._onMouseMove(hh || (null == Ab ? void 0 : Ab.event)), UO(ub, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new lZ(this.instance, mZ, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), UO(ub, lh, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var hh;
            Ab && ub && (this._flushHandler && Ab.removeEventListener(Gb, this._flushHandler), this._onClickHandler && ub.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && ub.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && ub.removeEventListener(lh, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (hh = this._deadClicksCapture) || void 0 === hh || hh.stop(), this._initialized = !1)
          }
          _getProperties(hh, bh) {
            const Bh = this.instance.scrollManager.scrollY(),
              xh = this.instance.scrollManager.scrollX(),
              Vh = this.instance.scrollManager.scrollElement(),
              kh = function(hh, bh, Bh) {
                let xh = hh;
                for (; xh && dv(xh) && !Iv(xh, "body");) {
                  if (xh === Bh) return !1;
                  let vh;
                  try {
                    var Vh, kh, Oh;
                    vh = null === (Vh = null !== (kh = null === (Oh = xh.ownerDocument) || void 0 === Oh ? void 0 : Oh.defaultView) && void 0 !== kh ? kh : Ab) || void 0 === Vh ? void 0 : Vh.getComputedStyle(xh).position
                  } catch (hh) {
                    return !1
                  }
                  if (WB(bh, vh)) return !0;
                  xh = jv(xh)
                }
                return !1
              }(qv(hh), ["fixed", "sticky"], Vh);
            return {
              x: hh.clientX + (kh ? 0 : xh),
              y: hh.clientY + (kh ? 0 : Bh),
              target_fixed: kh,
              type: bh
            }
          }
          _onClick(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Bh;
            if (pv(hh.target) || !mW(hh)) return;
            const xh = this._getProperties(hh, bh);
            (null === (Bh = this.rageclicks) || void 0 === Bh ? void 0 : Bh.isRageClick(hh.clientX, hh.clientY, (new Date).getTime())) && bZ(qv(hh), this.instance.config.rageclick) && this._capture(KV(KV({}, xh), {}, {
              type: "rageclick"
            })), this._capture(xh)
          }
          _onMouseMove(hh) {
            !pv(hh.target) && mW(hh) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(hh, "mousemove"))
            }), 500))
          }
          _capture(hh) {
            if (!Ab) return;
            const bh = this._config.disable_capture_url_hashes ? nV(Ab.location.href) : Ab.location.href,
              Bh = this._config.custom_personal_data_properties,
              xh = this._config.mask_personal_data_properties ? [...jZ, ...Bh || []] : [],
              Vh = cZ(bh, xh, GZ);
            this._buffer = this._buffer || {}, this._buffer[Vh] || (this._buffer[Vh] = []), this._buffer[Vh].push(hh)
          }
          _flush() {
            this._buffer && !CB(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: lZ,
        webVitalsAutocapture: class {
          constructor(hh) {
            var bh;
            this._instance = hh, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", KV({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((hh, bh) => KV(KV({}, hh), {}, {
                [`$web_vitals_${bh.name}_event`]: KV({}, bh),
                [`$web_vitals_${bh.name}_value`]: bh.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = hh => {
              var bh;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, pB(null == hh ? void 0 : hh.name) || pB(null == hh ? void 0 : hh.value)) return void RW.error("Invalid metric received", hh);
              const Bh = "string" == typeof hh.navigationURL ? hh.navigationURL : void 0,
                xh = this._maskedURL(Bh);
              if (iB(xh)) return;
              const Vh = dB(hh.navigationId) || "string" == typeof hh.navigationId ? `navigation:${hh.navigationId}` : `url:${xh}`;
              if (this._maxAllowedValue && hh.value >= this._maxAllowedValue) return void RW.error("Ignoring metric with value >= " + this._maxAllowedValue, hh);
              this._buffer.navigationKey !== Vh && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), iB(this._buffer.navigationKey) && (this._buffer.navigationKey = Vh, this._buffer.url = xh), this._buffer.firstMetricTimestamp = iB(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const kh = null === (bh = this._instance.sessionManager) || void 0 === bh ? void 0 : bh.checkAndGetSessionAndWindowId(!0),
                Oh = KV(KV(KV({}, hh), Bh ? {
                  navigationURL: xh
                } : {}), {}, {
                  $current_url: xh,
                  timestamp: Date.now()
                });
              if (delete Oh.entries, lB(hh.attribution) && this.attributionMetrics.indexOf(hh.name) > -1) {
                const bh = {};
                for (const Bh of TW) {
                  const xh = "url" === Bh && "string" == typeof hh.attribution[Bh] ? this._maskedURL(hh.attribution[Bh]) : hh.attribution[Bh];
                  iB(xh) || (bh[Bh] = xh)
                }
                Oh.attribution = bh
              } else delete Oh.attribution;
              iB(kh) || (Oh.$session_id = kh.sessionId, Oh.$window_id = kh.windowId), this._buffer.metrics.push(Oh), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let hh, bh, Bh, xh, Vh = !1;
              const kh = vB.__PosthogExtensions__,
                Oh = null == kh ? void 0 : kh.postHogWebVitalsCallbacksByFlavor,
                vh = (null == Oh ? void 0 : Oh[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && iB(Oh) ? null == kh ? void 0 : kh.postHogWebVitalsCallbacks : void 0);
              if (!iB(vh)) {
                const kh = vh.withoutAttribution,
                  Oh = this.attributionMetrics;
                Vh = !iB(kh), hh = Oh.indexOf("LCP") > -1 ? vh.onLCP : (null == kh ? void 0 : kh.onLCP) || vh.onLCP, bh = Oh.indexOf("CLS") > -1 ? vh.onCLS : (null == kh ? void 0 : kh.onCLS) || vh.onCLS, Bh = Oh.indexOf("FCP") > -1 ? vh.onFCP : (null == kh ? void 0 : kh.onFCP) || vh.onFCP, xh = Oh.indexOf("INP") > -1 ? vh.onINP : (null == kh ? void 0 : kh.onINP) || vh.onINP
              }
              if (!(hh && bh && Bh && xh)) return void RW.error("web vitals callbacks not loaded - not starting");
              const Zh = {
                  reportSoftNavs: this.useSoftNavs
                },
                Rh = Vh && this.attributionMetrics.indexOf("INP") > -1 ? KV(KV({}, Zh), {}, {
                  includeProcessedEventEntries: !1
                }) : Zh;
              this.allowedMetrics.indexOf("LCP") > -1 && hh(this._addToBuffer.bind(this), Zh), this.allowedMetrics.indexOf("CLS") > -1 && bh(this._addToBuffer.bind(this), Zh), this.allowedMetrics.indexOf("FCP") > -1 && Bh(this._addToBuffer.bind(this), Zh), this.allowedMetrics.indexOf("INP") > -1 && xh(this._addToBuffer.bind(this), Rh), this._initialized = !0
            }, this._enabledServerSide = !!(null === (bh = this._instance.persistence) || void 0 === bh ? void 0 : bh.props[zh]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var hh, bh;
            const Bh = lB(this._perfConfig) ? null === (hh = this._perfConfig) || void 0 === hh ? void 0 : hh.web_vitals_allowed_metrics : void 0;
            return pB(Bh) ? (null === (bh = this._instance.persistence) || void 0 === bh ? void 0 : bh.props.$web_vitals_allowed_metrics) || oW : Bh
          }
          get flushToCaptureTimeoutMs() {
            return (lB(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const hh = lB(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return JB(hh) ? hh ? oW : [] : mB(hh) ? hh : WW
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const hh = lB(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != hh && hh
          }
          get _maxAllowedValue() {
            const hh = lB(this._perfConfig) && dB(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : nW;
            return hh > 0 && 6e4 >= hh ? nW : hh
          }
          get isEnabled() {
            const hh = null == hB ? void 0 : hB.protocol;
            if ("http:" !== hh && "https:" !== hh) return RW.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const bh = lB(this._perfConfig) ? this._perfConfig.web_vitals : JB(this._perfConfig) ? this._perfConfig : void 0;
            return JB(bh) ? bh : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (RW.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(hh) {
            if (!hh.ok) return;
            const bh = hh.config;
            if (!("capturePerformance" in bh)) return;
            const Bh = lB(bh.capturePerformance) && !!bh.capturePerformance.web_vitals,
              xh = lB(bh.capturePerformance) ? bh.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [zh]: Bh
            }), this._instance.persistence.register({
              [eh]: xh
            })), this._enabledServerSide = Bh, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(hh) {
            var bh;
            const Bh = vB.__PosthogExtensions__,
              xh = this._callbackFlavor,
              Vh = null == Bh ? void 0 : Bh.postHogWebVitalsCallbacksByFlavor;
            (null == Vh ? void 0 : Vh[xh]) || "web-vitals" === xh && iB(Vh) && (null == Bh ? void 0 : Bh.postHogWebVitalsCallbacks) ? hh() : null == Bh || null === (bh = Bh.loadExternalDependency) || void 0 === bh || bh.call(Bh, this._instance, xh, (bh => {
              bh ? RW.error("failed to load script", bh) : hh()
            }))
          }
          _maskedURL(hh) {
            const bh = hh || (null == Ab ? void 0 : Ab.location.href);
            if (!bh) return void RW.error("Could not determine current URL");
            const Bh = this._instance.config.disable_capture_url_hashes ? nV(bh) : bh,
              xh = this._instance.config.custom_personal_data_properties,
              Vh = this._instance.config.mask_personal_data_properties ? [...jZ, ...xh || []] : [];
            return cZ(Bh, Vh, GZ)
          }
        }
      },
      FT = {
        exceptionObserver: class {
          constructor(hh) {
            var bh;
            this._startCapturing = () => {
              var hh;
              if (!Ab || !this.isEnabled || !(null === (hh = vB.__PosthogExtensions__) || void 0 === hh ? void 0 : hh.errorWrappingFunctions)) return;
              const bh = vB.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Bh = vB.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                xh = vB.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = bh(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Bh(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = xh(this.captureException.bind(this)))
              } catch (hh) {
                VW.error("failed to start", hh), this._stopCapturing()
              }
            }, this._instance = hh, this._remoteEnabled = !!(null === (bh = this._instance.persistence) || void 0 === bh ? void 0 : bh.props[Fh]), this._rateLimiter = new UB(KV(KV({}, function() {
              let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var bh, Bh, xh, Vh;
              return {
                refillRate: null !== (bh = null !== (Bh = hh.exceptionRateLimiterRefillRate) && void 0 !== Bh ? Bh : hh.__exceptionRateLimiterRefillRate) && void 0 !== bh ? bh : 1,
                bucketSize: null !== (xh = null !== (Vh = hh.exceptionRateLimiterBucketSize) && void 0 !== Vh ? Vh : hh.__exceptionRateLimiterBucketSize) && void 0 !== xh ? xh : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: VW
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const hh = this._instance.config.capture_exceptions;
            let bh = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return lB(hh) ? bh = KV(KV({}, bh), hh) : (iB(hh) ? this._remoteEnabled : hh) && (bh = KV(KV({}, bh), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), bh
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (VW.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(hh) {
            var bh, Bh, xh;
            (null === (bh = vB.__PosthogExtensions__) || void 0 === bh ? void 0 : bh.errorWrappingFunctions) ? hh(): null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (xh = Bh.loadExternalDependency) || void 0 === xh || xh.call(Bh, this._instance, "exception-autocapture", (bh => {
              if (bh) return VW.error("failed to load script", bh);
              hh()
            }))
          }
          _stopCapturing() {
            var hh, bh, Bh;
            null === (hh = this._unwrapOnError) || void 0 === hh || hh.call(this), this._unwrapOnError = void 0, null === (bh = this._unwrapUnhandledRejection) || void 0 === bh || bh.call(this), this._unwrapUnhandledRejection = void 0, null === (Bh = this._unwrapConsoleError) || void 0 === Bh || Bh.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(hh) {
            if (!hh.ok) return;
            const bh = hh.config;
            "autocaptureExceptions" in bh && (this._remoteEnabled = !!bh.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Fh]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(hh) {
            try {
              var bh, Bh, xh;
              const Vh = null !== (bh = null == hh || null === (Bh = hh.$exception_list) || void 0 === Bh || null === (Bh = Bh[0]) || void 0 === Bh ? void 0 : Bh.type) && void 0 !== bh ? bh : "Exception";
              if (this._rateLimiter.consumeRateLimit(Vh)) return void VW.info("Skipping exception capture because of client rate limiting.", {
                exception: Vh
              });
              null === (xh = this._instance.exceptions) || void 0 === xh || xh.sendExceptionEvent(hh)
            } catch (hh) {}
          }
        },
        exceptions: class {
          constructor(hh) {
            var bh, Bh;
            this._suppressionRules = [], this._errorPropertiesBuilder = new QV([new rV, new Vk, new AV, new UV, new Bk, new bk, new EV, new xk], function(hh) {
              for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
              return function(bh) {
                let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Vh = [],
                  kh = bh.split("\n"),
                  Oh = Math.min(kh.length, xh + 1e3),
                  vh = [];
                for (let nh = xh; Oh > nh; nh++) {
                  const bh = kh[nh];
                  if (bh.length > 1024) continue;
                  const xh = zV.test(bh) ? bh.replace(zV, "$1") : bh;
                  if (!xh.match(/\S*Error: /)) {
                    for (const bh of Bh) {
                      const Bh = bh(xh, hh);
                      if (Bh) {
                        Vh.push(Bh);
                        const hh = DV(Vh);
                        if (hh) {
                          for (let bh = vh.length - 1; bh >= 0; bh--) {
                            const Bh = vh[bh];
                            if (hh.start >= Bh.start + Bh.length) break;
                            vh.pop()
                          }
                          vh.push(hh)
                        }
                        break
                      }
                    }
                    if (yV(Vh, vh) >= 50) break
                  }
                }
                const Zh = [...vh].sort(((hh, bh) => bh.start - hh.start)),
                  Rh = Zh[Zh.length - 1];
                if (Rh) {
                  const hh = eV(Vh, Rh);
                  Vh.splice(Rh.start - hh, hh);
                  for (const bh of Zh) bh.start -= hh
                }
                for (const hh of Zh) jV(Vh, hh);
                return vh.some((hh => 0 === hh.start && Vh.length === hh.length)) && function(hh) {
                    const bh = hh.map((hh => `${hh.function}|${hh.filename}|${hh.lineno}|${hh.colno}|${hh.module}`));
                    let Bh = 0;
                    for (let xh = 1; bh.length > xh; xh++) PV(bh, xh, Bh) && (Bh = xh);
                    hh.push(...hh.splice(0, Bh))
                  }(Vh),
                  function(hh) {
                    if (!hh.length) return [];
                    const bh = Array.from(hh);
                    return bh.reverse(), bh.slice(0, 50).map((hh => {
                      return KV(KV({}, hh), {}, {
                        filename: hh.filename || (Bh = bh, Bh[Bh.length - 1] || {}).filename,
                        function: hh.function || "?"
                      });
                      var Bh
                    }))
                  }(Vh)
              }
            }("web:javascript", gV, qV)), this._instance = hh, this._suppressionRules = null !== (bh = null === (Bh = this._instance.persistence) || void 0 === Bh ? void 0 : Bh.get_property("$error_tracking_suppression_rules")) && void 0 !== bh ? bh : [], this._exceptionStepsConfig = Rk(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new nk(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Rk(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(hh) {
            var bh, Bh, xh;
            if (!hh.ok) return;
            const Vh = hh.config;
            if (!("errorTracking" in Vh)) return;
            const kh = null !== (bh = null === (Bh = Vh.errorTracking) || void 0 === Bh ? void 0 : Bh.suppressionRules) && void 0 !== bh ? bh : [],
              Oh = null === (xh = Vh.errorTracking) || void 0 === xh ? void 0 : xh.captureExtensionExceptions;
            this._suppressionRules = kh, this._instance.persistence && this._instance.persistence.register({
              [sh]: this._suppressionRules,
              [qh]: Oh
            })
          }
          get _captureExtensionExceptions() {
            var hh;
            const bh = !!this._instance.get_property(qh),
              Bh = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (hh = null != Bh ? Bh : bh) && void 0 !== hh && hh
          }
          buildProperties(hh, bh) {
            return this._errorPropertiesBuilder.buildFromUnknown(hh, {
              syntheticException: null == bh ? void 0 : bh.syntheticException,
              mechanism: {
                handled: null == bh ? void 0 : bh.handled
              }
            })
          }
          addExceptionStep(hh, bh) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!YB(hh) || 0 === hh.trim().length) return void EW.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Bh,
                droppedKeys: xh
              } = function(hh) {
                if (!hh) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const bh = [];
                return {
                  sanitizedProperties: Object.keys(hh).reduce(((Bh, xh) => vk.has(xh) ? (bh.push(xh), Bh) : (Bh[xh] = hh[xh], Bh)), {}),
                  droppedKeys: bh
                }
              }(this._coerceExceptionStepProperties(bh));
              xh.length > 0 && EW.warn("Ignoring reserved exception step fields", {
                droppedKeys: xh
              }), this._exceptionStepsBuffer.add(KV({
                [kk]: hh,
                [Ok]: (new Date).toISOString()
              }, Bh))
            } catch (hh) {
              EW.error("Failed to add exception step. Ignoring breadcrumb.", hh)
            }
          }
          sendExceptionEvent(hh) {
            try {
              const bh = hh.$exception_list;
              if (this._isExceptionList(bh)) {
                if (this._matchesSuppressionRule(bh)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void EW.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(bh)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void EW.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(bh)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void EW.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(bh)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void EW.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Bh = this._exceptionStepsConfig.enabled && pB(hh.$exception_steps) ? this._addBufferedExceptionSteps(hh) : hh,
                xh = function() {
                  if ("u" > typeof process) {
                    var hh;
                    const bh = null === (hh = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === hh ? void 0 : hh.trim();
                    if (bh) return bh
                  }
                  const bh = globalThis._posthogReleaseId;
                  return "string" == typeof bh && bh.length > 0 ? bh : void 0
                }();
              xh && (Bh.$release_id = xh);
              try {
                const hh = this._instance.capture("$exception", Bh, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return hh && this._exceptionStepsBuffer.clear(), hh
              } catch (hh) {
                return MW(hh) || EW.error("Failed to capture exception event. Dropping this exception.", hh), void this._exceptionStepsBuffer.clear()
              }
            } catch (hh) {
              return void(MW(hh) || EW.error("Failed to process exception event. Ignoring this exception.", hh))
            }
          }
          _addBufferedExceptionSteps(hh) {
            try {
              const bh = this._exceptionStepsBuffer.getAttachable();
              return 0 === bh.length ? hh : KV(KV({}, hh), {}, {
                $exception_steps: bh
              })
            } catch (Vh) {
              return EW.error("Failed to read buffered exception steps. Capturing exception without steps.", Vh), hh
            }
          }
          _addDroppedExceptionStep(hh) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [kk]: hh,
              [Ok]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(hh) {
            return lB(hh) ? KV({}, hh) : {}
          }
          _getExceptionStepsConfig() {
            var hh, bh;
            return null !== (hh = null === (bh = this._instance.config.error_tracking) || void 0 === bh ? void 0 : bh.exception_steps) && void 0 !== hh ? hh : {}
          }
          _matchesSuppressionRule(hh) {
            if (0 === hh.length) return !1;
            try {
              const bh = hh.reduce(((hh, bh) => {
                let {
                  type: Bh,
                  value: xh
                } = bh;
                return YB(Bh) && Bh.length > 0 && hh.$exception_types.push(Bh), YB(xh) && xh.length > 0 && hh.$exception_values.push(xh), hh
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((hh => {
                const Bh = hh.values.map((hh => {
                  const Bh = ko[hh.operator],
                    xh = bh[hh.key];
                  if (!Bh || !xh) return !1;
                  const Vh = mB(hh.value) ? hh.value : [hh.value];
                  return Vh.length > 0 && Bh(Vh, xh)
                }));
                return "OR" === hh.type ? Bh.some(Boolean) : Bh.every(Boolean)
              }))
            } catch (hh) {
              return EW.warn("Failed to evaluate suppression rules. Capturing the exception.", hh), !1
            }
          }
          _isExtensionException(hh) {
            const bh = hh.flatMap((hh => {
                var bh, Bh;
                return null !== (bh = null === (Bh = hh.stacktrace) || void 0 === Bh ? void 0 : Bh.frames) && void 0 !== bh ? bh : []
              })),
              Bh = bh.filter((hh => {
                let {
                  filename: bh
                } = hh;
                return !!bh && bT.some((hh => bh.startsWith(hh)))
              }));
            return 0 !== Bh.length && (!Bh.every((hh => {
              let {
                filename: bh
              } = hh;
              return !!bh && bh.startsWith(uW)
            })) || hh.some((hh => {
              let {
                type: bh,
                value: Bh
              } = hh;
              return "NoResponse" === bh || YB(Bh) && hT.some((hh => {
                let {
                  value: bh,
                  exact: xh
                } = hh;
                return xh ? Bh === bh : Bh.includes(bh)
              }))
            })) && !bh.some((hh => {
              let {
                in_app: bh,
                filename: Bh
              } = hh;
              return bh && !(null == Bh ? void 0 : Bh.startsWith(uW))
            })))
          }
          _isInjectedBrowserScriptException(hh) {
            return hh.some((hh => {
              let {
                value: bh
              } = hh;
              return YB(bh) && BT.some((hh => bh.includes(hh)))
            }))
          }
          _isPostHogException(hh) {
            if (hh.length > 0) {
              var bh, Bh, xh, Vh;
              const kh = null !== (bh = null === (Bh = hh[0].stacktrace) || void 0 === Bh ? void 0 : Bh.frames) && void 0 !== bh ? bh : [],
                Oh = kh[kh.length - 1];
              return null !== (xh = null == Oh || null === (Vh = Oh.filename) || void 0 === Vh ? void 0 : Vh.includes("posthog.com/static")) && void 0 !== xh && xh
            }
            return !1
          }
          _isExceptionList(hh) {
            return !pB(hh) && mB(hh)
          }
        }
      },
      sT = KV({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(hh) {
            this._productTourManager = null, this._cachedTours = null, this._instance = hh
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(hh) {
            if (!hh.ok) return;
            const bh = hh.config;
            if ("productTours" in bh) {
              var Bh, xh;
              if (this._persistence && this._persistence.register({
                  [Dh]: !!bh.productTours
                }), !lW(this._instance)) return !this._productTourManager && pB(null === (Bh = this._persistence) || void 0 === Bh ? void 0 : Bh.props.ph_product_tours) || wW.info("product tours disabled; stopping and clearing cached tours"), null === (xh = this._productTourManager) || void 0 === xh || xh.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && lW(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(hh) {
            var bh, Bh, xh;
            (null === (bh = vB.__PosthogExtensions__) || void 0 === bh ? void 0 : bh.generateProductTours) ? hh(): null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (xh = Bh.loadExternalDependency) || void 0 === xh || xh.call(Bh, this._instance, "product-tours", (bh => {
              bh ? wW.error("Could not load product tours script", bh) : hh()
            }))
          }
          _startProductTours() {
            var hh;
            !this._productTourManager && (null === (hh = vB.__PosthogExtensions__) || void 0 === hh ? void 0 : hh.generateProductTours) && (this._productTourManager = vB.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (mB(this._cachedTours) && !bh) return void hh(this._cachedTours, {
              isLoaded: !0
            });
            const Bh = this._persistence;
            if (Bh) {
              const xh = Bh.props[ob];
              if (mB(xh) && !bh) return this._cachedTours = xh, void hh(xh, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: bh => {
                if (!lW(this._instance)) return void hh([], {
                  isLoaded: !0
                });
                const xh = bh.statusCode;
                if (200 !== xh || !bh.json) {
                  const Bh = `Product Tours API could not be loaded, status: ${xh}`;
                  return 0 === xh ? bh.error || wW.warn(Bh) : wW.error(Bh), void hh([], {
                    isLoaded: !1,
                    error: Bh
                  })
                }
                const Vh = mB(bh.json.product_tours) ? bh.json.product_tours : [];
                this._cachedTours = Vh, Bh && Bh.register({
                  [ob]: Vh
                }), hh(Vh, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(hh) {
            pB(this._productTourManager) ? hh([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(hh)
          }
          showProductTour(hh) {
            var bh;
            null === (bh = this._productTourManager) || void 0 === bh || bh.showTourById(hh)
          }
          previewTour(hh) {
            this._productTourManager ? this._productTourManager.previewTour(hh) : this._loadScript((() => {
              var bh;
              this._startProductTours(), null === (bh = this._productTourManager) || void 0 === bh || bh.previewTour(hh)
            }))
          }
          dismissProductTour() {
            var hh;
            null === (hh = this._productTourManager) || void 0 === hh || hh.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var hh;
            null === (hh = this._productTourManager) || void 0 === hh || hh.nextStep()
          }
          previousStep() {
            var hh;
            null === (hh = this._productTourManager) || void 0 === hh || hh.previousStep()
          }
          clearCache() {
            var hh;
            this._cachedTours = null, null === (hh = this._persistence) || void 0 === hh || hh.unregister("ph_product_tours")
          }
          resetTour(hh) {
            var bh;
            null === (bh = this._productTourManager) || void 0 === bh || bh.resetTour(hh)
          }
          resetAllTours() {
            var hh;
            null === (hh = this._productTourManager) || void 0 === hh || hh.resetAllTours()
          }
          cancelPendingTour(hh) {
            var bh;
            null === (bh = this._productTourManager) || void 0 === bh || bh.cancelPendingTour(hh)
          }
        }
      }, aT),
      qT = {
        siteApps: class {
          constructor(hh) {
            this._instance = hh, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(hh, bh) {
            if (!bh) return;
            const Bh = this.globalsForEvent(bh);
            this._bufferedInvocations.push(Bh), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var hh;
            return null === (hh = vB._POSTHOG_REMOTE_CONFIG) || void 0 === hh || null === (hh = hh[this._instance.config.token]) || void 0 === hh ? void 0 : hh.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const hh = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                hh(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(hh) {
            var bh, Bh, xh, Vh, kh, Oh, vh;
            if (!hh) throw new Error("Event payload is required");
            const Zh = {},
              Rh = this._instance.get_property("$groups") || [],
              nh = this._instance.get_property("$stored_group_properties") || {};
            for (const [Th, Hh] of Object.entries(nh)) Zh[Th] = {
              id: Rh[Th],
              type: Th,
              properties: Hh
            };
            const {
              $set_once: oh,
              $set: Wh
            } = hh;
            return {
              event: KV(KV({}, Lk(hh, CW)), {}, {
                properties: KV(KV(KV({}, hh.properties), Wh ? {
                  $set: KV(KV({}, null !== (bh = null === (Bh = hh.properties) || void 0 === Bh ? void 0 : Bh.$set) && void 0 !== bh ? bh : {}), Wh)
                } : {}), oh ? {
                  $set_once: KV(KV({}, null !== (xh = null === (Vh = hh.properties) || void 0 === Vh ? void 0 : Vh.$set_once) && void 0 !== xh ? xh : {}), oh)
                } : {}),
                elements_chain: null !== (kh = null === (Oh = hh.properties) || void 0 === Oh ? void 0 : Oh.$elements_chain) && void 0 !== kh ? kh : "",
                distinct_id: null === (vh = hh.properties) || void 0 === vh ? void 0 : vh.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Zh
            }
          }
          _prepareElementForSiteApp(hh) {
            var bh;
            const Bh = null === (bh = hh.tagName) || void 0 === bh ? void 0 : bh.toLowerCase();
            return "style" === Bh && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(hh) || (iW.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Bh && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(hh) || (iW.error("prepare_external_dependency_script returned null"), null) : hh
          }
          _patchSiteAppElementInsertionMethods() {
            var hh, bh, Bh, xh, Vh, kh, Oh, vh;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Zh = null == ub ? void 0 : ub.defaultView,
              Rh = null == Zh || null === (hh = Zh.Node) || void 0 === hh ? void 0 : hh.prototype;
            if (!Zh || !Rh) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const nh = [],
              oh = this,
              Wh = new WeakSet,
              Th = (hh, bh, Bh) => {
                if (!(null == hh ? void 0 : hh[bh])) return;
                const xh = hh[bh];
                hh[bh] = Bh(xh), nh.push((() => {
                  hh[bh] = xh
                }))
              },
              Hh = hh => {
                if (Wh.has(hh)) return hh;
                const bh = oh._prepareElementForSiteApp(hh);
                return bh && Wh.add(bh), bh
              },
              th = hh => hh.map((hh => "string" == typeof hh ? hh : Hh(hh))).filter((hh => !LB(hh)));
            return Th(Rh, "appendChild", (hh => function(bh) {
              const Bh = Hh(bh);
              return Bh ? hh.call(this, Bh) : bh
            })), Th(Rh, "insertBefore", (hh => function(bh, Bh) {
              const xh = Hh(bh);
              return xh ? hh.call(this, xh, Bh) : bh
            })), Th(Rh, "replaceChild", (hh => function(bh, Bh) {
              const xh = Hh(bh);
              return xh ? hh.call(this, xh, Bh) : Bh
            })), [null === (bh = Zh.Element) || void 0 === bh ? void 0 : bh.prototype, null === (Bh = Zh.Document) || void 0 === Bh ? void 0 : Bh.prototype, null === (xh = Zh.DocumentFragment) || void 0 === xh ? void 0 : xh.prototype].forEach((hh => {
              Th(hh, "append", (hh => function() {
                for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
                return hh.apply(this, th(Bh))
              })), Th(hh, "prepend", (hh => function() {
                for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
                return hh.apply(this, th(Bh))
              }))
            })), [null === (Vh = Zh.Element) || void 0 === Vh ? void 0 : Vh.prototype, null === (kh = Zh.CharacterData) || void 0 === kh ? void 0 : kh.prototype, null === (Oh = Zh.DocumentType) || void 0 === Oh ? void 0 : Oh.prototype].forEach((hh => {
              Th(hh, "before", (hh => function() {
                for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
                return hh.apply(this, th(Bh))
              })), Th(hh, "after", (hh => function() {
                for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
                return hh.apply(this, th(Bh))
              })), Th(hh, "replaceWith", (hh => function() {
                for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
                const Vh = th(Bh);
                return Bh.length && !Vh.length ? void 0 : hh.apply(this, Vh)
              }))
            })), Th(null === (vh = Zh.Element) || void 0 === vh ? void 0 : vh.prototype, "insertAdjacentElement", (hh => function(bh, Bh) {
              const xh = Hh(Bh);
              return xh ? hh.call(this, bh, xh) : null
            })), this._restoreSiteAppElementPatches = () => {
              nh.forEach((hh => hh())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let hh = !1;
            return () => {
              var bh;
              hh || (hh = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (bh = this._restoreSiteAppElementPatches) || void 0 === bh || bh.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(hh) {
            let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Bh = this._patchSiteAppElementInsertionMethods();
            try {
              const xh = hh(Bh);
              return bh && Bh(), xh
            } catch (hh) {
              throw Bh(), hh
            }
          }
          setupSiteApp(hh) {
            const bh = this.apps[hh.id],
              Bh = () => {
                var Bh;
                !bh.errored && this._bufferedInvocations.length && (iW.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${hh.id}`), this._bufferedInvocations.forEach((hh => this._runWithPreparedSiteAppElements((() => {
                  var Bh;
                  return null === (Bh = bh.processEvent) || void 0 === Bh ? void 0 : Bh.call(bh, hh)
                })))), bh.processedBuffer = !0), Object.values(this.apps).every((hh => hh.processedBuffer || hh.errored)) && (null === (Bh = this._stopBuffering) || void 0 === Bh || Bh.call(this))
              };
            let xh = !1;
            const Vh = Vh => {
              bh.errored = !Vh, bh.loaded = !0, iW.info(`Site app with id ${hh.id} ${Vh?"loaded":"errored"}`), xh && Bh()
            };
            try {
              const {
                processEvent: Bh
              } = this._runWithPreparedSiteAppElements((bh => hh.init({
                posthog: this._instance,
                callback(hh) {
                  bh(), Vh(hh)
                }
              })), !1);
              Bh && (bh.processEvent = Bh), xh = !0
            } catch (bh) {
              iW.error(YW + hh.id, bh), Vh(!1)
            }
            if (xh && bh.loaded) try {
              Bh()
            } catch (Bh) {
              iW.error(`Error while processing buffered events PostHog app with config id ${hh.id}`, Bh), bh.errored = !0
            }
          }
          _setupSiteApps() {
            const hh = this.siteAppLoaders || [];
            for (const bh of hh) this.apps[bh.id] = {
              id: bh.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const bh of hh) this.setupSiteApp(bh)
          }
          _onCapturedEvent(hh) {
            if (0 === Object.keys(this.apps).length) return;
            const bh = this.globalsForEvent(hh);
            for (const Bh of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var hh;
                return null === (hh = Bh.processEvent) || void 0 === hh ? void 0 : hh.call(Bh, bh)
              }))
            } catch (bh) {
              iW.error(`Error while processing event ${hh.event} for site app ${Bh.id}`, bh)
            }
          }
          onRemoteConfig(hh) {
            var bh, Bh, xh;
            if (null === (bh = this.siteAppLoaders) || void 0 === bh ? void 0 : bh.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (hh => this._onCapturedEvent(hh)))) : void iW.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Bh = this._stopBuffering) || void 0 === Bh || Bh.call(this), !hh.ok) return;
            const Vh = hh.config;
            if (null === (xh = Vh.siteApps) || void 0 === xh ? void 0 : xh.length)
              if (this.isEnabled)
                for (const {
                    id: vh,
                    url: Zh
                  }
                  of Vh.siteApps) {
                  var kh, Oh;
                  vB[`__$$ph_site_app_${vh}`] = this._instance, null === (kh = vB.__PosthogExtensions__) || void 0 === kh || null === (Oh = kh.loadSiteApp) || void 0 === Oh || Oh.call(kh, this._instance, Zh, (hh => {
                    if (hh) return iW.error(YW + vh, hh)
                  }))
                } else iW.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      zT = {
        tracingHeaders: class {
          constructor(hh) {
            this._instance = hh, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const hh = this._syncHostnamesForPatch();
              var bh, Bh;
              hh ? (iB(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (bh = vB.__PosthogExtensions__) || void 0 === bh || null === (bh = bh.tracingHeadersPatchFns) || void 0 === bh ? void 0 : bh._patchXHR(hh, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), iB(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (Bh = Bh.tracingHeadersPatchFns) || void 0 === Bh ? void 0 : Bh._patchFetch(hh, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(hh) {
            var bh, Bh, xh;
            (null === (bh = vB.__PosthogExtensions__) || void 0 === bh ? void 0 : bh.tracingHeadersPatchFns) ? hh(): null === (Bh = vB.__PosthogExtensions__) || void 0 === Bh || null === (xh = Bh.loadExternalDependency) || void 0 === xh || xh.call(Bh, this._instance, "tracing-headers", (bh => {
              if (bh) return ZW.error("failed to load script", bh);
              hh()
            }))
          }
          _getConfiguredHostnames() {
            var hh, bh;
            return null !== (hh = null !== (bh = this._instance.config.tracing_headers) && void 0 !== bh ? bh : this._instance.config.addTracingHeaders) && void 0 !== hh ? hh : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const hh = this._getConfiguredHostnames();
            return mB(hh) ? (mB(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...hh) : this._hostnamesForPatch = [...hh], hh.length > 0 ? this._hostnamesForPatch : void 0) : (mB(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = hh || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var hh, bh;
            null === (hh = this._restoreXHRPatch) || void 0 === hh || hh.call(this), null === (bh = this._restoreFetchPatch) || void 0 === bh || bh.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      cT = KV({
        surveys: class extends dW {
          constructor(hh) {
            var bh;
            super(new gW(hh), (bh = hh, {
              get projectToken() {
                return bh.config.token
              },
              kv: new NW(bh)
            })), this._instance = hh
          }
          _sendSurveysRequest(hh, bh) {
            const Bh = bh.query ? Ln(hh, bh.query) : hh;
            return new Promise((hh => {
              var xh;
              this._instance._send_request({
                method: bh.method,
                url: this._instance.requestRouter.endpointFor(null !== (xh = bh.target) && void 0 !== xh ? xh : "api", Bh),
                data: bh.body,
                headers: bh.headers,
                timeout: bh.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: bh.transport,
                compression: bh.compression,
                timestampMode: bh.sentAt,
                callback: hh
              })
            }))
          }
        }
      }, aT),
      DT = {
        toolbar: class {
          constructor(hh) {
            this.instance = hh
          }
          _setToolbarState(hh) {
            vB.ph_toolbar_state = hh
          }
          _getToolbarState() {
            var hh;
            return null !== (hh = vB.ph_toolbar_state) && void 0 !== hh ? hh : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var xh, Vh;
            if (AO(this.instance.config)) return !1;
            if (!Ab || !ub) return !1;
            hh = null !== (xh = hh) && void 0 !== xh ? xh : Ab.location, Bh = null !== (Vh = Bh) && void 0 !== Vh ? Vh : Ab.history;
            try {
              if (!bh) {
                try {
                  Ab.localStorage.setItem("test", "test"), Ab.localStorage.removeItem("test")
                } catch (hh) {
                  return !1
                }
                bh = null == Ab ? void 0 : Ab.localStorage
              }
              const xh = FW || DZ(hh.hash, "__posthog") || DZ(hh.hash, "state");
              let Vh;
              const kh = xh ? oV((() => JSON.parse(atob(decodeURIComponent(xh))))) || oV((() => JSON.parse(decodeURIComponent(xh)))) : null;
              return kh && "ph_authorize" === kh.action ? (Vh = kh, Vh.source = "url", Vh && Object.keys(Vh).length > 0 && (kh.desiredHash ? hh.hash = kh.desiredHash : Bh ? Bh.replaceState(Bh.state, "", hh.pathname + hh.search) : hh.hash = "")) : (Vh = JSON.parse(bh.getItem(sW) || "{}"), Vh.source = "localstorage", delete Vh.userIntent), !(!Vh.token || this.instance.config.token !== Vh.token || (this.loadToolbar(Vh), 0))
            } catch (hh) {
              return !1
            }
          }
          _callLoadToolbar(hh) {
            const bh = vB.ph_load_toolbar || vB.ph_load_editor;
            !pB(bh) && wB(bh) ? bh(hh, this.instance) : qW.warn("No toolbar load function found")
          }
          loadToolbar(hh) {
            const bh = !!(null == ub ? void 0 : ub.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Ab || bh) return !1;
            const Bh = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              xh = KV(KV({
                token: this.instance.config.token
              }, hh), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Bh ? {
                instrument: !1
              } : {});
            if (Ab.localStorage.setItem(sW, JSON.stringify(KV(KV({}, xh), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(xh);
            else if (0 === this._getToolbarState()) {
              var Vh, kh;
              this._setToolbarState(1), null === (Vh = vB.__PosthogExtensions__) || void 0 === Vh || null === (kh = Vh.loadExternalDependency) || void 0 === kh || kh.call(Vh, this.instance, "toolbar", (hh => {
                if (hh) return qW.error("[Toolbar] Failed to load", hh), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(xh)
              })), UO(Ab, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(xh)
              }))
            }
            return !0
          }
          _loadEditor(hh) {
            return this.loadToolbar(hh)
          }
          maybeLoadEditor() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(hh, bh, Bh)
          }
        }
      },
      jT = KV({
        experiments: class hh {
          get _config() {
            return this._instance.config
          }
          constructor(bh) {
            var Bh = this;
            this._instance = bh, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Bh.getWebExperiments((bh => {
                hh._logInfo("retrieved web experiments from the server"), Bh._flagToExperiments = new Map, bh.forEach((bh => {
                  if (bh.feature_flag_key) {
                    var xh;
                    Bh._flagToExperiments && (hh._logInfo("setting flag key ", bh.feature_flag_key, " to web experiment ", bh), null === (xh = Bh._flagToExperiments) || void 0 === xh || xh.set(bh.feature_flag_key, bh));
                    const Vh = Bh._instance.getFeatureFlag(bh.feature_flag_key);
                    YB(Vh) && bh.variants[Vh] && Bh._applyTransforms(bh.name, Vh, bh.variants[Vh].transforms)
                  } else if (bh.variants)
                    for (const Vh in bh.variants) {
                      const xh = bh.variants[Vh];
                      hh._matchesTestVariant(xh, Bh._instance) && Bh._applyTransforms(bh.name, Vh, xh.transforms)
                    }
                }))
              }), bh)
            }, this._instance.onFeatureFlags((hh => {
              this.onFeatureFlags(hh)
            }))
          }
          initialize() {}
          onFeatureFlags(bh) {
            if (this._is_bot()) hh._logInfo(xT);
            else if (!this._config.disable_web_experiments) {
              if (pB(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              hh._logInfo("applying feature flags", bh), bh.forEach((hh => {
                var bh;
                if (this._flagToExperiments && (null === (bh = this._flagToExperiments) || void 0 === bh ? void 0 : bh.has(hh))) {
                  var Bh;
                  const bh = this._instance.getFeatureFlag(hh),
                    xh = null === (Bh = this._flagToExperiments) || void 0 === Bh ? void 0 : Bh.get(hh);
                  bh && (null == xh ? void 0 : xh.variants[bh]) && this._applyTransforms(xh.name, bh, xh.variants[bh].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const bh = hh.getWindowLocation();
            if (null == bh ? void 0 : bh.search) {
              const Bh = zZ(null == bh ? void 0 : bh.search, "__experiment_id"),
                xh = zZ(null == bh ? void 0 : bh.search, "__experiment_variant");
              Bh && xh && (hh._logInfo(`previewing web experiments ${Bh} && ${xh}`), this.getWebExperiments((hh => {
                this._showPreviewWebExperiment(parseInt(Bh), xh, hh)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(hh, bh, Bh) {
            if (this._config.disable_web_experiments && !Bh) return hh([]);
            const xh = this._instance.get_property("$web_experiments");
            if (xh && !bh) return hh(xh);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: bh => hh(200 === bh.statusCode && bh.json && bh.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(bh, Bh, xh) {
            const Vh = xh.filter((hh => hh.id === bh));
            Vh && Vh.length > 0 && (hh._logInfo(`Previewing web experiment [${Vh[0].name}] with variant [${Bh}]`), this._applyTransforms(Vh[0].name, Bh, Vh[0].variants[Bh].transforms))
          }
          static _matchesTestVariant(bh, Bh) {
            return !pB(bh.conditions) && hh._matchUrlConditions(bh, Bh) && hh._matchUTMConditions(bh)
          }
          static _matchUrlConditions(bh, Bh) {
            var xh;
            if (pB(bh.conditions) || pB(null === (xh = bh.conditions) || void 0 === xh ? void 0 : xh.url)) return !0;
            const Vh = hh.getWindowLocation();
            if (Vh) {
              var kh, Oh, vh;
              const hh = Lv(Bh, Vh.href);
              return !(null === (kh = bh.conditions) || void 0 === kh ? void 0 : kh.url) || VT[null !== (Oh = null === (vh = bh.conditions) || void 0 === vh ? void 0 : vh.urlMatchType) && void 0 !== Oh ? Oh : "icontains"](bh.conditions.url, hh)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Ab ? void 0 : Ab.location
          }
          static _matchUTMConditions(hh) {
            var bh;
            if (pB(hh.conditions) || pB(null === (bh = hh.conditions) || void 0 === bh ? void 0 : bh.utm)) return !0;
            const Bh = PZ();
            if (Bh.utm_source) {
              var xh, Vh, kh, Oh, vh, Zh, Rh, nh;
              const bh = !(null === (xh = hh.conditions) || void 0 === xh || null === (xh = xh.utm) || void 0 === xh ? void 0 : xh.utm_campaign) || (null === (Vh = hh.conditions) || void 0 === Vh || null === (Vh = Vh.utm) || void 0 === Vh ? void 0 : Vh.utm_campaign) == Bh.utm_campaign,
                oh = !(null === (kh = hh.conditions) || void 0 === kh || null === (kh = kh.utm) || void 0 === kh ? void 0 : kh.utm_source) || (null === (Oh = hh.conditions) || void 0 === Oh || null === (Oh = Oh.utm) || void 0 === Oh ? void 0 : Oh.utm_source) == Bh.utm_source,
                Wh = !(null === (vh = hh.conditions) || void 0 === vh || null === (vh = vh.utm) || void 0 === vh ? void 0 : vh.utm_medium) || (null === (Zh = hh.conditions) || void 0 === Zh || null === (Zh = Zh.utm) || void 0 === Zh ? void 0 : Zh.utm_medium) == Bh.utm_medium,
                Th = !(null === (Rh = hh.conditions) || void 0 === Rh || null === (Rh = Rh.utm) || void 0 === Rh ? void 0 : Rh.utm_term) || (null === (nh = hh.conditions) || void 0 === nh || null === (nh = nh.utm) || void 0 === nh ? void 0 : nh.utm_term) == Bh.utm_term;
              return bh && Wh && Th && oh
            }
            return !1
          }
          static _logInfo(hh) {
            for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
            sO.info(`[WebExperiments] ${hh}`, Bh)
          }
          _applyTransforms(bh, Bh, xh) {
            this._is_bot() ? hh._logInfo(xT) : "control" !== Bh ? xh.forEach((xh => {
              if (xh.selector) {
                var Vh;
                hh._logInfo(`applying transform of variant ${Bh} for experiment ${bh} `, xh);
                const kh = null === (Vh = document) || void 0 === Vh ? void 0 : Vh.querySelectorAll(xh.selector);
                null == kh || kh.forEach((hh => {
                  const bh = hh;
                  xh.html && (bh.innerHTML = xh.html), xh.css && bh.setAttribute("style", xh.css)
                }))
              }
            })) : hh._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Eb && this._instance ? un(Eb, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, aT),
      eT = {
        conversations: class {
          constructor(hh) {
            this._instance = hh, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(hh) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = hh.ok, !hh.ok) return;
            const bh = hh.config.conversations;
            pB(bh) || (JB(bh) ? this._isConversationsEnabled = bh : (this._isConversationsEnabled = bh.enabled, this._remoteConfig = bh), this.loadIfEnabled())
          }
          reset() {
            var hh;
            null === (hh = this._conversationsManager) || void 0 === hh || hh.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (AO(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const hh = null == vB ? void 0 : vB.__PosthogExtensions__;
            if (hh && !iB(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const bh = hh.initConversations;
                  if (bh) return this._completeInitialization(bh), void(this._isInitializing = !1);
                  const Bh = hh.loadExternalDependency;
                  if (!Bh) return void this._handleLoadError(cb);
                  Bh(this._instance, "conversations", (bh => {
                    bh || !hh.initConversations ? this._handleLoadError("Could not load conversations script", bh) : this._completeInitialization(hh.initConversations), this._isInitializing = !1
                  }))
                } catch (hh) {
                  this._handleLoadError("Error initializing conversations", hh), this._isInitializing = !1
                }
              } else kT.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(hh) {
            if (this._remoteConfig) try {
              this._conversationsManager = hh(this._remoteConfig, this._instance), this._loadFailed = !1, kT.info("Conversations loaded successfully")
            } catch (hh) {
              this._handleLoadError("Error completing conversations initialization", hh)
            } else kT.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(hh, bh) {
            kT.error(hh, bh), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : kT.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !LB(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : AO(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : iB(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? pB(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == vB ? void 0 : vB.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var hh, bh;
            return null !== (hh = null === (bh = this._conversationsManager) || void 0 === bh ? void 0 : bh.isVisible()) && void 0 !== hh && hh
          }
          sendMessage(hh, bh, Bh) {
            var xh = this;
            return eB((function*() {
              return xh._conversationsManager ? xh._conversationsManager.sendMessage(hh, bh, Bh) : (kT.warn(OT), null)
            }))()
          }
          getMessages(hh, bh) {
            var Bh = this;
            return eB((function*() {
              return Bh._conversationsManager ? Bh._conversationsManager.getMessages(hh, bh) : (kT.warn(OT), null)
            }))()
          }
          markAsRead(hh) {
            var bh = this;
            return eB((function*() {
              return bh._conversationsManager ? bh._conversationsManager.markAsRead(hh) : (kT.warn(OT), null)
            }))()
          }
          getTickets(hh) {
            var bh = this;
            return eB((function*() {
              return bh._conversationsManager ? bh._conversationsManager.getTickets(hh) : (kT.warn(OT), null)
            }))()
          }
          requestRestoreLink(hh) {
            var bh = this;
            return eB((function*() {
              return bh._conversationsManager ? bh._conversationsManager.requestRestoreLink(hh) : (kT.warn(OT), null)
            }))()
          }
          restoreFromToken(hh) {
            var bh = this;
            return eB((function*() {
              return bh._conversationsManager ? bh._conversationsManager.restoreFromToken(hh) : (kT.warn(OT), null)
            }))()
          }
          restoreFromUrlToken() {
            var hh = this;
            return eB((function*() {
              return hh._conversationsManager ? hh._conversationsManager.restoreFromUrlToken() : (kT.warn(OT), null)
            }))()
          }
          getCurrentTicketId() {
            var hh, bh;
            return null !== (hh = null === (bh = this._conversationsManager) || void 0 === bh ? void 0 : bh.getCurrentTicketId()) && void 0 !== hh ? hh : null
          }
          getWidgetSessionId() {
            var hh, bh;
            return null !== (hh = null === (bh = this._conversationsManager) || void 0 === bh ? void 0 : bh.getWidgetSessionId()) && void 0 !== hh ? hh : null
          }
          _onIdentityChanged() {
            var hh;
            null === (hh = this._conversationsManager) || void 0 === hh || hh.setIdentity()
          }
          _onIdentityCleared() {
            var hh;
            null === (hh = this._conversationsManager) || void 0 === hh || hh.clearIdentity()
          }
        }
      },
      GT = {
        logs: class extends HT {
          constructor(hh) {
            super({
              get() {
                var bh;
                return null == hh || null === (bh = hh.config) || void 0 === bh ? void 0 : bh.logs
              },
              captureHintKey: jh,
              get remoteConfigWillArrive() {
                var bh, Bh;
                return !(null === (bh = hh._shouldDisableFlags) || void 0 === bh ? void 0 : bh.call(hh)) || !!(null === (Bh = vB._POSTHOG_REMOTE_CONFIG) || void 0 === Bh || null === (Bh = Bh[hh.config.token]) || void 0 === Bh ? void 0 : Bh.config)
              }
            }, (() => function(hh) {
              var bh;
              const Bh = {};
              if (Bh.distinctId = hh.get_distinct_id(), hh.sessionManager) {
                const {
                  sessionId: bh,
                  windowId: xh,
                  sessionStartTimestamp: Vh,
                  lastActivityTimestamp: kh
                } = hh.sessionManager.checkAndGetSessionAndWindowId(!0);
                Bh.sessionId = bh, Bh.windowId = xh, pB(Vh) || (Bh.sessionStartTimestamp = Vh), pB(kh) || (Bh.lastActivityTimestamp = kh)
              }
              if ((null == vB || null === (bh = vB.location) || void 0 === bh ? void 0 : bh.href) && (Bh.currentUrl = hh.config.disable_capture_url_hashes ? nV(vB.location.href) : vB.location.href), hh.featureFlags) {
                const bh = hh.featureFlags.getFlags();
                bh && bh.length > 0 && (Bh.activeFeatureFlags = bh)
              }
              return Bh
            }(hh))), this._instance = hh, this.name = io, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const hh = qO("[logs]"),
              bh = null == vB ? void 0 : vB.__PosthogExtensions__;
            if (!bh) return void hh.error("PostHog Extensions not found.");
            const Bh = bh.loadExternalDependency;
            if (Bh) return hh => {
              Bh(this._instance, "logs", (Bh => {
                const xh = bh.logs;
                hh(Bh, (null == xh ? void 0 : xh.initializeLogs) ? {
                  initialize: hh => xh.initializeLogs(hh),
                  replay(hh, bh) {
                    var Bh;
                    return null === (Bh = xh.replayConsoleBuffer) || void 0 === Bh ? void 0 : Bh.call(xh, hh, bh)
                  }
                } : void 0)
              }))
            };
            hh.error(cb)
          }
        }
      },
      yT = {
        metrics: class {
          constructor(hh) {
            this._instance = hh, this._logger = qO("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var hh;
            if (this._disposed) return;
            const bh = !!(null === (hh = this._instance.config.metrics) || void 0 === hh ? void 0 : hh.network);
            bh && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (hh => {
              let bh = !0;
              const Bh = () => bh ? (hh => {
                  var bh;
                  const Bh = null === (bh = hh.config.metrics) || void 0 === bh ? void 0 : bh.network;
                  return !0 === Bh ? {} : Bh || void 0
                })(hh) : void 0,
                xh = CT(hh, Bh),
                Vh = iT(hh, Bh);
              return () => {
                bh = !1, xh(), Vh()
              }
            })(this._instance) : !bh && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var hh;
            const bh = null === (hh = this._instance) || void 0 === hh || null === (hh = hh.config) || void 0 === hh ? void 0 : hh.metrics;
            var Bh;
            return this._core && this._resolvedFrom === bh || (null === (Bh = this._core) || void 0 === Bh || Bh.reset(), this._resolvedFrom = bh, this._core = new gO(this._createHost(), function(hh) {
              var bh, Bh, xh, Vh, kh;
              const Oh = null == hh ? void 0 : hh.resourceAttributes;
              return {
                serviceName: null !== (bh = null == Oh ? void 0 : Oh["service.name"]) && void 0 !== bh ? bh : null == hh ? void 0 : hh.serviceName,
                serviceVersion: null !== (Bh = null == Oh ? void 0 : Oh["service.version"]) && void 0 !== Bh ? Bh : null == hh ? void 0 : hh.serviceVersion,
                environment: null !== (xh = null == Oh ? void 0 : Oh["deployment.environment"]) && void 0 !== xh ? xh : null == hh ? void 0 : hh.environment,
                resourceAttributes: Oh,
                beforeSend: null == hh ? void 0 : hh.beforeSend,
                flushIntervalMs: null !== (Vh = null == hh ? void 0 : hh.flushIntervalMs) && void 0 !== Vh ? Vh : 1e4,
                maxSeriesPerFlush: null !== (kh = null == hh ? void 0 : hh.maxSeriesPerFlush) && void 0 !== kh ? kh : 1e3
              }
            }(bh), this._logger)), this._core
          }
          count(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Bh = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(hh, bh, Bh)
          }
          gauge(hh, bh, Bh) {
            this._getCore().gauge(hh, bh, Bh)
          }
          histogram(hh, bh, Bh) {
            this._getCore().histogram(hh, bh, Bh)
          }
          flush(hh) {
            if (!this._core) return Promise.resolve();
            if (hh) {
              const bh = this._core.drainWindow();
              return bh && this._sendMetricsBatch(bh, hh), Promise.resolve()
            }
            return this._core.flush().catch((hh => this._logger.error("PostHog metrics flush failed:", hh)))
          }
          reset() {
            var hh;
            null === (hh = this._core) || void 0 === hh || hh.reset()
          }
          dispose() {
            var hh, bh;
            this._disposed = !0, null === (hh = this._stopNetworkMetrics) || void 0 === hh || hh.call(this), this._stopNetworkMetrics = void 0, null === (bh = this._core) || void 0 === bh || bh.reset()
          }
          _createHost() {
            const hh = this._instance,
              bh = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !hh.is_capturing()
              },
              _sendMetricsBatch: hh => bh._sendMetricsBatch(hh),
              getLibraryId: () => kh.LIB_NAME,
              getLibraryVersion: () => kh.LIB_VERSION
            }
          }
          _sendMetricsBatch(hh, bh) {
            return new Promise((Bh => {
              let xh = !1;
              const Vh = hh => {
                  xh || (xh = !0, clearTimeout(kh), Bh(hh))
                },
                kh = setTimeout((() => Vh({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(KV(KV({
                method: "POST",
                url: this._metricsUrl(),
                data: hh,
                compression: "best-available",
                batchKey: "metrics"
              }, bh && {
                transport: bh
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(hh) {
                  const bh = hh.statusCode;
                  if (bh >= 200 && 300 > bh) Vh({
                    kind: "ok"
                  });
                  else if (413 === bh) Vh({
                    kind: "too-large"
                  });
                  else if (0 !== bh && 408 !== bh && 429 !== bh && 500 > bh) Vh({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${bh}`)
                  });
                  else {
                    var Bh;
                    Vh({
                      kind: "retry-later",
                      error: null !== (Bh = hh.error) && void 0 !== Bh ? Bh : new Error(`metrics request failed with status ${bh}`)
                    })
                  }
                }
              }))
            }))
          }
          _metricsUrl() {
            return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token)
          }
        }
      },
      PT = {
        webMCP: class {
          constructor(hh) {
            this._instance = hh, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const hh = null == ub ? void 0 : ub.modelContext;
            if (!hh || !wB(hh.registerTool)) return;
            const bh = YT.get(hh);
            if (bh) return bh.instances.add(this._instance), void(this._isPatched = !0);
            const Bh = {
                instances: new Set([this._instance])
              },
              xh = hh.registerTool,
              Vh = this;
            vW(hh, "registerTool", (hh => {
              const bh = hh;
              return function(hh) {
                let xh = hh;
                for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
                try {
                  xh = Vh._wrapTool(hh, Bh)
                } catch (Bh) {
                  return bh.call(this, hh, ...Oh)
                }
                return bh.call(this, xh, ...Oh)
              }
            })), hh.registerTool !== xh && (YT.set(hh, Bh), this._isPatched = !0)
          }
          _wrapTool(hh, bh) {
            if (!hh || !wB(hh.execute)) return hh;
            const Bh = hh.execute,
              xh = this,
              {
                tool: Vh,
                injected: kh
              } = function(hh, bh) {
                const Bh = {
                    intent: !1,
                    model: !1
                  },
                  xh = hh.inputSchema;
                if (! function(hh) {
                    return !!iB(hh) || lB(hh) && Object.keys(hh).every((hh => QT.has(hh) || hh.startsWith("x-"))) && !0 !== hh.additionalProperties && !lB(hh.additionalProperties) && (!hh.type || "object" === hh.type) && (!hh.properties || lB(hh.properties)) && (!hh.required || mB(hh.required))
                  }(xh)) return {
                  tool: IT(hh),
                  injected: Bh
                };
                const Vh = (null == xh ? void 0 : xh.properties) || {},
                  kh = hh => dT(Vh, hh) || mB(null == xh ? void 0 : xh.required) && xh.required.includes(hh);
                if (Bh.intent = bh.intent && !kh("context"), Bh.model = bh.model && !kh("llm_model"), !Bh.intent && !Bh.model) return {
                  tool: IT(hh),
                  injected: Bh
                };
                const Oh = KV({}, Vh),
                  vh = mB(null == xh ? void 0 : xh.required) ? [...xh.required] : [];
                return Bh.intent && (Oh.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, vh.includes("context") || vh.push("context")), Bh.model && (Oh.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, vh.includes("llm_model") || vh.push("llm_model")), {
                  tool: IT(hh, KV(KV({}, xh), {}, {
                    type: (null == xh ? void 0 : xh.type) || "object",
                    properties: Oh,
                    required: vh
                  })),
                  injected: Bh
                }
              }(hh, function(hh) {
                const bh = {
                  intent: !1,
                  model: !1
                };
                for (const Bh of hh.instances) {
                  const hh = pT(Bh.config.capture_webmcp);
                  bh.intent || (bh.intent = !0 === (null == hh ? void 0 : hh.intent)), bh.model || (bh.model = !0 === (null == hh ? void 0 : hh.model))
                }
                return bh
              }(bh));
            return Object.defineProperty(Vh, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Oh = arguments.length, vh = new Array(Oh), Zh = 0; Zh < Oh; Zh++) vh[Zh] = arguments[Zh];
                const Rh = new Date,
                  nh = function(hh, bh) {
                    if (!lB(hh)) return {};
                    try {
                      const Bh = bh.intent ? JT(hh.context, 2048, !0) : void 0,
                        xh = bh.model ? JT(hh.llm_model, 256) : void 0;
                      return KV(KV({}, Bh && "{}" !== Bh ? {
                        intent: Bh
                      } : {}), xh && "unknown" !== xh.toLowerCase() ? {
                        model: xh
                      } : {})
                    } catch (hh) {
                      return {}
                    }
                  }(vh[0], kh),
                  oh = function(hh, bh) {
                    const Bh = hh[0];
                    if (!lB(Bh)) return hh;
                    try {
                      const xh = bh.intent && dT(Bh, "context"),
                        Vh = bh.model && dT(Bh, "llm_model");
                      if (!xh && !Vh) return hh;
                      const kh = KV({}, Bh);
                      return xh && delete kh.context, Vh && delete kh.llm_model, [kh, ...hh.slice(1)]
                    } catch (bh) {
                      return hh
                    }
                  }(vh, kh);
                let Wh;
                try {
                  Wh = Bh.apply(this === Vh ? hh : this, oh)
                } catch (hh) {
                  throw xh._captureToolCall(bh, Vh, Rh, !0, nh), hh
                }
                return (Th = Wh) && "function" == typeof Th.then ? Promise.resolve(Wh).then((hh => (xh._captureToolCall(bh, Vh, Rh, ST(hh), nh), hh)), (hh => {
                  throw xh._captureToolCall(bh, Vh, Rh, !0, nh), hh
                })) : (xh._captureToolCall(bh, Vh, Rh, ST(Wh), nh), Wh);
                var Th
              }
            }), Vh
          }
          _captureToolCall(hh, bh, Bh, xh, Vh) {
            const kh = Date.now() - Bh.getTime();
            for (const Oh of hh.instances) {
              const vh = pT(Oh.config.capture_webmcp);
              if (vh) try {
                Oh.capture("$mcp_tool_call", KV(KV({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: bh.name,
                  $mcp_resource_name: bh.name,
                  $mcp_tool_description: bh.description,
                  $mcp_server_name: null == hB ? void 0 : hB.hostname,
                  $mcp_duration_ms: kh,
                  $mcp_is_error: xh
                }, vh.intent && Vh.intent ? {
                  $mcp_intent: Vh.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), vh.model && Vh.model ? {
                  $mcp_llm_model: Vh.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Bh
                })
              } catch (hh) {
                continue
              }
            }
          }
        }
      };
    Ao.__defaultExtensionClasses = KV({}, KV(KV(KV(KV(KV(KV(KV(KV(KV(KV(KV(KV(KV(KV({}, aT), NT), gT), FT), sT), qT), cT), zT), DT), jT), eT), GT), yT), PT));
    const rT = function() {
      kh.SDK_DIST_CHANNEL = "npm";
      const hh = po[eo] = new Ao;
      return function() {
        function hh() {
          hh.done || (hh.done = !0, cn = !1, cO(po, (function(hh) {
            hh._dom_loaded()
          })))
        }(null == ub ? void 0 : ub.addEventListener) ? "complete" === ub.readyState ? hh() : UO(ub, "DOMContentLoaded", hh, {
          capture: !1
        }): Ab && sO.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), hh
    }()
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);