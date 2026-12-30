export const id = 336;
export const ids = [336];
export const modules = {
  43368: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => PS,
      i: () => Bm
    });
    const sw = "0.9.4",
      Kw = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: sw
      };
    var ow = Kw;
    const vw = "$early_access_features",
      Ow = "$active_feature_flags",
      Ww = "$feature_flag_details",
      Sw = "$feature_flag_errors",
      Cw = "$feature_flag_evaluated_at",
      Hw = "$feature_flag_request_id",
      bw = "$minimal_flag_called_events",
      mw = "$enabled_feature_flags",
      Dw = "$stored_group_properties",
      Yw = "$stored_person_properties",
      tw = "$flag_call_reported",
      Mw = "$flag_call_reported_session_id",
      nw = "$feature_flag_payloads",
      Vw = "$override_feature_flags",
      Iw = "$override_feature_flag_payloads",
      Nw = "visibilitychange",
      Pw = "$people_distinct_id",
      yw = "distinct_id",
      Ew = "$device_id",
      fw = "$device_model",
      Jw = "__alias",
      pw = "__cmpns",
      Tw = "$fbc",
      Uw = "$fbc_persistence",
      iw = "$fbp",
      aw = "$fbp_persistence",
      Aw = "__timers",
      jw = "$autocapture_disabled_server_side",
      hw = "$heatmaps_enabled_server_side",
      qw = "$exception_capture_enabled_server_side",
      uw = "$error_tracking_suppression_rules",
      rw = "$error_tracking_capture_extension_exceptions",
      lw = "$web_vitals_enabled_server_side",
      kw = "$dead_clicks_enabled_server_side",
      Qw = "$product_tours_enabled_server_side",
      Rw = "$logs_capture_enabled_server_side",
      zw = "$web_vitals_allowed_metrics",
      ew = "$session_recording_remote_config",
      Gw = "$session_recording_enabled_server_side",
      Fw = "$replay_sample_rate",
      Zw = "$replay_override_sampling",
      Xw = "$replay_override_linked_flag",
      Bw = "$replay_override_url_trigger",
      Lw = "$replay_override_event_trigger",
      gw = "$sesid",
      wd = "$session_is_sampled",
      dd = "$session_past_minimum_duration",
      xd = "$session_recording_url_trigger_activated_session",
      sd = "$session_recording_event_trigger_activated_session",
      Kd = "$debug_first_full_snapshot_timestamp",
      od = "$sess_rec_flush_size",
      vd = "$groups",
      Od = "$surveys",
      Wd = "$surveys_loaded_at",
      Sd = "$surveys_activated",
      Cd = "$surveys_activated_session",
      Hd = "$surveys_activated_timestamps",
      bd = "ph_product_tours",
      md = "$product_tours_activated",
      Dd = "$product_tours_activated_session",
      Yd = "$conversations_widget_session_id",
      td = "$conversations_ticket_id",
      cd = "$conversations_widget_state",
      Md = "$conversations_user_traits",
      nd = "$user_state",
      Vd = "$client_session_props",
      Id = "$capture_rate_limit",
      Nd = "$initial_campaign_params",
      Pd = "$initial_referrer_info",
      yd = "$initial_person_info",
      Ed = "$epp",
      fd = "$posthog_cookieless",
      Jd = "$cookieless_mode",
      pd = "$sdk_debug_extensions_init_method",
      Td = "$sdk_debug_extensions_init_time_ms",
      Ud = "$sdk_debug_recording_script_not_loaded",
      Ad = "$sdk_debug_replay_stale_config",
      jd = "$sdk_debug_replay_event_trigger_status",
      hd = "$sdk_debug_replay_linked_flag_trigger_status",
      qd = "$sdk_debug_replay_matched_recording_trigger_groups",
      ud = "$sdk_debug_replay_pending_trigger_conditions",
      rd = "$sdk_debug_replay_remote_trigger_matching_config",
      ld = "$sdk_debug_replay_trigger_groups_count",
      kd = "$sdk_debug_replay_url_trigger_status",
      Qd = "$session_recording_start_reason",
      Rd = "PostHog loadExternalDependency extension not found.",
      zd = "anonymous",
      ed = "identified",
      Gd = "identified_only",
      Fd = "beforeunload",
      Zd = "$pageview",
      Xd = "$pageleave",
      Bd = "$identify",
      Ld = "$groupidentify",
      gd = "u" > typeof window ? window : void 0,
      wx = "u" > typeof globalThis ? globalThis : gd,
      dx = null == wx ? void 0 : wx.navigator,
      xx = null == wx ? void 0 : wx.document,
      sx = null == wx ? void 0 : wx.location,
      Kx = null == wx ? void 0 : wx.fetch,
      ox = (null == wx ? void 0 : wx.XMLHttpRequest) && "withCredentials" in new wx.XMLHttpRequest ? wx.XMLHttpRequest : void 0,
      vx = null == wx ? void 0 : wx.AbortController,
      Ox = null == wx ? void 0 : wx.CompressionStream,
      Wx = null == dx ? void 0 : dx.userAgent,
      Sx = "undefined" != typeof globalThis ? globalThis : gd;
    Sx && "undefined" == typeof self && (Sx.self = Sx), Sx && "undefined" == typeof File && (Sx.File = function() {});
    const Cx = null != gd ? gd : {};
    var Hx = function(ww) {
        return ww.AnonymousId = "anonymous_id", ww.DistinctId = "distinct_id", ww.Props = "props", ww.EnablePersonProcessing = "enable_person_processing", ww.PersonMode = "person_mode", ww.FeatureFlagDetails = "feature_flag_details", ww.FeatureFlags = "feature_flags", ww.FeatureFlagPayloads = "feature_flag_payloads", ww.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ww.BootstrapFeatureFlags = "bootstrap_feature_flags", ww.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ww.OverrideFeatureFlags = "override_feature_flags", ww.Queue = "queue", ww.AiQueue = "ai_queue", ww.AiCaptureQueue = "ai_capture_queue", ww.LogsQueue = "logs_queue", ww.OptedOut = "opted_out", ww.SessionId = "session_id", ww.SessionStartTimestamp = "session_start_timestamp", ww.SessionLastTimestamp = "session_timestamp", ww.PersonProperties = "person_properties", ww.GroupProperties = "group_properties", ww.InstalledAppBuild = "installed_app_build", ww.InstalledAppVersion = "installed_app_version", ww.SessionReplay = "session_replay", ww.PushRegistered = "push_registered", ww.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ww.SurveyLastSeenDate = "survey_last_seen_date", ww.SurveysInProgress = "surveys_in_progress", ww.SurveysSeen = "surveys_seen", ww.Surveys = "surveys", ww.RemoteConfig = "remote_config", ww.FlagsEndpointWasHit = "flags_endpoint_was_hit", ww.DeviceId = "device_id", ww
      }({}),
      bx = function(ww) {
        return ww.GZipJS = "gzip-js", ww.Base64 = "base64", ww
      }({});
    const mx = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Dx = ["token"];

    function Yx(ww, dw) {
      return -1 !== ww.indexOf(dw)
    }
    const tx = function(ww) {
        return ww.trim()
      },
      cx = function(ww) {
        return ww.replace(/^\$/, "")
      };

    function Mx(ww) {
      var dw;
      const xw = [];
      return null !== (dw = JSON.stringify(ww, (function(ww, dw) {
        if ("bigint" == typeof dw) return dw.toString();
        if ("function" != typeof dw && "symbol" != typeof dw) {
          if (dw instanceof Error) return {
            name: dw.name,
            message: dw.message,
            stack: dw.stack
          };
          if (dw && "object" == typeof dw) {
            for (; xw.length > 0 && xw[xw.length - 1] !== this;) xw.pop();
            if (xw.includes(dw)) return "[Circular]";
            xw.push(dw)
          }
          return dw
        }
      }))) && void 0 !== dw ? dw : "null"
    }
    const nx = Object.prototype,
      Vx = nx.hasOwnProperty,
      Ix = nx.toString,
      Nx = Array.isArray || function(ww) {
        return "[object Array]" === Ix.call(ww)
      },
      Px = ww => "function" == typeof ww,
      yx = ww => ww === Object(ww) && !Nx(ww),
      Ex = ww => {
        if (yx(ww)) {
          for (const dw in ww)
            if (Vx.call(ww, dw)) return !1;
          return !0
        }
        return !1
      },
      fx = ww => void 0 === ww,
      Jx = ww => "[object String]" == Ix.call(ww),
      px = ww => Jx(ww) && 0 === ww.trim().length,
      Tx = ww => null === ww,
      Ux = ww => fx(ww) || Tx(ww),
      ix = ww => "[object Number]" == Ix.call(ww) && ww == ww,
      ax = ww => ix(ww) && ww > 0,
      Ax = ww => "[object Boolean]" === Ix.call(ww),
      jx = ww => Yx(mx, ww),
      hx = ww => Yx(Dx, ww);

    function qx(ww) {
      return null === ww || "object" != typeof ww
    }

    function ux(ww, dw) {
      return {}.toString.call(ww) === `[object ${dw}]`
    }

    function rx(ww) {
      switch ({}.toString.call(ww)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return kx(ww, Error)
      }
    }

    function lx(ww) {
      return "u" > typeof Event && kx(ww, Event)
    }

    function kx(ww, dw) {
      try {
        return ww instanceof dw
      } catch (ww) {
        return !1
      }
    }
    const Qx = [!0, "true", 1, "1", "yes"],
      Rx = ww => Yx(Qx, ww),
      zx = [!1, "false", 0, "0", "no"];

    function ex(ww, dw, xw, sw, Kw, ow, vw) {
      try {
        var Ow = ww[ow](vw),
          Ww = Ow.value
      } catch (ww) {
        return void xw(ww)
      }
      Ow.done ? dw(Ww) : Promise.resolve(Ww).then(sw, Kw)
    }

    function Gx(ww) {
      return function() {
        var dw = this,
          xw = arguments;
        return new Promise((function(sw, Kw) {
          var ow = ww.apply(dw, xw);

          function vw(ww) {
            ex(ow, sw, Kw, vw, Ow, "next", ww)
          }

          function Ow(ww) {
            ex(ow, sw, Kw, vw, Ow, "throw", ww)
          }
          vw(void 0)
        }))
      }
    }
    const Fx = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Zx = new Map,
      Xx = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ww) return !1;
        const xw = function(ww, dw) {
            let xw = "";
            for (let sw = 0; dw.length > sw; sw++) {
              const ww = dw[sw];
              xw += ww.length + ":" + ww
            }
            return ww.length + ":" + ww + "|" + dw.length + ":" + xw
          }(ww, dw),
          sw = Zx.get(xw);
        if (void 0 !== sw) return sw;
        const Kw = ww.toLowerCase(),
          ow = Fx.concat(dw).some((ww => -1 !== Kw.indexOf(ww.toLowerCase())));
        return 256 > Zx.size || Zx.clear(), Zx.set(xw, ow), ow
      };

    function Bx(ww, dw, xw, sw, Kw) {
      return dw > xw && (sw.warn("min cannot be greater than max."), dw = xw), ix(ww) ? ww > xw ? (sw.warn(" cannot be  greater than max: " + xw + ". Using max value instead."), xw) : dw > ww ? (sw.warn(" cannot be less than min: " + dw + ". Using min value instead."), dw) : ww : (sw.warn(" must be a number. using max or fallback. max: " + xw + ", fallback: " + Kw), Bx(null != Kw ? Kw : xw, dw, xw, sw))
    }
    var Lx = class {
      constructor(ww) {
        this._buckets = {}, this._onBucketRateLimited = ww._onBucketRateLimited, this._bucketSize = Bx(ww.bucketSize, 0, 100, ww._logger), this._refillRate = Bx(ww.refillRate, 0, this._bucketSize, ww._logger), this._refillInterval = Bx(ww.refillInterval, 0, 864e5, ww._logger)
      }
      _applyRefill(ww, dw) {
        const xw = Math.floor((dw - ww.lastAccess) / this._refillInterval);
        xw > 0 && (ww.tokens = Math.min(ww.tokens + xw * this._refillRate, this._bucketSize), ww.lastAccess = ww.lastAccess + xw * this._refillInterval)
      }
      consumeRateLimit(ww) {
        var dw;
        const xw = Date.now(),
          sw = String(ww);
        let Kw = this._buckets[sw];
        return Kw ? this._applyRefill(Kw, xw) : (Kw = {
          tokens: this._bucketSize,
          lastAccess: xw
        }, this._buckets[sw] = Kw), 0 === Kw.tokens || (Kw.tokens--, 0 === Kw.tokens && (null === (dw = this._onBucketRateLimited) || void 0 === dw || dw.call(this, ww)), 0 === Kw.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const gx = "Mobile",
      ws = "Android",
      ds = "Tablet",
      xs = "Android Tablet",
      ss = "iPad",
      Ks = "Apple Watch",
      os = "Safari",
      vs = "BlackBerry",
      Os = "Samsung Internet",
      Ws = "Chrome",
      Ss = "Chrome iOS",
      Cs = "Internet Explorer",
      Hs = "Internet Explorer Mobile",
      bs = "Opera",
      ms = "Microsoft Edge",
      Ds = "Firefox",
      Ys = "Firefox iOS",
      ts = "Nintendo",
      cs = "PlayStation",
      Ms = "Xbox",
      ns = "Android Mobile",
      Vs = "Mobile Safari",
      Is = "Windows",
      Ns = "Windows Phone",
      Ps = "Nokia",
      ys = "Ouya",
      Es = "Generic " + gx.toLowerCase(),
      fs = "Generic " + ds.toLowerCase(),
      ps = "Konqueror",
      Ts = "Oculus Browser",
      Us = "Vivaldi",
      as = "Yandex",
      As = "Whale",
      hs = "DuckDuckGo",
      qs = "Pale Moon",
      us = "Waterfox",
      rs = "Brave",
      ls = "Claude",
      ks = "Codex",
      Qs = "ChatGPT",
      Rs = "Google Search App",
      zs = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      es = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Gs = new RegExp(Ms, "i"),
      Fs = new RegExp("PlayStation \\w+", "i"),
      Zs = new RegExp("Nintendo \\w+", "i"),
      Xs = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Bs = {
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
      Ls = function(ww, dw, xw, sw) {
        dw = dw || "";
        const Kw = function(ww) {
          return (null == ww ? void 0 : ww.brave) ? rs : null
        }(xw);
        return Kw || ((null == sw ? void 0 : sw.detectGoogleSearchApp) && Yx(ww, "GSA/") ? Rs : Yx(ww, " OPR/") && Yx(ww, "Mini") ? "Opera Mini" : Yx(ww, " OPR/") ? bs : Xs.test(ww) ? vs : Yx(ww, "IEMobile") || Yx(ww, "WPDesktop") ? Hs : Yx(ww, "OculusBrowser") ? Ts : Yx(ww, "SamsungBrowser") ? Os : Yx(ww, "Edge") || Yx(ww, "Edg/") ? ms : Yx(ww, "Vivaldi/") ? Us : Yx(ww, "YaBrowser/") ? as : Yx(ww, "Whale/") ? As : Yx(ww, "DuckDuckGo/") || Yx(ww, "Ddg/") ? hs : Yx(ww, "Claude/") ? ls : Yx(ww, "Codex/") ? ks : Yx(ww, "ChatGPT/") ? Qs : Yx(ww, "FBIOS") ? "Facebook Mobile" : Yx(ww, "UCWEB") || Yx(ww, "UCBrowser") ? "UC Browser" : Yx(ww, "CriOS") ? Ss : Yx(ww, "CrMo") || Yx(ww, Ws) ? Ws : Yx(ww, ws) && Yx(ww, os) ? ns : Yx(ww, "FxiOS") ? Ys : Yx(ww.toLowerCase(), ps.toLowerCase()) ? ps : Yx(ww, "Brave/") ? rs : ((ww, dw) => dw && Yx(dw, "Apple") || function(ww) {
          return Yx(ww, os) && !Yx(ww, Ws) && !Yx(ww, ws)
        }(ww))(ww, dw) ? Yx(ww, gx) ? Vs : os : Yx(ww, "PaleMoon/") ? qs : Yx(ww, "Waterfox/") ? us : Yx(ww, Ds) ? Ds : Yx(ww, "MSIE") || Yx(ww, "Trident/") ? Cs : Yx(ww, "Gecko") ? Ds : "")
      },
      gs = {
        [Hs]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [ms]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Ws]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Ss]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [os]: [zs],
        [Vs]: [zs],
        [bs]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Ds]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Ys]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [ps]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [vs]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), zs],
        [ns]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Os]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ts]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Us]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [as]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [As]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [rs]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [ls]: [es],
        [ks]: [es],
        [Qs]: [es],
        [hs]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [qs]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [us]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Rs]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Cs]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      wK = function(ww, dw, xw, sw) {
        const Kw = Ls(ww, dw, xw, sw),
          ow = gs[Kw];
        if (fx(ow)) return null;
        for (let vw = 0; ow.length > vw; vw++) {
          const dw = ww.match(ow[vw]);
          if (dw) return parseFloat(dw[dw.length - 2])
        }
        return null
      },
      dK = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ww => [Ms, ww && ww[1] || ""]],
        [new RegExp(ts, "i"), [ts, ""]],
        [new RegExp(cs, "i"), [cs, ""]],
        [Xs, [vs, ""]],
        [new RegExp(Is, "i"), (ww, dw) => {
          if (/Phone/.test(dw) || /WPDesktop/.test(dw)) return [Ns, ""];
          if (new RegExp(gx).test(dw) && !/IEMobile\b/.test(dw)) return ["Windows Mobile", ""];
          const xw = /Windows NT ([0-9.]+)/i.exec(dw);
          if (xw && xw[1]) {
            let ww = Bs[xw[1]] || "";
            return /arm/i.test(dw) && (ww = "RT"), [Is, ww]
          }
          return [Is, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ww => ww && ww[3] ? ["iOS", [ww[3], ww[4], ww[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ww => {
          let dw = "";
          return ww && ww.length >= 3 && (dw = fx(ww[2]) ? ww[3] : ww[2]), ["watchOS", dw]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ww => ww && ww[2] ? [ws, [ww[2], ww[3], ww[4] || "0"].join(".")] : [ws, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ww => {
          const dw = ["Mac OS X", ""];
          return ww && ww[1] && (dw[1] = [ww[1], ww[2], ww[3] || "0"].join(".")), dw
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      xK = function(ww) {
        for (let dw = 0; dK.length > dw; dw++) {
          const [xw, sw] = dK[dw], Kw = xw.exec(ww), ow = Kw && (Px(sw) ? sw(Kw, ww) : sw);
          if (ow) return ow
        }
        return ["", ""]
      },
      sK = function(ww) {
        return Zs.test(ww) ? ts : Fs.test(ww) ? cs : Gs.test(ww) ? Ms : new RegExp(ys, "i").test(ww) ? ys : new RegExp("(Windows Phone|WPDesktop)", "i").test(ww) ? Ns : /iPad/.test(ww) ? ss : /iPod/.test(ww) ? "iPod Touch" : /iPhone/.test(ww) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ww) ? Ks : Xs.test(ww) ? vs : /(kobo)\s(ereader|touch)/i.test(ww) ? "Kobo" : new RegExp(Ps, "i").test(ww) ? Ps : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ww) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ww) ? "Kindle Fire" : /(Android|ZTE)/i.test(ww) ? new RegExp(gx).test(ww) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ww) || /pixel[\daxl ]{1,6}/i.test(ww) && !/pixel c/i.test(ww) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ww) || /lmy47v/i.test(ww) && !/QTAQZ3/i.test(ww) ? ws : xs : new RegExp("(pda|Mobile)", "i").test(ww) ? Es : new RegExp(ds, "i").test(ww) && !new RegExp("Tablet pc", "i").test(ww) ? fs : ""
      },
      KK = function(ww, dw) {
        var xw;
        const sw = sK(ww);
        return sw === ss || sw === xs || "Kobo" === sw || "Kindle Fire" === sw || sw === fs ? ds : sw === ts || sw === Ms || sw === cs || sw === ys ? "Console" : sw === Ks ? "Wearable" : sw ? gx : "Android" === (null == dw ? void 0 : dw.userAgentDataPlatform) && (null !== (xw = null == dw ? void 0 : dw.maxTouchPoints) && void 0 !== xw ? xw : 0) > 0 ? 600 > Math.min(null !== (Kw = null == dw ? void 0 : dw.screenWidth) && void 0 !== Kw ? Kw : 0, null !== (ow = null == dw ? void 0 : dw.screenHeight) && void 0 !== ow ? ow : 0) / (null !== (vw = null == dw ? void 0 : dw.devicePixelRatio) && void 0 !== vw ? vw : 1) ? gx : ds : "Desktop";
        var Kw, ow, vw
      },
      oK = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      vK = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", oK],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", oK],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", oK],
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
      OK = "[Truncated]",
      WK = "[Unserializable]";

    function SK(ww) {
      let dw = "";
      for (let xw = 0; ww.length > xw; xw++) {
        const sw = ww.charCodeAt(xw);
        if (55296 > sw || sw > 56319) dw += 56320 > sw || sw > 57343 ? ww[xw] : "\ufffd";
        else {
          const sw = ww.charCodeAt(xw + 1);
          56320 > sw || sw > 57343 ? dw += "\ufffd" : (dw += ww[xw] + ww[xw + 1], xw++)
        }
      }
      return dw
    }

    function CK(ww, dw) {
      if (!dw) return ww;
      let xw = [];
      try {
        xw = Object.keys(dw)
      } catch (ww) {
        xw = []
      }
      for (const sw of xw) {
        let xw;
        try {
          xw = dw[sw]
        } catch (ww) {
          xw = WK
        }
        Object.defineProperty(ww, sw, {
          value: xw,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ww
    }
    Date, Date;
    const HK = 3e5;
    var bK = class {
      record(ww) {
        if ("too-large" === ww.kind) return;
        if ("retry-later" !== ww.kind) return void this.reset();
        if (!ww.retryAfterMs) return;
        const dw = this.isOpen(),
          xw = Date.now(),
          sw = Math.min(ww.retryAfterMs, HK);
        if (!dw) return this._installedAt = xw, void(this._until = xw + sw);
        this._until = Math.max(this._until, Math.min(xw + sw, this._installedAt + HK))
      }
      remainingMs() {
        const ww = Date.now();
        if (this._installedAt - 5e3 > ww) return this.reset(), 0;
        const dw = Math.min(HK, Math.max(0, this._until - ww));
        return 0 === dw && this.reset(), dw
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
    const mK = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function DK(ww, dw) {
      return "string" == typeof(xw = ww) && mK.test(xw) ? ww : dw();
      var xw
    }

    function YK(ww, dw) {
      const xw = new Error(dw);
      try {
        Object.defineProperty(xw, "name", {
          value: ww,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ww) {}
      return xw
    }

    function tK(ww) {
      return ww ? ww.split("#")[0] : ww
    }

    function cK(ww) {
      try {
        return ww()
      } catch (ww) {
        return
      }
    }

    function MK(ww, dw) {
      const xw = setTimeout(ww, dw);
      return null != xw && xw.unref && (null == xw || xw.unref()), xw
    }

    function nK(ww, dw, xw) {
      return VK.apply(this, arguments)
    }

    function VK() {
      return (VK = Gx((function*(ww, dw, xw) {
        let sw;
        try {
          return yield Promise.race([ww, new Promise(((ww, Kw) => {
            sw = MK((() => {
              try {
                null == xw || xw(), ww()
              } catch (ww) {
                Kw(ww)
              }
            }), dw)
          }))])
        } finally {
          clearTimeout(sw)
        }
      }))).apply(this, arguments)
    }

    function IK(ww) {
      return IK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, IK(ww)
    }

    function NK(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww) {
          if ("object" != IK(ww) || !ww) return ww;
          var dw = ww[Symbol.toPrimitive];
          if (void 0 !== dw) {
            var xw = dw.call(ww, "string");
            if ("object" != IK(xw)) return xw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ww)
        }(ww);
        return "symbol" == IK(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function PK(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function yK(ww) {
      for (var dw = 1; arguments.length > dw; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? PK(Object(xw), !0).forEach((function(dw) {
          NK(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : PK(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }
    let EK, fK, JK, pK;

    function TK(ww) {
      var dw;
      const xw = globalThis._posthogChunkIds,
        sw = globalThis._debugIds;
      if (!xw && !sw) return;
      const Kw = xw ? Object.keys(xw) : [],
        ow = sw ? Object.keys(sw) : [];
      if (pK && UK(xw, Kw, fK) && UK(sw, ow, JK)) return pK;
      fK = xw ? yK({}, xw) : void 0, JK = sw ? yK({}, sw) : void 0, pK = {}, null !== (dw = EK) && void 0 !== dw || (EK = {});
      const vw = (dw, xw) => {
        for (const Kw of dw) {
          const dw = xw[Kw];
          if (!dw) continue;
          const ow = null == EK ? void 0 : EK[Kw];
          if (ow) {
            pK[ow] = dw;
            continue
          }
          const vw = ww(Kw);
          for (let ww = vw.length - 1; ww >= 0; ww--) {
            var sw;
            const xw = null === (sw = vw[ww]) || void 0 === sw ? void 0 : sw.filename;
            if (xw) {
              pK[xw] = dw, EK[Kw] = xw;
              break
            }
          }
        }
      };
      return sw && vw(ow, sw), xw && vw(Kw, xw), pK
    }

    function UK(ww, dw, xw) {
      return ww && xw ? dw.length === Object.keys(xw).length && dw.every((dw => ww[dw] === xw[dw])) : ww === xw
    }
    var iK = class {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ww, this.stackParser = dw, this.modifiers = xw
      }
      buildFromUnknown(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = dw && dw.mechanism || {
            handled: !0,
            type: "generic"
          },
          sw = this.buildCoercingContext(xw, dw, 0).apply(ww),
          Kw = this.buildParsingContext(dw),
          ow = this.parseStacktrace(sw, Kw);
        return {
          $exception_list: this.convertToExceptionList(ow, xw),
          $exception_level: "error"
        }
      }
      modifyFrames(ww) {
        var dw = this;
        return Gx((function*() {
          for (const xw of ww) xw.stacktrace && xw.stacktrace.frames && Nx(xw.stacktrace.frames) && (xw.stacktrace.frames = yield dw.applyModifiers(xw.stacktrace.frames));
          return ww
        }))()
      }
      coerceFallback(ww) {
        var dw;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (dw = ww.syntheticException) || void 0 === dw ? void 0 : dw.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ww, dw) {
        var xw;
        let sw, Kw;
        if (null != ww.cause && (sw = this.parseStacktrace(ww.cause, dw)), "" != ww.stack && null != ww.stack) try {
          Kw = this.applyChunkIds(this.stackParser(ww.stack, ww.synthetic ? dw.skipFirstLines : 0), dw.chunkIdMap)
        } catch (ww) {}
        return yK(yK({}, ww), {}, {
          cause: sw,
          stack: Kw,
          errors: null === (xw = ww.errors) || void 0 === xw ? void 0 : xw.map((ww => this.parseStacktrace(ww, dw)))
        })
      }
      applyChunkIds(ww, dw) {
        return ww.map((ww => (ww.filename && dw && (ww.chunk_id = dw[ww.filename]), ww)))
      }
      applyCoercers(ww, dw) {
        for (const xw of this.coercers)
          if (xw.match(ww)) return xw.coerce(ww, dw);
        return this.coerceFallback(dw)
      }
      applyModifiers(ww) {
        var dw = this;
        return Gx((function*() {
          let xw = ww;
          for (const ww of dw.modifiers) xw = yield ww(xw);
          return xw
        }))()
      }
      convertToExceptionList(ww, dw) {
        const xw = [],
          sw = (ww, Kw, ow) => {
            var vw;
            const Ow = xw.length,
              Ww = void 0 === Kw ? yK(yK({
                type: "string" == typeof dw.type && dw.type.length > 0 ? dw.type : "generic"
              }, "boolean" == typeof dw.handled ? {
                handled: dw.handled
              } : void 0 === dw.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof dw.synthetic ? dw.synthetic : ww.synthetic,
                exception_id: Ow
              }) : {
                type: "chained",
                source: ow,
                synthetic: ww.synthetic,
                exception_id: Ow,
                parent_id: Kw
              },
              Sw = {
                type: ww.type,
                value: ww.value,
                mechanism: Ww
              };
            ww.stack && (Sw.stacktrace = {
              type: "raw",
              frames: ww.stack
            }), xw.push(Sw), ww.cause && sw(ww.cause, Ow, "cause");
            for (const dw of null !== (vw = ww.errors) && void 0 !== vw ? vw : []) sw(dw, Ow, "member")
          };
        return sw(ww), xw
      }
      buildParsingContext(ww) {
        var dw;
        return {
          chunkIdMap: TK(this.stackParser),
          skipFirstLines: null !== (dw = ww.skipFirstLines) && void 0 !== dw ? dw : 1
        }
      }
      getAggregateErrors(ww) {
        try {
          if (rx(ww)) {
            let xw = Object.getPrototypeOf(ww);
            for (let sw = 0; xw && 100 > sw; sw++) {
              var dw;
              const sw = null === (dw = Object.getOwnPropertyDescriptor(xw, "constructor")) || void 0 === dw ? void 0 : dw.value;
              if ("function" == typeof sw && "AggregateError" === sw.name) {
                const dw = ww.errors;
                return Nx(dw) ? dw : void 0
              }
              xw = Object.getPrototypeOf(xw)
            }
          }
        } catch (ww) {}
      }
      buildCoercingContext(ww, dw) {
        var xw = this;
        let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kw = 0,
          ow = 0,
          vw = !1;
        const Ow = new Set,
          Ww = [],
          Sw = {},
          Cw = function(ww, dw) {
            let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Cw = Hw(dw, sw),
              bw = Cw.apply;
            if (Cw.apply = dw => {
                Ww.push(ww);
                try {
                  return bw(dw)
                } finally {
                  Ww.pop()
                }
              }, sw > 4 || sw > 0 && -1 !== Ww.indexOf(ww)) return xw.coerceFallback(Cw);
            const mw = "object" == typeof ww && null !== ww || "function" == typeof ww;
            if (0 === sw && Kw >= 50 || mw && Ow.has(ww)) return;
            mw && Ow.add(ww), 0 === sw && Kw++;
            const Dw = xw.getAggregateErrors(ww);
            let Yw, tw;
            vw || (vw = !!Dw);
            try {
              if (Yw = xw.applyCoercers(ww, Cw), !Yw) throw Sw
            } catch (ww) {
              if (ww === Sw) return void(0 === sw && Kw--);
              if (!vw) throw ww;
              Yw = xw.coerceFallback(Cw)
            }
            if (!Dw || Kw >= 50) return Yw;
            try {
              tw = Dw.length
            } catch (ww) {
              return Yw
            }
            if (!Number.isInteger(tw) || 0 > tw || tw > 4294967295) return Yw;
            const Mw = [];
            for (let vw = 0; 50 > Kw && 1e3 > ow && tw > vw; vw++) {
              let sw;
              ow++;
              try {
                sw = Cw.next(Dw[vw])
              } catch (ww) {
                Kw++, sw = xw.coerceFallback(Hw(dw + 1))
              }
              sw && Mw.push(sw)
            }
            return yK(yK({}, Yw), {}, {
              errors: Mw
            })
          },
          Hw = function(xw) {
            let sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return yK(yK({}, dw), {}, {
              syntheticException: 0 == xw ? dw.syntheticException : void 0,
              mechanism: 0 == xw ? ww : {},
              apply(ww) {
                const dw = Cw(ww, xw, sw + 1);
                if (!dw) throw Sw;
                return dw
              },
              next: ww => Cw(ww, xw + 1)
            })
          },
          bw = Hw(sw);
        return yK(yK({}, bw), {}, {
          apply: ww => {
            var dw;
            return null !== (dw = Cw(ww, sw)) && void 0 !== dw ? dw : this.coerceFallback(bw)
          }
        })
      }
    };
    const aK = /^([a-z][a-z0-9.+-]+):/i,
      AK = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function jK(ww) {
      if (!ww || "<anonymous>" === ww) return !1;
      const dw = aK.exec(ww);
      return !dw || AK.includes(dw[1].toLowerCase())
    }

    function hK(ww, dw, xw, sw, Kw) {
      const ow = {
        platform: ww,
        filename: dw,
        function: "<anonymous>" === xw ? "?" : xw,
        in_app: jK(dw)
      };
      return fx(sw) || (ow.lineno = sw), fx(Kw) || (ow.colno = Kw), ow
    }
    const qK = (ww, dw) => {
        const xw = -1 !== ww.indexOf("safari-extension"),
          sw = -1 !== ww.indexOf("safari-web-extension");
        return xw || sw ? [-1 !== ww.indexOf("@") ? ww.split("@")[0] : "?", xw ? `safari-extension:${dw}` : `safari-web-extension:${dw}`] : [ww, dw]
      },
      uK = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      rK = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      lK = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      kK = (ww, dw) => {
        const xw = uK.exec(ww);
        if (xw) {
          const [, ww, sw, Kw] = xw;
          return hK(dw, ww, "?", +sw, +Kw)
        }
        const sw = rK.exec(ww);
        if (sw) {
          if (sw[2] && 0 === sw[2].indexOf("eval")) {
            const ww = lK.exec(sw[2]);
            ww && (sw[2] = ww[1], sw[3] = ww[2], sw[4] = ww[3])
          }
          const [ww, xw] = qK(sw[1] || "?", sw[2]);
          return hK(dw, xw, ww, sw[3] ? +sw[3] : void 0, sw[4] ? +sw[4] : void 0)
        }
      },
      QK = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      RK = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      zK = (ww, dw) => {
        const xw = QK.exec(ww);
        if (xw) {
          if (xw[3] && xw[3].indexOf(" > eval") > -1) {
            const ww = RK.exec(xw[3]);
            ww && (xw[1] = xw[1] || "eval", xw[3] = ww[1], xw[4] = ww[2], xw[5] = "")
          }
          let ww = xw[3],
            sw = xw[1] || "?";
          return [sw, ww] = qK(sw, ww), hK(dw, ww, sw, xw[4] ? +xw[4] : void 0, xw[5] ? +xw[5] : void 0)
        }
      },
      eK = /\(error: (.*)\)/;

    function GK(ww, dw) {
      return ww.filename === dw.filename && ww.function === dw.function && ww.module === dw.module && ww.lineno === dw.lineno && ww.colno === dw.colno
    }

    function FK(ww) {
      for (let dw = 1; 10 >= dw; dw++) {
        const xw = ww.length - 2 * dw;
        if (0 > xw) break;
        let sw = !0;
        for (let Kw = 0; dw > Kw; Kw++)
          if (!GK(ww[xw + Kw], ww[xw + dw + Kw])) {
            sw = !1;
            break
          } if (sw) {
          for (let sw = 0; dw > sw; sw++) ww[xw + sw] = ww[xw + dw + sw];
          return ww.length = xw + dw, {
            start: xw,
            length: dw
          }
        }
      }
    }

    function ZK(ww, dw) {
      const xw = dw.start + dw.length,
        sw = BK(ww, dw);
      sw && ww.splice(xw + sw === ww.length ? xw : dw.start, sw)
    }

    function XK(ww, dw) {
      let xw = dw.start;
      for (; xw > 0 && GK(ww[xw - 1], ww[xw - 1 + dw.length]);) xw--;
      return dw.start - xw
    }

    function BK(ww, dw) {
      const xw = dw.start + dw.length;
      let sw = xw;
      for (; ww.length > sw && GK(ww[sw], ww[sw - dw.length]);) sw++;
      return sw - xw
    }

    function LK(ww, dw) {
      const xw = dw[0];
      let sw = ww.length - (xw ? XK(ww, xw) : 0);
      for (const Kw of dw) sw -= BK(ww, Kw);
      return sw
    }

    function gK(ww, dw, xw) {
      for (let sw = 0; ww.length > sw; sw++) {
        const Kw = ww[(dw + sw) % ww.length],
          ow = ww[(xw + sw) % ww.length];
        if (Kw !== ow) return ow > Kw
      }
      return !1
    }
    var wo = class {
        match(ww) {
          return this.isDOMException(ww) || this.isDOMError(ww)
        }
        coerce(ww, dw) {
          const xw = Jx(ww.stack);
          return {
            type: this.getType(ww),
            value: this.getValue(ww),
            stack: xw ? ww.stack : void 0,
            cause: ww.cause ? dw.next(ww.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ww) {
          return this.isDOMError(ww) ? "DOMError" : "DOMException"
        }
        getValue(ww) {
          const dw = ww.name || (this.isDOMError(ww) ? "DOMError" : "DOMException");
          return ww.message ? `${dw}: ${ww.message}` : dw
        }
        isDOMException(ww) {
          return ux(ww, "DOMException")
        }
        isDOMError(ww) {
          return ux(ww, "DOMError")
        }
      },
      xo = class {
        match(ww) {
          return rx(ww)
        }
        coerce(ww, dw) {
          var xw;
          const sw = this.getStack(ww),
            Kw = void 0 === sw ? null === (xw = dw.syntheticException) || void 0 === xw ? void 0 : xw.stack : void 0,
            ow = !!Kw;
          return {
            type: this.getType(ww),
            value: this.getMessage(ww, dw),
            stack: null != sw ? sw : Kw,
            cause: ww.cause ? dw.next(ww.cause) : void 0,
            synthetic: ow
          }
        }
        getType(ww) {
          return ww.name || ww.constructor.name
        }
        getMessage(ww, dw) {
          const xw = ww.message;
          return String(xw.error && "string" == typeof xw.error.message ? xw.error.message : xw)
        }
        getStack(ww) {
          try {
            const dw = ww.stacktrace;
            if ("string" == typeof dw && dw.length > 0) return dw;
            const xw = ww.stack;
            return "string" == typeof xw && xw.length > 0 ? xw : void 0
          } catch (ww) {
            return
          }
        }
      },
      so = class {
        match(ww) {
          return !!ux(ww, "ErrorEvent") && (null != ww.error || this._hasUsableMessage(ww))
        }
        coerce(ww, dw) {
          var xw;
          if (null != ww.error) return dw.apply(ww.error);
          const sw = dw.apply(ww.message);
          return yK(yK({}, sw), {}, {
            stack: null !== (xw = this._buildLocationStack(ww)) && void 0 !== xw ? xw : sw.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ww) {
          return Jx(ww.message) && ww.message.length > 0
        }
        _buildLocationStack(ww) {
          var dw, xw;
          const sw = ww,
            Kw = null !== (dw = sw.lineno) && void 0 !== dw ? dw : 0,
            ow = null !== (xw = sw.colno) && void 0 !== xw ? xw : 0;
          if (Jx(sw.filename) && 0 !== sw.filename.length && 0 !== Kw) return `Error\n    at ${sw.filename}:${Kw}:${ow}`
        }
      };
    const Ko = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var oo = class {
      match(ww) {
        return "string" == typeof ww
      }
      coerce(ww, dw) {
        var xw;
        const [sw, Kw] = this.getInfos(ww);
        return {
          type: null != sw ? sw : "Error",
          value: null != Kw ? Kw : ww,
          stack: null === (xw = dw.syntheticException) || void 0 === xw ? void 0 : xw.stack,
          synthetic: !0
        }
      }
      getInfos(ww) {
        let dw = "Error",
          xw = ww;
        const sw = ww.match(Ko);
        return sw && (dw = sw[1], xw = sw[2]), [dw, xw]
      }
    };
    const vo = ["fatal", "error", "warning", "log", "info", "debug"];

    function Oo(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const xw = Object.keys(ww);
      if (xw.sort(), !xw.length) return "[object has no keys]";
      for (let sw = xw.length; sw > 0; sw--) {
        const ww = xw.slice(0, sw).join(", ");
        if (dw >= ww.length) return sw === xw.length ? ww : ww.length > dw ? `${ww.slice(0,dw)}...` : ww
      }
      return ""
    }
    var Wo = class {
        match(ww) {
          return "object" == typeof ww && null !== ww
        }
        coerce(ww, dw) {
          var xw, sw;
          const Kw = this.getErrorPropertyFromObject(ww);
          return Kw ? dw.apply(Kw) : {
            type: this.getType(ww),
            value: this.getValue(ww),
            stack: null !== (xw = this.getStack(ww)) && void 0 !== xw ? xw : null === (sw = dw.syntheticException) || void 0 === sw ? void 0 : sw.stack,
            level: this.isSeverityLevel(ww.level) ? ww.level : "error",
            synthetic: !0
          }
        }
        getType(ww) {
          if (lx(ww)) return ww.constructor.name;
          const dw = "name" in ww ? ww.name : void 0;
          return Jx(dw) && !px(dw) ? dw : "Error"
        }
        getValue(ww) {
          if ("name" in ww && "string" == typeof ww.name) {
            let dw = `'${ww.name}' captured as exception`;
            return "message" in ww && "string" == typeof ww.message && (dw += ` with message: '${ww.message}'`), dw
          }
          if ("message" in ww && "string" == typeof ww.message) return ww.message;
          const dw = this.getObjectClassName(ww);
          return `${dw&&"Object"!==dw?`'${dw}'`:"Object"} captured as exception with keys: ${Oo(ww)}`
        }
        isSeverityLevel(ww) {
          return Jx(ww) && !px(ww) && vo.indexOf(ww) >= 0
        }
        getStack(ww) {
          try {
            return Jx(ww.stacktrace) && ww.stacktrace.length > 0 ? ww.stacktrace : Jx(ww.stack) && ww.stack.length > 0 ? ww.stack : void 0
          } catch (ww) {
            return
          }
        }
        getErrorPropertyFromObject(ww) {
          for (const dw in ww)
            if ({}.hasOwnProperty.call(ww, dw)) {
              const xw = ww[dw];
              if (rx(xw)) return xw
            }
        }
        getObjectClassName(ww) {
          try {
            const dw = Object.getPrototypeOf(ww);
            return dw ? dw.constructor.name : void 0
          } catch (ww) {
            return
          }
        }
      },
      So = class {
        match(ww) {
          return lx(ww)
        }
        coerce(ww, dw) {
          var xw;
          const sw = ww.constructor.name;
          return {
            type: sw,
            value: `${sw} captured as exception with keys: ${Oo(ww)}`,
            stack: null === (xw = dw.syntheticException) || void 0 === xw ? void 0 : xw.stack,
            synthetic: !0
          }
        }
      },
      Co = class {
        match(ww) {
          return qx(ww)
        }
        coerce(ww, dw) {
          var xw;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ww)}`,
            stack: null === (xw = dw.syntheticException) || void 0 === xw ? void 0 : xw.stack,
            synthetic: !0
          }
        }
      },
      Ho = class {
        match(ww) {
          return ux(ww, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ww)
        }
        isCustomEventWrappingRejection(ww) {
          if (!lx(ww)) return !1;
          try {
            const dw = ww.detail;
            return null != dw && "object" == typeof dw && "reason" in dw
          } catch (ww) {
            return !1
          }
        }
        coerce(ww, dw) {
          var xw;
          const sw = this.getUnhandledRejectionReason(ww);
          return qx(sw) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(sw)}`,
            stack: null === (xw = dw.syntheticException) || void 0 === xw ? void 0 : xw.stack,
            synthetic: !0
          } : dw.apply(sw)
        }
        getUnhandledRejectionReason(ww) {
          try {
            if ("reason" in ww) return ww.reason;
            if ("detail" in ww && null != ww.detail && "object" == typeof ww.detail && "reason" in ww.detail) return ww.detail.reason
          } catch (ww) {}
          return ww
        }
      };
    const bo = "$message",
      mo = "$timestamp",
      Do = new Set([bo, mo]),
      Yo = {
        enabled: !0,
        max_bytes: 32768
      };

    function to(ww) {
      var dw;
      return ww ? {
        enabled: null !== (dw = ww.enabled) && void 0 !== dw ? dw : Yo.enabled,
        max_bytes: Mo(ww.max_bytes, Yo.max_bytes)
      } : yK({}, Yo)
    }
    var co = class {
      constructor(ww) {
        this._entries = [], this._totalBytes = 0, this._config = to(ww)
      }
      setConfig(ww) {
        this._config = to(ww), this._trimToMaxBytes()
      }
      add(ww) {
        const dw = function(ww) {
          let dw;
          try {
            dw = Mx(ww)
          } catch (ww) {
            return
          }
          try {
            const ww = JSON.parse(dw);
            if (!yx(ww)) return;
            const xw = ww,
              sw = xw[bo],
              Kw = xw[mo];
            if (!Jx(sw) || 0 === sw.trim().length) return;
            if (!Jx(Kw) && !ix(Kw)) return;
            return {
              step: xw,
              json: dw
            }
          } catch (ww) {
            return
          }
        }(ww);
        if (!dw) return;
        const xw = function(ww) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ww).length;
          const dw = encodeURIComponent(ww);
          let xw = 0;
          for (let sw = 0; dw.length > sw; sw++) "%" === dw[sw] ? (xw += 1, sw += 2) : xw += 1;
          return xw
        }(dw.json);
        xw > this._config.max_bytes || (this._entries.push({
          step: dw.step,
          bytes: xw
        }), this._totalBytes += xw, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((ww => ww.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const ww = this._entries.shift();
          ww && (this._totalBytes -= ww.bytes)
        }
      }
    };

    function Mo(ww, dw) {
      if (!ix(ww) || 1 / 0 === ww || -1 / 0 === ww) return dw;
      const xw = Math.floor(ww);
      return 0 > xw ? dw : xw
    }
    const no = ww => {
      if ("string" != typeof ww) return ww;
      try {
        return JSON.parse(ww)
      } catch (Kw) {
        return ww
      }
    };

    function Vo(ww) {
      return "string" == typeof ww || ww
    }

    function Io(ww) {
      return "string" == typeof ww ? ww : void 0
    }
    const No = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Po = "NativeGzipValidationError",
      yo = ww => ww.length >= 2 && 31 === ww[0] && 139 === ww[1],
      Eo = (ww, dw) => ww === bx.GZipJS || dw === bx.GZipJS || "gzip" === dw,
      fo = ww => !(!ww || "object" != typeof ww) && "NotReadableError" === ("name" in ww ? String(ww.name) : "");
    let Jo;
    const po = ww => {
        throw YK(Po, `Native gzip produced invalid output: ${ww}`)
      },
      To = (Uo = Gx((function*(ww, dw) {
        18 > ww.size && po("too-short");
        const xw = new Uint8Array(yield ww.slice(0, 10).arrayBuffer());
        yo(xw) && 8 === xw[2] || po("invalid-header");
        const sw = new DataView(yield ww.slice(ww.size - 8).arrayBuffer());
        sw.getUint32(0, !0) !== (ww => {
          const dw = (() => {
            if (Jo) return Jo;
            Jo = [];
            for (let ww = 0; 256 > ww; ww++) {
              let dw = ww;
              for (let ww = 0; 8 > ww; ww++) dw = 1 & dw ? 3988292384 ^ dw >>> 1 : dw >>> 1;
              Jo[ww] = dw >>> 0
            }
            return Jo
          })();
          let xw = 4294967295;
          for (let sw = 0; ww.length > sw; sw++) xw = dw[255 & (xw ^ ww[sw])] ^ xw >>> 8;
          return (4294967295 ^ xw) >>> 0
        })(dw) && po("invalid-crc");
        const Kw = dw.length >>> 0;
        sw.getUint32(4, !0) !== Kw && po("invalid-size")
      })), function(ww, dw) {
        return Uo.apply(this, arguments)
      });
    var Uo;

    function io() {
      return io = Gx((function*(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xw = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const dw = (new TextEncoder).encode(ww),
            xw = new globalThis.CompressionStream("gzip"),
            Kw = xw.writable.getWriter(),
            ow = Kw.write(dw).then((() => Kw.close())).catch((sw = Gx((function*(ww) {
              try {
                yield Kw.abort(ww)
              } catch (ww) {}
              throw ww
            })), function(ww) {
              return sw.apply(this, arguments)
            })),
            vw = new Response(xw.readable).blob(),
            [Ow] = yield Promise.all([vw, ow]);
          return yield To(Ow, dw), Ow
        } catch (ww) {
          if (null == xw ? void 0 : xw.rethrow) throw ww;
          return dw && console.error("Failed to gzip compress data", ww), null
        }
        var sw
      })), io.apply(this, arguments)
    }

    function ao(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if ({}.hasOwnProperty.call(ww, sw)) {
            if (dw.includes(sw)) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; ow.length > sw; sw++) dw.includes(xw = ow[sw]) || {}.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }
    const Ao = "[redacted]",
      jo = /^[A-Za-z0-9+/\n\r]+=*$/,
      ho = /^[A-Za-z0-9_-]+={0,2}$/,
      qo = /[-_]/,
      uo = /^data:[^,\s]*;base64,/i,
      ro = /^[A-Za-z0-9+/_-]+={0,2}$/,
      ko = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Qo = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Ro = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      zo = /[\s<>"]/,
      eo = new RegExp(Ro.source, "i"),
      Go = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Fo = new RegExp(`^${Go.source}`, "i"),
      Zo = new RegExp(Go.source, "gi"),
      Xo = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Bo = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Lo = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      go = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      wv = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      dv = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      xv = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      sv = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Kv = /\d+/g,
      ov = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      vv = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Ov(ww) {
      return function(ww) {
        return Qo.test(ww)
      }(ww) || Xo.test(ww) || Bo.test(ww)
    }

    function Wv(ww) {
      return ww.split("&", 129).length > 128
    }

    function Sv(ww, dw, xw) {
      return Ov(ww) || dw.includes(";") && function(ww) {
        return ww.split(";").some((ww => Ov(ww.split("=", 1)[0])))
      }(dw) ? Ao : eo.test(dw) ? xw ? Yv(dw, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Ao : dw
    }

    function Cv(ww, dw) {
      const xw = new URLSearchParams;
      let sw = !1,
        Kw = !1;
      for (const [ow, vw] of new URLSearchParams(ww)) {
        const ww = tv(ow),
          Ow = tv(vw);
        sw || (sw = ww !== ow || Ow !== vw);
        const Ww = Sv(ww, Ow, dw);
        sw || (sw = Ww !== Ow), Kw = Ov(ww) || Ww !== Ow, xw.append(ww, Ww)
      }
      return {
        changed: sw,
        lastFieldSensitive: Kw,
        serialized: xw.toString()
      }
    }

    function Hv(ww, dw) {
      if (!ww.includes("=")) return {
        value: bv(ww, dw),
        lastFieldSensitive: !1
      };
      const xw = Cv(ww, dw);
      return {
        value: xw.changed ? xw.serialized : ww,
        lastFieldSensitive: xw.lastFieldSensitive
      }
    }

    function bv(ww, dw) {
      return dw ? Yv(ww, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : eo.test(ww) ? Ao : ww
    }

    function mv(ww, dw, xw) {
      return "#" === ww ? !dw.fragment && (dw.fragment = !0) : "?" === ww && (dw.fragment ? "=" !== xw && !dw.fragmentQuery && (dw.fragmentQuery = !0) : !dw.query && (dw.query = !0))
    }

    function Dv(ww, dw) {
      var xw;
      if (ww.length > 8192 && Fo.test(ww)) return Ao;
      const {
        address: sw,
        suffix: Kw
      } = dw.stripPunctuation ? function(ww) {
        let dw = ww.length;
        for (; dw > 0 && ".,;:!?)]}'".includes(ww[dw - 1]);) dw--;
        return {
          address: ww.slice(0, dw),
          suffix: ww.slice(dw)
        }
      }(ww) : {
        address: ww,
        suffix: ""
      };
      let ow;
      try {
        ow = new URL(sw)
      } catch (ww) {
        return Ao + Kw
      }
      const vw = ow.search.slice(1),
        Ow = "" !== ow.hash,
        Ww = function(ww) {
          const dw = ww.slice(1),
            xw = dw.indexOf("?");
          return 0 > xw ? {
            head: dw,
            tail: null
          } : {
            head: dw.slice(0, xw),
            tail: dw.slice(xw + 1)
          }
        }(ow.hash);
      if (Wv(vw) || Wv(Ww.head) || Wv(null !== (xw = Ww.tail) && void 0 !== xw ? xw : "")) return Ao + Kw;
      let Sw = !1;
      (ow.username || ow.password) && (ow.username = Ao, ow.password = "", Sw = !0);
      const Cw = Cv(vw, dw.allowNestedUrls);
      Cw.changed && (ow.search = Cw.serialized, Sw = !0);
      const Hw = Hv(Ww.head, dw.allowNestedUrls),
        bw = null === Ww.tail ? null : (mw = Ww.tail, Hw.lastFieldSensitive ? {
          value: "" === mw ? "" : Ao,
          lastFieldSensitive: !0
        } : Hv(mw, dw.allowNestedUrls));
      var mw;
      const Dw = null === bw ? Hw.value : `${Hw.value}?${bw.value}`;
      Dw !== ow.hash.slice(1) && (ow.hash = Dw, Sw = !0);
      const Yw = Ow ? null != bw ? bw : Hw : Cw;
      return (Sw ? tv(ow.toString()) : sw) + (Yw.lastFieldSensitive ? "" : Kw)
    }

    function Yv(ww, dw) {
      return ww.replace(Ro, (xw => function(ww, dw) {
        const xw = function(ww) {
          if (!ww.includes("://")) return [];
          const dw = [...ww.matchAll(Zo)].map((ww => ww.index)),
            xw = [],
            sw = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Kw = 0,
            ow = !1,
            vw = "";
          for (let Ow = 0; ww.length > Ow && dw.length > Kw; Ow++) {
            dw[Kw] === Ow && (Ow > 0 && "=" !== vw && xw.push(Ow), Kw++);
            const Ww = ww[Ow];
            mv(Ww, sw, vw) ? (vw = Ww, ow = !0) : ow && "=&".includes(Ww) && (vw = Ww)
          }
          return xw
        }(ww);
        if (0 === xw.length) return Dv(ww, dw);
        let sw = "",
          Kw = 0;
        for (const ow of xw) sw += Dv(ww.slice(Kw, ow), yK(yK({}, dw), {}, {
          stripPunctuation: !1
        })), Kw = ow;
        return sw + Dv(ww.slice(Kw), dw)
      }(xw, yK(yK({}, dw), {}, {
        stripPunctuation: dw.stripPunctuation && xw.length !== ww.length
      }))))
    }

    function tv(ww) {
      return ww.replace(ko, Ao)
    }

    function cv(ww) {
      let dw = 0,
        xw = !1;
      for (let sw = ww.length - 1; sw >= 0; sw--) {
        let Kw = ww.charCodeAt(sw) - 48;
        if (0 > Kw || Kw > 9) return !1;
        xw && (Kw *= 2, Kw > 9 && (Kw -= 9)), dw += Kw, xw = !xw
      }
      return dw % 10 == 0
    }

    function Mv(ww) {
      const dw = [];
      for (let ow = Kv.exec(ww); null !== ow; ow = Kv.exec(ww)) dw.push({
        digits: ow[0],
        start: ow.index,
        end: ow.index + ow[0].length
      });
      let xw = "",
        sw = 0,
        Kw = 0;
      for (; dw.length > Kw;) {
        let ow = "",
          vw = -1;
        for (let ww = Kw; dw.length > ww && (ow += dw[ww].digits, 19 >= ow.length); ww++) ow.length >= 13 && cv(ow) && (vw = ww);
        0 > vw ? Kw++ : (xw += ww.slice(sw, dw[Kw].start) + Ao, sw = dw[vw].end, Kw = vw + 1)
      }
      return xw + ww.slice(sw)
    }
    const nv = {}.propertyIsEnumerable;

    function Vv(ww, dw) {
      try {
        return Pv(ww, dw, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ww) {
        return []
      }
    }

    function Iv(ww, dw, xw, sw) {
      if (0 >= xw.remainingNodes) return {
        stringValue: OK
      };
      if (xw.remainingNodes--, Ax(ww)) return {
        boolValue: ww
      };
      if ("bigint" == typeof ww) return function(ww, dw) {
        const xw = ww.toString(),
          sw = BigInt("9223372036854775808");
        return ww >= sw || -sw > ww ? (null == dw || dw.debug(`Attribute ${xw} is outside the int64 range; encoding it as a string`), {
          stringValue: xw
        }) : {
          intValue: xw
        }
      }(ww, dw);
      if ("number" == typeof ww) {
        if (!Number.isFinite(ww)) return {
          stringValue: String(ww)
        };
        if (Number.isInteger(ww)) {
          if (Number.isSafeInteger(ww)) return {
            intValue: String(ww)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(ww)
          };
          const xw = BigInt(ww).toString();
          return ww >= 0x8000000000000000 || -0x8000000000000000 > ww ? (null == dw || dw.debug(`Attribute ${xw} is outside the int64 range; encoding it as a string`), {
            stringValue: xw
          }) : {
            intValue: xw
          }
        }
        return {
          doubleValue: ww
        }
      }
      if ("string" == typeof ww) return {
        stringValue: SK(ww)
      };
      if ("function" == typeof ww) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ww) return {
        stringValue: String(ww)
      };
      if ("object" == typeof ww && null !== ww) {
        if (xw.ancestors.has(ww)) return {
          stringValue: "[Circular]"
        };
        if (sw >= 20) return {
          stringValue: OK
        };
        if (ww instanceof Date) {
          const dw = ww.getTime(),
            xw = Number.isFinite(dw) ? ww.toISOString() : String(ww);
          return {
            stringValue: "string" == typeof xw ? SK(xw) : String(xw)
          }
        }
        xw.ancestors.add(ww);
        try {
          try {
            const Kw = ww.toJSON;
            if ("function" == typeof Kw) return Iv(Kw.call(ww), dw, xw, sw + 1)
          } catch (ww) {}
          return Nx(ww) ? {
            arrayValue: {
              values: Nv(ww, dw, xw, sw + 1)
            }
          } : {
            kvlistValue: {
              values: Pv(ww, dw, xw, sw + 1)
            }
          }
        } finally {
          xw.ancestors.delete(ww)
        }
      }
      return {
        stringValue: SK(String(ww))
      }
    }

    function Nv(ww, dw, xw, sw) {
      const Kw = [],
        ow = Math.min(ww.length, 1e3);
      let vw = 0;
      for (; ow > vw && xw.remainingNodes > 0; vw++) try {
        const ow = vw in ww ? ww[vw] : void 0;
        if (Ux(ow)) continue;
        Kw.push(Iv(ow, dw, xw, sw))
      } catch (ww) {
        Kw.push({
          stringValue: WK
        })
      }
      return ww.length > vw && Kw.push({
        stringValue: OK
      }), Kw
    }

    function Pv(ww, dw, xw, sw) {
      const Kw = [];
      for (const ow in ww)
        if (nv.call(ww, ow)) {
          if (!ow) {
            null == dw || dw.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Kw.length >= 1e3 || 0 >= xw.remainingNodes) {
            null == dw || dw.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const vw = ww[ow];
            if (Tx(vw) || fx(vw)) continue;
            Kw.push({
              key: SK(ow),
              value: Iv(vw, dw, xw, sw)
            })
          } catch (ww) {
            Kw.push({
              key: SK(ow),
              value: {
                stringValue: WK
              }
            })
          }
        } return Kw
    }

    function yv(ww, dw, xw) {
      return yK(yK(yK(yK({}, CK({}, ww.resourceAttributes)), {}, {
        "service.name": ww.serviceName || "unknown_service"
      }, ww.environment && {
        "deployment.environment": ww.environment
      }), ww.serviceVersion && {
        "service.version": ww.serviceVersion
      }), {}, {
        "telemetry.sdk.name": dw,
        "telemetry.sdk.version": xw
      })
    }
    const Ev = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function fv(ww, dw) {
      const xw = CK({}, ww),
        sw = {};
      for (const Kw of Ev)({}).hasOwnProperty.call(xw, Kw) && (sw[Kw] = xw[Kw], delete xw[Kw]);
      return [...Vv(xw, dw), ...Vv(sw, dw)]
    }
    const Jv = {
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
      pv = {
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
      Tv = pv.info;

    function Uv(ww) {
      try {
        return SK(String(ww))
      } catch (ww) {
        return WK
      }
    }

    function iv(ww, dw, xw, sw) {
      const Kw = ww.level || "info",
        {
          text: ow,
          number: vw
        } = pv[Kw] || Tv,
        Ow = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ww) + "000000"
        }(ix(sw) ? sw : void 0),
        Ww = {};
      dw.distinctId && (Ww.posthogDistinctId = dw.distinctId), dw.sessionId && (Ww.sessionId = dw.sessionId), dw.windowId && (Ww["window.id"] = dw.windowId), Ux(dw.sessionStartTimestamp) || (Ww.sessionStartTimestamp = String(dw.sessionStartTimestamp)), Ux(dw.lastActivityTimestamp) || (Ww.lastActivityTimestamp = String(dw.lastActivityTimestamp)), dw.currentUrl && (Ww["url.full"] = dw.currentUrl), dw.screenName && (Ww["screen.name"] = dw.screenName), dw.appState && (Ww["app.state"] = dw.appState), dw.activeFeatureFlags && dw.activeFeatureFlags.length > 0 && (Ww.feature_flags = dw.activeFeatureFlags);
      const Sw = yK({}, Ww),
        Cw = ww.attributes;
      if (Cw) {
        let ww = [];
        try {
          ww = Object.keys(Cw)
        } catch (dw) {
          ww = []
        }
        for (const xw of ww) {
          let ww;
          try {
            ww = Cw[xw]
          } catch (dw) {
            ww = WK
          }
          Object.defineProperty(Sw, xw, {
            value: ww,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Hw = {
        timeUnixNano: Ow,
        observedTimeUnixNano: Ow,
        severityNumber: vw,
        severityText: ow,
        body: {
          stringValue: Uv(ww.body)
        },
        attributes: Vv(Sw, xw)
      };
      return ww.trace_id && (Hw.traceId = ww.trace_id), ww.span_id && (Hw.spanId = ww.span_id), fx(ww.trace_flags) || (Hw.flags = ww.trace_flags), Hw
    }

    function av(ww, dw, xw) {
      return yv(ww, dw, xw)
    }

    function Av(ww, dw, xw, sw) {
      return {
        resourceLogs: [{
          resource: {
            attributes: fv(dw)
          },
          scopeLogs: [{
            scope: {
              name: xw,
              version: sw
            },
            logRecords: ww
          }]
        }]
      }
    }
    var jv = class {
      constructor(ww) {
        this._onFire = ww, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ww) {
        this.clear(), this._firesAt = Date.now() + ww, this._timer = MK((() => {
          this._timer = void 0, this._onFire()
        }), ww)
      }
      armNoEarlierThan(ww) {
        this._timer && Date.now() + ww <= this._firesAt || this.arm(ww)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function hv() {
      return .75 + .5 * Math.random()
    }

    function qv(ww, dw, xw, sw) {
      const Kw = Math.min(Math.max(0, dw - 1), 6),
        ow = ww * Math.pow(2, Kw);
      return Math.round((void 0 === sw ? ow : Math.min(ow, Math.max(sw, ww))) * xw)
    }
    var uv = class {
      constructor(ww, dw, xw, sw, Kw) {
        let ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          vw = arguments.length > 6 ? arguments[6] : void 0;
        var Ow;
        this._instance = ww, this._config = dw, this._logger = xw, this._getContext = sw, this._onReady = Kw, this._waitForStoragePersist = ow, this._scopeName = vw, this._flushTimer = new jv((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new bK, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = dw.maxBufferSize, this._maxQueueSize = Math.max(null !== (Ow = dw.maxQueueSize) && void 0 !== Ow ? Ow : dw.maxBufferSize, dw.maxBufferSize), this._flushIntervalMs = dw.flushIntervalMs, this._maxBatchRecordsPerPost = dw.maxBatchRecordsPerPost, this._rateCapWindowMs = dw.rateCapWindowMs, this._maxLogsPerInterval = dw.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Hx.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ww, dw) {
        var xw;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ww ? void 0 : ww.body)) return;
        const sw = this._runBeforeSend(ww);
        if (null === sw) return;
        if (!sw.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Kw = {
          record: iv(sw, null !== (xw = null == dw ? void 0 : dw.context) && void 0 !== xw ? xw : this._getContext(), this._logger, null == dw ? void 0 : dw.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Kw)))
      }
      _runBeforeSend(ww) {
        const dw = this._config.beforeSend;
        if (!dw) return ww;
        const xw = Nx(dw) ? dw : [dw];
        let sw = ww;
        for (const Kw of xw) try {
          const ww = Kw(sw);
          if (!ww) return this._logger.info("Log was rejected in beforeSend function"), null;
          sw = ww
        } catch (ww) {
          return this._logger.error("Error in beforeSend function for log:", ww), null
        }
        return sw
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ww = Date.now(),
          dw = ww - this._intervalWindowStart;
        return this._rateCapWindowMs > dw && dw >= 0 || (this._intervalWindowStart = ww, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ww = this;
        return Gx((function*() {
          if (!ww._instance.isDisabled) return ww._flushPromise || (ww._flushPromise = ww._flushInner().finally((() => {
            ww._flushPromise = null
          }))), ww._flushPromise
        }))()
      }
      _flushInner() {
        var ww = this;
        return Gx((function*() {
          var dw;
          ww._flushTimer.clear();
          let xw = null !== (dw = ww._instance.getPersistedProperty(Hx.LogsQueue)) && void 0 !== dw ? dw : [];
          if (0 === xw.length) return;
          const sw = xw.length;
          let Kw = 0;
          for (; xw.length > 0 && sw > Kw;) {
            var ow, vw;
            const dw = ww._queueGeneration;
            ww._evictedSinceAdvance = 0;
            const sw = Math.min(xw.length, ww._maxBatchRecordsPerPost),
              Ow = xw.slice(0, sw),
              Ww = Av(Ow.map((ww => ww.record)), ww._buildResourceAttributes(), null !== (ow = ww._scopeName) && void 0 !== ow ? ow : ww._instance.getLibraryId(), ww._instance.getLibraryVersion()),
              Sw = yield ww._instance._sendLogsBatch(Ww);
            if (ww._queueGeneration !== dw) return;
            if ("too-large" === Sw.kind && Ow.length > 1) ww._maxBatchRecordsPerPost = Math.max(1, Math.floor(Ow.length / 2)), ww._logger.warn(`Logs batch of size ${Ow.length} was too large for the ingestion endpoint, reducing batch size to ${ww._maxBatchRecordsPerPost}`);
            else {
              if (ww._retryAfter.record(Sw), ww._flushTimer.pending && ww._flushTimer.arm(Math.max(ww._flushIntervalMs, ww._retryAfter.remainingMs())), "retry-later" === Sw.kind) throw Sw.error;
              if ("too-large" === Sw.kind ? ww._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Sw.kind && ww._config.maxBatchRecordsPerPost > ww._maxBatchRecordsPerPost && (ww._maxBatchRecordsPerPost = Math.min(ww._config.maxBatchRecordsPerPost, ww._maxBatchRecordsPerPost + 1)), yield ww._persistQueueAdvance(Ow.length), xw = null !== (vw = ww._instance.getPersistedProperty(Hx.LogsQueue)) && void 0 !== vw ? vw : [], Kw += Ow.length, "fatal" === Sw.kind) throw Sw.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ww) {
        var dw = this;
        return Gx((function*() {
          var xw;
          const sw = Math.max(0, ww - dw._evictedSinceAdvance),
            Kw = null !== (xw = dw._instance.getPersistedProperty(Hx.LogsQueue)) && void 0 !== xw ? xw : [];
          dw._instance.setPersistedProperty(Hx.LogsQueue, Kw.slice(sw)), yield dw._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return av(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ww) {
        var dw;
        if (this._instance.optedOut) return;
        const xw = null !== (dw = this._instance.getPersistedProperty(Hx.LogsQueue)) && void 0 !== dw ? dw : [];
        this._maxQueueSize > xw.length || (xw.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), xw.push(ww), this._instance.setPersistedProperty(Hx.LogsQueue, xw), this._maxBufferSize > xw.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(qv(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ww = this._instance.getPersistedProperty(Hx.LogsQueue);
        return !!ww && ww.length > 0
      }
      shutdown(ww) {
        var dw = this;
        return Gx((function*() {
          dw._flushTimer.clear();
          const xw = dw.flush().catch((() => {}));
          void 0 !== ww ? yield nK(xw, ww): yield xw
        }))()
      }
      flushWithTimeout(ww) {
        var dw = this;
        return Gx((function*() {
          const xw = dw.flush();
          yield nK(xw, ww, (() => {
            xw.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ww => {
          this._consecutiveFlushFailures++, this._flushJitter = hv(), this._logger.error("PostHog logs flush failed:", ww)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const rv = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function lv(ww) {
      return String(ww) + "000000"
    }

    function kv(ww, dw, xw, sw) {
      let Kw = "";
      return sw && (Kw = Object.keys(sw).sort().map((ww => `${JSON.stringify(ww)}:${JSON.stringify(sw[ww])}`)).join(",")), `${ww}\0${dw}\0${null!=xw?xw:""}\0${Kw}`
    }
    var Qv = class {
      constructor(ww, dw, xw) {
        this._instance = ww, this._config = dw, this._logger = xw, this._series = new Map, this._flushTimer = new jv((() => this.flush().catch((ww => {
          this._logger.error("Metrics flush failed:", ww)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new bK, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xw = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ww,
          type: "count",
          value: dw,
          unit: null == xw ? void 0 : xw.unit,
          attributes: null == xw ? void 0 : xw.attributes
        })
      }
      gauge(ww, dw, xw) {
        this._capture({
          name: ww,
          type: "gauge",
          value: dw,
          unit: null == xw ? void 0 : xw.unit,
          attributes: null == xw ? void 0 : xw.attributes
        })
      }
      histogram(ww, dw, xw) {
        this._capture({
          name: ww,
          type: "histogram",
          value: dw,
          unit: null == xw ? void 0 : xw.unit,
          attributes: null == xw ? void 0 : xw.attributes
        })
      }
      flush() {
        var ww = this;
        const dw = this._flushPromise,
          xw = function() {
            var xw = Gx((function*() {
              dw && (yield dw.catch((() => {}))), yield ww._doFlush()
            }));
            return function() {
              return xw.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === xw && (this._flushPromise = null)
          }));
        return this._flushPromise = xw, xw
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const ww = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(ww)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(ww) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const dw = this._runBeforeSend(ww);
        if (null === dw) return;
        if (!dw.name || "string" != typeof dw.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof dw.value || !Number.isFinite(dw.value)) return void this._logger.warn(`Dropping metric '${dw.name}': value must be a finite number`);
        if ("count" === dw.type && 0 > dw.value) return void this._logger.warn(`Dropping count '${dw.name}': counters are monotonic, value must be >= 0`);
        let xw, sw;
        try {
          xw = dw.attributes ? yK({}, dw.attributes) : void 0, sw = kv(dw.type, dw.name, dw.unit, xw)
        } catch (ww) {
          return void this._logger.warn(`Dropping metric '${dw.name}': attributes could not be serialized`, ww)
        }
        let Kw = this._series.get(sw);
        if (!Kw) {
          if (!this._admitNewSeries()) return;
          Kw = {
            name: dw.name,
            type: dw.type,
            unit: dw.unit,
            attributes: xw,
            windowStartMs: Date.now()
          }, this._series.set(sw, Kw)
        }
        const ow = this._typeByName.get(dw.name);
        void 0 === ow ? this._typeByName.set(dw.name, dw.type) : ow === dw.type || this._typeCollisionWarned.has(dw.name) || (this._typeCollisionWarned.add(dw.name), this._logger.warn(`Metric name '${dw.name}' is already used as a ${ow}; recording it as a ${dw.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Kw, dw.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ww, dw) {
        switch (ww.type) {
          case "count":
            var xw;
            ww.total = (null !== (xw = ww.total) && void 0 !== xw ? xw : 0) + dw;
            break;
          case "gauge":
            ww.last = dw;
            break;
          case "histogram": {
            ww.hist || (ww.hist = {
              count: 0,
              sum: 0,
              min: dw,
              max: dw,
              bucketCounts: new Array(rv.length + 1).fill(0)
            });
            const xw = ww.hist;
            xw.count += 1, xw.sum += dw, xw.min = Math.min(xw.min, dw), xw.max = Math.max(xw.max, dw), xw.bucketCounts[function(ww, dw) {
              for (let xw = 0; dw.length > xw; xw++)
                if (dw[xw] >= ww) return xw;
              return dw.length
            }(dw, rv)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ww) {
        const dw = this._config.beforeSend;
        if (!dw) return ww;
        const xw = Nx(dw) ? dw : [dw];
        let sw = ww;
        for (const Kw of xw) try {
          const ww = Kw(sw);
          if (!ww) return this._logger.info("Metric was rejected in beforeSend function"), null;
          sw = ww
        } catch (ww) {
          return this._logger.error("Error in beforeSend function for metric:", ww), null
        }
        return sw
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(qv(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ww = this;
        return Gx((function*() {
          if (ww._flushTimer.clear(), 0 === ww._series.size) return;
          const dw = ww._series;
          ww._series = new Map, ww._seriesCapWarned = !1, ww._typeByName = new Map, ww._typeCollisionWarned = new Set;
          const xw = ww._generation,
            sw = yield ww._instance._sendMetricsBatch(ww._buildPayload(dw));
          if (xw === ww._generation) switch (ww._retryAfter.record(sw), "retry-later" === sw.kind ? (ww._consecutiveFlushFailures++, ww._flushJitter = hv()) : (ww._consecutiveFlushFailures = 0, ww._flushJitter = 1), ww._flushTimer.pending && ww._flushTimer.arm(ww._nextFlushDelay()), sw.kind) {
            case "ok":
              return;
            case "retry-later":
              return ww._mergeWindowBack(dw), void ww._flushTimer.armNoEarlierThan(ww._nextFlushDelay());
            case "too-large":
              return void ww._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ww._logger.error("Failed to send metrics batch:", sw.error)
          }
        }))()
      }
      _buildPayload(ww) {
        return dw = this._buildMetrics(ww), xw = function(ww, dw, xw) {
          return yv(ww, dw, xw)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), sw = this._instance.getLibraryId(), Kw = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: fv(xw)
            },
            scopeMetrics: [{
              scope: {
                name: sw,
                version: Kw
              },
              metrics: dw
            }]
          }]
        };
        var dw, xw, sw, Kw
      }
      _buildMetrics(ww) {
        const dw = lv(Date.now()),
          xw = new Map;
        for (const vw of ww.values()) {
          var sw;
          const ww = kv(vw.type, vw.name, vw.unit, void 0);
          let Ow = xw.get(ww);
          Ow || (Ow = yK({
            name: vw.name
          }, vw.unit && {
            unit: vw.unit
          }), "count" === vw.type ? Ow.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === vw.type ? Ow.gauge = {
            dataPoints: []
          } : Ow.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, xw.set(ww, Ow));
          const Ww = Vv(null !== (sw = vw.attributes) && void 0 !== sw ? sw : {}, this._logger),
            Sw = lv(vw.windowStartMs);
          if ("count" === vw.type) {
            var Kw;
            const ww = {
              attributes: Ww,
              startTimeUnixNano: Sw,
              timeUnixNano: dw,
              asDouble: null !== (Kw = vw.total) && void 0 !== Kw ? Kw : 0
            };
            Ow.sum.dataPoints.push(ww)
          } else if ("gauge" === vw.type) {
            var ow;
            const ww = {
              attributes: Ww,
              timeUnixNano: dw,
              asDouble: null !== (ow = vw.last) && void 0 !== ow ? ow : 0
            };
            Ow.gauge.dataPoints.push(ww)
          } else vw.hist && Ow.histogram.dataPoints.push({
            attributes: Ww,
            startTimeUnixNano: Sw,
            timeUnixNano: dw,
            count: vw.hist.count,
            sum: vw.hist.sum,
            min: vw.hist.min,
            max: vw.hist.max,
            bucketCounts: vw.hist.bucketCounts,
            explicitBounds: rv
          })
        }
        return Array.from(xw.values())
      }
      _mergeWindowBack(ww) {
        for (const [sw, Kw] of ww) {
          const ww = this._series.get(sw);
          if (ww) switch (ww.windowStartMs = Math.min(ww.windowStartMs, Kw.windowStartMs), ww.type) {
            case "count":
              var dw, xw;
              ww.total = (null !== (dw = ww.total) && void 0 !== dw ? dw : 0) + (null !== (xw = Kw.total) && void 0 !== xw ? xw : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Kw.hist)
                if (ww.hist) {
                  ww.hist.count += Kw.hist.count, ww.hist.sum += Kw.hist.sum, ww.hist.min = Math.min(ww.hist.min, Kw.hist.min), ww.hist.max = Math.max(ww.hist.max, Kw.hist.max);
                  for (let dw = 0; ww.hist.bucketCounts.length > dw; dw++) ww.hist.bucketCounts[dw] += Kw.hist.bucketCounts[dw]
                } else ww.hist = Kw.hist
          } else this._admitNewSeries() && this._series.set(sw, Kw)
        }
      }
    };
    const Rv = function(ww) {
        let {
          debugEnabled: dw
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = {
          _log(xw) {
            let sw;
            try {
              sw = typeof window > "u" ? void 0 : window
            } catch (ww) {
              return
            }
            for (var ow = arguments.length, vw = new Array(ow > 1 ? ow - 1 : 0), Ow = 1; Ow < ow; Ow++) vw[Ow - 1] = arguments[Ow];
            sw && (Kw.DEBUG || sw.POSTHOG_DEBUG || dw) && !fx(sw.console) && sw.console && ("__rrweb_original__" in sw.console[xw] ? sw.console[xw].__rrweb_original__ : sw.console[xw])(ww, ...vw)
          },
          debug() {
            for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
            xw._log("debug", ...dw)
          },
          info() {
            for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
            xw._log("log", ...dw)
          },
          warn() {
            for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
            xw._log("warn", ...dw)
          },
          error() {
            for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
            xw._log("error", ...dw)
          },
          critical() {
            for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
            console.error(ww, ...xw)
          },
          uninitializedWarning(ww) {
            xw.error(`You must initialize PostHog before calling ${ww}`)
          },
          createLogger: (dw, xw) => Rv(`${ww} ${dw}`, xw)
        };
        return xw
      },
      zv = Rv("[PostHog.js]"),
      ev = zv.createLogger;

    function Gv(ww, dw) {
      Nx(ww) && ww.forEach(dw)
    }

    function Fv(ww, dw) {
      if (!Ux(ww))
        if (Nx(ww)) ww.forEach(dw);
        else if ((ww => ww instanceof FormData)(ww)) ww.forEach(((ww, xw) => dw(ww, xw)));
      else
        for (const xw in ww) Vx.call(ww, xw) && dw(ww[xw], xw)
    }
    const Zv = function(ww) {
      for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
      for (const Kw of xw)
        for (const dw in Kw) void 0 !== Kw[dw] && (ww[dw] = Kw[dw]);
      return ww
    };

    function Xv(ww) {
      const dw = Object.keys(ww);
      let xw = dw.length;
      const sw = new Array(xw);
      for (; xw--;) sw[xw] = [dw[xw], ww[dw[xw]]];
      return sw
    }
    const Bv = function(ww) {
        return function() {
          try {
            for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
            return ww.apply(this, xw)
          } catch (ww) {
            zv.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), zv.critical(ww)
          }
        }
      },
      Lv = function(ww) {
        const dw = {};
        return Fv(ww, (function(ww, xw) {
          (Jx(ww) && ww.length > 0 || ix(ww)) && (dw[xw] = ww)
        })), dw
      };

    function gv(ww) {
      const dw = yK({}, ww);
      for (const xw of ["name", "message", "stack", "cause", "errors"]) try {
        xw in ww && (dw[xw] = ww[xw])
      } catch (ww) {}
      return dw
    }
    const wO = ["herokuapp.com", "vercel.app", "netlify.app"];

    function dO(ww) {
      const dw = null == ww ? void 0 : ww.hostname;
      if (!Jx(dw)) return !1;
      const xw = dw.split(".").slice(-2).join(".");
      for (const sw of wO)
        if (xw === sw) return !1;
      return !0
    }

    function xO(ww, dw, xw, sw) {
      const {
        capture: Kw = !1,
        passive: ow = !0
      } = null != sw ? sw : {};
      null == ww || ww.addEventListener(dw, xw, {
        capture: Kw,
        passive: ow
      })
    }

    function sO(ww) {
      return "ph_toolbar_internal" === ww.name
    }
    const KO = ww => {
      if (xx) {
        try {
          const dw = ww + "=",
            xw = xx.cookie.split(";").filter((ww => ww.length));
          for (let ww = 0; xw.length > ww; ww++) {
            let sw = xw[ww];
            for (;
              " " == sw.charAt(0);) sw = sw.substring(1, sw.length);
            if (0 === sw.indexOf(dw)) return decodeURIComponent(sw.substring(dw.length, sw.length))
          }
        } catch (ww) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ww) {
      return 0 > ww ? Math.ceil(ww) : Math.floor(ww)
    }), Number.isInteger || (Number.isInteger = function(ww) {
      return ix(ww) && isFinite(ww) && Math.floor(ww) === ww
    });
    var oO = class ww {
        constructor(ww) {
          if (this.bytes = ww, 16 !== ww.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(dw, xw, sw, Kw) {
          if (!Number.isInteger(dw) || !Number.isInteger(xw) || !Number.isInteger(sw) || !Number.isInteger(Kw) || 0 > dw || 0 > xw || 0 > sw || 0 > Kw || dw > 0xffffffffffff || xw > 4095 || sw > 1073741823 || Kw > 4294967295) throw new RangeError("invalid field value");
          const ow = new Uint8Array(16);
          return ow[0] = dw / Math.pow(2, 40), ow[1] = dw / Math.pow(2, 32), ow[2] = dw / Math.pow(2, 24), ow[3] = dw / Math.pow(2, 16), ow[4] = dw / 256, ow[5] = dw, ow[6] = 112 | xw >>> 8, ow[7] = xw, ow[8] = 128 | sw >>> 24, ow[9] = sw >>> 16, ow[10] = sw >>> 8, ow[11] = sw, ow[12] = Kw >>> 24, ow[13] = Kw >>> 16, ow[14] = Kw >>> 8, ow[15] = Kw, new ww(ow)
        }
        toString() {
          let ww = "";
          for (let dw = 0; this.bytes.length > dw; dw++) ww = ww + (this.bytes[dw] >>> 4).toString(16) + (15 & this.bytes[dw]).toString(16), 3 !== dw && 5 !== dw && 7 !== dw && 9 !== dw || (ww += "-");
          if (36 !== ww.length) throw new Error("Invalid UUIDv7 was generated");
          return ww
        }
        clone() {
          return new ww(this.bytes.slice(0))
        }
        equals(ww) {
          return 0 === this.compareTo(ww)
        }
        compareTo(ww) {
          for (let dw = 0; 16 > dw; dw++) {
            const xw = this.bytes[dw] - ww.bytes[dw];
            if (0 !== xw) return Math.sign(xw)
          }
          return 0
        }
      },
      vO = class {
        generate() {
          const ww = this.generateOrAbort();
          if (!fx(ww)) return ww;
          {
            this._timestamp = 0;
            const ww = this.generateOrAbort();
            if (fx(ww)) throw new Error("Could not generate UUID after timestamp reset");
            return ww
          }
        }
        generateOrAbort() {
          const ww = (() => {
            const ww = Date.now();
            return ix(ww) && isFinite(ww) ? Math.min(Math.max(Math.floor(ww), 0), 0xffffffffffff) : 0
          })();
          if (ww > this._timestamp) this._timestamp = ww, this._resetCounter();
          else {
            if (this._timestamp >= ww + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return oO.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new WO
        }
      };
    let OO = ww => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let dw = 0; ww.length > dw; dw++) ww[dw] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ww
    };
    gd && !fx(gd.crypto) && crypto.getRandomValues && (OO = ww => crypto.getRandomValues(ww));
    var WO = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (OO(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let SO;
    const CO = () => HO().toString(),
      HO = () => (SO || (SO = new vO)).generate();
    let bO = "";
    const mO = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let DO = null;
    const YO = {
      _is_supported() {
        if (!Tx(DO)) return DO;
        if (DO = !1, xx) try {
          const ww = `__ph_cookie_support_${CO()}`;
          YO._set(ww, "xyz"), DO = '"xyz"' === KO(ww), YO._remove(ww)
        } catch (sw) {
          DO = !1
        }
        return DO
      },
      _error(ww) {
        zv.error("cookieStore error: " + ww)
      },
      _get: KO,
      _parse(ww) {
        let dw;
        try {
          dw = JSON.parse(YO._get(ww)) || {}
        } catch (ww) {}
        return dw
      },
      _set(ww, dw, xw, sw, Kw) {
        if (!xx) return !1;
        try {
          let ow = "",
            vw = "";
          const Ow = function(ww, dw) {
            if (dw) {
              let dw = function(ww) {
                let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
                if (bO) return bO;
                if (!dw) return "";
                if (["localhost", "127.0.0.1"].includes(ww)) return "";
                const xw = ww.split(".");
                let sw = Math.min(xw.length, 8);
                const Kw = "dmn_chk_" + CO();
                for (; !bO && sw--;) {
                  const ww = xw.slice(sw).join("."),
                    ow = Kw + "=1;domain=." + ww + ";path=/";
                  dw.cookie = ow + ";max-age=3", dw.cookie.includes(Kw) && (dw.cookie = ow + ";max-age=0", bO = ww)
                }
                return bO
              }(ww);
              if (!dw) {
                const xw = (ww => {
                  const dw = ww.match(mO);
                  return dw ? dw[0] : ""
                })(ww);
                xw !== dw && zv.info("Warning: cookie subdomain discovery mismatch", xw, dw), dw = xw
              }
              return dw ? "; domain=." + dw : ""
            }
            return ""
          }(xx.location.hostname, sw);
          if (xw) {
            const ww = new Date;
            ww.setTime(ww.getTime() + 864e5 * xw), ow = "; expires=" + ww.toUTCString()
          }
          Kw && (vw = "; secure");
          const Ww = ww + "=" + encodeURIComponent(JSON.stringify(dw)) + ow + "; SameSite=Lax; path=/" + Ow + vw;
          return Ww.length > 3686.4 && zv.warn("cookieStore warning: large cookie, len=" + Ww.length), xx.cookie = Ww, !0
        } catch (ww) {
          return !1
        }
      },
      _remove(ww, dw) {
        if ((null == xx ? void 0 : xx.cookie) && (!dw || !Tx(KO(ww)))) try {
          YO._set(ww, "", -1, dw)
        } catch (ww) {
          return
        }
      }
    };
    let tO = null;
    const cO = {
        _is_supported() {
          if (!Tx(tO)) return tO;
          let ww = !0;
          if (fx(gd)) ww = !1;
          else try {
            const dw = "__mplssupport__";
            cO._set(dw, "xyz"), '"xyz"' !== cO._get(dw) && (ww = !1), cO._remove(dw)
          } catch (Kw) {
            ww = !1
          }
          return ww || zv.error("localStorage unsupported; falling back to cookie store"), tO = ww, ww
        },
        _error(ww) {
          zv.error("localStorage error: " + ww)
        },
        _get(ww) {
          try {
            return null == gd ? void 0 : gd.localStorage.getItem(ww)
          } catch (ww) {
            cO._error(ww)
          }
          return null
        },
        _parse(ww) {
          try {
            return JSON.parse(cO._get(ww)) || {}
          } catch (ww) {}
          return null
        },
        _set(ww, dw) {
          try {
            return null == gd || gd.localStorage.setItem(ww, JSON.stringify(dw)), !0
          } catch (ww) {
            cO._error(ww)
          }
          return !1
        },
        _remove(ww) {
          try {
            null == gd || gd.localStorage.removeItem(ww)
          } catch (ww) {
            cO._error(ww)
          }
        }
      },
      MO = [Yw, Ow, mw, Ww, nw, Hw, Cw, Sw, tw],
      nO = [Ew, yw, gw, wd, Ed, yd, Uw, nd],
      VO = ww => ww + "_cpm",
      IO = ["__proto__", "constructor", "prototype"],
      NO = ww => {
        if (!yx(ww)) return {};
        const dw = {};
        return Object.keys(ww).forEach((xw => {
          -1 === IO.indexOf(xw) && (dw[xw] = ww[xw])
        })), dw
      },
      PO = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const xw = {};
        return [...nO, ...dw].forEach((dw => {
          const sw = ww[dw];
          fx(sw) || Tx(sw) || "" === sw || (xw[dw] = sw)
        })), xw
      },
      yO = ww => {
        let dw = 5381,
          xw = 2166136261;
        for (let sw = 0; ww.length > sw; sw++) {
          const Kw = ww.charCodeAt(sw);
          dw = 33 * dw ^ Kw, xw = Math.imul(xw ^ Kw, 16777619)
        }
        return ww.length.toString(36) + "." + (dw >>> 0).toString(36) + "." + (xw >>> 0).toString(36)
      },
      EO = (ww, dw) => ({
        p: dw,
        f: yO(JSON.stringify(ww))
      }),
      fO = (ww, dw) => {
        if (!dw) return {
          properties: [],
          isValid: !1
        };
        try {
          const xw = YO._parse(VO(ww)),
            sw = (null == xw ? void 0 : xw.f) === yO(dw) && Nx(xw.p);
          return {
            properties: sw ? xw.p : [],
            isValid: sw
          }
        } catch (ww) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      JO = (ww, dw) => dw + "|" + (YO._get(VO(ww)) || ""),
      pO = {},
      TO = {
        _is_supported: () => !0,
        _error(ww) {
          zv.error("memoryStorage error: " + ww)
        },
        _get: ww => ww in pO ? pO[ww] : null,
        _parse: ww => ww in pO ? pO[ww] : null,
        _set: (ww, dw) => (pO[ww] = dw, !0),
        _remove(ww) {
          delete pO[ww]
        }
      };
    let UO = null;
    const iO = {
      _is_supported() {
        if (!Tx(UO)) return UO;
        if (UO = !0, fx(gd)) UO = !1;
        else try {
          const ww = "__support__";
          iO._set(ww, "xyz"), '"xyz"' !== iO._get(ww) && (UO = !1), iO._remove(ww)
        } catch (sw) {
          UO = !1
        }
        return UO
      },
      _error(ww) {
        zv.error("sessionStorage error: ", ww)
      },
      _get(ww) {
        try {
          return null == gd ? void 0 : gd.sessionStorage.getItem(ww)
        } catch (ww) {
          iO._error(ww)
        }
        return null
      },
      _parse(ww) {
        try {
          return JSON.parse(iO._get(ww)) || null
        } catch (ww) {}
        return null
      },
      _set(ww, dw) {
        try {
          return null == gd || gd.sessionStorage.setItem(ww, JSON.stringify(dw)), !0
        } catch (ww) {
          iO._error(ww)
        }
        return !1
      },
      _remove(ww) {
        try {
          null == gd || gd.sessionStorage.removeItem(ww)
        } catch (ww) {
          iO._error(ww)
        }
      }
    };
    var aO = class {
      constructor(ww) {
        this._instance = ww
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
      optInOut(ww) {
        this.Exw._set(this._storageKey, ww ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Exw._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ww,
          opt_out_capturing_cookie_prefix: dw,
          consent_persistence_name: xw
        } = this._instance.config;
        return xw || (dw ? dw + ww : "__ph_opt_in_out_" + ww)
      }
      get _storedConsent() {
        const ww = this.Exw._get(this._storageKey);
        return Rx(ww) ? 1 : Yx(zx, ww) ? 0 : -1
      }
      get Exw() {
        const ww = this._config.opt_out_capturing_persistence_type,
          dw = "localStorage" === ww ? cO : YO,
          xw = dw._is_supported() ? dw : TO;
        if (!this._persistentStore || this._persistentStore !== xw) {
          this._persistentStore = xw;
          const dw = "localStorage" === ww ? YO : cO;
          dw._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Rx(dw._get(this._storageKey))), dw._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == dx ? void 0 : dx.doNotTrack, null == dx ? void 0 : dx.msDoNotTrack, Cx.doNotTrack, null == dx ? void 0 : dx.globalPrivacyControl].some((ww => Rx(ww)))
      }
    };

    function AO(ww, dw) {
      var xw;
      const sw = null == ww || null === (xw = ww.config) || void 0 === xw ? void 0 : xw.get_current_url;
      if (!Px(sw)) return dw;
      try {
        const ww = sw(dw);
        return Jx(ww) && ww ? ww : dw
      } catch (ww) {
        return zv.error("Error in get_current_url, falling back to window.location.href", ww), dw
      }
    }

    function jO(ww) {
      var dw;
      return ww instanceof Element && ("__POSTHOG_TOOLBAR__" === ww.id || !!(null === (dw = ww.closest) || void 0 === dw ? void 0 : dw.call(ww, ".toolbar-global-fade-container")))
    }

    function hO(ww) {
      return !!ww && 1 === ww.nodeType
    }

    function qO(ww, dw) {
      return !!ww && !!ww.tagName && ww.tagName.toLowerCase() === dw.toLowerCase()
    }

    function uO(ww) {
      return !!ww && 3 === ww.nodeType
    }

    function rO(ww) {
      return !!ww && 11 === ww.nodeType && hO(ww.host)
    }

    function lO(ww) {
      return ww ? tx(ww).split(/\s+/) : []
    }

    function kO(ww, dw) {
      const xw = function(ww) {
        var dw;
        const xw = null == gd || null === (dw = gd.location) || void 0 === dw ? void 0 : dw.href;
        return fx(xw) ? void 0 : AO(ww, xw)
      }(dw);
      return !!(xw && ww && ww.some((ww => xw.match(ww))))
    }

    function QO(ww) {
      let dw = "";
      switch (typeof ww.className) {
        case "string":
          dw = ww.className;
          break;
        case "object":
          dw = (ww.className && "baseVal" in ww.className ? ww.className.baseVal : null) || ww.getAttribute("class") || "";
          break;
        default:
          dw = ""
      }
      return lO(dw)
    }

    function RO(ww) {
      return Ux(ww) ? null : tx(ww).split(/(\s+)/).filter((ww => VW(ww))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function zO(ww) {
      let dw = "";
      return HW(ww) && !bW(ww) && ww.childNodes && ww.childNodes.length && Fv(ww.childNodes, (function(ww) {
        var xw;
        uO(ww) && ww.textContent && (dw += null !== (xw = RO(ww.textContent)) && void 0 !== xw ? xw : "")
      })), tx(dw)
    }

    function eO(ww) {
      var dw;
      return fx(ww.target) ? ww.srcElement || null : (null === (dw = ww.target) || void 0 === dw ? void 0 : dw.shadowRoot) ? ww.composedPath()[0] || null : ww.target || null
    }
    const GO = ["a", "button", "form", "input", "select", "textarea", "label"];

    function FO(ww, dw) {
      const xw = ww.matches || ww.matchesSelector || ww.msMatchesSelector || ww.mozMatchesSelector || ww.webkitMatchesSelector || ww.oMatchesSelector;
      try {
        return !!xw && xw.call(ww, dw)
      } catch (ww) {
        return !1
      }
    }

    function ZO(ww, dw) {
      if (fx(dw)) return !0;
      for (const xw of ww)
        if (dw.some((ww => FO(xw, ww)))) return !0;
      return !1
    }

    function XO(ww) {
      const dw = ww.parentNode;
      return !(!dw || !hO(dw)) && dw
    }
    const BO = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      LO = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      gO = [...LO, "+", "-", "\u2212", "\u2013"],
      wW = gO.length + 10,
      dW = ["button", "a", "input", "select", "textarea", "label"],
      xW = ["button", "link", "tab", "menuitem", "option"],
      sW = (ww, dw) => /[a-z0-9]/i.test(dw) ? Yx(gO, dw) ? new RegExp(`\\b${dw}\\b`).test(ww) : ww.includes(dw) : ww === dw,
      KW = ww => Yx(dW, ww.tagName.toLowerCase()) || Yx(xW, (ww.getAttribute("role") || "").toLowerCase());

    function oW(ww) {
      let dw = "",
        xw = "";
      const sw = ww => {
        hO(ww) && HW(ww) && !bW(ww) && (dw += ` ${zO(ww)}`, xw = xw || ww.getAttribute("aria-label") || "", Fv(ww.childNodes, sw))
      };
      sw(ww), dw = tx(dw.replace(/\s+/g, " "));
      const Kw = (VW(dw) ? dw : "").toLowerCase(),
        ow = ww.getAttribute("aria-label") || (Kw ? "" : xw);
      return {
        safeText: Kw,
        ariaLabel: tx(ow).toLowerCase()
      }
    }
    const vW = [".ph-no-rageclick", ".ph-no-capture"],
      OW = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function WW(ww, dw) {
      if (!gd || SW(ww)) return !1;
      let xw, sw, Kw;
      var ow, vw;
      if (Ax(dw) ? (xw = !!dw && vW, sw = void 0, Kw = !1) : (xw = null !== (ow = null == dw ? void 0 : dw.css_selector_ignorelist) && void 0 !== ow ? ow : vW, sw = null == dw ? void 0 : dw.content_ignorelist, Kw = null !== (vw = null == dw ? void 0 : dw.ignore_text_selection) && void 0 !== vw && vw), !1 === xw) return !1;
      if (Kw && function(ww) {
          return !(!ww || !hO(ww)) && (!!qO(ww, "textarea") || (qO(ww, "input") ? Yx(OW, (ww.getAttribute("type") || "").toLowerCase()) : function(ww) {
            var dw;
            if (ww.isContentEditable) return !0;
            const xw = null === (dw = ww.getAttribute) || void 0 === dw ? void 0 : dw.call(ww, "contenteditable");
            return "true" === xw || "" === xw
          }(ww)))
        }(ww)) return !1;
      const {
        targetElementList: Ow
      } = CW(ww, !1);
      return !(sw && function(ww, dw) {
        let xw, {
          safeText: sw,
          ariaLabel: Kw
        } = dw;
        if (!0 === ww) xw = LO;
        else {
          if (!Nx(ww)) return !1;
          if (ww.length > wW) return zv.error(`[PostHog] content_ignorelist array cannot exceed ${wW} items. Use css_selector_ignorelist for more complex matching.`), !1;
          xw = ww.map((ww => ww.toLowerCase()))
        }
        return xw.some((ww => sW(sw, ww) || sW(Kw, ww)))
      }(sw, function(ww, dw) {
        for (const xw of dw)
          if (KW(xw)) return oW(xw);
        for (const xw of dw) {
          try {
            if ("pointer" !== (null == gd ? void 0 : gd.getComputedStyle(xw).getPropertyValue("cursor"))) break
          } catch (ww) {
            break
          }
          const dw = oW(xw);
          if (dw.safeText || dw.ariaLabel) return dw
        }
        return oW(ww)
      }(ww, Ow)) || ZO(Ow, xw))
    }
    const SW = ww => !ww || qO(ww, "html") || !hO(ww),
      CW = (ww, dw) => {
        if (!gd || SW(ww)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let xw = !1;
        const sw = [ww];
        let Kw = ww;
        for (; Kw.parentNode && !qO(Kw, "body");) {
          if (rO(Kw.parentNode)) {
            sw.push(Kw.parentNode.host), Kw = Kw.parentNode.host;
            continue
          }
          const ow = XO(Kw);
          if (!ow) break;
          if (dw || GO.indexOf(ow.tagName.toLowerCase()) > -1) xw = !0;
          else try {
            const ww = gd.getComputedStyle(ow);
            ww && "pointer" === ww.getPropertyValue("cursor") && (xw = !0)
          } catch (ww) {}
          sw.push(ow), Kw = ow
        }
        return {
          parentIsUsefulElement: xw,
          targetElementList: sw
        }
      };

    function HW(ww) {
      const dw = new Set;
      let xw = 0;
      for (let ow = ww; ow.parentNode && !qO(ow, "body"); ow = ow.parentNode) {
        if (xw++ >= 1e3 || dw.has(ow)) return !1;
        dw.add(ow);
        const ww = QO(ow);
        if (Yx(ww, "ph-sensitive") || Yx(ww, "ph-no-capture")) return !1
      }
      if (Yx(QO(ww), "ph-include")) return !0;
      const sw = ww.type || "";
      if (Jx(sw)) switch (sw.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Kw = ww.name || ww.id || "";
      return !Jx(Kw) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Kw.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function bW(ww) {
      return !!(qO(ww, "input") && !["button", "checkbox", "submit", "reset"].includes(ww.type) || qO(ww, "select") || qO(ww, "textarea") || "true" === ww.getAttribute("contenteditable"))
    }
    const mW = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      DW = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      YW = [16, 15, 14, 13],
      tW = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      cW = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      MW = /[0-9A-Za-z_]/;

    function nW(ww) {
      let dw = 0,
        xw = !1;
      for (let sw = ww.length - 1; sw >= 0; sw--) {
        let Kw = ww.charCodeAt(sw) - 48;
        xw && (Kw *= 2, Kw > 9 && (Kw -= 9)), dw += Kw, xw = !xw
      }
      return dw % 10 == 0
    }

    function VW(ww) {
      let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Ux(ww)) return !1;
      if (Jx(ww)) {
        if (ww = tx(ww), dw ? mW.test((ww || "").replace(/[- ]/g, "")) : function(ww) {
            let dw;
            for (DW.lastIndex = 0; dw = DW.exec(ww);) {
              const ww = dw[2];
              if (!ww) continue;
              const xw = ww.replace(/[- ]/g, "");
              for (let dw = 0; xw.length > dw; dw++)
                for (const ww of YW) {
                  const sw = dw + ww;
                  if (xw.length >= sw) {
                    const ww = xw.slice(dw, sw);
                    if (mW.test(ww) && nW(ww)) return !0
                  }
                }
            }
            return !1
          }(ww)) return !1;
        if (dw ? tW.test(ww) : function(ww) {
            let dw;
            for (cW.lastIndex = 0; dw = cW.exec(ww);) {
              const ww = dw[1],
                xw = dw[3];
              if (!(ww && xw && MW.test(ww) && MW.test(xw))) return !0
            }
            return !1
          }(ww)) return !1
      }
      return !0
    }

    function IW(ww) {
      let dw = zO(ww);
      return dw = `${dw} ${NW(ww)}`.trim(), VW(dw) ? dw : ""
    }

    function NW(ww) {
      let dw = "";
      return ww && ww.childNodes && ww.childNodes.length && Fv(ww.childNodes, (function(ww) {
        var xw;
        if (ww && "span" === (null === (xw = ww.tagName) || void 0 === xw ? void 0 : xw.toLowerCase())) try {
          const xw = zO(ww);
          dw = `${dw} ${xw}`.trim(), ww.childNodes && ww.childNodes.length && (dw = `${dw} ${NW(ww)}`.trim())
        } catch (ww) {
          zv.error("[AutoCapture]", ww)
        }
      })), dw
    }

    function PW(ww) {
      return ww.replace(/"|\\"/g, '\\"')
    }

    function yW(ww) {
      const dw = ww.attr__class;
      if (dw) return Nx(dw) ? dw : lO(dw)
    }
    const EW = ev("[Dead Clicks]"),
      fW = () => !0,
      JW = ww => {
        var dw;
        const xw = !!(null === (dw = ww.instance.persistence) || void 0 === dw ? void 0 : dw.get_property(kw)),
          sw = ww.instance.config.capture_dead_clicks;
        return Ax(sw) ? sw : !!yx(sw) || xw
      };
    var pW = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ww, dw, xw) {
        this.instance = ww, this.isEnabled = dw, this.onCapture = xw, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ww) {
        if (!ww.ok) return;
        const dw = ww.config;
        "captureDeadClicks" in dw && (this.instance.persistence && this.instance.persistence.register({
          [kw]: dw.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ww) {
        var dw, xw, sw;
        (null === (dw = Cx.__PosthogExtensions__) || void 0 === dw ? void 0 : dw.initDeadClicksAutocapture) ? ww(): null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (sw = xw.loadExternalDependency) || void 0 === sw || sw.call(xw, this.instance, "dead-clicks-autocapture", (dw => {
          dw ? EW.error("failed to load script", dw) : ww()
        }))
      }
      _start() {
        var ww;
        if (xx) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ww = Cx.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.initDeadClicksAutocapture)) {
            const ww = yx(this.instance.config.capture_dead_clicks) ? yK({}, this.instance.config.capture_dead_clicks) : {};
            ww.__onCapture = this.onCapture, this.onCapture && (ww.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Cx.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ww), this._lazyLoadedDeadClicksAutocapture.start(xx), EW.info("starting...")
          }
        } else EW.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, EW.info("stopping..."))
      }
    };
    const TW = ev("[SegmentIntegration]");

    function UW(ww, dw) {
      let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const sw = ww.config.segment;
      if (!sw) return dw();
      const {
        analytics: Kw,
        filterProperties: ow
      } = (ww => Px(ww.register))(vw = sw) ? {
        analytics: vw
      } : vw;
      var vw;
      ! function(ww, dw, xw, sw) {
        const Kw = dw => {
            const Kw = () => dw.anonymousId() || CO();
            ww.config.get_device_id = Kw, sw && dw.id() && (ww.register({
              distinct_id: dw.id(),
              $device_id: Kw()
            }), ww.persistence.set_property(nd, ed)), xw(sw ? void 0 : dw.anonymousId() || void 0)
          },
          ow = dw.user();
        "then" in ow && Px(ow.then) ? ow.then(Kw) : Kw(ow)
      }(ww, Kw, (xw => {
        Kw.register(function(ww, dw) {
          let {
            filterProperties: xw
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || TW.warn("This browser does not have Promise support, and can not use the segment integration");
          const sw = (sw, Kw) => {
            if (!Kw) return sw;
            const ow = !!dw && sw.event.anonymousId === dw && !sw.event.userId;
            ow || sw.event.userId || sw.event.anonymousId === ww.get_distinct_id() || (TW.info("No userId set, resetting PostHog"), ww.reset()), ow || (dw = void 0), sw.event.userId && sw.event.userId !== ww.get_distinct_id() && (TW.info("UserId set, identifying with PostHog"), ww.identify(sw.event.userId));
            let vw = ww.calculateEventProperties(Kw, sw.event.properties);
            if (!Ux(xw)) {
              const ww = sw.event.properties || {},
                dw = {};
              for (const xw of Object.keys(vw)) Vx.call(ww, xw) || (dw[xw] = vw[xw]);
              const Kw = ((ww, dw) => {
                const xw = Nx(ww) ? ww : [ww];
                let sw = yK({}, dw);
                for (const Kw of xw) try {
                  if (sw = Kw(sw), Ux(sw)) return null
                } catch (ww) {
                  return TW.error("Error in Segment filterProperties:", ww), null
                }
                return sw
              })(xw, dw);
              if (Ux(Kw)) return sw;
              vw = Kw
            }
            return sw.event.properties = Object.assign({}, vw, sw.event.properties), sw
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ww => sw(ww, ww.event.event),
            page: ww => sw(ww, Zd),
            identify: ww => sw(ww, Bd),
            screen: ww => sw(ww, "$screen")
          }
        }(ww, xw, {
          filterProperties: ow
        })).then((() => {
          dw()
        }), (ww => {
          TW.error("Failed to register the Segment integration", ww), dw()
        }))
      }), xw)
    }
    const iW = "posthog-js";

    function aW(ww) {
      let {
        organization: dw,
        projectId: xw,
        prefix: sw,
        severityAllowList: Kw = ["error"],
        sendExceptionsToPostHog: ow = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return vw => {
        var Ow, Ww, Sw, Cw, Hw;
        if ("*" !== Kw && !Kw.includes(vw.level) || !ww.__loaded) return vw;
        vw.tags || (vw.tags = {});
        const bw = ww.requestRouter.endpointFor("ui", `/project/${ww.config.token}/person/${ww.get_distinct_id()}`);
        vw.tags["PostHog Person URL"] = bw, ww.sessionRecordingStarted() && (vw.tags["PostHog Recording URL"] = ww.get_session_replay_url({
          withTimestamp: !0
        }));
        const mw = (null === (Ow = vw.exception) || void 0 === Ow ? void 0 : Ow.values) || [],
          Dw = mw.map((ww => yK(yK({}, ww), {}, {
            stacktrace: ww.stacktrace ? yK(yK({}, ww.stacktrace), {}, {
              type: "raw",
              frames: (ww.stacktrace.frames || []).map((ww => yK(yK({}, ww), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Yw = {
            $exception_message: (null === (Ww = mw[0]) || void 0 === Ww ? void 0 : Ww.value) || vw.message,
            $exception_type: null === (Sw = mw[0]) || void 0 === Sw ? void 0 : Sw.type,
            $exception_level: vw.level,
            $exception_list: Dw,
            $sentry_event_id: vw.event_id,
            $sentry_exception: vw.exception,
            $sentry_exception_message: (null === (Cw = mw[0]) || void 0 === Cw ? void 0 : Cw.value) || vw.message,
            $sentry_exception_type: null === (Hw = mw[0]) || void 0 === Hw ? void 0 : Hw.type,
            $sentry_tags: vw.tags
          };
        var tw;
        return dw && xw && (Yw.$sentry_url = (sw || "https://sentry.io/organizations/") + dw + "/issues/?project=" + xw + "&query=" + vw.event_id), ow && (null === (tw = ww.exceptions) || void 0 === tw || tw.sendExceptionEvent(Yw)), vw
      }
    }
    var AW = class {
        constructor(ww, dw, xw, sw, Kw, ow) {
          this.name = iW, this.setupOnce = function(vw) {
            vw(aW(ww, {
              organization: dw,
              projectId: xw,
              prefix: sw,
              severityAllowList: Kw,
              sendExceptionsToPostHog: null == ow || ow
            }))
          }
        }
      },
      jW = class {
        constructor(ww) {
          this._onSessionIdChange = (ww, dw, xw) => {
            xw && (xw.noSessionId || xw.activityTimeout || xw.sessionPastMaximumLength || xw.crossTabAdoption) && (zv.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ww,
              changeReason: xw
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = ww, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var ww;
          this._unsubscribeSessionId = null === (ww = this._instance.sessionManager) || void 0 === ww ? void 0 : ww.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var ww;
          null === (ww = this._unsubscribeSessionId) || void 0 === ww || ww.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(ww, dw) {
          var xw;
          const sw = this._previousPageViewProperties(ww, dw);
          return this._currentPageview = {
            pathname: null !== (xw = null == gd ? void 0 : gd.location.pathname) && void 0 !== xw ? xw : "",
            pageViewId: dw,
            timestamp: ww
          }, this._instance.scrollManager.resetContext(), sw
        }
        doPageLeave(ww) {
          var dw;
          return this._previousPageViewProperties(ww, null === (dw = this._currentPageview) || void 0 === dw ? void 0 : dw.pageViewId)
        }
        doEvent() {
          var ww;
          return {
            $pageview_id: null === (ww = this._currentPageview) || void 0 === ww ? void 0 : ww.pageViewId
          }
        }
        _previousPageViewProperties(ww, dw) {
          const xw = this._currentPageview;
          if (!xw) return {
            $pageview_id: dw
          };
          let sw = {
            $pageview_id: dw,
            $prev_pageview_id: xw.pageViewId
          };
          const Kw = this._instance.scrollManager.getContext();
          if (Kw && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ww,
              lastScrollY: dw,
              maxScrollY: xw,
              maxContentHeight: ow,
              lastContentY: vw,
              maxContentY: Ow
            } = Kw;
            if (!(fx(ww) || fx(dw) || fx(xw) || fx(ow) || fx(vw) || fx(Ow))) {
              ww = Math.ceil(ww), dw = Math.ceil(dw), xw = Math.ceil(xw), ow = Math.ceil(ow), vw = Math.ceil(vw), Ow = Math.ceil(Ow);
              const Kw = ww > 1 ? Bx(dw / ww, 0, 1, zv) : 1,
                Ww = ww > 1 ? Bx(xw / ww, 0, 1, zv) : 1,
                Sw = ow > 1 ? Bx(vw / ow, 0, 1, zv) : 1,
                Cw = ow > 1 ? Bx(Ow / ow, 0, 1, zv) : 1;
              sw = Zv(sw, {
                $prev_pageview_last_scroll: dw,
                $prev_pageview_last_scroll_percentage: Kw,
                $prev_pageview_max_scroll: xw,
                $prev_pageview_max_scroll_percentage: Ww,
                $prev_pageview_last_content: vw,
                $prev_pageview_last_content_percentage: Sw,
                $prev_pageview_max_content: Ow,
                $prev_pageview_max_content_percentage: Cw
              })
            }
          }
          return xw.pathname && (sw.$prev_pageview_pathname = xw.pathname), xw.timestamp && (sw.$prev_pageview_duration = (ww.getTime() - xw.timestamp.getTime()) / 1e3), sw
        }
      };
    const hW = ["flags", "surveys"],
      qW = {
        [Pw]: {
          exposure: "hidden"
        },
        [Jw]: {
          exposure: "hidden"
        },
        [pw]: {
          exposure: "hidden"
        },
        [Aw]: {
          exposure: "hidden"
        },
        [Uw]: {
          exposure: "hidden"
        },
        [aw]: {
          exposure: "hidden"
        },
        [jw]: {
          exposure: "event"
        },
        [hw]: {
          exposure: "hidden"
        },
        [Rw]: {
          exposure: "hidden"
        },
        [qw]: {
          exposure: "event"
        },
        [uw]: {
          exposure: "hidden"
        },
        [rw]: {
          exposure: "event"
        },
        [lw]: {
          exposure: "event"
        },
        [kw]: {
          exposure: "event"
        },
        [Qw]: {
          exposure: "hidden"
        },
        [zw]: {
          exposure: "event"
        },
        [ew]: {
          exposure: "hidden"
        },
        [Gw]: {
          exposure: "hidden"
        },
        [gw]: {
          exposure: "hidden"
        },
        [wd]: {
          exposure: "event"
        },
        [Fw]: {
          exposure: "event",
          shouldSkipFromEventProperties: ww => Tx(ww)
        },
        [dd]: {
          exposure: "event"
        },
        [xd]: {
          exposure: "event"
        },
        [sd]: {
          exposure: "event"
        },
        [Kd]: {
          exposure: "event"
        },
        [od]: {
          exposure: "hidden"
        },
        [mw]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ow]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [vw]: {
          exposure: "hidden"
        },
        [Ww]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [nw]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Hw]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [bw]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Vw]: {
          exposure: "hidden"
        },
        [Iw]: {
          exposure: "hidden"
        },
        [Yw]: {
          exposure: "hidden"
        },
        [Dw]: {
          exposure: "hidden"
        },
        [Od]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Wd]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Sd]: {
          exposure: "event"
        },
        [Cd]: {
          exposure: "hidden"
        },
        [Hd]: {
          exposure: "hidden"
        },
        [bd]: {
          exposure: "hidden"
        },
        [md]: {
          exposure: "hidden"
        },
        [Dd]: {
          exposure: "hidden"
        },
        [Yd]: {
          exposure: "event"
        },
        [td]: {
          exposure: "event"
        },
        [cd]: {
          exposure: "event"
        },
        [Md]: {
          exposure: "event"
        },
        [tw]: {
          exposure: "hidden"
        },
        [Mw]: {
          exposure: "hidden"
        },
        [vd]: {
          exposure: "event"
        },
        [Sw]: {
          exposure: "hidden"
        },
        [Cw]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [nd]: {
          exposure: "hidden"
        },
        [Vd]: {
          exposure: "hidden"
        },
        [Id]: {
          exposure: "hidden"
        },
        [Nd]: {
          exposure: "hidden"
        },
        [Pd]: {
          exposure: "hidden"
        },
        [yd]: {
          exposure: "hidden"
        },
        [Ed]: {
          exposure: "hidden"
        },
        [Zw]: {
          exposure: "event"
        },
        [Xw]: {
          exposure: "event"
        },
        [Bw]: {
          exposure: "event"
        },
        [Lw]: {
          exposure: "event"
        },
        [pd]: {
          exposure: "event"
        },
        [Td]: {
          exposure: "event"
        },
        [Ud]: {
          exposure: "hidden"
        },
        [Ad]: {
          exposure: "hidden"
        },
        [jd]: {
          exposure: "hidden"
        },
        [hd]: {
          exposure: "hidden"
        },
        [qd]: {
          exposure: "hidden"
        },
        [ud]: {
          exposure: "hidden"
        },
        [rd]: {
          exposure: "hidden"
        },
        [ld]: {
          exposure: "hidden"
        },
        [kd]: {
          exposure: "hidden"
        },
        [Qd]: {
          exposure: "event"
        }
      },
      uW = [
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
      rW = ww => {
        const dw = qW[ww];
        if (dw) return dw;
        for (const [xw, sw] of uW)
          if (0 === ww.indexOf(xw)) return sw
      };

    function lW() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (sw) {
        return
      }
    }
    const kW = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (sw) {
          return !1
        }
      },
      QW = (ww, dw) => ww >= dw && kW(),
      RW = (ww, dw, xw, sw) => {
        if (0 === ww) {
          if (kW()) {
            const ww = dw + 1;
            return ww === xw && sw(), ww
          }
          return dw
        }
        return 0
      },
      zW = (ww, dw) => {
        try {
          let xw;
          return JSON.stringify(ww, ((ww, dw) => {
            var sw;
            return rx(dw) ? (null !== (sw = xw) && void 0 !== sw || (xw = new WeakMap), xw.has(dw) || xw.set(dw, gv(dw)), xw.get(dw)) : "bigint" == typeof dw ? dw.toString() : dw
          }), dw)
        } catch (dw) {
          return Mx(ww)
        }
      },
      eW = ww => {
        const dw = null == xx ? void 0 : xx.createElement("a");
        return fx(dw) ? null : (dw.href = ww, dw)
      },
      GW = function(ww, dw) {
        const xw = ((ww.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let sw;
        for (let Kw = 0; xw.length > Kw; Kw++) {
          const ww = xw[Kw].split("=");
          if (ww[0] === dw) {
            sw = ww;
            break
          }
        }
        if (!Nx(sw) || 2 > sw.length) return "";
        {
          let ww = sw[1];
          try {
            ww = decodeURIComponent(ww)
          } catch (dw) {
            zv.error("Skipping decoding for malformed query param: " + ww)
          }
          return ww.replace(/\+/g, " ")
        }
      },
      FW = function(ww, dw, xw) {
        if (!ww || !dw || !dw.length) return ww;
        const sw = ww.split("#"),
          Kw = sw[1],
          ow = (sw[0] || "").split("?"),
          vw = ow[1],
          Ow = ow[0],
          Ww = (vw || "").split("&"),
          Sw = [];
        for (let Hw = 0; Ww.length > Hw; Hw++) {
          const ww = Ww[Hw].split("=");
          Nx(ww) && (dw.includes(ww[0]) ? Sw.push(ww[0] + "=" + xw) : Sw.push(Ww[Hw]))
        }
        let Cw = Ow;
        return null != vw && (Cw += "?" + Sw.join("&")), null != Kw && (Cw += "#" + Kw), Cw
      },
      ZW = function(ww, dw) {
        const xw = ww.match(new RegExp(dw + "=([^&]*)"));
        return xw ? xw[1] : null
      },
      XW = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      BW = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...XW],
      LW = "<masked>",
      gW = ["li_fat_id"];

    function wS(ww, dw, xw) {
      if (!xx) return {};
      const sw = dw ? [...XW, ...xw || []] : [],
        Kw = dS(FW(xx.URL, sw, LW), ww),
        ow = function() {
          const ww = {};
          return Fv(gW, (function(dw) {
            const xw = KO(dw);
            ww[dw] = xw || null
          })), ww
        }();
      return Zv(ow, Kw)
    }

    function dS(ww, dw) {
      const xw = BW.concat(dw || []),
        sw = {};
      return Fv(xw, (function(dw) {
        const xw = GW(ww, dw);
        sw[dw] = xw || null
      })), sw
    }

    function xS(ww) {
      const dw = function(ww) {
          return ww ? 0 === ww.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ww.search("https?://(.*)bing.com") ? "bing" : 0 === ww.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ww.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ww),
        xw = "yahoo" != dw ? "q" : "p",
        sw = {};
      if (!Tx(dw)) {
        sw.$search_engine = dw;
        const ww = xx ? GW(xx.referrer, xw) : "";
        ww.length && (sw.ph_keyword = ww)
      }
      return sw
    }

    function sS() {
      return navigator.language || navigator.userLanguage
    }

    function KS() {
      const ww = sS();
      return "string" == typeof ww ? ww.split("-")[0] : void 0
    }
    const oS = "$direct";

    function vS() {
      return (null == xx ? void 0 : xx.referrer) || oS
    }

    function OS(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sw = ww ? [...XW, ...dw || []] : [],
        Kw = xw ? tK(null == sx ? void 0 : sx.href) : null == sx ? void 0 : sx.href,
        ow = null == Kw ? void 0 : Kw.substring(0, 1e3);
      return {
        r: vS().substring(0, 1e3),
        u: ow ? FW(ow, sw, LW) : void 0
      }
    }

    function WS(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var xw;
      const {
        r: sw,
        u: Kw
      } = ww, ow = dw ? tK(Kw) : Kw, vw = {
        $referrer: sw,
        $referring_domain: null == sw ? void 0 : sw == oS ? oS : null === (xw = eW(sw)) || void 0 === xw ? void 0 : xw.host
      };
      if (ow) {
        vw.$current_url = ow;
        const ww = eW(ow);
        vw.$host = null == ww ? void 0 : ww.host, vw.$pathname = null == ww ? void 0 : ww.pathname;
        const dw = dS(ow);
        Zv(vw, dw)
      }
      if (sw) {
        const ww = xS(sw);
        Zv(vw, ww)
      }
      return vw
    }

    function SS() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (sw) {
        return
      }
    }
    const CS = {
        flags: Cw,
        surveys: Wd
      },
      HS = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      bS = ww => `${ww}_cookie_identity_change_pending`,
      mS = ww => {
        let dw = "",
          xw = 0;
        for (const sw of ww) {
          const ww = encodeURIComponent(JSON.stringify(sw).slice(1, -1)).length;
          if (xw + ww > 1e3) break;
          dw += sw, xw += ww
        }
        return dw
      },
      DS = "main",
      YS = [mw, Ow, Ww, nw, Hw, Cw, bw, Yw],
      tS = ww => -1 !== YS.indexOf(ww),
      cS = [Uw, aw],
      MS = ww => -1 !== cS.indexOf(ww),
      nS = (ww, dw) => {
        try {
          return JSON.stringify(ww) === JSON.stringify(dw)
        } catch (ow) {
          return ww === dw
        }
      },
      VS = ww => {
        if (!ww) return {};
        const dw = JSON.parse(ww);
        return yx(dw) ? dw : {}
      },
      IS = (ww, dw) => {
        Fv(ww, ((xw, sw) => {
          const Kw = rW(sw);
          Kw && "event" !== Kw.exposure || {}.hasOwnProperty.call(dw, sw) || delete ww[sw]
        }))
      };
    var NS = class {
      constructor(ww, dw) {
        let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ww.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ww, this._ownsSplitStorage = xw, this.props = {}, this._campaign_params_url = void 0, this._name = (ww => {
            let dw = "";
            return ww.token && (dw = ww.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ww.persistence_name ? "ph_" + ww.persistence_name : "ph_" + dw + "_posthog"
          })(ww), this._disabled = ww.disable_persistence || !!dw, this.Exw = this._buildStorage(ww), this._splitStorage = this._resolveSplitStorage(ww), this.load(sw), this._markLoadedCrossTabFeatureFlagChangesPending(), ww.debug && zv.info("Persistence loaded", ww.persistence, yK({}, this.props)), this.update_config(ww, ww, dw), this.save(), gd) {
          const ww = () => this.flush();
          xO(gd, "beforeunload", ww, {
            capture: !1
          }), xO(gd, "pagehide", ww, {
            capture: !1
          }), this._onStorage = ww => {
            if (this._splitStorageEligible && (!ww.storageArea || ww.storageArea === (null == gd ? void 0 : gd.localStorage)) && ww.key)
              if (ww.key !== this._name) {
                if (this._splitStorage) {
                  const dw = hW.find((dw => ww.key === this._groupEntryName(dw)));
                  dw && this._syncCrossTabFeatureFlagProperties(ww.key, dw)
                }
              } else this._syncCrossTabFeatureFlagProperties(ww.key, DS)
          }, xO(gd, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ww) {
        Object.entries(ww).forEach((ww => {
          let [dw, xw] = ww;
          const sw = this._pendingCrossTabFeatureFlagChanges.get(dw);
          if (!tS(dw) || !0 === sw) return;
          if (!0 === xw) return void this._setCrossTabFeatureFlagChangesPending(dw, !0);
          const Kw = new Set(sw || []);
          xw.forEach((ww => Kw.add(ww))), Kw.size && this._setCrossTabFeatureFlagChangesPending(dw, Kw)
        }))
      }
      onCrossTabFeatureFlagChange(ww) {
        return this._crossTabFeatureFlagHandlers.add(ww), () => this._crossTabFeatureFlagHandlers.delete(ww)
      }
      destroy() {
        this._onStorage && gd && (gd.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ww, dw) {
        let xw, sw, Kw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (sw = cO._get(ww), Tx(sw)) {
            const ww = this._slotWriteState(dw);
            return ww.storageValue = null, dw !== DS && (ww.persisted = !1), !1
          }
          xw = VS(sw)
        } catch (ww) {
          return !1
        }
        const ow = dw === DS ? xw : cO._parse(this._name);
        if (ow && this._hasCrossTabFeatureFlagIdentityMismatch(ow)) return !1;
        const vw = this._mergeCrossTabFeatureFlagProperties(xw, dw, Kw);
        return dw === DS && this._splitStorage && !nS(this._partitionProps().main, xw) || this._rememberCrossTabStorageFingerprint(xw, dw, !0, sw), vw
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ww) {
        const dw = this.props[yw],
          xw = ww[yw];
        return !fx(dw) && !fx(xw) && dw !== xw
      }
      _rememberCrossTabStorageFingerprint(ww, dw, xw, sw) {
        const Kw = this._slotWriteState(dw);
        Kw.storageValue = sw, dw !== DS && (Kw.persisted = xw);
        try {
          Kw.fingerprint = this._entryFingerprint(ww, dw)
        } catch (ww) {
          Kw.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ww, dw, xw) {
        let sw = !1;
        return YS.forEach((xw => {
          var Kw;
          const ow = null === (Kw = rW(xw)) || void 0 === Kw ? void 0 : Kw.storageGroup;
          if (dw === DS && this._splitStorage && ow || dw !== DS && ow !== dw) return;
          const vw = xw in ww,
            Ow = this._mergePendingCrossTabFeatureFlagChanges(xw, vw ? ww[xw] : void 0),
            Ww = this._pendingCrossTabFeatureFlagChanges.has(xw) ? xw in this.props : vw;
          Ww === xw in this.props && nS(Ow, this.props[xw]) || (Ww ? this._setProp(xw, Ow, !1) : this._deleteProp(xw, !1), sw = !0)
        })), sw && xw && this._crossTabFeatureFlagHandlers.forEach((ww => ww())), sw
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ww = cO._get(this._name),
            dw = this._slotWriteState(DS);
          let xw, sw = !1,
            Kw = !1;
          if (ww !== dw.storageValue)
            if (Tx(ww)) dw.storageValue = null;
            else {
              if (xw = VS(ww), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(xw), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Kw = this._mergeCrossTabFeatureFlagProperties(xw, DS, !1), !this._splitStorage || nS(this._partitionProps().main, xw) ? this._rememberCrossTabStorageFingerprint(xw, DS, !0, ww) : dw.storageValue = ww, sw = !0
            } return this._splitStorage && hW.forEach((ww => {
            const dw = cO._get(this._groupEntryName(ww)),
              ow = this._slotWriteState(ww),
              vw = xw || {},
              Ow = sw && YS.some((dw => {
                var xw;
                return (null === (xw = rW(dw)) || void 0 === xw ? void 0 : xw.storageGroup) === ww && dw in vw
              }));
            if (dw === ow.storageValue && !Ow) return;
            if (Tx(dw)) return ow.storageValue = null, ow.persisted = !1, void(Ow && (Kw = this._mergeCrossTabFeatureFlagProperties(vw, ww, !1) || Kw));
            const Ww = VS(dw);
            Kw = this._mergeCrossTabFeatureFlagProperties(Ww, ww, !1) || Kw, this._rememberCrossTabStorageFingerprint(Ww, ww, !0, dw)
          })), Kw
        } catch (sw) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ww, dw) {
        this._pendingCrossTabFeatureFlagChanges.set(ww, dw);
        const xw = rW(ww);
        (null == xw ? void 0 : xw.volatile) || (this._slotWriteState((this._splitStorage ? null == xw ? void 0 : xw.storageGroup : void 0) || DS).fingerprint = void 0, this._markGroupDirty(ww))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        YS.forEach((ww => this._pendingCrossTabFeatureFlagChanges.set(ww, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ww = cO._get(this._name),
            dw = VS(ww);
          this._slotWriteState(DS).storageValue = ww, YS.forEach((ww => {
            var xw;
            const sw = this._splitStorage ? null === (xw = rW(ww)) || void 0 === xw ? void 0 : xw.storageGroup : void 0,
              Kw = sw ? cO._get(this._groupEntryName(sw)) : null;
            if (sw) {
              const ww = this._slotWriteState(sw);
              ww.storageValue = Kw, ww.persisted = !Tx(Kw)
            }
            const ow = sw && !Tx(Kw) ? VS(Kw) : dw;
            ww in this.props ? this._markPendingCrossTabFeatureFlagChanges(ww, ow[ww], this.props[ww]) : ww in ow && this._setCrossTabFeatureFlagChangesPending(ww, !0)
          }))
        } catch (sw) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ww, dw) {
        const xw = this._pendingCrossTabFeatureFlagChanges.get(ww);
        if (!xw) return dw;
        if (!0 === xw) return this.props[ww];
        if ("$active_feature_flags" === ww) {
          const sw = new Set(Nx(dw) ? dw : []),
            Kw = new Set(Nx(this.props[ww]) ? this.props[ww] : []);
          return xw.forEach((ww => Kw.has(ww) ? sw.add(ww) : sw.delete(ww))), Array.from(sw)
        }
        const sw = yx(dw) ? yK({}, dw) : {},
          Kw = yx(this.props[ww]) ? this.props[ww] : {};
        return xw.forEach((ww => {
          ww in Kw ? sw[ww] = Kw[ww] : delete sw[ww]
        })), sw
      }
      _markPendingCrossTabFeatureFlagChanges(ww, dw, xw) {
        if (!tS(ww)) return;
        const sw = this._pendingCrossTabFeatureFlagChanges.get(ww);
        if (!0 === sw) return;
        let Kw = dw;
        if (this._splitStorageEligible) try {
          var ow;
          const dw = this._splitStorage ? null === (ow = rW(ww)) || void 0 === ow ? void 0 : ow.storageGroup : void 0,
            xw = dw ? this._groupEntryName(dw) : this._name;
          Kw = VS(cO._get(xw))[ww]
        } catch (ww) {}
        const vw = new Set(sw || []);
        if ("$active_feature_flags" === ww) {
          if (!fx(dw) && !Nx(dw) || !fx(Kw) && !Nx(Kw) || !Nx(xw)) return void this._setCrossTabFeatureFlagChangesPending(ww, !0);
          const sw = new Set(dw || []),
            ow = new Set(Kw || []),
            Ow = new Set(xw);
          new Set([...sw, ...Ow]).forEach((ww => {
            sw.has(ww) !== Ow.has(ww) && vw.add(ww)
          })), vw.forEach((ww => {
            ow.has(ww) === Ow.has(ww) && vw.delete(ww)
          }))
        } else {
          if (!yx(xw)) return void(nS(Kw, xw) ? this._pendingCrossTabFeatureFlagChanges.delete(ww) : this._setCrossTabFeatureFlagChangesPending(ww, !0));
          {
            if (!fx(dw) && !yx(dw) || fx(dw) && Ex(xw) && fx(Kw)) return void this._setCrossTabFeatureFlagChangesPending(ww, !0);
            const sw = yx(dw) ? dw : {},
              ow = yx(Kw) ? Kw : {};
            new Set([...Object.keys(sw), ...Object.keys(xw)]).forEach((ww => {
              ww in sw == ww in xw && nS(sw[ww], xw[ww]) || vw.add(ww)
            })), vw.forEach((ww => {
              ww in ow == ww in xw && nS(ow[ww], xw[ww]) && vw.delete(ww)
            }))
          }
        }
        vw.size ? this._setCrossTabFeatureFlagChangesPending(ww, vw) : this._pendingCrossTabFeatureFlagChanges.delete(ww)
      }
      _saveDebounceMs() {
        var ww;
        const dw = null === (ww = this._config) || void 0 === ww ? void 0 : ww.persistence_save_debounce_ms;
        return ix(dw) && dw > 0 ? dw : 0
      }
      _rememberCurrentCookieProperties(ww) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ww) try {
            const dw = PO(ww, this._config.cookie_persisted_properties || []),
              xw = EO(dw, this._config.cookie_persisted_properties || []),
              sw = JSON.stringify(dw) + "|" + JSON.stringify(xw),
              Kw = YO._get(this._name) || void 0;
            Kw && JO(this._name, Kw) === sw && (this._lastSeenCookiePropertiesFingerprint = sw, this._lastSeenMainCookieValue = Kw)
          } catch (ww) {} else try {
            const ww = YO._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ww ? JO(this._name, ww) : void 0, this._lastSeenMainCookieValue = ww
          } catch (ww) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ww) {
        let dw, xw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !xw || this._cookieSyncSuppressed || !ww.cookieWinsOnConflict || "localstorage+cookie" !== ww.persistence.toLowerCase()) return !1;
        try {
          dw = YO._get(this._name) || void 0
        } catch (ww) {}
        if (!dw || dw === this._lastSeenMainCookieValue) return !1;
        const sw = JO(this._name, dw);
        let Kw;
        try {
          Kw = NO(JSON.parse(dw))
        } catch (ww) {
          return !1
        }
        if ((YO._get(this._name) || void 0) !== dw) return !1;
        this._lastSeenCookiePropertiesFingerprint = sw, this._lastSeenMainCookieValue = dw;
        const ow = fO(this._name, dw),
          vw = [...nO, ...ow.properties],
          bw = {};
        if (Object.keys(Kw).forEach((ww => {
            const dw = Kw[ww];
            (fx(dw) || Tx(dw) || "" === dw || "$user_state" === ww && "anonymous" !== dw && "identified" !== dw) && (bw[ww] = !0, delete Kw[ww])
          })), Ex(Kw)) return !1;
        const Mw = "distinct_id" in Kw || "anonymous" === Kw.$user_state || "identified" === Kw.$user_state,
          Vw = this.props,
          Iw = Vw[yw],
          Nw = Vw[nd],
          Pw = Zv({}, Vw);
        [...nO, ...ww.cookie_persisted_properties || []].forEach((ww => {
          if (-1 !== vw.indexOf(ww) && !(ww in Kw) && !bw[ww] && (Mw || "distinct_id" !== ww && "$user_state" !== ww)) {
            const dw = Pw[ww];
            (ow.isValid || -1 === nO.indexOf(ww) || !1 !== dw && 0 !== dw) && delete Pw[ww]
          }
        })), this.props = Zv(Pw, Kw), YS.forEach((ww => {
          const dw = ww in this.props;
          ww in Vw === dw && nS(Vw[ww], this.props[ww]) || (dw ? this._markPendingCrossTabFeatureFlagChanges(ww, Vw[ww], this.props[ww]) : this._setCrossTabFeatureFlagChangesPending(ww, !0))
        })), !Mw || "$user_state" in Kw || "$user_state" in this.props || this._setProp(nd, zd);
        const Ew = this.props[yw],
          fw = this.props[nd];
        return !Mw || Ew === Iw && fw === Nw || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, iO._set(bS(this._name), !0), this._deleteProp(Yw), this._deleteProp(Ow), this._deleteProp(mw), this._deleteProp(Ww), this._deleteProp(nw), this._deleteProp(Hw), this._deleteProp(Cw), this._deleteProp(Sw), this._deleteProp(tw), "anonymous" !== fw || "identified" !== Nw && "anonymous" !== Kw.$user_state && (fx(Iw) || Ew === Iw) || (IS(this.props, Kw), this._deleteProp(Dw)), "identified" === fw ? this.props.$user_id = Ew : delete this.props.$user_id, this._deleteProp(Jw)), !0
      }
      consumeCookieIdentityChange() {
        const ww = bS(this._name),
          dw = this._cookieIdentityChangePending || !!iO._get(ww);
        return this._cookieIdentityChangePending = !1, dw && iO._remove(ww), dw
      }
      _beginCookieSyncSuppression() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ww || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (fx(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[DS], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ww ? this._publishSuppressedCookieSnapshot() : fx(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ww) {
        -1 === HS.indexOf(ww.persistence.toLowerCase()) && (zv.critical("Unknown persistence type " + ww.persistence + "; falling back to localStorage+cookie"), ww.persistence = "localStorage+cookie");
        const dw = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const sw = [...nO, ...ww];
          return yK(yK({}, cO), {}, {
            _parse(ww) {
              try {
                let ow, vw = {};
                try {
                  ow = YO._get(ww) || void 0, vw = ow ? NO(JSON.parse(ow)) : {}
                } catch (ww) {}
                const Ow = JSON.parse(cO._get(ww) || "{}");
                let Ww;
                if (dw) {
                  const dw = fO(ww, ow),
                    xw = [...nO, ...dw.properties],
                    Sw = {};
                  Object.keys(vw).forEach((ww => {
                    const dw = vw[ww];
                    Tx(dw) || "" === dw || "$user_state" === ww && "anonymous" !== dw && "identified" !== dw || (Sw[ww] = dw)
                  }));
                  const Cw = "distinct_id" in Sw || "anonymous" === Sw.$user_state || "identified" === Sw.$user_state;
                  if (Object.keys(Sw).length > 0) {
                    var Kw;
                    const ww = Ow[yw],
                      ow = null !== (Kw = Ow.$user_state) && void 0 !== Kw ? Kw : zd;
                    sw.forEach((ww => {
                      if (-1 !== xw.indexOf(ww) && !(ww in vw) && (Cw || "distinct_id" !== ww && "$user_state" !== ww)) {
                        const xw = Ow[ww];
                        (dw.isValid || -1 === nO.indexOf(ww) || !1 !== xw && 0 !== xw) && delete Ow[ww]
                      }
                    })), !Cw || "$user_state" in vw || "$user_state" in Ow || (Ow[nd] = zd), !Cw || ("distinct_id" in Sw ? Sw[yw] : Ow[yw]) === ww && ("$user_state" in Sw ? Sw[nd] : Ow[nd]) === ow || (MO.forEach((ww => delete Ow[ww])), "identified" === Sw.$user_state && "distinct_id" in Sw ? Ow.$user_id = Sw[yw] : delete Ow.$user_id, "identified" !== Sw.$user_state && (delete Ow[vd], delete Ow[Dw]), delete Ow.__alias)
                  }
                  Ww = Zv(Ow, Sw)
                } else Ww = Zv(vw, Ow);
                return xw() || cO._set(ww, Ww), Ww
              } catch (ww) {}
              return null
            },
            _set(xw, sw, Kw, ow, vw, Ow) {
              const Ww = cO._set(xw, sw, void 0, void 0, Ow);
              try {
                const Sw = PO(sw, ww);
                if (Object.keys(Sw).length) {
                  if (dw) {
                    const dw = VO(xw),
                      Cw = EO(Sw, ww);
                    if (YO._set(dw, Cw, Kw, ow, vw, Ow), YO._get(dw) !== JSON.stringify(Cw)) {
                      YO._remove(dw, ow);
                      const ww = PO(sw);
                      return YO._set(xw, ww, Kw, ow, vw, Ow), Ww
                    }
                  }
                  YO._set(xw, Sw, Kw, ow, vw, Ow)
                }
              } catch (ww) {
                cO._error(ww)
              }
              return Ww
            },
            _remove(ww, dw) {
              try {
                null == gd || gd.localStorage.removeItem(ww), YO._remove(ww, dw), YO._remove(VO(ww), dw)
              } catch (ww) {
                cO._error(ww)
              }
            }
          })
        }(ww.cookie_persisted_properties || [], ww.cookieWinsOnConflict, (() => !!this._disabled));
        let xw, sw = !1,
          Kw = !1;
        const ow = ww.persistence.toLowerCase();
        return "localstorage" === ow && cO._is_supported() ? (xw = cO, Kw = !0) : "localstorage+cookie" === ow && dw._is_supported() ? (xw = dw, Kw = !0, sw = !0) : "sessionstorage" === ow && iO._is_supported() ? xw = iO : "memory" === ow ? xw = TO : "cookie" === ow && YO._is_supported() ? (xw = YO, sw = !0) : dw._is_supported() ? (xw = dw, Kw = !0, sw = !0) : YO._is_supported() ? (xw = YO, sw = !0) : xw = TO, this._splitStorageEligible = Kw, this._storesIdentityInCookie = sw, xw
      }
      _groupEntryName(ww) {
        return `${this._name}__${ww}`
      }
      _resolveSplitStorage(ww) {
        return this._splitStorageEligible && !!ww.split_storage
      }
      properties() {
        const ww = {};
        return Fv(this.props, ((dw, xw) => {
          const sw = rW(xw);
          if (!sw || "event" === sw.exposure) {
            var Kw;
            if (null == sw || null === (Kw = sw.shouldSkipFromEventProperties) || void 0 === Kw ? void 0 : Kw.call(sw, dw)) return;
            ww[xw] = dw
          }
        })), ww
      }
      load() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ww) return;
        const dw = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          xw = dw ? cO._parse(this._name) : null;
        let sw = {};
        if (dw) try {
          sw = NO(YO._parse(this._name)), Fv(sw, ((ww, dw) => {
            (fx(ww) || Tx(ww) || "" === ww) && delete sw[dw]
          }))
        } catch (ww) {}
        const Kw = this.Exw._parse(this._name);
        if (Kw && (this.props = Zv({}, Kw)), this._splitStorage && this._loadGroupEntries(), dw && Kw) {
          var ow, vw;
          const ww = null == xw ? void 0 : xw[yw],
            dw = null !== (ow = null == xw ? void 0 : xw.$user_state) && void 0 !== ow ? ow : zd,
            Ow = Kw[yw],
            Ww = null !== (vw = Kw.$user_state) && void 0 !== vw ? vw : zd;
          if (Ow !== ww || Ww !== dw) {
            this._cookieIdentityChangePending = !0, this._disabled || iO._set(bS(this._name), !0);
            const xw = Zv({}, this.props);
            MO.forEach((ww => delete xw[ww])), "anonymous" !== Ww || "identified" !== dw && "anonymous" !== sw.$user_state && (fx(ww) || Ow === ww) || (IS(xw, sw), delete xw[Dw]), this.props = xw;
            const Kw = new Set;
            MO.forEach((ww => {
              var dw;
              const xw = null === (dw = rW(ww)) || void 0 === dw ? void 0 : dw.storageGroup;
              xw && Kw.add(xw)
            })), Kw.forEach((ww => {
              if (this._disabled) return;
              const dw = {};
              Fv(this.props, ((xw, sw) => {
                var Kw;
                (null === (Kw = rW(sw)) || void 0 === Kw ? void 0 : Kw.storageGroup) === ww && (dw[sw] = xw)
              })), Ex(dw) ? (cO._remove(this._groupEntryName(ww)), this._slotState[ww] = {}) : cO._set(this._groupEntryName(ww), dw) && (this._slotState[ww] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(dw, ww)
              })
            }))
          }
        }
        iO._get(bS(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ww of hW) {
          const dw = cO._parse(this._groupEntryName(ww));
          if (dw && !Ex(dw)) {
            const xw = this._slotWriteState(ww);
            xw.persisted = !0, this._mainCarriesGroupKey(ww) || (xw.fingerprint = this._entryFingerprint(dw, ww)), this._groupEntryIsStale(ww, dw) || Zv(this.props, dw)
          }
        }
      }
      _mainCarriesGroupKey(ww) {
        return Object.keys(this.props).some((dw => {
          var xw;
          return (null === (xw = rW(dw)) || void 0 === xw ? void 0 : xw.storageGroup) === ww
        }))
      }
      _groupEntryIsStale(ww, dw) {
        const xw = CS[ww];
        if (!xw) return !1;
        const sw = dw[xw],
          Kw = this.props[xw];
        return ix(sw) && ix(Kw) && Kw > sw
      }
      refreshKey(ww) {
        var dw;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ww)) return;
        const xw = this._splitStorage ? null === (dw = rW(ww)) || void 0 === dw ? void 0 : dw.storageGroup : void 0,
          sw = xw ? cO._parse(this._groupEntryName(xw)) : this.Exw._parse(this._name);
        if (sw && ww in sw) this._setProp(ww, sw[ww], !1);
        else {
          if (xw) {
            const dw = this.Exw._parse(this._name);
            if (dw && ww in dw) return void this._setProp(ww, dw[ww], !1)
          }
          this._deleteProp(ww, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ww = this._saveDebounceMs();
        ww > 0 ? fx(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ww)) : this._writeNow()
      }
      flush() {
        fx(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ww) return;
        ww || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || cS.forEach((ww => this.refreshKey(ww))));
        const dw = !ww && !this._storageMigrationInProgress;
        dw || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const xw = !!dw && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && zv.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(xw && this._crossTabFeatureFlagHandlers.forEach((ww => ww())));
        const sw = this._writeEntry(this.Exw, this._name, this.props, DS);
        "written" === sw && this._rememberCurrentCookieProperties(this.props), "failed" !== sw && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), xw && this._crossTabFeatureFlagHandlers.forEach((ww => ww()))
      }
      _writeNowSplit() {
        const {
          main: ww,
          groups: dw
        } = this._partitionProps(), xw = this._writeEntry(this.Exw, this._name, ww, DS);
        "written" === xw && this._rememberCurrentCookieProperties(ww), "failed" !== xw && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), YS.forEach((ww => {
          var dw;
          (null === (dw = rW(ww)) || void 0 === dw ? void 0 : dw.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ww)
        })));
        for (const Kw of hW) {
          var sw;
          const ww = dw[Kw];
          if (Ex(ww) && !(null === (sw = this._slotState[Kw]) || void 0 === sw ? void 0 : sw.persisted)) {
            YS.forEach((ww => {
              var dw;
              (null === (dw = rW(ww)) || void 0 === dw ? void 0 : dw.storageGroup) === Kw && this._pendingCrossTabFeatureFlagChanges.delete(ww)
            }));
            continue
          }
          const xw = this._writeEntry(cO, this._groupEntryName(Kw), ww, Kw);
          "failed" !== xw && YS.forEach((ww => {
            const dw = rW(ww);
            (null == dw ? void 0 : dw.storageGroup) !== Kw || "written" !== xw && dw.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ww)
          }))
        }
      }
      _partitionProps() {
        const ww = {},
          dw = {
            flags: {},
            surveys: {}
          };
        return Fv(this.props, ((xw, sw) => {
          var Kw;
          const ow = null === (Kw = rW(sw)) || void 0 === Kw ? void 0 : Kw.storageGroup;
          ow ? dw[ow][sw] = xw : ww[sw] = xw
        })), {
          main: ww,
          groups: dw
        }
      }
      _entryFingerprint(ww, dw) {
        if (dw === DS) return JSON.stringify(ww) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const xw = {};
        return Fv(ww, ((ww, dw) => {
          var sw;
          xw[dw] = (null === (sw = rW(dw)) || void 0 === sw ? void 0 : sw.volatile) ? "__volatile__" : ww
        })), JSON.stringify(xw)
      }
      _writeEntry(ww, dw, xw, sw) {
        const Kw = this._slotWriteState(sw);
        if (sw !== DS && !Kw.Qp && !fx(Kw.fingerprint)) return "skipped";
        let ow;
        try {
          if (ow = this._entryFingerprint(xw, sw), ow === Kw.fingerprint) return Kw.Qp = !1, "skipped"
        } catch (ww) {
          ow = void 0
        }
        return ww._set(dw, xw, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Kw.Qp = !1, sw !== DS && (Kw.persisted = !0), fx(ow) || (Kw.fingerprint = ow), this._splitStorageEligible && (Kw.storageValue = cO._get(dw)), "written") : (this._config.debug && zv.warn(`failed to persist storage entry "${dw}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ww = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), fx(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Exw._remove(this._name, !1), this.Exw._remove(this._name, !0), !ww && this._ownsSplitStorage)
          for (const dw of hW) cO._remove(this._groupEntryName(dw));
        ww ? delete this._slotState[DS] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ww, dw, xw) {
        if (yx(ww)) {
          this.syncCookieProperties(), fx(dw) && (dw = "None"), this._expire_days = fx(xw) ? this._default_expiry : xw;
          let sw = !1;
          if (Fv(ww, ((ww, xw) => {
              this.props.hasOwnProperty(xw) && this.props[xw] !== dw || (this._setProp(xw, ww), sw = !0)
            })), sw) return this.save(), !0
        }
        return !1
      }
      register(ww, dw) {
        if (yx(ww)) {
          this.syncCookieProperties(), this._expire_days = fx(dw) ? this._default_expiry : dw;
          let xw = !1;
          if (Fv(ww, ((dw, sw) => {
              ww.hasOwnProperty(sw) && (this.props[sw] !== dw || yx(dw) || Nx(dw)) && (this._setProp(sw, dw), xw = !0)
            })), xw) return this.save(), !0
        }
        return !1
      }
      unregister(ww) {
        this.syncCookieProperties();
        const dw = "string" == typeof ww ? [ww] : ww;
        let xw = !1;
        for (const sw of dw) sw in this.props && (this._deleteProp(sw), xw = !0);
        xw && this.save()
      }
      update_campaign_params() {
        const ww = null == xx ? void 0 : xx.URL;
        if (ww === this._campaign_params_url) return;
        const dw = wS(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          xw = !Ex(Lv(dw));
        return xw && this.register(dw), this._campaign_params_url = ww, xw ? dw : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ww = null == xx ? void 0 : xx.referrer;
          return ww ? xS(ww) : {}
        }())
      }
      update_referrer_info() {
        var ww;
        this.register_once({
          $referrer: vS(),
          $referring_domain: (null == xx ? void 0 : xx.referrer) && (null === (ww = eW(xx.referrer)) || void 0 === ww ? void 0 : ww.host) || oS
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ww = OS(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [yd]: this._storesIdentityInCookie ? {
            r: mS(ww.r),
            u: ww.u ? mS(ww.u) : void 0
          } : ww
        }, void 0)
      }
      get_initial_props() {
        const ww = {};
        Fv([Pd, Nd], (dw => {
          const xw = this.props[dw];
          xw && Fv(xw, (function(dw, xw) {
            ww["$initial_" + cx(xw)] = dw
          }))
        }));
        const dw = this.props[yd];
        if (dw) {
          const xw = function(ww) {
            const dw = WS(ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              xw = {};
            return Fv(dw, (function(ww, dw) {
              xw[`$initial_${cx(dw)}`] = ww
            })), xw
          }(dw, this._config.disable_capture_url_hashes);
          Zv(ww, xw)
        }
        return ww
      }
      safe_merge(ww) {
        return Fv(this.props, (function(dw, xw) {
          xw in ww || (ww[xw] = dw)
        })), ww
      }
      update_config(ww, dw, xw) {
        const sw = ww.persistence !== dw.persistence,
          Kw = !((ww, dw) => {
            if (ww.length !== dw.length) return !1;
            const xw = [...ww].sort(),
              sw = [...dw].sort();
            return xw.every(((ww, dw) => ww === sw[dw]))
          })(ww.cookie_persisted_properties || [], dw.cookie_persisted_properties || []),
          ow = sw || Kw,
          vw = ww.cookieWinsOnConflict !== dw.cookieWinsOnConflict,
          Ow = ww.disable_persistence || !!xw,
          Ww = !!this._disabled && !Ow;
        Ow || this._syncCookieProperties(dw, Ww), this._config = ww, !Ow && (sw || Kw || vw) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(yK(yK({}, ww), {}, {
          cookie_persisted_properties: dw.cookie_persisted_properties
        }), Ww));
        const Sw = ow || vw ? this._buildStorage(ww) : this.Exw;
        this._truncateExistingPersonInfoForCookie();
        const Cw = this._resolveSplitStorage(ww),
          Hw = ow || Cw !== this._splitStorage,
          bw = !Ow && (Hw || ww.cross_subdomain_cookie !== this._cross_subdomain || ww.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Ww);
        this._storageMigrationInProgress = Hw;
        try {
          if (this._default_expiry = this._expire_days = ww.cookie_expiration, this.set_disabled(Ow), this.set_cross_subdomain(ww.cross_subdomain_cookie), this.set_secure(ww.secure_cookie), Hw) {
            const ww = this.props;
            this.clear(), this.Exw = Sw, this._splitStorage = Cw, this.props = ww, this.save()
          } else vw && (this.Exw = Sw, Ow || (delete this._slotState[DS], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, bw && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ww = this.props[yd];
        if (!this._storesIdentityInCookie || !yx(ww) || "string" != typeof ww.r) return;
        const dw = mS(ww.r),
          xw = "string" == typeof ww.u ? mS(ww.u) : ww.u;
        dw === ww.r && xw === ww.u || this._setProp(yd, yK(yK({}, ww), {}, {
          r: dw,
          u: xw
        }))
      }
      set_disabled(ww) {
        this._disabled = ww, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(ww) {
        ww !== this._cross_subdomain && (this._cross_subdomain = ww, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(ww) {
        ww !== this._secure && (this._secure = ww, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(ww, dw) {
        const xw = this.props.__timers || {};
        xw[ww] = dw, this._setProp(Aw, xw), this.save()
      }
      remove_event_timer(ww) {
        const dw = this.props.__timers || {},
          xw = dw[ww];
        return fx(xw) || (delete dw[ww], this._setProp(Aw, dw), this.save()), xw
      }
      get_property(ww) {
        return this.props[ww]
      }
      set_property(ww, dw) {
        this._setProp(ww, dw), this.save()
      }
      _setProp(ww, dw) {
        let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var sw;
        const Kw = this.props[ww];
        this.props[ww] = dw, xw && ("distinct_id" !== ww && "$user_state" !== ww || Kw === dw || (this._localIdentityChangePending = !0), MS(ww) && !nS(Kw, dw) && this._metaIdentifierChangePending.add(ww), this._markPendingCrossTabFeatureFlagChanges(ww, Kw, dw), (null === (sw = rW(ww)) || void 0 === sw ? void 0 : sw.volatile) || this._markGroupDirty(ww))
      }
      _deleteProp(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ww], dw && (tS(ww) && this._setCrossTabFeatureFlagChangesPending(ww, !0), MS(ww) && this._metaIdentifierChangePending.add(ww), this._markGroupDirty(ww))
      }
      _markGroupDirty(ww) {
        var dw;
        const xw = null === (dw = rW(ww)) || void 0 === dw ? void 0 : dw.storageGroup;
        xw && (this._slotWriteState(xw).Qp = !0)
      }
      _slotWriteState(ww) {
        return this._slotState[ww] || (this._slotState[ww] = {})
      }
    };
    const PS = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      yS = "events",
      ES = "cancelEvents",
      fS = "popover",
      JS = "api",
      pS = "widget",
      TS = "survey shown",
      US = "survey dismissed",
      iS = "survey sent",
      aS = "$survey_id",
      AS = "$survey_iteration",
      jS = "$survey_last_seen_date",
      hS = "popover",
      qS = "inline";

    function uS(ww) {
      let dw = !0;
      return {
        dispose() {
          if (dw) {
            dw = !1;
            const xw = ww();
            xw && Px(xw.then) && xw.then(void 0, (() => {}))
          }
        }
      }
    }
    const rS = "product tour shown",
      lS = "$product_tour_last_seen_date",
      kS = "$product_tour_type",
      QS = ev("[RateLimiter]");
    var RS = class {
      constructor(ww) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ww => {
          const dw = ww.text;
          if (dw && dw.length) try {
            (JSON.parse(dw).quota_limited || []).forEach((ww => {
              QS.info(`${ww||"events"} is quota limited.`), this.serverLimits[ww] = (new Date).getTime() + 6e4
            }))
          } catch (ww) {
            return void QS.warn(`could not rate limit - continuing. Error: "${null==ww?void 0:ww.message}"`, {
              text: dw
            })
          }
        }, this.instance = ww, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var ww;
        return (null === (ww = this.instance.config.rate_limiting) || void 0 === ww ? void 0 : ww.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var ww;
        return Math.max((null === (ww = this.instance.config.rate_limiting) || void 0 === ww ? void 0 : ww.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var dw, xw, sw;
        const {
          captureEventsBurstLimit: Kw,
          captureEventsPerSecond: ow
        } = this, vw = (new Date).getTime(), Ow = null !== (dw = null === (xw = this.instance.persistence) || void 0 === xw ? void 0 : xw.get_property("$capture_rate_limit")) && void 0 !== dw ? dw : {
          tokens: Kw,
          last: vw
        };
        Ow.tokens += (vw - Ow.last) / 1e3 * ow, Ow.last = vw, Ow.tokens > Kw && (Ow.tokens = Kw);
        const Ww = 1 > Ow.tokens;
        if (Ww || ww || (Ow.tokens = Math.max(0, Ow.tokens - 1)), Ww && !ww) {
          const ww = (ix(Ow.dropped) ? Ow.dropped : 0) + 1;
          Ow.dropped = ww, !this.lastEventRateLimited && this._captureWarning(ww) && (Ow.dropped = 0)
        }
        return this.lastEventRateLimited = Ww, null === (sw = this.instance.persistence) || void 0 === sw || sw.set_property("$capture_rate_limit", Ow), {
          isRateLimited: Ww,
          remainingTokens: Ow.tokens
        }
      }
      _isPropertyAllowed(ww) {
        const dw = this.instance.config.property_denylist;
        return !Nx(dw) || !dw.includes(ww)
      }
      _triggeringPage() {
        var ww;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == sx ? void 0 : sx.pathname)) return `${null!==(ww=sx.origin)&&void 0!==ww?ww:""}${sx.pathname}`
      }
      _captureWarning(ww) {
        var dw, xw;
        const {
          captureEventsBurstLimit: sw,
          captureEventsPerSecond: Kw
        } = this, ow = this._triggeringPage(), vw = this._isPropertyAllowed("$session_id") ? null === (dw = (xw = this.instance).get_session_id) || void 0 === dw ? void 0 : dw.call(xw) : void 0, Ow = [`${ww} event(s) dropped since the last warning`, ow ? `triggered on ${ow}` : void 0, vw ? `session ${vw}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Ow}. Config is set to ${Kw} events per second and ${sw} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ww) {
        const dw = this.serverLimits[ww || "events"] || !1;
        return !1 !== dw && (new Date).getTime() < dw
      }
    };
    const zS = ev("[RemoteConfig]");
    var eS = class {
      constructor(ww) {
        this._instance = ww
      }
      get remoteConfig() {
        var ww;
        return null === (ww = Cx._POSTHOG_REMOTE_CONFIG) || void 0 === ww || null === (ww = ww[this._instance.config.token]) || void 0 === ww ? void 0 : ww.config
      }
      _loadRemoteConfigJs(ww) {
        var dw, xw, sw;
        (null === (dw = Cx.__PosthogExtensions__) || void 0 === dw ? void 0 : dw.loadExternalDependency) ? null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (sw = xw.loadExternalDependency) || void 0 === sw || sw.call(xw, this._instance, "remote-config", (() => ww(this.remoteConfig))): ww()
      }
      _loadRemoteConfigJSON(ww) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: ww
        })
      }
      load() {
        try {
          if (this.remoteConfig) return zS.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void zS.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ww => {
            if (!ww) return zS.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ww => {
              this._onRemoteConfig(ww.json, ww)
            }));
            this._onRemoteConfig(ww)
          }))
        } catch (sw) {
          zS.error("Error loading remote config", sw), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ww, dw) {
        !ww && dw && (0 === dw.statusCode ? dw.error || zS.warn("Failed to fetch remote config from PostHog.") : zS.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ww ? {
            ok: !0,
            config: ww
          } : {
            ok: !1
          })
        } catch (ww) {
          zS.error("Error applying remote config", ww)
        }
        if (!1 !== (null == ww ? void 0 : ww.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var xw;
          null === (xw = this._instance.featureFlags) || void 0 === xw || xw.ensureFlagsLoaded()
        } catch (ww) {
          zS.error("Error loading feature flags", ww)
        }
      }
    };
    var GS = Uint8Array,
      FS = Uint16Array,
      ZS = Uint32Array,
      XS = new GS([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      BS = new GS([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      LS = new GS([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      gS = function(ww, dw) {
        for (var xw = new FS(31), sw = 0; 31 > sw; ++sw) xw[sw] = dw += 1 << ww[sw - 1];
        var Kw = new ZS(xw[30]);
        for (sw = 1; 30 > sw; ++sw)
          for (var ow = xw[sw]; xw[sw + 1] > ow; ++ow) Kw[ow] = ow - xw[sw] << 5 | sw;
        return [xw, Kw]
      },
      wC = gS(XS, 2),
      dC = wC[1];
    wC[0][28] = 258, dC[258] = 28;
    for (var xC = gS(BS, 0)[1], sC = new FS(32768), KC = 0; 32768 > KC; ++KC) {
      var oC = (43690 & KC) >>> 1 | (21845 & KC) << 1;
      sC[KC] = ((65280 & (oC = (61680 & (oC = (52428 & oC) >>> 2 | (13107 & oC) << 2)) >>> 4 | (3855 & oC) << 4)) >>> 8 | (255 & oC) << 8) >>> 1
    }
    var vC = function(ww, dw, xw) {
        for (var sw = ww.length, Kw = 0, ow = new FS(dw); sw > Kw; ++Kw) ++ow[ww[Kw] - 1];
        var vw, Ow = new FS(dw);
        for (Kw = 0; dw > Kw; ++Kw) Ow[Kw] = Ow[Kw - 1] + ow[Kw - 1] << 1;
        if (xw) {
          vw = new FS(1 << dw);
          var Ww = 15 - dw;
          for (Kw = 0; sw > Kw; ++Kw)
            if (ww[Kw])
              for (var Sw = Kw << 4 | ww[Kw], Cw = dw - ww[Kw], Hw = Ow[ww[Kw] - 1]++ << Cw, bw = Hw | (1 << Cw) - 1; bw >= Hw; ++Hw) vw[sC[Hw] >>> Ww] = Sw
        } else
          for (vw = new FS(sw), Kw = 0; sw > Kw; ++Kw) vw[Kw] = sC[Ow[ww[Kw] - 1]++] >>> 15 - ww[Kw];
        return vw
      },
      OC = new GS(288);
    for (KC = 0; 144 > KC; ++KC) OC[KC] = 8;
    for (KC = 144; 256 > KC; ++KC) OC[KC] = 9;
    for (KC = 256; 280 > KC; ++KC) OC[KC] = 7;
    for (KC = 280; 288 > KC; ++KC) OC[KC] = 8;
    var WC = new GS(32);
    for (KC = 0; 32 > KC; ++KC) WC[KC] = 5;
    var SC = vC(OC, 9, 0),
      CC = vC(WC, 5, 0),
      HC = function(ww) {
        return (ww / 8 | 0) + (7 & ww && 1)
      },
      bC = function(ww, dw, xw) {
        (null == dw || 0 > dw) && (dw = 0), (null == xw || xw > ww.length) && (xw = ww.length);
        var sw = new(ww instanceof FS ? FS : ww instanceof ZS ? ZS : GS)(xw - dw);
        return sw.set(ww.subarray(dw, xw)), sw
      },
      mC = function(ww, dw, xw) {
        var sw = dw / 8 | 0;
        ww[sw] |= xw <<= 7 & dw, ww[sw + 1] |= xw >>> 8
      },
      DC = function(ww, dw, xw) {
        var sw = dw / 8 | 0;
        ww[sw] |= xw <<= 7 & dw, ww[sw + 1] |= xw >>> 8, ww[sw + 2] |= xw >>> 16
      },
      YC = function(ww, dw) {
        for (var xw = [], sw = 0; ww.length > sw; ++sw) ww[sw] && xw.push({
          s: sw,
          f: ww[sw]
        });
        var Kw = xw.length,
          ow = xw.slice();
        if (!Kw) return [new GS(0), 0];
        if (1 == Kw) {
          var vw = new GS(xw[0].s + 1);
          return vw[xw[0].s] = 1, [vw, 1]
        }
        xw.sort((function(ww, dw) {
          return ww.f - dw.f
        })), xw.push({
          s: -1,
          f: 25001
        });
        var Ow = xw[0],
          Ww = xw[1],
          Sw = 0,
          Cw = 1,
          Hw = 2;
        for (xw[0] = {
            s: -1,
            f: Ow.f + Ww.f,
            l: Ow,
            r: Ww
          }; Cw != Kw - 1;) Ow = xw[xw[Hw].f > xw[Sw].f ? Sw++ : Hw++], Ww = xw[Sw != Cw && xw[Hw].f > xw[Sw].f ? Sw++ : Hw++], xw[Cw++] = {
          s: -1,
          f: Ow.f + Ww.f,
          l: Ow,
          r: Ww
        };
        var bw = ow[0].s;
        for (sw = 1; Kw > sw; ++sw) ow[sw].s > bw && (bw = ow[sw].s);
        var mw = new FS(bw + 1),
          Dw = tC(xw[Cw - 1], mw, 0);
        if (Dw > dw) {
          sw = 0;
          var Yw = 0,
            tw = Dw - dw,
            Mw = 1 << tw;
          for (ow.sort((function(ww, dw) {
              return mw[dw.s] - mw[ww.s] || ww.f - dw.f
            })); Kw > sw; ++sw) {
            var nw = ow[sw].s;
            if (dw >= mw[nw]) break;
            Yw += Mw - (1 << Dw - mw[nw]), mw[nw] = dw
          }
          for (Yw >>>= tw; Yw > 0;) {
            var Vw = ow[sw].s;
            dw > mw[Vw] ? Yw -= 1 << dw - mw[Vw]++ - 1 : ++sw
          }
          for (; sw >= 0 && Yw; --sw) {
            var Iw = ow[sw].s;
            mw[Iw] == dw && (--mw[Iw], ++Yw)
          }
          Dw = dw
        }
        return [new GS(mw), Dw]
      },
      tC = function(ww, dw, xw) {
        return -1 == ww.s ? Math.max(tC(ww.l, dw, xw + 1), tC(ww.r, dw, xw + 1)) : dw[ww.s] = xw
      },
      cC = function(ww) {
        for (var dw = ww.length; dw && !ww[--dw];);
        for (var xw = new FS(++dw), sw = 0, Kw = ww[0], ow = 1, vw = function(ww) {
            xw[sw++] = ww
          }, Ow = 1; dw >= Ow; ++Ow)
          if (ww[Ow] == Kw && Ow != dw) ++ow;
          else {
            if (!Kw && ow > 2) {
              for (; ow > 138; ow -= 138) vw(32754);
              ow > 2 && (vw(ow > 10 ? ow - 11 << 5 | 28690 : ow - 3 << 5 | 12305), ow = 0)
            } else if (ow > 3) {
              for (vw(Kw), --ow; ow > 6; ow -= 6) vw(8304);
              ow > 2 && (vw(ow - 3 << 5 | 8208), ow = 0)
            }
            for (; ow--;) vw(Kw);
            ow = 1, Kw = ww[Ow]
          } return [xw.subarray(0, sw), dw]
      },
      MC = function(ww, dw) {
        for (var xw = 0, sw = 0; dw.length > sw; ++sw) xw += ww[sw] * dw[sw];
        return xw
      },
      nC = function(ww, dw, xw) {
        var sw = xw.length,
          Kw = HC(dw + 2);
        ww[Kw] = 255 & sw, ww[Kw + 1] = sw >>> 8, ww[Kw + 2] = 255 ^ ww[Kw], ww[Kw + 3] = 255 ^ ww[Kw + 1];
        for (var ow = 0; sw > ow; ++ow) ww[Kw + ow + 4] = xw[ow];
        return 8 * (Kw + 4 + sw)
      },
      VC = function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw) {
        mC(dw, Cw++, xw), ++Kw[256];
        for (var Hw = YC(Kw, 15), bw = Hw[0], mw = Hw[1], Dw = YC(ow, 15), Yw = Dw[0], tw = Dw[1], Mw = cC(bw), nw = Mw[0], Vw = Mw[1], Iw = cC(Yw), Nw = Iw[0], Pw = Iw[1], yw = new FS(19), Ew = 0; nw.length > Ew; ++Ew) yw[31 & nw[Ew]]++;
        for (Ew = 0; Nw.length > Ew; ++Ew) yw[31 & Nw[Ew]]++;
        for (var fw = YC(yw, 7), Jw = fw[0], pw = fw[1], Tw = 19; Tw > 4 && !Jw[LS[Tw - 1]]; --Tw);
        var Uw, iw, aw, Aw, jw = Sw + 5 << 3,
          hw = MC(Kw, OC) + MC(ow, WC) + vw,
          qw = MC(Kw, bw) + MC(ow, Yw) + vw + 14 + 3 * Tw + MC(yw, Jw) + (2 * yw[16] + 3 * yw[17] + 7 * yw[18]);
        if (hw >= jw && qw >= jw) return nC(dw, Cw, ww.subarray(Ww, Ww + Sw));
        if (mC(dw, Cw, 1 + (hw > qw)), Cw += 2, hw > qw) {
          Uw = vC(bw, mw, 0), iw = bw, aw = vC(Yw, tw, 0), Aw = Yw;
          var uw = vC(Jw, pw, 0);
          for (mC(dw, Cw, Vw - 257), mC(dw, Cw + 5, Pw - 1), mC(dw, Cw + 10, Tw - 4), Cw += 14, Ew = 0; Tw > Ew; ++Ew) mC(dw, Cw + 3 * Ew, Jw[LS[Ew]]);
          Cw += 3 * Tw;
          for (var rw = [nw, Nw], lw = 0; 2 > lw; ++lw) {
            var kw = rw[lw];
            for (Ew = 0; kw.length > Ew; ++Ew) mC(dw, Cw, uw[Qw = 31 & kw[Ew]]), Cw += Jw[Qw], Qw > 15 && (mC(dw, Cw, kw[Ew] >>> 5 & 127), Cw += kw[Ew] >>> 12)
          }
        } else Uw = SC, iw = OC, aw = CC, Aw = WC;
        for (Ew = 0; Ow > Ew; ++Ew)
          if (sw[Ew] > 255) {
            var Qw;
            DC(dw, Cw, Uw[257 + (Qw = sw[Ew] >>> 18 & 31)]), Cw += iw[Qw + 257], Qw > 7 && (mC(dw, Cw, sw[Ew] >>> 23 & 31), Cw += XS[Qw]);
            var Rw = 31 & sw[Ew];
            DC(dw, Cw, aw[Rw]), Cw += Aw[Rw], Rw > 3 && (DC(dw, Cw, sw[Ew] >>> 5 & 8191), Cw += BS[Rw])
          } else DC(dw, Cw, Uw[sw[Ew]]), Cw += iw[sw[Ew]];
        return DC(dw, Cw, Uw[256]), Cw + iw[256]
      },
      IC = new ZS([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      NC = (new GS(0), function() {
        for (var ww = new ZS(256), dw = 0; 256 > dw; ++dw) {
          for (var xw = dw, sw = 9; --sw;) xw = (1 & xw && 3988292384) ^ xw >>> 1;
          ww[dw] = xw
        }
        return ww
      }()),
      PC = function(ww, dw, xw) {
        for (; xw; ++dw) ww[dw] = xw, xw >>>= 8
      };
    const yC = !!ox || !!Kx,
      EC = new WeakMap,
      fC = "text/plain";
    let JC = 0,
      pC = !1;
    const TC = (ww, dw) => {
        const [xw, sw] = ww.split("#"), [Kw, ow] = xw.split("?");
        if (!ow) return ww;
        const vw = ow.split("&").filter((ww => ww.split("=")[0] !== dw)).join("&");
        return `${Kw}${vw?`?${vw}`:""}${sw?`#${sw}`:""}`
      },
      UC = function(ww, dw) {
        let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var sw;
        const [Kw, ow] = ww.split("?"), vw = yK({}, dw), Ow = null !== (sw = null == ow ? void 0 : ow.split("&").map((ww => {
          var dw;
          const [sw, Kw] = ww.split("="), ow = xw && null !== (dw = vw[sw]) && void 0 !== dw ? dw : Kw;
          return delete vw[sw], `${sw}=${ow}`
        }))) && void 0 !== sw ? sw : [], Ww = function(ww) {
          let dw, xw, sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Kw = [];
          return Fv(ww, (function(ww, sw) {
            fx(ww) || fx(sw) || "undefined" === sw || (dw = encodeURIComponent((ww => ww instanceof File)(ww) ? ww.name : ww.toString()), xw = encodeURIComponent(sw), Kw[Kw.length] = xw + "=" + dw)
          })), Kw.join(sw)
        }(vw);
        return Ww && Ow.push(Ww), Ow.length > 0 ? `${Kw}?${Ow.join("&")}` : Kw
      },
      iC = ww => {
        if (ww._encodedBody) return ww._encodedBody;
        const {
          data: dw,
          compression: xw
        } = ww;
        if (!dw) return;
        if (xw === PS.GZipJS) {
          const ww = function(ww, dw) {
            void 0 === dw && (dw = {});
            var xw = function() {
                var ww = 4294967295;
                return {
                  p(dw) {
                    for (var xw = ww, sw = 0; dw.length > sw; ++sw) xw = NC[255 & xw ^ dw[sw]] ^ xw >>> 8;
                    ww = xw
                  },
                  d: () => 4294967295 ^ ww
                }
              }(),
              sw = ww.length;
            xw.p(ww);
            var Kw, ow, vw, Ow, Ww = (Ow = 10 + ((Kw = dw).filename && Kw.filename.length + 1 || 0), function(ww, dw, xw, sw, Kw, ow) {
                var vw = ww.length,
                  Ow = new GS(sw + vw + 5 * (1 + Math.floor(vw / 7e3)) + 8),
                  Ww = Ow.subarray(sw, Ow.length - 8),
                  Sw = 0;
                if (!dw || 8 > vw)
                  for (var Cw = 0; vw >= Cw; Cw += 65535) {
                    var Hw = Cw + 65535;
                    vw > Hw ? Sw = nC(Ww, Sw, ww.subarray(Cw, Hw)) : (Ww[Cw] = ow, Sw = nC(Ww, Sw, ww.subarray(Cw, vw)))
                  } else {
                    for (var bw = IC[dw - 1], mw = bw >>> 13, Dw = 8191 & bw, Yw = (1 << xw) - 1, tw = new FS(32768), Mw = new FS(Yw + 1), nw = Math.ceil(xw / 3), Vw = 2 * nw, Iw = function(dw) {
                        return (ww[dw] ^ ww[dw + 1] << nw ^ ww[dw + 2] << Vw) & Yw
                      }, Nw = new ZS(25e3), Pw = new FS(288), yw = new FS(32), Ew = 0, fw = 0, Jw = (Cw = 0, 0), pw = 0, Tw = 0; vw > Cw; ++Cw) {
                      var Uw = Iw(Cw),
                        iw = 32767 & Cw,
                        aw = Mw[Uw];
                      if (tw[iw] = aw, Mw[Uw] = iw, Cw >= pw) {
                        var Aw = vw - Cw;
                        if ((Ew > 7e3 || Jw > 24576) && Aw > 423) {
                          Sw = VC(ww, Ww, 0, Nw, Pw, yw, fw, Jw, Tw, Cw - Tw, Sw), Jw = Ew = fw = 0, Tw = Cw;
                          for (var jw = 0; 286 > jw; ++jw) Pw[jw] = 0;
                          for (jw = 0; 30 > jw; ++jw) yw[jw] = 0
                        }
                        var hw = 2,
                          qw = 0,
                          uw = Dw,
                          rw = iw - aw & 32767;
                        if (Aw > 2 && Uw == Iw(Cw - rw))
                          for (var lw = Math.min(mw, Aw) - 1, kw = Math.min(32767, Cw), Qw = Math.min(258, Aw); kw >= rw && --uw && iw != aw;) {
                            if (ww[Cw + hw] == ww[Cw + hw - rw]) {
                              for (var Rw = 0; Qw > Rw && ww[Cw + Rw] == ww[Cw + Rw - rw]; ++Rw);
                              if (Rw > hw) {
                                if (hw = Rw, qw = rw, Rw > lw) break;
                                var zw = Math.min(rw, Rw - 2),
                                  ew = 0;
                                for (jw = 0; zw > jw; ++jw) {
                                  var Gw = Cw - rw + jw + 32768 & 32767,
                                    Fw = Gw - tw[Gw] + 32768 & 32767;
                                  Fw > ew && (ew = Fw, aw = Gw)
                                }
                              }
                            }
                            rw += (iw = aw) - (aw = tw[iw]) + 32768 & 32767
                          }
                        if (qw) {
                          Nw[Jw++] = 268435456 | dC[hw] << 18 | xC[qw];
                          var Zw = 31 & dC[hw],
                            Xw = 31 & xC[qw];
                          fw += XS[Zw] + BS[Xw], ++Pw[257 + Zw], ++yw[Xw], pw = Cw + hw, ++Ew
                        } else Nw[Jw++] = ww[Cw], ++Pw[ww[Cw]]
                      }
                    }
                    Sw = VC(ww, Ww, ow, Nw, Pw, yw, fw, Jw, Tw, Cw - Tw, Sw)
                  }
                return bC(Ow, 0, sw + HC(Sw) + 8)
              }(ow = ww, null == (vw = dw).level ? 6 : vw.level, null == vw.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ow.length)))) : 12 + vw.mem, Ow, 0, !0)),
              Sw = Ww.length;
            return function(ww, dw) {
              var xw = dw.filename;
              if (ww[0] = 31, ww[1] = 139, ww[2] = 8, ww[8] = 2 > dw.level ? 4 : 9 == dw.level ? 2 : 0, ww[9] = 3, 0 != dw.mtime && PC(ww, 4, Math.floor(new Date(dw.mtime || Date.now()) / 1e3)), xw) {
                ww[3] = 8;
                for (var sw = 0; xw.length >= sw; ++sw) ww[sw + 10] = xw.charCodeAt(sw)
              }
            }(Ww, dw), PC(Ww, Sw - 8, xw.d()), PC(Ww, Sw - 4, sw), Ww
          }(function(ww) {
            var dw = ww.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ww);
            for (var xw = new GS(ww.length + (ww.length >>> 1)), sw = 0, Kw = function(ww) {
                xw[sw++] = ww
              }, ow = 0; dw > ow; ++ow) {
              if (sw + 5 > xw.length) {
                var vw = new GS(sw + 8 + (dw - ow << 1));
                vw.set(xw), xw = vw
              }
              var Ow = ww.charCodeAt(ow);
              128 > Ow ? Kw(Ow) : 2048 > Ow ? (Kw(192 | Ow >>> 6), Kw(128 | 63 & Ow)) : Ow > 55295 && 57344 > Ow ? (Kw(240 | (Ow = 65536 + (1047552 & Ow) | 1023 & ww.charCodeAt(++ow)) >>> 18), Kw(128 | Ow >>> 12 & 63), Kw(128 | Ow >>> 6 & 63), Kw(128 | 63 & Ow)) : (Kw(224 | Ow >>> 12), Kw(128 | Ow >>> 6 & 63), Kw(128 | 63 & Ow))
            }
            return bC(xw, 0, sw)
          }(zW(dw)), {
            mtime: 0
          });
          return {
            contentType: fC,
            body: ww.buffer.slice(ww.byteOffset, ww.byteOffset + ww.byteLength),
            estimatedSize: ww.byteLength
          }
        }
        if (xw === PS.Base64) {
          const ww = function(ww) {
              return ww ? btoa(encodeURIComponent(ww).replace(/%([0-9A-F]{2})/g, ((ww, dw) => String.fromCharCode(parseInt(dw, 16))))) : ww
            }(zW(dw)),
            xw = (ww => "data=" + encodeURIComponent("string" == typeof ww ? ww : zW(ww)))(ww);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: xw,
            estimatedSize: new Blob([xw]).size
          }
        }
        const sw = zW(dw);
        return {
          contentType: "application/json",
          body: sw,
          estimatedSize: new Blob([sw]).size
        }
      },
      aC = ww => {
        const dw = () => "sendBeacon" === ww.transport ? {
          url: UC(ww.url, {
            compression: PS.Base64
          }),
          encodedBody: iC(yK(yK({}, ww), {}, {
            compression: PS.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: TC(ww.url, "compression"),
          encodedBody: iC(yK(yK({}, ww), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let xw;
        try {
          xw = iC(ww)
        } catch (xw) {
          if (Eo(ww.compression, GW(ww.url, "compression"))) return zv.error("Failed to gzip request body, sending uncompressed payload", xw), dw();
          throw xw
        }
        return xw && Eo(ww.compression, GW(ww.url, "compression")) && !((sw = xw.body) instanceof ArrayBuffer ? yo(new Uint8Array(sw)) : ArrayBuffer.isView(sw) && yo(new Uint8Array(sw.buffer, sw.byteOffset, sw.byteLength))) ? (pC = !0, dw()) : {
          url: ww.url,
          encodedBody: xw
        };
        var sw
      },
      AC = ww => {
        try {
          return aC(ww)
        } catch (ow) {
          var dw;
          return zv.error(ow), void(null === (dw = ww.callback) || void 0 === dw || dw.call(ww, {
            statusCode: 0,
            error: ow
          }))
        }
      },
      jC = function() {
        var ww = Gx((function*(ww) {
          const dw = yield function(ww) {
            return io.apply(this, arguments)
          }(zW(ww.data), ow.DEBUG, {
            rethrow: !0
          });
          if (!dw) return ww;
          const xw = yield dw.arrayBuffer();
          return yK(yK({}, ww), {}, {
            _encodedBody: {
              contentType: fC,
              body: xw,
              estimatedSize: xw.byteLength
            }
          })
        }));
        return function(dw) {
          return ww.apply(this, arguments)
        }
      }(),
      hC = /Failed to fetch|NetworkError|Load failed/i,
      qC = ww => "TypeError" === (null == ww ? void 0 : ww.name) && hC.test((null == ww ? void 0 : ww.message) || ""),
      uC = ww => {
        try {
          const dw = function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ww || !ww) return;
            const xw = ww.trim(),
              sw = /^\d+\s*,/.test(xw) ? xw.slice(0, xw.indexOf(",")).trim() : xw;
            if (/^\d+$/.test(sw)) {
              const ww = 1e3 * Math.min(Number(sw), 300);
              return ww > 0 ? ww : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(sw)) return;
            const Kw = /^\w{3} \w{3} /.test(sw) ? sw + " GMT" : sw,
              ow = Date.parse(Kw) - dw;
            return Number.isFinite(ow) && ow > 0 ? Math.min(ow, HK) : void 0
          }(ww());
          return fx(dw) ? void 0 : Math.min(dw, 3e4)
        } catch (ww) {
          return
        }
      },
      rC = ww => {
        const dw = AC(ww);
        if (!dw) return;
        const xw = new ox;
        EC.set(xw, !0);
        const {
          url: sw,
          encodedBody: Kw
        } = dw;
        xw.open(ww.method || "GET", sw, !0);
        const {
          contentType: ow,
          body: vw
        } = null != Kw ? Kw : {};
        Fv(ww.headers, (function(ww, dw) {
          xw.setRequestHeader(dw, ww)
        })), ow && xw.setRequestHeader("Content-Type", ow), ww.timeout && (xw.timeout = ww.timeout), xw.onreadystatechange = () => {
          if (4 === xw.readyState) {
            var dw;
            const sw = {
              statusCode: xw.status,
              text: xw.responseText
            };
            if (200 === xw.status) try {
              sw.json = JSON.parse(xw.responseText)
            } catch (ww) {}
            null === (dw = ww.callback) || void 0 === dw || dw.call(ww, sw, uC((() => xw.getResponseHeader("Retry-After"))))
          }
        }, xw.send(vw)
      },
      lC = ww => {
        const dw = AC(ww);
        if (!dw) return;
        const {
          url: xw,
          encodedBody: sw
        } = dw, {
          contentType: Kw,
          body: ow,
          estimatedSize: vw
        } = null != sw ? sw : {}, Ow = new Headers;
        Fv(ww.headers, (function(ww, dw) {
          Ow.append(dw, ww)
        })), Kw && Ow.append("Content-Type", Kw);
        let Ww = null,
          Sw = !1;
        if (vx) {
          const dw = new vx;
          Ww = {
            signal: dw.signal,
            timeout: setTimeout((() => {
              Sw = !0;
              try {
                dw.abort(YK("AbortError", "PostHog request timed out" + ((xw = ww.timeout) ? ` after ${xw}ms` : "")))
              } catch (ww) {
                Hw(ww)
              }
              var xw
            }), ww.timeout)
          }
        }
        let Cw = !1;
        const Hw = dw => {
          var xw;
          Cw || (Cw = !0, Sw && "AbortError" === (null == dw ? void 0 : dw.name) || qC(dw) ? zv.warn(dw) : zv.error(dw), null === (xw = ww.callback) || void 0 === xw || xw.call(ww, {
            statusCode: 0,
            error: dw
          }))
        };
        let bw = 0;
        const mw = () => {
          JC -= bw, bw = 0, Ww && clearTimeout(Ww.timeout)
        };
        try {
          const dw = yK({
              method: (null == ww ? void 0 : ww.method) || "GET",
              headers: Ow,
              referrerPolicy: "strict-origin",
              body: ow,
              signal: null == Ww ? void 0 : Ww.signal
            }, ww.fetchOptions),
            sw = null != vw ? vw : fx(ow) ? 0 : void 0;
          dw.keepalive = "POST" === dw.method && !ww._keepaliveDisabled && !1 !== dw.keepalive && dw.body === ow && !fx(sw) && sw >= 0 && 52428.8 > JC + sw, dw.keepalive && (bw = sw, JC += bw), Kx(xw, dw).then((dw => dw.text().then((xw => {
            var sw;
            if (Cw) return;
            const Kw = {
              statusCode: dw.status,
              text: xw
            };
            if (200 === dw.status) try {
              Kw.json = JSON.parse(xw)
            } catch (ww) {
              zv.error(ww)
            }
            Cw = !0, mw(), null === (sw = ww.callback) || void 0 === sw || sw.call(ww, Kw, uC((() => dw.headers.get("Retry-After"))))
          })))).catch((ww => {
            mw(), Hw(ww)
          })).finally(mw)
        } catch (ww) {
          mw(), Hw(ww)
        }
      },
      kC = ww => {
        try {
          var dw;
          const {
            url: xw,
            encodedBody: sw
          } = aC(ww), {
            contentType: Kw,
            body: ow,
            estimatedSize: vw
          } = null != sw ? sw : {};
          if (!ow) return;
          const Ow = ow instanceof Blob ? ow : new Blob([ow], {
            type: Kw
          });
          if (dx.sendBeacon(xw, Ow)) return;
          const Ww = Nx(ww.data) ? ww.data : null === (dw = ww.data) || void 0 === dw ? void 0 : dw.batch;
          if (Nx(Ww) && Ww.length > 1 && (null != vw ? vw : 0) > 16384) {
            const dw = Math.ceil(Ww.length / 2),
              xw = dw => Nx(ww.data) ? dw : yK(yK({}, ww.data), {}, {
                batch: dw
              });
            return kC(yK(yK({}, ww), {}, {
              data: xw(Ww.slice(0, dw))
            })), void kC(yK(yK({}, ww), {}, {
              data: xw(Ww.slice(dw))
            }))
          }
          zv.warn(`Beacon of ~${null!=vw?vw:0} bytes was rejected by the browser, falling back to ${Kx?"fetch":"XHR"}`), Kx ? lC(yK(yK({}, ww), {}, {
            _keepaliveDisabled: !0
          })) : rC(ww)
        } catch (ww) {
          zv.warn("Beacon send failed", ww)
        }
      },
      QC = (ww, dw, xw, sw) => {
        const Kw = "query" === sw ? "POST" === dw ? "sent_at" : "_" : void 0;
        return UC(xw === PS.GZipJS ? TC(ww, "compression") : ww, yK(yK({}, Kw ? {
          [Kw]: Date.now().toString()
        } : {}), xw === PS.GZipJS ? {} : {
          compression: xw
        }))
      },
      RC = (() => {
        const ww = [];
        return Kx && ww.push({
          transport: "fetch",
          method: lC
        }), ox && ww.push({
          transport: "XHR",
          method: rC
        }), (null == dx ? void 0 : dx.sendBeacon) && ww.push({
          transport: "sendBeacon",
          method: kC
        }), ww
      })();
    let zC = !yC && -1 === (null == Wx ? void 0 : Wx.indexOf("MSIE")) && -1 === (null == Wx ? void 0 : Wx.indexOf("Mozilla"));

    function eC(ww, dw, xw) {
      var sw, Kw, ow;
      xw && (dw = yK(yK({}, dw), {}, {
        callback: ww => xw(ww)
      })), ww.__loaded ? zC ? ww.__request_queue.push(dw) : ww.rateLimiter.isServerRateLimited(dw.batchKey) ? dw.fireCallbackOnDrop && (null === (Kw = dw.callback) || void 0 === Kw || Kw.call(dw, {
        statusCode: 429
      })) : (dw.transport = dw.transport || ww.config.api_transport, dw.headers = yK(yK({}, ww.config.request_headers), dw.headers), dw.compression = "best-available" === dw.compression ? null !== (sw = ww.compression) && void 0 !== sw ? sw : dw.compressionFallback : dw.compression, (fx(ww.config.disable_beacon) ? ww.config.__preview_disable_beacon : ww.config.disable_beacon) && (dw.disableTransport = ["sendBeacon"]), dw.fetchOptions = dw.fetchOptions || ww.config.fetch_options, ((ww, dw) => {
        var xw, sw, Kw;
        const ow = yK(yK({}, ww), {}, {
          callback: null != dw ? dw : dw => {
            var xw;
            return null === (xw = ww.callback) || void 0 === xw ? void 0 : xw.call(ww, dw)
          }
        });
        ow.timeout = ow.timeout || 6e4;
        const vw = null !== (xw = ow.transport) && void 0 !== xw ? xw : "fetch";
        "sendBeacon" === vw && fx(ow.compression) && ow.data && (ow.compression = PS.Base64), "POST" === ow.method && ow.data && ("capture-body" === ow.timestampMode ? ow.data = (ww => {
          var dw, xw;
          const sw = (Nx(ww) ? ww : [ww]).map((ww => yK(yK({}, ww), ww.timestamp instanceof Date && !isNaN(ww.timestamp.getTime()) ? {
              timestamp: ww.timestamp.toISOString()
            } : {}))),
            Kw = sw[0];
          return {
            api_key: null !== (dw = null == Kw || null === (xw = Kw.properties) || void 0 === xw ? void 0 : xw.token) && void 0 !== dw ? dw : null == Kw ? void 0 : Kw.token,
            batch: sw,
            sent_at: (new Date).toISOString()
          }
        })(ow.data) : "body" === ow.timestampMode && (ow.data = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Nx(ww) ? ww.map((ww => yK(yK({}, ww), {}, {
            sent_at: dw
          }))) : yK(yK({}, ww), {}, {
            sent_at: dw
          })
        }(ow.data))), ow.url = QC(ow.url, ow.method, ow.compression, ow.timestampMode);
        const Ow = RC.filter((ww => !ow.disableTransport || !ww.transport || !ow.disableTransport.includes(ww.transport))),
          Ww = null !== (sw = null === (Kw = function(ww, dw) {
            for (let xw = 0; ww.length > xw; xw++)
              if (dw(ww[xw])) return ww[xw]
          }(Ow, (ww => ww.transport === vw))) || void 0 === Kw ? void 0 : Kw.method) && void 0 !== sw ? sw : Ow[0].method;
        if (!Ww) throw new Error("No available transport method");
        const Sw = ww => {
          try {
            Ww(ww)
          } catch (ww) {
            var dw;
            qC(ww) ? zv.warn(ww) : zv.error(ww), null === (dw = ow.callback) || void 0 === dw || dw.call(ow, {
              statusCode: 0,
              error: ww
            })
          }
        };
        "sendBeacon" !== vw && !ow.preferSyncCompression && ow.data && ow.compression === PS.GZipJS && Ox && "undefined" != typeof Promise && !pC ? jC(ow).then((ww => {
          Sw(ww)
        })).catch((dw => {
          if (fo(dw)) return pC = !0, void Sw(yK(yK({}, ow), {}, {
            compression: void 0,
            url: QC(ww.url, ww.method, void 0, ww.timestampMode)
          }));
          (ww => {
            if (!ww || "object" != typeof ww) return !1;
            const dw = "name" in ww ? String(ww.name) : "";
            return fo(ww) || dw === Po
          })(dw) && (pC = !0), Sw(ow)
        })) : Sw(ow)
      })(dw, ((sw, Kw) => {
        var ow, vw, Ow;
        ww.rateLimiter.checkForLimiting(sw), 400 > sw.statusCode || null === (ow = (vw = ww.config).on_request_error) || void 0 === ow || ow.call(vw, sw), xw ? xw(sw, Kw) : null === (Ow = dw.callback) || void 0 === Ow || Ow.call(dw, sw)
      }))) : dw.fireCallbackOnDrop && (null === (ow = dw.callback) || void 0 === ow || ow.call(dw, {
        statusCode: 0
      }))
    }
    var GC = class {
      constructor(ww, dw) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Bx((null == dw ? void 0 : dw.flush_interval_ms) || 3e3, 250, 5e3, zv.createLogger("flush interval"), 3e3), this._sendRequest = ww
      }
      enqueue(ww) {
        this._queue.push(ww), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ww = this._queue.length > 0 ? this._formatQueue() : {},
          dw = Object.values(ww);
        [...dw.filter((ww => 0 === ww.url.indexOf("/e"))), ...dw.filter((ww => 0 !== ww.url.indexOf("/e")))].map((ww => {
          this._sendRequestSafely(yK(yK({}, ww), {}, {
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
          const ww = this._formatQueue();
          for (const dw in ww) this._sendRequestSafely(ww[dw])
        }
      }
      _sendRequestSafely(ww, dw) {
        try {
          this._sendRequest(ww, dw)
        } catch (ww) {
          zv.error(ww)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ww = {},
          dw = {};
        Fv(this._queue, (xw => {
          var sw;
          const Kw = xw,
            ow = ((Kw ? Kw.batchKey : null) || Kw.url) + (Kw.batchGroup ? `:${Kw.batchGroup}` : "");
          fx(ww[ow]) && (ww[ow] = yK(yK({}, Kw), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), dw[ow] = []), null === (sw = ww[ow].data) || void 0 === sw || sw.push(Kw.data), Kw.callback && dw[ow].push(Kw.callback)
        }));
        for (const xw in dw) {
          const sw = dw[xw];
          sw.length && (ww[xw].callback = ww => {
            for (const dw of sw) dw(ww)
          })
        }
        return this._queue = [], ww
      }
    };
    const FC = ["retriesPerformedSoFar"];
    var ZC = class {
        constructor(ww) {
          this._instance = ww, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!fx(gd) && "onLine" in gd.navigator) {
            if (this._areWeOnline = gd.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, xO(gd, "online", this._onlineListener), xO(gd, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ww, dw) {
          let {
            retriesPerformedSoFar: xw
          } = ww, sw = ao(ww, FC);
          ax(xw) && (sw.url = UC(sw.url, {
            retry_count: xw
          })), eC(this._instance, dw ? yK(yK({}, sw), {}, {
            transport: dw
          }) : sw, ((ww, dw) => {
            var Kw;
            if (200 !== ww.statusCode && (400 > ww.statusCode || ww.statusCode >= 500)) {
              if ((0 === ww.statusCode ? 3 : 10) > (null != xw ? xw : 0)) return void this._enqueue(yK({
                retriesPerformedSoFar: xw
              }, sw), dw);
              0 === ww.statusCode && zv.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=xw?xw:0} retries.`)
            }
            null === (Kw = sw.callback) || void 0 === Kw || Kw.call(sw, ww)
          }))
        }
        _enqueue(ww, dw) {
          const xw = ww.retriesPerformedSoFar || 0;
          ww.retriesPerformedSoFar = xw + 1;
          const sw = Math.max(function(ww) {
              const dw = 3e3 * Math.pow(2, ww),
                xw = dw / 2,
                sw = Math.min(18e5, dw),
                Kw = (Math.random() - .5) * (sw - xw);
              return Math.ceil(sw + Kw)
            }(xw), null != dw ? dw : 0),
            Kw = Date.now() + sw;
          this._queue.push({
            retryAt: Kw,
            requestOptions: ww
          });
          let ow = `Enqueued failed request for retry in ${sw}`;
          navigator.onLine || (ow += " (Browser is offline)"), zv.warn(ow), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ww = Date.now(),
            dw = [],
            xw = this._queue.filter((xw => ww > xw.retryAt || (dw.push(xw), !1)));
          if (this._queue = dw, xw.length > 0)
            for (const {
                requestOptions: sw
              }
              of xw) this.retriableRequest(sw)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, fx(gd) || (this._onlineListener && (gd.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (gd.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ww
            }
            of this._queue) try {
            this._instance._send_request(yK(yK({}, ww), {}, {
              callback: Nx(ww.data) ? void 0 : ww.callback,
              transport: "sendBeacon"
            }))
          } catch (sw) {
            zv.error(sw)
          }
          this._queue = []
        }
      },
      XC = class {
        constructor(ww) {
          this._instance = ww, this._updateScrollData = () => {
            var ww, dw, xw, sw;
            this._context || (this._context = {});
            const Kw = this.scrollElement(),
              ow = this.scrollY(),
              vw = Kw ? Math.max(0, Kw.scrollHeight - Kw.clientHeight) : 0,
              Ow = ow + ((null == Kw ? void 0 : Kw.clientHeight) || 0),
              Ww = (null == Kw ? void 0 : Kw.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(ow), this._context.maxScrollY = Math.max(ow, null !== (ww = this._context.maxScrollY) && void 0 !== ww ? ww : 0), this._context.maxScrollHeight = Math.max(vw, null !== (dw = this._context.maxScrollHeight) && void 0 !== dw ? dw : 0), this._context.lastContentY = Ow, this._context.maxContentY = Math.max(Ow, null !== (xw = this._context.maxContentY) && void 0 !== xw ? xw : 0), this._context.maxContentHeight = Math.max(Ww, null !== (sw = this._context.maxContentHeight) && void 0 !== sw ? sw : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const ww = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), ww
        }
        startMeasuringScrollPosition() {
          xO(gd, "scroll", this._updateScrollData, {
            capture: !0
          }), xO(gd, "scrollend", this._updateScrollData, {
            capture: !0
          }), xO(gd, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ww;
          if (!this._scrollRoot) return null == gd || null === (ww = gd.document) || void 0 === ww ? void 0 : ww.documentElement;
          {
            const ww = Nx(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const xw of ww) {
              var dw;
              const ww = null == gd || null === (dw = gd.document) || void 0 === dw ? void 0 : dw.querySelector(xw);
              if (ww) return ww
            }
          }
        }
        _scrollPosition(ww) {
          var dw, xw;
          const sw = "y" === ww ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ww = this.scrollElement();
            return ww && ww[sw] || 0
          }
          return gd ? "y" === ww ? gd.scrollY || gd.pageYOffset || (null === (dw = gd.document) || void 0 === dw || null === (dw = dw.documentElement) || void 0 === dw ? void 0 : dw.scrollTop) || 0 : gd.scrollX || gd.pageXOffset || (null === (xw = gd.document) || void 0 === xw || null === (xw = xw.documentElement) || void 0 === xw ? void 0 : xw.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const BC = ww => OS(null == ww ? void 0 : ww.config.mask_personal_data_properties, null == ww ? void 0 : ww.config.custom_personal_data_properties, null == ww ? void 0 : ww.config.disable_capture_url_hashes);
    var LC = class {
        constructor(ww, dw, xw, sw) {
          this._onSessionIdCallback = ww => {
            const dw = this._getStored();
            if (dw && dw.sessionId === ww) return;
            const xw = {
              sessionId: ww,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Vd]: xw
            })
          }, this._instance = ww, this._sessionIdManager = dw, this._persistence = xw, this._sessionSourceParamGenerator = sw || BC, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Vd]
        }
        getSetOnceProps() {
          var ww;
          const dw = null === (ww = this._getStored()) || void 0 === ww ? void 0 : ww.props;
          return dw ? "r" in dw ? WS(dw, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: dw.referringDomain,
            $pathname: dw.initialPathName,
            utm_source: dw.utm_source,
            utm_campaign: dw.utm_campaign,
            utm_medium: dw.utm_medium,
            utm_content: dw.utm_content,
            utm_term: dw.utm_term
          } : {}
        }
        getSessionProps() {
          const ww = {};
          return Fv(Lv(this.getSetOnceProps()), ((dw, xw) => {
            "$current_url" === xw && (xw = "url"), ww[`$session_entry_${cx(xw)}`] = dw
          })), ww
        }
      },
      gC = class {
        on(ww, dw) {
          return this._events[ww] || (this._events[ww] = []), this._events[ww].push(dw), () => {
            this._events[ww] = this._events[ww].filter((ww => ww !== dw))
          }
        }
        emit(ww, dw) {
          for (const xw of this._events[ww] || []) xw(dw);
          for (const xw of this._events["*"] || []) xw(ww, dw)
        }
        constructor() {
          this._events = {}
        }
      };
    const wH = ev("[SessionId]"),
      dH = 864e5;
    var xH = class {
      on(ww, dw) {
        return this._eventEmitter.on(ww, dw)
      }
      constructor(ww, dw, xw) {
        var sw;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new gC, this._sessionHasBeenIdleTooLong = (ww, dw) => !(!ax(ww) || !ax(dw)) && Math.abs(ww - dw) > this.sessionTimeoutMs, !ww.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ww.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ww.config, this._persistence = ww.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = dw || CO, this._windowIdGenerator = xw || CO;
        const Kw = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * Bx(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, wH.createLogger("session_idle_timeout_seconds"), 1800), ww.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Kw + "_window_id", this._primary_window_exists_storage_key = "ph_" + Kw + "_primary_window_exists", this._canUseSessionStorage()) {
          const ww = iO._parse(this._window_id_storage_key),
            dw = iO._parse(this._primary_window_exists_storage_key);
          ww && !dw ? this._windowId = ww : iO._remove(this._window_id_storage_key), iO._set(this._primary_window_exists_storage_key, !0)
        }(null === (sw = this._config.bootstrap) || void 0 === sw ? void 0 : sw.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ww) {
        return fx(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ww), this._sessionId && ww(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((dw => dw !== ww))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && iO._is_supported()
      }
      _setWindowId(ww) {
        ww !== this._windowId && (this._windowId = ww, this._canUseSessionStorage() && iO._set(this._window_id_storage_key, ww))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? iO._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ww) {
        const dw = this._lastPersistedActivityTimestamp;
        return !Tx(dw) && !Tx(ww) && 5e3 > Math.abs(ww - dw)
      }
      _setSessionId(ww, dw, xw) {
        const sw = dw !== this._sessionActivityTimestamp,
          Kw = !(ww !== this._sessionId || xw !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = xw, this._sessionActivityTimestamp = dw, this._sessionId = ww, Kw && !sw || Kw && this._isActivityChangeBelowGranularity(dw) || (this._lastPersistedActivityTimestamp = dw, this._persistence.register({
          [gw]: [dw, ww, xw]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ww;
        const dw = null === (ww = this._config) || void 0 === ww ? void 0 : ww.persistence_save_debounce_ms;
        return ax(dw) && dw > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(gw) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ww;
        if (Tx(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, dw, xw] = this._getSessionId();
        dw === this._sessionId && xw === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [gw]: [this._sessionActivityTimestamp, null !== (ww = this._sessionId) && void 0 !== ww ? ww : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ww] = this._getSessionId(), dw = ax(ww) ? ww : 0, xw = ax(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(dw, xw)
      }
      _isSessionIdleAfterCrossTabRefresh(ww) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ww, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ww = this._persistence.props[gw];
        return Nx(ww) && 2 === ww.length && ww.push(ww[0]), ww || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const xw = (ww => {
              const dw = ww.replace(/-/g, "");
              if (32 !== dw.length) throw new Error("Not a valid UUID");
              if ("7" !== dw[12]) throw new Error("Not a UUIDv7");
              return parseInt(dw.substring(0, 12), 16)
            })(ww);
            return xw > dw + 6e4 ? void wH.error("Bootstrap sessionID cannot be in the future") : xw
          } catch (ww) {
            return void wH.error("Invalid sessionID in bootstrap", ww)
          }
        }(ww);
        return !fx(xw) && (dw ? this._pendingBootstrapSession = {
          sessionId: ww,
          sessionStartTimestamp: xw
        } : this._setSessionId(ww, (new Date).getTime(), xw), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && gd && (gd.removeEventListener(Fd, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && iO._remove(this._primary_window_exists_storage_key)
        }, xO(gd, Fd, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const sw = dw || (new Date).getTime(),
          Kw = this._sessionId;
        if (xw) this._lastCookieSyncTimestamp = sw;
        else if (Tx(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > sw || sw - this._lastCookieSyncTimestamp >= 1e3) {
          var ow, vw;
          null === (ow = (vw = this._persistence).syncCookieProperties) || void 0 === ow || ow.call(vw), this._lastCookieSyncTimestamp = sw
        }
        let [, Ow, Ww] = this._getSessionId();
        const Sw = !fx(Kw) && Ow !== Kw,
          Cw = this._freshestActivityTimestamp();
        let Hw = this._getWindowId();
        const bw = this._pendingBootstrapSession,
          mw = !!bw && (bw.sessionStartTimestamp > sw + 6e4 || sw - bw.sessionStartTimestamp > dH),
          Dw = bw ? mw : ax(Ww) && Math.abs(sw - Ww) > dH;
        let Yw = !1,
          tw = Sw,
          Mw = !Ow || !!bw;
        const nw = Ow;
        let Vw = !Mw && !ww && this._sessionHasBeenIdleTooLong(sw, Cw);
        if (Vw && (Vw = this._isSessionIdleAfterCrossTabRefresh(sw), Vw || wH.info("cross-tab refresh kept the session alive", {
            sessionId: Ow
          }), [, Ow, Ww] = this._getSessionId(), Vw || (Mw = !Ow || !!bw)), Mw || Vw || Dw) {
          tw = !1;
          const ww = bw && !mw;
          Ow = ww ? bw.sessionId : this._sessionIdGenerator(), Hw = this._windowIdGenerator(), wH.info("new session ID assigned", {
            sessionId: Ow,
            windowId: Hw,
            bootstrapped: !!ww,
            changeReason: {
              noSessionId: Mw,
              activityTimeout: Vw,
              sessionPastMaximumLength: Dw
            }
          }), Ww = ww ? bw.sessionStartTimestamp : sw, this._pendingBootstrapSession = void 0, Yw = !0
        } else Hw || (Hw = this._windowIdGenerator(), Yw = !0), tw = tw || Ow !== nw, tw && (wH.info("adopted cross-tab session id", {
          sessionId: Ow,
          windowId: Hw
        }), Yw = !0);
        const Iw = ax(Cw) && ww && !Dw ? Cw : sw,
          Nw = ax(Ww) ? Ww : (new Date).getTime();
        this._setWindowId(Hw), this._setSessionId(Ow, Iw, Nw), ww || this._resetIdleTimer();
        const Pw = {
          noSessionId: Mw,
          activityTimeout: Vw,
          sessionPastMaximumLength: Dw,
          crossTabAdoption: tw
        };
        return Yw && this._sessionIdChangedHandlers.forEach((ww => ww(Ow, Hw, Pw))), {
          sessionId: Ow,
          windowId: Hw,
          sessionStartTimestamp: Nw,
          changeReason: Yw ? Pw : void 0,
          lastActivityTimestamp: Cw
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const ww = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: ww
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const sH = function(ww, dw) {
      if (!ww) return !1;
      const xw = ww.userAgent;
      if (xw && Xx(xw, dw)) return !0;
      try {
        const xw = null == ww ? void 0 : ww.userAgentData;
        if ((null == xw ? void 0 : xw.brands) && xw.brands.some((ww => Xx(null == ww ? void 0 : ww.brand, dw)))) return !0
      } catch (ww) {}
      return !!ww.webdriver
    };

    function KH() {
      return (KH = Gx((function*() {
        const ww = null == dx ? void 0 : dx.userAgentData;
        if (null == ww ? void 0 : ww.getHighEntropyValues) try {
          const dw = yield ww.getHighEntropyValues(["model"]), xw = null == dw ? void 0 : dw.model;
          return Jx(xw) && xw.length > 0 ? xw : void 0
        } catch (ww) {
          return void zv.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ww)
        }
      }))).apply(this, arguments)
    }

    function oH(ww, dw) {
      let xw = `$survey_${dw}/${ww.id}`;
      return ww.current_iteration && ww.current_iteration > 0 && (xw = `$survey_${dw}/${ww.id}/${ww.current_iteration}`), xw
    }

    function vH(ww) {
      var dw;
      return !!(null === (dw = ww.conditions) || void 0 === dw || null === (dw = dw.events) || void 0 === dw || null === (dw = dw.values) || void 0 === dw ? void 0 : dw.length)
    }
    const OH = (ww, dw) => {
        if (!(ww => {
            try {
              new RegExp(ww)
            } catch (ww) {
              return !1
            }
            return !0
          })(dw)) return !1;
        try {
          return new RegExp(dw).test(ww)
        } catch (ww) {
          return !1
        }
      },
      WH = ww => ww.toLowerCase(),
      SH = {
        exact: (ww, dw) => dw.some((dw => ww.some((ww => dw === ww)))),
        is_not: (ww, dw) => dw.every((dw => ww.every((ww => dw !== ww)))),
        regex: (ww, dw) => dw.some((dw => ww.some((ww => OH(dw, ww))))),
        not_regex: (ww, dw) => dw.every((dw => ww.every((ww => !OH(dw, ww))))),
        icontains: (ww, dw) => dw.map(WH).some((dw => ww.map(WH).some((ww => dw.includes(ww))))),
        not_icontains: (ww, dw) => dw.map(WH).every((dw => ww.map(WH).every((ww => !dw.includes(ww))))),
        gt: (ww, dw) => dw.some((dw => {
          const xw = parseFloat(dw);
          return !isNaN(xw) && ww.some((ww => xw > parseFloat(ww)))
        })),
        lt: (ww, dw) => dw.some((dw => {
          const xw = parseFloat(dw);
          return !isNaN(xw) && ww.some((ww => xw < parseFloat(ww)))
        }))
      };

    function CH(ww, dw) {
      return !ww || Object.entries(ww).every((ww => {
        let [xw, sw] = ww;
        const Kw = null == dw ? void 0 : dw[xw];
        if (null == Kw) return !1;
        const ow = SH[sw.operator];
        return !!ow && ow(sw.values.map(String), [String(Kw)])
      }))
    }

    function HH(ww, dw, xw) {
      return zW({
        distinct_id: ww,
        userPropertiesToSet: dw,
        userPropertiesToSetOnce: xw
      })
    }
    const bH = "custom",
      mH = "i.posthog.com",
      DH = /^\/static\//,
      YH = ["/s/", "/e/", "/i/"];
    var tH = class {
      constructor(ww) {
        this._regionCache = {}, this.instance = ww
      }
      get apiHost() {
        const ww = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === ww ? "https://us.i.posthog.com" : ww
      }
      get flagsApiHost() {
        const ww = this.instance.config.flags_api_host;
        return ww ? ww.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var ww;
        let dw = null === (ww = this.instance.config.ui_host) || void 0 === ww ? void 0 : ww.replace(/\/$/, "");
        return dw || (dw = this.apiHost.replace(`.${mH}`, ".posthog.com")), "https://app.posthog.com" === dw ? "https://us.posthog.com" : dw
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : bH), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ww) {
        if (!DH.test(ww)) return;
        const dw = this.instance.config.asset_host;
        return "string" == typeof dw && dw.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ww) {
        const dw = eW(ww);
        return dw ? dw.protocol + "//" + dw.host + dw.pathname : void 0
      }
      _prepareEndpoint(ww, dw, xw) {
        if ("ui" === ww) return xw;
        let sw = xw;
        const Kw = this.instance.config.rewriteRequestPath;
        if (Kw) {
          var ow;
          const ww = (null === (ow = eW(xw)) || void 0 === ow ? void 0 : ow.href) || xw;
          sw = Kw(new URL(ww)).toString()
        }
        if (Kw && "api" === ww && YH.some((ww => 0 === dw.indexOf(ww)))) {
          const ww = this._urlKey(sw);
          if (ww) {
            const dw = this.apiHost;
            let xw = this._ingestionEndpoints;
            (null == xw ? void 0 : xw.apiHost) === dw && xw.rewriteRequestPath === Kw || (xw = {
              apiHost: dw,
              rewriteRequestPath: Kw,
              urls: new Set
            }, this._ingestionEndpoints = xw), xw.urls.add(ww)
          }
        }
        return sw
      }
      isIngestionEndpoint(ww) {
        const dw = this._ingestionEndpoints,
          xw = this._urlKey(ww);
        return (null == dw ? void 0 : dw.apiHost) === this.apiHost && dw.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!xw && dw.urls.has(xw)
      }
      endpointFor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (dw && (dw = "/" === dw[0] ? dw : `/${dw}`), "ui" === ww) return this._prepareEndpoint(ww, dw, this.uiHost + dw);
        if ("flags" === ww) return this._prepareEndpoint(ww, dw, this.flagsApiHost + dw);
        if ("assets" === ww) {
          const xw = this._staticAssetHostOverride(dw);
          if (xw) return this._prepareEndpoint(ww, dw, `${xw}${dw}`)
        }
        if (this.region === bH) return this._prepareEndpoint(ww, dw, this.apiHost + dw);
        const xw = mH + dw;
        switch (ww) {
          case "assets":
            return this._prepareEndpoint(ww, dw, `https://${this.region}-assets.${xw}`);
          case "api":
            return this._prepareEndpoint(ww, dw, `https://${this.region}.${xw}`)
        }
      }
    };
    const cH = ev("[Surveys]"),
      MH = ww => {
        try {
          const dw = (ww => ((ww, dw) => `seenSurvey_${function(ww){return ww.current_iteration&&ww.current_iteration>0?`${ww.id}_${ww.current_iteration}`:ww.id}(dw)}`)(0, ww))(ww);
          if (localStorage.getItem(dw)) return;
          localStorage.setItem(dw, "true")
        } catch (ww) {
          cH.error("Failed to persist survey seen state", ww)
        }
      },
      nH = [fS, pS, JS],
      VH = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: hS
      },
      IH = ev("[PostHog ExternalIntegrations]"),
      NH = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var PH = class {
      constructor(ww) {
        this._instance = ww
      }
      _loadScript(ww, dw) {
        var xw, sw;
        null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (sw = xw.loadExternalDependency) || void 0 === sw || sw.call(xw, this._instance, ww, (ww => {
          if (ww) return IH.error("failed to load script", ww);
          dw()
        }))
      }
      startIfEnabledOrStop() {
        var ww;
        for (const [Kw, ow] of Object.entries(null !== (ww = this._instance.config.integrations) && void 0 !== ww ? ww : {})) {
          var dw, xw, sw;
          ow && !(null === (dw = Cx.__PosthogExtensions__) || void 0 === dw || null === (dw = dw.integrations) || void 0 === dw ? void 0 : dw[Kw]) && this._loadScript(NH[Kw], (() => {
            var ww;
            null === (ww = Cx.__PosthogExtensions__) || void 0 === ww || null === (ww = ww.integrations) || void 0 === ww || null === (ww = ww[Kw]) || void 0 === ww || ww.start(this._instance)
          })), !ow && (null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (xw = xw.integrations) || void 0 === xw ? void 0 : xw[Kw]) && (null === (sw = Cx.__PosthogExtensions__) || void 0 === sw || null === (sw = sw.integrations) || void 0 === sw || null === (sw = sw[Kw]) || void 0 === sw || sw.stop())
        }
      }
    };
    const yH = "autocapture",
      EH = "featureFlags",
      fH = "logs",
      JH = "surveys";
    var pH = class {
        constructor(ww) {
          this._instance = ww
        }
        initialize() {}
        get(ww) {
          const dw = this._instance.persistence;
          if ("string" == typeof ww) return null == dw ? void 0 : dw.get_property(ww);
          const xw = {};
          for (const sw of ww) {
            const ww = null == dw ? void 0 : dw.get_property(sw);
            fx(ww) || (xw[sw] = ww)
          }
          return xw
        }
        set(ww, dw) {
          var xw;
          null === (xw = this._instance.persistence) || void 0 === xw || xw.register("string" == typeof ww ? {
            [ww]: dw
          } : ww)
        }
        remove(ww) {
          var dw;
          null === (dw = this._instance.persistence) || void 0 === dw || dw.unregister(ww)
        }
      },
      TH = class {
        constructor(ww) {
          this.instance = ww, this._logger = zv, this.kv = new pH(ww), this.onEvent = ww => uS(this.instance._addCaptureHook(((dw, xw) => {
            if (xw) try {
              ww({
                event: dw,
                properties: xw.properties
              })
            } catch (ww) {
              this._logger.error("Browser extension event listener failed", ww)
            }
          }))), this.onRemoteConfig = ww => {
            const dw = dw => {
                try {
                  ww(dw)
                } catch (ww) {
                  this._logger.error("Browser extension remote config listener failed", ww)
                }
              },
              xw = this.instance._internalEventEmitter.on("extensionsRemoteConfig", dw);
            return this.instance._lastRemoteConfig && dw(this.instance._lastRemoteConfig), uS(xw)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var ww;
          return null !== (ww = this.instance.get_property("$device_id")) && void 0 !== ww ? ww : this.distinctId
        }
        get deviceId() {
          const ww = this.instance.get_property(Ew);
          return "string" == typeof ww ? ww : void 0
        }
        get library() {
          return {
            name: ow.LIB_NAME,
            version: ow.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ww, dw;
          return null !== (ww = null === (dw = this.instance.persistence) || void 0 === dw ? void 0 : dw.get_initial_props()) && void 0 !== ww ? ww : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ww, dw, xw, sw, Kw;
            const ow = null === (ww = this.instance.sessionManager) || void 0 === ww ? void 0 : ww.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (dw = null == ow ? void 0 : ow.sessionId) && void 0 !== dw ? dw : "",
              windowId: null !== (xw = null == ow ? void 0 : ow.windowId) && void 0 !== xw ? xw : "",
              sessionStartTimestamp: null !== (sw = null == ow ? void 0 : ow.sessionStartTimestamp) && void 0 !== sw ? sw : 0,
              lastActivityTimestamp: null !== (Kw = null == ow ? void 0 : ow.lastActivityTimestamp) && void 0 !== Kw ? Kw : 0
            }
          } catch (ww) {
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
          return Px(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ww) {
          let dw;
          switch (ww) {
            case EH:
            case "featureFlagsCommon":
              dw = this.instance.featureFlags;
              break;
            case fH:
              dw = this.instance.logs;
              break;
            case JH:
              dw = this.instance.surveys;
              break;
            case yH:
              dw = this.instance.autocapture
          }
          return dw
        }
        capture(ww, dw, xw) {
          xw ? this.instance.capture(ww, dw, {
            timestamp: xw.timestamp,
            uuid: xw.uuid,
            $set: xw.set,
            $set_once: xw.setOnce
          }) : this.instance.capture(ww, dw)
        }
        registerDynamicEventProperties(ww) {
          return uS(this.instance._registerExtensionEventProperties(ww))
        }
        sendRequest(ww) {
          var dw = this;
          return Gx((function*(ww) {
            let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var sw;
            const Kw = null !== (sw = xw.target) && void 0 !== sw ? sw : "api",
              ow = dw.instance.requestRouter.endpointFor(Kw, ww),
              vw = "api" === Kw && "/i/v1/logs" === ww,
              Ow = {
                method: xw.method,
                url: xw.query ? UC(ow, xw.query) : ow,
                data: xw.body,
                headers: xw.headers,
                timeout: xw.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: xw.transport,
                compression: xw.compression,
                compressionFallback: "flags" === xw.target && "best-available" === xw.compression ? bx.Base64 : void 0,
                timestampMode: xw.sentAt
              };
            return vw && (Ow.batchKey = "logs"), "sendBeacon" === xw.transport ? (dw.instance._send_request(Ow), {
              statusCode: 202
            }) : new Promise((ww => {
              Ow.callback = ww, dw.instance._send_request(Ow)
            }))
          })).apply(this, arguments)
        }
      };
    const UH = {};
    let iH = 0;
    const aH = () => {},
      AH = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      jH = "Surveys module not available",
      hH = "sanitize_properties is deprecated. Use before_send instead",
      qH = "Invalid value for property_denylist config: ",
      uH = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      rH = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      lH = ww => "$" === ww.charAt(0) && !Yx(rH, ww),
      kH = /^[A-Za-z0-9_-]{1,400}$/,
      QH = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      RH = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      zH = ["token", "distinct_id", Jd],
      eH = "posthog",
      GH = ww => {
        const dw = {};
        return ww && "unset" !== ww ? ("2025-11-30" > ww || (dw.strictMinimumDuration = !0), "2026-05-30" > ww || (dw.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ww || (dw.streamNetworkBody = !0), "2026-08-30" > ww || (dw.captureJsonLd = !0), dw) : dw
      },
      FH = ww => {
        var dw;
        return yK({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: dO(null == xx ? void 0 : xx.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: aH,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != ww ? ww : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: sx && Jx(null == sx ? void 0 : sx.search) && -1 !== sx.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == gd || null === (dw = gd.location) || void 0 === dw ? void 0 : dw.protocol),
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
          on_request_error(ww) {
            zv.error("Bad HTTP status: " + ww.statusCode + " " + ww.text)
          },
          get_device_id: ww => ww,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Gd,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: aH
        }, (ww => ({
          rageclick: ww && ww >= "2026-05-30" ? {
            content_ignorelist: gO,
            ignore_text_selection: !0
          } : !ww || "2025-11-30" > ww || {
            content_ignorelist: !0
          },
          capture_pageview: !ww || "2025-05-24" > ww || "history_change",
          session_recording: GH(ww),
          external_scripts_inject_target: ww && ww >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ww && ww >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ww && ww >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ww || "2026-05-30" > ww),
          detect_google_search_app: !(!ww || "2026-05-30" > ww),
          disable_capture_url_hashes: !(!ww || "2026-06-25" > ww),
          cookieWinsOnConflict: !(!ww || "unset" === ww || "2026-08-29" > ww)
        }))(ww))
      },
      ZH = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      XH = ww => {
        const dw = {};
        for (const [Kw, ow] of ZH) fx(ww[Kw]) || (dw[ow] = ww[Kw]);
        const xw = Zv({}, dw, ww),
          sw = ww.__preview_external_dependency_versioned_paths;
        return fx(sw) || (fx(ww.strict_script_versioning) && (xw.strict_script_versioning = !!sw), Jx(sw) && fx(ww.asset_host) && (xw.asset_host = sw)), Nx(ww.property_blacklist) && (fx(ww.property_denylist) ? xw.property_denylist = ww.property_blacklist : Nx(ww.property_denylist) ? xw.property_denylist = [...ww.property_blacklist, ...ww.property_denylist] : zv.error(qH + ww.property_denylist)), xw
      };
    var BH = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ww) {
          zv.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ww
        }
      },
      LH = class ww {
        _removeExtension(ww) {
          if (!ww) return;
          const dw = this._extensions.indexOf(ww); - 1 !== dw && this._extensions.splice(dw, 1)
        }
        _replaceExtension(ww, dw) {
          var xw;
          return this._removeExtension(ww), this._extensions.push(dw), null === (xw = dw.initialize) || void 0 === xw || xw.call(dw), dw
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const ww = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!ww && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let dw, xw, sw;
          ww ? (dw = `persistence is set to '${this.config.persistence}'`, xw = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", sw = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (dw = "persistence is disabled (disable_persistence is true)", xw = "on every page load", sw = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${dw} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${xw}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${sw}`)
        }
        _syncCookielessIdentity() {
          const ww = this.persistence;
          if (!ww || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ww.load(!0);
          const dw = this.get_distinct_id();
          if (!dw || "$posthog_cookieless" === dw) {
            const dw = this.config.get_device_id(CO());
            this.register({
              distinct_id: dw,
              $device_id: dw
            }), ww.set_property(nd, zd)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ww, dw;
          return null !== (ww = null === (dw = this.featureFlags) || void 0 === dw ? void 0 : dw.hasLoadedFlags) && void 0 !== ww && ww
        }
        get flagsEndpointWasHit() {
          var ww, dw;
          return null !== (ww = null === (dw = this.featureFlags) || void 0 === dw ? void 0 : dw.hasLoadedFlags) && void 0 !== ww && ww
        }
        constructor() {
          var dw;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new BH, this._personProcessingSetOncePropertiesSent = !1, this.version = ow.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new gC, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = FH(), this.SentryIntegration = AW, this.sentryIntegration = ww => function(ww, dw) {
            const xw = aW(ww, dw);
            return {
              name: iW,
              processEvent: ww => xw(ww)
            }
          }(this, ww), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new XC(this), this.pageViewManager = new jW(this), this.rateLimiter = new RS(this), this.requestRouter = new tH(this), this.consent = new aO(this), this.externalIntegrations = new PH(this);
          const xw = null !== (dw = ww.__defaultExtensionClasses) && void 0 !== dw ? dw : {};
          this.featureFlags = xw.featureFlags && new xw.featureFlags(this), this.toolbar = xw.toolbar && new xw.toolbar(this), this.surveys = xw.surveys && new xw.surveys(this), this.conversations = xw.conversations && new xw.conversations(this), this.logs = xw.logs && new xw.logs(this), this.metrics = xw.metrics && new xw.metrics(this), this.experiments = xw.experiments && new xw.experiments(this), this.exceptions = xw.exceptions && new xw.exceptions(this), this.people = {
            set: (ww, dw, xw) => {
              const sw = Jx(ww) ? {
                [ww]: dw
              } : ww;
              this.setPersonProperties(sw), null == xw || xw({})
            },
            set_once: (ww, dw, xw) => {
              const sw = Jx(ww) ? {
                [ww]: dw
              } : ww;
              this.setPersonProperties(void 0, sw), null == xw || xw({})
            }
          }, this.on("eventCaptured", (ww => zv.info(`send "${null==ww?void 0:ww.event}"`, ww)))
        }
        init(dw, xw, sw) {
          if (sw && sw !== eH) {
            var Kw;
            const ow = null !== (Kw = UH[sw]) && void 0 !== Kw ? Kw : new ww;
            return ow._init(dw, xw, sw), UH[sw] = ow, UH[eH][sw] = ow, ow
          }
          return this._init(dw, xw, sw)
        }
        _init(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xw = arguments.length > 2 ? arguments[2] : void 0;
          var sw, Kw, vw;
          const Ow = Jx(ww) ? ww.trim() : "";
          if (!Ow) return zv.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Ww;
          if (this.__loaded) return Ow !== (null === (Ww = this.config) || void 0 === Ww ? void 0 : Ww.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Ow}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = FH(dw.defaults), dw.debug = this._checkLocalStorageForDebug(dw.debug), this._originalUserConfig = dw, this._triggered_notifs = [], dw.person_profiles ? this._initialPersonProfilesConfig = dw.person_profiles : dw.process_person && (this._initialPersonProfilesConfig = dw.process_person);
          const Sw = FH(dw.defaults),
            Cw = XH(dw),
            Hw = Zv({}, Sw, Cw, {
              name: xw,
              token: Ow
            });
          yx(Sw.rageclick) && yx(Cw.rageclick) && (Hw.rageclick = Zv({}, Sw.rageclick, Cw.rageclick)), yx(Sw.session_recording) && yx(Cw.session_recording) && (Hw.session_recording = Zv({}, Sw.session_recording, Cw.session_recording)), this.set_config(Hw), this.config.on_xhr_error && zv.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = dw.disable_compression ? void 0 : PS.GZipJS;
          const bw = this._is_persistence_disabled(),
            mw = !this._inCookielessMode();
          if (this.persistence = new NS(this.config, bw, !0, mw), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new NS(yK(yK({}, this.config), {}, {
              persistence: "sessionStorage"
            }), bw, !1, mw), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !bw && iO._is_supported()) {
            const ww = iO._parse(this._sessionRegisteredPropertiesStorageKey);
            Nx(ww) && ww.forEach((ww => {
              Jx(ww) && this._sessionRegisteredPropKeys.add(ww)
            }))
          } else iO._remove(this._sessionRegisteredPropertiesStorageKey);
          const Dw = yK({}, this.persistence.props),
            Yw = yK({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new GC(((ww, dw) => this._send_retriable_request(ww, dw)), this.config.request_queue_config), this._retryQueue = new ZC(this), this.__request_queue = [];
          const tw = this._inCookielessMode();
          tw || (this.sessionManager = new xH(this), this.sessionPropsManager = new LC(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ww, dw, xw) => {
            ((null == xw ? void 0 : xw.activityTimeout) || (null == xw ? void 0 : xw.sessionPastMaximumLength) || (null == xw ? void 0 : xw.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (zv.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(tw)
          }), 0)) : (zv.info("Initializing extensions synchronously"), this._initExtensions(tw)), ow.DEBUG = ow.DEBUG || this.config.debug, ow.DEBUG && zv.info("Starting in debug mode", {
            this: this,
            config: dw,
            thisC: yK({}, this.config),
            p: Dw,
            s: Yw
          }), this.config.identity_distinct_id && !(null === (sw = dw.bootstrap) || void 0 === sw ? void 0 : sw.distinctID) && (dw.bootstrap = yK(yK({}, dw.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Mw = null === (Kw = dw.bootstrap) || void 0 === Kw ? void 0 : Kw.distinctID;
          if (this._hasStableInitialDistinctId = !!Mw && !px(Mw), null === (vw = dw.bootstrap) || void 0 === vw ? void 0 : vw.distinctID) {
            const ww = dw.bootstrap.distinctID,
              xw = this.get_distinct_id(),
              sw = this.persistence.get_property(nd);
            if (dw.bootstrap.isIdentifiedID && null != xw && xw !== ww && "anonymous" === sw) this.identify(ww);
            else if (dw.bootstrap.isIdentifiedID && null != xw && xw !== ww && "identified" === sw) zv.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const xw = this.config.get_device_id(CO()),
                sw = dw.bootstrap.isIdentifiedID ? xw : ww;
              this.persistence.set_property(nd, dw.bootstrap.isIdentifiedID ? ed : zd), this.register({
                distinct_id: ww,
                $device_id: sw
              })
            }
          }
          if (tw) this.register_once({
            distinct_id: fd,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ww = this.config.get_device_id(CO());
            this.register_once({
              distinct_id: ww,
              $device_id: ww
            }, ""), this.persistence.set_property(nd, zd)
          }
          return xO(gd, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), xO(gd, "pageshow", (() => {
            var ww;
            this._isPageUnloading = !1, this._isShutdown || null === (ww = this._retryQueue) || void 0 === ww || ww.resume()
          })), dw.segment ? UW(this, (() => this._loaded())) : this._loaded(), Px(this.config._onCapture) && this.config._onCapture !== aH && (zv.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ww => this.config._onCapture(ww.event, ww)))), this.config.ip && zv.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return KH.apply(this, arguments)
          }().then((ww => {
            ww && this.register({
              [fw]: ww
            })
          })).catch(aH), this
        }
        _isSharedExtension(ww) {
          const dw = ww;
          return Jx(dw.name) && Px(dw.setup)
        }
        _enrollExtension(ww, dw) {
          var xw = this;
          this._isSharedExtension(ww) ? dw.push(Gx((function*() {
            try {
              yield ww.setup(xw._getBrowserClientAdapter())
            } catch (xw) {
              zv.error(`Failed to set up extension "${ww.name}"`, xw);
              try {
                var dw;
                yield null === (dw = ww.dispose) || void 0 === dw ? void 0 : dw.call(ww)
              } catch (dw) {
                zv.error(`Failed to dispose extension "${ww.name}"`, dw)
              }
            }
          }))) : this._extensions.push(ww)
        }
        _enrollFeatureFlags() {
          var dw, xw, sw, Kw = this;
          const ow = null !== (dw = null === (xw = this.config.__extensionClasses) || void 0 === xw ? void 0 : xw.featureFlags) && void 0 !== dw ? dw : null === (sw = ww.__defaultExtensionClasses) || void 0 === sw ? void 0 : sw.featureFlags;
          var vw, Ow, Ww;
          if (ow)
            if (this.featureFlags && this.featureFlags instanceof ow || (null === (vw = this._featureFlagsReloadingUnsubscribe) || void 0 === vw || vw.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new ow(this)), Px(this.featureFlags.onReloading) && Px(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ww = this.featureFlags;
                Gx((function*() {
                  try {
                    yield ww.setup(Kw._getBrowserClientAdapter())
                  } catch (dw) {
                    zv.error("Failed to set up feature flags", dw);
                    const sw = Kw._featureFlagsReloadingUnsubscribe;
                    Kw._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == sw || sw()
                    } catch (ww) {
                      zv.error("Failed to unsubscribe feature flag reloading", ww)
                    }
                    try {
                      yield ww.dispose()
                    } catch (ww) {
                      zv.error("Failed to dispose feature flags", ww)
                    }
                  }
                }))()
              }
            } else null === (Ow = (Ww = this.featureFlags).initialize) || void 0 === Ow || Ow.call(Ww)
        }
        _initExtensions(dw) {
          const xw = performance.now(),
            sw = yK(yK({}, ww.__defaultExtensionClasses), this.config.__extensionClasses),
            Kw = [];
          var ow, vw, Ow, Ww, Sw, Cw, Hw, bw;
          sw.exceptions && this._extensions.push(this.exceptions = null !== (ow = this.exceptions) && void 0 !== ow ? ow : new sw.exceptions(this)), sw.historyAutocapture && this._extensions.push(this.historyAutocapture = new sw.historyAutocapture(this)), sw.tracingHeaders && this._extensions.push(this.tracingHeaders = new sw.tracingHeaders(this)), sw.siteApps && this._extensions.push(this.siteApps = new sw.siteApps(this)), sw.sessionRecording && !dw && this._extensions.push(this.sessionRecording = new sw.sessionRecording(this)), this.config.disable_scroll_properties || Kw.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), sw.autocapture && this._enrollExtension(this.autocapture = new sw.autocapture(this), Kw), sw.surveys && this._enrollExtension(this.surveys = null !== (vw = this.surveys) && void 0 !== vw ? vw : new sw.surveys(this), Kw), sw.logs && this._enrollExtension(this.logs = null !== (Ow = this.logs) && void 0 !== Ow ? Ow : new sw.logs(this), Kw), sw.metrics && this._extensions.push(this.metrics = null !== (Ww = this.metrics) && void 0 !== Ww ? Ww : new sw.metrics(this)), sw.conversations && this._extensions.push(this.conversations = null !== (Sw = this.conversations) && void 0 !== Sw ? Sw : new sw.conversations(this)), sw.productTours && this._extensions.push(this.productTours = new sw.productTours(this)), sw.heatmaps && this._extensions.push(this.heatmaps = new sw.heatmaps(this)), sw.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new sw.webVitalsAutocapture(this)), sw.exceptionObserver && this._extensions.push(this.exceptionObserver = new sw.exceptionObserver(this)), sw.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new sw.deadClicksAutocapture(this, JW)), sw.toolbar && this._extensions.push(this.toolbar = null !== (Cw = this.toolbar) && void 0 !== Cw ? Cw : new sw.toolbar(this)), sw.experiments && this._extensions.push(this.experiments = null !== (Hw = this.experiments) && void 0 !== Hw ? Hw : new sw.experiments(this)), sw.webMCP && this._extensions.push(this.webMCP = null !== (bw = this.webMCP) && void 0 !== bw ? bw : new sw.webMCP(this)), this._extensions.forEach((ww => {
            ww.initialize && Kw.push((() => {
              var dw;
              null === (dw = ww.initialize) || void 0 === dw || dw.call(ww)
            }))
          })), Kw.push((() => {
            if (this._pendingRemoteConfig) {
              const ww = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((dw => {
                var xw;
                return null === (xw = dw.onRemoteConfig) || void 0 === xw ? void 0 : xw.call(dw, ww)
              }))
            }
          })), this._processInitTaskQueue(Kw, xw)
        }
        _processInitTaskQueue(ww, dw) {
          for (; ww.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - dw >= 30 && ww.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ww, dw)
            }), 0));
            const xw = ww.shift();
            if (xw) try {
              xw()
            } catch (ww) {
              zv.error("Error initializing extension:", ww)
            }
          }
          const xw = Math.round(performance.now() - dw);
          this.register_for_session({
            [pd]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Td]: xw
          }), this.config.__preview_deferred_init_extensions && zv.info(`PostHog extensions initialized (${xw}ms)`)
        }
        _onRemoteConfig(ww) {
          if (!xx || !xx.body) return zv.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ww)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ww), this._lastRemoteConfig = ww, this.compression = void 0, ww.ok) {
            var dw;
            const xw = ww.config;
            xw.supportedCompression && !this.config.disable_compression && (this.compression = Yx(xw.supportedCompression, PS.GZipJS) ? PS.GZipJS : Yx(xw.supportedCompression, PS.Base64) ? PS.Base64 : void 0), (null === (dw = xw.analytics) || void 0 === dw ? void 0 : dw.endpoint) && (this.analyticsDefaultEndpoint = xw.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Gd
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ww), this._extensions.forEach((dw => {
            var xw;
            return null === (xw = dw.onRemoteConfig) || void 0 === xw ? void 0 : xw.call(dw, ww)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ww) {
            zv.critical("`loaded` function failed", ww)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == sx ? void 0 : sx.hostname)) {
            const ww = sx.hostname,
              dw = this.config.internal_or_test_user_hostname;
            ("string" == typeof dw ? ww === dw : dw.test(ww)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new eS(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ww;
          this.is_capturing() && this.config.request_batching && (null === (ww = this._requestQueue) || void 0 === ww || ww.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Gv(this.__request_queue, (ww => this._send_retriable_request(ww))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ww, dw, xw, sw, Kw, ow;
          this._isPageUnloading = !0, null === (ww = this.surveys) || void 0 === ww || null === (dw = ww.handlePageUnload) || void 0 === dw || dw.call(ww), null === (xw = this.metrics) || void 0 === xw || xw.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Xd), null === (sw = this.logs) || void 0 === sw || sw.flushLogs("sendBeacon"), null === (Kw = this._requestQueue) || void 0 === Kw || Kw.unload(), null === (ow = this._retryQueue) || void 0 === ow || ow.unload()) : this._shouldCapturePageleave() && this.capture(Xd, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ww) {
          eC(this, ww)
        }
        _send_retriable_request(ww, dw) {
          this._retryQueue ? this._retryQueue.retriableRequest(ww, dw) : this._send_request(dw ? yK(yK({}, ww), {}, {
            transport: dw
          }) : ww)
        }
        _execute_array(ww) {
          iH++;
          try {
            let dw;
            const xw = [],
              sw = [],
              Kw = [];
            Gv(ww, (ww => {
              if (ww)
                if (dw = ww[0], Nx(dw)) Kw.push(ww);
                else if (Px(ww)) try {
                ww.call(this)
              } catch (dw) {
                zv.error("Error executing queued PostHog call", ww, dw)
              } else Nx(ww) && "alias" === dw ? xw.push(ww) : Nx(ww) && -1 !== dw.indexOf("capture") && Px(this[dw]) ? Kw.push(ww) : sw.push(ww)
            }));
            const ow = function(ww, dw) {
              Gv(ww, (function(ww) {
                try {
                  if (Nx(ww[0])) {
                    let xw = dw;
                    Fv(ww, (function(ww) {
                      xw = xw[ww[0]].apply(xw, ww.slice(1))
                    }))
                  } else dw[ww[0]].apply(dw, ww.slice(1))
                } catch (dw) {
                  zv.error("Error executing queued PostHog call", ww, dw)
                }
              }))
            };
            ow(xw, this), ow(sw, this), ow(Kw, this)
          } finally {
            iH--
          }
        }
        push(dw) {
          if (iH > 0 && Nx(dw) && Jx(dw[0])) {
            const xw = ww.prototype[dw[0]];
            Px(xw) && xw.apply(this, dw.slice(1))
          } else this._execute_array([dw])
        }
        get _facebookClickIdChannel() {
          return {
            property: Tw,
            persistenceKey: Uw,
            cookieName: "_fbc",
            pattern: QH,
            register: (ww, dw) => {
              var xw;
              return null === (xw = this.persistence) || void 0 === xw ? void 0 : xw.register({
                [Uw]: {
                  value: ww,
                  delivered: dw
                }
              })
            },
            unregister: () => {
              var ww;
              return null === (ww = this.persistence) || void 0 === ww ? void 0 : ww.unregister(Uw)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: iw,
            persistenceKey: aw,
            cookieName: "_fbp",
            pattern: RH,
            register: (ww, dw) => {
              var xw;
              return null === (xw = this.persistence) || void 0 === xw ? void 0 : xw.register({
                [aw]: {
                  value: ww,
                  delivered: dw
                }
              })
            },
            unregister: () => {
              var ww;
              return null === (ww = this.persistence) || void 0 === ww ? void 0 : ww.unregister(aw)
            }
          }
        }
        _getPersistedMetaIdentifier(ww) {
          var dw;
          const xw = null === (dw = this.persistence) || void 0 === dw ? void 0 : dw.get_property(ww.persistenceKey);
          return Jx(xw) && ww.pattern.test(xw) ? {
            value: xw,
            delivered: !1
          } : yx(xw) && Jx(xw.value) && ww.pattern.test(xw.value) ? {
            value: xw.value,
            delivered: !0 === xw.delivered
          } : void 0
        }
        _storeMetaIdentifier(ww, dw, xw) {
          return dw === (null == xw ? void 0 : xw.value) ? {
            value: dw,
            pending: !xw.delivered
          } : (ww.register(dw, !1), {
            value: dw,
            pending: !0
          })
        }
        _readMetaCookie(ww) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const dw = KO(ww.cookieName);
          return Jx(dw) && ww.pattern.test(dw) ? dw : void 0
        }
        _updateFacebookClickId(ww, dw, xw, sw) {
          if (!this.persistence) return;
          const Kw = this._facebookClickIdChannel;
          this.persistence.refreshKey(Kw.persistenceKey);
          const ow = this._getPersistedMetaIdentifier(Kw);
          if (sw) return void Kw.unregister();
          if (xw) return Jx(dw) && QH.test(dw) ? this._storeMetaIdentifier(Kw, dw, ow) : void Kw.unregister();
          const vw = Jx(ww) && kH.test(ww) ? ww : void 0,
            Ow = this._readMetaCookie(Kw);
          return Ow && ((ww, dw, xw) => {
            const sw = ww.split(".");
            if (dw) return sw[3] === dw;
            if (!xw) return !0;
            const Kw = xw.value.split(".");
            return sw[3] === Kw[3] || Number(sw[2]) > Number(Kw[2])
          })(Ow, vw, ow) ? this._storeMetaIdentifier(Kw, Ow, ow) : vw ? (null == ow ? void 0 : ow.value.split(".")[3]) === vw ? {
            value: ow.value,
            pending: !ow.delivered
          } : this._storeMetaIdentifier(Kw, `fb.1.${Date.now()}.${vw}`, ow) : ow ? {
            value: ow.value,
            pending: !ow.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ww, dw, xw) {
          if (!this.persistence) return;
          const sw = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(sw.persistenceKey);
          const Kw = this._getPersistedMetaIdentifier(sw);
          if (xw) return void sw.unregister();
          if (dw) return Jx(ww) && RH.test(ww) ? this._storeMetaIdentifier(sw, ww, Kw) : void sw.unregister();
          const ow = this._readMetaCookie(sw);
          return ow ? this._storeMetaIdentifier(sw, ow, Kw) : Kw ? {
            value: Kw.value,
            pending: !Kw.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ww, dw) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ww.persistenceKey);
          const xw = this._getPersistedMetaIdentifier(ww);
          (null == xw ? void 0 : xw.value) !== dw || xw.delivered || ww.register(dw, !0)
        }
        capture(ww, dw, xw) {
          var sw, Kw;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void zv.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (fx(ww) || !Jx(ww)) return void zv.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ww && this._inCookielessMode()) return;
          const ow = !this.config.opt_out_useragent_filter && this._is_bot();
          if (ow && !this.config.__preview_capture_bot_pageviews) return;
          const vw = (null == xw ? void 0 : xw.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == vw ? void 0 : vw.isRateLimited) return void zv.critical("This capture call is ignored due to client rate limiting.");
          let Ow;
          (null == dw ? void 0 : dw.$current_url) && !Jx(null == dw ? void 0 : dw.$current_url) && (zv.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == dw || delete dw.$current_url), "$exception" !== ww || (null == xw ? void 0 : xw._originatedFromCaptureException) || zv.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Ow = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Ww = new Date,
            Sw = (null == xw ? void 0 : xw.timestamp) || Ww,
            Cw = DK(null == xw ? void 0 : xw.uuid, CO);
          let Hw = {
            uuid: Cw,
            event: ww,
            properties: this.calculateEventProperties(ww, dw || {}, Sw, Cw)
          };
          "$pageview" === ww && this.config.__preview_capture_bot_pageviews && ow && (Hw.event = "$bot_pageview", Hw.properties.$browser_type = "bot"), vw && (Hw.properties.$lib_rate_limit_remaining_tokens = vw.remainingTokens);
          const bw = "$feature_flag_called" === ww && !1 === Hw.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == xw ? void 0 : xw.$set) && !bw && (Hw.$set = null == xw ? void 0 : xw.$set);
          const mw = yx(null == dw ? void 0 : dw.$set) ? dw.$set : void 0,
            Dw = Nx(null == dw ? void 0 : dw.$unset) ? dw.$unset : [],
            Yw = (null == xw ? void 0 : xw.$unset) || [],
            tw = ww => {
              var dw;
              const sw = !!(null == xw ? void 0 : xw.$set) && ww in xw.$set;
              return {
                hasProvided: sw || !!mw && ww in mw,
                provided: sw ? null == xw || null === (dw = xw.$set) || void 0 === dw ? void 0 : dw[ww] : null == mw ? void 0 : mw[ww],
                unset: -1 !== Dw.indexOf(ww) || -1 !== Yw.indexOf(ww)
              }
            },
            Mw = tw(Tw),
            nw = tw(iw),
            Vw = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Mw.hasProvided,
              update: this._updateFacebookClickId(null == Ow ? void 0 : Ow.fbclid, Mw.provided, Mw.hasProvided, Mw.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: nw.hasProvided,
              update: this._updateFacebookBrowserId(nw.provided, nw.hasProvided, nw.unset)
            }];
          for (const {
              channel: Tw,
              hasProvided: iw,
              update: aw
            }
            of Vw) aw && !0 === Hw.properties.$process_person_profile && aw.pending && !iw && !bw && (Hw.$set = yK({
            [Tw.property]: aw.value
          }, Hw.$set));
          const Iw = null == xw ? void 0 : xw.$unset;
          Iw && (Hw.$unset = Iw);
          const Nw = bw ? void 0 : this._calculate_set_once_properties(null == xw ? void 0 : xw.$set_once, ww !== Ld, ww === Bd);
          if (Nw && (Hw.$set_once = Nw), (null == xw ? void 0 : xw._noTruncate) || (Pw = this.config.properties_string_max_length, Hw = function(ww, dw) {
              const xw = new Set;
              return function ww(sw, Kw) {
                if (sw !== Object(sw)) return dw ? dw(sw) : sw;
                if (xw.has(sw)) return;
                let ow;
                if (xw.add(sw), Nx(sw)) ow = [], Gv(sw, (dw => {
                  ow.push(ww(dw))
                }));
                else {
                  const dw = {};
                  Fv(rx(sw) ? gv(sw) : sw, ((sw, Kw) => {
                    xw.has(sw) || (dw[Kw] = ww(sw, Kw))
                  })), ow = dw
                }
                return ow
              }(ww)
            }(Hw, (ww => Jx(ww) ? ww.slice(0, Pw) : ww))), Hw.timestamp = Sw, fx(null == xw ? void 0 : xw.timestamp) || (Hw.properties.$event_time_override_provided = !0, Hw.properties.$event_time_override_system_time = Ww), bw && (Hw.properties = function(ww) {
              let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const xw = {},
                sw = dw => {
                  void 0 !== ww[dw] && (xw[dw] = ww[dw])
                };
              return No.forEach(sw), dw.forEach(sw), xw
            }(Hw.properties, zH)), ww === US || ww === iS) {
            const xw = null == dw ? void 0 : dw[aS],
              sw = null == dw ? void 0 : dw[AS];
            MH({
              id: xw,
              current_iteration: sw
            }), Hw.$set = yK(yK({}, Hw.$set), {}, {
              [oH({
                id: xw,
                current_iteration: sw
              }, ww === iS ? "responded" : "dismissed")]: !0
            })
          } else ww === TS && (Hw.$set = yK(yK({}, Hw.$set), {}, {
            [jS]: (new Date).toISOString()
          }));
          var Pw;
          if (ww === rS) {
            const ww = null == dw ? void 0 : dw[kS];
            ww && (Hw.$set = yK(yK({}, Hw.$set), {}, {
              [`${lS}/${ww}`]: (new Date).toISOString()
            }))
          }
          const yw = yK(yK({}, Hw.properties.$set), Hw.$set);
          if (Ex(yw) || this.setPersonPropertiesForFlags(yw), !Ux(this.config.before_send)) {
            const ww = this._runBeforeSend(Hw);
            if (!ww) return;
            Hw = ww, Hw.uuid = DK(Hw.uuid, CO)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && lH(ww) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Ew = Vw.filter((ww => {
            let {
              channel: dw,
              update: xw
            } = ww;
            var sw, Kw, ow;
            const vw = null !== (sw = null === (Kw = Hw.$set) || void 0 === Kw ? void 0 : Kw[dw.property]) && void 0 !== sw ? sw : yx(null === (ow = Hw.properties) || void 0 === ow ? void 0 : ow.$set) ? Hw.properties.$set[dw.property] : void 0;
            return (null == xw ? void 0 : xw.pending) && vw === xw.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Hw);
          const fw = null !== (sw = null == xw ? void 0 : xw._url) && void 0 !== sw ? sw : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Jw = "recordings" === (null == xw ? void 0 : xw._batchKey) || /\/s\/(?:\?|$)/.test(fw),
            pw = yK(yK(yK({
              method: "POST",
              url: fw,
              data: Hw,
              compression: "best-available",
              preferSyncCompression: null == xw ? void 0 : xw.send_instantly,
              timestampMode: Jw ? "body" : "capture-body",
              batchKey: null == xw ? void 0 : xw._batchKey
            }, Jw && (null === (Kw = Hw.properties) || void 0 === Kw ? void 0 : Kw.$session_id) ? {
              batchGroup: Hw.properties.$session_id + (Hw.properties.$window_id ? `-${Hw.properties.$window_id}` : "")
            } : {}), (null == xw ? void 0 : xw.transport) ? {
              transport: xw.transport
            } : {}), Ew.length ? {
              fireCallbackOnDrop: !0,
              callback: ww => {
                if (ww.statusCode >= 200 && 300 > ww.statusCode)
                  for (const {
                      channel: dw,
                      update: xw
                    }
                    of Ew) this._markMetaIdentifierDelivered(dw, xw.value)
              }
            } : {});
          if (!this.config.request_batching || xw && !(null == xw ? void 0 : xw._batchKey) || (null == xw ? void 0 : xw.send_instantly)) {
            var Uw;
            let ww;
            !pw.transport && !pw.callback && Ex(null !== (Uw = this.config.request_headers) && void 0 !== Uw ? Uw : {}) && this._isPageUnloading && (ww = "sendBeacon"), this._send_retriable_request(pw, ww)
          } else this._requestQueue.enqueue(pw);
          return Hw
        }
        _addCaptureHook(ww) {
          return this.on("eventCaptured", (dw => ww(dw.event, dw)))
        }
        getExtension(ww) {
          var dw;
          return null === (dw = this._browserClientAdapter) || void 0 === dw ? void 0 : dw.getExtension(ww)
        }
        _getBrowserClientAdapter() {
          var ww;
          return null !== (ww = this._browserClientAdapter) && void 0 !== ww ? ww : this._browserClientAdapter = new TH(this)
        }
        _registerExtensionEventProperties(ww) {
          this._extensionEventPropertyProducers.push(ww);
          let dw = !0;
          return () => {
            if (!dw) return;
            dw = !1;
            const xw = this._extensionEventPropertyProducers.indexOf(ww); - 1 !== xw && this._extensionEventPropertyProducers.splice(xw, 1)
          }
        }
        _processCookieIdentityChange() {
          let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var dw, xw, sw;
          return !!(null === (dw = this.persistence) || void 0 === dw ? void 0 : dw.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (sw = this.sessionPersistence) || void 0 === sw || sw.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (xw = this.featureFlags) || void 0 === xw || xw.reset(), ww && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ww, dw, xw, sw, ow) {
          if (xw = xw || new Date, !this.persistence || !this.sessionPersistence) return dw;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const vw = ow ? void 0 : this.persistence.remove_event_timer(ww);
          let Ow = yK({}, dw);
          if (Ow.token = this.config.token, Ow.$config_defaults = this.config.defaults, this._inCookielessMode() && (Ow[Jd] = !0), "$snapshot" === ww) {
            const ww = yK(yK({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Ow.distinct_id = ww.distinct_id, (!Jx(Ow.distinct_id) && !ix(Ow.distinct_id) || px(Ow.distinct_id)) && zv.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Ow
          }
          const Ww = function(ww, dw, xw) {
            let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var ow, vw, Ow, Ww;
            if (!Wx) return {};
            const Sw = ww ? [...XW, ...dw || []] : [],
              [Cw, Hw] = xK(Wx),
              [bw, mw] = function(ww) {
                for (let dw = 0; vK.length > dw; dw++) {
                  const [xw, sw, Kw] = vK[dw], ow = ww.match(xw);
                  if (ow) {
                    const dw = Kw && ww.match(Kw) || ow;
                    return [sw, (null == dw ? void 0 : dw[1]) || ""]
                  }
                }
                return ["", ""]
              }(Wx),
              Dw = function() {
                const ww = "u" > typeof navigator ? navigator : void 0;
                return (null == ww ? void 0 : ww.brave) ? {
                  brave: !0
                } : {}
              }(),
              Yw = {};
            fx(xw) || (Yw.detectGoogleSearchApp = xw);
            const tw = {},
              Mw = null === (ow = navigator) || void 0 === ow || null === (ow = ow.userAgentData) || void 0 === ow ? void 0 : ow.platform,
              nw = null === (vw = navigator) || void 0 === vw ? void 0 : vw.maxTouchPoints,
              Vw = null == gd || null === (Ow = gd.screen) || void 0 === Ow ? void 0 : Ow.width,
              Iw = null == gd || null === (Ww = gd.screen) || void 0 === Ww ? void 0 : Ww.height,
              Nw = null == gd ? void 0 : gd.devicePixelRatio;
            fx(Mw) || (tw.userAgentDataPlatform = Mw), fx(nw) || (tw.maxTouchPoints = nw), fx(Vw) || (tw.screenWidth = Vw), fx(Iw) || (tw.screenHeight = Iw), fx(Nw) || (tw.devicePixelRatio = Nw);
            const Pw = Zv(Lv({
              $os: Cw,
              $os_version: Hw,
              $browser: Ls(Wx, navigator.vendor, Dw, Yw),
              $webview_app: bw,
              $webview_app_version: mw,
              $device: sK(Wx),
              $device_type: KK(Wx, tw),
              $timezone: lW(),
              $timezone_offset: SS()
            }), {
              $current_url: FW(sw ? tK(null == sx ? void 0 : sx.href) : null == sx ? void 0 : sx.href, Sw, LW),
              $host: null == sx ? void 0 : sx.host,
              $pathname: null == sx ? void 0 : sx.pathname,
              $raw_user_agent: Wx.length > 1e3 ? Wx.substring(0, 997) + "..." : Wx,
              $browser_version: wK(Wx, navigator.vendor, Dw, Yw),
              $browser_language: sS(),
              $browser_language_prefix: KS(),
              $screen_height: null == gd ? void 0 : gd.screen.height,
              $screen_width: null == gd ? void 0 : gd.screen.width,
              $viewport_height: null == gd ? void 0 : gd.innerHeight,
              $viewport_width: null == gd ? void 0 : gd.innerWidth,
              $lib: Kw.LIB_NAME,
              $lib_version: Kw.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Kw.SDK_DIST_CHANNEL && (Pw.$sdk_dist_channel = Kw.SDK_DIST_CHANNEL), Pw
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ww,
              windowId: dw
            } = this.sessionManager.checkAndGetSessionAndWindowId(ow, xw.getTime(), !0);
            Ow.$session_id = ww, Ow.$window_id = dw
          }
          this.sessionPropsManager && Zv(Ow, this.sessionPropsManager.getSessionProps());
          try {
            var Sw;
            if (this.sessionRecording) {
              const dw = this.sessionRecording.sdkDebugProperties,
                xw = !this._replayDebugPropertiesPaused && lH(ww);
              for (const ww in dw)(xw || Yx(uH, ww)) && (Ow[ww] = dw[ww])
            }
            Ow.$sdk_debug_retry_queue_size = null === (Sw = this._retryQueue) || void 0 === Sw ? void 0 : Sw.length
          } catch (ww) {
            Ow.$sdk_debug_error_capturing_properties = String(ww)
          }
          let Cw;
          if (this.requestRouter.region === bH && (Ow.$lib_custom_api_host = this.config.api_host), Cw = "$pageview" !== ww || ow ? "$pageleave" !== ww || ow ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(xw) : this.pageViewManager.doPageView(xw, sw), Ow = Zv(Ow, Cw), "$pageview" === ww && xx && (Ow.title = xx.title), !fx(vw)) {
            const ww = xw.getTime() - vw;
            Ow.$duration = parseFloat((ww / 1e3).toFixed(3))
          }
          Wx && this.config.opt_out_useragent_filter && (Ow.$browser_type = this._is_bot() ? "bot" : "browser");
          const Hw = this.persistence.properties(),
            bw = this.sessionPersistence.properties(),
            mw = Ow.$groups,
            Dw = Hw.$groups;
          yx(mw) && !Ex(mw) && (Ow.$groups = yK(yK({}, yx(Dw) ? Dw : {}), mw)), Fv(["$referrer", "$referring_domain"], (ww => {
            ww in Hw && delete bw[ww]
          }));
          const Yw = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Kw of this._extensionEventPropertyProducers.slice()) try {
              Zv(Yw, Kw())
            } catch (ww) {
              zv.error("Failed to produce browser extension event properties", ww)
            }
          Ow = Zv({}, Ww, Hw, bw, yK(yK({}, Yw), Ow)), Ow.$is_identified = this._isIdentified(), Nx(this.config.property_denylist) ? Fv(this.config.property_denylist, (function(ww) {
            delete Ow[ww]
          })) : zv.error(qH + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const tw = this.config.sanitize_properties;
          tw && (zv.error(hH), Ow = tw(Ow, ww));
          const Mw = this._hasPersonProcessing();
          return Ow.$process_person_profile = Mw, Mw && !ow && this._requirePersonProcessing("_calculate_event_properties"), Ow
        }
        _calculate_set_once_properties(ww) {
          let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var sw;
          if (!this.persistence || !this._hasPersonProcessing()) return ww;
          if (this._personProcessingSetOncePropertiesSent && !xw) return ww;
          const Kw = this.persistence.get_initial_props(),
            ow = null === (sw = this.sessionPropsManager) || void 0 === sw ? void 0 : sw.getSetOnceProps();
          let vw = Zv({}, Kw, ow || {}, ww || {});
          const Ow = this.config.sanitize_properties;
          return Ow && (zv.error(hH), vw = Ow(vw, "$set_once")), dw && (this._personProcessingSetOncePropertiesSent = !0), Ex(vw) ? void 0 : vw
        }
        register(ww, dw) {
          var xw;
          null === (xw = this.persistence) || void 0 === xw || xw.register(ww, dw)
        }
        register_once(ww, dw, xw) {
          var sw;
          null === (sw = this.persistence) || void 0 === sw || sw.register_once(ww, dw, xw)
        }
        register_for_session(ww) {
          var dw, xw;
          null === (dw = this.persistence) || void 0 === dw || dw.syncCookieProperties(), this._processCookieIdentityChange(), null === (xw = this.sessionPersistence) || void 0 === xw || xw.register(ww), Object.keys(ww).forEach((ww => this._sessionRegisteredPropKeys.add(ww))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ww) {
          var dw;
          null === (dw = this.persistence) || void 0 === dw || dw.unregister(ww)
        }
        unregister_for_session(ww) {
          var dw;
          null === (dw = this.sessionPersistence) || void 0 === dw || dw.unregister(ww), this._sessionRegisteredPropKeys.delete(ww), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ww, dw) {
          this.register({
            [ww]: dw
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ww => {
            var dw;
            null === (dw = this.sessionPersistence) || void 0 === dw || dw.unregister(ww)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ww;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ww = this.sessionPersistence) || void 0 === ww ? void 0 : ww._disabled) || !iO._is_supported()) return void iO._remove(this._sessionRegisteredPropertiesStorageKey);
          const dw = [];
          this._sessionRegisteredPropKeys.forEach((ww => dw.push(ww))), dw.length > 0 ? iO._set(this._sessionRegisteredPropertiesStorageKey, dw) : iO._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ww, dw) {
          var xw;
          return null === (xw = this.featureFlags) || void 0 === xw ? void 0 : xw.getFeatureFlag(ww, dw)
        }
        getFeatureFlagPayload(ww) {
          var dw;
          return null === (dw = this.featureFlags) || void 0 === dw ? void 0 : dw.getFeatureFlagPayload(ww)
        }
        getFeatureFlagResult(ww, dw) {
          var xw;
          return null === (xw = this.featureFlags) || void 0 === xw ? void 0 : xw.getFeatureFlagResult(ww, dw)
        }
        getAllFeatureFlags() {
          var ww, dw;
          return null !== (ww = null === (dw = this.featureFlags) || void 0 === dw ? void 0 : dw.getAllFeatureFlags()) && void 0 !== ww ? ww : []
        }
        isFeatureEnabled(ww, dw) {
          var xw, sw;
          return null !== (xw = null === (sw = this.featureFlags) || void 0 === sw ? void 0 : sw.isFeatureEnabled(ww, dw)) && void 0 !== xw ? xw : null == dw ? void 0 : dw.defaultValue
        }
        reloadFeatureFlags() {
          var ww;
          null === (ww = this.featureFlags) || void 0 === ww || ww.reloadFeatureFlags()
        }
        updateFlags(ww, dw, xw) {
          var sw;
          null === (sw = this.featureFlags) || void 0 === sw || sw.updateFlags(ww, dw, xw)
        }
        updateEarlyAccessFeatureEnrollment(ww, dw, xw) {
          var sw;
          null === (sw = this.featureFlags) || void 0 === sw || sw.updateEarlyAccessFeatureEnrollment(ww, dw, xw)
        }
        getEarlyAccessFeatures(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xw = arguments.length > 2 ? arguments[2] : void 0;
          var sw;
          return null === (sw = this.featureFlags) || void 0 === sw ? void 0 : sw.getEarlyAccessFeatures(ww, dw, xw)
        }
        on(ww, dw) {
          return this._internalEventEmitter.on(ww, dw)
        }
        onFeatureFlags(ww) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ww) : (ww([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ww) {
          return this.surveys ? this.surveys.onSurveysLoaded(ww) : (ww([], {
            isLoaded: !1,
            error: jH
          }), () => {})
        }
        onSessionId(ww) {
          var dw, xw;
          return null !== (dw = null === (xw = this.sessionManager) || void 0 === xw ? void 0 : xw.onSessionId(ww)) && void 0 !== dw ? dw : () => {}
        }
        getSurveys(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ww, dw) : ww([], {
            isLoaded: !1,
            error: jH
          })
        }
        getActiveMatchingSurveys(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ww, dw) : ww([], {
            isLoaded: !1,
            error: jH
          })
        }
        onActiveMatchingSurveysChanged(ww) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ww) : (ww([], {
            isLoaded: !1,
            error: jH
          }), () => {})
        }
        renderSurvey(ww, dw) {
          var xw;
          null === (xw = this.surveys) || void 0 === xw || xw.renderSurvey(ww, dw)
        }
        displaySurvey(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VH;
          var xw;
          null === (xw = this.surveys) || void 0 === xw || xw.displaySurvey(ww, dw)
        }
        cancelPendingSurvey(ww) {
          var dw;
          null === (dw = this.surveys) || void 0 === dw || dw.cancelPendingSurvey(ww)
        }
        canRenderSurvey(ww) {
          var dw, xw;
          return null !== (dw = null === (xw = this.surveys) || void 0 === xw ? void 0 : xw.canRenderSurvey(ww)) && void 0 !== dw ? dw : {
            visible: !1,
            disabledReason: jH
          }
        }
        canRenderSurveyAsync(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var xw, sw;
          return null !== (xw = null === (sw = this.surveys) || void 0 === sw ? void 0 : sw.canRenderSurveyAsync(ww, dw)) && void 0 !== xw ? xw : Promise.resolve({
            visible: !1,
            disabledReason: jH
          })
        }
        _validateIdentifyId(ww) {
          return !ww || px(ww) ? (zv.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ww ? (zv.critical(`The string "${ww}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ww.toLowerCase()) && !["undefined", "null"].includes(ww.toLowerCase()) || (zv.critical(`The string "${ww}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ww, dw, xw) {
          if (!this.__loaded || !this.persistence) return zv.uninitializedWarning("posthog.identify");
          if (ix(ww) && (ww = ww.toString(), zv.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ww)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const sw = this.get_distinct_id(),
            Kw = this.persistence.syncCookieProperties() && this.get_distinct_id() !== sw,
            ow = this._processCookieIdentityChange(!1),
            vw = this.persistence._beginCookieSyncSuppression();
          let Ow = !1;
          try {
            const sw = this.get_distinct_id();
            this.register({
              $user_id: ww
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: sw
            }, ""), ww !== sw && ww !== this.get_property("__alias") && (this.unregister(Jw), this.register({
              distinct_id: ww
            }));
            const vw = (this.persistence.get_property("$user_state") || "anonymous") === zd,
              Sw = ww !== sw,
              Cw = !Sw && vw;
            if (Sw && vw) {
              var Ww;
              const Kw = this.config.reuseAnonymousId ? {
                distinct_id: ww
              } : {
                distinct_id: ww,
                $anon_distinct_id: sw
              };
              this.persistence.set_property(nd, ed), this.setPersonPropertiesForFlags({
                $set: dw || {},
                $set_once: xw || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Kw, {
                $set: dw || {},
                $set_once: xw || {}
              }) && (this._cachedPersonProperties = HH(ww, dw, xw)), null === (Ww = this.featureFlags) || void 0 === Ww || Ww.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : sw)
            } else if (Cw) {
              this.persistence.set_property(nd, ed);
              const sw = dw || {},
                Kw = xw || {};
              this.setPersonPropertiesForFlags({
                $set: sw,
                $set_once: Kw
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: sw,
                $set_once: Kw
              }) && (this._cachedPersonProperties = HH(ww, dw, xw))
            } else(dw || xw) && this.setPersonProperties(dw, xw);
            Sw || Kw || ow ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(tw)) : Cw && (dw || xw) && this.reloadFeatureFlags(), Ow = !0
          } finally {
            vw && this.persistence._endCookieSyncSuppression(Ow)
          }
        }
        setPersonProperties(ww, dw) {
          if (!ww && !dw) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const xw = HH(this.get_distinct_id(), ww, dw);
          this._cachedPersonProperties !== xw ? (this.setPersonPropertiesForFlags({
            $set: ww || {},
            $set_once: dw || {}
          }, !0), this.capture("$set", {
            $set: ww || {},
            $set_once: dw || {}
          }) && (this._cachedPersonProperties = xw)) : zv.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ww) {
          var dw;
          const xw = (Nx(ww) ? ww : [ww]).filter((ww => Jx(ww) && ww.length > 0));
          0 !== xw.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (dw = this.featureFlags) || void 0 === dw || dw.unsetPersonPropertiesForFlags(xw, !0), this.capture("$set", {
            $unset: xw
          }), this._cachedPersonProperties = null)
        }
        group(ww, dw, xw) {
          var sw;
          if (!ww || !dw) return void zv.error("posthog.group requires a group type and group key");
          null === (sw = this.persistence) || void 0 === sw || sw.syncCookieProperties(), this._processCookieIdentityChange();
          const Kw = this.getGroups(),
            ow = Kw[ww] !== dw;
          if (ow && this.resetGroupPropertiesForFlags(ww), this.register({
              $groups: yK(yK({}, Kw), {}, {
                [ww]: dw
              })
            }), (ow || xw) && this._hasPersonProcessing()) {
            const sw = {
              $group_type: ww,
              $group_key: dw
            };
            xw && (sw.$group_set = xw), this.capture(Ld, sw)
          }
          xw && this.setGroupPropertiesForFlags({
            [ww]: xw
          }), ow && !xw && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ww) {
          let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var xw;
          null === (xw = this.featureFlags) || void 0 === xw || xw.setPersonPropertiesForFlags(ww, dw)
        }
        resetPersonPropertiesForFlags() {
          let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var dw;
          null === (dw = this.featureFlags) || void 0 === dw || dw.resetPersonPropertiesForFlags(ww)
        }
        setGroupPropertiesForFlags(ww) {
          let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var xw;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (xw = this.featureFlags) || void 0 === xw || xw.setGroupPropertiesForFlags(ww, dw))
        }
        resetGroupPropertiesForFlags(ww) {
          var dw;
          null === (dw = this.featureFlags) || void 0 === dw || dw.resetGroupPropertiesForFlags(ww)
        }
        reset(ww) {
          const dw = Ax(ww) ? ww : null == ww ? void 0 : ww.resetDeviceID,
            xw = Ax(ww) || null == ww ? void 0 : ww.bootstrap;
          this._reset(dw, !1, xw)
        }
        _reset(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xw = arguments.length > 2 ? arguments[2] : void 0;
          var sw, Kw, ow, vw, Ow, Ww;
          if (zv.info("reset"), !this.__loaded) return zv.uninitializedWarning("posthog.reset");
          const Sw = null == xw ? void 0 : xw.sessionID;
          this.config.bootstrap = xw || (null === (sw = this._originalUserConfig) || void 0 === sw ? void 0 : sw.bootstrap) || {}, null === (Kw = this.featureFlags) || void 0 === Kw || null === (ow = Kw.updateConfig) || void 0 === ow || ow.call(Kw, this.config, this._shouldDisableFlags());
          const Cw = this.get_property(Ew),
            Hw = this.get_property(fw),
            bw = this.get_property(ew);
          null === (vw = this.sessionRecording) || void 0 === vw || vw.flushBeforeIdentityReset();
          const mw = this.is_capturing();
          dw || this.consent.reset(), dw || !mw || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Dw = null === (Ow = this.persistence) || void 0 === Ow || null === (Ww = Ow._beginCookieSyncSuppression) || void 0 === Ww ? void 0 : Ww.call(Ow),
            Yw = this._isConsentTransition;
          this._isConsentTransition = Yw || dw;
          let tw = !1;
          try {
            var Mw, nw, Vw, Iw, Nw, Pw, yw, Jw, pw, Tw, Uw, iw, aw;
            if (null === (Mw = this.persistence) || void 0 === Mw || Mw.clear(), null === (nw = this.sessionPersistence) || void 0 === nw || nw.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), fx(bw) || null === (Tw = this.persistence) || void 0 === Tw || Tw.register({
                $session_recording_remote_config: bw
              }), null === (Vw = this.surveys) || void 0 === Vw || Vw.reset(), null === (Iw = this.featureFlags) || void 0 === Iw || Iw.reset(), null === (Nw = this.conversations) || void 0 === Nw || Nw.reset(), null === (Pw = this.logs) || void 0 === Pw || Pw.reset(), null === (yw = this.metrics) || void 0 === yw || yw.reset(), null === (Jw = this.persistence) || void 0 === Jw || Jw.set_property("$user_state", "anonymous"), null === (pw = this.sessionManager) || void 0 === pw || pw.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: fd,
              $device_id: null
            }, "");
            else {
              const dw = this.config.get_device_id(CO());
              this.register_once({
                distinct_id: dw,
                $device_id: ww ? dw : Cw
              }, ""), ww || fx(Hw) || this.register({
                [fw]: Hw
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), xw && (xw.distinctID && !this._inCookielessMode() && (null === (aw = this.persistence) || void 0 === aw || aw.set_property("$user_state", xw.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: xw.distinctID
              })), null === (Uw = this.featureFlags) || void 0 === Uw || Uw.initialize(), !Ux(Sw) && !(null === (iw = this.sessionManager) || void 0 === iw ? void 0 : iw.setBootstrapSessionId(Sw, !0)))) {
              const ww = yK({}, xw);
              delete ww.sessionID, this.config.bootstrap = ww
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, tw = !0
          } finally {
            var Aw, jw;
            this._isConsentTransition = Yw, Dw && (null === (Aw = this.persistence) || void 0 === Aw || null === (jw = Aw._endCookieSyncSuppression) || void 0 === jw || jw.call(Aw, tw))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ww) {
          var dw = this;
          return Gx((function*() {
            if (!dw.__loaded) return void zv.uninitializedWarning("posthog.shutdown");
            dw._isShutdown = !0, clearTimeout(dw._extensionInitTimeout), dw._extensionInitTimeout = void 0;
            const ww = dw._featureFlagsReloadingUnsubscribe;
            dw._featureFlagsReloadingUnsubscribe = void 0;
            for (const xw of [() => {
                var ww;
                return null === (ww = dw.sessionRecording) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = dw.logs) || void 0 === ww ? void 0 : ww.flushLogs("sendBeacon")
              }, () => {
                var ww;
                return null === (ww = dw.metrics) || void 0 === ww ? void 0 : ww.flush("sendBeacon")
              }, () => {
                var ww;
                return null === (ww = dw.metrics) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = dw.logs) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = dw.surveys) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = dw.autocapture) || void 0 === ww ? void 0 : ww.dispose()
              }, () => null == ww ? void 0 : ww(), () => {
                var ww;
                return null === (ww = dw._requestQueue) || void 0 === ww ? void 0 : ww.unload()
              }, () => {
                var ww;
                return null === (ww = dw._retryQueue) || void 0 === ww ? void 0 : ww.unload()
              }, () => {
                var ww;
                return null === (ww = dw.featureFlags) || void 0 === ww ? void 0 : ww.destroy()
              }, () => {
                var ww;
                return null === (ww = dw.persistence) || void 0 === ww ? void 0 : ww.destroy()
              }, () => {
                var ww;
                return null === (ww = dw.sessionPersistence) || void 0 === ww ? void 0 : ww.destroy()
              }]) try {
              const ww = xw();
              ww && Px(ww.then) && ww.then(void 0, (ww => {
                zv.error("Error during shutdown", ww)
              }))
            } catch (ww) {
              zv.error("Error during shutdown", ww)
            }
          }))()
        }
        setIdentity(ww, dw) {
          var xw;
          delete this.config.identity_claims, this.config.identity_distinct_id = ww, this.config.identity_hash = dw, this.alias(ww), null === (xw = this.conversations) || void 0 === xw || xw._onIdentityChanged()
        }
        clearIdentity() {
          var ww;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ww = this.conversations) || void 0 === ww || ww._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var ww, dw;
          return null !== (ww = null === (dw = this.sessionManager) || void 0 === dw ? void 0 : dw.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ww ? ww : ""
        }
        get_session_replay_url(ww) {
          if (!this.sessionManager) return "";
          const {
            sessionId: dw,
            sessionStartTimestamp: xw
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let sw = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${dw}`);
          if ((null == ww ? void 0 : ww.withTimestamp) && xw) {
            var Kw;
            const dw = null !== (Kw = ww.timestampLookBack) && void 0 !== Kw ? Kw : 10;
            if (!xw) return sw;
            sw += `?t=${Math.max(Math.floor(((new Date).getTime()-xw)/1e3)-dw,0)}`
          }
          return sw
        }
        alias(ww, dw) {
          return ww === this.get_property("$people_distinct_id") ? (zv.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (fx(dw) && (dw = this.get_distinct_id()), ww !== dw ? (this._register_single(Jw, ww), this.capture("$create_alias", {
            alias: ww,
            distinct_id: dw
          })) : (zv.warn("alias matches current distinct_id - skipping api call."), this.identify(ww), -1)) : void 0
        }
        set_config(ww) {
          const dw = yK({}, this.config);
          if (yx(ww)) {
            var xw, sw, Kw, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw;
            Zv(this.config, XH(ww));
            const Nw = this._is_persistence_disabled();
            if (this.persistence) {
              const ww = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Mw, nw;
              if (ww && this.sessionPersistence !== this.persistence && (null === (Mw = this.sessionPersistence) || void 0 === Mw || Mw.remove(), null === (nw = this.sessionPersistence) || void 0 === nw || nw.destroy()), this.persistence.update_config(this.config, dw, Nw), ww) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new NS(yK(yK({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Nw, !1);
              else {
                var Vw;
                null === (Vw = this.sessionPersistence) || void 0 === Vw || Vw.update_config(yK(yK({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), yK(yK({}, dw), {}, {
                  persistence: "sessionStorage"
                }), Nw)
              }
            }
            const Pw = this._checkLocalStorageForDebug(this.config.debug);
            var Iw;
            Ax(Pw) && (this.config.debug = Pw), Ax(this.config.debug) && (this.config.debug ? (ow.DEBUG = !0, cO._is_supported() && cO._set("ph_debug", !0), zv.info("set_config", {
              config: ww,
              oldConfig: dw,
              newConfig: yK({}, this.config)
            })) : (ow.DEBUG = !1, cO._is_supported() && cO._remove("ph_debug"))), null === (xw = this.featureFlags) || void 0 === xw || null === (sw = xw.updateConfig) || void 0 === sw || sw.call(xw, this.config, this._shouldDisableFlags()), null === (Kw = this.exceptionObserver) || void 0 === Kw || Kw.onConfigChange(), null === (vw = this.exceptions) || void 0 === vw || vw.onConfigChange(), null === (Ow = this.metrics) || void 0 === Ow || Ow.onConfigChange(), null === (Ww = this.webMCP) || void 0 === Ww || Ww.startIfEnabled(), null === (Sw = this.sessionRecording) || void 0 === Sw || Sw.startIfEnabledOrStop(), null === (Cw = this.tracingHeaders) || void 0 === Cw || Cw.startIfEnabledOrStop(), null === (Hw = this.autocapture) || void 0 === Hw || Hw.startIfEnabled(), null === (bw = this.heatmaps) || void 0 === bw || bw.startIfEnabled(), ("capture_pageview" in ww || "disable_capture_url_hashes" in ww) && (null === (Iw = this.historyAutocapture) || void 0 === Iw || Iw.startIfEnabledOrStop()), null === (mw = this.exceptionObserver) || void 0 === mw || mw.startIfEnabledOrStop(), null === (Dw = this.deadClicksAutocapture) || void 0 === Dw || Dw.startIfEnabledOrStop(), null === (Yw = this.surveys) || void 0 === Yw || Yw.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (tw = this.externalIntegrations) || void 0 === tw || tw.startIfEnabledOrStop(), !dw.segment && this.config.segment && this.persistence && UW(this, aH, !1)
          }
        }
        _overrideSDKInfo(ww, dw) {
          ow.LIB_NAME = ww, ow.LIB_VERSION = dw
        }
        startSessionRecording(ww) {
          const dw = !0 === ww,
            xw = {
              sampling: dw || !!(null == ww ? void 0 : ww.sampling),
              linked_flag: dw || !!(null == ww ? void 0 : ww.linked_flag),
              url_trigger: dw || !!(null == ww ? void 0 : ww.url_trigger),
              event_trigger: dw || !!(null == ww ? void 0 : ww.event_trigger)
            };
          var sw, Kw, ow, vw, Ow;
          Object.values(xw).some(Boolean) && (null === (sw = this.sessionManager) || void 0 === sw || sw.checkAndGetSessionAndWindowId(), xw.sampling && (null === (Kw = this.sessionRecording) || void 0 === Kw || Kw.overrideSampling()), xw.linked_flag && (null === (ow = this.sessionRecording) || void 0 === ow || ow.overrideLinkedFlag()), xw.url_trigger && (null === (vw = this.sessionRecording) || void 0 === vw || vw.overrideTrigger("url")), xw.event_trigger && (null === (Ow = this.sessionRecording) || void 0 === Ow || Ow.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var ww;
          return !!(null === (ww = this.sessionRecording) || void 0 === ww ? void 0 : ww.started)
        }
        captureException(ww, dw) {
          try {
            if (!this.exceptions) return;
            const xw = this.exceptions.buildProperties(ww, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(yK(yK({}, xw), dw))
          } catch (ww) {
            return
          }
        }
        addExceptionStep(ww, dw) {
          var xw;
          null === (xw = this.exceptions) || void 0 === xw || xw.addExceptionStep(ww, dw)
        }
        captureLog(ww) {
          var dw;
          null === (dw = this.logs) || void 0 === dw || dw.captureLog(ww)
        }
        get logger() {
          var dw, xw;
          return null !== (dw = null === (xw = this.logs) || void 0 === xw ? void 0 : xw.logger) && void 0 !== dw ? dw : ww._noopLogger
        }
        startExceptionAutocapture(ww) {
          this.set_config({
            capture_exceptions: null == ww || ww
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(ww) {
          var dw, xw;
          return null !== (dw = null === (xw = this.toolbar) || void 0 === xw ? void 0 : xw.loadToolbar(ww)) && void 0 !== dw && dw
        }
        get_property(ww) {
          var dw;
          return null === (dw = this.persistence) || void 0 === dw ? void 0 : dw.props[ww]
        }
        getSessionProperty(ww) {
          var dw;
          return null === (dw = this.sessionPersistence) || void 0 === dw ? void 0 : dw.props[ww]
        }
        toString() {
          var ww;
          let dw = null !== (ww = this.config.name) && void 0 !== ww ? ww : eH;
          return dw !== eH && (dw = "posthog." + dw), dw
        }
        _isIdentified() {
          var ww, dw;
          return "identified" === (null === (ww = this.persistence) || void 0 === ww ? void 0 : ww.get_property("$user_state")) || "identified" === (null === (dw = this.sessionPersistence) || void 0 === dw ? void 0 : dw.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ww, dw;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Ex(this.getGroups()) && !(null === (ww = this.persistence) || void 0 === ww || null === (ww = ww.props) || void 0 === ww ? void 0 : ww.__alias) && !(null === (dw = this.persistence) || void 0 === dw || null === (dw = dw.props) || void 0 === dw ? void 0 : dw.$epp))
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
        _requirePersonProcessing(ww) {
          return "never" === this.config.person_profiles ? (zv.error(ww + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Ed, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ww = this.consent.isOptedOut();
          return this.config.disable_persistence || ww && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ww, dw;
          const xw = this._is_persistence_disabled();
          var sw, Kw, ow;
          return this.is_capturing() || null === (sw = this.logs) || void 0 === sw || sw._onOptOut(), (null === (ww = this.persistence) || void 0 === ww ? void 0 : ww._disabled) !== xw && (null === (Kw = this.persistence) || void 0 === Kw || Kw.set_disabled(xw)), (null === (dw = this.sessionPersistence) || void 0 === dw ? void 0 : dw._disabled) !== xw && (null === (ow = this.sessionPersistence) || void 0 === ow || ow.set_disabled(xw)), this._persistSessionRegisteredPropKeys(), xw
        }
        opt_in_capturing(dw) {
          var xw;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var sw, Kw, ow, vw, Ow, Ww;
              null === (sw = this.sessionRecording) || void 0 === sw || sw.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Kw = this.sessionManager) || void 0 === Kw || Kw.destroy(), null === (ow = this.pageViewManager) || void 0 === ow || ow.destroy(), this.sessionManager = new xH(this), this.pageViewManager = new jW(this), this.persistence && (this.sessionPropsManager = new LC(this, this.sessionManager, this.persistence));
              const dw = null !== (vw = null === (Ow = this.config.__extensionClasses) || void 0 === Ow ? void 0 : Ow.sessionRecording) && void 0 !== vw ? vw : null === (Ww = ww.__defaultExtensionClasses) || void 0 === Ww ? void 0 : Ww.sessionRecording;
              var Sw, Cw;
              dw && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new dw(this)), this._lastRemoteConfig && (null === (Sw = this.sessionRecording) || void 0 === Sw || null === (Cw = Sw.onRemoteConfig) || void 0 === Cw || Cw.call(Sw, this._lastRemoteConfig)))
            }
            var Hw, bw;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (xw = this.sessionRecording) || void 0 === xw || xw.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Hw = this.surveys) || void 0 === Hw || Hw.loadIfEnabled()), (fx(null == dw ? void 0 : dw.captureEventName) || (null == dw ? void 0 : dw.captureEventName)) && this.capture(null !== (bw = null == dw ? void 0 : dw.captureEventName) && void 0 !== bw ? bw : "$opt_in", null == dw ? void 0 : dw.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else zv.warn(AH)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : zv.warn(AH)
        }
        _enterCookielessMode() {
          var ww, dw;
          const xw = this.sessionRecording;
          null == xw || xw.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: fd,
            $device_id: null
          }), this._removeExtension(xw), this.sessionRecording = void 0, null === (ww = this.sessionManager) || void 0 === ww || ww.destroy(), null === (dw = this.pageViewManager) || void 0 === dw || dw.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const ww = this.consent.consent;
          return 1 === ww ? "granted" : 0 === ww ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return dx ? sH(dx, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          xx && ("visible" === xx.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Zd, {
            title: xx.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (xx.removeEventListener(Nw, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), xO(xx, Nw, this._visibilityStateListener)))
        }
        debug(ww) {
          !1 === ww ? (null == gd || gd.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == gd || gd.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ww = this._originalUserConfig || {};
          return "advanced_disable_flags" in ww ? !!ww.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (zv.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ww, dw, xw, sw, Kw) {
            const ow = dw in ww && !Ux(ww[dw]),
              vw = xw in ww && !Ux(ww[xw]);
            return ow ? ww[dw] : !!vw && (Kw && Kw.warn(`Config field '${xw}' is deprecated. Please use '${dw}' instead. The old field will be removed in a future major version.`), ww[xw])
          }(ww, "advanced_disable_flags", "advanced_disable_decide", 0, zv)
        }
        _runBeforeSend(ww) {
          var dw;
          if (Ux(this.config.before_send)) return ww;
          const xw = Object.keys(null !== (dw = ww.properties) && void 0 !== dw ? dw : {}).filter(hx),
            sw = Nx(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Kw = ww;
          for (const ow of sw) try {
            if (Kw = ow(Kw), Ux(Kw)) {
              const dw = `Event '${ww.event}' was rejected in beforeSend function`;
              return jx(ww.event) ? zv.warn(`${dw}. This can cause unexpected behavior.`) : zv.info(dw), null
            }
            Kw.properties && !Ex(Kw.properties) || zv.warn(`Event '${ww.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (dw) {
            return zv.error(`Error in beforeSend function for event '${ww.event}':`, dw), null
          }
          for (const ow of xw)
            if (Kw.properties && Ux(Kw.properties[ow])) return zv.warn(`Event '${ww.event}' had its '${ow}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Kw
        }
        getPageViewId() {
          var ww;
          return null === (ww = this.pageViewManager._currentPageview) || void 0 === ww ? void 0 : ww.pageViewId
        }
        captureTraceFeedback(ww, dw) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ww),
            $ai_feedback_text: dw
          })
        }
        captureTraceMetric(ww, dw, xw) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ww),
            $ai_metric_name: dw,
            $ai_metric_value: String(xw)
          })
        }
        _checkLocalStorageForDebug(ww) {
          const dw = Ax(ww) && !ww,
            xw = cO._is_supported() && "true" === cO._get("ph_debug");
          return !dw && (!!xw || ww)
        }
      };
    LH.__defaultExtensionClasses = {}, LH._noopLogger = (() => {
        const ww = () => {};
        return {
          trace: ww,
          debug: ww,
          info: ww,
          warn: ww,
          error: ww,
          fatal: ww
        }
      })(),
      function(ww, dw) {
        for (let xw = 0; dw.length > xw; xw++) ww.prototype[dw[xw]] = Bv(ww.prototype[dw[xw]])
      }(LH, ["identify"]);
    var gH = class {
      constructor(ww) {
        this.disabled = !1 === ww;
        const dw = yx(ww) ? ww : {};
        this.thresholdPx = dw.threshold_px || 30, this.timeoutMs = dw.timeout_ms || 1e3, this.clickCount = dw.click_count || 3, this.clicks = []
      }
      isRageClick(ww, dw, xw) {
        if (this.disabled) return !1;
        const sw = this.clicks[this.clicks.length - 1];
        if (sw && Math.abs(ww - sw.x) + Math.abs(dw - sw.y) < this.thresholdPx && this.timeoutMs > xw - sw.timestamp) {
          if (this.clicks.push({
              x: ww,
              y: dw,
              timestamp: xw
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ww,
          y: dw,
          timestamp: xw
        }];
        return !1
      }
    };
    const wb = "$copy_autocapture",
      db = ev("[AutoCapture]");

    function xb(ww, dw) {
      return dw.length > ww ? dw.slice(0, ww) + "..." : dw
    }

    function sb(ww) {
      if (ww.previousElementSibling) return ww.previousElementSibling;
      let dw = ww;
      do {
        dw = dw.previousSibling
      } while (dw && !hO(dw));
      return dw
    }
    var Kb = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ww) {
          var dw;
          if (!HW(ww)) return !0;
          const xw = null !== (dw = this._refreshConfig().css_selector_ignorelist) && void 0 !== dw ? dw : BO,
            sw = new Set;
          let Kw = ww;
          for (; Kw;) {
            if (sw.size >= 1e3 || sw.has(Kw)) return !0;
            sw.add(Kw);
            const ww = Kw,
              dw = QO(ww);
            if (Yx(dw, "ph-no-capture") || Yx(dw, "ph-sensitive") || bW(ww) || xw.some((dw => FO(ww, dw)))) return !0;
            const ow = Kw.parentNode;
            Kw = rO(ow) ? ow.host : ow && hO(ow) ? ow : null
          }
          return !1
        }
        _trackPointer(ww) {
          if (!this.isEnabled || "pointercancel" === ww.type) return void this._clearPointer();
          if ("pointerdown" === ww.type) {
            this._clearPointer();
            const xw = eO(ww);
            var dw;
            return void(ww.isPrimary && 0 === ww.button && !ww.ctrlKey && xw && hO(xw) && (this._pointerDown = {
              target: xw,
              excluded: this._isExcludedPointerTarget(xw),
              id: ww.pointerId,
              x: ww.clientX,
              y: ww.clientY,
              released: !1,
              distinctId: null === (dw = this._client) || void 0 === dw ? void 0 : dw.distinctId
            }))
          }
          const xw = this._pointerDown;
          xw && (ww.pointerId !== xw.id || Math.abs(ww.clientX - xw.x) > 5 || Math.abs(ww.clientY - xw.y) > 5 ? this._clearPointer() : "pointerup" === ww.type && (xw.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ww) {
          var dw;
          const xw = this._pointerDown;
          this._clearPointer();
          const sw = eO(ww);
          if ((null == xw ? void 0 : xw.released) && xw.target.isConnected && xw.distinctId === (null === (dw = this._client) || void 0 === dw ? void 0 : dw.distinctId) && ww.pointerId === xw.id && (ww.detail > 0 || "touch" === ww.pointerType || "pen" === ww.pointerType) && 0 === ww.button && 5 >= Math.abs(ww.clientX - xw.x) && 5 >= Math.abs(ww.clientY - xw.y) && sw && (qO(sw, "html") || qO(sw, "body"))) {
            var Kw;
            if (xw.excluded) return null;
            const ww = null !== (Kw = this._refreshConfig().css_selector_ignorelist) && void 0 !== Kw ? Kw : BO;
            return [sw, null == xx ? void 0 : xx.documentElement, null == xx ? void 0 : xx.body].some((dw => {
              if (!dw) return !1;
              const xw = QO(dw);
              return Yx(xw, "ph-no-capture") || Yx(xw, "ph-sensitive") || !HW(dw) || bW(dw) || ww.some((ww => FO(dw, ww)))
            })) ? null : xw.target
          }
        }
        constructor(ww) {
          this._configSource = ww, this.name = yH, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new gH(this._config.rageclick), this._elementSelectors = null
        }
        setup(ww) {
          this._compileUrlPatterns(), this._client = ww;
          const dw = ww.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? dw.dispose() : (this._remoteConfigSubscription = dw, this.startIfEnabled())
        }
        dispose() {
          var ww;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ww = this._remoteConfigSubscription) || void 0 === ww || ww.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ww, dw;
          return this._refreshConfig(), this._config.url_allowlist = null === (ww = this._config.url_allowlist) || void 0 === ww ? void 0 : ww.map((ww => new RegExp(ww))), this._config.url_ignorelist = null === (dw = this._config.url_ignorelist) || void 0 === dw ? void 0 : dw.map((ww => new RegExp(ww))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void db.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!gd || !xx) return;
          const ww = this._domEventHandler = ww => {
            ww = ww || (null == gd ? void 0 : gd.event);
            try {
              if ("blur" === ww.type) return void this._clearPointer();
              if (0 === ww.type.indexOf("pointer")) return void this._trackPointer(ww);
              const dw = "click" === ww.type ? this._recoverClickTarget(ww) : void 0;
              if (Tx(dw)) return;
              this._captureEvent(ww, "$autocapture", dw)
            } catch (ww) {
              db.error("Failed to capture event", ww)
            }
          };
          if (xO(gd, "blur", ww), xO(xx, "submit", ww, {
              capture: !0
            }), xO(xx, "change", ww, {
              capture: !0
            }), xO(xx, "click", ww, {
              capture: !0
            }), Fv(["pointerdown", "pointermove", "pointerup", "pointercancel"], (dw => {
              xO(xx, dw, ww, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ww = this._copiedTextHandler = ww => {
              ww = ww || (null == gd ? void 0 : gd.event);
              try {
                this._captureEvent(ww, wb)
              } catch (ww) {
                db.error("Failed to capture clipboard event", ww)
              }
            };
            xO(xx, "copy", ww, {
              capture: !0
            }), xO(xx, "cut", ww, {
              capture: !0
            }), xO(xx, "paste", ww, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == gd || gd.removeEventListener("blur", this._domEventHandler), Fv(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ww => {
            null == xx || xx.removeEventListener(ww, this._domEventHandler, !0)
          })), null == xx || xx.removeEventListener("submit", this._domEventHandler, !0), null == xx || xx.removeEventListener("change", this._domEventHandler, !0), null == xx || xx.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == xx || xx.removeEventListener("copy", this._copiedTextHandler, !0), null == xx || xx.removeEventListener("cut", this._copiedTextHandler, !0), null == xx || xx.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ww) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ww.ok) return void this.startIfEnabled();
          const dw = ww.config;
          dw.elementsChainAsString && (this._elementsChainAsString = dw.elementsChainAsString);
          const xw = dw.autocapture_opt_out;
          var sw;
          Ax(xw) && (null === (sw = this._client) || void 0 === sw || sw.kv.set("$autocapture_disabled_server_side", xw), this._isDisabledServerSide = xw), this.startIfEnabled()
        }
        setElementSelectors(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ww.size ? this._elementSelectorsByOwner.set(dw, new Set(ww)) : this._elementSelectorsByOwner.delete(dw);
          const xw = new Set;
          this._elementSelectorsByOwner.forEach((ww => {
            ww.forEach((ww => xw.add(ww)))
          })), this._elementSelectors = xw
        }
        getElementSelectors(ww, dw) {
          var xw;
          const sw = [];
          return null === (xw = this._elementSelectors) || void 0 === xw || xw.forEach((xw => {
            const Kw = null == xx ? void 0 : xx.querySelectorAll(xw);
            null == Kw || Kw.forEach((Kw => {
              ww !== Kw && dw !== Kw || Yx(sw, xw) || sw.push(xw)
            }))
          })), sw
        }
        get isEnabled() {
          var ww, dw;
          if (this._disposed) return !1;
          const xw = null === (ww = this._client) || void 0 === ww ? void 0 : ww.kv.get(jw),
            sw = this._isDisabledServerSide,
            Kw = this._refreshConfig();
          if (!Kw.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const ow = Kw.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Tx(sw) && !Ax(xw) && !ow) return !1;
          const vw = null !== (dw = this._isDisabledServerSide) && void 0 !== dw ? dw : !!xw;
          return !!Kw.enabled && !vw
        }
        _captureEvent(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            xw = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let sw = xw || eO(ww);
          uO(sw) && (sw = sw.parentNode || null);
          const Kw = this._compileUrlPatterns();
          var ow;
          "$autocapture" === dw && "click" === ww.type && ww instanceof MouseEvent && Kw.rageclick && (null === (ow = this.rageclicks) || void 0 === ow ? void 0 : ow.isRageClick(ww.clientX, ww.clientY, ww.timeStamp || (new Date).getTime())) && WW(sw, Kw.rageclick) && this._captureEvent(ww, "$rageclick", xw);
          const vw = dw === wb,
            Ow = vw ? yK(yK({}, Kw), {}, {
              dom_event_allowlist: void 0
            }) : Kw;
          if (sw && function(ww, dw, xw, sw, Kw, ow) {
              var vw;
              if (!gd || SW(ww)) return !1;
              if ((null == xw ? void 0 : xw.url_allowlist) && !kO(xw.url_allowlist, ow)) return !1;
              if ((null == xw ? void 0 : xw.url_ignorelist) && kO(xw.url_ignorelist, ow)) return !1;
              if (null == xw ? void 0 : xw.dom_event_allowlist) {
                const ww = xw.dom_event_allowlist;
                if (ww && !ww.some((ww => dw.type === ww))) return !1
              }
              const {
                parentIsUsefulElement: Ow,
                targetElementList: Ww
              } = CW(ww, sw);
              if (! function(ww, dw) {
                  const xw = null == dw ? void 0 : dw.element_allowlist;
                  if (fx(xw)) return !0;
                  for (const sw of ww)
                    if (xw.some((ww => sw.tagName.toLowerCase() === ww))) return !0;
                  return !1
                }(Ww, xw)) return !1;
              if (!ZO(Ww, null == xw ? void 0 : xw.css_selector_allowlist)) return !1;
              if (ZO(Ww, null !== (vw = null == xw ? void 0 : xw.css_selector_ignorelist) && void 0 !== vw ? vw : BO)) return !1;
              try {
                const xw = gd.getComputedStyle(ww);
                if (xw && "pointer" === xw.getPropertyValue("cursor") && "click" === dw.type) return !0
              } catch (ww) {}
              const Sw = ww.tagName.toLowerCase();
              switch (Sw) {
                case "html":
                  return !1;
                case "form":
                  return (Kw || ["submit"]).indexOf(dw.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Kw || ["change", "click"]).indexOf(dw.type) >= 0;
                default:
                  return Ow ? (Kw || ["click"]).indexOf(dw.type) >= 0 : (Kw || ["click"]).indexOf(dw.type) >= 0 && (GO.indexOf(Sw) > -1 || "true" === ww.getAttribute("contenteditable"))
              }
            }(sw, ww, Ow, vw, vw ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Kw.getCurrentUrl
              }
            })) {
            var Ww;
            const {
              props: xw,
              explicitNoCapture: ow,
              target: vw
            } = function(ww, dw) {
              let {
                e: xw,
                maskAllElementAttributes: sw,
                maskAllText: Kw,
                elementAttributeIgnoreList: ow,
                elementsChainAsString: vw,
                disableCaptureUrlHashes: Ow
              } = dw;
              var Ww, Sw;
              if (!hO(ww)) return {
                props: {}
              };
              const Cw = [ww],
                Hw = new Set([ww]);
              let bw = ww;
              for (; bw.parentNode && !qO(bw, "body") && 1e3 > Cw.length;)
                if (rO(bw.parentNode)) {
                  const ww = bw.parentNode.host;
                  if (Hw.has(ww)) break;
                  Hw.add(ww), Cw.push(ww), bw = ww
                } else {
                  if (!hO(bw.parentNode)) break;
                  if (Hw.has(bw.parentNode)) break;
                  Hw.add(bw.parentNode), Cw.push(bw.parentNode), bw = bw.parentNode
                } const mw = "click" === xw.type && "http://www.w3.org/2000/svg" === ww.namespaceURI ? Cw.findIndex((ww => qO(ww, "button") || qO(ww, "a"))) : -1;
              mw > 0 && (Kw = Kw || Cw.slice(0, mw + 1).some((ww => !HW(ww) || bW(ww))));
              const Dw = [],
                Yw = {};
              let tw, Mw = !1,
                nw = !1;
              if (Fv(Cw, (ww => {
                  const dw = HW(ww);
                  if (qO(ww, "a") && !sw && !(null == ow ? void 0 : ow.includes("href"))) {
                    const xw = ww.getAttribute("href");
                    Mw = !!(dw && xw && VW(xw)) && (Ow ? tK(xw) : xw)
                  }
                  Yx(QO(ww), "ph-no-capture") && (nw = !0), Dw.push(function(ww, dw, xw, sw) {
                    let Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const ow = ww.tagName.toLowerCase(),
                      vw = {
                        tag_name: ow
                      };
                    GO.indexOf(ow) > -1 && !xw && (vw.$el_text = "a" === ow.toLowerCase() || "button" === ow.toLowerCase() ? xb(1024, IW(ww)) : xb(1024, zO(ww)));
                    const Ow = QO(ww);
                    dw || (null == sw ? void 0 : sw.includes("class")) || 0 >= Ow.length || (vw.classes = Ow.filter((function(ww) {
                      return "" !== ww
                    }))), Fv(ww.attributes, (function(xw) {
                      var ow;
                      if ((!bW(ww) || -1 !== ["name", "id", "class", "aria-label"].indexOf(xw.name)) && !(null == sw ? void 0 : sw.includes(xw.name)) && !dw && VW(xw.value) && (!Jx(ow = xw.name) || "_ngcontent" !== ow.substring(0, 10) && "_nghost" !== ow.substring(0, 7))) {
                        let ww = xw.value;
                        "class" === xw.name && (ww = lO(ww).join(" ")), vw["attr__" + xw.name] = xb(1024, "href" === xw.name && Kw ? tK(ww) : ww)
                      }
                    }));
                    let Ww = 1,
                      Sw = 1,
                      Cw = ww;
                    for (; Cw = sb(Cw);) Ww++, Cw.tagName === ww.tagName && Sw++;
                    return vw.nth_child = Ww, vw.nth_of_type = Sw, vw
                  }(ww, sw, Kw, ow, Ow)), Fv(function(ww) {
                    if (!HW(ww)) return {};
                    const dw = {};
                    return Fv(ww.attributes, (function(ww) {
                      if (ww.name && 0 === ww.name.indexOf("data-ph-capture-attribute")) {
                        const xw = ww.name.replace("data-ph-capture-attribute-", ""),
                          sw = ww.value;
                        xw && sw && VW(sw) && (dw[xw] = sw)
                      }
                    })), dw
                  }(ww), ((ww, dw) => {
                    ({}).hasOwnProperty.call(Yw, dw) || (Yw[dw] = ww)
                  }))
                })), nw) return {
                props: {},
                explicitNoCapture: nw
              };
              if (mw > 0 && (ww = Cw[mw], Dw.splice(0, mw)), Kw || (Dw[0].$el_text = qO(ww, "a") || qO(ww, "button") ? IW(ww) : zO(ww)), Mw) {
                var Vw, Iw;
                Dw[0].attr__href = Mw;
                const ww = null === (Vw = eW(Mw)) || void 0 === Vw ? void 0 : Vw.host,
                  dw = null == gd || null === (Iw = gd.location) || void 0 === Iw ? void 0 : Iw.host;
                ww && dw && ww !== dw && (tw = Mw)
              }
              return {
                props: Zv((Pw = xw.type, {
                  $event_type: Pw,
                  $ce_version: 1
                }), vw ? {} : {
                  $elements: Dw
                }, {
                  $elements_chain: (Nw = Dw, Nx(Nw) ? function(ww) {
                    return ww.map((ww => {
                      var dw, xw;
                      let sw = "";
                      if (ww.tag_name && (sw += ww.tag_name), ww.attr_class) {
                        ww.attr_class.sort();
                        for (const dw of ww.attr_class) sw += `.${dw.replace(/"/g,"")}`
                      }
                      const Kw = yK(yK(yK(yK({}, ww.text ? {
                          text: ww.text
                        } : {}), {}, {
                          "nth-child": null !== (dw = ww.nth_child) && void 0 !== dw ? dw : 0,
                          "nth-of-type": null !== (xw = ww.nth_of_type) && void 0 !== xw ? xw : 0
                        }, ww.href ? {
                          href: ww.href
                        } : {}), ww.attr_id ? {
                          attr_id: ww.attr_id
                        } : {}), ww.attributes),
                        ow = {};
                      return Xv(Kw).sort(((ww, dw) => {
                        let [xw] = ww, [sw] = dw;
                        return function(ww, dw) {
                          return dw > ww ? -1 : ww > dw ? 1 : 0
                        }(xw, sw)
                      })).forEach((ww => {
                        let [dw, xw] = ww;
                        return ow[PW(dw.toString())] = PW(xw.toString())
                      })), sw += ":", sw += Xv(ow).map((ww => {
                        let [dw, xw] = ww;
                        return `${dw}="${xw}"`
                      })).join(""), sw
                    })).join(";")
                  }(function(ww) {
                    return ww.map((ww => {
                      var dw, xw;
                      const sw = {
                        text: null === (dw = ww.$el_text) || void 0 === dw ? void 0 : dw.slice(0, 400),
                        tag_name: ww.tag_name,
                        href: null === (xw = ww.attr__href) || void 0 === xw ? void 0 : xw.slice(0, 2048),
                        attr_class: yW(ww),
                        attr_id: ww.attr__id,
                        nth_child: ww.nth_child,
                        nth_of_type: ww.nth_of_type,
                        attributes: {}
                      };
                      return Xv(ww).filter((ww => {
                        let [dw] = ww;
                        return 0 === dw.indexOf("attr__")
                      })).forEach((ww => {
                        let [dw, xw] = ww;
                        return sw.attributes[dw] = xw
                      })), sw
                    }))
                  }(Nw)) : "")
                }, (null === (Ww = Dw[0]) || void 0 === Ww ? void 0 : Ww.$el_text) ? {
                  $el_text: null === (Sw = Dw[0]) || void 0 === Sw ? void 0 : Sw.$el_text
                } : {}, tw && "click" === xw.type ? {
                  $external_click_url: tw
                } : {}, Yw),
                target: ww
              };
              var Nw, Pw
            }(sw, {
              e: ww,
              maskAllElementAttributes: Kw.maskAllElementAttributes,
              maskAllText: Kw.maskAllText,
              elementAttributeIgnoreList: Kw.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Kw.disableCaptureUrlHashes
            });
            if (ow) return !1;
            const Ow = this.getElementSelectors(sw, vw);
            if (Ow && Ow.length > 0 && (xw.$element_selectors = Ow), dw === wb) {
              const dw = ww.type || "clipboard";
              if ("paste" !== dw) {
                var Sw, Cw;
                const ww = null == gd || null === (Sw = gd.getSelection()) || void 0 === Sw ? void 0 : Sw.toString(),
                  dw = RO(ww);
                if (!dw) return !1;
                xw.$selected_content = dw, xw.$clipboard_text_length = null !== (Cw = null == ww ? void 0 : ww.length) && void 0 !== Cw ? Cw : 0
              }
              xw.$copy_type = dw
            }
            return null === (Ww = this._client) || void 0 === Ww || Ww.capture(dw, xw), !0
          }
        }
        isBrowserSupported() {
          return Px(null == xx ? void 0 : xx.querySelectorAll)
        }
      },
      ob = class {
        constructor(ww) {
          this._instance = ww
        }
        refresh(ww) {
          const dw = this._instance.config,
            xw = yx(dw.autocapture) ? dw.autocapture : void 0;
          ww.enabled = !!dw.autocapture, ww.rageclick = dw.rageclick, ww.maskAllElementAttributes = dw.mask_all_element_attributes, ww.maskAllText = dw.mask_all_text, ww.disableCaptureUrlHashes = dw.disable_capture_url_hashes, ww.getCurrentUrl = dw.get_current_url, ww.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ww.url_allowlist = null == xw ? void 0 : xw.url_allowlist, ww.url_ignorelist = null == xw ? void 0 : xw.url_ignorelist, ww.dom_event_allowlist = null == xw ? void 0 : xw.dom_event_allowlist, ww.element_allowlist = null == xw ? void 0 : xw.element_allowlist, ww.css_selector_allowlist = null == xw ? void 0 : xw.css_selector_allowlist, ww.css_selector_ignorelist = null == xw ? void 0 : xw.css_selector_ignorelist, ww.element_attribute_ignorelist = null == xw ? void 0 : xw.element_attribute_ignorelist, ww.capture_copied_text = null == xw ? void 0 : xw.capture_copied_text
        }
      };
    const vb = ev("[ExceptionAutocapture]"),
      Ob = () => {},
      Wb = ww => {
        var dw;
        if (Px(ww)) return null !== (dw = ww.__posthog_layer__) && void 0 !== dw ? dw : ww.__rrweb_layer__
      };

    function Sb(ww, dw, xw) {
      try {
        if (!(dw in ww)) return Ob;
        const sw = {
            next: ww[dw]
          },
          Kw = xw((function() {
            for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
            return sw.next.apply(this, dw)
          }));
        return Px(Kw) && (Kw.prototype = Kw.prototype || {}, Object.defineProperties(Kw, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: sw
          }
        })), ww[dw] = Kw, () => {
          if (ww[dw] === Kw) return void(ww[dw] = sw.next);
          let xw = ww[dw],
            ow = Wb(xw);
          for (; ow;) {
            if (ow.next === Kw) return void(ow.next = sw.next);
            xw = ow.next, ow = Wb(xw)
          }
        }
      } catch (ww) {
        return Ob
      }
    }
    const Cb = ev("[TracingHeaders]"),
      Hb = ev("[Web Vitals]"),
      bb = 9e5,
      mb = ["CLS", "FCP", "INP", "LCP"],
      Db = ["INP", "LCP"],
      Yb = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      tb = "disabled",
      cb = "lazy_loading",
      Mb = ev("[SessionRecording]"),
      nb = [Ud, Ad, jd, hd, qd, ud, rd, ld, kd],
      Vb = ev("[Heatmaps]");

    function Ib(ww) {
      return yx(ww) && "clientX" in ww && "clientY" in ww && ix(ww.clientX) && ix(ww.clientY)
    }
    const Nb = ev("[Product Tours]"),
      Pb = ww => {
        var dw;
        return !ww.config.disable_product_tours && !!(null === (dw = ww.persistence) || void 0 === dw ? void 0 : dw.get_property(Qw))
      },
      yb = ["$set_once", "$set"],
      Eb = ev("[SiteApps]"),
      fb = "Error while initializing PostHog app with config id ",
      Jb = (ww, dw) => (null == ww ? void 0 : ww.then) ? ww.then(dw) : dw(ww),
      pb = "SDK is not enabled or survey functionality is not yet loaded",
      Tb = "Disabled. Not loading surveys.";
    var Ub = class {
      constructor(ww, dw) {
        this._configSource = ww, this._initialClientState = dw, this.name = JH, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ww => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ww.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), cH.warn("Remote config unavailable. Not loading surveys.");
          const dw = ww.config.surveys;
          if (Ux(dw)) return cH.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Ax(dw) ? dw : dw.length > 0, cH.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ww => {
          this._activeMatchingSurveyCallbacks.slice().forEach((dw => this._notifyActiveMatchingSurveyCallback(dw, ww)))
        }
      }
      setup(ww) {
        if (!this._disposed) return this._initializingClient = ww, Jb(ww.kv.initialize(), (() => {
          if (this._initializingClient !== ww || this._disposed) return;
          this._initializingClient = void 0, this._client = ww;
          const dw = ww.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? dw.dispose() : (this._remoteConfigSubscription = dw, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ww, dw, xw, sw, Kw;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ww = this._remoteConfigSubscription) || void 0 === ww || ww.dispose(), this._remoteConfigSubscription = void 0, null === (dw = this._surveyEventReceiver) || void 0 === dw || dw.dispose(), this._surveyEventReceiver = null, null === (xw = this._surveyManager) || void 0 === xw || null === (sw = xw.dispose) || void 0 === sw || sw.call(xw), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ww => {
          ww.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Kw = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Kw || Kw.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ww => clearTimeout(ww))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ww, dw;
        null === (ww = this._surveyManager) || void 0 === ww || null === (dw = ww.clearInMemoryInProgressSurveyState) || void 0 === dw || dw.call(ww);
        try {
          var xw;
          null === (xw = this._surveyEventReceiver) || void 0 === xw || xw.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ww = [];
          for (let dw = 0; dw < localStorage.length; dw++) {
            const xw = localStorage.key(dw);
            ((null == xw ? void 0 : xw.startsWith("seenSurvey_")) || (null == xw ? void 0 : xw.startsWith("inProgressSurvey_"))) && ww.push(xw)
          }
          ww.forEach((ww => localStorage.removeItem(ww)))
        } catch (ww) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ww = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void cH.info("Already initializing surveys, skipping...");
        if (ww.disableSurveys) return void cH.info(Tb);
        if (ww.cookielessMode && this._configSource.isOptedOut()) return void cH.info("Not loading surveys in cookieless mode without consent.");
        const dw = this._configSource.getExtensions();
        if (!dw) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (fx(this._isSurveysEnabled) && !ww.advancedEnableSurveys) return;
        const xw = this._isSurveysEnabled || ww.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ww = dw.generateSurveys;
          if (ww) return this._completeSurveyInitialization(ww, xw), void(this._isInitializingSurveys = !1);
          const sw = dw.loadExternalDependency;
          if (!sw) return this._handleSurveyLoadError(Rd), void(this._isInitializingSurveys = !1);
          sw((ww => {
            try {
              if (this._disposed) return;
              const dw = this._configSource.getExtensions();
              ww || !(null == dw ? void 0 : dw.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ww) : this._completeSurveyInitialization(dw.generateSurveys, xw)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ww) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ww), ww
        }
      }
      _completeSurveyInitialization(ww, dw) {
        var xw, sw;
        if (this._disposed) return;
        this._surveyManager = ww(dw), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Kw = null === (xw = null !== (sw = this._client) && void 0 !== sw ? sw : this._initialClientState) || void 0 === xw ? void 0 : xw.kv.get(Od);
        Kw && this._registerEventOrActionBasedSurveys(Kw), cH.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ww, dw) {
        this._surveyInitializationFailed = !0, cH.error(ww, dw), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: ww
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: ww
        })
      }
      onSurveysLoaded(ww) {
        return this._surveyCallbacks.push(ww), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((dw => dw !== ww))
        }
      }
      getSurveys(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var xw;
        const sw = null !== (xw = this._client) && void 0 !== xw ? xw : this._initialClientState;
        if (!sw || this._disposed) return;
        if (this._config.disableSurveys) return cH.info(Tb), ww([]);
        const Kw = sw.kv.get(Od);
        if (Kw && !dw) return ww(Kw, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((dw => {
          let {
            surveys: xw,
            context: sw
          } = dw;
          this._disposed || ww(xw, sw)
        })).catch((ww => cH.error("Error in survey callback", ww)));
        const ow = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: sw.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ww => {
          try {
            return this._handleSurveyResponse(sw, ww)
          } catch (ww) {
            return cH.error("Error processing surveys response", ww), this._handleSurveyResponse(sw, {
              statusCode: 0,
              error: ww
            })
          }
        }), (ww => this._handleSurveyResponse(sw, {
          statusCode: 0,
          error: ww
        })));
        this._getSurveysInFlightPromise = ow;
        const vw = () => {
          this._getSurveysInFlightPromise === ow && (this._getSurveysInFlightPromise = null)
        };
        ow.then((dw => {
          vw(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(dw.context), ww(dw.surveys, dw.context))
        }), vw).catch((ww => cH.error("Error in survey callback", ww)))
      }
      _sendSurveysRequest(ww, dw) {
        const xw = this._client;
        return xw ? xw.sendRequest(ww, dw) : new Promise((ww => ww({
          statusCode: 0,
          error: new Error(pb)
        })))
      }
      _handleSurveyResponse(ww, dw) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: pb
          }
        };
        const xw = dw.statusCode;
        if (200 !== xw || !dw.json) {
          const ww = `Surveys API could not be loaded, status: ${xw}`;
          return 0 !== xw ? cH.error(ww) : dw.error || cH.warn(ww), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ww
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const sw = dw.json.surveys || [];
        return ww.kv.set({
          [Od]: sw,
          [Wd]: Date.now()
        }), this._registerEventOrActionBasedSurveys(sw), {
          surveys: sw,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ww) {
        var dw;
        const xw = ww.filter((ww => function(ww) {
          return !(!ww.start_date || ww.end_date)
        }(ww) && (vH(ww) || function(ww) {
          var dw;
          return !!(null === (dw = ww.conditions) || void 0 === dw || null === (dw = dw.actions) || void 0 === dw || null === (dw = dw.values) || void 0 === dw ? void 0 : dw.length)
        }(ww))));
        null === (dw = this._surveyEventReceiver) || void 0 === dw || dw.replace(xw)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ww, dw;
        const xw = null === (ww = null !== (dw = this._client) && void 0 !== dw ? dw : this._initialClientState) || void 0 === ww ? void 0 : ww.kv.get(Wd);
        return ix(xw) && Date.now() - xw > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return ix(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ww, dw) {
        var xw;
        const sw = {
          id: ww,
          current_iteration: null !== (xw = null == dw ? void 0 : dw.iteration) && void 0 !== xw ? xw : null
        };
        MH(sw);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ww) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ww) {
        for (const dw of this._surveyCallbacks) try {
          if (!ww.isLoaded) return dw([], ww);
          this.getSurveys(dw)
        } catch (ww) {
          cH.error("Error in survey callback", ww)
        }
      }
      getActiveMatchingSurveys(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Ux(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ww, dw);
        cH.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ww) {
        var dw, xw;
        if (this._disposed) return () => {};
        const sw = {
          callback: ww,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(sw), this._startActiveMatchingSurveyConditions();
        const Kw = null === (dw = null !== (xw = this._client) && void 0 !== xw ? xw : this._initialClientState) || void 0 === dw ? void 0 : dw.kv.get(Od);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Kw && !Ux(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(sw, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(sw), () => {
          var ww;
          sw.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ww => ww !== sw)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ww = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ww || ww.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ww, dw, xw;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ww = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ww || (this._activeMatchingSurveyConditionsUnsubscribe = null === (dw = (xw = this._configSource).onMatchingConditionsChanged) || void 0 === dw ? void 0 : dw.call(xw, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ww, dw) {
        if (this._disposed || !ww.active) return;
        const xw = ++ww.revision,
          sw = sw => {
            if (!this._disposed && ww.active && xw === ww.revision) try {
              const xw = null != dw ? dw : {
                  isLoaded: !0
                },
                Kw = JSON.stringify([sw, xw]);
              if (Kw === ww.lastResult) return;
              ww.lastResult = Kw, ww.callback(sw, xw)
            } catch (ww) {
              cH.error("Error in active matching surveys callback", ww)
            }
          };
        try {
          dw && !dw.isLoaded ? sw([]) : this.getActiveMatchingSurveys(sw)
        } catch (ww) {
          cH.error("Error in active matching surveys callback", ww)
        }
      }
      _getSurveyById(ww) {
        let dw = null;
        return this.getSurveys((xw => {
          var sw;
          dw = null !== (sw = xw.find((dw => dw.id === ww))) && void 0 !== sw ? sw : null
        })), dw
      }
      _checkSurveyEligibility(ww) {
        if (Ux(this._surveyManager)) return {
          eligible: !1,
          reason: pb
        };
        const dw = "string" == typeof ww ? this._getSurveyById(ww) : ww;
        return dw ? this._surveyManager.checkSurveyEligibility(dw) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ww) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Ux(this._surveyManager)) return {
          eligible: !1,
          reason: pb
        };
        const dw = "string" == typeof ww ? this._getSurveyById(ww) : ww;
        return dw ? this._surveyManager.checkSurveyRenderability(dw) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ww) {
        if (Ux(this._surveyManager)) return cH.warn("init was not called"), {
          visible: !1,
          disabledReason: pb
        };
        const dw = this._checkSurveyRenderability(ww);
        return {
          visible: dw.eligible,
          disabledReason: dw.reason
        }
      }
      canRenderSurveyAsync(ww, dw) {
        return Ux(this._surveyManager) ? (cH.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: pb
        })) : new Promise((xw => {
          this.getSurveys((dw => {
            var sw;
            const Kw = null !== (sw = dw.find((dw => dw.id === ww))) && void 0 !== sw ? sw : null;
            if (Kw) {
              const ww = this._checkSurveyRenderability(Kw);
              xw({
                visible: ww.eligible,
                disabledReason: ww.reason
              })
            } else xw({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), dw)
        }))
      }
      renderSurvey(ww, dw, xw) {
        var sw;
        if (!this._configSource.isCapturing()) return;
        if (Ux(this._surveyManager)) return void cH.warn("init was not called");
        const Kw = "string" == typeof ww ? this._getSurveyById(ww) : ww;
        if (!(null == Kw ? void 0 : Kw.id)) return void cH.warn("Survey not found");
        if (!nH.includes(Kw.type)) return void cH.warn(`Surveys of type ${Kw.type} cannot be rendered in the app`);
        const ow = null == xx ? void 0 : xx.querySelector(dw);
        if (ow) {
          if (null === (sw = Kw.appearance) || void 0 === sw ? void 0 : sw.surveyPopupDelaySeconds) {
            cH.info(`Rendering survey ${Kw.id} with delay of ${Kw.appearance.surveyPopupDelaySeconds} seconds`);
            const ww = setTimeout((() => {
              var dw, sw;
              this._renderTimeouts.delete(ww), !this._disposed && this._configSource.isCapturing() && (cH.info(`Rendering survey ${Kw.id} with delay of ${null===(dw=Kw.appearance)||void 0===dw?void 0:dw.surveyPopupDelaySeconds} seconds`), null === (sw = this._surveyManager) || void 0 === sw || sw.renderSurvey(Kw, ow, xw), cH.info(`Survey ${Kw.id} rendered`))
            }), 1e3 * Kw.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ww)
          }
          this._surveyManager.renderSurvey(Kw, ow, xw)
        } else cH.warn("Survey element not found")
      }
      displaySurvey(ww, dw) {
        var xw;
        if (!this._configSource.isCapturing()) return;
        if (Ux(this._surveyManager)) return void cH.warn("init was not called");
        const sw = this._getSurveyById(ww);
        if (!sw) return void cH.warn("Survey not found");
        let Kw = sw;
        if ((null === (xw = sw.appearance) || void 0 === xw ? void 0 : xw.surveyPopupDelaySeconds) && dw.ignoreDelay && (Kw = yK(yK({}, sw), {}, {
            appearance: yK(yK({}, sw.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), dw.displayType !== hS && dw.initialResponses && cH.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === dw.ignoreConditions) {
          const ww = this._checkSurveyEligibility(sw);
          if (!ww.eligible) return void cH.warn("Survey is not eligible to be displayed: ", ww.reason)
        }
        dw.displayType !== qS ? this._surveyManager.handlePopoverSurvey(Kw, dw) : this.renderSurvey(Kw, dw.selector, dw.properties)
      }
      cancelPendingSurvey(ww) {
        Ux(this._surveyManager) ? cH.warn("init was not called") : this._surveyManager.cancelSurvey(ww)
      }
      handlePageUnload() {
        var ww, dw;
        null === (ww = this._surveyManager) || void 0 === ww || null === (dw = ww.handlePageUnload) || void 0 === dw || dw.call(ww)
      }
    };

    function ib(ww, dw, xw) {
      if (Ux(ww)) return !1;
      switch (xw) {
        case "exact":
          return ww === dw;
        case "contains": {
          const xw = dw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(xw, "i").test(ww)
        }
        case "regex":
          try {
            return new RegExp(dw).test(ww)
          } catch (ww) {
            return !1
          }
        default:
          return !1
      }
    }
    var ab = class {
        constructor(ww) {
          this._instance = ww, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new gC, this._checkStep = (ww, dw) => this._checkStepEvent(ww, dw) && this._checkStepUrl(ww, dw) && this._checkStepElement(ww, dw) && this._checkStepProperties(ww, dw), this._checkStepEvent = (ww, dw) => !(null == dw ? void 0 : dw.event) || (null == ww ? void 0 : ww.event) === (null == dw ? void 0 : dw.event)
        }
        init() {
          var ww, dw;
          fx(null === (ww = this._instance) || void 0 === ww ? void 0 : ww._addCaptureHook) || (this._captureHookUnsubscribe = null === (dw = this._instance) || void 0 === dw ? void 0 : dw._addCaptureHook(((ww, dw) => {
            this.on(ww, dw)
          })))
        }
        dispose() {
          var ww, dw;
          null === (ww = this._captureHookUnsubscribe) || void 0 === ww || ww.call(this), this._captureHookUnsubscribe = void 0, null === (dw = this._instance) || void 0 === dw || null === (dw = dw.autocapture) || void 0 === dw || dw.setElementSelectors(new Set, this), this._debugEventEmitter = new gC
        }
        register(ww) {
          var dw, xw;
          if (!fx(null === (dw = this._instance) || void 0 === dw ? void 0 : dw._addCaptureHook) && (ww.forEach((ww => {
              var dw;
              this._actionRegistry.add(ww), null === (dw = ww.steps) || void 0 === dw || dw.forEach((ww => {
                this._actionEvents.add((null == ww ? void 0 : ww.event) || "")
              }))
            })), null === (xw = this._instance) || void 0 === xw ? void 0 : xw.autocapture)) {
            const ww = new Set;
            this._actionRegistry.forEach((dw => {
              var xw;
              null === (xw = dw.steps) || void 0 === xw || xw.forEach((dw => {
                (null == dw ? void 0 : dw.selector) && ww.add(dw.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ww, this)
          }
        }
        replace(ww) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ww)
        }
        on(ww, dw) {
          null != dw && 0 != ww.length && (this._actionEvents.has(ww) || this._actionEvents.has(dw.event)) && this._actionRegistry.forEach((ww => {
            this._checkAction(dw, ww) && this._debugEventEmitter.emit("actionCaptured", ww.name)
          }))
        }
        _addActionHook(ww) {
          this.onAction("actionCaptured", (dw => ww(dw)))
        }
        _checkAction(ww, dw) {
          if (null == (null == dw ? void 0 : dw.steps)) return !1;
          for (const xw of dw.steps)
            if (this._checkStep(ww, xw)) return !0;
          return !1
        }
        onAction(ww, dw) {
          return this._debugEventEmitter.on(ww, dw)
        }
        _checkStepUrl(ww, dw) {
          if (null == dw ? void 0 : dw.url) {
            var xw;
            const sw = null == ww || null === (xw = ww.properties) || void 0 === xw ? void 0 : xw.$current_url;
            if (!sw || "string" != typeof sw) return !1;
            if (!ib(sw, dw.url, dw.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ww, dw) {
          return !!this._checkStepHref(ww, dw) && !!this._checkStepText(ww, dw) && !!this._checkStepSelector(ww, dw)
        }
        _checkStepHref(ww, dw) {
          var xw;
          if (!(null == dw ? void 0 : dw.href)) return !0;
          const sw = this._getElementsList(ww);
          if (sw.length > 0) return sw.some((ww => ib(ww.href, dw.href, dw.href_matching || "exact")));
          const Kw = (null == ww || null === (xw = ww.properties) || void 0 === xw ? void 0 : xw.$elements_chain) || "";
          return !!Kw && ib(function(ww) {
            const dw = ww.match(/(?::|")href="(.*?)"/);
            return dw ? dw[1] : ""
          }(Kw), dw.href, dw.href_matching || "exact")
        }
        _checkStepText(ww, dw) {
          var xw;
          if (!(null == dw ? void 0 : dw.text)) return !0;
          const sw = this._getElementsList(ww);
          if (sw.length > 0) return sw.some((ww => ib(ww.text, dw.text, dw.text_matching || "exact") || ib(ww.$el_text, dw.text, dw.text_matching || "exact")));
          const Kw = (null == ww || null === (xw = ww.properties) || void 0 === xw ? void 0 : xw.$elements_chain) || "";
          return !!Kw && (ow = function(ww) {
            const dw = [],
              xw = /(?::|")text="(.*?)"/g;
            let sw;
            for (; !Ux(sw = xw.exec(ww));) dw.includes(sw[1]) || dw.push(sw[1]);
            return dw
          }(Kw), vw = dw.text, Ow = dw.text_matching || "exact", ow.some((ww => ib(ww, vw, Ow))));
          var ow, vw, Ow
        }
        _checkStepSelector(ww, dw) {
          var xw, sw;
          if (!(null == dw ? void 0 : dw.selector)) return !0;
          const Kw = null == ww || null === (xw = ww.properties) || void 0 === xw ? void 0 : xw.$element_selectors;
          if (null == Kw ? void 0 : Kw.includes(dw.selector)) return !0;
          const ow = (null == ww || null === (sw = ww.properties) || void 0 === sw ? void 0 : sw.$elements_chain) || "";
          if (dw.selector_regex && ow) try {
            return new RegExp(dw.selector_regex).test(ow)
          } catch (ww) {
            return !1
          }
          return !1
        }
        _getElementsList(ww) {
          var dw;
          return null == (null == ww || null === (dw = ww.properties) || void 0 === dw ? void 0 : dw.$elements) ? [] : null == ww ? void 0 : ww.properties.$elements
        }
        _checkStepProperties(ww, dw) {
          return !(null == dw ? void 0 : dw.properties) || 0 === dw.properties.length || CH(dw.properties.reduce(((ww, dw) => {
            const xw = Nx(dw.value) ? dw.value.map(String) : null != dw.value ? [String(dw.value)] : [];
            return ww[dw.key] = {
              values: xw,
              operator: dw.operator || "exact"
            }, ww
          }), {}), null == ww ? void 0 : ww.properties)
        }
      },
      Ab = class {
        constructor(ww, dw) {
          var xw, sw;
          this._pendingActivatedItems = [], this._instance = ww, this._onActivationChanged = dw, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (xw = this._instance) || void 0 === xw || null === (sw = xw.onSessionId) || void 0 === sw ? void 0 : sw.call(xw, (ww => this._onSessionIdChanged(ww)))
        }
        _shouldPersistArmedActivation(ww) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ww) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ww, dw) {
          return !!ww && CH(ww.propertyFilters, null == dw ? void 0 : dw.properties)
        }
        _buildEventToItemMap(ww, dw) {
          const xw = new Map;
          return ww.forEach((ww => {
            var sw;
            null === (sw = ww.conditions) || void 0 === sw || null === (sw = sw[dw]) || void 0 === sw || null === (sw = sw.values) || void 0 === sw || sw.forEach((dw => {
              if (null == dw ? void 0 : dw.name) {
                const sw = xw.get(dw.name) || [];
                sw.push(ww.id), xw.set(dw.name, sw)
              }
            }))
          })), xw
        }
        _getMatchingItems(ww, dw, xw) {
          const sw = (xw === yS ? this._eventToItems : this._cancelEventToItems).get(ww);
          let Kw = [];
          return this._getItems((ww => {
            Kw = ww.filter((ww => null == sw ? void 0 : sw.includes(ww.id)))
          })), Kw.filter((sw => {
            var Kw;
            const ow = null === (Kw = sw.conditions) || void 0 === Kw || null === (Kw = Kw[xw]) || void 0 === Kw || null === (Kw = Kw.values) || void 0 === Kw ? void 0 : Kw.find((dw => dw.name === ww));
            return this._doesEventMatchFilter(ow, dw)
          }))
        }
        register(ww) {
          this._register(ww, !1)
        }
        replace(ww) {
          this._register(ww, !0)
        }
        _register(ww, dw) {
          var xw;
          fx(null === (xw = this._instance) || void 0 === xw ? void 0 : xw._addCaptureHook) || (this._setupEventBasedItems(ww, dw), this._setupActionBasedItems(ww, dw))
        }
        _setupActionBasedItems(ww, dw) {
          const xw = ww.filter((ww => {
            var dw;
            return null === (dw = ww.conditions) || void 0 === dw || null === (dw = dw.actions) || void 0 === dw || null === (dw = dw.values) || void 0 === dw ? void 0 : dw.length
          }));
          var sw;
          if (dw && this._actionToItems.clear(), 0 === xw.length) return void(dw && (null === (sw = this._actionMatcher) || void 0 === sw || sw.replace([])));
          this._actionMatcher || (this._actionMatcher = new ab(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ww => this.onAction(ww))));
          const Kw = [];
          xw.forEach((ww => {
            var dw;
            null === (dw = ww.conditions) || void 0 === dw || null === (dw = dw.actions) || void 0 === dw || dw.values.forEach((dw => {
              if (Kw.push(dw), dw.name) {
                var xw;
                const sw = null !== (xw = this._actionToItems.get(dw.name)) && void 0 !== xw ? xw : [];
                sw.includes(ww.id) || sw.push(ww.id), this._actionToItems.set(dw.name, sw)
              }
            }))
          })), dw ? this._actionMatcher.replace(Kw) : this._actionMatcher.register(Kw)
        }
        _mergeItemMaps(ww, dw) {
          dw.forEach(((dw, xw) => {
            var sw;
            const Kw = null !== (sw = ww.get(xw)) && void 0 !== sw ? sw : [];
            dw.forEach((ww => {
              Kw.includes(ww) || Kw.push(ww)
            })), ww.set(xw, Kw)
          }))
        }
        _setupEventBasedItems(ww, dw) {
          var xw, sw;
          const Kw = ww.filter((ww => {
              var dw, xw;
              return (null === (dw = ww.conditions) || void 0 === dw ? void 0 : dw.events) && (null === (xw = ww.conditions) || void 0 === xw || null === (xw = xw.events) || void 0 === xw || null === (xw = xw.values) || void 0 === xw ? void 0 : xw.length) > 0
            })),
            ow = ww.filter((ww => {
              var dw, xw;
              return (null === (dw = ww.conditions) || void 0 === dw ? void 0 : dw.cancelEvents) && (null === (xw = ww.conditions) || void 0 === xw || null === (xw = xw.cancelEvents) || void 0 === xw || null === (xw = xw.values) || void 0 === xw ? void 0 : xw.length) > 0
            })),
            vw = this._buildEventToItemMap(ww, yS),
            Ow = this._buildEventToItemMap(ww, ES);
          dw ? (this._eventToItems = vw, this._cancelEventToItems = Ow) : (this._mergeItemMaps(this._eventToItems, vw), this._mergeItemMaps(this._cancelEventToItems, Ow)), (0 !== Kw.length || 0 !== ow.length || ww.some((ww => {
            var dw;
            return null === (dw = ww.conditions) || void 0 === dw || null === (dw = dw.actions) || void 0 === dw || null === (dw = dw.values) || void 0 === dw ? void 0 : dw.length
          }))) && (null !== (xw = this._captureHookUnsubscribe) && void 0 !== xw || (this._captureHookUnsubscribe = null === (sw = this._instance) || void 0 === sw ? void 0 : sw._addCaptureHook(((ww, dw) => {
            this.onEvent(ww, dw)
          }))))
        }
        onEvent(ww, dw) {
          var xw, sw;
          const Kw = this._getLogger(),
            ow = (null == dw || null === (xw = dw.properties) || void 0 === xw ? void 0 : xw.$survey_id) || (null == dw || null === (sw = dw.properties) || void 0 === sw ? void 0 : sw.$product_tour_id);
          if (ow && this.getActivatedIds().includes(ow)) {
            const xw = this._activationOutcome(ww, ow, dw);
            if ("consume" === xw) return Kw.info("event consumed activated item, removing it", {
              event: ww,
              itemId: ow
            }), void this._deactivateItems([ow]);
            if ("persist" === xw) return Kw.info("shown item promoted to persisted activation", {
              event: ww,
              itemId: ow
            }), this._persistActivation(ow), void this._clearActivationTimestamps([ow])
          }
          if (this._cancelEventToItems.has(ww)) {
            const xw = this._getMatchingItems(ww, dw, ES);
            xw.length > 0 && (Kw.info("cancel event matched, cancelling items", {
              event: ww,
              itemsToCancel: xw.map((ww => ww.id))
            }), this._deactivateItems(xw.map((ww => ww.id))), xw.forEach((ww => this._cancelPendingItem(ww.id))))
          }
          if (!this._eventToItems.has(ww)) return;
          Kw.info("event name matched", {
            event: ww,
            eventPayload: dw,
            items: this._eventToItems.get(ww)
          });
          const vw = this._getMatchingItems(ww, dw, yS);
          this._activateItems(vw.map((ww => ww.id)))
        }
        onAction(ww) {
          this._actionToItems.has(ww) && this._activateItems(this._actionToItems.get(ww) || [])
        }
        _activateItems(ww) {
          var dw, xw;
          if (0 === ww.length) return;
          const sw = !!(null === (dw = this._instance) || void 0 === dw || null === (xw = dw.get_session_id) || void 0 === xw ? void 0 : xw.call(dw)),
            Kw = [];
          for (const ow of ww) sw && this._shouldPersistArmedActivation(ow) ? this._persistActivation(ow) && this._recordActivationTimestamp(ow) : Kw.push(ow);
          Kw.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Kw])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ww) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((dw => dw !== ww));
          const dw = this._getPersistedActivatedIds();
          return !dw.includes(ww) && (this._setActivatedItems([...dw, ww]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ww) {
          const dw = new Set(ww);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ww => !dw.has(ww)));
          const xw = this._getRawPersistedActivatedIds(),
            sw = xw.filter((ww => !dw.has(ww)));
          sw.length !== xw.length && (this._setActivatedItems(sw), 0 === sw.length && this._clearActivationSession()), this._clearActivationTimestamps(ww), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var ww;
            null === (ww = this._onActivationChanged) || void 0 === ww || ww.call(this)
          } catch (ww) {
            this._getLogger().error("Error while handling activated items change", ww)
          }
        }
        _getRawActivationTimestamps() {
          var ww;
          const dw = this._getActivationTimestampsKey();
          if (!dw) return {};
          const xw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.props[dw];
          return xw && "object" == typeof xw ? xw : {}
        }
        _recordActivationTimestamp(ww) {
          if (!this._getActivationTimestampsKey()) return;
          const dw = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(yK(yK({}, dw), {}, {
            [ww]: Date.now()
          }))
        }
        _clearActivationTimestamps(ww) {
          if (!this._getActivationTimestampsKey()) return;
          const dw = this._getRawActivationTimestamps(),
            xw = {};
          let sw = !1;
          for (const [Kw, ow] of Object.entries(dw)) ww.includes(Kw) ? sw = !0 : xw[Kw] = ow;
          sw && (Ex(xw) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(xw))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ww) {
          if (!this._getPersistedActivatedIds().includes(ww)) return;
          const dw = this._getRawActivationTimestamps()[ww];
          return ix(dw) ? dw : void 0
        }
        _getRawPersistedActivatedIds() {
          var ww;
          const dw = this._getActivatedKey();
          return (null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.props[dw]) || []
        }
        _getPersistedActivatedIds() {
          var ww, dw, xw;
          const sw = this._getRawPersistedActivatedIds();
          if (0 === sw.length) return [];
          const Kw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.props[this._getActivatedSessionKey()],
            ow = null === (dw = this._instance) || void 0 === dw || null === (xw = dw.get_session_id) || void 0 === xw ? void 0 : xw.call(dw);
          return ow && Kw === ow ? sw : []
        }
        _stampActivationSession() {
          var ww, dw;
          const xw = null === (ww = this._instance) || void 0 === ww || null === (dw = ww.get_session_id) || void 0 === dw ? void 0 : dw.call(ww);
          xw && this._setActivatedSession(xw)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ww) {
          var dw;
          const xw = null === (dw = this._instance) || void 0 === dw || null === (dw = dw.persistence) || void 0 === dw ? void 0 : dw.props[this._getActivatedSessionKey()];
          if (xw && xw !== ww) {
            const ww = this._getRawPersistedActivatedIds(),
              dw = this._getRawActivationTimestamps();
            ww.length > 0 && (this._setActivatedItems([]), ww.filter((ww => ix(dw[ww]))).forEach((ww => this._cancelPendingItem(ww)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ww.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ww => !this._isItemPermanentlyIneligible(ww)))
        }
        dispose() {
          var ww, dw, xw;
          null === (ww = this._sessionIdUnsubscribe) || void 0 === ww || ww.call(this), this._sessionIdUnsubscribe = void 0, null === (dw = this._captureHookUnsubscribe) || void 0 === dw || dw.call(this), this._captureHookUnsubscribe = void 0, null === (xw = this._actionMatcher) || void 0 === xw || xw.dispose(), this._actionMatcher = void 0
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
      jb = class extends Ab {
        constructor(ww, dw) {
          super(ww, dw)
        }
        _getActivatedKey() {
          return Sd
        }
        _getActivatedSessionKey() {
          return Cd
        }
        _getActivationTimestampsKey() {
          return Hd
        }
        _writeActivationTimestamps(ww) {
          var dw;
          null === (dw = this._instance) || void 0 === dw || null === (dw = dw.persistence) || void 0 === dw || dw.register({
            $surveys_activated_timestamps: ww
          })
        }
        _clearActivationTimestampsStore() {
          var ww;
          null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww || ww.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ww) {
          var dw;
          let xw;
          this._getItems((dw => {
            xw = dw.find((dw => dw.id === ww))
          }));
          const sw = null == xw || null === (dw = xw.appearance) || void 0 === dw ? void 0 : dw.surveyPopupDelaySeconds;
          return ix(sw) && sw > 0
        }
        _getShownEventName() {
          return TS
        }
        _getItems(ww) {
          var dw;
          null === (dw = this._instance) || void 0 === dw || dw.getSurveys(ww)
        }
        _cancelPendingItem(ww) {
          var dw;
          null === (dw = this._instance) || void 0 === dw || dw.cancelPendingSurvey(ww)
        }
        _getLogger() {
          return cH
        }
        _setActivatedItems(ww) {
          var dw;
          null === (dw = this._instance) || void 0 === dw || null === (dw = dw.persistence) || void 0 === dw || dw.register({
            $surveys_activated: ww
          })
        }
        _setActivatedSession(ww) {
          var dw;
          null === (dw = this._instance) || void 0 === dw || null === (dw = dw.persistence) || void 0 === dw || dw.register({
            $surveys_activated_session: ww
          })
        }
        _clearActivatedSession() {
          var ww;
          null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww || ww.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(ww, dw, xw) {
          var sw;
          if (ww === iS && !1 === (null == xw || null === (sw = xw.properties) || void 0 === sw ? void 0 : sw.$survey_completed)) return "ignore";
          let Kw;
          return this._getItems((ww => {
            Kw = ww.find((ww => ww.id === dw))
          })), !Kw || function(ww) {
            var dw;
            return vH(ww) && !!(null === (dw = ww.conditions) || void 0 === dw || null === (dw = dw.events) || void 0 === dw ? void 0 : dw.repeatedActivation) || "always" === ww.schedule
          }(Kw) ? ww === TS ? "consume" : "ignore" : ww === TS ? "persist" : ww === US || ww === iS ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      hb = class {
        constructor(ww) {
          this._instance = ww
        }
        initialize() {}
        get(ww) {
          if ("string" == typeof ww) return this._instance.get_property(ww);
          const dw = {};
          for (const xw of ww) {
            const ww = this._instance.get_property(xw);
            fx(ww) || (dw[xw] = ww)
          }
          return dw
        }
        set(ww, dw) {
          this._instance.register("string" == typeof ww ? {
            [ww]: dw
          } : ww)
        }
        remove(ww) {
          "string" != typeof ww ? ww.forEach((ww => this._instance.unregister(ww))) : this._instance.unregister(ww)
        }
      },
      qb = class {
        constructor(ww) {
          this._instance = ww
        }
        get() {
          const ww = this._instance.config;
          return {
            disableSurveys: ww.disable_surveys,
            cookielessMode: !!ww.cookieless_mode,
            advancedEnableSurveys: ww.advanced_enable_surveys,
            requestTimeoutMs: ww.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const ww = null == Cx ? void 0 : Cx.__PosthogExtensions__;
          if (!ww) return;
          const {
            generateSurveys: dw,
            loadExternalDependency: xw
          } = ww;
          return {
            generateSurveys: dw ? ww => dw(this._instance, ww) : void 0,
            loadExternalDependency: xw ? ww => xw(this._instance, "surveys", ww) : void 0
          }
        }
        createEventReceiver(ww) {
          return new jb(this._instance, ww)
        }
        onMatchingConditionsChanged(ww) {
          const dw = this._instance._addCaptureHook((dw => {
              "$pageview" !== dw && dw !== TS && dw !== US && dw !== iS || ww()
            })),
            xw = () => ww();
          xO(gd, "PHSurveyShown", xw);
          let sw = !1;
          const Kw = this._instance.onFeatureFlags((() => {
            sw && ww()
          }));
          return sw = !0, () => {
            sw = !1, dw(), Kw(), null == gd || gd.removeEventListener("PHSurveyShown", xw)
          }
        }
      };
    const ub = (null == gd ? void 0 : gd.location) ? ZW(gd.location.hash, "__posthog") || ZW(location.hash, "state") : null,
      rb = "_postHogToolbarParams",
      lb = ev("[Toolbar]"),
      kb = ev("[FeatureFlags]"),
      Qb = ev("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Rb = "\" failed. Feature flags didn't load in time.",
      zb = [502, 504],
      eb = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Gb = "connection_error",
      Fb = ww => {
        const dw = {};
        for (let xw = 0; ww.length > xw; xw++) dw[ww[xw]] = !0;
        return dw
      },
      Zb = ww => {
        const dw = {};
        for (const [xw, sw] of Xv(ww || {})) sw && (dw[xw] = sw);
        return dw
      };
    var Xb = class {
      constructor(ww) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = kb, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ww = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ww && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ww, dw;
          const xw = this._refreshIntervalMs,
            sw = null !== (ww = this._dueRefreshIntervalMs) && void 0 !== ww ? ww : xw;
          fx(xw) || fx(sw) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (dw = this._lastRefreshAt) && void 0 !== dw ? dw : 0) < sw || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? xw : Math.min(2 * sw, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var ww;
          "visible" === (null === (ww = this._document) || void 0 === ww ? void 0 : ww.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = ww
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(ww) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (ww) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = ww, this._logger = ww.logger.createLogger("[FeatureFlags]"), Jb(ww.kv.initialize(), (() => {
          this._initializingClient === ww && (this._initializingClient = void 0, this._client = ww, this._finishSetup(ww))
        }))
      }
      _finishSetup(ww) {
        var dw;
        if (this._client === ww) return this._window && xO(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ww.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (dw = this._crossTabPersistence) || void 0 === dw ? void 0 : dw.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ww;
        const dw = this._config.refreshIntervalMs,
          xw = !this._config.remoteRequestsDisabled && this._document && !fx(dw) && dw > 0 ? dw : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = xw), xw !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), fx(xw) || (this._refreshIntervalMs = xw, this._dueRefreshIntervalMs = xw, this._scheduleNextRefresh(), (null === (ww = this._document) || void 0 === ww ? void 0 : ww.addEventListener) && (xO(this._document, Nw, this._onVisibilityChange), Gv(eb, (ww => {
          xO(this._document, ww, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        fx(this._refreshIntervalMs) || (fx(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ww, dw;
        fx(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ww = this._document) || void 0 === ww || null === (dw = ww.removeEventListener) || void 0 === dw || dw.call(ww, "visibilitychange", this._onVisibilityChange), Gv(eb, (ww => {
          var dw, xw;
          null === (dw = this._document) || void 0 === dw || null === (xw = dw.removeEventListener) || void 0 === xw || xw.call(dw, ww, this._onUserInteraction, {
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
        var ww, dw, xw;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Sw"), this._settleReloads(this._activeReloads, "Sw"), this._client && (this._clearDebouncer(), null === (ww = this._dynamicProperties) || void 0 === ww || ww.dispose(), this._dynamicProperties = void 0, null === (dw = this._crossTabPersistenceUnsubscribe) || void 0 === dw || dw.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (xw = this._window) || void 0 === xw || xw.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ww) {
        var dw;
        return this._bootstrapState && ww in this._bootstrapState ? this._bootstrapState[ww] : null === (dw = this._client) || void 0 === dw ? void 0 : dw.kv.get(ww)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ww;
        return !fx(null === (ww = this._client) || void 0 === ww ? void 0 : ww.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ww) {
        this._persist((() => {
          var dw;
          return null === (dw = this._client) || void 0 === dw ? void 0 : dw.kv.set(ww)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ww, dw, xw) {
        if (!this._crossTabPersistence || !ww.$enabled_feature_flags) return;
        const sw = this._prop("$enabled_feature_flags") || {},
          Kw = ww.$enabled_feature_flags || {},
          ow = dw.flags || dw.featureFlags,
          vw = dw.flags ? Object.entries(dw.flags).filter((ww => {
            let [, dw] = ww;
            return !(null == dw ? void 0 : dw.failed)
          })).map((ww => {
            let [dw] = ww;
            return dw
          })) : [],
          Sw = !!dw.errorsWhileComputingFlags && !!dw.flags,
          Dw = Sw ? vw : xw && !Nx(ow) ? Object.keys(ow || {}) : Array.from(new Set([...Object.keys(sw), ...Object.keys(Kw)])),
          Yw = this._prop("$feature_flag_payloads") || {},
          tw = ww.$feature_flag_payloads || {},
          Mw = Sw || xw ? Dw : Array.from(new Set([...Object.keys(Yw), ...Object.keys(tw)])),
          Vw = !Sw && !xw,
          Iw = !!Vw || Dw,
          Nw = !!Vw || Mw,
          Pw = {
            [Ow]: Iw,
            [mw]: Iw,
            [nw]: Nw
          };
        ww.$feature_flag_details && (Pw[Ww] = Iw);
        for (const Ow of [Hw, Cw, bw]) fx(ww[Ow]) || (Pw[Ow] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Pw)
      }
      _remove(ww) {
        this._persist((() => {
          var dw;
          return null === (dw = this._client) || void 0 === dw ? void 0 : dw.kv.remove(ww)
        }))
      }
      _persist(ww) {
        try {
          ww()
        } catch (ww) {
          this._logger.error("Failed to update feature flag persistence", ww)
        }
      }
      _rebuildEventProperties() {
        const ww = {};
        for (const sw of [Ow, nw, Hw, Vw]) {
          const dw = this._prop(sw);
          fx(dw) || (ww[sw] = dw)
        }
        this._baseEventProperties = ww;
        const dw = yK({}, ww),
          xw = this._prop(mw);
        if (xw)
          for (const [sw, Kw] of Object.entries(xw)) dw[`$feature/${sw}`] = Kw;
        this._eventPropertiesWithFlagValues = dw
      }
      _isCacheStale() {
        const ww = this._config.cacheTtlMs;
        if (!ww || 0 >= ww) return !1;
        const dw = this._prop(Cw);
        return "number" != typeof dw || Date.now() - dw > ww
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ww = this._config.evaluationContexts;
        return (null == ww ? void 0 : ww.length) ? ww.filter((ww => {
          const dw = ww && "string" == typeof ww && ww.trim().length > 0;
          return dw || this._logger.error("Invalid evaluation context found:", ww, "Expected non-empty string"), dw
        })) : []
      }
      _getValidFlagKeys() {
        const ww = this._config.flagKeys;
        if (!fx(ww)) return ww.filter((ww => {
          const dw = ww && "string" == typeof ww && ww.trim().length > 0;
          return dw || this._logger.error("Invalid flag key found:", ww, "Expected non-empty string"), dw
        }))
      }
      initialize() {
        var ww, dw;
        const xw = this._config,
          sw = null !== (ww = null === (dw = xw.bootstrap) || void 0 === dw ? void 0 : dw.featureFlags) && void 0 !== ww ? ww : {};
        if (Object.keys(sw).length) {
          var Kw, ow;
          const ww = null !== (Kw = null === (ow = xw.bootstrap) || void 0 === ow ? void 0 : ow.featureFlagPayloads) && void 0 !== Kw ? Kw : {},
            dw = Object.keys(sw).filter((ww => !fx(sw[ww]))).reduce(((ww, dw) => (ww[dw] = sw[dw], ww)), {}),
            vw = Object.keys(ww).filter((ww => dw[ww])).reduce(((dw, xw) => (dw[xw] = ww[xw], dw)), {});
          return this._receivedFeatureFlags({
            featureFlags: dw,
            featureFlagPayloads: vw
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ww, dw, xw) {
        var sw, Kw;
        const ow = (null == xw ? void 0 : xw.merge) && null !== (sw = this._prop("$enabled_feature_flags")) && void 0 !== sw ? sw : {},
          vw = (null == xw ? void 0 : xw.merge) && null !== (Kw = this._prop("$feature_flag_payloads")) && void 0 !== Kw ? Kw : {},
          Ow = yK(yK({}, ow), ww),
          Ww = yK(yK({}, vw), dw),
          Sw = {};
        for (const [Cw, Hw] of Object.entries(Ow)) Sw[Cw] = {
          key: Cw,
          enabled: Vo(Hw),
          variant: Io(Hw),
          reason: void 0,
          metadata: fx(null == Ww ? void 0 : Ww[Cw]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Ww[Cw]
          }
        };
        this._receivedFeatureFlags({
          flags: Sw
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ww = this._prop(Ww),
          dw = this._prop(Vw),
          xw = this._prop(Iw);
        if (!xw && !dw) return ww || {};
        const sw = Zv({}, ww || {}),
          Kw = [...new Set([...Object.keys(xw || {}), ...Object.keys(dw || {})])];
        for (const Ow of Kw) {
          var ow, vw;
          const ww = sw[Ow],
            Kw = null == dw ? void 0 : dw[Ow],
            Ww = fx(Kw) ? null !== (ow = null == ww ? void 0 : ww.enabled) && void 0 !== ow && ow : !!Kw,
            Sw = fx(Kw) ? null == ww ? void 0 : ww.variant : "string" == typeof Kw ? Kw : void 0,
            Cw = null == xw ? void 0 : xw[Ow],
            Hw = yK(yK({}, ww), {}, {
              enabled: Ww,
              variant: Ww ? null != Sw ? Sw : null == ww ? void 0 : ww.variant : void 0
            });
          Ww !== (null == ww ? void 0 : ww.enabled) && (Hw.original_enabled = null == ww ? void 0 : ww.enabled), Sw !== (null == ww ? void 0 : ww.variant) && (Hw.original_variant = null == ww ? void 0 : ww.variant), Cw && (Hw.metadata = yK(yK({}, null == ww ? void 0 : ww.metadata), {}, {
            payload: Cw,
            original_payload: null == ww || null === (vw = ww.metadata) || void 0 === vw ? void 0 : vw.payload
          })), sw[Ow] = Hw
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ww,
          overriddenPayloads: xw,
          finalDetails: sw
        }), this._override_warning = !0), sw
      }
      getAllFeatureFlags() {
        const ww = this.getFlagVariants(),
          dw = this.getFlagPayloads();
        return Object.keys(ww).map((xw => {
          const sw = ww[xw];
          return {
            key: xw,
            enabled: Vo(sw),
            variant: Io(sw),
            payload: no(dw[xw])
          }
        }))
      }
      getFlagVariants() {
        const ww = this._prop(mw),
          dw = this._prop(Vw);
        if (!dw) return ww || {};
        const xw = Zv({}, ww || {}),
          sw = Object.keys(dw);
        for (let Kw = 0; sw.length > Kw; Kw++) xw[sw[Kw]] = dw[sw[Kw]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ww,
          overriddenFlags: dw,
          finalFlags: xw
        }), this._override_warning = !0), xw
      }
      getFlagPayloads() {
        const ww = this._prop(nw),
          dw = this._prop(Iw);
        if (!dw) return ww || {};
        const xw = Zv({}, ww || {}),
          sw = Object.keys(dw);
        for (let Kw = 0; sw.length > Kw; Kw++) xw[sw[Kw]] = dw[sw[Kw]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ww,
          overriddenPayloads: dw,
          finalPayloads: xw
        }), this._override_warning = !0), xw
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((ww => {
          try {
            ww()
          } catch (ww) {
            this._logger.error("Error while running feature flags reloading callback", ww)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((ww => {
          this._pendingReloads.add(ww), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(ww, dw) {
        ww.forEach((ww => ww({
          status: dw
        }))), ww.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ww) {
        return this._reloadingHandlers.push(ww), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((dw => dw !== ww))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(ww) {
        this.$anon_distinct_id = ww
      }
      setReloadingPaused(ww) {
        this._reloadingDisabled = ww
      }
      resetFlagCallReported() {
        this._remove(tw)
      }
      _callFlagsEndpoint(ww) {
        var dw;
        this._clearDebouncer();
        const xw = this._client;
        if (!xw || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const sw = {
          token: xw.projectToken,
          distinct_id: xw.distinctId,
          groups: xw.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: yK(yK(yK({}, xw.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: xw.library.name,
            $lib_version: xw.library.version
          }),
          group_properties: this._prop(Dw),
          timezone: lW()
        };
        fx(xw.deviceId) || (sw.$device_id = xw.deviceId), ((null == ww ? void 0 : ww.disableFlags) || this._config.featureFlagsDisabled) && (sw.disable_flags = !0);
        const Kw = this._getValidEvaluationEnvironments();
        Kw.length && (sw.evaluation_contexts = Kw);
        const ow = this._getValidFlagKeys();
        fx(ow) || (sw.flag_keys = ow);
        const vw = this._config.onlyEvaluateSurveyFeatureFlags,
          Ow = "/flags/?v=2" + (vw ? "&only_evaluate_survey_feature_flags=true" : ""),
          Ww = this._requestGeneration,
          Cw = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Cw, this._requestInFlight = !0;
        const Hw = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          bw = ww => {
            var dw, xw;
            const Kw = null !== (dw = ww.json) && void 0 !== dw ? dw : {},
              ow = 200 !== ww.statusCode;
            if (this._requestInFlight = !1, Ww !== this._requestGeneration) return void Hw();
            if (this._trackStatusZeroReachability(ww.statusCode), ow || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), sw.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Cw, "skipped");
            this._flagsLoadedFromRemote = !ow;
            const Ow = [];
            ww.error ? Ow.push(ww.error instanceof Error && "AbortError" === ww.error.name ? "timeout" : ww.error instanceof Error ? Gb : "unknown_error") : 200 !== ww.statusCode && Ow.push(`api_error_${ww.statusCode}`), Kw.errorsWhileComputingFlags && Ow.push("errors_while_computing_flags");
            const bw = !!(null === (xw = Kw.quotaLimited) || void 0 === xw ? void 0 : xw.includes("feature_flags"));
            bw && Ow.push("quota_limited"), this._set({
              [Sw]: Ow
            }), bw ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : sw.disable_flags || this._receivedFeatureFlags(Kw, ow, {
              partialResponse: vw
            }), this._settleReloads(Cw, sw.disable_flags ? "skipped" : Ow.length || !Kw.flags && !Kw.featureFlags ? "error" : "loaded"), Hw()
          },
          mw = ww => {
            this._requestInFlight = !1, Ww === this._requestGeneration ? (this._set({
              [Sw]: [Gb]
            }), this._logger.error("Feature flag request failed", ww), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Cw, "error"), Hw()) : Hw()
          };
        let Yw = null !== (dw = this._config.requestMaxRetries) && void 0 !== dw ? dw : 1;
        const tw = () => Yw > 0 && Ww === this._requestGeneration,
          Mw = () => {
            if (Ww !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Cw, "skipped"), void Hw();
            try {
              xw.sendRequest(Ow, {
                target: "flags",
                method: "POST",
                body: sw,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ww => {
                if ((ww => zb.includes(ww.statusCode) || (ww => 0 === ww.statusCode && ww.error instanceof Error && "AbortError" === ww.error.name)(ww))(ww) && tw()) return Yw--, void setTimeout(Mw, 500);
                bw(ww)
              })).catch(mw)
            } catch (ww) {
              mw(ww)
            }
          };
        Mw()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return QW(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ww) {
        this._consecutiveStatusZeroFailures = RW(ww, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var xw;
        if (dw.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ww + Rb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const sw = this.getFeatureFlagResult(ww, dw);
        return null !== (xw = null == sw ? void 0 : sw.variant) && void 0 !== xw ? xw : null == sw ? void 0 : sw.enabled
      }
      getFeatureFlagDetails(ww) {
        return this.getFlagsWithDetails()[ww]
      }
      getFeatureFlagPayload(ww) {
        const dw = this.getFeatureFlagResult(ww, {
          send_event: !1
        });
        return null == dw ? void 0 : dw.payload
      }
      getFeatureFlagResult(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (dw.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ww + Rb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const xw = this.getFlagVariants(),
          sw = ww in xw,
          Kw = xw[ww],
          ow = this.getFlagPayloads()[ww],
          vw = String(Kw),
          Ow = this._prop("$feature_flag_request_id") || void 0,
          Ww = this._prop("$feature_flag_evaluated_at") || void 0;
        let Sw, Cw = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Hw;
          const ww = null === (Hw = this._client) || void 0 === Hw || null === (Hw = Hw.session) || void 0 === Hw ? void 0 : Hw.sessionId,
            dw = this._prop(Mw);
          ww && ww !== dw && (Cw = {}, Sw = ww)
        }
        if (!dw.send_event && "send_event" in dw) Sw && this._set({
          [tw]: Cw,
          [Mw]: Sw
        });
        else if (ww in Cw && Cw[ww].includes(vw)) Sw && this._set({
          [tw]: Cw,
          [Mw]: Sw
        });
        else {
          var bw, mw, Dw, Yw, nw, Vw, Iw, Nw, Pw, yw, Ew, fw, Jw;
          Nx(Cw[ww]) ? Cw[ww].push(vw) : Cw[ww] = [vw], this._set(yK({
            [tw]: Cw
          }, Sw ? {
            [Mw]: Sw
          } : {}));
          const dw = this.getFeatureFlagDetails(ww),
            xw = [...null !== (bw = this._prop("$feature_flag_errors")) && void 0 !== bw ? bw : []];
          fx(Kw) && xw.push("flag_missing");
          const sw = {
            $feature_flag: ww,
            $feature_flag_response: Kw,
            $feature_flag_payload: null != ow ? ow : null,
            $feature_flag_request_id: Ow,
            $feature_flag_evaluated_at: Ww,
            $feature_flag_bootstrapped_response: null !== (mw = null === (Dw = this._config.bootstrap) || void 0 === Dw || null === (Dw = Dw.featureFlags) || void 0 === Dw ? void 0 : Dw[ww]) && void 0 !== mw ? mw : null,
            $feature_flag_bootstrapped_payload: null !== (Yw = null === (nw = this._config.bootstrap) || void 0 === nw || null === (nw = nw.featureFlagPayloads) || void 0 === nw ? void 0 : nw[ww]) && void 0 !== Yw ? Yw : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          fx(null == dw || null === (Vw = dw.metadata) || void 0 === Vw ? void 0 : Vw.has_experiment) || (sw.$feature_flag_has_experiment = dw.metadata.has_experiment), fx(null == dw || null === (Iw = dw.metadata) || void 0 === Iw ? void 0 : Iw.version) || (sw.$feature_flag_version = dw.metadata.version);
          const Hw = null !== (Nw = null == dw || null === (Pw = dw.reason) || void 0 === Pw ? void 0 : Pw.description) && void 0 !== Nw ? Nw : null == dw || null === (yw = dw.reason) || void 0 === yw ? void 0 : yw.code;
          Hw && (sw.$feature_flag_reason = Hw), (null == dw || null === (Ew = dw.metadata) || void 0 === Ew ? void 0 : Ew.id) && (sw.$feature_flag_id = dw.metadata.id), fx(null == dw ? void 0 : dw.original_variant) && fx(null == dw ? void 0 : dw.original_enabled) || (sw.$feature_flag_original_response = fx(dw.original_variant) ? dw.original_enabled : dw.original_variant), (null == dw || null === (fw = dw.metadata) || void 0 === fw ? void 0 : fw.original_payload) && (sw.$feature_flag_original_payload = null == dw || null === (Jw = dw.metadata) || void 0 === Jw ? void 0 : Jw.original_payload), xw.length && (sw.$feature_flag_error = xw.join(",")), this._captureFeatureFlagCalled(sw)
        }
        return sw ? {
          key: ww,
          enabled: !!Kw,
          variant: "string" == typeof Kw ? Kw : void 0,
          payload: no(ow)
        } : void 0
      }
      _captureFeatureFlagCalled(ww) {
        try {
          var dw;
          null === (dw = this._client) || void 0 === dw || dw.capture("$feature_flag_called", ww)
        } catch (ww) {
          this._logger.error("Failed to capture feature flag call", ww)
        }
      }
      getRemoteConfigPayload(ww, dw) {
        this._getRemoteConfigPayload(ww, dw)
      }
      _getRemoteConfigPayload(ww, dw) {
        var xw = this;
        return Gx((function*() {
          const sw = xw._client;
          if (!sw) return;
          const Kw = {
              distinct_id: sw.distinctId,
              token: sw.projectToken,
              person_properties: {
                $lib: sw.library.name,
                $lib_version: sw.library.version
              }
            },
            ow = xw._getValidEvaluationEnvironments();
          ow.length && (Kw.evaluation_contexts = ow);
          const vw = xw._getValidFlagKeys();
          let Ow;
          fx(vw) || (Kw.flag_keys = vw);
          try {
            var Ww;
            const dw = null === (Ww = (yield sw.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Kw,
              compression: xw._config.compression,
              sentAt: "body",
              timeoutMs: xw._config.requestTimeoutMs
            })).json) || void 0 === Ww ? void 0 : Ww.featureFlagPayloads;
            Ow = (null == dw ? void 0 : dw[ww]) || void 0
          } catch (ww) {
            return void xw._logger.error("Remote config feature flag request failed", ww)
          }
          try {
            dw(Ow)
          } catch (ww) {
            xw._logger.error("Remote config feature flag callback failed", ww)
          }
        }))()
      }
      isFeatureEnabled(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (dw.fresh && !this._flagsLoadedFromRemote) return dw.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ww + Rb), dw.defaultValue;
        const xw = this.getFeatureFlag(ww, dw);
        return fx(xw) ? dw.defaultValue : !!xw
      }
      addFeatureFlagsHandler(ww) {
        this.featureFlagEventHandlers.push(ww)
      }
      removeFeatureFlagsHandler(ww) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((dw => dw !== ww))
      }
      receivedFeatureFlags(ww, dw, xw) {
        this._receivedFeatureFlags(ww, dw, xw)
      }
      _receivedFeatureFlags(ww, dw, xw) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const sw = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Kw = arguments.length > 4 ? arguments[4] : void 0,
            ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kb;
          const vw = ((ww, dw) => {
              const xw = ww.flags;
              if (xw) {
                const dw = Object.fromEntries(Object.keys(xw).map((ww => {
                    var dw;
                    return [ww, null !== (dw = xw[ww].variant) && void 0 !== dw ? dw : xw[ww].enabled]
                  }))),
                  sw = Object.fromEntries(Object.keys(xw).filter((ww => xw[ww].enabled)).filter((ww => {
                    var dw;
                    return !fx(null === (dw = xw[ww].metadata) || void 0 === dw ? void 0 : dw.payload)
                  })).map((ww => {
                    var dw;
                    return [ww, null === (dw = xw[ww].metadata) || void 0 === dw ? void 0 : dw.payload]
                  })));
                return yK(yK({}, ww), {}, {
                  featureFlags: dw,
                  featureFlagPayloads: sw
                })
              }
              return ww.featureFlags && dw.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ww
            })(ww, ow),
            Sw = vw.flags,
            Dw = vw.featureFlags,
            Yw = vw.featureFlagPayloads;
          if (!Dw) return;
          const tw = ww.requestId,
            Mw = ww.evaluatedAt;
          if (Nx(Dw)) {
            ow.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ww = {};
            if (Dw)
              for (let dw = 0; Dw.length > dw; dw++) ww[Dw[dw]] = !0;
            return {
              [Ow]: Dw,
              [mw]: ww,
              [bw]: !1
            }
          }
          let Vw = Dw,
            Iw = Yw,
            Nw = Sw;
          if (null == Kw ? void 0 : Kw.partialResponse) {
            const ww = Object.keys(Vw),
              Kw = Iw || {};
            Vw = yK(yK({}, dw), Vw), Iw = yK(yK({}, xw), Kw), ww.forEach((ww => {
              ww in Kw || null == Iw || delete Iw[ww]
            })), Nw = yK(yK({}, sw), Nw)
          } else if (ww.errorsWhileComputingFlags)
            if (Sw) {
              const ww = new Set(Object.keys(Sw).filter((ww => {
                var dw;
                return !(null === (dw = Sw[ww]) || void 0 === dw ? void 0 : dw.failed)
              })));
              Vw = yK(yK({}, dw), Object.fromEntries(Object.entries(Vw).filter((dw => {
                let [xw] = dw;
                return ww.has(xw)
              }))));
              const Kw = Object.fromEntries(Object.entries(Iw || {}).filter((dw => {
                let [xw] = dw;
                return ww.has(xw)
              })));
              Iw = yK(yK({}, xw), Kw), ww.forEach((ww => {
                ww in Kw || null == Iw || delete Iw[ww]
              })), Nw = yK(yK({}, sw), Object.fromEntries(Object.entries(Nw || {}).filter((dw => {
                let [xw] = dw;
                return ww.has(xw)
              }))))
            } else Vw = yK(yK({}, dw), Vw), Iw = yK(yK({}, xw), Iw), Nw = yK(yK({}, sw), Nw);
          return yK(yK({
            [Ow]: Object.keys(Zb(Vw)),
            [mw]: Vw || {},
            [nw]: Iw || {},
            [Ww]: Nw || {},
            [bw]: !0 === ww.minimalFlagCalledEvents
          }, tw ? {
            [Hw]: tw
          } : {}), Mw ? {
            [Cw]: Mw
          } : {})
        }(ww, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), xw, this._logger);
        if (sw)
          if (!1 === (null == xw ? void 0 : xw.persist)) {
            const ww = !fx(this._client.kv.get(mw));
            this._bootstrapState = sw, ww || this._set(sw)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(sw, ww, !!(null == xw ? void 0 : xw.partialResponse)), this._set(sw);
        else dw && this._fallBackToPersistedFlags();
        dw || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(dw)
      }
      override(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ww,
          suppressWarning: dw
        })
      }
      overrideFeatureFlags(ww) {
        this._overrideFeatureFlags(ww)
      }
      _overrideFeatureFlags(ww) {
        if (this._client) {
          if (!1 === ww) return this._remove([Vw, Iw]), this._fireFeatureFlagsCallbacks(), void Qb.info("All overrides cleared");
          if (Nx(ww)) return this._set({
            [Vw]: Fb(ww)
          }), this._fireFeatureFlagsCallbacks(), void Qb.info("Flag overrides set", {
            flags: ww
          });
          if (ww && "object" == typeof ww && ("flags" in ww || "payloads" in ww)) {
            var dw;
            const xw = ww;
            this._override_warning = Boolean(null !== (dw = xw.suppressWarning) && void 0 !== dw && dw);
            const sw = {},
              Kw = xw.flags,
              ow = xw.payloads;
            return Kw && (sw[Vw] = Nx(Kw) ? Fb(Kw) : Kw), ow && (sw[Iw] = ow), Object.keys(sw).length && this._set(sw), !1 === Kw && !1 === ow ? this._remove([Vw, Iw]) : !1 === Kw ? this._remove(Vw) : !1 === ow && this._remove(Iw), this._fireFeatureFlagsCallbacks(), !1 === Kw ? Qb.info("Flag overrides cleared") : Kw && Qb.info("Flag overrides set", {
              flags: Kw
            }), void(!1 === ow ? Qb.info("Payload overrides cleared") : ow && Qb.info("Payload overrides set", {
              payloads: ow
            }))
          }
          if (ww && "object" == typeof ww) return this._set({
            [Vw]: ww
          }), this._fireFeatureFlagsCallbacks(), void Qb.info("Flag overrides set", {
            flags: ww
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: ww
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(ww) {
        if (this.addFeatureFlagsHandler(ww), this._hasLoadedFlags) {
          const {
            flags: dw,
            flagVariants: xw
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ww(dw, xw)
          } catch (ww) {
            this._logger.error("Error while running feature flags callback", ww)
          }
        }
        return () => this.removeFeatureFlagsHandler(ww)
      }
      updateEarlyAccessFeatureEnrollment(ww, dw, xw) {
        var sw;
        const Kw = (this._prop("$early_access_features") || []).find((dw => dw.flagKey === ww)),
          ow = {
            [`$feature_enrollment/${ww}`]: dw
          },
          vw = {
            $feature_flag: ww,
            $feature_enrollment: dw,
            $set: ow
          };
        Kw && (vw.$early_access_feature_name = Kw.name), xw && (vw.$feature_enrollment_stage = xw);
        const Ww = yK(yK({}, this.getFlagVariants()), {}, {
          [ww]: dw
        });
        null === (sw = this._crossTabPersistence) || void 0 === sw || sw.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ww],
          $enabled_feature_flags: [ww],
          $stored_person_properties: Object.keys(ow)
        }), this._set({
          [Ow]: Object.keys(Zb(Ww)),
          [mw]: Ww,
          [Yw]: yK(yK({}, this._prop("$stored_person_properties") || {}), ow)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Sw;
          null === (Sw = this._client) || void 0 === Sw || Sw.capture("$feature_enrollment_update", vw)
        } catch (ww) {
          this._logger.error("Failed to capture early access feature enrollment", ww)
        }
      }
      getEarlyAccessFeatures(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = arguments.length > 2 ? arguments[2] : void 0;
        const sw = this._prop(vw);
        !sw || dw ? this._getEarlyAccessFeatures(ww, xw) : ww(sw)
      }
      _getEarlyAccessFeatures(ww, dw) {
        var xw = this;
        return Gx((function*() {
          const sw = xw._client;
          if (!sw) return;
          const Kw = dw ? `&${dw.map((ww=>`stage=${ww}`)).join("&")}` : "";
          let ow;
          try {
            const ww = yield sw.sendRequest(`/api/early_access_features/?token=${sw.projectToken}${Kw}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ww.json) return;
            ow = ww.json.earlyAccessFeatures, xw._set({
              [vw]: ow
            })
          } catch (ww) {
            return void xw._logger.error("Early access feature request failed", ww)
          }
          try {
            ww(ow)
          } catch (ww) {
            xw._logger.error("Early access feature callback failed", ww)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ww = this.getFlags(),
          dw = this.getFlagVariants();
        return {
          flags: ww.filter((ww => dw[ww])),
          flagVariants: Object.keys(dw).filter((ww => dw[ww])).reduce(((ww, xw) => (ww[xw] = dw[xw], ww)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ww) {
        this._rebuildEventProperties();
        const {
          flags: dw,
          flagVariants: xw
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((sw => {
          try {
            sw(dw, xw, {
              errorsLoading: ww
            })
          } catch (ww) {
            this._logger.error("Error while running feature flags callback", ww)
          }
        }))
      }
      setPersonPropertiesForFlags(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ww, dw)
      }
      _setPersonPropertiesForFlags(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xw = this._prop("$stored_person_properties") || {},
          sw = (null == ww ? void 0 : ww.$set) || ((null == ww ? void 0 : ww.$set_once) ? {} : ww),
          Kw = null == ww ? void 0 : ww.$set_once,
          ow = {};
        if (Kw)
          for (const vw in Kw)({}).hasOwnProperty.call(Kw, vw) && (vw in xw || (ow[vw] = Kw[vw]));
        this._set({
          [Yw]: yK(yK(yK({}, xw), ow), sw)
        }), dw && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xw = yK({}, this._prop("$stored_person_properties") || {});
        ww.forEach((ww => {
          delete xw[ww]
        })), this._set({
          [Yw]: xw
        }), dw && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Yw), ww && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xw = this._prop("$stored_group_properties") || {},
          sw = yK({}, xw);
        for (const Kw of Object.keys(ww)) sw[Kw] = yK(yK({}, xw[Kw]), ww[Kw]);
        this._set({
          [Dw]: sw
        }), dw && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ww) {
        if (ww) {
          const dw = this._prop("$stored_group_properties") || {};
          this._set({
            [Dw]: yK(yK({}, dw), {}, {
              [ww]: {}
            })
          })
        } else this._remove(Dw)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Sw"), this._settleReloads(this._activeReloads, "Sw"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Bb = ev("[FeatureFlags]");
    var Lb = class {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ww, dw)
      }
      update(ww, dw) {
        this._snapshot = ((ww, dw) => {
          var xw, sw, Kw, ow, vw, Ow, Ww, Sw;
          return {
            bootstrap: {
              featureFlags: null !== (xw = null === (sw = ww.bootstrap) || void 0 === sw ? void 0 : sw.featureFlags) && void 0 !== xw ? xw : void 0,
              featureFlagPayloads: null !== (Kw = null === (ow = ww.bootstrap) || void 0 === ow ? void 0 : ow.featureFlagPayloads) && void 0 !== Kw ? Kw : void 0
            },
            remoteRequestsDisabled: dw,
            featureFlagsDisabled: !!ww.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ww.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ww.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ww.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (vw = ww.remote_config_refresh_interval_ms) && void 0 !== vw ? vw : 3e5,
            idleRefreshBackoff: fx(ww.remote_config_refresh_interval_ms),
            requestTimeoutMs: ww.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Ow = ww.feature_flag_request_max_retries) && void 0 !== Ow ? Ow : 1),
            compression: ww.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Ww = null !== (Sw = ww.evaluation_contexts) && void 0 !== Sw ? Sw : ww.evaluation_environments) && void 0 !== Ww ? Ww : [],
            flagKeys: Nx(ww.flag_keys) ? ww.flag_keys : void 0
          }
        })(ww, dw), !ww.evaluation_environments || ww.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Bb.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), fx(ww.flag_keys) || Nx(ww.flag_keys) || Bb.error("Invalid flag_keys found:", ww.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const gb = ww => rx(ww) && ("RangeError" === ww.name && 0 === ww.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ww.name && "too much recursion" === ww.message),
      wm = ev("[Error tracking]"),
      dm = "webkit-masked-url:",
      xm = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      sm = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", dm],
      Km = ["__firefox__", "__gCrWeb"],
      om = "Refusing to render web experiment since the viewer is a likely bot",
      Om = {
        icontains: (ww, dw) => dw.toLowerCase().indexOf(ww.toLowerCase()) > -1,
        not_icontains: (ww, dw) => -1 === dw.toLowerCase().indexOf(ww.toLowerCase()),
        regex: (ww, dw) => OH(dw, ww),
        not_regex: (ww, dw) => !OH(dw, ww),
        exact: (ww, dw) => dw === ww,
        is_not: (ww, dw) => dw !== ww
      },
      Wm = ev("[Conversations]"),
      Sm = "Conversations not available yet.";

    function Cm(ww, dw) {
      var xw, sw, Kw, ow, vw, Ow, Ww;
      const Sw = null !== (xw = null == ww ? void 0 : ww.flushIntervalMs) && void 0 !== xw ? xw : 3e3,
        Cw = null !== (sw = null == ww ? void 0 : ww.maxBufferSize) && void 0 !== sw ? sw : 100,
        Hw = (null == dw ? void 0 : dw.consoleCapture) ? void 0 : null !== (Kw = null == ww ? void 0 : ww.maxLogsPerInterval) && void 0 !== Kw ? Kw : 1e3,
        bw = fx(Hw) ? Math.max(Cw, 2048) : Math.max(Cw, Hw),
        mw = yK(yK({}, function() {
          let ww = "",
            dw = "";
          try {
            var xw;
            const sw = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Kw = null == sw || null === (xw = sw.navigator) || void 0 === xw ? void 0 : xw.userAgent;
            Kw && ([ww, dw] = xK(Kw))
          } catch (ww) {}
          return function(ww, dw) {
            const xw = function(ww) {
              if (ww) return {}.hasOwnProperty.call(Jv, ww) ? Jv[ww] : ww
            }(ww);
            return yK(yK({}, xw ? {
              "os.name": xw
            } : {}), dw ? {
              "os.version": dw
            } : {})
          }(ww, dw)
        }()), null == ww ? void 0 : ww.resourceAttributes);
      return {
        serviceName: null !== (ow = null !== (vw = null == mw ? void 0 : mw["service.name"]) && void 0 !== vw ? vw : null == ww ? void 0 : ww.serviceName) && void 0 !== ow ? ow : null == dw ? void 0 : dw.serviceNameDefault,
        serviceVersion: null !== (Ow = null == mw ? void 0 : mw["service.version"]) && void 0 !== Ow ? Ow : null == ww ? void 0 : ww.serviceVersion,
        environment: null !== (Ww = null == mw ? void 0 : mw["deployment.environment"]) && void 0 !== Ww ? Ww : null == ww ? void 0 : ww.environment,
        resourceAttributes: mw,
        beforeSend: null == ww ? void 0 : ww.beforeSend,
        flushIntervalMs: Sw,
        maxBufferSize: Cw,
        maxQueueSize: bw,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Sw,
        maxLogsPerInterval: Hw,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Hm = ["debug", "log", "warn", "error", "info"],
      bm = ww => {
        for (; null == ww ? void 0 : ww.__rrweb_original__;) ww = ww.__rrweb_original__;
        return ww
      },
      mm = "console",
      Dm = "__posthogHandledLogsRequestError",
      Ym = (ww, dw) => {
        const xw = ww instanceof Error ? ww : new Error(dw);
        return xw[Dm] = !0, xw
      },
      tm = ww => !!ww && "object" == typeof ww && !0 === ww[Dm];
    var cm = class {
      get _coreLogger() {
        var ww = this;
        return yK(yK({}, this._logger), {}, {
          error: function() {
            for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
            xw.some(tm) || ww._logger.error(...xw)
          }
        })
      }
      constructor(ww, dw) {
        var xw;
        this._configSource = ww, this._getSdkContext = dw, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = ev("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ww, dw;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ww = this._core) || void 0 === ww || ww.onReconnect(), null === (dw = this._consoleCore) || void 0 === dw || dw.onReconnect())
        }, this._isLogsEnabled = !!(null === (xw = ww.get()) || void 0 === xw ? void 0 : xw.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (sw) {
            this._window = void 0
          }
          this._window && (xO(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ww, dw, xw, sw) {
        this._listenForReconnect();
        const Kw = Cm(this._configSource.get(), xw);
        return [new uv(this._createHost(ww, dw), Kw, this._coreLogger, (() => this._getSdkContext()), (ww => ww()), void 0, sw), Kw]
      }
      _getCore() {
        const ww = this._configSource.get();
        var dw;
        return this._core && this._resolvedFrom === ww || (null === (dw = this._core) || void 0 === dw || dw.reset(), this._resolvedFrom = ww, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ww => {
          this._queue = ww
        }))), this._core
      }
      _getConsoleCore() {
        const ww = this._configSource.get();
        var dw;
        return this._consoleCore && this._consoleResolvedFrom === ww || (null === (dw = this._consoleCore) || void 0 === dw || dw.reset(), this._consoleResolvedFrom = ww, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ww => {
          this._consoleQueue = ww
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, mm)), this._consoleCore
      }
      setup(ww) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ww, this._logger = ww.logger.createLogger("[logs]"), Jb(ww.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ww)
        }))
      }
      _finishSetup(ww) {
        var dw;
        this._listenForReconnect(), (null === (dw = this._configSource.get()) || void 0 === dw ? void 0 : dw.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ww.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let xw = !1;
        const sw = ww.onRemoteConfig((ww => {
          var dw;
          xw = ww.ok && !0 === (null === (dw = ww.config.logs) || void 0 === dw ? void 0 : dw.captureConsoleLogs), this.onRemoteConfig(ww)
        }));
        this._disposed ? sw.dispose() : (this._remoteConfigSubscription = sw, xw || this.loadIfEnabled())
      }
      dispose() {
        var ww, dw, xw, sw, Kw, ow, vw;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ww = this._remoteConfigSubscription) || void 0 === ww || ww.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (dw = this._window) || void 0 === dw || dw.removeEventListener("online", this._onReconnect), null === (xw = this._consoleLogsDispose) || void 0 === xw || xw.call(this), this._consoleLogsDispose = void 0, null === (sw = this._core) || void 0 === sw || sw.clearQueue(), null === (Kw = this._consoleCore) || void 0 === Kw || Kw.clearQueue(), null === (ow = this._core) || void 0 === ow || ow.reset(), null === (vw = this._consoleCore) || void 0 === vw || vw.reset())
      }
      onRemoteConfig(ww) {
        var dw, xw;
        if (this._disposed) return;
        const sw = ww.ok ? null === (dw = ww.config.logs) || void 0 === dw ? void 0 : dw.captureConsoleLogs : void 0;
        Ux(sw) ? this._stopRecorderStartedByPersistedHint() : (null === (xw = this._client) || void 0 === xw || xw.kv.set(this._configSource.captureHintKey, !!sw), sw ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ww, dw, xw, sw;
        this._stopConsoleRecorder(), null === (ww = this._core) || void 0 === ww || ww.clearQueue(), this._queue = [], null === (dw = this._core) || void 0 === dw || dw.reset(), null === (xw = this._consoleCore) || void 0 === xw || xw.clearQueue(), this._consoleQueue = [], null === (sw = this._consoleCore) || void 0 === sw || sw.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ww) {
        !this._disposed && this._client && this._getCore().captureLog(ww)
      }
      captureConsoleLog(ww) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ww)
      }
      captureBufferedConsoleLog(ww, dw, xw) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ww, {
          context: dw,
          occurredAtMs: xw
        })
      }
      _onOptOut() {
        var ww;
        this._stopConsoleRecorder(), null === (ww = this._consoleCore) || void 0 === ww || ww.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var ww, dw = this;
        if (this._isRecordingConsole || !(null === (ww = this._window) || void 0 === ww ? void 0 : ww.console)) return;
        const xw = Cm(this._configSource.get()).maxBufferSize;
        let sw = !0;
        this._consoleRecorderUnpatchers.push((() => {
          sw = !1
        }));
        for (const Kw of Hm) {
          let ow;
          try {
            ow = bm(this._window.console[Kw])
          } catch (ww) {
            continue
          }
          ow && this._consoleRecorderUnpatchers.push(Sb(this._window.console, Kw, (ww => {
            const vw = function() {
              for (var ow = arguments.length, vw = new Array(ow), Ow = 0; Ow < ow; Ow++) vw[Ow] = arguments[Ow];
              try {
                sw && dw._recordConsoleEntry(Kw, vw, xw)
              } catch (Kw) {}
              return ww.apply(dw._window.console, vw)
            };
            return vw.__rrweb_original__ = ow, vw
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ww, dw, xw) {
        var sw;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== dw.length)
          if (null === (sw = this._client) || void 0 === sw ? void 0 : sw.canCapture) {
            if (xw > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ww,
                  args: dw,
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
          for (const ww of this._consoleRecorderUnpatchers) ww();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const ww = this._consoleBuffer;
        return this._stopConsoleRecorder(), ww
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (ww, dw) => this.captureLog({
            body: ww,
            level: "trace",
            attributes: dw
          }),
          debug: (ww, dw) => this.captureLog({
            body: ww,
            level: "debug",
            attributes: dw
          }),
          info: (ww, dw) => this.captureLog({
            body: ww,
            level: "info",
            attributes: dw
          }),
          warn: (ww, dw) => this.captureLog({
            body: ww,
            level: "warn",
            attributes: dw
          }),
          error: (ww, dw) => this.captureLog({
            body: ww,
            level: "error",
            attributes: dw
          }),
          fatal: (ww, dw) => this.captureLog({
            body: ww,
            level: "fatal",
            attributes: dw
          })
        }), this._capture_logger
      }
      flushLogs(ww) {
        this._client && (ww ? this._flushViaTransport(ww) : (this._core && this._core.flush().catch((ww => this._logFlushError(ww))), this._consoleCore && this._consoleCore.flush().catch((ww => this._logFlushError(ww)))))
      }
      flush() {
        var ww = this;
        return Gx((function*() {
          var dw, xw;
          const sw = null === (dw = ww._core) || void 0 === dw ? void 0 : dw.flush().catch((dw => ww._logFlushError(dw))),
            Kw = null === (xw = ww._consoleCore) || void 0 === xw ? void 0 : xw.flush().catch((dw => ww._logFlushError(dw)));
          yield sw, yield Kw
        }))()
      }
      _logFlushError(ww) {
        tm(ww) || this._logger.error("PostHog logs flush failed:", ww)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ww = this._getConsoleLoader();
        if (ww) {
          this._isLoading = !0;
          try {
            ww(((ww, dw) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ww || !dw) this._logger.error("Could not load logs script", ww), this._stopConsoleRecorder();
                else {
                  const ww = this._takeConsoleBuffer();
                  this._consoleLogsDispose = dw.initialize(this._client), this._isLoaded = !0, ww.length > 0 && dw.replay(this._client, ww)
                }
            }))
          } catch (ww) {
            throw this._isLoading = !1, ww
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ww, dw) {
        const xw = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !xw.canCapture
          },
          getPersistedProperty: dw => dw === Hx.LogsQueue ? ww() : void 0,
          setPersistedProperty(ww, xw) {
            ww === Hx.LogsQueue && dw(null != xw ? xw : [])
          },
          _sendLogsBatch: ww => this._sendLogsBatch(ww),
          getLibraryId: () => xw.library.name,
          getLibraryVersion: () => xw.library.version
        }
      }
      _sendLogsBatch(ww) {
        return new Promise((dw => {
          if (QW(this._consecutiveStatusZeroFailures, 3)) return void dw({
            kind: "fatal",
            error: Ym(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let xw = !1;
          const sw = ww => {
              xw || (xw = !0, clearTimeout(Kw), dw(ww))
            },
            Kw = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), sw({
                kind: "retry-later",
                error: Ym(void 0, "logs request timed out")
              })
            }), 9e4),
            ow = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ww,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ww => {
            var dw;
            const xw = ww.statusCode;
            this._trackEndpointReachability(xw, ow), xw >= 200 && 300 > xw ? sw({
              kind: "ok"
            }) : 413 === xw ? sw({
              kind: "too-large"
            }) : 0 !== xw && 408 !== xw && 429 !== xw && 500 > xw ? sw({
              kind: "fatal",
              error: new Error(`logs request failed with status ${xw}`)
            }) : 0 === xw ? (ww.error || this._logger.warn("Logs request failed before receiving an HTTP response"), sw({
              kind: "retry-later",
              error: Ym(ww.error, "logs request failed before receiving an HTTP response")
            })) : sw({
              kind: "retry-later",
              error: null !== (dw = ww.error) && void 0 !== dw ? dw : new Error(`logs request failed with status ${xw}`)
            })
          }), (ww => {
            sw({
              kind: "retry-later",
              error: ww
            })
          }))
        }))
      }
      _trackEndpointReachability(ww, dw) {
        (0 !== ww || dw) && (this._consecutiveStatusZeroFailures = RW(ww, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ww) {
        this._queue.length > 0 && this._drainQueueViaTransport(ww, this._queue, this._resolvedConfig, this._client.library.name, (ww => {
          this._queue = ww
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ww, this._consoleQueue, this._consoleResolvedConfig, mm, (ww => {
          this._consoleQueue = ww
        }))
      }
      _drainQueueViaTransport(ww, dw, xw, sw, Kw) {
        if (0 === dw.length) return;
        const ow = dw.map((ww => ww.record));
        Kw([]);
        const vw = Av(ow, av(xw, this._client.library.name, this._client.library.version), sw, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: vw,
          compression: "best-available",
          transport: ww,
          timeoutMs: 6e4
        }).catch((ww => this._logFlushError(ww)))
      }
    };
    const Mm = ev("[NetworkMetrics]"),
      nm = () => {
        var ww;
        return (null == gd || null === (ww = gd.performance) || void 0 === ww ? void 0 : ww.now) ? gd.performance.now() : Date.now()
      },
      Vm = {
        "http:": 80,
        "https:": 443
      },
      Im = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Nm = (ww, dw) => {
        var xw;
        const sw = String(dw);
        return {
          method: String(ww).toUpperCase(),
          url: (null === (xw = eW(sw)) || void 0 === xw ? void 0 : xw.href) || sw
        }
      },
      Pm = function(ww, dw, xw, sw, Kw, ow) {
        let vw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Ow, Ww;
          const Sw = Kw();
          if (!Sw) return;
          const Cw = xw || void 0,
            Hw = nm() - sw,
            bw = eW(dw.url);
          if (bw && "http:" !== bw.protocol && "https:" !== bw.protocol) return;
          const mw = {
              url: (null == bw ? void 0 : bw.href) || dw.url,
              method: dw.method
            },
            Dw = Px(Sw.name) ? Sw.name(mw) : Jx(Sw.name) ? Sw.name : "http.client.request.duration";
          if (!Dw) return;
          const Yw = vw && !Cw ? void 0 : ((ww, dw) => ww ? 400 > ww ? void 0 : String(ww) : (null == dw ? void 0 : dw.name) || "_OTHER")(Cw, ow),
            tw = yK(yK(yK(yK(yK({}, (ww => {
              const dw = Im.has(ww) ? ww : "_OTHER";
              return yK({
                "http.request.method": dw
              }, "_OTHER" === dw && ww !== dw ? {
                "http.request.method_original": ww
              } : {})
            })(mw.method)), bw ? (ww => {
              return {
                "server.address": ww.hostname.startsWith("[") && ww.hostname.endsWith("]") ? ww.hostname.slice(1, -1) : ww.hostname,
                "server.port": Number(ww.port) || Vm[ww.protocol],
                "url.scheme": ww.protocol.slice(0, -1),
                "url.template": (dw = ww.pathname, dw.split("/").map((ww => (ww => /^\d+$/.test(ww) || ww.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ww))(ww) ? ":id" : ww)).join("/"))
              };
              var dw
            })(bw) : {}), Cw ? {
              "http.response.status_code": Cw
            } : {}), Yw ? {
              "error.type": Yw
            } : {}), null === (Ow = Sw.attributes) || void 0 === Ow ? void 0 : Ow.call(Sw, mw, {
              status: Cw,
              durationMs: Hw
            }));
          null === (Ww = ww.metrics) || void 0 === Ww || Ww.histogram(Dw, Hw, {
            unit: "ms",
            attributes: tw
          })
        } catch (ww) {
          Mm.error("Failed to record network metric", ww)
        }
      },
      ym = () => {},
      Em = (ww, dw) => Px(null == gd ? void 0 : gd.fetch) ? Sb(gd, "fetch", (xw => function() {
        for (var sw = arguments.length, Kw = new Array(sw), ow = 0; ow < sw; ow++) Kw[ow] = arguments[ow];
        const vw = nm(),
          Ow = xw.apply(this, Kw);
        if (!dw()) return Ow;
        try {
          var Ww, Sw, Cw;
          const [xw, sw] = Kw, ow = Nm(null !== (Ww = null !== (Sw = null == sw ? void 0 : sw.method) && void 0 !== Sw ? Sw : null == xw ? void 0 : xw.method) && void 0 !== Ww ? Ww : "GET", null !== (Cw = null == xw ? void 0 : xw.url) && void 0 !== Cw ? Cw : xw);
          return Ow.then((xw => (Pm(ww, ow, null == xw ? void 0 : xw.status, vw, dw, void 0, !0), xw)), (xw => {
            throw Pm(ww, ow, void 0, vw, dw, xw), xw
          }))
        } catch (ww) {
          return Mm.error("Failed to observe fetch", ww), Ow
        }
      })) : ym,
      fm = (ww, dw) => {
        var xw;
        const sw = null == gd || null === (xw = gd.XMLHttpRequest) || void 0 === xw ? void 0 : xw.prototype;
        if (!sw) return ym;
        const Kw = new WeakMap,
          ow = Sb(sw, "open", (ww => function() {
            for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
            try {
              (() => EC.has(this))() || Kw.set(this, Nm(xw[0], xw[1]))
            } catch (ww) {
              Mm.error("Failed to observe XHR open", ww)
            }
            return ww.apply(this, xw)
          })),
          vw = Sb(sw, "send", (xw => function() {
            let sw;
            try {
              const xw = Kw.get(this);
              if (xw && dw()) {
                const Kw = nm();
                sw = () => {
                  this.removeEventListener("loadend", sw), Pm(ww, xw, this.status, Kw, dw)
                }, xO(this, "loadend", sw)
              }
            } catch (ww) {
              Mm.error("Failed to observe XHR send", ww)
            }
            try {
              for (var ow = arguments.length, vw = new Array(ow), Ow = 0; Ow < ow; Ow++) vw[Ow] = arguments[Ow];
              return xw.apply(this, vw)
            } catch (ww) {
              throw sw && this.removeEventListener("loadend", sw), ww
            }
          }));
        return () => {
          ow(), vw()
        }
      },
      Jm = new WeakMap,
      pm = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Tm = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Um(ww) {
      if (ww) return !0 === ww ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ww.intent,
        model: !1 !== ww.model
      }
    }

    function im(ww, dw) {
      return {}.hasOwnProperty.call(ww, dw)
    }

    function am(ww, dw) {
      const xw = Object.create(ww);
      return dw && Object.defineProperty(xw, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: dw
      }), xw
    }

    function Am(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Jx(ww)) return;
      const sw = ww.trim();
      return sw ? (xw ? function(ww, dw) {
        return function(ww) {
          return ww.length >= 10240 && (jo.test(ww) || function(ww) {
            const dw = uo.exec(ww);
            if (!dw) return !1;
            let xw;
            try {
              xw = decodeURIComponent(ww.slice(dw[0].length))
            } catch (ww) {
              return !1
            }
            return ro.test(xw.replace(/[\r\n]/g, ""))
          }(ww) || qo.test(ww) && ho.test(ww))
        }(ww) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ww, dw, xw) {
          const sw = 4 * xw.maxStringLength;
          if (ww.length > sw) {
            const Kw = dw(ww.slice(0, function(ww, dw) {
              let xw = dw;
              for (; xw > 0 && !zo.test(ww[xw - 1]);) xw--;
              return xw
            }(ww, sw)));
            if (Kw.length >= 2 * xw.maxStringLength) return Kw + xw.truncationSuffix
          }
          return dw(ww)
        }(ww, (ww => function(ww) {
          return Yv(ww, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ww) {
          let dw = ww.replace(Lo, " ");
          return dw = dw.replace(go, Ao), dw = dw.replace(wv, Ao), dw = dw.replace(dv, `$1${Ao}`), dw = dw.replace(sv, Mv), dw = dw.replace(xv, Ao), dw = dw.replace(ov, `$1${Ao}`), dw = dw.replace(vv, `$1${Ao}`), dw
        }(tv(ww)))), dw)
      }(sw, Tm) : sw).slice(0, dw) : void 0
    }

    function jm(ww) {
      try {
        return yx(ww) && !0 === ww.isError
      } catch (ww) {
        return !1
      }
    }
    const hm = {
        featureFlags: class extends Xb {
          constructor(ww) {
            const dw = new Lb(ww.config, ww._shouldDisableFlags());
            super(dw), this.name = EH, this._instance = ww, this._mutableConfigSource = dw
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ww, dw) {
            this._mutableConfigSource.update(ww, dw), this._onConfigUpdated()
          }
        }
      },
      qm = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var ww;
            return !!(null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww ? void 0 : ww.isStarted)
          }
          get status() {
            var ww, dw;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ww = null === (dw = this._lazyLoadedSessionRecording) || void 0 === dw ? void 0 : dw.status) && void 0 !== ww ? ww : this._recordingStatus
          }
          constructor(ww) {
            if (this._instance = ww, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = tb, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ww, dw;
                if (!(null == xx ? void 0 : xx.visibilityState) || "visible" === xx.visibilityState) return !0;
                const xw = null == gd || null === (ww = gd.performance) || void 0 === ww || null === (dw = ww.getEntriesByType) || void 0 === dw ? void 0 : dw.call(ww, "visibility-state");
                return !(null == xw ? void 0 : xw.length) || xw.some((ww => "visible" === ww.name))
              })(), this._onVisibilityChange = () => {
                var ww, dw;
                "visible" === (null == xx ? void 0 : xx.visibilityState) && (this._documentWasEverVisible = !0, null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || null === (dw = ww.setDocumentWasEverVisible) || void 0 === dw || dw.call(ww, !0))
              }, !this._instance.sessionManager) throw Mb.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == xx ? void 0 : xx.addEventListener) && xO(xx, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ww = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var dw;
            this._sessionRecordingDisposed = !0, null == xx || null === (dw = xx.removeEventListener) || void 0 === dw || dw.call(xx, "visibilitychange", this._onVisibilityChange), ww ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ww;
            const dw = !!(null === (ww = this._instance.get_property("$session_recording_remote_config")) || void 0 === ww ? void 0 : ww.enabled),
              xw = !this._config.disable_session_recording,
              sw = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return gd && dw && xw && !sw
          }
          startIfEnabledOrStop(ww) {
            var dw;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (dw = this._lazyLoadedSessionRecording) || void 0 === dw ? void 0 : dw.isStarted)) return;
            const xw = !fx(Object.assign) && !fx(Array.from);
            this._isRecordingEnabled && xw ? (this._lazyLoadAndStart(ww), Mb.info("starting")) : (this._recordingStatus = tb, this.stopRecording())
          }
          _lazyLoadAndStart(ww) {
            var dw, xw;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = cb), (null == Cx || null === (dw = Cx.__PosthogExtensions__) || void 0 === dw || null === (dw = dw.rrweb) || void 0 === dw ? void 0 : dw.record) && (null === (xw = Cx.__PosthogExtensions__) || void 0 === xw ? void 0 : xw.initSessionRecording)) this._onScriptLoaded(ww);
              else {
                var sw, Kw;
                const dw = this._instance.sessionManager;
                null === (sw = Cx.__PosthogExtensions__) || void 0 === sw || null === (Kw = sw.loadExternalDependency) || void 0 === Kw || Kw.call(sw, this._instance, this._scriptName, (xw => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === dw) return xw ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Mb.error("could not load recorder", xw)) : void this._onScriptLoaded(ww);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ww, dw;
            null === (ww = this._persistFlagsOnSessionListener) || void 0 === ww || ww.call(this), this._persistFlagsOnSessionListener = void 0, null === (dw = this._lazyLoadedSessionRecording) || void 0 === dw || dw.stop()
          }
          _discardRecording() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var dw, xw;
            null === (dw = this._persistFlagsOnSessionListener) || void 0 === dw || dw.call(this), this._persistFlagsOnSessionListener = void 0, null === (xw = this._lazyLoadedSessionRecording) || void 0 === xw || xw.discard({
              discardProducerEvents: ww
            })
          }
          _resetSampling() {
            var ww, dw;
            null === (ww = this._persistence) || void 0 === ww || ww.unregister("$session_is_sampled"), null === (dw = this._persistence) || void 0 === dw || dw.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ww, dw) {
            if (Ux(ww)) return null;
            const xw = ix(ww) ? ww : parseFloat(ww);
            return "number" != typeof(sw = xw) || !Number.isFinite(sw) || 0 > sw || sw > 1 ? (Mb.warn(`${dw} must be between 0 and 1. Ignoring invalid value:`, ww), null) : xw;
            var sw
          }
          _persistRemoteConfig(ww) {
            if (this._persistence) {
              var dw, xw;
              const sw = this._persistence,
                Kw = () => {
                  var dw;
                  const xw = !1 === ww.sessionRecording ? void 0 : ww.sessionRecording,
                    Kw = this._validateSampleRate(null === (dw = this._config.session_recording) || void 0 === dw ? void 0 : dw.sampleRate, "session_recording.sampleRate"),
                    ow = this._validateSampleRate(null == xw ? void 0 : xw.sampleRate, "remote config sampleRate"),
                    vw = null != Kw ? Kw : ow;
                  Ux(vw) && this._resetSampling();
                  const Ow = null == xw ? void 0 : xw.minimumDurationMilliseconds;
                  sw.register({
                    [ew]: yK(yK({
                      cache_timestamp: Date.now(),
                      enabled: !!xw
                    }, xw), {}, {
                      networkPayloadCapture: yK({
                        capturePerformance: ww.capturePerformance
                      }, null == xw ? void 0 : xw.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == xw ? void 0 : xw.recordCanvas,
                        fps: null == xw ? void 0 : xw.canvasFps,
                        quality: null == xw ? void 0 : xw.canvasQuality
                      },
                      sampleRate: vw,
                      minimumDurationMilliseconds: fx(Ow) ? null : Ow,
                      endpoint: null == xw ? void 0 : xw.endpoint,
                      triggerMatchType: null == xw ? void 0 : xw.triggerMatchType,
                      masking: null == xw ? void 0 : xw.masking,
                      urlTriggers: null == xw ? void 0 : xw.urlTriggers,
                      version: null == xw ? void 0 : xw.version,
                      triggerGroups: null == xw ? void 0 : xw.triggerGroups
                    })
                  })
                };
              Kw(), null === (dw = this._persistFlagsOnSessionListener) || void 0 === dw || dw.call(this), this._persistFlagsOnSessionListener = null === (xw = this._instance.sessionManager) || void 0 === xw ? void 0 : xw.onSessionId(Kw)
            }
          }
          onRemoteConfig(ww) {
            const dw = ww.ok ? ww.config : void 0;
            return dw && "sessionRecording" in dw ? !1 === dw.sessionRecording ? (this._persistRemoteConfig(dw), void this._discardRecording()) : (this._persistRemoteConfig(dw), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Ad]: !0
            }), Mb.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var xw;
            (null === (xw = this._lazyLoadedSessionRecording) || void 0 === xw ? void 0 : xw.log) ? this._lazyLoadedSessionRecording.log(ww, dw): Mb.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ww, dw;
            const xw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.get_property(ew);
            return (null == xw || null === (dw = xw.scriptConfig) || void 0 === dw ? void 0 : dw.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ww = this._instance.get_property(ew);
            if (!ww) return !1;
            let dw;
            try {
              dw = "object" == typeof ww ? ww : JSON.parse(ww)
            } catch (ww) {
              return Mb.warn("persisted remote config for session recording is invalid and will be ignored", ww), !1
            }
            return !Ux(dw.cache_timestamp) && 36e5 >= Date.now() - dw.cache_timestamp
          }
          _onScriptLoaded(ww) {
            var dw, xw, sw;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (dw = Cx.__PosthogExtensions__) || void 0 === dw ? void 0 : dw.initSessionRecording)) return Mb.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Ud]: !0
              });
              var Kw;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Kw = Cx.__PosthogExtensions__) || void 0 === Kw ? void 0 : Kw.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Mb.info("persisted remote config is stale, requesting fresh config before starting"), void new eS(this._instance).load()
              }
              this._recordingStatus = cb, null === (xw = (sw = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === xw || xw.call(sw, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ww)
            } else this._recordingStatus = tb
          }
          onRRwebEmit(ww) {
            var dw, xw;
            null === (dw = this._lazyLoadedSessionRecording) || void 0 === dw || null === (xw = dw.onRRwebEmit) || void 0 === xw || xw.call(dw, ww)
          }
          overrideLinkedFlag() {
            var ww, dw;
            this._lazyLoadedSessionRecording || null === (dw = this._persistence) || void 0 === dw || dw.register({
              $replay_override_linked_flag: !0
            }), null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || ww.overrideLinkedFlag()
          }
          overrideSampling() {
            var ww, dw;
            this._lazyLoadedSessionRecording || null === (dw = this._persistence) || void 0 === dw || dw.register({
              $replay_override_sampling: !0
            }), null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || ww.overrideSampling()
          }
          overrideTrigger(ww) {
            var dw, xw;
            this._lazyLoadedSessionRecording || null === (xw = this._persistence) || void 0 === xw || xw.register({
              ["url" === ww ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (dw = this._lazyLoadedSessionRecording) || void 0 === dw || dw.overrideTrigger(ww)
          }
          get sdkDebugProperties() {
            var ww;
            const dw = {};
            for (const sw of nb) {
              var xw;
              const ww = null === (xw = this._instance.sessionPersistence) || void 0 === xw ? void 0 : xw.get_property(sw);
              fx(ww) || (dw[sw] = ww)
            }
            return yK(yK({}, dw), (null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww ? void 0 : ww.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ww, dw) {
            var xw;
            return !!(null === (xw = this._lazyLoadedSessionRecording) || void 0 === xw ? void 0 : xw.tryAddCustomEvent(ww, dw))
          }
          flushBeforeIdentityReset() {
            var ww, dw;
            null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || null === (dw = ww.flushBeforeIdentityReset) || void 0 === dw || dw.call(ww)
          }
        }
      },
      um = {
        autocapture: class extends Kb {
          constructor(ww) {
            super(new ob(ww)), this.instance = ww
          }
        },
        historyAutocapture: class {
          constructor(ww) {
            this._isFlushingPageview = !1, this._instance = ww, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const ww = this._getCaptureOptions();
            return !!(ww.path || ww.search || this._shouldCaptureHashChanges(ww))
          }
          startIfEnabled() {
            this.isEnabled && (zv.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, zv.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            gd && gd.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ww) {
            var dw;
            if (!gd || (null === (dw = gd.history[ww]) || void 0 === dw ? void 0 : dw.__posthog_wrapped__)) return;
            const xw = this;
            Sb(gd.history, ww, (dw => function(sw, Kw, ow) {
              var vw;
              xw._isUrlChanging(ow) && xw._flushPendingPageview(), dw.call(this, sw, Kw, ow), xw._capturePageview(ww, !xw._isFlushingPageview && "popstate" !== (null == gd || null === (vw = gd.event) || void 0 === vw ? void 0 : vw.type))
            }))
          }
          _getCurrentLocation() {
            const ww = null == gd ? void 0 : gd.location;
            if (null == ww ? void 0 : ww.pathname) return {
              pathname: ww.pathname,
              search: ww.search,
              hash: ww.hash
            }
          }
          _getCaptureOptions() {
            const ww = this._instance.config.capture_pageview;
            return "history_change" === ww ? {
              path: !0
            } : yx(ww) ? ww : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ww) {
            const dw = this._getCaptureOptions(),
              xw = this._lastLocation;
            return !(!xw || !(dw.path && ww.pathname !== xw.pathname || dw.search && ww.search !== xw.search || this._shouldCaptureHashChanges(dw) && ww.hash !== xw.hash))
          }
          _capturePageview(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              dw || this._flushPendingPageview();
              const xw = this._getCurrentLocation();
              if (!xw) return;
              if (this._hasLocationChanged(xw)) {
                const xw = () => this._instance.capture(Zd, {
                  navigation_type: ww
                });
                dw ? (this._pendingPageview = xw, Promise.resolve().then((() => this._flushPendingPageview()))) : xw()
              }
              this._lastLocation = xw
            } catch (dw) {
              zv.error(`Error capturing ${ww} pageview`, dw)
            }
          }
          _isUrlChanging(ww) {
            var dw, xw;
            return !(Ux(ww) || !gd) && (null === (dw = eW(String(ww))) || void 0 === dw ? void 0 : dw.href) !== (null === (xw = gd.location) || void 0 === xw ? void 0 : xw.href)
          }
          _flushPendingPageview() {
            const ww = this._pendingPageview;
            if (ww) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ww()
              } catch (ww) {
                zv.error("Error capturing deferred pageview", ww)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const ww = () => {
              this._capturePageview("popstate")
            };
            xO(gd, "popstate", ww), this._popstateListener = () => {
              gd && gd.removeEventListener("popstate", ww)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ww = () => {
              this._capturePageview("hashchange")
            };
            xO(gd, "hashchange", ww), this._hashchangeListener = () => {
              gd && gd.removeEventListener("hashchange", ww)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ww) {
            var dw;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ww, this._enabledServerSide = !!(null === (dw = this.instance.persistence) || void 0 === dw ? void 0 : dw.props[hw]), this.rageclicks = new gH(ww.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ww = 5e3;
            return yx(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ww = this._config.capture_heatmaps.flush_interval_milliseconds), ww
          }
          get isEnabled() {
            return Ux(this._config.capture_heatmaps) ? Ux(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Vb.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ww;
              clearInterval(null !== (ww = this._flushInterval) && void 0 !== ww ? ww : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const dw = ww.config;
            if (!("heatmaps" in dw)) return;
            const xw = !!dw.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [hw]: xw
            }), this._enabledServerSide = xw, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ww = this._buffer;
            return this._buffer = void 0, ww
          }
          _onDeadClick(ww) {
            Ib(ww.originalEvent) && this._onClick(ww.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == xx ? void 0 : xx.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            gd && xx && (this._flushHandler = this._flush.bind(this), xO(gd, Fd, this._flushHandler), this._onClickHandler = ww => this._onClick(ww || (null == gd ? void 0 : gd.event)), xO(xx, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ww => this._onMouseMove(ww || (null == gd ? void 0 : gd.event)), xO(xx, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new pW(this.instance, fW, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), xO(xx, Nw, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ww;
            gd && xx && (this._flushHandler && gd.removeEventListener(Fd, this._flushHandler), this._onClickHandler && xx.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && xx.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && xx.removeEventListener(Nw, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ww = this._deadClicksCapture) || void 0 === ww || ww.stop(), this._initialized = !1)
          }
          _getProperties(ww, dw) {
            const xw = this.instance.scrollManager.scrollY(),
              sw = this.instance.scrollManager.scrollX(),
              Kw = this.instance.scrollManager.scrollElement(),
              ow = function(ww, dw, xw) {
                let sw = ww;
                for (; sw && hO(sw) && !qO(sw, "body");) {
                  if (sw === xw) return !1;
                  let Ow;
                  try {
                    var Kw, ow, vw;
                    Ow = null === (Kw = null !== (ow = null === (vw = sw.ownerDocument) || void 0 === vw ? void 0 : vw.defaultView) && void 0 !== ow ? ow : gd) || void 0 === Kw ? void 0 : Kw.getComputedStyle(sw).position
                  } catch (ww) {
                    return !1
                  }
                  if (Yx(dw, Ow)) return !0;
                  sw = XO(sw)
                }
                return !1
              }(eO(ww), ["fixed", "sticky"], Kw);
            return {
              x: ww.clientX + (ow ? 0 : sw),
              y: ww.clientY + (ow ? 0 : xw),
              target_fixed: ow,
              type: dw
            }
          }
          _onClick(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var xw;
            if (jO(ww.target) || !Ib(ww)) return;
            const sw = this._getProperties(ww, dw);
            (null === (xw = this.rageclicks) || void 0 === xw ? void 0 : xw.isRageClick(ww.clientX, ww.clientY, (new Date).getTime())) && WW(eO(ww), this.instance.config.rageclick) && this._capture(yK(yK({}, sw), {}, {
              type: "rageclick"
            })), this._capture(sw)
          }
          _onMouseMove(ww) {
            !jO(ww.target) && Ib(ww) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ww, "mousemove"))
            }), 500))
          }
          _capture(ww) {
            if (!gd) return;
            const dw = this._config.disable_capture_url_hashes ? tK(gd.location.href) : gd.location.href,
              xw = this._config.custom_personal_data_properties,
              sw = this._config.mask_personal_data_properties ? [...XW, ...xw || []] : [],
              Kw = FW(dw, sw, LW);
            this._buffer = this._buffer || {}, this._buffer[Kw] || (this._buffer[Kw] = []), this._buffer[Kw].push(ww)
          }
          _flush() {
            this._buffer && !Ex(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: pW,
        webVitalsAutocapture: class {
          constructor(ww) {
            var dw;
            this._instance = ww, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", yK({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ww, dw) => yK(yK({}, ww), {}, {
                [`$web_vitals_${dw.name}_event`]: yK({}, dw),
                [`$web_vitals_${dw.name}_value`]: dw.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ww => {
              var dw;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Ux(null == ww ? void 0 : ww.name) || Ux(null == ww ? void 0 : ww.value)) return void Hb.error("Invalid metric received", ww);
              const xw = "string" == typeof ww.navigationURL ? ww.navigationURL : void 0,
                sw = this._maskedURL(xw);
              if (fx(sw)) return;
              const Kw = ix(ww.navigationId) || "string" == typeof ww.navigationId ? `navigation:${ww.navigationId}` : `url:${sw}`;
              if (this._maxAllowedValue && ww.value >= this._maxAllowedValue) return void Hb.error("Ignoring metric with value >= " + this._maxAllowedValue, ww);
              this._buffer.navigationKey !== Kw && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), fx(this._buffer.navigationKey) && (this._buffer.navigationKey = Kw, this._buffer.url = sw), this._buffer.firstMetricTimestamp = fx(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const ow = null === (dw = this._instance.sessionManager) || void 0 === dw ? void 0 : dw.checkAndGetSessionAndWindowId(!0),
                vw = yK(yK(yK({}, ww), xw ? {
                  navigationURL: sw
                } : {}), {}, {
                  $current_url: sw,
                  timestamp: Date.now()
                });
              if (delete vw.entries, yx(ww.attribution) && this.attributionMetrics.indexOf(ww.name) > -1) {
                const dw = {};
                for (const xw of Yb) {
                  const sw = "url" === xw && "string" == typeof ww.attribution[xw] ? this._maskedURL(ww.attribution[xw]) : ww.attribution[xw];
                  fx(sw) || (dw[xw] = sw)
                }
                vw.attribution = dw
              } else delete vw.attribution;
              fx(ow) || (vw.$session_id = ow.sessionId, vw.$window_id = ow.windowId), this._buffer.metrics.push(vw), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ww, dw, xw, sw, Kw = !1;
              const ow = Cx.__PosthogExtensions__,
                vw = null == ow ? void 0 : ow.postHogWebVitalsCallbacksByFlavor,
                Ow = (null == vw ? void 0 : vw[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && fx(vw) ? null == ow ? void 0 : ow.postHogWebVitalsCallbacks : void 0);
              if (!fx(Ow)) {
                const ow = Ow.withoutAttribution,
                  vw = this.attributionMetrics;
                Kw = !fx(ow), ww = vw.indexOf("LCP") > -1 ? Ow.onLCP : (null == ow ? void 0 : ow.onLCP) || Ow.onLCP, dw = vw.indexOf("CLS") > -1 ? Ow.onCLS : (null == ow ? void 0 : ow.onCLS) || Ow.onCLS, xw = vw.indexOf("FCP") > -1 ? Ow.onFCP : (null == ow ? void 0 : ow.onFCP) || Ow.onFCP, sw = vw.indexOf("INP") > -1 ? Ow.onINP : (null == ow ? void 0 : ow.onINP) || Ow.onINP
              }
              if (!(ww && dw && xw && sw)) return void Hb.error("web vitals callbacks not loaded - not starting");
              const Ww = {
                  reportSoftNavs: this.useSoftNavs
                },
                Sw = Kw && this.attributionMetrics.indexOf("INP") > -1 ? yK(yK({}, Ww), {}, {
                  includeProcessedEventEntries: !1
                }) : Ww;
              this.allowedMetrics.indexOf("LCP") > -1 && ww(this._addToBuffer.bind(this), Ww), this.allowedMetrics.indexOf("CLS") > -1 && dw(this._addToBuffer.bind(this), Ww), this.allowedMetrics.indexOf("FCP") > -1 && xw(this._addToBuffer.bind(this), Ww), this.allowedMetrics.indexOf("INP") > -1 && sw(this._addToBuffer.bind(this), Sw), this._initialized = !0
            }, this._enabledServerSide = !!(null === (dw = this._instance.persistence) || void 0 === dw ? void 0 : dw.props[lw]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ww, dw;
            const xw = yx(this._perfConfig) ? null === (ww = this._perfConfig) || void 0 === ww ? void 0 : ww.web_vitals_allowed_metrics : void 0;
            return Ux(xw) ? (null === (dw = this._instance.persistence) || void 0 === dw ? void 0 : dw.props.$web_vitals_allowed_metrics) || mb : xw
          }
          get flushToCaptureTimeoutMs() {
            return (yx(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ww = yx(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Ax(ww) ? ww ? mb : [] : Nx(ww) ? ww : Db
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ww = yx(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ww && ww
          }
          get _maxAllowedValue() {
            const ww = yx(this._perfConfig) && ix(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : bb;
            return ww > 0 && 6e4 >= ww ? bb : ww
          }
          get isEnabled() {
            const ww = null == sx ? void 0 : sx.protocol;
            if ("http:" !== ww && "https:" !== ww) return Hb.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const dw = yx(this._perfConfig) ? this._perfConfig.web_vitals : Ax(this._perfConfig) ? this._perfConfig : void 0;
            return Ax(dw) ? dw : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Hb.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const dw = ww.config;
            if (!("capturePerformance" in dw)) return;
            const xw = yx(dw.capturePerformance) && !!dw.capturePerformance.web_vitals,
              sw = yx(dw.capturePerformance) ? dw.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [lw]: xw
            }), this._instance.persistence.register({
              [zw]: sw
            })), this._enabledServerSide = xw, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ww) {
            var dw;
            const xw = Cx.__PosthogExtensions__,
              sw = this._callbackFlavor,
              Kw = null == xw ? void 0 : xw.postHogWebVitalsCallbacksByFlavor;
            (null == Kw ? void 0 : Kw[sw]) || "web-vitals" === sw && fx(Kw) && (null == xw ? void 0 : xw.postHogWebVitalsCallbacks) ? ww() : null == xw || null === (dw = xw.loadExternalDependency) || void 0 === dw || dw.call(xw, this._instance, sw, (dw => {
              dw ? Hb.error("failed to load script", dw) : ww()
            }))
          }
          _maskedURL(ww) {
            const dw = ww || (null == gd ? void 0 : gd.location.href);
            if (!dw) return void Hb.error("Could not determine current URL");
            const xw = this._instance.config.disable_capture_url_hashes ? tK(dw) : dw,
              sw = this._instance.config.custom_personal_data_properties,
              Kw = this._instance.config.mask_personal_data_properties ? [...XW, ...sw || []] : [];
            return FW(xw, Kw, LW)
          }
        }
      },
      rm = {
        exceptionObserver: class {
          constructor(ww) {
            var dw;
            this._startCapturing = () => {
              var ww;
              if (!gd || !this.isEnabled || !(null === (ww = Cx.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.errorWrappingFunctions)) return;
              const dw = Cx.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                xw = Cx.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                sw = Cx.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = dw(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = xw(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = sw(this.captureException.bind(this)))
              } catch (ww) {
                vb.error("failed to start", ww), this._stopCapturing()
              }
            }, this._instance = ww, this._remoteEnabled = !!(null === (dw = this._instance.persistence) || void 0 === dw ? void 0 : dw.props[qw]), this._rateLimiter = new Lx(yK(yK({}, function() {
              let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var dw, xw, sw, Kw;
              return {
                refillRate: null !== (dw = null !== (xw = ww.exceptionRateLimiterRefillRate) && void 0 !== xw ? xw : ww.__exceptionRateLimiterRefillRate) && void 0 !== dw ? dw : 1,
                bucketSize: null !== (sw = null !== (Kw = ww.exceptionRateLimiterBucketSize) && void 0 !== Kw ? Kw : ww.__exceptionRateLimiterBucketSize) && void 0 !== sw ? sw : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: vb
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ww = this._instance.config.capture_exceptions;
            let dw = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return yx(ww) ? dw = yK(yK({}, dw), ww) : (fx(ww) ? this._remoteEnabled : ww) && (dw = yK(yK({}, dw), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), dw
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (vb.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ww) {
            var dw, xw, sw;
            (null === (dw = Cx.__PosthogExtensions__) || void 0 === dw ? void 0 : dw.errorWrappingFunctions) ? ww(): null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (sw = xw.loadExternalDependency) || void 0 === sw || sw.call(xw, this._instance, "exception-autocapture", (dw => {
              if (dw) return vb.error("failed to load script", dw);
              ww()
            }))
          }
          _stopCapturing() {
            var ww, dw, xw;
            null === (ww = this._unwrapOnError) || void 0 === ww || ww.call(this), this._unwrapOnError = void 0, null === (dw = this._unwrapUnhandledRejection) || void 0 === dw || dw.call(this), this._unwrapUnhandledRejection = void 0, null === (xw = this._unwrapConsoleError) || void 0 === xw || xw.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const dw = ww.config;
            "autocaptureExceptions" in dw && (this._remoteEnabled = !!dw.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [qw]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ww) {
            try {
              var dw, xw, sw;
              const Kw = null !== (dw = null == ww || null === (xw = ww.$exception_list) || void 0 === xw || null === (xw = xw[0]) || void 0 === xw ? void 0 : xw.type) && void 0 !== dw ? dw : "Exception";
              if (this._rateLimiter.consumeRateLimit(Kw)) return void vb.info("Skipping exception capture because of client rate limiting.", {
                exception: Kw
              });
              null === (sw = this._instance.exceptions) || void 0 === sw || sw.sendExceptionEvent(ww)
            } catch (ww) {}
          }
        },
        exceptions: class {
          constructor(ww) {
            var dw, xw;
            this._suppressionRules = [], this._errorPropertiesBuilder = new iK([new wo, new Ho, new so, new xo, new So, new Wo, new oo, new Co], function(ww) {
              for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
              return function(dw) {
                let sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Kw = [],
                  ow = dw.split("\n"),
                  vw = Math.min(ow.length, sw + 1e3),
                  Ow = [];
                for (let Cw = sw; vw > Cw; Cw++) {
                  const dw = ow[Cw];
                  if (dw.length > 1024) continue;
                  const sw = eK.test(dw) ? dw.replace(eK, "$1") : dw;
                  if (!sw.match(/\S*Error: /)) {
                    for (const dw of xw) {
                      const xw = dw(sw, ww);
                      if (xw) {
                        Kw.push(xw);
                        const ww = FK(Kw);
                        if (ww) {
                          for (let dw = Ow.length - 1; dw >= 0; dw--) {
                            const xw = Ow[dw];
                            if (ww.start >= xw.start + xw.length) break;
                            Ow.pop()
                          }
                          Ow.push(ww)
                        }
                        break
                      }
                    }
                    if (LK(Kw, Ow) >= 50) break
                  }
                }
                const Ww = [...Ow].sort(((ww, dw) => dw.start - ww.start)),
                  Sw = Ww[Ww.length - 1];
                if (Sw) {
                  const ww = XK(Kw, Sw);
                  Kw.splice(Sw.start - ww, ww);
                  for (const dw of Ww) dw.start -= ww
                }
                for (const ww of Ww) ZK(Kw, ww);
                return Ow.some((ww => 0 === ww.start && Kw.length === ww.length)) && function(ww) {
                    const dw = ww.map((ww => `${ww.function}|${ww.filename}|${ww.lineno}|${ww.colno}|${ww.module}`));
                    let xw = 0;
                    for (let sw = 1; dw.length > sw; sw++) gK(dw, sw, xw) && (xw = sw);
                    ww.push(...ww.splice(0, xw))
                  }(Kw),
                  function(ww) {
                    if (!ww.length) return [];
                    const dw = Array.from(ww);
                    return dw.reverse(), dw.slice(0, 50).map((ww => {
                      return yK(yK({}, ww), {}, {
                        filename: ww.filename || (xw = dw, xw[xw.length - 1] || {}).filename,
                        function: ww.function || "?"
                      });
                      var xw
                    }))
                  }(Kw)
              }
            }("web:javascript", kK, zK)), this._instance = ww, this._suppressionRules = null !== (dw = null === (xw = this._instance.persistence) || void 0 === xw ? void 0 : xw.get_property("$error_tracking_suppression_rules")) && void 0 !== dw ? dw : [], this._exceptionStepsConfig = to(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new co(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = to(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ww) {
            var dw, xw, sw;
            if (!ww.ok) return;
            const Kw = ww.config;
            if (!("errorTracking" in Kw)) return;
            const ow = null !== (dw = null === (xw = Kw.errorTracking) || void 0 === xw ? void 0 : xw.suppressionRules) && void 0 !== dw ? dw : [],
              vw = null === (sw = Kw.errorTracking) || void 0 === sw ? void 0 : sw.captureExtensionExceptions;
            this._suppressionRules = ow, this._instance.persistence && this._instance.persistence.register({
              [uw]: this._suppressionRules,
              [rw]: vw
            })
          }
          get _captureExtensionExceptions() {
            var ww;
            const dw = !!this._instance.get_property(rw),
              xw = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ww = null != xw ? xw : dw) && void 0 !== ww && ww
          }
          buildProperties(ww, dw) {
            return this._errorPropertiesBuilder.buildFromUnknown(ww, {
              syntheticException: null == dw ? void 0 : dw.syntheticException,
              mechanism: {
                handled: null == dw ? void 0 : dw.handled
              }
            })
          }
          addExceptionStep(ww, dw) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Jx(ww) || 0 === ww.trim().length) return void wm.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: xw,
                droppedKeys: sw
              } = function(ww) {
                if (!ww) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const dw = [];
                return {
                  sanitizedProperties: Object.keys(ww).reduce(((xw, sw) => Do.has(sw) ? (dw.push(sw), xw) : (xw[sw] = ww[sw], xw)), {}),
                  droppedKeys: dw
                }
              }(this._coerceExceptionStepProperties(dw));
              sw.length > 0 && wm.warn("Ignoring reserved exception step fields", {
                droppedKeys: sw
              }), this._exceptionStepsBuffer.add(yK({
                [bo]: ww,
                [mo]: (new Date).toISOString()
              }, xw))
            } catch (ww) {
              wm.error("Failed to add exception step. Ignoring breadcrumb.", ww)
            }
          }
          sendExceptionEvent(ww) {
            try {
              const dw = ww.$exception_list;
              if (this._isExceptionList(dw)) {
                if (this._matchesSuppressionRule(dw)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void wm.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(dw)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void wm.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(dw)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void wm.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(dw)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void wm.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const xw = this._exceptionStepsConfig.enabled && Ux(ww.$exception_steps) ? this._addBufferedExceptionSteps(ww) : ww,
                sw = function() {
                  if ("u" > typeof process) {
                    var ww;
                    const dw = null === (ww = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ww ? void 0 : ww.trim();
                    if (dw) return dw
                  }
                  const dw = globalThis._posthogReleaseId;
                  return "string" == typeof dw && dw.length > 0 ? dw : void 0
                }();
              sw && (xw.$release_id = sw);
              try {
                const ww = this._instance.capture("$exception", xw, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ww && this._exceptionStepsBuffer.clear(), ww
              } catch (ww) {
                return gb(ww) || wm.error("Failed to capture exception event. Dropping this exception.", ww), void this._exceptionStepsBuffer.clear()
              }
            } catch (ww) {
              return void(gb(ww) || wm.error("Failed to process exception event. Ignoring this exception.", ww))
            }
          }
          _addBufferedExceptionSteps(ww) {
            try {
              const dw = this._exceptionStepsBuffer.getAttachable();
              return 0 === dw.length ? ww : yK(yK({}, ww), {}, {
                $exception_steps: dw
              })
            } catch (Kw) {
              return wm.error("Failed to read buffered exception steps. Capturing exception without steps.", Kw), ww
            }
          }
          _addDroppedExceptionStep(ww) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [bo]: ww,
              [mo]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ww) {
            return yx(ww) ? yK({}, ww) : {}
          }
          _getExceptionStepsConfig() {
            var ww, dw;
            return null !== (ww = null === (dw = this._instance.config.error_tracking) || void 0 === dw ? void 0 : dw.exception_steps) && void 0 !== ww ? ww : {}
          }
          _matchesSuppressionRule(ww) {
            if (0 === ww.length) return !1;
            try {
              const dw = ww.reduce(((ww, dw) => {
                let {
                  type: xw,
                  value: sw
                } = dw;
                return Jx(xw) && xw.length > 0 && ww.$exception_types.push(xw), Jx(sw) && sw.length > 0 && ww.$exception_values.push(sw), ww
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ww => {
                const xw = ww.values.map((ww => {
                  const xw = SH[ww.operator],
                    sw = dw[ww.key];
                  if (!xw || !sw) return !1;
                  const Kw = Nx(ww.value) ? ww.value : [ww.value];
                  return Kw.length > 0 && xw(Kw, sw)
                }));
                return "OR" === ww.type ? xw.some(Boolean) : xw.every(Boolean)
              }))
            } catch (ww) {
              return wm.warn("Failed to evaluate suppression rules. Capturing the exception.", ww), !1
            }
          }
          _isExtensionException(ww) {
            const dw = ww.flatMap((ww => {
                var dw, xw;
                return null !== (dw = null === (xw = ww.stacktrace) || void 0 === xw ? void 0 : xw.frames) && void 0 !== dw ? dw : []
              })),
              xw = dw.filter((ww => {
                let {
                  filename: dw
                } = ww;
                return !!dw && sm.some((ww => dw.startsWith(ww)))
              }));
            return 0 !== xw.length && (!xw.every((ww => {
              let {
                filename: dw
              } = ww;
              return !!dw && dw.startsWith(dm)
            })) || ww.some((ww => {
              let {
                type: dw,
                value: xw
              } = ww;
              return "NoResponse" === dw || Jx(xw) && xm.some((ww => {
                let {
                  value: dw,
                  exact: sw
                } = ww;
                return sw ? xw === dw : xw.includes(dw)
              }))
            })) && !dw.some((ww => {
              let {
                in_app: dw,
                filename: xw
              } = ww;
              return dw && !(null == xw ? void 0 : xw.startsWith(dm))
            })))
          }
          _isInjectedBrowserScriptException(ww) {
            return ww.some((ww => {
              let {
                value: dw
              } = ww;
              return Jx(dw) && Km.some((ww => dw.includes(ww)))
            }))
          }
          _isPostHogException(ww) {
            if (ww.length > 0) {
              var dw, xw, sw, Kw;
              const ow = null !== (dw = null === (xw = ww[0].stacktrace) || void 0 === xw ? void 0 : xw.frames) && void 0 !== dw ? dw : [],
                vw = ow[ow.length - 1];
              return null !== (sw = null == vw || null === (Kw = vw.filename) || void 0 === Kw ? void 0 : Kw.includes("posthog.com/static")) && void 0 !== sw && sw
            }
            return !1
          }
          _isExceptionList(ww) {
            return !Ux(ww) && Nx(ww)
          }
        }
      },
      lm = yK({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(ww) {
            this._productTourManager = null, this._cachedTours = null, this._instance = ww
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const dw = ww.config;
            if ("productTours" in dw) {
              var xw, sw;
              if (this._persistence && this._persistence.register({
                  [Qw]: !!dw.productTours
                }), !Pb(this._instance)) return !this._productTourManager && Ux(null === (xw = this._persistence) || void 0 === xw ? void 0 : xw.props.ph_product_tours) || Nb.info("product tours disabled; stopping and clearing cached tours"), null === (sw = this._productTourManager) || void 0 === sw || sw.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Pb(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ww) {
            var dw, xw, sw;
            (null === (dw = Cx.__PosthogExtensions__) || void 0 === dw ? void 0 : dw.generateProductTours) ? ww(): null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (sw = xw.loadExternalDependency) || void 0 === sw || sw.call(xw, this._instance, "product-tours", (dw => {
              dw ? Nb.error("Could not load product tours script", dw) : ww()
            }))
          }
          _startProductTours() {
            var ww;
            !this._productTourManager && (null === (ww = Cx.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.generateProductTours) && (this._productTourManager = Cx.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Nx(this._cachedTours) && !dw) return void ww(this._cachedTours, {
              isLoaded: !0
            });
            const xw = this._persistence;
            if (xw) {
              const sw = xw.props[bd];
              if (Nx(sw) && !dw) return this._cachedTours = sw, void ww(sw, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: dw => {
                if (!Pb(this._instance)) return void ww([], {
                  isLoaded: !0
                });
                const sw = dw.statusCode;
                if (200 !== sw || !dw.json) {
                  const xw = `Product Tours API could not be loaded, status: ${sw}`;
                  return 0 === sw ? dw.error || Nb.warn(xw) : Nb.error(xw), void ww([], {
                    isLoaded: !1,
                    error: xw
                  })
                }
                const Kw = Nx(dw.json.product_tours) ? dw.json.product_tours : [];
                this._cachedTours = Kw, xw && xw.register({
                  [bd]: Kw
                }), ww(Kw, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ww) {
            Ux(this._productTourManager) ? ww([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ww)
          }
          showProductTour(ww) {
            var dw;
            null === (dw = this._productTourManager) || void 0 === dw || dw.showTourById(ww)
          }
          previewTour(ww) {
            this._productTourManager ? this._productTourManager.previewTour(ww) : this._loadScript((() => {
              var dw;
              this._startProductTours(), null === (dw = this._productTourManager) || void 0 === dw || dw.previewTour(ww)
            }))
          }
          dismissProductTour() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.nextStep()
          }
          previousStep() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.previousStep()
          }
          clearCache() {
            var ww;
            this._cachedTours = null, null === (ww = this._persistence) || void 0 === ww || ww.unregister("ph_product_tours")
          }
          resetTour(ww) {
            var dw;
            null === (dw = this._productTourManager) || void 0 === dw || dw.resetTour(ww)
          }
          resetAllTours() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.resetAllTours()
          }
          cancelPendingTour(ww) {
            var dw;
            null === (dw = this._productTourManager) || void 0 === dw || dw.cancelPendingTour(ww)
          }
        }
      }, hm),
      km = {
        siteApps: class {
          constructor(ww) {
            this._instance = ww, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ww, dw) {
            if (!dw) return;
            const xw = this.globalsForEvent(dw);
            this._bufferedInvocations.push(xw), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ww;
            return null === (ww = Cx._POSTHOG_REMOTE_CONFIG) || void 0 === ww || null === (ww = ww[this._instance.config.token]) || void 0 === ww ? void 0 : ww.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const ww = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                ww(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(ww) {
            var dw, xw, sw, Kw, ow, vw, Ow;
            if (!ww) throw new Error("Event payload is required");
            const Ww = {},
              Sw = this._instance.get_property("$groups") || [],
              Cw = this._instance.get_property("$stored_group_properties") || {};
            for (const [mw, Dw] of Object.entries(Cw)) Ww[mw] = {
              id: Sw[mw],
              type: mw,
              properties: Dw
            };
            const {
              $set_once: Hw,
              $set: bw
            } = ww;
            return {
              event: yK(yK({}, ao(ww, yb)), {}, {
                properties: yK(yK(yK({}, ww.properties), bw ? {
                  $set: yK(yK({}, null !== (dw = null === (xw = ww.properties) || void 0 === xw ? void 0 : xw.$set) && void 0 !== dw ? dw : {}), bw)
                } : {}), Hw ? {
                  $set_once: yK(yK({}, null !== (sw = null === (Kw = ww.properties) || void 0 === Kw ? void 0 : Kw.$set_once) && void 0 !== sw ? sw : {}), Hw)
                } : {}),
                elements_chain: null !== (ow = null === (vw = ww.properties) || void 0 === vw ? void 0 : vw.$elements_chain) && void 0 !== ow ? ow : "",
                distinct_id: null === (Ow = ww.properties) || void 0 === Ow ? void 0 : Ow.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Ww
            }
          }
          _prepareElementForSiteApp(ww) {
            var dw;
            const xw = null === (dw = ww.tagName) || void 0 === dw ? void 0 : dw.toLowerCase();
            return "style" === xw && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ww) || (Eb.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === xw && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ww) || (Eb.error("prepare_external_dependency_script returned null"), null) : ww
          }
          _patchSiteAppElementInsertionMethods() {
            var ww, dw, xw, sw, Kw, ow, vw, Ow;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Ww = null == xx ? void 0 : xx.defaultView,
              Sw = null == Ww || null === (ww = Ww.Node) || void 0 === ww ? void 0 : ww.prototype;
            if (!Ww || !Sw) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Cw = [],
              Hw = this,
              bw = new WeakSet,
              mw = (ww, dw, xw) => {
                if (!(null == ww ? void 0 : ww[dw])) return;
                const sw = ww[dw];
                ww[dw] = xw(sw), Cw.push((() => {
                  ww[dw] = sw
                }))
              },
              Dw = ww => {
                if (bw.has(ww)) return ww;
                const dw = Hw._prepareElementForSiteApp(ww);
                return dw && bw.add(dw), dw
              },
              Yw = ww => ww.map((ww => "string" == typeof ww ? ww : Dw(ww))).filter((ww => !Tx(ww)));
            return mw(Sw, "appendChild", (ww => function(dw) {
              const xw = Dw(dw);
              return xw ? ww.call(this, xw) : dw
            })), mw(Sw, "insertBefore", (ww => function(dw, xw) {
              const sw = Dw(dw);
              return sw ? ww.call(this, sw, xw) : dw
            })), mw(Sw, "replaceChild", (ww => function(dw, xw) {
              const sw = Dw(dw);
              return sw ? ww.call(this, sw, xw) : xw
            })), [null === (dw = Ww.Element) || void 0 === dw ? void 0 : dw.prototype, null === (xw = Ww.Document) || void 0 === xw ? void 0 : xw.prototype, null === (sw = Ww.DocumentFragment) || void 0 === sw ? void 0 : sw.prototype].forEach((ww => {
              mw(ww, "append", (ww => function() {
                for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
                return ww.apply(this, Yw(xw))
              })), mw(ww, "prepend", (ww => function() {
                for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
                return ww.apply(this, Yw(xw))
              }))
            })), [null === (Kw = Ww.Element) || void 0 === Kw ? void 0 : Kw.prototype, null === (ow = Ww.CharacterData) || void 0 === ow ? void 0 : ow.prototype, null === (vw = Ww.DocumentType) || void 0 === vw ? void 0 : vw.prototype].forEach((ww => {
              mw(ww, "before", (ww => function() {
                for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
                return ww.apply(this, Yw(xw))
              })), mw(ww, "after", (ww => function() {
                for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
                return ww.apply(this, Yw(xw))
              })), mw(ww, "replaceWith", (ww => function() {
                for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
                const Kw = Yw(xw);
                return xw.length && !Kw.length ? void 0 : ww.apply(this, Kw)
              }))
            })), mw(null === (Ow = Ww.Element) || void 0 === Ow ? void 0 : Ow.prototype, "insertAdjacentElement", (ww => function(dw, xw) {
              const sw = Dw(xw);
              return sw ? ww.call(this, dw, sw) : null
            })), this._restoreSiteAppElementPatches = () => {
              Cw.forEach((ww => ww())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ww = !1;
            return () => {
              var dw;
              ww || (ww = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (dw = this._restoreSiteAppElementPatches) || void 0 === dw || dw.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ww) {
            let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const xw = this._patchSiteAppElementInsertionMethods();
            try {
              const sw = ww(xw);
              return dw && xw(), sw
            } catch (ww) {
              throw xw(), ww
            }
          }
          setupSiteApp(ww) {
            const dw = this.apps[ww.id],
              xw = () => {
                var xw;
                !dw.errored && this._bufferedInvocations.length && (Eb.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ww.id}`), this._bufferedInvocations.forEach((ww => this._runWithPreparedSiteAppElements((() => {
                  var xw;
                  return null === (xw = dw.processEvent) || void 0 === xw ? void 0 : xw.call(dw, ww)
                })))), dw.processedBuffer = !0), Object.values(this.apps).every((ww => ww.processedBuffer || ww.errored)) && (null === (xw = this._stopBuffering) || void 0 === xw || xw.call(this))
              };
            let sw = !1;
            const Kw = Kw => {
              dw.errored = !Kw, dw.loaded = !0, Eb.info(`Site app with id ${ww.id} ${Kw?"loaded":"errored"}`), sw && xw()
            };
            try {
              const {
                processEvent: xw
              } = this._runWithPreparedSiteAppElements((dw => ww.init({
                posthog: this._instance,
                callback(ww) {
                  dw(), Kw(ww)
                }
              })), !1);
              xw && (dw.processEvent = xw), sw = !0
            } catch (dw) {
              Eb.error(fb + ww.id, dw), Kw(!1)
            }
            if (sw && dw.loaded) try {
              xw()
            } catch (xw) {
              Eb.error(`Error while processing buffered events PostHog app with config id ${ww.id}`, xw), dw.errored = !0
            }
          }
          _setupSiteApps() {
            const ww = this.siteAppLoaders || [];
            for (const dw of ww) this.apps[dw.id] = {
              id: dw.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const dw of ww) this.setupSiteApp(dw)
          }
          _onCapturedEvent(ww) {
            if (0 === Object.keys(this.apps).length) return;
            const dw = this.globalsForEvent(ww);
            for (const xw of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ww;
                return null === (ww = xw.processEvent) || void 0 === ww ? void 0 : ww.call(xw, dw)
              }))
            } catch (dw) {
              Eb.error(`Error while processing event ${ww.event} for site app ${xw.id}`, dw)
            }
          }
          onRemoteConfig(ww) {
            var dw, xw, sw;
            if (null === (dw = this.siteAppLoaders) || void 0 === dw ? void 0 : dw.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ww => this._onCapturedEvent(ww)))) : void Eb.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (xw = this._stopBuffering) || void 0 === xw || xw.call(this), !ww.ok) return;
            const Kw = ww.config;
            if (null === (sw = Kw.siteApps) || void 0 === sw ? void 0 : sw.length)
              if (this.isEnabled)
                for (const {
                    id: Ow,
                    url: Ww
                  }
                  of Kw.siteApps) {
                  var ow, vw;
                  Cx[`__$$ph_site_app_${Ow}`] = this._instance, null === (ow = Cx.__PosthogExtensions__) || void 0 === ow || null === (vw = ow.loadSiteApp) || void 0 === vw || vw.call(ow, this._instance, Ww, (ww => {
                    if (ww) return Eb.error(fb + Ow, ww)
                  }))
                } else Eb.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Qm = {
        tracingHeaders: class {
          constructor(ww) {
            this._instance = ww, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ww = this._syncHostnamesForPatch();
              var dw, xw;
              ww ? (fx(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (dw = Cx.__PosthogExtensions__) || void 0 === dw || null === (dw = dw.tracingHeadersPatchFns) || void 0 === dw ? void 0 : dw._patchXHR(ww, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), fx(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (xw = xw.tracingHeadersPatchFns) || void 0 === xw ? void 0 : xw._patchFetch(ww, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ww) {
            var dw, xw, sw;
            (null === (dw = Cx.__PosthogExtensions__) || void 0 === dw ? void 0 : dw.tracingHeadersPatchFns) ? ww(): null === (xw = Cx.__PosthogExtensions__) || void 0 === xw || null === (sw = xw.loadExternalDependency) || void 0 === sw || sw.call(xw, this._instance, "tracing-headers", (dw => {
              if (dw) return Cb.error("failed to load script", dw);
              ww()
            }))
          }
          _getConfiguredHostnames() {
            var ww, dw;
            return null !== (ww = null !== (dw = this._instance.config.tracing_headers) && void 0 !== dw ? dw : this._instance.config.addTracingHeaders) && void 0 !== ww ? ww : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ww = this._getConfiguredHostnames();
            return Nx(ww) ? (Nx(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ww) : this._hostnamesForPatch = [...ww], ww.length > 0 ? this._hostnamesForPatch : void 0) : (Nx(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ww || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ww, dw;
            null === (ww = this._restoreXHRPatch) || void 0 === ww || ww.call(this), null === (dw = this._restoreFetchPatch) || void 0 === dw || dw.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Rm = yK({
        surveys: class extends Ub {
          constructor(ww) {
            var dw;
            super(new qb(ww), (dw = ww, {
              get projectToken() {
                return dw.config.token
              },
              kv: new hb(dw)
            })), this._instance = ww
          }
          _sendSurveysRequest(ww, dw) {
            const xw = dw.query ? UC(ww, dw.query) : ww;
            return new Promise((ww => {
              var sw;
              this._instance._send_request({
                method: dw.method,
                url: this._instance.requestRouter.endpointFor(null !== (sw = dw.target) && void 0 !== sw ? sw : "api", xw),
                data: dw.body,
                headers: dw.headers,
                timeout: dw.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: dw.transport,
                compression: dw.compression,
                timestampMode: dw.sentAt,
                callback: ww
              })
            }))
          }
        }
      }, hm),
      zm = {
        toolbar: class {
          constructor(ww) {
            this.instance = ww
          }
          _setToolbarState(ww) {
            Cx.ph_toolbar_state = ww
          }
          _getToolbarState() {
            var ww;
            return null !== (ww = Cx.ph_toolbar_state) && void 0 !== ww ? ww : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var sw, Kw;
            if (sO(this.instance.config)) return !1;
            if (!gd || !xx) return !1;
            ww = null !== (sw = ww) && void 0 !== sw ? sw : gd.location, xw = null !== (Kw = xw) && void 0 !== Kw ? Kw : gd.history;
            try {
              if (!dw) {
                try {
                  gd.localStorage.setItem("test", "test"), gd.localStorage.removeItem("test")
                } catch (ww) {
                  return !1
                }
                dw = null == gd ? void 0 : gd.localStorage
              }
              const sw = ub || ZW(ww.hash, "__posthog") || ZW(ww.hash, "state");
              let Kw;
              const ow = sw ? cK((() => JSON.parse(atob(decodeURIComponent(sw))))) || cK((() => JSON.parse(decodeURIComponent(sw)))) : null;
              return ow && "ph_authorize" === ow.action ? (Kw = ow, Kw.source = "url", Kw && Object.keys(Kw).length > 0 && (ow.desiredHash ? ww.hash = ow.desiredHash : xw ? xw.replaceState(xw.state, "", ww.pathname + ww.search) : ww.hash = "")) : (Kw = JSON.parse(dw.getItem(rb) || "{}"), Kw.source = "localstorage", delete Kw.userIntent), !(!Kw.token || this.instance.config.token !== Kw.token || (this.loadToolbar(Kw), 0))
            } catch (ww) {
              return !1
            }
          }
          _callLoadToolbar(ww) {
            const dw = Cx.ph_load_toolbar || Cx.ph_load_editor;
            !Ux(dw) && Px(dw) ? dw(ww, this.instance) : lb.warn("No toolbar load function found")
          }
          loadToolbar(ww) {
            const dw = !!(null == xx ? void 0 : xx.getElementById("__POSTHOG_TOOLBAR__"));
            if (!gd || dw) return !1;
            const xw = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              sw = yK(yK({
                token: this.instance.config.token
              }, ww), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, xw ? {
                instrument: !1
              } : {});
            if (gd.localStorage.setItem(rb, JSON.stringify(yK(yK({}, sw), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(sw);
            else if (0 === this._getToolbarState()) {
              var Kw, ow;
              this._setToolbarState(1), null === (Kw = Cx.__PosthogExtensions__) || void 0 === Kw || null === (ow = Kw.loadExternalDependency) || void 0 === ow || ow.call(Kw, this.instance, "toolbar", (ww => {
                if (ww) return lb.error("[Toolbar] Failed to load", ww), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(sw)
              })), xO(gd, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(sw)
              }))
            }
            return !0
          }
          _loadEditor(ww) {
            return this.loadToolbar(ww)
          }
          maybeLoadEditor() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ww, dw, xw)
          }
        }
      },
      em = yK({
        experiments: class ww {
          get _config() {
            return this._instance.config
          }
          constructor(dw) {
            var xw = this;
            this._instance = dw, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              xw.getWebExperiments((dw => {
                ww._logInfo("retrieved web experiments from the server"), xw._flagToExperiments = new Map, dw.forEach((dw => {
                  if (dw.feature_flag_key) {
                    var sw;
                    xw._flagToExperiments && (ww._logInfo("setting flag key ", dw.feature_flag_key, " to web experiment ", dw), null === (sw = xw._flagToExperiments) || void 0 === sw || sw.set(dw.feature_flag_key, dw));
                    const Kw = xw._instance.getFeatureFlag(dw.feature_flag_key);
                    Jx(Kw) && dw.variants[Kw] && xw._applyTransforms(dw.name, Kw, dw.variants[Kw].transforms)
                  } else if (dw.variants)
                    for (const Kw in dw.variants) {
                      const sw = dw.variants[Kw];
                      ww._matchesTestVariant(sw, xw._instance) && xw._applyTransforms(dw.name, Kw, sw.transforms)
                    }
                }))
              }), dw)
            }, this._instance.onFeatureFlags((ww => {
              this.onFeatureFlags(ww)
            }))
          }
          initialize() {}
          onFeatureFlags(dw) {
            if (this._is_bot()) ww._logInfo(om);
            else if (!this._config.disable_web_experiments) {
              if (Ux(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ww._logInfo("applying feature flags", dw), dw.forEach((ww => {
                var dw;
                if (this._flagToExperiments && (null === (dw = this._flagToExperiments) || void 0 === dw ? void 0 : dw.has(ww))) {
                  var xw;
                  const dw = this._instance.getFeatureFlag(ww),
                    sw = null === (xw = this._flagToExperiments) || void 0 === xw ? void 0 : xw.get(ww);
                  dw && (null == sw ? void 0 : sw.variants[dw]) && this._applyTransforms(sw.name, dw, sw.variants[dw].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const dw = ww.getWindowLocation();
            if (null == dw ? void 0 : dw.search) {
              const xw = GW(null == dw ? void 0 : dw.search, "__experiment_id"),
                sw = GW(null == dw ? void 0 : dw.search, "__experiment_variant");
              xw && sw && (ww._logInfo(`previewing web experiments ${xw} && ${sw}`), this.getWebExperiments((ww => {
                this._showPreviewWebExperiment(parseInt(xw), sw, ww)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ww, dw, xw) {
            if (this._config.disable_web_experiments && !xw) return ww([]);
            const sw = this._instance.get_property("$web_experiments");
            if (sw && !dw) return ww(sw);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: dw => ww(200 === dw.statusCode && dw.json && dw.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(dw, xw, sw) {
            const Kw = sw.filter((ww => ww.id === dw));
            Kw && Kw.length > 0 && (ww._logInfo(`Previewing web experiment [${Kw[0].name}] with variant [${xw}]`), this._applyTransforms(Kw[0].name, xw, Kw[0].variants[xw].transforms))
          }
          static _matchesTestVariant(dw, xw) {
            return !Ux(dw.conditions) && ww._matchUrlConditions(dw, xw) && ww._matchUTMConditions(dw)
          }
          static _matchUrlConditions(dw, xw) {
            var sw;
            if (Ux(dw.conditions) || Ux(null === (sw = dw.conditions) || void 0 === sw ? void 0 : sw.url)) return !0;
            const Kw = ww.getWindowLocation();
            if (Kw) {
              var ow, vw, Ow;
              const ww = AO(xw, Kw.href);
              return !(null === (ow = dw.conditions) || void 0 === ow ? void 0 : ow.url) || Om[null !== (vw = null === (Ow = dw.conditions) || void 0 === Ow ? void 0 : Ow.urlMatchType) && void 0 !== vw ? vw : "icontains"](dw.conditions.url, ww)
            }
            return !1
          }
          static getWindowLocation() {
            return null == gd ? void 0 : gd.location
          }
          static _matchUTMConditions(ww) {
            var dw;
            if (Ux(ww.conditions) || Ux(null === (dw = ww.conditions) || void 0 === dw ? void 0 : dw.utm)) return !0;
            const xw = wS();
            if (xw.utm_source) {
              var sw, Kw, ow, vw, Ow, Ww, Sw, Cw;
              const dw = !(null === (sw = ww.conditions) || void 0 === sw || null === (sw = sw.utm) || void 0 === sw ? void 0 : sw.utm_campaign) || (null === (Kw = ww.conditions) || void 0 === Kw || null === (Kw = Kw.utm) || void 0 === Kw ? void 0 : Kw.utm_campaign) == xw.utm_campaign,
                Hw = !(null === (ow = ww.conditions) || void 0 === ow || null === (ow = ow.utm) || void 0 === ow ? void 0 : ow.utm_source) || (null === (vw = ww.conditions) || void 0 === vw || null === (vw = vw.utm) || void 0 === vw ? void 0 : vw.utm_source) == xw.utm_source,
                bw = !(null === (Ow = ww.conditions) || void 0 === Ow || null === (Ow = Ow.utm) || void 0 === Ow ? void 0 : Ow.utm_medium) || (null === (Ww = ww.conditions) || void 0 === Ww || null === (Ww = Ww.utm) || void 0 === Ww ? void 0 : Ww.utm_medium) == xw.utm_medium,
                mw = !(null === (Sw = ww.conditions) || void 0 === Sw || null === (Sw = Sw.utm) || void 0 === Sw ? void 0 : Sw.utm_term) || (null === (Cw = ww.conditions) || void 0 === Cw || null === (Cw = Cw.utm) || void 0 === Cw ? void 0 : Cw.utm_term) == xw.utm_term;
              return dw && bw && mw && Hw
            }
            return !1
          }
          static _logInfo(ww) {
            for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
            zv.info(`[WebExperiments] ${ww}`, xw)
          }
          _applyTransforms(dw, xw, sw) {
            this._is_bot() ? ww._logInfo(om) : "control" !== xw ? sw.forEach((sw => {
              if (sw.selector) {
                var Kw;
                ww._logInfo(`applying transform of variant ${xw} for experiment ${dw} `, sw);
                const ow = null === (Kw = document) || void 0 === Kw ? void 0 : Kw.querySelectorAll(sw.selector);
                null == ow || ow.forEach((ww => {
                  const dw = ww;
                  sw.html && (dw.innerHTML = sw.html), sw.css && dw.setAttribute("style", sw.css)
                }))
              }
            })) : ww._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return dx && this._instance ? sH(dx, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, hm),
      Gm = {
        conversations: class {
          constructor(ww) {
            this._instance = ww, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ww) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = ww.ok, !ww.ok) return;
            const dw = ww.config.conversations;
            Ux(dw) || (Ax(dw) ? this._isConversationsEnabled = dw : (this._isConversationsEnabled = dw.enabled, this._remoteConfig = dw), this.loadIfEnabled())
          }
          reset() {
            var ww;
            null === (ww = this._conversationsManager) || void 0 === ww || ww.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (sO(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ww = null == Cx ? void 0 : Cx.__PosthogExtensions__;
            if (ww && !fx(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const dw = ww.initConversations;
                  if (dw) return this._completeInitialization(dw), void(this._isInitializing = !1);
                  const xw = ww.loadExternalDependency;
                  if (!xw) return void this._handleLoadError(Rd);
                  xw(this._instance, "conversations", (dw => {
                    dw || !ww.initConversations ? this._handleLoadError("Could not load conversations script", dw) : this._completeInitialization(ww.initConversations), this._isInitializing = !1
                  }))
                } catch (ww) {
                  this._handleLoadError("Error initializing conversations", ww), this._isInitializing = !1
                }
              } else Wm.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ww) {
            if (this._remoteConfig) try {
              this._conversationsManager = ww(this._remoteConfig, this._instance), this._loadFailed = !1, Wm.info("Conversations loaded successfully")
            } catch (ww) {
              this._handleLoadError("Error completing conversations initialization", ww)
            } else Wm.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ww, dw) {
            Wm.error(ww, dw), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Wm.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Tx(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : sO(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : fx(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Ux(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Cx ? void 0 : Cx.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ww, dw;
            return null !== (ww = null === (dw = this._conversationsManager) || void 0 === dw ? void 0 : dw.isVisible()) && void 0 !== ww && ww
          }
          sendMessage(ww, dw, xw) {
            var sw = this;
            return Gx((function*() {
              return sw._conversationsManager ? sw._conversationsManager.sendMessage(ww, dw, xw) : (Wm.warn(Sm), null)
            }))()
          }
          getMessages(ww, dw) {
            var xw = this;
            return Gx((function*() {
              return xw._conversationsManager ? xw._conversationsManager.getMessages(ww, dw) : (Wm.warn(Sm), null)
            }))()
          }
          markAsRead(ww) {
            var dw = this;
            return Gx((function*() {
              return dw._conversationsManager ? dw._conversationsManager.markAsRead(ww) : (Wm.warn(Sm), null)
            }))()
          }
          getTickets(ww) {
            var dw = this;
            return Gx((function*() {
              return dw._conversationsManager ? dw._conversationsManager.getTickets(ww) : (Wm.warn(Sm), null)
            }))()
          }
          requestRestoreLink(ww) {
            var dw = this;
            return Gx((function*() {
              return dw._conversationsManager ? dw._conversationsManager.requestRestoreLink(ww) : (Wm.warn(Sm), null)
            }))()
          }
          restoreFromToken(ww) {
            var dw = this;
            return Gx((function*() {
              return dw._conversationsManager ? dw._conversationsManager.restoreFromToken(ww) : (Wm.warn(Sm), null)
            }))()
          }
          restoreFromUrlToken() {
            var ww = this;
            return Gx((function*() {
              return ww._conversationsManager ? ww._conversationsManager.restoreFromUrlToken() : (Wm.warn(Sm), null)
            }))()
          }
          getCurrentTicketId() {
            var ww, dw;
            return null !== (ww = null === (dw = this._conversationsManager) || void 0 === dw ? void 0 : dw.getCurrentTicketId()) && void 0 !== ww ? ww : null
          }
          getWidgetSessionId() {
            var ww, dw;
            return null !== (ww = null === (dw = this._conversationsManager) || void 0 === dw ? void 0 : dw.getWidgetSessionId()) && void 0 !== ww ? ww : null
          }
          _onIdentityChanged() {
            var ww;
            null === (ww = this._conversationsManager) || void 0 === ww || ww.setIdentity()
          }
          _onIdentityCleared() {
            var ww;
            null === (ww = this._conversationsManager) || void 0 === ww || ww.clearIdentity()
          }
        }
      },
      Fm = {
        logs: class extends cm {
          constructor(ww) {
            super({
              get() {
                var dw;
                return null == ww || null === (dw = ww.config) || void 0 === dw ? void 0 : dw.logs
              },
              captureHintKey: Rw,
              get remoteConfigWillArrive() {
                var dw, xw;
                return !(null === (dw = ww._shouldDisableFlags) || void 0 === dw ? void 0 : dw.call(ww)) || !!(null === (xw = Cx._POSTHOG_REMOTE_CONFIG) || void 0 === xw || null === (xw = xw[ww.config.token]) || void 0 === xw ? void 0 : xw.config)
              }
            }, (() => function(ww) {
              var dw;
              const xw = {};
              if (xw.distinctId = ww.get_distinct_id(), ww.sessionManager) {
                const {
                  sessionId: dw,
                  windowId: sw,
                  sessionStartTimestamp: Kw,
                  lastActivityTimestamp: ow
                } = ww.sessionManager.checkAndGetSessionAndWindowId(!0);
                xw.sessionId = dw, xw.windowId = sw, Ux(Kw) || (xw.sessionStartTimestamp = Kw), Ux(ow) || (xw.lastActivityTimestamp = ow)
              }
              if ((null == Cx || null === (dw = Cx.location) || void 0 === dw ? void 0 : dw.href) && (xw.currentUrl = ww.config.disable_capture_url_hashes ? tK(Cx.location.href) : Cx.location.href), ww.featureFlags) {
                const dw = ww.featureFlags.getFlags();
                dw && dw.length > 0 && (xw.activeFeatureFlags = dw)
              }
              return xw
            }(ww))), this._instance = ww, this.name = fH, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ww = ev("[logs]"),
              dw = null == Cx ? void 0 : Cx.__PosthogExtensions__;
            if (!dw) return void ww.error("PostHog Extensions not found.");
            const xw = dw.loadExternalDependency;
            if (xw) return ww => {
              xw(this._instance, "logs", (xw => {
                const sw = dw.logs;
                ww(xw, (null == sw ? void 0 : sw.initializeLogs) ? {
                  initialize: ww => sw.initializeLogs(ww),
                  replay(ww, dw) {
                    var xw;
                    return null === (xw = sw.replayConsoleBuffer) || void 0 === xw ? void 0 : xw.call(sw, ww, dw)
                  }
                } : void 0)
              }))
            };
            ww.error(Rd)
          }
        }
      },
      Zm = {
        metrics: class {
          constructor(ww) {
            this._instance = ww, this._logger = ev("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ww;
            if (this._disposed) return;
            const dw = !!(null === (ww = this._instance.config.metrics) || void 0 === ww ? void 0 : ww.network);
            dw && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ww => {
              let dw = !0;
              const xw = () => dw ? (ww => {
                  var dw;
                  const xw = null === (dw = ww.config.metrics) || void 0 === dw ? void 0 : dw.network;
                  return !0 === xw ? {} : xw || void 0
                })(ww) : void 0,
                sw = Em(ww, xw),
                Kw = fm(ww, xw);
              return () => {
                dw = !1, sw(), Kw()
              }
            })(this._instance) : !dw && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ww;
            const dw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.config) || void 0 === ww ? void 0 : ww.metrics;
            var xw;
            return this._core && this._resolvedFrom === dw || (null === (xw = this._core) || void 0 === xw || xw.reset(), this._resolvedFrom = dw, this._core = new Qv(this._createHost(), function(ww) {
              var dw, xw, sw, Kw, ow;
              const vw = null == ww ? void 0 : ww.resourceAttributes;
              return {
                serviceName: null !== (dw = null == vw ? void 0 : vw["service.name"]) && void 0 !== dw ? dw : null == ww ? void 0 : ww.serviceName,
                serviceVersion: null !== (xw = null == vw ? void 0 : vw["service.version"]) && void 0 !== xw ? xw : null == ww ? void 0 : ww.serviceVersion,
                environment: null !== (sw = null == vw ? void 0 : vw["deployment.environment"]) && void 0 !== sw ? sw : null == ww ? void 0 : ww.environment,
                resourceAttributes: vw,
                beforeSend: null == ww ? void 0 : ww.beforeSend,
                flushIntervalMs: null !== (Kw = null == ww ? void 0 : ww.flushIntervalMs) && void 0 !== Kw ? Kw : 1e4,
                maxSeriesPerFlush: null !== (ow = null == ww ? void 0 : ww.maxSeriesPerFlush) && void 0 !== ow ? ow : 1e3
              }
            }(dw), this._logger)), this._core
          }
          count(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              xw = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ww, dw, xw)
          }
          gauge(ww, dw, xw) {
            this._getCore().gauge(ww, dw, xw)
          }
          histogram(ww, dw, xw) {
            this._getCore().histogram(ww, dw, xw)
          }
          flush(ww) {
            if (!this._core) return Promise.resolve();
            if (ww) {
              const dw = this._core.drainWindow();
              return dw && this._sendMetricsBatch(dw, ww), Promise.resolve()
            }
            return this._core.flush().catch((ww => this._logger.error("PostHog metrics flush failed:", ww)))
          }
          reset() {
            var ww;
            null === (ww = this._core) || void 0 === ww || ww.reset()
          }
          dispose() {
            var ww, dw;
            this._disposed = !0, null === (ww = this._stopNetworkMetrics) || void 0 === ww || ww.call(this), this._stopNetworkMetrics = void 0, null === (dw = this._core) || void 0 === dw || dw.reset()
          }
          _createHost() {
            const ww = this._instance,
              dw = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ww.is_capturing()
              },
              _sendMetricsBatch: ww => dw._sendMetricsBatch(ww),
              getLibraryId: () => ow.LIB_NAME,
              getLibraryVersion: () => ow.LIB_VERSION
            }
          }
          _sendMetricsBatch(ww, dw) {
            return new Promise((xw => {
              let sw = !1;
              const Kw = ww => {
                  sw || (sw = !0, clearTimeout(ow), xw(ww))
                },
                ow = setTimeout((() => Kw({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(yK(yK({
                method: "POST",
                url: this._metricsUrl(),
                data: ww,
                compression: "best-available",
                batchKey: "metrics"
              }, dw && {
                transport: dw
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ww) {
                  const dw = ww.statusCode;
                  if (dw >= 200 && 300 > dw) Kw({
                    kind: "ok"
                  });
                  else if (413 === dw) Kw({
                    kind: "too-large"
                  });
                  else if (0 !== dw && 408 !== dw && 429 !== dw && 500 > dw) Kw({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${dw}`)
                  });
                  else {
                    var xw;
                    Kw({
                      kind: "retry-later",
                      error: null !== (xw = ww.error) && void 0 !== xw ? xw : new Error(`metrics request failed with status ${dw}`)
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
      Xm = {
        webMCP: class {
          constructor(ww) {
            this._instance = ww, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ww = null == xx ? void 0 : xx.modelContext;
            if (!ww || !Px(ww.registerTool)) return;
            const dw = Jm.get(ww);
            if (dw) return dw.instances.add(this._instance), void(this._isPatched = !0);
            const xw = {
                instances: new Set([this._instance])
              },
              sw = ww.registerTool,
              Kw = this;
            Sb(ww, "registerTool", (ww => {
              const dw = ww;
              return function(ww) {
                let sw = ww;
                for (var ow = arguments.length, vw = new Array(ow > 1 ? ow - 1 : 0), Ow = 1; Ow < ow; Ow++) vw[Ow - 1] = arguments[Ow];
                try {
                  sw = Kw._wrapTool(ww, xw)
                } catch (xw) {
                  return dw.call(this, ww, ...vw)
                }
                return dw.call(this, sw, ...vw)
              }
            })), ww.registerTool !== sw && (Jm.set(ww, xw), this._isPatched = !0)
          }
          _wrapTool(ww, dw) {
            if (!ww || !Px(ww.execute)) return ww;
            const xw = ww.execute,
              sw = this,
              {
                tool: Kw,
                injected: ow
              } = function(ww, dw) {
                const xw = {
                    intent: !1,
                    model: !1
                  },
                  sw = ww.inputSchema;
                if (! function(ww) {
                    return !!fx(ww) || yx(ww) && Object.keys(ww).every((ww => pm.has(ww) || ww.startsWith("x-"))) && !0 !== ww.additionalProperties && !yx(ww.additionalProperties) && (!ww.type || "object" === ww.type) && (!ww.properties || yx(ww.properties)) && (!ww.required || Nx(ww.required))
                  }(sw)) return {
                  tool: am(ww),
                  injected: xw
                };
                const Kw = (null == sw ? void 0 : sw.properties) || {},
                  ow = ww => im(Kw, ww) || Nx(null == sw ? void 0 : sw.required) && sw.required.includes(ww);
                if (xw.intent = dw.intent && !ow("context"), xw.model = dw.model && !ow("llm_model"), !xw.intent && !xw.model) return {
                  tool: am(ww),
                  injected: xw
                };
                const vw = yK({}, Kw),
                  Ow = Nx(null == sw ? void 0 : sw.required) ? [...sw.required] : [];
                return xw.intent && (vw.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Ow.includes("context") || Ow.push("context")), xw.model && (vw.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Ow.includes("llm_model") || Ow.push("llm_model")), {
                  tool: am(ww, yK(yK({}, sw), {}, {
                    type: (null == sw ? void 0 : sw.type) || "object",
                    properties: vw,
                    required: Ow
                  })),
                  injected: xw
                }
              }(ww, function(ww) {
                const dw = {
                  intent: !1,
                  model: !1
                };
                for (const xw of ww.instances) {
                  const ww = Um(xw.config.capture_webmcp);
                  dw.intent || (dw.intent = !0 === (null == ww ? void 0 : ww.intent)), dw.model || (dw.model = !0 === (null == ww ? void 0 : ww.model))
                }
                return dw
              }(dw));
            return Object.defineProperty(Kw, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var vw = arguments.length, Ow = new Array(vw), Ww = 0; Ww < vw; Ww++) Ow[Ww] = arguments[Ww];
                const Sw = new Date,
                  Cw = function(ww, dw) {
                    if (!yx(ww)) return {};
                    try {
                      const xw = dw.intent ? Am(ww.context, 2048, !0) : void 0,
                        sw = dw.model ? Am(ww.llm_model, 256) : void 0;
                      return yK(yK({}, xw && "{}" !== xw ? {
                        intent: xw
                      } : {}), sw && "unknown" !== sw.toLowerCase() ? {
                        model: sw
                      } : {})
                    } catch (ww) {
                      return {}
                    }
                  }(Ow[0], ow),
                  Hw = function(ww, dw) {
                    const xw = ww[0];
                    if (!yx(xw)) return ww;
                    try {
                      const sw = dw.intent && im(xw, "context"),
                        Kw = dw.model && im(xw, "llm_model");
                      if (!sw && !Kw) return ww;
                      const ow = yK({}, xw);
                      return sw && delete ow.context, Kw && delete ow.llm_model, [ow, ...ww.slice(1)]
                    } catch (dw) {
                      return ww
                    }
                  }(Ow, ow);
                let bw;
                try {
                  bw = xw.apply(this === Kw ? ww : this, Hw)
                } catch (ww) {
                  throw sw._captureToolCall(dw, Kw, Sw, !0, Cw), ww
                }
                return (mw = bw) && "function" == typeof mw.then ? Promise.resolve(bw).then((ww => (sw._captureToolCall(dw, Kw, Sw, jm(ww), Cw), ww)), (ww => {
                  throw sw._captureToolCall(dw, Kw, Sw, !0, Cw), ww
                })) : (sw._captureToolCall(dw, Kw, Sw, jm(bw), Cw), bw);
                var mw
              }
            }), Kw
          }
          _captureToolCall(ww, dw, xw, sw, Kw) {
            const ow = Date.now() - xw.getTime();
            for (const vw of ww.instances) {
              const Ow = Um(vw.config.capture_webmcp);
              if (Ow) try {
                vw.capture("$mcp_tool_call", yK(yK({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: dw.name,
                  $mcp_resource_name: dw.name,
                  $mcp_tool_description: dw.description,
                  $mcp_server_name: null == sx ? void 0 : sx.hostname,
                  $mcp_duration_ms: ow,
                  $mcp_is_error: sw
                }, Ow.intent && Kw.intent ? {
                  $mcp_intent: Kw.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Ow.model && Kw.model ? {
                  $mcp_llm_model: Kw.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: xw
                })
              } catch (ww) {
                continue
              }
            }
          }
        }
      };
    LH.__defaultExtensionClasses = yK({}, yK(yK(yK(yK(yK(yK(yK(yK(yK(yK(yK(yK(yK(yK({}, hm), qm), um), rm), lm), km), Rm), Qm), zm), em), Gm), Fm), Zm), Xm));
    const Bm = function() {
      ow.SDK_DIST_CHANNEL = "npm";
      const ww = UH[eH] = new LH;
      return function() {
        function ww() {
          ww.done || (ww.done = !0, zC = !1, Fv(UH, (function(ww) {
            ww._dom_loaded()
          })))
        }(null == xx ? void 0 : xx.addEventListener) ? "complete" === xx.readyState ? ww() : xO(xx, "DOMContentLoaded", ww, {
          capture: !1
        }): gd && zv.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ww
    }()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);