export const id = 340;
export const ids = [340];
export const modules = {
  43838: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => Wh,
      f: () => UM
    });
    const EU = "0.9.4",
      cU = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: EU
      };
    var XU = cU;
    const dU = "$early_access_features",
      HU = "$active_feature_flags",
      sU = "$feature_flag_details",
      hU = "$feature_flag_errors",
      DU = "$feature_flag_evaluated_at",
      vU = "$feature_flag_request_id",
      AU = "$minimal_flag_called_events",
      nU = "$enabled_feature_flags",
      MU = "$stored_group_properties",
      KU = "$stored_person_properties",
      VU = "$flag_call_reported",
      bU = "$flag_call_reported_session_id",
      CU = "$feature_flag_payloads",
      rU = "$override_feature_flags",
      TU = "$override_feature_flag_payloads",
      fU = "visibilitychange",
      WU = "$people_distinct_id",
      qU = "distinct_id",
      lU = "$device_id",
      RU = "$device_model",
      FU = "__alias",
      PU = "__cmpns",
      IU = "$fbc",
      ZU = "$fbc_persistence",
      xU = "$fbp",
      zU = "$fbp_persistence",
      BU = "__timers",
      uU = "$autocapture_disabled_server_side",
      YU = "$heatmaps_enabled_server_side",
      NU = "$exception_capture_enabled_server_side",
      LU = "$error_tracking_suppression_rules",
      GU = "$error_tracking_capture_extension_exceptions",
      SU = "$web_vitals_enabled_server_side",
      iU = "$dead_clicks_enabled_server_side",
      jU = "$product_tours_enabled_server_side",
      eU = "$logs_capture_enabled_server_side",
      QU = "$web_vitals_allowed_metrics",
      tU = "$session_recording_remote_config",
      JU = "$session_recording_enabled_server_side",
      yU = "$replay_sample_rate",
      kU = "$replay_override_sampling",
      oU = "$replay_override_linked_flag",
      gU = "$replay_override_url_trigger",
      mU = "$replay_override_event_trigger",
      wU = "$sesid",
      OU = "$session_is_sampled",
      Up = "$session_past_minimum_duration",
      pp = "$session_recording_url_trigger_activated_session",
      ap = "$session_recording_event_trigger_activated_session",
      Ep = "$debug_first_full_snapshot_timestamp",
      cp = "$sess_rec_flush_size",
      Xp = "$groups",
      dp = "$surveys",
      Hp = "$surveys_loaded_at",
      sp = "$surveys_activated",
      hp = "$surveys_activated_session",
      Dp = "$surveys_activated_timestamps",
      vp = "ph_product_tours",
      Ap = "$product_tours_activated",
      np = "$product_tours_activated_session",
      Mp = "$conversations_widget_session_id",
      Kp = "$conversations_ticket_id",
      Vp = "$conversations_widget_state",
      bp = "$conversations_user_traits",
      Cp = "$user_state",
      rp = "$client_session_props",
      Tp = "$capture_rate_limit",
      fp = "$initial_campaign_params",
      Wp = "$initial_referrer_info",
      qp = "$initial_person_info",
      lp = "$epp",
      Rp = "$posthog_cookieless",
      Fp = "$cookieless_mode",
      Pp = "$sdk_debug_extensions_init_method",
      Ip = "$sdk_debug_extensions_init_time_ms",
      Zp = "$sdk_debug_recording_script_not_loaded",
      xp = "$sdk_debug_replay_stale_config",
      zp = "$sdk_debug_replay_event_trigger_status",
      Bp = "$sdk_debug_replay_linked_flag_trigger_status",
      Yp = "$sdk_debug_replay_matched_recording_trigger_groups",
      Np = "$sdk_debug_replay_pending_trigger_conditions",
      Lp = "$sdk_debug_replay_remote_trigger_matching_config",
      Gp = "$sdk_debug_replay_trigger_groups_count",
      Sp = "$sdk_debug_replay_url_trigger_status",
      ip = "$session_recording_start_reason",
      jp = "PostHog loadExternalDependency extension not found.",
      ep = "anonymous",
      Qp = "identified",
      tp = "identified_only",
      Jp = "beforeunload",
      yp = "$pageview",
      kp = "$pageleave",
      op = "$identify",
      gp = "$groupidentify",
      mp = "u" > typeof window ? window : void 0,
      wp = "u" > typeof globalThis ? globalThis : mp,
      Op = null == wp ? void 0 : wp.navigator,
      Ua = null == wp ? void 0 : wp.document,
      pa = null == wp ? void 0 : wp.location,
      aa = null == wp ? void 0 : wp.fetch,
      Ea = (null == wp ? void 0 : wp.XMLHttpRequest) && "withCredentials" in new wp.XMLHttpRequest ? wp.XMLHttpRequest : void 0,
      ca = null == wp ? void 0 : wp.AbortController,
      Xa = null == wp ? void 0 : wp.CompressionStream,
      da = null == Op ? void 0 : Op.userAgent,
      Ha = "undefined" != typeof globalThis ? globalThis : mp;
    Ha && "undefined" == typeof self && (Ha.self = Ha), Ha && "undefined" == typeof File && (Ha.File = function() {});
    const sa = null != mp ? mp : {};
    var ha = function(UU) {
        return UU.AnonymousId = "anonymous_id", UU.DistinctId = "distinct_id", UU.Props = "props", UU.EnablePersonProcessing = "enable_person_processing", UU.PersonMode = "person_mode", UU.FeatureFlagDetails = "feature_flag_details", UU.FeatureFlags = "feature_flags", UU.FeatureFlagPayloads = "feature_flag_payloads", UU.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", UU.BootstrapFeatureFlags = "bootstrap_feature_flags", UU.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", UU.OverrideFeatureFlags = "override_feature_flags", UU.Queue = "queue", UU.AiQueue = "ai_queue", UU.AiCaptureQueue = "ai_capture_queue", UU.LogsQueue = "logs_queue", UU.OptedOut = "opted_out", UU.SessionId = "session_id", UU.SessionStartTimestamp = "session_start_timestamp", UU.SessionLastTimestamp = "session_timestamp", UU.PersonProperties = "person_properties", UU.GroupProperties = "group_properties", UU.InstalledAppBuild = "installed_app_build", UU.InstalledAppVersion = "installed_app_version", UU.SessionReplay = "session_replay", UU.PushRegistered = "push_registered", UU.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", UU.SurveyLastSeenDate = "survey_last_seen_date", UU.SurveysInProgress = "surveys_in_progress", UU.SurveysSeen = "surveys_seen", UU.Surveys = "surveys", UU.RemoteConfig = "remote_config", UU.FlagsEndpointWasHit = "flags_endpoint_was_hit", UU.DeviceId = "device_id", UU
      }({}),
      Da = function(UU) {
        return UU.GZipJS = "gzip-js", UU.Base64 = "base64", UU
      }({});
    const va = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Aa = ["token"];

    function na(UU, pU) {
      return -1 !== UU.indexOf(pU)
    }
    const Ma = function(UU) {
        return UU.trim()
      },
      Ka = function(UU) {
        return UU.replace(/^\$/, "")
      };

    function Va(UU) {
      var pU;
      const aU = [];
      return null !== (pU = JSON.stringify(UU, (function(UU, pU) {
        if ("bigint" == typeof pU) return pU.toString();
        if ("function" != typeof pU && "symbol" != typeof pU) {
          if (pU instanceof Error) return {
            name: pU.name,
            message: pU.message,
            stack: pU.stack
          };
          if (pU && "object" == typeof pU) {
            for (; aU.length > 0 && aU[aU.length - 1] !== this;) aU.pop();
            if (aU.includes(pU)) return "[Circular]";
            aU.push(pU)
          }
          return pU
        }
      }))) && void 0 !== pU ? pU : "null"
    }
    const ba = Object.prototype,
      Ca = ba.hasOwnProperty,
      ra = ba.toString,
      Ta = Array.isArray || function(UU) {
        return "[object Array]" === ra.call(UU)
      },
      fa = UU => "function" == typeof UU,
      Wa = UU => UU === Object(UU) && !Ta(UU),
      qa = UU => {
        if (Wa(UU)) {
          for (const pU in UU)
            if (Ca.call(UU, pU)) return !1;
          return !0
        }
        return !1
      },
      la = UU => void 0 === UU,
      Ra = UU => "[object String]" == ra.call(UU),
      Fa = UU => Ra(UU) && 0 === UU.trim().length,
      Pa = UU => null === UU,
      Ia = UU => la(UU) || Pa(UU),
      Za = UU => "[object Number]" == ra.call(UU) && UU == UU,
      xa = UU => Za(UU) && UU > 0,
      za = UU => "[object Boolean]" === ra.call(UU),
      Ba = UU => na(va, UU),
      ua = UU => na(Aa, UU);

    function Ya(UU) {
      return null === UU || "object" != typeof UU
    }

    function Na(UU, pU) {
      return {}.toString.call(UU) === `[object ${pU}]`
    }

    function La(UU) {
      switch ({}.toString.call(UU)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Sa(UU, Error)
      }
    }

    function Ga(UU) {
      return "u" > typeof Event && Sa(UU, Event)
    }

    function Sa(UU, pU) {
      try {
        return UU instanceof pU
      } catch (UU) {
        return !1
      }
    }
    const ia = [!0, "true", 1, "1", "yes"],
      ja = UU => na(ia, UU),
      ea = [!1, "false", 0, "0", "no"];

    function Qa(UU, pU, aU, EU, cU, XU, dU) {
      try {
        var HU = UU[XU](dU),
          sU = HU.value
      } catch (UU) {
        return void aU(UU)
      }
      HU.done ? pU(sU) : Promise.resolve(sU).then(EU, cU)
    }

    function ta(UU) {
      return function() {
        var pU = this,
          aU = arguments;
        return new Promise((function(EU, cU) {
          var XU = UU.apply(pU, aU);

          function dU(UU) {
            Qa(XU, EU, cU, dU, HU, "next", UU)
          }

          function HU(UU) {
            Qa(XU, EU, cU, dU, HU, "throw", UU)
          }
          dU(void 0)
        }))
      }
    }
    const Ja = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ya = new Map,
      ka = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!UU) return !1;
        const aU = function(UU, pU) {
            let aU = "";
            for (let EU = 0; pU.length > EU; EU++) {
              const UU = pU[EU];
              aU += UU.length + ":" + UU
            }
            return UU.length + ":" + UU + "|" + pU.length + ":" + aU
          }(UU, pU),
          EU = ya.get(aU);
        if (void 0 !== EU) return EU;
        const cU = UU.toLowerCase(),
          XU = Ja.concat(pU).some((UU => -1 !== cU.indexOf(UU.toLowerCase())));
        return 256 > ya.size || ya.clear(), ya.set(aU, XU), XU
      };

    function oa(UU, pU, aU, EU, cU) {
      return pU > aU && (EU.warn("min cannot be greater than max."), pU = aU), Za(UU) ? UU > aU ? (EU.warn(" cannot be  greater than max: " + aU + ". Using max value instead."), aU) : pU > UU ? (EU.warn(" cannot be less than min: " + pU + ". Using min value instead."), pU) : UU : (EU.warn(" must be a number. using max or fallback. max: " + aU + ", fallback: " + cU), oa(null != cU ? cU : aU, pU, aU, EU))
    }
    var ga = class {
      constructor(UU) {
        this._buckets = {}, this._onBucketRateLimited = UU._onBucketRateLimited, this._bucketSize = oa(UU.bucketSize, 0, 100, UU._logger), this._refillRate = oa(UU.refillRate, 0, this._bucketSize, UU._logger), this._refillInterval = oa(UU.refillInterval, 0, 864e5, UU._logger)
      }
      _applyRefill(UU, pU) {
        const aU = Math.floor((pU - UU.lastAccess) / this._refillInterval);
        aU > 0 && (UU.tokens = Math.min(UU.tokens + aU * this._refillRate, this._bucketSize), UU.lastAccess = UU.lastAccess + aU * this._refillInterval)
      }
      consumeRateLimit(UU) {
        var pU;
        const aU = Date.now(),
          EU = String(UU);
        let cU = this._buckets[EU];
        return cU ? this._applyRefill(cU, aU) : (cU = {
          tokens: this._bucketSize,
          lastAccess: aU
        }, this._buckets[EU] = cU), 0 === cU.tokens || (cU.tokens--, 0 === cU.tokens && (null === (pU = this._onBucketRateLimited) || void 0 === pU || pU.call(this, UU)), 0 === cU.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const ma = "Mobile",
      wa = "Android",
      Oa = "Tablet",
      UE = "Android Tablet",
      pE = "iPad",
      aE = "Apple Watch",
      EE = "Safari",
      cE = "BlackBerry",
      XE = "Samsung Internet",
      dE = "Chrome",
      HE = "Chrome iOS",
      sE = "Internet Explorer",
      hE = "Internet Explorer Mobile",
      DE = "Opera",
      vE = "Microsoft Edge",
      AE = "Firefox",
      nE = "Firefox iOS",
      ME = "Nintendo",
      KE = "PlayStation",
      VE = "Xbox",
      bE = "Android Mobile",
      CE = "Mobile Safari",
      rE = "Windows",
      TE = "Windows Phone",
      fE = "Nokia",
      WE = "Ouya",
      qE = "Generic " + ma.toLowerCase(),
      lE = "Generic " + Oa.toLowerCase(),
      RE = "Konqueror",
      FE = "Oculus Browser",
      PE = "Vivaldi",
      IE = "Yandex",
      ZE = "Whale",
      xE = "DuckDuckGo",
      zE = "Pale Moon",
      BE = "Waterfox",
      uE = "Brave",
      YE = "Claude",
      NE = "Codex",
      LE = "ChatGPT",
      GE = "Google Search App",
      SE = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      iE = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      jE = new RegExp(VE, "i"),
      eE = new RegExp("PlayStation \\w+", "i"),
      QE = new RegExp("Nintendo \\w+", "i"),
      tE = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      JE = {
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
      yE = function(UU, pU, aU, EU) {
        pU = pU || "";
        const cU = function(UU) {
          return (null == UU ? void 0 : UU.brave) ? uE : null
        }(aU);
        return cU || ((null == EU ? void 0 : EU.detectGoogleSearchApp) && na(UU, "GSA/") ? GE : na(UU, " OPR/") && na(UU, "Mini") ? "Opera Mini" : na(UU, " OPR/") ? DE : tE.test(UU) ? cE : na(UU, "IEMobile") || na(UU, "WPDesktop") ? hE : na(UU, "OculusBrowser") ? FE : na(UU, "SamsungBrowser") ? XE : na(UU, "Edge") || na(UU, "Edg/") ? vE : na(UU, "Vivaldi/") ? PE : na(UU, "YaBrowser/") ? IE : na(UU, "Whale/") ? ZE : na(UU, "DuckDuckGo/") || na(UU, "Ddg/") ? xE : na(UU, "Claude/") ? YE : na(UU, "Codex/") ? NE : na(UU, "ChatGPT/") ? LE : na(UU, "FBIOS") ? "Facebook Mobile" : na(UU, "UCWEB") || na(UU, "UCBrowser") ? "UC Browser" : na(UU, "CriOS") ? HE : na(UU, "CrMo") || na(UU, dE) ? dE : na(UU, wa) && na(UU, EE) ? bE : na(UU, "FxiOS") ? nE : na(UU.toLowerCase(), RE.toLowerCase()) ? RE : na(UU, "Brave/") ? uE : ((UU, pU) => pU && na(pU, "Apple") || function(UU) {
          return na(UU, EE) && !na(UU, dE) && !na(UU, wa)
        }(UU))(UU, pU) ? na(UU, ma) ? CE : EE : na(UU, "PaleMoon/") ? zE : na(UU, "Waterfox/") ? BE : na(UU, AE) ? AE : na(UU, "MSIE") || na(UU, "Trident/") ? sE : na(UU, "Gecko") ? AE : "")
      },
      kE = {
        [hE]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [vE]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [dE]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [HE]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [EE]: [SE],
        [CE]: [SE],
        [DE]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [AE]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [nE]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [RE]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [cE]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), SE],
        [bE]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [XE]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [FE]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [PE]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [IE]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [ZE]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [uE]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [YE]: [iE],
        [NE]: [iE],
        [LE]: [iE],
        [xE]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [zE]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [BE]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [GE]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [sE]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      oE = function(UU, pU, aU, EU) {
        const cU = yE(UU, pU, aU, EU),
          XU = kE[cU];
        if (la(XU)) return null;
        for (let dU = 0; XU.length > dU; dU++) {
          const pU = UU.match(XU[dU]);
          if (pU) return parseFloat(pU[pU.length - 2])
        }
        return null
      },
      gE = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), UU => [VE, UU && UU[1] || ""]],
        [new RegExp(ME, "i"), [ME, ""]],
        [new RegExp(KE, "i"), [KE, ""]],
        [tE, [cE, ""]],
        [new RegExp(rE, "i"), (UU, pU) => {
          if (/Phone/.test(pU) || /WPDesktop/.test(pU)) return [TE, ""];
          if (new RegExp(ma).test(pU) && !/IEMobile\b/.test(pU)) return ["Windows Mobile", ""];
          const aU = /Windows NT ([0-9.]+)/i.exec(pU);
          if (aU && aU[1]) {
            let UU = JE[aU[1]] || "";
            return /arm/i.test(pU) && (UU = "RT"), [rE, UU]
          }
          return [rE, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, UU => UU && UU[3] ? ["iOS", [UU[3], UU[4], UU[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, UU => {
          let pU = "";
          return UU && UU.length >= 3 && (pU = la(UU[2]) ? UU[3] : UU[2]), ["watchOS", pU]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), UU => UU && UU[2] ? [wa, [UU[2], UU[3], UU[4] || "0"].join(".")] : [wa, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, UU => {
          const pU = ["Mac OS X", ""];
          return UU && UU[1] && (pU[1] = [UU[1], UU[2], UU[3] || "0"].join(".")), pU
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      mE = function(UU) {
        for (let pU = 0; gE.length > pU; pU++) {
          const [aU, EU] = gE[pU], cU = aU.exec(UU), XU = cU && (fa(EU) ? EU(cU, UU) : EU);
          if (XU) return XU
        }
        return ["", ""]
      },
      wE = function(UU) {
        return QE.test(UU) ? ME : eE.test(UU) ? KE : jE.test(UU) ? VE : new RegExp(WE, "i").test(UU) ? WE : new RegExp("(Windows Phone|WPDesktop)", "i").test(UU) ? TE : /iPad/.test(UU) ? pE : /iPod/.test(UU) ? "iPod Touch" : /iPhone/.test(UU) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(UU) ? aE : tE.test(UU) ? cE : /(kobo)\s(ereader|touch)/i.test(UU) ? "Kobo" : new RegExp(fE, "i").test(UU) ? fE : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(UU) || /(kf[a-z]+)( bui|\)).+silk\//i.test(UU) ? "Kindle Fire" : /(Android|ZTE)/i.test(UU) ? new RegExp(ma).test(UU) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(UU) || /pixel[\daxl ]{1,6}/i.test(UU) && !/pixel c/i.test(UU) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(UU) || /lmy47v/i.test(UU) && !/QTAQZ3/i.test(UU) ? wa : UE : new RegExp("(pda|Mobile)", "i").test(UU) ? qE : new RegExp(Oa, "i").test(UU) && !new RegExp("Tablet pc", "i").test(UU) ? lE : ""
      },
      OE = function(UU, pU) {
        var aU;
        const EU = wE(UU);
        return EU === pE || EU === UE || "Kobo" === EU || "Kindle Fire" === EU || EU === lE ? Oa : EU === ME || EU === VE || EU === KE || EU === WE ? "Console" : EU === aE ? "Wearable" : EU ? ma : "Android" === (null == pU ? void 0 : pU.userAgentDataPlatform) && (null !== (aU = null == pU ? void 0 : pU.maxTouchPoints) && void 0 !== aU ? aU : 0) > 0 ? 600 > Math.min(null !== (cU = null == pU ? void 0 : pU.screenWidth) && void 0 !== cU ? cU : 0, null !== (XU = null == pU ? void 0 : pU.screenHeight) && void 0 !== XU ? XU : 0) / (null !== (dU = null == pU ? void 0 : pU.devicePixelRatio) && void 0 !== dU ? dU : 1) ? ma : Oa : "Desktop";
        var cU, XU, dU
      },
      Uc = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      pc = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Uc],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Uc],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Uc],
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
      ac = "[Truncated]",
      Ec = "[Unserializable]";

    function cc(UU) {
      let pU = "";
      for (let aU = 0; UU.length > aU; aU++) {
        const EU = UU.charCodeAt(aU);
        if (55296 > EU || EU > 56319) pU += 56320 > EU || EU > 57343 ? UU[aU] : "\ufffd";
        else {
          const EU = UU.charCodeAt(aU + 1);
          56320 > EU || EU > 57343 ? pU += "\ufffd" : (pU += UU[aU] + UU[aU + 1], aU++)
        }
      }
      return pU
    }

    function Xc(UU, pU) {
      if (!pU) return UU;
      let aU = [];
      try {
        aU = Object.keys(pU)
      } catch (UU) {
        aU = []
      }
      for (const EU of aU) {
        let aU;
        try {
          aU = pU[EU]
        } catch (UU) {
          aU = Ec
        }
        Object.defineProperty(UU, EU, {
          value: aU,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return UU
    }
    Date, Date;
    const dc = 3e5;
    var Hc = class {
      record(UU) {
        if ("too-large" === UU.kind) return;
        if ("retry-later" !== UU.kind) return void this.reset();
        if (!UU.retryAfterMs) return;
        const pU = this.isOpen(),
          aU = Date.now(),
          EU = Math.min(UU.retryAfterMs, dc);
        if (!pU) return this._installedAt = aU, void(this._until = aU + EU);
        this._until = Math.max(this._until, Math.min(aU + EU, this._installedAt + dc))
      }
      remainingMs() {
        const UU = Date.now();
        if (this._installedAt - 5e3 > UU) return this.reset(), 0;
        const pU = Math.min(dc, Math.max(0, this._until - UU));
        return 0 === pU && this.reset(), pU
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
    const sc = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function hc(UU, pU) {
      return "string" == typeof(aU = UU) && sc.test(aU) ? UU : pU();
      var aU
    }

    function Dc(UU, pU) {
      const aU = new Error(pU);
      try {
        Object.defineProperty(aU, "name", {
          value: UU,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (UU) {}
      return aU
    }

    function vc(UU) {
      return UU ? UU.split("#")[0] : UU
    }

    function Ac(UU) {
      try {
        return UU()
      } catch (UU) {
        return
      }
    }

    function nc(UU, pU) {
      const aU = setTimeout(UU, pU);
      return null != aU && aU.unref && (null == aU || aU.unref()), aU
    }

    function Mc(UU, pU, aU) {
      return Kc.apply(this, arguments)
    }

    function Kc() {
      return (Kc = ta((function*(UU, pU, aU) {
        let EU;
        try {
          return yield Promise.race([UU, new Promise(((UU, cU) => {
            EU = nc((() => {
              try {
                null == aU || aU(), UU()
              } catch (UU) {
                cU(UU)
              }
            }), pU)
          }))])
        } finally {
          clearTimeout(EU)
        }
      }))).apply(this, arguments)
    }

    function Vc(UU) {
      return Vc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Vc(UU)
    }

    function bc(UU, pU, aU) {
      return (pU = function(UU) {
        var pU = function(UU) {
          if ("object" != Vc(UU) || !UU) return UU;
          var pU = UU[Symbol.toPrimitive];
          if (void 0 !== pU) {
            var aU = pU.call(UU, "string");
            if ("object" != Vc(aU)) return aU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(UU)
        }(UU);
        return "symbol" == Vc(pU) ? pU : pU + ""
      }(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Cc(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function rc(UU) {
      for (var pU = 1; arguments.length > pU; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? Cc(Object(aU), !0).forEach((function(pU) {
          bc(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : Cc(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }
    let Tc, fc, Wc, qc;

    function lc(UU) {
      var pU;
      const aU = globalThis._posthogChunkIds,
        EU = globalThis._debugIds;
      if (!aU && !EU) return;
      const cU = aU ? Object.keys(aU) : [],
        XU = EU ? Object.keys(EU) : [];
      if (qc && Rc(aU, cU, fc) && Rc(EU, XU, Wc)) return qc;
      fc = aU ? rc({}, aU) : void 0, Wc = EU ? rc({}, EU) : void 0, qc = {}, null !== (pU = Tc) && void 0 !== pU || (Tc = {});
      const dU = (pU, aU) => {
        for (const cU of pU) {
          const pU = aU[cU];
          if (!pU) continue;
          const XU = null == Tc ? void 0 : Tc[cU];
          if (XU) {
            qc[XU] = pU;
            continue
          }
          const dU = UU(cU);
          for (let UU = dU.length - 1; UU >= 0; UU--) {
            var EU;
            const aU = null === (EU = dU[UU]) || void 0 === EU ? void 0 : EU.filename;
            if (aU) {
              qc[aU] = pU, Tc[cU] = aU;
              break
            }
          }
        }
      };
      return EU && dU(XU, EU), aU && dU(cU, aU), qc
    }

    function Rc(UU, pU, aU) {
      return UU && aU ? pU.length === Object.keys(aU).length && pU.every((pU => UU[pU] === aU[pU])) : UU === aU
    }
    var Fc = class {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = UU, this.stackParser = pU, this.modifiers = aU
      }
      buildFromUnknown(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = pU && pU.mechanism || {
            handled: !0,
            type: "generic"
          },
          EU = this.buildCoercingContext(aU, pU, 0).apply(UU),
          cU = this.buildParsingContext(pU),
          XU = this.parseStacktrace(EU, cU);
        return {
          $exception_list: this.convertToExceptionList(XU, aU),
          $exception_level: "error"
        }
      }
      modifyFrames(UU) {
        var pU = this;
        return ta((function*() {
          for (const aU of UU) aU.stacktrace && aU.stacktrace.frames && Ta(aU.stacktrace.frames) && (aU.stacktrace.frames = yield pU.applyModifiers(aU.stacktrace.frames));
          return UU
        }))()
      }
      coerceFallback(UU) {
        var pU;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (pU = UU.syntheticException) || void 0 === pU ? void 0 : pU.stack,
          synthetic: !0
        }
      }
      parseStacktrace(UU, pU) {
        var aU;
        let EU, cU;
        if (null != UU.cause && (EU = this.parseStacktrace(UU.cause, pU)), "" != UU.stack && null != UU.stack) try {
          cU = this.applyChunkIds(this.stackParser(UU.stack, UU.synthetic ? pU.skipFirstLines : 0), pU.chunkIdMap)
        } catch (UU) {}
        return rc(rc({}, UU), {}, {
          cause: EU,
          stack: cU,
          errors: null === (aU = UU.errors) || void 0 === aU ? void 0 : aU.map((UU => this.parseStacktrace(UU, pU)))
        })
      }
      applyChunkIds(UU, pU) {
        return UU.map((UU => (UU.filename && pU && (UU.chunk_id = pU[UU.filename]), UU)))
      }
      applyCoercers(UU, pU) {
        for (const aU of this.coercers)
          if (aU.match(UU)) return aU.coerce(UU, pU);
        return this.coerceFallback(pU)
      }
      applyModifiers(UU) {
        var pU = this;
        return ta((function*() {
          let aU = UU;
          for (const UU of pU.modifiers) aU = yield UU(aU);
          return aU
        }))()
      }
      convertToExceptionList(UU, pU) {
        const aU = [],
          EU = (UU, cU, XU) => {
            var dU;
            const HU = aU.length,
              sU = void 0 === cU ? rc(rc({
                type: "string" == typeof pU.type && pU.type.length > 0 ? pU.type : "generic"
              }, "boolean" == typeof pU.handled ? {
                handled: pU.handled
              } : void 0 === pU.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof pU.synthetic ? pU.synthetic : UU.synthetic,
                exception_id: HU
              }) : {
                type: "chained",
                source: XU,
                synthetic: UU.synthetic,
                exception_id: HU,
                parent_id: cU
              },
              hU = {
                type: UU.type,
                value: UU.value,
                mechanism: sU
              };
            UU.stack && (hU.stacktrace = {
              type: "raw",
              frames: UU.stack
            }), aU.push(hU), UU.cause && EU(UU.cause, HU, "cause");
            for (const pU of null !== (dU = UU.errors) && void 0 !== dU ? dU : []) EU(pU, HU, "member")
          };
        return EU(UU), aU
      }
      buildParsingContext(UU) {
        var pU;
        return {
          chunkIdMap: lc(this.stackParser),
          skipFirstLines: null !== (pU = UU.skipFirstLines) && void 0 !== pU ? pU : 1
        }
      }
      getAggregateErrors(UU) {
        try {
          if (La(UU)) {
            let aU = Object.getPrototypeOf(UU);
            for (let EU = 0; aU && 100 > EU; EU++) {
              var pU;
              const EU = null === (pU = Object.getOwnPropertyDescriptor(aU, "constructor")) || void 0 === pU ? void 0 : pU.value;
              if ("function" == typeof EU && "AggregateError" === EU.name) {
                const pU = UU.errors;
                return Ta(pU) ? pU : void 0
              }
              aU = Object.getPrototypeOf(aU)
            }
          }
        } catch (UU) {}
      }
      buildCoercingContext(UU, pU) {
        var aU = this;
        let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cU = 0,
          XU = 0,
          dU = !1;
        const HU = new Set,
          sU = [],
          hU = {},
          DU = function(UU, pU) {
            let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const DU = vU(pU, EU),
              AU = DU.apply;
            if (DU.apply = pU => {
                sU.push(UU);
                try {
                  return AU(pU)
                } finally {
                  sU.pop()
                }
              }, EU > 4 || EU > 0 && -1 !== sU.indexOf(UU)) return aU.coerceFallback(DU);
            const nU = "object" == typeof UU && null !== UU || "function" == typeof UU;
            if (0 === EU && cU >= 50 || nU && HU.has(UU)) return;
            nU && HU.add(UU), 0 === EU && cU++;
            const MU = aU.getAggregateErrors(UU);
            let KU, VU;
            dU || (dU = !!MU);
            try {
              if (KU = aU.applyCoercers(UU, DU), !KU) throw hU
            } catch (UU) {
              if (UU === hU) return void(0 === EU && cU--);
              if (!dU) throw UU;
              KU = aU.coerceFallback(DU)
            }
            if (!MU || cU >= 50) return KU;
            try {
              VU = MU.length
            } catch (UU) {
              return KU
            }
            if (!Number.isInteger(VU) || 0 > VU || VU > 4294967295) return KU;
            const bU = [];
            for (let dU = 0; 50 > cU && 1e3 > XU && VU > dU; dU++) {
              let EU;
              XU++;
              try {
                EU = DU.next(MU[dU])
              } catch (UU) {
                cU++, EU = aU.coerceFallback(vU(pU + 1))
              }
              EU && bU.push(EU)
            }
            return rc(rc({}, KU), {}, {
              errors: bU
            })
          },
          vU = function(aU) {
            let EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return rc(rc({}, pU), {}, {
              syntheticException: 0 == aU ? pU.syntheticException : void 0,
              mechanism: 0 == aU ? UU : {},
              apply(UU) {
                const pU = DU(UU, aU, EU + 1);
                if (!pU) throw hU;
                return pU
              },
              next: UU => DU(UU, aU + 1)
            })
          },
          AU = vU(EU);
        return rc(rc({}, AU), {}, {
          apply: UU => {
            var pU;
            return null !== (pU = DU(UU, EU)) && void 0 !== pU ? pU : this.coerceFallback(AU)
          }
        })
      }
    };
    const Pc = /^([a-z][a-z0-9.+-]+):/i,
      Ic = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Zc(UU) {
      if (!UU || "<anonymous>" === UU) return !1;
      const pU = Pc.exec(UU);
      return !pU || Ic.includes(pU[1].toLowerCase())
    }

    function xc(UU, pU, aU, EU, cU) {
      const XU = {
        platform: UU,
        filename: pU,
        function: "<anonymous>" === aU ? "?" : aU,
        in_app: Zc(pU)
      };
      return la(EU) || (XU.lineno = EU), la(cU) || (XU.colno = cU), XU
    }
    const zc = (UU, pU) => {
        const aU = -1 !== UU.indexOf("safari-extension"),
          EU = -1 !== UU.indexOf("safari-web-extension");
        return aU || EU ? [-1 !== UU.indexOf("@") ? UU.split("@")[0] : "?", aU ? `safari-extension:${pU}` : `safari-web-extension:${pU}`] : [UU, pU]
      },
      Bc = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      uc = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Yc = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Nc = (UU, pU) => {
        const aU = Bc.exec(UU);
        if (aU) {
          const [, UU, EU, cU] = aU;
          return xc(pU, UU, "?", +EU, +cU)
        }
        const EU = uc.exec(UU);
        if (EU) {
          if (EU[2] && 0 === EU[2].indexOf("eval")) {
            const UU = Yc.exec(EU[2]);
            UU && (EU[2] = UU[1], EU[3] = UU[2], EU[4] = UU[3])
          }
          const [UU, aU] = zc(EU[1] || "?", EU[2]);
          return xc(pU, aU, UU, EU[3] ? +EU[3] : void 0, EU[4] ? +EU[4] : void 0)
        }
      },
      Lc = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Gc = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Sc = (UU, pU) => {
        const aU = Lc.exec(UU);
        if (aU) {
          if (aU[3] && aU[3].indexOf(" > eval") > -1) {
            const UU = Gc.exec(aU[3]);
            UU && (aU[1] = aU[1] || "eval", aU[3] = UU[1], aU[4] = UU[2], aU[5] = "")
          }
          let UU = aU[3],
            EU = aU[1] || "?";
          return [EU, UU] = zc(EU, UU), xc(pU, UU, EU, aU[4] ? +aU[4] : void 0, aU[5] ? +aU[5] : void 0)
        }
      },
      ic = /\(error: (.*)\)/;

    function jc(UU, pU) {
      return UU.filename === pU.filename && UU.function === pU.function && UU.module === pU.module && UU.lineno === pU.lineno && UU.colno === pU.colno
    }

    function ec(UU) {
      for (let pU = 1; 10 >= pU; pU++) {
        const aU = UU.length - 2 * pU;
        if (0 > aU) break;
        let EU = !0;
        for (let cU = 0; pU > cU; cU++)
          if (!jc(UU[aU + cU], UU[aU + pU + cU])) {
            EU = !1;
            break
          } if (EU) {
          for (let EU = 0; pU > EU; EU++) UU[aU + EU] = UU[aU + pU + EU];
          return UU.length = aU + pU, {
            start: aU,
            length: pU
          }
        }
      }
    }

    function Qc(UU, pU) {
      const aU = pU.start + pU.length,
        EU = Jc(UU, pU);
      EU && UU.splice(aU + EU === UU.length ? aU : pU.start, EU)
    }

    function tc(UU, pU) {
      let aU = pU.start;
      for (; aU > 0 && jc(UU[aU - 1], UU[aU - 1 + pU.length]);) aU--;
      return pU.start - aU
    }

    function Jc(UU, pU) {
      const aU = pU.start + pU.length;
      let EU = aU;
      for (; UU.length > EU && jc(UU[EU], UU[EU - pU.length]);) EU++;
      return EU - aU
    }

    function yc(UU, pU) {
      const aU = pU[0];
      let EU = UU.length - (aU ? tc(UU, aU) : 0);
      for (const cU of pU) EU -= Jc(UU, cU);
      return EU
    }

    function kc(UU, pU, aU) {
      for (let EU = 0; UU.length > EU; EU++) {
        const cU = UU[(pU + EU) % UU.length],
          XU = UU[(aU + EU) % UU.length];
        if (cU !== XU) return XU > cU
      }
      return !1
    }
    var oc = class {
        match(UU) {
          return this.isDOMException(UU) || this.isDOMError(UU)
        }
        coerce(UU, pU) {
          const aU = Ra(UU.stack);
          return {
            type: this.getType(UU),
            value: this.getValue(UU),
            stack: aU ? UU.stack : void 0,
            cause: UU.cause ? pU.next(UU.cause) : void 0,
            synthetic: !1
          }
        }
        getType(UU) {
          return this.isDOMError(UU) ? "DOMError" : "DOMException"
        }
        getValue(UU) {
          const pU = UU.name || (this.isDOMError(UU) ? "DOMError" : "DOMException");
          return UU.message ? `${pU}: ${UU.message}` : pU
        }
        isDOMException(UU) {
          return Na(UU, "DOMException")
        }
        isDOMError(UU) {
          return Na(UU, "DOMError")
        }
      },
      gc = class {
        match(UU) {
          return La(UU)
        }
        coerce(UU, pU) {
          var aU;
          const EU = this.getStack(UU),
            cU = void 0 === EU ? null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack : void 0,
            XU = !!cU;
          return {
            type: this.getType(UU),
            value: this.getMessage(UU, pU),
            stack: null != EU ? EU : cU,
            cause: UU.cause ? pU.next(UU.cause) : void 0,
            synthetic: XU
          }
        }
        getType(UU) {
          return UU.name || UU.constructor.name
        }
        getMessage(UU, pU) {
          const aU = UU.message;
          return String(aU.error && "string" == typeof aU.error.message ? aU.error.message : aU)
        }
        getStack(UU) {
          try {
            const pU = UU.stacktrace;
            if ("string" == typeof pU && pU.length > 0) return pU;
            const aU = UU.stack;
            return "string" == typeof aU && aU.length > 0 ? aU : void 0
          } catch (UU) {
            return
          }
        }
      },
      mc = class {
        match(UU) {
          return !!Na(UU, "ErrorEvent") && (null != UU.error || this._hasUsableMessage(UU))
        }
        coerce(UU, pU) {
          var aU;
          if (null != UU.error) return pU.apply(UU.error);
          const EU = pU.apply(UU.message);
          return rc(rc({}, EU), {}, {
            stack: null !== (aU = this._buildLocationStack(UU)) && void 0 !== aU ? aU : EU.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(UU) {
          return Ra(UU.message) && UU.message.length > 0
        }
        _buildLocationStack(UU) {
          var pU, aU;
          const EU = UU,
            cU = null !== (pU = EU.lineno) && void 0 !== pU ? pU : 0,
            XU = null !== (aU = EU.colno) && void 0 !== aU ? aU : 0;
          if (Ra(EU.filename) && 0 !== EU.filename.length && 0 !== cU) return `Error\n    at ${EU.filename}:${cU}:${XU}`
        }
      };
    const wc = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Oc = class {
      match(UU) {
        return "string" == typeof UU
      }
      coerce(UU, pU) {
        var aU;
        const [EU, cU] = this.getInfos(UU);
        return {
          type: null != EU ? EU : "Error",
          value: null != cU ? cU : UU,
          stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
          synthetic: !0
        }
      }
      getInfos(UU) {
        let pU = "Error",
          aU = UU;
        const EU = UU.match(wc);
        return EU && (pU = EU[1], aU = EU[2]), [pU, aU]
      }
    };
    const UX = ["fatal", "error", "warning", "log", "info", "debug"];

    function pX(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const aU = Object.keys(UU);
      if (aU.sort(), !aU.length) return "[object has no keys]";
      for (let EU = aU.length; EU > 0; EU--) {
        const UU = aU.slice(0, EU).join(", ");
        if (pU >= UU.length) return EU === aU.length ? UU : UU.length > pU ? `${UU.slice(0,pU)}...` : UU
      }
      return ""
    }
    var aX = class {
        match(UU) {
          return "object" == typeof UU && null !== UU
        }
        coerce(UU, pU) {
          var aU, EU;
          const cU = this.getErrorPropertyFromObject(UU);
          return cU ? pU.apply(cU) : {
            type: this.getType(UU),
            value: this.getValue(UU),
            stack: null !== (aU = this.getStack(UU)) && void 0 !== aU ? aU : null === (EU = pU.syntheticException) || void 0 === EU ? void 0 : EU.stack,
            level: this.isSeverityLevel(UU.level) ? UU.level : "error",
            synthetic: !0
          }
        }
        getType(UU) {
          if (Ga(UU)) return UU.constructor.name;
          const pU = "name" in UU ? UU.name : void 0;
          return Ra(pU) && !Fa(pU) ? pU : "Error"
        }
        getValue(UU) {
          if ("name" in UU && "string" == typeof UU.name) {
            let pU = `'${UU.name}' captured as exception`;
            return "message" in UU && "string" == typeof UU.message && (pU += ` with message: '${UU.message}'`), pU
          }
          if ("message" in UU && "string" == typeof UU.message) return UU.message;
          const pU = this.getObjectClassName(UU);
          return `${pU&&"Object"!==pU?`'${pU}'`:"Object"} captured as exception with keys: ${pX(UU)}`
        }
        isSeverityLevel(UU) {
          return Ra(UU) && !Fa(UU) && UX.indexOf(UU) >= 0
        }
        getStack(UU) {
          try {
            return Ra(UU.stacktrace) && UU.stacktrace.length > 0 ? UU.stacktrace : Ra(UU.stack) && UU.stack.length > 0 ? UU.stack : void 0
          } catch (UU) {
            return
          }
        }
        getErrorPropertyFromObject(UU) {
          for (const pU in UU)
            if ({}.hasOwnProperty.call(UU, pU)) {
              const aU = UU[pU];
              if (La(aU)) return aU
            }
        }
        getObjectClassName(UU) {
          try {
            const pU = Object.getPrototypeOf(UU);
            return pU ? pU.constructor.name : void 0
          } catch (UU) {
            return
          }
        }
      },
      EX = class {
        match(UU) {
          return Ga(UU)
        }
        coerce(UU, pU) {
          var aU;
          const EU = UU.constructor.name;
          return {
            type: EU,
            value: `${EU} captured as exception with keys: ${pX(UU)}`,
            stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
            synthetic: !0
          }
        }
      },
      cX = class {
        match(UU) {
          return Ya(UU)
        }
        coerce(UU, pU) {
          var aU;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(UU)}`,
            stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
            synthetic: !0
          }
        }
      },
      XX = class {
        match(UU) {
          return Na(UU, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(UU)
        }
        isCustomEventWrappingRejection(UU) {
          if (!Ga(UU)) return !1;
          try {
            const pU = UU.detail;
            return null != pU && "object" == typeof pU && "reason" in pU
          } catch (UU) {
            return !1
          }
        }
        coerce(UU, pU) {
          var aU;
          const EU = this.getUnhandledRejectionReason(UU);
          return Ya(EU) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(EU)}`,
            stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
            synthetic: !0
          } : pU.apply(EU)
        }
        getUnhandledRejectionReason(UU) {
          try {
            if ("reason" in UU) return UU.reason;
            if ("detail" in UU && null != UU.detail && "object" == typeof UU.detail && "reason" in UU.detail) return UU.detail.reason
          } catch (UU) {}
          return UU
        }
      };
    const dX = "$message",
      HX = "$timestamp",
      sX = new Set([dX, HX]),
      hX = {
        enabled: !0,
        max_bytes: 32768
      };

    function DX(UU) {
      var pU;
      return UU ? {
        enabled: null !== (pU = UU.enabled) && void 0 !== pU ? pU : hX.enabled,
        max_bytes: AX(UU.max_bytes, hX.max_bytes)
      } : rc({}, hX)
    }
    var vX = class {
      constructor(UU) {
        this._entries = [], this._totalBytes = 0, this._config = DX(UU)
      }
      setConfig(UU) {
        this._config = DX(UU), this._trimToMaxBytes()
      }
      add(UU) {
        const pU = function(UU) {
          let pU;
          try {
            pU = Va(UU)
          } catch (UU) {
            return
          }
          try {
            const UU = JSON.parse(pU);
            if (!Wa(UU)) return;
            const aU = UU,
              EU = aU[dX],
              cU = aU[HX];
            if (!Ra(EU) || 0 === EU.trim().length) return;
            if (!Ra(cU) && !Za(cU)) return;
            return {
              step: aU,
              json: pU
            }
          } catch (UU) {
            return
          }
        }(UU);
        if (!pU) return;
        const aU = function(UU) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(UU).length;
          const pU = encodeURIComponent(UU);
          let aU = 0;
          for (let EU = 0; pU.length > EU; EU++) "%" === pU[EU] ? (aU += 1, EU += 2) : aU += 1;
          return aU
        }(pU.json);
        aU > this._config.max_bytes || (this._entries.push({
          step: pU.step,
          bytes: aU
        }), this._totalBytes += aU, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((UU => UU.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const UU = this._entries.shift();
          UU && (this._totalBytes -= UU.bytes)
        }
      }
    };

    function AX(UU, pU) {
      if (!Za(UU) || 1 / 0 === UU || -1 / 0 === UU) return pU;
      const aU = Math.floor(UU);
      return 0 > aU ? pU : aU
    }
    const nX = UU => {
      if ("string" != typeof UU) return UU;
      try {
        return JSON.parse(UU)
      } catch (cU) {
        return UU
      }
    };

    function MX(UU) {
      return "string" == typeof UU || UU
    }

    function KX(UU) {
      return "string" == typeof UU ? UU : void 0
    }
    const VX = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      bX = "NativeGzipValidationError",
      CX = UU => UU.length >= 2 && 31 === UU[0] && 139 === UU[1],
      rX = (UU, pU) => UU === Da.GZipJS || pU === Da.GZipJS || "gzip" === pU,
      TX = UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : "");
    let fX;
    const WX = UU => {
        throw Dc(bX, `Native gzip produced invalid output: ${UU}`)
      },
      qX = (lX = ta((function*(UU, pU) {
        18 > UU.size && WX("too-short");
        const aU = new Uint8Array(yield UU.slice(0, 10).arrayBuffer());
        CX(aU) && 8 === aU[2] || WX("invalid-header");
        const EU = new DataView(yield UU.slice(UU.size - 8).arrayBuffer());
        EU.getUint32(0, !0) !== (UU => {
          const pU = (() => {
            if (fX) return fX;
            fX = [];
            for (let UU = 0; 256 > UU; UU++) {
              let pU = UU;
              for (let UU = 0; 8 > UU; UU++) pU = 1 & pU ? 3988292384 ^ pU >>> 1 : pU >>> 1;
              fX[UU] = pU >>> 0
            }
            return fX
          })();
          let aU = 4294967295;
          for (let EU = 0; UU.length > EU; EU++) aU = pU[255 & (aU ^ UU[EU])] ^ aU >>> 8;
          return (4294967295 ^ aU) >>> 0
        })(pU) && WX("invalid-crc");
        const cU = pU.length >>> 0;
        EU.getUint32(4, !0) !== cU && WX("invalid-size")
      })), function(UU, pU) {
        return lX.apply(this, arguments)
      });
    var lX;

    function RX() {
      return RX = ta((function*(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          aU = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const pU = (new TextEncoder).encode(UU),
            aU = new globalThis.CompressionStream("gzip"),
            cU = aU.writable.getWriter(),
            XU = cU.write(pU).then((() => cU.close())).catch((EU = ta((function*(UU) {
              try {
                yield cU.abort(UU)
              } catch (UU) {}
              throw UU
            })), function(UU) {
              return EU.apply(this, arguments)
            })),
            dU = new Response(aU.readable).blob(),
            [HU] = yield Promise.all([dU, XU]);
          return yield qX(HU, pU), HU
        } catch (UU) {
          if (null == aU ? void 0 : aU.rethrow) throw UU;
          return pU && console.error("Failed to gzip compress data", UU), null
        }
        var EU
      })), RX.apply(this, arguments)
    }

    function FX(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = function(UU, pU) {
        if (null == UU) return {};
        var aU = {};
        for (var EU in UU)
          if ({}.hasOwnProperty.call(UU, EU)) {
            if (pU.includes(EU)) continue;
            aU[EU] = UU[EU]
          } return aU
      }(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; XU.length > EU; EU++) pU.includes(aU = XU[EU]) || {}.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }
    const PX = "[redacted]",
      IX = /^[A-Za-z0-9+/\n\r]+=*$/,
      ZX = /^[A-Za-z0-9_-]+={0,2}$/,
      xX = /[-_]/,
      zX = /^data:[^,\s]*;base64,/i,
      BX = /^[A-Za-z0-9+/_-]+={0,2}$/,
      uX = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      YX = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      NX = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      LX = /[\s<>"]/,
      GX = new RegExp(NX.source, "i"),
      SX = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      iX = new RegExp(`^${SX.source}`, "i"),
      jX = new RegExp(SX.source, "gi"),
      eX = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      QX = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      tX = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      JX = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      yX = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      kX = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      oX = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      gX = /\b\d(?:[ ./-]?\d){12,}\b/g,
      mX = /\d+/g,
      wX = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      OX = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Ud(UU) {
      return function(UU) {
        return YX.test(UU)
      }(UU) || eX.test(UU) || QX.test(UU)
    }

    function pd(UU) {
      return UU.split("&", 129).length > 128
    }

    function Ed(UU, pU, aU) {
      return Ud(UU) || pU.includes(";") && function(UU) {
        return UU.split(";").some((UU => Ud(UU.split("=", 1)[0])))
      }(pU) ? PX : GX.test(pU) ? aU ? hd(pU, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : PX : pU
    }

    function cd(UU, pU) {
      const aU = new URLSearchParams;
      let EU = !1,
        cU = !1;
      for (const [XU, dU] of new URLSearchParams(UU)) {
        const UU = Dd(XU),
          HU = Dd(dU);
        EU || (EU = UU !== XU || HU !== dU);
        const sU = Ed(UU, HU, pU);
        EU || (EU = sU !== HU), cU = Ud(UU) || sU !== HU, aU.append(UU, sU)
      }
      return {
        changed: EU,
        lastFieldSensitive: cU,
        serialized: aU.toString()
      }
    }

    function Xd(UU, pU) {
      if (!UU.includes("=")) return {
        value: dd(UU, pU),
        lastFieldSensitive: !1
      };
      const aU = cd(UU, pU);
      return {
        value: aU.changed ? aU.serialized : UU,
        lastFieldSensitive: aU.lastFieldSensitive
      }
    }

    function dd(UU, pU) {
      return pU ? hd(UU, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : GX.test(UU) ? PX : UU
    }

    function Hd(UU, pU, aU) {
      return "#" === UU ? !pU.fragment && (pU.fragment = !0) : "?" === UU && (pU.fragment ? "=" !== aU && !pU.fragmentQuery && (pU.fragmentQuery = !0) : !pU.query && (pU.query = !0))
    }

    function sd(UU, pU) {
      var aU;
      if (UU.length > 8192 && iX.test(UU)) return PX;
      const {
        address: EU,
        suffix: cU
      } = pU.stripPunctuation ? function(UU) {
        let pU = UU.length;
        for (; pU > 0 && ".,;:!?)]}'".includes(UU[pU - 1]);) pU--;
        return {
          address: UU.slice(0, pU),
          suffix: UU.slice(pU)
        }
      }(UU) : {
        address: UU,
        suffix: ""
      };
      let XU;
      try {
        XU = new URL(EU)
      } catch (UU) {
        return PX + cU
      }
      const dU = XU.search.slice(1),
        HU = "" !== XU.hash,
        sU = function(UU) {
          const pU = UU.slice(1),
            aU = pU.indexOf("?");
          return 0 > aU ? {
            head: pU,
            tail: null
          } : {
            head: pU.slice(0, aU),
            tail: pU.slice(aU + 1)
          }
        }(XU.hash);
      if (pd(dU) || pd(sU.head) || pd(null !== (aU = sU.tail) && void 0 !== aU ? aU : "")) return PX + cU;
      let hU = !1;
      (XU.username || XU.password) && (XU.username = PX, XU.password = "", hU = !0);
      const DU = cd(dU, pU.allowNestedUrls);
      DU.changed && (XU.search = DU.serialized, hU = !0);
      const vU = Xd(sU.head, pU.allowNestedUrls),
        AU = null === sU.tail ? null : (nU = sU.tail, vU.lastFieldSensitive ? {
          value: "" === nU ? "" : PX,
          lastFieldSensitive: !0
        } : Xd(nU, pU.allowNestedUrls));
      var nU;
      const MU = null === AU ? vU.value : `${vU.value}?${AU.value}`;
      MU !== XU.hash.slice(1) && (XU.hash = MU, hU = !0);
      const KU = HU ? null != AU ? AU : vU : DU;
      return (hU ? Dd(XU.toString()) : EU) + (KU.lastFieldSensitive ? "" : cU)
    }

    function hd(UU, pU) {
      return UU.replace(NX, (aU => function(UU, pU) {
        const aU = function(UU) {
          if (!UU.includes("://")) return [];
          const pU = [...UU.matchAll(jX)].map((UU => UU.index)),
            aU = [],
            EU = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let cU = 0,
            XU = !1,
            dU = "";
          for (let HU = 0; UU.length > HU && pU.length > cU; HU++) {
            pU[cU] === HU && (HU > 0 && "=" !== dU && aU.push(HU), cU++);
            const sU = UU[HU];
            Hd(sU, EU, dU) ? (dU = sU, XU = !0) : XU && "=&".includes(sU) && (dU = sU)
          }
          return aU
        }(UU);
        if (0 === aU.length) return sd(UU, pU);
        let EU = "",
          cU = 0;
        for (const XU of aU) EU += sd(UU.slice(cU, XU), rc(rc({}, pU), {}, {
          stripPunctuation: !1
        })), cU = XU;
        return EU + sd(UU.slice(cU), pU)
      }(aU, rc(rc({}, pU), {}, {
        stripPunctuation: pU.stripPunctuation && aU.length !== UU.length
      }))))
    }

    function Dd(UU) {
      return UU.replace(uX, PX)
    }

    function vd(UU, pU) {
      return function(UU) {
        return UU.length >= 10240 && (IX.test(UU) || function(UU) {
          const pU = zX.exec(UU);
          if (!pU) return !1;
          let aU;
          try {
            aU = decodeURIComponent(UU.slice(pU[0].length))
          } catch (UU) {
            return !1
          }
          return BX.test(aU.replace(/[\r\n]/g, ""))
        }(UU) || xX.test(UU) && ZX.test(UU))
      }(UU) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(UU, pU, aU) {
        const EU = 4 * aU.maxStringLength;
        if (UU.length > EU) {
          const cU = pU(UU.slice(0, function(UU, pU) {
            let aU = pU;
            for (; aU > 0 && !LX.test(UU[aU - 1]);) aU--;
            return aU
          }(UU, EU)));
          if (cU.length >= 2 * aU.maxStringLength) return cU + aU.truncationSuffix
        }
        return pU(UU)
      }(UU, (UU => function(UU) {
        return hd(UU, {
          allowNestedUrls: !0,
          stripPunctuation: !0
        })
      }(function(UU) {
        let pU = UU.replace(tX, " ");
        return pU = pU.replace(JX, PX), pU = pU.replace(yX, PX), pU = pU.replace(kX, `$1${PX}`), pU = pU.replace(gX, nd), pU = pU.replace(oX, PX), pU = pU.replace(wX, `$1${PX}`), pU = pU.replace(OX, `$1${PX}`), pU
      }(Dd(UU)))), pU)
    }

    function Ad(UU) {
      let pU = 0,
        aU = !1;
      for (let EU = UU.length - 1; EU >= 0; EU--) {
        let cU = UU.charCodeAt(EU) - 48;
        if (0 > cU || cU > 9) return !1;
        aU && (cU *= 2, cU > 9 && (cU -= 9)), pU += cU, aU = !aU
      }
      return pU % 10 == 0
    }

    function nd(UU) {
      const pU = [];
      for (let XU = mX.exec(UU); null !== XU; XU = mX.exec(UU)) pU.push({
        digits: XU[0],
        start: XU.index,
        end: XU.index + XU[0].length
      });
      let aU = "",
        EU = 0,
        cU = 0;
      for (; pU.length > cU;) {
        let XU = "",
          dU = -1;
        for (let UU = cU; pU.length > UU && (XU += pU[UU].digits, 19 >= XU.length); UU++) XU.length >= 13 && Ad(XU) && (dU = UU);
        0 > dU ? cU++ : (aU += UU.slice(EU, pU[cU].start) + PX, EU = pU[dU].end, cU = dU + 1)
      }
      return aU + UU.slice(EU)
    }
    const Md = {}.propertyIsEnumerable;

    function Kd(UU, pU) {
      try {
        return Cd(UU, pU, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (UU) {
        return []
      }
    }

    function Vd(UU, pU, aU, EU) {
      if (0 >= aU.remainingNodes) return {
        stringValue: ac
      };
      if (aU.remainingNodes--, za(UU)) return {
        boolValue: UU
      };
      if ("bigint" == typeof UU) return function(UU, pU) {
        const aU = UU.toString(),
          EU = BigInt("9223372036854775808");
        return UU >= EU || -EU > UU ? (null == pU || pU.debug(`Attribute ${aU} is outside the int64 range; encoding it as a string`), {
          stringValue: aU
        }) : {
          intValue: aU
        }
      }(UU, pU);
      if ("number" == typeof UU) {
        if (!Number.isFinite(UU)) return {
          stringValue: String(UU)
        };
        if (Number.isInteger(UU)) {
          if (Number.isSafeInteger(UU)) return {
            intValue: String(UU)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(UU)
          };
          const aU = BigInt(UU).toString();
          return UU >= 0x8000000000000000 || -0x8000000000000000 > UU ? (null == pU || pU.debug(`Attribute ${aU} is outside the int64 range; encoding it as a string`), {
            stringValue: aU
          }) : {
            intValue: aU
          }
        }
        return {
          doubleValue: UU
        }
      }
      if ("string" == typeof UU) return {
        stringValue: cc(UU)
      };
      if ("function" == typeof UU) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof UU) return {
        stringValue: String(UU)
      };
      if ("object" == typeof UU && null !== UU) {
        if (aU.ancestors.has(UU)) return {
          stringValue: "[Circular]"
        };
        if (EU >= 20) return {
          stringValue: ac
        };
        if (UU instanceof Date) {
          const pU = UU.getTime(),
            aU = Number.isFinite(pU) ? UU.toISOString() : String(UU);
          return {
            stringValue: "string" == typeof aU ? cc(aU) : String(aU)
          }
        }
        aU.ancestors.add(UU);
        try {
          try {
            const cU = UU.toJSON;
            if ("function" == typeof cU) return Vd(cU.call(UU), pU, aU, EU + 1)
          } catch (UU) {}
          return Ta(UU) ? {
            arrayValue: {
              values: bd(UU, pU, aU, EU + 1)
            }
          } : {
            kvlistValue: {
              values: Cd(UU, pU, aU, EU + 1)
            }
          }
        } finally {
          aU.ancestors.delete(UU)
        }
      }
      return {
        stringValue: cc(String(UU))
      }
    }

    function bd(UU, pU, aU, EU) {
      const cU = [],
        XU = Math.min(UU.length, 1e3);
      let dU = 0;
      for (; XU > dU && aU.remainingNodes > 0; dU++) try {
        const XU = dU in UU ? UU[dU] : void 0;
        if (Ia(XU)) continue;
        cU.push(Vd(XU, pU, aU, EU))
      } catch (UU) {
        cU.push({
          stringValue: Ec
        })
      }
      return UU.length > dU && cU.push({
        stringValue: ac
      }), cU
    }

    function Cd(UU, pU, aU, EU) {
      const cU = [];
      for (const XU in UU)
        if (Md.call(UU, XU)) {
          if (!XU) {
            null == pU || pU.debug("Dropping an attribute with an empty key");
            continue
          }
          if (cU.length >= 1e3 || 0 >= aU.remainingNodes) {
            null == pU || pU.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const dU = UU[XU];
            if (Pa(dU) || la(dU)) continue;
            cU.push({
              key: cc(XU),
              value: Vd(dU, pU, aU, EU)
            })
          } catch (UU) {
            cU.push({
              key: cc(XU),
              value: {
                stringValue: Ec
              }
            })
          }
        } return cU
    }

    function rd(UU, pU, aU) {
      return rc(rc(rc(rc({}, Xc({}, UU.resourceAttributes)), {}, {
        "service.name": UU.serviceName || "unknown_service"
      }, UU.environment && {
        "deployment.environment": UU.environment
      }), UU.serviceVersion && {
        "service.version": UU.serviceVersion
      }), {}, {
        "telemetry.sdk.name": pU,
        "telemetry.sdk.version": aU
      })
    }
    const Td = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function fd(UU, pU) {
      const aU = Xc({}, UU),
        EU = {};
      for (const cU of Td)({}).hasOwnProperty.call(aU, cU) && (EU[cU] = aU[cU], delete aU[cU]);
      return [...Kd(aU, pU), ...Kd(EU, pU)]
    }
    const Wd = {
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
      qd = {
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
      ld = qd.info;

    function Rd(UU) {
      try {
        return cc(String(UU))
      } catch (UU) {
        return Ec
      }
    }

    function Fd(UU, pU, aU, EU) {
      const cU = UU.level || "info",
        {
          text: XU,
          number: dU
        } = qd[cU] || ld,
        HU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(UU) + "000000"
        }(Za(EU) ? EU : void 0),
        sU = {};
      pU.distinctId && (sU.posthogDistinctId = pU.distinctId), pU.sessionId && (sU.sessionId = pU.sessionId), pU.windowId && (sU["window.id"] = pU.windowId), Ia(pU.sessionStartTimestamp) || (sU.sessionStartTimestamp = String(pU.sessionStartTimestamp)), Ia(pU.lastActivityTimestamp) || (sU.lastActivityTimestamp = String(pU.lastActivityTimestamp)), pU.currentUrl && (sU["url.full"] = pU.currentUrl), pU.screenName && (sU["screen.name"] = pU.screenName), pU.appState && (sU["app.state"] = pU.appState), pU.activeFeatureFlags && pU.activeFeatureFlags.length > 0 && (sU.feature_flags = pU.activeFeatureFlags);
      const hU = rc({}, sU),
        DU = UU.attributes;
      if (DU) {
        let UU = [];
        try {
          UU = Object.keys(DU)
        } catch (pU) {
          UU = []
        }
        for (const aU of UU) {
          let UU;
          try {
            UU = DU[aU]
          } catch (pU) {
            UU = Ec
          }
          Object.defineProperty(hU, aU, {
            value: UU,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const vU = {
        timeUnixNano: HU,
        observedTimeUnixNano: HU,
        severityNumber: dU,
        severityText: XU,
        body: {
          stringValue: Rd(UU.body)
        },
        attributes: Kd(hU, aU)
      };
      return UU.trace_id && (vU.traceId = UU.trace_id), UU.span_id && (vU.spanId = UU.span_id), la(UU.trace_flags) || (vU.flags = UU.trace_flags), vU
    }

    function Pd(UU, pU, aU) {
      return rd(UU, pU, aU)
    }

    function Id(UU, pU, aU, EU) {
      return {
        resourceLogs: [{
          resource: {
            attributes: fd(pU)
          },
          scopeLogs: [{
            scope: {
              name: aU,
              version: EU
            },
            logRecords: UU
          }]
        }]
      }
    }
    var Zd = class {
      constructor(UU) {
        this._onFire = UU, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(UU) {
        this.clear(), this._firesAt = Date.now() + UU, this._timer = nc((() => {
          this._timer = void 0, this._onFire()
        }), UU)
      }
      armNoEarlierThan(UU) {
        this._timer && Date.now() + UU <= this._firesAt || this.arm(UU)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function xd() {
      return .75 + .5 * Math.random()
    }

    function zd(UU, pU, aU, EU) {
      const cU = Math.min(Math.max(0, pU - 1), 6),
        XU = UU * Math.pow(2, cU);
      return Math.round((void 0 === EU ? XU : Math.min(XU, Math.max(EU, UU))) * aU)
    }
    var Bd = class {
      constructor(UU, pU, aU, EU, cU) {
        let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          dU = arguments.length > 6 ? arguments[6] : void 0;
        var HU;
        this._instance = UU, this._config = pU, this._logger = aU, this._getContext = EU, this._onReady = cU, this._waitForStoragePersist = XU, this._scopeName = dU, this._flushTimer = new Zd((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Hc, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = pU.maxBufferSize, this._maxQueueSize = Math.max(null !== (HU = pU.maxQueueSize) && void 0 !== HU ? HU : pU.maxBufferSize, pU.maxBufferSize), this._flushIntervalMs = pU.flushIntervalMs, this._maxBatchRecordsPerPost = pU.maxBatchRecordsPerPost, this._rateCapWindowMs = pU.rateCapWindowMs, this._maxLogsPerInterval = pU.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(ha.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(UU, pU) {
        var aU;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == UU ? void 0 : UU.body)) return;
        const EU = this._runBeforeSend(UU);
        if (null === EU) return;
        if (!EU.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const cU = {
          record: Fd(EU, null !== (aU = null == pU ? void 0 : pU.context) && void 0 !== aU ? aU : this._getContext(), this._logger, null == pU ? void 0 : pU.occurredAtMs)
        };
        this._onReady((() => this._enqueue(cU)))
      }
      _runBeforeSend(UU) {
        const pU = this._config.beforeSend;
        if (!pU) return UU;
        const aU = Ta(pU) ? pU : [pU];
        let EU = UU;
        for (const cU of aU) try {
          const UU = cU(EU);
          if (!UU) return this._logger.info("Log was rejected in beforeSend function"), null;
          EU = UU
        } catch (UU) {
          return this._logger.error("Error in beforeSend function for log:", UU), null
        }
        return EU
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const UU = Date.now(),
          pU = UU - this._intervalWindowStart;
        return this._rateCapWindowMs > pU && pU >= 0 || (this._intervalWindowStart = UU, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var UU = this;
        return ta((function*() {
          if (!UU._instance.isDisabled) return UU._flushPromise || (UU._flushPromise = UU._flushInner().finally((() => {
            UU._flushPromise = null
          }))), UU._flushPromise
        }))()
      }
      _flushInner() {
        var UU = this;
        return ta((function*() {
          var pU;
          UU._flushTimer.clear();
          let aU = null !== (pU = UU._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== pU ? pU : [];
          if (0 === aU.length) return;
          const EU = aU.length;
          let cU = 0;
          for (; aU.length > 0 && EU > cU;) {
            var XU, dU;
            const pU = UU._queueGeneration;
            UU._evictedSinceAdvance = 0;
            const EU = Math.min(aU.length, UU._maxBatchRecordsPerPost),
              HU = aU.slice(0, EU),
              sU = Id(HU.map((UU => UU.record)), UU._buildResourceAttributes(), null !== (XU = UU._scopeName) && void 0 !== XU ? XU : UU._instance.getLibraryId(), UU._instance.getLibraryVersion()),
              hU = yield UU._instance._sendLogsBatch(sU);
            if (UU._queueGeneration !== pU) return;
            if ("too-large" === hU.kind && HU.length > 1) UU._maxBatchRecordsPerPost = Math.max(1, Math.floor(HU.length / 2)), UU._logger.warn(`Logs batch of size ${HU.length} was too large for the ingestion endpoint, reducing batch size to ${UU._maxBatchRecordsPerPost}`);
            else {
              if (UU._retryAfter.record(hU), UU._flushTimer.pending && UU._flushTimer.arm(Math.max(UU._flushIntervalMs, UU._retryAfter.remainingMs())), "retry-later" === hU.kind) throw hU.error;
              if ("too-large" === hU.kind ? UU._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === hU.kind && UU._config.maxBatchRecordsPerPost > UU._maxBatchRecordsPerPost && (UU._maxBatchRecordsPerPost = Math.min(UU._config.maxBatchRecordsPerPost, UU._maxBatchRecordsPerPost + 1)), yield UU._persistQueueAdvance(HU.length), aU = null !== (dU = UU._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== dU ? dU : [], cU += HU.length, "fatal" === hU.kind) throw hU.error
            }
          }
        }))()
      }
      _persistQueueAdvance(UU) {
        var pU = this;
        return ta((function*() {
          var aU;
          const EU = Math.max(0, UU - pU._evictedSinceAdvance),
            cU = null !== (aU = pU._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== aU ? aU : [];
          pU._instance.setPersistedProperty(ha.LogsQueue, cU.slice(EU)), yield pU._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Pd(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(UU) {
        var pU;
        if (this._instance.optedOut) return;
        const aU = null !== (pU = this._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== pU ? pU : [];
        this._maxQueueSize > aU.length || (aU.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), aU.push(UU), this._instance.setPersistedProperty(ha.LogsQueue, aU), this._maxBufferSize > aU.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(zd(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const UU = this._instance.getPersistedProperty(ha.LogsQueue);
        return !!UU && UU.length > 0
      }
      shutdown(UU) {
        var pU = this;
        return ta((function*() {
          pU._flushTimer.clear();
          const aU = pU.flush().catch((() => {}));
          void 0 !== UU ? yield Mc(aU, UU): yield aU
        }))()
      }
      flushWithTimeout(UU) {
        var pU = this;
        return ta((function*() {
          const aU = pU.flush();
          yield Mc(aU, UU, (() => {
            aU.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (UU => {
          this._consecutiveFlushFailures++, this._flushJitter = xd(), this._logger.error("PostHog logs flush failed:", UU)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const ud = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Yd(UU) {
      return String(UU) + "000000"
    }

    function Nd(UU, pU, aU, EU) {
      let cU = "";
      return EU && (cU = Object.keys(EU).sort().map((UU => `${JSON.stringify(UU)}:${JSON.stringify(EU[UU])}`)).join(",")), `${UU}\0${pU}\0${null!=aU?aU:""}\0${cU}`
    }
    var Ld = class {
      constructor(UU, pU, aU) {
        this._instance = UU, this._config = pU, this._logger = aU, this._series = new Map, this._flushTimer = new Zd((() => this.flush().catch((UU => {
          this._logger.error("Metrics flush failed:", UU)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Hc, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          aU = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: UU,
          type: "count",
          value: pU,
          unit: null == aU ? void 0 : aU.unit,
          attributes: null == aU ? void 0 : aU.attributes
        })
      }
      gauge(UU, pU, aU) {
        this._capture({
          name: UU,
          type: "gauge",
          value: pU,
          unit: null == aU ? void 0 : aU.unit,
          attributes: null == aU ? void 0 : aU.attributes
        })
      }
      histogram(UU, pU, aU) {
        this._capture({
          name: UU,
          type: "histogram",
          value: pU,
          unit: null == aU ? void 0 : aU.unit,
          attributes: null == aU ? void 0 : aU.attributes
        })
      }
      flush() {
        var UU = this;
        const pU = this._flushPromise,
          aU = function() {
            var aU = ta((function*() {
              pU && (yield pU.catch((() => {}))), yield UU._doFlush()
            }));
            return function() {
              return aU.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === aU && (this._flushPromise = null)
          }));
        return this._flushPromise = aU, aU
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const UU = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(UU)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(UU) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const pU = this._runBeforeSend(UU);
        if (null === pU) return;
        if (!pU.name || "string" != typeof pU.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof pU.value || !Number.isFinite(pU.value)) return void this._logger.warn(`Dropping metric '${pU.name}': value must be a finite number`);
        if ("count" === pU.type && 0 > pU.value) return void this._logger.warn(`Dropping count '${pU.name}': counters are monotonic, value must be >= 0`);
        let aU, EU;
        try {
          aU = pU.attributes ? rc({}, pU.attributes) : void 0, EU = Nd(pU.type, pU.name, pU.unit, aU)
        } catch (UU) {
          return void this._logger.warn(`Dropping metric '${pU.name}': attributes could not be serialized`, UU)
        }
        let cU = this._series.get(EU);
        if (!cU) {
          if (!this._admitNewSeries()) return;
          cU = {
            name: pU.name,
            type: pU.type,
            unit: pU.unit,
            attributes: aU,
            windowStartMs: Date.now()
          }, this._series.set(EU, cU)
        }
        const XU = this._typeByName.get(pU.name);
        void 0 === XU ? this._typeByName.set(pU.name, pU.type) : XU === pU.type || this._typeCollisionWarned.has(pU.name) || (this._typeCollisionWarned.add(pU.name), this._logger.warn(`Metric name '${pU.name}' is already used as a ${XU}; recording it as a ${pU.type} too will blend both series in charts. Use a distinct name.`)), this._fold(cU, pU.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(UU, pU) {
        switch (UU.type) {
          case "count":
            var aU;
            UU.total = (null !== (aU = UU.total) && void 0 !== aU ? aU : 0) + pU;
            break;
          case "gauge":
            UU.last = pU;
            break;
          case "histogram": {
            UU.hist || (UU.hist = {
              count: 0,
              sum: 0,
              min: pU,
              max: pU,
              bucketCounts: new Array(ud.length + 1).fill(0)
            });
            const aU = UU.hist;
            aU.count += 1, aU.sum += pU, aU.min = Math.min(aU.min, pU), aU.max = Math.max(aU.max, pU), aU.bucketCounts[function(UU, pU) {
              for (let aU = 0; pU.length > aU; aU++)
                if (pU[aU] >= UU) return aU;
              return pU.length
            }(pU, ud)] += 1;
            break
          }
        }
      }
      _runBeforeSend(UU) {
        const pU = this._config.beforeSend;
        if (!pU) return UU;
        const aU = Ta(pU) ? pU : [pU];
        let EU = UU;
        for (const cU of aU) try {
          const UU = cU(EU);
          if (!UU) return this._logger.info("Metric was rejected in beforeSend function"), null;
          EU = UU
        } catch (UU) {
          return this._logger.error("Error in beforeSend function for metric:", UU), null
        }
        return EU
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(zd(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var UU = this;
        return ta((function*() {
          if (UU._flushTimer.clear(), 0 === UU._series.size) return;
          const pU = UU._series;
          UU._series = new Map, UU._seriesCapWarned = !1, UU._typeByName = new Map, UU._typeCollisionWarned = new Set;
          const aU = UU._generation,
            EU = yield UU._instance._sendMetricsBatch(UU._buildPayload(pU));
          if (aU === UU._generation) switch (UU._retryAfter.record(EU), "retry-later" === EU.kind ? (UU._consecutiveFlushFailures++, UU._flushJitter = xd()) : (UU._consecutiveFlushFailures = 0, UU._flushJitter = 1), UU._flushTimer.pending && UU._flushTimer.arm(UU._nextFlushDelay()), EU.kind) {
            case "ok":
              return;
            case "retry-later":
              return UU._mergeWindowBack(pU), void UU._flushTimer.armNoEarlierThan(UU._nextFlushDelay());
            case "too-large":
              return void UU._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void UU._logger.error("Failed to send metrics batch:", EU.error)
          }
        }))()
      }
      _buildPayload(UU) {
        return pU = this._buildMetrics(UU), aU = function(UU, pU, aU) {
          return rd(UU, pU, aU)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), EU = this._instance.getLibraryId(), cU = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: fd(aU)
            },
            scopeMetrics: [{
              scope: {
                name: EU,
                version: cU
              },
              metrics: pU
            }]
          }]
        };
        var pU, aU, EU, cU
      }
      _buildMetrics(UU) {
        const pU = Yd(Date.now()),
          aU = new Map;
        for (const dU of UU.values()) {
          var EU;
          const UU = Nd(dU.type, dU.name, dU.unit, void 0);
          let HU = aU.get(UU);
          HU || (HU = rc({
            name: dU.name
          }, dU.unit && {
            unit: dU.unit
          }), "count" === dU.type ? HU.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === dU.type ? HU.gauge = {
            dataPoints: []
          } : HU.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, aU.set(UU, HU));
          const sU = Kd(null !== (EU = dU.attributes) && void 0 !== EU ? EU : {}, this._logger),
            hU = Yd(dU.windowStartMs);
          if ("count" === dU.type) {
            var cU;
            const UU = {
              attributes: sU,
              startTimeUnixNano: hU,
              timeUnixNano: pU,
              asDouble: null !== (cU = dU.total) && void 0 !== cU ? cU : 0
            };
            HU.sum.dataPoints.push(UU)
          } else if ("gauge" === dU.type) {
            var XU;
            const UU = {
              attributes: sU,
              timeUnixNano: pU,
              asDouble: null !== (XU = dU.last) && void 0 !== XU ? XU : 0
            };
            HU.gauge.dataPoints.push(UU)
          } else dU.hist && HU.histogram.dataPoints.push({
            attributes: sU,
            startTimeUnixNano: hU,
            timeUnixNano: pU,
            count: dU.hist.count,
            sum: dU.hist.sum,
            min: dU.hist.min,
            max: dU.hist.max,
            bucketCounts: dU.hist.bucketCounts,
            explicitBounds: ud
          })
        }
        return Array.from(aU.values())
      }
      _mergeWindowBack(UU) {
        for (const [EU, cU] of UU) {
          const UU = this._series.get(EU);
          if (UU) switch (UU.windowStartMs = Math.min(UU.windowStartMs, cU.windowStartMs), UU.type) {
            case "count":
              var pU, aU;
              UU.total = (null !== (pU = UU.total) && void 0 !== pU ? pU : 0) + (null !== (aU = cU.total) && void 0 !== aU ? aU : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (cU.hist)
                if (UU.hist) {
                  UU.hist.count += cU.hist.count, UU.hist.sum += cU.hist.sum, UU.hist.min = Math.min(UU.hist.min, cU.hist.min), UU.hist.max = Math.max(UU.hist.max, cU.hist.max);
                  for (let pU = 0; UU.hist.bucketCounts.length > pU; pU++) UU.hist.bucketCounts[pU] += cU.hist.bucketCounts[pU]
                } else UU.hist = cU.hist
          } else this._admitNewSeries() && this._series.set(EU, cU)
        }
      }
    };
    const Gd = function(UU) {
        let {
          debugEnabled: pU
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = {
          _log(aU) {
            let EU;
            try {
              EU = typeof window > "u" ? void 0 : window
            } catch (UU) {
              return
            }
            for (var XU = arguments.length, dU = new Array(XU > 1 ? XU - 1 : 0), HU = 1; HU < XU; HU++) dU[HU - 1] = arguments[HU];
            EU && (cU.DEBUG || EU.POSTHOG_DEBUG || pU) && !la(EU.console) && EU.console && ("__rrweb_original__" in EU.console[aU] ? EU.console[aU].__rrweb_original__ : EU.console[aU])(UU, ...dU)
          },
          debug() {
            for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
            aU._log("debug", ...pU)
          },
          info() {
            for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
            aU._log("log", ...pU)
          },
          warn() {
            for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
            aU._log("warn", ...pU)
          },
          error() {
            for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
            aU._log("error", ...pU)
          },
          critical() {
            for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
            console.error(UU, ...aU)
          },
          uninitializedWarning(UU) {
            aU.error(`You must initialize PostHog before calling ${UU}`)
          },
          createLogger: (pU, aU) => Gd(`${UU} ${pU}`, aU)
        };
        return aU
      },
      Sd = Gd("[PostHog.js]"),
      jd = Sd.createLogger;

    function ed(UU, pU) {
      Ta(UU) && UU.forEach(pU)
    }

    function Qd(UU, pU) {
      if (!Ia(UU))
        if (Ta(UU)) UU.forEach(pU);
        else if ((UU => UU instanceof FormData)(UU)) UU.forEach(((UU, aU) => pU(UU, aU)));
      else
        for (const aU in UU) Ca.call(UU, aU) && pU(UU[aU], aU)
    }
    const td = function(UU) {
      for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
      for (const cU of aU)
        for (const pU in cU) void 0 !== cU[pU] && (UU[pU] = cU[pU]);
      return UU
    };

    function Jd(UU) {
      const pU = Object.keys(UU);
      let aU = pU.length;
      const EU = new Array(aU);
      for (; aU--;) EU[aU] = [pU[aU], UU[pU[aU]]];
      return EU
    }
    const yd = function(UU) {
        return function() {
          try {
            for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
            return UU.apply(this, aU)
          } catch (UU) {
            Sd.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Sd.critical(UU)
          }
        }
      },
      kd = function(UU) {
        const pU = {};
        return Qd(UU, (function(UU, aU) {
          (Ra(UU) && UU.length > 0 || Za(UU)) && (pU[aU] = UU)
        })), pU
      };

    function od(UU) {
      const pU = rc({}, UU);
      for (const aU of ["name", "message", "stack", "cause", "errors"]) try {
        aU in UU && (pU[aU] = UU[aU])
      } catch (UU) {}
      return pU
    }
    const gd = ["herokuapp.com", "vercel.app", "netlify.app"];

    function md(UU) {
      const pU = null == UU ? void 0 : UU.hostname;
      if (!Ra(pU)) return !1;
      const aU = pU.split(".").slice(-2).join(".");
      for (const EU of gd)
        if (aU === EU) return !1;
      return !0
    }

    function wd(UU, pU, aU, EU) {
      const {
        capture: cU = !1,
        passive: XU = !0
      } = null != EU ? EU : {};
      null == UU || UU.addEventListener(pU, aU, {
        capture: cU,
        passive: XU
      })
    }

    function Od(UU) {
      return "ph_toolbar_internal" === UU.name
    }
    const UH = UU => {
      if (Ua) {
        try {
          const pU = UU + "=",
            aU = Ua.cookie.split(";").filter((UU => UU.length));
          for (let UU = 0; aU.length > UU; UU++) {
            let EU = aU[UU];
            for (;
              " " == EU.charAt(0);) EU = EU.substring(1, EU.length);
            if (0 === EU.indexOf(pU)) return decodeURIComponent(EU.substring(pU.length, EU.length))
          }
        } catch (UU) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(UU) {
      return 0 > UU ? Math.ceil(UU) : Math.floor(UU)
    }), Number.isInteger || (Number.isInteger = function(UU) {
      return Za(UU) && isFinite(UU) && Math.floor(UU) === UU
    });
    var pH = class UU {
        constructor(UU) {
          if (this.bytes = UU, 16 !== UU.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(pU, aU, EU, cU) {
          if (!Number.isInteger(pU) || !Number.isInteger(aU) || !Number.isInteger(EU) || !Number.isInteger(cU) || 0 > pU || 0 > aU || 0 > EU || 0 > cU || pU > 0xffffffffffff || aU > 4095 || EU > 1073741823 || cU > 4294967295) throw new RangeError("invalid field value");
          const XU = new Uint8Array(16);
          return XU[0] = pU / Math.pow(2, 40), XU[1] = pU / Math.pow(2, 32), XU[2] = pU / Math.pow(2, 24), XU[3] = pU / Math.pow(2, 16), XU[4] = pU / 256, XU[5] = pU, XU[6] = 112 | aU >>> 8, XU[7] = aU, XU[8] = 128 | EU >>> 24, XU[9] = EU >>> 16, XU[10] = EU >>> 8, XU[11] = EU, XU[12] = cU >>> 24, XU[13] = cU >>> 16, XU[14] = cU >>> 8, XU[15] = cU, new UU(XU)
        }
        toString() {
          let UU = "";
          for (let pU = 0; this.bytes.length > pU; pU++) UU = UU + (this.bytes[pU] >>> 4).toString(16) + (15 & this.bytes[pU]).toString(16), 3 !== pU && 5 !== pU && 7 !== pU && 9 !== pU || (UU += "-");
          if (36 !== UU.length) throw new Error("Invalid UUIDv7 was generated");
          return UU
        }
        clone() {
          return new UU(this.bytes.slice(0))
        }
        equals(UU) {
          return 0 === this.compareTo(UU)
        }
        compareTo(UU) {
          for (let pU = 0; 16 > pU; pU++) {
            const aU = this.bytes[pU] - UU.bytes[pU];
            if (0 !== aU) return Math.sign(aU)
          }
          return 0
        }
      },
      aH = class {
        generate() {
          const UU = this.generateOrAbort();
          if (!la(UU)) return UU;
          {
            this._timestamp = 0;
            const UU = this.generateOrAbort();
            if (la(UU)) throw new Error("Could not generate UUID after timestamp reset");
            return UU
          }
        }
        generateOrAbort() {
          const UU = (() => {
            const UU = Date.now();
            return Za(UU) && isFinite(UU) ? Math.min(Math.max(Math.floor(UU), 0), 0xffffffffffff) : 0
          })();
          if (UU > this._timestamp) this._timestamp = UU, this._resetCounter();
          else {
            if (this._timestamp >= UU + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return pH.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new cH
        }
      };
    let EH = UU => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let pU = 0; UU.length > pU; pU++) UU[pU] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return UU
    };
    mp && !la(mp.crypto) && crypto.getRandomValues && (EH = UU => crypto.getRandomValues(UU));
    var cH = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (EH(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let XH;
    const dH = () => HH().toString(),
      HH = () => (XH || (XH = new aH)).generate();
    let sH = "";
    const hH = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let DH = null;
    const vH = {
      _is_supported() {
        if (!Pa(DH)) return DH;
        if (DH = !1, Ua) try {
          const UU = `__ph_cookie_support_${dH()}`;
          vH._set(UU, "xyz"), DH = '"xyz"' === UH(UU), vH._remove(UU)
        } catch (EU) {
          DH = !1
        }
        return DH
      },
      _error(UU) {
        Sd.error("cookieStore error: " + UU)
      },
      _get: UH,
      _parse(UU) {
        let pU;
        try {
          pU = JSON.parse(vH._get(UU)) || {}
        } catch (UU) {}
        return pU
      },
      _set(UU, pU, aU, EU, cU) {
        if (!Ua) return !1;
        try {
          let XU = "",
            dU = "";
          const HU = function(UU, pU) {
            if (pU) {
              let pU = function(UU) {
                let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ua;
                if (sH) return sH;
                if (!pU) return "";
                if (["localhost", "127.0.0.1"].includes(UU)) return "";
                const aU = UU.split(".");
                let EU = Math.min(aU.length, 8);
                const cU = "dmn_chk_" + dH();
                for (; !sH && EU--;) {
                  const UU = aU.slice(EU).join("."),
                    XU = cU + "=1;domain=." + UU + ";path=/";
                  pU.cookie = XU + ";max-age=3", pU.cookie.includes(cU) && (pU.cookie = XU + ";max-age=0", sH = UU)
                }
                return sH
              }(UU);
              if (!pU) {
                const aU = (UU => {
                  const pU = UU.match(hH);
                  return pU ? pU[0] : ""
                })(UU);
                aU !== pU && Sd.info("Warning: cookie subdomain discovery mismatch", aU, pU), pU = aU
              }
              return pU ? "; domain=." + pU : ""
            }
            return ""
          }(Ua.location.hostname, EU);
          if (aU) {
            const UU = new Date;
            UU.setTime(UU.getTime() + 864e5 * aU), XU = "; expires=" + UU.toUTCString()
          }
          cU && (dU = "; secure");
          const sU = UU + "=" + encodeURIComponent(JSON.stringify(pU)) + XU + "; SameSite=Lax; path=/" + HU + dU;
          return sU.length > 3686.4 && Sd.warn("cookieStore warning: large cookie, len=" + sU.length), Ua.cookie = sU, !0
        } catch (UU) {
          return !1
        }
      },
      _remove(UU, pU) {
        if ((null == Ua ? void 0 : Ua.cookie) && (!pU || !Pa(UH(UU)))) try {
          vH._set(UU, "", -1, pU)
        } catch (UU) {
          return
        }
      }
    };
    let AH = null;
    const nH = {
        _is_supported() {
          if (!Pa(AH)) return AH;
          let UU = !0;
          if (la(mp)) UU = !1;
          else try {
            const pU = "__mplssupport__";
            nH._set(pU, "xyz"), '"xyz"' !== nH._get(pU) && (UU = !1), nH._remove(pU)
          } catch (cU) {
            UU = !1
          }
          return UU || Sd.error("localStorage unsupported; falling back to cookie store"), AH = UU, UU
        },
        _error(UU) {
          Sd.error("localStorage error: " + UU)
        },
        _get(UU) {
          try {
            return null == mp ? void 0 : mp.localStorage.getItem(UU)
          } catch (UU) {
            nH._error(UU)
          }
          return null
        },
        _parse(UU) {
          try {
            return JSON.parse(nH._get(UU)) || {}
          } catch (UU) {}
          return null
        },
        _set(UU, pU) {
          try {
            return null == mp || mp.localStorage.setItem(UU, JSON.stringify(pU)), !0
          } catch (UU) {
            nH._error(UU)
          }
          return !1
        },
        _remove(UU) {
          try {
            null == mp || mp.localStorage.removeItem(UU)
          } catch (UU) {
            nH._error(UU)
          }
        }
      },
      MH = [KU, HU, nU, sU, CU, vU, DU, hU, VU],
      KH = [lU, qU, wU, OU, lp, qp, ZU, Cp],
      VH = UU => UU + "_cpm",
      bH = ["__proto__", "constructor", "prototype"],
      CH = UU => {
        if (!Wa(UU)) return {};
        const pU = {};
        return Object.keys(UU).forEach((aU => {
          -1 === bH.indexOf(aU) && (pU[aU] = UU[aU])
        })), pU
      },
      rH = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const aU = {};
        return [...KH, ...pU].forEach((pU => {
          const EU = UU[pU];
          la(EU) || Pa(EU) || "" === EU || (aU[pU] = EU)
        })), aU
      },
      TH = UU => {
        let pU = 5381,
          aU = 2166136261;
        for (let EU = 0; UU.length > EU; EU++) {
          const cU = UU.charCodeAt(EU);
          pU = 33 * pU ^ cU, aU = Math.imul(aU ^ cU, 16777619)
        }
        return UU.length.toString(36) + "." + (pU >>> 0).toString(36) + "." + (aU >>> 0).toString(36)
      },
      fH = (UU, pU) => ({
        p: pU,
        f: TH(JSON.stringify(UU))
      }),
      WH = (UU, pU) => {
        if (!pU) return {
          properties: [],
          isValid: !1
        };
        try {
          const aU = vH._parse(VH(UU)),
            EU = (null == aU ? void 0 : aU.f) === TH(pU) && Ta(aU.p);
          return {
            properties: EU ? aU.p : [],
            isValid: EU
          }
        } catch (UU) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      qH = (UU, pU) => pU + "|" + (vH._get(VH(UU)) || ""),
      lH = {},
      RH = {
        _is_supported: () => !0,
        _error(UU) {
          Sd.error("memoryStorage error: " + UU)
        },
        _get: UU => UU in lH ? lH[UU] : null,
        _parse: UU => UU in lH ? lH[UU] : null,
        _set: (UU, pU) => (lH[UU] = pU, !0),
        _remove(UU) {
          delete lH[UU]
        }
      };
    let FH = null;
    const PH = {
      _is_supported() {
        if (!Pa(FH)) return FH;
        if (FH = !0, la(mp)) FH = !1;
        else try {
          const UU = "__support__";
          PH._set(UU, "xyz"), '"xyz"' !== PH._get(UU) && (FH = !1), PH._remove(UU)
        } catch (EU) {
          FH = !1
        }
        return FH
      },
      _error(UU) {
        Sd.error("sessionStorage error: ", UU)
      },
      _get(UU) {
        try {
          return null == mp ? void 0 : mp.sessionStorage.getItem(UU)
        } catch (UU) {
          PH._error(UU)
        }
        return null
      },
      _parse(UU) {
        try {
          return JSON.parse(PH._get(UU)) || null
        } catch (UU) {}
        return null
      },
      _set(UU, pU) {
        try {
          return null == mp || mp.sessionStorage.setItem(UU, JSON.stringify(pU)), !0
        } catch (UU) {
          PH._error(UU)
        }
        return !1
      },
      _remove(UU) {
        try {
          null == mp || mp.sessionStorage.removeItem(UU)
        } catch (UU) {
          PH._error(UU)
        }
      }
    };
    var IH = class {
      constructor(UU) {
        this._instance = UU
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
      optInOut(UU) {
        this.ZpU._set(this._storageKey, UU ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.ZpU._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: UU,
          opt_out_capturing_cookie_prefix: pU,
          consent_persistence_name: aU
        } = this._instance.config;
        return aU || (pU ? pU + UU : "__ph_opt_in_out_" + UU)
      }
      get _storedConsent() {
        const UU = this.ZpU._get(this._storageKey);
        return ja(UU) ? 1 : na(ea, UU) ? 0 : -1
      }
      get ZpU() {
        const UU = this._config.opt_out_capturing_persistence_type,
          pU = "localStorage" === UU ? nH : vH,
          aU = pU._is_supported() ? pU : RH;
        if (!this._persistentStore || this._persistentStore !== aU) {
          this._persistentStore = aU;
          const pU = "localStorage" === UU ? vH : nH;
          pU._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(ja(pU._get(this._storageKey))), pU._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Op ? void 0 : Op.doNotTrack, null == Op ? void 0 : Op.msDoNotTrack, sa.doNotTrack, null == Op ? void 0 : Op.globalPrivacyControl].some((UU => ja(UU)))
      }
    };

    function ZH(UU, pU) {
      var aU;
      const EU = null == UU || null === (aU = UU.config) || void 0 === aU ? void 0 : aU.get_current_url;
      if (!fa(EU)) return pU;
      try {
        const UU = EU(pU);
        return Ra(UU) && UU ? UU : pU
      } catch (UU) {
        return Sd.error("Error in get_current_url, falling back to window.location.href", UU), pU
      }
    }

    function xH(UU) {
      var pU;
      return UU instanceof Element && ("__POSTHOG_TOOLBAR__" === UU.id || !!(null === (pU = UU.closest) || void 0 === pU ? void 0 : pU.call(UU, ".toolbar-global-fade-container")))
    }

    function zH(UU) {
      return !!UU && 1 === UU.nodeType
    }

    function BH(UU, pU) {
      return !!UU && !!UU.tagName && UU.tagName.toLowerCase() === pU.toLowerCase()
    }

    function uH(UU) {
      return !!UU && 3 === UU.nodeType
    }

    function YH(UU) {
      return !!UU && 11 === UU.nodeType && zH(UU.host)
    }

    function NH(UU) {
      return UU ? Ma(UU).split(/\s+/) : []
    }

    function LH(UU, pU) {
      const aU = function(UU) {
        var pU;
        const aU = null == mp || null === (pU = mp.location) || void 0 === pU ? void 0 : pU.href;
        return la(aU) ? void 0 : ZH(UU, aU)
      }(pU);
      return !!(aU && UU && UU.some((UU => aU.match(UU))))
    }

    function GH(UU) {
      let pU = "";
      switch (typeof UU.className) {
        case "string":
          pU = UU.className;
          break;
        case "object":
          pU = (UU.className && "baseVal" in UU.className ? UU.className.baseVal : null) || UU.getAttribute("class") || "";
          break;
        default:
          pU = ""
      }
      return NH(pU)
    }

    function SH(UU) {
      return Ia(UU) ? null : Ma(UU).split(/(\s+)/).filter((UU => Vs(UU))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function iH(UU) {
      let pU = "";
      return Hs(UU) && !ss(UU) && UU.childNodes && UU.childNodes.length && Qd(UU.childNodes, (function(UU) {
        var aU;
        uH(UU) && UU.textContent && (pU += null !== (aU = SH(UU.textContent)) && void 0 !== aU ? aU : "")
      })), Ma(pU)
    }

    function jH(UU) {
      var pU;
      return la(UU.target) ? UU.srcElement || null : (null === (pU = UU.target) || void 0 === pU ? void 0 : pU.shadowRoot) ? UU.composedPath()[0] || null : UU.target || null
    }
    const eH = ["a", "button", "form", "input", "select", "textarea", "label"];

    function QH(UU, pU) {
      const aU = UU.matches || UU.matchesSelector || UU.msMatchesSelector || UU.mozMatchesSelector || UU.webkitMatchesSelector || UU.oMatchesSelector;
      try {
        return !!aU && aU.call(UU, pU)
      } catch (UU) {
        return !1
      }
    }

    function tH(UU, pU) {
      if (la(pU)) return !0;
      for (const aU of UU)
        if (pU.some((UU => QH(aU, UU)))) return !0;
      return !1
    }

    function JH(UU) {
      const pU = UU.parentNode;
      return !(!pU || !zH(pU)) && pU
    }
    const yH = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      kH = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      oH = [...kH, "+", "-", "\u2212", "\u2013"],
      gH = oH.length + 10,
      mH = ["button", "a", "input", "select", "textarea", "label"],
      wH = ["button", "link", "tab", "menuitem", "option"],
      OH = (UU, pU) => /[a-z0-9]/i.test(pU) ? na(oH, pU) ? new RegExp(`\\b${pU}\\b`).test(UU) : UU.includes(pU) : UU === pU,
      Us = UU => na(mH, UU.tagName.toLowerCase()) || na(wH, (UU.getAttribute("role") || "").toLowerCase());

    function ps(UU) {
      let pU = "",
        aU = "";
      const EU = UU => {
        zH(UU) && Hs(UU) && !ss(UU) && (pU += ` ${iH(UU)}`, aU = aU || UU.getAttribute("aria-label") || "", Qd(UU.childNodes, EU))
      };
      EU(UU), pU = Ma(pU.replace(/\s+/g, " "));
      const cU = (Vs(pU) ? pU : "").toLowerCase(),
        XU = UU.getAttribute("aria-label") || (cU ? "" : aU);
      return {
        safeText: cU,
        ariaLabel: Ma(XU).toLowerCase()
      }
    }
    const as = [".ph-no-rageclick", ".ph-no-capture"],
      Es = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function cs(UU, pU) {
      if (!mp || Xs(UU)) return !1;
      let aU, EU, cU;
      var XU, dU;
      if (za(pU) ? (aU = !!pU && as, EU = void 0, cU = !1) : (aU = null !== (XU = null == pU ? void 0 : pU.css_selector_ignorelist) && void 0 !== XU ? XU : as, EU = null == pU ? void 0 : pU.content_ignorelist, cU = null !== (dU = null == pU ? void 0 : pU.ignore_text_selection) && void 0 !== dU && dU), !1 === aU) return !1;
      if (cU && function(UU) {
          return !(!UU || !zH(UU)) && (!!BH(UU, "textarea") || (BH(UU, "input") ? na(Es, (UU.getAttribute("type") || "").toLowerCase()) : function(UU) {
            var pU;
            if (UU.isContentEditable) return !0;
            const aU = null === (pU = UU.getAttribute) || void 0 === pU ? void 0 : pU.call(UU, "contenteditable");
            return "true" === aU || "" === aU
          }(UU)))
        }(UU)) return !1;
      const {
        targetElementList: HU
      } = ds(UU, !1);
      return !(EU && function(UU, pU) {
        let aU, {
          safeText: EU,
          ariaLabel: cU
        } = pU;
        if (!0 === UU) aU = kH;
        else {
          if (!Ta(UU)) return !1;
          if (UU.length > gH) return Sd.error(`[PostHog] content_ignorelist array cannot exceed ${gH} items. Use css_selector_ignorelist for more complex matching.`), !1;
          aU = UU.map((UU => UU.toLowerCase()))
        }
        return aU.some((UU => OH(EU, UU) || OH(cU, UU)))
      }(EU, function(UU, pU) {
        for (const aU of pU)
          if (Us(aU)) return ps(aU);
        for (const aU of pU) {
          try {
            if ("pointer" !== (null == mp ? void 0 : mp.getComputedStyle(aU).getPropertyValue("cursor"))) break
          } catch (UU) {
            break
          }
          const pU = ps(aU);
          if (pU.safeText || pU.ariaLabel) return pU
        }
        return ps(UU)
      }(UU, HU)) || tH(HU, aU))
    }
    const Xs = UU => !UU || BH(UU, "html") || !zH(UU),
      ds = (UU, pU) => {
        if (!mp || Xs(UU)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let aU = !1;
        const EU = [UU];
        let cU = UU;
        for (; cU.parentNode && !BH(cU, "body");) {
          if (YH(cU.parentNode)) {
            EU.push(cU.parentNode.host), cU = cU.parentNode.host;
            continue
          }
          const XU = JH(cU);
          if (!XU) break;
          if (pU || eH.indexOf(XU.tagName.toLowerCase()) > -1) aU = !0;
          else try {
            const UU = mp.getComputedStyle(XU);
            UU && "pointer" === UU.getPropertyValue("cursor") && (aU = !0)
          } catch (UU) {}
          EU.push(XU), cU = XU
        }
        return {
          parentIsUsefulElement: aU,
          targetElementList: EU
        }
      };

    function Hs(UU) {
      const pU = new Set;
      let aU = 0;
      for (let XU = UU; XU.parentNode && !BH(XU, "body"); XU = XU.parentNode) {
        if (aU++ >= 1e3 || pU.has(XU)) return !1;
        pU.add(XU);
        const UU = GH(XU);
        if (na(UU, "ph-sensitive") || na(UU, "ph-no-capture")) return !1
      }
      if (na(GH(UU), "ph-include")) return !0;
      const EU = UU.type || "";
      if (Ra(EU)) switch (EU.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const cU = UU.name || UU.id || "";
      return !Ra(cU) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(cU.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function ss(UU) {
      return !!(BH(UU, "input") && !["button", "checkbox", "submit", "reset"].includes(UU.type) || BH(UU, "select") || BH(UU, "textarea") || "true" === UU.getAttribute("contenteditable"))
    }
    const hs = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Ds = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      vs = [16, 15, 14, 13],
      As = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      ns = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Ms = /[0-9A-Za-z_]/;

    function Ks(UU) {
      let pU = 0,
        aU = !1;
      for (let EU = UU.length - 1; EU >= 0; EU--) {
        let cU = UU.charCodeAt(EU) - 48;
        aU && (cU *= 2, cU > 9 && (cU -= 9)), pU += cU, aU = !aU
      }
      return pU % 10 == 0
    }

    function Vs(UU) {
      let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Ia(UU)) return !1;
      if (Ra(UU)) {
        if (UU = Ma(UU), pU ? hs.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
            let pU;
            for (Ds.lastIndex = 0; pU = Ds.exec(UU);) {
              const UU = pU[2];
              if (!UU) continue;
              const aU = UU.replace(/[- ]/g, "");
              for (let pU = 0; aU.length > pU; pU++)
                for (const UU of vs) {
                  const EU = pU + UU;
                  if (aU.length >= EU) {
                    const UU = aU.slice(pU, EU);
                    if (hs.test(UU) && Ks(UU)) return !0
                  }
                }
            }
            return !1
          }(UU)) return !1;
        if (pU ? As.test(UU) : function(UU) {
            let pU;
            for (ns.lastIndex = 0; pU = ns.exec(UU);) {
              const UU = pU[1],
                aU = pU[3];
              if (!(UU && aU && Ms.test(UU) && Ms.test(aU))) return !0
            }
            return !1
          }(UU)) return !1
      }
      return !0
    }

    function bs(UU) {
      let pU = iH(UU);
      return pU = `${pU} ${Cs(UU)}`.trim(), Vs(pU) ? pU : ""
    }

    function Cs(UU) {
      let pU = "";
      return UU && UU.childNodes && UU.childNodes.length && Qd(UU.childNodes, (function(UU) {
        var aU;
        if (UU && "span" === (null === (aU = UU.tagName) || void 0 === aU ? void 0 : aU.toLowerCase())) try {
          const aU = iH(UU);
          pU = `${pU} ${aU}`.trim(), UU.childNodes && UU.childNodes.length && (pU = `${pU} ${Cs(UU)}`.trim())
        } catch (UU) {
          Sd.error("[AutoCapture]", UU)
        }
      })), pU
    }

    function rs(UU) {
      return UU.replace(/"|\\"/g, '\\"')
    }

    function Ts(UU) {
      const pU = UU.attr__class;
      if (pU) return Ta(pU) ? pU : NH(pU)
    }
    const fs = jd("[Dead Clicks]"),
      Ws = () => !0,
      qs = UU => {
        var pU;
        const aU = !!(null === (pU = UU.instance.persistence) || void 0 === pU ? void 0 : pU.get_property(iU)),
          EU = UU.instance.config.capture_dead_clicks;
        return za(EU) ? EU : !!Wa(EU) || aU
      };
    var ls = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(UU, pU, aU) {
        this.instance = UU, this.isEnabled = pU, this.onCapture = aU, this.startIfEnabledOrStop()
      }
      onRemoteConfig(UU) {
        if (!UU.ok) return;
        const pU = UU.config;
        "captureDeadClicks" in pU && (this.instance.persistence && this.instance.persistence.register({
          [iU]: pU.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(UU) {
        var pU, aU, EU;
        (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.initDeadClicksAutocapture) ? UU(): null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this.instance, "dead-clicks-autocapture", (pU => {
          pU ? fs.error("failed to load script", pU) : UU()
        }))
      }
      _start() {
        var UU;
        if (Ua) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (UU = sa.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.initDeadClicksAutocapture)) {
            const UU = Wa(this.instance.config.capture_dead_clicks) ? rc({}, this.instance.config.capture_dead_clicks) : {};
            UU.__onCapture = this.onCapture, this.onCapture && (UU.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = sa.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, UU), this._lazyLoadedDeadClicksAutocapture.start(Ua), fs.info("starting...")
          }
        } else fs.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, fs.info("stopping..."))
      }
    };
    const Rs = jd("[SegmentIntegration]");

    function Fs(UU, pU) {
      let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const EU = UU.config.segment;
      if (!EU) return pU();
      const {
        analytics: cU,
        filterProperties: XU
      } = (UU => fa(UU.register))(dU = EU) ? {
        analytics: dU
      } : dU;
      var dU;
      ! function(UU, pU, aU, EU) {
        const cU = pU => {
            const cU = () => pU.anonymousId() || dH();
            UU.config.get_device_id = cU, EU && pU.id() && (UU.register({
              distinct_id: pU.id(),
              $device_id: cU()
            }), UU.persistence.set_property(Cp, Qp)), aU(EU ? void 0 : pU.anonymousId() || void 0)
          },
          XU = pU.user();
        "then" in XU && fa(XU.then) ? XU.then(cU) : cU(XU)
      }(UU, cU, (aU => {
        cU.register(function(UU, pU) {
          let {
            filterProperties: aU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Rs.warn("This browser does not have Promise support, and can not use the segment integration");
          const EU = (EU, cU) => {
            if (!cU) return EU;
            const XU = !!pU && EU.event.anonymousId === pU && !EU.event.userId;
            XU || EU.event.userId || EU.event.anonymousId === UU.get_distinct_id() || (Rs.info("No userId set, resetting PostHog"), UU.reset()), XU || (pU = void 0), EU.event.userId && EU.event.userId !== UU.get_distinct_id() && (Rs.info("UserId set, identifying with PostHog"), UU.identify(EU.event.userId));
            let dU = UU.calculateEventProperties(cU, EU.event.properties);
            if (!Ia(aU)) {
              const UU = EU.event.properties || {},
                pU = {};
              for (const aU of Object.keys(dU)) Ca.call(UU, aU) || (pU[aU] = dU[aU]);
              const cU = ((UU, pU) => {
                const aU = Ta(UU) ? UU : [UU];
                let EU = rc({}, pU);
                for (const cU of aU) try {
                  if (EU = cU(EU), Ia(EU)) return null
                } catch (UU) {
                  return Rs.error("Error in Segment filterProperties:", UU), null
                }
                return EU
              })(aU, pU);
              if (Ia(cU)) return EU;
              dU = cU
            }
            return EU.event.properties = Object.assign({}, dU, EU.event.properties), EU
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: UU => EU(UU, UU.event.event),
            page: UU => EU(UU, yp),
            identify: UU => EU(UU, op),
            screen: UU => EU(UU, "$screen")
          }
        }(UU, aU, {
          filterProperties: XU
        })).then((() => {
          pU()
        }), (UU => {
          Rs.error("Failed to register the Segment integration", UU), pU()
        }))
      }), aU)
    }
    const Ps = "posthog-js";

    function Is(UU) {
      let {
        organization: pU,
        projectId: aU,
        prefix: EU,
        severityAllowList: cU = ["error"],
        sendExceptionsToPostHog: XU = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return dU => {
        var HU, sU, hU, DU, vU;
        if ("*" !== cU && !cU.includes(dU.level) || !UU.__loaded) return dU;
        dU.tags || (dU.tags = {});
        const AU = UU.requestRouter.endpointFor("ui", `/project/${UU.config.token}/person/${UU.get_distinct_id()}`);
        dU.tags["PostHog Person URL"] = AU, UU.sessionRecordingStarted() && (dU.tags["PostHog Recording URL"] = UU.get_session_replay_url({
          withTimestamp: !0
        }));
        const nU = (null === (HU = dU.exception) || void 0 === HU ? void 0 : HU.values) || [],
          MU = nU.map((UU => rc(rc({}, UU), {}, {
            stacktrace: UU.stacktrace ? rc(rc({}, UU.stacktrace), {}, {
              type: "raw",
              frames: (UU.stacktrace.frames || []).map((UU => rc(rc({}, UU), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          KU = {
            $exception_message: (null === (sU = nU[0]) || void 0 === sU ? void 0 : sU.value) || dU.message,
            $exception_type: null === (hU = nU[0]) || void 0 === hU ? void 0 : hU.type,
            $exception_level: dU.level,
            $exception_list: MU,
            $sentry_event_id: dU.event_id,
            $sentry_exception: dU.exception,
            $sentry_exception_message: (null === (DU = nU[0]) || void 0 === DU ? void 0 : DU.value) || dU.message,
            $sentry_exception_type: null === (vU = nU[0]) || void 0 === vU ? void 0 : vU.type,
            $sentry_tags: dU.tags
          };
        var VU;
        return pU && aU && (KU.$sentry_url = (EU || "https://sentry.io/organizations/") + pU + "/issues/?project=" + aU + "&query=" + dU.event_id), XU && (null === (VU = UU.exceptions) || void 0 === VU || VU.sendExceptionEvent(KU)), dU
      }
    }
    var Zs = class {
        constructor(UU, pU, aU, EU, cU, XU) {
          this.name = Ps, this.setupOnce = function(dU) {
            dU(Is(UU, {
              organization: pU,
              projectId: aU,
              prefix: EU,
              severityAllowList: cU,
              sendExceptionsToPostHog: null == XU || XU
            }))
          }
        }
      },
      xs = class {
        constructor(UU) {
          this._onSessionIdChange = (UU, pU, aU) => {
            aU && (aU.noSessionId || aU.activityTimeout || aU.sessionPastMaximumLength || aU.crossTabAdoption) && (Sd.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: UU,
              changeReason: aU
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = UU, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var UU;
          this._unsubscribeSessionId = null === (UU = this._instance.sessionManager) || void 0 === UU ? void 0 : UU.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var UU;
          null === (UU = this._unsubscribeSessionId) || void 0 === UU || UU.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(UU, pU) {
          var aU;
          const EU = this._previousPageViewProperties(UU, pU);
          return this._currentPageview = {
            pathname: null !== (aU = null == mp ? void 0 : mp.location.pathname) && void 0 !== aU ? aU : "",
            pageViewId: pU,
            timestamp: UU
          }, this._instance.scrollManager.resetContext(), EU
        }
        doPageLeave(UU) {
          var pU;
          return this._previousPageViewProperties(UU, null === (pU = this._currentPageview) || void 0 === pU ? void 0 : pU.pageViewId)
        }
        doEvent() {
          var UU;
          return {
            $pageview_id: null === (UU = this._currentPageview) || void 0 === UU ? void 0 : UU.pageViewId
          }
        }
        _previousPageViewProperties(UU, pU) {
          const aU = this._currentPageview;
          if (!aU) return {
            $pageview_id: pU
          };
          let EU = {
            $pageview_id: pU,
            $prev_pageview_id: aU.pageViewId
          };
          const cU = this._instance.scrollManager.getContext();
          if (cU && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: UU,
              lastScrollY: pU,
              maxScrollY: aU,
              maxContentHeight: XU,
              lastContentY: dU,
              maxContentY: HU
            } = cU;
            if (!(la(UU) || la(pU) || la(aU) || la(XU) || la(dU) || la(HU))) {
              UU = Math.ceil(UU), pU = Math.ceil(pU), aU = Math.ceil(aU), XU = Math.ceil(XU), dU = Math.ceil(dU), HU = Math.ceil(HU);
              const cU = UU > 1 ? oa(pU / UU, 0, 1, Sd) : 1,
                sU = UU > 1 ? oa(aU / UU, 0, 1, Sd) : 1,
                hU = XU > 1 ? oa(dU / XU, 0, 1, Sd) : 1,
                DU = XU > 1 ? oa(HU / XU, 0, 1, Sd) : 1;
              EU = td(EU, {
                $prev_pageview_last_scroll: pU,
                $prev_pageview_last_scroll_percentage: cU,
                $prev_pageview_max_scroll: aU,
                $prev_pageview_max_scroll_percentage: sU,
                $prev_pageview_last_content: dU,
                $prev_pageview_last_content_percentage: hU,
                $prev_pageview_max_content: HU,
                $prev_pageview_max_content_percentage: DU
              })
            }
          }
          return aU.pathname && (EU.$prev_pageview_pathname = aU.pathname), aU.timestamp && (EU.$prev_pageview_duration = (UU.getTime() - aU.timestamp.getTime()) / 1e3), EU
        }
      };
    const zs = ["flags", "surveys"],
      Bs = {
        [WU]: {
          exposure: "hidden"
        },
        [FU]: {
          exposure: "hidden"
        },
        [PU]: {
          exposure: "hidden"
        },
        [BU]: {
          exposure: "hidden"
        },
        [ZU]: {
          exposure: "hidden"
        },
        [zU]: {
          exposure: "hidden"
        },
        [uU]: {
          exposure: "event"
        },
        [YU]: {
          exposure: "hidden"
        },
        [eU]: {
          exposure: "hidden"
        },
        [NU]: {
          exposure: "event"
        },
        [LU]: {
          exposure: "hidden"
        },
        [GU]: {
          exposure: "event"
        },
        [SU]: {
          exposure: "event"
        },
        [iU]: {
          exposure: "event"
        },
        [jU]: {
          exposure: "hidden"
        },
        [QU]: {
          exposure: "event"
        },
        [tU]: {
          exposure: "hidden"
        },
        [JU]: {
          exposure: "hidden"
        },
        [wU]: {
          exposure: "hidden"
        },
        [OU]: {
          exposure: "event"
        },
        [yU]: {
          exposure: "event",
          shouldSkipFromEventProperties: UU => Pa(UU)
        },
        [Up]: {
          exposure: "event"
        },
        [pp]: {
          exposure: "event"
        },
        [ap]: {
          exposure: "event"
        },
        [Ep]: {
          exposure: "event"
        },
        [cp]: {
          exposure: "hidden"
        },
        [nU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [HU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dU]: {
          exposure: "hidden"
        },
        [sU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [CU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [vU]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [AU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [rU]: {
          exposure: "hidden"
        },
        [TU]: {
          exposure: "hidden"
        },
        [KU]: {
          exposure: "hidden"
        },
        [MU]: {
          exposure: "hidden"
        },
        [dp]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Hp]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [sp]: {
          exposure: "event"
        },
        [hp]: {
          exposure: "hidden"
        },
        [Dp]: {
          exposure: "hidden"
        },
        [vp]: {
          exposure: "hidden"
        },
        [Ap]: {
          exposure: "hidden"
        },
        [np]: {
          exposure: "hidden"
        },
        [Mp]: {
          exposure: "event"
        },
        [Kp]: {
          exposure: "event"
        },
        [Vp]: {
          exposure: "event"
        },
        [bp]: {
          exposure: "event"
        },
        [VU]: {
          exposure: "hidden"
        },
        [bU]: {
          exposure: "hidden"
        },
        [Xp]: {
          exposure: "event"
        },
        [hU]: {
          exposure: "hidden"
        },
        [DU]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Cp]: {
          exposure: "hidden"
        },
        [rp]: {
          exposure: "hidden"
        },
        [Tp]: {
          exposure: "hidden"
        },
        [fp]: {
          exposure: "hidden"
        },
        [Wp]: {
          exposure: "hidden"
        },
        [qp]: {
          exposure: "hidden"
        },
        [lp]: {
          exposure: "hidden"
        },
        [kU]: {
          exposure: "event"
        },
        [oU]: {
          exposure: "event"
        },
        [gU]: {
          exposure: "event"
        },
        [mU]: {
          exposure: "event"
        },
        [Pp]: {
          exposure: "event"
        },
        [Ip]: {
          exposure: "event"
        },
        [Zp]: {
          exposure: "hidden"
        },
        [xp]: {
          exposure: "hidden"
        },
        [zp]: {
          exposure: "hidden"
        },
        [Bp]: {
          exposure: "hidden"
        },
        [Yp]: {
          exposure: "hidden"
        },
        [Np]: {
          exposure: "hidden"
        },
        [Lp]: {
          exposure: "hidden"
        },
        [Gp]: {
          exposure: "hidden"
        },
        [Sp]: {
          exposure: "hidden"
        },
        [ip]: {
          exposure: "event"
        }
      },
      us = [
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
      Ys = UU => {
        const pU = Bs[UU];
        if (pU) return pU;
        for (const [aU, EU] of us)
          if (0 === UU.indexOf(aU)) return EU
      };

    function Ns() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (EU) {
        return
      }
    }
    const Ls = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (EU) {
          return !1
        }
      },
      Gs = (UU, pU) => UU >= pU && Ls(),
      Ss = (UU, pU, aU, EU) => {
        if (0 === UU) {
          if (Ls()) {
            const UU = pU + 1;
            return UU === aU && EU(), UU
          }
          return pU
        }
        return 0
      },
      es = (UU, pU) => {
        try {
          let aU;
          return JSON.stringify(UU, ((UU, pU) => {
            var EU;
            return La(pU) ? (null !== (EU = aU) && void 0 !== EU || (aU = new WeakMap), aU.has(pU) || aU.set(pU, od(pU)), aU.get(pU)) : "bigint" == typeof pU ? pU.toString() : pU
          }), pU)
        } catch (pU) {
          return Va(UU)
        }
      },
      Qs = UU => {
        const pU = null == Ua ? void 0 : Ua.createElement("a");
        return la(pU) ? null : (pU.href = UU, pU)
      },
      ts = function(UU, pU) {
        const aU = ((UU.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let EU;
        for (let cU = 0; aU.length > cU; cU++) {
          const UU = aU[cU].split("=");
          if (UU[0] === pU) {
            EU = UU;
            break
          }
        }
        if (!Ta(EU) || 2 > EU.length) return "";
        {
          let UU = EU[1];
          try {
            UU = decodeURIComponent(UU)
          } catch (pU) {
            Sd.error("Skipping decoding for malformed query param: " + UU)
          }
          return UU.replace(/\+/g, " ")
        }
      },
      ys = function(UU, pU, aU) {
        if (!UU || !pU || !pU.length) return UU;
        const EU = UU.split("#"),
          cU = EU[1],
          XU = (EU[0] || "").split("?"),
          dU = XU[1],
          HU = XU[0],
          sU = (dU || "").split("&"),
          hU = [];
        for (let vU = 0; sU.length > vU; vU++) {
          const UU = sU[vU].split("=");
          Ta(UU) && (pU.includes(UU[0]) ? hU.push(UU[0] + "=" + aU) : hU.push(sU[vU]))
        }
        let DU = HU;
        return null != dU && (DU += "?" + hU.join("&")), null != cU && (DU += "#" + cU), DU
      },
      ks = function(UU, pU) {
        const aU = UU.match(new RegExp(pU + "=([^&]*)"));
        return aU ? aU[1] : null
      },
      os = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      gs = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...os],
      ms = "<masked>",
      ws = ["li_fat_id"];

    function Os(UU, pU, aU) {
      if (!Ua) return {};
      const EU = pU ? [...os, ...aU || []] : [],
        cU = Uh(ys(Ua.URL, EU, ms), UU),
        XU = function() {
          const UU = {};
          return Qd(ws, (function(pU) {
            const aU = UH(pU);
            UU[pU] = aU || null
          })), UU
        }();
      return td(XU, cU)
    }

    function Uh(UU, pU) {
      const aU = gs.concat(pU || []),
        EU = {};
      return Qd(aU, (function(pU) {
        const aU = ts(UU, pU);
        EU[pU] = aU || null
      })), EU
    }

    function ph(UU) {
      const pU = function(UU) {
          return UU ? 0 === UU.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === UU.search("https?://(.*)bing.com") ? "bing" : 0 === UU.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === UU.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(UU),
        aU = "yahoo" != pU ? "q" : "p",
        EU = {};
      if (!Pa(pU)) {
        EU.$search_engine = pU;
        const UU = Ua ? ts(Ua.referrer, aU) : "";
        UU.length && (EU.ph_keyword = UU)
      }
      return EU
    }

    function ah() {
      return navigator.language || navigator.userLanguage
    }

    function Eh() {
      const UU = ah();
      return "string" == typeof UU ? UU.split("-")[0] : void 0
    }
    const ch = "$direct";

    function Xh() {
      return (null == Ua ? void 0 : Ua.referrer) || ch
    }

    function dh(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EU = UU ? [...os, ...pU || []] : [],
        cU = aU ? vc(null == pa ? void 0 : pa.href) : null == pa ? void 0 : pa.href,
        XU = null == cU ? void 0 : cU.substring(0, 1e3);
      return {
        r: Xh().substring(0, 1e3),
        u: XU ? ys(XU, EU, ms) : void 0
      }
    }

    function Hh(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var aU;
      const {
        r: EU,
        u: cU
      } = UU, XU = pU ? vc(cU) : cU, dU = {
        $referrer: EU,
        $referring_domain: null == EU ? void 0 : EU == ch ? ch : null === (aU = Qs(EU)) || void 0 === aU ? void 0 : aU.host
      };
      if (XU) {
        dU.$current_url = XU;
        const UU = Qs(XU);
        dU.$host = null == UU ? void 0 : UU.host, dU.$pathname = null == UU ? void 0 : UU.pathname;
        const pU = Uh(XU);
        td(dU, pU)
      }
      if (EU) {
        const UU = ph(EU);
        td(dU, UU)
      }
      return dU
    }

    function sh() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (EU) {
        return
      }
    }
    const hh = {
        flags: DU,
        surveys: Hp
      },
      Dh = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      vh = UU => `${UU}_cookie_identity_change_pending`,
      Ah = UU => {
        let pU = "",
          aU = 0;
        for (const EU of UU) {
          const UU = encodeURIComponent(JSON.stringify(EU).slice(1, -1)).length;
          if (aU + UU > 1e3) break;
          pU += EU, aU += UU
        }
        return pU
      },
      nh = "main",
      Mh = [nU, HU, sU, CU, vU, DU, AU, KU],
      Kh = UU => -1 !== Mh.indexOf(UU),
      Vh = [ZU, zU],
      bh = UU => -1 !== Vh.indexOf(UU),
      Ch = (UU, pU) => {
        try {
          return JSON.stringify(UU) === JSON.stringify(pU)
        } catch (XU) {
          return UU === pU
        }
      },
      rh = UU => {
        if (!UU) return {};
        const pU = JSON.parse(UU);
        return Wa(pU) ? pU : {}
      },
      Th = (UU, pU) => {
        Qd(UU, ((aU, EU) => {
          const cU = Ys(EU);
          cU && "event" !== cU.exposure || {}.hasOwnProperty.call(pU, EU) || delete UU[EU]
        }))
      };
    var fh = class {
      constructor(UU, pU) {
        let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !UU.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = UU, this._ownsSplitStorage = aU, this.props = {}, this._campaign_params_url = void 0, this._name = (UU => {
            let pU = "";
            return UU.token && (pU = UU.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), UU.persistence_name ? "ph_" + UU.persistence_name : "ph_" + pU + "_posthog"
          })(UU), this._disabled = UU.disable_persistence || !!pU, this.ZpU = this._buildStorage(UU), this._splitStorage = this._resolveSplitStorage(UU), this.load(EU), this._markLoadedCrossTabFeatureFlagChangesPending(), UU.debug && Sd.info("Persistence loaded", UU.persistence, rc({}, this.props)), this.update_config(UU, UU, pU), this.save(), mp) {
          const UU = () => this.flush();
          wd(mp, "beforeunload", UU, {
            capture: !1
          }), wd(mp, "pagehide", UU, {
            capture: !1
          }), this._onStorage = UU => {
            if (this._splitStorageEligible && (!UU.storageArea || UU.storageArea === (null == mp ? void 0 : mp.localStorage)) && UU.key)
              if (UU.key !== this._name) {
                if (this._splitStorage) {
                  const pU = zs.find((pU => UU.key === this._groupEntryName(pU)));
                  pU && this._syncCrossTabFeatureFlagProperties(UU.key, pU)
                }
              } else this._syncCrossTabFeatureFlagProperties(UU.key, nh)
          }, wd(mp, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(UU) {
        Object.entries(UU).forEach((UU => {
          let [pU, aU] = UU;
          const EU = this._pendingCrossTabFeatureFlagChanges.get(pU);
          if (!Kh(pU) || !0 === EU) return;
          if (!0 === aU) return void this._setCrossTabFeatureFlagChangesPending(pU, !0);
          const cU = new Set(EU || []);
          aU.forEach((UU => cU.add(UU))), cU.size && this._setCrossTabFeatureFlagChangesPending(pU, cU)
        }))
      }
      onCrossTabFeatureFlagChange(UU) {
        return this._crossTabFeatureFlagHandlers.add(UU), () => this._crossTabFeatureFlagHandlers.delete(UU)
      }
      destroy() {
        this._onStorage && mp && (mp.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(UU, pU) {
        let aU, EU, cU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (EU = nH._get(UU), Pa(EU)) {
            const UU = this._slotWriteState(pU);
            return UU.storageValue = null, pU !== nh && (UU.persisted = !1), !1
          }
          aU = rh(EU)
        } catch (UU) {
          return !1
        }
        const XU = pU === nh ? aU : nH._parse(this._name);
        if (XU && this._hasCrossTabFeatureFlagIdentityMismatch(XU)) return !1;
        const dU = this._mergeCrossTabFeatureFlagProperties(aU, pU, cU);
        return pU === nh && this._splitStorage && !Ch(this._partitionProps().main, aU) || this._rememberCrossTabStorageFingerprint(aU, pU, !0, EU), dU
      }
      _hasCrossTabFeatureFlagIdentityMismatch(UU) {
        const pU = this.props[qU],
          aU = UU[qU];
        return !la(pU) && !la(aU) && pU !== aU
      }
      _rememberCrossTabStorageFingerprint(UU, pU, aU, EU) {
        const cU = this._slotWriteState(pU);
        cU.storageValue = EU, pU !== nh && (cU.persisted = aU);
        try {
          cU.fingerprint = this._entryFingerprint(UU, pU)
        } catch (UU) {
          cU.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(UU, pU, aU) {
        let EU = !1;
        return Mh.forEach((aU => {
          var cU;
          const XU = null === (cU = Ys(aU)) || void 0 === cU ? void 0 : cU.storageGroup;
          if (pU === nh && this._splitStorage && XU || pU !== nh && XU !== pU) return;
          const dU = aU in UU,
            HU = this._mergePendingCrossTabFeatureFlagChanges(aU, dU ? UU[aU] : void 0),
            sU = this._pendingCrossTabFeatureFlagChanges.has(aU) ? aU in this.props : dU;
          sU === aU in this.props && Ch(HU, this.props[aU]) || (sU ? this._setProp(aU, HU, !1) : this._deleteProp(aU, !1), EU = !0)
        })), EU && aU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())), EU
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const UU = nH._get(this._name),
            pU = this._slotWriteState(nh);
          let aU, EU = !1,
            cU = !1;
          if (UU !== pU.storageValue)
            if (Pa(UU)) pU.storageValue = null;
            else {
              if (aU = rh(UU), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(aU), this._crossTabFeatureFlagIdentityMismatch) return !1;
              cU = this._mergeCrossTabFeatureFlagProperties(aU, nh, !1), !this._splitStorage || Ch(this._partitionProps().main, aU) ? this._rememberCrossTabStorageFingerprint(aU, nh, !0, UU) : pU.storageValue = UU, EU = !0
            } return this._splitStorage && zs.forEach((UU => {
            const pU = nH._get(this._groupEntryName(UU)),
              XU = this._slotWriteState(UU),
              dU = aU || {},
              HU = EU && Mh.some((pU => {
                var aU;
                return (null === (aU = Ys(pU)) || void 0 === aU ? void 0 : aU.storageGroup) === UU && pU in dU
              }));
            if (pU === XU.storageValue && !HU) return;
            if (Pa(pU)) return XU.storageValue = null, XU.persisted = !1, void(HU && (cU = this._mergeCrossTabFeatureFlagProperties(dU, UU, !1) || cU));
            const sU = rh(pU);
            cU = this._mergeCrossTabFeatureFlagProperties(sU, UU, !1) || cU, this._rememberCrossTabStorageFingerprint(sU, UU, !0, pU)
          })), cU
        } catch (EU) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(UU, pU) {
        this._pendingCrossTabFeatureFlagChanges.set(UU, pU);
        const aU = Ys(UU);
        (null == aU ? void 0 : aU.volatile) || (this._slotWriteState((this._splitStorage ? null == aU ? void 0 : aU.storageGroup : void 0) || nh).fingerprint = void 0, this._markGroupDirty(UU))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        Mh.forEach((UU => this._pendingCrossTabFeatureFlagChanges.set(UU, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const UU = nH._get(this._name),
            pU = rh(UU);
          this._slotWriteState(nh).storageValue = UU, Mh.forEach((UU => {
            var aU;
            const EU = this._splitStorage ? null === (aU = Ys(UU)) || void 0 === aU ? void 0 : aU.storageGroup : void 0,
              cU = EU ? nH._get(this._groupEntryName(EU)) : null;
            if (EU) {
              const UU = this._slotWriteState(EU);
              UU.storageValue = cU, UU.persisted = !Pa(cU)
            }
            const XU = EU && !Pa(cU) ? rh(cU) : pU;
            UU in this.props ? this._markPendingCrossTabFeatureFlagChanges(UU, XU[UU], this.props[UU]) : UU in XU && this._setCrossTabFeatureFlagChangesPending(UU, !0)
          }))
        } catch (EU) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(UU, pU) {
        const aU = this._pendingCrossTabFeatureFlagChanges.get(UU);
        if (!aU) return pU;
        if (!0 === aU) return this.props[UU];
        if ("$active_feature_flags" === UU) {
          const EU = new Set(Ta(pU) ? pU : []),
            cU = new Set(Ta(this.props[UU]) ? this.props[UU] : []);
          return aU.forEach((UU => cU.has(UU) ? EU.add(UU) : EU.delete(UU))), Array.from(EU)
        }
        const EU = Wa(pU) ? rc({}, pU) : {},
          cU = Wa(this.props[UU]) ? this.props[UU] : {};
        return aU.forEach((UU => {
          UU in cU ? EU[UU] = cU[UU] : delete EU[UU]
        })), EU
      }
      _markPendingCrossTabFeatureFlagChanges(UU, pU, aU) {
        if (!Kh(UU)) return;
        const EU = this._pendingCrossTabFeatureFlagChanges.get(UU);
        if (!0 === EU) return;
        let cU = pU;
        if (this._splitStorageEligible) try {
          var XU;
          const pU = this._splitStorage ? null === (XU = Ys(UU)) || void 0 === XU ? void 0 : XU.storageGroup : void 0,
            aU = pU ? this._groupEntryName(pU) : this._name;
          cU = rh(nH._get(aU))[UU]
        } catch (UU) {}
        const dU = new Set(EU || []);
        if ("$active_feature_flags" === UU) {
          if (!la(pU) && !Ta(pU) || !la(cU) && !Ta(cU) || !Ta(aU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
          const EU = new Set(pU || []),
            XU = new Set(cU || []),
            HU = new Set(aU);
          new Set([...EU, ...HU]).forEach((UU => {
            EU.has(UU) !== HU.has(UU) && dU.add(UU)
          })), dU.forEach((UU => {
            XU.has(UU) === HU.has(UU) && dU.delete(UU)
          }))
        } else {
          if (!Wa(aU)) return void(Ch(cU, aU) ? this._pendingCrossTabFeatureFlagChanges.delete(UU) : this._setCrossTabFeatureFlagChangesPending(UU, !0));
          {
            if (!la(pU) && !Wa(pU) || la(pU) && qa(aU) && la(cU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
            const EU = Wa(pU) ? pU : {},
              XU = Wa(cU) ? cU : {};
            new Set([...Object.keys(EU), ...Object.keys(aU)]).forEach((UU => {
              UU in EU == UU in aU && Ch(EU[UU], aU[UU]) || dU.add(UU)
            })), dU.forEach((UU => {
              UU in XU == UU in aU && Ch(XU[UU], aU[UU]) && dU.delete(UU)
            }))
          }
        }
        dU.size ? this._setCrossTabFeatureFlagChangesPending(UU, dU) : this._pendingCrossTabFeatureFlagChanges.delete(UU)
      }
      _saveDebounceMs() {
        var UU;
        const pU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
        return Za(pU) && pU > 0 ? pU : 0
      }
      _rememberCurrentCookieProperties(UU) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (UU) try {
            const pU = rH(UU, this._config.cookie_persisted_properties || []),
              aU = fH(pU, this._config.cookie_persisted_properties || []),
              EU = JSON.stringify(pU) + "|" + JSON.stringify(aU),
              cU = vH._get(this._name) || void 0;
            cU && qH(this._name, cU) === EU && (this._lastSeenCookiePropertiesFingerprint = EU, this._lastSeenMainCookieValue = cU)
          } catch (UU) {} else try {
            const UU = vH._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = UU ? qH(this._name, UU) : void 0, this._lastSeenMainCookieValue = UU
          } catch (UU) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(UU) {
        let pU, aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !aU || this._cookieSyncSuppressed || !UU.cookieWinsOnConflict || "localstorage+cookie" !== UU.persistence.toLowerCase()) return !1;
        try {
          pU = vH._get(this._name) || void 0
        } catch (UU) {}
        if (!pU || pU === this._lastSeenMainCookieValue) return !1;
        const EU = qH(this._name, pU);
        let cU;
        try {
          cU = CH(JSON.parse(pU))
        } catch (UU) {
          return !1
        }
        if ((vH._get(this._name) || void 0) !== pU) return !1;
        this._lastSeenCookiePropertiesFingerprint = EU, this._lastSeenMainCookieValue = pU;
        const XU = WH(this._name, pU),
          dU = [...KH, ...XU.properties],
          AU = {};
        if (Object.keys(cU).forEach((UU => {
            const pU = cU[UU];
            (la(pU) || Pa(pU) || "" === pU || "$user_state" === UU && "anonymous" !== pU && "identified" !== pU) && (AU[UU] = !0, delete cU[UU])
          })), qa(cU)) return !1;
        const bU = "distinct_id" in cU || "anonymous" === cU.$user_state || "identified" === cU.$user_state,
          rU = this.props,
          TU = rU[qU],
          fU = rU[Cp],
          WU = td({}, rU);
        [...KH, ...UU.cookie_persisted_properties || []].forEach((UU => {
          if (-1 !== dU.indexOf(UU) && !(UU in cU) && !AU[UU] && (bU || "distinct_id" !== UU && "$user_state" !== UU)) {
            const pU = WU[UU];
            (XU.isValid || -1 === KH.indexOf(UU) || !1 !== pU && 0 !== pU) && delete WU[UU]
          }
        })), this.props = td(WU, cU), Mh.forEach((UU => {
          const pU = UU in this.props;
          UU in rU === pU && Ch(rU[UU], this.props[UU]) || (pU ? this._markPendingCrossTabFeatureFlagChanges(UU, rU[UU], this.props[UU]) : this._setCrossTabFeatureFlagChangesPending(UU, !0))
        })), !bU || "$user_state" in cU || "$user_state" in this.props || this._setProp(Cp, ep);
        const lU = this.props[qU],
          RU = this.props[Cp];
        return !bU || lU === TU && RU === fU || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, PH._set(vh(this._name), !0), this._deleteProp(KU), this._deleteProp(HU), this._deleteProp(nU), this._deleteProp(sU), this._deleteProp(CU), this._deleteProp(vU), this._deleteProp(DU), this._deleteProp(hU), this._deleteProp(VU), "anonymous" !== RU || "identified" !== fU && "anonymous" !== cU.$user_state && (la(TU) || lU === TU) || (Th(this.props, cU), this._deleteProp(MU)), "identified" === RU ? this.props.$user_id = lU : delete this.props.$user_id, this._deleteProp(FU)), !0
      }
      consumeCookieIdentityChange() {
        const UU = vh(this._name),
          pU = this._cookieIdentityChangePending || !!PH._get(UU);
        return this._cookieIdentityChangePending = !1, pU && PH._remove(UU), pU
      }
      _beginCookieSyncSuppression() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !UU || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[nh], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          UU ? this._publishSuppressedCookieSnapshot() : la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(UU) {
        -1 === Dh.indexOf(UU.persistence.toLowerCase()) && (Sd.critical("Unknown persistence type " + UU.persistence + "; falling back to localStorage+cookie"), UU.persistence = "localStorage+cookie");
        const pU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const EU = [...KH, ...UU];
          return rc(rc({}, nH), {}, {
            _parse(UU) {
              try {
                let XU, dU = {};
                try {
                  XU = vH._get(UU) || void 0, dU = XU ? CH(JSON.parse(XU)) : {}
                } catch (UU) {}
                const HU = JSON.parse(nH._get(UU) || "{}");
                let sU;
                if (pU) {
                  const pU = WH(UU, XU),
                    aU = [...KH, ...pU.properties],
                    hU = {};
                  Object.keys(dU).forEach((UU => {
                    const pU = dU[UU];
                    Pa(pU) || "" === pU || "$user_state" === UU && "anonymous" !== pU && "identified" !== pU || (hU[UU] = pU)
                  }));
                  const DU = "distinct_id" in hU || "anonymous" === hU.$user_state || "identified" === hU.$user_state;
                  if (Object.keys(hU).length > 0) {
                    var cU;
                    const UU = HU[qU],
                      XU = null !== (cU = HU.$user_state) && void 0 !== cU ? cU : ep;
                    EU.forEach((UU => {
                      if (-1 !== aU.indexOf(UU) && !(UU in dU) && (DU || "distinct_id" !== UU && "$user_state" !== UU)) {
                        const aU = HU[UU];
                        (pU.isValid || -1 === KH.indexOf(UU) || !1 !== aU && 0 !== aU) && delete HU[UU]
                      }
                    })), !DU || "$user_state" in dU || "$user_state" in HU || (HU[Cp] = ep), !DU || ("distinct_id" in hU ? hU[qU] : HU[qU]) === UU && ("$user_state" in hU ? hU[Cp] : HU[Cp]) === XU || (MH.forEach((UU => delete HU[UU])), "identified" === hU.$user_state && "distinct_id" in hU ? HU.$user_id = hU[qU] : delete HU.$user_id, "identified" !== hU.$user_state && (delete HU[Xp], delete HU[MU]), delete HU.__alias)
                  }
                  sU = td(HU, hU)
                } else sU = td(dU, HU);
                return aU() || nH._set(UU, sU), sU
              } catch (UU) {}
              return null
            },
            _set(aU, EU, cU, XU, dU, HU) {
              const sU = nH._set(aU, EU, void 0, void 0, HU);
              try {
                const hU = rH(EU, UU);
                if (Object.keys(hU).length) {
                  if (pU) {
                    const pU = VH(aU),
                      DU = fH(hU, UU);
                    if (vH._set(pU, DU, cU, XU, dU, HU), vH._get(pU) !== JSON.stringify(DU)) {
                      vH._remove(pU, XU);
                      const UU = rH(EU);
                      return vH._set(aU, UU, cU, XU, dU, HU), sU
                    }
                  }
                  vH._set(aU, hU, cU, XU, dU, HU)
                }
              } catch (UU) {
                nH._error(UU)
              }
              return sU
            },
            _remove(UU, pU) {
              try {
                null == mp || mp.localStorage.removeItem(UU), vH._remove(UU, pU), vH._remove(VH(UU), pU)
              } catch (UU) {
                nH._error(UU)
              }
            }
          })
        }(UU.cookie_persisted_properties || [], UU.cookieWinsOnConflict, (() => !!this._disabled));
        let aU, EU = !1,
          cU = !1;
        const XU = UU.persistence.toLowerCase();
        return "localstorage" === XU && nH._is_supported() ? (aU = nH, cU = !0) : "localstorage+cookie" === XU && pU._is_supported() ? (aU = pU, cU = !0, EU = !0) : "sessionstorage" === XU && PH._is_supported() ? aU = PH : "memory" === XU ? aU = RH : "cookie" === XU && vH._is_supported() ? (aU = vH, EU = !0) : pU._is_supported() ? (aU = pU, cU = !0, EU = !0) : vH._is_supported() ? (aU = vH, EU = !0) : aU = RH, this._splitStorageEligible = cU, this._storesIdentityInCookie = EU, aU
      }
      _groupEntryName(UU) {
        return `${this._name}__${UU}`
      }
      _resolveSplitStorage(UU) {
        return this._splitStorageEligible && !!UU.split_storage
      }
      properties() {
        const UU = {};
        return Qd(this.props, ((pU, aU) => {
          const EU = Ys(aU);
          if (!EU || "event" === EU.exposure) {
            var cU;
            if (null == EU || null === (cU = EU.shouldSkipFromEventProperties) || void 0 === cU ? void 0 : cU.call(EU, pU)) return;
            UU[aU] = pU
          }
        })), UU
      }
      load() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !UU) return;
        const pU = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          aU = pU ? nH._parse(this._name) : null;
        let EU = {};
        if (pU) try {
          EU = CH(vH._parse(this._name)), Qd(EU, ((UU, pU) => {
            (la(UU) || Pa(UU) || "" === UU) && delete EU[pU]
          }))
        } catch (UU) {}
        const cU = this.ZpU._parse(this._name);
        if (cU && (this.props = td({}, cU)), this._splitStorage && this._loadGroupEntries(), pU && cU) {
          var XU, dU;
          const UU = null == aU ? void 0 : aU[qU],
            pU = null !== (XU = null == aU ? void 0 : aU.$user_state) && void 0 !== XU ? XU : ep,
            HU = cU[qU],
            sU = null !== (dU = cU.$user_state) && void 0 !== dU ? dU : ep;
          if (HU !== UU || sU !== pU) {
            this._cookieIdentityChangePending = !0, this._disabled || PH._set(vh(this._name), !0);
            const aU = td({}, this.props);
            MH.forEach((UU => delete aU[UU])), "anonymous" !== sU || "identified" !== pU && "anonymous" !== EU.$user_state && (la(UU) || HU === UU) || (Th(aU, EU), delete aU[MU]), this.props = aU;
            const cU = new Set;
            MH.forEach((UU => {
              var pU;
              const aU = null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup;
              aU && cU.add(aU)
            })), cU.forEach((UU => {
              if (this._disabled) return;
              const pU = {};
              Qd(this.props, ((aU, EU) => {
                var cU;
                (null === (cU = Ys(EU)) || void 0 === cU ? void 0 : cU.storageGroup) === UU && (pU[EU] = aU)
              })), qa(pU) ? (nH._remove(this._groupEntryName(UU)), this._slotState[UU] = {}) : nH._set(this._groupEntryName(UU), pU) && (this._slotState[UU] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(pU, UU)
              })
            }))
          }
        }
        PH._get(vh(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const UU of zs) {
          const pU = nH._parse(this._groupEntryName(UU));
          if (pU && !qa(pU)) {
            const aU = this._slotWriteState(UU);
            aU.persisted = !0, this._mainCarriesGroupKey(UU) || (aU.fingerprint = this._entryFingerprint(pU, UU)), this._groupEntryIsStale(UU, pU) || td(this.props, pU)
          }
        }
      }
      _mainCarriesGroupKey(UU) {
        return Object.keys(this.props).some((pU => {
          var aU;
          return (null === (aU = Ys(pU)) || void 0 === aU ? void 0 : aU.storageGroup) === UU
        }))
      }
      _groupEntryIsStale(UU, pU) {
        const aU = hh[UU];
        if (!aU) return !1;
        const EU = pU[aU],
          cU = this.props[aU];
        return Za(EU) && Za(cU) && cU > EU
      }
      refreshKey(UU) {
        var pU;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(UU)) return;
        const aU = this._splitStorage ? null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup : void 0,
          EU = aU ? nH._parse(this._groupEntryName(aU)) : this.ZpU._parse(this._name);
        if (EU && UU in EU) this._setProp(UU, EU[UU], !1);
        else {
          if (aU) {
            const pU = this.ZpU._parse(this._name);
            if (pU && UU in pU) return void this._setProp(UU, pU[UU], !1)
          }
          this._deleteProp(UU, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const UU = this._saveDebounceMs();
        UU > 0 ? la(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), UU)) : this._writeNow()
      }
      flush() {
        la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !UU) return;
        UU || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Vh.forEach((UU => this.refreshKey(UU))));
        const pU = !UU && !this._storageMigrationInProgress;
        pU || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const aU = !!pU && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Sd.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(aU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())));
        const EU = this._writeEntry(this.ZpU, this._name, this.props, nh);
        "written" === EU && this._rememberCurrentCookieProperties(this.props), "failed" !== EU && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), aU && this._crossTabFeatureFlagHandlers.forEach((UU => UU()))
      }
      _writeNowSplit() {
        const {
          main: UU,
          groups: pU
        } = this._partitionProps(), aU = this._writeEntry(this.ZpU, this._name, UU, nh);
        "written" === aU && this._rememberCurrentCookieProperties(UU), "failed" !== aU && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Mh.forEach((UU => {
          var pU;
          (null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(UU)
        })));
        for (const cU of zs) {
          var EU;
          const UU = pU[cU];
          if (qa(UU) && !(null === (EU = this._slotState[cU]) || void 0 === EU ? void 0 : EU.persisted)) {
            Mh.forEach((UU => {
              var pU;
              (null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup) === cU && this._pendingCrossTabFeatureFlagChanges.delete(UU)
            }));
            continue
          }
          const aU = this._writeEntry(nH, this._groupEntryName(cU), UU, cU);
          "failed" !== aU && Mh.forEach((UU => {
            const pU = Ys(UU);
            (null == pU ? void 0 : pU.storageGroup) !== cU || "written" !== aU && pU.volatile || this._pendingCrossTabFeatureFlagChanges.delete(UU)
          }))
        }
      }
      _partitionProps() {
        const UU = {},
          pU = {
            flags: {},
            surveys: {}
          };
        return Qd(this.props, ((aU, EU) => {
          var cU;
          const XU = null === (cU = Ys(EU)) || void 0 === cU ? void 0 : cU.storageGroup;
          XU ? pU[XU][EU] = aU : UU[EU] = aU
        })), {
          main: UU,
          groups: pU
        }
      }
      _entryFingerprint(UU, pU) {
        if (pU === nh) return JSON.stringify(UU) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const aU = {};
        return Qd(UU, ((UU, pU) => {
          var EU;
          aU[pU] = (null === (EU = Ys(pU)) || void 0 === EU ? void 0 : EU.volatile) ? "__volatile__" : UU
        })), JSON.stringify(aU)
      }
      _writeEntry(UU, pU, aU, EU) {
        const cU = this._slotWriteState(EU);
        if (EU !== nh && !cU.kF && !la(cU.fingerprint)) return "skipped";
        let XU;
        try {
          if (XU = this._entryFingerprint(aU, EU), XU === cU.fingerprint) return cU.kF = !1, "skipped"
        } catch (UU) {
          XU = void 0
        }
        return UU._set(pU, aU, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (cU.kF = !1, EU !== nh && (cU.persisted = !0), la(XU) || (cU.fingerprint = XU), this._splitStorageEligible && (cU.storageValue = nH._get(pU)), "written") : (this._config.debug && Sd.warn(`failed to persist storage entry "${pU}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: UU = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.ZpU._remove(this._name, !1), this.ZpU._remove(this._name, !0), !UU && this._ownsSplitStorage)
          for (const pU of zs) nH._remove(this._groupEntryName(pU));
        UU ? delete this._slotState[nh] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(UU, pU, aU) {
        if (Wa(UU)) {
          this.syncCookieProperties(), la(pU) && (pU = "None"), this._expire_days = la(aU) ? this._default_expiry : aU;
          let EU = !1;
          if (Qd(UU, ((UU, aU) => {
              this.props.hasOwnProperty(aU) && this.props[aU] !== pU || (this._setProp(aU, UU), EU = !0)
            })), EU) return this.save(), !0
        }
        return !1
      }
      register(UU, pU) {
        if (Wa(UU)) {
          this.syncCookieProperties(), this._expire_days = la(pU) ? this._default_expiry : pU;
          let aU = !1;
          if (Qd(UU, ((pU, EU) => {
              UU.hasOwnProperty(EU) && (this.props[EU] !== pU || Wa(pU) || Ta(pU)) && (this._setProp(EU, pU), aU = !0)
            })), aU) return this.save(), !0
        }
        return !1
      }
      unregister(UU) {
        this.syncCookieProperties();
        const pU = "string" == typeof UU ? [UU] : UU;
        let aU = !1;
        for (const EU of pU) EU in this.props && (this._deleteProp(EU), aU = !0);
        aU && this.save()
      }
      update_campaign_params() {
        const UU = null == Ua ? void 0 : Ua.URL;
        if (UU === this._campaign_params_url) return;
        const pU = Os(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          aU = !qa(kd(pU));
        return aU && this.register(pU), this._campaign_params_url = UU, aU ? pU : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const UU = null == Ua ? void 0 : Ua.referrer;
          return UU ? ph(UU) : {}
        }())
      }
      update_referrer_info() {
        var UU;
        this.register_once({
          $referrer: Xh(),
          $referring_domain: (null == Ua ? void 0 : Ua.referrer) && (null === (UU = Qs(Ua.referrer)) || void 0 === UU ? void 0 : UU.host) || ch
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const UU = dh(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [qp]: this._storesIdentityInCookie ? {
            r: Ah(UU.r),
            u: UU.u ? Ah(UU.u) : void 0
          } : UU
        }, void 0)
      }
      get_initial_props() {
        const UU = {};
        Qd([Wp, fp], (pU => {
          const aU = this.props[pU];
          aU && Qd(aU, (function(pU, aU) {
            UU["$initial_" + Ka(aU)] = pU
          }))
        }));
        const pU = this.props[qp];
        if (pU) {
          const aU = function(UU) {
            const pU = Hh(UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              aU = {};
            return Qd(pU, (function(UU, pU) {
              aU[`$initial_${Ka(pU)}`] = UU
            })), aU
          }(pU, this._config.disable_capture_url_hashes);
          td(UU, aU)
        }
        return UU
      }
      safe_merge(UU) {
        return Qd(this.props, (function(pU, aU) {
          aU in UU || (UU[aU] = pU)
        })), UU
      }
      update_config(UU, pU, aU) {
        const EU = UU.persistence !== pU.persistence,
          cU = !((UU, pU) => {
            if (UU.length !== pU.length) return !1;
            const aU = [...UU].sort(),
              EU = [...pU].sort();
            return aU.every(((UU, pU) => UU === EU[pU]))
          })(UU.cookie_persisted_properties || [], pU.cookie_persisted_properties || []),
          XU = EU || cU,
          dU = UU.cookieWinsOnConflict !== pU.cookieWinsOnConflict,
          HU = UU.disable_persistence || !!aU,
          sU = !!this._disabled && !HU;
        HU || this._syncCookieProperties(pU, sU), this._config = UU, !HU && (EU || cU || dU) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(rc(rc({}, UU), {}, {
          cookie_persisted_properties: pU.cookie_persisted_properties
        }), sU));
        const hU = XU || dU ? this._buildStorage(UU) : this.ZpU;
        this._truncateExistingPersonInfoForCookie();
        const DU = this._resolveSplitStorage(UU),
          vU = XU || DU !== this._splitStorage,
          AU = !HU && (vU || UU.cross_subdomain_cookie !== this._cross_subdomain || UU.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(sU);
        this._storageMigrationInProgress = vU;
        try {
          if (this._default_expiry = this._expire_days = UU.cookie_expiration, this.set_disabled(HU), this.set_cross_subdomain(UU.cross_subdomain_cookie), this.set_secure(UU.secure_cookie), vU) {
            const UU = this.props;
            this.clear(), this.ZpU = hU, this._splitStorage = DU, this.props = UU, this.save()
          } else dU && (this.ZpU = hU, HU || (delete this._slotState[nh], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, AU && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const UU = this.props[qp];
        if (!this._storesIdentityInCookie || !Wa(UU) || "string" != typeof UU.r) return;
        const pU = Ah(UU.r),
          aU = "string" == typeof UU.u ? Ah(UU.u) : UU.u;
        pU === UU.r && aU === UU.u || this._setProp(qp, rc(rc({}, UU), {}, {
          r: pU,
          u: aU
        }))
      }
      set_disabled(UU) {
        this._disabled = UU, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(UU) {
        UU !== this._cross_subdomain && (this._cross_subdomain = UU, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(UU) {
        UU !== this._secure && (this._secure = UU, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(UU, pU) {
        const aU = this.props.__timers || {};
        aU[UU] = pU, this._setProp(BU, aU), this.save()
      }
      remove_event_timer(UU) {
        const pU = this.props.__timers || {},
          aU = pU[UU];
        return la(aU) || (delete pU[UU], this._setProp(BU, pU), this.save()), aU
      }
      get_property(UU) {
        return this.props[UU]
      }
      set_property(UU, pU) {
        this._setProp(UU, pU), this.save()
      }
      _setProp(UU, pU) {
        let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var EU;
        const cU = this.props[UU];
        this.props[UU] = pU, aU && ("distinct_id" !== UU && "$user_state" !== UU || cU === pU || (this._localIdentityChangePending = !0), bh(UU) && !Ch(cU, pU) && this._metaIdentifierChangePending.add(UU), this._markPendingCrossTabFeatureFlagChanges(UU, cU, pU), (null === (EU = Ys(UU)) || void 0 === EU ? void 0 : EU.volatile) || this._markGroupDirty(UU))
      }
      _deleteProp(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[UU], pU && (Kh(UU) && this._setCrossTabFeatureFlagChangesPending(UU, !0), bh(UU) && this._metaIdentifierChangePending.add(UU), this._markGroupDirty(UU))
      }
      _markGroupDirty(UU) {
        var pU;
        const aU = null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup;
        aU && (this._slotWriteState(aU).kF = !0)
      }
      _slotWriteState(UU) {
        return this._slotState[UU] || (this._slotState[UU] = {})
      }
    };
    const Wh = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      qh = "events",
      lh = "cancelEvents",
      Rh = "popover",
      Fh = "api",
      Ph = "widget",
      Ih = "survey shown",
      Zh = "survey dismissed",
      xh = "survey sent",
      zh = "$survey_id",
      Bh = "$survey_iteration",
      uh = "$survey_last_seen_date",
      Yh = "popover",
      Nh = "inline";

    function Lh(UU) {
      let pU = !0;
      return {
        dispose() {
          if (pU) {
            pU = !1;
            const aU = UU();
            aU && fa(aU.then) && aU.then(void 0, (() => {}))
          }
        }
      }
    }
    const Gh = "product tour shown",
      Sh = "$product_tour_last_seen_date",
      ih = "$product_tour_type",
      jh = jd("[RateLimiter]");
    var eh = class {
      constructor(UU) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = UU => {
          const pU = UU.text;
          if (pU && pU.length) try {
            (JSON.parse(pU).quota_limited || []).forEach((UU => {
              jh.info(`${UU||"events"} is quota limited.`), this.serverLimits[UU] = (new Date).getTime() + 6e4
            }))
          } catch (UU) {
            return void jh.warn(`could not rate limit - continuing. Error: "${null==UU?void 0:UU.message}"`, {
              text: pU
            })
          }
        }, this.instance = UU, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var UU;
        return (null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var UU;
        return Math.max((null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var pU, aU, EU;
        const {
          captureEventsBurstLimit: cU,
          captureEventsPerSecond: XU
        } = this, dU = (new Date).getTime(), HU = null !== (pU = null === (aU = this.instance.persistence) || void 0 === aU ? void 0 : aU.get_property("$capture_rate_limit")) && void 0 !== pU ? pU : {
          tokens: cU,
          last: dU
        };
        HU.tokens += (dU - HU.last) / 1e3 * XU, HU.last = dU, HU.tokens > cU && (HU.tokens = cU);
        const sU = 1 > HU.tokens;
        if (sU || UU || (HU.tokens = Math.max(0, HU.tokens - 1)), sU && !UU) {
          const UU = (Za(HU.dropped) ? HU.dropped : 0) + 1;
          HU.dropped = UU, !this.lastEventRateLimited && this._captureWarning(UU) && (HU.dropped = 0)
        }
        return this.lastEventRateLimited = sU, null === (EU = this.instance.persistence) || void 0 === EU || EU.set_property("$capture_rate_limit", HU), {
          isRateLimited: sU,
          remainingTokens: HU.tokens
        }
      }
      _isPropertyAllowed(UU) {
        const pU = this.instance.config.property_denylist;
        return !Ta(pU) || !pU.includes(UU)
      }
      _triggeringPage() {
        var UU;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == pa ? void 0 : pa.pathname)) return `${null!==(UU=pa.origin)&&void 0!==UU?UU:""}${pa.pathname}`
      }
      _captureWarning(UU) {
        var pU, aU;
        const {
          captureEventsBurstLimit: EU,
          captureEventsPerSecond: cU
        } = this, XU = this._triggeringPage(), dU = this._isPropertyAllowed("$session_id") ? null === (pU = (aU = this.instance).get_session_id) || void 0 === pU ? void 0 : pU.call(aU) : void 0, HU = [`${UU} event(s) dropped since the last warning`, XU ? `triggered on ${XU}` : void 0, dU ? `session ${dU}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${HU}. Config is set to ${cU} events per second and ${EU} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(UU) {
        const pU = this.serverLimits[UU || "events"] || !1;
        return !1 !== pU && (new Date).getTime() < pU
      }
    };
    const Qh = jd("[RemoteConfig]");
    var th = class {
      constructor(UU) {
        this._instance = UU
      }
      get remoteConfig() {
        var UU;
        return null === (UU = sa._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.config
      }
      _loadRemoteConfigJs(UU) {
        var pU, aU, EU;
        (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.loadExternalDependency) ? null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "remote-config", (() => UU(this.remoteConfig))): UU()
      }
      _loadRemoteConfigJSON(UU) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: UU
        })
      }
      load() {
        try {
          if (this.remoteConfig) return Qh.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Qh.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((UU => {
            if (!UU) return Qh.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((UU => {
              this._onRemoteConfig(UU.json, UU)
            }));
            this._onRemoteConfig(UU)
          }))
        } catch (EU) {
          Qh.error("Error loading remote config", EU), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(UU, pU) {
        !UU && pU && (0 === pU.statusCode ? pU.error || Qh.warn("Failed to fetch remote config from PostHog.") : Qh.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(UU ? {
            ok: !0,
            config: UU
          } : {
            ok: !1
          })
        } catch (UU) {
          Qh.error("Error applying remote config", UU)
        }
        if (!1 !== (null == UU ? void 0 : UU.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var aU;
          null === (aU = this._instance.featureFlags) || void 0 === aU || aU.ensureFlagsLoaded()
        } catch (UU) {
          Qh.error("Error loading feature flags", UU)
        }
      }
    };
    var Jh = Uint8Array,
      yh = Uint16Array,
      kh = Uint32Array,
      oh = new Jh([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      gh = new Jh([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      mh = new Jh([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      wh = function(UU, pU) {
        for (var aU = new yh(31), EU = 0; 31 > EU; ++EU) aU[EU] = pU += 1 << UU[EU - 1];
        var cU = new kh(aU[30]);
        for (EU = 1; 30 > EU; ++EU)
          for (var XU = aU[EU]; aU[EU + 1] > XU; ++XU) cU[XU] = XU - aU[EU] << 5 | EU;
        return [aU, cU]
      },
      Oh = wh(oh, 2),
      UD = Oh[1];
    Oh[0][28] = 258, UD[258] = 28;
    for (var pD = wh(gh, 0)[1], aD = new yh(32768), ED = 0; 32768 > ED; ++ED) {
      var cD = (43690 & ED) >>> 1 | (21845 & ED) << 1;
      aD[ED] = ((65280 & (cD = (61680 & (cD = (52428 & cD) >>> 2 | (13107 & cD) << 2)) >>> 4 | (3855 & cD) << 4)) >>> 8 | (255 & cD) << 8) >>> 1
    }
    var XD = function(UU, pU, aU) {
        for (var EU = UU.length, cU = 0, XU = new yh(pU); EU > cU; ++cU) ++XU[UU[cU] - 1];
        var dU, HU = new yh(pU);
        for (cU = 0; pU > cU; ++cU) HU[cU] = HU[cU - 1] + XU[cU - 1] << 1;
        if (aU) {
          dU = new yh(1 << pU);
          var sU = 15 - pU;
          for (cU = 0; EU > cU; ++cU)
            if (UU[cU])
              for (var hU = cU << 4 | UU[cU], DU = pU - UU[cU], vU = HU[UU[cU] - 1]++ << DU, AU = vU | (1 << DU) - 1; AU >= vU; ++vU) dU[aD[vU] >>> sU] = hU
        } else
          for (dU = new yh(EU), cU = 0; EU > cU; ++cU) dU[cU] = aD[HU[UU[cU] - 1]++] >>> 15 - UU[cU];
        return dU
      },
      dD = new Jh(288);
    for (ED = 0; 144 > ED; ++ED) dD[ED] = 8;
    for (ED = 144; 256 > ED; ++ED) dD[ED] = 9;
    for (ED = 256; 280 > ED; ++ED) dD[ED] = 7;
    for (ED = 280; 288 > ED; ++ED) dD[ED] = 8;
    var HD = new Jh(32);
    for (ED = 0; 32 > ED; ++ED) HD[ED] = 5;
    var sD = XD(dD, 9, 0),
      hD = XD(HD, 5, 0),
      DD = function(UU) {
        return (UU / 8 | 0) + (7 & UU && 1)
      },
      vD = function(UU, pU, aU) {
        (null == pU || 0 > pU) && (pU = 0), (null == aU || aU > UU.length) && (aU = UU.length);
        var EU = new(UU instanceof yh ? yh : UU instanceof kh ? kh : Jh)(aU - pU);
        return EU.set(UU.subarray(pU, aU)), EU
      },
      AD = function(UU, pU, aU) {
        var EU = pU / 8 | 0;
        UU[EU] |= aU <<= 7 & pU, UU[EU + 1] |= aU >>> 8
      },
      nD = function(UU, pU, aU) {
        var EU = pU / 8 | 0;
        UU[EU] |= aU <<= 7 & pU, UU[EU + 1] |= aU >>> 8, UU[EU + 2] |= aU >>> 16
      },
      MD = function(UU, pU) {
        for (var aU = [], EU = 0; UU.length > EU; ++EU) UU[EU] && aU.push({
          s: EU,
          f: UU[EU]
        });
        var cU = aU.length,
          XU = aU.slice();
        if (!cU) return [new Jh(0), 0];
        if (1 == cU) {
          var dU = new Jh(aU[0].s + 1);
          return dU[aU[0].s] = 1, [dU, 1]
        }
        aU.sort((function(UU, pU) {
          return UU.f - pU.f
        })), aU.push({
          s: -1,
          f: 25001
        });
        var HU = aU[0],
          sU = aU[1],
          hU = 0,
          DU = 1,
          vU = 2;
        for (aU[0] = {
            s: -1,
            f: HU.f + sU.f,
            l: HU,
            r: sU
          }; DU != cU - 1;) HU = aU[aU[vU].f > aU[hU].f ? hU++ : vU++], sU = aU[hU != DU && aU[vU].f > aU[hU].f ? hU++ : vU++], aU[DU++] = {
          s: -1,
          f: HU.f + sU.f,
          l: HU,
          r: sU
        };
        var AU = XU[0].s;
        for (EU = 1; cU > EU; ++EU) XU[EU].s > AU && (AU = XU[EU].s);
        var nU = new yh(AU + 1),
          MU = KD(aU[DU - 1], nU, 0);
        if (MU > pU) {
          EU = 0;
          var KU = 0,
            VU = MU - pU,
            bU = 1 << VU;
          for (XU.sort((function(UU, pU) {
              return nU[pU.s] - nU[UU.s] || UU.f - pU.f
            })); cU > EU; ++EU) {
            var CU = XU[EU].s;
            if (pU >= nU[CU]) break;
            KU += bU - (1 << MU - nU[CU]), nU[CU] = pU
          }
          for (KU >>>= VU; KU > 0;) {
            var rU = XU[EU].s;
            pU > nU[rU] ? KU -= 1 << pU - nU[rU]++ - 1 : ++EU
          }
          for (; EU >= 0 && KU; --EU) {
            var TU = XU[EU].s;
            nU[TU] == pU && (--nU[TU], ++KU)
          }
          MU = pU
        }
        return [new Jh(nU), MU]
      },
      KD = function(UU, pU, aU) {
        return -1 == UU.s ? Math.max(KD(UU.l, pU, aU + 1), KD(UU.r, pU, aU + 1)) : pU[UU.s] = aU
      },
      VD = function(UU) {
        for (var pU = UU.length; pU && !UU[--pU];);
        for (var aU = new yh(++pU), EU = 0, cU = UU[0], XU = 1, dU = function(UU) {
            aU[EU++] = UU
          }, HU = 1; pU >= HU; ++HU)
          if (UU[HU] == cU && HU != pU) ++XU;
          else {
            if (!cU && XU > 2) {
              for (; XU > 138; XU -= 138) dU(32754);
              XU > 2 && (dU(XU > 10 ? XU - 11 << 5 | 28690 : XU - 3 << 5 | 12305), XU = 0)
            } else if (XU > 3) {
              for (dU(cU), --XU; XU > 6; XU -= 6) dU(8304);
              XU > 2 && (dU(XU - 3 << 5 | 8208), XU = 0)
            }
            for (; XU--;) dU(cU);
            XU = 1, cU = UU[HU]
          } return [aU.subarray(0, EU), pU]
      },
      bD = function(UU, pU) {
        for (var aU = 0, EU = 0; pU.length > EU; ++EU) aU += UU[EU] * pU[EU];
        return aU
      },
      CD = function(UU, pU, aU) {
        var EU = aU.length,
          cU = DD(pU + 2);
        UU[cU] = 255 & EU, UU[cU + 1] = EU >>> 8, UU[cU + 2] = 255 ^ UU[cU], UU[cU + 3] = 255 ^ UU[cU + 1];
        for (var XU = 0; EU > XU; ++XU) UU[cU + XU + 4] = aU[XU];
        return 8 * (cU + 4 + EU)
      },
      rD = function(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU) {
        AD(pU, DU++, aU), ++cU[256];
        for (var vU = MD(cU, 15), AU = vU[0], nU = vU[1], MU = MD(XU, 15), KU = MU[0], VU = MU[1], bU = VD(AU), CU = bU[0], rU = bU[1], TU = VD(KU), fU = TU[0], WU = TU[1], qU = new yh(19), lU = 0; CU.length > lU; ++lU) qU[31 & CU[lU]]++;
        for (lU = 0; fU.length > lU; ++lU) qU[31 & fU[lU]]++;
        for (var RU = MD(qU, 7), FU = RU[0], PU = RU[1], IU = 19; IU > 4 && !FU[mh[IU - 1]]; --IU);
        var ZU, xU, zU, BU, uU = hU + 5 << 3,
          YU = bD(cU, dD) + bD(XU, HD) + dU,
          NU = bD(cU, AU) + bD(XU, KU) + dU + 14 + 3 * IU + bD(qU, FU) + (2 * qU[16] + 3 * qU[17] + 7 * qU[18]);
        if (YU >= uU && NU >= uU) return CD(pU, DU, UU.subarray(sU, sU + hU));
        if (AD(pU, DU, 1 + (YU > NU)), DU += 2, YU > NU) {
          ZU = XD(AU, nU, 0), xU = AU, zU = XD(KU, VU, 0), BU = KU;
          var LU = XD(FU, PU, 0);
          for (AD(pU, DU, rU - 257), AD(pU, DU + 5, WU - 1), AD(pU, DU + 10, IU - 4), DU += 14, lU = 0; IU > lU; ++lU) AD(pU, DU + 3 * lU, FU[mh[lU]]);
          DU += 3 * IU;
          for (var GU = [CU, fU], SU = 0; 2 > SU; ++SU) {
            var iU = GU[SU];
            for (lU = 0; iU.length > lU; ++lU) AD(pU, DU, LU[jU = 31 & iU[lU]]), DU += FU[jU], jU > 15 && (AD(pU, DU, iU[lU] >>> 5 & 127), DU += iU[lU] >>> 12)
          }
        } else ZU = sD, xU = dD, zU = hD, BU = HD;
        for (lU = 0; HU > lU; ++lU)
          if (EU[lU] > 255) {
            var jU;
            nD(pU, DU, ZU[257 + (jU = EU[lU] >>> 18 & 31)]), DU += xU[jU + 257], jU > 7 && (AD(pU, DU, EU[lU] >>> 23 & 31), DU += oh[jU]);
            var eU = 31 & EU[lU];
            nD(pU, DU, zU[eU]), DU += BU[eU], eU > 3 && (nD(pU, DU, EU[lU] >>> 5 & 8191), DU += gh[eU])
          } else nD(pU, DU, ZU[EU[lU]]), DU += xU[EU[lU]];
        return nD(pU, DU, ZU[256]), DU + xU[256]
      },
      TD = new kh([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      fD = (new Jh(0), function() {
        for (var UU = new kh(256), pU = 0; 256 > pU; ++pU) {
          for (var aU = pU, EU = 9; --EU;) aU = (1 & aU && 3988292384) ^ aU >>> 1;
          UU[pU] = aU
        }
        return UU
      }()),
      WD = function(UU, pU, aU) {
        for (; aU; ++pU) UU[pU] = aU, aU >>>= 8
      };

    function qD(UU, pU) {
      void 0 === pU && (pU = {});
      var aU = function() {
          var UU = 4294967295;
          return {
            p(pU) {
              for (var aU = UU, EU = 0; pU.length > EU; ++EU) aU = fD[255 & aU ^ pU[EU]] ^ aU >>> 8;
              UU = aU
            },
            d: () => 4294967295 ^ UU
          }
        }(),
        EU = UU.length;
      aU.p(UU);
      var cU, XU, dU, HU, sU = (HU = 10 + ((cU = pU).filename && cU.filename.length + 1 || 0), function(UU, pU, aU, EU, cU, XU) {
          var dU = UU.length,
            HU = new Jh(EU + dU + 5 * (1 + Math.floor(dU / 7e3)) + 8),
            sU = HU.subarray(EU, HU.length - 8),
            hU = 0;
          if (!pU || 8 > dU)
            for (var DU = 0; dU >= DU; DU += 65535) {
              var vU = DU + 65535;
              dU > vU ? hU = CD(sU, hU, UU.subarray(DU, vU)) : (sU[DU] = XU, hU = CD(sU, hU, UU.subarray(DU, dU)))
            } else {
              for (var AU = TD[pU - 1], nU = AU >>> 13, MU = 8191 & AU, KU = (1 << aU) - 1, VU = new yh(32768), bU = new yh(KU + 1), CU = Math.ceil(aU / 3), rU = 2 * CU, TU = function(pU) {
                  return (UU[pU] ^ UU[pU + 1] << CU ^ UU[pU + 2] << rU) & KU
                }, fU = new kh(25e3), WU = new yh(288), qU = new yh(32), lU = 0, RU = 0, FU = (DU = 0, 0), PU = 0, IU = 0; dU > DU; ++DU) {
                var ZU = TU(DU),
                  xU = 32767 & DU,
                  zU = bU[ZU];
                if (VU[xU] = zU, bU[ZU] = xU, DU >= PU) {
                  var BU = dU - DU;
                  if ((lU > 7e3 || FU > 24576) && BU > 423) {
                    hU = rD(UU, sU, 0, fU, WU, qU, RU, FU, IU, DU - IU, hU), FU = lU = RU = 0, IU = DU;
                    for (var uU = 0; 286 > uU; ++uU) WU[uU] = 0;
                    for (uU = 0; 30 > uU; ++uU) qU[uU] = 0
                  }
                  var YU = 2,
                    NU = 0,
                    LU = MU,
                    GU = xU - zU & 32767;
                  if (BU > 2 && ZU == TU(DU - GU))
                    for (var SU = Math.min(nU, BU) - 1, iU = Math.min(32767, DU), jU = Math.min(258, BU); iU >= GU && --LU && xU != zU;) {
                      if (UU[DU + YU] == UU[DU + YU - GU]) {
                        for (var eU = 0; jU > eU && UU[DU + eU] == UU[DU + eU - GU]; ++eU);
                        if (eU > YU) {
                          if (YU = eU, NU = GU, eU > SU) break;
                          var QU = Math.min(GU, eU - 2),
                            tU = 0;
                          for (uU = 0; QU > uU; ++uU) {
                            var JU = DU - GU + uU + 32768 & 32767,
                              yU = JU - VU[JU] + 32768 & 32767;
                            yU > tU && (tU = yU, zU = JU)
                          }
                        }
                      }
                      GU += (xU = zU) - (zU = VU[xU]) + 32768 & 32767
                    }
                  if (NU) {
                    fU[FU++] = 268435456 | UD[YU] << 18 | pD[NU];
                    var kU = 31 & UD[YU],
                      oU = 31 & pD[NU];
                    RU += oh[kU] + gh[oU], ++WU[257 + kU], ++qU[oU], PU = DU + YU, ++lU
                  } else fU[FU++] = UU[DU], ++WU[UU[DU]]
                }
              }
              hU = rD(UU, sU, XU, fU, WU, qU, RU, FU, IU, DU - IU, hU)
            }
          return vD(HU, 0, EU + DD(hU) + 8)
        }(XU = UU, null == (dU = pU).level ? 6 : dU.level, null == dU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(XU.length)))) : 12 + dU.mem, HU, 0, !0)),
        hU = sU.length;
      return function(UU, pU) {
        var aU = pU.filename;
        if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > pU.level ? 4 : 9 == pU.level ? 2 : 0, UU[9] = 3, 0 != pU.mtime && WD(UU, 4, Math.floor(new Date(pU.mtime || Date.now()) / 1e3)), aU) {
          UU[3] = 8;
          for (var EU = 0; aU.length >= EU; ++EU) UU[EU + 10] = aU.charCodeAt(EU)
        }
      }(sU, pU), WD(sU, hU - 8, aU.d()), WD(sU, hU - 4, EU), sU
    }
    const lD = !!Ea || !!aa,
      RD = new WeakMap,
      FD = "text/plain";
    let PD = 0,
      ID = !1;
    const ZD = (UU, pU) => {
        const [aU, EU] = UU.split("#"), [cU, XU] = aU.split("?");
        if (!XU) return UU;
        const dU = XU.split("&").filter((UU => UU.split("=")[0] !== pU)).join("&");
        return `${cU}${dU?`?${dU}`:""}${EU?`#${EU}`:""}`
      },
      xD = function(UU, pU) {
        let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var EU;
        const [cU, XU] = UU.split("?"), dU = rc({}, pU), HU = null !== (EU = null == XU ? void 0 : XU.split("&").map((UU => {
          var pU;
          const [EU, cU] = UU.split("="), XU = aU && null !== (pU = dU[EU]) && void 0 !== pU ? pU : cU;
          return delete dU[EU], `${EU}=${XU}`
        }))) && void 0 !== EU ? EU : [], sU = function(UU) {
          let pU, aU, EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const cU = [];
          return Qd(UU, (function(UU, EU) {
            la(UU) || la(EU) || "undefined" === EU || (pU = encodeURIComponent((UU => UU instanceof File)(UU) ? UU.name : UU.toString()), aU = encodeURIComponent(EU), cU[cU.length] = aU + "=" + pU)
          })), cU.join(EU)
        }(dU);
        return sU && HU.push(sU), HU.length > 0 ? `${cU}?${HU.join("&")}` : cU
      },
      zD = UU => {
        if (UU._encodedBody) return UU._encodedBody;
        const {
          data: pU,
          compression: aU
        } = UU;
        if (!pU) return;
        if (aU === Wh.GZipJS) {
          const UU = qD(function(UU) {
            var pU = UU.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(UU);
            for (var aU = new Jh(UU.length + (UU.length >>> 1)), EU = 0, cU = function(UU) {
                aU[EU++] = UU
              }, XU = 0; pU > XU; ++XU) {
              if (EU + 5 > aU.length) {
                var dU = new Jh(EU + 8 + (pU - XU << 1));
                dU.set(aU), aU = dU
              }
              var HU = UU.charCodeAt(XU);
              128 > HU ? cU(HU) : 2048 > HU ? (cU(192 | HU >>> 6), cU(128 | 63 & HU)) : HU > 55295 && 57344 > HU ? (cU(240 | (HU = 65536 + (1047552 & HU) | 1023 & UU.charCodeAt(++XU)) >>> 18), cU(128 | HU >>> 12 & 63), cU(128 | HU >>> 6 & 63), cU(128 | 63 & HU)) : (cU(224 | HU >>> 12), cU(128 | HU >>> 6 & 63), cU(128 | 63 & HU))
            }
            return vD(aU, 0, EU)
          }(es(pU)), {
            mtime: 0
          });
          return {
            contentType: FD,
            body: UU.buffer.slice(UU.byteOffset, UU.byteOffset + UU.byteLength),
            estimatedSize: UU.byteLength
          }
        }
        if (aU === Wh.Base64) {
          const UU = function(UU) {
              return UU ? btoa(encodeURIComponent(UU).replace(/%([0-9A-F]{2})/g, ((UU, pU) => String.fromCharCode(parseInt(pU, 16))))) : UU
            }(es(pU)),
            aU = (UU => "data=" + encodeURIComponent("string" == typeof UU ? UU : es(UU)))(UU);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: aU,
            estimatedSize: new Blob([aU]).size
          }
        }
        const EU = es(pU);
        return {
          contentType: "application/json",
          body: EU,
          estimatedSize: new Blob([EU]).size
        }
      },
      BD = UU => {
        const pU = () => "sendBeacon" === UU.transport ? {
          url: xD(UU.url, {
            compression: Wh.Base64
          }),
          encodedBody: zD(rc(rc({}, UU), {}, {
            compression: Wh.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: ZD(UU.url, "compression"),
          encodedBody: zD(rc(rc({}, UU), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let aU;
        try {
          aU = zD(UU)
        } catch (aU) {
          if (rX(UU.compression, ts(UU.url, "compression"))) return Sd.error("Failed to gzip request body, sending uncompressed payload", aU), pU();
          throw aU
        }
        return aU && rX(UU.compression, ts(UU.url, "compression")) && !((EU = aU.body) instanceof ArrayBuffer ? CX(new Uint8Array(EU)) : ArrayBuffer.isView(EU) && CX(new Uint8Array(EU.buffer, EU.byteOffset, EU.byteLength))) ? (ID = !0, pU()) : {
          url: UU.url,
          encodedBody: aU
        };
        var EU
      },
      uD = UU => {
        try {
          return BD(UU)
        } catch (XU) {
          var pU;
          return Sd.error(XU), void(null === (pU = UU.callback) || void 0 === pU || pU.call(UU, {
            statusCode: 0,
            error: XU
          }))
        }
      },
      YD = function() {
        var UU = ta((function*(UU) {
          const pU = yield function(UU) {
            return RX.apply(this, arguments)
          }(es(UU.data), XU.DEBUG, {
            rethrow: !0
          });
          if (!pU) return UU;
          const aU = yield pU.arrayBuffer();
          return rc(rc({}, UU), {}, {
            _encodedBody: {
              contentType: FD,
              body: aU,
              estimatedSize: aU.byteLength
            }
          })
        }));
        return function(pU) {
          return UU.apply(this, arguments)
        }
      }(),
      ND = /Failed to fetch|NetworkError|Load failed/i,
      LD = UU => "TypeError" === (null == UU ? void 0 : UU.name) && ND.test((null == UU ? void 0 : UU.message) || ""),
      GD = UU => {
        try {
          const pU = function(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof UU || !UU) return;
            const aU = UU.trim(),
              EU = /^\d+\s*,/.test(aU) ? aU.slice(0, aU.indexOf(",")).trim() : aU;
            if (/^\d+$/.test(EU)) {
              const UU = 1e3 * Math.min(Number(EU), 300);
              return UU > 0 ? UU : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(EU)) return;
            const cU = /^\w{3} \w{3} /.test(EU) ? EU + " GMT" : EU,
              XU = Date.parse(cU) - pU;
            return Number.isFinite(XU) && XU > 0 ? Math.min(XU, dc) : void 0
          }(UU());
          return la(pU) ? void 0 : Math.min(pU, 3e4)
        } catch (UU) {
          return
        }
      },
      SD = UU => {
        const pU = uD(UU);
        if (!pU) return;
        const aU = new Ea;
        RD.set(aU, !0);
        const {
          url: EU,
          encodedBody: cU
        } = pU;
        aU.open(UU.method || "GET", EU, !0);
        const {
          contentType: XU,
          body: dU
        } = null != cU ? cU : {};
        Qd(UU.headers, (function(UU, pU) {
          aU.setRequestHeader(pU, UU)
        })), XU && aU.setRequestHeader("Content-Type", XU), UU.timeout && (aU.timeout = UU.timeout), aU.onreadystatechange = () => {
          if (4 === aU.readyState) {
            var pU;
            const EU = {
              statusCode: aU.status,
              text: aU.responseText
            };
            if (200 === aU.status) try {
              EU.json = JSON.parse(aU.responseText)
            } catch (UU) {}
            null === (pU = UU.callback) || void 0 === pU || pU.call(UU, EU, GD((() => aU.getResponseHeader("Retry-After"))))
          }
        }, aU.send(dU)
      },
      iD = UU => {
        const pU = uD(UU);
        if (!pU) return;
        const {
          url: aU,
          encodedBody: EU
        } = pU, {
          contentType: cU,
          body: XU,
          estimatedSize: dU
        } = null != EU ? EU : {}, HU = new Headers;
        Qd(UU.headers, (function(UU, pU) {
          HU.append(pU, UU)
        })), cU && HU.append("Content-Type", cU);
        let sU = null,
          hU = !1;
        if (ca) {
          const pU = new ca;
          sU = {
            signal: pU.signal,
            timeout: setTimeout((() => {
              hU = !0;
              try {
                pU.abort(Dc("AbortError", "PostHog request timed out" + ((aU = UU.timeout) ? ` after ${aU}ms` : "")))
              } catch (UU) {
                vU(UU)
              }
              var aU
            }), UU.timeout)
          }
        }
        let DU = !1;
        const vU = pU => {
          var aU;
          DU || (DU = !0, hU && "AbortError" === (null == pU ? void 0 : pU.name) || LD(pU) ? Sd.warn(pU) : Sd.error(pU), null === (aU = UU.callback) || void 0 === aU || aU.call(UU, {
            statusCode: 0,
            error: pU
          }))
        };
        let AU = 0;
        const nU = () => {
          PD -= AU, AU = 0, sU && clearTimeout(sU.timeout)
        };
        try {
          const pU = rc({
              method: (null == UU ? void 0 : UU.method) || "GET",
              headers: HU,
              referrerPolicy: "strict-origin",
              body: XU,
              signal: null == sU ? void 0 : sU.signal
            }, UU.fetchOptions),
            EU = null != dU ? dU : la(XU) ? 0 : void 0;
          pU.keepalive = "POST" === pU.method && !UU._keepaliveDisabled && !1 !== pU.keepalive && pU.body === XU && !la(EU) && EU >= 0 && 52428.8 > PD + EU, pU.keepalive && (AU = EU, PD += AU), aa(aU, pU).then((pU => pU.text().then((aU => {
            var EU;
            if (DU) return;
            const cU = {
              statusCode: pU.status,
              text: aU
            };
            if (200 === pU.status) try {
              cU.json = JSON.parse(aU)
            } catch (UU) {
              Sd.error(UU)
            }
            DU = !0, nU(), null === (EU = UU.callback) || void 0 === EU || EU.call(UU, cU, GD((() => pU.headers.get("Retry-After"))))
          })))).catch((UU => {
            nU(), vU(UU)
          })).finally(nU)
        } catch (UU) {
          nU(), vU(UU)
        }
      },
      jD = UU => {
        try {
          var pU;
          const {
            url: aU,
            encodedBody: EU
          } = BD(UU), {
            contentType: cU,
            body: XU,
            estimatedSize: dU
          } = null != EU ? EU : {};
          if (!XU) return;
          const HU = XU instanceof Blob ? XU : new Blob([XU], {
            type: cU
          });
          if (Op.sendBeacon(aU, HU)) return;
          const sU = Ta(UU.data) ? UU.data : null === (pU = UU.data) || void 0 === pU ? void 0 : pU.batch;
          if (Ta(sU) && sU.length > 1 && (null != dU ? dU : 0) > 16384) {
            const pU = Math.ceil(sU.length / 2),
              aU = pU => Ta(UU.data) ? pU : rc(rc({}, UU.data), {}, {
                batch: pU
              });
            return jD(rc(rc({}, UU), {}, {
              data: aU(sU.slice(0, pU))
            })), void jD(rc(rc({}, UU), {}, {
              data: aU(sU.slice(pU))
            }))
          }
          Sd.warn(`Beacon of ~${null!=dU?dU:0} bytes was rejected by the browser, falling back to ${aa?"fetch":"XHR"}`), aa ? iD(rc(rc({}, UU), {}, {
            _keepaliveDisabled: !0
          })) : SD(UU)
        } catch (UU) {
          Sd.warn("Beacon send failed", UU)
        }
      },
      eD = (UU, pU, aU, EU) => {
        const cU = "query" === EU ? "POST" === pU ? "sent_at" : "_" : void 0;
        return xD(aU === Wh.GZipJS ? ZD(UU, "compression") : UU, rc(rc({}, cU ? {
          [cU]: Date.now().toString()
        } : {}), aU === Wh.GZipJS ? {} : {
          compression: aU
        }))
      },
      QD = (() => {
        const UU = [];
        return aa && UU.push({
          transport: "fetch",
          method: iD
        }), Ea && UU.push({
          transport: "XHR",
          method: SD
        }), (null == Op ? void 0 : Op.sendBeacon) && UU.push({
          transport: "sendBeacon",
          method: jD
        }), UU
      })();
    let tD = !lD && -1 === (null == da ? void 0 : da.indexOf("MSIE")) && -1 === (null == da ? void 0 : da.indexOf("Mozilla"));

    function JD(UU, pU, aU) {
      var EU, cU, XU;
      aU && (pU = rc(rc({}, pU), {}, {
        callback: UU => aU(UU)
      })), UU.__loaded ? tD ? UU.__request_queue.push(pU) : UU.rateLimiter.isServerRateLimited(pU.batchKey) ? pU.fireCallbackOnDrop && (null === (cU = pU.callback) || void 0 === cU || cU.call(pU, {
        statusCode: 429
      })) : (pU.transport = pU.transport || UU.config.api_transport, pU.headers = rc(rc({}, UU.config.request_headers), pU.headers), pU.compression = "best-available" === pU.compression ? null !== (EU = UU.compression) && void 0 !== EU ? EU : pU.compressionFallback : pU.compression, (la(UU.config.disable_beacon) ? UU.config.__preview_disable_beacon : UU.config.disable_beacon) && (pU.disableTransport = ["sendBeacon"]), pU.fetchOptions = pU.fetchOptions || UU.config.fetch_options, ((UU, pU) => {
        var aU, EU, cU;
        const XU = rc(rc({}, UU), {}, {
          callback: null != pU ? pU : pU => {
            var aU;
            return null === (aU = UU.callback) || void 0 === aU ? void 0 : aU.call(UU, pU)
          }
        });
        XU.timeout = XU.timeout || 6e4;
        const dU = null !== (aU = XU.transport) && void 0 !== aU ? aU : "fetch";
        "sendBeacon" === dU && la(XU.compression) && XU.data && (XU.compression = Wh.Base64), "POST" === XU.method && XU.data && ("capture-body" === XU.timestampMode ? XU.data = (UU => {
          var pU, aU;
          const EU = (Ta(UU) ? UU : [UU]).map((UU => rc(rc({}, UU), UU.timestamp instanceof Date && !isNaN(UU.timestamp.getTime()) ? {
              timestamp: UU.timestamp.toISOString()
            } : {}))),
            cU = EU[0];
          return {
            api_key: null !== (pU = null == cU || null === (aU = cU.properties) || void 0 === aU ? void 0 : aU.token) && void 0 !== pU ? pU : null == cU ? void 0 : cU.token,
            batch: EU,
            sent_at: (new Date).toISOString()
          }
        })(XU.data) : "body" === XU.timestampMode && (XU.data = function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Ta(UU) ? UU.map((UU => rc(rc({}, UU), {}, {
            sent_at: pU
          }))) : rc(rc({}, UU), {}, {
            sent_at: pU
          })
        }(XU.data))), XU.url = eD(XU.url, XU.method, XU.compression, XU.timestampMode);
        const HU = QD.filter((UU => !XU.disableTransport || !UU.transport || !XU.disableTransport.includes(UU.transport))),
          sU = null !== (EU = null === (cU = function(UU, pU) {
            for (let aU = 0; UU.length > aU; aU++)
              if (pU(UU[aU])) return UU[aU]
          }(HU, (UU => UU.transport === dU))) || void 0 === cU ? void 0 : cU.method) && void 0 !== EU ? EU : HU[0].method;
        if (!sU) throw new Error("No available transport method");
        const hU = UU => {
          try {
            sU(UU)
          } catch (UU) {
            var pU;
            LD(UU) ? Sd.warn(UU) : Sd.error(UU), null === (pU = XU.callback) || void 0 === pU || pU.call(XU, {
              statusCode: 0,
              error: UU
            })
          }
        };
        "sendBeacon" !== dU && !XU.preferSyncCompression && XU.data && XU.compression === Wh.GZipJS && Xa && "undefined" != typeof Promise && !ID ? YD(XU).then((UU => {
          hU(UU)
        })).catch((pU => {
          if (TX(pU)) return ID = !0, void hU(rc(rc({}, XU), {}, {
            compression: void 0,
            url: eD(UU.url, UU.method, void 0, UU.timestampMode)
          }));
          (UU => {
            if (!UU || "object" != typeof UU) return !1;
            const pU = "name" in UU ? String(UU.name) : "";
            return TX(UU) || pU === bX
          })(pU) && (ID = !0), hU(XU)
        })) : hU(XU)
      })(pU, ((EU, cU) => {
        var XU, dU, HU;
        UU.rateLimiter.checkForLimiting(EU), 400 > EU.statusCode || null === (XU = (dU = UU.config).on_request_error) || void 0 === XU || XU.call(dU, EU), aU ? aU(EU, cU) : null === (HU = pU.callback) || void 0 === HU || HU.call(pU, EU)
      }))) : pU.fireCallbackOnDrop && (null === (XU = pU.callback) || void 0 === XU || XU.call(pU, {
        statusCode: 0
      }))
    }
    var yD = class {
      constructor(UU, pU) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = oa((null == pU ? void 0 : pU.flush_interval_ms) || 3e3, 250, 5e3, Sd.createLogger("flush interval"), 3e3), this._sendRequest = UU
      }
      enqueue(UU) {
        this._queue.push(UU), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const UU = this._queue.length > 0 ? this._formatQueue() : {},
          pU = Object.values(UU);
        [...pU.filter((UU => 0 === UU.url.indexOf("/e"))), ...pU.filter((UU => 0 !== UU.url.indexOf("/e")))].map((UU => {
          this._sendRequestSafely(rc(rc({}, UU), {}, {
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
          const UU = this._formatQueue();
          for (const pU in UU) this._sendRequestSafely(UU[pU])
        }
      }
      _sendRequestSafely(UU, pU) {
        try {
          this._sendRequest(UU, pU)
        } catch (UU) {
          Sd.error(UU)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const UU = {},
          pU = {};
        Qd(this._queue, (aU => {
          var EU;
          const cU = aU,
            XU = ((cU ? cU.batchKey : null) || cU.url) + (cU.batchGroup ? `:${cU.batchGroup}` : "");
          la(UU[XU]) && (UU[XU] = rc(rc({}, cU), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), pU[XU] = []), null === (EU = UU[XU].data) || void 0 === EU || EU.push(cU.data), cU.callback && pU[XU].push(cU.callback)
        }));
        for (const aU in pU) {
          const EU = pU[aU];
          EU.length && (UU[aU].callback = UU => {
            for (const pU of EU) pU(UU)
          })
        }
        return this._queue = [], UU
      }
    };
    const kD = ["retriesPerformedSoFar"];
    var oD = class {
        constructor(UU) {
          this._instance = UU, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!la(mp) && "onLine" in mp.navigator) {
            if (this._areWeOnline = mp.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, wd(mp, "online", this._onlineListener), wd(mp, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(UU, pU) {
          let {
            retriesPerformedSoFar: aU
          } = UU, EU = FX(UU, kD);
          xa(aU) && (EU.url = xD(EU.url, {
            retry_count: aU
          })), JD(this._instance, pU ? rc(rc({}, EU), {}, {
            transport: pU
          }) : EU, ((UU, pU) => {
            var cU;
            if (200 !== UU.statusCode && (400 > UU.statusCode || UU.statusCode >= 500)) {
              if ((0 === UU.statusCode ? 3 : 10) > (null != aU ? aU : 0)) return void this._enqueue(rc({
                retriesPerformedSoFar: aU
              }, EU), pU);
              0 === UU.statusCode && Sd.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=aU?aU:0} retries.`)
            }
            null === (cU = EU.callback) || void 0 === cU || cU.call(EU, UU)
          }))
        }
        _enqueue(UU, pU) {
          const aU = UU.retriesPerformedSoFar || 0;
          UU.retriesPerformedSoFar = aU + 1;
          const EU = Math.max(function(UU) {
              const pU = 3e3 * Math.pow(2, UU),
                aU = pU / 2,
                EU = Math.min(18e5, pU),
                cU = (Math.random() - .5) * (EU - aU);
              return Math.ceil(EU + cU)
            }(aU), null != pU ? pU : 0),
            cU = Date.now() + EU;
          this._queue.push({
            retryAt: cU,
            requestOptions: UU
          });
          let XU = `Enqueued failed request for retry in ${EU}`;
          navigator.onLine || (XU += " (Browser is offline)"), Sd.warn(XU), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const UU = Date.now(),
            pU = [],
            aU = this._queue.filter((aU => UU > aU.retryAt || (pU.push(aU), !1)));
          if (this._queue = pU, aU.length > 0)
            for (const {
                requestOptions: EU
              }
              of aU) this.retriableRequest(EU)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, la(mp) || (this._onlineListener && (mp.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (mp.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: UU
            }
            of this._queue) try {
            this._instance._send_request(rc(rc({}, UU), {}, {
              callback: Ta(UU.data) ? void 0 : UU.callback,
              transport: "sendBeacon"
            }))
          } catch (EU) {
            Sd.error(EU)
          }
          this._queue = []
        }
      },
      gD = class {
        constructor(UU) {
          this._instance = UU, this._updateScrollData = () => {
            var UU, pU, aU, EU;
            this._context || (this._context = {});
            const cU = this.scrollElement(),
              XU = this.scrollY(),
              dU = cU ? Math.max(0, cU.scrollHeight - cU.clientHeight) : 0,
              HU = XU + ((null == cU ? void 0 : cU.clientHeight) || 0),
              sU = (null == cU ? void 0 : cU.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(XU), this._context.maxScrollY = Math.max(XU, null !== (UU = this._context.maxScrollY) && void 0 !== UU ? UU : 0), this._context.maxScrollHeight = Math.max(dU, null !== (pU = this._context.maxScrollHeight) && void 0 !== pU ? pU : 0), this._context.lastContentY = HU, this._context.maxContentY = Math.max(HU, null !== (aU = this._context.maxContentY) && void 0 !== aU ? aU : 0), this._context.maxContentHeight = Math.max(sU, null !== (EU = this._context.maxContentHeight) && void 0 !== EU ? EU : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const UU = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), UU
        }
        startMeasuringScrollPosition() {
          wd(mp, "scroll", this._updateScrollData, {
            capture: !0
          }), wd(mp, "scrollend", this._updateScrollData, {
            capture: !0
          }), wd(mp, "resize", this._updateScrollData)
        }
        scrollElement() {
          var UU;
          if (!this._scrollRoot) return null == mp || null === (UU = mp.document) || void 0 === UU ? void 0 : UU.documentElement;
          {
            const UU = Ta(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const aU of UU) {
              var pU;
              const UU = null == mp || null === (pU = mp.document) || void 0 === pU ? void 0 : pU.querySelector(aU);
              if (UU) return UU
            }
          }
        }
        _scrollPosition(UU) {
          var pU, aU;
          const EU = "y" === UU ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const UU = this.scrollElement();
            return UU && UU[EU] || 0
          }
          return mp ? "y" === UU ? mp.scrollY || mp.pageYOffset || (null === (pU = mp.document) || void 0 === pU || null === (pU = pU.documentElement) || void 0 === pU ? void 0 : pU.scrollTop) || 0 : mp.scrollX || mp.pageXOffset || (null === (aU = mp.document) || void 0 === aU || null === (aU = aU.documentElement) || void 0 === aU ? void 0 : aU.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const mD = UU => dh(null == UU ? void 0 : UU.config.mask_personal_data_properties, null == UU ? void 0 : UU.config.custom_personal_data_properties, null == UU ? void 0 : UU.config.disable_capture_url_hashes);
    var wD = class {
        constructor(UU, pU, aU, EU) {
          this._onSessionIdCallback = UU => {
            const pU = this._getStored();
            if (pU && pU.sessionId === UU) return;
            const aU = {
              sessionId: UU,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [rp]: aU
            })
          }, this._instance = UU, this._sessionIdManager = pU, this._persistence = aU, this._sessionSourceParamGenerator = EU || mD, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[rp]
        }
        getSetOnceProps() {
          var UU;
          const pU = null === (UU = this._getStored()) || void 0 === UU ? void 0 : UU.props;
          return pU ? "r" in pU ? Hh(pU, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: pU.referringDomain,
            $pathname: pU.initialPathName,
            utm_source: pU.utm_source,
            utm_campaign: pU.utm_campaign,
            utm_medium: pU.utm_medium,
            utm_content: pU.utm_content,
            utm_term: pU.utm_term
          } : {}
        }
        getSessionProps() {
          const UU = {};
          return Qd(kd(this.getSetOnceProps()), ((pU, aU) => {
            "$current_url" === aU && (aU = "url"), UU[`$session_entry_${Ka(aU)}`] = pU
          })), UU
        }
      },
      OD = class {
        on(UU, pU) {
          return this._events[UU] || (this._events[UU] = []), this._events[UU].push(pU), () => {
            this._events[UU] = this._events[UU].filter((UU => UU !== pU))
          }
        }
        emit(UU, pU) {
          for (const aU of this._events[UU] || []) aU(pU);
          for (const aU of this._events["*"] || []) aU(UU, pU)
        }
        constructor() {
          this._events = {}
        }
      };
    const Uv = jd("[SessionId]"),
      pv = 864e5;
    var av = class {
      on(UU, pU) {
        return this._eventEmitter.on(UU, pU)
      }
      constructor(UU, pU, aU) {
        var EU;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new OD, this._sessionHasBeenIdleTooLong = (UU, pU) => !(!xa(UU) || !xa(pU)) && Math.abs(UU - pU) > this.sessionTimeoutMs, !UU.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === UU.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = UU.config, this._persistence = UU.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = pU || dH, this._windowIdGenerator = aU || dH;
        const cU = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * oa(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Uv.createLogger("session_idle_timeout_seconds"), 1800), UU.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + cU + "_window_id", this._primary_window_exists_storage_key = "ph_" + cU + "_primary_window_exists", this._canUseSessionStorage()) {
          const UU = PH._parse(this._window_id_storage_key),
            pU = PH._parse(this._primary_window_exists_storage_key);
          UU && !pU ? this._windowId = UU : PH._remove(this._window_id_storage_key), PH._set(this._primary_window_exists_storage_key, !0)
        }(null === (EU = this._config.bootstrap) || void 0 === EU ? void 0 : EU.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(UU) {
        return la(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(UU), this._sessionId && UU(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((pU => pU !== UU))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && PH._is_supported()
      }
      _setWindowId(UU) {
        UU !== this._windowId && (this._windowId = UU, this._canUseSessionStorage() && PH._set(this._window_id_storage_key, UU))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? PH._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(UU) {
        const pU = this._lastPersistedActivityTimestamp;
        return !Pa(pU) && !Pa(UU) && 5e3 > Math.abs(UU - pU)
      }
      _setSessionId(UU, pU, aU) {
        const EU = pU !== this._sessionActivityTimestamp,
          cU = !(UU !== this._sessionId || aU !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = aU, this._sessionActivityTimestamp = pU, this._sessionId = UU, cU && !EU || cU && this._isActivityChangeBelowGranularity(pU) || (this._lastPersistedActivityTimestamp = pU, this._persistence.register({
          [wU]: [pU, UU, aU]
        }))
      }
      _useCrossTabRefreshHardening() {
        var UU;
        const pU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
        return xa(pU) && pU > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(wU) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var UU;
        if (Pa(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, pU, aU] = this._getSessionId();
        pU === this._sessionId && aU === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [wU]: [this._sessionActivityTimestamp, null !== (UU = this._sessionId) && void 0 !== UU ? UU : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [UU] = this._getSessionId(), pU = xa(UU) ? UU : 0, aU = xa(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(pU, aU)
      }
      _isSessionIdleAfterCrossTabRefresh(UU) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(UU, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const UU = this._persistence.props[wU];
        return Ta(UU) && 2 === UU.length && UU.push(UU[0]), UU || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const aU = (UU => {
              const pU = UU.replace(/-/g, "");
              if (32 !== pU.length) throw new Error("Not a valid UUID");
              if ("7" !== pU[12]) throw new Error("Not a UUIDv7");
              return parseInt(pU.substring(0, 12), 16)
            })(UU);
            return aU > pU + 6e4 ? void Uv.error("Bootstrap sessionID cannot be in the future") : aU
          } catch (UU) {
            return void Uv.error("Invalid sessionID in bootstrap", UU)
          }
        }(UU);
        return !la(aU) && (pU ? this._pendingBootstrapSession = {
          sessionId: UU,
          sessionStartTimestamp: aU
        } : this._setSessionId(UU, (new Date).getTime(), aU), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && mp && (mp.removeEventListener(Jp, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && PH._remove(this._primary_window_exists_storage_key)
        }, wd(mp, Jp, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const EU = pU || (new Date).getTime(),
          cU = this._sessionId;
        if (aU) this._lastCookieSyncTimestamp = EU;
        else if (Pa(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > EU || EU - this._lastCookieSyncTimestamp >= 1e3) {
          var XU, dU;
          null === (XU = (dU = this._persistence).syncCookieProperties) || void 0 === XU || XU.call(dU), this._lastCookieSyncTimestamp = EU
        }
        let [, HU, sU] = this._getSessionId();
        const hU = !la(cU) && HU !== cU,
          DU = this._freshestActivityTimestamp();
        let vU = this._getWindowId();
        const AU = this._pendingBootstrapSession,
          nU = !!AU && (AU.sessionStartTimestamp > EU + 6e4 || EU - AU.sessionStartTimestamp > pv),
          MU = AU ? nU : xa(sU) && Math.abs(EU - sU) > pv;
        let KU = !1,
          VU = hU,
          bU = !HU || !!AU;
        const CU = HU;
        let rU = !bU && !UU && this._sessionHasBeenIdleTooLong(EU, DU);
        if (rU && (rU = this._isSessionIdleAfterCrossTabRefresh(EU), rU || Uv.info("cross-tab refresh kept the session alive", {
            sessionId: HU
          }), [, HU, sU] = this._getSessionId(), rU || (bU = !HU || !!AU)), bU || rU || MU) {
          VU = !1;
          const UU = AU && !nU;
          HU = UU ? AU.sessionId : this._sessionIdGenerator(), vU = this._windowIdGenerator(), Uv.info("new session ID assigned", {
            sessionId: HU,
            windowId: vU,
            bootstrapped: !!UU,
            changeReason: {
              noSessionId: bU,
              activityTimeout: rU,
              sessionPastMaximumLength: MU
            }
          }), sU = UU ? AU.sessionStartTimestamp : EU, this._pendingBootstrapSession = void 0, KU = !0
        } else vU || (vU = this._windowIdGenerator(), KU = !0), VU = VU || HU !== CU, VU && (Uv.info("adopted cross-tab session id", {
          sessionId: HU,
          windowId: vU
        }), KU = !0);
        const TU = xa(DU) && UU && !MU ? DU : EU,
          fU = xa(sU) ? sU : (new Date).getTime();
        this._setWindowId(vU), this._setSessionId(HU, TU, fU), UU || this._resetIdleTimer();
        const WU = {
          noSessionId: bU,
          activityTimeout: rU,
          sessionPastMaximumLength: MU,
          crossTabAdoption: VU
        };
        return KU && this._sessionIdChangedHandlers.forEach((UU => UU(HU, vU, WU))), {
          sessionId: HU,
          windowId: vU,
          sessionStartTimestamp: fU,
          changeReason: KU ? WU : void 0,
          lastActivityTimestamp: DU
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const UU = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: UU
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Ev = function(UU, pU) {
      if (!UU) return !1;
      const aU = UU.userAgent;
      if (aU && ka(aU, pU)) return !0;
      try {
        const aU = null == UU ? void 0 : UU.userAgentData;
        if ((null == aU ? void 0 : aU.brands) && aU.brands.some((UU => ka(null == UU ? void 0 : UU.brand, pU)))) return !0
      } catch (UU) {}
      return !!UU.webdriver
    };

    function cv() {
      return (cv = ta((function*() {
        const UU = null == Op ? void 0 : Op.userAgentData;
        if (null == UU ? void 0 : UU.getHighEntropyValues) try {
          const pU = yield UU.getHighEntropyValues(["model"]), aU = null == pU ? void 0 : pU.model;
          return Ra(aU) && aU.length > 0 ? aU : void 0
        } catch (UU) {
          return void Sd.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", UU)
        }
      }))).apply(this, arguments)
    }

    function Xv(UU, pU) {
      let aU = `$survey_${pU}/${UU.id}`;
      return UU.current_iteration && UU.current_iteration > 0 && (aU = `$survey_${pU}/${UU.id}/${UU.current_iteration}`), aU
    }

    function dv(UU) {
      var pU;
      return !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.events) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length)
    }
    const Hv = (UU, pU) => {
        if (!(UU => {
            try {
              new RegExp(UU)
            } catch (UU) {
              return !1
            }
            return !0
          })(pU)) return !1;
        try {
          return new RegExp(pU).test(UU)
        } catch (UU) {
          return !1
        }
      },
      sv = UU => UU.toLowerCase(),
      hv = {
        exact: (UU, pU) => pU.some((pU => UU.some((UU => pU === UU)))),
        is_not: (UU, pU) => pU.every((pU => UU.every((UU => pU !== UU)))),
        regex: (UU, pU) => pU.some((pU => UU.some((UU => Hv(pU, UU))))),
        not_regex: (UU, pU) => pU.every((pU => UU.every((UU => !Hv(pU, UU))))),
        icontains: (UU, pU) => pU.map(sv).some((pU => UU.map(sv).some((UU => pU.includes(UU))))),
        not_icontains: (UU, pU) => pU.map(sv).every((pU => UU.map(sv).every((UU => !pU.includes(UU))))),
        gt: (UU, pU) => pU.some((pU => {
          const aU = parseFloat(pU);
          return !isNaN(aU) && UU.some((UU => aU > parseFloat(UU)))
        })),
        lt: (UU, pU) => pU.some((pU => {
          const aU = parseFloat(pU);
          return !isNaN(aU) && UU.some((UU => aU < parseFloat(UU)))
        }))
      };

    function Dv(UU, pU) {
      return !UU || Object.entries(UU).every((UU => {
        let [aU, EU] = UU;
        const cU = null == pU ? void 0 : pU[aU];
        if (null == cU) return !1;
        const XU = hv[EU.operator];
        return !!XU && XU(EU.values.map(String), [String(cU)])
      }))
    }

    function vv(UU, pU, aU) {
      return es({
        distinct_id: UU,
        userPropertiesToSet: pU,
        userPropertiesToSetOnce: aU
      })
    }
    const Av = "custom",
      nv = "i.posthog.com",
      Mv = /^\/static\//,
      Kv = ["/s/", "/e/", "/i/"];
    var Vv = class {
      constructor(UU) {
        this._regionCache = {}, this.instance = UU
      }
      get apiHost() {
        const UU = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === UU ? "https://us.i.posthog.com" : UU
      }
      get flagsApiHost() {
        const UU = this.instance.config.flags_api_host;
        return UU ? UU.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var UU;
        let pU = null === (UU = this.instance.config.ui_host) || void 0 === UU ? void 0 : UU.replace(/\/$/, "");
        return pU || (pU = this.apiHost.replace(`.${nv}`, ".posthog.com")), "https://app.posthog.com" === pU ? "https://us.posthog.com" : pU
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Av), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(UU) {
        if (!Mv.test(UU)) return;
        const pU = this.instance.config.asset_host;
        return "string" == typeof pU && pU.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(UU) {
        const pU = Qs(UU);
        return pU ? pU.protocol + "//" + pU.host + pU.pathname : void 0
      }
      _prepareEndpoint(UU, pU, aU) {
        if ("ui" === UU) return aU;
        let EU = aU;
        const cU = this.instance.config.rewriteRequestPath;
        if (cU) {
          var XU;
          const UU = (null === (XU = Qs(aU)) || void 0 === XU ? void 0 : XU.href) || aU;
          EU = cU(new URL(UU)).toString()
        }
        if (cU && "api" === UU && Kv.some((UU => 0 === pU.indexOf(UU)))) {
          const UU = this._urlKey(EU);
          if (UU) {
            const pU = this.apiHost;
            let aU = this._ingestionEndpoints;
            (null == aU ? void 0 : aU.apiHost) === pU && aU.rewriteRequestPath === cU || (aU = {
              apiHost: pU,
              rewriteRequestPath: cU,
              urls: new Set
            }, this._ingestionEndpoints = aU), aU.urls.add(UU)
          }
        }
        return EU
      }
      isIngestionEndpoint(UU) {
        const pU = this._ingestionEndpoints,
          aU = this._urlKey(UU);
        return (null == pU ? void 0 : pU.apiHost) === this.apiHost && pU.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!aU && pU.urls.has(aU)
      }
      endpointFor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (pU && (pU = "/" === pU[0] ? pU : `/${pU}`), "ui" === UU) return this._prepareEndpoint(UU, pU, this.uiHost + pU);
        if ("flags" === UU) return this._prepareEndpoint(UU, pU, this.flagsApiHost + pU);
        if ("assets" === UU) {
          const aU = this._staticAssetHostOverride(pU);
          if (aU) return this._prepareEndpoint(UU, pU, `${aU}${pU}`)
        }
        if (this.region === Av) return this._prepareEndpoint(UU, pU, this.apiHost + pU);
        const aU = nv + pU;
        switch (UU) {
          case "assets":
            return this._prepareEndpoint(UU, pU, `https://${this.region}-assets.${aU}`);
          case "api":
            return this._prepareEndpoint(UU, pU, `https://${this.region}.${aU}`)
        }
      }
    };
    const bv = jd("[Surveys]"),
      Cv = UU => {
        try {
          const pU = (UU => ((UU, pU) => `seenSurvey_${function(UU){return UU.current_iteration&&UU.current_iteration>0?`${UU.id}_${UU.current_iteration}`:UU.id}(pU)}`)(0, UU))(UU);
          if (localStorage.getItem(pU)) return;
          localStorage.setItem(pU, "true")
        } catch (UU) {
          bv.error("Failed to persist survey seen state", UU)
        }
      },
      rv = [Rh, Ph, Fh],
      Tv = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Yh
      },
      fv = jd("[PostHog ExternalIntegrations]"),
      Wv = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var qv = class {
      constructor(UU) {
        this._instance = UU
      }
      _loadScript(UU, pU) {
        var aU, EU;
        null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, UU, (UU => {
          if (UU) return fv.error("failed to load script", UU);
          pU()
        }))
      }
      startIfEnabledOrStop() {
        var UU;
        for (const [cU, XU] of Object.entries(null !== (UU = this._instance.config.integrations) && void 0 !== UU ? UU : {})) {
          var pU, aU, EU;
          XU && !(null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.integrations) || void 0 === pU ? void 0 : pU[cU]) && this._loadScript(Wv[cU], (() => {
            var UU;
            null === (UU = sa.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.integrations) || void 0 === UU || null === (UU = UU[cU]) || void 0 === UU || UU.start(this._instance)
          })), !XU && (null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (aU = aU.integrations) || void 0 === aU ? void 0 : aU[cU]) && (null === (EU = sa.__PosthogExtensions__) || void 0 === EU || null === (EU = EU.integrations) || void 0 === EU || null === (EU = EU[cU]) || void 0 === EU || EU.stop())
        }
      }
    };
    const lv = "autocapture",
      Rv = "featureFlags",
      Fv = "logs",
      Pv = "surveys";
    var Iv = class {
        constructor(UU) {
          this._instance = UU
        }
        initialize() {}
        get(UU) {
          const pU = this._instance.persistence;
          if ("string" == typeof UU) return null == pU ? void 0 : pU.get_property(UU);
          const aU = {};
          for (const EU of UU) {
            const UU = null == pU ? void 0 : pU.get_property(EU);
            la(UU) || (aU[EU] = UU)
          }
          return aU
        }
        set(UU, pU) {
          var aU;
          null === (aU = this._instance.persistence) || void 0 === aU || aU.register("string" == typeof UU ? {
            [UU]: pU
          } : UU)
        }
        remove(UU) {
          var pU;
          null === (pU = this._instance.persistence) || void 0 === pU || pU.unregister(UU)
        }
      },
      Zv = class {
        constructor(UU) {
          this.instance = UU, this._logger = Sd, this.kv = new Iv(UU), this.onEvent = UU => Lh(this.instance._addCaptureHook(((pU, aU) => {
            if (aU) try {
              UU({
                event: pU,
                properties: aU.properties
              })
            } catch (UU) {
              this._logger.error("Browser extension event listener failed", UU)
            }
          }))), this.onRemoteConfig = UU => {
            const pU = pU => {
                try {
                  UU(pU)
                } catch (UU) {
                  this._logger.error("Browser extension remote config listener failed", UU)
                }
              },
              aU = this.instance._internalEventEmitter.on("extensionsRemoteConfig", pU);
            return this.instance._lastRemoteConfig && pU(this.instance._lastRemoteConfig), Lh(aU)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var UU;
          return null !== (UU = this.instance.get_property("$device_id")) && void 0 !== UU ? UU : this.distinctId
        }
        get deviceId() {
          const UU = this.instance.get_property(lU);
          return "string" == typeof UU ? UU : void 0
        }
        get library() {
          return {
            name: XU.LIB_NAME,
            version: XU.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var UU, pU;
          return null !== (UU = null === (pU = this.instance.persistence) || void 0 === pU ? void 0 : pU.get_initial_props()) && void 0 !== UU ? UU : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var UU, pU, aU, EU, cU;
            const XU = null === (UU = this.instance.sessionManager) || void 0 === UU ? void 0 : UU.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (pU = null == XU ? void 0 : XU.sessionId) && void 0 !== pU ? pU : "",
              windowId: null !== (aU = null == XU ? void 0 : XU.windowId) && void 0 !== aU ? aU : "",
              sessionStartTimestamp: null !== (EU = null == XU ? void 0 : XU.sessionStartTimestamp) && void 0 !== EU ? EU : 0,
              lastActivityTimestamp: null !== (cU = null == XU ? void 0 : XU.lastActivityTimestamp) && void 0 !== cU ? cU : 0
            }
          } catch (UU) {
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
          return fa(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(UU) {
          let pU;
          switch (UU) {
            case Rv:
            case "featureFlagsCommon":
              pU = this.instance.featureFlags;
              break;
            case Fv:
              pU = this.instance.logs;
              break;
            case Pv:
              pU = this.instance.surveys;
              break;
            case lv:
              pU = this.instance.autocapture
          }
          return pU
        }
        capture(UU, pU, aU) {
          aU ? this.instance.capture(UU, pU, {
            timestamp: aU.timestamp,
            uuid: aU.uuid,
            $set: aU.set,
            $set_once: aU.setOnce
          }) : this.instance.capture(UU, pU)
        }
        registerDynamicEventProperties(UU) {
          return Lh(this.instance._registerExtensionEventProperties(UU))
        }
        sendRequest(UU) {
          var pU = this;
          return ta((function*(UU) {
            let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var EU;
            const cU = null !== (EU = aU.target) && void 0 !== EU ? EU : "api",
              XU = pU.instance.requestRouter.endpointFor(cU, UU),
              dU = "api" === cU && "/i/v1/logs" === UU,
              HU = {
                method: aU.method,
                url: aU.query ? xD(XU, aU.query) : XU,
                data: aU.body,
                headers: aU.headers,
                timeout: aU.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: aU.transport,
                compression: aU.compression,
                compressionFallback: "flags" === aU.target && "best-available" === aU.compression ? Da.Base64 : void 0,
                timestampMode: aU.sentAt
              };
            return dU && (HU.batchKey = "logs"), "sendBeacon" === aU.transport ? (pU.instance._send_request(HU), {
              statusCode: 202
            }) : new Promise((UU => {
              HU.callback = UU, pU.instance._send_request(HU)
            }))
          })).apply(this, arguments)
        }
      };
    const xv = {};
    let zv = 0;
    const Bv = () => {},
      uv = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Yv = "Surveys module not available",
      Nv = "sanitize_properties is deprecated. Use before_send instead",
      Lv = "Invalid value for property_denylist config: ",
      Gv = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Sv = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      iv = UU => "$" === UU.charAt(0) && !na(Sv, UU),
      jv = /^[A-Za-z0-9_-]{1,400}$/,
      ev = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Qv = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      tv = ["token", "distinct_id", Fp],
      Jv = "posthog",
      yv = UU => {
        const pU = {};
        return UU && "unset" !== UU ? ("2025-11-30" > UU || (pU.strictMinimumDuration = !0), "2026-05-30" > UU || (pU.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > UU || (pU.streamNetworkBody = !0), "2026-08-30" > UU || (pU.captureJsonLd = !0), pU) : pU
      },
      kv = UU => {
        var pU;
        return rc({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: md(null == Ua ? void 0 : Ua.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Bv,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != UU ? UU : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: pa && Ra(null == pa ? void 0 : pa.search) && -1 !== pa.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == mp || null === (pU = mp.location) || void 0 === pU ? void 0 : pU.protocol),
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
          on_request_error(UU) {
            Sd.error("Bad HTTP status: " + UU.statusCode + " " + UU.text)
          },
          get_device_id: UU => UU,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: tp,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Bv
        }, (UU => ({
          rageclick: UU && UU >= "2026-05-30" ? {
            content_ignorelist: oH,
            ignore_text_selection: !0
          } : !UU || "2025-11-30" > UU || {
            content_ignorelist: !0
          },
          capture_pageview: !UU || "2025-05-24" > UU || "history_change",
          session_recording: yv(UU),
          external_scripts_inject_target: UU && UU >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: UU && UU >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: UU && UU >= "2026-05-30" ? 250 : 0,
          split_storage: !(!UU || "2026-05-30" > UU),
          detect_google_search_app: !(!UU || "2026-05-30" > UU),
          disable_capture_url_hashes: !(!UU || "2026-06-25" > UU),
          cookieWinsOnConflict: !(!UU || "unset" === UU || "2026-08-29" > UU)
        }))(UU))
      },
      ov = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      gv = UU => {
        const pU = {};
        for (const [cU, XU] of ov) la(UU[cU]) || (pU[XU] = UU[cU]);
        const aU = td({}, pU, UU),
          EU = UU.__preview_external_dependency_versioned_paths;
        return la(EU) || (la(UU.strict_script_versioning) && (aU.strict_script_versioning = !!EU), Ra(EU) && la(UU.asset_host) && (aU.asset_host = EU)), Ta(UU.property_blacklist) && (la(UU.property_denylist) ? aU.property_denylist = UU.property_blacklist : Ta(UU.property_denylist) ? aU.property_denylist = [...UU.property_blacklist, ...UU.property_denylist] : Sd.error(Lv + UU.property_denylist)), aU
      };
    var mv = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(UU) {
          Sd.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = UU
        }
      },
      wv = class UU {
        _removeExtension(UU) {
          if (!UU) return;
          const pU = this._extensions.indexOf(UU); - 1 !== pU && this._extensions.splice(pU, 1)
        }
        _replaceExtension(UU, pU) {
          var aU;
          return this._removeExtension(UU), this._extensions.push(pU), null === (aU = pU.initialize) || void 0 === aU || aU.call(pU), pU
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const UU = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!UU && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let pU, aU, EU;
          UU ? (pU = `persistence is set to '${this.config.persistence}'`, aU = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", EU = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (pU = "persistence is disabled (disable_persistence is true)", aU = "on every page load", EU = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${pU} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${aU}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${EU}`)
        }
        _syncCookielessIdentity() {
          const UU = this.persistence;
          if (!UU || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || UU.load(!0);
          const pU = this.get_distinct_id();
          if (!pU || "$posthog_cookieless" === pU) {
            const pU = this.config.get_device_id(dH());
            this.register({
              distinct_id: pU,
              $device_id: pU
            }), UU.set_property(Cp, ep)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var UU, pU;
          return null !== (UU = null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.hasLoadedFlags) && void 0 !== UU && UU
        }
        get flagsEndpointWasHit() {
          var UU, pU;
          return null !== (UU = null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.hasLoadedFlags) && void 0 !== UU && UU
        }
        constructor() {
          var pU;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new mv, this._personProcessingSetOncePropertiesSent = !1, this.version = XU.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new OD, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = kv(), this.SentryIntegration = Zs, this.sentryIntegration = UU => function(UU, pU) {
            const aU = Is(UU, pU);
            return {
              name: Ps,
              processEvent: UU => aU(UU)
            }
          }(this, UU), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new gD(this), this.pageViewManager = new xs(this), this.rateLimiter = new eh(this), this.requestRouter = new Vv(this), this.consent = new IH(this), this.externalIntegrations = new qv(this);
          const aU = null !== (pU = UU.__defaultExtensionClasses) && void 0 !== pU ? pU : {};
          this.featureFlags = aU.featureFlags && new aU.featureFlags(this), this.toolbar = aU.toolbar && new aU.toolbar(this), this.surveys = aU.surveys && new aU.surveys(this), this.conversations = aU.conversations && new aU.conversations(this), this.logs = aU.logs && new aU.logs(this), this.metrics = aU.metrics && new aU.metrics(this), this.experiments = aU.experiments && new aU.experiments(this), this.exceptions = aU.exceptions && new aU.exceptions(this), this.people = {
            set: (UU, pU, aU) => {
              const EU = Ra(UU) ? {
                [UU]: pU
              } : UU;
              this.setPersonProperties(EU), null == aU || aU({})
            },
            set_once: (UU, pU, aU) => {
              const EU = Ra(UU) ? {
                [UU]: pU
              } : UU;
              this.setPersonProperties(void 0, EU), null == aU || aU({})
            }
          }, this.on("eventCaptured", (UU => Sd.info(`send "${null==UU?void 0:UU.event}"`, UU)))
        }
        init(pU, aU, EU) {
          if (EU && EU !== Jv) {
            var cU;
            const XU = null !== (cU = xv[EU]) && void 0 !== cU ? cU : new UU;
            return XU._init(pU, aU, EU), xv[EU] = XU, xv[Jv][EU] = XU, XU
          }
          return this._init(pU, aU, EU)
        }
        _init(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aU = arguments.length > 2 ? arguments[2] : void 0;
          var EU, cU, dU;
          const HU = Ra(UU) ? UU.trim() : "";
          if (!HU) return Sd.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var sU;
          if (this.__loaded) return HU !== (null === (sU = this.config) || void 0 === sU ? void 0 : sU.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${HU}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = kv(pU.defaults), pU.debug = this._checkLocalStorageForDebug(pU.debug), this._originalUserConfig = pU, this._triggered_notifs = [], pU.person_profiles ? this._initialPersonProfilesConfig = pU.person_profiles : pU.process_person && (this._initialPersonProfilesConfig = pU.process_person);
          const hU = kv(pU.defaults),
            DU = gv(pU),
            vU = td({}, hU, DU, {
              name: aU,
              token: HU
            });
          Wa(hU.rageclick) && Wa(DU.rageclick) && (vU.rageclick = td({}, hU.rageclick, DU.rageclick)), Wa(hU.session_recording) && Wa(DU.session_recording) && (vU.session_recording = td({}, hU.session_recording, DU.session_recording)), this.set_config(vU), this.config.on_xhr_error && Sd.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = pU.disable_compression ? void 0 : Wh.GZipJS;
          const AU = this._is_persistence_disabled(),
            nU = !this._inCookielessMode();
          if (this.persistence = new fh(this.config, AU, !0, nU), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new fh(rc(rc({}, this.config), {}, {
              persistence: "sessionStorage"
            }), AU, !1, nU), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !AU && PH._is_supported()) {
            const UU = PH._parse(this._sessionRegisteredPropertiesStorageKey);
            Ta(UU) && UU.forEach((UU => {
              Ra(UU) && this._sessionRegisteredPropKeys.add(UU)
            }))
          } else PH._remove(this._sessionRegisteredPropertiesStorageKey);
          const MU = rc({}, this.persistence.props),
            KU = rc({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new yD(((UU, pU) => this._send_retriable_request(UU, pU)), this.config.request_queue_config), this._retryQueue = new oD(this), this.__request_queue = [];
          const VU = this._inCookielessMode();
          VU || (this.sessionManager = new av(this), this.sessionPropsManager = new wD(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((UU, pU, aU) => {
            ((null == aU ? void 0 : aU.activityTimeout) || (null == aU ? void 0 : aU.sessionPastMaximumLength) || (null == aU ? void 0 : aU.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Sd.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(VU)
          }), 0)) : (Sd.info("Initializing extensions synchronously"), this._initExtensions(VU)), XU.DEBUG = XU.DEBUG || this.config.debug, XU.DEBUG && Sd.info("Starting in debug mode", {
            this: this,
            config: pU,
            thisC: rc({}, this.config),
            p: MU,
            s: KU
          }), this.config.identity_distinct_id && !(null === (EU = pU.bootstrap) || void 0 === EU ? void 0 : EU.distinctID) && (pU.bootstrap = rc(rc({}, pU.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const bU = null === (cU = pU.bootstrap) || void 0 === cU ? void 0 : cU.distinctID;
          if (this._hasStableInitialDistinctId = !!bU && !Fa(bU), null === (dU = pU.bootstrap) || void 0 === dU ? void 0 : dU.distinctID) {
            const UU = pU.bootstrap.distinctID,
              aU = this.get_distinct_id(),
              EU = this.persistence.get_property(Cp);
            if (pU.bootstrap.isIdentifiedID && null != aU && aU !== UU && "anonymous" === EU) this.identify(UU);
            else if (pU.bootstrap.isIdentifiedID && null != aU && aU !== UU && "identified" === EU) Sd.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const aU = this.config.get_device_id(dH()),
                EU = pU.bootstrap.isIdentifiedID ? aU : UU;
              this.persistence.set_property(Cp, pU.bootstrap.isIdentifiedID ? Qp : ep), this.register({
                distinct_id: UU,
                $device_id: EU
              })
            }
          }
          if (VU) this.register_once({
            distinct_id: Rp,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const UU = this.config.get_device_id(dH());
            this.register_once({
              distinct_id: UU,
              $device_id: UU
            }, ""), this.persistence.set_property(Cp, ep)
          }
          return wd(mp, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), wd(mp, "pageshow", (() => {
            var UU;
            this._isPageUnloading = !1, this._isShutdown || null === (UU = this._retryQueue) || void 0 === UU || UU.resume()
          })), pU.segment ? Fs(this, (() => this._loaded())) : this._loaded(), fa(this.config._onCapture) && this.config._onCapture !== Bv && (Sd.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (UU => this.config._onCapture(UU.event, UU)))), this.config.ip && Sd.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return cv.apply(this, arguments)
          }().then((UU => {
            UU && this.register({
              [RU]: UU
            })
          })).catch(Bv), this
        }
        _isSharedExtension(UU) {
          const pU = UU;
          return Ra(pU.name) && fa(pU.setup)
        }
        _enrollExtension(UU, pU) {
          var aU = this;
          this._isSharedExtension(UU) ? pU.push(ta((function*() {
            try {
              yield UU.setup(aU._getBrowserClientAdapter())
            } catch (aU) {
              Sd.error(`Failed to set up extension "${UU.name}"`, aU);
              try {
                var pU;
                yield null === (pU = UU.dispose) || void 0 === pU ? void 0 : pU.call(UU)
              } catch (pU) {
                Sd.error(`Failed to dispose extension "${UU.name}"`, pU)
              }
            }
          }))) : this._extensions.push(UU)
        }
        _enrollFeatureFlags() {
          var pU, aU, EU, cU = this;
          const XU = null !== (pU = null === (aU = this.config.__extensionClasses) || void 0 === aU ? void 0 : aU.featureFlags) && void 0 !== pU ? pU : null === (EU = UU.__defaultExtensionClasses) || void 0 === EU ? void 0 : EU.featureFlags;
          var dU, HU, sU;
          if (XU)
            if (this.featureFlags && this.featureFlags instanceof XU || (null === (dU = this._featureFlagsReloadingUnsubscribe) || void 0 === dU || dU.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new XU(this)), fa(this.featureFlags.onReloading) && fa(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const UU = this.featureFlags;
                ta((function*() {
                  try {
                    yield UU.setup(cU._getBrowserClientAdapter())
                  } catch (pU) {
                    Sd.error("Failed to set up feature flags", pU);
                    const EU = cU._featureFlagsReloadingUnsubscribe;
                    cU._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == EU || EU()
                    } catch (UU) {
                      Sd.error("Failed to unsubscribe feature flag reloading", UU)
                    }
                    try {
                      yield UU.dispose()
                    } catch (UU) {
                      Sd.error("Failed to dispose feature flags", UU)
                    }
                  }
                }))()
              }
            } else null === (HU = (sU = this.featureFlags).initialize) || void 0 === HU || HU.call(sU)
        }
        _initExtensions(pU) {
          const aU = performance.now(),
            EU = rc(rc({}, UU.__defaultExtensionClasses), this.config.__extensionClasses),
            cU = [];
          var XU, dU, HU, sU, hU, DU, vU, AU;
          EU.exceptions && this._extensions.push(this.exceptions = null !== (XU = this.exceptions) && void 0 !== XU ? XU : new EU.exceptions(this)), EU.historyAutocapture && this._extensions.push(this.historyAutocapture = new EU.historyAutocapture(this)), EU.tracingHeaders && this._extensions.push(this.tracingHeaders = new EU.tracingHeaders(this)), EU.siteApps && this._extensions.push(this.siteApps = new EU.siteApps(this)), EU.sessionRecording && !pU && this._extensions.push(this.sessionRecording = new EU.sessionRecording(this)), this.config.disable_scroll_properties || cU.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), EU.autocapture && this._enrollExtension(this.autocapture = new EU.autocapture(this), cU), EU.surveys && this._enrollExtension(this.surveys = null !== (dU = this.surveys) && void 0 !== dU ? dU : new EU.surveys(this), cU), EU.logs && this._enrollExtension(this.logs = null !== (HU = this.logs) && void 0 !== HU ? HU : new EU.logs(this), cU), EU.metrics && this._extensions.push(this.metrics = null !== (sU = this.metrics) && void 0 !== sU ? sU : new EU.metrics(this)), EU.conversations && this._extensions.push(this.conversations = null !== (hU = this.conversations) && void 0 !== hU ? hU : new EU.conversations(this)), EU.productTours && this._extensions.push(this.productTours = new EU.productTours(this)), EU.heatmaps && this._extensions.push(this.heatmaps = new EU.heatmaps(this)), EU.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new EU.webVitalsAutocapture(this)), EU.exceptionObserver && this._extensions.push(this.exceptionObserver = new EU.exceptionObserver(this)), EU.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new EU.deadClicksAutocapture(this, qs)), EU.toolbar && this._extensions.push(this.toolbar = null !== (DU = this.toolbar) && void 0 !== DU ? DU : new EU.toolbar(this)), EU.experiments && this._extensions.push(this.experiments = null !== (vU = this.experiments) && void 0 !== vU ? vU : new EU.experiments(this)), EU.webMCP && this._extensions.push(this.webMCP = null !== (AU = this.webMCP) && void 0 !== AU ? AU : new EU.webMCP(this)), this._extensions.forEach((UU => {
            UU.initialize && cU.push((() => {
              var pU;
              null === (pU = UU.initialize) || void 0 === pU || pU.call(UU)
            }))
          })), cU.push((() => {
            if (this._pendingRemoteConfig) {
              const UU = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((pU => {
                var aU;
                return null === (aU = pU.onRemoteConfig) || void 0 === aU ? void 0 : aU.call(pU, UU)
              }))
            }
          })), this._processInitTaskQueue(cU, aU)
        }
        _processInitTaskQueue(UU, pU) {
          for (; UU.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - pU >= 30 && UU.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(UU, pU)
            }), 0));
            const aU = UU.shift();
            if (aU) try {
              aU()
            } catch (UU) {
              Sd.error("Error initializing extension:", UU)
            }
          }
          const aU = Math.round(performance.now() - pU);
          this.register_for_session({
            [Pp]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Ip]: aU
          }), this.config.__preview_deferred_init_extensions && Sd.info(`PostHog extensions initialized (${aU}ms)`)
        }
        _onRemoteConfig(UU) {
          if (!Ua || !Ua.body) return Sd.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(UU)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = UU), this._lastRemoteConfig = UU, this.compression = void 0, UU.ok) {
            var pU;
            const aU = UU.config;
            aU.supportedCompression && !this.config.disable_compression && (this.compression = na(aU.supportedCompression, Wh.GZipJS) ? Wh.GZipJS : na(aU.supportedCompression, Wh.Base64) ? Wh.Base64 : void 0), (null === (pU = aU.analytics) || void 0 === pU ? void 0 : pU.endpoint) && (this.analyticsDefaultEndpoint = aU.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : tp
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", UU), this._extensions.forEach((pU => {
            var aU;
            return null === (aU = pU.onRemoteConfig) || void 0 === aU ? void 0 : aU.call(pU, UU)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (UU) {
            Sd.critical("`loaded` function failed", UU)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == pa ? void 0 : pa.hostname)) {
            const UU = pa.hostname,
              pU = this.config.internal_or_test_user_hostname;
            ("string" == typeof pU ? UU === pU : pU.test(UU)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new th(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var UU;
          this.is_capturing() && this.config.request_batching && (null === (UU = this._requestQueue) || void 0 === UU || UU.enable())
        }
        _dom_loaded() {
          this.is_capturing() && ed(this.__request_queue, (UU => this._send_retriable_request(UU))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var UU, pU, aU, EU, cU, XU;
          this._isPageUnloading = !0, null === (UU = this.surveys) || void 0 === UU || null === (pU = UU.handlePageUnload) || void 0 === pU || pU.call(UU), null === (aU = this.metrics) || void 0 === aU || aU.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(kp), null === (EU = this.logs) || void 0 === EU || EU.flushLogs("sendBeacon"), null === (cU = this._requestQueue) || void 0 === cU || cU.unload(), null === (XU = this._retryQueue) || void 0 === XU || XU.unload()) : this._shouldCapturePageleave() && this.capture(kp, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(UU) {
          JD(this, UU)
        }
        _send_retriable_request(UU, pU) {
          this._retryQueue ? this._retryQueue.retriableRequest(UU, pU) : this._send_request(pU ? rc(rc({}, UU), {}, {
            transport: pU
          }) : UU)
        }
        _execute_array(UU) {
          zv++;
          try {
            let pU;
            const aU = [],
              EU = [],
              cU = [];
            ed(UU, (UU => {
              if (UU)
                if (pU = UU[0], Ta(pU)) cU.push(UU);
                else if (fa(UU)) try {
                UU.call(this)
              } catch (pU) {
                Sd.error("Error executing queued PostHog call", UU, pU)
              } else Ta(UU) && "alias" === pU ? aU.push(UU) : Ta(UU) && -1 !== pU.indexOf("capture") && fa(this[pU]) ? cU.push(UU) : EU.push(UU)
            }));
            const XU = function(UU, pU) {
              ed(UU, (function(UU) {
                try {
                  if (Ta(UU[0])) {
                    let aU = pU;
                    Qd(UU, (function(UU) {
                      aU = aU[UU[0]].apply(aU, UU.slice(1))
                    }))
                  } else pU[UU[0]].apply(pU, UU.slice(1))
                } catch (pU) {
                  Sd.error("Error executing queued PostHog call", UU, pU)
                }
              }))
            };
            XU(aU, this), XU(EU, this), XU(cU, this)
          } finally {
            zv--
          }
        }
        push(pU) {
          if (zv > 0 && Ta(pU) && Ra(pU[0])) {
            const aU = UU.prototype[pU[0]];
            fa(aU) && aU.apply(this, pU.slice(1))
          } else this._execute_array([pU])
        }
        get _facebookClickIdChannel() {
          return {
            property: IU,
            persistenceKey: ZU,
            cookieName: "_fbc",
            pattern: ev,
            register: (UU, pU) => {
              var aU;
              return null === (aU = this.persistence) || void 0 === aU ? void 0 : aU.register({
                [ZU]: {
                  value: UU,
                  delivered: pU
                }
              })
            },
            unregister: () => {
              var UU;
              return null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.unregister(ZU)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: xU,
            persistenceKey: zU,
            cookieName: "_fbp",
            pattern: Qv,
            register: (UU, pU) => {
              var aU;
              return null === (aU = this.persistence) || void 0 === aU ? void 0 : aU.register({
                [zU]: {
                  value: UU,
                  delivered: pU
                }
              })
            },
            unregister: () => {
              var UU;
              return null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.unregister(zU)
            }
          }
        }
        _getPersistedMetaIdentifier(UU) {
          var pU;
          const aU = null === (pU = this.persistence) || void 0 === pU ? void 0 : pU.get_property(UU.persistenceKey);
          return Ra(aU) && UU.pattern.test(aU) ? {
            value: aU,
            delivered: !1
          } : Wa(aU) && Ra(aU.value) && UU.pattern.test(aU.value) ? {
            value: aU.value,
            delivered: !0 === aU.delivered
          } : void 0
        }
        _storeMetaIdentifier(UU, pU, aU) {
          return pU === (null == aU ? void 0 : aU.value) ? {
            value: pU,
            pending: !aU.delivered
          } : (UU.register(pU, !1), {
            value: pU,
            pending: !0
          })
        }
        _readMetaCookie(UU) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const pU = UH(UU.cookieName);
          return Ra(pU) && UU.pattern.test(pU) ? pU : void 0
        }
        _updateFacebookClickId(UU, pU, aU, EU) {
          if (!this.persistence) return;
          const cU = this._facebookClickIdChannel;
          this.persistence.refreshKey(cU.persistenceKey);
          const XU = this._getPersistedMetaIdentifier(cU);
          if (EU) return void cU.unregister();
          if (aU) return Ra(pU) && ev.test(pU) ? this._storeMetaIdentifier(cU, pU, XU) : void cU.unregister();
          const dU = Ra(UU) && jv.test(UU) ? UU : void 0,
            HU = this._readMetaCookie(cU);
          return HU && ((UU, pU, aU) => {
            const EU = UU.split(".");
            if (pU) return EU[3] === pU;
            if (!aU) return !0;
            const cU = aU.value.split(".");
            return EU[3] === cU[3] || Number(EU[2]) > Number(cU[2])
          })(HU, dU, XU) ? this._storeMetaIdentifier(cU, HU, XU) : dU ? (null == XU ? void 0 : XU.value.split(".")[3]) === dU ? {
            value: XU.value,
            pending: !XU.delivered
          } : this._storeMetaIdentifier(cU, `fb.1.${Date.now()}.${dU}`, XU) : XU ? {
            value: XU.value,
            pending: !XU.delivered
          } : void 0
        }
        _updateFacebookBrowserId(UU, pU, aU) {
          if (!this.persistence) return;
          const EU = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(EU.persistenceKey);
          const cU = this._getPersistedMetaIdentifier(EU);
          if (aU) return void EU.unregister();
          if (pU) return Ra(UU) && Qv.test(UU) ? this._storeMetaIdentifier(EU, UU, cU) : void EU.unregister();
          const XU = this._readMetaCookie(EU);
          return XU ? this._storeMetaIdentifier(EU, XU, cU) : cU ? {
            value: cU.value,
            pending: !cU.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(UU, pU) {
          if (!this.persistence) return;
          this.persistence.refreshKey(UU.persistenceKey);
          const aU = this._getPersistedMetaIdentifier(UU);
          (null == aU ? void 0 : aU.value) !== pU || aU.delivered || UU.register(pU, !0)
        }
        capture(UU, pU, aU) {
          var EU, cU;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Sd.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (la(UU) || !Ra(UU)) return void Sd.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === UU && this._inCookielessMode()) return;
          const XU = !this.config.opt_out_useragent_filter && this._is_bot();
          if (XU && !this.config.__preview_capture_bot_pageviews) return;
          const dU = (null == aU ? void 0 : aU.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == dU ? void 0 : dU.isRateLimited) return void Sd.critical("This capture call is ignored due to client rate limiting.");
          let HU;
          (null == pU ? void 0 : pU.$current_url) && !Ra(null == pU ? void 0 : pU.$current_url) && (Sd.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == pU || delete pU.$current_url), "$exception" !== UU || (null == aU ? void 0 : aU._originatedFromCaptureException) || Sd.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (HU = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const sU = new Date,
            hU = (null == aU ? void 0 : aU.timestamp) || sU,
            DU = hc(null == aU ? void 0 : aU.uuid, dH);
          let vU = {
            uuid: DU,
            event: UU,
            properties: this.calculateEventProperties(UU, pU || {}, hU, DU)
          };
          "$pageview" === UU && this.config.__preview_capture_bot_pageviews && XU && (vU.event = "$bot_pageview", vU.properties.$browser_type = "bot"), dU && (vU.properties.$lib_rate_limit_remaining_tokens = dU.remainingTokens);
          const AU = "$feature_flag_called" === UU && !1 === vU.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == aU ? void 0 : aU.$set) && !AU && (vU.$set = null == aU ? void 0 : aU.$set);
          const nU = Wa(null == pU ? void 0 : pU.$set) ? pU.$set : void 0,
            MU = Ta(null == pU ? void 0 : pU.$unset) ? pU.$unset : [],
            KU = (null == aU ? void 0 : aU.$unset) || [],
            VU = UU => {
              var pU;
              const EU = !!(null == aU ? void 0 : aU.$set) && UU in aU.$set;
              return {
                hasProvided: EU || !!nU && UU in nU,
                provided: EU ? null == aU || null === (pU = aU.$set) || void 0 === pU ? void 0 : pU[UU] : null == nU ? void 0 : nU[UU],
                unset: -1 !== MU.indexOf(UU) || -1 !== KU.indexOf(UU)
              }
            },
            bU = VU(IU),
            CU = VU(xU),
            rU = [{
              channel: this._facebookClickIdChannel,
              hasProvided: bU.hasProvided,
              update: this._updateFacebookClickId(null == HU ? void 0 : HU.fbclid, bU.provided, bU.hasProvided, bU.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: CU.hasProvided,
              update: this._updateFacebookBrowserId(CU.provided, CU.hasProvided, CU.unset)
            }];
          for (const {
              channel: IU,
              hasProvided: xU,
              update: zU
            }
            of rU) zU && !0 === vU.properties.$process_person_profile && zU.pending && !xU && !AU && (vU.$set = rc({
            [IU.property]: zU.value
          }, vU.$set));
          const TU = null == aU ? void 0 : aU.$unset;
          TU && (vU.$unset = TU);
          const fU = AU ? void 0 : this._calculate_set_once_properties(null == aU ? void 0 : aU.$set_once, UU !== gp, UU === op);
          if (fU && (vU.$set_once = fU), (null == aU ? void 0 : aU._noTruncate) || (WU = this.config.properties_string_max_length, vU = function(UU, pU) {
              const aU = new Set;
              return function UU(EU, cU) {
                if (EU !== Object(EU)) return pU ? pU(EU) : EU;
                if (aU.has(EU)) return;
                let XU;
                if (aU.add(EU), Ta(EU)) XU = [], ed(EU, (pU => {
                  XU.push(UU(pU))
                }));
                else {
                  const pU = {};
                  Qd(La(EU) ? od(EU) : EU, ((EU, cU) => {
                    aU.has(EU) || (pU[cU] = UU(EU, cU))
                  })), XU = pU
                }
                return XU
              }(UU)
            }(vU, (UU => Ra(UU) ? UU.slice(0, WU) : UU))), vU.timestamp = hU, la(null == aU ? void 0 : aU.timestamp) || (vU.properties.$event_time_override_provided = !0, vU.properties.$event_time_override_system_time = sU), AU && (vU.properties = function(UU) {
              let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const aU = {},
                EU = pU => {
                  void 0 !== UU[pU] && (aU[pU] = UU[pU])
                };
              return VX.forEach(EU), pU.forEach(EU), aU
            }(vU.properties, tv)), UU === Zh || UU === xh) {
            const aU = null == pU ? void 0 : pU[zh],
              EU = null == pU ? void 0 : pU[Bh];
            Cv({
              id: aU,
              current_iteration: EU
            }), vU.$set = rc(rc({}, vU.$set), {}, {
              [Xv({
                id: aU,
                current_iteration: EU
              }, UU === xh ? "responded" : "dismissed")]: !0
            })
          } else UU === Ih && (vU.$set = rc(rc({}, vU.$set), {}, {
            [uh]: (new Date).toISOString()
          }));
          var WU;
          if (UU === Gh) {
            const UU = null == pU ? void 0 : pU[ih];
            UU && (vU.$set = rc(rc({}, vU.$set), {}, {
              [`${Sh}/${UU}`]: (new Date).toISOString()
            }))
          }
          const qU = rc(rc({}, vU.properties.$set), vU.$set);
          if (qa(qU) || this.setPersonPropertiesForFlags(qU), !Ia(this.config.before_send)) {
            const UU = this._runBeforeSend(vU);
            if (!UU) return;
            vU = UU, vU.uuid = hc(vU.uuid, dH)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && iv(UU) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const lU = rU.filter((UU => {
            let {
              channel: pU,
              update: aU
            } = UU;
            var EU, cU, XU;
            const dU = null !== (EU = null === (cU = vU.$set) || void 0 === cU ? void 0 : cU[pU.property]) && void 0 !== EU ? EU : Wa(null === (XU = vU.properties) || void 0 === XU ? void 0 : XU.$set) ? vU.properties.$set[pU.property] : void 0;
            return (null == aU ? void 0 : aU.pending) && dU === aU.value
          }));
          this._internalEventEmitter.emit("eventCaptured", vU);
          const RU = null !== (EU = null == aU ? void 0 : aU._url) && void 0 !== EU ? EU : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            FU = "recordings" === (null == aU ? void 0 : aU._batchKey) || /\/s\/(?:\?|$)/.test(RU),
            PU = rc(rc(rc({
              method: "POST",
              url: RU,
              data: vU,
              compression: "best-available",
              preferSyncCompression: null == aU ? void 0 : aU.send_instantly,
              timestampMode: FU ? "body" : "capture-body",
              batchKey: null == aU ? void 0 : aU._batchKey
            }, FU && (null === (cU = vU.properties) || void 0 === cU ? void 0 : cU.$session_id) ? {
              batchGroup: vU.properties.$session_id + (vU.properties.$window_id ? `-${vU.properties.$window_id}` : "")
            } : {}), (null == aU ? void 0 : aU.transport) ? {
              transport: aU.transport
            } : {}), lU.length ? {
              fireCallbackOnDrop: !0,
              callback: UU => {
                if (UU.statusCode >= 200 && 300 > UU.statusCode)
                  for (const {
                      channel: pU,
                      update: aU
                    }
                    of lU) this._markMetaIdentifierDelivered(pU, aU.value)
              }
            } : {});
          if (!this.config.request_batching || aU && !(null == aU ? void 0 : aU._batchKey) || (null == aU ? void 0 : aU.send_instantly)) {
            var ZU;
            let UU;
            !PU.transport && !PU.callback && qa(null !== (ZU = this.config.request_headers) && void 0 !== ZU ? ZU : {}) && this._isPageUnloading && (UU = "sendBeacon"), this._send_retriable_request(PU, UU)
          } else this._requestQueue.enqueue(PU);
          return vU
        }
        _addCaptureHook(UU) {
          return this.on("eventCaptured", (pU => UU(pU.event, pU)))
        }
        getExtension(UU) {
          var pU;
          return null === (pU = this._browserClientAdapter) || void 0 === pU ? void 0 : pU.getExtension(UU)
        }
        _getBrowserClientAdapter() {
          var UU;
          return null !== (UU = this._browserClientAdapter) && void 0 !== UU ? UU : this._browserClientAdapter = new Zv(this)
        }
        _registerExtensionEventProperties(UU) {
          this._extensionEventPropertyProducers.push(UU);
          let pU = !0;
          return () => {
            if (!pU) return;
            pU = !1;
            const aU = this._extensionEventPropertyProducers.indexOf(UU); - 1 !== aU && this._extensionEventPropertyProducers.splice(aU, 1)
          }
        }
        _processCookieIdentityChange() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var pU, aU, EU;
          return !!(null === (pU = this.persistence) || void 0 === pU ? void 0 : pU.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (EU = this.sessionPersistence) || void 0 === EU || EU.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (aU = this.featureFlags) || void 0 === aU || aU.reset(), UU && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(UU, pU, aU, EU, XU) {
          if (aU = aU || new Date, !this.persistence || !this.sessionPersistence) return pU;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const dU = XU ? void 0 : this.persistence.remove_event_timer(UU);
          let HU = rc({}, pU);
          if (HU.token = this.config.token, HU.$config_defaults = this.config.defaults, this._inCookielessMode() && (HU[Fp] = !0), "$snapshot" === UU) {
            const UU = rc(rc({}, this.persistence.properties()), this.sessionPersistence.properties());
            return HU.distinct_id = UU.distinct_id, (!Ra(HU.distinct_id) && !Za(HU.distinct_id) || Fa(HU.distinct_id)) && Sd.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), HU
          }
          const sU = function(UU, pU, aU) {
            let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var XU, dU, HU, sU;
            if (!da) return {};
            const hU = UU ? [...os, ...pU || []] : [],
              [DU, vU] = mE(da),
              [AU, nU] = function(UU) {
                for (let pU = 0; pc.length > pU; pU++) {
                  const [aU, EU, cU] = pc[pU], XU = UU.match(aU);
                  if (XU) {
                    const pU = cU && UU.match(cU) || XU;
                    return [EU, (null == pU ? void 0 : pU[1]) || ""]
                  }
                }
                return ["", ""]
              }(da),
              MU = function() {
                const UU = "u" > typeof navigator ? navigator : void 0;
                return (null == UU ? void 0 : UU.brave) ? {
                  brave: !0
                } : {}
              }(),
              KU = {};
            la(aU) || (KU.detectGoogleSearchApp = aU);
            const VU = {},
              bU = null === (XU = navigator) || void 0 === XU || null === (XU = XU.userAgentData) || void 0 === XU ? void 0 : XU.platform,
              CU = null === (dU = navigator) || void 0 === dU ? void 0 : dU.maxTouchPoints,
              rU = null == mp || null === (HU = mp.screen) || void 0 === HU ? void 0 : HU.width,
              TU = null == mp || null === (sU = mp.screen) || void 0 === sU ? void 0 : sU.height,
              fU = null == mp ? void 0 : mp.devicePixelRatio;
            la(bU) || (VU.userAgentDataPlatform = bU), la(CU) || (VU.maxTouchPoints = CU), la(rU) || (VU.screenWidth = rU), la(TU) || (VU.screenHeight = TU), la(fU) || (VU.devicePixelRatio = fU);
            const WU = td(kd({
              $os: DU,
              $os_version: vU,
              $browser: yE(da, navigator.vendor, MU, KU),
              $webview_app: AU,
              $webview_app_version: nU,
              $device: wE(da),
              $device_type: OE(da, VU),
              $timezone: Ns(),
              $timezone_offset: sh()
            }), {
              $current_url: ys(EU ? vc(null == pa ? void 0 : pa.href) : null == pa ? void 0 : pa.href, hU, ms),
              $host: null == pa ? void 0 : pa.host,
              $pathname: null == pa ? void 0 : pa.pathname,
              $raw_user_agent: da.length > 1e3 ? da.substring(0, 997) + "..." : da,
              $browser_version: oE(da, navigator.vendor, MU, KU),
              $browser_language: ah(),
              $browser_language_prefix: Eh(),
              $screen_height: null == mp ? void 0 : mp.screen.height,
              $screen_width: null == mp ? void 0 : mp.screen.width,
              $viewport_height: null == mp ? void 0 : mp.innerHeight,
              $viewport_width: null == mp ? void 0 : mp.innerWidth,
              $lib: cU.LIB_NAME,
              $lib_version: cU.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return cU.SDK_DIST_CHANNEL && (WU.$sdk_dist_channel = cU.SDK_DIST_CHANNEL), WU
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: UU,
              windowId: pU
            } = this.sessionManager.checkAndGetSessionAndWindowId(XU, aU.getTime(), !0);
            HU.$session_id = UU, HU.$window_id = pU
          }
          this.sessionPropsManager && td(HU, this.sessionPropsManager.getSessionProps());
          try {
            var hU;
            if (this.sessionRecording) {
              const pU = this.sessionRecording.sdkDebugProperties,
                aU = !this._replayDebugPropertiesPaused && iv(UU);
              for (const UU in pU)(aU || na(Gv, UU)) && (HU[UU] = pU[UU])
            }
            HU.$sdk_debug_retry_queue_size = null === (hU = this._retryQueue) || void 0 === hU ? void 0 : hU.length
          } catch (UU) {
            HU.$sdk_debug_error_capturing_properties = String(UU)
          }
          let DU;
          if (this.requestRouter.region === Av && (HU.$lib_custom_api_host = this.config.api_host), DU = "$pageview" !== UU || XU ? "$pageleave" !== UU || XU ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(aU) : this.pageViewManager.doPageView(aU, EU), HU = td(HU, DU), "$pageview" === UU && Ua && (HU.title = Ua.title), !la(dU)) {
            const UU = aU.getTime() - dU;
            HU.$duration = parseFloat((UU / 1e3).toFixed(3))
          }
          da && this.config.opt_out_useragent_filter && (HU.$browser_type = this._is_bot() ? "bot" : "browser");
          const vU = this.persistence.properties(),
            AU = this.sessionPersistence.properties(),
            nU = HU.$groups,
            MU = vU.$groups;
          Wa(nU) && !qa(nU) && (HU.$groups = rc(rc({}, Wa(MU) ? MU : {}), nU)), Qd(["$referrer", "$referring_domain"], (UU => {
            UU in vU && delete AU[UU]
          }));
          const KU = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const cU of this._extensionEventPropertyProducers.slice()) try {
              td(KU, cU())
            } catch (UU) {
              Sd.error("Failed to produce browser extension event properties", UU)
            }
          HU = td({}, sU, vU, AU, rc(rc({}, KU), HU)), HU.$is_identified = this._isIdentified(), Ta(this.config.property_denylist) ? Qd(this.config.property_denylist, (function(UU) {
            delete HU[UU]
          })) : Sd.error(Lv + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const VU = this.config.sanitize_properties;
          VU && (Sd.error(Nv), HU = VU(HU, UU));
          const bU = this._hasPersonProcessing();
          return HU.$process_person_profile = bU, bU && !XU && this._requirePersonProcessing("_calculate_event_properties"), HU
        }
        _calculate_set_once_properties(UU) {
          let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var EU;
          if (!this.persistence || !this._hasPersonProcessing()) return UU;
          if (this._personProcessingSetOncePropertiesSent && !aU) return UU;
          const cU = this.persistence.get_initial_props(),
            XU = null === (EU = this.sessionPropsManager) || void 0 === EU ? void 0 : EU.getSetOnceProps();
          let dU = td({}, cU, XU || {}, UU || {});
          const HU = this.config.sanitize_properties;
          return HU && (Sd.error(Nv), dU = HU(dU, "$set_once")), pU && (this._personProcessingSetOncePropertiesSent = !0), qa(dU) ? void 0 : dU
        }
        register(UU, pU) {
          var aU;
          null === (aU = this.persistence) || void 0 === aU || aU.register(UU, pU)
        }
        register_once(UU, pU, aU) {
          var EU;
          null === (EU = this.persistence) || void 0 === EU || EU.register_once(UU, pU, aU)
        }
        register_for_session(UU) {
          var pU, aU;
          null === (pU = this.persistence) || void 0 === pU || pU.syncCookieProperties(), this._processCookieIdentityChange(), null === (aU = this.sessionPersistence) || void 0 === aU || aU.register(UU), Object.keys(UU).forEach((UU => this._sessionRegisteredPropKeys.add(UU))), this._persistSessionRegisteredPropKeys()
        }
        unregister(UU) {
          var pU;
          null === (pU = this.persistence) || void 0 === pU || pU.unregister(UU)
        }
        unregister_for_session(UU) {
          var pU;
          null === (pU = this.sessionPersistence) || void 0 === pU || pU.unregister(UU), this._sessionRegisteredPropKeys.delete(UU), this._persistSessionRegisteredPropKeys()
        }
        _register_single(UU, pU) {
          this.register({
            [UU]: pU
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((UU => {
            var pU;
            null === (pU = this.sessionPersistence) || void 0 === pU || pU.unregister(UU)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var UU;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (UU = this.sessionPersistence) || void 0 === UU ? void 0 : UU._disabled) || !PH._is_supported()) return void PH._remove(this._sessionRegisteredPropertiesStorageKey);
          const pU = [];
          this._sessionRegisteredPropKeys.forEach((UU => pU.push(UU))), pU.length > 0 ? PH._set(this._sessionRegisteredPropertiesStorageKey, pU) : PH._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(UU, pU) {
          var aU;
          return null === (aU = this.featureFlags) || void 0 === aU ? void 0 : aU.getFeatureFlag(UU, pU)
        }
        getFeatureFlagPayload(UU) {
          var pU;
          return null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.getFeatureFlagPayload(UU)
        }
        getFeatureFlagResult(UU, pU) {
          var aU;
          return null === (aU = this.featureFlags) || void 0 === aU ? void 0 : aU.getFeatureFlagResult(UU, pU)
        }
        getAllFeatureFlags() {
          var UU, pU;
          return null !== (UU = null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.getAllFeatureFlags()) && void 0 !== UU ? UU : []
        }
        isFeatureEnabled(UU, pU) {
          var aU, EU;
          return null !== (aU = null === (EU = this.featureFlags) || void 0 === EU ? void 0 : EU.isFeatureEnabled(UU, pU)) && void 0 !== aU ? aU : null == pU ? void 0 : pU.defaultValue
        }
        reloadFeatureFlags() {
          var UU;
          null === (UU = this.featureFlags) || void 0 === UU || UU.reloadFeatureFlags()
        }
        updateFlags(UU, pU, aU) {
          var EU;
          null === (EU = this.featureFlags) || void 0 === EU || EU.updateFlags(UU, pU, aU)
        }
        updateEarlyAccessFeatureEnrollment(UU, pU, aU) {
          var EU;
          null === (EU = this.featureFlags) || void 0 === EU || EU.updateEarlyAccessFeatureEnrollment(UU, pU, aU)
        }
        getEarlyAccessFeatures(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            aU = arguments.length > 2 ? arguments[2] : void 0;
          var EU;
          return null === (EU = this.featureFlags) || void 0 === EU ? void 0 : EU.getEarlyAccessFeatures(UU, pU, aU)
        }
        on(UU, pU) {
          return this._internalEventEmitter.on(UU, pU)
        }
        onFeatureFlags(UU) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(UU) : (UU([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(UU) {
          return this.surveys ? this.surveys.onSurveysLoaded(UU) : (UU([], {
            isLoaded: !1,
            error: Yv
          }), () => {})
        }
        onSessionId(UU) {
          var pU, aU;
          return null !== (pU = null === (aU = this.sessionManager) || void 0 === aU ? void 0 : aU.onSessionId(UU)) && void 0 !== pU ? pU : () => {}
        }
        getSurveys(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(UU, pU) : UU([], {
            isLoaded: !1,
            error: Yv
          })
        }
        getActiveMatchingSurveys(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(UU, pU) : UU([], {
            isLoaded: !1,
            error: Yv
          })
        }
        onActiveMatchingSurveysChanged(UU) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(UU) : (UU([], {
            isLoaded: !1,
            error: Yv
          }), () => {})
        }
        renderSurvey(UU, pU) {
          var aU;
          null === (aU = this.surveys) || void 0 === aU || aU.renderSurvey(UU, pU)
        }
        displaySurvey(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tv;
          var aU;
          null === (aU = this.surveys) || void 0 === aU || aU.displaySurvey(UU, pU)
        }
        cancelPendingSurvey(UU) {
          var pU;
          null === (pU = this.surveys) || void 0 === pU || pU.cancelPendingSurvey(UU)
        }
        canRenderSurvey(UU) {
          var pU, aU;
          return null !== (pU = null === (aU = this.surveys) || void 0 === aU ? void 0 : aU.canRenderSurvey(UU)) && void 0 !== pU ? pU : {
            visible: !1,
            disabledReason: Yv
          }
        }
        canRenderSurveyAsync(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var aU, EU;
          return null !== (aU = null === (EU = this.surveys) || void 0 === EU ? void 0 : EU.canRenderSurveyAsync(UU, pU)) && void 0 !== aU ? aU : Promise.resolve({
            visible: !1,
            disabledReason: Yv
          })
        }
        _validateIdentifyId(UU) {
          return !UU || Fa(UU) ? (Sd.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === UU ? (Sd.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(UU.toLowerCase()) && !["undefined", "null"].includes(UU.toLowerCase()) || (Sd.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(UU, pU, aU) {
          if (!this.__loaded || !this.persistence) return Sd.uninitializedWarning("posthog.identify");
          if (Za(UU) && (UU = UU.toString(), Sd.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(UU)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const EU = this.get_distinct_id(),
            cU = this.persistence.syncCookieProperties() && this.get_distinct_id() !== EU,
            XU = this._processCookieIdentityChange(!1),
            dU = this.persistence._beginCookieSyncSuppression();
          let HU = !1;
          try {
            const EU = this.get_distinct_id();
            this.register({
              $user_id: UU
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: EU
            }, ""), UU !== EU && UU !== this.get_property("__alias") && (this.unregister(FU), this.register({
              distinct_id: UU
            }));
            const dU = (this.persistence.get_property("$user_state") || "anonymous") === ep,
              hU = UU !== EU,
              DU = !hU && dU;
            if (hU && dU) {
              var sU;
              const cU = this.config.reuseAnonymousId ? {
                distinct_id: UU
              } : {
                distinct_id: UU,
                $anon_distinct_id: EU
              };
              this.persistence.set_property(Cp, Qp), this.setPersonPropertiesForFlags({
                $set: pU || {},
                $set_once: aU || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", cU, {
                $set: pU || {},
                $set_once: aU || {}
              }) && (this._cachedPersonProperties = vv(UU, pU, aU)), null === (sU = this.featureFlags) || void 0 === sU || sU.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : EU)
            } else if (DU) {
              this.persistence.set_property(Cp, Qp);
              const EU = pU || {},
                cU = aU || {};
              this.setPersonPropertiesForFlags({
                $set: EU,
                $set_once: cU
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: EU,
                $set_once: cU
              }) && (this._cachedPersonProperties = vv(UU, pU, aU))
            } else(pU || aU) && this.setPersonProperties(pU, aU);
            hU || cU || XU ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(VU)) : DU && (pU || aU) && this.reloadFeatureFlags(), HU = !0
          } finally {
            dU && this.persistence._endCookieSyncSuppression(HU)
          }
        }
        setPersonProperties(UU, pU) {
          if (!UU && !pU) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const aU = vv(this.get_distinct_id(), UU, pU);
          this._cachedPersonProperties !== aU ? (this.setPersonPropertiesForFlags({
            $set: UU || {},
            $set_once: pU || {}
          }, !0), this.capture("$set", {
            $set: UU || {},
            $set_once: pU || {}
          }) && (this._cachedPersonProperties = aU)) : Sd.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(UU) {
          var pU;
          const aU = (Ta(UU) ? UU : [UU]).filter((UU => Ra(UU) && UU.length > 0));
          0 !== aU.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (pU = this.featureFlags) || void 0 === pU || pU.unsetPersonPropertiesForFlags(aU, !0), this.capture("$set", {
            $unset: aU
          }), this._cachedPersonProperties = null)
        }
        group(UU, pU, aU) {
          var EU;
          if (!UU || !pU) return void Sd.error("posthog.group requires a group type and group key");
          null === (EU = this.persistence) || void 0 === EU || EU.syncCookieProperties(), this._processCookieIdentityChange();
          const cU = this.getGroups(),
            XU = cU[UU] !== pU;
          if (XU && this.resetGroupPropertiesForFlags(UU), this.register({
              $groups: rc(rc({}, cU), {}, {
                [UU]: pU
              })
            }), (XU || aU) && this._hasPersonProcessing()) {
            const EU = {
              $group_type: UU,
              $group_key: pU
            };
            aU && (EU.$group_set = aU), this.capture(gp, EU)
          }
          aU && this.setGroupPropertiesForFlags({
            [UU]: aU
          }), XU && !aU && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(UU) {
          let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var aU;
          null === (aU = this.featureFlags) || void 0 === aU || aU.setPersonPropertiesForFlags(UU, pU)
        }
        resetPersonPropertiesForFlags() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var pU;
          null === (pU = this.featureFlags) || void 0 === pU || pU.resetPersonPropertiesForFlags(UU)
        }
        setGroupPropertiesForFlags(UU) {
          let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var aU;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (aU = this.featureFlags) || void 0 === aU || aU.setGroupPropertiesForFlags(UU, pU))
        }
        resetGroupPropertiesForFlags(UU) {
          var pU;
          null === (pU = this.featureFlags) || void 0 === pU || pU.resetGroupPropertiesForFlags(UU)
        }
        reset(UU) {
          const pU = za(UU) ? UU : null == UU ? void 0 : UU.resetDeviceID,
            aU = za(UU) || null == UU ? void 0 : UU.bootstrap;
          this._reset(pU, !1, aU)
        }
        _reset(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            aU = arguments.length > 2 ? arguments[2] : void 0;
          var EU, cU, XU, dU, HU, sU;
          if (Sd.info("reset"), !this.__loaded) return Sd.uninitializedWarning("posthog.reset");
          const hU = null == aU ? void 0 : aU.sessionID;
          this.config.bootstrap = aU || (null === (EU = this._originalUserConfig) || void 0 === EU ? void 0 : EU.bootstrap) || {}, null === (cU = this.featureFlags) || void 0 === cU || null === (XU = cU.updateConfig) || void 0 === XU || XU.call(cU, this.config, this._shouldDisableFlags());
          const DU = this.get_property(lU),
            vU = this.get_property(RU),
            AU = this.get_property(tU);
          null === (dU = this.sessionRecording) || void 0 === dU || dU.flushBeforeIdentityReset();
          const nU = this.is_capturing();
          pU || this.consent.reset(), pU || !nU || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const MU = null === (HU = this.persistence) || void 0 === HU || null === (sU = HU._beginCookieSyncSuppression) || void 0 === sU ? void 0 : sU.call(HU),
            KU = this._isConsentTransition;
          this._isConsentTransition = KU || pU;
          let VU = !1;
          try {
            var bU, CU, rU, TU, fU, WU, qU, FU, PU, IU, ZU, xU, zU;
            if (null === (bU = this.persistence) || void 0 === bU || bU.clear(), null === (CU = this.sessionPersistence) || void 0 === CU || CU.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), la(AU) || null === (IU = this.persistence) || void 0 === IU || IU.register({
                $session_recording_remote_config: AU
              }), null === (rU = this.surveys) || void 0 === rU || rU.reset(), null === (TU = this.featureFlags) || void 0 === TU || TU.reset(), null === (fU = this.conversations) || void 0 === fU || fU.reset(), null === (WU = this.logs) || void 0 === WU || WU.reset(), null === (qU = this.metrics) || void 0 === qU || qU.reset(), null === (FU = this.persistence) || void 0 === FU || FU.set_property("$user_state", "anonymous"), null === (PU = this.sessionManager) || void 0 === PU || PU.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Rp,
              $device_id: null
            }, "");
            else {
              const pU = this.config.get_device_id(dH());
              this.register_once({
                distinct_id: pU,
                $device_id: UU ? pU : DU
              }, ""), UU || la(vU) || this.register({
                [RU]: vU
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), aU && (aU.distinctID && !this._inCookielessMode() && (null === (zU = this.persistence) || void 0 === zU || zU.set_property("$user_state", aU.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: aU.distinctID
              })), null === (ZU = this.featureFlags) || void 0 === ZU || ZU.initialize(), !Ia(hU) && !(null === (xU = this.sessionManager) || void 0 === xU ? void 0 : xU.setBootstrapSessionId(hU, !0)))) {
              const UU = rc({}, aU);
              delete UU.sessionID, this.config.bootstrap = UU
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, VU = !0
          } finally {
            var BU, uU;
            this._isConsentTransition = KU, MU && (null === (BU = this.persistence) || void 0 === BU || null === (uU = BU._endCookieSyncSuppression) || void 0 === uU || uU.call(BU, VU))
          }
          this.reloadFeatureFlags()
        }
        shutdown(UU) {
          var pU = this;
          return ta((function*() {
            if (!pU.__loaded) return void Sd.uninitializedWarning("posthog.shutdown");
            pU._isShutdown = !0, clearTimeout(pU._extensionInitTimeout), pU._extensionInitTimeout = void 0;
            const UU = pU._featureFlagsReloadingUnsubscribe;
            pU._featureFlagsReloadingUnsubscribe = void 0;
            for (const aU of [() => {
                var UU;
                return null === (UU = pU.sessionRecording) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = pU.logs) || void 0 === UU ? void 0 : UU.flushLogs("sendBeacon")
              }, () => {
                var UU;
                return null === (UU = pU.metrics) || void 0 === UU ? void 0 : UU.flush("sendBeacon")
              }, () => {
                var UU;
                return null === (UU = pU.metrics) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = pU.logs) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = pU.surveys) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = pU.autocapture) || void 0 === UU ? void 0 : UU.dispose()
              }, () => null == UU ? void 0 : UU(), () => {
                var UU;
                return null === (UU = pU._requestQueue) || void 0 === UU ? void 0 : UU.unload()
              }, () => {
                var UU;
                return null === (UU = pU._retryQueue) || void 0 === UU ? void 0 : UU.unload()
              }, () => {
                var UU;
                return null === (UU = pU.featureFlags) || void 0 === UU ? void 0 : UU.destroy()
              }, () => {
                var UU;
                return null === (UU = pU.persistence) || void 0 === UU ? void 0 : UU.destroy()
              }, () => {
                var UU;
                return null === (UU = pU.sessionPersistence) || void 0 === UU ? void 0 : UU.destroy()
              }]) try {
              const UU = aU();
              UU && fa(UU.then) && UU.then(void 0, (UU => {
                Sd.error("Error during shutdown", UU)
              }))
            } catch (UU) {
              Sd.error("Error during shutdown", UU)
            }
          }))()
        }
        setIdentity(UU, pU) {
          var aU;
          delete this.config.identity_claims, this.config.identity_distinct_id = UU, this.config.identity_hash = pU, this.alias(UU), null === (aU = this.conversations) || void 0 === aU || aU._onIdentityChanged()
        }
        clearIdentity() {
          var UU;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (UU = this.conversations) || void 0 === UU || UU._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var UU, pU;
          return null !== (UU = null === (pU = this.sessionManager) || void 0 === pU ? void 0 : pU.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== UU ? UU : ""
        }
        get_session_replay_url(UU) {
          if (!this.sessionManager) return "";
          const {
            sessionId: pU,
            sessionStartTimestamp: aU
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let EU = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${pU}`);
          if ((null == UU ? void 0 : UU.withTimestamp) && aU) {
            var cU;
            const pU = null !== (cU = UU.timestampLookBack) && void 0 !== cU ? cU : 10;
            if (!aU) return EU;
            EU += `?t=${Math.max(Math.floor(((new Date).getTime()-aU)/1e3)-pU,0)}`
          }
          return EU
        }
        alias(UU, pU) {
          return UU === this.get_property("$people_distinct_id") ? (Sd.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (la(pU) && (pU = this.get_distinct_id()), UU !== pU ? (this._register_single(FU, UU), this.capture("$create_alias", {
            alias: UU,
            distinct_id: pU
          })) : (Sd.warn("alias matches current distinct_id - skipping api call."), this.identify(UU), -1)) : void 0
        }
        set_config(UU) {
          const pU = rc({}, this.config);
          if (Wa(UU)) {
            var aU, EU, cU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU;
            td(this.config, gv(UU));
            const fU = this._is_persistence_disabled();
            if (this.persistence) {
              const UU = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var bU, CU;
              if (UU && this.sessionPersistence !== this.persistence && (null === (bU = this.sessionPersistence) || void 0 === bU || bU.remove(), null === (CU = this.sessionPersistence) || void 0 === CU || CU.destroy()), this.persistence.update_config(this.config, pU, fU), UU) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new fh(rc(rc({}, this.config), {}, {
                persistence: "sessionStorage"
              }), fU, !1);
              else {
                var rU;
                null === (rU = this.sessionPersistence) || void 0 === rU || rU.update_config(rc(rc({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), rc(rc({}, pU), {}, {
                  persistence: "sessionStorage"
                }), fU)
              }
            }
            const WU = this._checkLocalStorageForDebug(this.config.debug);
            var TU;
            za(WU) && (this.config.debug = WU), za(this.config.debug) && (this.config.debug ? (XU.DEBUG = !0, nH._is_supported() && nH._set("ph_debug", !0), Sd.info("set_config", {
              config: UU,
              oldConfig: pU,
              newConfig: rc({}, this.config)
            })) : (XU.DEBUG = !1, nH._is_supported() && nH._remove("ph_debug"))), null === (aU = this.featureFlags) || void 0 === aU || null === (EU = aU.updateConfig) || void 0 === EU || EU.call(aU, this.config, this._shouldDisableFlags()), null === (cU = this.exceptionObserver) || void 0 === cU || cU.onConfigChange(), null === (dU = this.exceptions) || void 0 === dU || dU.onConfigChange(), null === (HU = this.metrics) || void 0 === HU || HU.onConfigChange(), null === (sU = this.webMCP) || void 0 === sU || sU.startIfEnabled(), null === (hU = this.sessionRecording) || void 0 === hU || hU.startIfEnabledOrStop(), null === (DU = this.tracingHeaders) || void 0 === DU || DU.startIfEnabledOrStop(), null === (vU = this.autocapture) || void 0 === vU || vU.startIfEnabled(), null === (AU = this.heatmaps) || void 0 === AU || AU.startIfEnabled(), ("capture_pageview" in UU || "disable_capture_url_hashes" in UU) && (null === (TU = this.historyAutocapture) || void 0 === TU || TU.startIfEnabledOrStop()), null === (nU = this.exceptionObserver) || void 0 === nU || nU.startIfEnabledOrStop(), null === (MU = this.deadClicksAutocapture) || void 0 === MU || MU.startIfEnabledOrStop(), null === (KU = this.surveys) || void 0 === KU || KU.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (VU = this.externalIntegrations) || void 0 === VU || VU.startIfEnabledOrStop(), !pU.segment && this.config.segment && this.persistence && Fs(this, Bv, !1)
          }
        }
        _overrideSDKInfo(UU, pU) {
          XU.LIB_NAME = UU, XU.LIB_VERSION = pU
        }
        startSessionRecording(UU) {
          const pU = !0 === UU,
            aU = {
              sampling: pU || !!(null == UU ? void 0 : UU.sampling),
              linked_flag: pU || !!(null == UU ? void 0 : UU.linked_flag),
              url_trigger: pU || !!(null == UU ? void 0 : UU.url_trigger),
              event_trigger: pU || !!(null == UU ? void 0 : UU.event_trigger)
            };
          var EU, cU, XU, dU, HU;
          Object.values(aU).some(Boolean) && (null === (EU = this.sessionManager) || void 0 === EU || EU.checkAndGetSessionAndWindowId(), aU.sampling && (null === (cU = this.sessionRecording) || void 0 === cU || cU.overrideSampling()), aU.linked_flag && (null === (XU = this.sessionRecording) || void 0 === XU || XU.overrideLinkedFlag()), aU.url_trigger && (null === (dU = this.sessionRecording) || void 0 === dU || dU.overrideTrigger("url")), aU.event_trigger && (null === (HU = this.sessionRecording) || void 0 === HU || HU.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var UU;
          return !!(null === (UU = this.sessionRecording) || void 0 === UU ? void 0 : UU.started)
        }
        captureException(UU, pU) {
          try {
            if (!this.exceptions) return;
            const aU = this.exceptions.buildProperties(UU, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(rc(rc({}, aU), pU))
          } catch (UU) {
            return
          }
        }
        addExceptionStep(UU, pU) {
          var aU;
          null === (aU = this.exceptions) || void 0 === aU || aU.addExceptionStep(UU, pU)
        }
        captureLog(UU) {
          var pU;
          null === (pU = this.logs) || void 0 === pU || pU.captureLog(UU)
        }
        get logger() {
          var pU, aU;
          return null !== (pU = null === (aU = this.logs) || void 0 === aU ? void 0 : aU.logger) && void 0 !== pU ? pU : UU._noopLogger
        }
        startExceptionAutocapture(UU) {
          this.set_config({
            capture_exceptions: null == UU || UU
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(UU) {
          var pU, aU;
          return null !== (pU = null === (aU = this.toolbar) || void 0 === aU ? void 0 : aU.loadToolbar(UU)) && void 0 !== pU && pU
        }
        get_property(UU) {
          var pU;
          return null === (pU = this.persistence) || void 0 === pU ? void 0 : pU.props[UU]
        }
        getSessionProperty(UU) {
          var pU;
          return null === (pU = this.sessionPersistence) || void 0 === pU ? void 0 : pU.props[UU]
        }
        toString() {
          var UU;
          let pU = null !== (UU = this.config.name) && void 0 !== UU ? UU : Jv;
          return pU !== Jv && (pU = "posthog." + pU), pU
        }
        _isIdentified() {
          var UU, pU;
          return "identified" === (null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.get_property("$user_state")) || "identified" === (null === (pU = this.sessionPersistence) || void 0 === pU ? void 0 : pU.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var UU, pU;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && qa(this.getGroups()) && !(null === (UU = this.persistence) || void 0 === UU || null === (UU = UU.props) || void 0 === UU ? void 0 : UU.__alias) && !(null === (pU = this.persistence) || void 0 === pU || null === (pU = pU.props) || void 0 === pU ? void 0 : pU.$epp))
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
        _requirePersonProcessing(UU) {
          return "never" === this.config.person_profiles ? (Sd.error(UU + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(lp, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const UU = this.consent.isOptedOut();
          return this.config.disable_persistence || UU && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var UU, pU;
          const aU = this._is_persistence_disabled();
          var EU, cU, XU;
          return this.is_capturing() || null === (EU = this.logs) || void 0 === EU || EU._onOptOut(), (null === (UU = this.persistence) || void 0 === UU ? void 0 : UU._disabled) !== aU && (null === (cU = this.persistence) || void 0 === cU || cU.set_disabled(aU)), (null === (pU = this.sessionPersistence) || void 0 === pU ? void 0 : pU._disabled) !== aU && (null === (XU = this.sessionPersistence) || void 0 === XU || XU.set_disabled(aU)), this._persistSessionRegisteredPropKeys(), aU
        }
        opt_in_capturing(pU) {
          var aU;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var EU, cU, XU, dU, HU, sU;
              null === (EU = this.sessionRecording) || void 0 === EU || EU.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (cU = this.sessionManager) || void 0 === cU || cU.destroy(), null === (XU = this.pageViewManager) || void 0 === XU || XU.destroy(), this.sessionManager = new av(this), this.pageViewManager = new xs(this), this.persistence && (this.sessionPropsManager = new wD(this, this.sessionManager, this.persistence));
              const pU = null !== (dU = null === (HU = this.config.__extensionClasses) || void 0 === HU ? void 0 : HU.sessionRecording) && void 0 !== dU ? dU : null === (sU = UU.__defaultExtensionClasses) || void 0 === sU ? void 0 : sU.sessionRecording;
              var hU, DU;
              pU && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new pU(this)), this._lastRemoteConfig && (null === (hU = this.sessionRecording) || void 0 === hU || null === (DU = hU.onRemoteConfig) || void 0 === DU || DU.call(hU, this._lastRemoteConfig)))
            }
            var vU, AU;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (aU = this.sessionRecording) || void 0 === aU || aU.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (vU = this.surveys) || void 0 === vU || vU.loadIfEnabled()), (la(null == pU ? void 0 : pU.captureEventName) || (null == pU ? void 0 : pU.captureEventName)) && this.capture(null !== (AU = null == pU ? void 0 : pU.captureEventName) && void 0 !== AU ? AU : "$opt_in", null == pU ? void 0 : pU.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Sd.warn(uv)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Sd.warn(uv)
        }
        _enterCookielessMode() {
          var UU, pU;
          const aU = this.sessionRecording;
          null == aU || aU.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Rp,
            $device_id: null
          }), this._removeExtension(aU), this.sessionRecording = void 0, null === (UU = this.sessionManager) || void 0 === UU || UU.destroy(), null === (pU = this.pageViewManager) || void 0 === pU || pU.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const UU = this.consent.consent;
          return 1 === UU ? "granted" : 0 === UU ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Op ? Ev(Op, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          Ua && ("visible" === Ua.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(yp, {
            title: Ua.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (Ua.removeEventListener(fU, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), wd(Ua, fU, this._visibilityStateListener)))
        }
        debug(UU) {
          !1 === UU ? (null == mp || mp.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == mp || mp.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const UU = this._originalUserConfig || {};
          return "advanced_disable_flags" in UU ? !!UU.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Sd.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(UU, pU, aU, EU, cU) {
            const XU = pU in UU && !Ia(UU[pU]),
              dU = aU in UU && !Ia(UU[aU]);
            return XU ? UU[pU] : !!dU && (cU && cU.warn(`Config field '${aU}' is deprecated. Please use '${pU}' instead. The old field will be removed in a future major version.`), UU[aU])
          }(UU, "advanced_disable_flags", "advanced_disable_decide", 0, Sd)
        }
        _runBeforeSend(UU) {
          var pU;
          if (Ia(this.config.before_send)) return UU;
          const aU = Object.keys(null !== (pU = UU.properties) && void 0 !== pU ? pU : {}).filter(ua),
            EU = Ta(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let cU = UU;
          for (const XU of EU) try {
            if (cU = XU(cU), Ia(cU)) {
              const pU = `Event '${UU.event}' was rejected in beforeSend function`;
              return Ba(UU.event) ? Sd.warn(`${pU}. This can cause unexpected behavior.`) : Sd.info(pU), null
            }
            cU.properties && !qa(cU.properties) || Sd.warn(`Event '${UU.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (pU) {
            return Sd.error(`Error in beforeSend function for event '${UU.event}':`, pU), null
          }
          for (const XU of aU)
            if (cU.properties && Ia(cU.properties[XU])) return Sd.warn(`Event '${UU.event}' had its '${XU}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return cU
        }
        getPageViewId() {
          var UU;
          return null === (UU = this.pageViewManager._currentPageview) || void 0 === UU ? void 0 : UU.pageViewId
        }
        captureTraceFeedback(UU, pU) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(UU),
            $ai_feedback_text: pU
          })
        }
        captureTraceMetric(UU, pU, aU) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(UU),
            $ai_metric_name: pU,
            $ai_metric_value: String(aU)
          })
        }
        _checkLocalStorageForDebug(UU) {
          const pU = za(UU) && !UU,
            aU = nH._is_supported() && "true" === nH._get("ph_debug");
          return !pU && (!!aU || UU)
        }
      };
    wv.__defaultExtensionClasses = {}, wv._noopLogger = (() => {
        const UU = () => {};
        return {
          trace: UU,
          debug: UU,
          info: UU,
          warn: UU,
          error: UU,
          fatal: UU
        }
      })(),
      function(UU, pU) {
        for (let aU = 0; pU.length > aU; aU++) UU.prototype[pU[aU]] = yd(UU.prototype[pU[aU]])
      }(wv, ["identify"]);
    var Ov = class {
      constructor(UU) {
        this.disabled = !1 === UU;
        const pU = Wa(UU) ? UU : {};
        this.thresholdPx = pU.threshold_px || 30, this.timeoutMs = pU.timeout_ms || 1e3, this.clickCount = pU.click_count || 3, this.clicks = []
      }
      isRageClick(UU, pU, aU) {
        if (this.disabled) return !1;
        const EU = this.clicks[this.clicks.length - 1];
        if (EU && Math.abs(UU - EU.x) + Math.abs(pU - EU.y) < this.thresholdPx && this.timeoutMs > aU - EU.timestamp) {
          if (this.clicks.push({
              x: UU,
              y: pU,
              timestamp: aU
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: UU,
          y: pU,
          timestamp: aU
        }];
        return !1
      }
    };
    const UA = "$copy_autocapture",
      pA = jd("[AutoCapture]");

    function aA(UU, pU) {
      return pU.length > UU ? pU.slice(0, UU) + "..." : pU
    }

    function EA(UU) {
      if (UU.previousElementSibling) return UU.previousElementSibling;
      let pU = UU;
      do {
        pU = pU.previousSibling
      } while (pU && !zH(pU));
      return pU
    }

    function cA(UU, pU) {
      let {
        e: aU,
        maskAllElementAttributes: EU,
        maskAllText: cU,
        elementAttributeIgnoreList: XU,
        elementsChainAsString: dU,
        disableCaptureUrlHashes: HU
      } = pU;
      var sU, hU;
      if (!zH(UU)) return {
        props: {}
      };
      const DU = [UU],
        vU = new Set([UU]);
      let AU = UU;
      for (; AU.parentNode && !BH(AU, "body") && 1e3 > DU.length;)
        if (YH(AU.parentNode)) {
          const UU = AU.parentNode.host;
          if (vU.has(UU)) break;
          vU.add(UU), DU.push(UU), AU = UU
        } else {
          if (!zH(AU.parentNode)) break;
          if (vU.has(AU.parentNode)) break;
          vU.add(AU.parentNode), DU.push(AU.parentNode), AU = AU.parentNode
        } const nU = "click" === aU.type && "http://www.w3.org/2000/svg" === UU.namespaceURI ? DU.findIndex((UU => BH(UU, "button") || BH(UU, "a"))) : -1;
      nU > 0 && (cU = cU || DU.slice(0, nU + 1).some((UU => !Hs(UU) || ss(UU))));
      const MU = [],
        KU = {};
      let VU, bU = !1,
        CU = !1;
      if (Qd(DU, (UU => {
          const pU = Hs(UU);
          if (BH(UU, "a") && !EU && !(null == XU ? void 0 : XU.includes("href"))) {
            const aU = UU.getAttribute("href");
            bU = !!(pU && aU && Vs(aU)) && (HU ? vc(aU) : aU)
          }
          na(GH(UU), "ph-no-capture") && (CU = !0), MU.push(function(UU, pU, aU, EU) {
            let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            const XU = UU.tagName.toLowerCase(),
              dU = {
                tag_name: XU
              };
            eH.indexOf(XU) > -1 && !aU && (dU.$el_text = "a" === XU.toLowerCase() || "button" === XU.toLowerCase() ? aA(1024, bs(UU)) : aA(1024, iH(UU)));
            const HU = GH(UU);
            pU || (null == EU ? void 0 : EU.includes("class")) || 0 >= HU.length || (dU.classes = HU.filter((function(UU) {
              return "" !== UU
            }))), Qd(UU.attributes, (function(aU) {
              var XU;
              if ((!ss(UU) || -1 !== ["name", "id", "class", "aria-label"].indexOf(aU.name)) && !(null == EU ? void 0 : EU.includes(aU.name)) && !pU && Vs(aU.value) && (!Ra(XU = aU.name) || "_ngcontent" !== XU.substring(0, 10) && "_nghost" !== XU.substring(0, 7))) {
                let UU = aU.value;
                "class" === aU.name && (UU = NH(UU).join(" ")), dU["attr__" + aU.name] = aA(1024, "href" === aU.name && cU ? vc(UU) : UU)
              }
            }));
            let sU = 1,
              hU = 1,
              DU = UU;
            for (; DU = EA(DU);) sU++, DU.tagName === UU.tagName && hU++;
            return dU.nth_child = sU, dU.nth_of_type = hU, dU
          }(UU, EU, cU, XU, HU)), Qd(function(UU) {
            if (!Hs(UU)) return {};
            const pU = {};
            return Qd(UU.attributes, (function(UU) {
              if (UU.name && 0 === UU.name.indexOf("data-ph-capture-attribute")) {
                const aU = UU.name.replace("data-ph-capture-attribute-", ""),
                  EU = UU.value;
                aU && EU && Vs(EU) && (pU[aU] = EU)
              }
            })), pU
          }(UU), ((UU, pU) => {
            ({}).hasOwnProperty.call(KU, pU) || (KU[pU] = UU)
          }))
        })), CU) return {
        props: {},
        explicitNoCapture: CU
      };
      if (nU > 0 && (UU = DU[nU], MU.splice(0, nU)), cU || (MU[0].$el_text = BH(UU, "a") || BH(UU, "button") ? bs(UU) : iH(UU)), bU) {
        var rU, TU;
        MU[0].attr__href = bU;
        const UU = null === (rU = Qs(bU)) || void 0 === rU ? void 0 : rU.host,
          pU = null == mp || null === (TU = mp.location) || void 0 === TU ? void 0 : TU.host;
        UU && pU && UU !== pU && (VU = bU)
      }
      return {
        props: td((WU = aU.type, {
          $event_type: WU,
          $ce_version: 1
        }), dU ? {} : {
          $elements: MU
        }, {
          $elements_chain: (fU = MU, Ta(fU) ? function(UU) {
            return UU.map((UU => {
              var pU, aU;
              let EU = "";
              if (UU.tag_name && (EU += UU.tag_name), UU.attr_class) {
                UU.attr_class.sort();
                for (const pU of UU.attr_class) EU += `.${pU.replace(/"/g,"")}`
              }
              const cU = rc(rc(rc(rc({}, UU.text ? {
                  text: UU.text
                } : {}), {}, {
                  "nth-child": null !== (pU = UU.nth_child) && void 0 !== pU ? pU : 0,
                  "nth-of-type": null !== (aU = UU.nth_of_type) && void 0 !== aU ? aU : 0
                }, UU.href ? {
                  href: UU.href
                } : {}), UU.attr_id ? {
                  attr_id: UU.attr_id
                } : {}), UU.attributes),
                XU = {};
              return Jd(cU).sort(((UU, pU) => {
                let [aU] = UU, [EU] = pU;
                return function(UU, pU) {
                  return pU > UU ? -1 : UU > pU ? 1 : 0
                }(aU, EU)
              })).forEach((UU => {
                let [pU, aU] = UU;
                return XU[rs(pU.toString())] = rs(aU.toString())
              })), EU += ":", EU += Jd(XU).map((UU => {
                let [pU, aU] = UU;
                return `${pU}="${aU}"`
              })).join(""), EU
            })).join(";")
          }(function(UU) {
            return UU.map((UU => {
              var pU, aU;
              const EU = {
                text: null === (pU = UU.$el_text) || void 0 === pU ? void 0 : pU.slice(0, 400),
                tag_name: UU.tag_name,
                href: null === (aU = UU.attr__href) || void 0 === aU ? void 0 : aU.slice(0, 2048),
                attr_class: Ts(UU),
                attr_id: UU.attr__id,
                nth_child: UU.nth_child,
                nth_of_type: UU.nth_of_type,
                attributes: {}
              };
              return Jd(UU).filter((UU => {
                let [pU] = UU;
                return 0 === pU.indexOf("attr__")
              })).forEach((UU => {
                let [pU, aU] = UU;
                return EU.attributes[pU] = aU
              })), EU
            }))
          }(fU)) : "")
        }, (null === (sU = MU[0]) || void 0 === sU ? void 0 : sU.$el_text) ? {
          $el_text: null === (hU = MU[0]) || void 0 === hU ? void 0 : hU.$el_text
        } : {}, VU && "click" === aU.type ? {
          $external_click_url: VU
        } : {}, KU),
        target: UU
      };
      var fU, WU
    }
    var XA = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(UU) {
          var pU;
          if (!Hs(UU)) return !0;
          const aU = null !== (pU = this._refreshConfig().css_selector_ignorelist) && void 0 !== pU ? pU : yH,
            EU = new Set;
          let cU = UU;
          for (; cU;) {
            if (EU.size >= 1e3 || EU.has(cU)) return !0;
            EU.add(cU);
            const UU = cU,
              pU = GH(UU);
            if (na(pU, "ph-no-capture") || na(pU, "ph-sensitive") || ss(UU) || aU.some((pU => QH(UU, pU)))) return !0;
            const XU = cU.parentNode;
            cU = YH(XU) ? XU.host : XU && zH(XU) ? XU : null
          }
          return !1
        }
        _trackPointer(UU) {
          if (!this.isEnabled || "pointercancel" === UU.type) return void this._clearPointer();
          if ("pointerdown" === UU.type) {
            this._clearPointer();
            const aU = jH(UU);
            var pU;
            return void(UU.isPrimary && 0 === UU.button && !UU.ctrlKey && aU && zH(aU) && (this._pointerDown = {
              target: aU,
              excluded: this._isExcludedPointerTarget(aU),
              id: UU.pointerId,
              x: UU.clientX,
              y: UU.clientY,
              released: !1,
              distinctId: null === (pU = this._client) || void 0 === pU ? void 0 : pU.distinctId
            }))
          }
          const aU = this._pointerDown;
          aU && (UU.pointerId !== aU.id || Math.abs(UU.clientX - aU.x) > 5 || Math.abs(UU.clientY - aU.y) > 5 ? this._clearPointer() : "pointerup" === UU.type && (aU.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(UU) {
          var pU;
          const aU = this._pointerDown;
          this._clearPointer();
          const EU = jH(UU);
          if ((null == aU ? void 0 : aU.released) && aU.target.isConnected && aU.distinctId === (null === (pU = this._client) || void 0 === pU ? void 0 : pU.distinctId) && UU.pointerId === aU.id && (UU.detail > 0 || "touch" === UU.pointerType || "pen" === UU.pointerType) && 0 === UU.button && 5 >= Math.abs(UU.clientX - aU.x) && 5 >= Math.abs(UU.clientY - aU.y) && EU && (BH(EU, "html") || BH(EU, "body"))) {
            var cU;
            if (aU.excluded) return null;
            const UU = null !== (cU = this._refreshConfig().css_selector_ignorelist) && void 0 !== cU ? cU : yH;
            return [EU, null == Ua ? void 0 : Ua.documentElement, null == Ua ? void 0 : Ua.body].some((pU => {
              if (!pU) return !1;
              const aU = GH(pU);
              return na(aU, "ph-no-capture") || na(aU, "ph-sensitive") || !Hs(pU) || ss(pU) || UU.some((UU => QH(pU, UU)))
            })) ? null : aU.target
          }
        }
        constructor(UU) {
          this._configSource = UU, this.name = lv, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Ov(this._config.rageclick), this._elementSelectors = null
        }
        setup(UU) {
          this._compileUrlPatterns(), this._client = UU;
          const pU = UU.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? pU.dispose() : (this._remoteConfigSubscription = pU, this.startIfEnabled())
        }
        dispose() {
          var UU;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var UU, pU;
          return this._refreshConfig(), this._config.url_allowlist = null === (UU = this._config.url_allowlist) || void 0 === UU ? void 0 : UU.map((UU => new RegExp(UU))), this._config.url_ignorelist = null === (pU = this._config.url_ignorelist) || void 0 === pU ? void 0 : pU.map((UU => new RegExp(UU))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void pA.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!mp || !Ua) return;
          const UU = this._domEventHandler = UU => {
            UU = UU || (null == mp ? void 0 : mp.event);
            try {
              if ("blur" === UU.type) return void this._clearPointer();
              if (0 === UU.type.indexOf("pointer")) return void this._trackPointer(UU);
              const pU = "click" === UU.type ? this._recoverClickTarget(UU) : void 0;
              if (Pa(pU)) return;
              this._captureEvent(UU, "$autocapture", pU)
            } catch (UU) {
              pA.error("Failed to capture event", UU)
            }
          };
          if (wd(mp, "blur", UU), wd(Ua, "submit", UU, {
              capture: !0
            }), wd(Ua, "change", UU, {
              capture: !0
            }), wd(Ua, "click", UU, {
              capture: !0
            }), Qd(["pointerdown", "pointermove", "pointerup", "pointercancel"], (pU => {
              wd(Ua, pU, UU, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const UU = this._copiedTextHandler = UU => {
              UU = UU || (null == mp ? void 0 : mp.event);
              try {
                this._captureEvent(UU, UA)
              } catch (UU) {
                pA.error("Failed to capture clipboard event", UU)
              }
            };
            wd(Ua, "copy", UU, {
              capture: !0
            }), wd(Ua, "cut", UU, {
              capture: !0
            }), wd(Ua, "paste", UU, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == mp || mp.removeEventListener("blur", this._domEventHandler), Qd(["pointerdown", "pointermove", "pointerup", "pointercancel"], (UU => {
            null == Ua || Ua.removeEventListener(UU, this._domEventHandler, !0)
          })), null == Ua || Ua.removeEventListener("submit", this._domEventHandler, !0), null == Ua || Ua.removeEventListener("change", this._domEventHandler, !0), null == Ua || Ua.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == Ua || Ua.removeEventListener("copy", this._copiedTextHandler, !0), null == Ua || Ua.removeEventListener("cut", this._copiedTextHandler, !0), null == Ua || Ua.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(UU) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !UU.ok) return void this.startIfEnabled();
          const pU = UU.config;
          pU.elementsChainAsString && (this._elementsChainAsString = pU.elementsChainAsString);
          const aU = pU.autocapture_opt_out;
          var EU;
          za(aU) && (null === (EU = this._client) || void 0 === EU || EU.kv.set("$autocapture_disabled_server_side", aU), this._isDisabledServerSide = aU), this.startIfEnabled()
        }
        setElementSelectors(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          UU.size ? this._elementSelectorsByOwner.set(pU, new Set(UU)) : this._elementSelectorsByOwner.delete(pU);
          const aU = new Set;
          this._elementSelectorsByOwner.forEach((UU => {
            UU.forEach((UU => aU.add(UU)))
          })), this._elementSelectors = aU
        }
        getElementSelectors(UU, pU) {
          var aU;
          const EU = [];
          return null === (aU = this._elementSelectors) || void 0 === aU || aU.forEach((aU => {
            const cU = null == Ua ? void 0 : Ua.querySelectorAll(aU);
            null == cU || cU.forEach((cU => {
              UU !== cU && pU !== cU || na(EU, aU) || EU.push(aU)
            }))
          })), EU
        }
        get isEnabled() {
          var UU, pU;
          if (this._disposed) return !1;
          const aU = null === (UU = this._client) || void 0 === UU ? void 0 : UU.kv.get(uU),
            EU = this._isDisabledServerSide,
            cU = this._refreshConfig();
          if (!cU.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const XU = cU.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Pa(EU) && !za(aU) && !XU) return !1;
          const dU = null !== (pU = this._isDisabledServerSide) && void 0 !== pU ? pU : !!aU;
          return !!cU.enabled && !dU
        }
        _captureEvent(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            aU = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let EU = aU || jH(UU);
          uH(EU) && (EU = EU.parentNode || null);
          const cU = this._compileUrlPatterns();
          var XU;
          "$autocapture" === pU && "click" === UU.type && UU instanceof MouseEvent && cU.rageclick && (null === (XU = this.rageclicks) || void 0 === XU ? void 0 : XU.isRageClick(UU.clientX, UU.clientY, UU.timeStamp || (new Date).getTime())) && cs(EU, cU.rageclick) && this._captureEvent(UU, "$rageclick", aU);
          const dU = pU === UA,
            HU = dU ? rc(rc({}, cU), {}, {
              dom_event_allowlist: void 0
            }) : cU;
          if (EU && function(UU, pU, aU, EU, cU, XU) {
              var dU;
              if (!mp || Xs(UU)) return !1;
              if ((null == aU ? void 0 : aU.url_allowlist) && !LH(aU.url_allowlist, XU)) return !1;
              if ((null == aU ? void 0 : aU.url_ignorelist) && LH(aU.url_ignorelist, XU)) return !1;
              if (null == aU ? void 0 : aU.dom_event_allowlist) {
                const UU = aU.dom_event_allowlist;
                if (UU && !UU.some((UU => pU.type === UU))) return !1
              }
              const {
                parentIsUsefulElement: HU,
                targetElementList: sU
              } = ds(UU, EU);
              if (! function(UU, pU) {
                  const aU = null == pU ? void 0 : pU.element_allowlist;
                  if (la(aU)) return !0;
                  for (const EU of UU)
                    if (aU.some((UU => EU.tagName.toLowerCase() === UU))) return !0;
                  return !1
                }(sU, aU)) return !1;
              if (!tH(sU, null == aU ? void 0 : aU.css_selector_allowlist)) return !1;
              if (tH(sU, null !== (dU = null == aU ? void 0 : aU.css_selector_ignorelist) && void 0 !== dU ? dU : yH)) return !1;
              try {
                const aU = mp.getComputedStyle(UU);
                if (aU && "pointer" === aU.getPropertyValue("cursor") && "click" === pU.type) return !0
              } catch (UU) {}
              const hU = UU.tagName.toLowerCase();
              switch (hU) {
                case "html":
                  return !1;
                case "form":
                  return (cU || ["submit"]).indexOf(pU.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (cU || ["change", "click"]).indexOf(pU.type) >= 0;
                default:
                  return HU ? (cU || ["click"]).indexOf(pU.type) >= 0 : (cU || ["click"]).indexOf(pU.type) >= 0 && (eH.indexOf(hU) > -1 || "true" === UU.getAttribute("contenteditable"))
              }
            }(EU, UU, HU, dU, dU ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: cU.getCurrentUrl
              }
            })) {
            var sU;
            const {
              props: aU,
              explicitNoCapture: XU,
              target: dU
            } = cA(EU, {
              e: UU,
              maskAllElementAttributes: cU.maskAllElementAttributes,
              maskAllText: cU.maskAllText,
              elementAttributeIgnoreList: cU.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: cU.disableCaptureUrlHashes
            });
            if (XU) return !1;
            const HU = this.getElementSelectors(EU, dU);
            if (HU && HU.length > 0 && (aU.$element_selectors = HU), pU === UA) {
              const pU = UU.type || "clipboard";
              if ("paste" !== pU) {
                var hU, DU;
                const UU = null == mp || null === (hU = mp.getSelection()) || void 0 === hU ? void 0 : hU.toString(),
                  pU = SH(UU);
                if (!pU) return !1;
                aU.$selected_content = pU, aU.$clipboard_text_length = null !== (DU = null == UU ? void 0 : UU.length) && void 0 !== DU ? DU : 0
              }
              aU.$copy_type = pU
            }
            return null === (sU = this._client) || void 0 === sU || sU.capture(pU, aU), !0
          }
        }
        isBrowserSupported() {
          return fa(null == Ua ? void 0 : Ua.querySelectorAll)
        }
      },
      dA = class {
        constructor(UU) {
          this._instance = UU
        }
        refresh(UU) {
          const pU = this._instance.config,
            aU = Wa(pU.autocapture) ? pU.autocapture : void 0;
          UU.enabled = !!pU.autocapture, UU.rageclick = pU.rageclick, UU.maskAllElementAttributes = pU.mask_all_element_attributes, UU.maskAllText = pU.mask_all_text, UU.disableCaptureUrlHashes = pU.disable_capture_url_hashes, UU.getCurrentUrl = pU.get_current_url, UU.remoteRequestsDisabled = this._instance._shouldDisableFlags(), UU.url_allowlist = null == aU ? void 0 : aU.url_allowlist, UU.url_ignorelist = null == aU ? void 0 : aU.url_ignorelist, UU.dom_event_allowlist = null == aU ? void 0 : aU.dom_event_allowlist, UU.element_allowlist = null == aU ? void 0 : aU.element_allowlist, UU.css_selector_allowlist = null == aU ? void 0 : aU.css_selector_allowlist, UU.css_selector_ignorelist = null == aU ? void 0 : aU.css_selector_ignorelist, UU.element_attribute_ignorelist = null == aU ? void 0 : aU.element_attribute_ignorelist, UU.capture_copied_text = null == aU ? void 0 : aU.capture_copied_text
        }
      };
    const HA = jd("[ExceptionAutocapture]"),
      sA = () => {},
      hA = UU => {
        var pU;
        if (fa(UU)) return null !== (pU = UU.__posthog_layer__) && void 0 !== pU ? pU : UU.__rrweb_layer__
      };

    function DA(UU, pU, aU) {
      try {
        if (!(pU in UU)) return sA;
        const EU = {
            next: UU[pU]
          },
          cU = aU((function() {
            for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
            return EU.next.apply(this, pU)
          }));
        return fa(cU) && (cU.prototype = cU.prototype || {}, Object.defineProperties(cU, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: EU
          }
        })), UU[pU] = cU, () => {
          if (UU[pU] === cU) return void(UU[pU] = EU.next);
          let aU = UU[pU],
            XU = hA(aU);
          for (; XU;) {
            if (XU.next === cU) return void(XU.next = EU.next);
            aU = XU.next, XU = hA(aU)
          }
        }
      } catch (UU) {
        return sA
      }
    }
    const vA = jd("[TracingHeaders]"),
      AA = jd("[Web Vitals]"),
      nA = 9e5,
      MA = ["CLS", "FCP", "INP", "LCP"],
      KA = ["INP", "LCP"],
      VA = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      bA = "disabled",
      CA = "lazy_loading",
      rA = jd("[SessionRecording]"),
      TA = [Zp, xp, zp, Bp, Yp, Np, Lp, Gp, Sp],
      fA = jd("[Heatmaps]");

    function WA(UU) {
      return Wa(UU) && "clientX" in UU && "clientY" in UU && Za(UU.clientX) && Za(UU.clientY)
    }
    const qA = jd("[Product Tours]"),
      lA = UU => {
        var pU;
        return !UU.config.disable_product_tours && !!(null === (pU = UU.persistence) || void 0 === pU ? void 0 : pU.get_property(jU))
      },
      RA = ["$set_once", "$set"],
      FA = jd("[SiteApps]"),
      PA = "Error while initializing PostHog app with config id ",
      IA = (UU, pU) => (null == UU ? void 0 : UU.then) ? UU.then(pU) : pU(UU),
      ZA = "SDK is not enabled or survey functionality is not yet loaded",
      xA = "Disabled. Not loading surveys.";
    var zA = class {
      constructor(UU, pU) {
        this._configSource = UU, this._initialClientState = pU, this.name = Pv, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = UU => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!UU.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), bv.warn("Remote config unavailable. Not loading surveys.");
          const pU = UU.config.surveys;
          if (Ia(pU)) return bv.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = za(pU) ? pU : pU.length > 0, bv.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = UU => {
          this._activeMatchingSurveyCallbacks.slice().forEach((pU => this._notifyActiveMatchingSurveyCallback(pU, UU)))
        }
      }
      setup(UU) {
        if (!this._disposed) return this._initializingClient = UU, IA(UU.kv.initialize(), (() => {
          if (this._initializingClient !== UU || this._disposed) return;
          this._initializingClient = void 0, this._client = UU;
          const pU = UU.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? pU.dispose() : (this._remoteConfigSubscription = pU, this.loadIfEnabled())
        }))
      }
      dispose() {
        var UU, pU, aU, EU, cU;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, null === (pU = this._surveyEventReceiver) || void 0 === pU || pU.dispose(), this._surveyEventReceiver = null, null === (aU = this._surveyManager) || void 0 === aU || null === (EU = aU.dispose) || void 0 === EU || EU.call(aU), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((UU => {
          UU.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (cU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === cU || cU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((UU => clearTimeout(UU))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var UU, pU;
        null === (UU = this._surveyManager) || void 0 === UU || null === (pU = UU.clearInMemoryInProgressSurveyState) || void 0 === pU || pU.call(UU);
        try {
          var aU;
          null === (aU = this._surveyEventReceiver) || void 0 === aU || aU.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const UU = [];
          for (let pU = 0; pU < localStorage.length; pU++) {
            const aU = localStorage.key(pU);
            ((null == aU ? void 0 : aU.startsWith("seenSurvey_")) || (null == aU ? void 0 : aU.startsWith("inProgressSurvey_"))) && UU.push(aU)
          }
          UU.forEach((UU => localStorage.removeItem(UU)))
        } catch (UU) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const UU = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void bv.info("Already initializing surveys, skipping...");
        if (UU.disableSurveys) return void bv.info(xA);
        if (UU.cookielessMode && this._configSource.isOptedOut()) return void bv.info("Not loading surveys in cookieless mode without consent.");
        const pU = this._configSource.getExtensions();
        if (!pU) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (la(this._isSurveysEnabled) && !UU.advancedEnableSurveys) return;
        const aU = this._isSurveysEnabled || UU.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const UU = pU.generateSurveys;
          if (UU) return this._completeSurveyInitialization(UU, aU), void(this._isInitializingSurveys = !1);
          const EU = pU.loadExternalDependency;
          if (!EU) return this._handleSurveyLoadError(jp), void(this._isInitializingSurveys = !1);
          EU((UU => {
            try {
              if (this._disposed) return;
              const pU = this._configSource.getExtensions();
              UU || !(null == pU ? void 0 : pU.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", UU) : this._completeSurveyInitialization(pU.generateSurveys, aU)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (UU) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", UU), UU
        }
      }
      _completeSurveyInitialization(UU, pU) {
        var aU, EU;
        if (this._disposed) return;
        this._surveyManager = UU(pU), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const cU = null === (aU = null !== (EU = this._client) && void 0 !== EU ? EU : this._initialClientState) || void 0 === aU ? void 0 : aU.kv.get(dp);
        cU && this._registerEventOrActionBasedSurveys(cU), bv.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(UU, pU) {
        this._surveyInitializationFailed = !0, bv.error(UU, pU), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: UU
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: UU
        })
      }
      onSurveysLoaded(UU) {
        return this._surveyCallbacks.push(UU), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((pU => pU !== UU))
        }
      }
      getSurveys(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var aU;
        const EU = null !== (aU = this._client) && void 0 !== aU ? aU : this._initialClientState;
        if (!EU || this._disposed) return;
        if (this._config.disableSurveys) return bv.info(xA), UU([]);
        const cU = EU.kv.get(dp);
        if (cU && !pU) return UU(cU, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((pU => {
          let {
            surveys: aU,
            context: EU
          } = pU;
          this._disposed || UU(aU, EU)
        })).catch((UU => bv.error("Error in survey callback", UU)));
        const XU = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: EU.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((UU => {
          try {
            return this._handleSurveyResponse(EU, UU)
          } catch (UU) {
            return bv.error("Error processing surveys response", UU), this._handleSurveyResponse(EU, {
              statusCode: 0,
              error: UU
            })
          }
        }), (UU => this._handleSurveyResponse(EU, {
          statusCode: 0,
          error: UU
        })));
        this._getSurveysInFlightPromise = XU;
        const dU = () => {
          this._getSurveysInFlightPromise === XU && (this._getSurveysInFlightPromise = null)
        };
        XU.then((pU => {
          dU(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(pU.context), UU(pU.surveys, pU.context))
        }), dU).catch((UU => bv.error("Error in survey callback", UU)))
      }
      _sendSurveysRequest(UU, pU) {
        const aU = this._client;
        return aU ? aU.sendRequest(UU, pU) : new Promise((UU => UU({
          statusCode: 0,
          error: new Error(ZA)
        })))
      }
      _handleSurveyResponse(UU, pU) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: ZA
          }
        };
        const aU = pU.statusCode;
        if (200 !== aU || !pU.json) {
          const UU = `Surveys API could not be loaded, status: ${aU}`;
          return 0 !== aU ? bv.error(UU) : pU.error || bv.warn(UU), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: UU
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const EU = pU.json.surveys || [];
        return UU.kv.set({
          [dp]: EU,
          [Hp]: Date.now()
        }), this._registerEventOrActionBasedSurveys(EU), {
          surveys: EU,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(UU) {
        var pU;
        const aU = UU.filter((UU => function(UU) {
          return !(!UU.start_date || UU.end_date)
        }(UU) && (dv(UU) || function(UU) {
          var pU;
          return !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length)
        }(UU))));
        null === (pU = this._surveyEventReceiver) || void 0 === pU || pU.replace(aU)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var UU, pU;
        const aU = null === (UU = null !== (pU = this._client) && void 0 !== pU ? pU : this._initialClientState) || void 0 === UU ? void 0 : UU.kv.get(Hp);
        return Za(aU) && Date.now() - aU > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Za(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(UU, pU) {
        var aU;
        const EU = {
          id: UU,
          current_iteration: null !== (aU = null == pU ? void 0 : pU.iteration) && void 0 !== aU ? aU : null
        };
        Cv(EU);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (UU) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(UU) {
        for (const pU of this._surveyCallbacks) try {
          if (!UU.isLoaded) return pU([], UU);
          this.getSurveys(pU)
        } catch (UU) {
          bv.error("Error in survey callback", UU)
        }
      }
      getActiveMatchingSurveys(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Ia(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(UU, pU);
        bv.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(UU) {
        var pU, aU;
        if (this._disposed) return () => {};
        const EU = {
          callback: UU,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(EU), this._startActiveMatchingSurveyConditions();
        const cU = null === (pU = null !== (aU = this._client) && void 0 !== aU ? aU : this._initialClientState) || void 0 === pU ? void 0 : pU.kv.get(dp);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !cU && !Ia(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(EU, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(EU), () => {
          var UU;
          EU.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((UU => UU !== EU)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (UU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === UU || UU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var UU, pU, aU;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (UU = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== UU || (this._activeMatchingSurveyConditionsUnsubscribe = null === (pU = (aU = this._configSource).onMatchingConditionsChanged) || void 0 === pU ? void 0 : pU.call(aU, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(UU, pU) {
        if (this._disposed || !UU.active) return;
        const aU = ++UU.revision,
          EU = EU => {
            if (!this._disposed && UU.active && aU === UU.revision) try {
              const aU = null != pU ? pU : {
                  isLoaded: !0
                },
                cU = JSON.stringify([EU, aU]);
              if (cU === UU.lastResult) return;
              UU.lastResult = cU, UU.callback(EU, aU)
            } catch (UU) {
              bv.error("Error in active matching surveys callback", UU)
            }
          };
        try {
          pU && !pU.isLoaded ? EU([]) : this.getActiveMatchingSurveys(EU)
        } catch (UU) {
          bv.error("Error in active matching surveys callback", UU)
        }
      }
      _getSurveyById(UU) {
        let pU = null;
        return this.getSurveys((aU => {
          var EU;
          pU = null !== (EU = aU.find((pU => pU.id === UU))) && void 0 !== EU ? EU : null
        })), pU
      }
      _checkSurveyEligibility(UU) {
        if (Ia(this._surveyManager)) return {
          eligible: !1,
          reason: ZA
        };
        const pU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        return pU ? this._surveyManager.checkSurveyEligibility(pU) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(UU) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Ia(this._surveyManager)) return {
          eligible: !1,
          reason: ZA
        };
        const pU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        return pU ? this._surveyManager.checkSurveyRenderability(pU) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(UU) {
        if (Ia(this._surveyManager)) return bv.warn("init was not called"), {
          visible: !1,
          disabledReason: ZA
        };
        const pU = this._checkSurveyRenderability(UU);
        return {
          visible: pU.eligible,
          disabledReason: pU.reason
        }
      }
      canRenderSurveyAsync(UU, pU) {
        return Ia(this._surveyManager) ? (bv.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: ZA
        })) : new Promise((aU => {
          this.getSurveys((pU => {
            var EU;
            const cU = null !== (EU = pU.find((pU => pU.id === UU))) && void 0 !== EU ? EU : null;
            if (cU) {
              const UU = this._checkSurveyRenderability(cU);
              aU({
                visible: UU.eligible,
                disabledReason: UU.reason
              })
            } else aU({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), pU)
        }))
      }
      renderSurvey(UU, pU, aU) {
        var EU;
        if (!this._configSource.isCapturing()) return;
        if (Ia(this._surveyManager)) return void bv.warn("init was not called");
        const cU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        if (!(null == cU ? void 0 : cU.id)) return void bv.warn("Survey not found");
        if (!rv.includes(cU.type)) return void bv.warn(`Surveys of type ${cU.type} cannot be rendered in the app`);
        const XU = null == Ua ? void 0 : Ua.querySelector(pU);
        if (XU) {
          if (null === (EU = cU.appearance) || void 0 === EU ? void 0 : EU.surveyPopupDelaySeconds) {
            bv.info(`Rendering survey ${cU.id} with delay of ${cU.appearance.surveyPopupDelaySeconds} seconds`);
            const UU = setTimeout((() => {
              var pU, EU;
              this._renderTimeouts.delete(UU), !this._disposed && this._configSource.isCapturing() && (bv.info(`Rendering survey ${cU.id} with delay of ${null===(pU=cU.appearance)||void 0===pU?void 0:pU.surveyPopupDelaySeconds} seconds`), null === (EU = this._surveyManager) || void 0 === EU || EU.renderSurvey(cU, XU, aU), bv.info(`Survey ${cU.id} rendered`))
            }), 1e3 * cU.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(UU)
          }
          this._surveyManager.renderSurvey(cU, XU, aU)
        } else bv.warn("Survey element not found")
      }
      displaySurvey(UU, pU) {
        var aU;
        if (!this._configSource.isCapturing()) return;
        if (Ia(this._surveyManager)) return void bv.warn("init was not called");
        const EU = this._getSurveyById(UU);
        if (!EU) return void bv.warn("Survey not found");
        let cU = EU;
        if ((null === (aU = EU.appearance) || void 0 === aU ? void 0 : aU.surveyPopupDelaySeconds) && pU.ignoreDelay && (cU = rc(rc({}, EU), {}, {
            appearance: rc(rc({}, EU.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), pU.displayType !== Yh && pU.initialResponses && bv.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === pU.ignoreConditions) {
          const UU = this._checkSurveyEligibility(EU);
          if (!UU.eligible) return void bv.warn("Survey is not eligible to be displayed: ", UU.reason)
        }
        pU.displayType !== Nh ? this._surveyManager.handlePopoverSurvey(cU, pU) : this.renderSurvey(cU, pU.selector, pU.properties)
      }
      cancelPendingSurvey(UU) {
        Ia(this._surveyManager) ? bv.warn("init was not called") : this._surveyManager.cancelSurvey(UU)
      }
      handlePageUnload() {
        var UU, pU;
        null === (UU = this._surveyManager) || void 0 === UU || null === (pU = UU.handlePageUnload) || void 0 === pU || pU.call(UU)
      }
    };

    function BA(UU, pU, aU) {
      if (Ia(UU)) return !1;
      switch (aU) {
        case "exact":
          return UU === pU;
        case "contains": {
          const aU = pU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(aU, "i").test(UU)
        }
        case "regex":
          try {
            return new RegExp(pU).test(UU)
          } catch (UU) {
            return !1
          }
        default:
          return !1
      }
    }
    var uA = class {
        constructor(UU) {
          this._instance = UU, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new OD, this._checkStep = (UU, pU) => this._checkStepEvent(UU, pU) && this._checkStepUrl(UU, pU) && this._checkStepElement(UU, pU) && this._checkStepProperties(UU, pU), this._checkStepEvent = (UU, pU) => !(null == pU ? void 0 : pU.event) || (null == UU ? void 0 : UU.event) === (null == pU ? void 0 : pU.event)
        }
        init() {
          var UU, pU;
          la(null === (UU = this._instance) || void 0 === UU ? void 0 : UU._addCaptureHook) || (this._captureHookUnsubscribe = null === (pU = this._instance) || void 0 === pU ? void 0 : pU._addCaptureHook(((UU, pU) => {
            this.on(UU, pU)
          })))
        }
        dispose() {
          var UU, pU;
          null === (UU = this._captureHookUnsubscribe) || void 0 === UU || UU.call(this), this._captureHookUnsubscribe = void 0, null === (pU = this._instance) || void 0 === pU || null === (pU = pU.autocapture) || void 0 === pU || pU.setElementSelectors(new Set, this), this._debugEventEmitter = new OD
        }
        register(UU) {
          var pU, aU;
          if (!la(null === (pU = this._instance) || void 0 === pU ? void 0 : pU._addCaptureHook) && (UU.forEach((UU => {
              var pU;
              this._actionRegistry.add(UU), null === (pU = UU.steps) || void 0 === pU || pU.forEach((UU => {
                this._actionEvents.add((null == UU ? void 0 : UU.event) || "")
              }))
            })), null === (aU = this._instance) || void 0 === aU ? void 0 : aU.autocapture)) {
            const UU = new Set;
            this._actionRegistry.forEach((pU => {
              var aU;
              null === (aU = pU.steps) || void 0 === aU || aU.forEach((pU => {
                (null == pU ? void 0 : pU.selector) && UU.add(pU.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(UU, this)
          }
        }
        replace(UU) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(UU)
        }
        on(UU, pU) {
          null != pU && 0 != UU.length && (this._actionEvents.has(UU) || this._actionEvents.has(pU.event)) && this._actionRegistry.forEach((UU => {
            this._checkAction(pU, UU) && this._debugEventEmitter.emit("actionCaptured", UU.name)
          }))
        }
        _addActionHook(UU) {
          this.onAction("actionCaptured", (pU => UU(pU)))
        }
        _checkAction(UU, pU) {
          if (null == (null == pU ? void 0 : pU.steps)) return !1;
          for (const aU of pU.steps)
            if (this._checkStep(UU, aU)) return !0;
          return !1
        }
        onAction(UU, pU) {
          return this._debugEventEmitter.on(UU, pU)
        }
        _checkStepUrl(UU, pU) {
          if (null == pU ? void 0 : pU.url) {
            var aU;
            const EU = null == UU || null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$current_url;
            if (!EU || "string" != typeof EU) return !1;
            if (!BA(EU, pU.url, pU.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(UU, pU) {
          return !!this._checkStepHref(UU, pU) && !!this._checkStepText(UU, pU) && !!this._checkStepSelector(UU, pU)
        }
        _checkStepHref(UU, pU) {
          var aU;
          if (!(null == pU ? void 0 : pU.href)) return !0;
          const EU = this._getElementsList(UU);
          if (EU.length > 0) return EU.some((UU => BA(UU.href, pU.href, pU.href_matching || "exact")));
          const cU = (null == UU || null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$elements_chain) || "";
          return !!cU && BA(function(UU) {
            const pU = UU.match(/(?::|")href="(.*?)"/);
            return pU ? pU[1] : ""
          }(cU), pU.href, pU.href_matching || "exact")
        }
        _checkStepText(UU, pU) {
          var aU;
          if (!(null == pU ? void 0 : pU.text)) return !0;
          const EU = this._getElementsList(UU);
          if (EU.length > 0) return EU.some((UU => BA(UU.text, pU.text, pU.text_matching || "exact") || BA(UU.$el_text, pU.text, pU.text_matching || "exact")));
          const cU = (null == UU || null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$elements_chain) || "";
          return !!cU && (XU = function(UU) {
            const pU = [],
              aU = /(?::|")text="(.*?)"/g;
            let EU;
            for (; !Ia(EU = aU.exec(UU));) pU.includes(EU[1]) || pU.push(EU[1]);
            return pU
          }(cU), dU = pU.text, HU = pU.text_matching || "exact", XU.some((UU => BA(UU, dU, HU))));
          var XU, dU, HU
        }
        _checkStepSelector(UU, pU) {
          var aU, EU;
          if (!(null == pU ? void 0 : pU.selector)) return !0;
          const cU = null == UU || null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$element_selectors;
          if (null == cU ? void 0 : cU.includes(pU.selector)) return !0;
          const XU = (null == UU || null === (EU = UU.properties) || void 0 === EU ? void 0 : EU.$elements_chain) || "";
          if (pU.selector_regex && XU) try {
            return new RegExp(pU.selector_regex).test(XU)
          } catch (UU) {
            return !1
          }
          return !1
        }
        _getElementsList(UU) {
          var pU;
          return null == (null == UU || null === (pU = UU.properties) || void 0 === pU ? void 0 : pU.$elements) ? [] : null == UU ? void 0 : UU.properties.$elements
        }
        _checkStepProperties(UU, pU) {
          return !(null == pU ? void 0 : pU.properties) || 0 === pU.properties.length || Dv(pU.properties.reduce(((UU, pU) => {
            const aU = Ta(pU.value) ? pU.value.map(String) : null != pU.value ? [String(pU.value)] : [];
            return UU[pU.key] = {
              values: aU,
              operator: pU.operator || "exact"
            }, UU
          }), {}), null == UU ? void 0 : UU.properties)
        }
      },
      YA = class {
        constructor(UU, pU) {
          var aU, EU;
          this._pendingActivatedItems = [], this._instance = UU, this._onActivationChanged = pU, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (aU = this._instance) || void 0 === aU || null === (EU = aU.onSessionId) || void 0 === EU ? void 0 : EU.call(aU, (UU => this._onSessionIdChanged(UU)))
        }
        _shouldPersistArmedActivation(UU) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(UU) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(UU, pU) {
          return !!UU && Dv(UU.propertyFilters, null == pU ? void 0 : pU.properties)
        }
        _buildEventToItemMap(UU, pU) {
          const aU = new Map;
          return UU.forEach((UU => {
            var EU;
            null === (EU = UU.conditions) || void 0 === EU || null === (EU = EU[pU]) || void 0 === EU || null === (EU = EU.values) || void 0 === EU || EU.forEach((pU => {
              if (null == pU ? void 0 : pU.name) {
                const EU = aU.get(pU.name) || [];
                EU.push(UU.id), aU.set(pU.name, EU)
              }
            }))
          })), aU
        }
        _getMatchingItems(UU, pU, aU) {
          const EU = (aU === qh ? this._eventToItems : this._cancelEventToItems).get(UU);
          let cU = [];
          return this._getItems((UU => {
            cU = UU.filter((UU => null == EU ? void 0 : EU.includes(UU.id)))
          })), cU.filter((EU => {
            var cU;
            const XU = null === (cU = EU.conditions) || void 0 === cU || null === (cU = cU[aU]) || void 0 === cU || null === (cU = cU.values) || void 0 === cU ? void 0 : cU.find((pU => pU.name === UU));
            return this._doesEventMatchFilter(XU, pU)
          }))
        }
        register(UU) {
          this._register(UU, !1)
        }
        replace(UU) {
          this._register(UU, !0)
        }
        _register(UU, pU) {
          var aU;
          la(null === (aU = this._instance) || void 0 === aU ? void 0 : aU._addCaptureHook) || (this._setupEventBasedItems(UU, pU), this._setupActionBasedItems(UU, pU))
        }
        _setupActionBasedItems(UU, pU) {
          const aU = UU.filter((UU => {
            var pU;
            return null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length
          }));
          var EU;
          if (pU && this._actionToItems.clear(), 0 === aU.length) return void(pU && (null === (EU = this._actionMatcher) || void 0 === EU || EU.replace([])));
          this._actionMatcher || (this._actionMatcher = new uA(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((UU => this.onAction(UU))));
          const cU = [];
          aU.forEach((UU => {
            var pU;
            null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || pU.values.forEach((pU => {
              if (cU.push(pU), pU.name) {
                var aU;
                const EU = null !== (aU = this._actionToItems.get(pU.name)) && void 0 !== aU ? aU : [];
                EU.includes(UU.id) || EU.push(UU.id), this._actionToItems.set(pU.name, EU)
              }
            }))
          })), pU ? this._actionMatcher.replace(cU) : this._actionMatcher.register(cU)
        }
        _mergeItemMaps(UU, pU) {
          pU.forEach(((pU, aU) => {
            var EU;
            const cU = null !== (EU = UU.get(aU)) && void 0 !== EU ? EU : [];
            pU.forEach((UU => {
              cU.includes(UU) || cU.push(UU)
            })), UU.set(aU, cU)
          }))
        }
        _setupEventBasedItems(UU, pU) {
          var aU, EU;
          const cU = UU.filter((UU => {
              var pU, aU;
              return (null === (pU = UU.conditions) || void 0 === pU ? void 0 : pU.events) && (null === (aU = UU.conditions) || void 0 === aU || null === (aU = aU.events) || void 0 === aU || null === (aU = aU.values) || void 0 === aU ? void 0 : aU.length) > 0
            })),
            XU = UU.filter((UU => {
              var pU, aU;
              return (null === (pU = UU.conditions) || void 0 === pU ? void 0 : pU.cancelEvents) && (null === (aU = UU.conditions) || void 0 === aU || null === (aU = aU.cancelEvents) || void 0 === aU || null === (aU = aU.values) || void 0 === aU ? void 0 : aU.length) > 0
            })),
            dU = this._buildEventToItemMap(UU, qh),
            HU = this._buildEventToItemMap(UU, lh);
          pU ? (this._eventToItems = dU, this._cancelEventToItems = HU) : (this._mergeItemMaps(this._eventToItems, dU), this._mergeItemMaps(this._cancelEventToItems, HU)), (0 !== cU.length || 0 !== XU.length || UU.some((UU => {
            var pU;
            return null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length
          }))) && (null !== (aU = this._captureHookUnsubscribe) && void 0 !== aU || (this._captureHookUnsubscribe = null === (EU = this._instance) || void 0 === EU ? void 0 : EU._addCaptureHook(((UU, pU) => {
            this.onEvent(UU, pU)
          }))))
        }
        onEvent(UU, pU) {
          var aU, EU;
          const cU = this._getLogger(),
            XU = (null == pU || null === (aU = pU.properties) || void 0 === aU ? void 0 : aU.$survey_id) || (null == pU || null === (EU = pU.properties) || void 0 === EU ? void 0 : EU.$product_tour_id);
          if (XU && this.getActivatedIds().includes(XU)) {
            const aU = this._activationOutcome(UU, XU, pU);
            if ("consume" === aU) return cU.info("event consumed activated item, removing it", {
              event: UU,
              itemId: XU
            }), void this._deactivateItems([XU]);
            if ("persist" === aU) return cU.info("shown item promoted to persisted activation", {
              event: UU,
              itemId: XU
            }), this._persistActivation(XU), void this._clearActivationTimestamps([XU])
          }
          if (this._cancelEventToItems.has(UU)) {
            const aU = this._getMatchingItems(UU, pU, lh);
            aU.length > 0 && (cU.info("cancel event matched, cancelling items", {
              event: UU,
              itemsToCancel: aU.map((UU => UU.id))
            }), this._deactivateItems(aU.map((UU => UU.id))), aU.forEach((UU => this._cancelPendingItem(UU.id))))
          }
          if (!this._eventToItems.has(UU)) return;
          cU.info("event name matched", {
            event: UU,
            eventPayload: pU,
            items: this._eventToItems.get(UU)
          });
          const dU = this._getMatchingItems(UU, pU, qh);
          this._activateItems(dU.map((UU => UU.id)))
        }
        onAction(UU) {
          this._actionToItems.has(UU) && this._activateItems(this._actionToItems.get(UU) || [])
        }
        _activateItems(UU) {
          var pU, aU;
          if (0 === UU.length) return;
          const EU = !!(null === (pU = this._instance) || void 0 === pU || null === (aU = pU.get_session_id) || void 0 === aU ? void 0 : aU.call(pU)),
            cU = [];
          for (const XU of UU) EU && this._shouldPersistArmedActivation(XU) ? this._persistActivation(XU) && this._recordActivationTimestamp(XU) : cU.push(XU);
          cU.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...cU])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(UU) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((pU => pU !== UU));
          const pU = this._getPersistedActivatedIds();
          return !pU.includes(UU) && (this._setActivatedItems([...pU, UU]), this._stampActivationSession(), !0)
        }
        _deactivateItems(UU) {
          const pU = new Set(UU);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((UU => !pU.has(UU)));
          const aU = this._getRawPersistedActivatedIds(),
            EU = aU.filter((UU => !pU.has(UU)));
          EU.length !== aU.length && (this._setActivatedItems(EU), 0 === EU.length && this._clearActivationSession()), this._clearActivationTimestamps(UU), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var UU;
            null === (UU = this._onActivationChanged) || void 0 === UU || UU.call(this)
          } catch (UU) {
            this._getLogger().error("Error while handling activated items change", UU)
          }
        }
        _getRawActivationTimestamps() {
          var UU;
          const pU = this._getActivationTimestampsKey();
          if (!pU) return {};
          const aU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[pU];
          return aU && "object" == typeof aU ? aU : {}
        }
        _recordActivationTimestamp(UU) {
          if (!this._getActivationTimestampsKey()) return;
          const pU = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(rc(rc({}, pU), {}, {
            [UU]: Date.now()
          }))
        }
        _clearActivationTimestamps(UU) {
          if (!this._getActivationTimestampsKey()) return;
          const pU = this._getRawActivationTimestamps(),
            aU = {};
          let EU = !1;
          for (const [cU, XU] of Object.entries(pU)) UU.includes(cU) ? EU = !0 : aU[cU] = XU;
          EU && (qa(aU) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(aU))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(UU) {
          if (!this._getPersistedActivatedIds().includes(UU)) return;
          const pU = this._getRawActivationTimestamps()[UU];
          return Za(pU) ? pU : void 0
        }
        _getRawPersistedActivatedIds() {
          var UU;
          const pU = this._getActivatedKey();
          return (null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[pU]) || []
        }
        _getPersistedActivatedIds() {
          var UU, pU, aU;
          const EU = this._getRawPersistedActivatedIds();
          if (0 === EU.length) return [];
          const cU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[this._getActivatedSessionKey()],
            XU = null === (pU = this._instance) || void 0 === pU || null === (aU = pU.get_session_id) || void 0 === aU ? void 0 : aU.call(pU);
          return XU && cU === XU ? EU : []
        }
        _stampActivationSession() {
          var UU, pU;
          const aU = null === (UU = this._instance) || void 0 === UU || null === (pU = UU.get_session_id) || void 0 === pU ? void 0 : pU.call(UU);
          aU && this._setActivatedSession(aU)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(UU) {
          var pU;
          const aU = null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU ? void 0 : pU.props[this._getActivatedSessionKey()];
          if (aU && aU !== UU) {
            const UU = this._getRawPersistedActivatedIds(),
              pU = this._getRawActivationTimestamps();
            UU.length > 0 && (this._setActivatedItems([]), UU.filter((UU => Za(pU[UU]))).forEach((UU => this._cancelPendingItem(UU)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), UU.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((UU => !this._isItemPermanentlyIneligible(UU)))
        }
        dispose() {
          var UU, pU, aU;
          null === (UU = this._sessionIdUnsubscribe) || void 0 === UU || UU.call(this), this._sessionIdUnsubscribe = void 0, null === (pU = this._captureHookUnsubscribe) || void 0 === pU || pU.call(this), this._captureHookUnsubscribe = void 0, null === (aU = this._actionMatcher) || void 0 === aU || aU.dispose(), this._actionMatcher = void 0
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
      NA = class extends YA {
        constructor(UU, pU) {
          super(UU, pU)
        }
        _getActivatedKey() {
          return sp
        }
        _getActivatedSessionKey() {
          return hp
        }
        _getActivationTimestampsKey() {
          return Dp
        }
        _writeActivationTimestamps(UU) {
          var pU;
          null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
            $surveys_activated_timestamps: UU
          })
        }
        _clearActivationTimestampsStore() {
          var UU;
          null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(UU) {
          var pU;
          let aU;
          this._getItems((pU => {
            aU = pU.find((pU => pU.id === UU))
          }));
          const EU = null == aU || null === (pU = aU.appearance) || void 0 === pU ? void 0 : pU.surveyPopupDelaySeconds;
          return Za(EU) && EU > 0
        }
        _getShownEventName() {
          return Ih
        }
        _getItems(UU) {
          var pU;
          null === (pU = this._instance) || void 0 === pU || pU.getSurveys(UU)
        }
        _cancelPendingItem(UU) {
          var pU;
          null === (pU = this._instance) || void 0 === pU || pU.cancelPendingSurvey(UU)
        }
        _getLogger() {
          return bv
        }
        _setActivatedItems(UU) {
          var pU;
          null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
            $surveys_activated: UU
          })
        }
        _setActivatedSession(UU) {
          var pU;
          null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
            $surveys_activated_session: UU
          })
        }
        _clearActivatedSession() {
          var UU;
          null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(UU, pU, aU) {
          var EU;
          if (UU === xh && !1 === (null == aU || null === (EU = aU.properties) || void 0 === EU ? void 0 : EU.$survey_completed)) return "ignore";
          let cU;
          return this._getItems((UU => {
            cU = UU.find((UU => UU.id === pU))
          })), !cU || function(UU) {
            var pU;
            return dv(UU) && !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.events) || void 0 === pU ? void 0 : pU.repeatedActivation) || "always" === UU.schedule
          }(cU) ? UU === Ih ? "consume" : "ignore" : UU === Ih ? "persist" : UU === Zh || UU === xh ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      LA = class {
        constructor(UU) {
          this._instance = UU
        }
        initialize() {}
        get(UU) {
          if ("string" == typeof UU) return this._instance.get_property(UU);
          const pU = {};
          for (const aU of UU) {
            const UU = this._instance.get_property(aU);
            la(UU) || (pU[aU] = UU)
          }
          return pU
        }
        set(UU, pU) {
          this._instance.register("string" == typeof UU ? {
            [UU]: pU
          } : UU)
        }
        remove(UU) {
          "string" != typeof UU ? UU.forEach((UU => this._instance.unregister(UU))) : this._instance.unregister(UU)
        }
      },
      GA = class {
        constructor(UU) {
          this._instance = UU
        }
        get() {
          const UU = this._instance.config;
          return {
            disableSurveys: UU.disable_surveys,
            cookielessMode: !!UU.cookieless_mode,
            advancedEnableSurveys: UU.advanced_enable_surveys,
            requestTimeoutMs: UU.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const UU = null == sa ? void 0 : sa.__PosthogExtensions__;
          if (!UU) return;
          const {
            generateSurveys: pU,
            loadExternalDependency: aU
          } = UU;
          return {
            generateSurveys: pU ? UU => pU(this._instance, UU) : void 0,
            loadExternalDependency: aU ? UU => aU(this._instance, "surveys", UU) : void 0
          }
        }
        createEventReceiver(UU) {
          return new NA(this._instance, UU)
        }
        onMatchingConditionsChanged(UU) {
          const pU = this._instance._addCaptureHook((pU => {
              "$pageview" !== pU && pU !== Ih && pU !== Zh && pU !== xh || UU()
            })),
            aU = () => UU();
          wd(mp, "PHSurveyShown", aU);
          let EU = !1;
          const cU = this._instance.onFeatureFlags((() => {
            EU && UU()
          }));
          return EU = !0, () => {
            EU = !1, pU(), cU(), null == mp || mp.removeEventListener("PHSurveyShown", aU)
          }
        }
      };
    const SA = (null == mp ? void 0 : mp.location) ? ks(mp.location.hash, "__posthog") || ks(location.hash, "state") : null,
      iA = "_postHogToolbarParams",
      jA = jd("[Toolbar]"),
      eA = jd("[FeatureFlags]"),
      QA = jd("[FeatureFlags]", {
        debugEnabled: !0
      }),
      tA = "\" failed. Feature flags didn't load in time.",
      JA = [502, 504],
      yA = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      kA = "connection_error",
      oA = UU => {
        const pU = {};
        for (let aU = 0; UU.length > aU; aU++) pU[UU[aU]] = !0;
        return pU
      },
      gA = UU => {
        const pU = {};
        for (const [aU, EU] of Jd(UU || {})) EU && (pU[aU] = EU);
        return pU
      };
    var mA = class {
      constructor(UU) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = eA, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const UU = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, UU && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var UU, pU;
          const aU = this._refreshIntervalMs,
            EU = null !== (UU = this._dueRefreshIntervalMs) && void 0 !== UU ? UU : aU;
          la(aU) || la(EU) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (pU = this._lastRefreshAt) && void 0 !== pU ? pU : 0) < EU || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? aU : Math.min(2 * EU, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var UU;
          "visible" === (null === (UU = this._document) || void 0 === UU ? void 0 : UU.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = UU
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(UU) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (UU) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = UU, this._logger = UU.logger.createLogger("[FeatureFlags]"), IA(UU.kv.initialize(), (() => {
          this._initializingClient === UU && (this._initializingClient = void 0, this._client = UU, this._finishSetup(UU))
        }))
      }
      _finishSetup(UU) {
        var pU;
        if (this._client === UU) return this._window && wd(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = UU.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (pU = this._crossTabPersistence) || void 0 === pU ? void 0 : pU.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var UU;
        const pU = this._config.refreshIntervalMs,
          aU = !this._config.remoteRequestsDisabled && this._document && !la(pU) && pU > 0 ? pU : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = aU), aU !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), la(aU) || (this._refreshIntervalMs = aU, this._dueRefreshIntervalMs = aU, this._scheduleNextRefresh(), (null === (UU = this._document) || void 0 === UU ? void 0 : UU.addEventListener) && (wd(this._document, fU, this._onVisibilityChange), ed(yA, (UU => {
          wd(this._document, UU, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        la(this._refreshIntervalMs) || (la(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var UU, pU;
        la(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (UU = this._document) || void 0 === UU || null === (pU = UU.removeEventListener) || void 0 === pU || pU.call(UU, "visibilitychange", this._onVisibilityChange), ed(yA, (UU => {
          var pU, aU;
          null === (pU = this._document) || void 0 === pU || null === (aU = pU.removeEventListener) || void 0 === aU || aU.call(pU, UU, this._onUserInteraction, {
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
        var UU, pU, aU;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Fp"), this._settleReloads(this._activeReloads, "Fp"), this._client && (this._clearDebouncer(), null === (UU = this._dynamicProperties) || void 0 === UU || UU.dispose(), this._dynamicProperties = void 0, null === (pU = this._crossTabPersistenceUnsubscribe) || void 0 === pU || pU.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (aU = this._window) || void 0 === aU || aU.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(UU) {
        var pU;
        return this._bootstrapState && UU in this._bootstrapState ? this._bootstrapState[UU] : null === (pU = this._client) || void 0 === pU ? void 0 : pU.kv.get(UU)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var UU;
        return !la(null === (UU = this._client) || void 0 === UU ? void 0 : UU.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(UU) {
        this._persist((() => {
          var pU;
          return null === (pU = this._client) || void 0 === pU ? void 0 : pU.kv.set(UU)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(UU, pU, aU) {
        if (!this._crossTabPersistence || !UU.$enabled_feature_flags) return;
        const EU = this._prop("$enabled_feature_flags") || {},
          cU = UU.$enabled_feature_flags || {},
          XU = pU.flags || pU.featureFlags,
          dU = pU.flags ? Object.entries(pU.flags).filter((UU => {
            let [, pU] = UU;
            return !(null == pU ? void 0 : pU.failed)
          })).map((UU => {
            let [pU] = UU;
            return pU
          })) : [],
          hU = !!pU.errorsWhileComputingFlags && !!pU.flags,
          MU = hU ? dU : aU && !Ta(XU) ? Object.keys(XU || {}) : Array.from(new Set([...Object.keys(EU), ...Object.keys(cU)])),
          KU = this._prop("$feature_flag_payloads") || {},
          VU = UU.$feature_flag_payloads || {},
          bU = hU || aU ? MU : Array.from(new Set([...Object.keys(KU), ...Object.keys(VU)])),
          rU = !hU && !aU,
          TU = !!rU || MU,
          fU = !!rU || bU,
          WU = {
            [HU]: TU,
            [nU]: TU,
            [CU]: fU
          };
        UU.$feature_flag_details && (WU[sU] = TU);
        for (const HU of [vU, DU, AU]) la(UU[HU]) || (WU[HU] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(WU)
      }
      _remove(UU) {
        this._persist((() => {
          var pU;
          return null === (pU = this._client) || void 0 === pU ? void 0 : pU.kv.remove(UU)
        }))
      }
      _persist(UU) {
        try {
          UU()
        } catch (UU) {
          this._logger.error("Failed to update feature flag persistence", UU)
        }
      }
      _rebuildEventProperties() {
        const UU = {};
        for (const EU of [HU, CU, vU, rU]) {
          const pU = this._prop(EU);
          la(pU) || (UU[EU] = pU)
        }
        this._baseEventProperties = UU;
        const pU = rc({}, UU),
          aU = this._prop(nU);
        if (aU)
          for (const [EU, cU] of Object.entries(aU)) pU[`$feature/${EU}`] = cU;
        this._eventPropertiesWithFlagValues = pU
      }
      _isCacheStale() {
        const UU = this._config.cacheTtlMs;
        if (!UU || 0 >= UU) return !1;
        const pU = this._prop(DU);
        return "number" != typeof pU || Date.now() - pU > UU
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const UU = this._config.evaluationContexts;
        return (null == UU ? void 0 : UU.length) ? UU.filter((UU => {
          const pU = UU && "string" == typeof UU && UU.trim().length > 0;
          return pU || this._logger.error("Invalid evaluation context found:", UU, "Expected non-empty string"), pU
        })) : []
      }
      _getValidFlagKeys() {
        const UU = this._config.flagKeys;
        if (!la(UU)) return UU.filter((UU => {
          const pU = UU && "string" == typeof UU && UU.trim().length > 0;
          return pU || this._logger.error("Invalid flag key found:", UU, "Expected non-empty string"), pU
        }))
      }
      initialize() {
        var UU, pU;
        const aU = this._config,
          EU = null !== (UU = null === (pU = aU.bootstrap) || void 0 === pU ? void 0 : pU.featureFlags) && void 0 !== UU ? UU : {};
        if (Object.keys(EU).length) {
          var cU, XU;
          const UU = null !== (cU = null === (XU = aU.bootstrap) || void 0 === XU ? void 0 : XU.featureFlagPayloads) && void 0 !== cU ? cU : {},
            pU = Object.keys(EU).filter((UU => !la(EU[UU]))).reduce(((UU, pU) => (UU[pU] = EU[pU], UU)), {}),
            dU = Object.keys(UU).filter((UU => pU[UU])).reduce(((pU, aU) => (pU[aU] = UU[aU], pU)), {});
          return this._receivedFeatureFlags({
            featureFlags: pU,
            featureFlagPayloads: dU
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(UU, pU, aU) {
        var EU, cU;
        const XU = (null == aU ? void 0 : aU.merge) && null !== (EU = this._prop("$enabled_feature_flags")) && void 0 !== EU ? EU : {},
          dU = (null == aU ? void 0 : aU.merge) && null !== (cU = this._prop("$feature_flag_payloads")) && void 0 !== cU ? cU : {},
          HU = rc(rc({}, XU), UU),
          sU = rc(rc({}, dU), pU),
          hU = {};
        for (const [DU, vU] of Object.entries(HU)) hU[DU] = {
          key: DU,
          enabled: MX(vU),
          variant: KX(vU),
          reason: void 0,
          metadata: la(null == sU ? void 0 : sU[DU]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: sU[DU]
          }
        };
        this._receivedFeatureFlags({
          flags: hU
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const UU = this._prop(sU),
          pU = this._prop(rU),
          aU = this._prop(TU);
        if (!aU && !pU) return UU || {};
        const EU = td({}, UU || {}),
          cU = [...new Set([...Object.keys(aU || {}), ...Object.keys(pU || {})])];
        for (const HU of cU) {
          var XU, dU;
          const UU = EU[HU],
            cU = null == pU ? void 0 : pU[HU],
            sU = la(cU) ? null !== (XU = null == UU ? void 0 : UU.enabled) && void 0 !== XU && XU : !!cU,
            hU = la(cU) ? null == UU ? void 0 : UU.variant : "string" == typeof cU ? cU : void 0,
            DU = null == aU ? void 0 : aU[HU],
            vU = rc(rc({}, UU), {}, {
              enabled: sU,
              variant: sU ? null != hU ? hU : null == UU ? void 0 : UU.variant : void 0
            });
          sU !== (null == UU ? void 0 : UU.enabled) && (vU.original_enabled = null == UU ? void 0 : UU.enabled), hU !== (null == UU ? void 0 : UU.variant) && (vU.original_variant = null == UU ? void 0 : UU.variant), DU && (vU.metadata = rc(rc({}, null == UU ? void 0 : UU.metadata), {}, {
            payload: DU,
            original_payload: null == UU || null === (dU = UU.metadata) || void 0 === dU ? void 0 : dU.payload
          })), EU[HU] = vU
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: UU,
          overriddenPayloads: aU,
          finalDetails: EU
        }), this._override_warning = !0), EU
      }
      getAllFeatureFlags() {
        const UU = this.getFlagVariants(),
          pU = this.getFlagPayloads();
        return Object.keys(UU).map((aU => {
          const EU = UU[aU];
          return {
            key: aU,
            enabled: MX(EU),
            variant: KX(EU),
            payload: nX(pU[aU])
          }
        }))
      }
      getFlagVariants() {
        const UU = this._prop(nU),
          pU = this._prop(rU);
        if (!pU) return UU || {};
        const aU = td({}, UU || {}),
          EU = Object.keys(pU);
        for (let cU = 0; EU.length > cU; cU++) aU[EU[cU]] = pU[EU[cU]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: UU,
          overriddenFlags: pU,
          finalFlags: aU
        }), this._override_warning = !0), aU
      }
      getFlagPayloads() {
        const UU = this._prop(CU),
          pU = this._prop(TU);
        if (!pU) return UU || {};
        const aU = td({}, UU || {}),
          EU = Object.keys(pU);
        for (let cU = 0; EU.length > cU; cU++) aU[EU[cU]] = pU[EU[cU]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: UU,
          overriddenPayloads: pU,
          finalPayloads: aU
        }), this._override_warning = !0), aU
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((UU => {
          try {
            UU()
          } catch (UU) {
            this._logger.error("Error while running feature flags reloading callback", UU)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((UU => {
          this._pendingReloads.add(UU), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(UU, pU) {
        UU.forEach((UU => UU({
          status: pU
        }))), UU.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(UU) {
        return this._reloadingHandlers.push(UU), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((pU => pU !== UU))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(UU) {
        this.$anon_distinct_id = UU
      }
      setReloadingPaused(UU) {
        this._reloadingDisabled = UU
      }
      resetFlagCallReported() {
        this._remove(VU)
      }
      _callFlagsEndpoint(UU) {
        var pU;
        this._clearDebouncer();
        const aU = this._client;
        if (!aU || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const EU = {
          token: aU.projectToken,
          distinct_id: aU.distinctId,
          groups: aU.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: rc(rc(rc({}, aU.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: aU.library.name,
            $lib_version: aU.library.version
          }),
          group_properties: this._prop(MU),
          timezone: Ns()
        };
        la(aU.deviceId) || (EU.$device_id = aU.deviceId), ((null == UU ? void 0 : UU.disableFlags) || this._config.featureFlagsDisabled) && (EU.disable_flags = !0);
        const cU = this._getValidEvaluationEnvironments();
        cU.length && (EU.evaluation_contexts = cU);
        const XU = this._getValidFlagKeys();
        la(XU) || (EU.flag_keys = XU);
        const dU = this._config.onlyEvaluateSurveyFeatureFlags,
          HU = "/flags/?v=2" + (dU ? "&only_evaluate_survey_feature_flags=true" : ""),
          sU = this._requestGeneration,
          DU = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = DU, this._requestInFlight = !0;
        const vU = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          AU = UU => {
            var pU, aU;
            const cU = null !== (pU = UU.json) && void 0 !== pU ? pU : {},
              XU = 200 !== UU.statusCode;
            if (this._requestInFlight = !1, sU !== this._requestGeneration) return void vU();
            if (this._trackStatusZeroReachability(UU.statusCode), XU || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), EU.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(DU, "skipped");
            this._flagsLoadedFromRemote = !XU;
            const HU = [];
            UU.error ? HU.push(UU.error instanceof Error && "AbortError" === UU.error.name ? "timeout" : UU.error instanceof Error ? kA : "unknown_error") : 200 !== UU.statusCode && HU.push(`api_error_${UU.statusCode}`), cU.errorsWhileComputingFlags && HU.push("errors_while_computing_flags");
            const AU = !!(null === (aU = cU.quotaLimited) || void 0 === aU ? void 0 : aU.includes("feature_flags"));
            AU && HU.push("quota_limited"), this._set({
              [hU]: HU
            }), AU ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : EU.disable_flags || this._receivedFeatureFlags(cU, XU, {
              partialResponse: dU
            }), this._settleReloads(DU, EU.disable_flags ? "skipped" : HU.length || !cU.flags && !cU.featureFlags ? "error" : "loaded"), vU()
          },
          nU = UU => {
            this._requestInFlight = !1, sU === this._requestGeneration ? (this._set({
              [hU]: [kA]
            }), this._logger.error("Feature flag request failed", UU), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(DU, "error"), vU()) : vU()
          };
        let KU = null !== (pU = this._config.requestMaxRetries) && void 0 !== pU ? pU : 1;
        const VU = () => KU > 0 && sU === this._requestGeneration,
          bU = () => {
            if (sU !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(DU, "skipped"), void vU();
            try {
              aU.sendRequest(HU, {
                target: "flags",
                method: "POST",
                body: EU,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((UU => {
                if ((UU => JA.includes(UU.statusCode) || (UU => 0 === UU.statusCode && UU.error instanceof Error && "AbortError" === UU.error.name)(UU))(UU) && VU()) return KU--, void setTimeout(bU, 500);
                AU(UU)
              })).catch(nU)
            } catch (UU) {
              nU(UU)
            }
          };
        bU()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Gs(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(UU) {
        this._consecutiveStatusZeroFailures = Ss(UU, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var aU;
        if (pU.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + UU + tA);
        if (this._checkAndTriggerStaleRefresh()) return;
        const EU = this.getFeatureFlagResult(UU, pU);
        return null !== (aU = null == EU ? void 0 : EU.variant) && void 0 !== aU ? aU : null == EU ? void 0 : EU.enabled
      }
      getFeatureFlagDetails(UU) {
        return this.getFlagsWithDetails()[UU]
      }
      getFeatureFlagPayload(UU) {
        const pU = this.getFeatureFlagResult(UU, {
          send_event: !1
        });
        return null == pU ? void 0 : pU.payload
      }
      getFeatureFlagResult(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pU.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + UU + tA);
        if (this._checkAndTriggerStaleRefresh()) return;
        const aU = this.getFlagVariants(),
          EU = UU in aU,
          cU = aU[UU],
          XU = this.getFlagPayloads()[UU],
          dU = String(cU),
          HU = this._prop("$feature_flag_request_id") || void 0,
          sU = this._prop("$feature_flag_evaluated_at") || void 0;
        let hU, DU = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var vU;
          const UU = null === (vU = this._client) || void 0 === vU || null === (vU = vU.session) || void 0 === vU ? void 0 : vU.sessionId,
            pU = this._prop(bU);
          UU && UU !== pU && (DU = {}, hU = UU)
        }
        if (!pU.send_event && "send_event" in pU) hU && this._set({
          [VU]: DU,
          [bU]: hU
        });
        else if (UU in DU && DU[UU].includes(dU)) hU && this._set({
          [VU]: DU,
          [bU]: hU
        });
        else {
          var AU, nU, MU, KU, CU, rU, TU, fU, WU, qU, lU, RU, FU;
          Ta(DU[UU]) ? DU[UU].push(dU) : DU[UU] = [dU], this._set(rc({
            [VU]: DU
          }, hU ? {
            [bU]: hU
          } : {}));
          const pU = this.getFeatureFlagDetails(UU),
            aU = [...null !== (AU = this._prop("$feature_flag_errors")) && void 0 !== AU ? AU : []];
          la(cU) && aU.push("flag_missing");
          const EU = {
            $feature_flag: UU,
            $feature_flag_response: cU,
            $feature_flag_payload: null != XU ? XU : null,
            $feature_flag_request_id: HU,
            $feature_flag_evaluated_at: sU,
            $feature_flag_bootstrapped_response: null !== (nU = null === (MU = this._config.bootstrap) || void 0 === MU || null === (MU = MU.featureFlags) || void 0 === MU ? void 0 : MU[UU]) && void 0 !== nU ? nU : null,
            $feature_flag_bootstrapped_payload: null !== (KU = null === (CU = this._config.bootstrap) || void 0 === CU || null === (CU = CU.featureFlagPayloads) || void 0 === CU ? void 0 : CU[UU]) && void 0 !== KU ? KU : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          la(null == pU || null === (rU = pU.metadata) || void 0 === rU ? void 0 : rU.has_experiment) || (EU.$feature_flag_has_experiment = pU.metadata.has_experiment), la(null == pU || null === (TU = pU.metadata) || void 0 === TU ? void 0 : TU.version) || (EU.$feature_flag_version = pU.metadata.version);
          const vU = null !== (fU = null == pU || null === (WU = pU.reason) || void 0 === WU ? void 0 : WU.description) && void 0 !== fU ? fU : null == pU || null === (qU = pU.reason) || void 0 === qU ? void 0 : qU.code;
          vU && (EU.$feature_flag_reason = vU), (null == pU || null === (lU = pU.metadata) || void 0 === lU ? void 0 : lU.id) && (EU.$feature_flag_id = pU.metadata.id), la(null == pU ? void 0 : pU.original_variant) && la(null == pU ? void 0 : pU.original_enabled) || (EU.$feature_flag_original_response = la(pU.original_variant) ? pU.original_enabled : pU.original_variant), (null == pU || null === (RU = pU.metadata) || void 0 === RU ? void 0 : RU.original_payload) && (EU.$feature_flag_original_payload = null == pU || null === (FU = pU.metadata) || void 0 === FU ? void 0 : FU.original_payload), aU.length && (EU.$feature_flag_error = aU.join(",")), this._captureFeatureFlagCalled(EU)
        }
        return EU ? {
          key: UU,
          enabled: !!cU,
          variant: "string" == typeof cU ? cU : void 0,
          payload: nX(XU)
        } : void 0
      }
      _captureFeatureFlagCalled(UU) {
        try {
          var pU;
          null === (pU = this._client) || void 0 === pU || pU.capture("$feature_flag_called", UU)
        } catch (UU) {
          this._logger.error("Failed to capture feature flag call", UU)
        }
      }
      getRemoteConfigPayload(UU, pU) {
        this._getRemoteConfigPayload(UU, pU)
      }
      _getRemoteConfigPayload(UU, pU) {
        var aU = this;
        return ta((function*() {
          const EU = aU._client;
          if (!EU) return;
          const cU = {
              distinct_id: EU.distinctId,
              token: EU.projectToken,
              person_properties: {
                $lib: EU.library.name,
                $lib_version: EU.library.version
              }
            },
            XU = aU._getValidEvaluationEnvironments();
          XU.length && (cU.evaluation_contexts = XU);
          const dU = aU._getValidFlagKeys();
          let HU;
          la(dU) || (cU.flag_keys = dU);
          try {
            var sU;
            const pU = null === (sU = (yield EU.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: cU,
              compression: aU._config.compression,
              sentAt: "body",
              timeoutMs: aU._config.requestTimeoutMs
            })).json) || void 0 === sU ? void 0 : sU.featureFlagPayloads;
            HU = (null == pU ? void 0 : pU[UU]) || void 0
          } catch (UU) {
            return void aU._logger.error("Remote config feature flag request failed", UU)
          }
          try {
            pU(HU)
          } catch (UU) {
            aU._logger.error("Remote config feature flag callback failed", UU)
          }
        }))()
      }
      isFeatureEnabled(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pU.fresh && !this._flagsLoadedFromRemote) return pU.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + UU + tA), pU.defaultValue;
        const aU = this.getFeatureFlag(UU, pU);
        return la(aU) ? pU.defaultValue : !!aU
      }
      addFeatureFlagsHandler(UU) {
        this.featureFlagEventHandlers.push(UU)
      }
      removeFeatureFlagsHandler(UU) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((pU => pU !== UU))
      }
      receivedFeatureFlags(UU, pU, aU) {
        this._receivedFeatureFlags(UU, pU, aU)
      }
      _receivedFeatureFlags(UU, pU, aU) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const EU = function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            cU = arguments.length > 4 ? arguments[4] : void 0,
            XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : eA;
          const dU = ((UU, pU) => {
              const aU = UU.flags;
              if (aU) {
                const pU = Object.fromEntries(Object.keys(aU).map((UU => {
                    var pU;
                    return [UU, null !== (pU = aU[UU].variant) && void 0 !== pU ? pU : aU[UU].enabled]
                  }))),
                  EU = Object.fromEntries(Object.keys(aU).filter((UU => aU[UU].enabled)).filter((UU => {
                    var pU;
                    return !la(null === (pU = aU[UU].metadata) || void 0 === pU ? void 0 : pU.payload)
                  })).map((UU => {
                    var pU;
                    return [UU, null === (pU = aU[UU].metadata) || void 0 === pU ? void 0 : pU.payload]
                  })));
                return rc(rc({}, UU), {}, {
                  featureFlags: pU,
                  featureFlagPayloads: EU
                })
              }
              return UU.featureFlags && pU.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), UU
            })(UU, XU),
            hU = dU.flags,
            MU = dU.featureFlags,
            KU = dU.featureFlagPayloads;
          if (!MU) return;
          const VU = UU.requestId,
            bU = UU.evaluatedAt;
          if (Ta(MU)) {
            XU.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const UU = {};
            if (MU)
              for (let pU = 0; MU.length > pU; pU++) UU[MU[pU]] = !0;
            return {
              [HU]: MU,
              [nU]: UU,
              [AU]: !1
            }
          }
          let rU = MU,
            TU = KU,
            fU = hU;
          if (null == cU ? void 0 : cU.partialResponse) {
            const UU = Object.keys(rU),
              cU = TU || {};
            rU = rc(rc({}, pU), rU), TU = rc(rc({}, aU), cU), UU.forEach((UU => {
              UU in cU || null == TU || delete TU[UU]
            })), fU = rc(rc({}, EU), fU)
          } else if (UU.errorsWhileComputingFlags)
            if (hU) {
              const UU = new Set(Object.keys(hU).filter((UU => {
                var pU;
                return !(null === (pU = hU[UU]) || void 0 === pU ? void 0 : pU.failed)
              })));
              rU = rc(rc({}, pU), Object.fromEntries(Object.entries(rU).filter((pU => {
                let [aU] = pU;
                return UU.has(aU)
              }))));
              const cU = Object.fromEntries(Object.entries(TU || {}).filter((pU => {
                let [aU] = pU;
                return UU.has(aU)
              })));
              TU = rc(rc({}, aU), cU), UU.forEach((UU => {
                UU in cU || null == TU || delete TU[UU]
              })), fU = rc(rc({}, EU), Object.fromEntries(Object.entries(fU || {}).filter((pU => {
                let [aU] = pU;
                return UU.has(aU)
              }))))
            } else rU = rc(rc({}, pU), rU), TU = rc(rc({}, aU), TU), fU = rc(rc({}, EU), fU);
          return rc(rc({
            [HU]: Object.keys(gA(rU)),
            [nU]: rU || {},
            [CU]: TU || {},
            [sU]: fU || {},
            [AU]: !0 === UU.minimalFlagCalledEvents
          }, VU ? {
            [vU]: VU
          } : {}), bU ? {
            [DU]: bU
          } : {})
        }(UU, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), aU, this._logger);
        if (EU)
          if (!1 === (null == aU ? void 0 : aU.persist)) {
            const UU = !la(this._client.kv.get(nU));
            this._bootstrapState = EU, UU || this._set(EU)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(EU, UU, !!(null == aU ? void 0 : aU.partialResponse)), this._set(EU);
        else pU && this._fallBackToPersistedFlags();
        pU || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(pU)
      }
      override(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: UU,
          suppressWarning: pU
        })
      }
      overrideFeatureFlags(UU) {
        this._overrideFeatureFlags(UU)
      }
      _overrideFeatureFlags(UU) {
        if (this._client) {
          if (!1 === UU) return this._remove([rU, TU]), this._fireFeatureFlagsCallbacks(), void QA.info("All overrides cleared");
          if (Ta(UU)) return this._set({
            [rU]: oA(UU)
          }), this._fireFeatureFlagsCallbacks(), void QA.info("Flag overrides set", {
            flags: UU
          });
          if (UU && "object" == typeof UU && ("flags" in UU || "payloads" in UU)) {
            var pU;
            const aU = UU;
            this._override_warning = Boolean(null !== (pU = aU.suppressWarning) && void 0 !== pU && pU);
            const EU = {},
              cU = aU.flags,
              XU = aU.payloads;
            return cU && (EU[rU] = Ta(cU) ? oA(cU) : cU), XU && (EU[TU] = XU), Object.keys(EU).length && this._set(EU), !1 === cU && !1 === XU ? this._remove([rU, TU]) : !1 === cU ? this._remove(rU) : !1 === XU && this._remove(TU), this._fireFeatureFlagsCallbacks(), !1 === cU ? QA.info("Flag overrides cleared") : cU && QA.info("Flag overrides set", {
              flags: cU
            }), void(!1 === XU ? QA.info("Payload overrides cleared") : XU && QA.info("Payload overrides set", {
              payloads: XU
            }))
          }
          if (UU && "object" == typeof UU) return this._set({
            [rU]: UU
          }), this._fireFeatureFlagsCallbacks(), void QA.info("Flag overrides set", {
            flags: UU
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: UU
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(UU) {
        if (this.addFeatureFlagsHandler(UU), this._hasLoadedFlags) {
          const {
            flags: pU,
            flagVariants: aU
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            UU(pU, aU)
          } catch (UU) {
            this._logger.error("Error while running feature flags callback", UU)
          }
        }
        return () => this.removeFeatureFlagsHandler(UU)
      }
      updateEarlyAccessFeatureEnrollment(UU, pU, aU) {
        var EU;
        const cU = (this._prop("$early_access_features") || []).find((pU => pU.flagKey === UU)),
          XU = {
            [`$feature_enrollment/${UU}`]: pU
          },
          dU = {
            $feature_flag: UU,
            $feature_enrollment: pU,
            $set: XU
          };
        cU && (dU.$early_access_feature_name = cU.name), aU && (dU.$feature_enrollment_stage = aU);
        const sU = rc(rc({}, this.getFlagVariants()), {}, {
          [UU]: pU
        });
        null === (EU = this._crossTabPersistence) || void 0 === EU || EU.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [UU],
          $enabled_feature_flags: [UU],
          $stored_person_properties: Object.keys(XU)
        }), this._set({
          [HU]: Object.keys(gA(sU)),
          [nU]: sU,
          [KU]: rc(rc({}, this._prop("$stored_person_properties") || {}), XU)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var hU;
          null === (hU = this._client) || void 0 === hU || hU.capture("$feature_enrollment_update", dU)
        } catch (UU) {
          this._logger.error("Failed to capture early access feature enrollment", UU)
        }
      }
      getEarlyAccessFeatures(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = arguments.length > 2 ? arguments[2] : void 0;
        const EU = this._prop(dU);
        !EU || pU ? this._getEarlyAccessFeatures(UU, aU) : UU(EU)
      }
      _getEarlyAccessFeatures(UU, pU) {
        var aU = this;
        return ta((function*() {
          const EU = aU._client;
          if (!EU) return;
          const cU = pU ? `&${pU.map((UU=>`stage=${UU}`)).join("&")}` : "";
          let XU;
          try {
            const UU = yield EU.sendRequest(`/api/early_access_features/?token=${EU.projectToken}${cU}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!UU.json) return;
            XU = UU.json.earlyAccessFeatures, aU._set({
              [dU]: XU
            })
          } catch (UU) {
            return void aU._logger.error("Early access feature request failed", UU)
          }
          try {
            UU(XU)
          } catch (UU) {
            aU._logger.error("Early access feature callback failed", UU)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const UU = this.getFlags(),
          pU = this.getFlagVariants();
        return {
          flags: UU.filter((UU => pU[UU])),
          flagVariants: Object.keys(pU).filter((UU => pU[UU])).reduce(((UU, aU) => (UU[aU] = pU[aU], UU)), {})
        }
      }
      _fireFeatureFlagsCallbacks(UU) {
        this._rebuildEventProperties();
        const {
          flags: pU,
          flagVariants: aU
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((EU => {
          try {
            EU(pU, aU, {
              errorsLoading: UU
            })
          } catch (UU) {
            this._logger.error("Error while running feature flags callback", UU)
          }
        }))
      }
      setPersonPropertiesForFlags(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(UU, pU)
      }
      _setPersonPropertiesForFlags(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aU = this._prop("$stored_person_properties") || {},
          EU = (null == UU ? void 0 : UU.$set) || ((null == UU ? void 0 : UU.$set_once) ? {} : UU),
          cU = null == UU ? void 0 : UU.$set_once,
          XU = {};
        if (cU)
          for (const dU in cU)({}).hasOwnProperty.call(cU, dU) && (dU in aU || (XU[dU] = cU[dU]));
        this._set({
          [KU]: rc(rc(rc({}, aU), XU), EU)
        }), pU && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aU = rc({}, this._prop("$stored_person_properties") || {});
        UU.forEach((UU => {
          delete aU[UU]
        })), this._set({
          [KU]: aU
        }), pU && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(KU), UU && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aU = this._prop("$stored_group_properties") || {},
          EU = rc({}, aU);
        for (const cU of Object.keys(UU)) EU[cU] = rc(rc({}, aU[cU]), UU[cU]);
        this._set({
          [MU]: EU
        }), pU && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(UU) {
        if (UU) {
          const pU = this._prop("$stored_group_properties") || {};
          this._set({
            [MU]: rc(rc({}, pU), {}, {
              [UU]: {}
            })
          })
        } else this._remove(MU)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Fp"), this._settleReloads(this._activeReloads, "Fp"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const wA = jd("[FeatureFlags]");
    var OA = class {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(UU, pU)
      }
      update(UU, pU) {
        this._snapshot = ((UU, pU) => {
          var aU, EU, cU, XU, dU, HU, sU, hU;
          return {
            bootstrap: {
              featureFlags: null !== (aU = null === (EU = UU.bootstrap) || void 0 === EU ? void 0 : EU.featureFlags) && void 0 !== aU ? aU : void 0,
              featureFlagPayloads: null !== (cU = null === (XU = UU.bootstrap) || void 0 === XU ? void 0 : XU.featureFlagPayloads) && void 0 !== cU ? cU : void 0
            },
            remoteRequestsDisabled: pU,
            featureFlagsDisabled: !!UU.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!UU.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!UU.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: UU.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (dU = UU.remote_config_refresh_interval_ms) && void 0 !== dU ? dU : 3e5,
            idleRefreshBackoff: la(UU.remote_config_refresh_interval_ms),
            requestTimeoutMs: UU.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (HU = UU.feature_flag_request_max_retries) && void 0 !== HU ? HU : 1),
            compression: UU.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (sU = null !== (hU = UU.evaluation_contexts) && void 0 !== hU ? hU : UU.evaluation_environments) && void 0 !== sU ? sU : [],
            flagKeys: Ta(UU.flag_keys) ? UU.flag_keys : void 0
          }
        })(UU, pU), !UU.evaluation_environments || UU.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (wA.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), la(UU.flag_keys) || Ta(UU.flag_keys) || wA.error("Invalid flag_keys found:", UU.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Un = UU => La(UU) && ("RangeError" === UU.name && 0 === UU.message.indexOf("Maximum call stack size exceeded") || "InternalError" === UU.name && "too much recursion" === UU.message),
      pn = jd("[Error tracking]"),
      an = "webkit-masked-url:",
      En = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      cn = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", an],
      Xn = ["__firefox__", "__gCrWeb"],
      dn = "Refusing to render web experiment since the viewer is a likely bot",
      Hn = {
        icontains: (UU, pU) => pU.toLowerCase().indexOf(UU.toLowerCase()) > -1,
        not_icontains: (UU, pU) => -1 === pU.toLowerCase().indexOf(UU.toLowerCase()),
        regex: (UU, pU) => Hv(pU, UU),
        not_regex: (UU, pU) => !Hv(pU, UU),
        exact: (UU, pU) => pU === UU,
        is_not: (UU, pU) => pU !== UU
      },
      sn = jd("[Conversations]"),
      hn = "Conversations not available yet.";

    function Dn(UU, pU) {
      var aU, EU, cU, XU, dU, HU, sU;
      const hU = null !== (aU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== aU ? aU : 3e3,
        DU = null !== (EU = null == UU ? void 0 : UU.maxBufferSize) && void 0 !== EU ? EU : 100,
        vU = (null == pU ? void 0 : pU.consoleCapture) ? void 0 : null !== (cU = null == UU ? void 0 : UU.maxLogsPerInterval) && void 0 !== cU ? cU : 1e3,
        AU = la(vU) ? Math.max(DU, 2048) : Math.max(DU, vU),
        nU = rc(rc({}, function() {
          let UU = "",
            pU = "";
          try {
            var aU;
            const EU = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              cU = null == EU || null === (aU = EU.navigator) || void 0 === aU ? void 0 : aU.userAgent;
            cU && ([UU, pU] = mE(cU))
          } catch (UU) {}
          return function(UU, pU) {
            const aU = function(UU) {
              if (UU) return {}.hasOwnProperty.call(Wd, UU) ? Wd[UU] : UU
            }(UU);
            return rc(rc({}, aU ? {
              "os.name": aU
            } : {}), pU ? {
              "os.version": pU
            } : {})
          }(UU, pU)
        }()), null == UU ? void 0 : UU.resourceAttributes);
      return {
        serviceName: null !== (XU = null !== (dU = null == nU ? void 0 : nU["service.name"]) && void 0 !== dU ? dU : null == UU ? void 0 : UU.serviceName) && void 0 !== XU ? XU : null == pU ? void 0 : pU.serviceNameDefault,
        serviceVersion: null !== (HU = null == nU ? void 0 : nU["service.version"]) && void 0 !== HU ? HU : null == UU ? void 0 : UU.serviceVersion,
        environment: null !== (sU = null == nU ? void 0 : nU["deployment.environment"]) && void 0 !== sU ? sU : null == UU ? void 0 : UU.environment,
        resourceAttributes: nU,
        beforeSend: null == UU ? void 0 : UU.beforeSend,
        flushIntervalMs: hU,
        maxBufferSize: DU,
        maxQueueSize: AU,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: hU,
        maxLogsPerInterval: vU,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const vn = ["debug", "log", "warn", "error", "info"],
      An = UU => {
        for (; null == UU ? void 0 : UU.__rrweb_original__;) UU = UU.__rrweb_original__;
        return UU
      },
      nn = "console",
      Mn = "__posthogHandledLogsRequestError",
      Kn = (UU, pU) => {
        const aU = UU instanceof Error ? UU : new Error(pU);
        return aU[Mn] = !0, aU
      },
      Vn = UU => !!UU && "object" == typeof UU && !0 === UU[Mn];
    var bn = class {
      get _coreLogger() {
        var UU = this;
        return rc(rc({}, this._logger), {}, {
          error: function() {
            for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
            aU.some(Vn) || UU._logger.error(...aU)
          }
        })
      }
      constructor(UU, pU) {
        var aU;
        this._configSource = UU, this._getSdkContext = pU, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = jd("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var UU, pU;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (UU = this._core) || void 0 === UU || UU.onReconnect(), null === (pU = this._consoleCore) || void 0 === pU || pU.onReconnect())
        }, this._isLogsEnabled = !!(null === (aU = UU.get()) || void 0 === aU ? void 0 : aU.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (EU) {
            this._window = void 0
          }
          this._window && (wd(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(UU, pU, aU, EU) {
        this._listenForReconnect();
        const cU = Dn(this._configSource.get(), aU);
        return [new Bd(this._createHost(UU, pU), cU, this._coreLogger, (() => this._getSdkContext()), (UU => UU()), void 0, EU), cU]
      }
      _getCore() {
        const UU = this._configSource.get();
        var pU;
        return this._core && this._resolvedFrom === UU || (null === (pU = this._core) || void 0 === pU || pU.reset(), this._resolvedFrom = UU, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (UU => {
          this._queue = UU
        }))), this._core
      }
      _getConsoleCore() {
        const UU = this._configSource.get();
        var pU;
        return this._consoleCore && this._consoleResolvedFrom === UU || (null === (pU = this._consoleCore) || void 0 === pU || pU.reset(), this._consoleResolvedFrom = UU, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (UU => {
          this._consoleQueue = UU
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, nn)), this._consoleCore
      }
      setup(UU) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = UU, this._logger = UU.logger.createLogger("[logs]"), IA(UU.kv.initialize(), (() => {
          this._disposed || this._finishSetup(UU)
        }))
      }
      _finishSetup(UU) {
        var pU;
        this._listenForReconnect(), (null === (pU = this._configSource.get()) || void 0 === pU ? void 0 : pU.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && UU.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let aU = !1;
        const EU = UU.onRemoteConfig((UU => {
          var pU;
          aU = UU.ok && !0 === (null === (pU = UU.config.logs) || void 0 === pU ? void 0 : pU.captureConsoleLogs), this.onRemoteConfig(UU)
        }));
        this._disposed ? EU.dispose() : (this._remoteConfigSubscription = EU, aU || this.loadIfEnabled())
      }
      dispose() {
        var UU, pU, aU, EU, cU, XU, dU;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (pU = this._window) || void 0 === pU || pU.removeEventListener("online", this._onReconnect), null === (aU = this._consoleLogsDispose) || void 0 === aU || aU.call(this), this._consoleLogsDispose = void 0, null === (EU = this._core) || void 0 === EU || EU.clearQueue(), null === (cU = this._consoleCore) || void 0 === cU || cU.clearQueue(), null === (XU = this._core) || void 0 === XU || XU.reset(), null === (dU = this._consoleCore) || void 0 === dU || dU.reset())
      }
      onRemoteConfig(UU) {
        var pU, aU;
        if (this._disposed) return;
        const EU = UU.ok ? null === (pU = UU.config.logs) || void 0 === pU ? void 0 : pU.captureConsoleLogs : void 0;
        Ia(EU) ? this._stopRecorderStartedByPersistedHint() : (null === (aU = this._client) || void 0 === aU || aU.kv.set(this._configSource.captureHintKey, !!EU), EU ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var UU, pU, aU, EU;
        this._stopConsoleRecorder(), null === (UU = this._core) || void 0 === UU || UU.clearQueue(), this._queue = [], null === (pU = this._core) || void 0 === pU || pU.reset(), null === (aU = this._consoleCore) || void 0 === aU || aU.clearQueue(), this._consoleQueue = [], null === (EU = this._consoleCore) || void 0 === EU || EU.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(UU) {
        !this._disposed && this._client && this._getCore().captureLog(UU)
      }
      captureConsoleLog(UU) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(UU)
      }
      captureBufferedConsoleLog(UU, pU, aU) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(UU, {
          context: pU,
          occurredAtMs: aU
        })
      }
      _onOptOut() {
        var UU;
        this._stopConsoleRecorder(), null === (UU = this._consoleCore) || void 0 === UU || UU.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var UU, pU = this;
        if (this._isRecordingConsole || !(null === (UU = this._window) || void 0 === UU ? void 0 : UU.console)) return;
        const aU = Dn(this._configSource.get()).maxBufferSize;
        let EU = !0;
        this._consoleRecorderUnpatchers.push((() => {
          EU = !1
        }));
        for (const cU of vn) {
          let XU;
          try {
            XU = An(this._window.console[cU])
          } catch (UU) {
            continue
          }
          XU && this._consoleRecorderUnpatchers.push(DA(this._window.console, cU, (UU => {
            const dU = function() {
              for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
              try {
                EU && pU._recordConsoleEntry(cU, dU, aU)
              } catch (cU) {}
              return UU.apply(pU._window.console, dU)
            };
            return dU.__rrweb_original__ = XU, dU
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(UU, pU, aU) {
        var EU;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== pU.length)
          if (null === (EU = this._client) || void 0 === EU ? void 0 : EU.canCapture) {
            if (aU > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: UU,
                  args: pU,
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
          for (const UU of this._consoleRecorderUnpatchers) UU();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const UU = this._consoleBuffer;
        return this._stopConsoleRecorder(), UU
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (UU, pU) => this.captureLog({
            body: UU,
            level: "trace",
            attributes: pU
          }),
          debug: (UU, pU) => this.captureLog({
            body: UU,
            level: "debug",
            attributes: pU
          }),
          info: (UU, pU) => this.captureLog({
            body: UU,
            level: "info",
            attributes: pU
          }),
          warn: (UU, pU) => this.captureLog({
            body: UU,
            level: "warn",
            attributes: pU
          }),
          error: (UU, pU) => this.captureLog({
            body: UU,
            level: "error",
            attributes: pU
          }),
          fatal: (UU, pU) => this.captureLog({
            body: UU,
            level: "fatal",
            attributes: pU
          })
        }), this._capture_logger
      }
      flushLogs(UU) {
        this._client && (UU ? this._flushViaTransport(UU) : (this._core && this._core.flush().catch((UU => this._logFlushError(UU))), this._consoleCore && this._consoleCore.flush().catch((UU => this._logFlushError(UU)))))
      }
      flush() {
        var UU = this;
        return ta((function*() {
          var pU, aU;
          const EU = null === (pU = UU._core) || void 0 === pU ? void 0 : pU.flush().catch((pU => UU._logFlushError(pU))),
            cU = null === (aU = UU._consoleCore) || void 0 === aU ? void 0 : aU.flush().catch((pU => UU._logFlushError(pU)));
          yield EU, yield cU
        }))()
      }
      _logFlushError(UU) {
        Vn(UU) || this._logger.error("PostHog logs flush failed:", UU)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const UU = this._getConsoleLoader();
        if (UU) {
          this._isLoading = !0;
          try {
            UU(((UU, pU) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (UU || !pU) this._logger.error("Could not load logs script", UU), this._stopConsoleRecorder();
                else {
                  const UU = this._takeConsoleBuffer();
                  this._consoleLogsDispose = pU.initialize(this._client), this._isLoaded = !0, UU.length > 0 && pU.replay(this._client, UU)
                }
            }))
          } catch (UU) {
            throw this._isLoading = !1, UU
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(UU, pU) {
        const aU = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !aU.canCapture
          },
          getPersistedProperty: pU => pU === ha.LogsQueue ? UU() : void 0,
          setPersistedProperty(UU, aU) {
            UU === ha.LogsQueue && pU(null != aU ? aU : [])
          },
          _sendLogsBatch: UU => this._sendLogsBatch(UU),
          getLibraryId: () => aU.library.name,
          getLibraryVersion: () => aU.library.version
        }
      }
      _sendLogsBatch(UU) {
        return new Promise((pU => {
          if (Gs(this._consecutiveStatusZeroFailures, 3)) return void pU({
            kind: "fatal",
            error: Kn(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let aU = !1;
          const EU = UU => {
              aU || (aU = !0, clearTimeout(cU), pU(UU))
            },
            cU = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), EU({
                kind: "retry-later",
                error: Kn(void 0, "logs request timed out")
              })
            }), 9e4),
            XU = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: UU,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((UU => {
            var pU;
            const aU = UU.statusCode;
            this._trackEndpointReachability(aU, XU), aU >= 200 && 300 > aU ? EU({
              kind: "ok"
            }) : 413 === aU ? EU({
              kind: "too-large"
            }) : 0 !== aU && 408 !== aU && 429 !== aU && 500 > aU ? EU({
              kind: "fatal",
              error: new Error(`logs request failed with status ${aU}`)
            }) : 0 === aU ? (UU.error || this._logger.warn("Logs request failed before receiving an HTTP response"), EU({
              kind: "retry-later",
              error: Kn(UU.error, "logs request failed before receiving an HTTP response")
            })) : EU({
              kind: "retry-later",
              error: null !== (pU = UU.error) && void 0 !== pU ? pU : new Error(`logs request failed with status ${aU}`)
            })
          }), (UU => {
            EU({
              kind: "retry-later",
              error: UU
            })
          }))
        }))
      }
      _trackEndpointReachability(UU, pU) {
        (0 !== UU || pU) && (this._consecutiveStatusZeroFailures = Ss(UU, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(UU) {
        this._queue.length > 0 && this._drainQueueViaTransport(UU, this._queue, this._resolvedConfig, this._client.library.name, (UU => {
          this._queue = UU
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(UU, this._consoleQueue, this._consoleResolvedConfig, nn, (UU => {
          this._consoleQueue = UU
        }))
      }
      _drainQueueViaTransport(UU, pU, aU, EU, cU) {
        if (0 === pU.length) return;
        const XU = pU.map((UU => UU.record));
        cU([]);
        const dU = Id(XU, Pd(aU, this._client.library.name, this._client.library.version), EU, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: dU,
          compression: "best-available",
          transport: UU,
          timeoutMs: 6e4
        }).catch((UU => this._logFlushError(UU)))
      }
    };
    const Cn = jd("[NetworkMetrics]"),
      rn = () => {
        var UU;
        return (null == mp || null === (UU = mp.performance) || void 0 === UU ? void 0 : UU.now) ? mp.performance.now() : Date.now()
      },
      Tn = {
        "http:": 80,
        "https:": 443
      },
      fn = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Wn = (UU, pU) => {
        var aU;
        const EU = String(pU);
        return {
          method: String(UU).toUpperCase(),
          url: (null === (aU = Qs(EU)) || void 0 === aU ? void 0 : aU.href) || EU
        }
      },
      qn = function(UU, pU, aU, EU, cU, XU) {
        let dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var HU, sU;
          const hU = cU();
          if (!hU) return;
          const DU = aU || void 0,
            vU = rn() - EU,
            AU = Qs(pU.url);
          if (AU && "http:" !== AU.protocol && "https:" !== AU.protocol) return;
          const nU = {
              url: (null == AU ? void 0 : AU.href) || pU.url,
              method: pU.method
            },
            MU = fa(hU.name) ? hU.name(nU) : Ra(hU.name) ? hU.name : "http.client.request.duration";
          if (!MU) return;
          const KU = dU && !DU ? void 0 : ((UU, pU) => UU ? 400 > UU ? void 0 : String(UU) : (null == pU ? void 0 : pU.name) || "_OTHER")(DU, XU),
            VU = rc(rc(rc(rc(rc({}, (UU => {
              const pU = fn.has(UU) ? UU : "_OTHER";
              return rc({
                "http.request.method": pU
              }, "_OTHER" === pU && UU !== pU ? {
                "http.request.method_original": UU
              } : {})
            })(nU.method)), AU ? (UU => {
              return {
                "server.address": UU.hostname.startsWith("[") && UU.hostname.endsWith("]") ? UU.hostname.slice(1, -1) : UU.hostname,
                "server.port": Number(UU.port) || Tn[UU.protocol],
                "url.scheme": UU.protocol.slice(0, -1),
                "url.template": (pU = UU.pathname, pU.split("/").map((UU => (UU => /^\d+$/.test(UU) || UU.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(UU))(UU) ? ":id" : UU)).join("/"))
              };
              var pU
            })(AU) : {}), DU ? {
              "http.response.status_code": DU
            } : {}), KU ? {
              "error.type": KU
            } : {}), null === (HU = hU.attributes) || void 0 === HU ? void 0 : HU.call(hU, nU, {
              status: DU,
              durationMs: vU
            }));
          null === (sU = UU.metrics) || void 0 === sU || sU.histogram(MU, vU, {
            unit: "ms",
            attributes: VU
          })
        } catch (UU) {
          Cn.error("Failed to record network metric", UU)
        }
      },
      Rn = () => {},
      Fn = (UU, pU) => fa(null == mp ? void 0 : mp.fetch) ? DA(mp, "fetch", (aU => function() {
        for (var EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
        const dU = rn(),
          HU = aU.apply(this, cU);
        if (!pU()) return HU;
        try {
          var sU, hU, DU;
          const [aU, EU] = cU, XU = Wn(null !== (sU = null !== (hU = null == EU ? void 0 : EU.method) && void 0 !== hU ? hU : null == aU ? void 0 : aU.method) && void 0 !== sU ? sU : "GET", null !== (DU = null == aU ? void 0 : aU.url) && void 0 !== DU ? DU : aU);
          return HU.then((aU => (qn(UU, XU, null == aU ? void 0 : aU.status, dU, pU, void 0, !0), aU)), (aU => {
            throw qn(UU, XU, void 0, dU, pU, aU), aU
          }))
        } catch (UU) {
          return Cn.error("Failed to observe fetch", UU), HU
        }
      })) : Rn,
      Pn = (UU, pU) => {
        var aU;
        const EU = null == mp || null === (aU = mp.XMLHttpRequest) || void 0 === aU ? void 0 : aU.prototype;
        if (!EU) return Rn;
        const cU = new WeakMap,
          XU = DA(EU, "open", (UU => function() {
            for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
            try {
              (() => RD.has(this))() || cU.set(this, Wn(aU[0], aU[1]))
            } catch (UU) {
              Cn.error("Failed to observe XHR open", UU)
            }
            return UU.apply(this, aU)
          })),
          dU = DA(EU, "send", (aU => function() {
            let EU;
            try {
              const aU = cU.get(this);
              if (aU && pU()) {
                const cU = rn();
                EU = () => {
                  this.removeEventListener("loadend", EU), qn(UU, aU, this.status, cU, pU)
                }, wd(this, "loadend", EU)
              }
            } catch (UU) {
              Cn.error("Failed to observe XHR send", UU)
            }
            try {
              for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
              return aU.apply(this, dU)
            } catch (UU) {
              throw EU && this.removeEventListener("loadend", EU), UU
            }
          }));
        return () => {
          XU(), dU()
        }
      },
      In = new WeakMap,
      Zn = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      xn = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function zn(UU) {
      if (UU) return !0 === UU ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== UU.intent,
        model: !1 !== UU.model
      }
    }

    function Bn(UU, pU) {
      return {}.hasOwnProperty.call(UU, pU)
    }

    function un(UU, pU) {
      const aU = Object.create(UU);
      return pU && Object.defineProperty(aU, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: pU
      }), aU
    }

    function Yn(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Ra(UU)) return;
      const EU = UU.trim();
      return EU ? (aU ? vd(EU, xn) : EU).slice(0, pU) : void 0
    }

    function Nn(UU) {
      try {
        return Wa(UU) && !0 === UU.isError
      } catch (UU) {
        return !1
      }
    }
    const Ln = {
        featureFlags: class extends mA {
          constructor(UU) {
            const pU = new OA(UU.config, UU._shouldDisableFlags());
            super(pU), this.name = Rv, this._instance = UU, this._mutableConfigSource = pU
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(UU, pU) {
            this._mutableConfigSource.update(UU, pU), this._onConfigUpdated()
          }
        }
      },
      Gn = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var UU;
            return !!(null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.isStarted)
          }
          get status() {
            var UU, pU;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (UU = null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU ? void 0 : pU.status) && void 0 !== UU ? UU : this._recordingStatus
          }
          constructor(UU) {
            if (this._instance = UU, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = bA, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var UU, pU;
                if (!(null == Ua ? void 0 : Ua.visibilityState) || "visible" === Ua.visibilityState) return !0;
                const aU = null == mp || null === (UU = mp.performance) || void 0 === UU || null === (pU = UU.getEntriesByType) || void 0 === pU ? void 0 : pU.call(UU, "visibility-state");
                return !(null == aU ? void 0 : aU.length) || aU.some((UU => "visible" === UU.name))
              })(), this._onVisibilityChange = () => {
                var UU, pU;
                "visible" === (null == Ua ? void 0 : Ua.visibilityState) && (this._documentWasEverVisible = !0, null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (pU = UU.setDocumentWasEverVisible) || void 0 === pU || pU.call(UU, !0))
              }, !this._instance.sessionManager) throw rA.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == Ua ? void 0 : Ua.addEventListener) && wd(Ua, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: UU = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var pU;
            this._sessionRecordingDisposed = !0, null == Ua || null === (pU = Ua.removeEventListener) || void 0 === pU || pU.call(Ua, "visibilitychange", this._onVisibilityChange), UU ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var UU;
            const pU = !!(null === (UU = this._instance.get_property("$session_recording_remote_config")) || void 0 === UU ? void 0 : UU.enabled),
              aU = !this._config.disable_session_recording,
              EU = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return mp && pU && aU && !EU
          }
          startIfEnabledOrStop(UU) {
            var pU;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU ? void 0 : pU.isStarted)) return;
            const aU = !la(Object.assign) && !la(Array.from);
            this._isRecordingEnabled && aU ? (this._lazyLoadAndStart(UU), rA.info("starting")) : (this._recordingStatus = bA, this.stopRecording())
          }
          _lazyLoadAndStart(UU) {
            var pU, aU;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = CA), (null == sa || null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.rrweb) || void 0 === pU ? void 0 : pU.record) && (null === (aU = sa.__PosthogExtensions__) || void 0 === aU ? void 0 : aU.initSessionRecording)) this._onScriptLoaded(UU);
              else {
                var EU, cU;
                const pU = this._instance.sessionManager;
                null === (EU = sa.__PosthogExtensions__) || void 0 === EU || null === (cU = EU.loadExternalDependency) || void 0 === cU || cU.call(EU, this._instance, this._scriptName, (aU => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === pU) return aU ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), rA.error("could not load recorder", aU)) : void this._onScriptLoaded(UU);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var UU, pU;
            null === (UU = this._persistFlagsOnSessionListener) || void 0 === UU || UU.call(this), this._persistFlagsOnSessionListener = void 0, null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU || pU.stop()
          }
          _discardRecording() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var pU, aU;
            null === (pU = this._persistFlagsOnSessionListener) || void 0 === pU || pU.call(this), this._persistFlagsOnSessionListener = void 0, null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU || aU.discard({
              discardProducerEvents: UU
            })
          }
          _resetSampling() {
            var UU, pU;
            null === (UU = this._persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (pU = this._persistence) || void 0 === pU || pU.unregister("$replay_sample_rate")
          }
          _validateSampleRate(UU, pU) {
            if (Ia(UU)) return null;
            const aU = Za(UU) ? UU : parseFloat(UU);
            return "number" != typeof(EU = aU) || !Number.isFinite(EU) || 0 > EU || EU > 1 ? (rA.warn(`${pU} must be between 0 and 1. Ignoring invalid value:`, UU), null) : aU;
            var EU
          }
          _persistRemoteConfig(UU) {
            if (this._persistence) {
              var pU, aU;
              const EU = this._persistence,
                cU = () => {
                  var pU;
                  const aU = !1 === UU.sessionRecording ? void 0 : UU.sessionRecording,
                    cU = this._validateSampleRate(null === (pU = this._config.session_recording) || void 0 === pU ? void 0 : pU.sampleRate, "session_recording.sampleRate"),
                    XU = this._validateSampleRate(null == aU ? void 0 : aU.sampleRate, "remote config sampleRate"),
                    dU = null != cU ? cU : XU;
                  Ia(dU) && this._resetSampling();
                  const HU = null == aU ? void 0 : aU.minimumDurationMilliseconds;
                  EU.register({
                    [tU]: rc(rc({
                      cache_timestamp: Date.now(),
                      enabled: !!aU
                    }, aU), {}, {
                      networkPayloadCapture: rc({
                        capturePerformance: UU.capturePerformance
                      }, null == aU ? void 0 : aU.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == aU ? void 0 : aU.recordCanvas,
                        fps: null == aU ? void 0 : aU.canvasFps,
                        quality: null == aU ? void 0 : aU.canvasQuality
                      },
                      sampleRate: dU,
                      minimumDurationMilliseconds: la(HU) ? null : HU,
                      endpoint: null == aU ? void 0 : aU.endpoint,
                      triggerMatchType: null == aU ? void 0 : aU.triggerMatchType,
                      masking: null == aU ? void 0 : aU.masking,
                      urlTriggers: null == aU ? void 0 : aU.urlTriggers,
                      version: null == aU ? void 0 : aU.version,
                      triggerGroups: null == aU ? void 0 : aU.triggerGroups
                    })
                  })
                };
              cU(), null === (pU = this._persistFlagsOnSessionListener) || void 0 === pU || pU.call(this), this._persistFlagsOnSessionListener = null === (aU = this._instance.sessionManager) || void 0 === aU ? void 0 : aU.onSessionId(cU)
            }
          }
          onRemoteConfig(UU) {
            const pU = UU.ok ? UU.config : void 0;
            return pU && "sessionRecording" in pU ? !1 === pU.sessionRecording ? (this._persistRemoteConfig(pU), void this._discardRecording()) : (this._persistRemoteConfig(pU), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [xp]: !0
            }), rA.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var aU;
            (null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU ? void 0 : aU.log) ? this._lazyLoadedSessionRecording.log(UU, pU): rA.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var UU, pU;
            const aU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.get_property(tU);
            return (null == aU || null === (pU = aU.scriptConfig) || void 0 === pU ? void 0 : pU.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const UU = this._instance.get_property(tU);
            if (!UU) return !1;
            let pU;
            try {
              pU = "object" == typeof UU ? UU : JSON.parse(UU)
            } catch (UU) {
              return rA.warn("persisted remote config for session recording is invalid and will be ignored", UU), !1
            }
            return !Ia(pU.cache_timestamp) && 36e5 >= Date.now() - pU.cache_timestamp
          }
          _onScriptLoaded(UU) {
            var pU, aU, EU;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.initSessionRecording)) return rA.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Zp]: !0
              });
              var cU;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (cU = sa.__PosthogExtensions__) || void 0 === cU ? void 0 : cU.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", rA.info("persisted remote config is stale, requesting fresh config before starting"), void new th(this._instance).load()
              }
              this._recordingStatus = CA, null === (aU = (EU = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === aU || aU.call(EU, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(UU)
            } else this._recordingStatus = bA
          }
          onRRwebEmit(UU) {
            var pU, aU;
            null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU || null === (aU = pU.onRRwebEmit) || void 0 === aU || aU.call(pU, UU)
          }
          overrideLinkedFlag() {
            var UU, pU;
            this._lazyLoadedSessionRecording || null === (pU = this._persistence) || void 0 === pU || pU.register({
              $replay_override_linked_flag: !0
            }), null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || UU.overrideLinkedFlag()
          }
          overrideSampling() {
            var UU, pU;
            this._lazyLoadedSessionRecording || null === (pU = this._persistence) || void 0 === pU || pU.register({
              $replay_override_sampling: !0
            }), null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || UU.overrideSampling()
          }
          overrideTrigger(UU) {
            var pU, aU;
            this._lazyLoadedSessionRecording || null === (aU = this._persistence) || void 0 === aU || aU.register({
              ["url" === UU ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU || pU.overrideTrigger(UU)
          }
          get sdkDebugProperties() {
            var UU;
            const pU = {};
            for (const EU of TA) {
              var aU;
              const UU = null === (aU = this._instance.sessionPersistence) || void 0 === aU ? void 0 : aU.get_property(EU);
              la(UU) || (pU[EU] = UU)
            }
            return rc(rc({}, pU), (null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(UU, pU) {
            var aU;
            return !!(null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU ? void 0 : aU.tryAddCustomEvent(UU, pU))
          }
          flushBeforeIdentityReset() {
            var UU, pU;
            null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (pU = UU.flushBeforeIdentityReset) || void 0 === pU || pU.call(UU)
          }
        }
      },
      Sn = {
        autocapture: class extends XA {
          constructor(UU) {
            super(new dA(UU)), this.instance = UU
          }
        },
        historyAutocapture: class {
          constructor(UU) {
            this._isFlushingPageview = !1, this._instance = UU, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const UU = this._getCaptureOptions();
            return !!(UU.path || UU.search || this._shouldCaptureHashChanges(UU))
          }
          startIfEnabled() {
            this.isEnabled && (Sd.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Sd.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            mp && mp.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(UU) {
            var pU;
            if (!mp || (null === (pU = mp.history[UU]) || void 0 === pU ? void 0 : pU.__posthog_wrapped__)) return;
            const aU = this;
            DA(mp.history, UU, (pU => function(EU, cU, XU) {
              var dU;
              aU._isUrlChanging(XU) && aU._flushPendingPageview(), pU.call(this, EU, cU, XU), aU._capturePageview(UU, !aU._isFlushingPageview && "popstate" !== (null == mp || null === (dU = mp.event) || void 0 === dU ? void 0 : dU.type))
            }))
          }
          _getCurrentLocation() {
            const UU = null == mp ? void 0 : mp.location;
            if (null == UU ? void 0 : UU.pathname) return {
              pathname: UU.pathname,
              search: UU.search,
              hash: UU.hash
            }
          }
          _getCaptureOptions() {
            const UU = this._instance.config.capture_pageview;
            return "history_change" === UU ? {
              path: !0
            } : Wa(UU) ? UU : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(UU) {
            const pU = this._getCaptureOptions(),
              aU = this._lastLocation;
            return !(!aU || !(pU.path && UU.pathname !== aU.pathname || pU.search && UU.search !== aU.search || this._shouldCaptureHashChanges(pU) && UU.hash !== aU.hash))
          }
          _capturePageview(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              pU || this._flushPendingPageview();
              const aU = this._getCurrentLocation();
              if (!aU) return;
              if (this._hasLocationChanged(aU)) {
                const aU = () => this._instance.capture(yp, {
                  navigation_type: UU
                });
                pU ? (this._pendingPageview = aU, Promise.resolve().then((() => this._flushPendingPageview()))) : aU()
              }
              this._lastLocation = aU
            } catch (pU) {
              Sd.error(`Error capturing ${UU} pageview`, pU)
            }
          }
          _isUrlChanging(UU) {
            var pU, aU;
            return !(Ia(UU) || !mp) && (null === (pU = Qs(String(UU))) || void 0 === pU ? void 0 : pU.href) !== (null === (aU = mp.location) || void 0 === aU ? void 0 : aU.href)
          }
          _flushPendingPageview() {
            const UU = this._pendingPageview;
            if (UU) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                UU()
              } catch (UU) {
                Sd.error("Error capturing deferred pageview", UU)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const UU = () => {
              this._capturePageview("popstate")
            };
            wd(mp, "popstate", UU), this._popstateListener = () => {
              mp && mp.removeEventListener("popstate", UU)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const UU = () => {
              this._capturePageview("hashchange")
            };
            wd(mp, "hashchange", UU), this._hashchangeListener = () => {
              mp && mp.removeEventListener("hashchange", UU)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(UU) {
            var pU;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = UU, this._enabledServerSide = !!(null === (pU = this.instance.persistence) || void 0 === pU ? void 0 : pU.props[YU]), this.rageclicks = new Ov(UU.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let UU = 5e3;
            return Wa(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (UU = this._config.capture_heatmaps.flush_interval_milliseconds), UU
          }
          get isEnabled() {
            return Ia(this._config.capture_heatmaps) ? Ia(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              fA.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var UU;
              clearInterval(null !== (UU = this._flushInterval) && void 0 !== UU ? UU : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const pU = UU.config;
            if (!("heatmaps" in pU)) return;
            const aU = !!pU.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [YU]: aU
            }), this._enabledServerSide = aU, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const UU = this._buffer;
            return this._buffer = void 0, UU
          }
          _onDeadClick(UU) {
            WA(UU.originalEvent) && this._onClick(UU.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Ua ? void 0 : Ua.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            mp && Ua && (this._flushHandler = this._flush.bind(this), wd(mp, Jp, this._flushHandler), this._onClickHandler = UU => this._onClick(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = UU => this._onMouseMove(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new ls(this.instance, Ws, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wd(Ua, fU, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var UU;
            mp && Ua && (this._flushHandler && mp.removeEventListener(Jp, this._flushHandler), this._onClickHandler && Ua.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && Ua.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && Ua.removeEventListener(fU, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (UU = this._deadClicksCapture) || void 0 === UU || UU.stop(), this._initialized = !1)
          }
          _getProperties(UU, pU) {
            const aU = this.instance.scrollManager.scrollY(),
              EU = this.instance.scrollManager.scrollX(),
              cU = this.instance.scrollManager.scrollElement(),
              XU = function(UU, pU, aU) {
                let EU = UU;
                for (; EU && zH(EU) && !BH(EU, "body");) {
                  if (EU === aU) return !1;
                  let HU;
                  try {
                    var cU, XU, dU;
                    HU = null === (cU = null !== (XU = null === (dU = EU.ownerDocument) || void 0 === dU ? void 0 : dU.defaultView) && void 0 !== XU ? XU : mp) || void 0 === cU ? void 0 : cU.getComputedStyle(EU).position
                  } catch (UU) {
                    return !1
                  }
                  if (na(pU, HU)) return !0;
                  EU = JH(EU)
                }
                return !1
              }(jH(UU), ["fixed", "sticky"], cU);
            return {
              x: UU.clientX + (XU ? 0 : EU),
              y: UU.clientY + (XU ? 0 : aU),
              target_fixed: XU,
              type: pU
            }
          }
          _onClick(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var aU;
            if (xH(UU.target) || !WA(UU)) return;
            const EU = this._getProperties(UU, pU);
            (null === (aU = this.rageclicks) || void 0 === aU ? void 0 : aU.isRageClick(UU.clientX, UU.clientY, (new Date).getTime())) && cs(jH(UU), this.instance.config.rageclick) && this._capture(rc(rc({}, EU), {}, {
              type: "rageclick"
            })), this._capture(EU)
          }
          _onMouseMove(UU) {
            !xH(UU.target) && WA(UU) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(UU, "mousemove"))
            }), 500))
          }
          _capture(UU) {
            if (!mp) return;
            const pU = this._config.disable_capture_url_hashes ? vc(mp.location.href) : mp.location.href,
              aU = this._config.custom_personal_data_properties,
              EU = this._config.mask_personal_data_properties ? [...os, ...aU || []] : [],
              cU = ys(pU, EU, ms);
            this._buffer = this._buffer || {}, this._buffer[cU] || (this._buffer[cU] = []), this._buffer[cU].push(UU)
          }
          _flush() {
            this._buffer && !qa(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: ls,
        webVitalsAutocapture: class {
          constructor(UU) {
            var pU;
            this._instance = UU, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", rc({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((UU, pU) => rc(rc({}, UU), {}, {
                [`$web_vitals_${pU.name}_event`]: rc({}, pU),
                [`$web_vitals_${pU.name}_value`]: pU.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = UU => {
              var pU;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Ia(null == UU ? void 0 : UU.name) || Ia(null == UU ? void 0 : UU.value)) return void AA.error("Invalid metric received", UU);
              const aU = "string" == typeof UU.navigationURL ? UU.navigationURL : void 0,
                EU = this._maskedURL(aU);
              if (la(EU)) return;
              const cU = Za(UU.navigationId) || "string" == typeof UU.navigationId ? `navigation:${UU.navigationId}` : `url:${EU}`;
              if (this._maxAllowedValue && UU.value >= this._maxAllowedValue) return void AA.error("Ignoring metric with value >= " + this._maxAllowedValue, UU);
              this._buffer.navigationKey !== cU && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), la(this._buffer.navigationKey) && (this._buffer.navigationKey = cU, this._buffer.url = EU), this._buffer.firstMetricTimestamp = la(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const XU = null === (pU = this._instance.sessionManager) || void 0 === pU ? void 0 : pU.checkAndGetSessionAndWindowId(!0),
                dU = rc(rc(rc({}, UU), aU ? {
                  navigationURL: EU
                } : {}), {}, {
                  $current_url: EU,
                  timestamp: Date.now()
                });
              if (delete dU.entries, Wa(UU.attribution) && this.attributionMetrics.indexOf(UU.name) > -1) {
                const pU = {};
                for (const aU of VA) {
                  const EU = "url" === aU && "string" == typeof UU.attribution[aU] ? this._maskedURL(UU.attribution[aU]) : UU.attribution[aU];
                  la(EU) || (pU[aU] = EU)
                }
                dU.attribution = pU
              } else delete dU.attribution;
              la(XU) || (dU.$session_id = XU.sessionId, dU.$window_id = XU.windowId), this._buffer.metrics.push(dU), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let UU, pU, aU, EU, cU = !1;
              const XU = sa.__PosthogExtensions__,
                dU = null == XU ? void 0 : XU.postHogWebVitalsCallbacksByFlavor,
                HU = (null == dU ? void 0 : dU[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && la(dU) ? null == XU ? void 0 : XU.postHogWebVitalsCallbacks : void 0);
              if (!la(HU)) {
                const XU = HU.withoutAttribution,
                  dU = this.attributionMetrics;
                cU = !la(XU), UU = dU.indexOf("LCP") > -1 ? HU.onLCP : (null == XU ? void 0 : XU.onLCP) || HU.onLCP, pU = dU.indexOf("CLS") > -1 ? HU.onCLS : (null == XU ? void 0 : XU.onCLS) || HU.onCLS, aU = dU.indexOf("FCP") > -1 ? HU.onFCP : (null == XU ? void 0 : XU.onFCP) || HU.onFCP, EU = dU.indexOf("INP") > -1 ? HU.onINP : (null == XU ? void 0 : XU.onINP) || HU.onINP
              }
              if (!(UU && pU && aU && EU)) return void AA.error("web vitals callbacks not loaded - not starting");
              const sU = {
                  reportSoftNavs: this.useSoftNavs
                },
                hU = cU && this.attributionMetrics.indexOf("INP") > -1 ? rc(rc({}, sU), {}, {
                  includeProcessedEventEntries: !1
                }) : sU;
              this.allowedMetrics.indexOf("LCP") > -1 && UU(this._addToBuffer.bind(this), sU), this.allowedMetrics.indexOf("CLS") > -1 && pU(this._addToBuffer.bind(this), sU), this.allowedMetrics.indexOf("FCP") > -1 && aU(this._addToBuffer.bind(this), sU), this.allowedMetrics.indexOf("INP") > -1 && EU(this._addToBuffer.bind(this), hU), this._initialized = !0
            }, this._enabledServerSide = !!(null === (pU = this._instance.persistence) || void 0 === pU ? void 0 : pU.props[SU]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var UU, pU;
            const aU = Wa(this._perfConfig) ? null === (UU = this._perfConfig) || void 0 === UU ? void 0 : UU.web_vitals_allowed_metrics : void 0;
            return Ia(aU) ? (null === (pU = this._instance.persistence) || void 0 === pU ? void 0 : pU.props.$web_vitals_allowed_metrics) || MA : aU
          }
          get flushToCaptureTimeoutMs() {
            return (Wa(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const UU = Wa(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return za(UU) ? UU ? MA : [] : Ta(UU) ? UU : KA
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const UU = Wa(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != UU && UU
          }
          get _maxAllowedValue() {
            const UU = Wa(this._perfConfig) && Za(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : nA;
            return UU > 0 && 6e4 >= UU ? nA : UU
          }
          get isEnabled() {
            const UU = null == pa ? void 0 : pa.protocol;
            if ("http:" !== UU && "https:" !== UU) return AA.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const pU = Wa(this._perfConfig) ? this._perfConfig.web_vitals : za(this._perfConfig) ? this._perfConfig : void 0;
            return za(pU) ? pU : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (AA.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const pU = UU.config;
            if (!("capturePerformance" in pU)) return;
            const aU = Wa(pU.capturePerformance) && !!pU.capturePerformance.web_vitals,
              EU = Wa(pU.capturePerformance) ? pU.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [SU]: aU
            }), this._instance.persistence.register({
              [QU]: EU
            })), this._enabledServerSide = aU, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(UU) {
            var pU;
            const aU = sa.__PosthogExtensions__,
              EU = this._callbackFlavor,
              cU = null == aU ? void 0 : aU.postHogWebVitalsCallbacksByFlavor;
            (null == cU ? void 0 : cU[EU]) || "web-vitals" === EU && la(cU) && (null == aU ? void 0 : aU.postHogWebVitalsCallbacks) ? UU() : null == aU || null === (pU = aU.loadExternalDependency) || void 0 === pU || pU.call(aU, this._instance, EU, (pU => {
              pU ? AA.error("failed to load script", pU) : UU()
            }))
          }
          _maskedURL(UU) {
            const pU = UU || (null == mp ? void 0 : mp.location.href);
            if (!pU) return void AA.error("Could not determine current URL");
            const aU = this._instance.config.disable_capture_url_hashes ? vc(pU) : pU,
              EU = this._instance.config.custom_personal_data_properties,
              cU = this._instance.config.mask_personal_data_properties ? [...os, ...EU || []] : [];
            return ys(aU, cU, ms)
          }
        }
      },
      jn = {
        exceptionObserver: class {
          constructor(UU) {
            var pU;
            this._startCapturing = () => {
              var UU;
              if (!mp || !this.isEnabled || !(null === (UU = sa.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.errorWrappingFunctions)) return;
              const pU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                aU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                EU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = pU(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = aU(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = EU(this.captureException.bind(this)))
              } catch (UU) {
                HA.error("failed to start", UU), this._stopCapturing()
              }
            }, this._instance = UU, this._remoteEnabled = !!(null === (pU = this._instance.persistence) || void 0 === pU ? void 0 : pU.props[NU]), this._rateLimiter = new ga(rc(rc({}, function() {
              let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var pU, aU, EU, cU;
              return {
                refillRate: null !== (pU = null !== (aU = UU.exceptionRateLimiterRefillRate) && void 0 !== aU ? aU : UU.__exceptionRateLimiterRefillRate) && void 0 !== pU ? pU : 1,
                bucketSize: null !== (EU = null !== (cU = UU.exceptionRateLimiterBucketSize) && void 0 !== cU ? cU : UU.__exceptionRateLimiterBucketSize) && void 0 !== EU ? EU : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: HA
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const UU = this._instance.config.capture_exceptions;
            let pU = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Wa(UU) ? pU = rc(rc({}, pU), UU) : (la(UU) ? this._remoteEnabled : UU) && (pU = rc(rc({}, pU), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), pU
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (HA.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(UU) {
            var pU, aU, EU;
            (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.errorWrappingFunctions) ? UU(): null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "exception-autocapture", (pU => {
              if (pU) return HA.error("failed to load script", pU);
              UU()
            }))
          }
          _stopCapturing() {
            var UU, pU, aU;
            null === (UU = this._unwrapOnError) || void 0 === UU || UU.call(this), this._unwrapOnError = void 0, null === (pU = this._unwrapUnhandledRejection) || void 0 === pU || pU.call(this), this._unwrapUnhandledRejection = void 0, null === (aU = this._unwrapConsoleError) || void 0 === aU || aU.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const pU = UU.config;
            "autocaptureExceptions" in pU && (this._remoteEnabled = !!pU.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [NU]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(UU) {
            try {
              var pU, aU, EU;
              const cU = null !== (pU = null == UU || null === (aU = UU.$exception_list) || void 0 === aU || null === (aU = aU[0]) || void 0 === aU ? void 0 : aU.type) && void 0 !== pU ? pU : "Exception";
              if (this._rateLimiter.consumeRateLimit(cU)) return void HA.info("Skipping exception capture because of client rate limiting.", {
                exception: cU
              });
              null === (EU = this._instance.exceptions) || void 0 === EU || EU.sendExceptionEvent(UU)
            } catch (UU) {}
          }
        },
        exceptions: class {
          constructor(UU) {
            var pU, aU;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Fc([new oc, new XX, new mc, new gc, new EX, new aX, new Oc, new cX], function(UU) {
              for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
              return function(pU) {
                let EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const cU = [],
                  XU = pU.split("\n"),
                  dU = Math.min(XU.length, EU + 1e3),
                  HU = [];
                for (let DU = EU; dU > DU; DU++) {
                  const pU = XU[DU];
                  if (pU.length > 1024) continue;
                  const EU = ic.test(pU) ? pU.replace(ic, "$1") : pU;
                  if (!EU.match(/\S*Error: /)) {
                    for (const pU of aU) {
                      const aU = pU(EU, UU);
                      if (aU) {
                        cU.push(aU);
                        const UU = ec(cU);
                        if (UU) {
                          for (let pU = HU.length - 1; pU >= 0; pU--) {
                            const aU = HU[pU];
                            if (UU.start >= aU.start + aU.length) break;
                            HU.pop()
                          }
                          HU.push(UU)
                        }
                        break
                      }
                    }
                    if (yc(cU, HU) >= 50) break
                  }
                }
                const sU = [...HU].sort(((UU, pU) => pU.start - UU.start)),
                  hU = sU[sU.length - 1];
                if (hU) {
                  const UU = tc(cU, hU);
                  cU.splice(hU.start - UU, UU);
                  for (const pU of sU) pU.start -= UU
                }
                for (const UU of sU) Qc(cU, UU);
                return HU.some((UU => 0 === UU.start && cU.length === UU.length)) && function(UU) {
                    const pU = UU.map((UU => `${UU.function}|${UU.filename}|${UU.lineno}|${UU.colno}|${UU.module}`));
                    let aU = 0;
                    for (let EU = 1; pU.length > EU; EU++) kc(pU, EU, aU) && (aU = EU);
                    UU.push(...UU.splice(0, aU))
                  }(cU),
                  function(UU) {
                    if (!UU.length) return [];
                    const pU = Array.from(UU);
                    return pU.reverse(), pU.slice(0, 50).map((UU => {
                      return rc(rc({}, UU), {}, {
                        filename: UU.filename || (aU = pU, aU[aU.length - 1] || {}).filename,
                        function: UU.function || "?"
                      });
                      var aU
                    }))
                  }(cU)
              }
            }("web:javascript", Nc, Sc)), this._instance = UU, this._suppressionRules = null !== (pU = null === (aU = this._instance.persistence) || void 0 === aU ? void 0 : aU.get_property("$error_tracking_suppression_rules")) && void 0 !== pU ? pU : [], this._exceptionStepsConfig = DX(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new vX(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = DX(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(UU) {
            var pU, aU, EU;
            if (!UU.ok) return;
            const cU = UU.config;
            if (!("errorTracking" in cU)) return;
            const XU = null !== (pU = null === (aU = cU.errorTracking) || void 0 === aU ? void 0 : aU.suppressionRules) && void 0 !== pU ? pU : [],
              dU = null === (EU = cU.errorTracking) || void 0 === EU ? void 0 : EU.captureExtensionExceptions;
            this._suppressionRules = XU, this._instance.persistence && this._instance.persistence.register({
              [LU]: this._suppressionRules,
              [GU]: dU
            })
          }
          get _captureExtensionExceptions() {
            var UU;
            const pU = !!this._instance.get_property(GU),
              aU = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (UU = null != aU ? aU : pU) && void 0 !== UU && UU
          }
          buildProperties(UU, pU) {
            return this._errorPropertiesBuilder.buildFromUnknown(UU, {
              syntheticException: null == pU ? void 0 : pU.syntheticException,
              mechanism: {
                handled: null == pU ? void 0 : pU.handled
              }
            })
          }
          addExceptionStep(UU, pU) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Ra(UU) || 0 === UU.trim().length) return void pn.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: aU,
                droppedKeys: EU
              } = function(UU) {
                if (!UU) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const pU = [];
                return {
                  sanitizedProperties: Object.keys(UU).reduce(((aU, EU) => sX.has(EU) ? (pU.push(EU), aU) : (aU[EU] = UU[EU], aU)), {}),
                  droppedKeys: pU
                }
              }(this._coerceExceptionStepProperties(pU));
              EU.length > 0 && pn.warn("Ignoring reserved exception step fields", {
                droppedKeys: EU
              }), this._exceptionStepsBuffer.add(rc({
                [dX]: UU,
                [HX]: (new Date).toISOString()
              }, aU))
            } catch (UU) {
              pn.error("Failed to add exception step. Ignoring breadcrumb.", UU)
            }
          }
          sendExceptionEvent(UU) {
            try {
              const pU = UU.$exception_list;
              if (this._isExceptionList(pU)) {
                if (this._matchesSuppressionRule(pU)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void pn.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(pU)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void pn.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(pU)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void pn.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(pU)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void pn.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const aU = this._exceptionStepsConfig.enabled && Ia(UU.$exception_steps) ? this._addBufferedExceptionSteps(UU) : UU,
                EU = function() {
                  if ("u" > typeof process) {
                    var UU;
                    const pU = null === (UU = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === UU ? void 0 : UU.trim();
                    if (pU) return pU
                  }
                  const pU = globalThis._posthogReleaseId;
                  return "string" == typeof pU && pU.length > 0 ? pU : void 0
                }();
              EU && (aU.$release_id = EU);
              try {
                const UU = this._instance.capture("$exception", aU, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return UU && this._exceptionStepsBuffer.clear(), UU
              } catch (UU) {
                return Un(UU) || pn.error("Failed to capture exception event. Dropping this exception.", UU), void this._exceptionStepsBuffer.clear()
              }
            } catch (UU) {
              return void(Un(UU) || pn.error("Failed to process exception event. Ignoring this exception.", UU))
            }
          }
          _addBufferedExceptionSteps(UU) {
            try {
              const pU = this._exceptionStepsBuffer.getAttachable();
              return 0 === pU.length ? UU : rc(rc({}, UU), {}, {
                $exception_steps: pU
              })
            } catch (cU) {
              return pn.error("Failed to read buffered exception steps. Capturing exception without steps.", cU), UU
            }
          }
          _addDroppedExceptionStep(UU) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [dX]: UU,
              [HX]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(UU) {
            return Wa(UU) ? rc({}, UU) : {}
          }
          _getExceptionStepsConfig() {
            var UU, pU;
            return null !== (UU = null === (pU = this._instance.config.error_tracking) || void 0 === pU ? void 0 : pU.exception_steps) && void 0 !== UU ? UU : {}
          }
          _matchesSuppressionRule(UU) {
            if (0 === UU.length) return !1;
            try {
              const pU = UU.reduce(((UU, pU) => {
                let {
                  type: aU,
                  value: EU
                } = pU;
                return Ra(aU) && aU.length > 0 && UU.$exception_types.push(aU), Ra(EU) && EU.length > 0 && UU.$exception_values.push(EU), UU
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((UU => {
                const aU = UU.values.map((UU => {
                  const aU = hv[UU.operator],
                    EU = pU[UU.key];
                  if (!aU || !EU) return !1;
                  const cU = Ta(UU.value) ? UU.value : [UU.value];
                  return cU.length > 0 && aU(cU, EU)
                }));
                return "OR" === UU.type ? aU.some(Boolean) : aU.every(Boolean)
              }))
            } catch (UU) {
              return pn.warn("Failed to evaluate suppression rules. Capturing the exception.", UU), !1
            }
          }
          _isExtensionException(UU) {
            const pU = UU.flatMap((UU => {
                var pU, aU;
                return null !== (pU = null === (aU = UU.stacktrace) || void 0 === aU ? void 0 : aU.frames) && void 0 !== pU ? pU : []
              })),
              aU = pU.filter((UU => {
                let {
                  filename: pU
                } = UU;
                return !!pU && cn.some((UU => pU.startsWith(UU)))
              }));
            return 0 !== aU.length && (!aU.every((UU => {
              let {
                filename: pU
              } = UU;
              return !!pU && pU.startsWith(an)
            })) || UU.some((UU => {
              let {
                type: pU,
                value: aU
              } = UU;
              return "NoResponse" === pU || Ra(aU) && En.some((UU => {
                let {
                  value: pU,
                  exact: EU
                } = UU;
                return EU ? aU === pU : aU.includes(pU)
              }))
            })) && !pU.some((UU => {
              let {
                in_app: pU,
                filename: aU
              } = UU;
              return pU && !(null == aU ? void 0 : aU.startsWith(an))
            })))
          }
          _isInjectedBrowserScriptException(UU) {
            return UU.some((UU => {
              let {
                value: pU
              } = UU;
              return Ra(pU) && Xn.some((UU => pU.includes(UU)))
            }))
          }
          _isPostHogException(UU) {
            if (UU.length > 0) {
              var pU, aU, EU, cU;
              const XU = null !== (pU = null === (aU = UU[0].stacktrace) || void 0 === aU ? void 0 : aU.frames) && void 0 !== pU ? pU : [],
                dU = XU[XU.length - 1];
              return null !== (EU = null == dU || null === (cU = dU.filename) || void 0 === cU ? void 0 : cU.includes("posthog.com/static")) && void 0 !== EU && EU
            }
            return !1
          }
          _isExceptionList(UU) {
            return !Ia(UU) && Ta(UU)
          }
        }
      },
      en = rc({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(UU) {
            this._productTourManager = null, this._cachedTours = null, this._instance = UU
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const pU = UU.config;
            if ("productTours" in pU) {
              var aU, EU;
              if (this._persistence && this._persistence.register({
                  [jU]: !!pU.productTours
                }), !lA(this._instance)) return !this._productTourManager && Ia(null === (aU = this._persistence) || void 0 === aU ? void 0 : aU.props.ph_product_tours) || qA.info("product tours disabled; stopping and clearing cached tours"), null === (EU = this._productTourManager) || void 0 === EU || EU.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && lA(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(UU) {
            var pU, aU, EU;
            (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.generateProductTours) ? UU(): null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "product-tours", (pU => {
              pU ? qA.error("Could not load product tours script", pU) : UU()
            }))
          }
          _startProductTours() {
            var UU;
            !this._productTourManager && (null === (UU = sa.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.generateProductTours) && (this._productTourManager = sa.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Ta(this._cachedTours) && !pU) return void UU(this._cachedTours, {
              isLoaded: !0
            });
            const aU = this._persistence;
            if (aU) {
              const EU = aU.props[vp];
              if (Ta(EU) && !pU) return this._cachedTours = EU, void UU(EU, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: pU => {
                if (!lA(this._instance)) return void UU([], {
                  isLoaded: !0
                });
                const EU = pU.statusCode;
                if (200 !== EU || !pU.json) {
                  const aU = `Product Tours API could not be loaded, status: ${EU}`;
                  return 0 === EU ? pU.error || qA.warn(aU) : qA.error(aU), void UU([], {
                    isLoaded: !1,
                    error: aU
                  })
                }
                const cU = Ta(pU.json.product_tours) ? pU.json.product_tours : [];
                this._cachedTours = cU, aU && aU.register({
                  [vp]: cU
                }), UU(cU, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(UU) {
            Ia(this._productTourManager) ? UU([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(UU)
          }
          showProductTour(UU) {
            var pU;
            null === (pU = this._productTourManager) || void 0 === pU || pU.showTourById(UU)
          }
          previewTour(UU) {
            this._productTourManager ? this._productTourManager.previewTour(UU) : this._loadScript((() => {
              var pU;
              this._startProductTours(), null === (pU = this._productTourManager) || void 0 === pU || pU.previewTour(UU)
            }))
          }
          dismissProductTour() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.nextStep()
          }
          previousStep() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.previousStep()
          }
          clearCache() {
            var UU;
            this._cachedTours = null, null === (UU = this._persistence) || void 0 === UU || UU.unregister("ph_product_tours")
          }
          resetTour(UU) {
            var pU;
            null === (pU = this._productTourManager) || void 0 === pU || pU.resetTour(UU)
          }
          resetAllTours() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.resetAllTours()
          }
          cancelPendingTour(UU) {
            var pU;
            null === (pU = this._productTourManager) || void 0 === pU || pU.cancelPendingTour(UU)
          }
        }
      }, Ln),
      Qn = {
        siteApps: class {
          constructor(UU) {
            this._instance = UU, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(UU, pU) {
            if (!pU) return;
            const aU = this.globalsForEvent(pU);
            this._bufferedInvocations.push(aU), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var UU;
            return null === (UU = sa._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const UU = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                UU(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(UU) {
            var pU, aU, EU, cU, XU, dU, HU;
            if (!UU) throw new Error("Event payload is required");
            const sU = {},
              hU = this._instance.get_property("$groups") || [],
              DU = this._instance.get_property("$stored_group_properties") || {};
            for (const [nU, MU] of Object.entries(DU)) sU[nU] = {
              id: hU[nU],
              type: nU,
              properties: MU
            };
            const {
              $set_once: vU,
              $set: AU
            } = UU;
            return {
              event: rc(rc({}, FX(UU, RA)), {}, {
                properties: rc(rc(rc({}, UU.properties), AU ? {
                  $set: rc(rc({}, null !== (pU = null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$set) && void 0 !== pU ? pU : {}), AU)
                } : {}), vU ? {
                  $set_once: rc(rc({}, null !== (EU = null === (cU = UU.properties) || void 0 === cU ? void 0 : cU.$set_once) && void 0 !== EU ? EU : {}), vU)
                } : {}),
                elements_chain: null !== (XU = null === (dU = UU.properties) || void 0 === dU ? void 0 : dU.$elements_chain) && void 0 !== XU ? XU : "",
                distinct_id: null === (HU = UU.properties) || void 0 === HU ? void 0 : HU.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: sU
            }
          }
          _prepareElementForSiteApp(UU) {
            var pU;
            const aU = null === (pU = UU.tagName) || void 0 === pU ? void 0 : pU.toLowerCase();
            return "style" === aU && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(UU) || (FA.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === aU && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(UU) || (FA.error("prepare_external_dependency_script returned null"), null) : UU
          }
          _patchSiteAppElementInsertionMethods() {
            var UU, pU, aU, EU, cU, XU, dU, HU;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const sU = null == Ua ? void 0 : Ua.defaultView,
              hU = null == sU || null === (UU = sU.Node) || void 0 === UU ? void 0 : UU.prototype;
            if (!sU || !hU) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const DU = [],
              vU = this,
              AU = new WeakSet,
              nU = (UU, pU, aU) => {
                if (!(null == UU ? void 0 : UU[pU])) return;
                const EU = UU[pU];
                UU[pU] = aU(EU), DU.push((() => {
                  UU[pU] = EU
                }))
              },
              MU = UU => {
                if (AU.has(UU)) return UU;
                const pU = vU._prepareElementForSiteApp(UU);
                return pU && AU.add(pU), pU
              },
              KU = UU => UU.map((UU => "string" == typeof UU ? UU : MU(UU))).filter((UU => !Pa(UU)));
            return nU(hU, "appendChild", (UU => function(pU) {
              const aU = MU(pU);
              return aU ? UU.call(this, aU) : pU
            })), nU(hU, "insertBefore", (UU => function(pU, aU) {
              const EU = MU(pU);
              return EU ? UU.call(this, EU, aU) : pU
            })), nU(hU, "replaceChild", (UU => function(pU, aU) {
              const EU = MU(pU);
              return EU ? UU.call(this, EU, aU) : aU
            })), [null === (pU = sU.Element) || void 0 === pU ? void 0 : pU.prototype, null === (aU = sU.Document) || void 0 === aU ? void 0 : aU.prototype, null === (EU = sU.DocumentFragment) || void 0 === EU ? void 0 : EU.prototype].forEach((UU => {
              nU(UU, "append", (UU => function() {
                for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
                return UU.apply(this, KU(aU))
              })), nU(UU, "prepend", (UU => function() {
                for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
                return UU.apply(this, KU(aU))
              }))
            })), [null === (cU = sU.Element) || void 0 === cU ? void 0 : cU.prototype, null === (XU = sU.CharacterData) || void 0 === XU ? void 0 : XU.prototype, null === (dU = sU.DocumentType) || void 0 === dU ? void 0 : dU.prototype].forEach((UU => {
              nU(UU, "before", (UU => function() {
                for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
                return UU.apply(this, KU(aU))
              })), nU(UU, "after", (UU => function() {
                for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
                return UU.apply(this, KU(aU))
              })), nU(UU, "replaceWith", (UU => function() {
                for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
                const cU = KU(aU);
                return aU.length && !cU.length ? void 0 : UU.apply(this, cU)
              }))
            })), nU(null === (HU = sU.Element) || void 0 === HU ? void 0 : HU.prototype, "insertAdjacentElement", (UU => function(pU, aU) {
              const EU = MU(aU);
              return EU ? UU.call(this, pU, EU) : null
            })), this._restoreSiteAppElementPatches = () => {
              DU.forEach((UU => UU())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let UU = !1;
            return () => {
              var pU;
              UU || (UU = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (pU = this._restoreSiteAppElementPatches) || void 0 === pU || pU.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(UU) {
            let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const aU = this._patchSiteAppElementInsertionMethods();
            try {
              const EU = UU(aU);
              return pU && aU(), EU
            } catch (UU) {
              throw aU(), UU
            }
          }
          setupSiteApp(UU) {
            const pU = this.apps[UU.id],
              aU = () => {
                var aU;
                !pU.errored && this._bufferedInvocations.length && (FA.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${UU.id}`), this._bufferedInvocations.forEach((UU => this._runWithPreparedSiteAppElements((() => {
                  var aU;
                  return null === (aU = pU.processEvent) || void 0 === aU ? void 0 : aU.call(pU, UU)
                })))), pU.processedBuffer = !0), Object.values(this.apps).every((UU => UU.processedBuffer || UU.errored)) && (null === (aU = this._stopBuffering) || void 0 === aU || aU.call(this))
              };
            let EU = !1;
            const cU = cU => {
              pU.errored = !cU, pU.loaded = !0, FA.info(`Site app with id ${UU.id} ${cU?"loaded":"errored"}`), EU && aU()
            };
            try {
              const {
                processEvent: aU
              } = this._runWithPreparedSiteAppElements((pU => UU.init({
                posthog: this._instance,
                callback(UU) {
                  pU(), cU(UU)
                }
              })), !1);
              aU && (pU.processEvent = aU), EU = !0
            } catch (pU) {
              FA.error(PA + UU.id, pU), cU(!1)
            }
            if (EU && pU.loaded) try {
              aU()
            } catch (aU) {
              FA.error(`Error while processing buffered events PostHog app with config id ${UU.id}`, aU), pU.errored = !0
            }
          }
          _setupSiteApps() {
            const UU = this.siteAppLoaders || [];
            for (const pU of UU) this.apps[pU.id] = {
              id: pU.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const pU of UU) this.setupSiteApp(pU)
          }
          _onCapturedEvent(UU) {
            if (0 === Object.keys(this.apps).length) return;
            const pU = this.globalsForEvent(UU);
            for (const aU of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var UU;
                return null === (UU = aU.processEvent) || void 0 === UU ? void 0 : UU.call(aU, pU)
              }))
            } catch (pU) {
              FA.error(`Error while processing event ${UU.event} for site app ${aU.id}`, pU)
            }
          }
          onRemoteConfig(UU) {
            var pU, aU, EU;
            if (null === (pU = this.siteAppLoaders) || void 0 === pU ? void 0 : pU.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (UU => this._onCapturedEvent(UU)))) : void FA.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (aU = this._stopBuffering) || void 0 === aU || aU.call(this), !UU.ok) return;
            const cU = UU.config;
            if (null === (EU = cU.siteApps) || void 0 === EU ? void 0 : EU.length)
              if (this.isEnabled)
                for (const {
                    id: HU,
                    url: sU
                  }
                  of cU.siteApps) {
                  var XU, dU;
                  sa[`__$$ph_site_app_${HU}`] = this._instance, null === (XU = sa.__PosthogExtensions__) || void 0 === XU || null === (dU = XU.loadSiteApp) || void 0 === dU || dU.call(XU, this._instance, sU, (UU => {
                    if (UU) return FA.error(PA + HU, UU)
                  }))
                } else FA.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      tn = {
        tracingHeaders: class {
          constructor(UU) {
            this._instance = UU, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const UU = this._syncHostnamesForPatch();
              var pU, aU;
              UU ? (la(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.tracingHeadersPatchFns) || void 0 === pU ? void 0 : pU._patchXHR(UU, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), la(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (aU = aU.tracingHeadersPatchFns) || void 0 === aU ? void 0 : aU._patchFetch(UU, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(UU) {
            var pU, aU, EU;
            (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.tracingHeadersPatchFns) ? UU(): null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "tracing-headers", (pU => {
              if (pU) return vA.error("failed to load script", pU);
              UU()
            }))
          }
          _getConfiguredHostnames() {
            var UU, pU;
            return null !== (UU = null !== (pU = this._instance.config.tracing_headers) && void 0 !== pU ? pU : this._instance.config.addTracingHeaders) && void 0 !== UU ? UU : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const UU = this._getConfiguredHostnames();
            return Ta(UU) ? (Ta(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...UU) : this._hostnamesForPatch = [...UU], UU.length > 0 ? this._hostnamesForPatch : void 0) : (Ta(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = UU || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var UU, pU;
            null === (UU = this._restoreXHRPatch) || void 0 === UU || UU.call(this), null === (pU = this._restoreFetchPatch) || void 0 === pU || pU.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Jn = rc({
        surveys: class extends zA {
          constructor(UU) {
            var pU;
            super(new GA(UU), (pU = UU, {
              get projectToken() {
                return pU.config.token
              },
              kv: new LA(pU)
            })), this._instance = UU
          }
          _sendSurveysRequest(UU, pU) {
            const aU = pU.query ? xD(UU, pU.query) : UU;
            return new Promise((UU => {
              var EU;
              this._instance._send_request({
                method: pU.method,
                url: this._instance.requestRouter.endpointFor(null !== (EU = pU.target) && void 0 !== EU ? EU : "api", aU),
                data: pU.body,
                headers: pU.headers,
                timeout: pU.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: pU.transport,
                compression: pU.compression,
                timestampMode: pU.sentAt,
                callback: UU
              })
            }))
          }
        }
      }, Ln),
      yn = {
        toolbar: class {
          constructor(UU) {
            this.instance = UU
          }
          _setToolbarState(UU) {
            sa.ph_toolbar_state = UU
          }
          _getToolbarState() {
            var UU;
            return null !== (UU = sa.ph_toolbar_state) && void 0 !== UU ? UU : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var EU, cU;
            if (Od(this.instance.config)) return !1;
            if (!mp || !Ua) return !1;
            UU = null !== (EU = UU) && void 0 !== EU ? EU : mp.location, aU = null !== (cU = aU) && void 0 !== cU ? cU : mp.history;
            try {
              if (!pU) {
                try {
                  mp.localStorage.setItem("test", "test"), mp.localStorage.removeItem("test")
                } catch (UU) {
                  return !1
                }
                pU = null == mp ? void 0 : mp.localStorage
              }
              const EU = SA || ks(UU.hash, "__posthog") || ks(UU.hash, "state");
              let cU;
              const XU = EU ? Ac((() => JSON.parse(atob(decodeURIComponent(EU))))) || Ac((() => JSON.parse(decodeURIComponent(EU)))) : null;
              return XU && "ph_authorize" === XU.action ? (cU = XU, cU.source = "url", cU && Object.keys(cU).length > 0 && (XU.desiredHash ? UU.hash = XU.desiredHash : aU ? aU.replaceState(aU.state, "", UU.pathname + UU.search) : UU.hash = "")) : (cU = JSON.parse(pU.getItem(iA) || "{}"), cU.source = "localstorage", delete cU.userIntent), !(!cU.token || this.instance.config.token !== cU.token || (this.loadToolbar(cU), 0))
            } catch (UU) {
              return !1
            }
          }
          _callLoadToolbar(UU) {
            const pU = sa.ph_load_toolbar || sa.ph_load_editor;
            !Ia(pU) && fa(pU) ? pU(UU, this.instance) : jA.warn("No toolbar load function found")
          }
          loadToolbar(UU) {
            const pU = !!(null == Ua ? void 0 : Ua.getElementById("__POSTHOG_TOOLBAR__"));
            if (!mp || pU) return !1;
            const aU = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              EU = rc(rc({
                token: this.instance.config.token
              }, UU), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, aU ? {
                instrument: !1
              } : {});
            if (mp.localStorage.setItem(iA, JSON.stringify(rc(rc({}, EU), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(EU);
            else if (0 === this._getToolbarState()) {
              var cU, XU;
              this._setToolbarState(1), null === (cU = sa.__PosthogExtensions__) || void 0 === cU || null === (XU = cU.loadExternalDependency) || void 0 === XU || XU.call(cU, this.instance, "toolbar", (UU => {
                if (UU) return jA.error("[Toolbar] Failed to load", UU), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(EU)
              })), wd(mp, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(EU)
              }))
            }
            return !0
          }
          _loadEditor(UU) {
            return this.loadToolbar(UU)
          }
          maybeLoadEditor() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(UU, pU, aU)
          }
        }
      },
      kn = rc({
        experiments: class UU {
          get _config() {
            return this._instance.config
          }
          constructor(pU) {
            var aU = this;
            this._instance = pU, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              aU.getWebExperiments((pU => {
                UU._logInfo("retrieved web experiments from the server"), aU._flagToExperiments = new Map, pU.forEach((pU => {
                  if (pU.feature_flag_key) {
                    var EU;
                    aU._flagToExperiments && (UU._logInfo("setting flag key ", pU.feature_flag_key, " to web experiment ", pU), null === (EU = aU._flagToExperiments) || void 0 === EU || EU.set(pU.feature_flag_key, pU));
                    const cU = aU._instance.getFeatureFlag(pU.feature_flag_key);
                    Ra(cU) && pU.variants[cU] && aU._applyTransforms(pU.name, cU, pU.variants[cU].transforms)
                  } else if (pU.variants)
                    for (const cU in pU.variants) {
                      const EU = pU.variants[cU];
                      UU._matchesTestVariant(EU, aU._instance) && aU._applyTransforms(pU.name, cU, EU.transforms)
                    }
                }))
              }), pU)
            }, this._instance.onFeatureFlags((UU => {
              this.onFeatureFlags(UU)
            }))
          }
          initialize() {}
          onFeatureFlags(pU) {
            if (this._is_bot()) UU._logInfo(dn);
            else if (!this._config.disable_web_experiments) {
              if (Ia(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              UU._logInfo("applying feature flags", pU), pU.forEach((UU => {
                var pU;
                if (this._flagToExperiments && (null === (pU = this._flagToExperiments) || void 0 === pU ? void 0 : pU.has(UU))) {
                  var aU;
                  const pU = this._instance.getFeatureFlag(UU),
                    EU = null === (aU = this._flagToExperiments) || void 0 === aU ? void 0 : aU.get(UU);
                  pU && (null == EU ? void 0 : EU.variants[pU]) && this._applyTransforms(EU.name, pU, EU.variants[pU].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const pU = UU.getWindowLocation();
            if (null == pU ? void 0 : pU.search) {
              const aU = ts(null == pU ? void 0 : pU.search, "__experiment_id"),
                EU = ts(null == pU ? void 0 : pU.search, "__experiment_variant");
              aU && EU && (UU._logInfo(`previewing web experiments ${aU} && ${EU}`), this.getWebExperiments((UU => {
                this._showPreviewWebExperiment(parseInt(aU), EU, UU)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(UU, pU, aU) {
            if (this._config.disable_web_experiments && !aU) return UU([]);
            const EU = this._instance.get_property("$web_experiments");
            if (EU && !pU) return UU(EU);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: pU => UU(200 === pU.statusCode && pU.json && pU.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(pU, aU, EU) {
            const cU = EU.filter((UU => UU.id === pU));
            cU && cU.length > 0 && (UU._logInfo(`Previewing web experiment [${cU[0].name}] with variant [${aU}]`), this._applyTransforms(cU[0].name, aU, cU[0].variants[aU].transforms))
          }
          static _matchesTestVariant(pU, aU) {
            return !Ia(pU.conditions) && UU._matchUrlConditions(pU, aU) && UU._matchUTMConditions(pU)
          }
          static _matchUrlConditions(pU, aU) {
            var EU;
            if (Ia(pU.conditions) || Ia(null === (EU = pU.conditions) || void 0 === EU ? void 0 : EU.url)) return !0;
            const cU = UU.getWindowLocation();
            if (cU) {
              var XU, dU, HU;
              const UU = ZH(aU, cU.href);
              return !(null === (XU = pU.conditions) || void 0 === XU ? void 0 : XU.url) || Hn[null !== (dU = null === (HU = pU.conditions) || void 0 === HU ? void 0 : HU.urlMatchType) && void 0 !== dU ? dU : "icontains"](pU.conditions.url, UU)
            }
            return !1
          }
          static getWindowLocation() {
            return null == mp ? void 0 : mp.location
          }
          static _matchUTMConditions(UU) {
            var pU;
            if (Ia(UU.conditions) || Ia(null === (pU = UU.conditions) || void 0 === pU ? void 0 : pU.utm)) return !0;
            const aU = Os();
            if (aU.utm_source) {
              var EU, cU, XU, dU, HU, sU, hU, DU;
              const pU = !(null === (EU = UU.conditions) || void 0 === EU || null === (EU = EU.utm) || void 0 === EU ? void 0 : EU.utm_campaign) || (null === (cU = UU.conditions) || void 0 === cU || null === (cU = cU.utm) || void 0 === cU ? void 0 : cU.utm_campaign) == aU.utm_campaign,
                vU = !(null === (XU = UU.conditions) || void 0 === XU || null === (XU = XU.utm) || void 0 === XU ? void 0 : XU.utm_source) || (null === (dU = UU.conditions) || void 0 === dU || null === (dU = dU.utm) || void 0 === dU ? void 0 : dU.utm_source) == aU.utm_source,
                AU = !(null === (HU = UU.conditions) || void 0 === HU || null === (HU = HU.utm) || void 0 === HU ? void 0 : HU.utm_medium) || (null === (sU = UU.conditions) || void 0 === sU || null === (sU = sU.utm) || void 0 === sU ? void 0 : sU.utm_medium) == aU.utm_medium,
                nU = !(null === (hU = UU.conditions) || void 0 === hU || null === (hU = hU.utm) || void 0 === hU ? void 0 : hU.utm_term) || (null === (DU = UU.conditions) || void 0 === DU || null === (DU = DU.utm) || void 0 === DU ? void 0 : DU.utm_term) == aU.utm_term;
              return pU && AU && nU && vU
            }
            return !1
          }
          static _logInfo(UU) {
            for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
            Sd.info(`[WebExperiments] ${UU}`, aU)
          }
          _applyTransforms(pU, aU, EU) {
            this._is_bot() ? UU._logInfo(dn) : "control" !== aU ? EU.forEach((EU => {
              if (EU.selector) {
                var cU;
                UU._logInfo(`applying transform of variant ${aU} for experiment ${pU} `, EU);
                const XU = null === (cU = document) || void 0 === cU ? void 0 : cU.querySelectorAll(EU.selector);
                null == XU || XU.forEach((UU => {
                  const pU = UU;
                  EU.html && (pU.innerHTML = EU.html), EU.css && pU.setAttribute("style", EU.css)
                }))
              }
            })) : UU._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Op && this._instance ? Ev(Op, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Ln),
      gn = {
        conversations: class {
          constructor(UU) {
            this._instance = UU, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(UU) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = UU.ok, !UU.ok) return;
            const pU = UU.config.conversations;
            Ia(pU) || (za(pU) ? this._isConversationsEnabled = pU : (this._isConversationsEnabled = pU.enabled, this._remoteConfig = pU), this.loadIfEnabled())
          }
          reset() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Od(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const UU = null == sa ? void 0 : sa.__PosthogExtensions__;
            if (UU && !la(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const pU = UU.initConversations;
                  if (pU) return this._completeInitialization(pU), void(this._isInitializing = !1);
                  const aU = UU.loadExternalDependency;
                  if (!aU) return void this._handleLoadError(jp);
                  aU(this._instance, "conversations", (pU => {
                    pU || !UU.initConversations ? this._handleLoadError("Could not load conversations script", pU) : this._completeInitialization(UU.initConversations), this._isInitializing = !1
                  }))
                } catch (UU) {
                  this._handleLoadError("Error initializing conversations", UU), this._isInitializing = !1
                }
              } else sn.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(UU) {
            if (this._remoteConfig) try {
              this._conversationsManager = UU(this._remoteConfig, this._instance), this._loadFailed = !1, sn.info("Conversations loaded successfully")
            } catch (UU) {
              this._handleLoadError("Error completing conversations initialization", UU)
            } else sn.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(UU, pU) {
            sn.error(UU, pU), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : sn.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Pa(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Od(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : la(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Ia(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == sa ? void 0 : sa.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var UU, pU;
            return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.isVisible()) && void 0 !== UU && UU
          }
          sendMessage(UU, pU, aU) {
            var EU = this;
            return ta((function*() {
              return EU._conversationsManager ? EU._conversationsManager.sendMessage(UU, pU, aU) : (sn.warn(hn), null)
            }))()
          }
          getMessages(UU, pU) {
            var aU = this;
            return ta((function*() {
              return aU._conversationsManager ? aU._conversationsManager.getMessages(UU, pU) : (sn.warn(hn), null)
            }))()
          }
          markAsRead(UU) {
            var pU = this;
            return ta((function*() {
              return pU._conversationsManager ? pU._conversationsManager.markAsRead(UU) : (sn.warn(hn), null)
            }))()
          }
          getTickets(UU) {
            var pU = this;
            return ta((function*() {
              return pU._conversationsManager ? pU._conversationsManager.getTickets(UU) : (sn.warn(hn), null)
            }))()
          }
          requestRestoreLink(UU) {
            var pU = this;
            return ta((function*() {
              return pU._conversationsManager ? pU._conversationsManager.requestRestoreLink(UU) : (sn.warn(hn), null)
            }))()
          }
          restoreFromToken(UU) {
            var pU = this;
            return ta((function*() {
              return pU._conversationsManager ? pU._conversationsManager.restoreFromToken(UU) : (sn.warn(hn), null)
            }))()
          }
          restoreFromUrlToken() {
            var UU = this;
            return ta((function*() {
              return UU._conversationsManager ? UU._conversationsManager.restoreFromUrlToken() : (sn.warn(hn), null)
            }))()
          }
          getCurrentTicketId() {
            var UU, pU;
            return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getCurrentTicketId()) && void 0 !== UU ? UU : null
          }
          getWidgetSessionId() {
            var UU, pU;
            return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getWidgetSessionId()) && void 0 !== UU ? UU : null
          }
          _onIdentityChanged() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.setIdentity()
          }
          _onIdentityCleared() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.clearIdentity()
          }
        }
      },
      mn = {
        logs: class extends bn {
          constructor(UU) {
            super({
              get() {
                var pU;
                return null == UU || null === (pU = UU.config) || void 0 === pU ? void 0 : pU.logs
              },
              captureHintKey: eU,
              get remoteConfigWillArrive() {
                var pU, aU;
                return !(null === (pU = UU._shouldDisableFlags) || void 0 === pU ? void 0 : pU.call(UU)) || !!(null === (aU = sa._POSTHOG_REMOTE_CONFIG) || void 0 === aU || null === (aU = aU[UU.config.token]) || void 0 === aU ? void 0 : aU.config)
              }
            }, (() => function(UU) {
              var pU;
              const aU = {};
              if (aU.distinctId = UU.get_distinct_id(), UU.sessionManager) {
                const {
                  sessionId: pU,
                  windowId: EU,
                  sessionStartTimestamp: cU,
                  lastActivityTimestamp: XU
                } = UU.sessionManager.checkAndGetSessionAndWindowId(!0);
                aU.sessionId = pU, aU.windowId = EU, Ia(cU) || (aU.sessionStartTimestamp = cU), Ia(XU) || (aU.lastActivityTimestamp = XU)
              }
              if ((null == sa || null === (pU = sa.location) || void 0 === pU ? void 0 : pU.href) && (aU.currentUrl = UU.config.disable_capture_url_hashes ? vc(sa.location.href) : sa.location.href), UU.featureFlags) {
                const pU = UU.featureFlags.getFlags();
                pU && pU.length > 0 && (aU.activeFeatureFlags = pU)
              }
              return aU
            }(UU))), this._instance = UU, this.name = Fv, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const UU = jd("[logs]"),
              pU = null == sa ? void 0 : sa.__PosthogExtensions__;
            if (!pU) return void UU.error("PostHog Extensions not found.");
            const aU = pU.loadExternalDependency;
            if (aU) return UU => {
              aU(this._instance, "logs", (aU => {
                const EU = pU.logs;
                UU(aU, (null == EU ? void 0 : EU.initializeLogs) ? {
                  initialize: UU => EU.initializeLogs(UU),
                  replay(UU, pU) {
                    var aU;
                    return null === (aU = EU.replayConsoleBuffer) || void 0 === aU ? void 0 : aU.call(EU, UU, pU)
                  }
                } : void 0)
              }))
            };
            UU.error(jp)
          }
        }
      },
      wn = {
        metrics: class {
          constructor(UU) {
            this._instance = UU, this._logger = jd("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var UU;
            if (this._disposed) return;
            const pU = !!(null === (UU = this._instance.config.metrics) || void 0 === UU ? void 0 : UU.network);
            pU && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (UU => {
              let pU = !0;
              const aU = () => pU ? (UU => {
                  var pU;
                  const aU = null === (pU = UU.config.metrics) || void 0 === pU ? void 0 : pU.network;
                  return !0 === aU ? {} : aU || void 0
                })(UU) : void 0,
                EU = Fn(UU, aU),
                cU = Pn(UU, aU);
              return () => {
                pU = !1, EU(), cU()
              }
            })(this._instance) : !pU && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var UU;
            const pU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.config) || void 0 === UU ? void 0 : UU.metrics;
            var aU;
            return this._core && this._resolvedFrom === pU || (null === (aU = this._core) || void 0 === aU || aU.reset(), this._resolvedFrom = pU, this._core = new Ld(this._createHost(), function(UU) {
              var pU, aU, EU, cU, XU;
              const dU = null == UU ? void 0 : UU.resourceAttributes;
              return {
                serviceName: null !== (pU = null == dU ? void 0 : dU["service.name"]) && void 0 !== pU ? pU : null == UU ? void 0 : UU.serviceName,
                serviceVersion: null !== (aU = null == dU ? void 0 : dU["service.version"]) && void 0 !== aU ? aU : null == UU ? void 0 : UU.serviceVersion,
                environment: null !== (EU = null == dU ? void 0 : dU["deployment.environment"]) && void 0 !== EU ? EU : null == UU ? void 0 : UU.environment,
                resourceAttributes: dU,
                beforeSend: null == UU ? void 0 : UU.beforeSend,
                flushIntervalMs: null !== (cU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== cU ? cU : 1e4,
                maxSeriesPerFlush: null !== (XU = null == UU ? void 0 : UU.maxSeriesPerFlush) && void 0 !== XU ? XU : 1e3
              }
            }(pU), this._logger)), this._core
          }
          count(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              aU = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(UU, pU, aU)
          }
          gauge(UU, pU, aU) {
            this._getCore().gauge(UU, pU, aU)
          }
          histogram(UU, pU, aU) {
            this._getCore().histogram(UU, pU, aU)
          }
          flush(UU) {
            if (!this._core) return Promise.resolve();
            if (UU) {
              const pU = this._core.drainWindow();
              return pU && this._sendMetricsBatch(pU, UU), Promise.resolve()
            }
            return this._core.flush().catch((UU => this._logger.error("PostHog metrics flush failed:", UU)))
          }
          reset() {
            var UU;
            null === (UU = this._core) || void 0 === UU || UU.reset()
          }
          dispose() {
            var UU, pU;
            this._disposed = !0, null === (UU = this._stopNetworkMetrics) || void 0 === UU || UU.call(this), this._stopNetworkMetrics = void 0, null === (pU = this._core) || void 0 === pU || pU.reset()
          }
          _createHost() {
            const UU = this._instance,
              pU = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !UU.is_capturing()
              },
              _sendMetricsBatch: UU => pU._sendMetricsBatch(UU),
              getLibraryId: () => XU.LIB_NAME,
              getLibraryVersion: () => XU.LIB_VERSION
            }
          }
          _sendMetricsBatch(UU, pU) {
            return new Promise((aU => {
              let EU = !1;
              const cU = UU => {
                  EU || (EU = !0, clearTimeout(XU), aU(UU))
                },
                XU = setTimeout((() => cU({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(rc(rc({
                method: "POST",
                url: this._metricsUrl(),
                data: UU,
                compression: "best-available",
                batchKey: "metrics"
              }, pU && {
                transport: pU
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(UU) {
                  const pU = UU.statusCode;
                  if (pU >= 200 && 300 > pU) cU({
                    kind: "ok"
                  });
                  else if (413 === pU) cU({
                    kind: "too-large"
                  });
                  else if (0 !== pU && 408 !== pU && 429 !== pU && 500 > pU) cU({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${pU}`)
                  });
                  else {
                    var aU;
                    cU({
                      kind: "retry-later",
                      error: null !== (aU = UU.error) && void 0 !== aU ? aU : new Error(`metrics request failed with status ${pU}`)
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
      On = {
        webMCP: class {
          constructor(UU) {
            this._instance = UU, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const UU = null == Ua ? void 0 : Ua.modelContext;
            if (!UU || !fa(UU.registerTool)) return;
            const pU = In.get(UU);
            if (pU) return pU.instances.add(this._instance), void(this._isPatched = !0);
            const aU = {
                instances: new Set([this._instance])
              },
              EU = UU.registerTool,
              cU = this;
            DA(UU, "registerTool", (UU => {
              const pU = UU;
              return function(UU) {
                let EU = UU;
                for (var XU = arguments.length, dU = new Array(XU > 1 ? XU - 1 : 0), HU = 1; HU < XU; HU++) dU[HU - 1] = arguments[HU];
                try {
                  EU = cU._wrapTool(UU, aU)
                } catch (aU) {
                  return pU.call(this, UU, ...dU)
                }
                return pU.call(this, EU, ...dU)
              }
            })), UU.registerTool !== EU && (In.set(UU, aU), this._isPatched = !0)
          }
          _wrapTool(UU, pU) {
            if (!UU || !fa(UU.execute)) return UU;
            const aU = UU.execute,
              EU = this,
              {
                tool: cU,
                injected: XU
              } = function(UU, pU) {
                const aU = {
                    intent: !1,
                    model: !1
                  },
                  EU = UU.inputSchema;
                if (! function(UU) {
                    return !!la(UU) || Wa(UU) && Object.keys(UU).every((UU => Zn.has(UU) || UU.startsWith("x-"))) && !0 !== UU.additionalProperties && !Wa(UU.additionalProperties) && (!UU.type || "object" === UU.type) && (!UU.properties || Wa(UU.properties)) && (!UU.required || Ta(UU.required))
                  }(EU)) return {
                  tool: un(UU),
                  injected: aU
                };
                const cU = (null == EU ? void 0 : EU.properties) || {},
                  XU = UU => Bn(cU, UU) || Ta(null == EU ? void 0 : EU.required) && EU.required.includes(UU);
                if (aU.intent = pU.intent && !XU("context"), aU.model = pU.model && !XU("llm_model"), !aU.intent && !aU.model) return {
                  tool: un(UU),
                  injected: aU
                };
                const dU = rc({}, cU),
                  HU = Ta(null == EU ? void 0 : EU.required) ? [...EU.required] : [];
                return aU.intent && (dU.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, HU.includes("context") || HU.push("context")), aU.model && (dU.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, HU.includes("llm_model") || HU.push("llm_model")), {
                  tool: un(UU, rc(rc({}, EU), {}, {
                    type: (null == EU ? void 0 : EU.type) || "object",
                    properties: dU,
                    required: HU
                  })),
                  injected: aU
                }
              }(UU, function(UU) {
                const pU = {
                  intent: !1,
                  model: !1
                };
                for (const aU of UU.instances) {
                  const UU = zn(aU.config.capture_webmcp);
                  pU.intent || (pU.intent = !0 === (null == UU ? void 0 : UU.intent)), pU.model || (pU.model = !0 === (null == UU ? void 0 : UU.model))
                }
                return pU
              }(pU));
            return Object.defineProperty(cU, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var dU = arguments.length, HU = new Array(dU), sU = 0; sU < dU; sU++) HU[sU] = arguments[sU];
                const hU = new Date,
                  DU = function(UU, pU) {
                    if (!Wa(UU)) return {};
                    try {
                      const aU = pU.intent ? Yn(UU.context, 2048, !0) : void 0,
                        EU = pU.model ? Yn(UU.llm_model, 256) : void 0;
                      return rc(rc({}, aU && "{}" !== aU ? {
                        intent: aU
                      } : {}), EU && "unknown" !== EU.toLowerCase() ? {
                        model: EU
                      } : {})
                    } catch (UU) {
                      return {}
                    }
                  }(HU[0], XU),
                  vU = function(UU, pU) {
                    const aU = UU[0];
                    if (!Wa(aU)) return UU;
                    try {
                      const EU = pU.intent && Bn(aU, "context"),
                        cU = pU.model && Bn(aU, "llm_model");
                      if (!EU && !cU) return UU;
                      const XU = rc({}, aU);
                      return EU && delete XU.context, cU && delete XU.llm_model, [XU, ...UU.slice(1)]
                    } catch (pU) {
                      return UU
                    }
                  }(HU, XU);
                let AU;
                try {
                  AU = aU.apply(this === cU ? UU : this, vU)
                } catch (UU) {
                  throw EU._captureToolCall(pU, cU, hU, !0, DU), UU
                }
                return (nU = AU) && "function" == typeof nU.then ? Promise.resolve(AU).then((UU => (EU._captureToolCall(pU, cU, hU, Nn(UU), DU), UU)), (UU => {
                  throw EU._captureToolCall(pU, cU, hU, !0, DU), UU
                })) : (EU._captureToolCall(pU, cU, hU, Nn(AU), DU), AU);
                var nU
              }
            }), cU
          }
          _captureToolCall(UU, pU, aU, EU, cU) {
            const XU = Date.now() - aU.getTime();
            for (const dU of UU.instances) {
              const HU = zn(dU.config.capture_webmcp);
              if (HU) try {
                dU.capture("$mcp_tool_call", rc(rc({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: pU.name,
                  $mcp_resource_name: pU.name,
                  $mcp_tool_description: pU.description,
                  $mcp_server_name: null == pa ? void 0 : pa.hostname,
                  $mcp_duration_ms: XU,
                  $mcp_is_error: EU
                }, HU.intent && cU.intent ? {
                  $mcp_intent: cU.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), HU.model && cU.model ? {
                  $mcp_llm_model: cU.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: aU
                })
              } catch (UU) {
                continue
              }
            }
          }
        }
      };
    wv.__defaultExtensionClasses = rc({}, rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc({}, Ln), Gn), Sn), jn), en), Qn), Jn), tn), yn), kn), gn), mn), wn), On));
    const UM = function() {
      XU.SDK_DIST_CHANNEL = "npm";
      const UU = xv[Jv] = new wv;
      return function() {
        function UU() {
          UU.done || (UU.done = !0, tD = !1, Qd(xv, (function(UU) {
            UU._dom_loaded()
          })))
        }(null == Ua ? void 0 : Ua.addEventListener) ? "complete" === Ua.readyState ? UU() : wd(Ua, "DOMContentLoaded", UU, {
          capture: !1
        }): mp && Sd.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), UU
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);