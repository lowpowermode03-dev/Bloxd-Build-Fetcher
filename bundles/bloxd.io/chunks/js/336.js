export const id = 336;
export const ids = [336];
export const modules = {
  43648: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => NL,
      h: () => Ea
    });
    const dm = "0.9.4",
      xm = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: dm
      };
    var Am = xm;
    const Dm = "$early_access_features",
      Bm = "$active_feature_flags",
      Pm = "$feature_flag_details",
      Lm = "$feature_flag_errors",
      Fm = "$feature_flag_evaluated_at",
      hm = "$feature_flag_request_id",
      bm = "$minimal_flag_called_events",
      am = "$enabled_feature_flags",
      km = "$stored_group_properties",
      Rm = "$stored_person_properties",
      lm = "$flag_call_reported",
      Im = "$flag_call_reported_session_id",
      Nm = "$feature_flag_payloads",
      sm = "$override_feature_flags",
      pm = "$override_feature_flag_payloads",
      Mm = "visibilitychange",
      Km = "$people_distinct_id",
      Qm = "distinct_id",
      qm = "$device_id",
      cm = "$device_model",
      Xm = "__alias",
      tm = "__cmpns",
      jm = "$fbc",
      Zm = "$fbc_persistence",
      Cm = "$fbp",
      nm = "$fbp_persistence",
      om = "__timers",
      zm = "$autocapture_disabled_server_side",
      Jm = "$heatmaps_enabled_server_side",
      um = "$exception_capture_enabled_server_side",
      Tm = "$error_tracking_suppression_rules",
      em = "$error_tracking_capture_extension_exceptions",
      Sm = "$web_vitals_enabled_server_side",
      rm = "$dead_clicks_enabled_server_side",
      gm = "$product_tours_enabled_server_side",
      ym = "$logs_capture_enabled_server_side",
      Em = "$web_vitals_allowed_metrics",
      Vm = "$session_recording_remote_config",
      Wm = "$session_recording_enabled_server_side",
      Om = "$replay_sample_rate",
      fm = "$replay_override_sampling",
      Gm = "$replay_override_linked_flag",
      wm = "$replay_override_url_trigger",
      Ym = "$replay_override_event_trigger",
      im = "$sesid",
      mH = "$session_is_sampled",
      HH = "$session_past_minimum_duration",
      UH = "$session_recording_url_trigger_activated_session",
      dH = "$session_recording_event_trigger_activated_session",
      xH = "$debug_first_full_snapshot_timestamp",
      AH = "$sess_rec_flush_size",
      DH = "$groups",
      BH = "$surveys",
      PH = "$surveys_loaded_at",
      LH = "$surveys_activated",
      FH = "$surveys_activated_session",
      hH = "$surveys_activated_timestamps",
      bH = "ph_product_tours",
      aH = "$product_tours_activated",
      kH = "$product_tours_activated_session",
      RH = "$conversations_widget_session_id",
      lH = "$conversations_ticket_id",
      IH = "$conversations_widget_state",
      NH = "$conversations_user_traits",
      sH = "$user_state",
      pH = "$client_session_props",
      MH = "$capture_rate_limit",
      KH = "$initial_campaign_params",
      QH = "$initial_referrer_info",
      qH = "$initial_person_info",
      cH = "$epp",
      vH = "$posthog_cookieless",
      XH = "$cookieless_mode",
      tH = "$sdk_debug_extensions_init_method",
      jH = "$sdk_debug_extensions_init_time_ms",
      ZH = "$sdk_debug_recording_script_not_loaded",
      CH = "$sdk_debug_replay_stale_config",
      nH = "$sdk_debug_replay_event_trigger_status",
      oH = "$sdk_debug_replay_linked_flag_trigger_status",
      zH = "$sdk_debug_replay_matched_recording_trigger_groups",
      JH = "$sdk_debug_replay_pending_trigger_conditions",
      uH = "$sdk_debug_replay_remote_trigger_matching_config",
      TH = "$sdk_debug_replay_trigger_groups_count",
      eH = "$sdk_debug_replay_url_trigger_status",
      SH = "$session_recording_start_reason",
      rH = "PostHog loadExternalDependency extension not found.",
      gH = "anonymous",
      yH = "identified",
      EH = "identified_only",
      VH = "beforeunload",
      WH = "$pageview",
      OH = "$pageleave",
      fH = "$identify",
      GH = "$groupidentify",
      wH = "u" > typeof window ? window : void 0,
      YH = "u" > typeof globalThis ? globalThis : wH,
      iH = null == YH ? void 0 : YH.navigator,
      mU = null == YH ? void 0 : YH.document,
      HU = null == YH ? void 0 : YH.location,
      UU = null == YH ? void 0 : YH.fetch,
      dU = (null == YH ? void 0 : YH.XMLHttpRequest) && "withCredentials" in new YH.XMLHttpRequest ? YH.XMLHttpRequest : void 0,
      xU = null == YH ? void 0 : YH.AbortController,
      AU = null == YH ? void 0 : YH.CompressionStream,
      DU = null == iH ? void 0 : iH.userAgent,
      BU = "undefined" != typeof globalThis ? globalThis : wH;
    BU && "undefined" == typeof self && (BU.self = BU), BU && "undefined" == typeof File && (BU.File = function() {});
    const PU = null != wH ? wH : {};
    var LU = function(mm) {
        return mm.AnonymousId = "anonymous_id", mm.DistinctId = "distinct_id", mm.Props = "props", mm.EnablePersonProcessing = "enable_person_processing", mm.PersonMode = "person_mode", mm.FeatureFlagDetails = "feature_flag_details", mm.FeatureFlags = "feature_flags", mm.FeatureFlagPayloads = "feature_flag_payloads", mm.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", mm.BootstrapFeatureFlags = "bootstrap_feature_flags", mm.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", mm.OverrideFeatureFlags = "override_feature_flags", mm.Queue = "queue", mm.AiQueue = "ai_queue", mm.AiCaptureQueue = "ai_capture_queue", mm.LogsQueue = "logs_queue", mm.OptedOut = "opted_out", mm.SessionId = "session_id", mm.SessionStartTimestamp = "session_start_timestamp", mm.SessionLastTimestamp = "session_timestamp", mm.PersonProperties = "person_properties", mm.GroupProperties = "group_properties", mm.InstalledAppBuild = "installed_app_build", mm.InstalledAppVersion = "installed_app_version", mm.SessionReplay = "session_replay", mm.PushRegistered = "push_registered", mm.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", mm.SurveyLastSeenDate = "survey_last_seen_date", mm.SurveysInProgress = "surveys_in_progress", mm.SurveysSeen = "surveys_seen", mm.Surveys = "surveys", mm.RemoteConfig = "remote_config", mm.FlagsEndpointWasHit = "flags_endpoint_was_hit", mm.DeviceId = "device_id", mm
      }({}),
      FU = function(mm) {
        return mm.GZipJS = "gzip-js", mm.Base64 = "base64", mm
      }({});
    const hU = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      bU = ["token"];

    function aU(mm, Hm) {
      return -1 !== mm.indexOf(Hm)
    }
    const kU = function(mm) {
        return mm.trim()
      },
      RU = function(mm) {
        return mm.replace(/^\$/, "")
      };

    function lU(mm) {
      var Hm;
      const Um = [];
      return null !== (Hm = JSON.stringify(mm, (function(mm, Hm) {
        if ("bigint" == typeof Hm) return Hm.toString();
        if ("function" != typeof Hm && "symbol" != typeof Hm) {
          if (Hm instanceof Error) return {
            name: Hm.name,
            message: Hm.message,
            stack: Hm.stack
          };
          if (Hm && "object" == typeof Hm) {
            for (; Um.length > 0 && Um[Um.length - 1] !== this;) Um.pop();
            if (Um.includes(Hm)) return "[Circular]";
            Um.push(Hm)
          }
          return Hm
        }
      }))) && void 0 !== Hm ? Hm : "null"
    }
    const IU = Object.prototype,
      NU = IU.hasOwnProperty,
      sU = IU.toString,
      pU = Array.isArray || function(mm) {
        return "[object Array]" === sU.call(mm)
      },
      MU = mm => "function" == typeof mm,
      KU = mm => mm === Object(mm) && !pU(mm),
      QU = mm => {
        if (KU(mm)) {
          for (const Hm in mm)
            if (NU.call(mm, Hm)) return !1;
          return !0
        }
        return !1
      },
      qU = mm => void 0 === mm,
      cU = mm => "[object String]" == sU.call(mm),
      vU = mm => cU(mm) && 0 === mm.trim().length,
      XU = mm => null === mm,
      tU = mm => qU(mm) || XU(mm),
      jU = mm => "[object Number]" == sU.call(mm) && mm == mm,
      ZU = mm => jU(mm) && mm > 0,
      CU = mm => "[object Boolean]" === sU.call(mm),
      nU = mm => aU(hU, mm),
      oU = mm => aU(bU, mm);

    function zU(mm) {
      return null === mm || "object" != typeof mm
    }

    function JU(mm, Hm) {
      return {}.toString.call(mm) === `[object ${Hm}]`
    }

    function uU(mm) {
      switch ({}.toString.call(mm)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return eU(mm, Error)
      }
    }

    function TU(mm) {
      return "u" > typeof Event && eU(mm, Event)
    }

    function eU(mm, Hm) {
      try {
        return mm instanceof Hm
      } catch (mm) {
        return !1
      }
    }
    const SU = [!0, "true", 1, "1", "yes"],
      rU = mm => aU(SU, mm),
      gU = [!1, "false", 0, "0", "no"];

    function yU(mm, Hm, Um, dm, xm, Am, Dm) {
      try {
        var Bm = mm[Am](Dm),
          Pm = Bm.value
      } catch (mm) {
        return void Um(mm)
      }
      Bm.done ? Hm(Pm) : Promise.resolve(Pm).then(dm, xm)
    }

    function EU(mm) {
      return function() {
        var Hm = this,
          Um = arguments;
        return new Promise((function(dm, xm) {
          var Am = mm.apply(Hm, Um);

          function Dm(mm) {
            yU(Am, dm, xm, Dm, Bm, "next", mm)
          }

          function Bm(mm) {
            yU(Am, dm, xm, Dm, Bm, "throw", mm)
          }
          Dm(void 0)
        }))
      }
    }
    const VU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      WU = new Map,
      OU = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!mm) return !1;
        const Um = function(mm, Hm) {
            let Um = "";
            for (let dm = 0; Hm.length > dm; dm++) {
              const mm = Hm[dm];
              Um += mm.length + ":" + mm
            }
            return mm.length + ":" + mm + "|" + Hm.length + ":" + Um
          }(mm, Hm),
          dm = WU.get(Um);
        if (void 0 !== dm) return dm;
        const xm = mm.toLowerCase(),
          Am = VU.concat(Hm).some((mm => -1 !== xm.indexOf(mm.toLowerCase())));
        return 256 > WU.size || WU.clear(), WU.set(Um, Am), Am
      };

    function fU(mm, Hm, Um, dm, xm) {
      return Hm > Um && (dm.warn("min cannot be greater than max."), Hm = Um), jU(mm) ? mm > Um ? (dm.warn(" cannot be  greater than max: " + Um + ". Using max value instead."), Um) : Hm > mm ? (dm.warn(" cannot be less than min: " + Hm + ". Using min value instead."), Hm) : mm : (dm.warn(" must be a number. using max or fallback. max: " + Um + ", fallback: " + xm), fU(null != xm ? xm : Um, Hm, Um, dm))
    }
    var GU = class {
      constructor(mm) {
        this._buckets = {}, this._onBucketRateLimited = mm._onBucketRateLimited, this._bucketSize = fU(mm.bucketSize, 0, 100, mm._logger), this._refillRate = fU(mm.refillRate, 0, this._bucketSize, mm._logger), this._refillInterval = fU(mm.refillInterval, 0, 864e5, mm._logger)
      }
      _applyRefill(mm, Hm) {
        const Um = Math.floor((Hm - mm.lastAccess) / this._refillInterval);
        Um > 0 && (mm.tokens = Math.min(mm.tokens + Um * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Um * this._refillInterval)
      }
      consumeRateLimit(mm) {
        var Hm;
        const Um = Date.now(),
          dm = String(mm);
        let xm = this._buckets[dm];
        return xm ? this._applyRefill(xm, Um) : (xm = {
          tokens: this._bucketSize,
          lastAccess: Um
        }, this._buckets[dm] = xm), 0 === xm.tokens || (xm.tokens--, 0 === xm.tokens && (null === (Hm = this._onBucketRateLimited) || void 0 === Hm || Hm.call(this, mm)), 0 === xm.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const wU = "Mobile",
      YU = "Android",
      iU = "Tablet",
      md = "Android Tablet",
      Hd = "iPad",
      Ud = "Apple Watch",
      dd = "Safari",
      xd = "BlackBerry",
      Ad = "Samsung Internet",
      Dd = "Chrome",
      Bd = "Chrome iOS",
      Pd = "Internet Explorer",
      Ld = "Internet Explorer Mobile",
      Fd = "Opera",
      hd = "Microsoft Edge",
      bd = "Firefox",
      kd = "Firefox iOS",
      Rd = "Nintendo",
      ld = "PlayStation",
      Id = "Xbox",
      Nd = "Android Mobile",
      sd = "Mobile Safari",
      pd = "Windows",
      Md = "Windows Phone",
      Kd = "Nokia",
      Qd = "Ouya",
      qd = "Generic " + wU.toLowerCase(),
      cd = "Generic " + iU.toLowerCase(),
      vd = "Konqueror",
      Xd = "Oculus Browser",
      td = "Vivaldi",
      jd = "Yandex",
      Zd = "Whale",
      Cd = "DuckDuckGo",
      nd = "Pale Moon",
      od = "Waterfox",
      zd = "Brave",
      Jd = "Claude",
      ud = "Codex",
      Td = "ChatGPT",
      ed = "Google Search App",
      Sd = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      rd = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      gd = new RegExp(Id, "i"),
      yd = new RegExp("PlayStation \\w+", "i"),
      Ed = new RegExp("Nintendo \\w+", "i"),
      Vd = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Wd = {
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
      Od = function(mm, Hm, Um, dm) {
        Hm = Hm || "";
        const xm = function(mm) {
          return (null == mm ? void 0 : mm.brave) ? zd : null
        }(Um);
        return xm || ((null == dm ? void 0 : dm.detectGoogleSearchApp) && aU(mm, "GSA/") ? ed : aU(mm, " OPR/") && aU(mm, "Mini") ? "Opera Mini" : aU(mm, " OPR/") ? Fd : Vd.test(mm) ? xd : aU(mm, "IEMobile") || aU(mm, "WPDesktop") ? Ld : aU(mm, "OculusBrowser") ? Xd : aU(mm, "SamsungBrowser") ? Ad : aU(mm, "Edge") || aU(mm, "Edg/") ? hd : aU(mm, "Vivaldi/") ? td : aU(mm, "YaBrowser/") ? jd : aU(mm, "Whale/") ? Zd : aU(mm, "DuckDuckGo/") || aU(mm, "Ddg/") ? Cd : aU(mm, "Claude/") ? Jd : aU(mm, "Codex/") ? ud : aU(mm, "ChatGPT/") ? Td : aU(mm, "FBIOS") ? "Facebook Mobile" : aU(mm, "UCWEB") || aU(mm, "UCBrowser") ? "UC Browser" : aU(mm, "CriOS") ? Bd : aU(mm, "CrMo") || aU(mm, Dd) ? Dd : aU(mm, YU) && aU(mm, dd) ? Nd : aU(mm, "FxiOS") ? kd : aU(mm.toLowerCase(), vd.toLowerCase()) ? vd : aU(mm, "Brave/") ? zd : ((mm, Hm) => Hm && aU(Hm, "Apple") || function(mm) {
          return aU(mm, dd) && !aU(mm, Dd) && !aU(mm, YU)
        }(mm))(mm, Hm) ? aU(mm, wU) ? sd : dd : aU(mm, "PaleMoon/") ? nd : aU(mm, "Waterfox/") ? od : aU(mm, bd) ? bd : aU(mm, "MSIE") || aU(mm, "Trident/") ? Pd : aU(mm, "Gecko") ? bd : "")
      },
      fd = {
        [Ld]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [hd]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Dd]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Bd]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [dd]: [Sd],
        [sd]: [Sd],
        [Fd]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [bd]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [kd]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [vd]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [xd]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Sd],
        [Nd]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Ad]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Xd]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [td]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [jd]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Zd]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [zd]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Jd]: [rd],
        [ud]: [rd],
        [Td]: [rd],
        [Cd]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [nd]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [od]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [ed]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Pd]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Gd = function(mm, Hm, Um, dm) {
        const xm = Od(mm, Hm, Um, dm),
          Am = fd[xm];
        if (qU(Am)) return null;
        for (let Dm = 0; Am.length > Dm; Dm++) {
          const Hm = mm.match(Am[Dm]);
          if (Hm) return parseFloat(Hm[Hm.length - 2])
        }
        return null
      },
      wd = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), mm => [Id, mm && mm[1] || ""]],
        [new RegExp(Rd, "i"), [Rd, ""]],
        [new RegExp(ld, "i"), [ld, ""]],
        [Vd, [xd, ""]],
        [new RegExp(pd, "i"), (mm, Hm) => {
          if (/Phone/.test(Hm) || /WPDesktop/.test(Hm)) return [Md, ""];
          if (new RegExp(wU).test(Hm) && !/IEMobile\b/.test(Hm)) return ["Windows Mobile", ""];
          const Um = /Windows NT ([0-9.]+)/i.exec(Hm);
          if (Um && Um[1]) {
            let mm = Wd[Um[1]] || "";
            return /arm/i.test(Hm) && (mm = "RT"), [pd, mm]
          }
          return [pd, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, mm => mm && mm[3] ? ["iOS", [mm[3], mm[4], mm[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, mm => {
          let Hm = "";
          return mm && mm.length >= 3 && (Hm = qU(mm[2]) ? mm[3] : mm[2]), ["watchOS", Hm]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), mm => mm && mm[2] ? [YU, [mm[2], mm[3], mm[4] || "0"].join(".")] : [YU, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, mm => {
          const Hm = ["Mac OS X", ""];
          return mm && mm[1] && (Hm[1] = [mm[1], mm[2], mm[3] || "0"].join(".")), Hm
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Yd = function(mm) {
        for (let Hm = 0; wd.length > Hm; Hm++) {
          const [Um, dm] = wd[Hm], xm = Um.exec(mm), Am = xm && (MU(dm) ? dm(xm, mm) : dm);
          if (Am) return Am
        }
        return ["", ""]
      },
      mx = function(mm) {
        return Ed.test(mm) ? Rd : yd.test(mm) ? ld : gd.test(mm) ? Id : new RegExp(Qd, "i").test(mm) ? Qd : new RegExp("(Windows Phone|WPDesktop)", "i").test(mm) ? Md : /iPad/.test(mm) ? Hd : /iPod/.test(mm) ? "iPod Touch" : /iPhone/.test(mm) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(mm) ? Ud : Vd.test(mm) ? xd : /(kobo)\s(ereader|touch)/i.test(mm) ? "Kobo" : new RegExp(Kd, "i").test(mm) ? Kd : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(mm) || /(kf[a-z]+)( bui|\)).+silk\//i.test(mm) ? "Kindle Fire" : /(Android|ZTE)/i.test(mm) ? new RegExp(wU).test(mm) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(mm) || /pixel[\daxl ]{1,6}/i.test(mm) && !/pixel c/i.test(mm) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(mm) || /lmy47v/i.test(mm) && !/QTAQZ3/i.test(mm) ? YU : md : new RegExp("(pda|Mobile)", "i").test(mm) ? qd : new RegExp(iU, "i").test(mm) && !new RegExp("Tablet pc", "i").test(mm) ? cd : ""
      },
      Hx = function(mm, Hm) {
        var Um;
        const dm = mx(mm);
        return dm === Hd || dm === md || "Kobo" === dm || "Kindle Fire" === dm || dm === cd ? iU : dm === Rd || dm === Id || dm === ld || dm === Qd ? "Console" : dm === Ud ? "Wearable" : dm ? wU : "Android" === (null == Hm ? void 0 : Hm.userAgentDataPlatform) && (null !== (Um = null == Hm ? void 0 : Hm.maxTouchPoints) && void 0 !== Um ? Um : 0) > 0 ? 600 > Math.min(null !== (xm = null == Hm ? void 0 : Hm.screenWidth) && void 0 !== xm ? xm : 0, null !== (Am = null == Hm ? void 0 : Hm.screenHeight) && void 0 !== Am ? Am : 0) / (null !== (Dm = null == Hm ? void 0 : Hm.devicePixelRatio) && void 0 !== Dm ? Dm : 1) ? wU : iU : "Desktop";
        var xm, Am, Dm
      },
      Ux = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      dx = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ux],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ux],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ux],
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
      xx = "[Truncated]",
      Ax = "[Unserializable]";

    function Dx(mm) {
      let Hm = "";
      for (let Um = 0; mm.length > Um; Um++) {
        const dm = mm.charCodeAt(Um);
        if (55296 > dm || dm > 56319) Hm += 56320 > dm || dm > 57343 ? mm[Um] : "\ufffd";
        else {
          const dm = mm.charCodeAt(Um + 1);
          56320 > dm || dm > 57343 ? Hm += "\ufffd" : (Hm += mm[Um] + mm[Um + 1], Um++)
        }
      }
      return Hm
    }

    function Bx(mm, Hm) {
      if (!Hm) return mm;
      let Um = [];
      try {
        Um = Object.keys(Hm)
      } catch (mm) {
        Um = []
      }
      for (const dm of Um) {
        let Um;
        try {
          Um = Hm[dm]
        } catch (mm) {
          Um = Ax
        }
        Object.defineProperty(mm, dm, {
          value: Um,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return mm
    }
    Date, Date;
    const Px = 3e5;
    var Lx = class {
      record(mm) {
        if ("too-large" === mm.kind) return;
        if ("retry-later" !== mm.kind) return void this.reset();
        if (!mm.retryAfterMs) return;
        const Hm = this.isOpen(),
          Um = Date.now(),
          dm = Math.min(mm.retryAfterMs, Px);
        if (!Hm) return this._installedAt = Um, void(this._until = Um + dm);
        this._until = Math.max(this._until, Math.min(Um + dm, this._installedAt + Px))
      }
      remainingMs() {
        const mm = Date.now();
        if (this._installedAt - 5e3 > mm) return this.reset(), 0;
        const Hm = Math.min(Px, Math.max(0, this._until - mm));
        return 0 === Hm && this.reset(), Hm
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
    const Fx = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function hx(mm, Hm) {
      return "string" == typeof(Um = mm) && Fx.test(Um) ? mm : Hm();
      var Um
    }

    function bx(mm, Hm) {
      const Um = new Error(Hm);
      try {
        Object.defineProperty(Um, "name", {
          value: mm,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (mm) {}
      return Um
    }

    function ax(mm) {
      return mm ? mm.split("#")[0] : mm
    }

    function kx(mm) {
      try {
        return mm()
      } catch (mm) {
        return
      }
    }

    function Rx(mm, Hm) {
      const Um = setTimeout(mm, Hm);
      return null != Um && Um.unref && (null == Um || Um.unref()), Um
    }

    function lx(mm, Hm, Um) {
      return Ix.apply(this, arguments)
    }

    function Ix() {
      return (Ix = EU((function*(mm, Hm, Um) {
        let dm;
        try {
          return yield Promise.race([mm, new Promise(((mm, xm) => {
            dm = Rx((() => {
              try {
                null == Um || Um(), mm()
              } catch (mm) {
                xm(mm)
              }
            }), Hm)
          }))])
        } finally {
          clearTimeout(dm)
        }
      }))).apply(this, arguments)
    }

    function Nx(mm) {
      return Nx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, Nx(mm)
    }

    function sx(mm, Hm, Um) {
      return (Hm = function(mm) {
        var Hm = function(mm) {
          if ("object" != Nx(mm) || !mm) return mm;
          var Hm = mm[Symbol.toPrimitive];
          if (void 0 !== Hm) {
            var Um = Hm.call(mm, "string");
            if ("object" != Nx(Um)) return Um;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(mm)
        }(mm);
        return "symbol" == Nx(Hm) ? Hm : Hm + ""
      }(Hm)) in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }

    function px(mm, Hm) {
      var Um = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var dm = Object.getOwnPropertySymbols(mm);
        Hm && (dm = dm.filter((function(Hm) {
          return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
        }))), Um.push.apply(Um, dm)
      }
      return Um
    }

    function Mx(mm) {
      for (var Hm = 1; arguments.length > Hm; Hm++) {
        var Um = null != arguments[Hm] ? arguments[Hm] : {};
        Hm % 2 ? px(Object(Um), !0).forEach((function(Hm) {
          sx(mm, Hm, Um[Hm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : px(Object(Um)).forEach((function(Hm) {
          Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
        }))
      }
      return mm
    }
    let Kx, Qx, qx, cx;

    function vx(mm) {
      var Hm;
      const Um = globalThis._posthogChunkIds,
        dm = globalThis._debugIds;
      if (!Um && !dm) return;
      const xm = Um ? Object.keys(Um) : [],
        Am = dm ? Object.keys(dm) : [];
      if (cx && Xx(Um, xm, Qx) && Xx(dm, Am, qx)) return cx;
      Qx = Um ? Mx({}, Um) : void 0, qx = dm ? Mx({}, dm) : void 0, cx = {}, null !== (Hm = Kx) && void 0 !== Hm || (Kx = {});
      const Dm = (Hm, Um) => {
        for (const xm of Hm) {
          const Hm = Um[xm];
          if (!Hm) continue;
          const Am = null == Kx ? void 0 : Kx[xm];
          if (Am) {
            cx[Am] = Hm;
            continue
          }
          const Dm = mm(xm);
          for (let mm = Dm.length - 1; mm >= 0; mm--) {
            var dm;
            const Um = null === (dm = Dm[mm]) || void 0 === dm ? void 0 : dm.filename;
            if (Um) {
              cx[Um] = Hm, Kx[xm] = Um;
              break
            }
          }
        }
      };
      return dm && Dm(Am, dm), Um && Dm(xm, Um), cx
    }

    function Xx(mm, Hm, Um) {
      return mm && Um ? Hm.length === Object.keys(Um).length && Hm.every((Hm => mm[Hm] === Um[Hm])) : mm === Um
    }
    var tx = class {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = mm, this.stackParser = Hm, this.modifiers = Um
      }
      buildFromUnknown(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = Hm && Hm.mechanism || {
            handled: !0,
            type: "generic"
          },
          dm = this.buildCoercingContext(Um, Hm, 0).apply(mm),
          xm = this.buildParsingContext(Hm),
          Am = this.parseStacktrace(dm, xm);
        return {
          $exception_list: this.convertToExceptionList(Am, Um),
          $exception_level: "error"
        }
      }
      modifyFrames(mm) {
        var Hm = this;
        return EU((function*() {
          for (const Um of mm) Um.stacktrace && Um.stacktrace.frames && pU(Um.stacktrace.frames) && (Um.stacktrace.frames = yield Hm.applyModifiers(Um.stacktrace.frames));
          return mm
        }))()
      }
      coerceFallback(mm) {
        var Hm;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Hm = mm.syntheticException) || void 0 === Hm ? void 0 : Hm.stack,
          synthetic: !0
        }
      }
      parseStacktrace(mm, Hm) {
        var Um;
        let dm, xm;
        if (null != mm.cause && (dm = this.parseStacktrace(mm.cause, Hm)), "" != mm.stack && null != mm.stack) try {
          xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? Hm.skipFirstLines : 0), Hm.chunkIdMap)
        } catch (mm) {}
        return Mx(Mx({}, mm), {}, {
          cause: dm,
          stack: xm,
          errors: null === (Um = mm.errors) || void 0 === Um ? void 0 : Um.map((mm => this.parseStacktrace(mm, Hm)))
        })
      }
      applyChunkIds(mm, Hm) {
        return mm.map((mm => (mm.filename && Hm && (mm.chunk_id = Hm[mm.filename]), mm)))
      }
      applyCoercers(mm, Hm) {
        for (const Um of this.coercers)
          if (Um.match(mm)) return Um.coerce(mm, Hm);
        return this.coerceFallback(Hm)
      }
      applyModifiers(mm) {
        var Hm = this;
        return EU((function*() {
          let Um = mm;
          for (const mm of Hm.modifiers) Um = yield mm(Um);
          return Um
        }))()
      }
      convertToExceptionList(mm, Hm) {
        const Um = [],
          dm = (mm, xm, Am) => {
            var Dm;
            const Bm = Um.length,
              Pm = void 0 === xm ? Mx(Mx({
                type: "string" == typeof Hm.type && Hm.type.length > 0 ? Hm.type : "generic"
              }, "boolean" == typeof Hm.handled ? {
                handled: Hm.handled
              } : void 0 === Hm.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Hm.synthetic ? Hm.synthetic : mm.synthetic,
                exception_id: Bm
              }) : {
                type: "chained",
                source: Am,
                synthetic: mm.synthetic,
                exception_id: Bm,
                parent_id: xm
              },
              Lm = {
                type: mm.type,
                value: mm.value,
                mechanism: Pm
              };
            mm.stack && (Lm.stacktrace = {
              type: "raw",
              frames: mm.stack
            }), Um.push(Lm), mm.cause && dm(mm.cause, Bm, "cause");
            for (const Hm of null !== (Dm = mm.errors) && void 0 !== Dm ? Dm : []) dm(Hm, Bm, "member")
          };
        return dm(mm), Um
      }
      buildParsingContext(mm) {
        var Hm;
        return {
          chunkIdMap: vx(this.stackParser),
          skipFirstLines: null !== (Hm = mm.skipFirstLines) && void 0 !== Hm ? Hm : 1
        }
      }
      getAggregateErrors(mm) {
        try {
          if (uU(mm)) {
            let Um = Object.getPrototypeOf(mm);
            for (let dm = 0; Um && 100 > dm; dm++) {
              var Hm;
              const dm = null === (Hm = Object.getOwnPropertyDescriptor(Um, "constructor")) || void 0 === Hm ? void 0 : Hm.value;
              if ("function" == typeof dm && "AggregateError" === dm.name) {
                const Hm = mm.errors;
                return pU(Hm) ? Hm : void 0
              }
              Um = Object.getPrototypeOf(Um)
            }
          }
        } catch (mm) {}
      }
      buildCoercingContext(mm, Hm) {
        var Um = this;
        let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xm = 0,
          Am = 0,
          Dm = !1;
        const Bm = new Set,
          Pm = [],
          Lm = {},
          Fm = function(mm, Hm) {
            let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Fm = hm(Hm, dm),
              bm = Fm.apply;
            if (Fm.apply = Hm => {
                Pm.push(mm);
                try {
                  return bm(Hm)
                } finally {
                  Pm.pop()
                }
              }, dm > 4 || dm > 0 && -1 !== Pm.indexOf(mm)) return Um.coerceFallback(Fm);
            const am = "object" == typeof mm && null !== mm || "function" == typeof mm;
            if (0 === dm && xm >= 50 || am && Bm.has(mm)) return;
            am && Bm.add(mm), 0 === dm && xm++;
            const km = Um.getAggregateErrors(mm);
            let Rm, lm;
            Dm || (Dm = !!km);
            try {
              if (Rm = Um.applyCoercers(mm, Fm), !Rm) throw Lm
            } catch (mm) {
              if (mm === Lm) return void(0 === dm && xm--);
              if (!Dm) throw mm;
              Rm = Um.coerceFallback(Fm)
            }
            if (!km || xm >= 50) return Rm;
            try {
              lm = km.length
            } catch (mm) {
              return Rm
            }
            if (!Number.isInteger(lm) || 0 > lm || lm > 4294967295) return Rm;
            const Im = [];
            for (let Dm = 0; 50 > xm && 1e3 > Am && lm > Dm; Dm++) {
              let dm;
              Am++;
              try {
                dm = Fm.next(km[Dm])
              } catch (mm) {
                xm++, dm = Um.coerceFallback(hm(Hm + 1))
              }
              dm && Im.push(dm)
            }
            return Mx(Mx({}, Rm), {}, {
              errors: Im
            })
          },
          hm = function(Um) {
            let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Mx(Mx({}, Hm), {}, {
              syntheticException: 0 == Um ? Hm.syntheticException : void 0,
              mechanism: 0 == Um ? mm : {},
              apply(mm) {
                const Hm = Fm(mm, Um, dm + 1);
                if (!Hm) throw Lm;
                return Hm
              },
              next: mm => Fm(mm, Um + 1)
            })
          },
          bm = hm(dm);
        return Mx(Mx({}, bm), {}, {
          apply: mm => {
            var Hm;
            return null !== (Hm = Fm(mm, dm)) && void 0 !== Hm ? Hm : this.coerceFallback(bm)
          }
        })
      }
    };
    const jx = /^([a-z][a-z0-9.+-]+):/i,
      Zx = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Cx(mm) {
      if (!mm || "<anonymous>" === mm) return !1;
      const Hm = jx.exec(mm);
      return !Hm || Zx.includes(Hm[1].toLowerCase())
    }

    function nx(mm, Hm, Um, dm, xm) {
      const Am = {
        platform: mm,
        filename: Hm,
        function: "<anonymous>" === Um ? "?" : Um,
        in_app: Cx(Hm)
      };
      return qU(dm) || (Am.lineno = dm), qU(xm) || (Am.colno = xm), Am
    }
    const ox = (mm, Hm) => {
        const Um = -1 !== mm.indexOf("safari-extension"),
          dm = -1 !== mm.indexOf("safari-web-extension");
        return Um || dm ? [-1 !== mm.indexOf("@") ? mm.split("@")[0] : "?", Um ? `safari-extension:${Hm}` : `safari-web-extension:${Hm}`] : [mm, Hm]
      },
      zx = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Jx = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      ux = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Tx = (mm, Hm) => {
        const Um = zx.exec(mm);
        if (Um) {
          const [, mm, dm, xm] = Um;
          return nx(Hm, mm, "?", +dm, +xm)
        }
        const dm = Jx.exec(mm);
        if (dm) {
          if (dm[2] && 0 === dm[2].indexOf("eval")) {
            const mm = ux.exec(dm[2]);
            mm && (dm[2] = mm[1], dm[3] = mm[2], dm[4] = mm[3])
          }
          const [mm, Um] = ox(dm[1] || "?", dm[2]);
          return nx(Hm, Um, mm, dm[3] ? +dm[3] : void 0, dm[4] ? +dm[4] : void 0)
        }
      },
      ex = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Sx = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      rx = (mm, Hm) => {
        const Um = ex.exec(mm);
        if (Um) {
          if (Um[3] && Um[3].indexOf(" > eval") > -1) {
            const mm = Sx.exec(Um[3]);
            mm && (Um[1] = Um[1] || "eval", Um[3] = mm[1], Um[4] = mm[2], Um[5] = "")
          }
          let mm = Um[3],
            dm = Um[1] || "?";
          return [dm, mm] = ox(dm, mm), nx(Hm, mm, dm, Um[4] ? +Um[4] : void 0, Um[5] ? +Um[5] : void 0)
        }
      },
      gx = /\(error: (.*)\)/;

    function yx(mm, Hm) {
      return mm.filename === Hm.filename && mm.function === Hm.function && mm.module === Hm.module && mm.lineno === Hm.lineno && mm.colno === Hm.colno
    }

    function Ex(mm) {
      for (let Hm = 1; 10 >= Hm; Hm++) {
        const Um = mm.length - 2 * Hm;
        if (0 > Um) break;
        let dm = !0;
        for (let xm = 0; Hm > xm; xm++)
          if (!yx(mm[Um + xm], mm[Um + Hm + xm])) {
            dm = !1;
            break
          } if (dm) {
          for (let dm = 0; Hm > dm; dm++) mm[Um + dm] = mm[Um + Hm + dm];
          return mm.length = Um + Hm, {
            start: Um,
            length: Hm
          }
        }
      }
    }

    function Vx(mm, Hm) {
      const Um = Hm.start + Hm.length,
        dm = Ox(mm, Hm);
      dm && mm.splice(Um + dm === mm.length ? Um : Hm.start, dm)
    }

    function Wx(mm, Hm) {
      let Um = Hm.start;
      for (; Um > 0 && yx(mm[Um - 1], mm[Um - 1 + Hm.length]);) Um--;
      return Hm.start - Um
    }

    function Ox(mm, Hm) {
      const Um = Hm.start + Hm.length;
      let dm = Um;
      for (; mm.length > dm && yx(mm[dm], mm[dm - Hm.length]);) dm++;
      return dm - Um
    }

    function fx(mm, Hm) {
      const Um = Hm[0];
      let dm = mm.length - (Um ? Wx(mm, Um) : 0);
      for (const xm of Hm) dm -= Ox(mm, xm);
      return dm
    }

    function Gx(mm, Hm, Um) {
      for (let dm = 0; mm.length > dm; dm++) {
        const xm = mm[(Hm + dm) % mm.length],
          Am = mm[(Um + dm) % mm.length];
        if (xm !== Am) return Am > xm
      }
      return !1
    }
    var wx = class {
        match(mm) {
          return this.isDOMException(mm) || this.isDOMError(mm)
        }
        coerce(mm, Hm) {
          const Um = cU(mm.stack);
          return {
            type: this.getType(mm),
            value: this.getValue(mm),
            stack: Um ? mm.stack : void 0,
            cause: mm.cause ? Hm.next(mm.cause) : void 0,
            synthetic: !1
          }
        }
        getType(mm) {
          return this.isDOMError(mm) ? "DOMError" : "DOMException"
        }
        getValue(mm) {
          const Hm = mm.name || (this.isDOMError(mm) ? "DOMError" : "DOMException");
          return mm.message ? `${Hm}: ${mm.message}` : Hm
        }
        isDOMException(mm) {
          return JU(mm, "DOMException")
        }
        isDOMError(mm) {
          return JU(mm, "DOMError")
        }
      },
      Yx = class {
        match(mm) {
          return uU(mm)
        }
        coerce(mm, Hm) {
          var Um;
          const dm = this.getStack(mm),
            xm = void 0 === dm ? null === (Um = Hm.syntheticException) || void 0 === Um ? void 0 : Um.stack : void 0,
            Am = !!xm;
          return {
            type: this.getType(mm),
            value: this.getMessage(mm, Hm),
            stack: null != dm ? dm : xm,
            cause: mm.cause ? Hm.next(mm.cause) : void 0,
            synthetic: Am
          }
        }
        getType(mm) {
          return mm.name || mm.constructor.name
        }
        getMessage(mm, Hm) {
          const Um = mm.message;
          return String(Um.error && "string" == typeof Um.error.message ? Um.error.message : Um)
        }
        getStack(mm) {
          try {
            const Hm = mm.stacktrace;
            if ("string" == typeof Hm && Hm.length > 0) return Hm;
            const Um = mm.stack;
            return "string" == typeof Um && Um.length > 0 ? Um : void 0
          } catch (mm) {
            return
          }
        }
      },
      ix = class {
        match(mm) {
          return !!JU(mm, "ErrorEvent") && (null != mm.error || this._hasUsableMessage(mm))
        }
        coerce(mm, Hm) {
          var Um;
          if (null != mm.error) return Hm.apply(mm.error);
          const dm = Hm.apply(mm.message);
          return Mx(Mx({}, dm), {}, {
            stack: null !== (Um = this._buildLocationStack(mm)) && void 0 !== Um ? Um : dm.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(mm) {
          return cU(mm.message) && mm.message.length > 0
        }
        _buildLocationStack(mm) {
          var Hm, Um;
          const dm = mm,
            xm = null !== (Hm = dm.lineno) && void 0 !== Hm ? Hm : 0,
            Am = null !== (Um = dm.colno) && void 0 !== Um ? Um : 0;
          if (cU(dm.filename) && 0 !== dm.filename.length && 0 !== xm) return `Error\n    at ${dm.filename}:${xm}:${Am}`
        }
      };
    const mA = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var HA = class {
      match(mm) {
        return "string" == typeof mm
      }
      coerce(mm, Hm) {
        var Um;
        const [dm, xm] = this.getInfos(mm);
        return {
          type: null != dm ? dm : "Error",
          value: null != xm ? xm : mm,
          stack: null === (Um = Hm.syntheticException) || void 0 === Um ? void 0 : Um.stack,
          synthetic: !0
        }
      }
      getInfos(mm) {
        let Hm = "Error",
          Um = mm;
        const dm = mm.match(mA);
        return dm && (Hm = dm[1], Um = dm[2]), [Hm, Um]
      }
    };
    const UA = ["fatal", "error", "warning", "log", "info", "debug"];

    function dA(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Um = Object.keys(mm);
      if (Um.sort(), !Um.length) return "[object has no keys]";
      for (let dm = Um.length; dm > 0; dm--) {
        const mm = Um.slice(0, dm).join(", ");
        if (Hm >= mm.length) return dm === Um.length ? mm : mm.length > Hm ? `${mm.slice(0,Hm)}...` : mm
      }
      return ""
    }
    var xA = class {
        match(mm) {
          return "object" == typeof mm && null !== mm
        }
        coerce(mm, Hm) {
          var Um, dm;
          const xm = this.getErrorPropertyFromObject(mm);
          return xm ? Hm.apply(xm) : {
            type: this.getType(mm),
            value: this.getValue(mm),
            stack: null !== (Um = this.getStack(mm)) && void 0 !== Um ? Um : null === (dm = Hm.syntheticException) || void 0 === dm ? void 0 : dm.stack,
            level: this.isSeverityLevel(mm.level) ? mm.level : "error",
            synthetic: !0
          }
        }
        getType(mm) {
          if (TU(mm)) return mm.constructor.name;
          const Hm = "name" in mm ? mm.name : void 0;
          return cU(Hm) && !vU(Hm) ? Hm : "Error"
        }
        getValue(mm) {
          if ("name" in mm && "string" == typeof mm.name) {
            let Hm = `'${mm.name}' captured as exception`;
            return "message" in mm && "string" == typeof mm.message && (Hm += ` with message: '${mm.message}'`), Hm
          }
          if ("message" in mm && "string" == typeof mm.message) return mm.message;
          const Hm = this.getObjectClassName(mm);
          return `${Hm&&"Object"!==Hm?`'${Hm}'`:"Object"} captured as exception with keys: ${dA(mm)}`
        }
        isSeverityLevel(mm) {
          return cU(mm) && !vU(mm) && UA.indexOf(mm) >= 0
        }
        getStack(mm) {
          try {
            return cU(mm.stacktrace) && mm.stacktrace.length > 0 ? mm.stacktrace : cU(mm.stack) && mm.stack.length > 0 ? mm.stack : void 0
          } catch (mm) {
            return
          }
        }
        getErrorPropertyFromObject(mm) {
          for (const Hm in mm)
            if ({}.hasOwnProperty.call(mm, Hm)) {
              const Um = mm[Hm];
              if (uU(Um)) return Um
            }
        }
        getObjectClassName(mm) {
          try {
            const Hm = Object.getPrototypeOf(mm);
            return Hm ? Hm.constructor.name : void 0
          } catch (mm) {
            return
          }
        }
      },
      AA = class {
        match(mm) {
          return TU(mm)
        }
        coerce(mm, Hm) {
          var Um;
          const dm = mm.constructor.name;
          return {
            type: dm,
            value: `${dm} captured as exception with keys: ${dA(mm)}`,
            stack: null === (Um = Hm.syntheticException) || void 0 === Um ? void 0 : Um.stack,
            synthetic: !0
          }
        }
      },
      DA = class {
        match(mm) {
          return zU(mm)
        }
        coerce(mm, Hm) {
          var Um;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(mm)}`,
            stack: null === (Um = Hm.syntheticException) || void 0 === Um ? void 0 : Um.stack,
            synthetic: !0
          }
        }
      },
      BA = class {
        match(mm) {
          return JU(mm, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(mm)
        }
        isCustomEventWrappingRejection(mm) {
          if (!TU(mm)) return !1;
          try {
            const Hm = mm.detail;
            return null != Hm && "object" == typeof Hm && "reason" in Hm
          } catch (mm) {
            return !1
          }
        }
        coerce(mm, Hm) {
          var Um;
          const dm = this.getUnhandledRejectionReason(mm);
          return zU(dm) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(dm)}`,
            stack: null === (Um = Hm.syntheticException) || void 0 === Um ? void 0 : Um.stack,
            synthetic: !0
          } : Hm.apply(dm)
        }
        getUnhandledRejectionReason(mm) {
          try {
            if ("reason" in mm) return mm.reason;
            if ("detail" in mm && null != mm.detail && "object" == typeof mm.detail && "reason" in mm.detail) return mm.detail.reason
          } catch (mm) {}
          return mm
        }
      };
    const PA = "$message",
      LA = "$timestamp",
      FA = new Set([PA, LA]),
      hA = {
        enabled: !0,
        max_bytes: 32768
      };

    function bA(mm) {
      var Hm;
      return mm ? {
        enabled: null !== (Hm = mm.enabled) && void 0 !== Hm ? Hm : hA.enabled,
        max_bytes: kA(mm.max_bytes, hA.max_bytes)
      } : Mx({}, hA)
    }
    var aA = class {
      constructor(mm) {
        this._entries = [], this._totalBytes = 0, this._config = bA(mm)
      }
      setConfig(mm) {
        this._config = bA(mm), this._trimToMaxBytes()
      }
      add(mm) {
        const Hm = function(mm) {
          let Hm;
          try {
            Hm = lU(mm)
          } catch (mm) {
            return
          }
          try {
            const mm = JSON.parse(Hm);
            if (!KU(mm)) return;
            const Um = mm,
              dm = Um[PA],
              xm = Um[LA];
            if (!cU(dm) || 0 === dm.trim().length) return;
            if (!cU(xm) && !jU(xm)) return;
            return {
              step: Um,
              json: Hm
            }
          } catch (mm) {
            return
          }
        }(mm);
        if (!Hm) return;
        const Um = function(mm) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(mm).length;
          const Hm = encodeURIComponent(mm);
          let Um = 0;
          for (let dm = 0; Hm.length > dm; dm++) "%" === Hm[dm] ? (Um += 1, dm += 2) : Um += 1;
          return Um
        }(Hm.json);
        Um > this._config.max_bytes || (this._entries.push({
          step: Hm.step,
          bytes: Um
        }), this._totalBytes += Um, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((mm => mm.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const mm = this._entries.shift();
          mm && (this._totalBytes -= mm.bytes)
        }
      }
    };

    function kA(mm, Hm) {
      if (!jU(mm) || 1 / 0 === mm || -1 / 0 === mm) return Hm;
      const Um = Math.floor(mm);
      return 0 > Um ? Hm : Um
    }
    const RA = mm => {
      if ("string" != typeof mm) return mm;
      try {
        return JSON.parse(mm)
      } catch (xm) {
        return mm
      }
    };

    function lA(mm) {
      return "string" == typeof mm || mm
    }

    function IA(mm) {
      return "string" == typeof mm ? mm : void 0
    }
    const NA = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      sA = "NativeGzipValidationError",
      pA = mm => mm.length >= 2 && 31 === mm[0] && 139 === mm[1],
      MA = (mm, Hm) => mm === FU.GZipJS || Hm === FU.GZipJS || "gzip" === Hm,
      KA = mm => !(!mm || "object" != typeof mm) && "NotReadableError" === ("name" in mm ? String(mm.name) : "");
    let QA;
    const qA = mm => {
        throw bx(sA, `Native gzip produced invalid output: ${mm}`)
      },
      cA = (vA = EU((function*(mm, Hm) {
        18 > mm.size && qA("too-short");
        const Um = new Uint8Array(yield mm.slice(0, 10).arrayBuffer());
        pA(Um) && 8 === Um[2] || qA("invalid-header");
        const dm = new DataView(yield mm.slice(mm.size - 8).arrayBuffer());
        dm.getUint32(0, !0) !== (mm => {
          const Hm = (() => {
            if (QA) return QA;
            QA = [];
            for (let mm = 0; 256 > mm; mm++) {
              let Hm = mm;
              for (let mm = 0; 8 > mm; mm++) Hm = 1 & Hm ? 3988292384 ^ Hm >>> 1 : Hm >>> 1;
              QA[mm] = Hm >>> 0
            }
            return QA
          })();
          let Um = 4294967295;
          for (let dm = 0; mm.length > dm; dm++) Um = Hm[255 & (Um ^ mm[dm])] ^ Um >>> 8;
          return (4294967295 ^ Um) >>> 0
        })(Hm) && qA("invalid-crc");
        const xm = Hm.length >>> 0;
        dm.getUint32(4, !0) !== xm && qA("invalid-size")
      })), function(mm, Hm) {
        return vA.apply(this, arguments)
      });
    var vA;

    function XA() {
      return XA = EU((function*(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Um = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Hm = (new TextEncoder).encode(mm),
            Um = new globalThis.CompressionStream("gzip"),
            xm = Um.writable.getWriter(),
            Am = xm.write(Hm).then((() => xm.close())).catch((dm = EU((function*(mm) {
              try {
                yield xm.abort(mm)
              } catch (mm) {}
              throw mm
            })), function(mm) {
              return dm.apply(this, arguments)
            })),
            Dm = new Response(Um.readable).blob(),
            [Bm] = yield Promise.all([Dm, Am]);
          return yield cA(Bm, Hm), Bm
        } catch (mm) {
          if (null == Um ? void 0 : Um.rethrow) throw mm;
          return Hm && console.error("Failed to gzip compress data", mm), null
        }
        var dm
      })), XA.apply(this, arguments)
    }

    function tA(mm, Hm) {
      if (null == mm) return {};
      var Um, dm, xm = function(mm, Hm) {
        if (null == mm) return {};
        var Um = {};
        for (var dm in mm)
          if ({}.hasOwnProperty.call(mm, dm)) {
            if (Hm.includes(dm)) continue;
            Um[dm] = mm[dm]
          } return Um
      }(mm, Hm);
      if (Object.getOwnPropertySymbols) {
        var Am = Object.getOwnPropertySymbols(mm);
        for (dm = 0; Am.length > dm; dm++) Hm.includes(Um = Am[dm]) || {}.propertyIsEnumerable.call(mm, Um) && (xm[Um] = mm[Um])
      }
      return xm
    }
    const jA = "[redacted]",
      ZA = /^[A-Za-z0-9+/\n\r]+=*$/,
      CA = /^[A-Za-z0-9_-]+={0,2}$/,
      nA = /[-_]/,
      oA = /^data:[^,\s]*;base64,/i,
      zA = /^[A-Za-z0-9+/_-]+={0,2}$/,
      JA = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      uA = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      TA = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      eA = /[\s<>"]/,
      SA = new RegExp(TA.source, "i"),
      rA = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      gA = new RegExp(`^${rA.source}`, "i"),
      yA = new RegExp(rA.source, "gi"),
      EA = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      VA = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      WA = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      OA = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      fA = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      GA = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      wA = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      YA = /\b\d(?:[ ./-]?\d){12,}\b/g,
      iA = /\d+/g,
      mD = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      HD = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function UD(mm) {
      return function(mm) {
        return uA.test(mm)
      }(mm) || EA.test(mm) || VA.test(mm)
    }

    function dD(mm) {
      return mm.split("&", 129).length > 128
    }

    function xD(mm, Hm, Um) {
      return UD(mm) || Hm.includes(";") && function(mm) {
        return mm.split(";").some((mm => UD(mm.split("=", 1)[0])))
      }(Hm) ? jA : SA.test(Hm) ? Um ? FD(Hm, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : jA : Hm
    }

    function AD(mm, Hm) {
      const Um = new URLSearchParams;
      let dm = !1,
        xm = !1;
      for (const [Am, Dm] of new URLSearchParams(mm)) {
        const mm = hD(Am),
          Bm = hD(Dm);
        dm || (dm = mm !== Am || Bm !== Dm);
        const Pm = xD(mm, Bm, Hm);
        dm || (dm = Pm !== Bm), xm = UD(mm) || Pm !== Bm, Um.append(mm, Pm)
      }
      return {
        changed: dm,
        lastFieldSensitive: xm,
        serialized: Um.toString()
      }
    }

    function DD(mm, Hm) {
      if (!mm.includes("=")) return {
        value: BD(mm, Hm),
        lastFieldSensitive: !1
      };
      const Um = AD(mm, Hm);
      return {
        value: Um.changed ? Um.serialized : mm,
        lastFieldSensitive: Um.lastFieldSensitive
      }
    }

    function BD(mm, Hm) {
      return Hm ? FD(mm, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : SA.test(mm) ? jA : mm
    }

    function PD(mm, Hm, Um) {
      return "#" === mm ? !Hm.fragment && (Hm.fragment = !0) : "?" === mm && (Hm.fragment ? "=" !== Um && !Hm.fragmentQuery && (Hm.fragmentQuery = !0) : !Hm.query && (Hm.query = !0))
    }

    function LD(mm, Hm) {
      var Um;
      if (mm.length > 8192 && gA.test(mm)) return jA;
      const {
        address: dm,
        suffix: xm
      } = Hm.stripPunctuation ? function(mm) {
        let Hm = mm.length;
        for (; Hm > 0 && ".,;:!?)]}'".includes(mm[Hm - 1]);) Hm--;
        return {
          address: mm.slice(0, Hm),
          suffix: mm.slice(Hm)
        }
      }(mm) : {
        address: mm,
        suffix: ""
      };
      let Am;
      try {
        Am = new URL(dm)
      } catch (mm) {
        return jA + xm
      }
      const Dm = Am.search.slice(1),
        Bm = "" !== Am.hash,
        Pm = function(mm) {
          const Hm = mm.slice(1),
            Um = Hm.indexOf("?");
          return 0 > Um ? {
            head: Hm,
            tail: null
          } : {
            head: Hm.slice(0, Um),
            tail: Hm.slice(Um + 1)
          }
        }(Am.hash);
      if (dD(Dm) || dD(Pm.head) || dD(null !== (Um = Pm.tail) && void 0 !== Um ? Um : "")) return jA + xm;
      let Lm = !1;
      (Am.username || Am.password) && (Am.username = jA, Am.password = "", Lm = !0);
      const Fm = AD(Dm, Hm.allowNestedUrls);
      Fm.changed && (Am.search = Fm.serialized, Lm = !0);
      const hm = DD(Pm.head, Hm.allowNestedUrls),
        bm = null === Pm.tail ? null : (am = Pm.tail, hm.lastFieldSensitive ? {
          value: "" === am ? "" : jA,
          lastFieldSensitive: !0
        } : DD(am, Hm.allowNestedUrls));
      var am;
      const km = null === bm ? hm.value : `${hm.value}?${bm.value}`;
      km !== Am.hash.slice(1) && (Am.hash = km, Lm = !0);
      const Rm = Bm ? null != bm ? bm : hm : Fm;
      return (Lm ? hD(Am.toString()) : dm) + (Rm.lastFieldSensitive ? "" : xm)
    }

    function FD(mm, Hm) {
      return mm.replace(TA, (Um => function(mm, Hm) {
        const Um = function(mm) {
          if (!mm.includes("://")) return [];
          const Hm = [...mm.matchAll(yA)].map((mm => mm.index)),
            Um = [],
            dm = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let xm = 0,
            Am = !1,
            Dm = "";
          for (let Bm = 0; mm.length > Bm && Hm.length > xm; Bm++) {
            Hm[xm] === Bm && (Bm > 0 && "=" !== Dm && Um.push(Bm), xm++);
            const Pm = mm[Bm];
            PD(Pm, dm, Dm) ? (Dm = Pm, Am = !0) : Am && "=&".includes(Pm) && (Dm = Pm)
          }
          return Um
        }(mm);
        if (0 === Um.length) return LD(mm, Hm);
        let dm = "",
          xm = 0;
        for (const Am of Um) dm += LD(mm.slice(xm, Am), Mx(Mx({}, Hm), {}, {
          stripPunctuation: !1
        })), xm = Am;
        return dm + LD(mm.slice(xm), Hm)
      }(Um, Mx(Mx({}, Hm), {}, {
        stripPunctuation: Hm.stripPunctuation && Um.length !== mm.length
      }))))
    }

    function hD(mm) {
      return mm.replace(JA, jA)
    }

    function bD(mm) {
      let Hm = 0,
        Um = !1;
      for (let dm = mm.length - 1; dm >= 0; dm--) {
        let xm = mm.charCodeAt(dm) - 48;
        if (0 > xm || xm > 9) return !1;
        Um && (xm *= 2, xm > 9 && (xm -= 9)), Hm += xm, Um = !Um
      }
      return Hm % 10 == 0
    }

    function aD(mm) {
      const Hm = [];
      for (let Am = iA.exec(mm); null !== Am; Am = iA.exec(mm)) Hm.push({
        digits: Am[0],
        start: Am.index,
        end: Am.index + Am[0].length
      });
      let Um = "",
        dm = 0,
        xm = 0;
      for (; Hm.length > xm;) {
        let Am = "",
          Dm = -1;
        for (let mm = xm; Hm.length > mm && (Am += Hm[mm].digits, 19 >= Am.length); mm++) Am.length >= 13 && bD(Am) && (Dm = mm);
        0 > Dm ? xm++ : (Um += mm.slice(dm, Hm[xm].start) + jA, dm = Hm[Dm].end, xm = Dm + 1)
      }
      return Um + mm.slice(dm)
    }
    const kD = {}.propertyIsEnumerable;

    function RD(mm, Hm) {
      try {
        return ND(mm, Hm, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (mm) {
        return []
      }
    }

    function lD(mm, Hm, Um, dm) {
      if (0 >= Um.remainingNodes) return {
        stringValue: xx
      };
      if (Um.remainingNodes--, CU(mm)) return {
        boolValue: mm
      };
      if ("bigint" == typeof mm) return function(mm, Hm) {
        const Um = mm.toString(),
          dm = BigInt("9223372036854775808");
        return mm >= dm || -dm > mm ? (null == Hm || Hm.debug(`Attribute ${Um} is outside the int64 range; encoding it as a string`), {
          stringValue: Um
        }) : {
          intValue: Um
        }
      }(mm, Hm);
      if ("number" == typeof mm) {
        if (!Number.isFinite(mm)) return {
          stringValue: String(mm)
        };
        if (Number.isInteger(mm)) {
          if (Number.isSafeInteger(mm)) return {
            intValue: String(mm)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(mm)
          };
          const Um = BigInt(mm).toString();
          return mm >= 0x8000000000000000 || -0x8000000000000000 > mm ? (null == Hm || Hm.debug(`Attribute ${Um} is outside the int64 range; encoding it as a string`), {
            stringValue: Um
          }) : {
            intValue: Um
          }
        }
        return {
          doubleValue: mm
        }
      }
      if ("string" == typeof mm) return {
        stringValue: Dx(mm)
      };
      if ("function" == typeof mm) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof mm) return {
        stringValue: String(mm)
      };
      if ("object" == typeof mm && null !== mm) {
        if (Um.ancestors.has(mm)) return {
          stringValue: "[Circular]"
        };
        if (dm >= 20) return {
          stringValue: xx
        };
        if (mm instanceof Date) {
          const Hm = mm.getTime(),
            Um = Number.isFinite(Hm) ? mm.toISOString() : String(mm);
          return {
            stringValue: "string" == typeof Um ? Dx(Um) : String(Um)
          }
        }
        Um.ancestors.add(mm);
        try {
          try {
            const xm = mm.toJSON;
            if ("function" == typeof xm) return lD(xm.call(mm), Hm, Um, dm + 1)
          } catch (mm) {}
          return pU(mm) ? {
            arrayValue: {
              values: ID(mm, Hm, Um, dm + 1)
            }
          } : {
            kvlistValue: {
              values: ND(mm, Hm, Um, dm + 1)
            }
          }
        } finally {
          Um.ancestors.delete(mm)
        }
      }
      return {
        stringValue: Dx(String(mm))
      }
    }

    function ID(mm, Hm, Um, dm) {
      const xm = [],
        Am = Math.min(mm.length, 1e3);
      let Dm = 0;
      for (; Am > Dm && Um.remainingNodes > 0; Dm++) try {
        const Am = Dm in mm ? mm[Dm] : void 0;
        if (tU(Am)) continue;
        xm.push(lD(Am, Hm, Um, dm))
      } catch (mm) {
        xm.push({
          stringValue: Ax
        })
      }
      return mm.length > Dm && xm.push({
        stringValue: xx
      }), xm
    }

    function ND(mm, Hm, Um, dm) {
      const xm = [];
      for (const Am in mm)
        if (kD.call(mm, Am)) {
          if (!Am) {
            null == Hm || Hm.debug("Dropping an attribute with an empty key");
            continue
          }
          if (xm.length >= 1e3 || 0 >= Um.remainingNodes) {
            null == Hm || Hm.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Dm = mm[Am];
            if (XU(Dm) || qU(Dm)) continue;
            xm.push({
              key: Dx(Am),
              value: lD(Dm, Hm, Um, dm)
            })
          } catch (mm) {
            xm.push({
              key: Dx(Am),
              value: {
                stringValue: Ax
              }
            })
          }
        } return xm
    }

    function sD(mm, Hm, Um) {
      return Mx(Mx(Mx(Mx({}, Bx({}, mm.resourceAttributes)), {}, {
        "service.name": mm.serviceName || "unknown_service"
      }, mm.environment && {
        "deployment.environment": mm.environment
      }), mm.serviceVersion && {
        "service.version": mm.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Hm,
        "telemetry.sdk.version": Um
      })
    }
    const pD = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function MD(mm, Hm) {
      const Um = Bx({}, mm),
        dm = {};
      for (const xm of pD)({}).hasOwnProperty.call(Um, xm) && (dm[xm] = Um[xm], delete Um[xm]);
      return [...RD(Um, Hm), ...RD(dm, Hm)]
    }
    const KD = {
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
      QD = {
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
      qD = QD.info;

    function cD(mm) {
      try {
        return Dx(String(mm))
      } catch (mm) {
        return Ax
      }
    }

    function vD(mm, Hm, Um, dm) {
      const xm = mm.level || "info",
        {
          text: Am,
          number: Dm
        } = QD[xm] || qD,
        Bm = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(mm) + "000000"
        }(jU(dm) ? dm : void 0),
        Pm = {};
      Hm.distinctId && (Pm.posthogDistinctId = Hm.distinctId), Hm.sessionId && (Pm.sessionId = Hm.sessionId), Hm.windowId && (Pm["window.id"] = Hm.windowId), tU(Hm.sessionStartTimestamp) || (Pm.sessionStartTimestamp = String(Hm.sessionStartTimestamp)), tU(Hm.lastActivityTimestamp) || (Pm.lastActivityTimestamp = String(Hm.lastActivityTimestamp)), Hm.currentUrl && (Pm["url.full"] = Hm.currentUrl), Hm.screenName && (Pm["screen.name"] = Hm.screenName), Hm.appState && (Pm["app.state"] = Hm.appState), Hm.activeFeatureFlags && Hm.activeFeatureFlags.length > 0 && (Pm.feature_flags = Hm.activeFeatureFlags);
      const Lm = Mx({}, Pm),
        Fm = mm.attributes;
      if (Fm) {
        let mm = [];
        try {
          mm = Object.keys(Fm)
        } catch (Hm) {
          mm = []
        }
        for (const Um of mm) {
          let mm;
          try {
            mm = Fm[Um]
          } catch (Hm) {
            mm = Ax
          }
          Object.defineProperty(Lm, Um, {
            value: mm,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const hm = {
        timeUnixNano: Bm,
        observedTimeUnixNano: Bm,
        severityNumber: Dm,
        severityText: Am,
        body: {
          stringValue: cD(mm.body)
        },
        attributes: RD(Lm, Um)
      };
      return mm.trace_id && (hm.traceId = mm.trace_id), mm.span_id && (hm.spanId = mm.span_id), qU(mm.trace_flags) || (hm.flags = mm.trace_flags), hm
    }

    function XD(mm, Hm, Um) {
      return sD(mm, Hm, Um)
    }

    function tD(mm, Hm, Um, dm) {
      return {
        resourceLogs: [{
          resource: {
            attributes: MD(Hm)
          },
          scopeLogs: [{
            scope: {
              name: Um,
              version: dm
            },
            logRecords: mm
          }]
        }]
      }
    }
    var jD = class {
      constructor(mm) {
        this._onFire = mm, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(mm) {
        this.clear(), this._firesAt = Date.now() + mm, this._timer = Rx((() => {
          this._timer = void 0, this._onFire()
        }), mm)
      }
      armNoEarlierThan(mm) {
        this._timer && Date.now() + mm <= this._firesAt || this.arm(mm)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function ZD() {
      return .75 + .5 * Math.random()
    }

    function CD(mm, Hm, Um, dm) {
      const xm = Math.min(Math.max(0, Hm - 1), 6),
        Am = mm * Math.pow(2, xm);
      return Math.round((void 0 === dm ? Am : Math.min(Am, Math.max(dm, mm))) * Um)
    }
    var nD = class {
      constructor(mm, Hm, Um, dm, xm) {
        let Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Dm = arguments.length > 6 ? arguments[6] : void 0;
        var Bm;
        this._instance = mm, this._config = Hm, this._logger = Um, this._getContext = dm, this._onReady = xm, this._waitForStoragePersist = Am, this._scopeName = Dm, this._flushTimer = new jD((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Lx, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Hm.maxBufferSize, this._maxQueueSize = Math.max(null !== (Bm = Hm.maxQueueSize) && void 0 !== Bm ? Bm : Hm.maxBufferSize, Hm.maxBufferSize), this._flushIntervalMs = Hm.flushIntervalMs, this._maxBatchRecordsPerPost = Hm.maxBatchRecordsPerPost, this._rateCapWindowMs = Hm.rateCapWindowMs, this._maxLogsPerInterval = Hm.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(LU.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(mm, Hm) {
        var Um;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == mm ? void 0 : mm.body)) return;
        const dm = this._runBeforeSend(mm);
        if (null === dm) return;
        if (!dm.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const xm = {
          record: vD(dm, null !== (Um = null == Hm ? void 0 : Hm.context) && void 0 !== Um ? Um : this._getContext(), this._logger, null == Hm ? void 0 : Hm.occurredAtMs)
        };
        this._onReady((() => this._enqueue(xm)))
      }
      _runBeforeSend(mm) {
        const Hm = this._config.beforeSend;
        if (!Hm) return mm;
        const Um = pU(Hm) ? Hm : [Hm];
        let dm = mm;
        for (const xm of Um) try {
          const mm = xm(dm);
          if (!mm) return this._logger.info("Log was rejected in beforeSend function"), null;
          dm = mm
        } catch (mm) {
          return this._logger.error("Error in beforeSend function for log:", mm), null
        }
        return dm
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const mm = Date.now(),
          Hm = mm - this._intervalWindowStart;
        return this._rateCapWindowMs > Hm && Hm >= 0 || (this._intervalWindowStart = mm, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var mm = this;
        return EU((function*() {
          if (!mm._instance.isDisabled) return mm._flushPromise || (mm._flushPromise = mm._flushInner().finally((() => {
            mm._flushPromise = null
          }))), mm._flushPromise
        }))()
      }
      _flushInner() {
        var mm = this;
        return EU((function*() {
          var Hm;
          mm._flushTimer.clear();
          let Um = null !== (Hm = mm._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== Hm ? Hm : [];
          if (0 === Um.length) return;
          const dm = Um.length;
          let xm = 0;
          for (; Um.length > 0 && dm > xm;) {
            var Am, Dm;
            const Hm = mm._queueGeneration;
            mm._evictedSinceAdvance = 0;
            const dm = Math.min(Um.length, mm._maxBatchRecordsPerPost),
              Bm = Um.slice(0, dm),
              Pm = tD(Bm.map((mm => mm.record)), mm._buildResourceAttributes(), null !== (Am = mm._scopeName) && void 0 !== Am ? Am : mm._instance.getLibraryId(), mm._instance.getLibraryVersion()),
              Lm = yield mm._instance._sendLogsBatch(Pm);
            if (mm._queueGeneration !== Hm) return;
            if ("too-large" === Lm.kind && Bm.length > 1) mm._maxBatchRecordsPerPost = Math.max(1, Math.floor(Bm.length / 2)), mm._logger.warn(`Logs batch of size ${Bm.length} was too large for the ingestion endpoint, reducing batch size to ${mm._maxBatchRecordsPerPost}`);
            else {
              if (mm._retryAfter.record(Lm), mm._flushTimer.pending && mm._flushTimer.arm(Math.max(mm._flushIntervalMs, mm._retryAfter.remainingMs())), "retry-later" === Lm.kind) throw Lm.error;
              if ("too-large" === Lm.kind ? mm._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Lm.kind && mm._config.maxBatchRecordsPerPost > mm._maxBatchRecordsPerPost && (mm._maxBatchRecordsPerPost = Math.min(mm._config.maxBatchRecordsPerPost, mm._maxBatchRecordsPerPost + 1)), yield mm._persistQueueAdvance(Bm.length), Um = null !== (Dm = mm._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== Dm ? Dm : [], xm += Bm.length, "fatal" === Lm.kind) throw Lm.error
            }
          }
        }))()
      }
      _persistQueueAdvance(mm) {
        var Hm = this;
        return EU((function*() {
          var Um;
          const dm = Math.max(0, mm - Hm._evictedSinceAdvance),
            xm = null !== (Um = Hm._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== Um ? Um : [];
          Hm._instance.setPersistedProperty(LU.LogsQueue, xm.slice(dm)), yield Hm._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return XD(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(mm) {
        var Hm;
        if (this._instance.optedOut) return;
        const Um = null !== (Hm = this._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== Hm ? Hm : [];
        this._maxQueueSize > Um.length || (Um.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Um.push(mm), this._instance.setPersistedProperty(LU.LogsQueue, Um), this._maxBufferSize > Um.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(CD(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const mm = this._instance.getPersistedProperty(LU.LogsQueue);
        return !!mm && mm.length > 0
      }
      shutdown(mm) {
        var Hm = this;
        return EU((function*() {
          Hm._flushTimer.clear();
          const Um = Hm.flush().catch((() => {}));
          void 0 !== mm ? yield lx(Um, mm): yield Um
        }))()
      }
      flushWithTimeout(mm) {
        var Hm = this;
        return EU((function*() {
          const Um = Hm.flush();
          yield lx(Um, mm, (() => {
            Um.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (mm => {
          this._consecutiveFlushFailures++, this._flushJitter = ZD(), this._logger.error("PostHog logs flush failed:", mm)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const oD = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function zD(mm) {
      return String(mm) + "000000"
    }

    function JD(mm, Hm, Um, dm) {
      let xm = "";
      return dm && (xm = Object.keys(dm).sort().map((mm => `${JSON.stringify(mm)}:${JSON.stringify(dm[mm])}`)).join(",")), `${mm}\0${Hm}\0${null!=Um?Um:""}\0${xm}`
    }
    var uD = class {
      constructor(mm, Hm, Um) {
        this._instance = mm, this._config = Hm, this._logger = Um, this._series = new Map, this._flushTimer = new jD((() => this.flush().catch((mm => {
          this._logger.error("Metrics flush failed:", mm)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Lx, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Um = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: mm,
          type: "count",
          value: Hm,
          unit: null == Um ? void 0 : Um.unit,
          attributes: null == Um ? void 0 : Um.attributes
        })
      }
      gauge(mm, Hm, Um) {
        this._capture({
          name: mm,
          type: "gauge",
          value: Hm,
          unit: null == Um ? void 0 : Um.unit,
          attributes: null == Um ? void 0 : Um.attributes
        })
      }
      histogram(mm, Hm, Um) {
        this._capture({
          name: mm,
          type: "histogram",
          value: Hm,
          unit: null == Um ? void 0 : Um.unit,
          attributes: null == Um ? void 0 : Um.attributes
        })
      }
      flush() {
        var mm = this;
        const Hm = this._flushPromise,
          Um = function() {
            var Um = EU((function*() {
              Hm && (yield Hm.catch((() => {}))), yield mm._doFlush()
            }));
            return function() {
              return Um.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Um && (this._flushPromise = null)
          }));
        return this._flushPromise = Um, Um
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const mm = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(mm)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(mm) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Hm = this._runBeforeSend(mm);
        if (null === Hm) return;
        if (!Hm.name || "string" != typeof Hm.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Hm.value || !Number.isFinite(Hm.value)) return void this._logger.warn(`Dropping metric '${Hm.name}': value must be a finite number`);
        if ("count" === Hm.type && 0 > Hm.value) return void this._logger.warn(`Dropping count '${Hm.name}': counters are monotonic, value must be >= 0`);
        let Um, dm;
        try {
          Um = Hm.attributes ? Mx({}, Hm.attributes) : void 0, dm = JD(Hm.type, Hm.name, Hm.unit, Um)
        } catch (mm) {
          return void this._logger.warn(`Dropping metric '${Hm.name}': attributes could not be serialized`, mm)
        }
        let xm = this._series.get(dm);
        if (!xm) {
          if (!this._admitNewSeries()) return;
          xm = {
            name: Hm.name,
            type: Hm.type,
            unit: Hm.unit,
            attributes: Um,
            windowStartMs: Date.now()
          }, this._series.set(dm, xm)
        }
        const Am = this._typeByName.get(Hm.name);
        void 0 === Am ? this._typeByName.set(Hm.name, Hm.type) : Am === Hm.type || this._typeCollisionWarned.has(Hm.name) || (this._typeCollisionWarned.add(Hm.name), this._logger.warn(`Metric name '${Hm.name}' is already used as a ${Am}; recording it as a ${Hm.type} too will blend both series in charts. Use a distinct name.`)), this._fold(xm, Hm.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(mm, Hm) {
        switch (mm.type) {
          case "count":
            var Um;
            mm.total = (null !== (Um = mm.total) && void 0 !== Um ? Um : 0) + Hm;
            break;
          case "gauge":
            mm.last = Hm;
            break;
          case "histogram": {
            mm.hist || (mm.hist = {
              count: 0,
              sum: 0,
              min: Hm,
              max: Hm,
              bucketCounts: new Array(oD.length + 1).fill(0)
            });
            const Um = mm.hist;
            Um.count += 1, Um.sum += Hm, Um.min = Math.min(Um.min, Hm), Um.max = Math.max(Um.max, Hm), Um.bucketCounts[function(mm, Hm) {
              for (let Um = 0; Hm.length > Um; Um++)
                if (Hm[Um] >= mm) return Um;
              return Hm.length
            }(Hm, oD)] += 1;
            break
          }
        }
      }
      _runBeforeSend(mm) {
        const Hm = this._config.beforeSend;
        if (!Hm) return mm;
        const Um = pU(Hm) ? Hm : [Hm];
        let dm = mm;
        for (const xm of Um) try {
          const mm = xm(dm);
          if (!mm) return this._logger.info("Metric was rejected in beforeSend function"), null;
          dm = mm
        } catch (mm) {
          return this._logger.error("Error in beforeSend function for metric:", mm), null
        }
        return dm
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(CD(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var mm = this;
        return EU((function*() {
          if (mm._flushTimer.clear(), 0 === mm._series.size) return;
          const Hm = mm._series;
          mm._series = new Map, mm._seriesCapWarned = !1, mm._typeByName = new Map, mm._typeCollisionWarned = new Set;
          const Um = mm._generation,
            dm = yield mm._instance._sendMetricsBatch(mm._buildPayload(Hm));
          if (Um === mm._generation) switch (mm._retryAfter.record(dm), "retry-later" === dm.kind ? (mm._consecutiveFlushFailures++, mm._flushJitter = ZD()) : (mm._consecutiveFlushFailures = 0, mm._flushJitter = 1), mm._flushTimer.pending && mm._flushTimer.arm(mm._nextFlushDelay()), dm.kind) {
            case "ok":
              return;
            case "retry-later":
              return mm._mergeWindowBack(Hm), void mm._flushTimer.armNoEarlierThan(mm._nextFlushDelay());
            case "too-large":
              return void mm._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void mm._logger.error("Failed to send metrics batch:", dm.error)
          }
        }))()
      }
      _buildPayload(mm) {
        return Hm = this._buildMetrics(mm), Um = function(mm, Hm, Um) {
          return sD(mm, Hm, Um)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), dm = this._instance.getLibraryId(), xm = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: MD(Um)
            },
            scopeMetrics: [{
              scope: {
                name: dm,
                version: xm
              },
              metrics: Hm
            }]
          }]
        };
        var Hm, Um, dm, xm
      }
      _buildMetrics(mm) {
        const Hm = zD(Date.now()),
          Um = new Map;
        for (const Dm of mm.values()) {
          var dm;
          const mm = JD(Dm.type, Dm.name, Dm.unit, void 0);
          let Bm = Um.get(mm);
          Bm || (Bm = Mx({
            name: Dm.name
          }, Dm.unit && {
            unit: Dm.unit
          }), "count" === Dm.type ? Bm.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Dm.type ? Bm.gauge = {
            dataPoints: []
          } : Bm.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Um.set(mm, Bm));
          const Pm = RD(null !== (dm = Dm.attributes) && void 0 !== dm ? dm : {}, this._logger),
            Lm = zD(Dm.windowStartMs);
          if ("count" === Dm.type) {
            var xm;
            const mm = {
              attributes: Pm,
              startTimeUnixNano: Lm,
              timeUnixNano: Hm,
              asDouble: null !== (xm = Dm.total) && void 0 !== xm ? xm : 0
            };
            Bm.sum.dataPoints.push(mm)
          } else if ("gauge" === Dm.type) {
            var Am;
            const mm = {
              attributes: Pm,
              timeUnixNano: Hm,
              asDouble: null !== (Am = Dm.last) && void 0 !== Am ? Am : 0
            };
            Bm.gauge.dataPoints.push(mm)
          } else Dm.hist && Bm.histogram.dataPoints.push({
            attributes: Pm,
            startTimeUnixNano: Lm,
            timeUnixNano: Hm,
            count: Dm.hist.count,
            sum: Dm.hist.sum,
            min: Dm.hist.min,
            max: Dm.hist.max,
            bucketCounts: Dm.hist.bucketCounts,
            explicitBounds: oD
          })
        }
        return Array.from(Um.values())
      }
      _mergeWindowBack(mm) {
        for (const [dm, xm] of mm) {
          const mm = this._series.get(dm);
          if (mm) switch (mm.windowStartMs = Math.min(mm.windowStartMs, xm.windowStartMs), mm.type) {
            case "count":
              var Hm, Um;
              mm.total = (null !== (Hm = mm.total) && void 0 !== Hm ? Hm : 0) + (null !== (Um = xm.total) && void 0 !== Um ? Um : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (xm.hist)
                if (mm.hist) {
                  mm.hist.count += xm.hist.count, mm.hist.sum += xm.hist.sum, mm.hist.min = Math.min(mm.hist.min, xm.hist.min), mm.hist.max = Math.max(mm.hist.max, xm.hist.max);
                  for (let Hm = 0; mm.hist.bucketCounts.length > Hm; Hm++) mm.hist.bucketCounts[Hm] += xm.hist.bucketCounts[Hm]
                } else mm.hist = xm.hist
          } else this._admitNewSeries() && this._series.set(dm, xm)
        }
      }
    };
    const TD = function(mm) {
        let {
          debugEnabled: Hm
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = {
          _log(Um) {
            let dm;
            try {
              dm = typeof window > "u" ? void 0 : window
            } catch (mm) {
              return
            }
            for (var Am = arguments.length, Dm = new Array(Am > 1 ? Am - 1 : 0), Bm = 1; Bm < Am; Bm++) Dm[Bm - 1] = arguments[Bm];
            dm && (xm.DEBUG || dm.POSTHOG_DEBUG || Hm) && !qU(dm.console) && dm.console && ("__rrweb_original__" in dm.console[Um] ? dm.console[Um].__rrweb_original__ : dm.console[Um])(mm, ...Dm)
          },
          debug() {
            for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
            Um._log("debug", ...Hm)
          },
          info() {
            for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
            Um._log("log", ...Hm)
          },
          warn() {
            for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
            Um._log("warn", ...Hm)
          },
          error() {
            for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
            Um._log("error", ...Hm)
          },
          critical() {
            for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
            console.error(mm, ...Um)
          },
          uninitializedWarning(mm) {
            Um.error(`You must initialize PostHog before calling ${mm}`)
          },
          createLogger: (Hm, Um) => TD(`${mm} ${Hm}`, Um)
        };
        return Um
      },
      eD = TD("[PostHog.js]"),
      SD = eD.createLogger;

    function rD(mm, Hm) {
      pU(mm) && mm.forEach(Hm)
    }

    function gD(mm, Hm) {
      if (!tU(mm))
        if (pU(mm)) mm.forEach(Hm);
        else if ((mm => mm instanceof FormData)(mm)) mm.forEach(((mm, Um) => Hm(mm, Um)));
      else
        for (const Um in mm) NU.call(mm, Um) && Hm(mm[Um], Um)
    }
    const yD = function(mm) {
      for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
      for (const xm of Um)
        for (const Hm in xm) void 0 !== xm[Hm] && (mm[Hm] = xm[Hm]);
      return mm
    };

    function ED(mm) {
      const Hm = Object.keys(mm);
      let Um = Hm.length;
      const dm = new Array(Um);
      for (; Um--;) dm[Um] = [Hm[Um], mm[Hm[Um]]];
      return dm
    }
    const VD = function(mm) {
        return function() {
          try {
            for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
            return mm.apply(this, Um)
          } catch (mm) {
            eD.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), eD.critical(mm)
          }
        }
      },
      WD = function(mm) {
        const Hm = {};
        return gD(mm, (function(mm, Um) {
          (cU(mm) && mm.length > 0 || jU(mm)) && (Hm[Um] = mm)
        })), Hm
      };

    function OD(mm) {
      const Hm = Mx({}, mm);
      for (const Um of ["name", "message", "stack", "cause", "errors"]) try {
        Um in mm && (Hm[Um] = mm[Um])
      } catch (mm) {}
      return Hm
    }
    const fD = ["herokuapp.com", "vercel.app", "netlify.app"];

    function GD(mm) {
      const Hm = null == mm ? void 0 : mm.hostname;
      if (!cU(Hm)) return !1;
      const Um = Hm.split(".").slice(-2).join(".");
      for (const dm of fD)
        if (Um === dm) return !1;
      return !0
    }

    function wD(mm, Hm, Um, dm) {
      const {
        capture: xm = !1,
        passive: Am = !0
      } = null != dm ? dm : {};
      null == mm || mm.addEventListener(Hm, Um, {
        capture: xm,
        passive: Am
      })
    }

    function YD(mm) {
      return "ph_toolbar_internal" === mm.name
    }
    const iD = mm => {
      if (mU) {
        try {
          const Hm = mm + "=",
            Um = mU.cookie.split(";").filter((mm => mm.length));
          for (let mm = 0; Um.length > mm; mm++) {
            let dm = Um[mm];
            for (;
              " " == dm.charAt(0);) dm = dm.substring(1, dm.length);
            if (0 === dm.indexOf(Hm)) return decodeURIComponent(dm.substring(Hm.length, dm.length))
          }
        } catch (mm) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(mm) {
      return 0 > mm ? Math.ceil(mm) : Math.floor(mm)
    }), Number.isInteger || (Number.isInteger = function(mm) {
      return jU(mm) && isFinite(mm) && Math.floor(mm) === mm
    });
    var mB = class mm {
        constructor(mm) {
          if (this.bytes = mm, 16 !== mm.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Hm, Um, dm, xm) {
          if (!Number.isInteger(Hm) || !Number.isInteger(Um) || !Number.isInteger(dm) || !Number.isInteger(xm) || 0 > Hm || 0 > Um || 0 > dm || 0 > xm || Hm > 0xffffffffffff || Um > 4095 || dm > 1073741823 || xm > 4294967295) throw new RangeError("invalid field value");
          const Am = new Uint8Array(16);
          return Am[0] = Hm / Math.pow(2, 40), Am[1] = Hm / Math.pow(2, 32), Am[2] = Hm / Math.pow(2, 24), Am[3] = Hm / Math.pow(2, 16), Am[4] = Hm / 256, Am[5] = Hm, Am[6] = 112 | Um >>> 8, Am[7] = Um, Am[8] = 128 | dm >>> 24, Am[9] = dm >>> 16, Am[10] = dm >>> 8, Am[11] = dm, Am[12] = xm >>> 24, Am[13] = xm >>> 16, Am[14] = xm >>> 8, Am[15] = xm, new mm(Am)
        }
        toString() {
          let mm = "";
          for (let Hm = 0; this.bytes.length > Hm; Hm++) mm = mm + (this.bytes[Hm] >>> 4).toString(16) + (15 & this.bytes[Hm]).toString(16), 3 !== Hm && 5 !== Hm && 7 !== Hm && 9 !== Hm || (mm += "-");
          if (36 !== mm.length) throw new Error("Invalid UUIDv7 was generated");
          return mm
        }
        clone() {
          return new mm(this.bytes.slice(0))
        }
        equals(mm) {
          return 0 === this.compareTo(mm)
        }
        compareTo(mm) {
          for (let Hm = 0; 16 > Hm; Hm++) {
            const Um = this.bytes[Hm] - mm.bytes[Hm];
            if (0 !== Um) return Math.sign(Um)
          }
          return 0
        }
      },
      HB = class {
        generate() {
          const mm = this.generateOrAbort();
          if (!qU(mm)) return mm;
          {
            this._timestamp = 0;
            const mm = this.generateOrAbort();
            if (qU(mm)) throw new Error("Could not generate UUID after timestamp reset");
            return mm
          }
        }
        generateOrAbort() {
          const mm = (() => {
            const mm = Date.now();
            return jU(mm) && isFinite(mm) ? Math.min(Math.max(Math.floor(mm), 0), 0xffffffffffff) : 0
          })();
          if (mm > this._timestamp) this._timestamp = mm, this._resetCounter();
          else {
            if (this._timestamp >= mm + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return mB.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new dB
        }
      };
    let UB = mm => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Hm = 0; mm.length > Hm; Hm++) mm[Hm] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return mm
    };
    wH && !qU(wH.crypto) && crypto.getRandomValues && (UB = mm => crypto.getRandomValues(mm));
    var dB = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (UB(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let xB;
    const AB = () => DB().toString(),
      DB = () => (xB || (xB = new HB)).generate();
    let BB = "";
    const PB = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let LB = null;
    const FB = {
      _is_supported() {
        if (!XU(LB)) return LB;
        if (LB = !1, mU) try {
          const mm = `__ph_cookie_support_${AB()}`;
          FB._set(mm, "xyz"), LB = '"xyz"' === iD(mm), FB._remove(mm)
        } catch (dm) {
          LB = !1
        }
        return LB
      },
      _error(mm) {
        eD.error("cookieStore error: " + mm)
      },
      _get: iD,
      _parse(mm) {
        let Hm;
        try {
          Hm = JSON.parse(FB._get(mm)) || {}
        } catch (mm) {}
        return Hm
      },
      _set(mm, Hm, Um, dm, xm) {
        if (!mU) return !1;
        try {
          let Am = "",
            Dm = "";
          const Bm = function(mm, Hm) {
            if (Hm) {
              let Hm = function(mm) {
                let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mU;
                if (BB) return BB;
                if (!Hm) return "";
                if (["localhost", "127.0.0.1"].includes(mm)) return "";
                const Um = mm.split(".");
                let dm = Math.min(Um.length, 8);
                const xm = "dmn_chk_" + AB();
                for (; !BB && dm--;) {
                  const mm = Um.slice(dm).join("."),
                    Am = xm + "=1;domain=." + mm + ";path=/";
                  Hm.cookie = Am + ";max-age=3", Hm.cookie.includes(xm) && (Hm.cookie = Am + ";max-age=0", BB = mm)
                }
                return BB
              }(mm);
              if (!Hm) {
                const Um = (mm => {
                  const Hm = mm.match(PB);
                  return Hm ? Hm[0] : ""
                })(mm);
                Um !== Hm && eD.info("Warning: cookie subdomain discovery mismatch", Um, Hm), Hm = Um
              }
              return Hm ? "; domain=." + Hm : ""
            }
            return ""
          }(mU.location.hostname, dm);
          if (Um) {
            const mm = new Date;
            mm.setTime(mm.getTime() + 864e5 * Um), Am = "; expires=" + mm.toUTCString()
          }
          xm && (Dm = "; secure");
          const Pm = mm + "=" + encodeURIComponent(JSON.stringify(Hm)) + Am + "; SameSite=Lax; path=/" + Bm + Dm;
          return Pm.length > 3686.4 && eD.warn("cookieStore warning: large cookie, len=" + Pm.length), mU.cookie = Pm, !0
        } catch (mm) {
          return !1
        }
      },
      _remove(mm, Hm) {
        if ((null == mU ? void 0 : mU.cookie) && (!Hm || !XU(iD(mm)))) try {
          FB._set(mm, "", -1, Hm)
        } catch (mm) {
          return
        }
      }
    };
    let hB = null;
    const bB = {
        _is_supported() {
          if (!XU(hB)) return hB;
          let mm = !0;
          if (qU(wH)) mm = !1;
          else try {
            const Hm = "__mplssupport__";
            bB._set(Hm, "xyz"), '"xyz"' !== bB._get(Hm) && (mm = !1), bB._remove(Hm)
          } catch (xm) {
            mm = !1
          }
          return mm || eD.error("localStorage unsupported; falling back to cookie store"), hB = mm, mm
        },
        _error(mm) {
          eD.error("localStorage error: " + mm)
        },
        _get(mm) {
          try {
            return null == wH ? void 0 : wH.localStorage.getItem(mm)
          } catch (mm) {
            bB._error(mm)
          }
          return null
        },
        _parse(mm) {
          try {
            return JSON.parse(bB._get(mm)) || {}
          } catch (mm) {}
          return null
        },
        _set(mm, Hm) {
          try {
            return null == wH || wH.localStorage.setItem(mm, JSON.stringify(Hm)), !0
          } catch (mm) {
            bB._error(mm)
          }
          return !1
        },
        _remove(mm) {
          try {
            null == wH || wH.localStorage.removeItem(mm)
          } catch (mm) {
            bB._error(mm)
          }
        }
      },
      aB = [Rm, Bm, am, Pm, Nm, hm, Fm, Lm, lm],
      kB = [qm, Qm, im, mH, cH, qH, Zm, sH],
      RB = mm => mm + "_cpm",
      lB = ["__proto__", "constructor", "prototype"],
      IB = mm => {
        if (!KU(mm)) return {};
        const Hm = {};
        return Object.keys(mm).forEach((Um => {
          -1 === lB.indexOf(Um) && (Hm[Um] = mm[Um])
        })), Hm
      },
      NB = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Um = {};
        return [...kB, ...Hm].forEach((Hm => {
          const dm = mm[Hm];
          qU(dm) || XU(dm) || "" === dm || (Um[Hm] = dm)
        })), Um
      },
      sB = mm => {
        let Hm = 5381,
          Um = 2166136261;
        for (let dm = 0; mm.length > dm; dm++) {
          const xm = mm.charCodeAt(dm);
          Hm = 33 * Hm ^ xm, Um = Math.imul(Um ^ xm, 16777619)
        }
        return mm.length.toString(36) + "." + (Hm >>> 0).toString(36) + "." + (Um >>> 0).toString(36)
      },
      pB = (mm, Hm) => ({
        p: Hm,
        f: sB(JSON.stringify(mm))
      }),
      MB = (mm, Hm) => {
        if (!Hm) return {
          properties: [],
          isValid: !1
        };
        try {
          const Um = FB._parse(RB(mm)),
            dm = (null == Um ? void 0 : Um.f) === sB(Hm) && pU(Um.p);
          return {
            properties: dm ? Um.p : [],
            isValid: dm
          }
        } catch (mm) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      KB = (mm, Hm) => Hm + "|" + (FB._get(RB(mm)) || ""),
      QB = {},
      qB = {
        _is_supported: () => !0,
        _error(mm) {
          eD.error("memoryStorage error: " + mm)
        },
        _get: mm => mm in QB ? QB[mm] : null,
        _parse: mm => mm in QB ? QB[mm] : null,
        _set: (mm, Hm) => (QB[mm] = Hm, !0),
        _remove(mm) {
          delete QB[mm]
        }
      };
    let cB = null;
    const vB = {
      _is_supported() {
        if (!XU(cB)) return cB;
        if (cB = !0, qU(wH)) cB = !1;
        else try {
          const mm = "__support__";
          vB._set(mm, "xyz"), '"xyz"' !== vB._get(mm) && (cB = !1), vB._remove(mm)
        } catch (dm) {
          cB = !1
        }
        return cB
      },
      _error(mm) {
        eD.error("sessionStorage error: ", mm)
      },
      _get(mm) {
        try {
          return null == wH ? void 0 : wH.sessionStorage.getItem(mm)
        } catch (mm) {
          vB._error(mm)
        }
        return null
      },
      _parse(mm) {
        try {
          return JSON.parse(vB._get(mm)) || null
        } catch (mm) {}
        return null
      },
      _set(mm, Hm) {
        try {
          return null == wH || wH.sessionStorage.setItem(mm, JSON.stringify(Hm)), !0
        } catch (mm) {
          vB._error(mm)
        }
        return !1
      },
      _remove(mm) {
        try {
          null == wH || wH.sessionStorage.removeItem(mm)
        } catch (mm) {
          vB._error(mm)
        }
      }
    };
    var XB = class {
      constructor(mm) {
        this._instance = mm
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
      optInOut(mm) {
        this.RUm._set(this._storageKey, mm ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.RUm._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: mm,
          opt_out_capturing_cookie_prefix: Hm,
          consent_persistence_name: Um
        } = this._instance.config;
        return Um || (Hm ? Hm + mm : "__ph_opt_in_out_" + mm)
      }
      get _storedConsent() {
        const mm = this.RUm._get(this._storageKey);
        return rU(mm) ? 1 : aU(gU, mm) ? 0 : -1
      }
      get RUm() {
        const mm = this._config.opt_out_capturing_persistence_type,
          Hm = "localStorage" === mm ? bB : FB,
          Um = Hm._is_supported() ? Hm : qB;
        if (!this._persistentStore || this._persistentStore !== Um) {
          this._persistentStore = Um;
          const Hm = "localStorage" === mm ? FB : bB;
          Hm._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(rU(Hm._get(this._storageKey))), Hm._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == iH ? void 0 : iH.doNotTrack, null == iH ? void 0 : iH.msDoNotTrack, PU.doNotTrack, null == iH ? void 0 : iH.globalPrivacyControl].some((mm => rU(mm)))
      }
    };

    function tB(mm, Hm) {
      var Um;
      const dm = null == mm || null === (Um = mm.config) || void 0 === Um ? void 0 : Um.get_current_url;
      if (!MU(dm)) return Hm;
      try {
        const mm = dm(Hm);
        return cU(mm) && mm ? mm : Hm
      } catch (mm) {
        return eD.error("Error in get_current_url, falling back to window.location.href", mm), Hm
      }
    }

    function jB(mm) {
      var Hm;
      return mm instanceof Element && ("__POSTHOG_TOOLBAR__" === mm.id || !!(null === (Hm = mm.closest) || void 0 === Hm ? void 0 : Hm.call(mm, ".toolbar-global-fade-container")))
    }

    function ZB(mm) {
      return !!mm && 1 === mm.nodeType
    }

    function CB(mm, Hm) {
      return !!mm && !!mm.tagName && mm.tagName.toLowerCase() === Hm.toLowerCase()
    }

    function nB(mm) {
      return !!mm && 3 === mm.nodeType
    }

    function oB(mm) {
      return !!mm && 11 === mm.nodeType && ZB(mm.host)
    }

    function zB(mm) {
      return mm ? kU(mm).split(/\s+/) : []
    }

    function JB(mm, Hm) {
      const Um = function(mm) {
        var Hm;
        const Um = null == wH || null === (Hm = wH.location) || void 0 === Hm ? void 0 : Hm.href;
        return qU(Um) ? void 0 : tB(mm, Um)
      }(Hm);
      return !!(Um && mm && mm.some((mm => Um.match(mm))))
    }

    function uB(mm) {
      let Hm = "";
      switch (typeof mm.className) {
        case "string":
          Hm = mm.className;
          break;
        case "object":
          Hm = (mm.className && "baseVal" in mm.className ? mm.className.baseVal : null) || mm.getAttribute("class") || "";
          break;
        default:
          Hm = ""
      }
      return zB(Hm)
    }

    function TB(mm) {
      return tU(mm) ? null : kU(mm).split(/(\s+)/).filter((mm => RP(mm))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function eB(mm) {
      let Hm = "";
      return DP(mm) && !BP(mm) && mm.childNodes && mm.childNodes.length && gD(mm.childNodes, (function(mm) {
        var Um;
        nB(mm) && mm.textContent && (Hm += null !== (Um = TB(mm.textContent)) && void 0 !== Um ? Um : "")
      })), kU(Hm)
    }

    function SB(mm) {
      var Hm;
      return qU(mm.target) ? mm.srcElement || null : (null === (Hm = mm.target) || void 0 === Hm ? void 0 : Hm.shadowRoot) ? mm.composedPath()[0] || null : mm.target || null
    }
    const rB = ["a", "button", "form", "input", "select", "textarea", "label"];

    function gB(mm, Hm) {
      const Um = mm.matches || mm.matchesSelector || mm.msMatchesSelector || mm.mozMatchesSelector || mm.webkitMatchesSelector || mm.oMatchesSelector;
      try {
        return !!Um && Um.call(mm, Hm)
      } catch (mm) {
        return !1
      }
    }

    function yB(mm, Hm) {
      if (qU(Hm)) return !0;
      for (const Um of mm)
        if (Hm.some((mm => gB(Um, mm)))) return !0;
      return !1
    }

    function EB(mm) {
      const Hm = mm.parentNode;
      return !(!Hm || !ZB(Hm)) && Hm
    }
    const VB = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      WB = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      OB = [...WB, "+", "-", "\u2212", "\u2013"],
      fB = OB.length + 10,
      GB = ["button", "a", "input", "select", "textarea", "label"],
      wB = ["button", "link", "tab", "menuitem", "option"],
      YB = (mm, Hm) => /[a-z0-9]/i.test(Hm) ? aU(OB, Hm) ? new RegExp(`\\b${Hm}\\b`).test(mm) : mm.includes(Hm) : mm === Hm,
      iB = mm => aU(GB, mm.tagName.toLowerCase()) || aU(wB, (mm.getAttribute("role") || "").toLowerCase());

    function mP(mm) {
      let Hm = "",
        Um = "";
      const dm = mm => {
        ZB(mm) && DP(mm) && !BP(mm) && (Hm += ` ${eB(mm)}`, Um = Um || mm.getAttribute("aria-label") || "", gD(mm.childNodes, dm))
      };
      dm(mm), Hm = kU(Hm.replace(/\s+/g, " "));
      const xm = (RP(Hm) ? Hm : "").toLowerCase(),
        Am = mm.getAttribute("aria-label") || (xm ? "" : Um);
      return {
        safeText: xm,
        ariaLabel: kU(Am).toLowerCase()
      }
    }
    const HP = [".ph-no-rageclick", ".ph-no-capture"],
      UP = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function dP(mm, Hm) {
      if (!wH || xP(mm)) return !1;
      let Um, dm, xm;
      var Am, Dm;
      if (CU(Hm) ? (Um = !!Hm && HP, dm = void 0, xm = !1) : (Um = null !== (Am = null == Hm ? void 0 : Hm.css_selector_ignorelist) && void 0 !== Am ? Am : HP, dm = null == Hm ? void 0 : Hm.content_ignorelist, xm = null !== (Dm = null == Hm ? void 0 : Hm.ignore_text_selection) && void 0 !== Dm && Dm), !1 === Um) return !1;
      if (xm && function(mm) {
          return !(!mm || !ZB(mm)) && (!!CB(mm, "textarea") || (CB(mm, "input") ? aU(UP, (mm.getAttribute("type") || "").toLowerCase()) : function(mm) {
            var Hm;
            if (mm.isContentEditable) return !0;
            const Um = null === (Hm = mm.getAttribute) || void 0 === Hm ? void 0 : Hm.call(mm, "contenteditable");
            return "true" === Um || "" === Um
          }(mm)))
        }(mm)) return !1;
      const {
        targetElementList: Bm
      } = AP(mm, !1);
      return !(dm && function(mm, Hm) {
        let Um, {
          safeText: dm,
          ariaLabel: xm
        } = Hm;
        if (!0 === mm) Um = WB;
        else {
          if (!pU(mm)) return !1;
          if (mm.length > fB) return eD.error(`[PostHog] content_ignorelist array cannot exceed ${fB} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Um = mm.map((mm => mm.toLowerCase()))
        }
        return Um.some((mm => YB(dm, mm) || YB(xm, mm)))
      }(dm, function(mm, Hm) {
        for (const Um of Hm)
          if (iB(Um)) return mP(Um);
        for (const Um of Hm) {
          try {
            if ("pointer" !== (null == wH ? void 0 : wH.getComputedStyle(Um).getPropertyValue("cursor"))) break
          } catch (mm) {
            break
          }
          const Hm = mP(Um);
          if (Hm.safeText || Hm.ariaLabel) return Hm
        }
        return mP(mm)
      }(mm, Bm)) || yB(Bm, Um))
    }
    const xP = mm => !mm || CB(mm, "html") || !ZB(mm),
      AP = (mm, Hm) => {
        if (!wH || xP(mm)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Um = !1;
        const dm = [mm];
        let xm = mm;
        for (; xm.parentNode && !CB(xm, "body");) {
          if (oB(xm.parentNode)) {
            dm.push(xm.parentNode.host), xm = xm.parentNode.host;
            continue
          }
          const Am = EB(xm);
          if (!Am) break;
          if (Hm || rB.indexOf(Am.tagName.toLowerCase()) > -1) Um = !0;
          else try {
            const mm = wH.getComputedStyle(Am);
            mm && "pointer" === mm.getPropertyValue("cursor") && (Um = !0)
          } catch (mm) {}
          dm.push(Am), xm = Am
        }
        return {
          parentIsUsefulElement: Um,
          targetElementList: dm
        }
      };

    function DP(mm) {
      const Hm = new Set;
      let Um = 0;
      for (let Am = mm; Am.parentNode && !CB(Am, "body"); Am = Am.parentNode) {
        if (Um++ >= 1e3 || Hm.has(Am)) return !1;
        Hm.add(Am);
        const mm = uB(Am);
        if (aU(mm, "ph-sensitive") || aU(mm, "ph-no-capture")) return !1
      }
      if (aU(uB(mm), "ph-include")) return !0;
      const dm = mm.type || "";
      if (cU(dm)) switch (dm.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const xm = mm.name || mm.id || "";
      return !cU(xm) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(xm.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function BP(mm) {
      return !!(CB(mm, "input") && !["button", "checkbox", "submit", "reset"].includes(mm.type) || CB(mm, "select") || CB(mm, "textarea") || "true" === mm.getAttribute("contenteditable"))
    }
    const PP = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      LP = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      FP = [16, 15, 14, 13],
      hP = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      bP = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      aP = /[0-9A-Za-z_]/;

    function kP(mm) {
      let Hm = 0,
        Um = !1;
      for (let dm = mm.length - 1; dm >= 0; dm--) {
        let xm = mm.charCodeAt(dm) - 48;
        Um && (xm *= 2, xm > 9 && (xm -= 9)), Hm += xm, Um = !Um
      }
      return Hm % 10 == 0
    }

    function RP(mm) {
      let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tU(mm)) return !1;
      if (cU(mm)) {
        if (mm = kU(mm), Hm ? PP.test((mm || "").replace(/[- ]/g, "")) : function(mm) {
            let Hm;
            for (LP.lastIndex = 0; Hm = LP.exec(mm);) {
              const mm = Hm[2];
              if (!mm) continue;
              const Um = mm.replace(/[- ]/g, "");
              for (let Hm = 0; Um.length > Hm; Hm++)
                for (const mm of FP) {
                  const dm = Hm + mm;
                  if (Um.length >= dm) {
                    const mm = Um.slice(Hm, dm);
                    if (PP.test(mm) && kP(mm)) return !0
                  }
                }
            }
            return !1
          }(mm)) return !1;
        if (Hm ? hP.test(mm) : function(mm) {
            let Hm;
            for (bP.lastIndex = 0; Hm = bP.exec(mm);) {
              const mm = Hm[1],
                Um = Hm[3];
              if (!(mm && Um && aP.test(mm) && aP.test(Um))) return !0
            }
            return !1
          }(mm)) return !1
      }
      return !0
    }

    function lP(mm) {
      let Hm = eB(mm);
      return Hm = `${Hm} ${IP(mm)}`.trim(), RP(Hm) ? Hm : ""
    }

    function IP(mm) {
      let Hm = "";
      return mm && mm.childNodes && mm.childNodes.length && gD(mm.childNodes, (function(mm) {
        var Um;
        if (mm && "span" === (null === (Um = mm.tagName) || void 0 === Um ? void 0 : Um.toLowerCase())) try {
          const Um = eB(mm);
          Hm = `${Hm} ${Um}`.trim(), mm.childNodes && mm.childNodes.length && (Hm = `${Hm} ${IP(mm)}`.trim())
        } catch (mm) {
          eD.error("[AutoCapture]", mm)
        }
      })), Hm
    }

    function NP(mm) {
      return mm.replace(/"|\\"/g, '\\"')
    }

    function sP(mm) {
      const Hm = mm.attr__class;
      if (Hm) return pU(Hm) ? Hm : zB(Hm)
    }
    const pP = SD("[Dead Clicks]"),
      MP = () => !0,
      KP = mm => {
        var Hm;
        const Um = !!(null === (Hm = mm.instance.persistence) || void 0 === Hm ? void 0 : Hm.get_property(rm)),
          dm = mm.instance.config.capture_dead_clicks;
        return CU(dm) ? dm : !!KU(dm) || Um
      };
    var QP = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(mm, Hm, Um) {
        this.instance = mm, this.isEnabled = Hm, this.onCapture = Um, this.startIfEnabledOrStop()
      }
      onRemoteConfig(mm) {
        if (!mm.ok) return;
        const Hm = mm.config;
        "captureDeadClicks" in Hm && (this.instance.persistence && this.instance.persistence.register({
          [rm]: Hm.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(mm) {
        var Hm, Um, dm;
        (null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm ? void 0 : Hm.initDeadClicksAutocapture) ? mm(): null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (dm = Um.loadExternalDependency) || void 0 === dm || dm.call(Um, this.instance, "dead-clicks-autocapture", (Hm => {
          Hm ? pP.error("failed to load script", Hm) : mm()
        }))
      }
      _start() {
        var mm;
        if (mU) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (mm = PU.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.initDeadClicksAutocapture)) {
            const mm = KU(this.instance.config.capture_dead_clicks) ? Mx({}, this.instance.config.capture_dead_clicks) : {};
            mm.__onCapture = this.onCapture, this.onCapture && (mm.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = PU.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, mm), this._lazyLoadedDeadClicksAutocapture.start(mU), pP.info("starting...")
          }
        } else pP.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, pP.info("stopping..."))
      }
    };
    const qP = SD("[SegmentIntegration]");

    function cP(mm, Hm) {
      let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const dm = mm.config.segment;
      if (!dm) return Hm();
      const {
        analytics: xm,
        filterProperties: Am
      } = (mm => MU(mm.register))(Dm = dm) ? {
        analytics: Dm
      } : Dm;
      var Dm;
      ! function(mm, Hm, Um, dm) {
        const xm = Hm => {
            const xm = () => Hm.anonymousId() || AB();
            mm.config.get_device_id = xm, dm && Hm.id() && (mm.register({
              distinct_id: Hm.id(),
              $device_id: xm()
            }), mm.persistence.set_property(sH, yH)), Um(dm ? void 0 : Hm.anonymousId() || void 0)
          },
          Am = Hm.user();
        "then" in Am && MU(Am.then) ? Am.then(xm) : xm(Am)
      }(mm, xm, (Um => {
        xm.register(function(mm, Hm) {
          let {
            filterProperties: Um
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || qP.warn("This browser does not have Promise support, and can not use the segment integration");
          const dm = (dm, xm) => {
            if (!xm) return dm;
            const Am = !!Hm && dm.event.anonymousId === Hm && !dm.event.userId;
            Am || dm.event.userId || dm.event.anonymousId === mm.get_distinct_id() || (qP.info("No userId set, resetting PostHog"), mm.reset()), Am || (Hm = void 0), dm.event.userId && dm.event.userId !== mm.get_distinct_id() && (qP.info("UserId set, identifying with PostHog"), mm.identify(dm.event.userId));
            let Dm = mm.calculateEventProperties(xm, dm.event.properties);
            if (!tU(Um)) {
              const mm = dm.event.properties || {},
                Hm = {};
              for (const Um of Object.keys(Dm)) NU.call(mm, Um) || (Hm[Um] = Dm[Um]);
              const xm = ((mm, Hm) => {
                const Um = pU(mm) ? mm : [mm];
                let dm = Mx({}, Hm);
                for (const xm of Um) try {
                  if (dm = xm(dm), tU(dm)) return null
                } catch (mm) {
                  return qP.error("Error in Segment filterProperties:", mm), null
                }
                return dm
              })(Um, Hm);
              if (tU(xm)) return dm;
              Dm = xm
            }
            return dm.event.properties = Object.assign({}, Dm, dm.event.properties), dm
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: mm => dm(mm, mm.event.event),
            page: mm => dm(mm, WH),
            identify: mm => dm(mm, fH),
            screen: mm => dm(mm, "$screen")
          }
        }(mm, Um, {
          filterProperties: Am
        })).then((() => {
          Hm()
        }), (mm => {
          qP.error("Failed to register the Segment integration", mm), Hm()
        }))
      }), Um)
    }
    const vP = "posthog-js";

    function XP(mm) {
      let {
        organization: Hm,
        projectId: Um,
        prefix: dm,
        severityAllowList: xm = ["error"],
        sendExceptionsToPostHog: Am = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Dm => {
        var Bm, Pm, Lm, Fm, hm;
        if ("*" !== xm && !xm.includes(Dm.level) || !mm.__loaded) return Dm;
        Dm.tags || (Dm.tags = {});
        const bm = mm.requestRouter.endpointFor("ui", `/project/${mm.config.token}/person/${mm.get_distinct_id()}`);
        Dm.tags["PostHog Person URL"] = bm, mm.sessionRecordingStarted() && (Dm.tags["PostHog Recording URL"] = mm.get_session_replay_url({
          withTimestamp: !0
        }));
        const am = (null === (Bm = Dm.exception) || void 0 === Bm ? void 0 : Bm.values) || [],
          km = am.map((mm => Mx(Mx({}, mm), {}, {
            stacktrace: mm.stacktrace ? Mx(Mx({}, mm.stacktrace), {}, {
              type: "raw",
              frames: (mm.stacktrace.frames || []).map((mm => Mx(Mx({}, mm), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Rm = {
            $exception_message: (null === (Pm = am[0]) || void 0 === Pm ? void 0 : Pm.value) || Dm.message,
            $exception_type: null === (Lm = am[0]) || void 0 === Lm ? void 0 : Lm.type,
            $exception_level: Dm.level,
            $exception_list: km,
            $sentry_event_id: Dm.event_id,
            $sentry_exception: Dm.exception,
            $sentry_exception_message: (null === (Fm = am[0]) || void 0 === Fm ? void 0 : Fm.value) || Dm.message,
            $sentry_exception_type: null === (hm = am[0]) || void 0 === hm ? void 0 : hm.type,
            $sentry_tags: Dm.tags
          };
        var lm;
        return Hm && Um && (Rm.$sentry_url = (dm || "https://sentry.io/organizations/") + Hm + "/issues/?project=" + Um + "&query=" + Dm.event_id), Am && (null === (lm = mm.exceptions) || void 0 === lm || lm.sendExceptionEvent(Rm)), Dm
      }
    }
    var tP = class {
        constructor(mm, Hm, Um, dm, xm, Am) {
          this.name = vP, this.setupOnce = function(Dm) {
            Dm(XP(mm, {
              organization: Hm,
              projectId: Um,
              prefix: dm,
              severityAllowList: xm,
              sendExceptionsToPostHog: null == Am || Am
            }))
          }
        }
      },
      jP = class {
        constructor(mm) {
          this._onSessionIdChange = (mm, Hm, Um) => {
            Um && (Um.noSessionId || Um.activityTimeout || Um.sessionPastMaximumLength || Um.crossTabAdoption) && (eD.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: mm,
              changeReason: Um
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = mm, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var mm;
          this._unsubscribeSessionId = null === (mm = this._instance.sessionManager) || void 0 === mm ? void 0 : mm.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var mm;
          null === (mm = this._unsubscribeSessionId) || void 0 === mm || mm.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(mm, Hm) {
          var Um;
          const dm = this._previousPageViewProperties(mm, Hm);
          return this._currentPageview = {
            pathname: null !== (Um = null == wH ? void 0 : wH.location.pathname) && void 0 !== Um ? Um : "",
            pageViewId: Hm,
            timestamp: mm
          }, this._instance.scrollManager.resetContext(), dm
        }
        doPageLeave(mm) {
          var Hm;
          return this._previousPageViewProperties(mm, null === (Hm = this._currentPageview) || void 0 === Hm ? void 0 : Hm.pageViewId)
        }
        doEvent() {
          var mm;
          return {
            $pageview_id: null === (mm = this._currentPageview) || void 0 === mm ? void 0 : mm.pageViewId
          }
        }
        _previousPageViewProperties(mm, Hm) {
          const Um = this._currentPageview;
          if (!Um) return {
            $pageview_id: Hm
          };
          let dm = {
            $pageview_id: Hm,
            $prev_pageview_id: Um.pageViewId
          };
          const xm = this._instance.scrollManager.getContext();
          if (xm && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: mm,
              lastScrollY: Hm,
              maxScrollY: Um,
              maxContentHeight: Am,
              lastContentY: Dm,
              maxContentY: Bm
            } = xm;
            if (!(qU(mm) || qU(Hm) || qU(Um) || qU(Am) || qU(Dm) || qU(Bm))) {
              mm = Math.ceil(mm), Hm = Math.ceil(Hm), Um = Math.ceil(Um), Am = Math.ceil(Am), Dm = Math.ceil(Dm), Bm = Math.ceil(Bm);
              const xm = mm > 1 ? fU(Hm / mm, 0, 1, eD) : 1,
                Pm = mm > 1 ? fU(Um / mm, 0, 1, eD) : 1,
                Lm = Am > 1 ? fU(Dm / Am, 0, 1, eD) : 1,
                Fm = Am > 1 ? fU(Bm / Am, 0, 1, eD) : 1;
              dm = yD(dm, {
                $prev_pageview_last_scroll: Hm,
                $prev_pageview_last_scroll_percentage: xm,
                $prev_pageview_max_scroll: Um,
                $prev_pageview_max_scroll_percentage: Pm,
                $prev_pageview_last_content: Dm,
                $prev_pageview_last_content_percentage: Lm,
                $prev_pageview_max_content: Bm,
                $prev_pageview_max_content_percentage: Fm
              })
            }
          }
          return Um.pathname && (dm.$prev_pageview_pathname = Um.pathname), Um.timestamp && (dm.$prev_pageview_duration = (mm.getTime() - Um.timestamp.getTime()) / 1e3), dm
        }
      };
    const ZP = ["flags", "surveys"],
      CP = {
        [Km]: {
          exposure: "hidden"
        },
        [Xm]: {
          exposure: "hidden"
        },
        [tm]: {
          exposure: "hidden"
        },
        [om]: {
          exposure: "hidden"
        },
        [Zm]: {
          exposure: "hidden"
        },
        [nm]: {
          exposure: "hidden"
        },
        [zm]: {
          exposure: "event"
        },
        [Jm]: {
          exposure: "hidden"
        },
        [ym]: {
          exposure: "hidden"
        },
        [um]: {
          exposure: "event"
        },
        [Tm]: {
          exposure: "hidden"
        },
        [em]: {
          exposure: "event"
        },
        [Sm]: {
          exposure: "event"
        },
        [rm]: {
          exposure: "event"
        },
        [gm]: {
          exposure: "hidden"
        },
        [Em]: {
          exposure: "event"
        },
        [Vm]: {
          exposure: "hidden"
        },
        [Wm]: {
          exposure: "hidden"
        },
        [im]: {
          exposure: "hidden"
        },
        [mH]: {
          exposure: "event"
        },
        [Om]: {
          exposure: "event",
          shouldSkipFromEventProperties: mm => XU(mm)
        },
        [HH]: {
          exposure: "event"
        },
        [UH]: {
          exposure: "event"
        },
        [dH]: {
          exposure: "event"
        },
        [xH]: {
          exposure: "event"
        },
        [AH]: {
          exposure: "hidden"
        },
        [am]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Bm]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Dm]: {
          exposure: "hidden"
        },
        [Pm]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Nm]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [hm]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [bm]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [sm]: {
          exposure: "hidden"
        },
        [pm]: {
          exposure: "hidden"
        },
        [Rm]: {
          exposure: "hidden"
        },
        [km]: {
          exposure: "hidden"
        },
        [BH]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [PH]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [LH]: {
          exposure: "event"
        },
        [FH]: {
          exposure: "hidden"
        },
        [hH]: {
          exposure: "hidden"
        },
        [bH]: {
          exposure: "hidden"
        },
        [aH]: {
          exposure: "hidden"
        },
        [kH]: {
          exposure: "hidden"
        },
        [RH]: {
          exposure: "event"
        },
        [lH]: {
          exposure: "event"
        },
        [IH]: {
          exposure: "event"
        },
        [NH]: {
          exposure: "event"
        },
        [lm]: {
          exposure: "hidden"
        },
        [Im]: {
          exposure: "hidden"
        },
        [DH]: {
          exposure: "event"
        },
        [Lm]: {
          exposure: "hidden"
        },
        [Fm]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [sH]: {
          exposure: "hidden"
        },
        [pH]: {
          exposure: "hidden"
        },
        [MH]: {
          exposure: "hidden"
        },
        [KH]: {
          exposure: "hidden"
        },
        [QH]: {
          exposure: "hidden"
        },
        [qH]: {
          exposure: "hidden"
        },
        [cH]: {
          exposure: "hidden"
        },
        [fm]: {
          exposure: "event"
        },
        [Gm]: {
          exposure: "event"
        },
        [wm]: {
          exposure: "event"
        },
        [Ym]: {
          exposure: "event"
        },
        [tH]: {
          exposure: "event"
        },
        [jH]: {
          exposure: "event"
        },
        [ZH]: {
          exposure: "hidden"
        },
        [CH]: {
          exposure: "hidden"
        },
        [nH]: {
          exposure: "hidden"
        },
        [oH]: {
          exposure: "hidden"
        },
        [zH]: {
          exposure: "hidden"
        },
        [JH]: {
          exposure: "hidden"
        },
        [uH]: {
          exposure: "hidden"
        },
        [TH]: {
          exposure: "hidden"
        },
        [eH]: {
          exposure: "hidden"
        },
        [SH]: {
          exposure: "event"
        }
      },
      nP = [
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
      oP = mm => {
        const Hm = CP[mm];
        if (Hm) return Hm;
        for (const [Um, dm] of nP)
          if (0 === mm.indexOf(Um)) return dm
      };

    function zP() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (dm) {
        return
      }
    }
    const JP = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (dm) {
          return !1
        }
      },
      uP = (mm, Hm) => mm >= Hm && JP(),
      TP = (mm, Hm, Um, dm) => {
        if (0 === mm) {
          if (JP()) {
            const mm = Hm + 1;
            return mm === Um && dm(), mm
          }
          return Hm
        }
        return 0
      },
      eP = (mm, Hm) => {
        try {
          let Um;
          return JSON.stringify(mm, ((mm, Hm) => {
            var dm;
            return uU(Hm) ? (null !== (dm = Um) && void 0 !== dm || (Um = new WeakMap), Um.has(Hm) || Um.set(Hm, OD(Hm)), Um.get(Hm)) : "bigint" == typeof Hm ? Hm.toString() : Hm
          }), Hm)
        } catch (Hm) {
          return lU(mm)
        }
      },
      SP = mm => {
        const Hm = null == mU ? void 0 : mU.createElement("a");
        return qU(Hm) ? null : (Hm.href = mm, Hm)
      },
      rP = function(mm, Hm) {
        const Um = ((mm.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let dm;
        for (let xm = 0; Um.length > xm; xm++) {
          const mm = Um[xm].split("=");
          if (mm[0] === Hm) {
            dm = mm;
            break
          }
        }
        if (!pU(dm) || 2 > dm.length) return "";
        {
          let mm = dm[1];
          try {
            mm = decodeURIComponent(mm)
          } catch (Hm) {
            eD.error("Skipping decoding for malformed query param: " + mm)
          }
          return mm.replace(/\+/g, " ")
        }
      },
      gP = function(mm, Hm, Um) {
        if (!mm || !Hm || !Hm.length) return mm;
        const dm = mm.split("#"),
          xm = dm[1],
          Am = (dm[0] || "").split("?"),
          Dm = Am[1],
          Bm = Am[0],
          Pm = (Dm || "").split("&"),
          Lm = [];
        for (let hm = 0; Pm.length > hm; hm++) {
          const mm = Pm[hm].split("=");
          pU(mm) && (Hm.includes(mm[0]) ? Lm.push(mm[0] + "=" + Um) : Lm.push(Pm[hm]))
        }
        let Fm = Bm;
        return null != Dm && (Fm += "?" + Lm.join("&")), null != xm && (Fm += "#" + xm), Fm
      },
      yP = function(mm, Hm) {
        const Um = mm.match(new RegExp(Hm + "=([^&]*)"));
        return Um ? Um[1] : null
      },
      EP = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      VP = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...EP],
      WP = "<masked>",
      OP = ["li_fat_id"];

    function fP(mm, Hm, Um) {
      if (!mU) return {};
      const dm = Hm ? [...EP, ...Um || []] : [],
        xm = GP(gP(mU.URL, dm, WP), mm),
        Am = function() {
          const mm = {};
          return gD(OP, (function(Hm) {
            const Um = iD(Hm);
            mm[Hm] = Um || null
          })), mm
        }();
      return yD(Am, xm)
    }

    function GP(mm, Hm) {
      const Um = VP.concat(Hm || []),
        dm = {};
      return gD(Um, (function(Hm) {
        const Um = rP(mm, Hm);
        dm[Hm] = Um || null
      })), dm
    }

    function wP(mm) {
      const Hm = function(mm) {
          return mm ? 0 === mm.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === mm.search("https?://(.*)bing.com") ? "bing" : 0 === mm.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === mm.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(mm),
        Um = "yahoo" != Hm ? "q" : "p",
        dm = {};
      if (!XU(Hm)) {
        dm.$search_engine = Hm;
        const mm = mU ? rP(mU.referrer, Um) : "";
        mm.length && (dm.ph_keyword = mm)
      }
      return dm
    }

    function YP() {
      return navigator.language || navigator.userLanguage
    }

    function iP() {
      const mm = YP();
      return "string" == typeof mm ? mm.split("-")[0] : void 0
    }
    const mL = "$direct";

    function HL() {
      return (null == mU ? void 0 : mU.referrer) || mL
    }

    function UL(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dm = mm ? [...EP, ...Hm || []] : [],
        xm = Um ? ax(null == HU ? void 0 : HU.href) : null == HU ? void 0 : HU.href,
        Am = null == xm ? void 0 : xm.substring(0, 1e3);
      return {
        r: HL().substring(0, 1e3),
        u: Am ? gP(Am, dm, WP) : void 0
      }
    }

    function dL(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Um;
      const {
        r: dm,
        u: xm
      } = mm, Am = Hm ? ax(xm) : xm, Dm = {
        $referrer: dm,
        $referring_domain: null == dm ? void 0 : dm == mL ? mL : null === (Um = SP(dm)) || void 0 === Um ? void 0 : Um.host
      };
      if (Am) {
        Dm.$current_url = Am;
        const mm = SP(Am);
        Dm.$host = null == mm ? void 0 : mm.host, Dm.$pathname = null == mm ? void 0 : mm.pathname;
        const Hm = GP(Am);
        yD(Dm, Hm)
      }
      if (dm) {
        const mm = wP(dm);
        yD(Dm, mm)
      }
      return Dm
    }

    function xL() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (dm) {
        return
      }
    }
    const AL = {
        flags: Fm,
        surveys: PH
      },
      DL = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      BL = mm => `${mm}_cookie_identity_change_pending`,
      PL = mm => {
        let Hm = "",
          Um = 0;
        for (const dm of mm) {
          const mm = encodeURIComponent(JSON.stringify(dm).slice(1, -1)).length;
          if (Um + mm > 1e3) break;
          Hm += dm, Um += mm
        }
        return Hm
      },
      LL = "main",
      FL = [am, Bm, Pm, Nm, hm, Fm, bm, Rm],
      hL = mm => -1 !== FL.indexOf(mm),
      bL = [Zm, nm],
      aL = mm => -1 !== bL.indexOf(mm),
      kL = (mm, Hm) => {
        try {
          return JSON.stringify(mm) === JSON.stringify(Hm)
        } catch (Am) {
          return mm === Hm
        }
      },
      RL = mm => {
        if (!mm) return {};
        const Hm = JSON.parse(mm);
        return KU(Hm) ? Hm : {}
      },
      lL = (mm, Hm) => {
        gD(mm, ((Um, dm) => {
          const xm = oP(dm);
          xm && "event" !== xm.exposure || {}.hasOwnProperty.call(Hm, dm) || delete mm[dm]
        }))
      };
    var IL = class {
      constructor(mm, Hm) {
        let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !mm.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = mm, this._ownsSplitStorage = Um, this.props = {}, this._campaign_params_url = void 0, this._name = (mm => {
            let Hm = "";
            return mm.token && (Hm = mm.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), mm.persistence_name ? "ph_" + mm.persistence_name : "ph_" + Hm + "_posthog"
          })(mm), this._disabled = mm.disable_persistence || !!Hm, this.RUm = this._buildStorage(mm), this._splitStorage = this._resolveSplitStorage(mm), this.load(dm), this._markLoadedCrossTabFeatureFlagChangesPending(), mm.debug && eD.info("Persistence loaded", mm.persistence, Mx({}, this.props)), this.update_config(mm, mm, Hm), this.save(), wH) {
          const mm = () => this.flush();
          wD(wH, "beforeunload", mm, {
            capture: !1
          }), wD(wH, "pagehide", mm, {
            capture: !1
          }), this._onStorage = mm => {
            if (this._splitStorageEligible && (!mm.storageArea || mm.storageArea === (null == wH ? void 0 : wH.localStorage)) && mm.key)
              if (mm.key !== this._name) {
                if (this._splitStorage) {
                  const Hm = ZP.find((Hm => mm.key === this._groupEntryName(Hm)));
                  Hm && this._syncCrossTabFeatureFlagProperties(mm.key, Hm)
                }
              } else this._syncCrossTabFeatureFlagProperties(mm.key, LL)
          }, wD(wH, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(mm) {
        Object.entries(mm).forEach((mm => {
          let [Hm, Um] = mm;
          const dm = this._pendingCrossTabFeatureFlagChanges.get(Hm);
          if (!hL(Hm) || !0 === dm) return;
          if (!0 === Um) return void this._setCrossTabFeatureFlagChangesPending(Hm, !0);
          const xm = new Set(dm || []);
          Um.forEach((mm => xm.add(mm))), xm.size && this._setCrossTabFeatureFlagChangesPending(Hm, xm)
        }))
      }
      onCrossTabFeatureFlagChange(mm) {
        return this._crossTabFeatureFlagHandlers.add(mm), () => this._crossTabFeatureFlagHandlers.delete(mm)
      }
      destroy() {
        this._onStorage && wH && (wH.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(mm, Hm) {
        let Um, dm, xm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (dm = bB._get(mm), XU(dm)) {
            const mm = this._slotWriteState(Hm);
            return mm.storageValue = null, Hm !== LL && (mm.persisted = !1), !1
          }
          Um = RL(dm)
        } catch (mm) {
          return !1
        }
        const Am = Hm === LL ? Um : bB._parse(this._name);
        if (Am && this._hasCrossTabFeatureFlagIdentityMismatch(Am)) return !1;
        const Dm = this._mergeCrossTabFeatureFlagProperties(Um, Hm, xm);
        return Hm === LL && this._splitStorage && !kL(this._partitionProps().main, Um) || this._rememberCrossTabStorageFingerprint(Um, Hm, !0, dm), Dm
      }
      _hasCrossTabFeatureFlagIdentityMismatch(mm) {
        const Hm = this.props[Qm],
          Um = mm[Qm];
        return !qU(Hm) && !qU(Um) && Hm !== Um
      }
      _rememberCrossTabStorageFingerprint(mm, Hm, Um, dm) {
        const xm = this._slotWriteState(Hm);
        xm.storageValue = dm, Hm !== LL && (xm.persisted = Um);
        try {
          xm.fingerprint = this._entryFingerprint(mm, Hm)
        } catch (mm) {
          xm.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(mm, Hm, Um) {
        let dm = !1;
        return FL.forEach((Um => {
          var xm;
          const Am = null === (xm = oP(Um)) || void 0 === xm ? void 0 : xm.storageGroup;
          if (Hm === LL && this._splitStorage && Am || Hm !== LL && Am !== Hm) return;
          const Dm = Um in mm,
            Bm = this._mergePendingCrossTabFeatureFlagChanges(Um, Dm ? mm[Um] : void 0),
            Pm = this._pendingCrossTabFeatureFlagChanges.has(Um) ? Um in this.props : Dm;
          Pm === Um in this.props && kL(Bm, this.props[Um]) || (Pm ? this._setProp(Um, Bm, !1) : this._deleteProp(Um, !1), dm = !0)
        })), dm && Um && this._crossTabFeatureFlagHandlers.forEach((mm => mm())), dm
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const mm = bB._get(this._name),
            Hm = this._slotWriteState(LL);
          let Um, dm = !1,
            xm = !1;
          if (mm !== Hm.storageValue)
            if (XU(mm)) Hm.storageValue = null;
            else {
              if (Um = RL(mm), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Um), this._crossTabFeatureFlagIdentityMismatch) return !1;
              xm = this._mergeCrossTabFeatureFlagProperties(Um, LL, !1), !this._splitStorage || kL(this._partitionProps().main, Um) ? this._rememberCrossTabStorageFingerprint(Um, LL, !0, mm) : Hm.storageValue = mm, dm = !0
            } return this._splitStorage && ZP.forEach((mm => {
            const Hm = bB._get(this._groupEntryName(mm)),
              Am = this._slotWriteState(mm),
              Dm = Um || {},
              Bm = dm && FL.some((Hm => {
                var Um;
                return (null === (Um = oP(Hm)) || void 0 === Um ? void 0 : Um.storageGroup) === mm && Hm in Dm
              }));
            if (Hm === Am.storageValue && !Bm) return;
            if (XU(Hm)) return Am.storageValue = null, Am.persisted = !1, void(Bm && (xm = this._mergeCrossTabFeatureFlagProperties(Dm, mm, !1) || xm));
            const Pm = RL(Hm);
            xm = this._mergeCrossTabFeatureFlagProperties(Pm, mm, !1) || xm, this._rememberCrossTabStorageFingerprint(Pm, mm, !0, Hm)
          })), xm
        } catch (dm) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(mm, Hm) {
        this._pendingCrossTabFeatureFlagChanges.set(mm, Hm);
        const Um = oP(mm);
        (null == Um ? void 0 : Um.volatile) || (this._slotWriteState((this._splitStorage ? null == Um ? void 0 : Um.storageGroup : void 0) || LL).fingerprint = void 0, this._markGroupDirty(mm))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        FL.forEach((mm => this._pendingCrossTabFeatureFlagChanges.set(mm, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const mm = bB._get(this._name),
            Hm = RL(mm);
          this._slotWriteState(LL).storageValue = mm, FL.forEach((mm => {
            var Um;
            const dm = this._splitStorage ? null === (Um = oP(mm)) || void 0 === Um ? void 0 : Um.storageGroup : void 0,
              xm = dm ? bB._get(this._groupEntryName(dm)) : null;
            if (dm) {
              const mm = this._slotWriteState(dm);
              mm.storageValue = xm, mm.persisted = !XU(xm)
            }
            const Am = dm && !XU(xm) ? RL(xm) : Hm;
            mm in this.props ? this._markPendingCrossTabFeatureFlagChanges(mm, Am[mm], this.props[mm]) : mm in Am && this._setCrossTabFeatureFlagChangesPending(mm, !0)
          }))
        } catch (dm) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(mm, Hm) {
        const Um = this._pendingCrossTabFeatureFlagChanges.get(mm);
        if (!Um) return Hm;
        if (!0 === Um) return this.props[mm];
        if ("$active_feature_flags" === mm) {
          const dm = new Set(pU(Hm) ? Hm : []),
            xm = new Set(pU(this.props[mm]) ? this.props[mm] : []);
          return Um.forEach((mm => xm.has(mm) ? dm.add(mm) : dm.delete(mm))), Array.from(dm)
        }
        const dm = KU(Hm) ? Mx({}, Hm) : {},
          xm = KU(this.props[mm]) ? this.props[mm] : {};
        return Um.forEach((mm => {
          mm in xm ? dm[mm] = xm[mm] : delete dm[mm]
        })), dm
      }
      _markPendingCrossTabFeatureFlagChanges(mm, Hm, Um) {
        if (!hL(mm)) return;
        const dm = this._pendingCrossTabFeatureFlagChanges.get(mm);
        if (!0 === dm) return;
        let xm = Hm;
        if (this._splitStorageEligible) try {
          var Am;
          const Hm = this._splitStorage ? null === (Am = oP(mm)) || void 0 === Am ? void 0 : Am.storageGroup : void 0,
            Um = Hm ? this._groupEntryName(Hm) : this._name;
          xm = RL(bB._get(Um))[mm]
        } catch (mm) {}
        const Dm = new Set(dm || []);
        if ("$active_feature_flags" === mm) {
          if (!qU(Hm) && !pU(Hm) || !qU(xm) && !pU(xm) || !pU(Um)) return void this._setCrossTabFeatureFlagChangesPending(mm, !0);
          const dm = new Set(Hm || []),
            Am = new Set(xm || []),
            Bm = new Set(Um);
          new Set([...dm, ...Bm]).forEach((mm => {
            dm.has(mm) !== Bm.has(mm) && Dm.add(mm)
          })), Dm.forEach((mm => {
            Am.has(mm) === Bm.has(mm) && Dm.delete(mm)
          }))
        } else {
          if (!KU(Um)) return void(kL(xm, Um) ? this._pendingCrossTabFeatureFlagChanges.delete(mm) : this._setCrossTabFeatureFlagChangesPending(mm, !0));
          {
            if (!qU(Hm) && !KU(Hm) || qU(Hm) && QU(Um) && qU(xm)) return void this._setCrossTabFeatureFlagChangesPending(mm, !0);
            const dm = KU(Hm) ? Hm : {},
              Am = KU(xm) ? xm : {};
            new Set([...Object.keys(dm), ...Object.keys(Um)]).forEach((mm => {
              mm in dm == mm in Um && kL(dm[mm], Um[mm]) || Dm.add(mm)
            })), Dm.forEach((mm => {
              mm in Am == mm in Um && kL(Am[mm], Um[mm]) && Dm.delete(mm)
            }))
          }
        }
        Dm.size ? this._setCrossTabFeatureFlagChangesPending(mm, Dm) : this._pendingCrossTabFeatureFlagChanges.delete(mm)
      }
      _saveDebounceMs() {
        var mm;
        const Hm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
        return jU(Hm) && Hm > 0 ? Hm : 0
      }
      _rememberCurrentCookieProperties(mm) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (mm) try {
            const Hm = NB(mm, this._config.cookie_persisted_properties || []),
              Um = pB(Hm, this._config.cookie_persisted_properties || []),
              dm = JSON.stringify(Hm) + "|" + JSON.stringify(Um),
              xm = FB._get(this._name) || void 0;
            xm && KB(this._name, xm) === dm && (this._lastSeenCookiePropertiesFingerprint = dm, this._lastSeenMainCookieValue = xm)
          } catch (mm) {} else try {
            const mm = FB._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = mm ? KB(this._name, mm) : void 0, this._lastSeenMainCookieValue = mm
          } catch (mm) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(mm) {
        let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Um || this._cookieSyncSuppressed || !mm.cookieWinsOnConflict || "localstorage+cookie" !== mm.persistence.toLowerCase()) return !1;
        try {
          Hm = FB._get(this._name) || void 0
        } catch (mm) {}
        if (!Hm || Hm === this._lastSeenMainCookieValue) return !1;
        const dm = KB(this._name, Hm);
        let xm;
        try {
          xm = IB(JSON.parse(Hm))
        } catch (mm) {
          return !1
        }
        if ((FB._get(this._name) || void 0) !== Hm) return !1;
        this._lastSeenCookiePropertiesFingerprint = dm, this._lastSeenMainCookieValue = Hm;
        const Am = MB(this._name, Hm),
          Dm = [...kB, ...Am.properties],
          bm = {};
        if (Object.keys(xm).forEach((mm => {
            const Hm = xm[mm];
            (qU(Hm) || XU(Hm) || "" === Hm || "$user_state" === mm && "anonymous" !== Hm && "identified" !== Hm) && (bm[mm] = !0, delete xm[mm])
          })), QU(xm)) return !1;
        const Im = "distinct_id" in xm || "anonymous" === xm.$user_state || "identified" === xm.$user_state,
          sm = this.props,
          pm = sm[Qm],
          Mm = sm[sH],
          Km = yD({}, sm);
        [...kB, ...mm.cookie_persisted_properties || []].forEach((mm => {
          if (-1 !== Dm.indexOf(mm) && !(mm in xm) && !bm[mm] && (Im || "distinct_id" !== mm && "$user_state" !== mm)) {
            const Hm = Km[mm];
            (Am.isValid || -1 === kB.indexOf(mm) || !1 !== Hm && 0 !== Hm) && delete Km[mm]
          }
        })), this.props = yD(Km, xm), FL.forEach((mm => {
          const Hm = mm in this.props;
          mm in sm === Hm && kL(sm[mm], this.props[mm]) || (Hm ? this._markPendingCrossTabFeatureFlagChanges(mm, sm[mm], this.props[mm]) : this._setCrossTabFeatureFlagChangesPending(mm, !0))
        })), !Im || "$user_state" in xm || "$user_state" in this.props || this._setProp(sH, gH);
        const qm = this.props[Qm],
          cm = this.props[sH];
        return !Im || qm === pm && cm === Mm || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, vB._set(BL(this._name), !0), this._deleteProp(Rm), this._deleteProp(Bm), this._deleteProp(am), this._deleteProp(Pm), this._deleteProp(Nm), this._deleteProp(hm), this._deleteProp(Fm), this._deleteProp(Lm), this._deleteProp(lm), "anonymous" !== cm || "identified" !== Mm && "anonymous" !== xm.$user_state && (qU(pm) || qm === pm) || (lL(this.props, xm), this._deleteProp(km)), "identified" === cm ? this.props.$user_id = qm : delete this.props.$user_id, this._deleteProp(Xm)), !0
      }
      consumeCookieIdentityChange() {
        const mm = BL(this._name),
          Hm = this._cookieIdentityChangePending || !!vB._get(mm);
        return this._cookieIdentityChangePending = !1, Hm && vB._remove(mm), Hm
      }
      _beginCookieSyncSuppression() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !mm || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (qU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[LL], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          mm ? this._publishSuppressedCookieSnapshot() : qU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(mm) {
        -1 === DL.indexOf(mm.persistence.toLowerCase()) && (eD.critical("Unknown persistence type " + mm.persistence + "; falling back to localStorage+cookie"), mm.persistence = "localStorage+cookie");
        const Hm = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const dm = [...kB, ...mm];
          return Mx(Mx({}, bB), {}, {
            _parse(mm) {
              try {
                let Am, Dm = {};
                try {
                  Am = FB._get(mm) || void 0, Dm = Am ? IB(JSON.parse(Am)) : {}
                } catch (mm) {}
                const Bm = JSON.parse(bB._get(mm) || "{}");
                let Pm;
                if (Hm) {
                  const Hm = MB(mm, Am),
                    Um = [...kB, ...Hm.properties],
                    Lm = {};
                  Object.keys(Dm).forEach((mm => {
                    const Hm = Dm[mm];
                    XU(Hm) || "" === Hm || "$user_state" === mm && "anonymous" !== Hm && "identified" !== Hm || (Lm[mm] = Hm)
                  }));
                  const Fm = "distinct_id" in Lm || "anonymous" === Lm.$user_state || "identified" === Lm.$user_state;
                  if (Object.keys(Lm).length > 0) {
                    var xm;
                    const mm = Bm[Qm],
                      Am = null !== (xm = Bm.$user_state) && void 0 !== xm ? xm : gH;
                    dm.forEach((mm => {
                      if (-1 !== Um.indexOf(mm) && !(mm in Dm) && (Fm || "distinct_id" !== mm && "$user_state" !== mm)) {
                        const Um = Bm[mm];
                        (Hm.isValid || -1 === kB.indexOf(mm) || !1 !== Um && 0 !== Um) && delete Bm[mm]
                      }
                    })), !Fm || "$user_state" in Dm || "$user_state" in Bm || (Bm[sH] = gH), !Fm || ("distinct_id" in Lm ? Lm[Qm] : Bm[Qm]) === mm && ("$user_state" in Lm ? Lm[sH] : Bm[sH]) === Am || (aB.forEach((mm => delete Bm[mm])), "identified" === Lm.$user_state && "distinct_id" in Lm ? Bm.$user_id = Lm[Qm] : delete Bm.$user_id, "identified" !== Lm.$user_state && (delete Bm[DH], delete Bm[km]), delete Bm.__alias)
                  }
                  Pm = yD(Bm, Lm)
                } else Pm = yD(Dm, Bm);
                return Um() || bB._set(mm, Pm), Pm
              } catch (mm) {}
              return null
            },
            _set(Um, dm, xm, Am, Dm, Bm) {
              const Pm = bB._set(Um, dm, void 0, void 0, Bm);
              try {
                const Lm = NB(dm, mm);
                if (Object.keys(Lm).length) {
                  if (Hm) {
                    const Hm = RB(Um),
                      Fm = pB(Lm, mm);
                    if (FB._set(Hm, Fm, xm, Am, Dm, Bm), FB._get(Hm) !== JSON.stringify(Fm)) {
                      FB._remove(Hm, Am);
                      const mm = NB(dm);
                      return FB._set(Um, mm, xm, Am, Dm, Bm), Pm
                    }
                  }
                  FB._set(Um, Lm, xm, Am, Dm, Bm)
                }
              } catch (mm) {
                bB._error(mm)
              }
              return Pm
            },
            _remove(mm, Hm) {
              try {
                null == wH || wH.localStorage.removeItem(mm), FB._remove(mm, Hm), FB._remove(RB(mm), Hm)
              } catch (mm) {
                bB._error(mm)
              }
            }
          })
        }(mm.cookie_persisted_properties || [], mm.cookieWinsOnConflict, (() => !!this._disabled));
        let Um, dm = !1,
          xm = !1;
        const Am = mm.persistence.toLowerCase();
        return "localstorage" === Am && bB._is_supported() ? (Um = bB, xm = !0) : "localstorage+cookie" === Am && Hm._is_supported() ? (Um = Hm, xm = !0, dm = !0) : "sessionstorage" === Am && vB._is_supported() ? Um = vB : "memory" === Am ? Um = qB : "cookie" === Am && FB._is_supported() ? (Um = FB, dm = !0) : Hm._is_supported() ? (Um = Hm, xm = !0, dm = !0) : FB._is_supported() ? (Um = FB, dm = !0) : Um = qB, this._splitStorageEligible = xm, this._storesIdentityInCookie = dm, Um
      }
      _groupEntryName(mm) {
        return `${this._name}__${mm}`
      }
      _resolveSplitStorage(mm) {
        return this._splitStorageEligible && !!mm.split_storage
      }
      properties() {
        const mm = {};
        return gD(this.props, ((Hm, Um) => {
          const dm = oP(Um);
          if (!dm || "event" === dm.exposure) {
            var xm;
            if (null == dm || null === (xm = dm.shouldSkipFromEventProperties) || void 0 === xm ? void 0 : xm.call(dm, Hm)) return;
            mm[Um] = Hm
          }
        })), mm
      }
      load() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !mm) return;
        const Hm = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Um = Hm ? bB._parse(this._name) : null;
        let dm = {};
        if (Hm) try {
          dm = IB(FB._parse(this._name)), gD(dm, ((mm, Hm) => {
            (qU(mm) || XU(mm) || "" === mm) && delete dm[Hm]
          }))
        } catch (mm) {}
        const xm = this.RUm._parse(this._name);
        if (xm && (this.props = yD({}, xm)), this._splitStorage && this._loadGroupEntries(), Hm && xm) {
          var Am, Dm;
          const mm = null == Um ? void 0 : Um[Qm],
            Hm = null !== (Am = null == Um ? void 0 : Um.$user_state) && void 0 !== Am ? Am : gH,
            Bm = xm[Qm],
            Pm = null !== (Dm = xm.$user_state) && void 0 !== Dm ? Dm : gH;
          if (Bm !== mm || Pm !== Hm) {
            this._cookieIdentityChangePending = !0, this._disabled || vB._set(BL(this._name), !0);
            const Um = yD({}, this.props);
            aB.forEach((mm => delete Um[mm])), "anonymous" !== Pm || "identified" !== Hm && "anonymous" !== dm.$user_state && (qU(mm) || Bm === mm) || (lL(Um, dm), delete Um[km]), this.props = Um;
            const xm = new Set;
            aB.forEach((mm => {
              var Hm;
              const Um = null === (Hm = oP(mm)) || void 0 === Hm ? void 0 : Hm.storageGroup;
              Um && xm.add(Um)
            })), xm.forEach((mm => {
              if (this._disabled) return;
              const Hm = {};
              gD(this.props, ((Um, dm) => {
                var xm;
                (null === (xm = oP(dm)) || void 0 === xm ? void 0 : xm.storageGroup) === mm && (Hm[dm] = Um)
              })), QU(Hm) ? (bB._remove(this._groupEntryName(mm)), this._slotState[mm] = {}) : bB._set(this._groupEntryName(mm), Hm) && (this._slotState[mm] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Hm, mm)
              })
            }))
          }
        }
        vB._get(BL(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const mm of ZP) {
          const Hm = bB._parse(this._groupEntryName(mm));
          if (Hm && !QU(Hm)) {
            const Um = this._slotWriteState(mm);
            Um.persisted = !0, this._mainCarriesGroupKey(mm) || (Um.fingerprint = this._entryFingerprint(Hm, mm)), this._groupEntryIsStale(mm, Hm) || yD(this.props, Hm)
          }
        }
      }
      _mainCarriesGroupKey(mm) {
        return Object.keys(this.props).some((Hm => {
          var Um;
          return (null === (Um = oP(Hm)) || void 0 === Um ? void 0 : Um.storageGroup) === mm
        }))
      }
      _groupEntryIsStale(mm, Hm) {
        const Um = AL[mm];
        if (!Um) return !1;
        const dm = Hm[Um],
          xm = this.props[Um];
        return jU(dm) && jU(xm) && xm > dm
      }
      refreshKey(mm) {
        var Hm;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(mm)) return;
        const Um = this._splitStorage ? null === (Hm = oP(mm)) || void 0 === Hm ? void 0 : Hm.storageGroup : void 0,
          dm = Um ? bB._parse(this._groupEntryName(Um)) : this.RUm._parse(this._name);
        if (dm && mm in dm) this._setProp(mm, dm[mm], !1);
        else {
          if (Um) {
            const Hm = this.RUm._parse(this._name);
            if (Hm && mm in Hm) return void this._setProp(mm, Hm[mm], !1)
          }
          this._deleteProp(mm, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const mm = this._saveDebounceMs();
        mm > 0 ? qU(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), mm)) : this._writeNow()
      }
      flush() {
        qU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !mm) return;
        mm || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || bL.forEach((mm => this.refreshKey(mm))));
        const Hm = !mm && !this._storageMigrationInProgress;
        Hm || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Um = !!Hm && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && eD.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Um && this._crossTabFeatureFlagHandlers.forEach((mm => mm())));
        const dm = this._writeEntry(this.RUm, this._name, this.props, LL);
        "written" === dm && this._rememberCurrentCookieProperties(this.props), "failed" !== dm && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Um && this._crossTabFeatureFlagHandlers.forEach((mm => mm()))
      }
      _writeNowSplit() {
        const {
          main: mm,
          groups: Hm
        } = this._partitionProps(), Um = this._writeEntry(this.RUm, this._name, mm, LL);
        "written" === Um && this._rememberCurrentCookieProperties(mm), "failed" !== Um && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), FL.forEach((mm => {
          var Hm;
          (null === (Hm = oP(mm)) || void 0 === Hm ? void 0 : Hm.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(mm)
        })));
        for (const xm of ZP) {
          var dm;
          const mm = Hm[xm];
          if (QU(mm) && !(null === (dm = this._slotState[xm]) || void 0 === dm ? void 0 : dm.persisted)) {
            FL.forEach((mm => {
              var Hm;
              (null === (Hm = oP(mm)) || void 0 === Hm ? void 0 : Hm.storageGroup) === xm && this._pendingCrossTabFeatureFlagChanges.delete(mm)
            }));
            continue
          }
          const Um = this._writeEntry(bB, this._groupEntryName(xm), mm, xm);
          "failed" !== Um && FL.forEach((mm => {
            const Hm = oP(mm);
            (null == Hm ? void 0 : Hm.storageGroup) !== xm || "written" !== Um && Hm.volatile || this._pendingCrossTabFeatureFlagChanges.delete(mm)
          }))
        }
      }
      _partitionProps() {
        const mm = {},
          Hm = {
            flags: {},
            surveys: {}
          };
        return gD(this.props, ((Um, dm) => {
          var xm;
          const Am = null === (xm = oP(dm)) || void 0 === xm ? void 0 : xm.storageGroup;
          Am ? Hm[Am][dm] = Um : mm[dm] = Um
        })), {
          main: mm,
          groups: Hm
        }
      }
      _entryFingerprint(mm, Hm) {
        if (Hm === LL) return JSON.stringify(mm) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Um = {};
        return gD(mm, ((mm, Hm) => {
          var dm;
          Um[Hm] = (null === (dm = oP(Hm)) || void 0 === dm ? void 0 : dm.volatile) ? "__volatile__" : mm
        })), JSON.stringify(Um)
      }
      _writeEntry(mm, Hm, Um, dm) {
        const xm = this._slotWriteState(dm);
        if (dm !== LL && !xm.rC && !qU(xm.fingerprint)) return "skipped";
        let Am;
        try {
          if (Am = this._entryFingerprint(Um, dm), Am === xm.fingerprint) return xm.rC = !1, "skipped"
        } catch (mm) {
          Am = void 0
        }
        return mm._set(Hm, Um, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (xm.rC = !1, dm !== LL && (xm.persisted = !0), qU(Am) || (xm.fingerprint = Am), this._splitStorageEligible && (xm.storageValue = bB._get(Hm)), "written") : (this._config.debug && eD.warn(`failed to persist storage entry "${Hm}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: mm = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), qU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.RUm._remove(this._name, !1), this.RUm._remove(this._name, !0), !mm && this._ownsSplitStorage)
          for (const Hm of ZP) bB._remove(this._groupEntryName(Hm));
        mm ? delete this._slotState[LL] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(mm, Hm, Um) {
        if (KU(mm)) {
          this.syncCookieProperties(), qU(Hm) && (Hm = "None"), this._expire_days = qU(Um) ? this._default_expiry : Um;
          let dm = !1;
          if (gD(mm, ((mm, Um) => {
              this.props.hasOwnProperty(Um) && this.props[Um] !== Hm || (this._setProp(Um, mm), dm = !0)
            })), dm) return this.save(), !0
        }
        return !1
      }
      register(mm, Hm) {
        if (KU(mm)) {
          this.syncCookieProperties(), this._expire_days = qU(Hm) ? this._default_expiry : Hm;
          let Um = !1;
          if (gD(mm, ((Hm, dm) => {
              mm.hasOwnProperty(dm) && (this.props[dm] !== Hm || KU(Hm) || pU(Hm)) && (this._setProp(dm, Hm), Um = !0)
            })), Um) return this.save(), !0
        }
        return !1
      }
      unregister(mm) {
        this.syncCookieProperties();
        const Hm = "string" == typeof mm ? [mm] : mm;
        let Um = !1;
        for (const dm of Hm) dm in this.props && (this._deleteProp(dm), Um = !0);
        Um && this.save()
      }
      update_campaign_params() {
        const mm = null == mU ? void 0 : mU.URL;
        if (mm === this._campaign_params_url) return;
        const Hm = fP(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Um = !QU(WD(Hm));
        return Um && this.register(Hm), this._campaign_params_url = mm, Um ? Hm : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const mm = null == mU ? void 0 : mU.referrer;
          return mm ? wP(mm) : {}
        }())
      }
      update_referrer_info() {
        var mm;
        this.register_once({
          $referrer: HL(),
          $referring_domain: (null == mU ? void 0 : mU.referrer) && (null === (mm = SP(mU.referrer)) || void 0 === mm ? void 0 : mm.host) || mL
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const mm = UL(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [qH]: this._storesIdentityInCookie ? {
            r: PL(mm.r),
            u: mm.u ? PL(mm.u) : void 0
          } : mm
        }, void 0)
      }
      get_initial_props() {
        const mm = {};
        gD([QH, KH], (Hm => {
          const Um = this.props[Hm];
          Um && gD(Um, (function(Hm, Um) {
            mm["$initial_" + RU(Um)] = Hm
          }))
        }));
        const Hm = this.props[qH];
        if (Hm) {
          const Um = function(mm) {
            const Hm = dL(mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Um = {};
            return gD(Hm, (function(mm, Hm) {
              Um[`$initial_${RU(Hm)}`] = mm
            })), Um
          }(Hm, this._config.disable_capture_url_hashes);
          yD(mm, Um)
        }
        return mm
      }
      safe_merge(mm) {
        return gD(this.props, (function(Hm, Um) {
          Um in mm || (mm[Um] = Hm)
        })), mm
      }
      update_config(mm, Hm, Um) {
        const dm = mm.persistence !== Hm.persistence,
          xm = !((mm, Hm) => {
            if (mm.length !== Hm.length) return !1;
            const Um = [...mm].sort(),
              dm = [...Hm].sort();
            return Um.every(((mm, Hm) => mm === dm[Hm]))
          })(mm.cookie_persisted_properties || [], Hm.cookie_persisted_properties || []),
          Am = dm || xm,
          Dm = mm.cookieWinsOnConflict !== Hm.cookieWinsOnConflict,
          Bm = mm.disable_persistence || !!Um,
          Pm = !!this._disabled && !Bm;
        Bm || this._syncCookieProperties(Hm, Pm), this._config = mm, !Bm && (dm || xm || Dm) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Mx(Mx({}, mm), {}, {
          cookie_persisted_properties: Hm.cookie_persisted_properties
        }), Pm));
        const Lm = Am || Dm ? this._buildStorage(mm) : this.RUm;
        this._truncateExistingPersonInfoForCookie();
        const Fm = this._resolveSplitStorage(mm),
          hm = Am || Fm !== this._splitStorage,
          bm = !Bm && (hm || mm.cross_subdomain_cookie !== this._cross_subdomain || mm.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Pm);
        this._storageMigrationInProgress = hm;
        try {
          if (this._default_expiry = this._expire_days = mm.cookie_expiration, this.set_disabled(Bm), this.set_cross_subdomain(mm.cross_subdomain_cookie), this.set_secure(mm.secure_cookie), hm) {
            const mm = this.props;
            this.clear(), this.RUm = Lm, this._splitStorage = Fm, this.props = mm, this.save()
          } else Dm && (this.RUm = Lm, Bm || (delete this._slotState[LL], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, bm && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const mm = this.props[qH];
        if (!this._storesIdentityInCookie || !KU(mm) || "string" != typeof mm.r) return;
        const Hm = PL(mm.r),
          Um = "string" == typeof mm.u ? PL(mm.u) : mm.u;
        Hm === mm.r && Um === mm.u || this._setProp(qH, Mx(Mx({}, mm), {}, {
          r: Hm,
          u: Um
        }))
      }
      set_disabled(mm) {
        this._disabled = mm, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(mm) {
        mm !== this._cross_subdomain && (this._cross_subdomain = mm, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(mm) {
        mm !== this._secure && (this._secure = mm, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(mm, Hm) {
        const Um = this.props.__timers || {};
        Um[mm] = Hm, this._setProp(om, Um), this.save()
      }
      remove_event_timer(mm) {
        const Hm = this.props.__timers || {},
          Um = Hm[mm];
        return qU(Um) || (delete Hm[mm], this._setProp(om, Hm), this.save()), Um
      }
      get_property(mm) {
        return this.props[mm]
      }
      set_property(mm, Hm) {
        this._setProp(mm, Hm), this.save()
      }
      _setProp(mm, Hm) {
        let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var dm;
        const xm = this.props[mm];
        this.props[mm] = Hm, Um && ("distinct_id" !== mm && "$user_state" !== mm || xm === Hm || (this._localIdentityChangePending = !0), aL(mm) && !kL(xm, Hm) && this._metaIdentifierChangePending.add(mm), this._markPendingCrossTabFeatureFlagChanges(mm, xm, Hm), (null === (dm = oP(mm)) || void 0 === dm ? void 0 : dm.volatile) || this._markGroupDirty(mm))
      }
      _deleteProp(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[mm], Hm && (hL(mm) && this._setCrossTabFeatureFlagChangesPending(mm, !0), aL(mm) && this._metaIdentifierChangePending.add(mm), this._markGroupDirty(mm))
      }
      _markGroupDirty(mm) {
        var Hm;
        const Um = null === (Hm = oP(mm)) || void 0 === Hm ? void 0 : Hm.storageGroup;
        Um && (this._slotWriteState(Um).rC = !0)
      }
      _slotWriteState(mm) {
        return this._slotState[mm] || (this._slotState[mm] = {})
      }
    };
    const NL = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      sL = "events",
      pL = "cancelEvents",
      ML = "popover",
      KL = "api",
      QL = "widget",
      qL = "survey shown",
      cL = "survey dismissed",
      vL = "survey sent",
      XL = "$survey_id",
      tL = "$survey_iteration",
      jL = "$survey_last_seen_date",
      ZL = "popover",
      CL = "inline";

    function nL(mm) {
      let Hm = !0;
      return {
        dispose() {
          if (Hm) {
            Hm = !1;
            const Um = mm();
            Um && MU(Um.then) && Um.then(void 0, (() => {}))
          }
        }
      }
    }
    const oL = "product tour shown",
      zL = "$product_tour_last_seen_date",
      JL = "$product_tour_type",
      uL = SD("[RateLimiter]");
    var TL = class {
      constructor(mm) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = mm => {
          const Hm = mm.text;
          if (Hm && Hm.length) try {
            (JSON.parse(Hm).quota_limited || []).forEach((mm => {
              uL.info(`${mm||"events"} is quota limited.`), this.serverLimits[mm] = (new Date).getTime() + 6e4
            }))
          } catch (mm) {
            return void uL.warn(`could not rate limit - continuing. Error: "${null==mm?void 0:mm.message}"`, {
              text: Hm
            })
          }
        }, this.instance = mm, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var mm;
        return (null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var mm;
        return Math.max((null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Hm, Um, dm;
        const {
          captureEventsBurstLimit: xm,
          captureEventsPerSecond: Am
        } = this, Dm = (new Date).getTime(), Bm = null !== (Hm = null === (Um = this.instance.persistence) || void 0 === Um ? void 0 : Um.get_property("$capture_rate_limit")) && void 0 !== Hm ? Hm : {
          tokens: xm,
          last: Dm
        };
        Bm.tokens += (Dm - Bm.last) / 1e3 * Am, Bm.last = Dm, Bm.tokens > xm && (Bm.tokens = xm);
        const Pm = 1 > Bm.tokens;
        if (Pm || mm || (Bm.tokens = Math.max(0, Bm.tokens - 1)), Pm && !mm) {
          const mm = (jU(Bm.dropped) ? Bm.dropped : 0) + 1;
          Bm.dropped = mm, !this.lastEventRateLimited && this._captureWarning(mm) && (Bm.dropped = 0)
        }
        return this.lastEventRateLimited = Pm, null === (dm = this.instance.persistence) || void 0 === dm || dm.set_property("$capture_rate_limit", Bm), {
          isRateLimited: Pm,
          remainingTokens: Bm.tokens
        }
      }
      _isPropertyAllowed(mm) {
        const Hm = this.instance.config.property_denylist;
        return !pU(Hm) || !Hm.includes(mm)
      }
      _triggeringPage() {
        var mm;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == HU ? void 0 : HU.pathname)) return `${null!==(mm=HU.origin)&&void 0!==mm?mm:""}${HU.pathname}`
      }
      _captureWarning(mm) {
        var Hm, Um;
        const {
          captureEventsBurstLimit: dm,
          captureEventsPerSecond: xm
        } = this, Am = this._triggeringPage(), Dm = this._isPropertyAllowed("$session_id") ? null === (Hm = (Um = this.instance).get_session_id) || void 0 === Hm ? void 0 : Hm.call(Um) : void 0, Bm = [`${mm} event(s) dropped since the last warning`, Am ? `triggered on ${Am}` : void 0, Dm ? `session ${Dm}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Bm}. Config is set to ${xm} events per second and ${dm} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(mm) {
        const Hm = this.serverLimits[mm || "events"] || !1;
        return !1 !== Hm && (new Date).getTime() < Hm
      }
    };
    const eL = SD("[RemoteConfig]");
    var SL = class {
      constructor(mm) {
        this._instance = mm
      }
      get remoteConfig() {
        var mm;
        return null === (mm = PU._POSTHOG_REMOTE_CONFIG) || void 0 === mm || null === (mm = mm[this._instance.config.token]) || void 0 === mm ? void 0 : mm.config
      }
      _loadRemoteConfigJs(mm) {
        var Hm, Um, dm;
        (null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm ? void 0 : Hm.loadExternalDependency) ? null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (dm = Um.loadExternalDependency) || void 0 === dm || dm.call(Um, this._instance, "remote-config", (() => mm(this.remoteConfig))): mm()
      }
      _loadRemoteConfigJSON(mm) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: mm
        })
      }
      load() {
        try {
          if (this.remoteConfig) return eL.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void eL.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((mm => {
            if (!mm) return eL.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((mm => {
              this._onRemoteConfig(mm.json, mm)
            }));
            this._onRemoteConfig(mm)
          }))
        } catch (dm) {
          eL.error("Error loading remote config", dm), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(mm, Hm) {
        !mm && Hm && (0 === Hm.statusCode ? Hm.error || eL.warn("Failed to fetch remote config from PostHog.") : eL.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(mm ? {
            ok: !0,
            config: mm
          } : {
            ok: !1
          })
        } catch (mm) {
          eL.error("Error applying remote config", mm)
        }
        if (!1 !== (null == mm ? void 0 : mm.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Um;
          null === (Um = this._instance.featureFlags) || void 0 === Um || Um.ensureFlagsLoaded()
        } catch (mm) {
          eL.error("Error loading feature flags", mm)
        }
      }
    };
    var rL = Uint8Array,
      gL = Uint16Array,
      yL = Uint32Array,
      EL = new rL([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      VL = new rL([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      WL = new rL([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      OL = function(mm, Hm) {
        for (var Um = new gL(31), dm = 0; 31 > dm; ++dm) Um[dm] = Hm += 1 << mm[dm - 1];
        var xm = new yL(Um[30]);
        for (dm = 1; 30 > dm; ++dm)
          for (var Am = Um[dm]; Um[dm + 1] > Am; ++Am) xm[Am] = Am - Um[dm] << 5 | dm;
        return [Um, xm]
      },
      fL = OL(EL, 2),
      GL = fL[1];
    fL[0][28] = 258, GL[258] = 28;
    for (var wL = OL(VL, 0)[1], YL = new gL(32768), iL = 0; 32768 > iL; ++iL) {
      var mF = (43690 & iL) >>> 1 | (21845 & iL) << 1;
      YL[iL] = ((65280 & (mF = (61680 & (mF = (52428 & mF) >>> 2 | (13107 & mF) << 2)) >>> 4 | (3855 & mF) << 4)) >>> 8 | (255 & mF) << 8) >>> 1
    }
    var HF = function(mm, Hm, Um) {
        for (var dm = mm.length, xm = 0, Am = new gL(Hm); dm > xm; ++xm) ++Am[mm[xm] - 1];
        var Dm, Bm = new gL(Hm);
        for (xm = 0; Hm > xm; ++xm) Bm[xm] = Bm[xm - 1] + Am[xm - 1] << 1;
        if (Um) {
          Dm = new gL(1 << Hm);
          var Pm = 15 - Hm;
          for (xm = 0; dm > xm; ++xm)
            if (mm[xm])
              for (var Lm = xm << 4 | mm[xm], Fm = Hm - mm[xm], hm = Bm[mm[xm] - 1]++ << Fm, bm = hm | (1 << Fm) - 1; bm >= hm; ++hm) Dm[YL[hm] >>> Pm] = Lm
        } else
          for (Dm = new gL(dm), xm = 0; dm > xm; ++xm) Dm[xm] = YL[Bm[mm[xm] - 1]++] >>> 15 - mm[xm];
        return Dm
      },
      UF = new rL(288);
    for (iL = 0; 144 > iL; ++iL) UF[iL] = 8;
    for (iL = 144; 256 > iL; ++iL) UF[iL] = 9;
    for (iL = 256; 280 > iL; ++iL) UF[iL] = 7;
    for (iL = 280; 288 > iL; ++iL) UF[iL] = 8;
    var dF = new rL(32);
    for (iL = 0; 32 > iL; ++iL) dF[iL] = 5;
    var xF = HF(UF, 9, 0),
      AF = HF(dF, 5, 0),
      DF = function(mm) {
        return (mm / 8 | 0) + (7 & mm && 1)
      },
      BF = function(mm, Hm, Um) {
        (null == Hm || 0 > Hm) && (Hm = 0), (null == Um || Um > mm.length) && (Um = mm.length);
        var dm = new(mm instanceof gL ? gL : mm instanceof yL ? yL : rL)(Um - Hm);
        return dm.set(mm.subarray(Hm, Um)), dm
      },
      PF = function(mm, Hm, Um) {
        var dm = Hm / 8 | 0;
        mm[dm] |= Um <<= 7 & Hm, mm[dm + 1] |= Um >>> 8
      },
      LF = function(mm, Hm, Um) {
        var dm = Hm / 8 | 0;
        mm[dm] |= Um <<= 7 & Hm, mm[dm + 1] |= Um >>> 8, mm[dm + 2] |= Um >>> 16
      },
      FF = function(mm, Hm) {
        for (var Um = [], dm = 0; mm.length > dm; ++dm) mm[dm] && Um.push({
          s: dm,
          f: mm[dm]
        });
        var xm = Um.length,
          Am = Um.slice();
        if (!xm) return [new rL(0), 0];
        if (1 == xm) {
          var Dm = new rL(Um[0].s + 1);
          return Dm[Um[0].s] = 1, [Dm, 1]
        }
        Um.sort((function(mm, Hm) {
          return mm.f - Hm.f
        })), Um.push({
          s: -1,
          f: 25001
        });
        var Bm = Um[0],
          Pm = Um[1],
          Lm = 0,
          Fm = 1,
          hm = 2;
        for (Um[0] = {
            s: -1,
            f: Bm.f + Pm.f,
            l: Bm,
            r: Pm
          }; Fm != xm - 1;) Bm = Um[Um[hm].f > Um[Lm].f ? Lm++ : hm++], Pm = Um[Lm != Fm && Um[hm].f > Um[Lm].f ? Lm++ : hm++], Um[Fm++] = {
          s: -1,
          f: Bm.f + Pm.f,
          l: Bm,
          r: Pm
        };
        var bm = Am[0].s;
        for (dm = 1; xm > dm; ++dm) Am[dm].s > bm && (bm = Am[dm].s);
        var am = new gL(bm + 1),
          km = hF(Um[Fm - 1], am, 0);
        if (km > Hm) {
          dm = 0;
          var Rm = 0,
            lm = km - Hm,
            Im = 1 << lm;
          for (Am.sort((function(mm, Hm) {
              return am[Hm.s] - am[mm.s] || mm.f - Hm.f
            })); xm > dm; ++dm) {
            var Nm = Am[dm].s;
            if (Hm >= am[Nm]) break;
            Rm += Im - (1 << km - am[Nm]), am[Nm] = Hm
          }
          for (Rm >>>= lm; Rm > 0;) {
            var sm = Am[dm].s;
            Hm > am[sm] ? Rm -= 1 << Hm - am[sm]++ - 1 : ++dm
          }
          for (; dm >= 0 && Rm; --dm) {
            var pm = Am[dm].s;
            am[pm] == Hm && (--am[pm], ++Rm)
          }
          km = Hm
        }
        return [new rL(am), km]
      },
      hF = function(mm, Hm, Um) {
        return -1 == mm.s ? Math.max(hF(mm.l, Hm, Um + 1), hF(mm.r, Hm, Um + 1)) : Hm[mm.s] = Um
      },
      bF = function(mm) {
        for (var Hm = mm.length; Hm && !mm[--Hm];);
        for (var Um = new gL(++Hm), dm = 0, xm = mm[0], Am = 1, Dm = function(mm) {
            Um[dm++] = mm
          }, Bm = 1; Hm >= Bm; ++Bm)
          if (mm[Bm] == xm && Bm != Hm) ++Am;
          else {
            if (!xm && Am > 2) {
              for (; Am > 138; Am -= 138) Dm(32754);
              Am > 2 && (Dm(Am > 10 ? Am - 11 << 5 | 28690 : Am - 3 << 5 | 12305), Am = 0)
            } else if (Am > 3) {
              for (Dm(xm), --Am; Am > 6; Am -= 6) Dm(8304);
              Am > 2 && (Dm(Am - 3 << 5 | 8208), Am = 0)
            }
            for (; Am--;) Dm(xm);
            Am = 1, xm = mm[Bm]
          } return [Um.subarray(0, dm), Hm]
      },
      aF = function(mm, Hm) {
        for (var Um = 0, dm = 0; Hm.length > dm; ++dm) Um += mm[dm] * Hm[dm];
        return Um
      },
      kF = function(mm, Hm, Um) {
        var dm = Um.length,
          xm = DF(Hm + 2);
        mm[xm] = 255 & dm, mm[xm + 1] = dm >>> 8, mm[xm + 2] = 255 ^ mm[xm], mm[xm + 3] = 255 ^ mm[xm + 1];
        for (var Am = 0; dm > Am; ++Am) mm[xm + Am + 4] = Um[Am];
        return 8 * (xm + 4 + dm)
      },
      RF = function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm) {
        PF(Hm, Fm++, Um), ++xm[256];
        for (var hm = FF(xm, 15), bm = hm[0], am = hm[1], km = FF(Am, 15), Rm = km[0], lm = km[1], Im = bF(bm), Nm = Im[0], sm = Im[1], pm = bF(Rm), Mm = pm[0], Km = pm[1], Qm = new gL(19), qm = 0; Nm.length > qm; ++qm) Qm[31 & Nm[qm]]++;
        for (qm = 0; Mm.length > qm; ++qm) Qm[31 & Mm[qm]]++;
        for (var cm = FF(Qm, 7), Xm = cm[0], tm = cm[1], jm = 19; jm > 4 && !Xm[WL[jm - 1]]; --jm);
        var Zm, Cm, nm, om, zm = Lm + 5 << 3,
          Jm = aF(xm, UF) + aF(Am, dF) + Dm,
          um = aF(xm, bm) + aF(Am, Rm) + Dm + 14 + 3 * jm + aF(Qm, Xm) + (2 * Qm[16] + 3 * Qm[17] + 7 * Qm[18]);
        if (Jm >= zm && um >= zm) return kF(Hm, Fm, mm.subarray(Pm, Pm + Lm));
        if (PF(Hm, Fm, 1 + (Jm > um)), Fm += 2, Jm > um) {
          Zm = HF(bm, am, 0), Cm = bm, nm = HF(Rm, lm, 0), om = Rm;
          var Tm = HF(Xm, tm, 0);
          for (PF(Hm, Fm, sm - 257), PF(Hm, Fm + 5, Km - 1), PF(Hm, Fm + 10, jm - 4), Fm += 14, qm = 0; jm > qm; ++qm) PF(Hm, Fm + 3 * qm, Xm[WL[qm]]);
          Fm += 3 * jm;
          for (var em = [Nm, Mm], Sm = 0; 2 > Sm; ++Sm) {
            var rm = em[Sm];
            for (qm = 0; rm.length > qm; ++qm) PF(Hm, Fm, Tm[gm = 31 & rm[qm]]), Fm += Xm[gm], gm > 15 && (PF(Hm, Fm, rm[qm] >>> 5 & 127), Fm += rm[qm] >>> 12)
          }
        } else Zm = xF, Cm = UF, nm = AF, om = dF;
        for (qm = 0; Bm > qm; ++qm)
          if (dm[qm] > 255) {
            var gm;
            LF(Hm, Fm, Zm[257 + (gm = dm[qm] >>> 18 & 31)]), Fm += Cm[gm + 257], gm > 7 && (PF(Hm, Fm, dm[qm] >>> 23 & 31), Fm += EL[gm]);
            var ym = 31 & dm[qm];
            LF(Hm, Fm, nm[ym]), Fm += om[ym], ym > 3 && (LF(Hm, Fm, dm[qm] >>> 5 & 8191), Fm += VL[ym])
          } else LF(Hm, Fm, Zm[dm[qm]]), Fm += Cm[dm[qm]];
        return LF(Hm, Fm, Zm[256]), Fm + Cm[256]
      },
      lF = new yL([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      IF = (new rL(0), function() {
        for (var mm = new yL(256), Hm = 0; 256 > Hm; ++Hm) {
          for (var Um = Hm, dm = 9; --dm;) Um = (1 & Um && 3988292384) ^ Um >>> 1;
          mm[Hm] = Um
        }
        return mm
      }()),
      NF = function(mm, Hm, Um) {
        for (; Um; ++Hm) mm[Hm] = Um, Um >>>= 8
      };
    const sF = !!dU || !!UU,
      pF = new WeakMap,
      MF = "text/plain";
    let KF = 0,
      QF = !1;
    const qF = (mm, Hm) => {
        const [Um, dm] = mm.split("#"), [xm, Am] = Um.split("?");
        if (!Am) return mm;
        const Dm = Am.split("&").filter((mm => mm.split("=")[0] !== Hm)).join("&");
        return `${xm}${Dm?`?${Dm}`:""}${dm?`#${dm}`:""}`
      },
      cF = function(mm, Hm) {
        let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var dm;
        const [xm, Am] = mm.split("?"), Dm = Mx({}, Hm), Bm = null !== (dm = null == Am ? void 0 : Am.split("&").map((mm => {
          var Hm;
          const [dm, xm] = mm.split("="), Am = Um && null !== (Hm = Dm[dm]) && void 0 !== Hm ? Hm : xm;
          return delete Dm[dm], `${dm}=${Am}`
        }))) && void 0 !== dm ? dm : [], Pm = function(mm) {
          let Hm, Um, dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const xm = [];
          return gD(mm, (function(mm, dm) {
            qU(mm) || qU(dm) || "undefined" === dm || (Hm = encodeURIComponent((mm => mm instanceof File)(mm) ? mm.name : mm.toString()), Um = encodeURIComponent(dm), xm[xm.length] = Um + "=" + Hm)
          })), xm.join(dm)
        }(Dm);
        return Pm && Bm.push(Pm), Bm.length > 0 ? `${xm}?${Bm.join("&")}` : xm
      },
      vF = mm => {
        if (mm._encodedBody) return mm._encodedBody;
        const {
          data: Hm,
          compression: Um
        } = mm;
        if (!Hm) return;
        if (Um === NL.GZipJS) {
          const mm = function(mm, Hm) {
            void 0 === Hm && (Hm = {});
            var Um = function() {
                var mm = 4294967295;
                return {
                  p(Hm) {
                    for (var Um = mm, dm = 0; Hm.length > dm; ++dm) Um = IF[255 & Um ^ Hm[dm]] ^ Um >>> 8;
                    mm = Um
                  },
                  d: () => 4294967295 ^ mm
                }
              }(),
              dm = mm.length;
            Um.p(mm);
            var xm, Am, Dm, Bm, Pm = (Bm = 10 + ((xm = Hm).filename && xm.filename.length + 1 || 0), function(mm, Hm, Um, dm, xm, Am) {
                var Dm = mm.length,
                  Bm = new rL(dm + Dm + 5 * (1 + Math.floor(Dm / 7e3)) + 8),
                  Pm = Bm.subarray(dm, Bm.length - 8),
                  Lm = 0;
                if (!Hm || 8 > Dm)
                  for (var Fm = 0; Dm >= Fm; Fm += 65535) {
                    var hm = Fm + 65535;
                    Dm > hm ? Lm = kF(Pm, Lm, mm.subarray(Fm, hm)) : (Pm[Fm] = Am, Lm = kF(Pm, Lm, mm.subarray(Fm, Dm)))
                  } else {
                    for (var bm = lF[Hm - 1], am = bm >>> 13, km = 8191 & bm, Rm = (1 << Um) - 1, lm = new gL(32768), Im = new gL(Rm + 1), Nm = Math.ceil(Um / 3), sm = 2 * Nm, pm = function(Hm) {
                        return (mm[Hm] ^ mm[Hm + 1] << Nm ^ mm[Hm + 2] << sm) & Rm
                      }, Mm = new yL(25e3), Km = new gL(288), Qm = new gL(32), qm = 0, cm = 0, Xm = (Fm = 0, 0), tm = 0, jm = 0; Dm > Fm; ++Fm) {
                      var Zm = pm(Fm),
                        Cm = 32767 & Fm,
                        nm = Im[Zm];
                      if (lm[Cm] = nm, Im[Zm] = Cm, Fm >= tm) {
                        var om = Dm - Fm;
                        if ((qm > 7e3 || Xm > 24576) && om > 423) {
                          Lm = RF(mm, Pm, 0, Mm, Km, Qm, cm, Xm, jm, Fm - jm, Lm), Xm = qm = cm = 0, jm = Fm;
                          for (var zm = 0; 286 > zm; ++zm) Km[zm] = 0;
                          for (zm = 0; 30 > zm; ++zm) Qm[zm] = 0
                        }
                        var Jm = 2,
                          um = 0,
                          Tm = km,
                          em = Cm - nm & 32767;
                        if (om > 2 && Zm == pm(Fm - em))
                          for (var Sm = Math.min(am, om) - 1, rm = Math.min(32767, Fm), gm = Math.min(258, om); rm >= em && --Tm && Cm != nm;) {
                            if (mm[Fm + Jm] == mm[Fm + Jm - em]) {
                              for (var ym = 0; gm > ym && mm[Fm + ym] == mm[Fm + ym - em]; ++ym);
                              if (ym > Jm) {
                                if (Jm = ym, um = em, ym > Sm) break;
                                var Em = Math.min(em, ym - 2),
                                  Vm = 0;
                                for (zm = 0; Em > zm; ++zm) {
                                  var Wm = Fm - em + zm + 32768 & 32767,
                                    Om = Wm - lm[Wm] + 32768 & 32767;
                                  Om > Vm && (Vm = Om, nm = Wm)
                                }
                              }
                            }
                            em += (Cm = nm) - (nm = lm[Cm]) + 32768 & 32767
                          }
                        if (um) {
                          Mm[Xm++] = 268435456 | GL[Jm] << 18 | wL[um];
                          var fm = 31 & GL[Jm],
                            Gm = 31 & wL[um];
                          cm += EL[fm] + VL[Gm], ++Km[257 + fm], ++Qm[Gm], tm = Fm + Jm, ++qm
                        } else Mm[Xm++] = mm[Fm], ++Km[mm[Fm]]
                      }
                    }
                    Lm = RF(mm, Pm, Am, Mm, Km, Qm, cm, Xm, jm, Fm - jm, Lm)
                  }
                return BF(Bm, 0, dm + DF(Lm) + 8)
              }(Am = mm, null == (Dm = Hm).level ? 6 : Dm.level, null == Dm.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Am.length)))) : 12 + Dm.mem, Bm, 0, !0)),
              Lm = Pm.length;
            return function(mm, Hm) {
              var Um = Hm.filename;
              if (mm[0] = 31, mm[1] = 139, mm[2] = 8, mm[8] = 2 > Hm.level ? 4 : 9 == Hm.level ? 2 : 0, mm[9] = 3, 0 != Hm.mtime && NF(mm, 4, Math.floor(new Date(Hm.mtime || Date.now()) / 1e3)), Um) {
                mm[3] = 8;
                for (var dm = 0; Um.length >= dm; ++dm) mm[dm + 10] = Um.charCodeAt(dm)
              }
            }(Pm, Hm), NF(Pm, Lm - 8, Um.d()), NF(Pm, Lm - 4, dm), Pm
          }(function(mm) {
            var Hm = mm.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(mm);
            for (var Um = new rL(mm.length + (mm.length >>> 1)), dm = 0, xm = function(mm) {
                Um[dm++] = mm
              }, Am = 0; Hm > Am; ++Am) {
              if (dm + 5 > Um.length) {
                var Dm = new rL(dm + 8 + (Hm - Am << 1));
                Dm.set(Um), Um = Dm
              }
              var Bm = mm.charCodeAt(Am);
              128 > Bm ? xm(Bm) : 2048 > Bm ? (xm(192 | Bm >>> 6), xm(128 | 63 & Bm)) : Bm > 55295 && 57344 > Bm ? (xm(240 | (Bm = 65536 + (1047552 & Bm) | 1023 & mm.charCodeAt(++Am)) >>> 18), xm(128 | Bm >>> 12 & 63), xm(128 | Bm >>> 6 & 63), xm(128 | 63 & Bm)) : (xm(224 | Bm >>> 12), xm(128 | Bm >>> 6 & 63), xm(128 | 63 & Bm))
            }
            return BF(Um, 0, dm)
          }(eP(Hm)), {
            mtime: 0
          });
          return {
            contentType: MF,
            body: mm.buffer.slice(mm.byteOffset, mm.byteOffset + mm.byteLength),
            estimatedSize: mm.byteLength
          }
        }
        if (Um === NL.Base64) {
          const mm = function(mm) {
              return mm ? btoa(encodeURIComponent(mm).replace(/%([0-9A-F]{2})/g, ((mm, Hm) => String.fromCharCode(parseInt(Hm, 16))))) : mm
            }(eP(Hm)),
            Um = (mm => "data=" + encodeURIComponent("string" == typeof mm ? mm : eP(mm)))(mm);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Um,
            estimatedSize: new Blob([Um]).size
          }
        }
        const dm = eP(Hm);
        return {
          contentType: "application/json",
          body: dm,
          estimatedSize: new Blob([dm]).size
        }
      },
      XF = mm => {
        const Hm = () => "sendBeacon" === mm.transport ? {
          url: cF(mm.url, {
            compression: NL.Base64
          }),
          encodedBody: vF(Mx(Mx({}, mm), {}, {
            compression: NL.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: qF(mm.url, "compression"),
          encodedBody: vF(Mx(Mx({}, mm), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Um;
        try {
          Um = vF(mm)
        } catch (Um) {
          if (MA(mm.compression, rP(mm.url, "compression"))) return eD.error("Failed to gzip request body, sending uncompressed payload", Um), Hm();
          throw Um
        }
        return Um && MA(mm.compression, rP(mm.url, "compression")) && !((dm = Um.body) instanceof ArrayBuffer ? pA(new Uint8Array(dm)) : ArrayBuffer.isView(dm) && pA(new Uint8Array(dm.buffer, dm.byteOffset, dm.byteLength))) ? (QF = !0, Hm()) : {
          url: mm.url,
          encodedBody: Um
        };
        var dm
      },
      tF = mm => {
        try {
          return XF(mm)
        } catch (Am) {
          var Hm;
          return eD.error(Am), void(null === (Hm = mm.callback) || void 0 === Hm || Hm.call(mm, {
            statusCode: 0,
            error: Am
          }))
        }
      },
      jF = function() {
        var mm = EU((function*(mm) {
          const Hm = yield function(mm) {
            return XA.apply(this, arguments)
          }(eP(mm.data), Am.DEBUG, {
            rethrow: !0
          });
          if (!Hm) return mm;
          const Um = yield Hm.arrayBuffer();
          return Mx(Mx({}, mm), {}, {
            _encodedBody: {
              contentType: MF,
              body: Um,
              estimatedSize: Um.byteLength
            }
          })
        }));
        return function(Hm) {
          return mm.apply(this, arguments)
        }
      }(),
      ZF = /Failed to fetch|NetworkError|Load failed/i,
      CF = mm => "TypeError" === (null == mm ? void 0 : mm.name) && ZF.test((null == mm ? void 0 : mm.message) || ""),
      nF = mm => {
        try {
          const Hm = function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof mm || !mm) return;
            const Um = mm.trim(),
              dm = /^\d+\s*,/.test(Um) ? Um.slice(0, Um.indexOf(",")).trim() : Um;
            if (/^\d+$/.test(dm)) {
              const mm = 1e3 * Math.min(Number(dm), 300);
              return mm > 0 ? mm : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(dm)) return;
            const xm = /^\w{3} \w{3} /.test(dm) ? dm + " GMT" : dm,
              Am = Date.parse(xm) - Hm;
            return Number.isFinite(Am) && Am > 0 ? Math.min(Am, Px) : void 0
          }(mm());
          return qU(Hm) ? void 0 : Math.min(Hm, 3e4)
        } catch (mm) {
          return
        }
      },
      oF = mm => {
        const Hm = tF(mm);
        if (!Hm) return;
        const Um = new dU;
        pF.set(Um, !0);
        const {
          url: dm,
          encodedBody: xm
        } = Hm;
        Um.open(mm.method || "GET", dm, !0);
        const {
          contentType: Am,
          body: Dm
        } = null != xm ? xm : {};
        gD(mm.headers, (function(mm, Hm) {
          Um.setRequestHeader(Hm, mm)
        })), Am && Um.setRequestHeader("Content-Type", Am), mm.timeout && (Um.timeout = mm.timeout), Um.onreadystatechange = () => {
          if (4 === Um.readyState) {
            var Hm;
            const dm = {
              statusCode: Um.status,
              text: Um.responseText
            };
            if (200 === Um.status) try {
              dm.json = JSON.parse(Um.responseText)
            } catch (mm) {}
            null === (Hm = mm.callback) || void 0 === Hm || Hm.call(mm, dm, nF((() => Um.getResponseHeader("Retry-After"))))
          }
        }, Um.send(Dm)
      },
      zF = mm => {
        const Hm = tF(mm);
        if (!Hm) return;
        const {
          url: Um,
          encodedBody: dm
        } = Hm, {
          contentType: xm,
          body: Am,
          estimatedSize: Dm
        } = null != dm ? dm : {}, Bm = new Headers;
        gD(mm.headers, (function(mm, Hm) {
          Bm.append(Hm, mm)
        })), xm && Bm.append("Content-Type", xm);
        let Pm = null,
          Lm = !1;
        if (xU) {
          const Hm = new xU;
          Pm = {
            signal: Hm.signal,
            timeout: setTimeout((() => {
              Lm = !0;
              try {
                Hm.abort(bx("AbortError", "PostHog request timed out" + ((Um = mm.timeout) ? ` after ${Um}ms` : "")))
              } catch (mm) {
                hm(mm)
              }
              var Um
            }), mm.timeout)
          }
        }
        let Fm = !1;
        const hm = Hm => {
          var Um;
          Fm || (Fm = !0, Lm && "AbortError" === (null == Hm ? void 0 : Hm.name) || CF(Hm) ? eD.warn(Hm) : eD.error(Hm), null === (Um = mm.callback) || void 0 === Um || Um.call(mm, {
            statusCode: 0,
            error: Hm
          }))
        };
        let bm = 0;
        const am = () => {
          KF -= bm, bm = 0, Pm && clearTimeout(Pm.timeout)
        };
        try {
          const Hm = Mx({
              method: (null == mm ? void 0 : mm.method) || "GET",
              headers: Bm,
              referrerPolicy: "strict-origin",
              body: Am,
              signal: null == Pm ? void 0 : Pm.signal
            }, mm.fetchOptions),
            dm = null != Dm ? Dm : qU(Am) ? 0 : void 0;
          Hm.keepalive = "POST" === Hm.method && !mm._keepaliveDisabled && !1 !== Hm.keepalive && Hm.body === Am && !qU(dm) && dm >= 0 && 52428.8 > KF + dm, Hm.keepalive && (bm = dm, KF += bm), UU(Um, Hm).then((Hm => Hm.text().then((Um => {
            var dm;
            if (Fm) return;
            const xm = {
              statusCode: Hm.status,
              text: Um
            };
            if (200 === Hm.status) try {
              xm.json = JSON.parse(Um)
            } catch (mm) {
              eD.error(mm)
            }
            Fm = !0, am(), null === (dm = mm.callback) || void 0 === dm || dm.call(mm, xm, nF((() => Hm.headers.get("Retry-After"))))
          })))).catch((mm => {
            am(), hm(mm)
          })).finally(am)
        } catch (mm) {
          am(), hm(mm)
        }
      },
      JF = mm => {
        try {
          var Hm;
          const {
            url: Um,
            encodedBody: dm
          } = XF(mm), {
            contentType: xm,
            body: Am,
            estimatedSize: Dm
          } = null != dm ? dm : {};
          if (!Am) return;
          const Bm = Am instanceof Blob ? Am : new Blob([Am], {
            type: xm
          });
          if (iH.sendBeacon(Um, Bm)) return;
          const Pm = pU(mm.data) ? mm.data : null === (Hm = mm.data) || void 0 === Hm ? void 0 : Hm.batch;
          if (pU(Pm) && Pm.length > 1 && (null != Dm ? Dm : 0) > 16384) {
            const Hm = Math.ceil(Pm.length / 2),
              Um = Hm => pU(mm.data) ? Hm : Mx(Mx({}, mm.data), {}, {
                batch: Hm
              });
            return JF(Mx(Mx({}, mm), {}, {
              data: Um(Pm.slice(0, Hm))
            })), void JF(Mx(Mx({}, mm), {}, {
              data: Um(Pm.slice(Hm))
            }))
          }
          eD.warn(`Beacon of ~${null!=Dm?Dm:0} bytes was rejected by the browser, falling back to ${UU?"fetch":"XHR"}`), UU ? zF(Mx(Mx({}, mm), {}, {
            _keepaliveDisabled: !0
          })) : oF(mm)
        } catch (mm) {
          eD.warn("Beacon send failed", mm)
        }
      },
      uF = (mm, Hm, Um, dm) => {
        const xm = "query" === dm ? "POST" === Hm ? "sent_at" : "_" : void 0;
        return cF(Um === NL.GZipJS ? qF(mm, "compression") : mm, Mx(Mx({}, xm ? {
          [xm]: Date.now().toString()
        } : {}), Um === NL.GZipJS ? {} : {
          compression: Um
        }))
      },
      TF = (() => {
        const mm = [];
        return UU && mm.push({
          transport: "fetch",
          method: zF
        }), dU && mm.push({
          transport: "XHR",
          method: oF
        }), (null == iH ? void 0 : iH.sendBeacon) && mm.push({
          transport: "sendBeacon",
          method: JF
        }), mm
      })();
    let eF = !sF && -1 === (null == DU ? void 0 : DU.indexOf("MSIE")) && -1 === (null == DU ? void 0 : DU.indexOf("Mozilla"));

    function SF(mm, Hm, Um) {
      var dm, xm, Am;
      Um && (Hm = Mx(Mx({}, Hm), {}, {
        callback: mm => Um(mm)
      })), mm.__loaded ? eF ? mm.__request_queue.push(Hm) : mm.rateLimiter.isServerRateLimited(Hm.batchKey) ? Hm.fireCallbackOnDrop && (null === (xm = Hm.callback) || void 0 === xm || xm.call(Hm, {
        statusCode: 429
      })) : (Hm.transport = Hm.transport || mm.config.api_transport, Hm.headers = Mx(Mx({}, mm.config.request_headers), Hm.headers), Hm.compression = "best-available" === Hm.compression ? null !== (dm = mm.compression) && void 0 !== dm ? dm : Hm.compressionFallback : Hm.compression, (qU(mm.config.disable_beacon) ? mm.config.__preview_disable_beacon : mm.config.disable_beacon) && (Hm.disableTransport = ["sendBeacon"]), Hm.fetchOptions = Hm.fetchOptions || mm.config.fetch_options, ((mm, Hm) => {
        var Um, dm, xm;
        const Am = Mx(Mx({}, mm), {}, {
          callback: null != Hm ? Hm : Hm => {
            var Um;
            return null === (Um = mm.callback) || void 0 === Um ? void 0 : Um.call(mm, Hm)
          }
        });
        Am.timeout = Am.timeout || 6e4;
        const Dm = null !== (Um = Am.transport) && void 0 !== Um ? Um : "fetch";
        "sendBeacon" === Dm && qU(Am.compression) && Am.data && (Am.compression = NL.Base64), "POST" === Am.method && Am.data && ("capture-body" === Am.timestampMode ? Am.data = (mm => {
          var Hm, Um;
          const dm = (pU(mm) ? mm : [mm]).map((mm => Mx(Mx({}, mm), mm.timestamp instanceof Date && !isNaN(mm.timestamp.getTime()) ? {
              timestamp: mm.timestamp.toISOString()
            } : {}))),
            xm = dm[0];
          return {
            api_key: null !== (Hm = null == xm || null === (Um = xm.properties) || void 0 === Um ? void 0 : Um.token) && void 0 !== Hm ? Hm : null == xm ? void 0 : xm.token,
            batch: dm,
            sent_at: (new Date).toISOString()
          }
        })(Am.data) : "body" === Am.timestampMode && (Am.data = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return pU(mm) ? mm.map((mm => Mx(Mx({}, mm), {}, {
            sent_at: Hm
          }))) : Mx(Mx({}, mm), {}, {
            sent_at: Hm
          })
        }(Am.data))), Am.url = uF(Am.url, Am.method, Am.compression, Am.timestampMode);
        const Bm = TF.filter((mm => !Am.disableTransport || !mm.transport || !Am.disableTransport.includes(mm.transport))),
          Pm = null !== (dm = null === (xm = function(mm, Hm) {
            for (let Um = 0; mm.length > Um; Um++)
              if (Hm(mm[Um])) return mm[Um]
          }(Bm, (mm => mm.transport === Dm))) || void 0 === xm ? void 0 : xm.method) && void 0 !== dm ? dm : Bm[0].method;
        if (!Pm) throw new Error("No available transport method");
        const Lm = mm => {
          try {
            Pm(mm)
          } catch (mm) {
            var Hm;
            CF(mm) ? eD.warn(mm) : eD.error(mm), null === (Hm = Am.callback) || void 0 === Hm || Hm.call(Am, {
              statusCode: 0,
              error: mm
            })
          }
        };
        "sendBeacon" !== Dm && !Am.preferSyncCompression && Am.data && Am.compression === NL.GZipJS && AU && "undefined" != typeof Promise && !QF ? jF(Am).then((mm => {
          Lm(mm)
        })).catch((Hm => {
          if (KA(Hm)) return QF = !0, void Lm(Mx(Mx({}, Am), {}, {
            compression: void 0,
            url: uF(mm.url, mm.method, void 0, mm.timestampMode)
          }));
          (mm => {
            if (!mm || "object" != typeof mm) return !1;
            const Hm = "name" in mm ? String(mm.name) : "";
            return KA(mm) || Hm === sA
          })(Hm) && (QF = !0), Lm(Am)
        })) : Lm(Am)
      })(Hm, ((dm, xm) => {
        var Am, Dm, Bm;
        mm.rateLimiter.checkForLimiting(dm), 400 > dm.statusCode || null === (Am = (Dm = mm.config).on_request_error) || void 0 === Am || Am.call(Dm, dm), Um ? Um(dm, xm) : null === (Bm = Hm.callback) || void 0 === Bm || Bm.call(Hm, dm)
      }))) : Hm.fireCallbackOnDrop && (null === (Am = Hm.callback) || void 0 === Am || Am.call(Hm, {
        statusCode: 0
      }))
    }
    var rF = class {
      constructor(mm, Hm) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = fU((null == Hm ? void 0 : Hm.flush_interval_ms) || 3e3, 250, 5e3, eD.createLogger("flush interval"), 3e3), this._sendRequest = mm
      }
      enqueue(mm) {
        this._queue.push(mm), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const mm = this._queue.length > 0 ? this._formatQueue() : {},
          Hm = Object.values(mm);
        [...Hm.filter((mm => 0 === mm.url.indexOf("/e"))), ...Hm.filter((mm => 0 !== mm.url.indexOf("/e")))].map((mm => {
          this._sendRequestSafely(Mx(Mx({}, mm), {}, {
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
          const mm = this._formatQueue();
          for (const Hm in mm) this._sendRequestSafely(mm[Hm])
        }
      }
      _sendRequestSafely(mm, Hm) {
        try {
          this._sendRequest(mm, Hm)
        } catch (mm) {
          eD.error(mm)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const mm = {},
          Hm = {};
        gD(this._queue, (Um => {
          var dm;
          const xm = Um,
            Am = ((xm ? xm.batchKey : null) || xm.url) + (xm.batchGroup ? `:${xm.batchGroup}` : "");
          qU(mm[Am]) && (mm[Am] = Mx(Mx({}, xm), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Hm[Am] = []), null === (dm = mm[Am].data) || void 0 === dm || dm.push(xm.data), xm.callback && Hm[Am].push(xm.callback)
        }));
        for (const Um in Hm) {
          const dm = Hm[Um];
          dm.length && (mm[Um].callback = mm => {
            for (const Hm of dm) Hm(mm)
          })
        }
        return this._queue = [], mm
      }
    };
    const gF = ["retriesPerformedSoFar"];
    var yF = class {
        constructor(mm) {
          this._instance = mm, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!qU(wH) && "onLine" in wH.navigator) {
            if (this._areWeOnline = wH.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, wD(wH, "online", this._onlineListener), wD(wH, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(mm, Hm) {
          let {
            retriesPerformedSoFar: Um
          } = mm, dm = tA(mm, gF);
          ZU(Um) && (dm.url = cF(dm.url, {
            retry_count: Um
          })), SF(this._instance, Hm ? Mx(Mx({}, dm), {}, {
            transport: Hm
          }) : dm, ((mm, Hm) => {
            var xm;
            if (200 !== mm.statusCode && (400 > mm.statusCode || mm.statusCode >= 500)) {
              if ((0 === mm.statusCode ? 3 : 10) > (null != Um ? Um : 0)) return void this._enqueue(Mx({
                retriesPerformedSoFar: Um
              }, dm), Hm);
              0 === mm.statusCode && eD.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Um?Um:0} retries.`)
            }
            null === (xm = dm.callback) || void 0 === xm || xm.call(dm, mm)
          }))
        }
        _enqueue(mm, Hm) {
          const Um = mm.retriesPerformedSoFar || 0;
          mm.retriesPerformedSoFar = Um + 1;
          const dm = Math.max(function(mm) {
              const Hm = 3e3 * Math.pow(2, mm),
                Um = Hm / 2,
                dm = Math.min(18e5, Hm),
                xm = (Math.random() - .5) * (dm - Um);
              return Math.ceil(dm + xm)
            }(Um), null != Hm ? Hm : 0),
            xm = Date.now() + dm;
          this._queue.push({
            retryAt: xm,
            requestOptions: mm
          });
          let Am = `Enqueued failed request for retry in ${dm}`;
          navigator.onLine || (Am += " (Browser is offline)"), eD.warn(Am), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const mm = Date.now(),
            Hm = [],
            Um = this._queue.filter((Um => mm > Um.retryAt || (Hm.push(Um), !1)));
          if (this._queue = Hm, Um.length > 0)
            for (const {
                requestOptions: dm
              }
              of Um) this.retriableRequest(dm)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, qU(wH) || (this._onlineListener && (wH.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (wH.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: mm
            }
            of this._queue) try {
            this._instance._send_request(Mx(Mx({}, mm), {}, {
              callback: pU(mm.data) ? void 0 : mm.callback,
              transport: "sendBeacon"
            }))
          } catch (dm) {
            eD.error(dm)
          }
          this._queue = []
        }
      },
      EF = class {
        constructor(mm) {
          this._instance = mm, this._updateScrollData = () => {
            var mm, Hm, Um, dm;
            this._context || (this._context = {});
            const xm = this.scrollElement(),
              Am = this.scrollY(),
              Dm = xm ? Math.max(0, xm.scrollHeight - xm.clientHeight) : 0,
              Bm = Am + ((null == xm ? void 0 : xm.clientHeight) || 0),
              Pm = (null == xm ? void 0 : xm.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Am), this._context.maxScrollY = Math.max(Am, null !== (mm = this._context.maxScrollY) && void 0 !== mm ? mm : 0), this._context.maxScrollHeight = Math.max(Dm, null !== (Hm = this._context.maxScrollHeight) && void 0 !== Hm ? Hm : 0), this._context.lastContentY = Bm, this._context.maxContentY = Math.max(Bm, null !== (Um = this._context.maxContentY) && void 0 !== Um ? Um : 0), this._context.maxContentHeight = Math.max(Pm, null !== (dm = this._context.maxContentHeight) && void 0 !== dm ? dm : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const mm = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), mm
        }
        startMeasuringScrollPosition() {
          wD(wH, "scroll", this._updateScrollData, {
            capture: !0
          }), wD(wH, "scrollend", this._updateScrollData, {
            capture: !0
          }), wD(wH, "resize", this._updateScrollData)
        }
        scrollElement() {
          var mm;
          if (!this._scrollRoot) return null == wH || null === (mm = wH.document) || void 0 === mm ? void 0 : mm.documentElement;
          {
            const mm = pU(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Um of mm) {
              var Hm;
              const mm = null == wH || null === (Hm = wH.document) || void 0 === Hm ? void 0 : Hm.querySelector(Um);
              if (mm) return mm
            }
          }
        }
        _scrollPosition(mm) {
          var Hm, Um;
          const dm = "y" === mm ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const mm = this.scrollElement();
            return mm && mm[dm] || 0
          }
          return wH ? "y" === mm ? wH.scrollY || wH.pageYOffset || (null === (Hm = wH.document) || void 0 === Hm || null === (Hm = Hm.documentElement) || void 0 === Hm ? void 0 : Hm.scrollTop) || 0 : wH.scrollX || wH.pageXOffset || (null === (Um = wH.document) || void 0 === Um || null === (Um = Um.documentElement) || void 0 === Um ? void 0 : Um.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const VF = mm => UL(null == mm ? void 0 : mm.config.mask_personal_data_properties, null == mm ? void 0 : mm.config.custom_personal_data_properties, null == mm ? void 0 : mm.config.disable_capture_url_hashes);
    var WF = class {
        constructor(mm, Hm, Um, dm) {
          this._onSessionIdCallback = mm => {
            const Hm = this._getStored();
            if (Hm && Hm.sessionId === mm) return;
            const Um = {
              sessionId: mm,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [pH]: Um
            })
          }, this._instance = mm, this._sessionIdManager = Hm, this._persistence = Um, this._sessionSourceParamGenerator = dm || VF, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[pH]
        }
        getSetOnceProps() {
          var mm;
          const Hm = null === (mm = this._getStored()) || void 0 === mm ? void 0 : mm.props;
          return Hm ? "r" in Hm ? dL(Hm, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Hm.referringDomain,
            $pathname: Hm.initialPathName,
            utm_source: Hm.utm_source,
            utm_campaign: Hm.utm_campaign,
            utm_medium: Hm.utm_medium,
            utm_content: Hm.utm_content,
            utm_term: Hm.utm_term
          } : {}
        }
        getSessionProps() {
          const mm = {};
          return gD(WD(this.getSetOnceProps()), ((Hm, Um) => {
            "$current_url" === Um && (Um = "url"), mm[`$session_entry_${RU(Um)}`] = Hm
          })), mm
        }
      },
      OF = class {
        on(mm, Hm) {
          return this._events[mm] || (this._events[mm] = []), this._events[mm].push(Hm), () => {
            this._events[mm] = this._events[mm].filter((mm => mm !== Hm))
          }
        }
        emit(mm, Hm) {
          for (const Um of this._events[mm] || []) Um(Hm);
          for (const Um of this._events["*"] || []) Um(mm, Hm)
        }
        constructor() {
          this._events = {}
        }
      };
    const fF = SD("[SessionId]"),
      GF = 864e5;
    var wF = class {
      on(mm, Hm) {
        return this._eventEmitter.on(mm, Hm)
      }
      constructor(mm, Hm, Um) {
        var dm;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new OF, this._sessionHasBeenIdleTooLong = (mm, Hm) => !(!ZU(mm) || !ZU(Hm)) && Math.abs(mm - Hm) > this.sessionTimeoutMs, !mm.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === mm.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = mm.config, this._persistence = mm.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Hm || AB, this._windowIdGenerator = Um || AB;
        const xm = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * fU(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, fF.createLogger("session_idle_timeout_seconds"), 1800), mm.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + xm + "_window_id", this._primary_window_exists_storage_key = "ph_" + xm + "_primary_window_exists", this._canUseSessionStorage()) {
          const mm = vB._parse(this._window_id_storage_key),
            Hm = vB._parse(this._primary_window_exists_storage_key);
          mm && !Hm ? this._windowId = mm : vB._remove(this._window_id_storage_key), vB._set(this._primary_window_exists_storage_key, !0)
        }(null === (dm = this._config.bootstrap) || void 0 === dm ? void 0 : dm.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(mm) {
        return qU(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(mm), this._sessionId && mm(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Hm => Hm !== mm))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && vB._is_supported()
      }
      _setWindowId(mm) {
        mm !== this._windowId && (this._windowId = mm, this._canUseSessionStorage() && vB._set(this._window_id_storage_key, mm))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? vB._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(mm) {
        const Hm = this._lastPersistedActivityTimestamp;
        return !XU(Hm) && !XU(mm) && 5e3 > Math.abs(mm - Hm)
      }
      _setSessionId(mm, Hm, Um) {
        const dm = Hm !== this._sessionActivityTimestamp,
          xm = !(mm !== this._sessionId || Um !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Um, this._sessionActivityTimestamp = Hm, this._sessionId = mm, xm && !dm || xm && this._isActivityChangeBelowGranularity(Hm) || (this._lastPersistedActivityTimestamp = Hm, this._persistence.register({
          [im]: [Hm, mm, Um]
        }))
      }
      _useCrossTabRefreshHardening() {
        var mm;
        const Hm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
        return ZU(Hm) && Hm > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(im) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var mm;
        if (XU(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Hm, Um] = this._getSessionId();
        Hm === this._sessionId && Um === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [im]: [this._sessionActivityTimestamp, null !== (mm = this._sessionId) && void 0 !== mm ? mm : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [mm] = this._getSessionId(), Hm = ZU(mm) ? mm : 0, Um = ZU(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Hm, Um)
      }
      _isSessionIdleAfterCrossTabRefresh(mm) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(mm, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const mm = this._persistence.props[im];
        return pU(mm) && 2 === mm.length && mm.push(mm[0]), mm || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Um = (mm => {
              const Hm = mm.replace(/-/g, "");
              if (32 !== Hm.length) throw new Error("Not a valid UUID");
              if ("7" !== Hm[12]) throw new Error("Not a UUIDv7");
              return parseInt(Hm.substring(0, 12), 16)
            })(mm);
            return Um > Hm + 6e4 ? void fF.error("Bootstrap sessionID cannot be in the future") : Um
          } catch (mm) {
            return void fF.error("Invalid sessionID in bootstrap", mm)
          }
        }(mm);
        return !qU(Um) && (Hm ? this._pendingBootstrapSession = {
          sessionId: mm,
          sessionStartTimestamp: Um
        } : this._setSessionId(mm, (new Date).getTime(), Um), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && wH && (wH.removeEventListener(VH, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && vB._remove(this._primary_window_exists_storage_key)
        }, wD(wH, VH, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const dm = Hm || (new Date).getTime(),
          xm = this._sessionId;
        if (Um) this._lastCookieSyncTimestamp = dm;
        else if (XU(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > dm || dm - this._lastCookieSyncTimestamp >= 1e3) {
          var Am, Dm;
          null === (Am = (Dm = this._persistence).syncCookieProperties) || void 0 === Am || Am.call(Dm), this._lastCookieSyncTimestamp = dm
        }
        let [, Bm, Pm] = this._getSessionId();
        const Lm = !qU(xm) && Bm !== xm,
          Fm = this._freshestActivityTimestamp();
        let hm = this._getWindowId();
        const bm = this._pendingBootstrapSession,
          am = !!bm && (bm.sessionStartTimestamp > dm + 6e4 || dm - bm.sessionStartTimestamp > GF),
          km = bm ? am : ZU(Pm) && Math.abs(dm - Pm) > GF;
        let Rm = !1,
          lm = Lm,
          Im = !Bm || !!bm;
        const Nm = Bm;
        let sm = !Im && !mm && this._sessionHasBeenIdleTooLong(dm, Fm);
        if (sm && (sm = this._isSessionIdleAfterCrossTabRefresh(dm), sm || fF.info("cross-tab refresh kept the session alive", {
            sessionId: Bm
          }), [, Bm, Pm] = this._getSessionId(), sm || (Im = !Bm || !!bm)), Im || sm || km) {
          lm = !1;
          const mm = bm && !am;
          Bm = mm ? bm.sessionId : this._sessionIdGenerator(), hm = this._windowIdGenerator(), fF.info("new session ID assigned", {
            sessionId: Bm,
            windowId: hm,
            bootstrapped: !!mm,
            changeReason: {
              noSessionId: Im,
              activityTimeout: sm,
              sessionPastMaximumLength: km
            }
          }), Pm = mm ? bm.sessionStartTimestamp : dm, this._pendingBootstrapSession = void 0, Rm = !0
        } else hm || (hm = this._windowIdGenerator(), Rm = !0), lm = lm || Bm !== Nm, lm && (fF.info("adopted cross-tab session id", {
          sessionId: Bm,
          windowId: hm
        }), Rm = !0);
        const pm = ZU(Fm) && mm && !km ? Fm : dm,
          Mm = ZU(Pm) ? Pm : (new Date).getTime();
        this._setWindowId(hm), this._setSessionId(Bm, pm, Mm), mm || this._resetIdleTimer();
        const Km = {
          noSessionId: Im,
          activityTimeout: sm,
          sessionPastMaximumLength: km,
          crossTabAdoption: lm
        };
        return Rm && this._sessionIdChangedHandlers.forEach((mm => mm(Bm, hm, Km))), {
          sessionId: Bm,
          windowId: hm,
          sessionStartTimestamp: Mm,
          changeReason: Rm ? Km : void 0,
          lastActivityTimestamp: Fm
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const mm = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: mm
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const YF = function(mm, Hm) {
      if (!mm) return !1;
      const Um = mm.userAgent;
      if (Um && OU(Um, Hm)) return !0;
      try {
        const Um = null == mm ? void 0 : mm.userAgentData;
        if ((null == Um ? void 0 : Um.brands) && Um.brands.some((mm => OU(null == mm ? void 0 : mm.brand, Hm)))) return !0
      } catch (mm) {}
      return !!mm.webdriver
    };

    function iF() {
      return (iF = EU((function*() {
        const mm = null == iH ? void 0 : iH.userAgentData;
        if (null == mm ? void 0 : mm.getHighEntropyValues) try {
          const Hm = yield mm.getHighEntropyValues(["model"]), Um = null == Hm ? void 0 : Hm.model;
          return cU(Um) && Um.length > 0 ? Um : void 0
        } catch (mm) {
          return void eD.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", mm)
        }
      }))).apply(this, arguments)
    }

    function mh(mm, Hm) {
      let Um = `$survey_${Hm}/${mm.id}`;
      return mm.current_iteration && mm.current_iteration > 0 && (Um = `$survey_${Hm}/${mm.id}/${mm.current_iteration}`), Um
    }

    function Hh(mm) {
      var Hm;
      return !!(null === (Hm = mm.conditions) || void 0 === Hm || null === (Hm = Hm.events) || void 0 === Hm || null === (Hm = Hm.values) || void 0 === Hm ? void 0 : Hm.length)
    }
    const Uh = (mm, Hm) => {
        if (!(mm => {
            try {
              new RegExp(mm)
            } catch (mm) {
              return !1
            }
            return !0
          })(Hm)) return !1;
        try {
          return new RegExp(Hm).test(mm)
        } catch (mm) {
          return !1
        }
      },
      dh = mm => mm.toLowerCase(),
      xh = {
        exact: (mm, Hm) => Hm.some((Hm => mm.some((mm => Hm === mm)))),
        is_not: (mm, Hm) => Hm.every((Hm => mm.every((mm => Hm !== mm)))),
        regex: (mm, Hm) => Hm.some((Hm => mm.some((mm => Uh(Hm, mm))))),
        not_regex: (mm, Hm) => Hm.every((Hm => mm.every((mm => !Uh(Hm, mm))))),
        icontains: (mm, Hm) => Hm.map(dh).some((Hm => mm.map(dh).some((mm => Hm.includes(mm))))),
        not_icontains: (mm, Hm) => Hm.map(dh).every((Hm => mm.map(dh).every((mm => !Hm.includes(mm))))),
        gt: (mm, Hm) => Hm.some((Hm => {
          const Um = parseFloat(Hm);
          return !isNaN(Um) && mm.some((mm => Um > parseFloat(mm)))
        })),
        lt: (mm, Hm) => Hm.some((Hm => {
          const Um = parseFloat(Hm);
          return !isNaN(Um) && mm.some((mm => Um < parseFloat(mm)))
        }))
      };

    function Ah(mm, Hm) {
      return !mm || Object.entries(mm).every((mm => {
        let [Um, dm] = mm;
        const xm = null == Hm ? void 0 : Hm[Um];
        if (null == xm) return !1;
        const Am = xh[dm.operator];
        return !!Am && Am(dm.values.map(String), [String(xm)])
      }))
    }

    function Dh(mm, Hm, Um) {
      return eP({
        distinct_id: mm,
        userPropertiesToSet: Hm,
        userPropertiesToSetOnce: Um
      })
    }
    const Bh = "custom",
      Ph = "i.posthog.com",
      Lh = /^\/static\//,
      Fh = ["/s/", "/e/", "/i/"];
    var hh = class {
      constructor(mm) {
        this._regionCache = {}, this.instance = mm
      }
      get apiHost() {
        const mm = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === mm ? "https://us.i.posthog.com" : mm
      }
      get flagsApiHost() {
        const mm = this.instance.config.flags_api_host;
        return mm ? mm.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var mm;
        let Hm = null === (mm = this.instance.config.ui_host) || void 0 === mm ? void 0 : mm.replace(/\/$/, "");
        return Hm || (Hm = this.apiHost.replace(`.${Ph}`, ".posthog.com")), "https://app.posthog.com" === Hm ? "https://us.posthog.com" : Hm
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Bh), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(mm) {
        if (!Lh.test(mm)) return;
        const Hm = this.instance.config.asset_host;
        return "string" == typeof Hm && Hm.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(mm) {
        const Hm = SP(mm);
        return Hm ? Hm.protocol + "//" + Hm.host + Hm.pathname : void 0
      }
      _prepareEndpoint(mm, Hm, Um) {
        if ("ui" === mm) return Um;
        let dm = Um;
        const xm = this.instance.config.rewriteRequestPath;
        if (xm) {
          var Am;
          const mm = (null === (Am = SP(Um)) || void 0 === Am ? void 0 : Am.href) || Um;
          dm = xm(new URL(mm)).toString()
        }
        if (xm && "api" === mm && Fh.some((mm => 0 === Hm.indexOf(mm)))) {
          const mm = this._urlKey(dm);
          if (mm) {
            const Hm = this.apiHost;
            let Um = this._ingestionEndpoints;
            (null == Um ? void 0 : Um.apiHost) === Hm && Um.rewriteRequestPath === xm || (Um = {
              apiHost: Hm,
              rewriteRequestPath: xm,
              urls: new Set
            }, this._ingestionEndpoints = Um), Um.urls.add(mm)
          }
        }
        return dm
      }
      isIngestionEndpoint(mm) {
        const Hm = this._ingestionEndpoints,
          Um = this._urlKey(mm);
        return (null == Hm ? void 0 : Hm.apiHost) === this.apiHost && Hm.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Um && Hm.urls.has(Um)
      }
      endpointFor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Hm && (Hm = "/" === Hm[0] ? Hm : `/${Hm}`), "ui" === mm) return this._prepareEndpoint(mm, Hm, this.uiHost + Hm);
        if ("flags" === mm) return this._prepareEndpoint(mm, Hm, this.flagsApiHost + Hm);
        if ("assets" === mm) {
          const Um = this._staticAssetHostOverride(Hm);
          if (Um) return this._prepareEndpoint(mm, Hm, `${Um}${Hm}`)
        }
        if (this.region === Bh) return this._prepareEndpoint(mm, Hm, this.apiHost + Hm);
        const Um = Ph + Hm;
        switch (mm) {
          case "assets":
            return this._prepareEndpoint(mm, Hm, `https://${this.region}-assets.${Um}`);
          case "api":
            return this._prepareEndpoint(mm, Hm, `https://${this.region}.${Um}`)
        }
      }
    };
    const bh = SD("[Surveys]"),
      ah = mm => {
        try {
          const Hm = (mm => ((mm, Hm) => `seenSurvey_${function(mm){return mm.current_iteration&&mm.current_iteration>0?`${mm.id}_${mm.current_iteration}`:mm.id}(Hm)}`)(0, mm))(mm);
          if (localStorage.getItem(Hm)) return;
          localStorage.setItem(Hm, "true")
        } catch (mm) {
          bh.error("Failed to persist survey seen state", mm)
        }
      },
      kh = [ML, QL, KL],
      Rh = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: ZL
      },
      lh = SD("[PostHog ExternalIntegrations]"),
      Ih = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Nh = class {
      constructor(mm) {
        this._instance = mm
      }
      _loadScript(mm, Hm) {
        var Um, dm;
        null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (dm = Um.loadExternalDependency) || void 0 === dm || dm.call(Um, this._instance, mm, (mm => {
          if (mm) return lh.error("failed to load script", mm);
          Hm()
        }))
      }
      startIfEnabledOrStop() {
        var mm;
        for (const [xm, Am] of Object.entries(null !== (mm = this._instance.config.integrations) && void 0 !== mm ? mm : {})) {
          var Hm, Um, dm;
          Am && !(null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm || null === (Hm = Hm.integrations) || void 0 === Hm ? void 0 : Hm[xm]) && this._loadScript(Ih[xm], (() => {
            var mm;
            null === (mm = PU.__PosthogExtensions__) || void 0 === mm || null === (mm = mm.integrations) || void 0 === mm || null === (mm = mm[xm]) || void 0 === mm || mm.start(this._instance)
          })), !Am && (null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (Um = Um.integrations) || void 0 === Um ? void 0 : Um[xm]) && (null === (dm = PU.__PosthogExtensions__) || void 0 === dm || null === (dm = dm.integrations) || void 0 === dm || null === (dm = dm[xm]) || void 0 === dm || dm.stop())
        }
      }
    };
    const sh = "autocapture",
      ph = "featureFlags",
      Mh = "logs",
      Kh = "surveys";
    var Qh = class {
        constructor(mm) {
          this._instance = mm
        }
        initialize() {}
        get(mm) {
          const Hm = this._instance.persistence;
          if ("string" == typeof mm) return null == Hm ? void 0 : Hm.get_property(mm);
          const Um = {};
          for (const dm of mm) {
            const mm = null == Hm ? void 0 : Hm.get_property(dm);
            qU(mm) || (Um[dm] = mm)
          }
          return Um
        }
        set(mm, Hm) {
          var Um;
          null === (Um = this._instance.persistence) || void 0 === Um || Um.register("string" == typeof mm ? {
            [mm]: Hm
          } : mm)
        }
        remove(mm) {
          var Hm;
          null === (Hm = this._instance.persistence) || void 0 === Hm || Hm.unregister(mm)
        }
      },
      qh = class {
        constructor(mm) {
          this.instance = mm, this._logger = eD, this.kv = new Qh(mm), this.onEvent = mm => nL(this.instance._addCaptureHook(((Hm, Um) => {
            if (Um) try {
              mm({
                event: Hm,
                properties: Um.properties
              })
            } catch (mm) {
              this._logger.error("Browser extension event listener failed", mm)
            }
          }))), this.onRemoteConfig = mm => {
            const Hm = Hm => {
                try {
                  mm(Hm)
                } catch (mm) {
                  this._logger.error("Browser extension remote config listener failed", mm)
                }
              },
              Um = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Hm);
            return this.instance._lastRemoteConfig && Hm(this.instance._lastRemoteConfig), nL(Um)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var mm;
          return null !== (mm = this.instance.get_property("$device_id")) && void 0 !== mm ? mm : this.distinctId
        }
        get deviceId() {
          const mm = this.instance.get_property(qm);
          return "string" == typeof mm ? mm : void 0
        }
        get library() {
          return {
            name: Am.LIB_NAME,
            version: Am.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var mm, Hm;
          return null !== (mm = null === (Hm = this.instance.persistence) || void 0 === Hm ? void 0 : Hm.get_initial_props()) && void 0 !== mm ? mm : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var mm, Hm, Um, dm, xm;
            const Am = null === (mm = this.instance.sessionManager) || void 0 === mm ? void 0 : mm.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Hm = null == Am ? void 0 : Am.sessionId) && void 0 !== Hm ? Hm : "",
              windowId: null !== (Um = null == Am ? void 0 : Am.windowId) && void 0 !== Um ? Um : "",
              sessionStartTimestamp: null !== (dm = null == Am ? void 0 : Am.sessionStartTimestamp) && void 0 !== dm ? dm : 0,
              lastActivityTimestamp: null !== (xm = null == Am ? void 0 : Am.lastActivityTimestamp) && void 0 !== xm ? xm : 0
            }
          } catch (mm) {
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
          return MU(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(mm) {
          let Hm;
          switch (mm) {
            case ph:
            case "featureFlagsCommon":
              Hm = this.instance.featureFlags;
              break;
            case Mh:
              Hm = this.instance.logs;
              break;
            case Kh:
              Hm = this.instance.surveys;
              break;
            case sh:
              Hm = this.instance.autocapture
          }
          return Hm
        }
        capture(mm, Hm, Um) {
          Um ? this.instance.capture(mm, Hm, {
            timestamp: Um.timestamp,
            uuid: Um.uuid,
            $set: Um.set,
            $set_once: Um.setOnce
          }) : this.instance.capture(mm, Hm)
        }
        registerDynamicEventProperties(mm) {
          return nL(this.instance._registerExtensionEventProperties(mm))
        }
        sendRequest(mm) {
          var Hm = this;
          return EU((function*(mm) {
            let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var dm;
            const xm = null !== (dm = Um.target) && void 0 !== dm ? dm : "api",
              Am = Hm.instance.requestRouter.endpointFor(xm, mm),
              Dm = "api" === xm && "/i/v1/logs" === mm,
              Bm = {
                method: Um.method,
                url: Um.query ? cF(Am, Um.query) : Am,
                data: Um.body,
                headers: Um.headers,
                timeout: Um.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Um.transport,
                compression: Um.compression,
                compressionFallback: "flags" === Um.target && "best-available" === Um.compression ? FU.Base64 : void 0,
                timestampMode: Um.sentAt
              };
            return Dm && (Bm.batchKey = "logs"), "sendBeacon" === Um.transport ? (Hm.instance._send_request(Bm), {
              statusCode: 202
            }) : new Promise((mm => {
              Bm.callback = mm, Hm.instance._send_request(Bm)
            }))
          })).apply(this, arguments)
        }
      };
    const ch = {};
    let vh = 0;
    const Xh = () => {},
      th = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      jh = "Surveys module not available",
      Zh = "sanitize_properties is deprecated. Use before_send instead",
      Ch = "Invalid value for property_denylist config: ",
      nh = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      oh = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      zh = mm => "$" === mm.charAt(0) && !aU(oh, mm),
      Jh = /^[A-Za-z0-9_-]{1,400}$/,
      uh = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Th = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      eh = ["token", "distinct_id", XH],
      Sh = "posthog",
      rh = mm => {
        const Hm = {};
        return mm && "unset" !== mm ? ("2025-11-30" > mm || (Hm.strictMinimumDuration = !0), "2026-05-30" > mm || (Hm.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > mm || (Hm.streamNetworkBody = !0), "2026-08-30" > mm || (Hm.captureJsonLd = !0), Hm) : Hm
      },
      gh = mm => {
        var Hm;
        return Mx({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: GD(null == mU ? void 0 : mU.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Xh,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != mm ? mm : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: HU && cU(null == HU ? void 0 : HU.search) && -1 !== HU.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == wH || null === (Hm = wH.location) || void 0 === Hm ? void 0 : Hm.protocol),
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
          on_request_error(mm) {
            eD.error("Bad HTTP status: " + mm.statusCode + " " + mm.text)
          },
          get_device_id: mm => mm,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: EH,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Xh
        }, (mm => ({
          rageclick: mm && mm >= "2026-05-30" ? {
            content_ignorelist: OB,
            ignore_text_selection: !0
          } : !mm || "2025-11-30" > mm || {
            content_ignorelist: !0
          },
          capture_pageview: !mm || "2025-05-24" > mm || "history_change",
          session_recording: rh(mm),
          external_scripts_inject_target: mm && mm >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: mm && mm >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: mm && mm >= "2026-05-30" ? 250 : 0,
          split_storage: !(!mm || "2026-05-30" > mm),
          detect_google_search_app: !(!mm || "2026-05-30" > mm),
          disable_capture_url_hashes: !(!mm || "2026-06-25" > mm),
          cookieWinsOnConflict: !(!mm || "unset" === mm || "2026-08-29" > mm)
        }))(mm))
      },
      yh = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Eh = mm => {
        const Hm = {};
        for (const [xm, Am] of yh) qU(mm[xm]) || (Hm[Am] = mm[xm]);
        const Um = yD({}, Hm, mm),
          dm = mm.__preview_external_dependency_versioned_paths;
        return qU(dm) || (qU(mm.strict_script_versioning) && (Um.strict_script_versioning = !!dm), cU(dm) && qU(mm.asset_host) && (Um.asset_host = dm)), pU(mm.property_blacklist) && (qU(mm.property_denylist) ? Um.property_denylist = mm.property_blacklist : pU(mm.property_denylist) ? Um.property_denylist = [...mm.property_blacklist, ...mm.property_denylist] : eD.error(Ch + mm.property_denylist)), Um
      };
    var Vh = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(mm) {
          eD.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = mm
        }
      },
      Wh = class mm {
        _removeExtension(mm) {
          if (!mm) return;
          const Hm = this._extensions.indexOf(mm); - 1 !== Hm && this._extensions.splice(Hm, 1)
        }
        _replaceExtension(mm, Hm) {
          var Um;
          return this._removeExtension(mm), this._extensions.push(Hm), null === (Um = Hm.initialize) || void 0 === Um || Um.call(Hm), Hm
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const mm = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!mm && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Hm, Um, dm;
          mm ? (Hm = `persistence is set to '${this.config.persistence}'`, Um = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", dm = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Hm = "persistence is disabled (disable_persistence is true)", Um = "on every page load", dm = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Hm} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Um}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${dm}`)
        }
        _syncCookielessIdentity() {
          const mm = this.persistence;
          if (!mm || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || mm.load(!0);
          const Hm = this.get_distinct_id();
          if (!Hm || "$posthog_cookieless" === Hm) {
            const Hm = this.config.get_device_id(AB());
            this.register({
              distinct_id: Hm,
              $device_id: Hm
            }), mm.set_property(sH, gH)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var mm, Hm;
          return null !== (mm = null === (Hm = this.featureFlags) || void 0 === Hm ? void 0 : Hm.hasLoadedFlags) && void 0 !== mm && mm
        }
        get flagsEndpointWasHit() {
          var mm, Hm;
          return null !== (mm = null === (Hm = this.featureFlags) || void 0 === Hm ? void 0 : Hm.hasLoadedFlags) && void 0 !== mm && mm
        }
        constructor() {
          var Hm;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Vh, this._personProcessingSetOncePropertiesSent = !1, this.version = Am.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new OF, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = gh(), this.SentryIntegration = tP, this.sentryIntegration = mm => function(mm, Hm) {
            const Um = XP(mm, Hm);
            return {
              name: vP,
              processEvent: mm => Um(mm)
            }
          }(this, mm), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new EF(this), this.pageViewManager = new jP(this), this.rateLimiter = new TL(this), this.requestRouter = new hh(this), this.consent = new XB(this), this.externalIntegrations = new Nh(this);
          const Um = null !== (Hm = mm.__defaultExtensionClasses) && void 0 !== Hm ? Hm : {};
          this.featureFlags = Um.featureFlags && new Um.featureFlags(this), this.toolbar = Um.toolbar && new Um.toolbar(this), this.surveys = Um.surveys && new Um.surveys(this), this.conversations = Um.conversations && new Um.conversations(this), this.logs = Um.logs && new Um.logs(this), this.metrics = Um.metrics && new Um.metrics(this), this.experiments = Um.experiments && new Um.experiments(this), this.exceptions = Um.exceptions && new Um.exceptions(this), this.people = {
            set: (mm, Hm, Um) => {
              const dm = cU(mm) ? {
                [mm]: Hm
              } : mm;
              this.setPersonProperties(dm), null == Um || Um({})
            },
            set_once: (mm, Hm, Um) => {
              const dm = cU(mm) ? {
                [mm]: Hm
              } : mm;
              this.setPersonProperties(void 0, dm), null == Um || Um({})
            }
          }, this.on("eventCaptured", (mm => eD.info(`send "${null==mm?void 0:mm.event}"`, mm)))
        }
        init(Hm, Um, dm) {
          if (dm && dm !== Sh) {
            var xm;
            const Am = null !== (xm = ch[dm]) && void 0 !== xm ? xm : new mm;
            return Am._init(Hm, Um, dm), ch[dm] = Am, ch[Sh][dm] = Am, Am
          }
          return this._init(Hm, Um, dm)
        }
        _init(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Um = arguments.length > 2 ? arguments[2] : void 0;
          var dm, xm, Dm;
          const Bm = cU(mm) ? mm.trim() : "";
          if (!Bm) return eD.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Pm;
          if (this.__loaded) return Bm !== (null === (Pm = this.config) || void 0 === Pm ? void 0 : Pm.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Bm}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = gh(Hm.defaults), Hm.debug = this._checkLocalStorageForDebug(Hm.debug), this._originalUserConfig = Hm, this._triggered_notifs = [], Hm.person_profiles ? this._initialPersonProfilesConfig = Hm.person_profiles : Hm.process_person && (this._initialPersonProfilesConfig = Hm.process_person);
          const Lm = gh(Hm.defaults),
            Fm = Eh(Hm),
            hm = yD({}, Lm, Fm, {
              name: Um,
              token: Bm
            });
          KU(Lm.rageclick) && KU(Fm.rageclick) && (hm.rageclick = yD({}, Lm.rageclick, Fm.rageclick)), KU(Lm.session_recording) && KU(Fm.session_recording) && (hm.session_recording = yD({}, Lm.session_recording, Fm.session_recording)), this.set_config(hm), this.config.on_xhr_error && eD.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Hm.disable_compression ? void 0 : NL.GZipJS;
          const bm = this._is_persistence_disabled(),
            am = !this._inCookielessMode();
          if (this.persistence = new IL(this.config, bm, !0, am), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new IL(Mx(Mx({}, this.config), {}, {
              persistence: "sessionStorage"
            }), bm, !1, am), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !bm && vB._is_supported()) {
            const mm = vB._parse(this._sessionRegisteredPropertiesStorageKey);
            pU(mm) && mm.forEach((mm => {
              cU(mm) && this._sessionRegisteredPropKeys.add(mm)
            }))
          } else vB._remove(this._sessionRegisteredPropertiesStorageKey);
          const km = Mx({}, this.persistence.props),
            Rm = Mx({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new rF(((mm, Hm) => this._send_retriable_request(mm, Hm)), this.config.request_queue_config), this._retryQueue = new yF(this), this.__request_queue = [];
          const lm = this._inCookielessMode();
          lm || (this.sessionManager = new wF(this), this.sessionPropsManager = new WF(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((mm, Hm, Um) => {
            ((null == Um ? void 0 : Um.activityTimeout) || (null == Um ? void 0 : Um.sessionPastMaximumLength) || (null == Um ? void 0 : Um.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (eD.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(lm)
          }), 0)) : (eD.info("Initializing extensions synchronously"), this._initExtensions(lm)), Am.DEBUG = Am.DEBUG || this.config.debug, Am.DEBUG && eD.info("Starting in debug mode", {
            this: this,
            config: Hm,
            thisC: Mx({}, this.config),
            p: km,
            s: Rm
          }), this.config.identity_distinct_id && !(null === (dm = Hm.bootstrap) || void 0 === dm ? void 0 : dm.distinctID) && (Hm.bootstrap = Mx(Mx({}, Hm.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Im = null === (xm = Hm.bootstrap) || void 0 === xm ? void 0 : xm.distinctID;
          if (this._hasStableInitialDistinctId = !!Im && !vU(Im), null === (Dm = Hm.bootstrap) || void 0 === Dm ? void 0 : Dm.distinctID) {
            const mm = Hm.bootstrap.distinctID,
              Um = this.get_distinct_id(),
              dm = this.persistence.get_property(sH);
            if (Hm.bootstrap.isIdentifiedID && null != Um && Um !== mm && "anonymous" === dm) this.identify(mm);
            else if (Hm.bootstrap.isIdentifiedID && null != Um && Um !== mm && "identified" === dm) eD.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Um = this.config.get_device_id(AB()),
                dm = Hm.bootstrap.isIdentifiedID ? Um : mm;
              this.persistence.set_property(sH, Hm.bootstrap.isIdentifiedID ? yH : gH), this.register({
                distinct_id: mm,
                $device_id: dm
              })
            }
          }
          if (lm) this.register_once({
            distinct_id: vH,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const mm = this.config.get_device_id(AB());
            this.register_once({
              distinct_id: mm,
              $device_id: mm
            }, ""), this.persistence.set_property(sH, gH)
          }
          return wD(wH, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), wD(wH, "pageshow", (() => {
            var mm;
            this._isPageUnloading = !1, this._isShutdown || null === (mm = this._retryQueue) || void 0 === mm || mm.resume()
          })), Hm.segment ? cP(this, (() => this._loaded())) : this._loaded(), MU(this.config._onCapture) && this.config._onCapture !== Xh && (eD.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (mm => this.config._onCapture(mm.event, mm)))), this.config.ip && eD.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return iF.apply(this, arguments)
          }().then((mm => {
            mm && this.register({
              [cm]: mm
            })
          })).catch(Xh), this
        }
        _isSharedExtension(mm) {
          const Hm = mm;
          return cU(Hm.name) && MU(Hm.setup)
        }
        _enrollExtension(mm, Hm) {
          var Um = this;
          this._isSharedExtension(mm) ? Hm.push(EU((function*() {
            try {
              yield mm.setup(Um._getBrowserClientAdapter())
            } catch (Um) {
              eD.error(`Failed to set up extension "${mm.name}"`, Um);
              try {
                var Hm;
                yield null === (Hm = mm.dispose) || void 0 === Hm ? void 0 : Hm.call(mm)
              } catch (Hm) {
                eD.error(`Failed to dispose extension "${mm.name}"`, Hm)
              }
            }
          }))) : this._extensions.push(mm)
        }
        _enrollFeatureFlags() {
          var Hm, Um, dm, xm = this;
          const Am = null !== (Hm = null === (Um = this.config.__extensionClasses) || void 0 === Um ? void 0 : Um.featureFlags) && void 0 !== Hm ? Hm : null === (dm = mm.__defaultExtensionClasses) || void 0 === dm ? void 0 : dm.featureFlags;
          var Dm, Bm, Pm;
          if (Am)
            if (this.featureFlags && this.featureFlags instanceof Am || (null === (Dm = this._featureFlagsReloadingUnsubscribe) || void 0 === Dm || Dm.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Am(this)), MU(this.featureFlags.onReloading) && MU(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const mm = this.featureFlags;
                EU((function*() {
                  try {
                    yield mm.setup(xm._getBrowserClientAdapter())
                  } catch (Hm) {
                    eD.error("Failed to set up feature flags", Hm);
                    const dm = xm._featureFlagsReloadingUnsubscribe;
                    xm._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == dm || dm()
                    } catch (mm) {
                      eD.error("Failed to unsubscribe feature flag reloading", mm)
                    }
                    try {
                      yield mm.dispose()
                    } catch (mm) {
                      eD.error("Failed to dispose feature flags", mm)
                    }
                  }
                }))()
              }
            } else null === (Bm = (Pm = this.featureFlags).initialize) || void 0 === Bm || Bm.call(Pm)
        }
        _initExtensions(Hm) {
          const Um = performance.now(),
            dm = Mx(Mx({}, mm.__defaultExtensionClasses), this.config.__extensionClasses),
            xm = [];
          var Am, Dm, Bm, Pm, Lm, Fm, hm, bm;
          dm.exceptions && this._extensions.push(this.exceptions = null !== (Am = this.exceptions) && void 0 !== Am ? Am : new dm.exceptions(this)), dm.historyAutocapture && this._extensions.push(this.historyAutocapture = new dm.historyAutocapture(this)), dm.tracingHeaders && this._extensions.push(this.tracingHeaders = new dm.tracingHeaders(this)), dm.siteApps && this._extensions.push(this.siteApps = new dm.siteApps(this)), dm.sessionRecording && !Hm && this._extensions.push(this.sessionRecording = new dm.sessionRecording(this)), this.config.disable_scroll_properties || xm.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), dm.autocapture && this._enrollExtension(this.autocapture = new dm.autocapture(this), xm), dm.surveys && this._enrollExtension(this.surveys = null !== (Dm = this.surveys) && void 0 !== Dm ? Dm : new dm.surveys(this), xm), dm.logs && this._enrollExtension(this.logs = null !== (Bm = this.logs) && void 0 !== Bm ? Bm : new dm.logs(this), xm), dm.metrics && this._extensions.push(this.metrics = null !== (Pm = this.metrics) && void 0 !== Pm ? Pm : new dm.metrics(this)), dm.conversations && this._extensions.push(this.conversations = null !== (Lm = this.conversations) && void 0 !== Lm ? Lm : new dm.conversations(this)), dm.productTours && this._extensions.push(this.productTours = new dm.productTours(this)), dm.heatmaps && this._extensions.push(this.heatmaps = new dm.heatmaps(this)), dm.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new dm.webVitalsAutocapture(this)), dm.exceptionObserver && this._extensions.push(this.exceptionObserver = new dm.exceptionObserver(this)), dm.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new dm.deadClicksAutocapture(this, KP)), dm.toolbar && this._extensions.push(this.toolbar = null !== (Fm = this.toolbar) && void 0 !== Fm ? Fm : new dm.toolbar(this)), dm.experiments && this._extensions.push(this.experiments = null !== (hm = this.experiments) && void 0 !== hm ? hm : new dm.experiments(this)), dm.webMCP && this._extensions.push(this.webMCP = null !== (bm = this.webMCP) && void 0 !== bm ? bm : new dm.webMCP(this)), this._extensions.forEach((mm => {
            mm.initialize && xm.push((() => {
              var Hm;
              null === (Hm = mm.initialize) || void 0 === Hm || Hm.call(mm)
            }))
          })), xm.push((() => {
            if (this._pendingRemoteConfig) {
              const mm = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Hm => {
                var Um;
                return null === (Um = Hm.onRemoteConfig) || void 0 === Um ? void 0 : Um.call(Hm, mm)
              }))
            }
          })), this._processInitTaskQueue(xm, Um)
        }
        _processInitTaskQueue(mm, Hm) {
          for (; mm.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Hm >= 30 && mm.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(mm, Hm)
            }), 0));
            const Um = mm.shift();
            if (Um) try {
              Um()
            } catch (mm) {
              eD.error("Error initializing extension:", mm)
            }
          }
          const Um = Math.round(performance.now() - Hm);
          this.register_for_session({
            [tH]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [jH]: Um
          }), this.config.__preview_deferred_init_extensions && eD.info(`PostHog extensions initialized (${Um}ms)`)
        }
        _onRemoteConfig(mm) {
          if (!mU || !mU.body) return eD.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(mm)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = mm), this._lastRemoteConfig = mm, this.compression = void 0, mm.ok) {
            var Hm;
            const Um = mm.config;
            Um.supportedCompression && !this.config.disable_compression && (this.compression = aU(Um.supportedCompression, NL.GZipJS) ? NL.GZipJS : aU(Um.supportedCompression, NL.Base64) ? NL.Base64 : void 0), (null === (Hm = Um.analytics) || void 0 === Hm ? void 0 : Hm.endpoint) && (this.analyticsDefaultEndpoint = Um.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : EH
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", mm), this._extensions.forEach((Hm => {
            var Um;
            return null === (Um = Hm.onRemoteConfig) || void 0 === Um ? void 0 : Um.call(Hm, mm)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (mm) {
            eD.critical("`loaded` function failed", mm)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == HU ? void 0 : HU.hostname)) {
            const mm = HU.hostname,
              Hm = this.config.internal_or_test_user_hostname;
            ("string" == typeof Hm ? mm === Hm : Hm.test(mm)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new SL(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var mm;
          this.is_capturing() && this.config.request_batching && (null === (mm = this._requestQueue) || void 0 === mm || mm.enable())
        }
        _dom_loaded() {
          this.is_capturing() && rD(this.__request_queue, (mm => this._send_retriable_request(mm))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var mm, Hm, Um, dm, xm, Am;
          this._isPageUnloading = !0, null === (mm = this.surveys) || void 0 === mm || null === (Hm = mm.handlePageUnload) || void 0 === Hm || Hm.call(mm), null === (Um = this.metrics) || void 0 === Um || Um.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(OH), null === (dm = this.logs) || void 0 === dm || dm.flushLogs("sendBeacon"), null === (xm = this._requestQueue) || void 0 === xm || xm.unload(), null === (Am = this._retryQueue) || void 0 === Am || Am.unload()) : this._shouldCapturePageleave() && this.capture(OH, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(mm) {
          SF(this, mm)
        }
        _send_retriable_request(mm, Hm) {
          this._retryQueue ? this._retryQueue.retriableRequest(mm, Hm) : this._send_request(Hm ? Mx(Mx({}, mm), {}, {
            transport: Hm
          }) : mm)
        }
        _execute_array(mm) {
          vh++;
          try {
            let Hm;
            const Um = [],
              dm = [],
              xm = [];
            rD(mm, (mm => {
              if (mm)
                if (Hm = mm[0], pU(Hm)) xm.push(mm);
                else if (MU(mm)) try {
                mm.call(this)
              } catch (Hm) {
                eD.error("Error executing queued PostHog call", mm, Hm)
              } else pU(mm) && "alias" === Hm ? Um.push(mm) : pU(mm) && -1 !== Hm.indexOf("capture") && MU(this[Hm]) ? xm.push(mm) : dm.push(mm)
            }));
            const Am = function(mm, Hm) {
              rD(mm, (function(mm) {
                try {
                  if (pU(mm[0])) {
                    let Um = Hm;
                    gD(mm, (function(mm) {
                      Um = Um[mm[0]].apply(Um, mm.slice(1))
                    }))
                  } else Hm[mm[0]].apply(Hm, mm.slice(1))
                } catch (Hm) {
                  eD.error("Error executing queued PostHog call", mm, Hm)
                }
              }))
            };
            Am(Um, this), Am(dm, this), Am(xm, this)
          } finally {
            vh--
          }
        }
        push(Hm) {
          if (vh > 0 && pU(Hm) && cU(Hm[0])) {
            const Um = mm.prototype[Hm[0]];
            MU(Um) && Um.apply(this, Hm.slice(1))
          } else this._execute_array([Hm])
        }
        get _facebookClickIdChannel() {
          return {
            property: jm,
            persistenceKey: Zm,
            cookieName: "_fbc",
            pattern: uh,
            register: (mm, Hm) => {
              var Um;
              return null === (Um = this.persistence) || void 0 === Um ? void 0 : Um.register({
                [Zm]: {
                  value: mm,
                  delivered: Hm
                }
              })
            },
            unregister: () => {
              var mm;
              return null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.unregister(Zm)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Cm,
            persistenceKey: nm,
            cookieName: "_fbp",
            pattern: Th,
            register: (mm, Hm) => {
              var Um;
              return null === (Um = this.persistence) || void 0 === Um ? void 0 : Um.register({
                [nm]: {
                  value: mm,
                  delivered: Hm
                }
              })
            },
            unregister: () => {
              var mm;
              return null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.unregister(nm)
            }
          }
        }
        _getPersistedMetaIdentifier(mm) {
          var Hm;
          const Um = null === (Hm = this.persistence) || void 0 === Hm ? void 0 : Hm.get_property(mm.persistenceKey);
          return cU(Um) && mm.pattern.test(Um) ? {
            value: Um,
            delivered: !1
          } : KU(Um) && cU(Um.value) && mm.pattern.test(Um.value) ? {
            value: Um.value,
            delivered: !0 === Um.delivered
          } : void 0
        }
        _storeMetaIdentifier(mm, Hm, Um) {
          return Hm === (null == Um ? void 0 : Um.value) ? {
            value: Hm,
            pending: !Um.delivered
          } : (mm.register(Hm, !1), {
            value: Hm,
            pending: !0
          })
        }
        _readMetaCookie(mm) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Hm = iD(mm.cookieName);
          return cU(Hm) && mm.pattern.test(Hm) ? Hm : void 0
        }
        _updateFacebookClickId(mm, Hm, Um, dm) {
          if (!this.persistence) return;
          const xm = this._facebookClickIdChannel;
          this.persistence.refreshKey(xm.persistenceKey);
          const Am = this._getPersistedMetaIdentifier(xm);
          if (dm) return void xm.unregister();
          if (Um) return cU(Hm) && uh.test(Hm) ? this._storeMetaIdentifier(xm, Hm, Am) : void xm.unregister();
          const Dm = cU(mm) && Jh.test(mm) ? mm : void 0,
            Bm = this._readMetaCookie(xm);
          return Bm && ((mm, Hm, Um) => {
            const dm = mm.split(".");
            if (Hm) return dm[3] === Hm;
            if (!Um) return !0;
            const xm = Um.value.split(".");
            return dm[3] === xm[3] || Number(dm[2]) > Number(xm[2])
          })(Bm, Dm, Am) ? this._storeMetaIdentifier(xm, Bm, Am) : Dm ? (null == Am ? void 0 : Am.value.split(".")[3]) === Dm ? {
            value: Am.value,
            pending: !Am.delivered
          } : this._storeMetaIdentifier(xm, `fb.1.${Date.now()}.${Dm}`, Am) : Am ? {
            value: Am.value,
            pending: !Am.delivered
          } : void 0
        }
        _updateFacebookBrowserId(mm, Hm, Um) {
          if (!this.persistence) return;
          const dm = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(dm.persistenceKey);
          const xm = this._getPersistedMetaIdentifier(dm);
          if (Um) return void dm.unregister();
          if (Hm) return cU(mm) && Th.test(mm) ? this._storeMetaIdentifier(dm, mm, xm) : void dm.unregister();
          const Am = this._readMetaCookie(dm);
          return Am ? this._storeMetaIdentifier(dm, Am, xm) : xm ? {
            value: xm.value,
            pending: !xm.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(mm, Hm) {
          if (!this.persistence) return;
          this.persistence.refreshKey(mm.persistenceKey);
          const Um = this._getPersistedMetaIdentifier(mm);
          (null == Um ? void 0 : Um.value) !== Hm || Um.delivered || mm.register(Hm, !0)
        }
        capture(mm, Hm, Um) {
          var dm, xm;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void eD.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (qU(mm) || !cU(mm)) return void eD.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === mm && this._inCookielessMode()) return;
          const Am = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Am && !this.config.__preview_capture_bot_pageviews) return;
          const Dm = (null == Um ? void 0 : Um.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Dm ? void 0 : Dm.isRateLimited) return void eD.critical("This capture call is ignored due to client rate limiting.");
          let Bm;
          (null == Hm ? void 0 : Hm.$current_url) && !cU(null == Hm ? void 0 : Hm.$current_url) && (eD.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Hm || delete Hm.$current_url), "$exception" !== mm || (null == Um ? void 0 : Um._originatedFromCaptureException) || eD.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Bm = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Pm = new Date,
            Lm = (null == Um ? void 0 : Um.timestamp) || Pm,
            Fm = hx(null == Um ? void 0 : Um.uuid, AB);
          let hm = {
            uuid: Fm,
            event: mm,
            properties: this.calculateEventProperties(mm, Hm || {}, Lm, Fm)
          };
          "$pageview" === mm && this.config.__preview_capture_bot_pageviews && Am && (hm.event = "$bot_pageview", hm.properties.$browser_type = "bot"), Dm && (hm.properties.$lib_rate_limit_remaining_tokens = Dm.remainingTokens);
          const bm = "$feature_flag_called" === mm && !1 === hm.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Um ? void 0 : Um.$set) && !bm && (hm.$set = null == Um ? void 0 : Um.$set);
          const am = KU(null == Hm ? void 0 : Hm.$set) ? Hm.$set : void 0,
            km = pU(null == Hm ? void 0 : Hm.$unset) ? Hm.$unset : [],
            Rm = (null == Um ? void 0 : Um.$unset) || [],
            lm = mm => {
              var Hm;
              const dm = !!(null == Um ? void 0 : Um.$set) && mm in Um.$set;
              return {
                hasProvided: dm || !!am && mm in am,
                provided: dm ? null == Um || null === (Hm = Um.$set) || void 0 === Hm ? void 0 : Hm[mm] : null == am ? void 0 : am[mm],
                unset: -1 !== km.indexOf(mm) || -1 !== Rm.indexOf(mm)
              }
            },
            Im = lm(jm),
            Nm = lm(Cm),
            sm = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Im.hasProvided,
              update: this._updateFacebookClickId(null == Bm ? void 0 : Bm.fbclid, Im.provided, Im.hasProvided, Im.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Nm.hasProvided,
              update: this._updateFacebookBrowserId(Nm.provided, Nm.hasProvided, Nm.unset)
            }];
          for (const {
              channel: jm,
              hasProvided: Cm,
              update: nm
            }
            of sm) nm && !0 === hm.properties.$process_person_profile && nm.pending && !Cm && !bm && (hm.$set = Mx({
            [jm.property]: nm.value
          }, hm.$set));
          const pm = null == Um ? void 0 : Um.$unset;
          pm && (hm.$unset = pm);
          const Mm = bm ? void 0 : this._calculate_set_once_properties(null == Um ? void 0 : Um.$set_once, mm !== GH, mm === fH);
          if (Mm && (hm.$set_once = Mm), (null == Um ? void 0 : Um._noTruncate) || (Km = this.config.properties_string_max_length, hm = function(mm, Hm) {
              const Um = new Set;
              return function mm(dm, xm) {
                if (dm !== Object(dm)) return Hm ? Hm(dm) : dm;
                if (Um.has(dm)) return;
                let Am;
                if (Um.add(dm), pU(dm)) Am = [], rD(dm, (Hm => {
                  Am.push(mm(Hm))
                }));
                else {
                  const Hm = {};
                  gD(uU(dm) ? OD(dm) : dm, ((dm, xm) => {
                    Um.has(dm) || (Hm[xm] = mm(dm, xm))
                  })), Am = Hm
                }
                return Am
              }(mm)
            }(hm, (mm => cU(mm) ? mm.slice(0, Km) : mm))), hm.timestamp = Lm, qU(null == Um ? void 0 : Um.timestamp) || (hm.properties.$event_time_override_provided = !0, hm.properties.$event_time_override_system_time = Pm), bm && (hm.properties = function(mm) {
              let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Um = {},
                dm = Hm => {
                  void 0 !== mm[Hm] && (Um[Hm] = mm[Hm])
                };
              return NA.forEach(dm), Hm.forEach(dm), Um
            }(hm.properties, eh)), mm === cL || mm === vL) {
            const Um = null == Hm ? void 0 : Hm[XL],
              dm = null == Hm ? void 0 : Hm[tL];
            ah({
              id: Um,
              current_iteration: dm
            }), hm.$set = Mx(Mx({}, hm.$set), {}, {
              [mh({
                id: Um,
                current_iteration: dm
              }, mm === vL ? "responded" : "dismissed")]: !0
            })
          } else mm === qL && (hm.$set = Mx(Mx({}, hm.$set), {}, {
            [jL]: (new Date).toISOString()
          }));
          var Km;
          if (mm === oL) {
            const mm = null == Hm ? void 0 : Hm[JL];
            mm && (hm.$set = Mx(Mx({}, hm.$set), {}, {
              [`${zL}/${mm}`]: (new Date).toISOString()
            }))
          }
          const Qm = Mx(Mx({}, hm.properties.$set), hm.$set);
          if (QU(Qm) || this.setPersonPropertiesForFlags(Qm), !tU(this.config.before_send)) {
            const mm = this._runBeforeSend(hm);
            if (!mm) return;
            hm = mm, hm.uuid = hx(hm.uuid, AB)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && zh(mm) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const qm = sm.filter((mm => {
            let {
              channel: Hm,
              update: Um
            } = mm;
            var dm, xm, Am;
            const Dm = null !== (dm = null === (xm = hm.$set) || void 0 === xm ? void 0 : xm[Hm.property]) && void 0 !== dm ? dm : KU(null === (Am = hm.properties) || void 0 === Am ? void 0 : Am.$set) ? hm.properties.$set[Hm.property] : void 0;
            return (null == Um ? void 0 : Um.pending) && Dm === Um.value
          }));
          this._internalEventEmitter.emit("eventCaptured", hm);
          const cm = null !== (dm = null == Um ? void 0 : Um._url) && void 0 !== dm ? dm : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Xm = "recordings" === (null == Um ? void 0 : Um._batchKey) || /\/s\/(?:\?|$)/.test(cm),
            tm = Mx(Mx(Mx({
              method: "POST",
              url: cm,
              data: hm,
              compression: "best-available",
              preferSyncCompression: null == Um ? void 0 : Um.send_instantly,
              timestampMode: Xm ? "body" : "capture-body",
              batchKey: null == Um ? void 0 : Um._batchKey
            }, Xm && (null === (xm = hm.properties) || void 0 === xm ? void 0 : xm.$session_id) ? {
              batchGroup: hm.properties.$session_id + (hm.properties.$window_id ? `-${hm.properties.$window_id}` : "")
            } : {}), (null == Um ? void 0 : Um.transport) ? {
              transport: Um.transport
            } : {}), qm.length ? {
              fireCallbackOnDrop: !0,
              callback: mm => {
                if (mm.statusCode >= 200 && 300 > mm.statusCode)
                  for (const {
                      channel: Hm,
                      update: Um
                    }
                    of qm) this._markMetaIdentifierDelivered(Hm, Um.value)
              }
            } : {});
          if (!this.config.request_batching || Um && !(null == Um ? void 0 : Um._batchKey) || (null == Um ? void 0 : Um.send_instantly)) {
            var Zm;
            let mm;
            !tm.transport && !tm.callback && QU(null !== (Zm = this.config.request_headers) && void 0 !== Zm ? Zm : {}) && this._isPageUnloading && (mm = "sendBeacon"), this._send_retriable_request(tm, mm)
          } else this._requestQueue.enqueue(tm);
          return hm
        }
        _addCaptureHook(mm) {
          return this.on("eventCaptured", (Hm => mm(Hm.event, Hm)))
        }
        getExtension(mm) {
          var Hm;
          return null === (Hm = this._browserClientAdapter) || void 0 === Hm ? void 0 : Hm.getExtension(mm)
        }
        _getBrowserClientAdapter() {
          var mm;
          return null !== (mm = this._browserClientAdapter) && void 0 !== mm ? mm : this._browserClientAdapter = new qh(this)
        }
        _registerExtensionEventProperties(mm) {
          this._extensionEventPropertyProducers.push(mm);
          let Hm = !0;
          return () => {
            if (!Hm) return;
            Hm = !1;
            const Um = this._extensionEventPropertyProducers.indexOf(mm); - 1 !== Um && this._extensionEventPropertyProducers.splice(Um, 1)
          }
        }
        _processCookieIdentityChange() {
          let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Hm, Um, dm;
          return !!(null === (Hm = this.persistence) || void 0 === Hm ? void 0 : Hm.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (dm = this.sessionPersistence) || void 0 === dm || dm.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Um = this.featureFlags) || void 0 === Um || Um.reset(), mm && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(mm, Hm, Um, dm, Am) {
          if (Um = Um || new Date, !this.persistence || !this.sessionPersistence) return Hm;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Dm = Am ? void 0 : this.persistence.remove_event_timer(mm);
          let Bm = Mx({}, Hm);
          if (Bm.token = this.config.token, Bm.$config_defaults = this.config.defaults, this._inCookielessMode() && (Bm[XH] = !0), "$snapshot" === mm) {
            const mm = Mx(Mx({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Bm.distinct_id = mm.distinct_id, (!cU(Bm.distinct_id) && !jU(Bm.distinct_id) || vU(Bm.distinct_id)) && eD.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Bm
          }
          const Pm = function(mm, Hm, Um) {
            let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Am, Dm, Bm, Pm;
            if (!DU) return {};
            const Lm = mm ? [...EP, ...Hm || []] : [],
              [Fm, hm] = Yd(DU),
              [bm, am] = function(mm) {
                for (let Hm = 0; dx.length > Hm; Hm++) {
                  const [Um, dm, xm] = dx[Hm], Am = mm.match(Um);
                  if (Am) {
                    const Hm = xm && mm.match(xm) || Am;
                    return [dm, (null == Hm ? void 0 : Hm[1]) || ""]
                  }
                }
                return ["", ""]
              }(DU),
              km = function() {
                const mm = "u" > typeof navigator ? navigator : void 0;
                return (null == mm ? void 0 : mm.brave) ? {
                  brave: !0
                } : {}
              }(),
              Rm = {};
            qU(Um) || (Rm.detectGoogleSearchApp = Um);
            const lm = {},
              Im = null === (Am = navigator) || void 0 === Am || null === (Am = Am.userAgentData) || void 0 === Am ? void 0 : Am.platform,
              Nm = null === (Dm = navigator) || void 0 === Dm ? void 0 : Dm.maxTouchPoints,
              sm = null == wH || null === (Bm = wH.screen) || void 0 === Bm ? void 0 : Bm.width,
              pm = null == wH || null === (Pm = wH.screen) || void 0 === Pm ? void 0 : Pm.height,
              Mm = null == wH ? void 0 : wH.devicePixelRatio;
            qU(Im) || (lm.userAgentDataPlatform = Im), qU(Nm) || (lm.maxTouchPoints = Nm), qU(sm) || (lm.screenWidth = sm), qU(pm) || (lm.screenHeight = pm), qU(Mm) || (lm.devicePixelRatio = Mm);
            const Km = yD(WD({
              $os: Fm,
              $os_version: hm,
              $browser: Od(DU, navigator.vendor, km, Rm),
              $webview_app: bm,
              $webview_app_version: am,
              $device: mx(DU),
              $device_type: Hx(DU, lm),
              $timezone: zP(),
              $timezone_offset: xL()
            }), {
              $current_url: gP(dm ? ax(null == HU ? void 0 : HU.href) : null == HU ? void 0 : HU.href, Lm, WP),
              $host: null == HU ? void 0 : HU.host,
              $pathname: null == HU ? void 0 : HU.pathname,
              $raw_user_agent: DU.length > 1e3 ? DU.substring(0, 997) + "..." : DU,
              $browser_version: Gd(DU, navigator.vendor, km, Rm),
              $browser_language: YP(),
              $browser_language_prefix: iP(),
              $screen_height: null == wH ? void 0 : wH.screen.height,
              $screen_width: null == wH ? void 0 : wH.screen.width,
              $viewport_height: null == wH ? void 0 : wH.innerHeight,
              $viewport_width: null == wH ? void 0 : wH.innerWidth,
              $lib: xm.LIB_NAME,
              $lib_version: xm.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return xm.SDK_DIST_CHANNEL && (Km.$sdk_dist_channel = xm.SDK_DIST_CHANNEL), Km
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: mm,
              windowId: Hm
            } = this.sessionManager.checkAndGetSessionAndWindowId(Am, Um.getTime(), !0);
            Bm.$session_id = mm, Bm.$window_id = Hm
          }
          this.sessionPropsManager && yD(Bm, this.sessionPropsManager.getSessionProps());
          try {
            var Lm;
            if (this.sessionRecording) {
              const Hm = this.sessionRecording.sdkDebugProperties,
                Um = !this._replayDebugPropertiesPaused && zh(mm);
              for (const mm in Hm)(Um || aU(nh, mm)) && (Bm[mm] = Hm[mm])
            }
            Bm.$sdk_debug_retry_queue_size = null === (Lm = this._retryQueue) || void 0 === Lm ? void 0 : Lm.length
          } catch (mm) {
            Bm.$sdk_debug_error_capturing_properties = String(mm)
          }
          let Fm;
          if (this.requestRouter.region === Bh && (Bm.$lib_custom_api_host = this.config.api_host), Fm = "$pageview" !== mm || Am ? "$pageleave" !== mm || Am ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Um) : this.pageViewManager.doPageView(Um, dm), Bm = yD(Bm, Fm), "$pageview" === mm && mU && (Bm.title = mU.title), !qU(Dm)) {
            const mm = Um.getTime() - Dm;
            Bm.$duration = parseFloat((mm / 1e3).toFixed(3))
          }
          DU && this.config.opt_out_useragent_filter && (Bm.$browser_type = this._is_bot() ? "bot" : "browser");
          const hm = this.persistence.properties(),
            bm = this.sessionPersistence.properties(),
            am = Bm.$groups,
            km = hm.$groups;
          KU(am) && !QU(am) && (Bm.$groups = Mx(Mx({}, KU(km) ? km : {}), am)), gD(["$referrer", "$referring_domain"], (mm => {
            mm in hm && delete bm[mm]
          }));
          const Rm = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const xm of this._extensionEventPropertyProducers.slice()) try {
              yD(Rm, xm())
            } catch (mm) {
              eD.error("Failed to produce browser extension event properties", mm)
            }
          Bm = yD({}, Pm, hm, bm, Mx(Mx({}, Rm), Bm)), Bm.$is_identified = this._isIdentified(), pU(this.config.property_denylist) ? gD(this.config.property_denylist, (function(mm) {
            delete Bm[mm]
          })) : eD.error(Ch + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const lm = this.config.sanitize_properties;
          lm && (eD.error(Zh), Bm = lm(Bm, mm));
          const Im = this._hasPersonProcessing();
          return Bm.$process_person_profile = Im, Im && !Am && this._requirePersonProcessing("_calculate_event_properties"), Bm
        }
        _calculate_set_once_properties(mm) {
          let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var dm;
          if (!this.persistence || !this._hasPersonProcessing()) return mm;
          if (this._personProcessingSetOncePropertiesSent && !Um) return mm;
          const xm = this.persistence.get_initial_props(),
            Am = null === (dm = this.sessionPropsManager) || void 0 === dm ? void 0 : dm.getSetOnceProps();
          let Dm = yD({}, xm, Am || {}, mm || {});
          const Bm = this.config.sanitize_properties;
          return Bm && (eD.error(Zh), Dm = Bm(Dm, "$set_once")), Hm && (this._personProcessingSetOncePropertiesSent = !0), QU(Dm) ? void 0 : Dm
        }
        register(mm, Hm) {
          var Um;
          null === (Um = this.persistence) || void 0 === Um || Um.register(mm, Hm)
        }
        register_once(mm, Hm, Um) {
          var dm;
          null === (dm = this.persistence) || void 0 === dm || dm.register_once(mm, Hm, Um)
        }
        register_for_session(mm) {
          var Hm, Um;
          null === (Hm = this.persistence) || void 0 === Hm || Hm.syncCookieProperties(), this._processCookieIdentityChange(), null === (Um = this.sessionPersistence) || void 0 === Um || Um.register(mm), Object.keys(mm).forEach((mm => this._sessionRegisteredPropKeys.add(mm))), this._persistSessionRegisteredPropKeys()
        }
        unregister(mm) {
          var Hm;
          null === (Hm = this.persistence) || void 0 === Hm || Hm.unregister(mm)
        }
        unregister_for_session(mm) {
          var Hm;
          null === (Hm = this.sessionPersistence) || void 0 === Hm || Hm.unregister(mm), this._sessionRegisteredPropKeys.delete(mm), this._persistSessionRegisteredPropKeys()
        }
        _register_single(mm, Hm) {
          this.register({
            [mm]: Hm
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((mm => {
            var Hm;
            null === (Hm = this.sessionPersistence) || void 0 === Hm || Hm.unregister(mm)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var mm;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (mm = this.sessionPersistence) || void 0 === mm ? void 0 : mm._disabled) || !vB._is_supported()) return void vB._remove(this._sessionRegisteredPropertiesStorageKey);
          const Hm = [];
          this._sessionRegisteredPropKeys.forEach((mm => Hm.push(mm))), Hm.length > 0 ? vB._set(this._sessionRegisteredPropertiesStorageKey, Hm) : vB._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(mm, Hm) {
          var Um;
          return null === (Um = this.featureFlags) || void 0 === Um ? void 0 : Um.getFeatureFlag(mm, Hm)
        }
        getFeatureFlagPayload(mm) {
          var Hm;
          return null === (Hm = this.featureFlags) || void 0 === Hm ? void 0 : Hm.getFeatureFlagPayload(mm)
        }
        getFeatureFlagResult(mm, Hm) {
          var Um;
          return null === (Um = this.featureFlags) || void 0 === Um ? void 0 : Um.getFeatureFlagResult(mm, Hm)
        }
        getAllFeatureFlags() {
          var mm, Hm;
          return null !== (mm = null === (Hm = this.featureFlags) || void 0 === Hm ? void 0 : Hm.getAllFeatureFlags()) && void 0 !== mm ? mm : []
        }
        isFeatureEnabled(mm, Hm) {
          var Um, dm;
          return null !== (Um = null === (dm = this.featureFlags) || void 0 === dm ? void 0 : dm.isFeatureEnabled(mm, Hm)) && void 0 !== Um ? Um : null == Hm ? void 0 : Hm.defaultValue
        }
        reloadFeatureFlags() {
          var mm;
          null === (mm = this.featureFlags) || void 0 === mm || mm.reloadFeatureFlags()
        }
        updateFlags(mm, Hm, Um) {
          var dm;
          null === (dm = this.featureFlags) || void 0 === dm || dm.updateFlags(mm, Hm, Um)
        }
        updateEarlyAccessFeatureEnrollment(mm, Hm, Um) {
          var dm;
          null === (dm = this.featureFlags) || void 0 === dm || dm.updateEarlyAccessFeatureEnrollment(mm, Hm, Um)
        }
        getEarlyAccessFeatures(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Um = arguments.length > 2 ? arguments[2] : void 0;
          var dm;
          return null === (dm = this.featureFlags) || void 0 === dm ? void 0 : dm.getEarlyAccessFeatures(mm, Hm, Um)
        }
        on(mm, Hm) {
          return this._internalEventEmitter.on(mm, Hm)
        }
        onFeatureFlags(mm) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(mm) : (mm([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(mm) {
          return this.surveys ? this.surveys.onSurveysLoaded(mm) : (mm([], {
            isLoaded: !1,
            error: jh
          }), () => {})
        }
        onSessionId(mm) {
          var Hm, Um;
          return null !== (Hm = null === (Um = this.sessionManager) || void 0 === Um ? void 0 : Um.onSessionId(mm)) && void 0 !== Hm ? Hm : () => {}
        }
        getSurveys(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(mm, Hm) : mm([], {
            isLoaded: !1,
            error: jh
          })
        }
        getActiveMatchingSurveys(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(mm, Hm) : mm([], {
            isLoaded: !1,
            error: jh
          })
        }
        onActiveMatchingSurveysChanged(mm) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(mm) : (mm([], {
            isLoaded: !1,
            error: jh
          }), () => {})
        }
        renderSurvey(mm, Hm) {
          var Um;
          null === (Um = this.surveys) || void 0 === Um || Um.renderSurvey(mm, Hm)
        }
        displaySurvey(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rh;
          var Um;
          null === (Um = this.surveys) || void 0 === Um || Um.displaySurvey(mm, Hm)
        }
        cancelPendingSurvey(mm) {
          var Hm;
          null === (Hm = this.surveys) || void 0 === Hm || Hm.cancelPendingSurvey(mm)
        }
        canRenderSurvey(mm) {
          var Hm, Um;
          return null !== (Hm = null === (Um = this.surveys) || void 0 === Um ? void 0 : Um.canRenderSurvey(mm)) && void 0 !== Hm ? Hm : {
            visible: !1,
            disabledReason: jh
          }
        }
        canRenderSurveyAsync(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Um, dm;
          return null !== (Um = null === (dm = this.surveys) || void 0 === dm ? void 0 : dm.canRenderSurveyAsync(mm, Hm)) && void 0 !== Um ? Um : Promise.resolve({
            visible: !1,
            disabledReason: jh
          })
        }
        _validateIdentifyId(mm) {
          return !mm || vU(mm) ? (eD.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === mm ? (eD.critical(`The string "${mm}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(mm.toLowerCase()) && !["undefined", "null"].includes(mm.toLowerCase()) || (eD.critical(`The string "${mm}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(mm, Hm, Um) {
          if (!this.__loaded || !this.persistence) return eD.uninitializedWarning("posthog.identify");
          if (jU(mm) && (mm = mm.toString(), eD.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(mm)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const dm = this.get_distinct_id(),
            xm = this.persistence.syncCookieProperties() && this.get_distinct_id() !== dm,
            Am = this._processCookieIdentityChange(!1),
            Dm = this.persistence._beginCookieSyncSuppression();
          let Bm = !1;
          try {
            const dm = this.get_distinct_id();
            this.register({
              $user_id: mm
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: dm
            }, ""), mm !== dm && mm !== this.get_property("__alias") && (this.unregister(Xm), this.register({
              distinct_id: mm
            }));
            const Dm = (this.persistence.get_property("$user_state") || "anonymous") === gH,
              Lm = mm !== dm,
              Fm = !Lm && Dm;
            if (Lm && Dm) {
              var Pm;
              const xm = this.config.reuseAnonymousId ? {
                distinct_id: mm
              } : {
                distinct_id: mm,
                $anon_distinct_id: dm
              };
              this.persistence.set_property(sH, yH), this.setPersonPropertiesForFlags({
                $set: Hm || {},
                $set_once: Um || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", xm, {
                $set: Hm || {},
                $set_once: Um || {}
              }) && (this._cachedPersonProperties = Dh(mm, Hm, Um)), null === (Pm = this.featureFlags) || void 0 === Pm || Pm.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : dm)
            } else if (Fm) {
              this.persistence.set_property(sH, yH);
              const dm = Hm || {},
                xm = Um || {};
              this.setPersonPropertiesForFlags({
                $set: dm,
                $set_once: xm
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: dm,
                $set_once: xm
              }) && (this._cachedPersonProperties = Dh(mm, Hm, Um))
            } else(Hm || Um) && this.setPersonProperties(Hm, Um);
            Lm || xm || Am ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(lm)) : Fm && (Hm || Um) && this.reloadFeatureFlags(), Bm = !0
          } finally {
            Dm && this.persistence._endCookieSyncSuppression(Bm)
          }
        }
        setPersonProperties(mm, Hm) {
          if (!mm && !Hm) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Um = Dh(this.get_distinct_id(), mm, Hm);
          this._cachedPersonProperties !== Um ? (this.setPersonPropertiesForFlags({
            $set: mm || {},
            $set_once: Hm || {}
          }, !0), this.capture("$set", {
            $set: mm || {},
            $set_once: Hm || {}
          }) && (this._cachedPersonProperties = Um)) : eD.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(mm) {
          var Hm;
          const Um = (pU(mm) ? mm : [mm]).filter((mm => cU(mm) && mm.length > 0));
          0 !== Um.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Hm = this.featureFlags) || void 0 === Hm || Hm.unsetPersonPropertiesForFlags(Um, !0), this.capture("$set", {
            $unset: Um
          }), this._cachedPersonProperties = null)
        }
        group(mm, Hm, Um) {
          var dm;
          if (!mm || !Hm) return void eD.error("posthog.group requires a group type and group key");
          null === (dm = this.persistence) || void 0 === dm || dm.syncCookieProperties(), this._processCookieIdentityChange();
          const xm = this.getGroups(),
            Am = xm[mm] !== Hm;
          if (Am && this.resetGroupPropertiesForFlags(mm), this.register({
              $groups: Mx(Mx({}, xm), {}, {
                [mm]: Hm
              })
            }), (Am || Um) && this._hasPersonProcessing()) {
            const dm = {
              $group_type: mm,
              $group_key: Hm
            };
            Um && (dm.$group_set = Um), this.capture(GH, dm)
          }
          Um && this.setGroupPropertiesForFlags({
            [mm]: Um
          }), Am && !Um && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(mm) {
          let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Um;
          null === (Um = this.featureFlags) || void 0 === Um || Um.setPersonPropertiesForFlags(mm, Hm)
        }
        resetPersonPropertiesForFlags() {
          let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Hm;
          null === (Hm = this.featureFlags) || void 0 === Hm || Hm.resetPersonPropertiesForFlags(mm)
        }
        setGroupPropertiesForFlags(mm) {
          let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Um;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Um = this.featureFlags) || void 0 === Um || Um.setGroupPropertiesForFlags(mm, Hm))
        }
        resetGroupPropertiesForFlags(mm) {
          var Hm;
          null === (Hm = this.featureFlags) || void 0 === Hm || Hm.resetGroupPropertiesForFlags(mm)
        }
        reset(mm) {
          const Hm = CU(mm) ? mm : null == mm ? void 0 : mm.resetDeviceID,
            Um = CU(mm) || null == mm ? void 0 : mm.bootstrap;
          this._reset(Hm, !1, Um)
        }
        _reset(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Um = arguments.length > 2 ? arguments[2] : void 0;
          var dm, xm, Am, Dm, Bm, Pm;
          if (eD.info("reset"), !this.__loaded) return eD.uninitializedWarning("posthog.reset");
          const Lm = null == Um ? void 0 : Um.sessionID;
          this.config.bootstrap = Um || (null === (dm = this._originalUserConfig) || void 0 === dm ? void 0 : dm.bootstrap) || {}, null === (xm = this.featureFlags) || void 0 === xm || null === (Am = xm.updateConfig) || void 0 === Am || Am.call(xm, this.config, this._shouldDisableFlags());
          const Fm = this.get_property(qm),
            hm = this.get_property(cm),
            bm = this.get_property(Vm);
          null === (Dm = this.sessionRecording) || void 0 === Dm || Dm.flushBeforeIdentityReset();
          const am = this.is_capturing();
          Hm || this.consent.reset(), Hm || !am || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const km = null === (Bm = this.persistence) || void 0 === Bm || null === (Pm = Bm._beginCookieSyncSuppression) || void 0 === Pm ? void 0 : Pm.call(Bm),
            Rm = this._isConsentTransition;
          this._isConsentTransition = Rm || Hm;
          let lm = !1;
          try {
            var Im, Nm, sm, pm, Mm, Km, Qm, Xm, tm, jm, Zm, Cm, nm;
            if (null === (Im = this.persistence) || void 0 === Im || Im.clear(), null === (Nm = this.sessionPersistence) || void 0 === Nm || Nm.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), qU(bm) || null === (jm = this.persistence) || void 0 === jm || jm.register({
                $session_recording_remote_config: bm
              }), null === (sm = this.surveys) || void 0 === sm || sm.reset(), null === (pm = this.featureFlags) || void 0 === pm || pm.reset(), null === (Mm = this.conversations) || void 0 === Mm || Mm.reset(), null === (Km = this.logs) || void 0 === Km || Km.reset(), null === (Qm = this.metrics) || void 0 === Qm || Qm.reset(), null === (Xm = this.persistence) || void 0 === Xm || Xm.set_property("$user_state", "anonymous"), null === (tm = this.sessionManager) || void 0 === tm || tm.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: vH,
              $device_id: null
            }, "");
            else {
              const Hm = this.config.get_device_id(AB());
              this.register_once({
                distinct_id: Hm,
                $device_id: mm ? Hm : Fm
              }, ""), mm || qU(hm) || this.register({
                [cm]: hm
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Um && (Um.distinctID && !this._inCookielessMode() && (null === (nm = this.persistence) || void 0 === nm || nm.set_property("$user_state", Um.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Um.distinctID
              })), null === (Zm = this.featureFlags) || void 0 === Zm || Zm.initialize(), !tU(Lm) && !(null === (Cm = this.sessionManager) || void 0 === Cm ? void 0 : Cm.setBootstrapSessionId(Lm, !0)))) {
              const mm = Mx({}, Um);
              delete mm.sessionID, this.config.bootstrap = mm
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, lm = !0
          } finally {
            var om, zm;
            this._isConsentTransition = Rm, km && (null === (om = this.persistence) || void 0 === om || null === (zm = om._endCookieSyncSuppression) || void 0 === zm || zm.call(om, lm))
          }
          this.reloadFeatureFlags()
        }
        shutdown(mm) {
          var Hm = this;
          return EU((function*() {
            if (!Hm.__loaded) return void eD.uninitializedWarning("posthog.shutdown");
            Hm._isShutdown = !0, clearTimeout(Hm._extensionInitTimeout), Hm._extensionInitTimeout = void 0;
            const mm = Hm._featureFlagsReloadingUnsubscribe;
            Hm._featureFlagsReloadingUnsubscribe = void 0;
            for (const Um of [() => {
                var mm;
                return null === (mm = Hm.sessionRecording) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = Hm.logs) || void 0 === mm ? void 0 : mm.flushLogs("sendBeacon")
              }, () => {
                var mm;
                return null === (mm = Hm.metrics) || void 0 === mm ? void 0 : mm.flush("sendBeacon")
              }, () => {
                var mm;
                return null === (mm = Hm.metrics) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = Hm.logs) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = Hm.surveys) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = Hm.autocapture) || void 0 === mm ? void 0 : mm.dispose()
              }, () => null == mm ? void 0 : mm(), () => {
                var mm;
                return null === (mm = Hm._requestQueue) || void 0 === mm ? void 0 : mm.unload()
              }, () => {
                var mm;
                return null === (mm = Hm._retryQueue) || void 0 === mm ? void 0 : mm.unload()
              }, () => {
                var mm;
                return null === (mm = Hm.featureFlags) || void 0 === mm ? void 0 : mm.destroy()
              }, () => {
                var mm;
                return null === (mm = Hm.persistence) || void 0 === mm ? void 0 : mm.destroy()
              }, () => {
                var mm;
                return null === (mm = Hm.sessionPersistence) || void 0 === mm ? void 0 : mm.destroy()
              }]) try {
              const mm = Um();
              mm && MU(mm.then) && mm.then(void 0, (mm => {
                eD.error("Error during shutdown", mm)
              }))
            } catch (mm) {
              eD.error("Error during shutdown", mm)
            }
          }))()
        }
        setIdentity(mm, Hm) {
          var Um;
          delete this.config.identity_claims, this.config.identity_distinct_id = mm, this.config.identity_hash = Hm, this.alias(mm), null === (Um = this.conversations) || void 0 === Um || Um._onIdentityChanged()
        }
        clearIdentity() {
          var mm;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (mm = this.conversations) || void 0 === mm || mm._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var mm, Hm;
          return null !== (mm = null === (Hm = this.sessionManager) || void 0 === Hm ? void 0 : Hm.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== mm ? mm : ""
        }
        get_session_replay_url(mm) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Hm,
            sessionStartTimestamp: Um
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let dm = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Hm}`);
          if ((null == mm ? void 0 : mm.withTimestamp) && Um) {
            var xm;
            const Hm = null !== (xm = mm.timestampLookBack) && void 0 !== xm ? xm : 10;
            if (!Um) return dm;
            dm += `?t=${Math.max(Math.floor(((new Date).getTime()-Um)/1e3)-Hm,0)}`
          }
          return dm
        }
        alias(mm, Hm) {
          return mm === this.get_property("$people_distinct_id") ? (eD.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (qU(Hm) && (Hm = this.get_distinct_id()), mm !== Hm ? (this._register_single(Xm, mm), this.capture("$create_alias", {
            alias: mm,
            distinct_id: Hm
          })) : (eD.warn("alias matches current distinct_id - skipping api call."), this.identify(mm), -1)) : void 0
        }
        set_config(mm) {
          const Hm = Mx({}, this.config);
          if (KU(mm)) {
            var Um, dm, xm, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm;
            yD(this.config, Eh(mm));
            const Mm = this._is_persistence_disabled();
            if (this.persistence) {
              const mm = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Im, Nm;
              if (mm && this.sessionPersistence !== this.persistence && (null === (Im = this.sessionPersistence) || void 0 === Im || Im.remove(), null === (Nm = this.sessionPersistence) || void 0 === Nm || Nm.destroy()), this.persistence.update_config(this.config, Hm, Mm), mm) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new IL(Mx(Mx({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Mm, !1);
              else {
                var sm;
                null === (sm = this.sessionPersistence) || void 0 === sm || sm.update_config(Mx(Mx({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Mx(Mx({}, Hm), {}, {
                  persistence: "sessionStorage"
                }), Mm)
              }
            }
            const Km = this._checkLocalStorageForDebug(this.config.debug);
            var pm;
            CU(Km) && (this.config.debug = Km), CU(this.config.debug) && (this.config.debug ? (Am.DEBUG = !0, bB._is_supported() && bB._set("ph_debug", !0), eD.info("set_config", {
              config: mm,
              oldConfig: Hm,
              newConfig: Mx({}, this.config)
            })) : (Am.DEBUG = !1, bB._is_supported() && bB._remove("ph_debug"))), null === (Um = this.featureFlags) || void 0 === Um || null === (dm = Um.updateConfig) || void 0 === dm || dm.call(Um, this.config, this._shouldDisableFlags()), null === (xm = this.exceptionObserver) || void 0 === xm || xm.onConfigChange(), null === (Dm = this.exceptions) || void 0 === Dm || Dm.onConfigChange(), null === (Bm = this.metrics) || void 0 === Bm || Bm.onConfigChange(), null === (Pm = this.webMCP) || void 0 === Pm || Pm.startIfEnabled(), null === (Lm = this.sessionRecording) || void 0 === Lm || Lm.startIfEnabledOrStop(), null === (Fm = this.tracingHeaders) || void 0 === Fm || Fm.startIfEnabledOrStop(), null === (hm = this.autocapture) || void 0 === hm || hm.startIfEnabled(), null === (bm = this.heatmaps) || void 0 === bm || bm.startIfEnabled(), ("capture_pageview" in mm || "disable_capture_url_hashes" in mm) && (null === (pm = this.historyAutocapture) || void 0 === pm || pm.startIfEnabledOrStop()), null === (am = this.exceptionObserver) || void 0 === am || am.startIfEnabledOrStop(), null === (km = this.deadClicksAutocapture) || void 0 === km || km.startIfEnabledOrStop(), null === (Rm = this.surveys) || void 0 === Rm || Rm.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (lm = this.externalIntegrations) || void 0 === lm || lm.startIfEnabledOrStop(), !Hm.segment && this.config.segment && this.persistence && cP(this, Xh, !1)
          }
        }
        _overrideSDKInfo(mm, Hm) {
          Am.LIB_NAME = mm, Am.LIB_VERSION = Hm
        }
        startSessionRecording(mm) {
          const Hm = !0 === mm,
            Um = {
              sampling: Hm || !!(null == mm ? void 0 : mm.sampling),
              linked_flag: Hm || !!(null == mm ? void 0 : mm.linked_flag),
              url_trigger: Hm || !!(null == mm ? void 0 : mm.url_trigger),
              event_trigger: Hm || !!(null == mm ? void 0 : mm.event_trigger)
            };
          var dm, xm, Am, Dm, Bm;
          Object.values(Um).some(Boolean) && (null === (dm = this.sessionManager) || void 0 === dm || dm.checkAndGetSessionAndWindowId(), Um.sampling && (null === (xm = this.sessionRecording) || void 0 === xm || xm.overrideSampling()), Um.linked_flag && (null === (Am = this.sessionRecording) || void 0 === Am || Am.overrideLinkedFlag()), Um.url_trigger && (null === (Dm = this.sessionRecording) || void 0 === Dm || Dm.overrideTrigger("url")), Um.event_trigger && (null === (Bm = this.sessionRecording) || void 0 === Bm || Bm.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var mm;
          return !!(null === (mm = this.sessionRecording) || void 0 === mm ? void 0 : mm.started)
        }
        captureException(mm, Hm) {
          try {
            if (!this.exceptions) return;
            const Um = this.exceptions.buildProperties(mm, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Mx(Mx({}, Um), Hm))
          } catch (mm) {
            return
          }
        }
        addExceptionStep(mm, Hm) {
          var Um;
          null === (Um = this.exceptions) || void 0 === Um || Um.addExceptionStep(mm, Hm)
        }
        captureLog(mm) {
          var Hm;
          null === (Hm = this.logs) || void 0 === Hm || Hm.captureLog(mm)
        }
        get logger() {
          var Hm, Um;
          return null !== (Hm = null === (Um = this.logs) || void 0 === Um ? void 0 : Um.logger) && void 0 !== Hm ? Hm : mm._noopLogger
        }
        startExceptionAutocapture(mm) {
          this.set_config({
            capture_exceptions: null == mm || mm
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(mm) {
          var Hm, Um;
          return null !== (Hm = null === (Um = this.toolbar) || void 0 === Um ? void 0 : Um.loadToolbar(mm)) && void 0 !== Hm && Hm
        }
        get_property(mm) {
          var Hm;
          return null === (Hm = this.persistence) || void 0 === Hm ? void 0 : Hm.props[mm]
        }
        getSessionProperty(mm) {
          var Hm;
          return null === (Hm = this.sessionPersistence) || void 0 === Hm ? void 0 : Hm.props[mm]
        }
        toString() {
          var mm;
          let Hm = null !== (mm = this.config.name) && void 0 !== mm ? mm : Sh;
          return Hm !== Sh && (Hm = "posthog." + Hm), Hm
        }
        _isIdentified() {
          var mm, Hm;
          return "identified" === (null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.get_property("$user_state")) || "identified" === (null === (Hm = this.sessionPersistence) || void 0 === Hm ? void 0 : Hm.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var mm, Hm;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && QU(this.getGroups()) && !(null === (mm = this.persistence) || void 0 === mm || null === (mm = mm.props) || void 0 === mm ? void 0 : mm.__alias) && !(null === (Hm = this.persistence) || void 0 === Hm || null === (Hm = Hm.props) || void 0 === Hm ? void 0 : Hm.$epp))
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
        _requirePersonProcessing(mm) {
          return "never" === this.config.person_profiles ? (eD.error(mm + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(cH, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const mm = this.consent.isOptedOut();
          return this.config.disable_persistence || mm && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var mm, Hm;
          const Um = this._is_persistence_disabled();
          var dm, xm, Am;
          return this.is_capturing() || null === (dm = this.logs) || void 0 === dm || dm._onOptOut(), (null === (mm = this.persistence) || void 0 === mm ? void 0 : mm._disabled) !== Um && (null === (xm = this.persistence) || void 0 === xm || xm.set_disabled(Um)), (null === (Hm = this.sessionPersistence) || void 0 === Hm ? void 0 : Hm._disabled) !== Um && (null === (Am = this.sessionPersistence) || void 0 === Am || Am.set_disabled(Um)), this._persistSessionRegisteredPropKeys(), Um
        }
        opt_in_capturing(Hm) {
          var Um;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var dm, xm, Am, Dm, Bm, Pm;
              null === (dm = this.sessionRecording) || void 0 === dm || dm.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (xm = this.sessionManager) || void 0 === xm || xm.destroy(), null === (Am = this.pageViewManager) || void 0 === Am || Am.destroy(), this.sessionManager = new wF(this), this.pageViewManager = new jP(this), this.persistence && (this.sessionPropsManager = new WF(this, this.sessionManager, this.persistence));
              const Hm = null !== (Dm = null === (Bm = this.config.__extensionClasses) || void 0 === Bm ? void 0 : Bm.sessionRecording) && void 0 !== Dm ? Dm : null === (Pm = mm.__defaultExtensionClasses) || void 0 === Pm ? void 0 : Pm.sessionRecording;
              var Lm, Fm;
              Hm && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Hm(this)), this._lastRemoteConfig && (null === (Lm = this.sessionRecording) || void 0 === Lm || null === (Fm = Lm.onRemoteConfig) || void 0 === Fm || Fm.call(Lm, this._lastRemoteConfig)))
            }
            var hm, bm;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Um = this.sessionRecording) || void 0 === Um || Um.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (hm = this.surveys) || void 0 === hm || hm.loadIfEnabled()), (qU(null == Hm ? void 0 : Hm.captureEventName) || (null == Hm ? void 0 : Hm.captureEventName)) && this.capture(null !== (bm = null == Hm ? void 0 : Hm.captureEventName) && void 0 !== bm ? bm : "$opt_in", null == Hm ? void 0 : Hm.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else eD.warn(th)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : eD.warn(th)
        }
        _enterCookielessMode() {
          var mm, Hm;
          const Um = this.sessionRecording;
          null == Um || Um.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: vH,
            $device_id: null
          }), this._removeExtension(Um), this.sessionRecording = void 0, null === (mm = this.sessionManager) || void 0 === mm || mm.destroy(), null === (Hm = this.pageViewManager) || void 0 === Hm || Hm.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const mm = this.consent.consent;
          return 1 === mm ? "granted" : 0 === mm ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return iH ? YF(iH, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          mU && ("visible" === mU.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(WH, {
            title: mU.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (mU.removeEventListener(Mm, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), wD(mU, Mm, this._visibilityStateListener)))
        }
        debug(mm) {
          !1 === mm ? (null == wH || wH.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == wH || wH.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const mm = this._originalUserConfig || {};
          return "advanced_disable_flags" in mm ? !!mm.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (eD.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(mm, Hm, Um, dm, xm) {
            const Am = Hm in mm && !tU(mm[Hm]),
              Dm = Um in mm && !tU(mm[Um]);
            return Am ? mm[Hm] : !!Dm && (xm && xm.warn(`Config field '${Um}' is deprecated. Please use '${Hm}' instead. The old field will be removed in a future major version.`), mm[Um])
          }(mm, "advanced_disable_flags", "advanced_disable_decide", 0, eD)
        }
        _runBeforeSend(mm) {
          var Hm;
          if (tU(this.config.before_send)) return mm;
          const Um = Object.keys(null !== (Hm = mm.properties) && void 0 !== Hm ? Hm : {}).filter(oU),
            dm = pU(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let xm = mm;
          for (const Am of dm) try {
            if (xm = Am(xm), tU(xm)) {
              const Hm = `Event '${mm.event}' was rejected in beforeSend function`;
              return nU(mm.event) ? eD.warn(`${Hm}. This can cause unexpected behavior.`) : eD.info(Hm), null
            }
            xm.properties && !QU(xm.properties) || eD.warn(`Event '${mm.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Hm) {
            return eD.error(`Error in beforeSend function for event '${mm.event}':`, Hm), null
          }
          for (const Am of Um)
            if (xm.properties && tU(xm.properties[Am])) return eD.warn(`Event '${mm.event}' had its '${Am}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return xm
        }
        getPageViewId() {
          var mm;
          return null === (mm = this.pageViewManager._currentPageview) || void 0 === mm ? void 0 : mm.pageViewId
        }
        captureTraceFeedback(mm, Hm) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(mm),
            $ai_feedback_text: Hm
          })
        }
        captureTraceMetric(mm, Hm, Um) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(mm),
            $ai_metric_name: Hm,
            $ai_metric_value: String(Um)
          })
        }
        _checkLocalStorageForDebug(mm) {
          const Hm = CU(mm) && !mm,
            Um = bB._is_supported() && "true" === bB._get("ph_debug");
          return !Hm && (!!Um || mm)
        }
      };
    Wh.__defaultExtensionClasses = {}, Wh._noopLogger = (() => {
        const mm = () => {};
        return {
          trace: mm,
          debug: mm,
          info: mm,
          warn: mm,
          error: mm,
          fatal: mm
        }
      })(),
      function(mm, Hm) {
        for (let Um = 0; Hm.length > Um; Um++) mm.prototype[Hm[Um]] = VD(mm.prototype[Hm[Um]])
      }(Wh, ["identify"]);
    var Oh = class {
      constructor(mm) {
        this.disabled = !1 === mm;
        const Hm = KU(mm) ? mm : {};
        this.thresholdPx = Hm.threshold_px || 30, this.timeoutMs = Hm.timeout_ms || 1e3, this.clickCount = Hm.click_count || 3, this.clicks = []
      }
      isRageClick(mm, Hm, Um) {
        if (this.disabled) return !1;
        const dm = this.clicks[this.clicks.length - 1];
        if (dm && Math.abs(mm - dm.x) + Math.abs(Hm - dm.y) < this.thresholdPx && this.timeoutMs > Um - dm.timestamp) {
          if (this.clicks.push({
              x: mm,
              y: Hm,
              timestamp: Um
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: mm,
          y: Hm,
          timestamp: Um
        }];
        return !1
      }
    };
    const fh = "$copy_autocapture",
      Gh = SD("[AutoCapture]");

    function wh(mm, Hm) {
      return Hm.length > mm ? Hm.slice(0, mm) + "..." : Hm
    }

    function Yh(mm) {
      if (mm.previousElementSibling) return mm.previousElementSibling;
      let Hm = mm;
      do {
        Hm = Hm.previousSibling
      } while (Hm && !ZB(Hm));
      return Hm
    }
    var ih = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(mm) {
          var Hm;
          if (!DP(mm)) return !0;
          const Um = null !== (Hm = this._refreshConfig().css_selector_ignorelist) && void 0 !== Hm ? Hm : VB,
            dm = new Set;
          let xm = mm;
          for (; xm;) {
            if (dm.size >= 1e3 || dm.has(xm)) return !0;
            dm.add(xm);
            const mm = xm,
              Hm = uB(mm);
            if (aU(Hm, "ph-no-capture") || aU(Hm, "ph-sensitive") || BP(mm) || Um.some((Hm => gB(mm, Hm)))) return !0;
            const Am = xm.parentNode;
            xm = oB(Am) ? Am.host : Am && ZB(Am) ? Am : null
          }
          return !1
        }
        _trackPointer(mm) {
          if (!this.isEnabled || "pointercancel" === mm.type) return void this._clearPointer();
          if ("pointerdown" === mm.type) {
            this._clearPointer();
            const Um = SB(mm);
            var Hm;
            return void(mm.isPrimary && 0 === mm.button && !mm.ctrlKey && Um && ZB(Um) && (this._pointerDown = {
              target: Um,
              excluded: this._isExcludedPointerTarget(Um),
              id: mm.pointerId,
              x: mm.clientX,
              y: mm.clientY,
              released: !1,
              distinctId: null === (Hm = this._client) || void 0 === Hm ? void 0 : Hm.distinctId
            }))
          }
          const Um = this._pointerDown;
          Um && (mm.pointerId !== Um.id || Math.abs(mm.clientX - Um.x) > 5 || Math.abs(mm.clientY - Um.y) > 5 ? this._clearPointer() : "pointerup" === mm.type && (Um.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(mm) {
          var Hm;
          const Um = this._pointerDown;
          this._clearPointer();
          const dm = SB(mm);
          if ((null == Um ? void 0 : Um.released) && Um.target.isConnected && Um.distinctId === (null === (Hm = this._client) || void 0 === Hm ? void 0 : Hm.distinctId) && mm.pointerId === Um.id && (mm.detail > 0 || "touch" === mm.pointerType || "pen" === mm.pointerType) && 0 === mm.button && 5 >= Math.abs(mm.clientX - Um.x) && 5 >= Math.abs(mm.clientY - Um.y) && dm && (CB(dm, "html") || CB(dm, "body"))) {
            var xm;
            if (Um.excluded) return null;
            const mm = null !== (xm = this._refreshConfig().css_selector_ignorelist) && void 0 !== xm ? xm : VB;
            return [dm, null == mU ? void 0 : mU.documentElement, null == mU ? void 0 : mU.body].some((Hm => {
              if (!Hm) return !1;
              const Um = uB(Hm);
              return aU(Um, "ph-no-capture") || aU(Um, "ph-sensitive") || !DP(Hm) || BP(Hm) || mm.some((mm => gB(Hm, mm)))
            })) ? null : Um.target
          }
        }
        constructor(mm) {
          this._configSource = mm, this.name = sh, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Oh(this._config.rageclick), this._elementSelectors = null
        }
        setup(mm) {
          this._compileUrlPatterns(), this._client = mm;
          const Hm = mm.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Hm.dispose() : (this._remoteConfigSubscription = Hm, this.startIfEnabled())
        }
        dispose() {
          var mm;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var mm, Hm;
          return this._refreshConfig(), this._config.url_allowlist = null === (mm = this._config.url_allowlist) || void 0 === mm ? void 0 : mm.map((mm => new RegExp(mm))), this._config.url_ignorelist = null === (Hm = this._config.url_ignorelist) || void 0 === Hm ? void 0 : Hm.map((mm => new RegExp(mm))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Gh.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!wH || !mU) return;
          const mm = this._domEventHandler = mm => {
            mm = mm || (null == wH ? void 0 : wH.event);
            try {
              if ("blur" === mm.type) return void this._clearPointer();
              if (0 === mm.type.indexOf("pointer")) return void this._trackPointer(mm);
              const Hm = "click" === mm.type ? this._recoverClickTarget(mm) : void 0;
              if (XU(Hm)) return;
              this._captureEvent(mm, "$autocapture", Hm)
            } catch (mm) {
              Gh.error("Failed to capture event", mm)
            }
          };
          if (wD(wH, "blur", mm), wD(mU, "submit", mm, {
              capture: !0
            }), wD(mU, "change", mm, {
              capture: !0
            }), wD(mU, "click", mm, {
              capture: !0
            }), gD(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Hm => {
              wD(mU, Hm, mm, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const mm = this._copiedTextHandler = mm => {
              mm = mm || (null == wH ? void 0 : wH.event);
              try {
                this._captureEvent(mm, fh)
              } catch (mm) {
                Gh.error("Failed to capture clipboard event", mm)
              }
            };
            wD(mU, "copy", mm, {
              capture: !0
            }), wD(mU, "cut", mm, {
              capture: !0
            }), wD(mU, "paste", mm, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == wH || wH.removeEventListener("blur", this._domEventHandler), gD(["pointerdown", "pointermove", "pointerup", "pointercancel"], (mm => {
            null == mU || mU.removeEventListener(mm, this._domEventHandler, !0)
          })), null == mU || mU.removeEventListener("submit", this._domEventHandler, !0), null == mU || mU.removeEventListener("change", this._domEventHandler, !0), null == mU || mU.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == mU || mU.removeEventListener("copy", this._copiedTextHandler, !0), null == mU || mU.removeEventListener("cut", this._copiedTextHandler, !0), null == mU || mU.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(mm) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !mm.ok) return void this.startIfEnabled();
          const Hm = mm.config;
          Hm.elementsChainAsString && (this._elementsChainAsString = Hm.elementsChainAsString);
          const Um = Hm.autocapture_opt_out;
          var dm;
          CU(Um) && (null === (dm = this._client) || void 0 === dm || dm.kv.set("$autocapture_disabled_server_side", Um), this._isDisabledServerSide = Um), this.startIfEnabled()
        }
        setElementSelectors(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          mm.size ? this._elementSelectorsByOwner.set(Hm, new Set(mm)) : this._elementSelectorsByOwner.delete(Hm);
          const Um = new Set;
          this._elementSelectorsByOwner.forEach((mm => {
            mm.forEach((mm => Um.add(mm)))
          })), this._elementSelectors = Um
        }
        getElementSelectors(mm, Hm) {
          var Um;
          const dm = [];
          return null === (Um = this._elementSelectors) || void 0 === Um || Um.forEach((Um => {
            const xm = null == mU ? void 0 : mU.querySelectorAll(Um);
            null == xm || xm.forEach((xm => {
              mm !== xm && Hm !== xm || aU(dm, Um) || dm.push(Um)
            }))
          })), dm
        }
        get isEnabled() {
          var mm, Hm;
          if (this._disposed) return !1;
          const Um = null === (mm = this._client) || void 0 === mm ? void 0 : mm.kv.get(zm),
            dm = this._isDisabledServerSide,
            xm = this._refreshConfig();
          if (!xm.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Am = xm.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (XU(dm) && !CU(Um) && !Am) return !1;
          const Dm = null !== (Hm = this._isDisabledServerSide) && void 0 !== Hm ? Hm : !!Um;
          return !!xm.enabled && !Dm
        }
        _captureEvent(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Um = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let dm = Um || SB(mm);
          nB(dm) && (dm = dm.parentNode || null);
          const xm = this._compileUrlPatterns();
          var Am;
          "$autocapture" === Hm && "click" === mm.type && mm instanceof MouseEvent && xm.rageclick && (null === (Am = this.rageclicks) || void 0 === Am ? void 0 : Am.isRageClick(mm.clientX, mm.clientY, mm.timeStamp || (new Date).getTime())) && dP(dm, xm.rageclick) && this._captureEvent(mm, "$rageclick", Um);
          const Dm = Hm === fh,
            Bm = Dm ? Mx(Mx({}, xm), {}, {
              dom_event_allowlist: void 0
            }) : xm;
          if (dm && function(mm, Hm, Um, dm, xm, Am) {
              var Dm;
              if (!wH || xP(mm)) return !1;
              if ((null == Um ? void 0 : Um.url_allowlist) && !JB(Um.url_allowlist, Am)) return !1;
              if ((null == Um ? void 0 : Um.url_ignorelist) && JB(Um.url_ignorelist, Am)) return !1;
              if (null == Um ? void 0 : Um.dom_event_allowlist) {
                const mm = Um.dom_event_allowlist;
                if (mm && !mm.some((mm => Hm.type === mm))) return !1
              }
              const {
                parentIsUsefulElement: Bm,
                targetElementList: Pm
              } = AP(mm, dm);
              if (! function(mm, Hm) {
                  const Um = null == Hm ? void 0 : Hm.element_allowlist;
                  if (qU(Um)) return !0;
                  for (const dm of mm)
                    if (Um.some((mm => dm.tagName.toLowerCase() === mm))) return !0;
                  return !1
                }(Pm, Um)) return !1;
              if (!yB(Pm, null == Um ? void 0 : Um.css_selector_allowlist)) return !1;
              if (yB(Pm, null !== (Dm = null == Um ? void 0 : Um.css_selector_ignorelist) && void 0 !== Dm ? Dm : VB)) return !1;
              try {
                const Um = wH.getComputedStyle(mm);
                if (Um && "pointer" === Um.getPropertyValue("cursor") && "click" === Hm.type) return !0
              } catch (mm) {}
              const Lm = mm.tagName.toLowerCase();
              switch (Lm) {
                case "html":
                  return !1;
                case "form":
                  return (xm || ["submit"]).indexOf(Hm.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (xm || ["change", "click"]).indexOf(Hm.type) >= 0;
                default:
                  return Bm ? (xm || ["click"]).indexOf(Hm.type) >= 0 : (xm || ["click"]).indexOf(Hm.type) >= 0 && (rB.indexOf(Lm) > -1 || "true" === mm.getAttribute("contenteditable"))
              }
            }(dm, mm, Bm, Dm, Dm ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: xm.getCurrentUrl
              }
            })) {
            var Pm;
            const {
              props: Um,
              explicitNoCapture: Am,
              target: Dm
            } = function(mm, Hm) {
              let {
                e: Um,
                maskAllElementAttributes: dm,
                maskAllText: xm,
                elementAttributeIgnoreList: Am,
                elementsChainAsString: Dm,
                disableCaptureUrlHashes: Bm
              } = Hm;
              var Pm, Lm;
              if (!ZB(mm)) return {
                props: {}
              };
              const Fm = [mm],
                hm = new Set([mm]);
              let bm = mm;
              for (; bm.parentNode && !CB(bm, "body") && 1e3 > Fm.length;)
                if (oB(bm.parentNode)) {
                  const mm = bm.parentNode.host;
                  if (hm.has(mm)) break;
                  hm.add(mm), Fm.push(mm), bm = mm
                } else {
                  if (!ZB(bm.parentNode)) break;
                  if (hm.has(bm.parentNode)) break;
                  hm.add(bm.parentNode), Fm.push(bm.parentNode), bm = bm.parentNode
                } const am = "click" === Um.type && "http://www.w3.org/2000/svg" === mm.namespaceURI ? Fm.findIndex((mm => CB(mm, "button") || CB(mm, "a"))) : -1;
              am > 0 && (xm = xm || Fm.slice(0, am + 1).some((mm => !DP(mm) || BP(mm))));
              const km = [],
                Rm = {};
              let lm, Im = !1,
                Nm = !1;
              if (gD(Fm, (mm => {
                  const Hm = DP(mm);
                  if (CB(mm, "a") && !dm && !(null == Am ? void 0 : Am.includes("href"))) {
                    const Um = mm.getAttribute("href");
                    Im = !!(Hm && Um && RP(Um)) && (Bm ? ax(Um) : Um)
                  }
                  aU(uB(mm), "ph-no-capture") && (Nm = !0), km.push(function(mm, Hm, Um, dm) {
                    let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Am = mm.tagName.toLowerCase(),
                      Dm = {
                        tag_name: Am
                      };
                    rB.indexOf(Am) > -1 && !Um && (Dm.$el_text = "a" === Am.toLowerCase() || "button" === Am.toLowerCase() ? wh(1024, lP(mm)) : wh(1024, eB(mm)));
                    const Bm = uB(mm);
                    Hm || (null == dm ? void 0 : dm.includes("class")) || 0 >= Bm.length || (Dm.classes = Bm.filter((function(mm) {
                      return "" !== mm
                    }))), gD(mm.attributes, (function(Um) {
                      var Am;
                      if ((!BP(mm) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Um.name)) && !(null == dm ? void 0 : dm.includes(Um.name)) && !Hm && RP(Um.value) && (!cU(Am = Um.name) || "_ngcontent" !== Am.substring(0, 10) && "_nghost" !== Am.substring(0, 7))) {
                        let mm = Um.value;
                        "class" === Um.name && (mm = zB(mm).join(" ")), Dm["attr__" + Um.name] = wh(1024, "href" === Um.name && xm ? ax(mm) : mm)
                      }
                    }));
                    let Pm = 1,
                      Lm = 1,
                      Fm = mm;
                    for (; Fm = Yh(Fm);) Pm++, Fm.tagName === mm.tagName && Lm++;
                    return Dm.nth_child = Pm, Dm.nth_of_type = Lm, Dm
                  }(mm, dm, xm, Am, Bm)), gD(function(mm) {
                    if (!DP(mm)) return {};
                    const Hm = {};
                    return gD(mm.attributes, (function(mm) {
                      if (mm.name && 0 === mm.name.indexOf("data-ph-capture-attribute")) {
                        const Um = mm.name.replace("data-ph-capture-attribute-", ""),
                          dm = mm.value;
                        Um && dm && RP(dm) && (Hm[Um] = dm)
                      }
                    })), Hm
                  }(mm), ((mm, Hm) => {
                    ({}).hasOwnProperty.call(Rm, Hm) || (Rm[Hm] = mm)
                  }))
                })), Nm) return {
                props: {},
                explicitNoCapture: Nm
              };
              if (am > 0 && (mm = Fm[am], km.splice(0, am)), xm || (km[0].$el_text = CB(mm, "a") || CB(mm, "button") ? lP(mm) : eB(mm)), Im) {
                var sm, pm;
                km[0].attr__href = Im;
                const mm = null === (sm = SP(Im)) || void 0 === sm ? void 0 : sm.host,
                  Hm = null == wH || null === (pm = wH.location) || void 0 === pm ? void 0 : pm.host;
                mm && Hm && mm !== Hm && (lm = Im)
              }
              return {
                props: yD((Km = Um.type, {
                  $event_type: Km,
                  $ce_version: 1
                }), Dm ? {} : {
                  $elements: km
                }, {
                  $elements_chain: (Mm = km, pU(Mm) ? function(mm) {
                    return mm.map((mm => {
                      var Hm, Um;
                      let dm = "";
                      if (mm.tag_name && (dm += mm.tag_name), mm.attr_class) {
                        mm.attr_class.sort();
                        for (const Hm of mm.attr_class) dm += `.${Hm.replace(/"/g,"")}`
                      }
                      const xm = Mx(Mx(Mx(Mx({}, mm.text ? {
                          text: mm.text
                        } : {}), {}, {
                          "nth-child": null !== (Hm = mm.nth_child) && void 0 !== Hm ? Hm : 0,
                          "nth-of-type": null !== (Um = mm.nth_of_type) && void 0 !== Um ? Um : 0
                        }, mm.href ? {
                          href: mm.href
                        } : {}), mm.attr_id ? {
                          attr_id: mm.attr_id
                        } : {}), mm.attributes),
                        Am = {};
                      return ED(xm).sort(((mm, Hm) => {
                        let [Um] = mm, [dm] = Hm;
                        return function(mm, Hm) {
                          return Hm > mm ? -1 : mm > Hm ? 1 : 0
                        }(Um, dm)
                      })).forEach((mm => {
                        let [Hm, Um] = mm;
                        return Am[NP(Hm.toString())] = NP(Um.toString())
                      })), dm += ":", dm += ED(Am).map((mm => {
                        let [Hm, Um] = mm;
                        return `${Hm}="${Um}"`
                      })).join(""), dm
                    })).join(";")
                  }(function(mm) {
                    return mm.map((mm => {
                      var Hm, Um;
                      const dm = {
                        text: null === (Hm = mm.$el_text) || void 0 === Hm ? void 0 : Hm.slice(0, 400),
                        tag_name: mm.tag_name,
                        href: null === (Um = mm.attr__href) || void 0 === Um ? void 0 : Um.slice(0, 2048),
                        attr_class: sP(mm),
                        attr_id: mm.attr__id,
                        nth_child: mm.nth_child,
                        nth_of_type: mm.nth_of_type,
                        attributes: {}
                      };
                      return ED(mm).filter((mm => {
                        let [Hm] = mm;
                        return 0 === Hm.indexOf("attr__")
                      })).forEach((mm => {
                        let [Hm, Um] = mm;
                        return dm.attributes[Hm] = Um
                      })), dm
                    }))
                  }(Mm)) : "")
                }, (null === (Pm = km[0]) || void 0 === Pm ? void 0 : Pm.$el_text) ? {
                  $el_text: null === (Lm = km[0]) || void 0 === Lm ? void 0 : Lm.$el_text
                } : {}, lm && "click" === Um.type ? {
                  $external_click_url: lm
                } : {}, Rm),
                target: mm
              };
              var Mm, Km
            }(dm, {
              e: mm,
              maskAllElementAttributes: xm.maskAllElementAttributes,
              maskAllText: xm.maskAllText,
              elementAttributeIgnoreList: xm.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: xm.disableCaptureUrlHashes
            });
            if (Am) return !1;
            const Bm = this.getElementSelectors(dm, Dm);
            if (Bm && Bm.length > 0 && (Um.$element_selectors = Bm), Hm === fh) {
              const Hm = mm.type || "clipboard";
              if ("paste" !== Hm) {
                var Lm, Fm;
                const mm = null == wH || null === (Lm = wH.getSelection()) || void 0 === Lm ? void 0 : Lm.toString(),
                  Hm = TB(mm);
                if (!Hm) return !1;
                Um.$selected_content = Hm, Um.$clipboard_text_length = null !== (Fm = null == mm ? void 0 : mm.length) && void 0 !== Fm ? Fm : 0
              }
              Um.$copy_type = Hm
            }
            return null === (Pm = this._client) || void 0 === Pm || Pm.capture(Hm, Um), !0
          }
        }
        isBrowserSupported() {
          return MU(null == mU ? void 0 : mU.querySelectorAll)
        }
      },
      mb = class {
        constructor(mm) {
          this._instance = mm
        }
        refresh(mm) {
          const Hm = this._instance.config,
            Um = KU(Hm.autocapture) ? Hm.autocapture : void 0;
          mm.enabled = !!Hm.autocapture, mm.rageclick = Hm.rageclick, mm.maskAllElementAttributes = Hm.mask_all_element_attributes, mm.maskAllText = Hm.mask_all_text, mm.disableCaptureUrlHashes = Hm.disable_capture_url_hashes, mm.getCurrentUrl = Hm.get_current_url, mm.remoteRequestsDisabled = this._instance._shouldDisableFlags(), mm.url_allowlist = null == Um ? void 0 : Um.url_allowlist, mm.url_ignorelist = null == Um ? void 0 : Um.url_ignorelist, mm.dom_event_allowlist = null == Um ? void 0 : Um.dom_event_allowlist, mm.element_allowlist = null == Um ? void 0 : Um.element_allowlist, mm.css_selector_allowlist = null == Um ? void 0 : Um.css_selector_allowlist, mm.css_selector_ignorelist = null == Um ? void 0 : Um.css_selector_ignorelist, mm.element_attribute_ignorelist = null == Um ? void 0 : Um.element_attribute_ignorelist, mm.capture_copied_text = null == Um ? void 0 : Um.capture_copied_text
        }
      };
    const Hb = SD("[ExceptionAutocapture]"),
      Ub = () => {},
      db = mm => {
        var Hm;
        if (MU(mm)) return null !== (Hm = mm.__posthog_layer__) && void 0 !== Hm ? Hm : mm.__rrweb_layer__
      };

    function xb(mm, Hm, Um) {
      try {
        if (!(Hm in mm)) return Ub;
        const dm = {
            next: mm[Hm]
          },
          xm = Um((function() {
            for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
            return dm.next.apply(this, Hm)
          }));
        return MU(xm) && (xm.prototype = xm.prototype || {}, Object.defineProperties(xm, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: dm
          }
        })), mm[Hm] = xm, () => {
          if (mm[Hm] === xm) return void(mm[Hm] = dm.next);
          let Um = mm[Hm],
            Am = db(Um);
          for (; Am;) {
            if (Am.next === xm) return void(Am.next = dm.next);
            Um = Am.next, Am = db(Um)
          }
        }
      } catch (mm) {
        return Ub
      }
    }
    const Ab = SD("[TracingHeaders]"),
      Db = SD("[Web Vitals]"),
      Bb = 9e5,
      Pb = ["CLS", "FCP", "INP", "LCP"],
      Lb = ["INP", "LCP"],
      Fb = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      hb = "disabled",
      bb = "lazy_loading",
      ab = SD("[SessionRecording]"),
      kb = [ZH, CH, nH, oH, zH, JH, uH, TH, eH],
      Rb = SD("[Heatmaps]");

    function lb(mm) {
      return KU(mm) && "clientX" in mm && "clientY" in mm && jU(mm.clientX) && jU(mm.clientY)
    }
    const Ib = SD("[Product Tours]"),
      Nb = mm => {
        var Hm;
        return !mm.config.disable_product_tours && !!(null === (Hm = mm.persistence) || void 0 === Hm ? void 0 : Hm.get_property(gm))
      },
      sb = ["$set_once", "$set"],
      pb = SD("[SiteApps]"),
      Mb = "Error while initializing PostHog app with config id ",
      Kb = (mm, Hm) => (null == mm ? void 0 : mm.then) ? mm.then(Hm) : Hm(mm),
      Qb = "SDK is not enabled or survey functionality is not yet loaded",
      qb = "Disabled. Not loading surveys.";
    var cb = class {
      constructor(mm, Hm) {
        this._configSource = mm, this._initialClientState = Hm, this.name = Kh, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = mm => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!mm.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), bh.warn("Remote config unavailable. Not loading surveys.");
          const Hm = mm.config.surveys;
          if (tU(Hm)) return bh.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = CU(Hm) ? Hm : Hm.length > 0, bh.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = mm => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Hm => this._notifyActiveMatchingSurveyCallback(Hm, mm)))
        }
      }
      setup(mm) {
        if (!this._disposed) return this._initializingClient = mm, Kb(mm.kv.initialize(), (() => {
          if (this._initializingClient !== mm || this._disposed) return;
          this._initializingClient = void 0, this._client = mm;
          const Hm = mm.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Hm.dispose() : (this._remoteConfigSubscription = Hm, this.loadIfEnabled())
        }))
      }
      dispose() {
        var mm, Hm, Um, dm, xm;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, null === (Hm = this._surveyEventReceiver) || void 0 === Hm || Hm.dispose(), this._surveyEventReceiver = null, null === (Um = this._surveyManager) || void 0 === Um || null === (dm = Um.dispose) || void 0 === dm || dm.call(Um), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((mm => {
          mm.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (xm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === xm || xm.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((mm => clearTimeout(mm))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var mm, Hm;
        null === (mm = this._surveyManager) || void 0 === mm || null === (Hm = mm.clearInMemoryInProgressSurveyState) || void 0 === Hm || Hm.call(mm);
        try {
          var Um;
          null === (Um = this._surveyEventReceiver) || void 0 === Um || Um.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const mm = [];
          for (let Hm = 0; Hm < localStorage.length; Hm++) {
            const Um = localStorage.key(Hm);
            ((null == Um ? void 0 : Um.startsWith("seenSurvey_")) || (null == Um ? void 0 : Um.startsWith("inProgressSurvey_"))) && mm.push(Um)
          }
          mm.forEach((mm => localStorage.removeItem(mm)))
        } catch (mm) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const mm = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void bh.info("Already initializing surveys, skipping...");
        if (mm.disableSurveys) return void bh.info(qb);
        if (mm.cookielessMode && this._configSource.isOptedOut()) return void bh.info("Not loading surveys in cookieless mode without consent.");
        const Hm = this._configSource.getExtensions();
        if (!Hm) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (qU(this._isSurveysEnabled) && !mm.advancedEnableSurveys) return;
        const Um = this._isSurveysEnabled || mm.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const mm = Hm.generateSurveys;
          if (mm) return this._completeSurveyInitialization(mm, Um), void(this._isInitializingSurveys = !1);
          const dm = Hm.loadExternalDependency;
          if (!dm) return this._handleSurveyLoadError(rH), void(this._isInitializingSurveys = !1);
          dm((mm => {
            try {
              if (this._disposed) return;
              const Hm = this._configSource.getExtensions();
              mm || !(null == Hm ? void 0 : Hm.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", mm) : this._completeSurveyInitialization(Hm.generateSurveys, Um)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (mm) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", mm), mm
        }
      }
      _completeSurveyInitialization(mm, Hm) {
        var Um, dm;
        if (this._disposed) return;
        this._surveyManager = mm(Hm), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const xm = null === (Um = null !== (dm = this._client) && void 0 !== dm ? dm : this._initialClientState) || void 0 === Um ? void 0 : Um.kv.get(BH);
        xm && this._registerEventOrActionBasedSurveys(xm), bh.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(mm, Hm) {
        this._surveyInitializationFailed = !0, bh.error(mm, Hm), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: mm
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: mm
        })
      }
      onSurveysLoaded(mm) {
        return this._surveyCallbacks.push(mm), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Hm => Hm !== mm))
        }
      }
      getSurveys(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Um;
        const dm = null !== (Um = this._client) && void 0 !== Um ? Um : this._initialClientState;
        if (!dm || this._disposed) return;
        if (this._config.disableSurveys) return bh.info(qb), mm([]);
        const xm = dm.kv.get(BH);
        if (xm && !Hm) return mm(xm, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Hm => {
          let {
            surveys: Um,
            context: dm
          } = Hm;
          this._disposed || mm(Um, dm)
        })).catch((mm => bh.error("Error in survey callback", mm)));
        const Am = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: dm.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((mm => {
          try {
            return this._handleSurveyResponse(dm, mm)
          } catch (mm) {
            return bh.error("Error processing surveys response", mm), this._handleSurveyResponse(dm, {
              statusCode: 0,
              error: mm
            })
          }
        }), (mm => this._handleSurveyResponse(dm, {
          statusCode: 0,
          error: mm
        })));
        this._getSurveysInFlightPromise = Am;
        const Dm = () => {
          this._getSurveysInFlightPromise === Am && (this._getSurveysInFlightPromise = null)
        };
        Am.then((Hm => {
          Dm(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Hm.context), mm(Hm.surveys, Hm.context))
        }), Dm).catch((mm => bh.error("Error in survey callback", mm)))
      }
      _sendSurveysRequest(mm, Hm) {
        const Um = this._client;
        return Um ? Um.sendRequest(mm, Hm) : new Promise((mm => mm({
          statusCode: 0,
          error: new Error(Qb)
        })))
      }
      _handleSurveyResponse(mm, Hm) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Qb
          }
        };
        const Um = Hm.statusCode;
        if (200 !== Um || !Hm.json) {
          const mm = `Surveys API could not be loaded, status: ${Um}`;
          return 0 !== Um ? bh.error(mm) : Hm.error || bh.warn(mm), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: mm
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const dm = Hm.json.surveys || [];
        return mm.kv.set({
          [BH]: dm,
          [PH]: Date.now()
        }), this._registerEventOrActionBasedSurveys(dm), {
          surveys: dm,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(mm) {
        var Hm;
        const Um = mm.filter((mm => function(mm) {
          return !(!mm.start_date || mm.end_date)
        }(mm) && (Hh(mm) || function(mm) {
          var Hm;
          return !!(null === (Hm = mm.conditions) || void 0 === Hm || null === (Hm = Hm.actions) || void 0 === Hm || null === (Hm = Hm.values) || void 0 === Hm ? void 0 : Hm.length)
        }(mm))));
        null === (Hm = this._surveyEventReceiver) || void 0 === Hm || Hm.replace(Um)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var mm, Hm;
        const Um = null === (mm = null !== (Hm = this._client) && void 0 !== Hm ? Hm : this._initialClientState) || void 0 === mm ? void 0 : mm.kv.get(PH);
        return jU(Um) && Date.now() - Um > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return jU(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(mm, Hm) {
        var Um;
        const dm = {
          id: mm,
          current_iteration: null !== (Um = null == Hm ? void 0 : Hm.iteration) && void 0 !== Um ? Um : null
        };
        ah(dm);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (mm) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(mm) {
        for (const Hm of this._surveyCallbacks) try {
          if (!mm.isLoaded) return Hm([], mm);
          this.getSurveys(Hm)
        } catch (mm) {
          bh.error("Error in survey callback", mm)
        }
      }
      getActiveMatchingSurveys(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!tU(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(mm, Hm);
        bh.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(mm) {
        var Hm, Um;
        if (this._disposed) return () => {};
        const dm = {
          callback: mm,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(dm), this._startActiveMatchingSurveyConditions();
        const xm = null === (Hm = null !== (Um = this._client) && void 0 !== Um ? Um : this._initialClientState) || void 0 === Hm ? void 0 : Hm.kv.get(BH);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !xm && !tU(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(dm, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(dm), () => {
          var mm;
          dm.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((mm => mm !== dm)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (mm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === mm || mm.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var mm, Hm, Um;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (mm = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== mm || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Hm = (Um = this._configSource).onMatchingConditionsChanged) || void 0 === Hm ? void 0 : Hm.call(Um, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(mm, Hm) {
        if (this._disposed || !mm.active) return;
        const Um = ++mm.revision,
          dm = dm => {
            if (!this._disposed && mm.active && Um === mm.revision) try {
              const Um = null != Hm ? Hm : {
                  isLoaded: !0
                },
                xm = JSON.stringify([dm, Um]);
              if (xm === mm.lastResult) return;
              mm.lastResult = xm, mm.callback(dm, Um)
            } catch (mm) {
              bh.error("Error in active matching surveys callback", mm)
            }
          };
        try {
          Hm && !Hm.isLoaded ? dm([]) : this.getActiveMatchingSurveys(dm)
        } catch (mm) {
          bh.error("Error in active matching surveys callback", mm)
        }
      }
      _getSurveyById(mm) {
        let Hm = null;
        return this.getSurveys((Um => {
          var dm;
          Hm = null !== (dm = Um.find((Hm => Hm.id === mm))) && void 0 !== dm ? dm : null
        })), Hm
      }
      _checkSurveyEligibility(mm) {
        if (tU(this._surveyManager)) return {
          eligible: !1,
          reason: Qb
        };
        const Hm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
        return Hm ? this._surveyManager.checkSurveyEligibility(Hm) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(mm) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (tU(this._surveyManager)) return {
          eligible: !1,
          reason: Qb
        };
        const Hm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
        return Hm ? this._surveyManager.checkSurveyRenderability(Hm) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(mm) {
        if (tU(this._surveyManager)) return bh.warn("init was not called"), {
          visible: !1,
          disabledReason: Qb
        };
        const Hm = this._checkSurveyRenderability(mm);
        return {
          visible: Hm.eligible,
          disabledReason: Hm.reason
        }
      }
      canRenderSurveyAsync(mm, Hm) {
        return tU(this._surveyManager) ? (bh.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Qb
        })) : new Promise((Um => {
          this.getSurveys((Hm => {
            var dm;
            const xm = null !== (dm = Hm.find((Hm => Hm.id === mm))) && void 0 !== dm ? dm : null;
            if (xm) {
              const mm = this._checkSurveyRenderability(xm);
              Um({
                visible: mm.eligible,
                disabledReason: mm.reason
              })
            } else Um({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Hm)
        }))
      }
      renderSurvey(mm, Hm, Um) {
        var dm;
        if (!this._configSource.isCapturing()) return;
        if (tU(this._surveyManager)) return void bh.warn("init was not called");
        const xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
        if (!(null == xm ? void 0 : xm.id)) return void bh.warn("Survey not found");
        if (!kh.includes(xm.type)) return void bh.warn(`Surveys of type ${xm.type} cannot be rendered in the app`);
        const Am = null == mU ? void 0 : mU.querySelector(Hm);
        if (Am) {
          if (null === (dm = xm.appearance) || void 0 === dm ? void 0 : dm.surveyPopupDelaySeconds) {
            bh.info(`Rendering survey ${xm.id} with delay of ${xm.appearance.surveyPopupDelaySeconds} seconds`);
            const mm = setTimeout((() => {
              var Hm, dm;
              this._renderTimeouts.delete(mm), !this._disposed && this._configSource.isCapturing() && (bh.info(`Rendering survey ${xm.id} with delay of ${null===(Hm=xm.appearance)||void 0===Hm?void 0:Hm.surveyPopupDelaySeconds} seconds`), null === (dm = this._surveyManager) || void 0 === dm || dm.renderSurvey(xm, Am, Um), bh.info(`Survey ${xm.id} rendered`))
            }), 1e3 * xm.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(mm)
          }
          this._surveyManager.renderSurvey(xm, Am, Um)
        } else bh.warn("Survey element not found")
      }
      displaySurvey(mm, Hm) {
        var Um;
        if (!this._configSource.isCapturing()) return;
        if (tU(this._surveyManager)) return void bh.warn("init was not called");
        const dm = this._getSurveyById(mm);
        if (!dm) return void bh.warn("Survey not found");
        let xm = dm;
        if ((null === (Um = dm.appearance) || void 0 === Um ? void 0 : Um.surveyPopupDelaySeconds) && Hm.ignoreDelay && (xm = Mx(Mx({}, dm), {}, {
            appearance: Mx(Mx({}, dm.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Hm.displayType !== ZL && Hm.initialResponses && bh.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Hm.ignoreConditions) {
          const mm = this._checkSurveyEligibility(dm);
          if (!mm.eligible) return void bh.warn("Survey is not eligible to be displayed: ", mm.reason)
        }
        Hm.displayType !== CL ? this._surveyManager.handlePopoverSurvey(xm, Hm) : this.renderSurvey(xm, Hm.selector, Hm.properties)
      }
      cancelPendingSurvey(mm) {
        tU(this._surveyManager) ? bh.warn("init was not called") : this._surveyManager.cancelSurvey(mm)
      }
      handlePageUnload() {
        var mm, Hm;
        null === (mm = this._surveyManager) || void 0 === mm || null === (Hm = mm.handlePageUnload) || void 0 === Hm || Hm.call(mm)
      }
    };

    function vb(mm, Hm, Um) {
      if (tU(mm)) return !1;
      switch (Um) {
        case "exact":
          return mm === Hm;
        case "contains": {
          const Um = Hm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Um, "i").test(mm)
        }
        case "regex":
          try {
            return new RegExp(Hm).test(mm)
          } catch (mm) {
            return !1
          }
        default:
          return !1
      }
    }
    var Xb = class {
        constructor(mm) {
          this._instance = mm, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new OF, this._checkStep = (mm, Hm) => this._checkStepEvent(mm, Hm) && this._checkStepUrl(mm, Hm) && this._checkStepElement(mm, Hm) && this._checkStepProperties(mm, Hm), this._checkStepEvent = (mm, Hm) => !(null == Hm ? void 0 : Hm.event) || (null == mm ? void 0 : mm.event) === (null == Hm ? void 0 : Hm.event)
        }
        init() {
          var mm, Hm;
          qU(null === (mm = this._instance) || void 0 === mm ? void 0 : mm._addCaptureHook) || (this._captureHookUnsubscribe = null === (Hm = this._instance) || void 0 === Hm ? void 0 : Hm._addCaptureHook(((mm, Hm) => {
            this.on(mm, Hm)
          })))
        }
        dispose() {
          var mm, Hm;
          null === (mm = this._captureHookUnsubscribe) || void 0 === mm || mm.call(this), this._captureHookUnsubscribe = void 0, null === (Hm = this._instance) || void 0 === Hm || null === (Hm = Hm.autocapture) || void 0 === Hm || Hm.setElementSelectors(new Set, this), this._debugEventEmitter = new OF
        }
        register(mm) {
          var Hm, Um;
          if (!qU(null === (Hm = this._instance) || void 0 === Hm ? void 0 : Hm._addCaptureHook) && (mm.forEach((mm => {
              var Hm;
              this._actionRegistry.add(mm), null === (Hm = mm.steps) || void 0 === Hm || Hm.forEach((mm => {
                this._actionEvents.add((null == mm ? void 0 : mm.event) || "")
              }))
            })), null === (Um = this._instance) || void 0 === Um ? void 0 : Um.autocapture)) {
            const mm = new Set;
            this._actionRegistry.forEach((Hm => {
              var Um;
              null === (Um = Hm.steps) || void 0 === Um || Um.forEach((Hm => {
                (null == Hm ? void 0 : Hm.selector) && mm.add(Hm.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(mm, this)
          }
        }
        replace(mm) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(mm)
        }
        on(mm, Hm) {
          null != Hm && 0 != mm.length && (this._actionEvents.has(mm) || this._actionEvents.has(Hm.event)) && this._actionRegistry.forEach((mm => {
            this._checkAction(Hm, mm) && this._debugEventEmitter.emit("actionCaptured", mm.name)
          }))
        }
        _addActionHook(mm) {
          this.onAction("actionCaptured", (Hm => mm(Hm)))
        }
        _checkAction(mm, Hm) {
          if (null == (null == Hm ? void 0 : Hm.steps)) return !1;
          for (const Um of Hm.steps)
            if (this._checkStep(mm, Um)) return !0;
          return !1
        }
        onAction(mm, Hm) {
          return this._debugEventEmitter.on(mm, Hm)
        }
        _checkStepUrl(mm, Hm) {
          if (null == Hm ? void 0 : Hm.url) {
            var Um;
            const dm = null == mm || null === (Um = mm.properties) || void 0 === Um ? void 0 : Um.$current_url;
            if (!dm || "string" != typeof dm) return !1;
            if (!vb(dm, Hm.url, Hm.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(mm, Hm) {
          return !!this._checkStepHref(mm, Hm) && !!this._checkStepText(mm, Hm) && !!this._checkStepSelector(mm, Hm)
        }
        _checkStepHref(mm, Hm) {
          var Um;
          if (!(null == Hm ? void 0 : Hm.href)) return !0;
          const dm = this._getElementsList(mm);
          if (dm.length > 0) return dm.some((mm => vb(mm.href, Hm.href, Hm.href_matching || "exact")));
          const xm = (null == mm || null === (Um = mm.properties) || void 0 === Um ? void 0 : Um.$elements_chain) || "";
          return !!xm && vb(function(mm) {
            const Hm = mm.match(/(?::|")href="(.*?)"/);
            return Hm ? Hm[1] : ""
          }(xm), Hm.href, Hm.href_matching || "exact")
        }
        _checkStepText(mm, Hm) {
          var Um;
          if (!(null == Hm ? void 0 : Hm.text)) return !0;
          const dm = this._getElementsList(mm);
          if (dm.length > 0) return dm.some((mm => vb(mm.text, Hm.text, Hm.text_matching || "exact") || vb(mm.$el_text, Hm.text, Hm.text_matching || "exact")));
          const xm = (null == mm || null === (Um = mm.properties) || void 0 === Um ? void 0 : Um.$elements_chain) || "";
          return !!xm && (Am = function(mm) {
            const Hm = [],
              Um = /(?::|")text="(.*?)"/g;
            let dm;
            for (; !tU(dm = Um.exec(mm));) Hm.includes(dm[1]) || Hm.push(dm[1]);
            return Hm
          }(xm), Dm = Hm.text, Bm = Hm.text_matching || "exact", Am.some((mm => vb(mm, Dm, Bm))));
          var Am, Dm, Bm
        }
        _checkStepSelector(mm, Hm) {
          var Um, dm;
          if (!(null == Hm ? void 0 : Hm.selector)) return !0;
          const xm = null == mm || null === (Um = mm.properties) || void 0 === Um ? void 0 : Um.$element_selectors;
          if (null == xm ? void 0 : xm.includes(Hm.selector)) return !0;
          const Am = (null == mm || null === (dm = mm.properties) || void 0 === dm ? void 0 : dm.$elements_chain) || "";
          if (Hm.selector_regex && Am) try {
            return new RegExp(Hm.selector_regex).test(Am)
          } catch (mm) {
            return !1
          }
          return !1
        }
        _getElementsList(mm) {
          var Hm;
          return null == (null == mm || null === (Hm = mm.properties) || void 0 === Hm ? void 0 : Hm.$elements) ? [] : null == mm ? void 0 : mm.properties.$elements
        }
        _checkStepProperties(mm, Hm) {
          return !(null == Hm ? void 0 : Hm.properties) || 0 === Hm.properties.length || Ah(Hm.properties.reduce(((mm, Hm) => {
            const Um = pU(Hm.value) ? Hm.value.map(String) : null != Hm.value ? [String(Hm.value)] : [];
            return mm[Hm.key] = {
              values: Um,
              operator: Hm.operator || "exact"
            }, mm
          }), {}), null == mm ? void 0 : mm.properties)
        }
      },
      tb = class {
        constructor(mm, Hm) {
          var Um, dm;
          this._pendingActivatedItems = [], this._instance = mm, this._onActivationChanged = Hm, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Um = this._instance) || void 0 === Um || null === (dm = Um.onSessionId) || void 0 === dm ? void 0 : dm.call(Um, (mm => this._onSessionIdChanged(mm)))
        }
        _shouldPersistArmedActivation(mm) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(mm) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(mm, Hm) {
          return !!mm && Ah(mm.propertyFilters, null == Hm ? void 0 : Hm.properties)
        }
        _buildEventToItemMap(mm, Hm) {
          const Um = new Map;
          return mm.forEach((mm => {
            var dm;
            null === (dm = mm.conditions) || void 0 === dm || null === (dm = dm[Hm]) || void 0 === dm || null === (dm = dm.values) || void 0 === dm || dm.forEach((Hm => {
              if (null == Hm ? void 0 : Hm.name) {
                const dm = Um.get(Hm.name) || [];
                dm.push(mm.id), Um.set(Hm.name, dm)
              }
            }))
          })), Um
        }
        _getMatchingItems(mm, Hm, Um) {
          const dm = (Um === sL ? this._eventToItems : this._cancelEventToItems).get(mm);
          let xm = [];
          return this._getItems((mm => {
            xm = mm.filter((mm => null == dm ? void 0 : dm.includes(mm.id)))
          })), xm.filter((dm => {
            var xm;
            const Am = null === (xm = dm.conditions) || void 0 === xm || null === (xm = xm[Um]) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.find((Hm => Hm.name === mm));
            return this._doesEventMatchFilter(Am, Hm)
          }))
        }
        register(mm) {
          this._register(mm, !1)
        }
        replace(mm) {
          this._register(mm, !0)
        }
        _register(mm, Hm) {
          var Um;
          qU(null === (Um = this._instance) || void 0 === Um ? void 0 : Um._addCaptureHook) || (this._setupEventBasedItems(mm, Hm), this._setupActionBasedItems(mm, Hm))
        }
        _setupActionBasedItems(mm, Hm) {
          const Um = mm.filter((mm => {
            var Hm;
            return null === (Hm = mm.conditions) || void 0 === Hm || null === (Hm = Hm.actions) || void 0 === Hm || null === (Hm = Hm.values) || void 0 === Hm ? void 0 : Hm.length
          }));
          var dm;
          if (Hm && this._actionToItems.clear(), 0 === Um.length) return void(Hm && (null === (dm = this._actionMatcher) || void 0 === dm || dm.replace([])));
          this._actionMatcher || (this._actionMatcher = new Xb(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((mm => this.onAction(mm))));
          const xm = [];
          Um.forEach((mm => {
            var Hm;
            null === (Hm = mm.conditions) || void 0 === Hm || null === (Hm = Hm.actions) || void 0 === Hm || Hm.values.forEach((Hm => {
              if (xm.push(Hm), Hm.name) {
                var Um;
                const dm = null !== (Um = this._actionToItems.get(Hm.name)) && void 0 !== Um ? Um : [];
                dm.includes(mm.id) || dm.push(mm.id), this._actionToItems.set(Hm.name, dm)
              }
            }))
          })), Hm ? this._actionMatcher.replace(xm) : this._actionMatcher.register(xm)
        }
        _mergeItemMaps(mm, Hm) {
          Hm.forEach(((Hm, Um) => {
            var dm;
            const xm = null !== (dm = mm.get(Um)) && void 0 !== dm ? dm : [];
            Hm.forEach((mm => {
              xm.includes(mm) || xm.push(mm)
            })), mm.set(Um, xm)
          }))
        }
        _setupEventBasedItems(mm, Hm) {
          var Um, dm;
          const xm = mm.filter((mm => {
              var Hm, Um;
              return (null === (Hm = mm.conditions) || void 0 === Hm ? void 0 : Hm.events) && (null === (Um = mm.conditions) || void 0 === Um || null === (Um = Um.events) || void 0 === Um || null === (Um = Um.values) || void 0 === Um ? void 0 : Um.length) > 0
            })),
            Am = mm.filter((mm => {
              var Hm, Um;
              return (null === (Hm = mm.conditions) || void 0 === Hm ? void 0 : Hm.cancelEvents) && (null === (Um = mm.conditions) || void 0 === Um || null === (Um = Um.cancelEvents) || void 0 === Um || null === (Um = Um.values) || void 0 === Um ? void 0 : Um.length) > 0
            })),
            Dm = this._buildEventToItemMap(mm, sL),
            Bm = this._buildEventToItemMap(mm, pL);
          Hm ? (this._eventToItems = Dm, this._cancelEventToItems = Bm) : (this._mergeItemMaps(this._eventToItems, Dm), this._mergeItemMaps(this._cancelEventToItems, Bm)), (0 !== xm.length || 0 !== Am.length || mm.some((mm => {
            var Hm;
            return null === (Hm = mm.conditions) || void 0 === Hm || null === (Hm = Hm.actions) || void 0 === Hm || null === (Hm = Hm.values) || void 0 === Hm ? void 0 : Hm.length
          }))) && (null !== (Um = this._captureHookUnsubscribe) && void 0 !== Um || (this._captureHookUnsubscribe = null === (dm = this._instance) || void 0 === dm ? void 0 : dm._addCaptureHook(((mm, Hm) => {
            this.onEvent(mm, Hm)
          }))))
        }
        onEvent(mm, Hm) {
          var Um, dm;
          const xm = this._getLogger(),
            Am = (null == Hm || null === (Um = Hm.properties) || void 0 === Um ? void 0 : Um.$survey_id) || (null == Hm || null === (dm = Hm.properties) || void 0 === dm ? void 0 : dm.$product_tour_id);
          if (Am && this.getActivatedIds().includes(Am)) {
            const Um = this._activationOutcome(mm, Am, Hm);
            if ("consume" === Um) return xm.info("event consumed activated item, removing it", {
              event: mm,
              itemId: Am
            }), void this._deactivateItems([Am]);
            if ("persist" === Um) return xm.info("shown item promoted to persisted activation", {
              event: mm,
              itemId: Am
            }), this._persistActivation(Am), void this._clearActivationTimestamps([Am])
          }
          if (this._cancelEventToItems.has(mm)) {
            const Um = this._getMatchingItems(mm, Hm, pL);
            Um.length > 0 && (xm.info("cancel event matched, cancelling items", {
              event: mm,
              itemsToCancel: Um.map((mm => mm.id))
            }), this._deactivateItems(Um.map((mm => mm.id))), Um.forEach((mm => this._cancelPendingItem(mm.id))))
          }
          if (!this._eventToItems.has(mm)) return;
          xm.info("event name matched", {
            event: mm,
            eventPayload: Hm,
            items: this._eventToItems.get(mm)
          });
          const Dm = this._getMatchingItems(mm, Hm, sL);
          this._activateItems(Dm.map((mm => mm.id)))
        }
        onAction(mm) {
          this._actionToItems.has(mm) && this._activateItems(this._actionToItems.get(mm) || [])
        }
        _activateItems(mm) {
          var Hm, Um;
          if (0 === mm.length) return;
          const dm = !!(null === (Hm = this._instance) || void 0 === Hm || null === (Um = Hm.get_session_id) || void 0 === Um ? void 0 : Um.call(Hm)),
            xm = [];
          for (const Am of mm) dm && this._shouldPersistArmedActivation(Am) ? this._persistActivation(Am) && this._recordActivationTimestamp(Am) : xm.push(Am);
          xm.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...xm])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(mm) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Hm => Hm !== mm));
          const Hm = this._getPersistedActivatedIds();
          return !Hm.includes(mm) && (this._setActivatedItems([...Hm, mm]), this._stampActivationSession(), !0)
        }
        _deactivateItems(mm) {
          const Hm = new Set(mm);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((mm => !Hm.has(mm)));
          const Um = this._getRawPersistedActivatedIds(),
            dm = Um.filter((mm => !Hm.has(mm)));
          dm.length !== Um.length && (this._setActivatedItems(dm), 0 === dm.length && this._clearActivationSession()), this._clearActivationTimestamps(mm), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var mm;
            null === (mm = this._onActivationChanged) || void 0 === mm || mm.call(this)
          } catch (mm) {
            this._getLogger().error("Error while handling activated items change", mm)
          }
        }
        _getRawActivationTimestamps() {
          var mm;
          const Hm = this._getActivationTimestampsKey();
          if (!Hm) return {};
          const Um = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[Hm];
          return Um && "object" == typeof Um ? Um : {}
        }
        _recordActivationTimestamp(mm) {
          if (!this._getActivationTimestampsKey()) return;
          const Hm = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Mx(Mx({}, Hm), {}, {
            [mm]: Date.now()
          }))
        }
        _clearActivationTimestamps(mm) {
          if (!this._getActivationTimestampsKey()) return;
          const Hm = this._getRawActivationTimestamps(),
            Um = {};
          let dm = !1;
          for (const [xm, Am] of Object.entries(Hm)) mm.includes(xm) ? dm = !0 : Um[xm] = Am;
          dm && (QU(Um) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Um))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(mm) {
          if (!this._getPersistedActivatedIds().includes(mm)) return;
          const Hm = this._getRawActivationTimestamps()[mm];
          return jU(Hm) ? Hm : void 0
        }
        _getRawPersistedActivatedIds() {
          var mm;
          const Hm = this._getActivatedKey();
          return (null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[Hm]) || []
        }
        _getPersistedActivatedIds() {
          var mm, Hm, Um;
          const dm = this._getRawPersistedActivatedIds();
          if (0 === dm.length) return [];
          const xm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[this._getActivatedSessionKey()],
            Am = null === (Hm = this._instance) || void 0 === Hm || null === (Um = Hm.get_session_id) || void 0 === Um ? void 0 : Um.call(Hm);
          return Am && xm === Am ? dm : []
        }
        _stampActivationSession() {
          var mm, Hm;
          const Um = null === (mm = this._instance) || void 0 === mm || null === (Hm = mm.get_session_id) || void 0 === Hm ? void 0 : Hm.call(mm);
          Um && this._setActivatedSession(Um)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(mm) {
          var Hm;
          const Um = null === (Hm = this._instance) || void 0 === Hm || null === (Hm = Hm.persistence) || void 0 === Hm ? void 0 : Hm.props[this._getActivatedSessionKey()];
          if (Um && Um !== mm) {
            const mm = this._getRawPersistedActivatedIds(),
              Hm = this._getRawActivationTimestamps();
            mm.length > 0 && (this._setActivatedItems([]), mm.filter((mm => jU(Hm[mm]))).forEach((mm => this._cancelPendingItem(mm)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), mm.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((mm => !this._isItemPermanentlyIneligible(mm)))
        }
        dispose() {
          var mm, Hm, Um;
          null === (mm = this._sessionIdUnsubscribe) || void 0 === mm || mm.call(this), this._sessionIdUnsubscribe = void 0, null === (Hm = this._captureHookUnsubscribe) || void 0 === Hm || Hm.call(this), this._captureHookUnsubscribe = void 0, null === (Um = this._actionMatcher) || void 0 === Um || Um.dispose(), this._actionMatcher = void 0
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
      jb = class extends tb {
        constructor(mm, Hm) {
          super(mm, Hm)
        }
        _getActivatedKey() {
          return LH
        }
        _getActivatedSessionKey() {
          return FH
        }
        _getActivationTimestampsKey() {
          return hH
        }
        _writeActivationTimestamps(mm) {
          var Hm;
          null === (Hm = this._instance) || void 0 === Hm || null === (Hm = Hm.persistence) || void 0 === Hm || Hm.register({
            $surveys_activated_timestamps: mm
          })
        }
        _clearActivationTimestampsStore() {
          var mm;
          null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(mm) {
          var Hm;
          let Um;
          this._getItems((Hm => {
            Um = Hm.find((Hm => Hm.id === mm))
          }));
          const dm = null == Um || null === (Hm = Um.appearance) || void 0 === Hm ? void 0 : Hm.surveyPopupDelaySeconds;
          return jU(dm) && dm > 0
        }
        _getShownEventName() {
          return qL
        }
        _getItems(mm) {
          var Hm;
          null === (Hm = this._instance) || void 0 === Hm || Hm.getSurveys(mm)
        }
        _cancelPendingItem(mm) {
          var Hm;
          null === (Hm = this._instance) || void 0 === Hm || Hm.cancelPendingSurvey(mm)
        }
        _getLogger() {
          return bh
        }
        _setActivatedItems(mm) {
          var Hm;
          null === (Hm = this._instance) || void 0 === Hm || null === (Hm = Hm.persistence) || void 0 === Hm || Hm.register({
            $surveys_activated: mm
          })
        }
        _setActivatedSession(mm) {
          var Hm;
          null === (Hm = this._instance) || void 0 === Hm || null === (Hm = Hm.persistence) || void 0 === Hm || Hm.register({
            $surveys_activated_session: mm
          })
        }
        _clearActivatedSession() {
          var mm;
          null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(mm, Hm, Um) {
          var dm;
          if (mm === vL && !1 === (null == Um || null === (dm = Um.properties) || void 0 === dm ? void 0 : dm.$survey_completed)) return "ignore";
          let xm;
          return this._getItems((mm => {
            xm = mm.find((mm => mm.id === Hm))
          })), !xm || function(mm) {
            var Hm;
            return Hh(mm) && !!(null === (Hm = mm.conditions) || void 0 === Hm || null === (Hm = Hm.events) || void 0 === Hm ? void 0 : Hm.repeatedActivation) || "always" === mm.schedule
          }(xm) ? mm === qL ? "consume" : "ignore" : mm === qL ? "persist" : mm === cL || mm === vL ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Zb = class {
        constructor(mm) {
          this._instance = mm
        }
        initialize() {}
        get(mm) {
          if ("string" == typeof mm) return this._instance.get_property(mm);
          const Hm = {};
          for (const Um of mm) {
            const mm = this._instance.get_property(Um);
            qU(mm) || (Hm[Um] = mm)
          }
          return Hm
        }
        set(mm, Hm) {
          this._instance.register("string" == typeof mm ? {
            [mm]: Hm
          } : mm)
        }
        remove(mm) {
          "string" != typeof mm ? mm.forEach((mm => this._instance.unregister(mm))) : this._instance.unregister(mm)
        }
      },
      Cb = class {
        constructor(mm) {
          this._instance = mm
        }
        get() {
          const mm = this._instance.config;
          return {
            disableSurveys: mm.disable_surveys,
            cookielessMode: !!mm.cookieless_mode,
            advancedEnableSurveys: mm.advanced_enable_surveys,
            requestTimeoutMs: mm.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const mm = null == PU ? void 0 : PU.__PosthogExtensions__;
          if (!mm) return;
          const {
            generateSurveys: Hm,
            loadExternalDependency: Um
          } = mm;
          return {
            generateSurveys: Hm ? mm => Hm(this._instance, mm) : void 0,
            loadExternalDependency: Um ? mm => Um(this._instance, "surveys", mm) : void 0
          }
        }
        createEventReceiver(mm) {
          return new jb(this._instance, mm)
        }
        onMatchingConditionsChanged(mm) {
          const Hm = this._instance._addCaptureHook((Hm => {
              "$pageview" !== Hm && Hm !== qL && Hm !== cL && Hm !== vL || mm()
            })),
            Um = () => mm();
          wD(wH, "PHSurveyShown", Um);
          let dm = !1;
          const xm = this._instance.onFeatureFlags((() => {
            dm && mm()
          }));
          return dm = !0, () => {
            dm = !1, Hm(), xm(), null == wH || wH.removeEventListener("PHSurveyShown", Um)
          }
        }
      };
    const nb = (null == wH ? void 0 : wH.location) ? yP(wH.location.hash, "__posthog") || yP(location.hash, "state") : null,
      ob = "_postHogToolbarParams",
      zb = SD("[Toolbar]"),
      Jb = SD("[FeatureFlags]"),
      ub = SD("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Tb = "\" failed. Feature flags didn't load in time.",
      eb = [502, 504],
      Sb = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      rb = "connection_error",
      gb = mm => {
        const Hm = {};
        for (let Um = 0; mm.length > Um; Um++) Hm[mm[Um]] = !0;
        return Hm
      },
      yb = mm => {
        const Hm = {};
        for (const [Um, dm] of ED(mm || {})) dm && (Hm[Um] = dm);
        return Hm
      };
    var Eb = class {
      constructor(mm) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Jb, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const mm = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, mm && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var mm, Hm;
          const Um = this._refreshIntervalMs,
            dm = null !== (mm = this._dueRefreshIntervalMs) && void 0 !== mm ? mm : Um;
          qU(Um) || qU(dm) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Hm = this._lastRefreshAt) && void 0 !== Hm ? Hm : 0) < dm || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Um : Math.min(2 * dm, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var mm;
          "visible" === (null === (mm = this._document) || void 0 === mm ? void 0 : mm.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = mm
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(mm) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (mm) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = mm, this._logger = mm.logger.createLogger("[FeatureFlags]"), Kb(mm.kv.initialize(), (() => {
          this._initializingClient === mm && (this._initializingClient = void 0, this._client = mm, this._finishSetup(mm))
        }))
      }
      _finishSetup(mm) {
        var Hm;
        if (this._client === mm) return this._window && wD(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = mm.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Hm = this._crossTabPersistence) || void 0 === Hm ? void 0 : Hm.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var mm;
        const Hm = this._config.refreshIntervalMs,
          Um = !this._config.remoteRequestsDisabled && this._document && !qU(Hm) && Hm > 0 ? Hm : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Um), Um !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), qU(Um) || (this._refreshIntervalMs = Um, this._dueRefreshIntervalMs = Um, this._scheduleNextRefresh(), (null === (mm = this._document) || void 0 === mm ? void 0 : mm.addEventListener) && (wD(this._document, Mm, this._onVisibilityChange), rD(Sb, (mm => {
          wD(this._document, mm, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        qU(this._refreshIntervalMs) || (qU(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var mm, Hm;
        qU(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (mm = this._document) || void 0 === mm || null === (Hm = mm.removeEventListener) || void 0 === Hm || Hm.call(mm, "visibilitychange", this._onVisibilityChange), rD(Sb, (mm => {
          var Hm, Um;
          null === (Hm = this._document) || void 0 === Hm || null === (Um = Hm.removeEventListener) || void 0 === Um || Um.call(Hm, mm, this._onUserInteraction, {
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
        var mm, Hm, Um;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Pm"), this._settleReloads(this._activeReloads, "Pm"), this._client && (this._clearDebouncer(), null === (mm = this._dynamicProperties) || void 0 === mm || mm.dispose(), this._dynamicProperties = void 0, null === (Hm = this._crossTabPersistenceUnsubscribe) || void 0 === Hm || Hm.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Um = this._window) || void 0 === Um || Um.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(mm) {
        var Hm;
        return this._bootstrapState && mm in this._bootstrapState ? this._bootstrapState[mm] : null === (Hm = this._client) || void 0 === Hm ? void 0 : Hm.kv.get(mm)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var mm;
        return !qU(null === (mm = this._client) || void 0 === mm ? void 0 : mm.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(mm) {
        this._persist((() => {
          var Hm;
          return null === (Hm = this._client) || void 0 === Hm ? void 0 : Hm.kv.set(mm)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(mm, Hm, Um) {
        if (!this._crossTabPersistence || !mm.$enabled_feature_flags) return;
        const dm = this._prop("$enabled_feature_flags") || {},
          xm = mm.$enabled_feature_flags || {},
          Am = Hm.flags || Hm.featureFlags,
          Dm = Hm.flags ? Object.entries(Hm.flags).filter((mm => {
            let [, Hm] = mm;
            return !(null == Hm ? void 0 : Hm.failed)
          })).map((mm => {
            let [Hm] = mm;
            return Hm
          })) : [],
          Lm = !!Hm.errorsWhileComputingFlags && !!Hm.flags,
          km = Lm ? Dm : Um && !pU(Am) ? Object.keys(Am || {}) : Array.from(new Set([...Object.keys(dm), ...Object.keys(xm)])),
          Rm = this._prop("$feature_flag_payloads") || {},
          lm = mm.$feature_flag_payloads || {},
          Im = Lm || Um ? km : Array.from(new Set([...Object.keys(Rm), ...Object.keys(lm)])),
          sm = !Lm && !Um,
          pm = !!sm || km,
          Mm = !!sm || Im,
          Km = {
            [Bm]: pm,
            [am]: pm,
            [Nm]: Mm
          };
        mm.$feature_flag_details && (Km[Pm] = pm);
        for (const Bm of [hm, Fm, bm]) qU(mm[Bm]) || (Km[Bm] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Km)
      }
      _remove(mm) {
        this._persist((() => {
          var Hm;
          return null === (Hm = this._client) || void 0 === Hm ? void 0 : Hm.kv.remove(mm)
        }))
      }
      _persist(mm) {
        try {
          mm()
        } catch (mm) {
          this._logger.error("Failed to update feature flag persistence", mm)
        }
      }
      _rebuildEventProperties() {
        const mm = {};
        for (const dm of [Bm, Nm, hm, sm]) {
          const Hm = this._prop(dm);
          qU(Hm) || (mm[dm] = Hm)
        }
        this._baseEventProperties = mm;
        const Hm = Mx({}, mm),
          Um = this._prop(am);
        if (Um)
          for (const [dm, xm] of Object.entries(Um)) Hm[`$feature/${dm}`] = xm;
        this._eventPropertiesWithFlagValues = Hm
      }
      _isCacheStale() {
        const mm = this._config.cacheTtlMs;
        if (!mm || 0 >= mm) return !1;
        const Hm = this._prop(Fm);
        return "number" != typeof Hm || Date.now() - Hm > mm
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const mm = this._config.evaluationContexts;
        return (null == mm ? void 0 : mm.length) ? mm.filter((mm => {
          const Hm = mm && "string" == typeof mm && mm.trim().length > 0;
          return Hm || this._logger.error("Invalid evaluation context found:", mm, "Expected non-empty string"), Hm
        })) : []
      }
      _getValidFlagKeys() {
        const mm = this._config.flagKeys;
        if (!qU(mm)) return mm.filter((mm => {
          const Hm = mm && "string" == typeof mm && mm.trim().length > 0;
          return Hm || this._logger.error("Invalid flag key found:", mm, "Expected non-empty string"), Hm
        }))
      }
      initialize() {
        var mm, Hm;
        const Um = this._config,
          dm = null !== (mm = null === (Hm = Um.bootstrap) || void 0 === Hm ? void 0 : Hm.featureFlags) && void 0 !== mm ? mm : {};
        if (Object.keys(dm).length) {
          var xm, Am;
          const mm = null !== (xm = null === (Am = Um.bootstrap) || void 0 === Am ? void 0 : Am.featureFlagPayloads) && void 0 !== xm ? xm : {},
            Hm = Object.keys(dm).filter((mm => !qU(dm[mm]))).reduce(((mm, Hm) => (mm[Hm] = dm[Hm], mm)), {}),
            Dm = Object.keys(mm).filter((mm => Hm[mm])).reduce(((Hm, Um) => (Hm[Um] = mm[Um], Hm)), {});
          return this._receivedFeatureFlags({
            featureFlags: Hm,
            featureFlagPayloads: Dm
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(mm, Hm, Um) {
        var dm, xm;
        const Am = (null == Um ? void 0 : Um.merge) && null !== (dm = this._prop("$enabled_feature_flags")) && void 0 !== dm ? dm : {},
          Dm = (null == Um ? void 0 : Um.merge) && null !== (xm = this._prop("$feature_flag_payloads")) && void 0 !== xm ? xm : {},
          Bm = Mx(Mx({}, Am), mm),
          Pm = Mx(Mx({}, Dm), Hm),
          Lm = {};
        for (const [Fm, hm] of Object.entries(Bm)) Lm[Fm] = {
          key: Fm,
          enabled: lA(hm),
          variant: IA(hm),
          reason: void 0,
          metadata: qU(null == Pm ? void 0 : Pm[Fm]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Pm[Fm]
          }
        };
        this._receivedFeatureFlags({
          flags: Lm
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const mm = this._prop(Pm),
          Hm = this._prop(sm),
          Um = this._prop(pm);
        if (!Um && !Hm) return mm || {};
        const dm = yD({}, mm || {}),
          xm = [...new Set([...Object.keys(Um || {}), ...Object.keys(Hm || {})])];
        for (const Bm of xm) {
          var Am, Dm;
          const mm = dm[Bm],
            xm = null == Hm ? void 0 : Hm[Bm],
            Pm = qU(xm) ? null !== (Am = null == mm ? void 0 : mm.enabled) && void 0 !== Am && Am : !!xm,
            Lm = qU(xm) ? null == mm ? void 0 : mm.variant : "string" == typeof xm ? xm : void 0,
            Fm = null == Um ? void 0 : Um[Bm],
            hm = Mx(Mx({}, mm), {}, {
              enabled: Pm,
              variant: Pm ? null != Lm ? Lm : null == mm ? void 0 : mm.variant : void 0
            });
          Pm !== (null == mm ? void 0 : mm.enabled) && (hm.original_enabled = null == mm ? void 0 : mm.enabled), Lm !== (null == mm ? void 0 : mm.variant) && (hm.original_variant = null == mm ? void 0 : mm.variant), Fm && (hm.metadata = Mx(Mx({}, null == mm ? void 0 : mm.metadata), {}, {
            payload: Fm,
            original_payload: null == mm || null === (Dm = mm.metadata) || void 0 === Dm ? void 0 : Dm.payload
          })), dm[Bm] = hm
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: mm,
          overriddenPayloads: Um,
          finalDetails: dm
        }), this._override_warning = !0), dm
      }
      getAllFeatureFlags() {
        const mm = this.getFlagVariants(),
          Hm = this.getFlagPayloads();
        return Object.keys(mm).map((Um => {
          const dm = mm[Um];
          return {
            key: Um,
            enabled: lA(dm),
            variant: IA(dm),
            payload: RA(Hm[Um])
          }
        }))
      }
      getFlagVariants() {
        const mm = this._prop(am),
          Hm = this._prop(sm);
        if (!Hm) return mm || {};
        const Um = yD({}, mm || {}),
          dm = Object.keys(Hm);
        for (let xm = 0; dm.length > xm; xm++) Um[dm[xm]] = Hm[dm[xm]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: mm,
          overriddenFlags: Hm,
          finalFlags: Um
        }), this._override_warning = !0), Um
      }
      getFlagPayloads() {
        const mm = this._prop(Nm),
          Hm = this._prop(pm);
        if (!Hm) return mm || {};
        const Um = yD({}, mm || {}),
          dm = Object.keys(Hm);
        for (let xm = 0; dm.length > xm; xm++) Um[dm[xm]] = Hm[dm[xm]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: mm,
          overriddenPayloads: Hm,
          finalPayloads: Um
        }), this._override_warning = !0), Um
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((mm => {
          try {
            mm()
          } catch (mm) {
            this._logger.error("Error while running feature flags reloading callback", mm)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((mm => {
          this._pendingReloads.add(mm), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(mm, Hm) {
        mm.forEach((mm => mm({
          status: Hm
        }))), mm.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(mm) {
        return this._reloadingHandlers.push(mm), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Hm => Hm !== mm))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(mm) {
        this.$anon_distinct_id = mm
      }
      setReloadingPaused(mm) {
        this._reloadingDisabled = mm
      }
      resetFlagCallReported() {
        this._remove(lm)
      }
      _callFlagsEndpoint(mm) {
        var Hm;
        this._clearDebouncer();
        const Um = this._client;
        if (!Um || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const dm = {
          token: Um.projectToken,
          distinct_id: Um.distinctId,
          groups: Um.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Mx(Mx(Mx({}, Um.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Um.library.name,
            $lib_version: Um.library.version
          }),
          group_properties: this._prop(km),
          timezone: zP()
        };
        qU(Um.deviceId) || (dm.$device_id = Um.deviceId), ((null == mm ? void 0 : mm.disableFlags) || this._config.featureFlagsDisabled) && (dm.disable_flags = !0);
        const xm = this._getValidEvaluationEnvironments();
        xm.length && (dm.evaluation_contexts = xm);
        const Am = this._getValidFlagKeys();
        qU(Am) || (dm.flag_keys = Am);
        const Dm = this._config.onlyEvaluateSurveyFeatureFlags,
          Bm = "/flags/?v=2" + (Dm ? "&only_evaluate_survey_feature_flags=true" : ""),
          Pm = this._requestGeneration,
          Fm = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Fm, this._requestInFlight = !0;
        const hm = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          bm = mm => {
            var Hm, Um;
            const xm = null !== (Hm = mm.json) && void 0 !== Hm ? Hm : {},
              Am = 200 !== mm.statusCode;
            if (this._requestInFlight = !1, Pm !== this._requestGeneration) return void hm();
            if (this._trackStatusZeroReachability(mm.statusCode), Am || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), dm.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Fm, "skipped");
            this._flagsLoadedFromRemote = !Am;
            const Bm = [];
            mm.error ? Bm.push(mm.error instanceof Error && "AbortError" === mm.error.name ? "timeout" : mm.error instanceof Error ? rb : "unknown_error") : 200 !== mm.statusCode && Bm.push(`api_error_${mm.statusCode}`), xm.errorsWhileComputingFlags && Bm.push("errors_while_computing_flags");
            const bm = !!(null === (Um = xm.quotaLimited) || void 0 === Um ? void 0 : Um.includes("feature_flags"));
            bm && Bm.push("quota_limited"), this._set({
              [Lm]: Bm
            }), bm ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : dm.disable_flags || this._receivedFeatureFlags(xm, Am, {
              partialResponse: Dm
            }), this._settleReloads(Fm, dm.disable_flags ? "skipped" : Bm.length || !xm.flags && !xm.featureFlags ? "error" : "loaded"), hm()
          },
          am = mm => {
            this._requestInFlight = !1, Pm === this._requestGeneration ? (this._set({
              [Lm]: [rb]
            }), this._logger.error("Feature flag request failed", mm), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Fm, "error"), hm()) : hm()
          };
        let Rm = null !== (Hm = this._config.requestMaxRetries) && void 0 !== Hm ? Hm : 1;
        const lm = () => Rm > 0 && Pm === this._requestGeneration,
          Im = () => {
            if (Pm !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Fm, "skipped"), void hm();
            try {
              Um.sendRequest(Bm, {
                target: "flags",
                method: "POST",
                body: dm,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((mm => {
                if ((mm => eb.includes(mm.statusCode) || (mm => 0 === mm.statusCode && mm.error instanceof Error && "AbortError" === mm.error.name)(mm))(mm) && lm()) return Rm--, void setTimeout(Im, 500);
                bm(mm)
              })).catch(am)
            } catch (mm) {
              am(mm)
            }
          };
        Im()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return uP(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(mm) {
        this._consecutiveStatusZeroFailures = TP(mm, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Um;
        if (Hm.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + mm + Tb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const dm = this.getFeatureFlagResult(mm, Hm);
        return null !== (Um = null == dm ? void 0 : dm.variant) && void 0 !== Um ? Um : null == dm ? void 0 : dm.enabled
      }
      getFeatureFlagDetails(mm) {
        return this.getFlagsWithDetails()[mm]
      }
      getFeatureFlagPayload(mm) {
        const Hm = this.getFeatureFlagResult(mm, {
          send_event: !1
        });
        return null == Hm ? void 0 : Hm.payload
      }
      getFeatureFlagResult(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Hm.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + mm + Tb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Um = this.getFlagVariants(),
          dm = mm in Um,
          xm = Um[mm],
          Am = this.getFlagPayloads()[mm],
          Dm = String(xm),
          Bm = this._prop("$feature_flag_request_id") || void 0,
          Pm = this._prop("$feature_flag_evaluated_at") || void 0;
        let Lm, Fm = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var hm;
          const mm = null === (hm = this._client) || void 0 === hm || null === (hm = hm.session) || void 0 === hm ? void 0 : hm.sessionId,
            Hm = this._prop(Im);
          mm && mm !== Hm && (Fm = {}, Lm = mm)
        }
        if (!Hm.send_event && "send_event" in Hm) Lm && this._set({
          [lm]: Fm,
          [Im]: Lm
        });
        else if (mm in Fm && Fm[mm].includes(Dm)) Lm && this._set({
          [lm]: Fm,
          [Im]: Lm
        });
        else {
          var bm, am, km, Rm, Nm, sm, pm, Mm, Km, Qm, qm, cm, Xm;
          pU(Fm[mm]) ? Fm[mm].push(Dm) : Fm[mm] = [Dm], this._set(Mx({
            [lm]: Fm
          }, Lm ? {
            [Im]: Lm
          } : {}));
          const Hm = this.getFeatureFlagDetails(mm),
            Um = [...null !== (bm = this._prop("$feature_flag_errors")) && void 0 !== bm ? bm : []];
          qU(xm) && Um.push("flag_missing");
          const dm = {
            $feature_flag: mm,
            $feature_flag_response: xm,
            $feature_flag_payload: null != Am ? Am : null,
            $feature_flag_request_id: Bm,
            $feature_flag_evaluated_at: Pm,
            $feature_flag_bootstrapped_response: null !== (am = null === (km = this._config.bootstrap) || void 0 === km || null === (km = km.featureFlags) || void 0 === km ? void 0 : km[mm]) && void 0 !== am ? am : null,
            $feature_flag_bootstrapped_payload: null !== (Rm = null === (Nm = this._config.bootstrap) || void 0 === Nm || null === (Nm = Nm.featureFlagPayloads) || void 0 === Nm ? void 0 : Nm[mm]) && void 0 !== Rm ? Rm : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          qU(null == Hm || null === (sm = Hm.metadata) || void 0 === sm ? void 0 : sm.has_experiment) || (dm.$feature_flag_has_experiment = Hm.metadata.has_experiment), qU(null == Hm || null === (pm = Hm.metadata) || void 0 === pm ? void 0 : pm.version) || (dm.$feature_flag_version = Hm.metadata.version);
          const hm = null !== (Mm = null == Hm || null === (Km = Hm.reason) || void 0 === Km ? void 0 : Km.description) && void 0 !== Mm ? Mm : null == Hm || null === (Qm = Hm.reason) || void 0 === Qm ? void 0 : Qm.code;
          hm && (dm.$feature_flag_reason = hm), (null == Hm || null === (qm = Hm.metadata) || void 0 === qm ? void 0 : qm.id) && (dm.$feature_flag_id = Hm.metadata.id), qU(null == Hm ? void 0 : Hm.original_variant) && qU(null == Hm ? void 0 : Hm.original_enabled) || (dm.$feature_flag_original_response = qU(Hm.original_variant) ? Hm.original_enabled : Hm.original_variant), (null == Hm || null === (cm = Hm.metadata) || void 0 === cm ? void 0 : cm.original_payload) && (dm.$feature_flag_original_payload = null == Hm || null === (Xm = Hm.metadata) || void 0 === Xm ? void 0 : Xm.original_payload), Um.length && (dm.$feature_flag_error = Um.join(",")), this._captureFeatureFlagCalled(dm)
        }
        return dm ? {
          key: mm,
          enabled: !!xm,
          variant: "string" == typeof xm ? xm : void 0,
          payload: RA(Am)
        } : void 0
      }
      _captureFeatureFlagCalled(mm) {
        try {
          var Hm;
          null === (Hm = this._client) || void 0 === Hm || Hm.capture("$feature_flag_called", mm)
        } catch (mm) {
          this._logger.error("Failed to capture feature flag call", mm)
        }
      }
      getRemoteConfigPayload(mm, Hm) {
        this._getRemoteConfigPayload(mm, Hm)
      }
      _getRemoteConfigPayload(mm, Hm) {
        var Um = this;
        return EU((function*() {
          const dm = Um._client;
          if (!dm) return;
          const xm = {
              distinct_id: dm.distinctId,
              token: dm.projectToken,
              person_properties: {
                $lib: dm.library.name,
                $lib_version: dm.library.version
              }
            },
            Am = Um._getValidEvaluationEnvironments();
          Am.length && (xm.evaluation_contexts = Am);
          const Dm = Um._getValidFlagKeys();
          let Bm;
          qU(Dm) || (xm.flag_keys = Dm);
          try {
            var Pm;
            const Hm = null === (Pm = (yield dm.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: xm,
              compression: Um._config.compression,
              sentAt: "body",
              timeoutMs: Um._config.requestTimeoutMs
            })).json) || void 0 === Pm ? void 0 : Pm.featureFlagPayloads;
            Bm = (null == Hm ? void 0 : Hm[mm]) || void 0
          } catch (mm) {
            return void Um._logger.error("Remote config feature flag request failed", mm)
          }
          try {
            Hm(Bm)
          } catch (mm) {
            Um._logger.error("Remote config feature flag callback failed", mm)
          }
        }))()
      }
      isFeatureEnabled(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Hm.fresh && !this._flagsLoadedFromRemote) return Hm.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + mm + Tb), Hm.defaultValue;
        const Um = this.getFeatureFlag(mm, Hm);
        return qU(Um) ? Hm.defaultValue : !!Um
      }
      addFeatureFlagsHandler(mm) {
        this.featureFlagEventHandlers.push(mm)
      }
      removeFeatureFlagsHandler(mm) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Hm => Hm !== mm))
      }
      receivedFeatureFlags(mm, Hm, Um) {
        this._receivedFeatureFlags(mm, Hm, Um)
      }
      _receivedFeatureFlags(mm, Hm, Um) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const dm = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            xm = arguments.length > 4 ? arguments[4] : void 0,
            Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Jb;
          const Dm = ((mm, Hm) => {
              const Um = mm.flags;
              if (Um) {
                const Hm = Object.fromEntries(Object.keys(Um).map((mm => {
                    var Hm;
                    return [mm, null !== (Hm = Um[mm].variant) && void 0 !== Hm ? Hm : Um[mm].enabled]
                  }))),
                  dm = Object.fromEntries(Object.keys(Um).filter((mm => Um[mm].enabled)).filter((mm => {
                    var Hm;
                    return !qU(null === (Hm = Um[mm].metadata) || void 0 === Hm ? void 0 : Hm.payload)
                  })).map((mm => {
                    var Hm;
                    return [mm, null === (Hm = Um[mm].metadata) || void 0 === Hm ? void 0 : Hm.payload]
                  })));
                return Mx(Mx({}, mm), {}, {
                  featureFlags: Hm,
                  featureFlagPayloads: dm
                })
              }
              return mm.featureFlags && Hm.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), mm
            })(mm, Am),
            Lm = Dm.flags,
            km = Dm.featureFlags,
            Rm = Dm.featureFlagPayloads;
          if (!km) return;
          const lm = mm.requestId,
            Im = mm.evaluatedAt;
          if (pU(km)) {
            Am.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const mm = {};
            if (km)
              for (let Hm = 0; km.length > Hm; Hm++) mm[km[Hm]] = !0;
            return {
              [Bm]: km,
              [am]: mm,
              [bm]: !1
            }
          }
          let sm = km,
            pm = Rm,
            Mm = Lm;
          if (null == xm ? void 0 : xm.partialResponse) {
            const mm = Object.keys(sm),
              xm = pm || {};
            sm = Mx(Mx({}, Hm), sm), pm = Mx(Mx({}, Um), xm), mm.forEach((mm => {
              mm in xm || null == pm || delete pm[mm]
            })), Mm = Mx(Mx({}, dm), Mm)
          } else if (mm.errorsWhileComputingFlags)
            if (Lm) {
              const mm = new Set(Object.keys(Lm).filter((mm => {
                var Hm;
                return !(null === (Hm = Lm[mm]) || void 0 === Hm ? void 0 : Hm.failed)
              })));
              sm = Mx(Mx({}, Hm), Object.fromEntries(Object.entries(sm).filter((Hm => {
                let [Um] = Hm;
                return mm.has(Um)
              }))));
              const xm = Object.fromEntries(Object.entries(pm || {}).filter((Hm => {
                let [Um] = Hm;
                return mm.has(Um)
              })));
              pm = Mx(Mx({}, Um), xm), mm.forEach((mm => {
                mm in xm || null == pm || delete pm[mm]
              })), Mm = Mx(Mx({}, dm), Object.fromEntries(Object.entries(Mm || {}).filter((Hm => {
                let [Um] = Hm;
                return mm.has(Um)
              }))))
            } else sm = Mx(Mx({}, Hm), sm), pm = Mx(Mx({}, Um), pm), Mm = Mx(Mx({}, dm), Mm);
          return Mx(Mx({
            [Bm]: Object.keys(yb(sm)),
            [am]: sm || {},
            [Nm]: pm || {},
            [Pm]: Mm || {},
            [bm]: !0 === mm.minimalFlagCalledEvents
          }, lm ? {
            [hm]: lm
          } : {}), Im ? {
            [Fm]: Im
          } : {})
        }(mm, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Um, this._logger);
        if (dm)
          if (!1 === (null == Um ? void 0 : Um.persist)) {
            const mm = !qU(this._client.kv.get(am));
            this._bootstrapState = dm, mm || this._set(dm)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(dm, mm, !!(null == Um ? void 0 : Um.partialResponse)), this._set(dm);
        else Hm && this._fallBackToPersistedFlags();
        Hm || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Hm)
      }
      override(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: mm,
          suppressWarning: Hm
        })
      }
      overrideFeatureFlags(mm) {
        this._overrideFeatureFlags(mm)
      }
      _overrideFeatureFlags(mm) {
        if (this._client) {
          if (!1 === mm) return this._remove([sm, pm]), this._fireFeatureFlagsCallbacks(), void ub.info("All overrides cleared");
          if (pU(mm)) return this._set({
            [sm]: gb(mm)
          }), this._fireFeatureFlagsCallbacks(), void ub.info("Flag overrides set", {
            flags: mm
          });
          if (mm && "object" == typeof mm && ("flags" in mm || "payloads" in mm)) {
            var Hm;
            const Um = mm;
            this._override_warning = Boolean(null !== (Hm = Um.suppressWarning) && void 0 !== Hm && Hm);
            const dm = {},
              xm = Um.flags,
              Am = Um.payloads;
            return xm && (dm[sm] = pU(xm) ? gb(xm) : xm), Am && (dm[pm] = Am), Object.keys(dm).length && this._set(dm), !1 === xm && !1 === Am ? this._remove([sm, pm]) : !1 === xm ? this._remove(sm) : !1 === Am && this._remove(pm), this._fireFeatureFlagsCallbacks(), !1 === xm ? ub.info("Flag overrides cleared") : xm && ub.info("Flag overrides set", {
              flags: xm
            }), void(!1 === Am ? ub.info("Payload overrides cleared") : Am && ub.info("Payload overrides set", {
              payloads: Am
            }))
          }
          if (mm && "object" == typeof mm) return this._set({
            [sm]: mm
          }), this._fireFeatureFlagsCallbacks(), void ub.info("Flag overrides set", {
            flags: mm
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: mm
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(mm) {
        if (this.addFeatureFlagsHandler(mm), this._hasLoadedFlags) {
          const {
            flags: Hm,
            flagVariants: Um
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            mm(Hm, Um)
          } catch (mm) {
            this._logger.error("Error while running feature flags callback", mm)
          }
        }
        return () => this.removeFeatureFlagsHandler(mm)
      }
      updateEarlyAccessFeatureEnrollment(mm, Hm, Um) {
        var dm;
        const xm = (this._prop("$early_access_features") || []).find((Hm => Hm.flagKey === mm)),
          Am = {
            [`$feature_enrollment/${mm}`]: Hm
          },
          Dm = {
            $feature_flag: mm,
            $feature_enrollment: Hm,
            $set: Am
          };
        xm && (Dm.$early_access_feature_name = xm.name), Um && (Dm.$feature_enrollment_stage = Um);
        const Pm = Mx(Mx({}, this.getFlagVariants()), {}, {
          [mm]: Hm
        });
        null === (dm = this._crossTabPersistence) || void 0 === dm || dm.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [mm],
          $enabled_feature_flags: [mm],
          $stored_person_properties: Object.keys(Am)
        }), this._set({
          [Bm]: Object.keys(yb(Pm)),
          [am]: Pm,
          [Rm]: Mx(Mx({}, this._prop("$stored_person_properties") || {}), Am)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Lm;
          null === (Lm = this._client) || void 0 === Lm || Lm.capture("$feature_enrollment_update", Dm)
        } catch (mm) {
          this._logger.error("Failed to capture early access feature enrollment", mm)
        }
      }
      getEarlyAccessFeatures(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = arguments.length > 2 ? arguments[2] : void 0;
        const dm = this._prop(Dm);
        !dm || Hm ? this._getEarlyAccessFeatures(mm, Um) : mm(dm)
      }
      _getEarlyAccessFeatures(mm, Hm) {
        var Um = this;
        return EU((function*() {
          const dm = Um._client;
          if (!dm) return;
          const xm = Hm ? `&${Hm.map((mm=>`stage=${mm}`)).join("&")}` : "";
          let Am;
          try {
            const mm = yield dm.sendRequest(`/api/early_access_features/?token=${dm.projectToken}${xm}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!mm.json) return;
            Am = mm.json.earlyAccessFeatures, Um._set({
              [Dm]: Am
            })
          } catch (mm) {
            return void Um._logger.error("Early access feature request failed", mm)
          }
          try {
            mm(Am)
          } catch (mm) {
            Um._logger.error("Early access feature callback failed", mm)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const mm = this.getFlags(),
          Hm = this.getFlagVariants();
        return {
          flags: mm.filter((mm => Hm[mm])),
          flagVariants: Object.keys(Hm).filter((mm => Hm[mm])).reduce(((mm, Um) => (mm[Um] = Hm[Um], mm)), {})
        }
      }
      _fireFeatureFlagsCallbacks(mm) {
        this._rebuildEventProperties();
        const {
          flags: Hm,
          flagVariants: Um
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((dm => {
          try {
            dm(Hm, Um, {
              errorsLoading: mm
            })
          } catch (mm) {
            this._logger.error("Error while running feature flags callback", mm)
          }
        }))
      }
      setPersonPropertiesForFlags(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(mm, Hm)
      }
      _setPersonPropertiesForFlags(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Um = this._prop("$stored_person_properties") || {},
          dm = (null == mm ? void 0 : mm.$set) || ((null == mm ? void 0 : mm.$set_once) ? {} : mm),
          xm = null == mm ? void 0 : mm.$set_once,
          Am = {};
        if (xm)
          for (const Dm in xm)({}).hasOwnProperty.call(xm, Dm) && (Dm in Um || (Am[Dm] = xm[Dm]));
        this._set({
          [Rm]: Mx(Mx(Mx({}, Um), Am), dm)
        }), Hm && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Um = Mx({}, this._prop("$stored_person_properties") || {});
        mm.forEach((mm => {
          delete Um[mm]
        })), this._set({
          [Rm]: Um
        }), Hm && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Rm), mm && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Um = this._prop("$stored_group_properties") || {},
          dm = Mx({}, Um);
        for (const xm of Object.keys(mm)) dm[xm] = Mx(Mx({}, Um[xm]), mm[xm]);
        this._set({
          [km]: dm
        }), Hm && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(mm) {
        if (mm) {
          const Hm = this._prop("$stored_group_properties") || {};
          this._set({
            [km]: Mx(Mx({}, Hm), {}, {
              [mm]: {}
            })
          })
        } else this._remove(km)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Pm"), this._settleReloads(this._activeReloads, "Pm"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Vb = SD("[FeatureFlags]");
    var Wb = class {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(mm, Hm)
      }
      update(mm, Hm) {
        this._snapshot = ((mm, Hm) => {
          var Um, dm, xm, Am, Dm, Bm, Pm, Lm;
          return {
            bootstrap: {
              featureFlags: null !== (Um = null === (dm = mm.bootstrap) || void 0 === dm ? void 0 : dm.featureFlags) && void 0 !== Um ? Um : void 0,
              featureFlagPayloads: null !== (xm = null === (Am = mm.bootstrap) || void 0 === Am ? void 0 : Am.featureFlagPayloads) && void 0 !== xm ? xm : void 0
            },
            remoteRequestsDisabled: Hm,
            featureFlagsDisabled: !!mm.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!mm.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!mm.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: mm.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Dm = mm.remote_config_refresh_interval_ms) && void 0 !== Dm ? Dm : 3e5,
            idleRefreshBackoff: qU(mm.remote_config_refresh_interval_ms),
            requestTimeoutMs: mm.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Bm = mm.feature_flag_request_max_retries) && void 0 !== Bm ? Bm : 1),
            compression: mm.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Pm = null !== (Lm = mm.evaluation_contexts) && void 0 !== Lm ? Lm : mm.evaluation_environments) && void 0 !== Pm ? Pm : [],
            flagKeys: pU(mm.flag_keys) ? mm.flag_keys : void 0
          }
        })(mm, Hm), !mm.evaluation_environments || mm.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Vb.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), qU(mm.flag_keys) || pU(mm.flag_keys) || Vb.error("Invalid flag_keys found:", mm.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Ob = mm => uU(mm) && ("RangeError" === mm.name && 0 === mm.message.indexOf("Maximum call stack size exceeded") || "InternalError" === mm.name && "too much recursion" === mm.message),
      fb = SD("[Error tracking]"),
      Gb = "webkit-masked-url:",
      wb = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Yb = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Gb],
      ib = ["__firefox__", "__gCrWeb"],
      ma = "Refusing to render web experiment since the viewer is a likely bot",
      Ha = {
        icontains: (mm, Hm) => Hm.toLowerCase().indexOf(mm.toLowerCase()) > -1,
        not_icontains: (mm, Hm) => -1 === Hm.toLowerCase().indexOf(mm.toLowerCase()),
        regex: (mm, Hm) => Uh(Hm, mm),
        not_regex: (mm, Hm) => !Uh(Hm, mm),
        exact: (mm, Hm) => Hm === mm,
        is_not: (mm, Hm) => Hm !== mm
      },
      Ua = SD("[Conversations]"),
      da = "Conversations not available yet.";

    function xa(mm, Hm) {
      var Um, dm, xm, Am, Dm, Bm, Pm;
      const Lm = null !== (Um = null == mm ? void 0 : mm.flushIntervalMs) && void 0 !== Um ? Um : 3e3,
        Fm = null !== (dm = null == mm ? void 0 : mm.maxBufferSize) && void 0 !== dm ? dm : 100,
        hm = (null == Hm ? void 0 : Hm.consoleCapture) ? void 0 : null !== (xm = null == mm ? void 0 : mm.maxLogsPerInterval) && void 0 !== xm ? xm : 1e3,
        bm = qU(hm) ? Math.max(Fm, 2048) : Math.max(Fm, hm),
        am = Mx(Mx({}, function() {
          let mm = "",
            Hm = "";
          try {
            var Um;
            const dm = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              xm = null == dm || null === (Um = dm.navigator) || void 0 === Um ? void 0 : Um.userAgent;
            xm && ([mm, Hm] = Yd(xm))
          } catch (mm) {}
          return function(mm, Hm) {
            const Um = function(mm) {
              if (mm) return {}.hasOwnProperty.call(KD, mm) ? KD[mm] : mm
            }(mm);
            return Mx(Mx({}, Um ? {
              "os.name": Um
            } : {}), Hm ? {
              "os.version": Hm
            } : {})
          }(mm, Hm)
        }()), null == mm ? void 0 : mm.resourceAttributes);
      return {
        serviceName: null !== (Am = null !== (Dm = null == am ? void 0 : am["service.name"]) && void 0 !== Dm ? Dm : null == mm ? void 0 : mm.serviceName) && void 0 !== Am ? Am : null == Hm ? void 0 : Hm.serviceNameDefault,
        serviceVersion: null !== (Bm = null == am ? void 0 : am["service.version"]) && void 0 !== Bm ? Bm : null == mm ? void 0 : mm.serviceVersion,
        environment: null !== (Pm = null == am ? void 0 : am["deployment.environment"]) && void 0 !== Pm ? Pm : null == mm ? void 0 : mm.environment,
        resourceAttributes: am,
        beforeSend: null == mm ? void 0 : mm.beforeSend,
        flushIntervalMs: Lm,
        maxBufferSize: Fm,
        maxQueueSize: bm,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Lm,
        maxLogsPerInterval: hm,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Aa = ["debug", "log", "warn", "error", "info"],
      Da = mm => {
        for (; null == mm ? void 0 : mm.__rrweb_original__;) mm = mm.__rrweb_original__;
        return mm
      },
      Ba = "console",
      Pa = "__posthogHandledLogsRequestError",
      La = (mm, Hm) => {
        const Um = mm instanceof Error ? mm : new Error(Hm);
        return Um[Pa] = !0, Um
      },
      Fa = mm => !!mm && "object" == typeof mm && !0 === mm[Pa];
    var ha = class {
      get _coreLogger() {
        var mm = this;
        return Mx(Mx({}, this._logger), {}, {
          error: function() {
            for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
            Um.some(Fa) || mm._logger.error(...Um)
          }
        })
      }
      constructor(mm, Hm) {
        var Um;
        this._configSource = mm, this._getSdkContext = Hm, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = SD("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var mm, Hm;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (mm = this._core) || void 0 === mm || mm.onReconnect(), null === (Hm = this._consoleCore) || void 0 === Hm || Hm.onReconnect())
        }, this._isLogsEnabled = !!(null === (Um = mm.get()) || void 0 === Um ? void 0 : Um.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (dm) {
            this._window = void 0
          }
          this._window && (wD(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(mm, Hm, Um, dm) {
        this._listenForReconnect();
        const xm = xa(this._configSource.get(), Um);
        return [new nD(this._createHost(mm, Hm), xm, this._coreLogger, (() => this._getSdkContext()), (mm => mm()), void 0, dm), xm]
      }
      _getCore() {
        const mm = this._configSource.get();
        var Hm;
        return this._core && this._resolvedFrom === mm || (null === (Hm = this._core) || void 0 === Hm || Hm.reset(), this._resolvedFrom = mm, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (mm => {
          this._queue = mm
        }))), this._core
      }
      _getConsoleCore() {
        const mm = this._configSource.get();
        var Hm;
        return this._consoleCore && this._consoleResolvedFrom === mm || (null === (Hm = this._consoleCore) || void 0 === Hm || Hm.reset(), this._consoleResolvedFrom = mm, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (mm => {
          this._consoleQueue = mm
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Ba)), this._consoleCore
      }
      setup(mm) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = mm, this._logger = mm.logger.createLogger("[logs]"), Kb(mm.kv.initialize(), (() => {
          this._disposed || this._finishSetup(mm)
        }))
      }
      _finishSetup(mm) {
        var Hm;
        this._listenForReconnect(), (null === (Hm = this._configSource.get()) || void 0 === Hm ? void 0 : Hm.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && mm.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Um = !1;
        const dm = mm.onRemoteConfig((mm => {
          var Hm;
          Um = mm.ok && !0 === (null === (Hm = mm.config.logs) || void 0 === Hm ? void 0 : Hm.captureConsoleLogs), this.onRemoteConfig(mm)
        }));
        this._disposed ? dm.dispose() : (this._remoteConfigSubscription = dm, Um || this.loadIfEnabled())
      }
      dispose() {
        var mm, Hm, Um, dm, xm, Am, Dm;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Hm = this._window) || void 0 === Hm || Hm.removeEventListener("online", this._onReconnect), null === (Um = this._consoleLogsDispose) || void 0 === Um || Um.call(this), this._consoleLogsDispose = void 0, null === (dm = this._core) || void 0 === dm || dm.clearQueue(), null === (xm = this._consoleCore) || void 0 === xm || xm.clearQueue(), null === (Am = this._core) || void 0 === Am || Am.reset(), null === (Dm = this._consoleCore) || void 0 === Dm || Dm.reset())
      }
      onRemoteConfig(mm) {
        var Hm, Um;
        if (this._disposed) return;
        const dm = mm.ok ? null === (Hm = mm.config.logs) || void 0 === Hm ? void 0 : Hm.captureConsoleLogs : void 0;
        tU(dm) ? this._stopRecorderStartedByPersistedHint() : (null === (Um = this._client) || void 0 === Um || Um.kv.set(this._configSource.captureHintKey, !!dm), dm ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var mm, Hm, Um, dm;
        this._stopConsoleRecorder(), null === (mm = this._core) || void 0 === mm || mm.clearQueue(), this._queue = [], null === (Hm = this._core) || void 0 === Hm || Hm.reset(), null === (Um = this._consoleCore) || void 0 === Um || Um.clearQueue(), this._consoleQueue = [], null === (dm = this._consoleCore) || void 0 === dm || dm.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(mm) {
        !this._disposed && this._client && this._getCore().captureLog(mm)
      }
      captureConsoleLog(mm) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(mm)
      }
      captureBufferedConsoleLog(mm, Hm, Um) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(mm, {
          context: Hm,
          occurredAtMs: Um
        })
      }
      _onOptOut() {
        var mm;
        this._stopConsoleRecorder(), null === (mm = this._consoleCore) || void 0 === mm || mm.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var mm, Hm = this;
        if (this._isRecordingConsole || !(null === (mm = this._window) || void 0 === mm ? void 0 : mm.console)) return;
        const Um = xa(this._configSource.get()).maxBufferSize;
        let dm = !0;
        this._consoleRecorderUnpatchers.push((() => {
          dm = !1
        }));
        for (const xm of Aa) {
          let Am;
          try {
            Am = Da(this._window.console[xm])
          } catch (mm) {
            continue
          }
          Am && this._consoleRecorderUnpatchers.push(xb(this._window.console, xm, (mm => {
            const Dm = function() {
              for (var Am = arguments.length, Dm = new Array(Am), Bm = 0; Bm < Am; Bm++) Dm[Bm] = arguments[Bm];
              try {
                dm && Hm._recordConsoleEntry(xm, Dm, Um)
              } catch (xm) {}
              return mm.apply(Hm._window.console, Dm)
            };
            return Dm.__rrweb_original__ = Am, Dm
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(mm, Hm, Um) {
        var dm;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Hm.length)
          if (null === (dm = this._client) || void 0 === dm ? void 0 : dm.canCapture) {
            if (Um > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: mm,
                  args: Hm,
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
          for (const mm of this._consoleRecorderUnpatchers) mm();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const mm = this._consoleBuffer;
        return this._stopConsoleRecorder(), mm
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (mm, Hm) => this.captureLog({
            body: mm,
            level: "trace",
            attributes: Hm
          }),
          debug: (mm, Hm) => this.captureLog({
            body: mm,
            level: "debug",
            attributes: Hm
          }),
          info: (mm, Hm) => this.captureLog({
            body: mm,
            level: "info",
            attributes: Hm
          }),
          warn: (mm, Hm) => this.captureLog({
            body: mm,
            level: "warn",
            attributes: Hm
          }),
          error: (mm, Hm) => this.captureLog({
            body: mm,
            level: "error",
            attributes: Hm
          }),
          fatal: (mm, Hm) => this.captureLog({
            body: mm,
            level: "fatal",
            attributes: Hm
          })
        }), this._capture_logger
      }
      flushLogs(mm) {
        this._client && (mm ? this._flushViaTransport(mm) : (this._core && this._core.flush().catch((mm => this._logFlushError(mm))), this._consoleCore && this._consoleCore.flush().catch((mm => this._logFlushError(mm)))))
      }
      flush() {
        var mm = this;
        return EU((function*() {
          var Hm, Um;
          const dm = null === (Hm = mm._core) || void 0 === Hm ? void 0 : Hm.flush().catch((Hm => mm._logFlushError(Hm))),
            xm = null === (Um = mm._consoleCore) || void 0 === Um ? void 0 : Um.flush().catch((Hm => mm._logFlushError(Hm)));
          yield dm, yield xm
        }))()
      }
      _logFlushError(mm) {
        Fa(mm) || this._logger.error("PostHog logs flush failed:", mm)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const mm = this._getConsoleLoader();
        if (mm) {
          this._isLoading = !0;
          try {
            mm(((mm, Hm) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (mm || !Hm) this._logger.error("Could not load logs script", mm), this._stopConsoleRecorder();
                else {
                  const mm = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Hm.initialize(this._client), this._isLoaded = !0, mm.length > 0 && Hm.replay(this._client, mm)
                }
            }))
          } catch (mm) {
            throw this._isLoading = !1, mm
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(mm, Hm) {
        const Um = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Um.canCapture
          },
          getPersistedProperty: Hm => Hm === LU.LogsQueue ? mm() : void 0,
          setPersistedProperty(mm, Um) {
            mm === LU.LogsQueue && Hm(null != Um ? Um : [])
          },
          _sendLogsBatch: mm => this._sendLogsBatch(mm),
          getLibraryId: () => Um.library.name,
          getLibraryVersion: () => Um.library.version
        }
      }
      _sendLogsBatch(mm) {
        return new Promise((Hm => {
          if (uP(this._consecutiveStatusZeroFailures, 3)) return void Hm({
            kind: "fatal",
            error: La(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Um = !1;
          const dm = mm => {
              Um || (Um = !0, clearTimeout(xm), Hm(mm))
            },
            xm = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), dm({
                kind: "retry-later",
                error: La(void 0, "logs request timed out")
              })
            }), 9e4),
            Am = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: mm,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((mm => {
            var Hm;
            const Um = mm.statusCode;
            this._trackEndpointReachability(Um, Am), Um >= 200 && 300 > Um ? dm({
              kind: "ok"
            }) : 413 === Um ? dm({
              kind: "too-large"
            }) : 0 !== Um && 408 !== Um && 429 !== Um && 500 > Um ? dm({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Um}`)
            }) : 0 === Um ? (mm.error || this._logger.warn("Logs request failed before receiving an HTTP response"), dm({
              kind: "retry-later",
              error: La(mm.error, "logs request failed before receiving an HTTP response")
            })) : dm({
              kind: "retry-later",
              error: null !== (Hm = mm.error) && void 0 !== Hm ? Hm : new Error(`logs request failed with status ${Um}`)
            })
          }), (mm => {
            dm({
              kind: "retry-later",
              error: mm
            })
          }))
        }))
      }
      _trackEndpointReachability(mm, Hm) {
        (0 !== mm || Hm) && (this._consecutiveStatusZeroFailures = TP(mm, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(mm) {
        this._queue.length > 0 && this._drainQueueViaTransport(mm, this._queue, this._resolvedConfig, this._client.library.name, (mm => {
          this._queue = mm
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(mm, this._consoleQueue, this._consoleResolvedConfig, Ba, (mm => {
          this._consoleQueue = mm
        }))
      }
      _drainQueueViaTransport(mm, Hm, Um, dm, xm) {
        if (0 === Hm.length) return;
        const Am = Hm.map((mm => mm.record));
        xm([]);
        const Dm = tD(Am, XD(Um, this._client.library.name, this._client.library.version), dm, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Dm,
          compression: "best-available",
          transport: mm,
          timeoutMs: 6e4
        }).catch((mm => this._logFlushError(mm)))
      }
    };
    const ba = SD("[NetworkMetrics]"),
      aa = () => {
        var mm;
        return (null == wH || null === (mm = wH.performance) || void 0 === mm ? void 0 : mm.now) ? wH.performance.now() : Date.now()
      },
      ka = {
        "http:": 80,
        "https:": 443
      },
      Ra = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      la = (mm, Hm) => {
        var Um;
        const dm = String(Hm);
        return {
          method: String(mm).toUpperCase(),
          url: (null === (Um = SP(dm)) || void 0 === Um ? void 0 : Um.href) || dm
        }
      },
      Ia = function(mm, Hm, Um, dm, xm, Am) {
        let Dm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Bm, Pm;
          const Lm = xm();
          if (!Lm) return;
          const Fm = Um || void 0,
            hm = aa() - dm,
            bm = SP(Hm.url);
          if (bm && "http:" !== bm.protocol && "https:" !== bm.protocol) return;
          const am = {
              url: (null == bm ? void 0 : bm.href) || Hm.url,
              method: Hm.method
            },
            km = MU(Lm.name) ? Lm.name(am) : cU(Lm.name) ? Lm.name : "http.client.request.duration";
          if (!km) return;
          const Rm = Dm && !Fm ? void 0 : ((mm, Hm) => mm ? 400 > mm ? void 0 : String(mm) : (null == Hm ? void 0 : Hm.name) || "_OTHER")(Fm, Am),
            lm = Mx(Mx(Mx(Mx(Mx({}, (mm => {
              const Hm = Ra.has(mm) ? mm : "_OTHER";
              return Mx({
                "http.request.method": Hm
              }, "_OTHER" === Hm && mm !== Hm ? {
                "http.request.method_original": mm
              } : {})
            })(am.method)), bm ? (mm => {
              return {
                "server.address": mm.hostname.startsWith("[") && mm.hostname.endsWith("]") ? mm.hostname.slice(1, -1) : mm.hostname,
                "server.port": Number(mm.port) || ka[mm.protocol],
                "url.scheme": mm.protocol.slice(0, -1),
                "url.template": (Hm = mm.pathname, Hm.split("/").map((mm => (mm => /^\d+$/.test(mm) || mm.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(mm))(mm) ? ":id" : mm)).join("/"))
              };
              var Hm
            })(bm) : {}), Fm ? {
              "http.response.status_code": Fm
            } : {}), Rm ? {
              "error.type": Rm
            } : {}), null === (Bm = Lm.attributes) || void 0 === Bm ? void 0 : Bm.call(Lm, am, {
              status: Fm,
              durationMs: hm
            }));
          null === (Pm = mm.metrics) || void 0 === Pm || Pm.histogram(km, hm, {
            unit: "ms",
            attributes: lm
          })
        } catch (mm) {
          ba.error("Failed to record network metric", mm)
        }
      },
      Na = () => {},
      sa = (mm, Hm) => MU(null == wH ? void 0 : wH.fetch) ? xb(wH, "fetch", (Um => function() {
        for (var dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
        const Dm = aa(),
          Bm = Um.apply(this, xm);
        if (!Hm()) return Bm;
        try {
          var Pm, Lm, Fm;
          const [Um, dm] = xm, Am = la(null !== (Pm = null !== (Lm = null == dm ? void 0 : dm.method) && void 0 !== Lm ? Lm : null == Um ? void 0 : Um.method) && void 0 !== Pm ? Pm : "GET", null !== (Fm = null == Um ? void 0 : Um.url) && void 0 !== Fm ? Fm : Um);
          return Bm.then((Um => (Ia(mm, Am, null == Um ? void 0 : Um.status, Dm, Hm, void 0, !0), Um)), (Um => {
            throw Ia(mm, Am, void 0, Dm, Hm, Um), Um
          }))
        } catch (mm) {
          return ba.error("Failed to observe fetch", mm), Bm
        }
      })) : Na,
      pa = (mm, Hm) => {
        var Um;
        const dm = null == wH || null === (Um = wH.XMLHttpRequest) || void 0 === Um ? void 0 : Um.prototype;
        if (!dm) return Na;
        const xm = new WeakMap,
          Am = xb(dm, "open", (mm => function() {
            for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
            try {
              (() => pF.has(this))() || xm.set(this, la(Um[0], Um[1]))
            } catch (mm) {
              ba.error("Failed to observe XHR open", mm)
            }
            return mm.apply(this, Um)
          })),
          Dm = xb(dm, "send", (Um => function() {
            let dm;
            try {
              const Um = xm.get(this);
              if (Um && Hm()) {
                const xm = aa();
                dm = () => {
                  this.removeEventListener("loadend", dm), Ia(mm, Um, this.status, xm, Hm)
                }, wD(this, "loadend", dm)
              }
            } catch (mm) {
              ba.error("Failed to observe XHR send", mm)
            }
            try {
              for (var Am = arguments.length, Dm = new Array(Am), Bm = 0; Bm < Am; Bm++) Dm[Bm] = arguments[Bm];
              return Um.apply(this, Dm)
            } catch (mm) {
              throw dm && this.removeEventListener("loadend", dm), mm
            }
          }));
        return () => {
          Am(), Dm()
        }
      },
      Ma = new WeakMap,
      Ka = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Qa = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function qa(mm) {
      if (mm) return !0 === mm ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== mm.intent,
        model: !1 !== mm.model
      }
    }

    function ca(mm, Hm) {
      return {}.hasOwnProperty.call(mm, Hm)
    }

    function va(mm, Hm) {
      const Um = Object.create(mm);
      return Hm && Object.defineProperty(Um, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Hm
      }), Um
    }

    function Xa(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!cU(mm)) return;
      const dm = mm.trim();
      return dm ? (Um ? function(mm, Hm) {
        return function(mm) {
          return mm.length >= 10240 && (ZA.test(mm) || function(mm) {
            const Hm = oA.exec(mm);
            if (!Hm) return !1;
            let Um;
            try {
              Um = decodeURIComponent(mm.slice(Hm[0].length))
            } catch (mm) {
              return !1
            }
            return zA.test(Um.replace(/[\r\n]/g, ""))
          }(mm) || nA.test(mm) && CA.test(mm))
        }(mm) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(mm, Hm, Um) {
          const dm = 4 * Um.maxStringLength;
          if (mm.length > dm) {
            const xm = Hm(mm.slice(0, function(mm, Hm) {
              let Um = Hm;
              for (; Um > 0 && !eA.test(mm[Um - 1]);) Um--;
              return Um
            }(mm, dm)));
            if (xm.length >= 2 * Um.maxStringLength) return xm + Um.truncationSuffix
          }
          return Hm(mm)
        }(mm, (mm => function(mm) {
          return FD(mm, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(mm) {
          let Hm = mm.replace(WA, " ");
          return Hm = Hm.replace(OA, jA), Hm = Hm.replace(fA, jA), Hm = Hm.replace(GA, `$1${jA}`), Hm = Hm.replace(YA, aD), Hm = Hm.replace(wA, jA), Hm = Hm.replace(mD, `$1${jA}`), Hm = Hm.replace(HD, `$1${jA}`), Hm
        }(hD(mm)))), Hm)
      }(dm, Qa) : dm).slice(0, Hm) : void 0
    }

    function ta(mm) {
      try {
        return KU(mm) && !0 === mm.isError
      } catch (mm) {
        return !1
      }
    }
    const ja = {
        featureFlags: class extends Eb {
          constructor(mm) {
            const Hm = new Wb(mm.config, mm._shouldDisableFlags());
            super(Hm), this.name = ph, this._instance = mm, this._mutableConfigSource = Hm
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(mm, Hm) {
            this._mutableConfigSource.update(mm, Hm), this._onConfigUpdated()
          }
        }
      },
      Za = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var mm;
            return !!(null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm ? void 0 : mm.isStarted)
          }
          get status() {
            var mm, Hm;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (mm = null === (Hm = this._lazyLoadedSessionRecording) || void 0 === Hm ? void 0 : Hm.status) && void 0 !== mm ? mm : this._recordingStatus
          }
          constructor(mm) {
            if (this._instance = mm, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = hb, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var mm, Hm;
                if (!(null == mU ? void 0 : mU.visibilityState) || "visible" === mU.visibilityState) return !0;
                const Um = null == wH || null === (mm = wH.performance) || void 0 === mm || null === (Hm = mm.getEntriesByType) || void 0 === Hm ? void 0 : Hm.call(mm, "visibility-state");
                return !(null == Um ? void 0 : Um.length) || Um.some((mm => "visible" === mm.name))
              })(), this._onVisibilityChange = () => {
                var mm, Hm;
                "visible" === (null == mU ? void 0 : mU.visibilityState) && (this._documentWasEverVisible = !0, null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || null === (Hm = mm.setDocumentWasEverVisible) || void 0 === Hm || Hm.call(mm, !0))
              }, !this._instance.sessionManager) throw ab.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == mU ? void 0 : mU.addEventListener) && wD(mU, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: mm = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Hm;
            this._sessionRecordingDisposed = !0, null == mU || null === (Hm = mU.removeEventListener) || void 0 === Hm || Hm.call(mU, "visibilitychange", this._onVisibilityChange), mm ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var mm;
            const Hm = !!(null === (mm = this._instance.get_property("$session_recording_remote_config")) || void 0 === mm ? void 0 : mm.enabled),
              Um = !this._config.disable_session_recording,
              dm = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return wH && Hm && Um && !dm
          }
          startIfEnabledOrStop(mm) {
            var Hm;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Hm = this._lazyLoadedSessionRecording) || void 0 === Hm ? void 0 : Hm.isStarted)) return;
            const Um = !qU(Object.assign) && !qU(Array.from);
            this._isRecordingEnabled && Um ? (this._lazyLoadAndStart(mm), ab.info("starting")) : (this._recordingStatus = hb, this.stopRecording())
          }
          _lazyLoadAndStart(mm) {
            var Hm, Um;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = bb), (null == PU || null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm || null === (Hm = Hm.rrweb) || void 0 === Hm ? void 0 : Hm.record) && (null === (Um = PU.__PosthogExtensions__) || void 0 === Um ? void 0 : Um.initSessionRecording)) this._onScriptLoaded(mm);
              else {
                var dm, xm;
                const Hm = this._instance.sessionManager;
                null === (dm = PU.__PosthogExtensions__) || void 0 === dm || null === (xm = dm.loadExternalDependency) || void 0 === xm || xm.call(dm, this._instance, this._scriptName, (Um => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Hm) return Um ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), ab.error("could not load recorder", Um)) : void this._onScriptLoaded(mm);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var mm, Hm;
            null === (mm = this._persistFlagsOnSessionListener) || void 0 === mm || mm.call(this), this._persistFlagsOnSessionListener = void 0, null === (Hm = this._lazyLoadedSessionRecording) || void 0 === Hm || Hm.stop()
          }
          _discardRecording() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Hm, Um;
            null === (Hm = this._persistFlagsOnSessionListener) || void 0 === Hm || Hm.call(this), this._persistFlagsOnSessionListener = void 0, null === (Um = this._lazyLoadedSessionRecording) || void 0 === Um || Um.discard({
              discardProducerEvents: mm
            })
          }
          _resetSampling() {
            var mm, Hm;
            null === (mm = this._persistence) || void 0 === mm || mm.unregister("$session_is_sampled"), null === (Hm = this._persistence) || void 0 === Hm || Hm.unregister("$replay_sample_rate")
          }
          _validateSampleRate(mm, Hm) {
            if (tU(mm)) return null;
            const Um = jU(mm) ? mm : parseFloat(mm);
            return "number" != typeof(dm = Um) || !Number.isFinite(dm) || 0 > dm || dm > 1 ? (ab.warn(`${Hm} must be between 0 and 1. Ignoring invalid value:`, mm), null) : Um;
            var dm
          }
          _persistRemoteConfig(mm) {
            if (this._persistence) {
              var Hm, Um;
              const dm = this._persistence,
                xm = () => {
                  var Hm;
                  const Um = !1 === mm.sessionRecording ? void 0 : mm.sessionRecording,
                    xm = this._validateSampleRate(null === (Hm = this._config.session_recording) || void 0 === Hm ? void 0 : Hm.sampleRate, "session_recording.sampleRate"),
                    Am = this._validateSampleRate(null == Um ? void 0 : Um.sampleRate, "remote config sampleRate"),
                    Dm = null != xm ? xm : Am;
                  tU(Dm) && this._resetSampling();
                  const Bm = null == Um ? void 0 : Um.minimumDurationMilliseconds;
                  dm.register({
                    [Vm]: Mx(Mx({
                      cache_timestamp: Date.now(),
                      enabled: !!Um
                    }, Um), {}, {
                      networkPayloadCapture: Mx({
                        capturePerformance: mm.capturePerformance
                      }, null == Um ? void 0 : Um.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Um ? void 0 : Um.recordCanvas,
                        fps: null == Um ? void 0 : Um.canvasFps,
                        quality: null == Um ? void 0 : Um.canvasQuality
                      },
                      sampleRate: Dm,
                      minimumDurationMilliseconds: qU(Bm) ? null : Bm,
                      endpoint: null == Um ? void 0 : Um.endpoint,
                      triggerMatchType: null == Um ? void 0 : Um.triggerMatchType,
                      masking: null == Um ? void 0 : Um.masking,
                      urlTriggers: null == Um ? void 0 : Um.urlTriggers,
                      version: null == Um ? void 0 : Um.version,
                      triggerGroups: null == Um ? void 0 : Um.triggerGroups
                    })
                  })
                };
              xm(), null === (Hm = this._persistFlagsOnSessionListener) || void 0 === Hm || Hm.call(this), this._persistFlagsOnSessionListener = null === (Um = this._instance.sessionManager) || void 0 === Um ? void 0 : Um.onSessionId(xm)
            }
          }
          onRemoteConfig(mm) {
            const Hm = mm.ok ? mm.config : void 0;
            return Hm && "sessionRecording" in Hm ? !1 === Hm.sessionRecording ? (this._persistRemoteConfig(Hm), void this._discardRecording()) : (this._persistRemoteConfig(Hm), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [CH]: !0
            }), ab.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Um;
            (null === (Um = this._lazyLoadedSessionRecording) || void 0 === Um ? void 0 : Um.log) ? this._lazyLoadedSessionRecording.log(mm, Hm): ab.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var mm, Hm;
            const Um = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.get_property(Vm);
            return (null == Um || null === (Hm = Um.scriptConfig) || void 0 === Hm ? void 0 : Hm.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const mm = this._instance.get_property(Vm);
            if (!mm) return !1;
            let Hm;
            try {
              Hm = "object" == typeof mm ? mm : JSON.parse(mm)
            } catch (mm) {
              return ab.warn("persisted remote config for session recording is invalid and will be ignored", mm), !1
            }
            return !tU(Hm.cache_timestamp) && 36e5 >= Date.now() - Hm.cache_timestamp
          }
          _onScriptLoaded(mm) {
            var Hm, Um, dm;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm ? void 0 : Hm.initSessionRecording)) return ab.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [ZH]: !0
              });
              var xm;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (xm = PU.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", ab.info("persisted remote config is stale, requesting fresh config before starting"), void new SL(this._instance).load()
              }
              this._recordingStatus = bb, null === (Um = (dm = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Um || Um.call(dm, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(mm)
            } else this._recordingStatus = hb
          }
          onRRwebEmit(mm) {
            var Hm, Um;
            null === (Hm = this._lazyLoadedSessionRecording) || void 0 === Hm || null === (Um = Hm.onRRwebEmit) || void 0 === Um || Um.call(Hm, mm)
          }
          overrideLinkedFlag() {
            var mm, Hm;
            this._lazyLoadedSessionRecording || null === (Hm = this._persistence) || void 0 === Hm || Hm.register({
              $replay_override_linked_flag: !0
            }), null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || mm.overrideLinkedFlag()
          }
          overrideSampling() {
            var mm, Hm;
            this._lazyLoadedSessionRecording || null === (Hm = this._persistence) || void 0 === Hm || Hm.register({
              $replay_override_sampling: !0
            }), null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || mm.overrideSampling()
          }
          overrideTrigger(mm) {
            var Hm, Um;
            this._lazyLoadedSessionRecording || null === (Um = this._persistence) || void 0 === Um || Um.register({
              ["url" === mm ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Hm = this._lazyLoadedSessionRecording) || void 0 === Hm || Hm.overrideTrigger(mm)
          }
          get sdkDebugProperties() {
            var mm;
            const Hm = {};
            for (const dm of kb) {
              var Um;
              const mm = null === (Um = this._instance.sessionPersistence) || void 0 === Um ? void 0 : Um.get_property(dm);
              qU(mm) || (Hm[dm] = mm)
            }
            return Mx(Mx({}, Hm), (null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm ? void 0 : mm.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(mm, Hm) {
            var Um;
            return !!(null === (Um = this._lazyLoadedSessionRecording) || void 0 === Um ? void 0 : Um.tryAddCustomEvent(mm, Hm))
          }
          flushBeforeIdentityReset() {
            var mm, Hm;
            null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || null === (Hm = mm.flushBeforeIdentityReset) || void 0 === Hm || Hm.call(mm)
          }
        }
      },
      Ca = {
        autocapture: class extends ih {
          constructor(mm) {
            super(new mb(mm)), this.instance = mm
          }
        },
        historyAutocapture: class {
          constructor(mm) {
            this._isFlushingPageview = !1, this._instance = mm, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const mm = this._getCaptureOptions();
            return !!(mm.path || mm.search || this._shouldCaptureHashChanges(mm))
          }
          startIfEnabled() {
            this.isEnabled && (eD.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, eD.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            wH && wH.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(mm) {
            var Hm;
            if (!wH || (null === (Hm = wH.history[mm]) || void 0 === Hm ? void 0 : Hm.__posthog_wrapped__)) return;
            const Um = this;
            xb(wH.history, mm, (Hm => function(dm, xm, Am) {
              var Dm;
              Um._isUrlChanging(Am) && Um._flushPendingPageview(), Hm.call(this, dm, xm, Am), Um._capturePageview(mm, !Um._isFlushingPageview && "popstate" !== (null == wH || null === (Dm = wH.event) || void 0 === Dm ? void 0 : Dm.type))
            }))
          }
          _getCurrentLocation() {
            const mm = null == wH ? void 0 : wH.location;
            if (null == mm ? void 0 : mm.pathname) return {
              pathname: mm.pathname,
              search: mm.search,
              hash: mm.hash
            }
          }
          _getCaptureOptions() {
            const mm = this._instance.config.capture_pageview;
            return "history_change" === mm ? {
              path: !0
            } : KU(mm) ? mm : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(mm) {
            const Hm = this._getCaptureOptions(),
              Um = this._lastLocation;
            return !(!Um || !(Hm.path && mm.pathname !== Um.pathname || Hm.search && mm.search !== Um.search || this._shouldCaptureHashChanges(Hm) && mm.hash !== Um.hash))
          }
          _capturePageview(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Hm || this._flushPendingPageview();
              const Um = this._getCurrentLocation();
              if (!Um) return;
              if (this._hasLocationChanged(Um)) {
                const Um = () => this._instance.capture(WH, {
                  navigation_type: mm
                });
                Hm ? (this._pendingPageview = Um, Promise.resolve().then((() => this._flushPendingPageview()))) : Um()
              }
              this._lastLocation = Um
            } catch (Hm) {
              eD.error(`Error capturing ${mm} pageview`, Hm)
            }
          }
          _isUrlChanging(mm) {
            var Hm, Um;
            return !(tU(mm) || !wH) && (null === (Hm = SP(String(mm))) || void 0 === Hm ? void 0 : Hm.href) !== (null === (Um = wH.location) || void 0 === Um ? void 0 : Um.href)
          }
          _flushPendingPageview() {
            const mm = this._pendingPageview;
            if (mm) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                mm()
              } catch (mm) {
                eD.error("Error capturing deferred pageview", mm)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const mm = () => {
              this._capturePageview("popstate")
            };
            wD(wH, "popstate", mm), this._popstateListener = () => {
              wH && wH.removeEventListener("popstate", mm)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const mm = () => {
              this._capturePageview("hashchange")
            };
            wD(wH, "hashchange", mm), this._hashchangeListener = () => {
              wH && wH.removeEventListener("hashchange", mm)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(mm) {
            var Hm;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = mm, this._enabledServerSide = !!(null === (Hm = this.instance.persistence) || void 0 === Hm ? void 0 : Hm.props[Jm]), this.rageclicks = new Oh(mm.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let mm = 5e3;
            return KU(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (mm = this._config.capture_heatmaps.flush_interval_milliseconds), mm
          }
          get isEnabled() {
            return tU(this._config.capture_heatmaps) ? tU(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Rb.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var mm;
              clearInterval(null !== (mm = this._flushInterval) && void 0 !== mm ? mm : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(mm) {
            if (!mm.ok) return;
            const Hm = mm.config;
            if (!("heatmaps" in Hm)) return;
            const Um = !!Hm.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Jm]: Um
            }), this._enabledServerSide = Um, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const mm = this._buffer;
            return this._buffer = void 0, mm
          }
          _onDeadClick(mm) {
            lb(mm.originalEvent) && this._onClick(mm.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == mU ? void 0 : mU.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            wH && mU && (this._flushHandler = this._flush.bind(this), wD(wH, VH, this._flushHandler), this._onClickHandler = mm => this._onClick(mm || (null == wH ? void 0 : wH.event)), wD(mU, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = mm => this._onMouseMove(mm || (null == wH ? void 0 : wH.event)), wD(mU, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new QP(this.instance, MP, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wD(mU, Mm, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var mm;
            wH && mU && (this._flushHandler && wH.removeEventListener(VH, this._flushHandler), this._onClickHandler && mU.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && mU.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && mU.removeEventListener(Mm, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (mm = this._deadClicksCapture) || void 0 === mm || mm.stop(), this._initialized = !1)
          }
          _getProperties(mm, Hm) {
            const Um = this.instance.scrollManager.scrollY(),
              dm = this.instance.scrollManager.scrollX(),
              xm = this.instance.scrollManager.scrollElement(),
              Am = function(mm, Hm, Um) {
                let dm = mm;
                for (; dm && ZB(dm) && !CB(dm, "body");) {
                  if (dm === Um) return !1;
                  let Bm;
                  try {
                    var xm, Am, Dm;
                    Bm = null === (xm = null !== (Am = null === (Dm = dm.ownerDocument) || void 0 === Dm ? void 0 : Dm.defaultView) && void 0 !== Am ? Am : wH) || void 0 === xm ? void 0 : xm.getComputedStyle(dm).position
                  } catch (mm) {
                    return !1
                  }
                  if (aU(Hm, Bm)) return !0;
                  dm = EB(dm)
                }
                return !1
              }(SB(mm), ["fixed", "sticky"], xm);
            return {
              x: mm.clientX + (Am ? 0 : dm),
              y: mm.clientY + (Am ? 0 : Um),
              target_fixed: Am,
              type: Hm
            }
          }
          _onClick(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Um;
            if (jB(mm.target) || !lb(mm)) return;
            const dm = this._getProperties(mm, Hm);
            (null === (Um = this.rageclicks) || void 0 === Um ? void 0 : Um.isRageClick(mm.clientX, mm.clientY, (new Date).getTime())) && dP(SB(mm), this.instance.config.rageclick) && this._capture(Mx(Mx({}, dm), {}, {
              type: "rageclick"
            })), this._capture(dm)
          }
          _onMouseMove(mm) {
            !jB(mm.target) && lb(mm) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(mm, "mousemove"))
            }), 500))
          }
          _capture(mm) {
            if (!wH) return;
            const Hm = this._config.disable_capture_url_hashes ? ax(wH.location.href) : wH.location.href,
              Um = this._config.custom_personal_data_properties,
              dm = this._config.mask_personal_data_properties ? [...EP, ...Um || []] : [],
              xm = gP(Hm, dm, WP);
            this._buffer = this._buffer || {}, this._buffer[xm] || (this._buffer[xm] = []), this._buffer[xm].push(mm)
          }
          _flush() {
            this._buffer && !QU(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: QP,
        webVitalsAutocapture: class {
          constructor(mm) {
            var Hm;
            this._instance = mm, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Mx({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((mm, Hm) => Mx(Mx({}, mm), {}, {
                [`$web_vitals_${Hm.name}_event`]: Mx({}, Hm),
                [`$web_vitals_${Hm.name}_value`]: Hm.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = mm => {
              var Hm;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, tU(null == mm ? void 0 : mm.name) || tU(null == mm ? void 0 : mm.value)) return void Db.error("Invalid metric received", mm);
              const Um = "string" == typeof mm.navigationURL ? mm.navigationURL : void 0,
                dm = this._maskedURL(Um);
              if (qU(dm)) return;
              const xm = jU(mm.navigationId) || "string" == typeof mm.navigationId ? `navigation:${mm.navigationId}` : `url:${dm}`;
              if (this._maxAllowedValue && mm.value >= this._maxAllowedValue) return void Db.error("Ignoring metric with value >= " + this._maxAllowedValue, mm);
              this._buffer.navigationKey !== xm && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), qU(this._buffer.navigationKey) && (this._buffer.navigationKey = xm, this._buffer.url = dm), this._buffer.firstMetricTimestamp = qU(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Am = null === (Hm = this._instance.sessionManager) || void 0 === Hm ? void 0 : Hm.checkAndGetSessionAndWindowId(!0),
                Dm = Mx(Mx(Mx({}, mm), Um ? {
                  navigationURL: dm
                } : {}), {}, {
                  $current_url: dm,
                  timestamp: Date.now()
                });
              if (delete Dm.entries, KU(mm.attribution) && this.attributionMetrics.indexOf(mm.name) > -1) {
                const Hm = {};
                for (const Um of Fb) {
                  const dm = "url" === Um && "string" == typeof mm.attribution[Um] ? this._maskedURL(mm.attribution[Um]) : mm.attribution[Um];
                  qU(dm) || (Hm[Um] = dm)
                }
                Dm.attribution = Hm
              } else delete Dm.attribution;
              qU(Am) || (Dm.$session_id = Am.sessionId, Dm.$window_id = Am.windowId), this._buffer.metrics.push(Dm), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let mm, Hm, Um, dm, xm = !1;
              const Am = PU.__PosthogExtensions__,
                Dm = null == Am ? void 0 : Am.postHogWebVitalsCallbacksByFlavor,
                Bm = (null == Dm ? void 0 : Dm[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && qU(Dm) ? null == Am ? void 0 : Am.postHogWebVitalsCallbacks : void 0);
              if (!qU(Bm)) {
                const Am = Bm.withoutAttribution,
                  Dm = this.attributionMetrics;
                xm = !qU(Am), mm = Dm.indexOf("LCP") > -1 ? Bm.onLCP : (null == Am ? void 0 : Am.onLCP) || Bm.onLCP, Hm = Dm.indexOf("CLS") > -1 ? Bm.onCLS : (null == Am ? void 0 : Am.onCLS) || Bm.onCLS, Um = Dm.indexOf("FCP") > -1 ? Bm.onFCP : (null == Am ? void 0 : Am.onFCP) || Bm.onFCP, dm = Dm.indexOf("INP") > -1 ? Bm.onINP : (null == Am ? void 0 : Am.onINP) || Bm.onINP
              }
              if (!(mm && Hm && Um && dm)) return void Db.error("web vitals callbacks not loaded - not starting");
              const Pm = {
                  reportSoftNavs: this.useSoftNavs
                },
                Lm = xm && this.attributionMetrics.indexOf("INP") > -1 ? Mx(Mx({}, Pm), {}, {
                  includeProcessedEventEntries: !1
                }) : Pm;
              this.allowedMetrics.indexOf("LCP") > -1 && mm(this._addToBuffer.bind(this), Pm), this.allowedMetrics.indexOf("CLS") > -1 && Hm(this._addToBuffer.bind(this), Pm), this.allowedMetrics.indexOf("FCP") > -1 && Um(this._addToBuffer.bind(this), Pm), this.allowedMetrics.indexOf("INP") > -1 && dm(this._addToBuffer.bind(this), Lm), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Hm = this._instance.persistence) || void 0 === Hm ? void 0 : Hm.props[Sm]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var mm, Hm;
            const Um = KU(this._perfConfig) ? null === (mm = this._perfConfig) || void 0 === mm ? void 0 : mm.web_vitals_allowed_metrics : void 0;
            return tU(Um) ? (null === (Hm = this._instance.persistence) || void 0 === Hm ? void 0 : Hm.props.$web_vitals_allowed_metrics) || Pb : Um
          }
          get flushToCaptureTimeoutMs() {
            return (KU(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const mm = KU(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return CU(mm) ? mm ? Pb : [] : pU(mm) ? mm : Lb
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const mm = KU(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != mm && mm
          }
          get _maxAllowedValue() {
            const mm = KU(this._perfConfig) && jU(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Bb;
            return mm > 0 && 6e4 >= mm ? Bb : mm
          }
          get isEnabled() {
            const mm = null == HU ? void 0 : HU.protocol;
            if ("http:" !== mm && "https:" !== mm) return Db.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Hm = KU(this._perfConfig) ? this._perfConfig.web_vitals : CU(this._perfConfig) ? this._perfConfig : void 0;
            return CU(Hm) ? Hm : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Db.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(mm) {
            if (!mm.ok) return;
            const Hm = mm.config;
            if (!("capturePerformance" in Hm)) return;
            const Um = KU(Hm.capturePerformance) && !!Hm.capturePerformance.web_vitals,
              dm = KU(Hm.capturePerformance) ? Hm.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Sm]: Um
            }), this._instance.persistence.register({
              [Em]: dm
            })), this._enabledServerSide = Um, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(mm) {
            var Hm;
            const Um = PU.__PosthogExtensions__,
              dm = this._callbackFlavor,
              xm = null == Um ? void 0 : Um.postHogWebVitalsCallbacksByFlavor;
            (null == xm ? void 0 : xm[dm]) || "web-vitals" === dm && qU(xm) && (null == Um ? void 0 : Um.postHogWebVitalsCallbacks) ? mm() : null == Um || null === (Hm = Um.loadExternalDependency) || void 0 === Hm || Hm.call(Um, this._instance, dm, (Hm => {
              Hm ? Db.error("failed to load script", Hm) : mm()
            }))
          }
          _maskedURL(mm) {
            const Hm = mm || (null == wH ? void 0 : wH.location.href);
            if (!Hm) return void Db.error("Could not determine current URL");
            const Um = this._instance.config.disable_capture_url_hashes ? ax(Hm) : Hm,
              dm = this._instance.config.custom_personal_data_properties,
              xm = this._instance.config.mask_personal_data_properties ? [...EP, ...dm || []] : [];
            return gP(Um, xm, WP)
          }
        }
      },
      na = {
        exceptionObserver: class {
          constructor(mm) {
            var Hm;
            this._startCapturing = () => {
              var mm;
              if (!wH || !this.isEnabled || !(null === (mm = PU.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.errorWrappingFunctions)) return;
              const Hm = PU.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Um = PU.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                dm = PU.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Hm(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Um(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = dm(this.captureException.bind(this)))
              } catch (mm) {
                Hb.error("failed to start", mm), this._stopCapturing()
              }
            }, this._instance = mm, this._remoteEnabled = !!(null === (Hm = this._instance.persistence) || void 0 === Hm ? void 0 : Hm.props[um]), this._rateLimiter = new GU(Mx(Mx({}, function() {
              let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Hm, Um, dm, xm;
              return {
                refillRate: null !== (Hm = null !== (Um = mm.exceptionRateLimiterRefillRate) && void 0 !== Um ? Um : mm.__exceptionRateLimiterRefillRate) && void 0 !== Hm ? Hm : 1,
                bucketSize: null !== (dm = null !== (xm = mm.exceptionRateLimiterBucketSize) && void 0 !== xm ? xm : mm.__exceptionRateLimiterBucketSize) && void 0 !== dm ? dm : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Hb
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const mm = this._instance.config.capture_exceptions;
            let Hm = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return KU(mm) ? Hm = Mx(Mx({}, Hm), mm) : (qU(mm) ? this._remoteEnabled : mm) && (Hm = Mx(Mx({}, Hm), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Hm
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Hb.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(mm) {
            var Hm, Um, dm;
            (null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm ? void 0 : Hm.errorWrappingFunctions) ? mm(): null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (dm = Um.loadExternalDependency) || void 0 === dm || dm.call(Um, this._instance, "exception-autocapture", (Hm => {
              if (Hm) return Hb.error("failed to load script", Hm);
              mm()
            }))
          }
          _stopCapturing() {
            var mm, Hm, Um;
            null === (mm = this._unwrapOnError) || void 0 === mm || mm.call(this), this._unwrapOnError = void 0, null === (Hm = this._unwrapUnhandledRejection) || void 0 === Hm || Hm.call(this), this._unwrapUnhandledRejection = void 0, null === (Um = this._unwrapConsoleError) || void 0 === Um || Um.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(mm) {
            if (!mm.ok) return;
            const Hm = mm.config;
            "autocaptureExceptions" in Hm && (this._remoteEnabled = !!Hm.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [um]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(mm) {
            try {
              var Hm, Um, dm;
              const xm = null !== (Hm = null == mm || null === (Um = mm.$exception_list) || void 0 === Um || null === (Um = Um[0]) || void 0 === Um ? void 0 : Um.type) && void 0 !== Hm ? Hm : "Exception";
              if (this._rateLimiter.consumeRateLimit(xm)) return void Hb.info("Skipping exception capture because of client rate limiting.", {
                exception: xm
              });
              null === (dm = this._instance.exceptions) || void 0 === dm || dm.sendExceptionEvent(mm)
            } catch (mm) {}
          }
        },
        exceptions: class {
          constructor(mm) {
            var Hm, Um;
            this._suppressionRules = [], this._errorPropertiesBuilder = new tx([new wx, new BA, new ix, new Yx, new AA, new xA, new HA, new DA], function(mm) {
              for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
              return function(Hm) {
                let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const xm = [],
                  Am = Hm.split("\n"),
                  Dm = Math.min(Am.length, dm + 1e3),
                  Bm = [];
                for (let Fm = dm; Dm > Fm; Fm++) {
                  const Hm = Am[Fm];
                  if (Hm.length > 1024) continue;
                  const dm = gx.test(Hm) ? Hm.replace(gx, "$1") : Hm;
                  if (!dm.match(/\S*Error: /)) {
                    for (const Hm of Um) {
                      const Um = Hm(dm, mm);
                      if (Um) {
                        xm.push(Um);
                        const mm = Ex(xm);
                        if (mm) {
                          for (let Hm = Bm.length - 1; Hm >= 0; Hm--) {
                            const Um = Bm[Hm];
                            if (mm.start >= Um.start + Um.length) break;
                            Bm.pop()
                          }
                          Bm.push(mm)
                        }
                        break
                      }
                    }
                    if (fx(xm, Bm) >= 50) break
                  }
                }
                const Pm = [...Bm].sort(((mm, Hm) => Hm.start - mm.start)),
                  Lm = Pm[Pm.length - 1];
                if (Lm) {
                  const mm = Wx(xm, Lm);
                  xm.splice(Lm.start - mm, mm);
                  for (const Hm of Pm) Hm.start -= mm
                }
                for (const mm of Pm) Vx(xm, mm);
                return Bm.some((mm => 0 === mm.start && xm.length === mm.length)) && function(mm) {
                    const Hm = mm.map((mm => `${mm.function}|${mm.filename}|${mm.lineno}|${mm.colno}|${mm.module}`));
                    let Um = 0;
                    for (let dm = 1; Hm.length > dm; dm++) Gx(Hm, dm, Um) && (Um = dm);
                    mm.push(...mm.splice(0, Um))
                  }(xm),
                  function(mm) {
                    if (!mm.length) return [];
                    const Hm = Array.from(mm);
                    return Hm.reverse(), Hm.slice(0, 50).map((mm => {
                      return Mx(Mx({}, mm), {}, {
                        filename: mm.filename || (Um = Hm, Um[Um.length - 1] || {}).filename,
                        function: mm.function || "?"
                      });
                      var Um
                    }))
                  }(xm)
              }
            }("web:javascript", Tx, rx)), this._instance = mm, this._suppressionRules = null !== (Hm = null === (Um = this._instance.persistence) || void 0 === Um ? void 0 : Um.get_property("$error_tracking_suppression_rules")) && void 0 !== Hm ? Hm : [], this._exceptionStepsConfig = bA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new aA(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = bA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(mm) {
            var Hm, Um, dm;
            if (!mm.ok) return;
            const xm = mm.config;
            if (!("errorTracking" in xm)) return;
            const Am = null !== (Hm = null === (Um = xm.errorTracking) || void 0 === Um ? void 0 : Um.suppressionRules) && void 0 !== Hm ? Hm : [],
              Dm = null === (dm = xm.errorTracking) || void 0 === dm ? void 0 : dm.captureExtensionExceptions;
            this._suppressionRules = Am, this._instance.persistence && this._instance.persistence.register({
              [Tm]: this._suppressionRules,
              [em]: Dm
            })
          }
          get _captureExtensionExceptions() {
            var mm;
            const Hm = !!this._instance.get_property(em),
              Um = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (mm = null != Um ? Um : Hm) && void 0 !== mm && mm
          }
          buildProperties(mm, Hm) {
            return this._errorPropertiesBuilder.buildFromUnknown(mm, {
              syntheticException: null == Hm ? void 0 : Hm.syntheticException,
              mechanism: {
                handled: null == Hm ? void 0 : Hm.handled
              }
            })
          }
          addExceptionStep(mm, Hm) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!cU(mm) || 0 === mm.trim().length) return void fb.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Um,
                droppedKeys: dm
              } = function(mm) {
                if (!mm) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Hm = [];
                return {
                  sanitizedProperties: Object.keys(mm).reduce(((Um, dm) => FA.has(dm) ? (Hm.push(dm), Um) : (Um[dm] = mm[dm], Um)), {}),
                  droppedKeys: Hm
                }
              }(this._coerceExceptionStepProperties(Hm));
              dm.length > 0 && fb.warn("Ignoring reserved exception step fields", {
                droppedKeys: dm
              }), this._exceptionStepsBuffer.add(Mx({
                [PA]: mm,
                [LA]: (new Date).toISOString()
              }, Um))
            } catch (mm) {
              fb.error("Failed to add exception step. Ignoring breadcrumb.", mm)
            }
          }
          sendExceptionEvent(mm) {
            try {
              const Hm = mm.$exception_list;
              if (this._isExceptionList(Hm)) {
                if (this._matchesSuppressionRule(Hm)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void fb.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Hm)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void fb.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Hm)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void fb.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Hm)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void fb.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Um = this._exceptionStepsConfig.enabled && tU(mm.$exception_steps) ? this._addBufferedExceptionSteps(mm) : mm,
                dm = function() {
                  if ("u" > typeof process) {
                    var mm;
                    const Hm = null === (mm = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === mm ? void 0 : mm.trim();
                    if (Hm) return Hm
                  }
                  const Hm = globalThis._posthogReleaseId;
                  return "string" == typeof Hm && Hm.length > 0 ? Hm : void 0
                }();
              dm && (Um.$release_id = dm);
              try {
                const mm = this._instance.capture("$exception", Um, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return mm && this._exceptionStepsBuffer.clear(), mm
              } catch (mm) {
                return Ob(mm) || fb.error("Failed to capture exception event. Dropping this exception.", mm), void this._exceptionStepsBuffer.clear()
              }
            } catch (mm) {
              return void(Ob(mm) || fb.error("Failed to process exception event. Ignoring this exception.", mm))
            }
          }
          _addBufferedExceptionSteps(mm) {
            try {
              const Hm = this._exceptionStepsBuffer.getAttachable();
              return 0 === Hm.length ? mm : Mx(Mx({}, mm), {}, {
                $exception_steps: Hm
              })
            } catch (xm) {
              return fb.error("Failed to read buffered exception steps. Capturing exception without steps.", xm), mm
            }
          }
          _addDroppedExceptionStep(mm) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [PA]: mm,
              [LA]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(mm) {
            return KU(mm) ? Mx({}, mm) : {}
          }
          _getExceptionStepsConfig() {
            var mm, Hm;
            return null !== (mm = null === (Hm = this._instance.config.error_tracking) || void 0 === Hm ? void 0 : Hm.exception_steps) && void 0 !== mm ? mm : {}
          }
          _matchesSuppressionRule(mm) {
            if (0 === mm.length) return !1;
            try {
              const Hm = mm.reduce(((mm, Hm) => {
                let {
                  type: Um,
                  value: dm
                } = Hm;
                return cU(Um) && Um.length > 0 && mm.$exception_types.push(Um), cU(dm) && dm.length > 0 && mm.$exception_values.push(dm), mm
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((mm => {
                const Um = mm.values.map((mm => {
                  const Um = xh[mm.operator],
                    dm = Hm[mm.key];
                  if (!Um || !dm) return !1;
                  const xm = pU(mm.value) ? mm.value : [mm.value];
                  return xm.length > 0 && Um(xm, dm)
                }));
                return "OR" === mm.type ? Um.some(Boolean) : Um.every(Boolean)
              }))
            } catch (mm) {
              return fb.warn("Failed to evaluate suppression rules. Capturing the exception.", mm), !1
            }
          }
          _isExtensionException(mm) {
            const Hm = mm.flatMap((mm => {
                var Hm, Um;
                return null !== (Hm = null === (Um = mm.stacktrace) || void 0 === Um ? void 0 : Um.frames) && void 0 !== Hm ? Hm : []
              })),
              Um = Hm.filter((mm => {
                let {
                  filename: Hm
                } = mm;
                return !!Hm && Yb.some((mm => Hm.startsWith(mm)))
              }));
            return 0 !== Um.length && (!Um.every((mm => {
              let {
                filename: Hm
              } = mm;
              return !!Hm && Hm.startsWith(Gb)
            })) || mm.some((mm => {
              let {
                type: Hm,
                value: Um
              } = mm;
              return "NoResponse" === Hm || cU(Um) && wb.some((mm => {
                let {
                  value: Hm,
                  exact: dm
                } = mm;
                return dm ? Um === Hm : Um.includes(Hm)
              }))
            })) && !Hm.some((mm => {
              let {
                in_app: Hm,
                filename: Um
              } = mm;
              return Hm && !(null == Um ? void 0 : Um.startsWith(Gb))
            })))
          }
          _isInjectedBrowserScriptException(mm) {
            return mm.some((mm => {
              let {
                value: Hm
              } = mm;
              return cU(Hm) && ib.some((mm => Hm.includes(mm)))
            }))
          }
          _isPostHogException(mm) {
            if (mm.length > 0) {
              var Hm, Um, dm, xm;
              const Am = null !== (Hm = null === (Um = mm[0].stacktrace) || void 0 === Um ? void 0 : Um.frames) && void 0 !== Hm ? Hm : [],
                Dm = Am[Am.length - 1];
              return null !== (dm = null == Dm || null === (xm = Dm.filename) || void 0 === xm ? void 0 : xm.includes("posthog.com/static")) && void 0 !== dm && dm
            }
            return !1
          }
          _isExceptionList(mm) {
            return !tU(mm) && pU(mm)
          }
        }
      },
      oa = Mx({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(mm) {
            this._productTourManager = null, this._cachedTours = null, this._instance = mm
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(mm) {
            if (!mm.ok) return;
            const Hm = mm.config;
            if ("productTours" in Hm) {
              var Um, dm;
              if (this._persistence && this._persistence.register({
                  [gm]: !!Hm.productTours
                }), !Nb(this._instance)) return !this._productTourManager && tU(null === (Um = this._persistence) || void 0 === Um ? void 0 : Um.props.ph_product_tours) || Ib.info("product tours disabled; stopping and clearing cached tours"), null === (dm = this._productTourManager) || void 0 === dm || dm.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Nb(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(mm) {
            var Hm, Um, dm;
            (null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm ? void 0 : Hm.generateProductTours) ? mm(): null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (dm = Um.loadExternalDependency) || void 0 === dm || dm.call(Um, this._instance, "product-tours", (Hm => {
              Hm ? Ib.error("Could not load product tours script", Hm) : mm()
            }))
          }
          _startProductTours() {
            var mm;
            !this._productTourManager && (null === (mm = PU.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.generateProductTours) && (this._productTourManager = PU.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (pU(this._cachedTours) && !Hm) return void mm(this._cachedTours, {
              isLoaded: !0
            });
            const Um = this._persistence;
            if (Um) {
              const dm = Um.props[bH];
              if (pU(dm) && !Hm) return this._cachedTours = dm, void mm(dm, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Hm => {
                if (!Nb(this._instance)) return void mm([], {
                  isLoaded: !0
                });
                const dm = Hm.statusCode;
                if (200 !== dm || !Hm.json) {
                  const Um = `Product Tours API could not be loaded, status: ${dm}`;
                  return 0 === dm ? Hm.error || Ib.warn(Um) : Ib.error(Um), void mm([], {
                    isLoaded: !1,
                    error: Um
                  })
                }
                const xm = pU(Hm.json.product_tours) ? Hm.json.product_tours : [];
                this._cachedTours = xm, Um && Um.register({
                  [bH]: xm
                }), mm(xm, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(mm) {
            tU(this._productTourManager) ? mm([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(mm)
          }
          showProductTour(mm) {
            var Hm;
            null === (Hm = this._productTourManager) || void 0 === Hm || Hm.showTourById(mm)
          }
          previewTour(mm) {
            this._productTourManager ? this._productTourManager.previewTour(mm) : this._loadScript((() => {
              var Hm;
              this._startProductTours(), null === (Hm = this._productTourManager) || void 0 === Hm || Hm.previewTour(mm)
            }))
          }
          dismissProductTour() {
            var mm;
            null === (mm = this._productTourManager) || void 0 === mm || mm.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var mm;
            null === (mm = this._productTourManager) || void 0 === mm || mm.nextStep()
          }
          previousStep() {
            var mm;
            null === (mm = this._productTourManager) || void 0 === mm || mm.previousStep()
          }
          clearCache() {
            var mm;
            this._cachedTours = null, null === (mm = this._persistence) || void 0 === mm || mm.unregister("ph_product_tours")
          }
          resetTour(mm) {
            var Hm;
            null === (Hm = this._productTourManager) || void 0 === Hm || Hm.resetTour(mm)
          }
          resetAllTours() {
            var mm;
            null === (mm = this._productTourManager) || void 0 === mm || mm.resetAllTours()
          }
          cancelPendingTour(mm) {
            var Hm;
            null === (Hm = this._productTourManager) || void 0 === Hm || Hm.cancelPendingTour(mm)
          }
        }
      }, ja),
      za = {
        siteApps: class {
          constructor(mm) {
            this._instance = mm, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(mm, Hm) {
            if (!Hm) return;
            const Um = this.globalsForEvent(Hm);
            this._bufferedInvocations.push(Um), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var mm;
            return null === (mm = PU._POSTHOG_REMOTE_CONFIG) || void 0 === mm || null === (mm = mm[this._instance.config.token]) || void 0 === mm ? void 0 : mm.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const mm = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                mm(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(mm) {
            var Hm, Um, dm, xm, Am, Dm, Bm;
            if (!mm) throw new Error("Event payload is required");
            const Pm = {},
              Lm = this._instance.get_property("$groups") || [],
              Fm = this._instance.get_property("$stored_group_properties") || {};
            for (const [am, km] of Object.entries(Fm)) Pm[am] = {
              id: Lm[am],
              type: am,
              properties: km
            };
            const {
              $set_once: hm,
              $set: bm
            } = mm;
            return {
              event: Mx(Mx({}, tA(mm, sb)), {}, {
                properties: Mx(Mx(Mx({}, mm.properties), bm ? {
                  $set: Mx(Mx({}, null !== (Hm = null === (Um = mm.properties) || void 0 === Um ? void 0 : Um.$set) && void 0 !== Hm ? Hm : {}), bm)
                } : {}), hm ? {
                  $set_once: Mx(Mx({}, null !== (dm = null === (xm = mm.properties) || void 0 === xm ? void 0 : xm.$set_once) && void 0 !== dm ? dm : {}), hm)
                } : {}),
                elements_chain: null !== (Am = null === (Dm = mm.properties) || void 0 === Dm ? void 0 : Dm.$elements_chain) && void 0 !== Am ? Am : "",
                distinct_id: null === (Bm = mm.properties) || void 0 === Bm ? void 0 : Bm.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Pm
            }
          }
          _prepareElementForSiteApp(mm) {
            var Hm;
            const Um = null === (Hm = mm.tagName) || void 0 === Hm ? void 0 : Hm.toLowerCase();
            return "style" === Um && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(mm) || (pb.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Um && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(mm) || (pb.error("prepare_external_dependency_script returned null"), null) : mm
          }
          _patchSiteAppElementInsertionMethods() {
            var mm, Hm, Um, dm, xm, Am, Dm, Bm;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Pm = null == mU ? void 0 : mU.defaultView,
              Lm = null == Pm || null === (mm = Pm.Node) || void 0 === mm ? void 0 : mm.prototype;
            if (!Pm || !Lm) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Fm = [],
              hm = this,
              bm = new WeakSet,
              am = (mm, Hm, Um) => {
                if (!(null == mm ? void 0 : mm[Hm])) return;
                const dm = mm[Hm];
                mm[Hm] = Um(dm), Fm.push((() => {
                  mm[Hm] = dm
                }))
              },
              km = mm => {
                if (bm.has(mm)) return mm;
                const Hm = hm._prepareElementForSiteApp(mm);
                return Hm && bm.add(Hm), Hm
              },
              Rm = mm => mm.map((mm => "string" == typeof mm ? mm : km(mm))).filter((mm => !XU(mm)));
            return am(Lm, "appendChild", (mm => function(Hm) {
              const Um = km(Hm);
              return Um ? mm.call(this, Um) : Hm
            })), am(Lm, "insertBefore", (mm => function(Hm, Um) {
              const dm = km(Hm);
              return dm ? mm.call(this, dm, Um) : Hm
            })), am(Lm, "replaceChild", (mm => function(Hm, Um) {
              const dm = km(Hm);
              return dm ? mm.call(this, dm, Um) : Um
            })), [null === (Hm = Pm.Element) || void 0 === Hm ? void 0 : Hm.prototype, null === (Um = Pm.Document) || void 0 === Um ? void 0 : Um.prototype, null === (dm = Pm.DocumentFragment) || void 0 === dm ? void 0 : dm.prototype].forEach((mm => {
              am(mm, "append", (mm => function() {
                for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
                return mm.apply(this, Rm(Um))
              })), am(mm, "prepend", (mm => function() {
                for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
                return mm.apply(this, Rm(Um))
              }))
            })), [null === (xm = Pm.Element) || void 0 === xm ? void 0 : xm.prototype, null === (Am = Pm.CharacterData) || void 0 === Am ? void 0 : Am.prototype, null === (Dm = Pm.DocumentType) || void 0 === Dm ? void 0 : Dm.prototype].forEach((mm => {
              am(mm, "before", (mm => function() {
                for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
                return mm.apply(this, Rm(Um))
              })), am(mm, "after", (mm => function() {
                for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
                return mm.apply(this, Rm(Um))
              })), am(mm, "replaceWith", (mm => function() {
                for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
                const xm = Rm(Um);
                return Um.length && !xm.length ? void 0 : mm.apply(this, xm)
              }))
            })), am(null === (Bm = Pm.Element) || void 0 === Bm ? void 0 : Bm.prototype, "insertAdjacentElement", (mm => function(Hm, Um) {
              const dm = km(Um);
              return dm ? mm.call(this, Hm, dm) : null
            })), this._restoreSiteAppElementPatches = () => {
              Fm.forEach((mm => mm())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let mm = !1;
            return () => {
              var Hm;
              mm || (mm = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Hm = this._restoreSiteAppElementPatches) || void 0 === Hm || Hm.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(mm) {
            let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Um = this._patchSiteAppElementInsertionMethods();
            try {
              const dm = mm(Um);
              return Hm && Um(), dm
            } catch (mm) {
              throw Um(), mm
            }
          }
          setupSiteApp(mm) {
            const Hm = this.apps[mm.id],
              Um = () => {
                var Um;
                !Hm.errored && this._bufferedInvocations.length && (pb.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${mm.id}`), this._bufferedInvocations.forEach((mm => this._runWithPreparedSiteAppElements((() => {
                  var Um;
                  return null === (Um = Hm.processEvent) || void 0 === Um ? void 0 : Um.call(Hm, mm)
                })))), Hm.processedBuffer = !0), Object.values(this.apps).every((mm => mm.processedBuffer || mm.errored)) && (null === (Um = this._stopBuffering) || void 0 === Um || Um.call(this))
              };
            let dm = !1;
            const xm = xm => {
              Hm.errored = !xm, Hm.loaded = !0, pb.info(`Site app with id ${mm.id} ${xm?"loaded":"errored"}`), dm && Um()
            };
            try {
              const {
                processEvent: Um
              } = this._runWithPreparedSiteAppElements((Hm => mm.init({
                posthog: this._instance,
                callback(mm) {
                  Hm(), xm(mm)
                }
              })), !1);
              Um && (Hm.processEvent = Um), dm = !0
            } catch (Hm) {
              pb.error(Mb + mm.id, Hm), xm(!1)
            }
            if (dm && Hm.loaded) try {
              Um()
            } catch (Um) {
              pb.error(`Error while processing buffered events PostHog app with config id ${mm.id}`, Um), Hm.errored = !0
            }
          }
          _setupSiteApps() {
            const mm = this.siteAppLoaders || [];
            for (const Hm of mm) this.apps[Hm.id] = {
              id: Hm.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Hm of mm) this.setupSiteApp(Hm)
          }
          _onCapturedEvent(mm) {
            if (0 === Object.keys(this.apps).length) return;
            const Hm = this.globalsForEvent(mm);
            for (const Um of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var mm;
                return null === (mm = Um.processEvent) || void 0 === mm ? void 0 : mm.call(Um, Hm)
              }))
            } catch (Hm) {
              pb.error(`Error while processing event ${mm.event} for site app ${Um.id}`, Hm)
            }
          }
          onRemoteConfig(mm) {
            var Hm, Um, dm;
            if (null === (Hm = this.siteAppLoaders) || void 0 === Hm ? void 0 : Hm.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (mm => this._onCapturedEvent(mm)))) : void pb.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Um = this._stopBuffering) || void 0 === Um || Um.call(this), !mm.ok) return;
            const xm = mm.config;
            if (null === (dm = xm.siteApps) || void 0 === dm ? void 0 : dm.length)
              if (this.isEnabled)
                for (const {
                    id: Bm,
                    url: Pm
                  }
                  of xm.siteApps) {
                  var Am, Dm;
                  PU[`__$$ph_site_app_${Bm}`] = this._instance, null === (Am = PU.__PosthogExtensions__) || void 0 === Am || null === (Dm = Am.loadSiteApp) || void 0 === Dm || Dm.call(Am, this._instance, Pm, (mm => {
                    if (mm) return pb.error(Mb + Bm, mm)
                  }))
                } else pb.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Ja = {
        tracingHeaders: class {
          constructor(mm) {
            this._instance = mm, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const mm = this._syncHostnamesForPatch();
              var Hm, Um;
              mm ? (qU(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm || null === (Hm = Hm.tracingHeadersPatchFns) || void 0 === Hm ? void 0 : Hm._patchXHR(mm, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), qU(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (Um = Um.tracingHeadersPatchFns) || void 0 === Um ? void 0 : Um._patchFetch(mm, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(mm) {
            var Hm, Um, dm;
            (null === (Hm = PU.__PosthogExtensions__) || void 0 === Hm ? void 0 : Hm.tracingHeadersPatchFns) ? mm(): null === (Um = PU.__PosthogExtensions__) || void 0 === Um || null === (dm = Um.loadExternalDependency) || void 0 === dm || dm.call(Um, this._instance, "tracing-headers", (Hm => {
              if (Hm) return Ab.error("failed to load script", Hm);
              mm()
            }))
          }
          _getConfiguredHostnames() {
            var mm, Hm;
            return null !== (mm = null !== (Hm = this._instance.config.tracing_headers) && void 0 !== Hm ? Hm : this._instance.config.addTracingHeaders) && void 0 !== mm ? mm : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const mm = this._getConfiguredHostnames();
            return pU(mm) ? (pU(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...mm) : this._hostnamesForPatch = [...mm], mm.length > 0 ? this._hostnamesForPatch : void 0) : (pU(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = mm || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var mm, Hm;
            null === (mm = this._restoreXHRPatch) || void 0 === mm || mm.call(this), null === (Hm = this._restoreFetchPatch) || void 0 === Hm || Hm.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      ua = Mx({
        surveys: class extends cb {
          constructor(mm) {
            var Hm;
            super(new Cb(mm), (Hm = mm, {
              get projectToken() {
                return Hm.config.token
              },
              kv: new Zb(Hm)
            })), this._instance = mm
          }
          _sendSurveysRequest(mm, Hm) {
            const Um = Hm.query ? cF(mm, Hm.query) : mm;
            return new Promise((mm => {
              var dm;
              this._instance._send_request({
                method: Hm.method,
                url: this._instance.requestRouter.endpointFor(null !== (dm = Hm.target) && void 0 !== dm ? dm : "api", Um),
                data: Hm.body,
                headers: Hm.headers,
                timeout: Hm.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Hm.transport,
                compression: Hm.compression,
                timestampMode: Hm.sentAt,
                callback: mm
              })
            }))
          }
        }
      }, ja),
      Ta = {
        toolbar: class {
          constructor(mm) {
            this.instance = mm
          }
          _setToolbarState(mm) {
            PU.ph_toolbar_state = mm
          }
          _getToolbarState() {
            var mm;
            return null !== (mm = PU.ph_toolbar_state) && void 0 !== mm ? mm : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var dm, xm;
            if (YD(this.instance.config)) return !1;
            if (!wH || !mU) return !1;
            mm = null !== (dm = mm) && void 0 !== dm ? dm : wH.location, Um = null !== (xm = Um) && void 0 !== xm ? xm : wH.history;
            try {
              if (!Hm) {
                try {
                  wH.localStorage.setItem("test", "test"), wH.localStorage.removeItem("test")
                } catch (mm) {
                  return !1
                }
                Hm = null == wH ? void 0 : wH.localStorage
              }
              const dm = nb || yP(mm.hash, "__posthog") || yP(mm.hash, "state");
              let xm;
              const Am = dm ? kx((() => JSON.parse(atob(decodeURIComponent(dm))))) || kx((() => JSON.parse(decodeURIComponent(dm)))) : null;
              return Am && "ph_authorize" === Am.action ? (xm = Am, xm.source = "url", xm && Object.keys(xm).length > 0 && (Am.desiredHash ? mm.hash = Am.desiredHash : Um ? Um.replaceState(Um.state, "", mm.pathname + mm.search) : mm.hash = "")) : (xm = JSON.parse(Hm.getItem(ob) || "{}"), xm.source = "localstorage", delete xm.userIntent), !(!xm.token || this.instance.config.token !== xm.token || (this.loadToolbar(xm), 0))
            } catch (mm) {
              return !1
            }
          }
          _callLoadToolbar(mm) {
            const Hm = PU.ph_load_toolbar || PU.ph_load_editor;
            !tU(Hm) && MU(Hm) ? Hm(mm, this.instance) : zb.warn("No toolbar load function found")
          }
          loadToolbar(mm) {
            const Hm = !!(null == mU ? void 0 : mU.getElementById("__POSTHOG_TOOLBAR__"));
            if (!wH || Hm) return !1;
            const Um = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              dm = Mx(Mx({
                token: this.instance.config.token
              }, mm), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Um ? {
                instrument: !1
              } : {});
            if (wH.localStorage.setItem(ob, JSON.stringify(Mx(Mx({}, dm), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(dm);
            else if (0 === this._getToolbarState()) {
              var xm, Am;
              this._setToolbarState(1), null === (xm = PU.__PosthogExtensions__) || void 0 === xm || null === (Am = xm.loadExternalDependency) || void 0 === Am || Am.call(xm, this.instance, "toolbar", (mm => {
                if (mm) return zb.error("[Toolbar] Failed to load", mm), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(dm)
              })), wD(wH, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(dm)
              }))
            }
            return !0
          }
          _loadEditor(mm) {
            return this.loadToolbar(mm)
          }
          maybeLoadEditor() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(mm, Hm, Um)
          }
        }
      },
      ea = Mx({
        experiments: class mm {
          get _config() {
            return this._instance.config
          }
          constructor(Hm) {
            var Um = this;
            this._instance = Hm, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Um.getWebExperiments((Hm => {
                mm._logInfo("retrieved web experiments from the server"), Um._flagToExperiments = new Map, Hm.forEach((Hm => {
                  if (Hm.feature_flag_key) {
                    var dm;
                    Um._flagToExperiments && (mm._logInfo("setting flag key ", Hm.feature_flag_key, " to web experiment ", Hm), null === (dm = Um._flagToExperiments) || void 0 === dm || dm.set(Hm.feature_flag_key, Hm));
                    const xm = Um._instance.getFeatureFlag(Hm.feature_flag_key);
                    cU(xm) && Hm.variants[xm] && Um._applyTransforms(Hm.name, xm, Hm.variants[xm].transforms)
                  } else if (Hm.variants)
                    for (const xm in Hm.variants) {
                      const dm = Hm.variants[xm];
                      mm._matchesTestVariant(dm, Um._instance) && Um._applyTransforms(Hm.name, xm, dm.transforms)
                    }
                }))
              }), Hm)
            }, this._instance.onFeatureFlags((mm => {
              this.onFeatureFlags(mm)
            }))
          }
          initialize() {}
          onFeatureFlags(Hm) {
            if (this._is_bot()) mm._logInfo(ma);
            else if (!this._config.disable_web_experiments) {
              if (tU(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              mm._logInfo("applying feature flags", Hm), Hm.forEach((mm => {
                var Hm;
                if (this._flagToExperiments && (null === (Hm = this._flagToExperiments) || void 0 === Hm ? void 0 : Hm.has(mm))) {
                  var Um;
                  const Hm = this._instance.getFeatureFlag(mm),
                    dm = null === (Um = this._flagToExperiments) || void 0 === Um ? void 0 : Um.get(mm);
                  Hm && (null == dm ? void 0 : dm.variants[Hm]) && this._applyTransforms(dm.name, Hm, dm.variants[Hm].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Hm = mm.getWindowLocation();
            if (null == Hm ? void 0 : Hm.search) {
              const Um = rP(null == Hm ? void 0 : Hm.search, "__experiment_id"),
                dm = rP(null == Hm ? void 0 : Hm.search, "__experiment_variant");
              Um && dm && (mm._logInfo(`previewing web experiments ${Um} && ${dm}`), this.getWebExperiments((mm => {
                this._showPreviewWebExperiment(parseInt(Um), dm, mm)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(mm, Hm, Um) {
            if (this._config.disable_web_experiments && !Um) return mm([]);
            const dm = this._instance.get_property("$web_experiments");
            if (dm && !Hm) return mm(dm);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Hm => mm(200 === Hm.statusCode && Hm.json && Hm.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Hm, Um, dm) {
            const xm = dm.filter((mm => mm.id === Hm));
            xm && xm.length > 0 && (mm._logInfo(`Previewing web experiment [${xm[0].name}] with variant [${Um}]`), this._applyTransforms(xm[0].name, Um, xm[0].variants[Um].transforms))
          }
          static _matchesTestVariant(Hm, Um) {
            return !tU(Hm.conditions) && mm._matchUrlConditions(Hm, Um) && mm._matchUTMConditions(Hm)
          }
          static _matchUrlConditions(Hm, Um) {
            var dm;
            if (tU(Hm.conditions) || tU(null === (dm = Hm.conditions) || void 0 === dm ? void 0 : dm.url)) return !0;
            const xm = mm.getWindowLocation();
            if (xm) {
              var Am, Dm, Bm;
              const mm = tB(Um, xm.href);
              return !(null === (Am = Hm.conditions) || void 0 === Am ? void 0 : Am.url) || Ha[null !== (Dm = null === (Bm = Hm.conditions) || void 0 === Bm ? void 0 : Bm.urlMatchType) && void 0 !== Dm ? Dm : "icontains"](Hm.conditions.url, mm)
            }
            return !1
          }
          static getWindowLocation() {
            return null == wH ? void 0 : wH.location
          }
          static _matchUTMConditions(mm) {
            var Hm;
            if (tU(mm.conditions) || tU(null === (Hm = mm.conditions) || void 0 === Hm ? void 0 : Hm.utm)) return !0;
            const Um = fP();
            if (Um.utm_source) {
              var dm, xm, Am, Dm, Bm, Pm, Lm, Fm;
              const Hm = !(null === (dm = mm.conditions) || void 0 === dm || null === (dm = dm.utm) || void 0 === dm ? void 0 : dm.utm_campaign) || (null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.utm) || void 0 === xm ? void 0 : xm.utm_campaign) == Um.utm_campaign,
                hm = !(null === (Am = mm.conditions) || void 0 === Am || null === (Am = Am.utm) || void 0 === Am ? void 0 : Am.utm_source) || (null === (Dm = mm.conditions) || void 0 === Dm || null === (Dm = Dm.utm) || void 0 === Dm ? void 0 : Dm.utm_source) == Um.utm_source,
                bm = !(null === (Bm = mm.conditions) || void 0 === Bm || null === (Bm = Bm.utm) || void 0 === Bm ? void 0 : Bm.utm_medium) || (null === (Pm = mm.conditions) || void 0 === Pm || null === (Pm = Pm.utm) || void 0 === Pm ? void 0 : Pm.utm_medium) == Um.utm_medium,
                am = !(null === (Lm = mm.conditions) || void 0 === Lm || null === (Lm = Lm.utm) || void 0 === Lm ? void 0 : Lm.utm_term) || (null === (Fm = mm.conditions) || void 0 === Fm || null === (Fm = Fm.utm) || void 0 === Fm ? void 0 : Fm.utm_term) == Um.utm_term;
              return Hm && bm && am && hm
            }
            return !1
          }
          static _logInfo(mm) {
            for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
            eD.info(`[WebExperiments] ${mm}`, Um)
          }
          _applyTransforms(Hm, Um, dm) {
            this._is_bot() ? mm._logInfo(ma) : "control" !== Um ? dm.forEach((dm => {
              if (dm.selector) {
                var xm;
                mm._logInfo(`applying transform of variant ${Um} for experiment ${Hm} `, dm);
                const Am = null === (xm = document) || void 0 === xm ? void 0 : xm.querySelectorAll(dm.selector);
                null == Am || Am.forEach((mm => {
                  const Hm = mm;
                  dm.html && (Hm.innerHTML = dm.html), dm.css && Hm.setAttribute("style", dm.css)
                }))
              }
            })) : mm._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return iH && this._instance ? YF(iH, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, ja),
      Sa = {
        conversations: class {
          constructor(mm) {
            this._instance = mm, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(mm) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = mm.ok, !mm.ok) return;
            const Hm = mm.config.conversations;
            tU(Hm) || (CU(Hm) ? this._isConversationsEnabled = Hm : (this._isConversationsEnabled = Hm.enabled, this._remoteConfig = Hm), this.loadIfEnabled())
          }
          reset() {
            var mm;
            null === (mm = this._conversationsManager) || void 0 === mm || mm.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (YD(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const mm = null == PU ? void 0 : PU.__PosthogExtensions__;
            if (mm && !qU(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Hm = mm.initConversations;
                  if (Hm) return this._completeInitialization(Hm), void(this._isInitializing = !1);
                  const Um = mm.loadExternalDependency;
                  if (!Um) return void this._handleLoadError(rH);
                  Um(this._instance, "conversations", (Hm => {
                    Hm || !mm.initConversations ? this._handleLoadError("Could not load conversations script", Hm) : this._completeInitialization(mm.initConversations), this._isInitializing = !1
                  }))
                } catch (mm) {
                  this._handleLoadError("Error initializing conversations", mm), this._isInitializing = !1
                }
              } else Ua.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(mm) {
            if (this._remoteConfig) try {
              this._conversationsManager = mm(this._remoteConfig, this._instance), this._loadFailed = !1, Ua.info("Conversations loaded successfully")
            } catch (mm) {
              this._handleLoadError("Error completing conversations initialization", mm)
            } else Ua.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(mm, Hm) {
            Ua.error(mm, Hm), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Ua.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !XU(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : YD(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : qU(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? tU(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == PU ? void 0 : PU.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var mm, Hm;
            return null !== (mm = null === (Hm = this._conversationsManager) || void 0 === Hm ? void 0 : Hm.isVisible()) && void 0 !== mm && mm
          }
          sendMessage(mm, Hm, Um) {
            var dm = this;
            return EU((function*() {
              return dm._conversationsManager ? dm._conversationsManager.sendMessage(mm, Hm, Um) : (Ua.warn(da), null)
            }))()
          }
          getMessages(mm, Hm) {
            var Um = this;
            return EU((function*() {
              return Um._conversationsManager ? Um._conversationsManager.getMessages(mm, Hm) : (Ua.warn(da), null)
            }))()
          }
          markAsRead(mm) {
            var Hm = this;
            return EU((function*() {
              return Hm._conversationsManager ? Hm._conversationsManager.markAsRead(mm) : (Ua.warn(da), null)
            }))()
          }
          getTickets(mm) {
            var Hm = this;
            return EU((function*() {
              return Hm._conversationsManager ? Hm._conversationsManager.getTickets(mm) : (Ua.warn(da), null)
            }))()
          }
          requestRestoreLink(mm) {
            var Hm = this;
            return EU((function*() {
              return Hm._conversationsManager ? Hm._conversationsManager.requestRestoreLink(mm) : (Ua.warn(da), null)
            }))()
          }
          restoreFromToken(mm) {
            var Hm = this;
            return EU((function*() {
              return Hm._conversationsManager ? Hm._conversationsManager.restoreFromToken(mm) : (Ua.warn(da), null)
            }))()
          }
          restoreFromUrlToken() {
            var mm = this;
            return EU((function*() {
              return mm._conversationsManager ? mm._conversationsManager.restoreFromUrlToken() : (Ua.warn(da), null)
            }))()
          }
          getCurrentTicketId() {
            var mm, Hm;
            return null !== (mm = null === (Hm = this._conversationsManager) || void 0 === Hm ? void 0 : Hm.getCurrentTicketId()) && void 0 !== mm ? mm : null
          }
          getWidgetSessionId() {
            var mm, Hm;
            return null !== (mm = null === (Hm = this._conversationsManager) || void 0 === Hm ? void 0 : Hm.getWidgetSessionId()) && void 0 !== mm ? mm : null
          }
          _onIdentityChanged() {
            var mm;
            null === (mm = this._conversationsManager) || void 0 === mm || mm.setIdentity()
          }
          _onIdentityCleared() {
            var mm;
            null === (mm = this._conversationsManager) || void 0 === mm || mm.clearIdentity()
          }
        }
      },
      ra = {
        logs: class extends ha {
          constructor(mm) {
            super({
              get() {
                var Hm;
                return null == mm || null === (Hm = mm.config) || void 0 === Hm ? void 0 : Hm.logs
              },
              captureHintKey: ym,
              get remoteConfigWillArrive() {
                var Hm, Um;
                return !(null === (Hm = mm._shouldDisableFlags) || void 0 === Hm ? void 0 : Hm.call(mm)) || !!(null === (Um = PU._POSTHOG_REMOTE_CONFIG) || void 0 === Um || null === (Um = Um[mm.config.token]) || void 0 === Um ? void 0 : Um.config)
              }
            }, (() => function(mm) {
              var Hm;
              const Um = {};
              if (Um.distinctId = mm.get_distinct_id(), mm.sessionManager) {
                const {
                  sessionId: Hm,
                  windowId: dm,
                  sessionStartTimestamp: xm,
                  lastActivityTimestamp: Am
                } = mm.sessionManager.checkAndGetSessionAndWindowId(!0);
                Um.sessionId = Hm, Um.windowId = dm, tU(xm) || (Um.sessionStartTimestamp = xm), tU(Am) || (Um.lastActivityTimestamp = Am)
              }
              if ((null == PU || null === (Hm = PU.location) || void 0 === Hm ? void 0 : Hm.href) && (Um.currentUrl = mm.config.disable_capture_url_hashes ? ax(PU.location.href) : PU.location.href), mm.featureFlags) {
                const Hm = mm.featureFlags.getFlags();
                Hm && Hm.length > 0 && (Um.activeFeatureFlags = Hm)
              }
              return Um
            }(mm))), this._instance = mm, this.name = Mh, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const mm = SD("[logs]"),
              Hm = null == PU ? void 0 : PU.__PosthogExtensions__;
            if (!Hm) return void mm.error("PostHog Extensions not found.");
            const Um = Hm.loadExternalDependency;
            if (Um) return mm => {
              Um(this._instance, "logs", (Um => {
                const dm = Hm.logs;
                mm(Um, (null == dm ? void 0 : dm.initializeLogs) ? {
                  initialize: mm => dm.initializeLogs(mm),
                  replay(mm, Hm) {
                    var Um;
                    return null === (Um = dm.replayConsoleBuffer) || void 0 === Um ? void 0 : Um.call(dm, mm, Hm)
                  }
                } : void 0)
              }))
            };
            mm.error(rH)
          }
        }
      },
      ga = {
        metrics: class {
          constructor(mm) {
            this._instance = mm, this._logger = SD("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var mm;
            if (this._disposed) return;
            const Hm = !!(null === (mm = this._instance.config.metrics) || void 0 === mm ? void 0 : mm.network);
            Hm && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (mm => {
              let Hm = !0;
              const Um = () => Hm ? (mm => {
                  var Hm;
                  const Um = null === (Hm = mm.config.metrics) || void 0 === Hm ? void 0 : Hm.network;
                  return !0 === Um ? {} : Um || void 0
                })(mm) : void 0,
                dm = sa(mm, Um),
                xm = pa(mm, Um);
              return () => {
                Hm = !1, dm(), xm()
              }
            })(this._instance) : !Hm && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var mm;
            const Hm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.config) || void 0 === mm ? void 0 : mm.metrics;
            var Um;
            return this._core && this._resolvedFrom === Hm || (null === (Um = this._core) || void 0 === Um || Um.reset(), this._resolvedFrom = Hm, this._core = new uD(this._createHost(), function(mm) {
              var Hm, Um, dm, xm, Am;
              const Dm = null == mm ? void 0 : mm.resourceAttributes;
              return {
                serviceName: null !== (Hm = null == Dm ? void 0 : Dm["service.name"]) && void 0 !== Hm ? Hm : null == mm ? void 0 : mm.serviceName,
                serviceVersion: null !== (Um = null == Dm ? void 0 : Dm["service.version"]) && void 0 !== Um ? Um : null == mm ? void 0 : mm.serviceVersion,
                environment: null !== (dm = null == Dm ? void 0 : Dm["deployment.environment"]) && void 0 !== dm ? dm : null == mm ? void 0 : mm.environment,
                resourceAttributes: Dm,
                beforeSend: null == mm ? void 0 : mm.beforeSend,
                flushIntervalMs: null !== (xm = null == mm ? void 0 : mm.flushIntervalMs) && void 0 !== xm ? xm : 1e4,
                maxSeriesPerFlush: null !== (Am = null == mm ? void 0 : mm.maxSeriesPerFlush) && void 0 !== Am ? Am : 1e3
              }
            }(Hm), this._logger)), this._core
          }
          count(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Um = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(mm, Hm, Um)
          }
          gauge(mm, Hm, Um) {
            this._getCore().gauge(mm, Hm, Um)
          }
          histogram(mm, Hm, Um) {
            this._getCore().histogram(mm, Hm, Um)
          }
          flush(mm) {
            if (!this._core) return Promise.resolve();
            if (mm) {
              const Hm = this._core.drainWindow();
              return Hm && this._sendMetricsBatch(Hm, mm), Promise.resolve()
            }
            return this._core.flush().catch((mm => this._logger.error("PostHog metrics flush failed:", mm)))
          }
          reset() {
            var mm;
            null === (mm = this._core) || void 0 === mm || mm.reset()
          }
          dispose() {
            var mm, Hm;
            this._disposed = !0, null === (mm = this._stopNetworkMetrics) || void 0 === mm || mm.call(this), this._stopNetworkMetrics = void 0, null === (Hm = this._core) || void 0 === Hm || Hm.reset()
          }
          _createHost() {
            const mm = this._instance,
              Hm = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !mm.is_capturing()
              },
              _sendMetricsBatch: mm => Hm._sendMetricsBatch(mm),
              getLibraryId: () => Am.LIB_NAME,
              getLibraryVersion: () => Am.LIB_VERSION
            }
          }
          _sendMetricsBatch(mm, Hm) {
            return new Promise((Um => {
              let dm = !1;
              const xm = mm => {
                  dm || (dm = !0, clearTimeout(Am), Um(mm))
                },
                Am = setTimeout((() => xm({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Mx(Mx({
                method: "POST",
                url: this._metricsUrl(),
                data: mm,
                compression: "best-available",
                batchKey: "metrics"
              }, Hm && {
                transport: Hm
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(mm) {
                  const Hm = mm.statusCode;
                  if (Hm >= 200 && 300 > Hm) xm({
                    kind: "ok"
                  });
                  else if (413 === Hm) xm({
                    kind: "too-large"
                  });
                  else if (0 !== Hm && 408 !== Hm && 429 !== Hm && 500 > Hm) xm({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Hm}`)
                  });
                  else {
                    var Um;
                    xm({
                      kind: "retry-later",
                      error: null !== (Um = mm.error) && void 0 !== Um ? Um : new Error(`metrics request failed with status ${Hm}`)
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
      ya = {
        webMCP: class {
          constructor(mm) {
            this._instance = mm, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const mm = null == mU ? void 0 : mU.modelContext;
            if (!mm || !MU(mm.registerTool)) return;
            const Hm = Ma.get(mm);
            if (Hm) return Hm.instances.add(this._instance), void(this._isPatched = !0);
            const Um = {
                instances: new Set([this._instance])
              },
              dm = mm.registerTool,
              xm = this;
            xb(mm, "registerTool", (mm => {
              const Hm = mm;
              return function(mm) {
                let dm = mm;
                for (var Am = arguments.length, Dm = new Array(Am > 1 ? Am - 1 : 0), Bm = 1; Bm < Am; Bm++) Dm[Bm - 1] = arguments[Bm];
                try {
                  dm = xm._wrapTool(mm, Um)
                } catch (Um) {
                  return Hm.call(this, mm, ...Dm)
                }
                return Hm.call(this, dm, ...Dm)
              }
            })), mm.registerTool !== dm && (Ma.set(mm, Um), this._isPatched = !0)
          }
          _wrapTool(mm, Hm) {
            if (!mm || !MU(mm.execute)) return mm;
            const Um = mm.execute,
              dm = this,
              {
                tool: xm,
                injected: Am
              } = function(mm, Hm) {
                const Um = {
                    intent: !1,
                    model: !1
                  },
                  dm = mm.inputSchema;
                if (! function(mm) {
                    return !!qU(mm) || KU(mm) && Object.keys(mm).every((mm => Ka.has(mm) || mm.startsWith("x-"))) && !0 !== mm.additionalProperties && !KU(mm.additionalProperties) && (!mm.type || "object" === mm.type) && (!mm.properties || KU(mm.properties)) && (!mm.required || pU(mm.required))
                  }(dm)) return {
                  tool: va(mm),
                  injected: Um
                };
                const xm = (null == dm ? void 0 : dm.properties) || {},
                  Am = mm => ca(xm, mm) || pU(null == dm ? void 0 : dm.required) && dm.required.includes(mm);
                if (Um.intent = Hm.intent && !Am("context"), Um.model = Hm.model && !Am("llm_model"), !Um.intent && !Um.model) return {
                  tool: va(mm),
                  injected: Um
                };
                const Dm = Mx({}, xm),
                  Bm = pU(null == dm ? void 0 : dm.required) ? [...dm.required] : [];
                return Um.intent && (Dm.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Bm.includes("context") || Bm.push("context")), Um.model && (Dm.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Bm.includes("llm_model") || Bm.push("llm_model")), {
                  tool: va(mm, Mx(Mx({}, dm), {}, {
                    type: (null == dm ? void 0 : dm.type) || "object",
                    properties: Dm,
                    required: Bm
                  })),
                  injected: Um
                }
              }(mm, function(mm) {
                const Hm = {
                  intent: !1,
                  model: !1
                };
                for (const Um of mm.instances) {
                  const mm = qa(Um.config.capture_webmcp);
                  Hm.intent || (Hm.intent = !0 === (null == mm ? void 0 : mm.intent)), Hm.model || (Hm.model = !0 === (null == mm ? void 0 : mm.model))
                }
                return Hm
              }(Hm));
            return Object.defineProperty(xm, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Dm = arguments.length, Bm = new Array(Dm), Pm = 0; Pm < Dm; Pm++) Bm[Pm] = arguments[Pm];
                const Lm = new Date,
                  Fm = function(mm, Hm) {
                    if (!KU(mm)) return {};
                    try {
                      const Um = Hm.intent ? Xa(mm.context, 2048, !0) : void 0,
                        dm = Hm.model ? Xa(mm.llm_model, 256) : void 0;
                      return Mx(Mx({}, Um && "{}" !== Um ? {
                        intent: Um
                      } : {}), dm && "unknown" !== dm.toLowerCase() ? {
                        model: dm
                      } : {})
                    } catch (mm) {
                      return {}
                    }
                  }(Bm[0], Am),
                  hm = function(mm, Hm) {
                    const Um = mm[0];
                    if (!KU(Um)) return mm;
                    try {
                      const dm = Hm.intent && ca(Um, "context"),
                        xm = Hm.model && ca(Um, "llm_model");
                      if (!dm && !xm) return mm;
                      const Am = Mx({}, Um);
                      return dm && delete Am.context, xm && delete Am.llm_model, [Am, ...mm.slice(1)]
                    } catch (Hm) {
                      return mm
                    }
                  }(Bm, Am);
                let bm;
                try {
                  bm = Um.apply(this === xm ? mm : this, hm)
                } catch (mm) {
                  throw dm._captureToolCall(Hm, xm, Lm, !0, Fm), mm
                }
                return (am = bm) && "function" == typeof am.then ? Promise.resolve(bm).then((mm => (dm._captureToolCall(Hm, xm, Lm, ta(mm), Fm), mm)), (mm => {
                  throw dm._captureToolCall(Hm, xm, Lm, !0, Fm), mm
                })) : (dm._captureToolCall(Hm, xm, Lm, ta(bm), Fm), bm);
                var am
              }
            }), xm
          }
          _captureToolCall(mm, Hm, Um, dm, xm) {
            const Am = Date.now() - Um.getTime();
            for (const Dm of mm.instances) {
              const Bm = qa(Dm.config.capture_webmcp);
              if (Bm) try {
                Dm.capture("$mcp_tool_call", Mx(Mx({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Hm.name,
                  $mcp_resource_name: Hm.name,
                  $mcp_tool_description: Hm.description,
                  $mcp_server_name: null == HU ? void 0 : HU.hostname,
                  $mcp_duration_ms: Am,
                  $mcp_is_error: dm
                }, Bm.intent && xm.intent ? {
                  $mcp_intent: xm.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Bm.model && xm.model ? {
                  $mcp_llm_model: xm.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Um
                })
              } catch (mm) {
                continue
              }
            }
          }
        }
      };
    Wh.__defaultExtensionClasses = Mx({}, Mx(Mx(Mx(Mx(Mx(Mx(Mx(Mx(Mx(Mx(Mx(Mx(Mx(Mx({}, ja), Za), Ca), na), oa), za), ua), Ja), Ta), ea), Sa), ra), ga), ya));
    const Ea = function() {
      Am.SDK_DIST_CHANNEL = "npm";
      const mm = ch[Sh] = new Wh;
      return function() {
        function mm() {
          mm.done || (mm.done = !0, eF = !1, gD(ch, (function(mm) {
            mm._dom_loaded()
          })))
        }(null == mU ? void 0 : mU.addEventListener) ? "complete" === mU.readyState ? mm() : wD(mU, "DOMContentLoaded", mm, {
          capture: !1
        }): wH && eD.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), mm
    }()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);