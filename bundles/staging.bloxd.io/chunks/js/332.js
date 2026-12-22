export const id = 332;
export const ids = [332];
export const modules = {
  42868: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BG,
      d: () => YH
    });
    const AI = "0.9.4",
      XI = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: AI
      };
    var aI = XI;
    const KI = "$early_access_features",
      SI = "$active_feature_flags",
      fI = "$feature_flag_details",
      GI = "$feature_flag_errors",
      uI = "$feature_flag_evaluated_at",
      yI = "$feature_flag_request_id",
      TI = "$minimal_flag_called_events",
      HI = "$enabled_feature_flags",
      vI = "$stored_group_properties",
      cI = "$stored_person_properties",
      JI = "$flag_call_reported",
      BI = "$flag_call_reported_session_id",
      hI = "$feature_flag_payloads",
      pI = "$override_feature_flags",
      zI = "$override_feature_flag_payloads",
      dI = "visibilitychange",
      CI = "$people_distinct_id",
      wI = "distinct_id",
      mI = "$device_id",
      UI = "$device_model",
      sI = "__alias",
      WI = "__cmpns",
      FI = "$fbc",
      lI = "$fbc_persistence",
      nI = "$fbp",
      DI = "$fbp_persistence",
      OI = "__timers",
      MI = "$autocapture_disabled_server_side",
      NI = "$heatmaps_enabled_server_side",
      ZI = "$exception_capture_enabled_server_side",
      jI = "$error_tracking_suppression_rules",
      QI = "$error_tracking_capture_extension_exceptions",
      iI = "$web_vitals_enabled_server_side",
      VI = "$dead_clicks_enabled_server_side",
      EI = "$product_tours_enabled_server_side",
      xI = "$logs_capture_enabled_server_side",
      YI = "$web_vitals_allowed_metrics",
      rI = "$session_recording_remote_config",
      RI = "$session_recording_enabled_server_side",
      qI = "$replay_sample_rate",
      tI = "$replay_override_sampling",
      gI = "$replay_override_linked_flag",
      PI = "$replay_override_url_trigger",
      bI = "$replay_override_event_trigger",
      kI = "$sesid",
      oI = "$session_is_sampled",
      IL = "$session_past_minimum_duration",
      LL = "$session_recording_url_trigger_activated_session",
      eL = "$session_recording_event_trigger_activated_session",
      AL = "$debug_first_full_snapshot_timestamp",
      XL = "$sess_rec_flush_size",
      aL = "$groups",
      KL = "$surveys",
      SL = "$surveys_loaded_at",
      fL = "$surveys_activated",
      GL = "$surveys_activated_session",
      uL = "$surveys_activated_timestamps",
      yL = "ph_product_tours",
      TL = "$product_tours_activated",
      HL = "$product_tours_activated_session",
      vL = "$conversations_widget_session_id",
      cL = "$conversations_ticket_id",
      JL = "$conversations_widget_state",
      BL = "$conversations_user_traits",
      hL = "$user_state",
      pL = "$client_session_props",
      zL = "$capture_rate_limit",
      dL = "$initial_campaign_params",
      CL = "$initial_referrer_info",
      wL = "$initial_person_info",
      mL = "$epp",
      UL = "$posthog_cookieless",
      sL = "$cookieless_mode",
      WL = "$sdk_debug_extensions_init_method",
      FL = "$sdk_debug_extensions_init_time_ms",
      lL = "$sdk_debug_recording_script_not_loaded",
      nL = "$sdk_debug_replay_stale_config",
      DL = "$sdk_debug_replay_event_trigger_status",
      OL = "$sdk_debug_replay_linked_flag_trigger_status",
      ML = "$sdk_debug_replay_matched_recording_trigger_groups",
      NL = "$sdk_debug_replay_pending_trigger_conditions",
      ZL = "$sdk_debug_replay_remote_trigger_matching_config",
      jL = "$sdk_debug_replay_trigger_groups_count",
      QL = "$sdk_debug_replay_url_trigger_status",
      iL = "$session_recording_start_reason",
      VL = "PostHog loadExternalDependency extension not found.",
      EL = "anonymous",
      xL = "identified",
      YL = "identified_only",
      rL = "beforeunload",
      RL = "$pageview",
      qL = "$pageleave",
      tL = "$identify",
      gL = "$groupidentify",
      PL = "u" > typeof window ? window : void 0,
      bL = "u" > typeof globalThis ? globalThis : PL,
      kL = null == bL ? void 0 : bL.navigator,
      oL = null == bL ? void 0 : bL.document,
      Ie = null == bL ? void 0 : bL.location,
      Le = null == bL ? void 0 : bL.fetch,
      ee = (null == bL ? void 0 : bL.XMLHttpRequest) && "withCredentials" in new bL.XMLHttpRequest ? bL.XMLHttpRequest : void 0,
      Ae = null == bL ? void 0 : bL.AbortController,
      Xe = null == bL ? void 0 : bL.CompressionStream,
      ae = null == kL ? void 0 : kL.userAgent,
      Ke = "undefined" != typeof globalThis ? globalThis : PL;
    Ke && "undefined" == typeof self && (Ke.self = Ke), Ke && "undefined" == typeof File && (Ke.File = function() {});
    const Se = null != PL ? PL : {};
    var fe = function(II) {
        return II.AnonymousId = "anonymous_id", II.DistinctId = "distinct_id", II.Props = "props", II.EnablePersonProcessing = "enable_person_processing", II.PersonMode = "person_mode", II.FeatureFlagDetails = "feature_flag_details", II.FeatureFlags = "feature_flags", II.FeatureFlagPayloads = "feature_flag_payloads", II.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", II.BootstrapFeatureFlags = "bootstrap_feature_flags", II.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", II.OverrideFeatureFlags = "override_feature_flags", II.Queue = "queue", II.AiQueue = "ai_queue", II.AiCaptureQueue = "ai_capture_queue", II.LogsQueue = "logs_queue", II.OptedOut = "opted_out", II.SessionId = "session_id", II.SessionStartTimestamp = "session_start_timestamp", II.SessionLastTimestamp = "session_timestamp", II.PersonProperties = "person_properties", II.GroupProperties = "group_properties", II.InstalledAppBuild = "installed_app_build", II.InstalledAppVersion = "installed_app_version", II.SessionReplay = "session_replay", II.PushRegistered = "push_registered", II.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", II.SurveyLastSeenDate = "survey_last_seen_date", II.SurveysInProgress = "surveys_in_progress", II.SurveysSeen = "surveys_seen", II.Surveys = "surveys", II.RemoteConfig = "remote_config", II.FlagsEndpointWasHit = "flags_endpoint_was_hit", II.DeviceId = "device_id", II
      }({}),
      Ge = function(II) {
        return II.GZipJS = "gzip-js", II.Base64 = "base64", II
      }({});
    const ue = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      ye = ["token"];

    function Te(II, LI) {
      return -1 !== II.indexOf(LI)
    }
    const He = function(II) {
        return II.trim()
      },
      ve = function(II) {
        return II.replace(/^\$/, "")
      };

    function ce(II) {
      var LI;
      const eI = [];
      return null !== (LI = JSON.stringify(II, (function(II, LI) {
        if ("bigint" == typeof LI) return LI.toString();
        if ("function" != typeof LI && "symbol" != typeof LI) {
          if (LI instanceof Error) return {
            name: LI.name,
            message: LI.message,
            stack: LI.stack
          };
          if (LI && "object" == typeof LI) {
            for (; eI.length > 0 && eI[eI.length - 1] !== this;) eI.pop();
            if (eI.includes(LI)) return "[Circular]";
            eI.push(LI)
          }
          return LI
        }
      }))) && void 0 !== LI ? LI : "null"
    }
    const Je = Object.prototype,
      Be = Je.hasOwnProperty,
      he = Je.toString,
      pe = Array.isArray || function(II) {
        return "[object Array]" === he.call(II)
      },
      ze = II => "function" == typeof II,
      de = II => II === Object(II) && !pe(II),
      Ce = II => {
        if (de(II)) {
          for (const LI in II)
            if (Be.call(II, LI)) return !1;
          return !0
        }
        return !1
      },
      we = II => void 0 === II,
      me = II => "[object String]" == he.call(II),
      Ue = II => me(II) && 0 === II.trim().length,
      se = II => null === II,
      We = II => we(II) || se(II),
      Fe = II => "[object Number]" == he.call(II) && II == II,
      le = II => Fe(II) && II > 0,
      ne = II => "[object Boolean]" === he.call(II),
      De = II => Te(ue, II),
      Oe = II => Te(ye, II);

    function Me(II) {
      return null === II || "object" != typeof II
    }

    function Ne(II, LI) {
      return {}.toString.call(II) === `[object ${LI}]`
    }

    function Ze(II) {
      switch ({}.toString.call(II)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Qe(II, Error)
      }
    }

    function je(II) {
      return "u" > typeof Event && Qe(II, Event)
    }

    function Qe(II, LI) {
      try {
        return II instanceof LI
      } catch (II) {
        return !1
      }
    }
    const ie = [!0, "true", 1, "1", "yes"],
      Ve = II => Te(ie, II),
      Ee = [!1, "false", 0, "0", "no"];

    function xe(II, LI, eI, AI, XI, aI, KI) {
      try {
        var SI = II[aI](KI),
          fI = SI.value
      } catch (II) {
        return void eI(II)
      }
      SI.done ? LI(fI) : Promise.resolve(fI).then(AI, XI)
    }

    function Ye(II) {
      return function() {
        var LI = this,
          eI = arguments;
        return new Promise((function(AI, XI) {
          var aI = II.apply(LI, eI);

          function KI(II) {
            xe(aI, AI, XI, KI, SI, "next", II)
          }

          function SI(II) {
            xe(aI, AI, XI, KI, SI, "throw", II)
          }
          KI(void 0)
        }))
      }
    }
    const re = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Re = new Map,
      qe = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!II) return !1;
        const eI = function(II, LI) {
            let eI = "";
            for (let AI = 0; LI.length > AI; AI++) {
              const II = LI[AI];
              eI += II.length + ":" + II
            }
            return II.length + ":" + II + "|" + LI.length + ":" + eI
          }(II, LI),
          AI = Re.get(eI);
        if (void 0 !== AI) return AI;
        const XI = II.toLowerCase(),
          aI = re.concat(LI).some((II => -1 !== XI.indexOf(II.toLowerCase())));
        return 256 > Re.size || Re.clear(), Re.set(eI, aI), aI
      };

    function te(II, LI, eI, AI, XI) {
      return LI > eI && (AI.warn("min cannot be greater than max."), LI = eI), Fe(II) ? II > eI ? (AI.warn(" cannot be  greater than max: " + eI + ". Using max value instead."), eI) : LI > II ? (AI.warn(" cannot be less than min: " + LI + ". Using min value instead."), LI) : II : (AI.warn(" must be a number. using max or fallback. max: " + eI + ", fallback: " + XI), te(null != XI ? XI : eI, LI, eI, AI))
    }
    var ge = class {
      constructor(II) {
        this._buckets = {}, this._onBucketRateLimited = II._onBucketRateLimited, this._bucketSize = te(II.bucketSize, 0, 100, II._logger), this._refillRate = te(II.refillRate, 0, this._bucketSize, II._logger), this._refillInterval = te(II.refillInterval, 0, 864e5, II._logger)
      }
      _applyRefill(II, LI) {
        const eI = Math.floor((LI - II.lastAccess) / this._refillInterval);
        eI > 0 && (II.tokens = Math.min(II.tokens + eI * this._refillRate, this._bucketSize), II.lastAccess = II.lastAccess + eI * this._refillInterval)
      }
      consumeRateLimit(II) {
        var LI;
        const eI = Date.now(),
          AI = String(II);
        let XI = this._buckets[AI];
        return XI ? this._applyRefill(XI, eI) : (XI = {
          tokens: this._bucketSize,
          lastAccess: eI
        }, this._buckets[AI] = XI), 0 === XI.tokens || (XI.tokens--, 0 === XI.tokens && (null === (LI = this._onBucketRateLimited) || void 0 === LI || LI.call(this, II)), 0 === XI.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Pe = "Mobile",
      be = "Android",
      ke = "Tablet",
      oe = "Android Tablet",
      IA = "iPad",
      LA = "Apple Watch",
      eA = "Safari",
      AA = "BlackBerry",
      XA = "Samsung Internet",
      aA = "Chrome",
      KA = "Chrome iOS",
      SA = "Internet Explorer",
      fA = "Internet Explorer Mobile",
      GA = "Opera",
      uA = "Microsoft Edge",
      yA = "Firefox",
      TA = "Firefox iOS",
      HA = "Nintendo",
      vA = "PlayStation",
      cA = "Xbox",
      JA = "Android Mobile",
      BA = "Mobile Safari",
      hA = "Windows",
      pA = "Windows Phone",
      zA = "Nokia",
      dA = "Ouya",
      CA = "Generic " + Pe.toLowerCase(),
      wA = "Generic " + ke.toLowerCase(),
      mA = "Konqueror",
      UA = "Oculus Browser",
      sA = "Vivaldi",
      WA = "Yandex",
      FA = "Whale",
      lA = "DuckDuckGo",
      nA = "Pale Moon",
      DA = "Waterfox",
      OA = "Brave",
      MA = "Claude",
      NA = "Codex",
      ZA = "ChatGPT",
      jA = "Google Search App",
      QA = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      iA = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      VA = new RegExp(cA, "i"),
      EA = new RegExp("PlayStation \\w+", "i"),
      xA = new RegExp("Nintendo \\w+", "i"),
      YA = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      rA = {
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
      RA = function(II, LI, eI, AI) {
        LI = LI || "";
        const XI = function(II) {
          return (null == II ? void 0 : II.brave) ? OA : null
        }(eI);
        return XI || ((null == AI ? void 0 : AI.detectGoogleSearchApp) && Te(II, "GSA/") ? jA : Te(II, " OPR/") && Te(II, "Mini") ? "Opera Mini" : Te(II, " OPR/") ? GA : YA.test(II) ? AA : Te(II, "IEMobile") || Te(II, "WPDesktop") ? fA : Te(II, "OculusBrowser") ? UA : Te(II, "SamsungBrowser") ? XA : Te(II, "Edge") || Te(II, "Edg/") ? uA : Te(II, "Vivaldi/") ? sA : Te(II, "YaBrowser/") ? WA : Te(II, "Whale/") ? FA : Te(II, "DuckDuckGo/") || Te(II, "Ddg/") ? lA : Te(II, "Claude/") ? MA : Te(II, "Codex/") ? NA : Te(II, "ChatGPT/") ? ZA : Te(II, "FBIOS") ? "Facebook Mobile" : Te(II, "UCWEB") || Te(II, "UCBrowser") ? "UC Browser" : Te(II, "CriOS") ? KA : Te(II, "CrMo") || Te(II, aA) ? aA : Te(II, be) && Te(II, eA) ? JA : Te(II, "FxiOS") ? TA : Te(II.toLowerCase(), mA.toLowerCase()) ? mA : Te(II, "Brave/") ? OA : ((II, LI) => LI && Te(LI, "Apple") || function(II) {
          return Te(II, eA) && !Te(II, aA) && !Te(II, be)
        }(II))(II, LI) ? Te(II, Pe) ? BA : eA : Te(II, "PaleMoon/") ? nA : Te(II, "Waterfox/") ? DA : Te(II, yA) ? yA : Te(II, "MSIE") || Te(II, "Trident/") ? SA : Te(II, "Gecko") ? yA : "")
      },
      qA = {
        [fA]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [uA]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [aA]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [KA]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [eA]: [QA],
        [BA]: [QA],
        [GA]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [yA]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [TA]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [mA]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [AA]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), QA],
        [JA]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [XA]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [UA]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [sA]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [WA]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [FA]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [OA]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [MA]: [iA],
        [NA]: [iA],
        [ZA]: [iA],
        [lA]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [nA]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [DA]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [jA]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [SA]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      tA = function(II, LI, eI, AI) {
        const XI = RA(II, LI, eI, AI),
          aI = qA[XI];
        if (we(aI)) return null;
        for (let KI = 0; aI.length > KI; KI++) {
          const LI = II.match(aI[KI]);
          if (LI) return parseFloat(LI[LI.length - 2])
        }
        return null
      },
      gA = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), II => [cA, II && II[1] || ""]],
        [new RegExp(HA, "i"), [HA, ""]],
        [new RegExp(vA, "i"), [vA, ""]],
        [YA, [AA, ""]],
        [new RegExp(hA, "i"), (II, LI) => {
          if (/Phone/.test(LI) || /WPDesktop/.test(LI)) return [pA, ""];
          if (new RegExp(Pe).test(LI) && !/IEMobile\b/.test(LI)) return ["Windows Mobile", ""];
          const eI = /Windows NT ([0-9.]+)/i.exec(LI);
          if (eI && eI[1]) {
            let II = rA[eI[1]] || "";
            return /arm/i.test(LI) && (II = "RT"), [hA, II]
          }
          return [hA, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, II => II && II[3] ? ["iOS", [II[3], II[4], II[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, II => {
          let LI = "";
          return II && II.length >= 3 && (LI = we(II[2]) ? II[3] : II[2]), ["watchOS", LI]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), II => II && II[2] ? [be, [II[2], II[3], II[4] || "0"].join(".")] : [be, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, II => {
          const LI = ["Mac OS X", ""];
          return II && II[1] && (LI[1] = [II[1], II[2], II[3] || "0"].join(".")), LI
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      PA = function(II) {
        for (let LI = 0; gA.length > LI; LI++) {
          const [eI, AI] = gA[LI], XI = eI.exec(II), aI = XI && (ze(AI) ? AI(XI, II) : AI);
          if (aI) return aI
        }
        return ["", ""]
      },
      bA = function(II) {
        return xA.test(II) ? HA : EA.test(II) ? vA : VA.test(II) ? cA : new RegExp(dA, "i").test(II) ? dA : new RegExp("(Windows Phone|WPDesktop)", "i").test(II) ? pA : /iPad/.test(II) ? IA : /iPod/.test(II) ? "iPod Touch" : /iPhone/.test(II) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(II) ? LA : YA.test(II) ? AA : /(kobo)\s(ereader|touch)/i.test(II) ? "Kobo" : new RegExp(zA, "i").test(II) ? zA : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(II) || /(kf[a-z]+)( bui|\)).+silk\//i.test(II) ? "Kindle Fire" : /(Android|ZTE)/i.test(II) ? new RegExp(Pe).test(II) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(II) || /pixel[\daxl ]{1,6}/i.test(II) && !/pixel c/i.test(II) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(II) || /lmy47v/i.test(II) && !/QTAQZ3/i.test(II) ? be : oe : new RegExp("(pda|Mobile)", "i").test(II) ? CA : new RegExp(ke, "i").test(II) && !new RegExp("Tablet pc", "i").test(II) ? wA : ""
      },
      kA = function(II, LI) {
        var eI;
        const AI = bA(II);
        return AI === IA || AI === oe || "Kobo" === AI || "Kindle Fire" === AI || AI === wA ? ke : AI === HA || AI === cA || AI === vA || AI === dA ? "Console" : AI === LA ? "Wearable" : AI ? Pe : "Android" === (null == LI ? void 0 : LI.userAgentDataPlatform) && (null !== (eI = null == LI ? void 0 : LI.maxTouchPoints) && void 0 !== eI ? eI : 0) > 0 ? 600 > Math.min(null !== (XI = null == LI ? void 0 : LI.screenWidth) && void 0 !== XI ? XI : 0, null !== (aI = null == LI ? void 0 : LI.screenHeight) && void 0 !== aI ? aI : 0) / (null !== (KI = null == LI ? void 0 : LI.devicePixelRatio) && void 0 !== KI ? KI : 1) ? Pe : ke : "Desktop";
        var XI, aI, KI
      },
      oA = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      IX = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", oA],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", oA],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", oA],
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
      LX = "[Truncated]",
      eX = "[Unserializable]";

    function AX(II) {
      let LI = "";
      for (let eI = 0; II.length > eI; eI++) {
        const AI = II.charCodeAt(eI);
        if (55296 > AI || AI > 56319) LI += 56320 > AI || AI > 57343 ? II[eI] : "\ufffd";
        else {
          const AI = II.charCodeAt(eI + 1);
          56320 > AI || AI > 57343 ? LI += "\ufffd" : (LI += II[eI] + II[eI + 1], eI++)
        }
      }
      return LI
    }

    function XX(II, LI) {
      if (!LI) return II;
      let eI = [];
      try {
        eI = Object.keys(LI)
      } catch (II) {
        eI = []
      }
      for (const AI of eI) {
        let eI;
        try {
          eI = LI[AI]
        } catch (II) {
          eI = eX
        }
        Object.defineProperty(II, AI, {
          value: eI,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return II
    }
    Date, Date;
    const aX = 3e5;
    var KX = class {
      record(II) {
        if ("too-large" === II.kind) return;
        if ("retry-later" !== II.kind) return void this.reset();
        if (!II.retryAfterMs) return;
        const LI = this.isOpen(),
          eI = Date.now(),
          AI = Math.min(II.retryAfterMs, aX);
        if (!LI) return this._installedAt = eI, void(this._until = eI + AI);
        this._until = Math.max(this._until, Math.min(eI + AI, this._installedAt + aX))
      }
      remainingMs() {
        const II = Date.now();
        if (this._installedAt - 5e3 > II) return this.reset(), 0;
        const LI = Math.min(aX, Math.max(0, this._until - II));
        return 0 === LI && this.reset(), LI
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
    const SX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function fX(II, LI) {
      return "string" == typeof(eI = II) && SX.test(eI) ? II : LI();
      var eI
    }

    function GX(II, LI) {
      const eI = new Error(LI);
      try {
        Object.defineProperty(eI, "name", {
          value: II,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (II) {}
      return eI
    }

    function uX(II) {
      return II ? II.split("#")[0] : II
    }

    function yX(II) {
      try {
        return II()
      } catch (II) {
        return
      }
    }

    function TX(II, LI) {
      const eI = setTimeout(II, LI);
      return null != eI && eI.unref && (null == eI || eI.unref()), eI
    }

    function HX(II, LI, eI) {
      return vX.apply(this, arguments)
    }

    function vX() {
      return (vX = Ye((function*(II, LI, eI) {
        let AI;
        try {
          return yield Promise.race([II, new Promise(((II, XI) => {
            AI = TX((() => {
              try {
                null == eI || eI(), II()
              } catch (II) {
                XI(II)
              }
            }), LI)
          }))])
        } finally {
          clearTimeout(AI)
        }
      }))).apply(this, arguments)
    }

    function cX(II) {
      return cX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, cX(II)
    }

    function JX(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II) {
          if ("object" != cX(II) || !II) return II;
          var LI = II[Symbol.toPrimitive];
          if (void 0 !== LI) {
            var eI = LI.call(II, "string");
            if ("object" != cX(eI)) return eI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(II)
        }(II);
        return "symbol" == cX(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function BX(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function hX(II) {
      for (var LI = 1; arguments.length > LI; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? BX(Object(eI), !0).forEach((function(LI) {
          JX(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : BX(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }
    let pX, zX, dX, CX;

    function wX(II) {
      var LI;
      const eI = globalThis._posthogChunkIds,
        AI = globalThis._debugIds;
      if (!eI && !AI) return;
      const XI = eI ? Object.keys(eI) : [],
        aI = AI ? Object.keys(AI) : [];
      if (CX && mX(eI, XI, zX) && mX(AI, aI, dX)) return CX;
      zX = eI ? hX({}, eI) : void 0, dX = AI ? hX({}, AI) : void 0, CX = {}, null !== (LI = pX) && void 0 !== LI || (pX = {});
      const KI = (LI, eI) => {
        for (const XI of LI) {
          const LI = eI[XI];
          if (!LI) continue;
          const aI = null == pX ? void 0 : pX[XI];
          if (aI) {
            CX[aI] = LI;
            continue
          }
          const KI = II(XI);
          for (let II = KI.length - 1; II >= 0; II--) {
            var AI;
            const eI = null === (AI = KI[II]) || void 0 === AI ? void 0 : AI.filename;
            if (eI) {
              CX[eI] = LI, pX[XI] = eI;
              break
            }
          }
        }
      };
      return AI && KI(aI, AI), eI && KI(XI, eI), CX
    }

    function mX(II, LI, eI) {
      return II && eI ? LI.length === Object.keys(eI).length && LI.every((LI => II[LI] === eI[LI])) : II === eI
    }
    var UX = class {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = II, this.stackParser = LI, this.modifiers = eI
      }
      buildFromUnknown(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = LI && LI.mechanism || {
            handled: !0,
            type: "generic"
          },
          AI = this.buildCoercingContext(eI, LI, 0).apply(II),
          XI = this.buildParsingContext(LI),
          aI = this.parseStacktrace(AI, XI);
        return {
          $exception_list: this.convertToExceptionList(aI, eI),
          $exception_level: "error"
        }
      }
      modifyFrames(II) {
        var LI = this;
        return Ye((function*() {
          for (const eI of II) eI.stacktrace && eI.stacktrace.frames && pe(eI.stacktrace.frames) && (eI.stacktrace.frames = yield LI.applyModifiers(eI.stacktrace.frames));
          return II
        }))()
      }
      coerceFallback(II) {
        var LI;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (LI = II.syntheticException) || void 0 === LI ? void 0 : LI.stack,
          synthetic: !0
        }
      }
      parseStacktrace(II, LI) {
        var eI;
        let AI, XI;
        if (null != II.cause && (AI = this.parseStacktrace(II.cause, LI)), "" != II.stack && null != II.stack) try {
          XI = this.applyChunkIds(this.stackParser(II.stack, II.synthetic ? LI.skipFirstLines : 0), LI.chunkIdMap)
        } catch (II) {}
        return hX(hX({}, II), {}, {
          cause: AI,
          stack: XI,
          errors: null === (eI = II.errors) || void 0 === eI ? void 0 : eI.map((II => this.parseStacktrace(II, LI)))
        })
      }
      applyChunkIds(II, LI) {
        return II.map((II => (II.filename && LI && (II.chunk_id = LI[II.filename]), II)))
      }
      applyCoercers(II, LI) {
        for (const eI of this.coercers)
          if (eI.match(II)) return eI.coerce(II, LI);
        return this.coerceFallback(LI)
      }
      applyModifiers(II) {
        var LI = this;
        return Ye((function*() {
          let eI = II;
          for (const II of LI.modifiers) eI = yield II(eI);
          return eI
        }))()
      }
      convertToExceptionList(II, LI) {
        const eI = [],
          AI = (II, XI, aI) => {
            var KI;
            const SI = eI.length,
              fI = void 0 === XI ? hX(hX({
                type: "string" == typeof LI.type && LI.type.length > 0 ? LI.type : "generic"
              }, "boolean" == typeof LI.handled ? {
                handled: LI.handled
              } : void 0 === LI.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof LI.synthetic ? LI.synthetic : II.synthetic,
                exception_id: SI
              }) : {
                type: "chained",
                source: aI,
                synthetic: II.synthetic,
                exception_id: SI,
                parent_id: XI
              },
              GI = {
                type: II.type,
                value: II.value,
                mechanism: fI
              };
            II.stack && (GI.stacktrace = {
              type: "raw",
              frames: II.stack
            }), eI.push(GI), II.cause && AI(II.cause, SI, "cause");
            for (const LI of null !== (KI = II.errors) && void 0 !== KI ? KI : []) AI(LI, SI, "member")
          };
        return AI(II), eI
      }
      buildParsingContext(II) {
        var LI;
        return {
          chunkIdMap: wX(this.stackParser),
          skipFirstLines: null !== (LI = II.skipFirstLines) && void 0 !== LI ? LI : 1
        }
      }
      getAggregateErrors(II) {
        try {
          if (Ze(II)) {
            let eI = Object.getPrototypeOf(II);
            for (let AI = 0; eI && 100 > AI; AI++) {
              var LI;
              const AI = null === (LI = Object.getOwnPropertyDescriptor(eI, "constructor")) || void 0 === LI ? void 0 : LI.value;
              if ("function" == typeof AI && "AggregateError" === AI.name) {
                const LI = II.errors;
                return pe(LI) ? LI : void 0
              }
              eI = Object.getPrototypeOf(eI)
            }
          }
        } catch (II) {}
      }
      buildCoercingContext(II, LI) {
        var eI = this;
        let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          XI = 0,
          aI = 0,
          KI = !1;
        const SI = new Set,
          fI = [],
          GI = {},
          uI = function(II, LI) {
            let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const uI = yI(LI, AI),
              TI = uI.apply;
            if (uI.apply = LI => {
                fI.push(II);
                try {
                  return TI(LI)
                } finally {
                  fI.pop()
                }
              }, AI > 4 || AI > 0 && -1 !== fI.indexOf(II)) return eI.coerceFallback(uI);
            const HI = "object" == typeof II && null !== II || "function" == typeof II;
            if (0 === AI && XI >= 50 || HI && SI.has(II)) return;
            HI && SI.add(II), 0 === AI && XI++;
            const vI = eI.getAggregateErrors(II);
            let cI, JI;
            KI || (KI = !!vI);
            try {
              if (cI = eI.applyCoercers(II, uI), !cI) throw GI
            } catch (II) {
              if (II === GI) return void(0 === AI && XI--);
              if (!KI) throw II;
              cI = eI.coerceFallback(uI)
            }
            if (!vI || XI >= 50) return cI;
            try {
              JI = vI.length
            } catch (II) {
              return cI
            }
            if (!Number.isInteger(JI) || 0 > JI || JI > 4294967295) return cI;
            const BI = [];
            for (let KI = 0; 50 > XI && 1e3 > aI && JI > KI; KI++) {
              let AI;
              aI++;
              try {
                AI = uI.next(vI[KI])
              } catch (II) {
                XI++, AI = eI.coerceFallback(yI(LI + 1))
              }
              AI && BI.push(AI)
            }
            return hX(hX({}, cI), {}, {
              errors: BI
            })
          },
          yI = function(eI) {
            let AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return hX(hX({}, LI), {}, {
              syntheticException: 0 == eI ? LI.syntheticException : void 0,
              mechanism: 0 == eI ? II : {},
              apply(II) {
                const LI = uI(II, eI, AI + 1);
                if (!LI) throw GI;
                return LI
              },
              next: II => uI(II, eI + 1)
            })
          },
          TI = yI(AI);
        return hX(hX({}, TI), {}, {
          apply: II => {
            var LI;
            return null !== (LI = uI(II, AI)) && void 0 !== LI ? LI : this.coerceFallback(TI)
          }
        })
      }
    };
    const sX = /^([a-z][a-z0-9.+-]+):/i,
      WX = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function FX(II) {
      if (!II || "<anonymous>" === II) return !1;
      const LI = sX.exec(II);
      return !LI || WX.includes(LI[1].toLowerCase())
    }

    function lX(II, LI, eI, AI, XI) {
      const aI = {
        platform: II,
        filename: LI,
        function: "<anonymous>" === eI ? "?" : eI,
        in_app: FX(LI)
      };
      return we(AI) || (aI.lineno = AI), we(XI) || (aI.colno = XI), aI
    }
    const nX = (II, LI) => {
        const eI = -1 !== II.indexOf("safari-extension"),
          AI = -1 !== II.indexOf("safari-web-extension");
        return eI || AI ? [-1 !== II.indexOf("@") ? II.split("@")[0] : "?", eI ? `safari-extension:${LI}` : `safari-web-extension:${LI}`] : [II, LI]
      },
      DX = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      OX = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      MX = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      NX = (II, LI) => {
        const eI = DX.exec(II);
        if (eI) {
          const [, II, AI, XI] = eI;
          return lX(LI, II, "?", +AI, +XI)
        }
        const AI = OX.exec(II);
        if (AI) {
          if (AI[2] && 0 === AI[2].indexOf("eval")) {
            const II = MX.exec(AI[2]);
            II && (AI[2] = II[1], AI[3] = II[2], AI[4] = II[3])
          }
          const [II, eI] = nX(AI[1] || "?", AI[2]);
          return lX(LI, eI, II, AI[3] ? +AI[3] : void 0, AI[4] ? +AI[4] : void 0)
        }
      },
      ZX = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      jX = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      QX = (II, LI) => {
        const eI = ZX.exec(II);
        if (eI) {
          if (eI[3] && eI[3].indexOf(" > eval") > -1) {
            const II = jX.exec(eI[3]);
            II && (eI[1] = eI[1] || "eval", eI[3] = II[1], eI[4] = II[2], eI[5] = "")
          }
          let II = eI[3],
            AI = eI[1] || "?";
          return [AI, II] = nX(AI, II), lX(LI, II, AI, eI[4] ? +eI[4] : void 0, eI[5] ? +eI[5] : void 0)
        }
      },
      iX = /\(error: (.*)\)/;

    function VX(II, LI) {
      return II.filename === LI.filename && II.function === LI.function && II.module === LI.module && II.lineno === LI.lineno && II.colno === LI.colno
    }

    function EX(II) {
      for (let LI = 1; 10 >= LI; LI++) {
        const eI = II.length - 2 * LI;
        if (0 > eI) break;
        let AI = !0;
        for (let XI = 0; LI > XI; XI++)
          if (!VX(II[eI + XI], II[eI + LI + XI])) {
            AI = !1;
            break
          } if (AI) {
          for (let AI = 0; LI > AI; AI++) II[eI + AI] = II[eI + LI + AI];
          return II.length = eI + LI, {
            start: eI,
            length: LI
          }
        }
      }
    }

    function xX(II, LI) {
      const eI = LI.start + LI.length,
        AI = rX(II, LI);
      AI && II.splice(eI + AI === II.length ? eI : LI.start, AI)
    }

    function YX(II, LI) {
      let eI = LI.start;
      for (; eI > 0 && VX(II[eI - 1], II[eI - 1 + LI.length]);) eI--;
      return LI.start - eI
    }

    function rX(II, LI) {
      const eI = LI.start + LI.length;
      let AI = eI;
      for (; II.length > AI && VX(II[AI], II[AI - LI.length]);) AI++;
      return AI - eI
    }

    function RX(II, LI) {
      const eI = LI[0];
      let AI = II.length - (eI ? YX(II, eI) : 0);
      for (const XI of LI) AI -= rX(II, XI);
      return AI
    }

    function qX(II, LI, eI) {
      for (let AI = 0; II.length > AI; AI++) {
        const XI = II[(LI + AI) % II.length],
          aI = II[(eI + AI) % II.length];
        if (XI !== aI) return aI > XI
      }
      return !1
    }
    var tX = class {
        match(II) {
          return this.isDOMException(II) || this.isDOMError(II)
        }
        coerce(II, LI) {
          const eI = me(II.stack);
          return {
            type: this.getType(II),
            value: this.getValue(II),
            stack: eI ? II.stack : void 0,
            cause: II.cause ? LI.next(II.cause) : void 0,
            synthetic: !1
          }
        }
        getType(II) {
          return this.isDOMError(II) ? "DOMError" : "DOMException"
        }
        getValue(II) {
          const LI = II.name || (this.isDOMError(II) ? "DOMError" : "DOMException");
          return II.message ? `${LI}: ${II.message}` : LI
        }
        isDOMException(II) {
          return Ne(II, "DOMException")
        }
        isDOMError(II) {
          return Ne(II, "DOMError")
        }
      },
      gX = class {
        match(II) {
          return Ze(II)
        }
        coerce(II, LI) {
          var eI;
          const AI = this.getStack(II),
            XI = void 0 === AI ? null === (eI = LI.syntheticException) || void 0 === eI ? void 0 : eI.stack : void 0,
            aI = !!XI;
          return {
            type: this.getType(II),
            value: this.getMessage(II, LI),
            stack: null != AI ? AI : XI,
            cause: II.cause ? LI.next(II.cause) : void 0,
            synthetic: aI
          }
        }
        getType(II) {
          return II.name || II.constructor.name
        }
        getMessage(II, LI) {
          const eI = II.message;
          return String(eI.error && "string" == typeof eI.error.message ? eI.error.message : eI)
        }
        getStack(II) {
          try {
            const LI = II.stacktrace;
            if ("string" == typeof LI && LI.length > 0) return LI;
            const eI = II.stack;
            return "string" == typeof eI && eI.length > 0 ? eI : void 0
          } catch (II) {
            return
          }
        }
      },
      PX = class {
        match(II) {
          return !!Ne(II, "ErrorEvent") && (null != II.error || this._hasUsableMessage(II))
        }
        coerce(II, LI) {
          var eI;
          if (null != II.error) return LI.apply(II.error);
          const AI = LI.apply(II.message);
          return hX(hX({}, AI), {}, {
            stack: null !== (eI = this._buildLocationStack(II)) && void 0 !== eI ? eI : AI.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(II) {
          return me(II.message) && II.message.length > 0
        }
        _buildLocationStack(II) {
          var LI, eI;
          const AI = II,
            XI = null !== (LI = AI.lineno) && void 0 !== LI ? LI : 0,
            aI = null !== (eI = AI.colno) && void 0 !== eI ? eI : 0;
          if (me(AI.filename) && 0 !== AI.filename.length && 0 !== XI) return `Error\n    at ${AI.filename}:${XI}:${aI}`
        }
      };
    const bX = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var kX = class {
      match(II) {
        return "string" == typeof II
      }
      coerce(II, LI) {
        var eI;
        const [AI, XI] = this.getInfos(II);
        return {
          type: null != AI ? AI : "Error",
          value: null != XI ? XI : II,
          stack: null === (eI = LI.syntheticException) || void 0 === eI ? void 0 : eI.stack,
          synthetic: !0
        }
      }
      getInfos(II) {
        let LI = "Error",
          eI = II;
        const AI = II.match(bX);
        return AI && (LI = AI[1], eI = AI[2]), [LI, eI]
      }
    };
    const oX = ["fatal", "error", "warning", "log", "info", "debug"];

    function Ia(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const eI = Object.keys(II);
      if (eI.sort(), !eI.length) return "[object has no keys]";
      for (let AI = eI.length; AI > 0; AI--) {
        const II = eI.slice(0, AI).join(", ");
        if (LI >= II.length) return AI === eI.length ? II : II.length > LI ? `${II.slice(0,LI)}...` : II
      }
      return ""
    }
    var La = class {
        match(II) {
          return "object" == typeof II && null !== II
        }
        coerce(II, LI) {
          var eI, AI;
          const XI = this.getErrorPropertyFromObject(II);
          return XI ? LI.apply(XI) : {
            type: this.getType(II),
            value: this.getValue(II),
            stack: null !== (eI = this.getStack(II)) && void 0 !== eI ? eI : null === (AI = LI.syntheticException) || void 0 === AI ? void 0 : AI.stack,
            level: this.isSeverityLevel(II.level) ? II.level : "error",
            synthetic: !0
          }
        }
        getType(II) {
          if (je(II)) return II.constructor.name;
          const LI = "name" in II ? II.name : void 0;
          return me(LI) && !Ue(LI) ? LI : "Error"
        }
        getValue(II) {
          if ("name" in II && "string" == typeof II.name) {
            let LI = `'${II.name}' captured as exception`;
            return "message" in II && "string" == typeof II.message && (LI += ` with message: '${II.message}'`), LI
          }
          if ("message" in II && "string" == typeof II.message) return II.message;
          const LI = this.getObjectClassName(II);
          return `${LI&&"Object"!==LI?`'${LI}'`:"Object"} captured as exception with keys: ${Ia(II)}`
        }
        isSeverityLevel(II) {
          return me(II) && !Ue(II) && oX.indexOf(II) >= 0
        }
        getStack(II) {
          try {
            return me(II.stacktrace) && II.stacktrace.length > 0 ? II.stacktrace : me(II.stack) && II.stack.length > 0 ? II.stack : void 0
          } catch (II) {
            return
          }
        }
        getErrorPropertyFromObject(II) {
          for (const LI in II)
            if ({}.hasOwnProperty.call(II, LI)) {
              const eI = II[LI];
              if (Ze(eI)) return eI
            }
        }
        getObjectClassName(II) {
          try {
            const LI = Object.getPrototypeOf(II);
            return LI ? LI.constructor.name : void 0
          } catch (II) {
            return
          }
        }
      },
      ea = class {
        match(II) {
          return je(II)
        }
        coerce(II, LI) {
          var eI;
          const AI = II.constructor.name;
          return {
            type: AI,
            value: `${AI} captured as exception with keys: ${Ia(II)}`,
            stack: null === (eI = LI.syntheticException) || void 0 === eI ? void 0 : eI.stack,
            synthetic: !0
          }
        }
      },
      Aa = class {
        match(II) {
          return Me(II)
        }
        coerce(II, LI) {
          var eI;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(II)}`,
            stack: null === (eI = LI.syntheticException) || void 0 === eI ? void 0 : eI.stack,
            synthetic: !0
          }
        }
      },
      Xa = class {
        match(II) {
          return Ne(II, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(II)
        }
        isCustomEventWrappingRejection(II) {
          if (!je(II)) return !1;
          try {
            const LI = II.detail;
            return null != LI && "object" == typeof LI && "reason" in LI
          } catch (II) {
            return !1
          }
        }
        coerce(II, LI) {
          var eI;
          const AI = this.getUnhandledRejectionReason(II);
          return Me(AI) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(AI)}`,
            stack: null === (eI = LI.syntheticException) || void 0 === eI ? void 0 : eI.stack,
            synthetic: !0
          } : LI.apply(AI)
        }
        getUnhandledRejectionReason(II) {
          try {
            if ("reason" in II) return II.reason;
            if ("detail" in II && null != II.detail && "object" == typeof II.detail && "reason" in II.detail) return II.detail.reason
          } catch (II) {}
          return II
        }
      };
    const aa = "$message",
      Ka = "$timestamp",
      Sa = new Set([aa, Ka]),
      fa = {
        enabled: !0,
        max_bytes: 32768
      };

    function Ga(II) {
      var LI;
      return II ? {
        enabled: null !== (LI = II.enabled) && void 0 !== LI ? LI : fa.enabled,
        max_bytes: ya(II.max_bytes, fa.max_bytes)
      } : hX({}, fa)
    }
    var ua = class {
      constructor(II) {
        this._entries = [], this._totalBytes = 0, this._config = Ga(II)
      }
      setConfig(II) {
        this._config = Ga(II), this._trimToMaxBytes()
      }
      add(II) {
        const LI = function(II) {
          let LI;
          try {
            LI = ce(II)
          } catch (II) {
            return
          }
          try {
            const II = JSON.parse(LI);
            if (!de(II)) return;
            const eI = II,
              AI = eI[aa],
              XI = eI[Ka];
            if (!me(AI) || 0 === AI.trim().length) return;
            if (!me(XI) && !Fe(XI)) return;
            return {
              step: eI,
              json: LI
            }
          } catch (II) {
            return
          }
        }(II);
        if (!LI) return;
        const eI = function(II) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(II).length;
          const LI = encodeURIComponent(II);
          let eI = 0;
          for (let AI = 0; LI.length > AI; AI++) "%" === LI[AI] ? (eI += 1, AI += 2) : eI += 1;
          return eI
        }(LI.json);
        eI > this._config.max_bytes || (this._entries.push({
          step: LI.step,
          bytes: eI
        }), this._totalBytes += eI, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((II => II.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const II = this._entries.shift();
          II && (this._totalBytes -= II.bytes)
        }
      }
    };

    function ya(II, LI) {
      if (!Fe(II) || 1 / 0 === II || -1 / 0 === II) return LI;
      const eI = Math.floor(II);
      return 0 > eI ? LI : eI
    }
    const Ta = II => {
      if ("string" != typeof II) return II;
      try {
        return JSON.parse(II)
      } catch (XI) {
        return II
      }
    };

    function Ha(II) {
      return "string" == typeof II || II
    }

    function va(II) {
      return "string" == typeof II ? II : void 0
    }
    const ca = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Ja = "NativeGzipValidationError",
      Ba = II => II.length >= 2 && 31 === II[0] && 139 === II[1],
      ha = (II, LI) => II === Ge.GZipJS || LI === Ge.GZipJS || "gzip" === LI,
      pa = II => !(!II || "object" != typeof II) && "NotReadableError" === ("name" in II ? String(II.name) : "");
    let za;
    const da = II => {
        throw GX(Ja, `Native gzip produced invalid output: ${II}`)
      },
      Ca = (wa = Ye((function*(II, LI) {
        18 > II.size && da("too-short");
        const eI = new Uint8Array(yield II.slice(0, 10).arrayBuffer());
        Ba(eI) && 8 === eI[2] || da("invalid-header");
        const AI = new DataView(yield II.slice(II.size - 8).arrayBuffer());
        AI.getUint32(0, !0) !== (II => {
          const LI = (() => {
            if (za) return za;
            za = [];
            for (let II = 0; 256 > II; II++) {
              let LI = II;
              for (let II = 0; 8 > II; II++) LI = 1 & LI ? 3988292384 ^ LI >>> 1 : LI >>> 1;
              za[II] = LI >>> 0
            }
            return za
          })();
          let eI = 4294967295;
          for (let AI = 0; II.length > AI; AI++) eI = LI[255 & (eI ^ II[AI])] ^ eI >>> 8;
          return (4294967295 ^ eI) >>> 0
        })(LI) && da("invalid-crc");
        const XI = LI.length >>> 0;
        AI.getUint32(4, !0) !== XI && da("invalid-size")
      })), function(II, LI) {
        return wa.apply(this, arguments)
      });
    var wa;

    function ma() {
      return ma = Ye((function*(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eI = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const LI = (new TextEncoder).encode(II),
            eI = new globalThis.CompressionStream("gzip"),
            XI = eI.writable.getWriter(),
            aI = XI.write(LI).then((() => XI.close())).catch((AI = Ye((function*(II) {
              try {
                yield XI.abort(II)
              } catch (II) {}
              throw II
            })), function(II) {
              return AI.apply(this, arguments)
            })),
            KI = new Response(eI.readable).blob(),
            [SI] = yield Promise.all([KI, aI]);
          return yield Ca(SI, LI), SI
        } catch (II) {
          if (null == eI ? void 0 : eI.rethrow) throw II;
          return LI && console.error("Failed to gzip compress data", II), null
        }
        var AI
      })), ma.apply(this, arguments)
    }

    function Ua(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if ({}.hasOwnProperty.call(II, AI)) {
            if (LI.includes(AI)) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; aI.length > AI; AI++) LI.includes(eI = aI[AI]) || {}.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }
    const sa = "[redacted]",
      Wa = /^[A-Za-z0-9+/\n\r]+=*$/,
      Fa = /^[A-Za-z0-9_-]+={0,2}$/,
      la = /[-_]/,
      na = /^data:[^,\s]*;base64,/i,
      Da = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Oa = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Ma = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Na = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Za = /[\s<>"]/,
      ja = new RegExp(Na.source, "i"),
      Qa = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      ia = new RegExp(`^${Qa.source}`, "i"),
      Va = new RegExp(Qa.source, "gi"),
      Ea = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      xa = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Ya = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      ra = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Ra = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      qa = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      ta = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      ga = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Pa = /\d+/g,
      ba = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      ka = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function oa(II) {
      return function(II) {
        return Ma.test(II)
      }(II) || Ea.test(II) || xa.test(II)
    }

    function IK(II) {
      return II.split("&", 129).length > 128
    }

    function LK(II, LI, eI) {
      return oa(II) || LI.includes(";") && function(II) {
        return II.split(";").some((II => oa(II.split("=", 1)[0])))
      }(LI) ? sa : ja.test(LI) ? eI ? SK(LI, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : sa : LI
    }

    function eK(II, LI) {
      const eI = new URLSearchParams;
      let AI = !1,
        XI = !1;
      for (const [aI, KI] of new URLSearchParams(II)) {
        const II = fK(aI),
          SI = fK(KI);
        AI || (AI = II !== aI || SI !== KI);
        const fI = LK(II, SI, LI);
        AI || (AI = fI !== SI), XI = oa(II) || fI !== SI, eI.append(II, fI)
      }
      return {
        changed: AI,
        lastFieldSensitive: XI,
        serialized: eI.toString()
      }
    }

    function AK(II, LI) {
      if (!II.includes("=")) return {
        value: XK(II, LI),
        lastFieldSensitive: !1
      };
      const eI = eK(II, LI);
      return {
        value: eI.changed ? eI.serialized : II,
        lastFieldSensitive: eI.lastFieldSensitive
      }
    }

    function XK(II, LI) {
      return LI ? SK(II, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : ja.test(II) ? sa : II
    }

    function aK(II, LI, eI) {
      return "#" === II ? !LI.fragment && (LI.fragment = !0) : "?" === II && (LI.fragment ? "=" !== eI && !LI.fragmentQuery && (LI.fragmentQuery = !0) : !LI.query && (LI.query = !0))
    }

    function KK(II, LI) {
      var eI;
      if (II.length > 8192 && ia.test(II)) return sa;
      const {
        address: AI,
        suffix: XI
      } = LI.stripPunctuation ? function(II) {
        let LI = II.length;
        for (; LI > 0 && ".,;:!?)]}'".includes(II[LI - 1]);) LI--;
        return {
          address: II.slice(0, LI),
          suffix: II.slice(LI)
        }
      }(II) : {
        address: II,
        suffix: ""
      };
      let aI;
      try {
        aI = new URL(AI)
      } catch (II) {
        return sa + XI
      }
      const KI = aI.search.slice(1),
        SI = "" !== aI.hash,
        fI = function(II) {
          const LI = II.slice(1),
            eI = LI.indexOf("?");
          return 0 > eI ? {
            head: LI,
            tail: null
          } : {
            head: LI.slice(0, eI),
            tail: LI.slice(eI + 1)
          }
        }(aI.hash);
      if (IK(KI) || IK(fI.head) || IK(null !== (eI = fI.tail) && void 0 !== eI ? eI : "")) return sa + XI;
      let GI = !1;
      (aI.username || aI.password) && (aI.username = sa, aI.password = "", GI = !0);
      const uI = eK(KI, LI.allowNestedUrls);
      uI.changed && (aI.search = uI.serialized, GI = !0);
      const yI = AK(fI.head, LI.allowNestedUrls),
        TI = null === fI.tail ? null : (HI = fI.tail, yI.lastFieldSensitive ? {
          value: "" === HI ? "" : sa,
          lastFieldSensitive: !0
        } : AK(HI, LI.allowNestedUrls));
      var HI;
      const vI = null === TI ? yI.value : `${yI.value}?${TI.value}`;
      vI !== aI.hash.slice(1) && (aI.hash = vI, GI = !0);
      const cI = SI ? null != TI ? TI : yI : uI;
      return (GI ? fK(aI.toString()) : AI) + (cI.lastFieldSensitive ? "" : XI)
    }

    function SK(II, LI) {
      return II.replace(Na, (eI => function(II, LI) {
        const eI = function(II) {
          if (!II.includes("://")) return [];
          const LI = [...II.matchAll(Va)].map((II => II.index)),
            eI = [],
            AI = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let XI = 0,
            aI = !1,
            KI = "";
          for (let SI = 0; II.length > SI && LI.length > XI; SI++) {
            LI[XI] === SI && (SI > 0 && "=" !== KI && eI.push(SI), XI++);
            const fI = II[SI];
            aK(fI, AI, KI) ? (KI = fI, aI = !0) : aI && "=&".includes(fI) && (KI = fI)
          }
          return eI
        }(II);
        if (0 === eI.length) return KK(II, LI);
        let AI = "",
          XI = 0;
        for (const aI of eI) AI += KK(II.slice(XI, aI), hX(hX({}, LI), {}, {
          stripPunctuation: !1
        })), XI = aI;
        return AI + KK(II.slice(XI), LI)
      }(eI, hX(hX({}, LI), {}, {
        stripPunctuation: LI.stripPunctuation && eI.length !== II.length
      }))))
    }

    function fK(II) {
      return II.replace(Oa, sa)
    }

    function GK(II) {
      let LI = 0,
        eI = !1;
      for (let AI = II.length - 1; AI >= 0; AI--) {
        let XI = II.charCodeAt(AI) - 48;
        if (0 > XI || XI > 9) return !1;
        eI && (XI *= 2, XI > 9 && (XI -= 9)), LI += XI, eI = !eI
      }
      return LI % 10 == 0
    }

    function uK(II) {
      const LI = [];
      for (let aI = Pa.exec(II); null !== aI; aI = Pa.exec(II)) LI.push({
        digits: aI[0],
        start: aI.index,
        end: aI.index + aI[0].length
      });
      let eI = "",
        AI = 0,
        XI = 0;
      for (; LI.length > XI;) {
        let aI = "",
          KI = -1;
        for (let II = XI; LI.length > II && (aI += LI[II].digits, 19 >= aI.length); II++) aI.length >= 13 && GK(aI) && (KI = II);
        0 > KI ? XI++ : (eI += II.slice(AI, LI[XI].start) + sa, AI = LI[KI].end, XI = KI + 1)
      }
      return eI + II.slice(AI)
    }
    const yK = {}.propertyIsEnumerable;

    function TK(II, LI) {
      try {
        return cK(II, LI, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (II) {
        return []
      }
    }

    function HK(II, LI, eI, AI) {
      if (0 >= eI.remainingNodes) return {
        stringValue: LX
      };
      if (eI.remainingNodes--, ne(II)) return {
        boolValue: II
      };
      if ("bigint" == typeof II) return function(II, LI) {
        const eI = II.toString(),
          AI = BigInt("9223372036854775808");
        return II >= AI || -AI > II ? (null == LI || LI.debug(`Attribute ${eI} is outside the int64 range; encoding it as a string`), {
          stringValue: eI
        }) : {
          intValue: eI
        }
      }(II, LI);
      if ("number" == typeof II) {
        if (!Number.isFinite(II)) return {
          stringValue: String(II)
        };
        if (Number.isInteger(II)) {
          if (Number.isSafeInteger(II)) return {
            intValue: String(II)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(II)
          };
          const eI = BigInt(II).toString();
          return II >= 0x8000000000000000 || -0x8000000000000000 > II ? (null == LI || LI.debug(`Attribute ${eI} is outside the int64 range; encoding it as a string`), {
            stringValue: eI
          }) : {
            intValue: eI
          }
        }
        return {
          doubleValue: II
        }
      }
      if ("string" == typeof II) return {
        stringValue: AX(II)
      };
      if ("function" == typeof II) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof II) return {
        stringValue: String(II)
      };
      if ("object" == typeof II && null !== II) {
        if (eI.ancestors.has(II)) return {
          stringValue: "[Circular]"
        };
        if (AI >= 20) return {
          stringValue: LX
        };
        if (II instanceof Date) {
          const LI = II.getTime(),
            eI = Number.isFinite(LI) ? II.toISOString() : String(II);
          return {
            stringValue: "string" == typeof eI ? AX(eI) : String(eI)
          }
        }
        eI.ancestors.add(II);
        try {
          try {
            const XI = II.toJSON;
            if ("function" == typeof XI) return HK(XI.call(II), LI, eI, AI + 1)
          } catch (II) {}
          return pe(II) ? {
            arrayValue: {
              values: vK(II, LI, eI, AI + 1)
            }
          } : {
            kvlistValue: {
              values: cK(II, LI, eI, AI + 1)
            }
          }
        } finally {
          eI.ancestors.delete(II)
        }
      }
      return {
        stringValue: AX(String(II))
      }
    }

    function vK(II, LI, eI, AI) {
      const XI = [],
        aI = Math.min(II.length, 1e3);
      let KI = 0;
      for (; aI > KI && eI.remainingNodes > 0; KI++) try {
        const aI = KI in II ? II[KI] : void 0;
        if (We(aI)) continue;
        XI.push(HK(aI, LI, eI, AI))
      } catch (II) {
        XI.push({
          stringValue: eX
        })
      }
      return II.length > KI && XI.push({
        stringValue: LX
      }), XI
    }

    function cK(II, LI, eI, AI) {
      const XI = [];
      for (const aI in II)
        if (yK.call(II, aI)) {
          if (!aI) {
            null == LI || LI.debug("Dropping an attribute with an empty key");
            continue
          }
          if (XI.length >= 1e3 || 0 >= eI.remainingNodes) {
            null == LI || LI.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const KI = II[aI];
            if (se(KI) || we(KI)) continue;
            XI.push({
              key: AX(aI),
              value: HK(KI, LI, eI, AI)
            })
          } catch (II) {
            XI.push({
              key: AX(aI),
              value: {
                stringValue: eX
              }
            })
          }
        } return XI
    }

    function JK(II, LI, eI) {
      return hX(hX(hX(hX({}, XX({}, II.resourceAttributes)), {}, {
        "service.name": II.serviceName || "unknown_service"
      }, II.environment && {
        "deployment.environment": II.environment
      }), II.serviceVersion && {
        "service.version": II.serviceVersion
      }), {}, {
        "telemetry.sdk.name": LI,
        "telemetry.sdk.version": eI
      })
    }
    const BK = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function hK(II, LI) {
      const eI = XX({}, II),
        AI = {};
      for (const XI of BK)({}).hasOwnProperty.call(eI, XI) && (AI[XI] = eI[XI], delete eI[XI]);
      return [...TK(eI, LI), ...TK(AI, LI)]
    }
    const pK = {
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
      zK = {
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
      dK = zK.info;

    function CK(II) {
      try {
        return AX(String(II))
      } catch (II) {
        return eX
      }
    }

    function wK(II, LI, eI, AI) {
      const XI = II.level || "info",
        {
          text: aI,
          number: KI
        } = zK[XI] || dK,
        SI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(II) + "000000"
        }(Fe(AI) ? AI : void 0),
        fI = {};
      LI.distinctId && (fI.posthogDistinctId = LI.distinctId), LI.sessionId && (fI.sessionId = LI.sessionId), LI.windowId && (fI["window.id"] = LI.windowId), We(LI.sessionStartTimestamp) || (fI.sessionStartTimestamp = String(LI.sessionStartTimestamp)), We(LI.lastActivityTimestamp) || (fI.lastActivityTimestamp = String(LI.lastActivityTimestamp)), LI.currentUrl && (fI["url.full"] = LI.currentUrl), LI.screenName && (fI["screen.name"] = LI.screenName), LI.appState && (fI["app.state"] = LI.appState), LI.activeFeatureFlags && LI.activeFeatureFlags.length > 0 && (fI.feature_flags = LI.activeFeatureFlags);
      const GI = hX({}, fI),
        uI = II.attributes;
      if (uI) {
        let II = [];
        try {
          II = Object.keys(uI)
        } catch (LI) {
          II = []
        }
        for (const eI of II) {
          let II;
          try {
            II = uI[eI]
          } catch (LI) {
            II = eX
          }
          Object.defineProperty(GI, eI, {
            value: II,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const yI = {
        timeUnixNano: SI,
        observedTimeUnixNano: SI,
        severityNumber: KI,
        severityText: aI,
        body: {
          stringValue: CK(II.body)
        },
        attributes: TK(GI, eI)
      };
      return II.trace_id && (yI.traceId = II.trace_id), II.span_id && (yI.spanId = II.span_id), we(II.trace_flags) || (yI.flags = II.trace_flags), yI
    }

    function mK(II, LI, eI) {
      return JK(II, LI, eI)
    }

    function UK(II, LI, eI, AI) {
      return {
        resourceLogs: [{
          resource: {
            attributes: hK(LI)
          },
          scopeLogs: [{
            scope: {
              name: eI,
              version: AI
            },
            logRecords: II
          }]
        }]
      }
    }
    var sK = class {
      constructor(II) {
        this._onFire = II, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(II) {
        this.clear(), this._firesAt = Date.now() + II, this._timer = TX((() => {
          this._timer = void 0, this._onFire()
        }), II)
      }
      armNoEarlierThan(II) {
        this._timer && Date.now() + II <= this._firesAt || this.arm(II)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function WK() {
      return .75 + .5 * Math.random()
    }

    function FK(II, LI, eI, AI) {
      const XI = Math.min(Math.max(0, LI - 1), 6),
        aI = II * Math.pow(2, XI);
      return Math.round((void 0 === AI ? aI : Math.min(aI, Math.max(AI, II))) * eI)
    }
    var lK = class {
      constructor(II, LI, eI, AI, XI) {
        let aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          KI = arguments.length > 6 ? arguments[6] : void 0;
        var SI;
        this._instance = II, this._config = LI, this._logger = eI, this._getContext = AI, this._onReady = XI, this._waitForStoragePersist = aI, this._scopeName = KI, this._flushTimer = new sK((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new KX, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = LI.maxBufferSize, this._maxQueueSize = Math.max(null !== (SI = LI.maxQueueSize) && void 0 !== SI ? SI : LI.maxBufferSize, LI.maxBufferSize), this._flushIntervalMs = LI.flushIntervalMs, this._maxBatchRecordsPerPost = LI.maxBatchRecordsPerPost, this._rateCapWindowMs = LI.rateCapWindowMs, this._maxLogsPerInterval = LI.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(fe.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(II, LI) {
        var eI;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == II ? void 0 : II.body)) return;
        const AI = this._runBeforeSend(II);
        if (null === AI) return;
        if (!AI.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const XI = {
          record: wK(AI, null !== (eI = null == LI ? void 0 : LI.context) && void 0 !== eI ? eI : this._getContext(), this._logger, null == LI ? void 0 : LI.occurredAtMs)
        };
        this._onReady((() => this._enqueue(XI)))
      }
      _runBeforeSend(II) {
        const LI = this._config.beforeSend;
        if (!LI) return II;
        const eI = pe(LI) ? LI : [LI];
        let AI = II;
        for (const XI of eI) try {
          const II = XI(AI);
          if (!II) return this._logger.info("Log was rejected in beforeSend function"), null;
          AI = II
        } catch (II) {
          return this._logger.error("Error in beforeSend function for log:", II), null
        }
        return AI
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const II = Date.now(),
          LI = II - this._intervalWindowStart;
        return this._rateCapWindowMs > LI && LI >= 0 || (this._intervalWindowStart = II, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var II = this;
        return Ye((function*() {
          if (!II._instance.isDisabled) return II._flushPromise || (II._flushPromise = II._flushInner().finally((() => {
            II._flushPromise = null
          }))), II._flushPromise
        }))()
      }
      _flushInner() {
        var II = this;
        return Ye((function*() {
          var LI;
          II._flushTimer.clear();
          let eI = null !== (LI = II._instance.getPersistedProperty(fe.LogsQueue)) && void 0 !== LI ? LI : [];
          if (0 === eI.length) return;
          const AI = eI.length;
          let XI = 0;
          for (; eI.length > 0 && AI > XI;) {
            var aI, KI;
            const LI = II._queueGeneration;
            II._evictedSinceAdvance = 0;
            const AI = Math.min(eI.length, II._maxBatchRecordsPerPost),
              SI = eI.slice(0, AI),
              fI = UK(SI.map((II => II.record)), II._buildResourceAttributes(), null !== (aI = II._scopeName) && void 0 !== aI ? aI : II._instance.getLibraryId(), II._instance.getLibraryVersion()),
              GI = yield II._instance._sendLogsBatch(fI);
            if (II._queueGeneration !== LI) return;
            if ("too-large" === GI.kind && SI.length > 1) II._maxBatchRecordsPerPost = Math.max(1, Math.floor(SI.length / 2)), II._logger.warn(`Logs batch of size ${SI.length} was too large for the ingestion endpoint, reducing batch size to ${II._maxBatchRecordsPerPost}`);
            else {
              if (II._retryAfter.record(GI), II._flushTimer.pending && II._flushTimer.arm(Math.max(II._flushIntervalMs, II._retryAfter.remainingMs())), "retry-later" === GI.kind) throw GI.error;
              if ("too-large" === GI.kind ? II._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === GI.kind && II._config.maxBatchRecordsPerPost > II._maxBatchRecordsPerPost && (II._maxBatchRecordsPerPost = Math.min(II._config.maxBatchRecordsPerPost, II._maxBatchRecordsPerPost + 1)), yield II._persistQueueAdvance(SI.length), eI = null !== (KI = II._instance.getPersistedProperty(fe.LogsQueue)) && void 0 !== KI ? KI : [], XI += SI.length, "fatal" === GI.kind) throw GI.error
            }
          }
        }))()
      }
      _persistQueueAdvance(II) {
        var LI = this;
        return Ye((function*() {
          var eI;
          const AI = Math.max(0, II - LI._evictedSinceAdvance),
            XI = null !== (eI = LI._instance.getPersistedProperty(fe.LogsQueue)) && void 0 !== eI ? eI : [];
          LI._instance.setPersistedProperty(fe.LogsQueue, XI.slice(AI)), yield LI._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return mK(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(II) {
        var LI;
        if (this._instance.optedOut) return;
        const eI = null !== (LI = this._instance.getPersistedProperty(fe.LogsQueue)) && void 0 !== LI ? LI : [];
        this._maxQueueSize > eI.length || (eI.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), eI.push(II), this._instance.setPersistedProperty(fe.LogsQueue, eI), this._maxBufferSize > eI.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(FK(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const II = this._instance.getPersistedProperty(fe.LogsQueue);
        return !!II && II.length > 0
      }
      shutdown(II) {
        var LI = this;
        return Ye((function*() {
          LI._flushTimer.clear();
          const eI = LI.flush().catch((() => {}));
          void 0 !== II ? yield HX(eI, II): yield eI
        }))()
      }
      flushWithTimeout(II) {
        var LI = this;
        return Ye((function*() {
          const eI = LI.flush();
          yield HX(eI, II, (() => {
            eI.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (II => {
          this._consecutiveFlushFailures++, this._flushJitter = WK(), this._logger.error("PostHog logs flush failed:", II)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const nK = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function DK(II) {
      return String(II) + "000000"
    }

    function OK(II, LI, eI, AI) {
      let XI = "";
      return AI && (XI = Object.keys(AI).sort().map((II => `${JSON.stringify(II)}:${JSON.stringify(AI[II])}`)).join(",")), `${II}\0${LI}\0${null!=eI?eI:""}\0${XI}`
    }
    var MK = class {
      constructor(II, LI, eI) {
        this._instance = II, this._config = LI, this._logger = eI, this._series = new Map, this._flushTimer = new sK((() => this.flush().catch((II => {
          this._logger.error("Metrics flush failed:", II)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new KX, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eI = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: II,
          type: "count",
          value: LI,
          unit: null == eI ? void 0 : eI.unit,
          attributes: null == eI ? void 0 : eI.attributes
        })
      }
      gauge(II, LI, eI) {
        this._capture({
          name: II,
          type: "gauge",
          value: LI,
          unit: null == eI ? void 0 : eI.unit,
          attributes: null == eI ? void 0 : eI.attributes
        })
      }
      histogram(II, LI, eI) {
        this._capture({
          name: II,
          type: "histogram",
          value: LI,
          unit: null == eI ? void 0 : eI.unit,
          attributes: null == eI ? void 0 : eI.attributes
        })
      }
      flush() {
        var II = this;
        const LI = this._flushPromise,
          eI = function() {
            var eI = Ye((function*() {
              LI && (yield LI.catch((() => {}))), yield II._doFlush()
            }));
            return function() {
              return eI.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === eI && (this._flushPromise = null)
          }));
        return this._flushPromise = eI, eI
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const II = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(II)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(II) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const LI = this._runBeforeSend(II);
        if (null === LI) return;
        if (!LI.name || "string" != typeof LI.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof LI.value || !Number.isFinite(LI.value)) return void this._logger.warn(`Dropping metric '${LI.name}': value must be a finite number`);
        if ("count" === LI.type && 0 > LI.value) return void this._logger.warn(`Dropping count '${LI.name}': counters are monotonic, value must be >= 0`);
        let eI, AI;
        try {
          eI = LI.attributes ? hX({}, LI.attributes) : void 0, AI = OK(LI.type, LI.name, LI.unit, eI)
        } catch (II) {
          return void this._logger.warn(`Dropping metric '${LI.name}': attributes could not be serialized`, II)
        }
        let XI = this._series.get(AI);
        if (!XI) {
          if (!this._admitNewSeries()) return;
          XI = {
            name: LI.name,
            type: LI.type,
            unit: LI.unit,
            attributes: eI,
            windowStartMs: Date.now()
          }, this._series.set(AI, XI)
        }
        const aI = this._typeByName.get(LI.name);
        void 0 === aI ? this._typeByName.set(LI.name, LI.type) : aI === LI.type || this._typeCollisionWarned.has(LI.name) || (this._typeCollisionWarned.add(LI.name), this._logger.warn(`Metric name '${LI.name}' is already used as a ${aI}; recording it as a ${LI.type} too will blend both series in charts. Use a distinct name.`)), this._fold(XI, LI.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(II, LI) {
        switch (II.type) {
          case "count":
            var eI;
            II.total = (null !== (eI = II.total) && void 0 !== eI ? eI : 0) + LI;
            break;
          case "gauge":
            II.last = LI;
            break;
          case "histogram": {
            II.hist || (II.hist = {
              count: 0,
              sum: 0,
              min: LI,
              max: LI,
              bucketCounts: new Array(nK.length + 1).fill(0)
            });
            const eI = II.hist;
            eI.count += 1, eI.sum += LI, eI.min = Math.min(eI.min, LI), eI.max = Math.max(eI.max, LI), eI.bucketCounts[function(II, LI) {
              for (let eI = 0; LI.length > eI; eI++)
                if (LI[eI] >= II) return eI;
              return LI.length
            }(LI, nK)] += 1;
            break
          }
        }
      }
      _runBeforeSend(II) {
        const LI = this._config.beforeSend;
        if (!LI) return II;
        const eI = pe(LI) ? LI : [LI];
        let AI = II;
        for (const XI of eI) try {
          const II = XI(AI);
          if (!II) return this._logger.info("Metric was rejected in beforeSend function"), null;
          AI = II
        } catch (II) {
          return this._logger.error("Error in beforeSend function for metric:", II), null
        }
        return AI
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(FK(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var II = this;
        return Ye((function*() {
          if (II._flushTimer.clear(), 0 === II._series.size) return;
          const LI = II._series;
          II._series = new Map, II._seriesCapWarned = !1, II._typeByName = new Map, II._typeCollisionWarned = new Set;
          const eI = II._generation,
            AI = yield II._instance._sendMetricsBatch(II._buildPayload(LI));
          if (eI === II._generation) switch (II._retryAfter.record(AI), "retry-later" === AI.kind ? (II._consecutiveFlushFailures++, II._flushJitter = WK()) : (II._consecutiveFlushFailures = 0, II._flushJitter = 1), II._flushTimer.pending && II._flushTimer.arm(II._nextFlushDelay()), AI.kind) {
            case "ok":
              return;
            case "retry-later":
              return II._mergeWindowBack(LI), void II._flushTimer.armNoEarlierThan(II._nextFlushDelay());
            case "too-large":
              return void II._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void II._logger.error("Failed to send metrics batch:", AI.error)
          }
        }))()
      }
      _buildPayload(II) {
        return LI = this._buildMetrics(II), eI = function(II, LI, eI) {
          return JK(II, LI, eI)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), AI = this._instance.getLibraryId(), XI = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: hK(eI)
            },
            scopeMetrics: [{
              scope: {
                name: AI,
                version: XI
              },
              metrics: LI
            }]
          }]
        };
        var LI, eI, AI, XI
      }
      _buildMetrics(II) {
        const LI = DK(Date.now()),
          eI = new Map;
        for (const KI of II.values()) {
          var AI;
          const II = OK(KI.type, KI.name, KI.unit, void 0);
          let SI = eI.get(II);
          SI || (SI = hX({
            name: KI.name
          }, KI.unit && {
            unit: KI.unit
          }), "count" === KI.type ? SI.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === KI.type ? SI.gauge = {
            dataPoints: []
          } : SI.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, eI.set(II, SI));
          const fI = TK(null !== (AI = KI.attributes) && void 0 !== AI ? AI : {}, this._logger),
            GI = DK(KI.windowStartMs);
          if ("count" === KI.type) {
            var XI;
            const II = {
              attributes: fI,
              startTimeUnixNano: GI,
              timeUnixNano: LI,
              asDouble: null !== (XI = KI.total) && void 0 !== XI ? XI : 0
            };
            SI.sum.dataPoints.push(II)
          } else if ("gauge" === KI.type) {
            var aI;
            const II = {
              attributes: fI,
              timeUnixNano: LI,
              asDouble: null !== (aI = KI.last) && void 0 !== aI ? aI : 0
            };
            SI.gauge.dataPoints.push(II)
          } else KI.hist && SI.histogram.dataPoints.push({
            attributes: fI,
            startTimeUnixNano: GI,
            timeUnixNano: LI,
            count: KI.hist.count,
            sum: KI.hist.sum,
            min: KI.hist.min,
            max: KI.hist.max,
            bucketCounts: KI.hist.bucketCounts,
            explicitBounds: nK
          })
        }
        return Array.from(eI.values())
      }
      _mergeWindowBack(II) {
        for (const [AI, XI] of II) {
          const II = this._series.get(AI);
          if (II) switch (II.windowStartMs = Math.min(II.windowStartMs, XI.windowStartMs), II.type) {
            case "count":
              var LI, eI;
              II.total = (null !== (LI = II.total) && void 0 !== LI ? LI : 0) + (null !== (eI = XI.total) && void 0 !== eI ? eI : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (XI.hist)
                if (II.hist) {
                  II.hist.count += XI.hist.count, II.hist.sum += XI.hist.sum, II.hist.min = Math.min(II.hist.min, XI.hist.min), II.hist.max = Math.max(II.hist.max, XI.hist.max);
                  for (let LI = 0; II.hist.bucketCounts.length > LI; LI++) II.hist.bucketCounts[LI] += XI.hist.bucketCounts[LI]
                } else II.hist = XI.hist
          } else this._admitNewSeries() && this._series.set(AI, XI)
        }
      }
    };
    const NK = function(II) {
        let {
          debugEnabled: LI
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = {
          _log(eI) {
            let AI;
            try {
              AI = typeof window > "u" ? void 0 : window
            } catch (II) {
              return
            }
            for (var aI = arguments.length, KI = new Array(aI > 1 ? aI - 1 : 0), SI = 1; SI < aI; SI++) KI[SI - 1] = arguments[SI];
            AI && (XI.DEBUG || AI.POSTHOG_DEBUG || LI) && !we(AI.console) && AI.console && ("__rrweb_original__" in AI.console[eI] ? AI.console[eI].__rrweb_original__ : AI.console[eI])(II, ...KI)
          },
          debug() {
            for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
            eI._log("debug", ...LI)
          },
          info() {
            for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
            eI._log("log", ...LI)
          },
          warn() {
            for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
            eI._log("warn", ...LI)
          },
          error() {
            for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
            eI._log("error", ...LI)
          },
          critical() {
            for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
            console.error(II, ...eI)
          },
          uninitializedWarning(II) {
            eI.error(`You must initialize PostHog before calling ${II}`)
          },
          createLogger: (LI, eI) => NK(`${II} ${LI}`, eI)
        };
        return eI
      },
      ZK = NK("[PostHog.js]"),
      jK = ZK.createLogger;

    function QK(II, LI) {
      pe(II) && II.forEach(LI)
    }

    function iK(II, LI) {
      if (!We(II))
        if (pe(II)) II.forEach(LI);
        else if ((II => II instanceof FormData)(II)) II.forEach(((II, eI) => LI(II, eI)));
      else
        for (const eI in II) Be.call(II, eI) && LI(II[eI], eI)
    }
    const VK = function(II) {
      for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
      for (const XI of eI)
        for (const LI in XI) void 0 !== XI[LI] && (II[LI] = XI[LI]);
      return II
    };

    function EK(II) {
      const LI = Object.keys(II);
      let eI = LI.length;
      const AI = new Array(eI);
      for (; eI--;) AI[eI] = [LI[eI], II[LI[eI]]];
      return AI
    }
    const xK = function(II) {
        return function() {
          try {
            for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
            return II.apply(this, eI)
          } catch (II) {
            ZK.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ZK.critical(II)
          }
        }
      },
      YK = function(II) {
        const LI = {};
        return iK(II, (function(II, eI) {
          (me(II) && II.length > 0 || Fe(II)) && (LI[eI] = II)
        })), LI
      };

    function rK(II) {
      const LI = hX({}, II);
      for (const eI of ["name", "message", "stack", "cause", "errors"]) try {
        eI in II && (LI[eI] = II[eI])
      } catch (II) {}
      return LI
    }
    const RK = ["herokuapp.com", "vercel.app", "netlify.app"];

    function qK(II) {
      const LI = null == II ? void 0 : II.hostname;
      if (!me(LI)) return !1;
      const eI = LI.split(".").slice(-2).join(".");
      for (const AI of RK)
        if (eI === AI) return !1;
      return !0
    }

    function tK(II, LI, eI, AI) {
      const {
        capture: XI = !1,
        passive: aI = !0
      } = null != AI ? AI : {};
      null == II || II.addEventListener(LI, eI, {
        capture: XI,
        passive: aI
      })
    }

    function gK(II) {
      return "ph_toolbar_internal" === II.name
    }
    const PK = II => {
      if (oL) {
        try {
          const LI = II + "=",
            eI = oL.cookie.split(";").filter((II => II.length));
          for (let II = 0; eI.length > II; II++) {
            let AI = eI[II];
            for (;
              " " == AI.charAt(0);) AI = AI.substring(1, AI.length);
            if (0 === AI.indexOf(LI)) return decodeURIComponent(AI.substring(LI.length, AI.length))
          }
        } catch (II) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(II) {
      return 0 > II ? Math.ceil(II) : Math.floor(II)
    }), Number.isInteger || (Number.isInteger = function(II) {
      return Fe(II) && isFinite(II) && Math.floor(II) === II
    });
    var bK = class II {
        constructor(II) {
          if (this.bytes = II, 16 !== II.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(LI, eI, AI, XI) {
          if (!Number.isInteger(LI) || !Number.isInteger(eI) || !Number.isInteger(AI) || !Number.isInteger(XI) || 0 > LI || 0 > eI || 0 > AI || 0 > XI || LI > 0xffffffffffff || eI > 4095 || AI > 1073741823 || XI > 4294967295) throw new RangeError("invalid field value");
          const aI = new Uint8Array(16);
          return aI[0] = LI / Math.pow(2, 40), aI[1] = LI / Math.pow(2, 32), aI[2] = LI / Math.pow(2, 24), aI[3] = LI / Math.pow(2, 16), aI[4] = LI / 256, aI[5] = LI, aI[6] = 112 | eI >>> 8, aI[7] = eI, aI[8] = 128 | AI >>> 24, aI[9] = AI >>> 16, aI[10] = AI >>> 8, aI[11] = AI, aI[12] = XI >>> 24, aI[13] = XI >>> 16, aI[14] = XI >>> 8, aI[15] = XI, new II(aI)
        }
        toString() {
          let II = "";
          for (let LI = 0; this.bytes.length > LI; LI++) II = II + (this.bytes[LI] >>> 4).toString(16) + (15 & this.bytes[LI]).toString(16), 3 !== LI && 5 !== LI && 7 !== LI && 9 !== LI || (II += "-");
          if (36 !== II.length) throw new Error("Invalid UUIDv7 was generated");
          return II
        }
        clone() {
          return new II(this.bytes.slice(0))
        }
        equals(II) {
          return 0 === this.compareTo(II)
        }
        compareTo(II) {
          for (let LI = 0; 16 > LI; LI++) {
            const eI = this.bytes[LI] - II.bytes[LI];
            if (0 !== eI) return Math.sign(eI)
          }
          return 0
        }
      },
      kK = class {
        generate() {
          const II = this.generateOrAbort();
          if (!we(II)) return II;
          {
            this._timestamp = 0;
            const II = this.generateOrAbort();
            if (we(II)) throw new Error("Could not generate UUID after timestamp reset");
            return II
          }
        }
        generateOrAbort() {
          const II = (() => {
            const II = Date.now();
            return Fe(II) && isFinite(II) ? Math.min(Math.max(Math.floor(II), 0), 0xffffffffffff) : 0
          })();
          if (II > this._timestamp) this._timestamp = II, this._resetCounter();
          else {
            if (this._timestamp >= II + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return bK.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new IS
        }
      };
    let oK = II => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let LI = 0; II.length > LI; LI++) II[LI] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return II
    };
    PL && !we(PL.crypto) && crypto.getRandomValues && (oK = II => crypto.getRandomValues(II));
    var IS = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (oK(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let LS;
    const eS = () => AS().toString(),
      AS = () => (LS || (LS = new kK)).generate();
    let XS = "";
    const aS = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let KS = null;
    const SS = {
      _is_supported() {
        if (!se(KS)) return KS;
        if (KS = !1, oL) try {
          const II = `__ph_cookie_support_${eS()}`;
          SS._set(II, "xyz"), KS = '"xyz"' === PK(II), SS._remove(II)
        } catch (AI) {
          KS = !1
        }
        return KS
      },
      _error(II) {
        ZK.error("cookieStore error: " + II)
      },
      _get: PK,
      _parse(II) {
        let LI;
        try {
          LI = JSON.parse(SS._get(II)) || {}
        } catch (II) {}
        return LI
      },
      _set(II, LI, eI, AI, XI) {
        if (!oL) return !1;
        try {
          let aI = "",
            KI = "";
          const SI = function(II, LI) {
            if (LI) {
              let LI = function(II) {
                let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oL;
                if (XS) return XS;
                if (!LI) return "";
                if (["localhost", "127.0.0.1"].includes(II)) return "";
                const eI = II.split(".");
                let AI = Math.min(eI.length, 8);
                const XI = "dmn_chk_" + eS();
                for (; !XS && AI--;) {
                  const II = eI.slice(AI).join("."),
                    aI = XI + "=1;domain=." + II + ";path=/";
                  LI.cookie = aI + ";max-age=3", LI.cookie.includes(XI) && (LI.cookie = aI + ";max-age=0", XS = II)
                }
                return XS
              }(II);
              if (!LI) {
                const eI = (II => {
                  const LI = II.match(aS);
                  return LI ? LI[0] : ""
                })(II);
                eI !== LI && ZK.info("Warning: cookie subdomain discovery mismatch", eI, LI), LI = eI
              }
              return LI ? "; domain=." + LI : ""
            }
            return ""
          }(oL.location.hostname, AI);
          if (eI) {
            const II = new Date;
            II.setTime(II.getTime() + 864e5 * eI), aI = "; expires=" + II.toUTCString()
          }
          XI && (KI = "; secure");
          const fI = II + "=" + encodeURIComponent(JSON.stringify(LI)) + aI + "; SameSite=Lax; path=/" + SI + KI;
          return fI.length > 3686.4 && ZK.warn("cookieStore warning: large cookie, len=" + fI.length), oL.cookie = fI, !0
        } catch (II) {
          return !1
        }
      },
      _remove(II, LI) {
        if ((null == oL ? void 0 : oL.cookie) && (!LI || !se(PK(II)))) try {
          SS._set(II, "", -1, LI)
        } catch (II) {
          return
        }
      }
    };
    let fS = null;
    const GS = {
        _is_supported() {
          if (!se(fS)) return fS;
          let II = !0;
          if (we(PL)) II = !1;
          else try {
            const LI = "__mplssupport__";
            GS._set(LI, "xyz"), '"xyz"' !== GS._get(LI) && (II = !1), GS._remove(LI)
          } catch (XI) {
            II = !1
          }
          return II || ZK.error("localStorage unsupported; falling back to cookie store"), fS = II, II
        },
        _error(II) {
          ZK.error("localStorage error: " + II)
        },
        _get(II) {
          try {
            return null == PL ? void 0 : PL.localStorage.getItem(II)
          } catch (II) {
            GS._error(II)
          }
          return null
        },
        _parse(II) {
          try {
            return JSON.parse(GS._get(II)) || {}
          } catch (II) {}
          return null
        },
        _set(II, LI) {
          try {
            return null == PL || PL.localStorage.setItem(II, JSON.stringify(LI)), !0
          } catch (II) {
            GS._error(II)
          }
          return !1
        },
        _remove(II) {
          try {
            null == PL || PL.localStorage.removeItem(II)
          } catch (II) {
            GS._error(II)
          }
        }
      },
      uS = [cI, SI, HI, fI, hI, yI, uI, GI, JI],
      yS = [mI, wI, kI, oI, mL, wL, lI, hL],
      TS = II => II + "_cpm",
      HS = ["__proto__", "constructor", "prototype"],
      vS = II => {
        if (!de(II)) return {};
        const LI = {};
        return Object.keys(II).forEach((eI => {
          -1 === HS.indexOf(eI) && (LI[eI] = II[eI])
        })), LI
      },
      cS = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const eI = {};
        return [...yS, ...LI].forEach((LI => {
          const AI = II[LI];
          we(AI) || se(AI) || "" === AI || (eI[LI] = AI)
        })), eI
      },
      JS = II => {
        let LI = 5381,
          eI = 2166136261;
        for (let AI = 0; II.length > AI; AI++) {
          const XI = II.charCodeAt(AI);
          LI = 33 * LI ^ XI, eI = Math.imul(eI ^ XI, 16777619)
        }
        return II.length.toString(36) + "." + (LI >>> 0).toString(36) + "." + (eI >>> 0).toString(36)
      },
      BS = (II, LI) => ({
        p: LI,
        f: JS(JSON.stringify(II))
      }),
      hS = (II, LI) => {
        if (!LI) return {
          properties: [],
          isValid: !1
        };
        try {
          const eI = SS._parse(TS(II)),
            AI = (null == eI ? void 0 : eI.f) === JS(LI) && pe(eI.p);
          return {
            properties: AI ? eI.p : [],
            isValid: AI
          }
        } catch (II) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      pS = (II, LI) => LI + "|" + (SS._get(TS(II)) || ""),
      zS = {},
      dS = {
        _is_supported: () => !0,
        _error(II) {
          ZK.error("memoryStorage error: " + II)
        },
        _get: II => II in zS ? zS[II] : null,
        _parse: II => II in zS ? zS[II] : null,
        _set: (II, LI) => (zS[II] = LI, !0),
        _remove(II) {
          delete zS[II]
        }
      };
    let CS = null;
    const wS = {
      _is_supported() {
        if (!se(CS)) return CS;
        if (CS = !0, we(PL)) CS = !1;
        else try {
          const II = "__support__";
          wS._set(II, "xyz"), '"xyz"' !== wS._get(II) && (CS = !1), wS._remove(II)
        } catch (AI) {
          CS = !1
        }
        return CS
      },
      _error(II) {
        ZK.error("sessionStorage error: ", II)
      },
      _get(II) {
        try {
          return null == PL ? void 0 : PL.sessionStorage.getItem(II)
        } catch (II) {
          wS._error(II)
        }
        return null
      },
      _parse(II) {
        try {
          return JSON.parse(wS._get(II)) || null
        } catch (II) {}
        return null
      },
      _set(II, LI) {
        try {
          return null == PL || PL.sessionStorage.setItem(II, JSON.stringify(LI)), !0
        } catch (II) {
          wS._error(II)
        }
        return !1
      },
      _remove(II) {
        try {
          null == PL || PL.sessionStorage.removeItem(II)
        } catch (II) {
          wS._error(II)
        }
      }
    };
    var mS = class {
      constructor(II) {
        this._instance = II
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
      optInOut(II) {
        this.meI._set(this._storageKey, II ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.meI._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: II,
          opt_out_capturing_cookie_prefix: LI,
          consent_persistence_name: eI
        } = this._instance.config;
        return eI || (LI ? LI + II : "__ph_opt_in_out_" + II)
      }
      get _storedConsent() {
        const II = this.meI._get(this._storageKey);
        return Ve(II) ? 1 : Te(Ee, II) ? 0 : -1
      }
      get meI() {
        const II = this._config.opt_out_capturing_persistence_type,
          LI = "localStorage" === II ? GS : SS,
          eI = LI._is_supported() ? LI : dS;
        if (!this._persistentStore || this._persistentStore !== eI) {
          this._persistentStore = eI;
          const LI = "localStorage" === II ? SS : GS;
          LI._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Ve(LI._get(this._storageKey))), LI._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == kL ? void 0 : kL.doNotTrack, null == kL ? void 0 : kL.msDoNotTrack, Se.doNotTrack, null == kL ? void 0 : kL.globalPrivacyControl].some((II => Ve(II)))
      }
    };

    function US(II, LI) {
      var eI;
      const AI = null == II || null === (eI = II.config) || void 0 === eI ? void 0 : eI.get_current_url;
      if (!ze(AI)) return LI;
      try {
        const II = AI(LI);
        return me(II) && II ? II : LI
      } catch (II) {
        return ZK.error("Error in get_current_url, falling back to window.location.href", II), LI
      }
    }

    function sS(II) {
      var LI;
      return II instanceof Element && ("__POSTHOG_TOOLBAR__" === II.id || !!(null === (LI = II.closest) || void 0 === LI ? void 0 : LI.call(II, ".toolbar-global-fade-container")))
    }

    function WS(II) {
      return !!II && 1 === II.nodeType
    }

    function FS(II, LI) {
      return !!II && !!II.tagName && II.tagName.toLowerCase() === LI.toLowerCase()
    }

    function lS(II) {
      return !!II && 3 === II.nodeType
    }

    function nS(II) {
      return !!II && 11 === II.nodeType && WS(II.host)
    }

    function DS(II) {
      return II ? He(II).split(/\s+/) : []
    }

    function OS(II, LI) {
      const eI = function(II) {
        var LI;
        const eI = null == PL || null === (LI = PL.location) || void 0 === LI ? void 0 : LI.href;
        return we(eI) ? void 0 : US(II, eI)
      }(LI);
      return !!(eI && II && II.some((II => eI.match(II))))
    }

    function MS(II) {
      let LI = "";
      switch (typeof II.className) {
        case "string":
          LI = II.className;
          break;
        case "object":
          LI = (II.className && "baseVal" in II.className ? II.className.baseVal : null) || II.getAttribute("class") || "";
          break;
        default:
          LI = ""
      }
      return DS(LI)
    }

    function NS(II) {
      return We(II) ? null : He(II).split(/(\s+)/).filter((II => Tf(II))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function ZS(II) {
      let LI = "";
      return Af(II) && !Xf(II) && II.childNodes && II.childNodes.length && iK(II.childNodes, (function(II) {
        var eI;
        lS(II) && II.textContent && (LI += null !== (eI = NS(II.textContent)) && void 0 !== eI ? eI : "")
      })), He(LI)
    }

    function jS(II) {
      var LI;
      return we(II.target) ? II.srcElement || null : (null === (LI = II.target) || void 0 === LI ? void 0 : LI.shadowRoot) ? II.composedPath()[0] || null : II.target || null
    }
    const QS = ["a", "button", "form", "input", "select", "textarea", "label"];

    function iS(II, LI) {
      const eI = II.matches || II.matchesSelector || II.msMatchesSelector || II.mozMatchesSelector || II.webkitMatchesSelector || II.oMatchesSelector;
      try {
        return !!eI && eI.call(II, LI)
      } catch (II) {
        return !1
      }
    }

    function VS(II, LI) {
      if (we(LI)) return !0;
      for (const eI of II)
        if (LI.some((II => iS(eI, II)))) return !0;
      return !1
    }

    function ES(II) {
      const LI = II.parentNode;
      return !(!LI || !WS(LI)) && LI
    }
    const xS = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      YS = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      rS = [...YS, "+", "-", "\u2212", "\u2013"],
      RS = rS.length + 10,
      qS = ["button", "a", "input", "select", "textarea", "label"],
      tS = ["button", "link", "tab", "menuitem", "option"],
      gS = (II, LI) => /[a-z0-9]/i.test(LI) ? Te(rS, LI) ? new RegExp(`\\b${LI}\\b`).test(II) : II.includes(LI) : II === LI,
      PS = II => Te(qS, II.tagName.toLowerCase()) || Te(tS, (II.getAttribute("role") || "").toLowerCase());

    function bS(II) {
      let LI = "",
        eI = "";
      const AI = II => {
        WS(II) && Af(II) && !Xf(II) && (LI += ` ${ZS(II)}`, eI = eI || II.getAttribute("aria-label") || "", iK(II.childNodes, AI))
      };
      AI(II), LI = He(LI.replace(/\s+/g, " "));
      const XI = (Tf(LI) ? LI : "").toLowerCase(),
        aI = II.getAttribute("aria-label") || (XI ? "" : eI);
      return {
        safeText: XI,
        ariaLabel: He(aI).toLowerCase()
      }
    }
    const kS = [".ph-no-rageclick", ".ph-no-capture"],
      oS = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function If(II, LI) {
      if (!PL || Lf(II)) return !1;
      let eI, AI, XI;
      var aI, KI;
      if (ne(LI) ? (eI = !!LI && kS, AI = void 0, XI = !1) : (eI = null !== (aI = null == LI ? void 0 : LI.css_selector_ignorelist) && void 0 !== aI ? aI : kS, AI = null == LI ? void 0 : LI.content_ignorelist, XI = null !== (KI = null == LI ? void 0 : LI.ignore_text_selection) && void 0 !== KI && KI), !1 === eI) return !1;
      if (XI && function(II) {
          return !(!II || !WS(II)) && (!!FS(II, "textarea") || (FS(II, "input") ? Te(oS, (II.getAttribute("type") || "").toLowerCase()) : function(II) {
            var LI;
            if (II.isContentEditable) return !0;
            const eI = null === (LI = II.getAttribute) || void 0 === LI ? void 0 : LI.call(II, "contenteditable");
            return "true" === eI || "" === eI
          }(II)))
        }(II)) return !1;
      const {
        targetElementList: SI
      } = ef(II, !1);
      return !(AI && function(II, LI) {
        let eI, {
          safeText: AI,
          ariaLabel: XI
        } = LI;
        if (!0 === II) eI = YS;
        else {
          if (!pe(II)) return !1;
          if (II.length > RS) return ZK.error(`[PostHog] content_ignorelist array cannot exceed ${RS} items. Use css_selector_ignorelist for more complex matching.`), !1;
          eI = II.map((II => II.toLowerCase()))
        }
        return eI.some((II => gS(AI, II) || gS(XI, II)))
      }(AI, function(II, LI) {
        for (const eI of LI)
          if (PS(eI)) return bS(eI);
        for (const eI of LI) {
          try {
            if ("pointer" !== (null == PL ? void 0 : PL.getComputedStyle(eI).getPropertyValue("cursor"))) break
          } catch (II) {
            break
          }
          const LI = bS(eI);
          if (LI.safeText || LI.ariaLabel) return LI
        }
        return bS(II)
      }(II, SI)) || VS(SI, eI))
    }
    const Lf = II => !II || FS(II, "html") || !WS(II),
      ef = (II, LI) => {
        if (!PL || Lf(II)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let eI = !1;
        const AI = [II];
        let XI = II;
        for (; XI.parentNode && !FS(XI, "body");) {
          if (nS(XI.parentNode)) {
            AI.push(XI.parentNode.host), XI = XI.parentNode.host;
            continue
          }
          const aI = ES(XI);
          if (!aI) break;
          if (LI || QS.indexOf(aI.tagName.toLowerCase()) > -1) eI = !0;
          else try {
            const II = PL.getComputedStyle(aI);
            II && "pointer" === II.getPropertyValue("cursor") && (eI = !0)
          } catch (II) {}
          AI.push(aI), XI = aI
        }
        return {
          parentIsUsefulElement: eI,
          targetElementList: AI
        }
      };

    function Af(II) {
      const LI = new Set;
      let eI = 0;
      for (let aI = II; aI.parentNode && !FS(aI, "body"); aI = aI.parentNode) {
        if (eI++ >= 1e3 || LI.has(aI)) return !1;
        LI.add(aI);
        const II = MS(aI);
        if (Te(II, "ph-sensitive") || Te(II, "ph-no-capture")) return !1
      }
      if (Te(MS(II), "ph-include")) return !0;
      const AI = II.type || "";
      if (me(AI)) switch (AI.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const XI = II.name || II.id || "";
      return !me(XI) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(XI.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Xf(II) {
      return !!(FS(II, "input") && !["button", "checkbox", "submit", "reset"].includes(II.type) || FS(II, "select") || FS(II, "textarea") || "true" === II.getAttribute("contenteditable"))
    }
    const af = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Kf = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Sf = [16, 15, 14, 13],
      ff = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Gf = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      uf = /[0-9A-Za-z_]/;

    function yf(II) {
      let LI = 0,
        eI = !1;
      for (let AI = II.length - 1; AI >= 0; AI--) {
        let XI = II.charCodeAt(AI) - 48;
        eI && (XI *= 2, XI > 9 && (XI -= 9)), LI += XI, eI = !eI
      }
      return LI % 10 == 0
    }

    function Tf(II) {
      let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (We(II)) return !1;
      if (me(II)) {
        if (II = He(II), LI ? af.test((II || "").replace(/[- ]/g, "")) : function(II) {
            let LI;
            for (Kf.lastIndex = 0; LI = Kf.exec(II);) {
              const II = LI[2];
              if (!II) continue;
              const eI = II.replace(/[- ]/g, "");
              for (let LI = 0; eI.length > LI; LI++)
                for (const II of Sf) {
                  const AI = LI + II;
                  if (eI.length >= AI) {
                    const II = eI.slice(LI, AI);
                    if (af.test(II) && yf(II)) return !0
                  }
                }
            }
            return !1
          }(II)) return !1;
        if (LI ? ff.test(II) : function(II) {
            let LI;
            for (Gf.lastIndex = 0; LI = Gf.exec(II);) {
              const II = LI[1],
                eI = LI[3];
              if (!(II && eI && uf.test(II) && uf.test(eI))) return !0
            }
            return !1
          }(II)) return !1
      }
      return !0
    }

    function Hf(II) {
      let LI = ZS(II);
      return LI = `${LI} ${vf(II)}`.trim(), Tf(LI) ? LI : ""
    }

    function vf(II) {
      let LI = "";
      return II && II.childNodes && II.childNodes.length && iK(II.childNodes, (function(II) {
        var eI;
        if (II && "span" === (null === (eI = II.tagName) || void 0 === eI ? void 0 : eI.toLowerCase())) try {
          const eI = ZS(II);
          LI = `${LI} ${eI}`.trim(), II.childNodes && II.childNodes.length && (LI = `${LI} ${vf(II)}`.trim())
        } catch (II) {
          ZK.error("[AutoCapture]", II)
        }
      })), LI
    }

    function Jf(II) {
      return II.replace(/"|\\"/g, '\\"')
    }

    function Bf(II) {
      const LI = II.attr__class;
      if (LI) return pe(LI) ? LI : DS(LI)
    }
    const hf = jK("[Dead Clicks]"),
      pf = () => !0,
      zf = II => {
        var LI;
        const eI = !!(null === (LI = II.instance.persistence) || void 0 === LI ? void 0 : LI.get_property(VI)),
          AI = II.instance.config.capture_dead_clicks;
        return ne(AI) ? AI : !!de(AI) || eI
      };
    var df = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(II, LI, eI) {
        this.instance = II, this.isEnabled = LI, this.onCapture = eI, this.startIfEnabledOrStop()
      }
      onRemoteConfig(II) {
        if (!II.ok) return;
        const LI = II.config;
        "captureDeadClicks" in LI && (this.instance.persistence && this.instance.persistence.register({
          [VI]: LI.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(II) {
        var LI, eI, AI;
        (null === (LI = Se.__PosthogExtensions__) || void 0 === LI ? void 0 : LI.initDeadClicksAutocapture) ? II(): null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (AI = eI.loadExternalDependency) || void 0 === AI || AI.call(eI, this.instance, "dead-clicks-autocapture", (LI => {
          LI ? hf.error("failed to load script", LI) : II()
        }))
      }
      _start() {
        var II;
        if (oL) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (II = Se.__PosthogExtensions__) || void 0 === II ? void 0 : II.initDeadClicksAutocapture)) {
            const II = de(this.instance.config.capture_dead_clicks) ? hX({}, this.instance.config.capture_dead_clicks) : {};
            II.__onCapture = this.onCapture, this.onCapture && (II.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Se.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, II), this._lazyLoadedDeadClicksAutocapture.start(oL), hf.info("starting...")
          }
        } else hf.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, hf.info("stopping..."))
      }
    };
    const Cf = jK("[SegmentIntegration]");

    function wf(II, LI) {
      let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const AI = II.config.segment;
      if (!AI) return LI();
      const {
        analytics: XI,
        filterProperties: aI
      } = (II => ze(II.register))(KI = AI) ? {
        analytics: KI
      } : KI;
      var KI;
      ! function(II, LI, eI, AI) {
        const XI = LI => {
            const XI = () => LI.anonymousId() || eS();
            II.config.get_device_id = XI, AI && LI.id() && (II.register({
              distinct_id: LI.id(),
              $device_id: XI()
            }), II.persistence.set_property(hL, xL)), eI(AI ? void 0 : LI.anonymousId() || void 0)
          },
          aI = LI.user();
        "then" in aI && ze(aI.then) ? aI.then(XI) : XI(aI)
      }(II, XI, (eI => {
        XI.register(function(II, LI) {
          let {
            filterProperties: eI
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Cf.warn("This browser does not have Promise support, and can not use the segment integration");
          const AI = (AI, XI) => {
            if (!XI) return AI;
            const aI = !!LI && AI.event.anonymousId === LI && !AI.event.userId;
            aI || AI.event.userId || AI.event.anonymousId === II.get_distinct_id() || (Cf.info("No userId set, resetting PostHog"), II.reset()), aI || (LI = void 0), AI.event.userId && AI.event.userId !== II.get_distinct_id() && (Cf.info("UserId set, identifying with PostHog"), II.identify(AI.event.userId));
            let KI = II.calculateEventProperties(XI, AI.event.properties);
            if (!We(eI)) {
              const II = AI.event.properties || {},
                LI = {};
              for (const eI of Object.keys(KI)) Be.call(II, eI) || (LI[eI] = KI[eI]);
              const XI = ((II, LI) => {
                const eI = pe(II) ? II : [II];
                let AI = hX({}, LI);
                for (const XI of eI) try {
                  if (AI = XI(AI), We(AI)) return null
                } catch (II) {
                  return Cf.error("Error in Segment filterProperties:", II), null
                }
                return AI
              })(eI, LI);
              if (We(XI)) return AI;
              KI = XI
            }
            return AI.event.properties = Object.assign({}, KI, AI.event.properties), AI
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: II => AI(II, II.event.event),
            page: II => AI(II, RL),
            identify: II => AI(II, tL),
            screen: II => AI(II, "$screen")
          }
        }(II, eI, {
          filterProperties: aI
        })).then((() => {
          LI()
        }), (II => {
          Cf.error("Failed to register the Segment integration", II), LI()
        }))
      }), eI)
    }
    const mf = "posthog-js";

    function Uf(II) {
      let {
        organization: LI,
        projectId: eI,
        prefix: AI,
        severityAllowList: XI = ["error"],
        sendExceptionsToPostHog: aI = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return KI => {
        var SI, fI, GI, uI, yI;
        if ("*" !== XI && !XI.includes(KI.level) || !II.__loaded) return KI;
        KI.tags || (KI.tags = {});
        const TI = II.requestRouter.endpointFor("ui", `/project/${II.config.token}/person/${II.get_distinct_id()}`);
        KI.tags["PostHog Person URL"] = TI, II.sessionRecordingStarted() && (KI.tags["PostHog Recording URL"] = II.get_session_replay_url({
          withTimestamp: !0
        }));
        const HI = (null === (SI = KI.exception) || void 0 === SI ? void 0 : SI.values) || [],
          vI = HI.map((II => hX(hX({}, II), {}, {
            stacktrace: II.stacktrace ? hX(hX({}, II.stacktrace), {}, {
              type: "raw",
              frames: (II.stacktrace.frames || []).map((II => hX(hX({}, II), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          cI = {
            $exception_message: (null === (fI = HI[0]) || void 0 === fI ? void 0 : fI.value) || KI.message,
            $exception_type: null === (GI = HI[0]) || void 0 === GI ? void 0 : GI.type,
            $exception_level: KI.level,
            $exception_list: vI,
            $sentry_event_id: KI.event_id,
            $sentry_exception: KI.exception,
            $sentry_exception_message: (null === (uI = HI[0]) || void 0 === uI ? void 0 : uI.value) || KI.message,
            $sentry_exception_type: null === (yI = HI[0]) || void 0 === yI ? void 0 : yI.type,
            $sentry_tags: KI.tags
          };
        var JI;
        return LI && eI && (cI.$sentry_url = (AI || "https://sentry.io/organizations/") + LI + "/issues/?project=" + eI + "&query=" + KI.event_id), aI && (null === (JI = II.exceptions) || void 0 === JI || JI.sendExceptionEvent(cI)), KI
      }
    }
    var sf = class {
        constructor(II, LI, eI, AI, XI, aI) {
          this.name = mf, this.setupOnce = function(KI) {
            KI(Uf(II, {
              organization: LI,
              projectId: eI,
              prefix: AI,
              severityAllowList: XI,
              sendExceptionsToPostHog: null == aI || aI
            }))
          }
        }
      },
      Wf = class {
        constructor(II) {
          this._onSessionIdChange = (II, LI, eI) => {
            eI && (eI.noSessionId || eI.activityTimeout || eI.sessionPastMaximumLength || eI.crossTabAdoption) && (ZK.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: II,
              changeReason: eI
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = II, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var II;
          this._unsubscribeSessionId = null === (II = this._instance.sessionManager) || void 0 === II ? void 0 : II.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var II;
          null === (II = this._unsubscribeSessionId) || void 0 === II || II.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(II, LI) {
          var eI;
          const AI = this._previousPageViewProperties(II, LI);
          return this._currentPageview = {
            pathname: null !== (eI = null == PL ? void 0 : PL.location.pathname) && void 0 !== eI ? eI : "",
            pageViewId: LI,
            timestamp: II
          }, this._instance.scrollManager.resetContext(), AI
        }
        doPageLeave(II) {
          var LI;
          return this._previousPageViewProperties(II, null === (LI = this._currentPageview) || void 0 === LI ? void 0 : LI.pageViewId)
        }
        doEvent() {
          var II;
          return {
            $pageview_id: null === (II = this._currentPageview) || void 0 === II ? void 0 : II.pageViewId
          }
        }
        _previousPageViewProperties(II, LI) {
          const eI = this._currentPageview;
          if (!eI) return {
            $pageview_id: LI
          };
          let AI = {
            $pageview_id: LI,
            $prev_pageview_id: eI.pageViewId
          };
          const XI = this._instance.scrollManager.getContext();
          if (XI && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: II,
              lastScrollY: LI,
              maxScrollY: eI,
              maxContentHeight: aI,
              lastContentY: KI,
              maxContentY: SI
            } = XI;
            if (!(we(II) || we(LI) || we(eI) || we(aI) || we(KI) || we(SI))) {
              II = Math.ceil(II), LI = Math.ceil(LI), eI = Math.ceil(eI), aI = Math.ceil(aI), KI = Math.ceil(KI), SI = Math.ceil(SI);
              const XI = II > 1 ? te(LI / II, 0, 1, ZK) : 1,
                fI = II > 1 ? te(eI / II, 0, 1, ZK) : 1,
                GI = aI > 1 ? te(KI / aI, 0, 1, ZK) : 1,
                uI = aI > 1 ? te(SI / aI, 0, 1, ZK) : 1;
              AI = VK(AI, {
                $prev_pageview_last_scroll: LI,
                $prev_pageview_last_scroll_percentage: XI,
                $prev_pageview_max_scroll: eI,
                $prev_pageview_max_scroll_percentage: fI,
                $prev_pageview_last_content: KI,
                $prev_pageview_last_content_percentage: GI,
                $prev_pageview_max_content: SI,
                $prev_pageview_max_content_percentage: uI
              })
            }
          }
          return eI.pathname && (AI.$prev_pageview_pathname = eI.pathname), eI.timestamp && (AI.$prev_pageview_duration = (II.getTime() - eI.timestamp.getTime()) / 1e3), AI
        }
      };
    const Ff = ["flags", "surveys"],
      lf = {
        [CI]: {
          exposure: "hidden"
        },
        [sI]: {
          exposure: "hidden"
        },
        [WI]: {
          exposure: "hidden"
        },
        [OI]: {
          exposure: "hidden"
        },
        [lI]: {
          exposure: "hidden"
        },
        [DI]: {
          exposure: "hidden"
        },
        [MI]: {
          exposure: "event"
        },
        [NI]: {
          exposure: "hidden"
        },
        [xI]: {
          exposure: "hidden"
        },
        [ZI]: {
          exposure: "event"
        },
        [jI]: {
          exposure: "hidden"
        },
        [QI]: {
          exposure: "event"
        },
        [iI]: {
          exposure: "event"
        },
        [VI]: {
          exposure: "event"
        },
        [EI]: {
          exposure: "hidden"
        },
        [YI]: {
          exposure: "event"
        },
        [rI]: {
          exposure: "hidden"
        },
        [RI]: {
          exposure: "hidden"
        },
        [kI]: {
          exposure: "hidden"
        },
        [oI]: {
          exposure: "event"
        },
        [qI]: {
          exposure: "event",
          shouldSkipFromEventProperties: II => se(II)
        },
        [IL]: {
          exposure: "event"
        },
        [LL]: {
          exposure: "event"
        },
        [eL]: {
          exposure: "event"
        },
        [AL]: {
          exposure: "event"
        },
        [XL]: {
          exposure: "hidden"
        },
        [HI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [SI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [KI]: {
          exposure: "hidden"
        },
        [fI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [hI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [yI]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [TI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pI]: {
          exposure: "hidden"
        },
        [zI]: {
          exposure: "hidden"
        },
        [cI]: {
          exposure: "hidden"
        },
        [vI]: {
          exposure: "hidden"
        },
        [KL]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [SL]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [fL]: {
          exposure: "event"
        },
        [GL]: {
          exposure: "hidden"
        },
        [uL]: {
          exposure: "hidden"
        },
        [yL]: {
          exposure: "hidden"
        },
        [TL]: {
          exposure: "hidden"
        },
        [HL]: {
          exposure: "hidden"
        },
        [vL]: {
          exposure: "event"
        },
        [cL]: {
          exposure: "event"
        },
        [JL]: {
          exposure: "event"
        },
        [BL]: {
          exposure: "event"
        },
        [JI]: {
          exposure: "hidden"
        },
        [BI]: {
          exposure: "hidden"
        },
        [aL]: {
          exposure: "event"
        },
        [GI]: {
          exposure: "hidden"
        },
        [uI]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [hL]: {
          exposure: "hidden"
        },
        [pL]: {
          exposure: "hidden"
        },
        [zL]: {
          exposure: "hidden"
        },
        [dL]: {
          exposure: "hidden"
        },
        [CL]: {
          exposure: "hidden"
        },
        [wL]: {
          exposure: "hidden"
        },
        [mL]: {
          exposure: "hidden"
        },
        [tI]: {
          exposure: "event"
        },
        [gI]: {
          exposure: "event"
        },
        [PI]: {
          exposure: "event"
        },
        [bI]: {
          exposure: "event"
        },
        [WL]: {
          exposure: "event"
        },
        [FL]: {
          exposure: "event"
        },
        [lL]: {
          exposure: "hidden"
        },
        [nL]: {
          exposure: "hidden"
        },
        [DL]: {
          exposure: "hidden"
        },
        [OL]: {
          exposure: "hidden"
        },
        [ML]: {
          exposure: "hidden"
        },
        [NL]: {
          exposure: "hidden"
        },
        [ZL]: {
          exposure: "hidden"
        },
        [jL]: {
          exposure: "hidden"
        },
        [QL]: {
          exposure: "hidden"
        },
        [iL]: {
          exposure: "event"
        }
      },
      nf = [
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
      Df = II => {
        const LI = lf[II];
        if (LI) return LI;
        for (const [eI, AI] of nf)
          if (0 === II.indexOf(eI)) return AI
      };

    function Of() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (AI) {
        return
      }
    }
    const Mf = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (AI) {
          return !1
        }
      },
      Nf = (II, LI) => II >= LI && Mf(),
      Zf = (II, LI, eI, AI) => {
        if (0 === II) {
          if (Mf()) {
            const II = LI + 1;
            return II === eI && AI(), II
          }
          return LI
        }
        return 0
      },
      jf = (II, LI) => {
        try {
          let eI;
          return JSON.stringify(II, ((II, LI) => {
            var AI;
            return Ze(LI) ? (null !== (AI = eI) && void 0 !== AI || (eI = new WeakMap), eI.has(LI) || eI.set(LI, rK(LI)), eI.get(LI)) : "bigint" == typeof LI ? LI.toString() : LI
          }), LI)
        } catch (LI) {
          return ce(II)
        }
      },
      Qf = II => {
        const LI = null == oL ? void 0 : oL.createElement("a");
        return we(LI) ? null : (LI.href = II, LI)
      },
      Vf = function(II, LI) {
        const eI = ((II.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let AI;
        for (let XI = 0; eI.length > XI; XI++) {
          const II = eI[XI].split("=");
          if (II[0] === LI) {
            AI = II;
            break
          }
        }
        if (!pe(AI) || 2 > AI.length) return "";
        {
          let II = AI[1];
          try {
            II = decodeURIComponent(II)
          } catch (LI) {
            ZK.error("Skipping decoding for malformed query param: " + II)
          }
          return II.replace(/\+/g, " ")
        }
      },
      Ef = function(II, LI, eI) {
        if (!II || !LI || !LI.length) return II;
        const AI = II.split("#"),
          XI = AI[1],
          aI = (AI[0] || "").split("?"),
          KI = aI[1],
          SI = aI[0],
          fI = (KI || "").split("&"),
          GI = [];
        for (let yI = 0; fI.length > yI; yI++) {
          const II = fI[yI].split("=");
          pe(II) && (LI.includes(II[0]) ? GI.push(II[0] + "=" + eI) : GI.push(fI[yI]))
        }
        let uI = SI;
        return null != KI && (uI += "?" + GI.join("&")), null != XI && (uI += "#" + XI), uI
      },
      xf = function(II, LI) {
        const eI = II.match(new RegExp(LI + "=([^&]*)"));
        return eI ? eI[1] : null
      },
      Yf = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      rf = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Yf],
      Rf = "<masked>",
      qf = ["li_fat_id"];

    function tf(II, LI, eI) {
      if (!oL) return {};
      const AI = LI ? [...Yf, ...eI || []] : [],
        XI = gf(Ef(oL.URL, AI, Rf), II),
        aI = function() {
          const II = {};
          return iK(qf, (function(LI) {
            const eI = PK(LI);
            II[LI] = eI || null
          })), II
        }();
      return VK(aI, XI)
    }

    function gf(II, LI) {
      const eI = rf.concat(LI || []),
        AI = {};
      return iK(eI, (function(LI) {
        const eI = Vf(II, LI);
        AI[LI] = eI || null
      })), AI
    }

    function Pf(II) {
      const LI = function(II) {
          return II ? 0 === II.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === II.search("https?://(.*)bing.com") ? "bing" : 0 === II.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === II.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(II),
        eI = "yahoo" != LI ? "q" : "p",
        AI = {};
      if (!se(LI)) {
        AI.$search_engine = LI;
        const II = oL ? Vf(oL.referrer, eI) : "";
        II.length && (AI.ph_keyword = II)
      }
      return AI
    }

    function bf() {
      return navigator.language || navigator.userLanguage
    }

    function kf() {
      const II = bf();
      return "string" == typeof II ? II.split("-")[0] : void 0
    }
    const of = "$direct";

    function IG() {
      return (null == oL ? void 0 : oL.referrer) || of
    }

    function LG(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const AI = II ? [...Yf, ...LI || []] : [],
        XI = eI ? uX(null == Ie ? void 0 : Ie.href) : null == Ie ? void 0 : Ie.href,
        aI = null == XI ? void 0 : XI.substring(0, 1e3);
      return {
        r: IG().substring(0, 1e3),
        u: aI ? Ef(aI, AI, Rf) : void 0
      }
    }

    function eG(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var eI;
      const {
        r: AI,
        u: XI
      } = II, aI = LI ? uX(XI) : XI, KI = {
        $referrer: AI,
        $referring_domain: null == AI ? void 0 : AI == of ? of : null === (eI = Qf(AI)) || void 0 === eI ? void 0 : eI.host
      };
      if (aI) {
        KI.$current_url = aI;
        const II = Qf(aI);
        KI.$host = null == II ? void 0 : II.host, KI.$pathname = null == II ? void 0 : II.pathname;
        const LI = gf(aI);
        VK(KI, LI)
      }
      if (AI) {
        const II = Pf(AI);
        VK(KI, II)
      }
      return KI
    }

    function AG() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (AI) {
        return
      }
    }
    const XG = {
        flags: uI,
        surveys: SL
      },
      aG = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      KG = II => `${II}_cookie_identity_change_pending`,
      SG = II => {
        let LI = "",
          eI = 0;
        for (const AI of II) {
          const II = encodeURIComponent(JSON.stringify(AI).slice(1, -1)).length;
          if (eI + II > 1e3) break;
          LI += AI, eI += II
        }
        return LI
      },
      fG = "main",
      GG = [HI, SI, fI, hI, yI, uI, TI, cI],
      uG = II => -1 !== GG.indexOf(II),
      yG = [lI, DI],
      TG = II => -1 !== yG.indexOf(II),
      HG = (II, LI) => {
        try {
          return JSON.stringify(II) === JSON.stringify(LI)
        } catch (aI) {
          return II === LI
        }
      },
      vG = II => {
        if (!II) return {};
        const LI = JSON.parse(II);
        return de(LI) ? LI : {}
      },
      cG = (II, LI) => {
        iK(II, ((eI, AI) => {
          const XI = Df(AI);
          XI && "event" !== XI.exposure || {}.hasOwnProperty.call(LI, AI) || delete II[AI]
        }))
      };
    var JG = class {
      constructor(II, LI) {
        let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !II.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = II, this._ownsSplitStorage = eI, this.props = {}, this._campaign_params_url = void 0, this._name = (II => {
            let LI = "";
            return II.token && (LI = II.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), II.persistence_name ? "ph_" + II.persistence_name : "ph_" + LI + "_posthog"
          })(II), this._disabled = II.disable_persistence || !!LI, this.meI = this._buildStorage(II), this._splitStorage = this._resolveSplitStorage(II), this.load(AI), this._markLoadedCrossTabFeatureFlagChangesPending(), II.debug && ZK.info("Persistence loaded", II.persistence, hX({}, this.props)), this.update_config(II, II, LI), this.save(), PL) {
          const II = () => this.flush();
          tK(PL, "beforeunload", II, {
            capture: !1
          }), tK(PL, "pagehide", II, {
            capture: !1
          }), this._onStorage = II => {
            if (this._splitStorageEligible && (!II.storageArea || II.storageArea === (null == PL ? void 0 : PL.localStorage)) && II.key)
              if (II.key !== this._name) {
                if (this._splitStorage) {
                  const LI = Ff.find((LI => II.key === this._groupEntryName(LI)));
                  LI && this._syncCrossTabFeatureFlagProperties(II.key, LI)
                }
              } else this._syncCrossTabFeatureFlagProperties(II.key, fG)
          }, tK(PL, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(II) {
        Object.entries(II).forEach((II => {
          let [LI, eI] = II;
          const AI = this._pendingCrossTabFeatureFlagChanges.get(LI);
          if (!uG(LI) || !0 === AI) return;
          if (!0 === eI) return void this._setCrossTabFeatureFlagChangesPending(LI, !0);
          const XI = new Set(AI || []);
          eI.forEach((II => XI.add(II))), XI.size && this._setCrossTabFeatureFlagChangesPending(LI, XI)
        }))
      }
      onCrossTabFeatureFlagChange(II) {
        return this._crossTabFeatureFlagHandlers.add(II), () => this._crossTabFeatureFlagHandlers.delete(II)
      }
      destroy() {
        this._onStorage && PL && (PL.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(II, LI) {
        let eI, AI, XI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (AI = GS._get(II), se(AI)) {
            const II = this._slotWriteState(LI);
            return II.storageValue = null, LI !== fG && (II.persisted = !1), !1
          }
          eI = vG(AI)
        } catch (II) {
          return !1
        }
        const aI = LI === fG ? eI : GS._parse(this._name);
        if (aI && this._hasCrossTabFeatureFlagIdentityMismatch(aI)) return !1;
        const KI = this._mergeCrossTabFeatureFlagProperties(eI, LI, XI);
        return LI === fG && this._splitStorage && !HG(this._partitionProps().main, eI) || this._rememberCrossTabStorageFingerprint(eI, LI, !0, AI), KI
      }
      _hasCrossTabFeatureFlagIdentityMismatch(II) {
        const LI = this.props[wI],
          eI = II[wI];
        return !we(LI) && !we(eI) && LI !== eI
      }
      _rememberCrossTabStorageFingerprint(II, LI, eI, AI) {
        const XI = this._slotWriteState(LI);
        XI.storageValue = AI, LI !== fG && (XI.persisted = eI);
        try {
          XI.fingerprint = this._entryFingerprint(II, LI)
        } catch (II) {
          XI.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(II, LI, eI) {
        let AI = !1;
        return GG.forEach((eI => {
          var XI;
          const aI = null === (XI = Df(eI)) || void 0 === XI ? void 0 : XI.storageGroup;
          if (LI === fG && this._splitStorage && aI || LI !== fG && aI !== LI) return;
          const KI = eI in II,
            SI = this._mergePendingCrossTabFeatureFlagChanges(eI, KI ? II[eI] : void 0),
            fI = this._pendingCrossTabFeatureFlagChanges.has(eI) ? eI in this.props : KI;
          fI === eI in this.props && HG(SI, this.props[eI]) || (fI ? this._setProp(eI, SI, !1) : this._deleteProp(eI, !1), AI = !0)
        })), AI && eI && this._crossTabFeatureFlagHandlers.forEach((II => II())), AI
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const II = GS._get(this._name),
            LI = this._slotWriteState(fG);
          let eI, AI = !1,
            XI = !1;
          if (II !== LI.storageValue)
            if (se(II)) LI.storageValue = null;
            else {
              if (eI = vG(II), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(eI), this._crossTabFeatureFlagIdentityMismatch) return !1;
              XI = this._mergeCrossTabFeatureFlagProperties(eI, fG, !1), !this._splitStorage || HG(this._partitionProps().main, eI) ? this._rememberCrossTabStorageFingerprint(eI, fG, !0, II) : LI.storageValue = II, AI = !0
            } return this._splitStorage && Ff.forEach((II => {
            const LI = GS._get(this._groupEntryName(II)),
              aI = this._slotWriteState(II),
              KI = eI || {},
              SI = AI && GG.some((LI => {
                var eI;
                return (null === (eI = Df(LI)) || void 0 === eI ? void 0 : eI.storageGroup) === II && LI in KI
              }));
            if (LI === aI.storageValue && !SI) return;
            if (se(LI)) return aI.storageValue = null, aI.persisted = !1, void(SI && (XI = this._mergeCrossTabFeatureFlagProperties(KI, II, !1) || XI));
            const fI = vG(LI);
            XI = this._mergeCrossTabFeatureFlagProperties(fI, II, !1) || XI, this._rememberCrossTabStorageFingerprint(fI, II, !0, LI)
          })), XI
        } catch (AI) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(II, LI) {
        this._pendingCrossTabFeatureFlagChanges.set(II, LI);
        const eI = Df(II);
        (null == eI ? void 0 : eI.volatile) || (this._slotWriteState((this._splitStorage ? null == eI ? void 0 : eI.storageGroup : void 0) || fG).fingerprint = void 0, this._markGroupDirty(II))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        GG.forEach((II => this._pendingCrossTabFeatureFlagChanges.set(II, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const II = GS._get(this._name),
            LI = vG(II);
          this._slotWriteState(fG).storageValue = II, GG.forEach((II => {
            var eI;
            const AI = this._splitStorage ? null === (eI = Df(II)) || void 0 === eI ? void 0 : eI.storageGroup : void 0,
              XI = AI ? GS._get(this._groupEntryName(AI)) : null;
            if (AI) {
              const II = this._slotWriteState(AI);
              II.storageValue = XI, II.persisted = !se(XI)
            }
            const aI = AI && !se(XI) ? vG(XI) : LI;
            II in this.props ? this._markPendingCrossTabFeatureFlagChanges(II, aI[II], this.props[II]) : II in aI && this._setCrossTabFeatureFlagChangesPending(II, !0)
          }))
        } catch (AI) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(II, LI) {
        const eI = this._pendingCrossTabFeatureFlagChanges.get(II);
        if (!eI) return LI;
        if (!0 === eI) return this.props[II];
        if ("$active_feature_flags" === II) {
          const AI = new Set(pe(LI) ? LI : []),
            XI = new Set(pe(this.props[II]) ? this.props[II] : []);
          return eI.forEach((II => XI.has(II) ? AI.add(II) : AI.delete(II))), Array.from(AI)
        }
        const AI = de(LI) ? hX({}, LI) : {},
          XI = de(this.props[II]) ? this.props[II] : {};
        return eI.forEach((II => {
          II in XI ? AI[II] = XI[II] : delete AI[II]
        })), AI
      }
      _markPendingCrossTabFeatureFlagChanges(II, LI, eI) {
        if (!uG(II)) return;
        const AI = this._pendingCrossTabFeatureFlagChanges.get(II);
        if (!0 === AI) return;
        let XI = LI;
        if (this._splitStorageEligible) try {
          var aI;
          const LI = this._splitStorage ? null === (aI = Df(II)) || void 0 === aI ? void 0 : aI.storageGroup : void 0,
            eI = LI ? this._groupEntryName(LI) : this._name;
          XI = vG(GS._get(eI))[II]
        } catch (II) {}
        const KI = new Set(AI || []);
        if ("$active_feature_flags" === II) {
          if (!we(LI) && !pe(LI) || !we(XI) && !pe(XI) || !pe(eI)) return void this._setCrossTabFeatureFlagChangesPending(II, !0);
          const AI = new Set(LI || []),
            aI = new Set(XI || []),
            SI = new Set(eI);
          new Set([...AI, ...SI]).forEach((II => {
            AI.has(II) !== SI.has(II) && KI.add(II)
          })), KI.forEach((II => {
            aI.has(II) === SI.has(II) && KI.delete(II)
          }))
        } else {
          if (!de(eI)) return void(HG(XI, eI) ? this._pendingCrossTabFeatureFlagChanges.delete(II) : this._setCrossTabFeatureFlagChangesPending(II, !0));
          {
            if (!we(LI) && !de(LI) || we(LI) && Ce(eI) && we(XI)) return void this._setCrossTabFeatureFlagChangesPending(II, !0);
            const AI = de(LI) ? LI : {},
              aI = de(XI) ? XI : {};
            new Set([...Object.keys(AI), ...Object.keys(eI)]).forEach((II => {
              II in AI == II in eI && HG(AI[II], eI[II]) || KI.add(II)
            })), KI.forEach((II => {
              II in aI == II in eI && HG(aI[II], eI[II]) && KI.delete(II)
            }))
          }
        }
        KI.size ? this._setCrossTabFeatureFlagChangesPending(II, KI) : this._pendingCrossTabFeatureFlagChanges.delete(II)
      }
      _saveDebounceMs() {
        var II;
        const LI = null === (II = this._config) || void 0 === II ? void 0 : II.persistence_save_debounce_ms;
        return Fe(LI) && LI > 0 ? LI : 0
      }
      _rememberCurrentCookieProperties(II) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (II) try {
            const LI = cS(II, this._config.cookie_persisted_properties || []),
              eI = BS(LI, this._config.cookie_persisted_properties || []),
              AI = JSON.stringify(LI) + "|" + JSON.stringify(eI),
              XI = SS._get(this._name) || void 0;
            XI && pS(this._name, XI) === AI && (this._lastSeenCookiePropertiesFingerprint = AI, this._lastSeenMainCookieValue = XI)
          } catch (II) {} else try {
            const II = SS._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = II ? pS(this._name, II) : void 0, this._lastSeenMainCookieValue = II
          } catch (II) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(II) {
        let LI, eI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !eI || this._cookieSyncSuppressed || !II.cookieWinsOnConflict || "localstorage+cookie" !== II.persistence.toLowerCase()) return !1;
        try {
          LI = SS._get(this._name) || void 0
        } catch (II) {}
        if (!LI || LI === this._lastSeenMainCookieValue) return !1;
        const AI = pS(this._name, LI);
        let XI;
        try {
          XI = vS(JSON.parse(LI))
        } catch (II) {
          return !1
        }
        if ((SS._get(this._name) || void 0) !== LI) return !1;
        this._lastSeenCookiePropertiesFingerprint = AI, this._lastSeenMainCookieValue = LI;
        const aI = hS(this._name, LI),
          KI = [...yS, ...aI.properties],
          TI = {};
        if (Object.keys(XI).forEach((II => {
            const LI = XI[II];
            (we(LI) || se(LI) || "" === LI || "$user_state" === II && "anonymous" !== LI && "identified" !== LI) && (TI[II] = !0, delete XI[II])
          })), Ce(XI)) return !1;
        const BI = "distinct_id" in XI || "anonymous" === XI.$user_state || "identified" === XI.$user_state,
          pI = this.props,
          zI = pI[wI],
          dI = pI[hL],
          CI = VK({}, pI);
        [...yS, ...II.cookie_persisted_properties || []].forEach((II => {
          if (-1 !== KI.indexOf(II) && !(II in XI) && !TI[II] && (BI || "distinct_id" !== II && "$user_state" !== II)) {
            const LI = CI[II];
            (aI.isValid || -1 === yS.indexOf(II) || !1 !== LI && 0 !== LI) && delete CI[II]
          }
        })), this.props = VK(CI, XI), GG.forEach((II => {
          const LI = II in this.props;
          II in pI === LI && HG(pI[II], this.props[II]) || (LI ? this._markPendingCrossTabFeatureFlagChanges(II, pI[II], this.props[II]) : this._setCrossTabFeatureFlagChangesPending(II, !0))
        })), !BI || "$user_state" in XI || "$user_state" in this.props || this._setProp(hL, EL);
        const mI = this.props[wI],
          UI = this.props[hL];
        return !BI || mI === zI && UI === dI || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, wS._set(KG(this._name), !0), this._deleteProp(cI), this._deleteProp(SI), this._deleteProp(HI), this._deleteProp(fI), this._deleteProp(hI), this._deleteProp(yI), this._deleteProp(uI), this._deleteProp(GI), this._deleteProp(JI), "anonymous" !== UI || "identified" !== dI && "anonymous" !== XI.$user_state && (we(zI) || mI === zI) || (cG(this.props, XI), this._deleteProp(vI)), "identified" === UI ? this.props.$user_id = mI : delete this.props.$user_id, this._deleteProp(sI)), !0
      }
      consumeCookieIdentityChange() {
        const II = KG(this._name),
          LI = this._cookieIdentityChangePending || !!wS._get(II);
        return this._cookieIdentityChangePending = !1, LI && wS._remove(II), LI
      }
      _beginCookieSyncSuppression() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !II || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (we(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[fG], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          II ? this._publishSuppressedCookieSnapshot() : we(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(II) {
        -1 === aG.indexOf(II.persistence.toLowerCase()) && (ZK.critical("Unknown persistence type " + II.persistence + "; falling back to localStorage+cookie"), II.persistence = "localStorage+cookie");
        const LI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const AI = [...yS, ...II];
          return hX(hX({}, GS), {}, {
            _parse(II) {
              try {
                let aI, KI = {};
                try {
                  aI = SS._get(II) || void 0, KI = aI ? vS(JSON.parse(aI)) : {}
                } catch (II) {}
                const SI = JSON.parse(GS._get(II) || "{}");
                let fI;
                if (LI) {
                  const LI = hS(II, aI),
                    eI = [...yS, ...LI.properties],
                    GI = {};
                  Object.keys(KI).forEach((II => {
                    const LI = KI[II];
                    se(LI) || "" === LI || "$user_state" === II && "anonymous" !== LI && "identified" !== LI || (GI[II] = LI)
                  }));
                  const uI = "distinct_id" in GI || "anonymous" === GI.$user_state || "identified" === GI.$user_state;
                  if (Object.keys(GI).length > 0) {
                    var XI;
                    const II = SI[wI],
                      aI = null !== (XI = SI.$user_state) && void 0 !== XI ? XI : EL;
                    AI.forEach((II => {
                      if (-1 !== eI.indexOf(II) && !(II in KI) && (uI || "distinct_id" !== II && "$user_state" !== II)) {
                        const eI = SI[II];
                        (LI.isValid || -1 === yS.indexOf(II) || !1 !== eI && 0 !== eI) && delete SI[II]
                      }
                    })), !uI || "$user_state" in KI || "$user_state" in SI || (SI[hL] = EL), !uI || ("distinct_id" in GI ? GI[wI] : SI[wI]) === II && ("$user_state" in GI ? GI[hL] : SI[hL]) === aI || (uS.forEach((II => delete SI[II])), "identified" === GI.$user_state && "distinct_id" in GI ? SI.$user_id = GI[wI] : delete SI.$user_id, "identified" !== GI.$user_state && (delete SI[aL], delete SI[vI]), delete SI.__alias)
                  }
                  fI = VK(SI, GI)
                } else fI = VK(KI, SI);
                return eI() || GS._set(II, fI), fI
              } catch (II) {}
              return null
            },
            _set(eI, AI, XI, aI, KI, SI) {
              const fI = GS._set(eI, AI, void 0, void 0, SI);
              try {
                const GI = cS(AI, II);
                if (Object.keys(GI).length) {
                  if (LI) {
                    const LI = TS(eI),
                      uI = BS(GI, II);
                    if (SS._set(LI, uI, XI, aI, KI, SI), SS._get(LI) !== JSON.stringify(uI)) {
                      SS._remove(LI, aI);
                      const II = cS(AI);
                      return SS._set(eI, II, XI, aI, KI, SI), fI
                    }
                  }
                  SS._set(eI, GI, XI, aI, KI, SI)
                }
              } catch (II) {
                GS._error(II)
              }
              return fI
            },
            _remove(II, LI) {
              try {
                null == PL || PL.localStorage.removeItem(II), SS._remove(II, LI), SS._remove(TS(II), LI)
              } catch (II) {
                GS._error(II)
              }
            }
          })
        }(II.cookie_persisted_properties || [], II.cookieWinsOnConflict, (() => !!this._disabled));
        let eI, AI = !1,
          XI = !1;
        const aI = II.persistence.toLowerCase();
        return "localstorage" === aI && GS._is_supported() ? (eI = GS, XI = !0) : "localstorage+cookie" === aI && LI._is_supported() ? (eI = LI, XI = !0, AI = !0) : "sessionstorage" === aI && wS._is_supported() ? eI = wS : "memory" === aI ? eI = dS : "cookie" === aI && SS._is_supported() ? (eI = SS, AI = !0) : LI._is_supported() ? (eI = LI, XI = !0, AI = !0) : SS._is_supported() ? (eI = SS, AI = !0) : eI = dS, this._splitStorageEligible = XI, this._storesIdentityInCookie = AI, eI
      }
      _groupEntryName(II) {
        return `${this._name}__${II}`
      }
      _resolveSplitStorage(II) {
        return this._splitStorageEligible && !!II.split_storage
      }
      properties() {
        const II = {};
        return iK(this.props, ((LI, eI) => {
          const AI = Df(eI);
          if (!AI || "event" === AI.exposure) {
            var XI;
            if (null == AI || null === (XI = AI.shouldSkipFromEventProperties) || void 0 === XI ? void 0 : XI.call(AI, LI)) return;
            II[eI] = LI
          }
        })), II
      }
      load() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !II) return;
        const LI = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          eI = LI ? GS._parse(this._name) : null;
        let AI = {};
        if (LI) try {
          AI = vS(SS._parse(this._name)), iK(AI, ((II, LI) => {
            (we(II) || se(II) || "" === II) && delete AI[LI]
          }))
        } catch (II) {}
        const XI = this.meI._parse(this._name);
        if (XI && (this.props = VK({}, XI)), this._splitStorage && this._loadGroupEntries(), LI && XI) {
          var aI, KI;
          const II = null == eI ? void 0 : eI[wI],
            LI = null !== (aI = null == eI ? void 0 : eI.$user_state) && void 0 !== aI ? aI : EL,
            SI = XI[wI],
            fI = null !== (KI = XI.$user_state) && void 0 !== KI ? KI : EL;
          if (SI !== II || fI !== LI) {
            this._cookieIdentityChangePending = !0, this._disabled || wS._set(KG(this._name), !0);
            const eI = VK({}, this.props);
            uS.forEach((II => delete eI[II])), "anonymous" !== fI || "identified" !== LI && "anonymous" !== AI.$user_state && (we(II) || SI === II) || (cG(eI, AI), delete eI[vI]), this.props = eI;
            const XI = new Set;
            uS.forEach((II => {
              var LI;
              const eI = null === (LI = Df(II)) || void 0 === LI ? void 0 : LI.storageGroup;
              eI && XI.add(eI)
            })), XI.forEach((II => {
              if (this._disabled) return;
              const LI = {};
              iK(this.props, ((eI, AI) => {
                var XI;
                (null === (XI = Df(AI)) || void 0 === XI ? void 0 : XI.storageGroup) === II && (LI[AI] = eI)
              })), Ce(LI) ? (GS._remove(this._groupEntryName(II)), this._slotState[II] = {}) : GS._set(this._groupEntryName(II), LI) && (this._slotState[II] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(LI, II)
              })
            }))
          }
        }
        wS._get(KG(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const II of Ff) {
          const LI = GS._parse(this._groupEntryName(II));
          if (LI && !Ce(LI)) {
            const eI = this._slotWriteState(II);
            eI.persisted = !0, this._mainCarriesGroupKey(II) || (eI.fingerprint = this._entryFingerprint(LI, II)), this._groupEntryIsStale(II, LI) || VK(this.props, LI)
          }
        }
      }
      _mainCarriesGroupKey(II) {
        return Object.keys(this.props).some((LI => {
          var eI;
          return (null === (eI = Df(LI)) || void 0 === eI ? void 0 : eI.storageGroup) === II
        }))
      }
      _groupEntryIsStale(II, LI) {
        const eI = XG[II];
        if (!eI) return !1;
        const AI = LI[eI],
          XI = this.props[eI];
        return Fe(AI) && Fe(XI) && XI > AI
      }
      refreshKey(II) {
        var LI;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(II)) return;
        const eI = this._splitStorage ? null === (LI = Df(II)) || void 0 === LI ? void 0 : LI.storageGroup : void 0,
          AI = eI ? GS._parse(this._groupEntryName(eI)) : this.meI._parse(this._name);
        if (AI && II in AI) this._setProp(II, AI[II], !1);
        else {
          if (eI) {
            const LI = this.meI._parse(this._name);
            if (LI && II in LI) return void this._setProp(II, LI[II], !1)
          }
          this._deleteProp(II, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const II = this._saveDebounceMs();
        II > 0 ? we(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), II)) : this._writeNow()
      }
      flush() {
        we(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !II) return;
        II || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || yG.forEach((II => this.refreshKey(II))));
        const LI = !II && !this._storageMigrationInProgress;
        LI || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const eI = !!LI && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && ZK.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(eI && this._crossTabFeatureFlagHandlers.forEach((II => II())));
        const AI = this._writeEntry(this.meI, this._name, this.props, fG);
        "written" === AI && this._rememberCurrentCookieProperties(this.props), "failed" !== AI && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), eI && this._crossTabFeatureFlagHandlers.forEach((II => II()))
      }
      _writeNowSplit() {
        const {
          main: II,
          groups: LI
        } = this._partitionProps(), eI = this._writeEntry(this.meI, this._name, II, fG);
        "written" === eI && this._rememberCurrentCookieProperties(II), "failed" !== eI && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), GG.forEach((II => {
          var LI;
          (null === (LI = Df(II)) || void 0 === LI ? void 0 : LI.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(II)
        })));
        for (const XI of Ff) {
          var AI;
          const II = LI[XI];
          if (Ce(II) && !(null === (AI = this._slotState[XI]) || void 0 === AI ? void 0 : AI.persisted)) {
            GG.forEach((II => {
              var LI;
              (null === (LI = Df(II)) || void 0 === LI ? void 0 : LI.storageGroup) === XI && this._pendingCrossTabFeatureFlagChanges.delete(II)
            }));
            continue
          }
          const eI = this._writeEntry(GS, this._groupEntryName(XI), II, XI);
          "failed" !== eI && GG.forEach((II => {
            const LI = Df(II);
            (null == LI ? void 0 : LI.storageGroup) !== XI || "written" !== eI && LI.volatile || this._pendingCrossTabFeatureFlagChanges.delete(II)
          }))
        }
      }
      _partitionProps() {
        const II = {},
          LI = {
            flags: {},
            surveys: {}
          };
        return iK(this.props, ((eI, AI) => {
          var XI;
          const aI = null === (XI = Df(AI)) || void 0 === XI ? void 0 : XI.storageGroup;
          aI ? LI[aI][AI] = eI : II[AI] = eI
        })), {
          main: II,
          groups: LI
        }
      }
      _entryFingerprint(II, LI) {
        if (LI === fG) return JSON.stringify(II) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const eI = {};
        return iK(II, ((II, LI) => {
          var AI;
          eI[LI] = (null === (AI = Df(LI)) || void 0 === AI ? void 0 : AI.volatile) ? "__volatile__" : II
        })), JSON.stringify(eI)
      }
      _writeEntry(II, LI, eI, AI) {
        const XI = this._slotWriteState(AI);
        if (AI !== fG && !XI.mD && !we(XI.fingerprint)) return "skipped";
        let aI;
        try {
          if (aI = this._entryFingerprint(eI, AI), aI === XI.fingerprint) return XI.mD = !1, "skipped"
        } catch (II) {
          aI = void 0
        }
        return II._set(LI, eI, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (XI.mD = !1, AI !== fG && (XI.persisted = !0), we(aI) || (XI.fingerprint = aI), this._splitStorageEligible && (XI.storageValue = GS._get(LI)), "written") : (this._config.debug && ZK.warn(`failed to persist storage entry "${LI}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: II = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), we(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.meI._remove(this._name, !1), this.meI._remove(this._name, !0), !II && this._ownsSplitStorage)
          for (const LI of Ff) GS._remove(this._groupEntryName(LI));
        II ? delete this._slotState[fG] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(II, LI, eI) {
        if (de(II)) {
          this.syncCookieProperties(), we(LI) && (LI = "None"), this._expire_days = we(eI) ? this._default_expiry : eI;
          let AI = !1;
          if (iK(II, ((II, eI) => {
              this.props.hasOwnProperty(eI) && this.props[eI] !== LI || (this._setProp(eI, II), AI = !0)
            })), AI) return this.save(), !0
        }
        return !1
      }
      register(II, LI) {
        if (de(II)) {
          this.syncCookieProperties(), this._expire_days = we(LI) ? this._default_expiry : LI;
          let eI = !1;
          if (iK(II, ((LI, AI) => {
              II.hasOwnProperty(AI) && (this.props[AI] !== LI || de(LI) || pe(LI)) && (this._setProp(AI, LI), eI = !0)
            })), eI) return this.save(), !0
        }
        return !1
      }
      unregister(II) {
        this.syncCookieProperties();
        const LI = "string" == typeof II ? [II] : II;
        let eI = !1;
        for (const AI of LI) AI in this.props && (this._deleteProp(AI), eI = !0);
        eI && this.save()
      }
      update_campaign_params() {
        const II = null == oL ? void 0 : oL.URL;
        if (II === this._campaign_params_url) return;
        const LI = tf(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          eI = !Ce(YK(LI));
        return eI && this.register(LI), this._campaign_params_url = II, eI ? LI : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const II = null == oL ? void 0 : oL.referrer;
          return II ? Pf(II) : {}
        }())
      }
      update_referrer_info() {
        var II;
        this.register_once({
          $referrer: IG(),
          $referring_domain: (null == oL ? void 0 : oL.referrer) && (null === (II = Qf(oL.referrer)) || void 0 === II ? void 0 : II.host) || of
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const II = LG(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [wL]: this._storesIdentityInCookie ? {
            r: SG(II.r),
            u: II.u ? SG(II.u) : void 0
          } : II
        }, void 0)
      }
      get_initial_props() {
        const II = {};
        iK([CL, dL], (LI => {
          const eI = this.props[LI];
          eI && iK(eI, (function(LI, eI) {
            II["$initial_" + ve(eI)] = LI
          }))
        }));
        const LI = this.props[wL];
        if (LI) {
          const eI = function(II) {
            const LI = eG(II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              eI = {};
            return iK(LI, (function(II, LI) {
              eI[`$initial_${ve(LI)}`] = II
            })), eI
          }(LI, this._config.disable_capture_url_hashes);
          VK(II, eI)
        }
        return II
      }
      safe_merge(II) {
        return iK(this.props, (function(LI, eI) {
          eI in II || (II[eI] = LI)
        })), II
      }
      update_config(II, LI, eI) {
        const AI = II.persistence !== LI.persistence,
          XI = !((II, LI) => {
            if (II.length !== LI.length) return !1;
            const eI = [...II].sort(),
              AI = [...LI].sort();
            return eI.every(((II, LI) => II === AI[LI]))
          })(II.cookie_persisted_properties || [], LI.cookie_persisted_properties || []),
          aI = AI || XI,
          KI = II.cookieWinsOnConflict !== LI.cookieWinsOnConflict,
          SI = II.disable_persistence || !!eI,
          fI = !!this._disabled && !SI;
        SI || this._syncCookieProperties(LI, fI), this._config = II, !SI && (AI || XI || KI) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(hX(hX({}, II), {}, {
          cookie_persisted_properties: LI.cookie_persisted_properties
        }), fI));
        const GI = aI || KI ? this._buildStorage(II) : this.meI;
        this._truncateExistingPersonInfoForCookie();
        const uI = this._resolveSplitStorage(II),
          yI = aI || uI !== this._splitStorage,
          TI = !SI && (yI || II.cross_subdomain_cookie !== this._cross_subdomain || II.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(fI);
        this._storageMigrationInProgress = yI;
        try {
          if (this._default_expiry = this._expire_days = II.cookie_expiration, this.set_disabled(SI), this.set_cross_subdomain(II.cross_subdomain_cookie), this.set_secure(II.secure_cookie), yI) {
            const II = this.props;
            this.clear(), this.meI = GI, this._splitStorage = uI, this.props = II, this.save()
          } else KI && (this.meI = GI, SI || (delete this._slotState[fG], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, TI && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const II = this.props[wL];
        if (!this._storesIdentityInCookie || !de(II) || "string" != typeof II.r) return;
        const LI = SG(II.r),
          eI = "string" == typeof II.u ? SG(II.u) : II.u;
        LI === II.r && eI === II.u || this._setProp(wL, hX(hX({}, II), {}, {
          r: LI,
          u: eI
        }))
      }
      set_disabled(II) {
        this._disabled = II, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(II) {
        II !== this._cross_subdomain && (this._cross_subdomain = II, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(II) {
        II !== this._secure && (this._secure = II, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(II, LI) {
        const eI = this.props.__timers || {};
        eI[II] = LI, this._setProp(OI, eI), this.save()
      }
      remove_event_timer(II) {
        const LI = this.props.__timers || {},
          eI = LI[II];
        return we(eI) || (delete LI[II], this._setProp(OI, LI), this.save()), eI
      }
      get_property(II) {
        return this.props[II]
      }
      set_property(II, LI) {
        this._setProp(II, LI), this.save()
      }
      _setProp(II, LI) {
        let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var AI;
        const XI = this.props[II];
        this.props[II] = LI, eI && ("distinct_id" !== II && "$user_state" !== II || XI === LI || (this._localIdentityChangePending = !0), TG(II) && !HG(XI, LI) && this._metaIdentifierChangePending.add(II), this._markPendingCrossTabFeatureFlagChanges(II, XI, LI), (null === (AI = Df(II)) || void 0 === AI ? void 0 : AI.volatile) || this._markGroupDirty(II))
      }
      _deleteProp(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[II], LI && (uG(II) && this._setCrossTabFeatureFlagChangesPending(II, !0), TG(II) && this._metaIdentifierChangePending.add(II), this._markGroupDirty(II))
      }
      _markGroupDirty(II) {
        var LI;
        const eI = null === (LI = Df(II)) || void 0 === LI ? void 0 : LI.storageGroup;
        eI && (this._slotWriteState(eI).mD = !0)
      }
      _slotWriteState(II) {
        return this._slotState[II] || (this._slotState[II] = {})
      }
    };
    const BG = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      hG = "events",
      pG = "cancelEvents",
      zG = "popover",
      dG = "api",
      CG = "widget",
      wG = "survey shown",
      mG = "survey dismissed",
      UG = "survey sent",
      sG = "$survey_id",
      WG = "$survey_iteration",
      FG = "$survey_last_seen_date",
      lG = "popover",
      nG = "inline";

    function DG(II) {
      let LI = !0;
      return {
        dispose() {
          if (LI) {
            LI = !1;
            const eI = II();
            eI && ze(eI.then) && eI.then(void 0, (() => {}))
          }
        }
      }
    }
    const OG = "product tour shown",
      MG = "$product_tour_last_seen_date",
      NG = "$product_tour_type",
      ZG = jK("[RateLimiter]");
    var jG = class {
      constructor(II) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = II => {
          const LI = II.text;
          if (LI && LI.length) try {
            (JSON.parse(LI).quota_limited || []).forEach((II => {
              ZG.info(`${II||"events"} is quota limited.`), this.serverLimits[II] = (new Date).getTime() + 6e4
            }))
          } catch (II) {
            return void ZG.warn(`could not rate limit - continuing. Error: "${null==II?void 0:II.message}"`, {
              text: LI
            })
          }
        }, this.instance = II, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var II;
        return (null === (II = this.instance.config.rate_limiting) || void 0 === II ? void 0 : II.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var II;
        return Math.max((null === (II = this.instance.config.rate_limiting) || void 0 === II ? void 0 : II.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var LI, eI, AI;
        const {
          captureEventsBurstLimit: XI,
          captureEventsPerSecond: aI
        } = this, KI = (new Date).getTime(), SI = null !== (LI = null === (eI = this.instance.persistence) || void 0 === eI ? void 0 : eI.get_property("$capture_rate_limit")) && void 0 !== LI ? LI : {
          tokens: XI,
          last: KI
        };
        SI.tokens += (KI - SI.last) / 1e3 * aI, SI.last = KI, SI.tokens > XI && (SI.tokens = XI);
        const fI = 1 > SI.tokens;
        if (fI || II || (SI.tokens = Math.max(0, SI.tokens - 1)), fI && !II) {
          const II = (Fe(SI.dropped) ? SI.dropped : 0) + 1;
          SI.dropped = II, !this.lastEventRateLimited && this._captureWarning(II) && (SI.dropped = 0)
        }
        return this.lastEventRateLimited = fI, null === (AI = this.instance.persistence) || void 0 === AI || AI.set_property("$capture_rate_limit", SI), {
          isRateLimited: fI,
          remainingTokens: SI.tokens
        }
      }
      _isPropertyAllowed(II) {
        const LI = this.instance.config.property_denylist;
        return !pe(LI) || !LI.includes(II)
      }
      _triggeringPage() {
        var II;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Ie ? void 0 : Ie.pathname)) return `${null!==(II=Ie.origin)&&void 0!==II?II:""}${Ie.pathname}`
      }
      _captureWarning(II) {
        var LI, eI;
        const {
          captureEventsBurstLimit: AI,
          captureEventsPerSecond: XI
        } = this, aI = this._triggeringPage(), KI = this._isPropertyAllowed("$session_id") ? null === (LI = (eI = this.instance).get_session_id) || void 0 === LI ? void 0 : LI.call(eI) : void 0, SI = [`${II} event(s) dropped since the last warning`, aI ? `triggered on ${aI}` : void 0, KI ? `session ${KI}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${SI}. Config is set to ${XI} events per second and ${AI} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(II) {
        const LI = this.serverLimits[II || "events"] || !1;
        return !1 !== LI && (new Date).getTime() < LI
      }
    };
    const QG = jK("[RemoteConfig]");
    var iG = class {
      constructor(II) {
        this._instance = II
      }
      get remoteConfig() {
        var II;
        return null === (II = Se._POSTHOG_REMOTE_CONFIG) || void 0 === II || null === (II = II[this._instance.config.token]) || void 0 === II ? void 0 : II.config
      }
      _loadRemoteConfigJs(II) {
        var LI, eI, AI;
        (null === (LI = Se.__PosthogExtensions__) || void 0 === LI ? void 0 : LI.loadExternalDependency) ? null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (AI = eI.loadExternalDependency) || void 0 === AI || AI.call(eI, this._instance, "remote-config", (() => II(this.remoteConfig))): II()
      }
      _loadRemoteConfigJSON(II) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: II
        })
      }
      load() {
        try {
          if (this.remoteConfig) return QG.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void QG.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((II => {
            if (!II) return QG.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((II => {
              this._onRemoteConfig(II.json, II)
            }));
            this._onRemoteConfig(II)
          }))
        } catch (AI) {
          QG.error("Error loading remote config", AI), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(II, LI) {
        !II && LI && (0 === LI.statusCode ? LI.error || QG.warn("Failed to fetch remote config from PostHog.") : QG.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(II ? {
            ok: !0,
            config: II
          } : {
            ok: !1
          })
        } catch (II) {
          QG.error("Error applying remote config", II)
        }
        if (!1 !== (null == II ? void 0 : II.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var eI;
          null === (eI = this._instance.featureFlags) || void 0 === eI || eI.ensureFlagsLoaded()
        } catch (II) {
          QG.error("Error loading feature flags", II)
        }
      }
    };
    var VG = Uint8Array,
      EG = Uint16Array,
      xG = Uint32Array,
      YG = new VG([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      rG = new VG([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      RG = new VG([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      qG = function(II, LI) {
        for (var eI = new EG(31), AI = 0; 31 > AI; ++AI) eI[AI] = LI += 1 << II[AI - 1];
        var XI = new xG(eI[30]);
        for (AI = 1; 30 > AI; ++AI)
          for (var aI = eI[AI]; eI[AI + 1] > aI; ++aI) XI[aI] = aI - eI[AI] << 5 | AI;
        return [eI, XI]
      },
      tG = qG(YG, 2),
      gG = tG[1];
    tG[0][28] = 258, gG[258] = 28;
    for (var PG = qG(rG, 0)[1], bG = new EG(32768), kG = 0; 32768 > kG; ++kG) {
      var oG = (43690 & kG) >>> 1 | (21845 & kG) << 1;
      bG[kG] = ((65280 & (oG = (61680 & (oG = (52428 & oG) >>> 2 | (13107 & oG) << 2)) >>> 4 | (3855 & oG) << 4)) >>> 8 | (255 & oG) << 8) >>> 1
    }
    var Iu = function(II, LI, eI) {
        for (var AI = II.length, XI = 0, aI = new EG(LI); AI > XI; ++XI) ++aI[II[XI] - 1];
        var KI, SI = new EG(LI);
        for (XI = 0; LI > XI; ++XI) SI[XI] = SI[XI - 1] + aI[XI - 1] << 1;
        if (eI) {
          KI = new EG(1 << LI);
          var fI = 15 - LI;
          for (XI = 0; AI > XI; ++XI)
            if (II[XI])
              for (var GI = XI << 4 | II[XI], uI = LI - II[XI], yI = SI[II[XI] - 1]++ << uI, TI = yI | (1 << uI) - 1; TI >= yI; ++yI) KI[bG[yI] >>> fI] = GI
        } else
          for (KI = new EG(AI), XI = 0; AI > XI; ++XI) KI[XI] = bG[SI[II[XI] - 1]++] >>> 15 - II[XI];
        return KI
      },
      Lu = new VG(288);
    for (kG = 0; 144 > kG; ++kG) Lu[kG] = 8;
    for (kG = 144; 256 > kG; ++kG) Lu[kG] = 9;
    for (kG = 256; 280 > kG; ++kG) Lu[kG] = 7;
    for (kG = 280; 288 > kG; ++kG) Lu[kG] = 8;
    var eu = new VG(32);
    for (kG = 0; 32 > kG; ++kG) eu[kG] = 5;
    var Au = Iu(Lu, 9, 0),
      Xu = Iu(eu, 5, 0),
      au = function(II) {
        return (II / 8 | 0) + (7 & II && 1)
      },
      Ku = function(II, LI, eI) {
        (null == LI || 0 > LI) && (LI = 0), (null == eI || eI > II.length) && (eI = II.length);
        var AI = new(II instanceof EG ? EG : II instanceof xG ? xG : VG)(eI - LI);
        return AI.set(II.subarray(LI, eI)), AI
      },
      Su = function(II, LI, eI) {
        var AI = LI / 8 | 0;
        II[AI] |= eI <<= 7 & LI, II[AI + 1] |= eI >>> 8
      },
      fu = function(II, LI, eI) {
        var AI = LI / 8 | 0;
        II[AI] |= eI <<= 7 & LI, II[AI + 1] |= eI >>> 8, II[AI + 2] |= eI >>> 16
      },
      Gu = function(II, LI) {
        for (var eI = [], AI = 0; II.length > AI; ++AI) II[AI] && eI.push({
          s: AI,
          f: II[AI]
        });
        var XI = eI.length,
          aI = eI.slice();
        if (!XI) return [new VG(0), 0];
        if (1 == XI) {
          var KI = new VG(eI[0].s + 1);
          return KI[eI[0].s] = 1, [KI, 1]
        }
        eI.sort((function(II, LI) {
          return II.f - LI.f
        })), eI.push({
          s: -1,
          f: 25001
        });
        var SI = eI[0],
          fI = eI[1],
          GI = 0,
          uI = 1,
          yI = 2;
        for (eI[0] = {
            s: -1,
            f: SI.f + fI.f,
            l: SI,
            r: fI
          }; uI != XI - 1;) SI = eI[eI[yI].f > eI[GI].f ? GI++ : yI++], fI = eI[GI != uI && eI[yI].f > eI[GI].f ? GI++ : yI++], eI[uI++] = {
          s: -1,
          f: SI.f + fI.f,
          l: SI,
          r: fI
        };
        var TI = aI[0].s;
        for (AI = 1; XI > AI; ++AI) aI[AI].s > TI && (TI = aI[AI].s);
        var HI = new EG(TI + 1),
          vI = uu(eI[uI - 1], HI, 0);
        if (vI > LI) {
          AI = 0;
          var cI = 0,
            JI = vI - LI,
            BI = 1 << JI;
          for (aI.sort((function(II, LI) {
              return HI[LI.s] - HI[II.s] || II.f - LI.f
            })); XI > AI; ++AI) {
            var hI = aI[AI].s;
            if (LI >= HI[hI]) break;
            cI += BI - (1 << vI - HI[hI]), HI[hI] = LI
          }
          for (cI >>>= JI; cI > 0;) {
            var pI = aI[AI].s;
            LI > HI[pI] ? cI -= 1 << LI - HI[pI]++ - 1 : ++AI
          }
          for (; AI >= 0 && cI; --AI) {
            var zI = aI[AI].s;
            HI[zI] == LI && (--HI[zI], ++cI)
          }
          vI = LI
        }
        return [new VG(HI), vI]
      },
      uu = function(II, LI, eI) {
        return -1 == II.s ? Math.max(uu(II.l, LI, eI + 1), uu(II.r, LI, eI + 1)) : LI[II.s] = eI
      },
      yu = function(II) {
        for (var LI = II.length; LI && !II[--LI];);
        for (var eI = new EG(++LI), AI = 0, XI = II[0], aI = 1, KI = function(II) {
            eI[AI++] = II
          }, SI = 1; LI >= SI; ++SI)
          if (II[SI] == XI && SI != LI) ++aI;
          else {
            if (!XI && aI > 2) {
              for (; aI > 138; aI -= 138) KI(32754);
              aI > 2 && (KI(aI > 10 ? aI - 11 << 5 | 28690 : aI - 3 << 5 | 12305), aI = 0)
            } else if (aI > 3) {
              for (KI(XI), --aI; aI > 6; aI -= 6) KI(8304);
              aI > 2 && (KI(aI - 3 << 5 | 8208), aI = 0)
            }
            for (; aI--;) KI(XI);
            aI = 1, XI = II[SI]
          } return [eI.subarray(0, AI), LI]
      },
      Tu = function(II, LI) {
        for (var eI = 0, AI = 0; LI.length > AI; ++AI) eI += II[AI] * LI[AI];
        return eI
      },
      Hu = function(II, LI, eI) {
        var AI = eI.length,
          XI = au(LI + 2);
        II[XI] = 255 & AI, II[XI + 1] = AI >>> 8, II[XI + 2] = 255 ^ II[XI], II[XI + 3] = 255 ^ II[XI + 1];
        for (var aI = 0; AI > aI; ++aI) II[XI + aI + 4] = eI[aI];
        return 8 * (XI + 4 + AI)
      },
      vu = function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI) {
        Su(LI, uI++, eI), ++XI[256];
        for (var yI = Gu(XI, 15), TI = yI[0], HI = yI[1], vI = Gu(aI, 15), cI = vI[0], JI = vI[1], BI = yu(TI), hI = BI[0], pI = BI[1], zI = yu(cI), dI = zI[0], CI = zI[1], wI = new EG(19), mI = 0; hI.length > mI; ++mI) wI[31 & hI[mI]]++;
        for (mI = 0; dI.length > mI; ++mI) wI[31 & dI[mI]]++;
        for (var UI = Gu(wI, 7), sI = UI[0], WI = UI[1], FI = 19; FI > 4 && !sI[RG[FI - 1]]; --FI);
        var lI, nI, DI, OI, MI = GI + 5 << 3,
          NI = Tu(XI, Lu) + Tu(aI, eu) + KI,
          ZI = Tu(XI, TI) + Tu(aI, cI) + KI + 14 + 3 * FI + Tu(wI, sI) + (2 * wI[16] + 3 * wI[17] + 7 * wI[18]);
        if (NI >= MI && ZI >= MI) return Hu(LI, uI, II.subarray(fI, fI + GI));
        if (Su(LI, uI, 1 + (NI > ZI)), uI += 2, NI > ZI) {
          lI = Iu(TI, HI, 0), nI = TI, DI = Iu(cI, JI, 0), OI = cI;
          var jI = Iu(sI, WI, 0);
          for (Su(LI, uI, pI - 257), Su(LI, uI + 5, CI - 1), Su(LI, uI + 10, FI - 4), uI += 14, mI = 0; FI > mI; ++mI) Su(LI, uI + 3 * mI, sI[RG[mI]]);
          uI += 3 * FI;
          for (var QI = [hI, dI], iI = 0; 2 > iI; ++iI) {
            var VI = QI[iI];
            for (mI = 0; VI.length > mI; ++mI) Su(LI, uI, jI[EI = 31 & VI[mI]]), uI += sI[EI], EI > 15 && (Su(LI, uI, VI[mI] >>> 5 & 127), uI += VI[mI] >>> 12)
          }
        } else lI = Au, nI = Lu, DI = Xu, OI = eu;
        for (mI = 0; SI > mI; ++mI)
          if (AI[mI] > 255) {
            var EI;
            fu(LI, uI, lI[257 + (EI = AI[mI] >>> 18 & 31)]), uI += nI[EI + 257], EI > 7 && (Su(LI, uI, AI[mI] >>> 23 & 31), uI += YG[EI]);
            var xI = 31 & AI[mI];
            fu(LI, uI, DI[xI]), uI += OI[xI], xI > 3 && (fu(LI, uI, AI[mI] >>> 5 & 8191), uI += rG[xI])
          } else fu(LI, uI, lI[AI[mI]]), uI += nI[AI[mI]];
        return fu(LI, uI, lI[256]), uI + nI[256]
      },
      cu = new xG([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Ju = (new VG(0), function() {
        for (var II = new xG(256), LI = 0; 256 > LI; ++LI) {
          for (var eI = LI, AI = 9; --AI;) eI = (1 & eI && 3988292384) ^ eI >>> 1;
          II[LI] = eI
        }
        return II
      }()),
      Bu = function(II, LI, eI) {
        for (; eI; ++LI) II[LI] = eI, eI >>>= 8
      };
    const hu = !!ee || !!Le,
      pu = new WeakMap,
      zu = "text/plain";
    let du = 0,
      Cu = !1;
    const wu = (II, LI) => {
        const [eI, AI] = II.split("#"), [XI, aI] = eI.split("?");
        if (!aI) return II;
        const KI = aI.split("&").filter((II => II.split("=")[0] !== LI)).join("&");
        return `${XI}${KI?`?${KI}`:""}${AI?`#${AI}`:""}`
      },
      mu = function(II, LI) {
        let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var AI;
        const [XI, aI] = II.split("?"), KI = hX({}, LI), SI = null !== (AI = null == aI ? void 0 : aI.split("&").map((II => {
          var LI;
          const [AI, XI] = II.split("="), aI = eI && null !== (LI = KI[AI]) && void 0 !== LI ? LI : XI;
          return delete KI[AI], `${AI}=${aI}`
        }))) && void 0 !== AI ? AI : [], fI = function(II) {
          let LI, eI, AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const XI = [];
          return iK(II, (function(II, AI) {
            we(II) || we(AI) || "undefined" === AI || (LI = encodeURIComponent((II => II instanceof File)(II) ? II.name : II.toString()), eI = encodeURIComponent(AI), XI[XI.length] = eI + "=" + LI)
          })), XI.join(AI)
        }(KI);
        return fI && SI.push(fI), SI.length > 0 ? `${XI}?${SI.join("&")}` : XI
      },
      Uu = II => {
        if (II._encodedBody) return II._encodedBody;
        const {
          data: LI,
          compression: eI
        } = II;
        if (!LI) return;
        if (eI === BG.GZipJS) {
          const II = function(II, LI) {
            void 0 === LI && (LI = {});
            var eI = function() {
                var II = 4294967295;
                return {
                  p(LI) {
                    for (var eI = II, AI = 0; LI.length > AI; ++AI) eI = Ju[255 & eI ^ LI[AI]] ^ eI >>> 8;
                    II = eI
                  },
                  d: () => 4294967295 ^ II
                }
              }(),
              AI = II.length;
            eI.p(II);
            var XI, aI, KI, SI, fI = (SI = 10 + ((XI = LI).filename && XI.filename.length + 1 || 0), function(II, LI, eI, AI, XI, aI) {
                var KI = II.length,
                  SI = new VG(AI + KI + 5 * (1 + Math.floor(KI / 7e3)) + 8),
                  fI = SI.subarray(AI, SI.length - 8),
                  GI = 0;
                if (!LI || 8 > KI)
                  for (var uI = 0; KI >= uI; uI += 65535) {
                    var yI = uI + 65535;
                    KI > yI ? GI = Hu(fI, GI, II.subarray(uI, yI)) : (fI[uI] = aI, GI = Hu(fI, GI, II.subarray(uI, KI)))
                  } else {
                    for (var TI = cu[LI - 1], HI = TI >>> 13, vI = 8191 & TI, cI = (1 << eI) - 1, JI = new EG(32768), BI = new EG(cI + 1), hI = Math.ceil(eI / 3), pI = 2 * hI, zI = function(LI) {
                        return (II[LI] ^ II[LI + 1] << hI ^ II[LI + 2] << pI) & cI
                      }, dI = new xG(25e3), CI = new EG(288), wI = new EG(32), mI = 0, UI = 0, sI = (uI = 0, 0), WI = 0, FI = 0; KI > uI; ++uI) {
                      var lI = zI(uI),
                        nI = 32767 & uI,
                        DI = BI[lI];
                      if (JI[nI] = DI, BI[lI] = nI, uI >= WI) {
                        var OI = KI - uI;
                        if ((mI > 7e3 || sI > 24576) && OI > 423) {
                          GI = vu(II, fI, 0, dI, CI, wI, UI, sI, FI, uI - FI, GI), sI = mI = UI = 0, FI = uI;
                          for (var MI = 0; 286 > MI; ++MI) CI[MI] = 0;
                          for (MI = 0; 30 > MI; ++MI) wI[MI] = 0
                        }
                        var NI = 2,
                          ZI = 0,
                          jI = vI,
                          QI = nI - DI & 32767;
                        if (OI > 2 && lI == zI(uI - QI))
                          for (var iI = Math.min(HI, OI) - 1, VI = Math.min(32767, uI), EI = Math.min(258, OI); VI >= QI && --jI && nI != DI;) {
                            if (II[uI + NI] == II[uI + NI - QI]) {
                              for (var xI = 0; EI > xI && II[uI + xI] == II[uI + xI - QI]; ++xI);
                              if (xI > NI) {
                                if (NI = xI, ZI = QI, xI > iI) break;
                                var YI = Math.min(QI, xI - 2),
                                  rI = 0;
                                for (MI = 0; YI > MI; ++MI) {
                                  var RI = uI - QI + MI + 32768 & 32767,
                                    qI = RI - JI[RI] + 32768 & 32767;
                                  qI > rI && (rI = qI, DI = RI)
                                }
                              }
                            }
                            QI += (nI = DI) - (DI = JI[nI]) + 32768 & 32767
                          }
                        if (ZI) {
                          dI[sI++] = 268435456 | gG[NI] << 18 | PG[ZI];
                          var tI = 31 & gG[NI],
                            gI = 31 & PG[ZI];
                          UI += YG[tI] + rG[gI], ++CI[257 + tI], ++wI[gI], WI = uI + NI, ++mI
                        } else dI[sI++] = II[uI], ++CI[II[uI]]
                      }
                    }
                    GI = vu(II, fI, aI, dI, CI, wI, UI, sI, FI, uI - FI, GI)
                  }
                return Ku(SI, 0, AI + au(GI) + 8)
              }(aI = II, null == (KI = LI).level ? 6 : KI.level, null == KI.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(aI.length)))) : 12 + KI.mem, SI, 0, !0)),
              GI = fI.length;
            return function(II, LI) {
              var eI = LI.filename;
              if (II[0] = 31, II[1] = 139, II[2] = 8, II[8] = 2 > LI.level ? 4 : 9 == LI.level ? 2 : 0, II[9] = 3, 0 != LI.mtime && Bu(II, 4, Math.floor(new Date(LI.mtime || Date.now()) / 1e3)), eI) {
                II[3] = 8;
                for (var AI = 0; eI.length >= AI; ++AI) II[AI + 10] = eI.charCodeAt(AI)
              }
            }(fI, LI), Bu(fI, GI - 8, eI.d()), Bu(fI, GI - 4, AI), fI
          }(function(II) {
            var LI = II.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(II);
            for (var eI = new VG(II.length + (II.length >>> 1)), AI = 0, XI = function(II) {
                eI[AI++] = II
              }, aI = 0; LI > aI; ++aI) {
              if (AI + 5 > eI.length) {
                var KI = new VG(AI + 8 + (LI - aI << 1));
                KI.set(eI), eI = KI
              }
              var SI = II.charCodeAt(aI);
              128 > SI ? XI(SI) : 2048 > SI ? (XI(192 | SI >>> 6), XI(128 | 63 & SI)) : SI > 55295 && 57344 > SI ? (XI(240 | (SI = 65536 + (1047552 & SI) | 1023 & II.charCodeAt(++aI)) >>> 18), XI(128 | SI >>> 12 & 63), XI(128 | SI >>> 6 & 63), XI(128 | 63 & SI)) : (XI(224 | SI >>> 12), XI(128 | SI >>> 6 & 63), XI(128 | 63 & SI))
            }
            return Ku(eI, 0, AI)
          }(jf(LI)), {
            mtime: 0
          });
          return {
            contentType: zu,
            body: II.buffer.slice(II.byteOffset, II.byteOffset + II.byteLength),
            estimatedSize: II.byteLength
          }
        }
        if (eI === BG.Base64) {
          const II = function(II) {
              return II ? btoa(encodeURIComponent(II).replace(/%([0-9A-F]{2})/g, ((II, LI) => String.fromCharCode(parseInt(LI, 16))))) : II
            }(jf(LI)),
            eI = (II => "data=" + encodeURIComponent("string" == typeof II ? II : jf(II)))(II);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: eI,
            estimatedSize: new Blob([eI]).size
          }
        }
        const AI = jf(LI);
        return {
          contentType: "application/json",
          body: AI,
          estimatedSize: new Blob([AI]).size
        }
      },
      su = II => {
        const LI = () => "sendBeacon" === II.transport ? {
          url: mu(II.url, {
            compression: BG.Base64
          }),
          encodedBody: Uu(hX(hX({}, II), {}, {
            compression: BG.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: wu(II.url, "compression"),
          encodedBody: Uu(hX(hX({}, II), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let eI;
        try {
          eI = Uu(II)
        } catch (eI) {
          if (ha(II.compression, Vf(II.url, "compression"))) return ZK.error("Failed to gzip request body, sending uncompressed payload", eI), LI();
          throw eI
        }
        return eI && ha(II.compression, Vf(II.url, "compression")) && !((AI = eI.body) instanceof ArrayBuffer ? Ba(new Uint8Array(AI)) : ArrayBuffer.isView(AI) && Ba(new Uint8Array(AI.buffer, AI.byteOffset, AI.byteLength))) ? (Cu = !0, LI()) : {
          url: II.url,
          encodedBody: eI
        };
        var AI
      },
      Wu = II => {
        try {
          return su(II)
        } catch (aI) {
          var LI;
          return ZK.error(aI), void(null === (LI = II.callback) || void 0 === LI || LI.call(II, {
            statusCode: 0,
            error: aI
          }))
        }
      },
      Fu = function() {
        var II = Ye((function*(II) {
          const LI = yield function(II) {
            return ma.apply(this, arguments)
          }(jf(II.data), aI.DEBUG, {
            rethrow: !0
          });
          if (!LI) return II;
          const eI = yield LI.arrayBuffer();
          return hX(hX({}, II), {}, {
            _encodedBody: {
              contentType: zu,
              body: eI,
              estimatedSize: eI.byteLength
            }
          })
        }));
        return function(LI) {
          return II.apply(this, arguments)
        }
      }(),
      lu = /Failed to fetch|NetworkError|Load failed/i,
      nu = II => "TypeError" === (null == II ? void 0 : II.name) && lu.test((null == II ? void 0 : II.message) || ""),
      Du = II => {
        try {
          const LI = function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof II || !II) return;
            const eI = II.trim(),
              AI = /^\d+\s*,/.test(eI) ? eI.slice(0, eI.indexOf(",")).trim() : eI;
            if (/^\d+$/.test(AI)) {
              const II = 1e3 * Math.min(Number(AI), 300);
              return II > 0 ? II : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(AI)) return;
            const XI = /^\w{3} \w{3} /.test(AI) ? AI + " GMT" : AI,
              aI = Date.parse(XI) - LI;
            return Number.isFinite(aI) && aI > 0 ? Math.min(aI, aX) : void 0
          }(II());
          return we(LI) ? void 0 : Math.min(LI, 3e4)
        } catch (II) {
          return
        }
      },
      Ou = II => {
        const LI = Wu(II);
        if (!LI) return;
        const eI = new ee;
        pu.set(eI, !0);
        const {
          url: AI,
          encodedBody: XI
        } = LI;
        eI.open(II.method || "GET", AI, !0);
        const {
          contentType: aI,
          body: KI
        } = null != XI ? XI : {};
        iK(II.headers, (function(II, LI) {
          eI.setRequestHeader(LI, II)
        })), aI && eI.setRequestHeader("Content-Type", aI), II.timeout && (eI.timeout = II.timeout), eI.onreadystatechange = () => {
          if (4 === eI.readyState) {
            var LI;
            const AI = {
              statusCode: eI.status,
              text: eI.responseText
            };
            if (200 === eI.status) try {
              AI.json = JSON.parse(eI.responseText)
            } catch (II) {}
            null === (LI = II.callback) || void 0 === LI || LI.call(II, AI, Du((() => eI.getResponseHeader("Retry-After"))))
          }
        }, eI.send(KI)
      },
      Mu = II => {
        const LI = Wu(II);
        if (!LI) return;
        const {
          url: eI,
          encodedBody: AI
        } = LI, {
          contentType: XI,
          body: aI,
          estimatedSize: KI
        } = null != AI ? AI : {}, SI = new Headers;
        iK(II.headers, (function(II, LI) {
          SI.append(LI, II)
        })), XI && SI.append("Content-Type", XI);
        let fI = null,
          GI = !1;
        if (Ae) {
          const LI = new Ae;
          fI = {
            signal: LI.signal,
            timeout: setTimeout((() => {
              GI = !0;
              try {
                LI.abort(GX("AbortError", "PostHog request timed out" + ((eI = II.timeout) ? ` after ${eI}ms` : "")))
              } catch (II) {
                yI(II)
              }
              var eI
            }), II.timeout)
          }
        }
        let uI = !1;
        const yI = LI => {
          var eI;
          uI || (uI = !0, GI && "AbortError" === (null == LI ? void 0 : LI.name) || nu(LI) ? ZK.warn(LI) : ZK.error(LI), null === (eI = II.callback) || void 0 === eI || eI.call(II, {
            statusCode: 0,
            error: LI
          }))
        };
        let TI = 0;
        const HI = () => {
          du -= TI, TI = 0, fI && clearTimeout(fI.timeout)
        };
        try {
          const LI = hX({
              method: (null == II ? void 0 : II.method) || "GET",
              headers: SI,
              referrerPolicy: "strict-origin",
              body: aI,
              signal: null == fI ? void 0 : fI.signal
            }, II.fetchOptions),
            AI = null != KI ? KI : we(aI) ? 0 : void 0;
          LI.keepalive = "POST" === LI.method && !II._keepaliveDisabled && !1 !== LI.keepalive && LI.body === aI && !we(AI) && AI >= 0 && 52428.8 > du + AI, LI.keepalive && (TI = AI, du += TI), Le(eI, LI).then((LI => LI.text().then((eI => {
            var AI;
            if (uI) return;
            const XI = {
              statusCode: LI.status,
              text: eI
            };
            if (200 === LI.status) try {
              XI.json = JSON.parse(eI)
            } catch (II) {
              ZK.error(II)
            }
            uI = !0, HI(), null === (AI = II.callback) || void 0 === AI || AI.call(II, XI, Du((() => LI.headers.get("Retry-After"))))
          })))).catch((II => {
            HI(), yI(II)
          })).finally(HI)
        } catch (II) {
          HI(), yI(II)
        }
      },
      Nu = II => {
        try {
          var LI;
          const {
            url: eI,
            encodedBody: AI
          } = su(II), {
            contentType: XI,
            body: aI,
            estimatedSize: KI
          } = null != AI ? AI : {};
          if (!aI) return;
          const SI = aI instanceof Blob ? aI : new Blob([aI], {
            type: XI
          });
          if (kL.sendBeacon(eI, SI)) return;
          const fI = pe(II.data) ? II.data : null === (LI = II.data) || void 0 === LI ? void 0 : LI.batch;
          if (pe(fI) && fI.length > 1 && (null != KI ? KI : 0) > 16384) {
            const LI = Math.ceil(fI.length / 2),
              eI = LI => pe(II.data) ? LI : hX(hX({}, II.data), {}, {
                batch: LI
              });
            return Nu(hX(hX({}, II), {}, {
              data: eI(fI.slice(0, LI))
            })), void Nu(hX(hX({}, II), {}, {
              data: eI(fI.slice(LI))
            }))
          }
          ZK.warn(`Beacon of ~${null!=KI?KI:0} bytes was rejected by the browser, falling back to ${Le?"fetch":"XHR"}`), Le ? Mu(hX(hX({}, II), {}, {
            _keepaliveDisabled: !0
          })) : Ou(II)
        } catch (II) {
          ZK.warn("Beacon send failed", II)
        }
      },
      Zu = (II, LI, eI, AI) => {
        const XI = "query" === AI ? "POST" === LI ? "sent_at" : "_" : void 0;
        return mu(eI === BG.GZipJS ? wu(II, "compression") : II, hX(hX({}, XI ? {
          [XI]: Date.now().toString()
        } : {}), eI === BG.GZipJS ? {} : {
          compression: eI
        }))
      },
      ju = (() => {
        const II = [];
        return Le && II.push({
          transport: "fetch",
          method: Mu
        }), ee && II.push({
          transport: "XHR",
          method: Ou
        }), (null == kL ? void 0 : kL.sendBeacon) && II.push({
          transport: "sendBeacon",
          method: Nu
        }), II
      })();
    let Qu = !hu && -1 === (null == ae ? void 0 : ae.indexOf("MSIE")) && -1 === (null == ae ? void 0 : ae.indexOf("Mozilla"));

    function iu(II, LI, eI) {
      var AI, XI, aI;
      eI && (LI = hX(hX({}, LI), {}, {
        callback: II => eI(II)
      })), II.__loaded ? Qu ? II.__request_queue.push(LI) : II.rateLimiter.isServerRateLimited(LI.batchKey) ? LI.fireCallbackOnDrop && (null === (XI = LI.callback) || void 0 === XI || XI.call(LI, {
        statusCode: 429
      })) : (LI.transport = LI.transport || II.config.api_transport, LI.headers = hX(hX({}, II.config.request_headers), LI.headers), LI.compression = "best-available" === LI.compression ? null !== (AI = II.compression) && void 0 !== AI ? AI : LI.compressionFallback : LI.compression, (we(II.config.disable_beacon) ? II.config.__preview_disable_beacon : II.config.disable_beacon) && (LI.disableTransport = ["sendBeacon"]), LI.fetchOptions = LI.fetchOptions || II.config.fetch_options, ((II, LI) => {
        var eI, AI, XI;
        const aI = hX(hX({}, II), {}, {
          callback: null != LI ? LI : LI => {
            var eI;
            return null === (eI = II.callback) || void 0 === eI ? void 0 : eI.call(II, LI)
          }
        });
        aI.timeout = aI.timeout || 6e4;
        const KI = null !== (eI = aI.transport) && void 0 !== eI ? eI : "fetch";
        "sendBeacon" === KI && we(aI.compression) && aI.data && (aI.compression = BG.Base64), "POST" === aI.method && aI.data && ("capture-body" === aI.timestampMode ? aI.data = (II => {
          var LI, eI;
          const AI = (pe(II) ? II : [II]).map((II => hX(hX({}, II), II.timestamp instanceof Date && !isNaN(II.timestamp.getTime()) ? {
              timestamp: II.timestamp.toISOString()
            } : {}))),
            XI = AI[0];
          return {
            api_key: null !== (LI = null == XI || null === (eI = XI.properties) || void 0 === eI ? void 0 : eI.token) && void 0 !== LI ? LI : null == XI ? void 0 : XI.token,
            batch: AI,
            sent_at: (new Date).toISOString()
          }
        })(aI.data) : "body" === aI.timestampMode && (aI.data = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return pe(II) ? II.map((II => hX(hX({}, II), {}, {
            sent_at: LI
          }))) : hX(hX({}, II), {}, {
            sent_at: LI
          })
        }(aI.data))), aI.url = Zu(aI.url, aI.method, aI.compression, aI.timestampMode);
        const SI = ju.filter((II => !aI.disableTransport || !II.transport || !aI.disableTransport.includes(II.transport))),
          fI = null !== (AI = null === (XI = function(II, LI) {
            for (let eI = 0; II.length > eI; eI++)
              if (LI(II[eI])) return II[eI]
          }(SI, (II => II.transport === KI))) || void 0 === XI ? void 0 : XI.method) && void 0 !== AI ? AI : SI[0].method;
        if (!fI) throw new Error("No available transport method");
        const GI = II => {
          try {
            fI(II)
          } catch (II) {
            var LI;
            nu(II) ? ZK.warn(II) : ZK.error(II), null === (LI = aI.callback) || void 0 === LI || LI.call(aI, {
              statusCode: 0,
              error: II
            })
          }
        };
        "sendBeacon" !== KI && !aI.preferSyncCompression && aI.data && aI.compression === BG.GZipJS && Xe && "undefined" != typeof Promise && !Cu ? Fu(aI).then((II => {
          GI(II)
        })).catch((LI => {
          if (pa(LI)) return Cu = !0, void GI(hX(hX({}, aI), {}, {
            compression: void 0,
            url: Zu(II.url, II.method, void 0, II.timestampMode)
          }));
          (II => {
            if (!II || "object" != typeof II) return !1;
            const LI = "name" in II ? String(II.name) : "";
            return pa(II) || LI === Ja
          })(LI) && (Cu = !0), GI(aI)
        })) : GI(aI)
      })(LI, ((AI, XI) => {
        var aI, KI, SI;
        II.rateLimiter.checkForLimiting(AI), 400 > AI.statusCode || null === (aI = (KI = II.config).on_request_error) || void 0 === aI || aI.call(KI, AI), eI ? eI(AI, XI) : null === (SI = LI.callback) || void 0 === SI || SI.call(LI, AI)
      }))) : LI.fireCallbackOnDrop && (null === (aI = LI.callback) || void 0 === aI || aI.call(LI, {
        statusCode: 0
      }))
    }
    var Vu = class {
      constructor(II, LI) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = te((null == LI ? void 0 : LI.flush_interval_ms) || 3e3, 250, 5e3, ZK.createLogger("flush interval"), 3e3), this._sendRequest = II
      }
      enqueue(II) {
        this._queue.push(II), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const II = this._queue.length > 0 ? this._formatQueue() : {},
          LI = Object.values(II);
        [...LI.filter((II => 0 === II.url.indexOf("/e"))), ...LI.filter((II => 0 !== II.url.indexOf("/e")))].map((II => {
          this._sendRequestSafely(hX(hX({}, II), {}, {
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
          const II = this._formatQueue();
          for (const LI in II) this._sendRequestSafely(II[LI])
        }
      }
      _sendRequestSafely(II, LI) {
        try {
          this._sendRequest(II, LI)
        } catch (II) {
          ZK.error(II)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const II = {},
          LI = {};
        iK(this._queue, (eI => {
          var AI;
          const XI = eI,
            aI = ((XI ? XI.batchKey : null) || XI.url) + (XI.batchGroup ? `:${XI.batchGroup}` : "");
          we(II[aI]) && (II[aI] = hX(hX({}, XI), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), LI[aI] = []), null === (AI = II[aI].data) || void 0 === AI || AI.push(XI.data), XI.callback && LI[aI].push(XI.callback)
        }));
        for (const eI in LI) {
          const AI = LI[eI];
          AI.length && (II[eI].callback = II => {
            for (const LI of AI) LI(II)
          })
        }
        return this._queue = [], II
      }
    };
    const Eu = ["retriesPerformedSoFar"];
    var xu = class {
        constructor(II) {
          this._instance = II, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!we(PL) && "onLine" in PL.navigator) {
            if (this._areWeOnline = PL.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, tK(PL, "online", this._onlineListener), tK(PL, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(II, LI) {
          let {
            retriesPerformedSoFar: eI
          } = II, AI = Ua(II, Eu);
          le(eI) && (AI.url = mu(AI.url, {
            retry_count: eI
          })), iu(this._instance, LI ? hX(hX({}, AI), {}, {
            transport: LI
          }) : AI, ((II, LI) => {
            var XI;
            if (200 !== II.statusCode && (400 > II.statusCode || II.statusCode >= 500)) {
              if ((0 === II.statusCode ? 3 : 10) > (null != eI ? eI : 0)) return void this._enqueue(hX({
                retriesPerformedSoFar: eI
              }, AI), LI);
              0 === II.statusCode && ZK.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=eI?eI:0} retries.`)
            }
            null === (XI = AI.callback) || void 0 === XI || XI.call(AI, II)
          }))
        }
        _enqueue(II, LI) {
          const eI = II.retriesPerformedSoFar || 0;
          II.retriesPerformedSoFar = eI + 1;
          const AI = Math.max(function(II) {
              const LI = 3e3 * Math.pow(2, II),
                eI = LI / 2,
                AI = Math.min(18e5, LI),
                XI = (Math.random() - .5) * (AI - eI);
              return Math.ceil(AI + XI)
            }(eI), null != LI ? LI : 0),
            XI = Date.now() + AI;
          this._queue.push({
            retryAt: XI,
            requestOptions: II
          });
          let aI = `Enqueued failed request for retry in ${AI}`;
          navigator.onLine || (aI += " (Browser is offline)"), ZK.warn(aI), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const II = Date.now(),
            LI = [],
            eI = this._queue.filter((eI => II > eI.retryAt || (LI.push(eI), !1)));
          if (this._queue = LI, eI.length > 0)
            for (const {
                requestOptions: AI
              }
              of eI) this.retriableRequest(AI)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, we(PL) || (this._onlineListener && (PL.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (PL.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: II
            }
            of this._queue) try {
            this._instance._send_request(hX(hX({}, II), {}, {
              callback: pe(II.data) ? void 0 : II.callback,
              transport: "sendBeacon"
            }))
          } catch (AI) {
            ZK.error(AI)
          }
          this._queue = []
        }
      },
      Yu = class {
        constructor(II) {
          this._instance = II, this._updateScrollData = () => {
            var II, LI, eI, AI;
            this._context || (this._context = {});
            const XI = this.scrollElement(),
              aI = this.scrollY(),
              KI = XI ? Math.max(0, XI.scrollHeight - XI.clientHeight) : 0,
              SI = aI + ((null == XI ? void 0 : XI.clientHeight) || 0),
              fI = (null == XI ? void 0 : XI.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(aI), this._context.maxScrollY = Math.max(aI, null !== (II = this._context.maxScrollY) && void 0 !== II ? II : 0), this._context.maxScrollHeight = Math.max(KI, null !== (LI = this._context.maxScrollHeight) && void 0 !== LI ? LI : 0), this._context.lastContentY = SI, this._context.maxContentY = Math.max(SI, null !== (eI = this._context.maxContentY) && void 0 !== eI ? eI : 0), this._context.maxContentHeight = Math.max(fI, null !== (AI = this._context.maxContentHeight) && void 0 !== AI ? AI : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const II = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), II
        }
        startMeasuringScrollPosition() {
          tK(PL, "scroll", this._updateScrollData, {
            capture: !0
          }), tK(PL, "scrollend", this._updateScrollData, {
            capture: !0
          }), tK(PL, "resize", this._updateScrollData)
        }
        scrollElement() {
          var II;
          if (!this._scrollRoot) return null == PL || null === (II = PL.document) || void 0 === II ? void 0 : II.documentElement;
          {
            const II = pe(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const eI of II) {
              var LI;
              const II = null == PL || null === (LI = PL.document) || void 0 === LI ? void 0 : LI.querySelector(eI);
              if (II) return II
            }
          }
        }
        _scrollPosition(II) {
          var LI, eI;
          const AI = "y" === II ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const II = this.scrollElement();
            return II && II[AI] || 0
          }
          return PL ? "y" === II ? PL.scrollY || PL.pageYOffset || (null === (LI = PL.document) || void 0 === LI || null === (LI = LI.documentElement) || void 0 === LI ? void 0 : LI.scrollTop) || 0 : PL.scrollX || PL.pageXOffset || (null === (eI = PL.document) || void 0 === eI || null === (eI = eI.documentElement) || void 0 === eI ? void 0 : eI.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const ru = II => LG(null == II ? void 0 : II.config.mask_personal_data_properties, null == II ? void 0 : II.config.custom_personal_data_properties, null == II ? void 0 : II.config.disable_capture_url_hashes);
    var Ru = class {
        constructor(II, LI, eI, AI) {
          this._onSessionIdCallback = II => {
            const LI = this._getStored();
            if (LI && LI.sessionId === II) return;
            const eI = {
              sessionId: II,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [pL]: eI
            })
          }, this._instance = II, this._sessionIdManager = LI, this._persistence = eI, this._sessionSourceParamGenerator = AI || ru, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[pL]
        }
        getSetOnceProps() {
          var II;
          const LI = null === (II = this._getStored()) || void 0 === II ? void 0 : II.props;
          return LI ? "r" in LI ? eG(LI, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: LI.referringDomain,
            $pathname: LI.initialPathName,
            utm_source: LI.utm_source,
            utm_campaign: LI.utm_campaign,
            utm_medium: LI.utm_medium,
            utm_content: LI.utm_content,
            utm_term: LI.utm_term
          } : {}
        }
        getSessionProps() {
          const II = {};
          return iK(YK(this.getSetOnceProps()), ((LI, eI) => {
            "$current_url" === eI && (eI = "url"), II[`$session_entry_${ve(eI)}`] = LI
          })), II
        }
      },
      qu = class {
        on(II, LI) {
          return this._events[II] || (this._events[II] = []), this._events[II].push(LI), () => {
            this._events[II] = this._events[II].filter((II => II !== LI))
          }
        }
        emit(II, LI) {
          for (const eI of this._events[II] || []) eI(LI);
          for (const eI of this._events["*"] || []) eI(II, LI)
        }
        constructor() {
          this._events = {}
        }
      };
    const tu = jK("[SessionId]"),
      gu = 864e5;
    var Pu = class {
      on(II, LI) {
        return this._eventEmitter.on(II, LI)
      }
      constructor(II, LI, eI) {
        var AI;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new qu, this._sessionHasBeenIdleTooLong = (II, LI) => !(!le(II) || !le(LI)) && Math.abs(II - LI) > this.sessionTimeoutMs, !II.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === II.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = II.config, this._persistence = II.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = LI || eS, this._windowIdGenerator = eI || eS;
        const XI = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * te(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, tu.createLogger("session_idle_timeout_seconds"), 1800), II.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + XI + "_window_id", this._primary_window_exists_storage_key = "ph_" + XI + "_primary_window_exists", this._canUseSessionStorage()) {
          const II = wS._parse(this._window_id_storage_key),
            LI = wS._parse(this._primary_window_exists_storage_key);
          II && !LI ? this._windowId = II : wS._remove(this._window_id_storage_key), wS._set(this._primary_window_exists_storage_key, !0)
        }(null === (AI = this._config.bootstrap) || void 0 === AI ? void 0 : AI.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(II) {
        return we(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(II), this._sessionId && II(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((LI => LI !== II))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && wS._is_supported()
      }
      _setWindowId(II) {
        II !== this._windowId && (this._windowId = II, this._canUseSessionStorage() && wS._set(this._window_id_storage_key, II))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? wS._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(II) {
        const LI = this._lastPersistedActivityTimestamp;
        return !se(LI) && !se(II) && 5e3 > Math.abs(II - LI)
      }
      _setSessionId(II, LI, eI) {
        const AI = LI !== this._sessionActivityTimestamp,
          XI = !(II !== this._sessionId || eI !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = eI, this._sessionActivityTimestamp = LI, this._sessionId = II, XI && !AI || XI && this._isActivityChangeBelowGranularity(LI) || (this._lastPersistedActivityTimestamp = LI, this._persistence.register({
          [kI]: [LI, II, eI]
        }))
      }
      _useCrossTabRefreshHardening() {
        var II;
        const LI = null === (II = this._config) || void 0 === II ? void 0 : II.persistence_save_debounce_ms;
        return le(LI) && LI > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(kI) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var II;
        if (se(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, LI, eI] = this._getSessionId();
        LI === this._sessionId && eI === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [kI]: [this._sessionActivityTimestamp, null !== (II = this._sessionId) && void 0 !== II ? II : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [II] = this._getSessionId(), LI = le(II) ? II : 0, eI = le(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(LI, eI)
      }
      _isSessionIdleAfterCrossTabRefresh(II) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(II, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const II = this._persistence.props[kI];
        return pe(II) && 2 === II.length && II.push(II[0]), II || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const eI = (II => {
              const LI = II.replace(/-/g, "");
              if (32 !== LI.length) throw new Error("Not a valid UUID");
              if ("7" !== LI[12]) throw new Error("Not a UUIDv7");
              return parseInt(LI.substring(0, 12), 16)
            })(II);
            return eI > LI + 6e4 ? void tu.error("Bootstrap sessionID cannot be in the future") : eI
          } catch (II) {
            return void tu.error("Invalid sessionID in bootstrap", II)
          }
        }(II);
        return !we(eI) && (LI ? this._pendingBootstrapSession = {
          sessionId: II,
          sessionStartTimestamp: eI
        } : this._setSessionId(II, (new Date).getTime(), eI), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && PL && (PL.removeEventListener(rL, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && wS._remove(this._primary_window_exists_storage_key)
        }, tK(PL, rL, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const AI = LI || (new Date).getTime(),
          XI = this._sessionId;
        if (eI) this._lastCookieSyncTimestamp = AI;
        else if (se(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > AI || AI - this._lastCookieSyncTimestamp >= 1e3) {
          var aI, KI;
          null === (aI = (KI = this._persistence).syncCookieProperties) || void 0 === aI || aI.call(KI), this._lastCookieSyncTimestamp = AI
        }
        let [, SI, fI] = this._getSessionId();
        const GI = !we(XI) && SI !== XI,
          uI = this._freshestActivityTimestamp();
        let yI = this._getWindowId();
        const TI = this._pendingBootstrapSession,
          HI = !!TI && (TI.sessionStartTimestamp > AI + 6e4 || AI - TI.sessionStartTimestamp > gu),
          vI = TI ? HI : le(fI) && Math.abs(AI - fI) > gu;
        let cI = !1,
          JI = GI,
          BI = !SI || !!TI;
        const hI = SI;
        let pI = !BI && !II && this._sessionHasBeenIdleTooLong(AI, uI);
        if (pI && (pI = this._isSessionIdleAfterCrossTabRefresh(AI), pI || tu.info("cross-tab refresh kept the session alive", {
            sessionId: SI
          }), [, SI, fI] = this._getSessionId(), pI || (BI = !SI || !!TI)), BI || pI || vI) {
          JI = !1;
          const II = TI && !HI;
          SI = II ? TI.sessionId : this._sessionIdGenerator(), yI = this._windowIdGenerator(), tu.info("new session ID assigned", {
            sessionId: SI,
            windowId: yI,
            bootstrapped: !!II,
            changeReason: {
              noSessionId: BI,
              activityTimeout: pI,
              sessionPastMaximumLength: vI
            }
          }), fI = II ? TI.sessionStartTimestamp : AI, this._pendingBootstrapSession = void 0, cI = !0
        } else yI || (yI = this._windowIdGenerator(), cI = !0), JI = JI || SI !== hI, JI && (tu.info("adopted cross-tab session id", {
          sessionId: SI,
          windowId: yI
        }), cI = !0);
        const zI = le(uI) && II && !vI ? uI : AI,
          dI = le(fI) ? fI : (new Date).getTime();
        this._setWindowId(yI), this._setSessionId(SI, zI, dI), II || this._resetIdleTimer();
        const CI = {
          noSessionId: BI,
          activityTimeout: pI,
          sessionPastMaximumLength: vI,
          crossTabAdoption: JI
        };
        return cI && this._sessionIdChangedHandlers.forEach((II => II(SI, yI, CI))), {
          sessionId: SI,
          windowId: yI,
          sessionStartTimestamp: dI,
          changeReason: cI ? CI : void 0,
          lastActivityTimestamp: uI
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const II = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: II
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const bu = function(II, LI) {
      if (!II) return !1;
      const eI = II.userAgent;
      if (eI && qe(eI, LI)) return !0;
      try {
        const eI = null == II ? void 0 : II.userAgentData;
        if ((null == eI ? void 0 : eI.brands) && eI.brands.some((II => qe(null == II ? void 0 : II.brand, LI)))) return !0
      } catch (II) {}
      return !!II.webdriver
    };

    function ku() {
      return (ku = Ye((function*() {
        const II = null == kL ? void 0 : kL.userAgentData;
        if (null == II ? void 0 : II.getHighEntropyValues) try {
          const LI = yield II.getHighEntropyValues(["model"]), eI = null == LI ? void 0 : LI.model;
          return me(eI) && eI.length > 0 ? eI : void 0
        } catch (II) {
          return void ZK.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", II)
        }
      }))).apply(this, arguments)
    }

    function ou(II, LI) {
      let eI = `$survey_${LI}/${II.id}`;
      return II.current_iteration && II.current_iteration > 0 && (eI = `$survey_${LI}/${II.id}/${II.current_iteration}`), eI
    }

    function Iy(II) {
      var LI;
      return !!(null === (LI = II.conditions) || void 0 === LI || null === (LI = LI.events) || void 0 === LI || null === (LI = LI.values) || void 0 === LI ? void 0 : LI.length)
    }
    const Ly = (II, LI) => {
        if (!(II => {
            try {
              new RegExp(II)
            } catch (II) {
              return !1
            }
            return !0
          })(LI)) return !1;
        try {
          return new RegExp(LI).test(II)
        } catch (II) {
          return !1
        }
      },
      ey = II => II.toLowerCase(),
      Ay = {
        exact: (II, LI) => LI.some((LI => II.some((II => LI === II)))),
        is_not: (II, LI) => LI.every((LI => II.every((II => LI !== II)))),
        regex: (II, LI) => LI.some((LI => II.some((II => Ly(LI, II))))),
        not_regex: (II, LI) => LI.every((LI => II.every((II => !Ly(LI, II))))),
        icontains: (II, LI) => LI.map(ey).some((LI => II.map(ey).some((II => LI.includes(II))))),
        not_icontains: (II, LI) => LI.map(ey).every((LI => II.map(ey).every((II => !LI.includes(II))))),
        gt: (II, LI) => LI.some((LI => {
          const eI = parseFloat(LI);
          return !isNaN(eI) && II.some((II => eI > parseFloat(II)))
        })),
        lt: (II, LI) => LI.some((LI => {
          const eI = parseFloat(LI);
          return !isNaN(eI) && II.some((II => eI < parseFloat(II)))
        }))
      };

    function Xy(II, LI) {
      return !II || Object.entries(II).every((II => {
        let [eI, AI] = II;
        const XI = null == LI ? void 0 : LI[eI];
        if (null == XI) return !1;
        const aI = Ay[AI.operator];
        return !!aI && aI(AI.values.map(String), [String(XI)])
      }))
    }

    function ay(II, LI, eI) {
      return jf({
        distinct_id: II,
        userPropertiesToSet: LI,
        userPropertiesToSetOnce: eI
      })
    }
    const Ky = "custom",
      Sy = "i.posthog.com",
      fy = /^\/static\//,
      Gy = ["/s/", "/e/", "/i/"];
    var uy = class {
      constructor(II) {
        this._regionCache = {}, this.instance = II
      }
      get apiHost() {
        const II = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === II ? "https://us.i.posthog.com" : II
      }
      get flagsApiHost() {
        const II = this.instance.config.flags_api_host;
        return II ? II.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var II;
        let LI = null === (II = this.instance.config.ui_host) || void 0 === II ? void 0 : II.replace(/\/$/, "");
        return LI || (LI = this.apiHost.replace(`.${Sy}`, ".posthog.com")), "https://app.posthog.com" === LI ? "https://us.posthog.com" : LI
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Ky), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(II) {
        if (!fy.test(II)) return;
        const LI = this.instance.config.asset_host;
        return "string" == typeof LI && LI.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(II) {
        const LI = Qf(II);
        return LI ? LI.protocol + "//" + LI.host + LI.pathname : void 0
      }
      _prepareEndpoint(II, LI, eI) {
        if ("ui" === II) return eI;
        let AI = eI;
        const XI = this.instance.config.rewriteRequestPath;
        if (XI) {
          var aI;
          const II = (null === (aI = Qf(eI)) || void 0 === aI ? void 0 : aI.href) || eI;
          AI = XI(new URL(II)).toString()
        }
        if (XI && "api" === II && Gy.some((II => 0 === LI.indexOf(II)))) {
          const II = this._urlKey(AI);
          if (II) {
            const LI = this.apiHost;
            let eI = this._ingestionEndpoints;
            (null == eI ? void 0 : eI.apiHost) === LI && eI.rewriteRequestPath === XI || (eI = {
              apiHost: LI,
              rewriteRequestPath: XI,
              urls: new Set
            }, this._ingestionEndpoints = eI), eI.urls.add(II)
          }
        }
        return AI
      }
      isIngestionEndpoint(II) {
        const LI = this._ingestionEndpoints,
          eI = this._urlKey(II);
        return (null == LI ? void 0 : LI.apiHost) === this.apiHost && LI.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!eI && LI.urls.has(eI)
      }
      endpointFor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (LI && (LI = "/" === LI[0] ? LI : `/${LI}`), "ui" === II) return this._prepareEndpoint(II, LI, this.uiHost + LI);
        if ("flags" === II) return this._prepareEndpoint(II, LI, this.flagsApiHost + LI);
        if ("assets" === II) {
          const eI = this._staticAssetHostOverride(LI);
          if (eI) return this._prepareEndpoint(II, LI, `${eI}${LI}`)
        }
        if (this.region === Ky) return this._prepareEndpoint(II, LI, this.apiHost + LI);
        const eI = Sy + LI;
        switch (II) {
          case "assets":
            return this._prepareEndpoint(II, LI, `https://${this.region}-assets.${eI}`);
          case "api":
            return this._prepareEndpoint(II, LI, `https://${this.region}.${eI}`)
        }
      }
    };
    const yy = jK("[Surveys]"),
      Ty = II => {
        try {
          const LI = (II => ((II, LI) => `seenSurvey_${function(II){return II.current_iteration&&II.current_iteration>0?`${II.id}_${II.current_iteration}`:II.id}(LI)}`)(0, II))(II);
          if (localStorage.getItem(LI)) return;
          localStorage.setItem(LI, "true")
        } catch (II) {
          yy.error("Failed to persist survey seen state", II)
        }
      },
      Hy = [zG, CG, dG],
      vy = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: lG
      },
      cy = jK("[PostHog ExternalIntegrations]"),
      Jy = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var By = class {
      constructor(II) {
        this._instance = II
      }
      _loadScript(II, LI) {
        var eI, AI;
        null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (AI = eI.loadExternalDependency) || void 0 === AI || AI.call(eI, this._instance, II, (II => {
          if (II) return cy.error("failed to load script", II);
          LI()
        }))
      }
      startIfEnabledOrStop() {
        var II;
        for (const [XI, aI] of Object.entries(null !== (II = this._instance.config.integrations) && void 0 !== II ? II : {})) {
          var LI, eI, AI;
          aI && !(null === (LI = Se.__PosthogExtensions__) || void 0 === LI || null === (LI = LI.integrations) || void 0 === LI ? void 0 : LI[XI]) && this._loadScript(Jy[XI], (() => {
            var II;
            null === (II = Se.__PosthogExtensions__) || void 0 === II || null === (II = II.integrations) || void 0 === II || null === (II = II[XI]) || void 0 === II || II.start(this._instance)
          })), !aI && (null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (eI = eI.integrations) || void 0 === eI ? void 0 : eI[XI]) && (null === (AI = Se.__PosthogExtensions__) || void 0 === AI || null === (AI = AI.integrations) || void 0 === AI || null === (AI = AI[XI]) || void 0 === AI || AI.stop())
        }
      }
    };
    const hy = "autocapture",
      py = "featureFlags",
      zy = "logs",
      dy = "surveys";
    var Cy = class {
        constructor(II) {
          this._instance = II
        }
        initialize() {}
        get(II) {
          const LI = this._instance.persistence;
          if ("string" == typeof II) return null == LI ? void 0 : LI.get_property(II);
          const eI = {};
          for (const AI of II) {
            const II = null == LI ? void 0 : LI.get_property(AI);
            we(II) || (eI[AI] = II)
          }
          return eI
        }
        set(II, LI) {
          var eI;
          null === (eI = this._instance.persistence) || void 0 === eI || eI.register("string" == typeof II ? {
            [II]: LI
          } : II)
        }
        remove(II) {
          var LI;
          null === (LI = this._instance.persistence) || void 0 === LI || LI.unregister(II)
        }
      },
      wy = class {
        constructor(II) {
          this.instance = II, this._logger = ZK, this.kv = new Cy(II), this.onEvent = II => DG(this.instance._addCaptureHook(((LI, eI) => {
            if (eI) try {
              II({
                event: LI,
                properties: eI.properties
              })
            } catch (II) {
              this._logger.error("Browser extension event listener failed", II)
            }
          }))), this.onRemoteConfig = II => {
            const LI = LI => {
                try {
                  II(LI)
                } catch (II) {
                  this._logger.error("Browser extension remote config listener failed", II)
                }
              },
              eI = this.instance._internalEventEmitter.on("extensionsRemoteConfig", LI);
            return this.instance._lastRemoteConfig && LI(this.instance._lastRemoteConfig), DG(eI)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var II;
          return null !== (II = this.instance.get_property("$device_id")) && void 0 !== II ? II : this.distinctId
        }
        get deviceId() {
          const II = this.instance.get_property(mI);
          return "string" == typeof II ? II : void 0
        }
        get library() {
          return {
            name: aI.LIB_NAME,
            version: aI.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var II, LI;
          return null !== (II = null === (LI = this.instance.persistence) || void 0 === LI ? void 0 : LI.get_initial_props()) && void 0 !== II ? II : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var II, LI, eI, AI, XI;
            const aI = null === (II = this.instance.sessionManager) || void 0 === II ? void 0 : II.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (LI = null == aI ? void 0 : aI.sessionId) && void 0 !== LI ? LI : "",
              windowId: null !== (eI = null == aI ? void 0 : aI.windowId) && void 0 !== eI ? eI : "",
              sessionStartTimestamp: null !== (AI = null == aI ? void 0 : aI.sessionStartTimestamp) && void 0 !== AI ? AI : 0,
              lastActivityTimestamp: null !== (XI = null == aI ? void 0 : aI.lastActivityTimestamp) && void 0 !== XI ? XI : 0
            }
          } catch (II) {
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
          return ze(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(II) {
          let LI;
          switch (II) {
            case py:
            case "featureFlagsCommon":
              LI = this.instance.featureFlags;
              break;
            case zy:
              LI = this.instance.logs;
              break;
            case dy:
              LI = this.instance.surveys;
              break;
            case hy:
              LI = this.instance.autocapture
          }
          return LI
        }
        capture(II, LI, eI) {
          eI ? this.instance.capture(II, LI, {
            timestamp: eI.timestamp,
            uuid: eI.uuid,
            $set: eI.set,
            $set_once: eI.setOnce
          }) : this.instance.capture(II, LI)
        }
        registerDynamicEventProperties(II) {
          return DG(this.instance._registerExtensionEventProperties(II))
        }
        sendRequest(II) {
          var LI = this;
          return Ye((function*(II) {
            let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var AI;
            const XI = null !== (AI = eI.target) && void 0 !== AI ? AI : "api",
              aI = LI.instance.requestRouter.endpointFor(XI, II),
              KI = "api" === XI && "/i/v1/logs" === II,
              SI = {
                method: eI.method,
                url: eI.query ? mu(aI, eI.query) : aI,
                data: eI.body,
                headers: eI.headers,
                timeout: eI.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: eI.transport,
                compression: eI.compression,
                compressionFallback: "flags" === eI.target && "best-available" === eI.compression ? Ge.Base64 : void 0,
                timestampMode: eI.sentAt
              };
            return KI && (SI.batchKey = "logs"), "sendBeacon" === eI.transport ? (LI.instance._send_request(SI), {
              statusCode: 202
            }) : new Promise((II => {
              SI.callback = II, LI.instance._send_request(SI)
            }))
          })).apply(this, arguments)
        }
      };
    const my = {};
    let Uy = 0;
    const sy = () => {},
      Wy = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Fy = "Surveys module not available",
      ly = "sanitize_properties is deprecated. Use before_send instead",
      ny = "Invalid value for property_denylist config: ",
      Dy = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Oy = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      My = II => "$" === II.charAt(0) && !Te(Oy, II),
      Ny = /^[A-Za-z0-9_-]{1,400}$/,
      Zy = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      jy = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Qy = ["token", "distinct_id", sL],
      iy = "posthog",
      Vy = II => {
        const LI = {};
        return II && "unset" !== II ? ("2025-11-30" > II || (LI.strictMinimumDuration = !0), "2026-05-30" > II || (LI.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > II || (LI.streamNetworkBody = !0), "2026-08-30" > II || (LI.captureJsonLd = !0), LI) : LI
      },
      Ey = II => {
        var LI;
        return hX({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: qK(null == oL ? void 0 : oL.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: sy,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != II ? II : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Ie && me(null == Ie ? void 0 : Ie.search) && -1 !== Ie.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == PL || null === (LI = PL.location) || void 0 === LI ? void 0 : LI.protocol),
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
          on_request_error(II) {
            ZK.error("Bad HTTP status: " + II.statusCode + " " + II.text)
          },
          get_device_id: II => II,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: YL,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: sy
        }, (II => ({
          rageclick: II && II >= "2026-05-30" ? {
            content_ignorelist: rS,
            ignore_text_selection: !0
          } : !II || "2025-11-30" > II || {
            content_ignorelist: !0
          },
          capture_pageview: !II || "2025-05-24" > II || "history_change",
          session_recording: Vy(II),
          external_scripts_inject_target: II && II >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: II && II >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: II && II >= "2026-05-30" ? 250 : 0,
          split_storage: !(!II || "2026-05-30" > II),
          detect_google_search_app: !(!II || "2026-05-30" > II),
          disable_capture_url_hashes: !(!II || "2026-06-25" > II),
          cookieWinsOnConflict: !(!II || "unset" === II || "2026-08-29" > II)
        }))(II))
      },
      xy = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Yy = II => {
        const LI = {};
        for (const [XI, aI] of xy) we(II[XI]) || (LI[aI] = II[XI]);
        const eI = VK({}, LI, II),
          AI = II.__preview_external_dependency_versioned_paths;
        return we(AI) || (we(II.strict_script_versioning) && (eI.strict_script_versioning = !!AI), me(AI) && we(II.asset_host) && (eI.asset_host = AI)), pe(II.property_blacklist) && (we(II.property_denylist) ? eI.property_denylist = II.property_blacklist : pe(II.property_denylist) ? eI.property_denylist = [...II.property_blacklist, ...II.property_denylist] : ZK.error(ny + II.property_denylist)), eI
      };
    var ry = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(II) {
          ZK.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = II
        }
      },
      Ry = class II {
        _removeExtension(II) {
          if (!II) return;
          const LI = this._extensions.indexOf(II); - 1 !== LI && this._extensions.splice(LI, 1)
        }
        _replaceExtension(II, LI) {
          var eI;
          return this._removeExtension(II), this._extensions.push(LI), null === (eI = LI.initialize) || void 0 === eI || eI.call(LI), LI
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const II = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!II && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let LI, eI, AI;
          II ? (LI = `persistence is set to '${this.config.persistence}'`, eI = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", AI = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (LI = "persistence is disabled (disable_persistence is true)", eI = "on every page load", AI = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${LI} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${eI}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${AI}`)
        }
        _syncCookielessIdentity() {
          const II = this.persistence;
          if (!II || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || II.load(!0);
          const LI = this.get_distinct_id();
          if (!LI || "$posthog_cookieless" === LI) {
            const LI = this.config.get_device_id(eS());
            this.register({
              distinct_id: LI,
              $device_id: LI
            }), II.set_property(hL, EL)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var II, LI;
          return null !== (II = null === (LI = this.featureFlags) || void 0 === LI ? void 0 : LI.hasLoadedFlags) && void 0 !== II && II
        }
        get flagsEndpointWasHit() {
          var II, LI;
          return null !== (II = null === (LI = this.featureFlags) || void 0 === LI ? void 0 : LI.hasLoadedFlags) && void 0 !== II && II
        }
        constructor() {
          var LI;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new ry, this._personProcessingSetOncePropertiesSent = !1, this.version = aI.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new qu, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Ey(), this.SentryIntegration = sf, this.sentryIntegration = II => function(II, LI) {
            const eI = Uf(II, LI);
            return {
              name: mf,
              processEvent: II => eI(II)
            }
          }(this, II), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Yu(this), this.pageViewManager = new Wf(this), this.rateLimiter = new jG(this), this.requestRouter = new uy(this), this.consent = new mS(this), this.externalIntegrations = new By(this);
          const eI = null !== (LI = II.__defaultExtensionClasses) && void 0 !== LI ? LI : {};
          this.featureFlags = eI.featureFlags && new eI.featureFlags(this), this.toolbar = eI.toolbar && new eI.toolbar(this), this.surveys = eI.surveys && new eI.surveys(this), this.conversations = eI.conversations && new eI.conversations(this), this.logs = eI.logs && new eI.logs(this), this.metrics = eI.metrics && new eI.metrics(this), this.experiments = eI.experiments && new eI.experiments(this), this.exceptions = eI.exceptions && new eI.exceptions(this), this.people = {
            set: (II, LI, eI) => {
              const AI = me(II) ? {
                [II]: LI
              } : II;
              this.setPersonProperties(AI), null == eI || eI({})
            },
            set_once: (II, LI, eI) => {
              const AI = me(II) ? {
                [II]: LI
              } : II;
              this.setPersonProperties(void 0, AI), null == eI || eI({})
            }
          }, this.on("eventCaptured", (II => ZK.info(`send "${null==II?void 0:II.event}"`, II)))
        }
        init(LI, eI, AI) {
          if (AI && AI !== iy) {
            var XI;
            const aI = null !== (XI = my[AI]) && void 0 !== XI ? XI : new II;
            return aI._init(LI, eI, AI), my[AI] = aI, my[iy][AI] = aI, aI
          }
          return this._init(LI, eI, AI)
        }
        _init(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eI = arguments.length > 2 ? arguments[2] : void 0;
          var AI, XI, KI;
          const SI = me(II) ? II.trim() : "";
          if (!SI) return ZK.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var fI;
          if (this.__loaded) return SI !== (null === (fI = this.config) || void 0 === fI ? void 0 : fI.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${SI}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Ey(LI.defaults), LI.debug = this._checkLocalStorageForDebug(LI.debug), this._originalUserConfig = LI, this._triggered_notifs = [], LI.person_profiles ? this._initialPersonProfilesConfig = LI.person_profiles : LI.process_person && (this._initialPersonProfilesConfig = LI.process_person);
          const GI = Ey(LI.defaults),
            uI = Yy(LI),
            yI = VK({}, GI, uI, {
              name: eI,
              token: SI
            });
          de(GI.rageclick) && de(uI.rageclick) && (yI.rageclick = VK({}, GI.rageclick, uI.rageclick)), de(GI.session_recording) && de(uI.session_recording) && (yI.session_recording = VK({}, GI.session_recording, uI.session_recording)), this.set_config(yI), this.config.on_xhr_error && ZK.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = LI.disable_compression ? void 0 : BG.GZipJS;
          const TI = this._is_persistence_disabled(),
            HI = !this._inCookielessMode();
          if (this.persistence = new JG(this.config, TI, !0, HI), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new JG(hX(hX({}, this.config), {}, {
              persistence: "sessionStorage"
            }), TI, !1, HI), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !TI && wS._is_supported()) {
            const II = wS._parse(this._sessionRegisteredPropertiesStorageKey);
            pe(II) && II.forEach((II => {
              me(II) && this._sessionRegisteredPropKeys.add(II)
            }))
          } else wS._remove(this._sessionRegisteredPropertiesStorageKey);
          const vI = hX({}, this.persistence.props),
            cI = hX({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Vu(((II, LI) => this._send_retriable_request(II, LI)), this.config.request_queue_config), this._retryQueue = new xu(this), this.__request_queue = [];
          const JI = this._inCookielessMode();
          JI || (this.sessionManager = new Pu(this), this.sessionPropsManager = new Ru(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((II, LI, eI) => {
            ((null == eI ? void 0 : eI.activityTimeout) || (null == eI ? void 0 : eI.sessionPastMaximumLength) || (null == eI ? void 0 : eI.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (ZK.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(JI)
          }), 0)) : (ZK.info("Initializing extensions synchronously"), this._initExtensions(JI)), aI.DEBUG = aI.DEBUG || this.config.debug, aI.DEBUG && ZK.info("Starting in debug mode", {
            this: this,
            config: LI,
            thisC: hX({}, this.config),
            p: vI,
            s: cI
          }), this.config.identity_distinct_id && !(null === (AI = LI.bootstrap) || void 0 === AI ? void 0 : AI.distinctID) && (LI.bootstrap = hX(hX({}, LI.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const BI = null === (XI = LI.bootstrap) || void 0 === XI ? void 0 : XI.distinctID;
          if (this._hasStableInitialDistinctId = !!BI && !Ue(BI), null === (KI = LI.bootstrap) || void 0 === KI ? void 0 : KI.distinctID) {
            const II = LI.bootstrap.distinctID,
              eI = this.get_distinct_id(),
              AI = this.persistence.get_property(hL);
            if (LI.bootstrap.isIdentifiedID && null != eI && eI !== II && "anonymous" === AI) this.identify(II);
            else if (LI.bootstrap.isIdentifiedID && null != eI && eI !== II && "identified" === AI) ZK.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const eI = this.config.get_device_id(eS()),
                AI = LI.bootstrap.isIdentifiedID ? eI : II;
              this.persistence.set_property(hL, LI.bootstrap.isIdentifiedID ? xL : EL), this.register({
                distinct_id: II,
                $device_id: AI
              })
            }
          }
          if (JI) this.register_once({
            distinct_id: UL,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const II = this.config.get_device_id(eS());
            this.register_once({
              distinct_id: II,
              $device_id: II
            }, ""), this.persistence.set_property(hL, EL)
          }
          return tK(PL, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), tK(PL, "pageshow", (() => {
            var II;
            this._isPageUnloading = !1, this._isShutdown || null === (II = this._retryQueue) || void 0 === II || II.resume()
          })), LI.segment ? wf(this, (() => this._loaded())) : this._loaded(), ze(this.config._onCapture) && this.config._onCapture !== sy && (ZK.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (II => this.config._onCapture(II.event, II)))), this.config.ip && ZK.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return ku.apply(this, arguments)
          }().then((II => {
            II && this.register({
              [UI]: II
            })
          })).catch(sy), this
        }
        _isSharedExtension(II) {
          const LI = II;
          return me(LI.name) && ze(LI.setup)
        }
        _enrollExtension(II, LI) {
          var eI = this;
          this._isSharedExtension(II) ? LI.push(Ye((function*() {
            try {
              yield II.setup(eI._getBrowserClientAdapter())
            } catch (eI) {
              ZK.error(`Failed to set up extension "${II.name}"`, eI);
              try {
                var LI;
                yield null === (LI = II.dispose) || void 0 === LI ? void 0 : LI.call(II)
              } catch (LI) {
                ZK.error(`Failed to dispose extension "${II.name}"`, LI)
              }
            }
          }))) : this._extensions.push(II)
        }
        _enrollFeatureFlags() {
          var LI, eI, AI, XI = this;
          const aI = null !== (LI = null === (eI = this.config.__extensionClasses) || void 0 === eI ? void 0 : eI.featureFlags) && void 0 !== LI ? LI : null === (AI = II.__defaultExtensionClasses) || void 0 === AI ? void 0 : AI.featureFlags;
          var KI, SI, fI;
          if (aI)
            if (this.featureFlags && this.featureFlags instanceof aI || (null === (KI = this._featureFlagsReloadingUnsubscribe) || void 0 === KI || KI.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new aI(this)), ze(this.featureFlags.onReloading) && ze(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const II = this.featureFlags;
                Ye((function*() {
                  try {
                    yield II.setup(XI._getBrowserClientAdapter())
                  } catch (LI) {
                    ZK.error("Failed to set up feature flags", LI);
                    const AI = XI._featureFlagsReloadingUnsubscribe;
                    XI._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == AI || AI()
                    } catch (II) {
                      ZK.error("Failed to unsubscribe feature flag reloading", II)
                    }
                    try {
                      yield II.dispose()
                    } catch (II) {
                      ZK.error("Failed to dispose feature flags", II)
                    }
                  }
                }))()
              }
            } else null === (SI = (fI = this.featureFlags).initialize) || void 0 === SI || SI.call(fI)
        }
        _initExtensions(LI) {
          const eI = performance.now(),
            AI = hX(hX({}, II.__defaultExtensionClasses), this.config.__extensionClasses),
            XI = [];
          var aI, KI, SI, fI, GI, uI, yI, TI;
          AI.exceptions && this._extensions.push(this.exceptions = null !== (aI = this.exceptions) && void 0 !== aI ? aI : new AI.exceptions(this)), AI.historyAutocapture && this._extensions.push(this.historyAutocapture = new AI.historyAutocapture(this)), AI.tracingHeaders && this._extensions.push(this.tracingHeaders = new AI.tracingHeaders(this)), AI.siteApps && this._extensions.push(this.siteApps = new AI.siteApps(this)), AI.sessionRecording && !LI && this._extensions.push(this.sessionRecording = new AI.sessionRecording(this)), this.config.disable_scroll_properties || XI.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), AI.autocapture && this._enrollExtension(this.autocapture = new AI.autocapture(this), XI), AI.surveys && this._enrollExtension(this.surveys = null !== (KI = this.surveys) && void 0 !== KI ? KI : new AI.surveys(this), XI), AI.logs && this._enrollExtension(this.logs = null !== (SI = this.logs) && void 0 !== SI ? SI : new AI.logs(this), XI), AI.metrics && this._extensions.push(this.metrics = null !== (fI = this.metrics) && void 0 !== fI ? fI : new AI.metrics(this)), AI.conversations && this._extensions.push(this.conversations = null !== (GI = this.conversations) && void 0 !== GI ? GI : new AI.conversations(this)), AI.productTours && this._extensions.push(this.productTours = new AI.productTours(this)), AI.heatmaps && this._extensions.push(this.heatmaps = new AI.heatmaps(this)), AI.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new AI.webVitalsAutocapture(this)), AI.exceptionObserver && this._extensions.push(this.exceptionObserver = new AI.exceptionObserver(this)), AI.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new AI.deadClicksAutocapture(this, zf)), AI.toolbar && this._extensions.push(this.toolbar = null !== (uI = this.toolbar) && void 0 !== uI ? uI : new AI.toolbar(this)), AI.experiments && this._extensions.push(this.experiments = null !== (yI = this.experiments) && void 0 !== yI ? yI : new AI.experiments(this)), AI.webMCP && this._extensions.push(this.webMCP = null !== (TI = this.webMCP) && void 0 !== TI ? TI : new AI.webMCP(this)), this._extensions.forEach((II => {
            II.initialize && XI.push((() => {
              var LI;
              null === (LI = II.initialize) || void 0 === LI || LI.call(II)
            }))
          })), XI.push((() => {
            if (this._pendingRemoteConfig) {
              const II = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((LI => {
                var eI;
                return null === (eI = LI.onRemoteConfig) || void 0 === eI ? void 0 : eI.call(LI, II)
              }))
            }
          })), this._processInitTaskQueue(XI, eI)
        }
        _processInitTaskQueue(II, LI) {
          for (; II.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - LI >= 30 && II.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(II, LI)
            }), 0));
            const eI = II.shift();
            if (eI) try {
              eI()
            } catch (II) {
              ZK.error("Error initializing extension:", II)
            }
          }
          const eI = Math.round(performance.now() - LI);
          this.register_for_session({
            [WL]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [FL]: eI
          }), this.config.__preview_deferred_init_extensions && ZK.info(`PostHog extensions initialized (${eI}ms)`)
        }
        _onRemoteConfig(II) {
          if (!oL || !oL.body) return ZK.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(II)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = II), this._lastRemoteConfig = II, this.compression = void 0, II.ok) {
            var LI;
            const eI = II.config;
            eI.supportedCompression && !this.config.disable_compression && (this.compression = Te(eI.supportedCompression, BG.GZipJS) ? BG.GZipJS : Te(eI.supportedCompression, BG.Base64) ? BG.Base64 : void 0), (null === (LI = eI.analytics) || void 0 === LI ? void 0 : LI.endpoint) && (this.analyticsDefaultEndpoint = eI.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : YL
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", II), this._extensions.forEach((LI => {
            var eI;
            return null === (eI = LI.onRemoteConfig) || void 0 === eI ? void 0 : eI.call(LI, II)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (II) {
            ZK.critical("`loaded` function failed", II)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Ie ? void 0 : Ie.hostname)) {
            const II = Ie.hostname,
              LI = this.config.internal_or_test_user_hostname;
            ("string" == typeof LI ? II === LI : LI.test(II)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new iG(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var II;
          this.is_capturing() && this.config.request_batching && (null === (II = this._requestQueue) || void 0 === II || II.enable())
        }
        _dom_loaded() {
          this.is_capturing() && QK(this.__request_queue, (II => this._send_retriable_request(II))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var II, LI, eI, AI, XI, aI;
          this._isPageUnloading = !0, null === (II = this.surveys) || void 0 === II || null === (LI = II.handlePageUnload) || void 0 === LI || LI.call(II), null === (eI = this.metrics) || void 0 === eI || eI.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(qL), null === (AI = this.logs) || void 0 === AI || AI.flushLogs("sendBeacon"), null === (XI = this._requestQueue) || void 0 === XI || XI.unload(), null === (aI = this._retryQueue) || void 0 === aI || aI.unload()) : this._shouldCapturePageleave() && this.capture(qL, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(II) {
          iu(this, II)
        }
        _send_retriable_request(II, LI) {
          this._retryQueue ? this._retryQueue.retriableRequest(II, LI) : this._send_request(LI ? hX(hX({}, II), {}, {
            transport: LI
          }) : II)
        }
        _execute_array(II) {
          Uy++;
          try {
            let LI;
            const eI = [],
              AI = [],
              XI = [];
            QK(II, (II => {
              if (II)
                if (LI = II[0], pe(LI)) XI.push(II);
                else if (ze(II)) try {
                II.call(this)
              } catch (LI) {
                ZK.error("Error executing queued PostHog call", II, LI)
              } else pe(II) && "alias" === LI ? eI.push(II) : pe(II) && -1 !== LI.indexOf("capture") && ze(this[LI]) ? XI.push(II) : AI.push(II)
            }));
            const aI = function(II, LI) {
              QK(II, (function(II) {
                try {
                  if (pe(II[0])) {
                    let eI = LI;
                    iK(II, (function(II) {
                      eI = eI[II[0]].apply(eI, II.slice(1))
                    }))
                  } else LI[II[0]].apply(LI, II.slice(1))
                } catch (LI) {
                  ZK.error("Error executing queued PostHog call", II, LI)
                }
              }))
            };
            aI(eI, this), aI(AI, this), aI(XI, this)
          } finally {
            Uy--
          }
        }
        push(LI) {
          if (Uy > 0 && pe(LI) && me(LI[0])) {
            const eI = II.prototype[LI[0]];
            ze(eI) && eI.apply(this, LI.slice(1))
          } else this._execute_array([LI])
        }
        get _facebookClickIdChannel() {
          return {
            property: FI,
            persistenceKey: lI,
            cookieName: "_fbc",
            pattern: Zy,
            register: (II, LI) => {
              var eI;
              return null === (eI = this.persistence) || void 0 === eI ? void 0 : eI.register({
                [lI]: {
                  value: II,
                  delivered: LI
                }
              })
            },
            unregister: () => {
              var II;
              return null === (II = this.persistence) || void 0 === II ? void 0 : II.unregister(lI)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: nI,
            persistenceKey: DI,
            cookieName: "_fbp",
            pattern: jy,
            register: (II, LI) => {
              var eI;
              return null === (eI = this.persistence) || void 0 === eI ? void 0 : eI.register({
                [DI]: {
                  value: II,
                  delivered: LI
                }
              })
            },
            unregister: () => {
              var II;
              return null === (II = this.persistence) || void 0 === II ? void 0 : II.unregister(DI)
            }
          }
        }
        _getPersistedMetaIdentifier(II) {
          var LI;
          const eI = null === (LI = this.persistence) || void 0 === LI ? void 0 : LI.get_property(II.persistenceKey);
          return me(eI) && II.pattern.test(eI) ? {
            value: eI,
            delivered: !1
          } : de(eI) && me(eI.value) && II.pattern.test(eI.value) ? {
            value: eI.value,
            delivered: !0 === eI.delivered
          } : void 0
        }
        _storeMetaIdentifier(II, LI, eI) {
          return LI === (null == eI ? void 0 : eI.value) ? {
            value: LI,
            pending: !eI.delivered
          } : (II.register(LI, !1), {
            value: LI,
            pending: !0
          })
        }
        _readMetaCookie(II) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const LI = PK(II.cookieName);
          return me(LI) && II.pattern.test(LI) ? LI : void 0
        }
        _updateFacebookClickId(II, LI, eI, AI) {
          if (!this.persistence) return;
          const XI = this._facebookClickIdChannel;
          this.persistence.refreshKey(XI.persistenceKey);
          const aI = this._getPersistedMetaIdentifier(XI);
          if (AI) return void XI.unregister();
          if (eI) return me(LI) && Zy.test(LI) ? this._storeMetaIdentifier(XI, LI, aI) : void XI.unregister();
          const KI = me(II) && Ny.test(II) ? II : void 0,
            SI = this._readMetaCookie(XI);
          return SI && ((II, LI, eI) => {
            const AI = II.split(".");
            if (LI) return AI[3] === LI;
            if (!eI) return !0;
            const XI = eI.value.split(".");
            return AI[3] === XI[3] || Number(AI[2]) > Number(XI[2])
          })(SI, KI, aI) ? this._storeMetaIdentifier(XI, SI, aI) : KI ? (null == aI ? void 0 : aI.value.split(".")[3]) === KI ? {
            value: aI.value,
            pending: !aI.delivered
          } : this._storeMetaIdentifier(XI, `fb.1.${Date.now()}.${KI}`, aI) : aI ? {
            value: aI.value,
            pending: !aI.delivered
          } : void 0
        }
        _updateFacebookBrowserId(II, LI, eI) {
          if (!this.persistence) return;
          const AI = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(AI.persistenceKey);
          const XI = this._getPersistedMetaIdentifier(AI);
          if (eI) return void AI.unregister();
          if (LI) return me(II) && jy.test(II) ? this._storeMetaIdentifier(AI, II, XI) : void AI.unregister();
          const aI = this._readMetaCookie(AI);
          return aI ? this._storeMetaIdentifier(AI, aI, XI) : XI ? {
            value: XI.value,
            pending: !XI.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(II, LI) {
          if (!this.persistence) return;
          this.persistence.refreshKey(II.persistenceKey);
          const eI = this._getPersistedMetaIdentifier(II);
          (null == eI ? void 0 : eI.value) !== LI || eI.delivered || II.register(LI, !0)
        }
        capture(II, LI, eI) {
          var AI, XI;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void ZK.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (we(II) || !me(II)) return void ZK.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === II && this._inCookielessMode()) return;
          const aI = !this.config.opt_out_useragent_filter && this._is_bot();
          if (aI && !this.config.__preview_capture_bot_pageviews) return;
          const KI = (null == eI ? void 0 : eI.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == KI ? void 0 : KI.isRateLimited) return void ZK.critical("This capture call is ignored due to client rate limiting.");
          let SI;
          (null == LI ? void 0 : LI.$current_url) && !me(null == LI ? void 0 : LI.$current_url) && (ZK.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == LI || delete LI.$current_url), "$exception" !== II || (null == eI ? void 0 : eI._originatedFromCaptureException) || ZK.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (SI = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const fI = new Date,
            GI = (null == eI ? void 0 : eI.timestamp) || fI,
            uI = fX(null == eI ? void 0 : eI.uuid, eS);
          let yI = {
            uuid: uI,
            event: II,
            properties: this.calculateEventProperties(II, LI || {}, GI, uI)
          };
          "$pageview" === II && this.config.__preview_capture_bot_pageviews && aI && (yI.event = "$bot_pageview", yI.properties.$browser_type = "bot"), KI && (yI.properties.$lib_rate_limit_remaining_tokens = KI.remainingTokens);
          const TI = "$feature_flag_called" === II && !1 === yI.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == eI ? void 0 : eI.$set) && !TI && (yI.$set = null == eI ? void 0 : eI.$set);
          const HI = de(null == LI ? void 0 : LI.$set) ? LI.$set : void 0,
            vI = pe(null == LI ? void 0 : LI.$unset) ? LI.$unset : [],
            cI = (null == eI ? void 0 : eI.$unset) || [],
            JI = II => {
              var LI;
              const AI = !!(null == eI ? void 0 : eI.$set) && II in eI.$set;
              return {
                hasProvided: AI || !!HI && II in HI,
                provided: AI ? null == eI || null === (LI = eI.$set) || void 0 === LI ? void 0 : LI[II] : null == HI ? void 0 : HI[II],
                unset: -1 !== vI.indexOf(II) || -1 !== cI.indexOf(II)
              }
            },
            BI = JI(FI),
            hI = JI(nI),
            pI = [{
              channel: this._facebookClickIdChannel,
              hasProvided: BI.hasProvided,
              update: this._updateFacebookClickId(null == SI ? void 0 : SI.fbclid, BI.provided, BI.hasProvided, BI.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: hI.hasProvided,
              update: this._updateFacebookBrowserId(hI.provided, hI.hasProvided, hI.unset)
            }];
          for (const {
              channel: FI,
              hasProvided: nI,
              update: DI
            }
            of pI) DI && !0 === yI.properties.$process_person_profile && DI.pending && !nI && !TI && (yI.$set = hX({
            [FI.property]: DI.value
          }, yI.$set));
          const zI = null == eI ? void 0 : eI.$unset;
          zI && (yI.$unset = zI);
          const dI = TI ? void 0 : this._calculate_set_once_properties(null == eI ? void 0 : eI.$set_once, II !== gL, II === tL);
          if (dI && (yI.$set_once = dI), (null == eI ? void 0 : eI._noTruncate) || (CI = this.config.properties_string_max_length, yI = function(II, LI) {
              const eI = new Set;
              return function II(AI, XI) {
                if (AI !== Object(AI)) return LI ? LI(AI) : AI;
                if (eI.has(AI)) return;
                let aI;
                if (eI.add(AI), pe(AI)) aI = [], QK(AI, (LI => {
                  aI.push(II(LI))
                }));
                else {
                  const LI = {};
                  iK(Ze(AI) ? rK(AI) : AI, ((AI, XI) => {
                    eI.has(AI) || (LI[XI] = II(AI, XI))
                  })), aI = LI
                }
                return aI
              }(II)
            }(yI, (II => me(II) ? II.slice(0, CI) : II))), yI.timestamp = GI, we(null == eI ? void 0 : eI.timestamp) || (yI.properties.$event_time_override_provided = !0, yI.properties.$event_time_override_system_time = fI), TI && (yI.properties = function(II) {
              let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const eI = {},
                AI = LI => {
                  void 0 !== II[LI] && (eI[LI] = II[LI])
                };
              return ca.forEach(AI), LI.forEach(AI), eI
            }(yI.properties, Qy)), II === mG || II === UG) {
            const eI = null == LI ? void 0 : LI[sG],
              AI = null == LI ? void 0 : LI[WG];
            Ty({
              id: eI,
              current_iteration: AI
            }), yI.$set = hX(hX({}, yI.$set), {}, {
              [ou({
                id: eI,
                current_iteration: AI
              }, II === UG ? "responded" : "dismissed")]: !0
            })
          } else II === wG && (yI.$set = hX(hX({}, yI.$set), {}, {
            [FG]: (new Date).toISOString()
          }));
          var CI;
          if (II === OG) {
            const II = null == LI ? void 0 : LI[NG];
            II && (yI.$set = hX(hX({}, yI.$set), {}, {
              [`${MG}/${II}`]: (new Date).toISOString()
            }))
          }
          const wI = hX(hX({}, yI.properties.$set), yI.$set);
          if (Ce(wI) || this.setPersonPropertiesForFlags(wI), !We(this.config.before_send)) {
            const II = this._runBeforeSend(yI);
            if (!II) return;
            yI = II, yI.uuid = fX(yI.uuid, eS)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && My(II) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const mI = pI.filter((II => {
            let {
              channel: LI,
              update: eI
            } = II;
            var AI, XI, aI;
            const KI = null !== (AI = null === (XI = yI.$set) || void 0 === XI ? void 0 : XI[LI.property]) && void 0 !== AI ? AI : de(null === (aI = yI.properties) || void 0 === aI ? void 0 : aI.$set) ? yI.properties.$set[LI.property] : void 0;
            return (null == eI ? void 0 : eI.pending) && KI === eI.value
          }));
          this._internalEventEmitter.emit("eventCaptured", yI);
          const UI = null !== (AI = null == eI ? void 0 : eI._url) && void 0 !== AI ? AI : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            sI = "recordings" === (null == eI ? void 0 : eI._batchKey) || /\/s\/(?:\?|$)/.test(UI),
            WI = hX(hX(hX({
              method: "POST",
              url: UI,
              data: yI,
              compression: "best-available",
              preferSyncCompression: null == eI ? void 0 : eI.send_instantly,
              timestampMode: sI ? "body" : "capture-body",
              batchKey: null == eI ? void 0 : eI._batchKey
            }, sI && (null === (XI = yI.properties) || void 0 === XI ? void 0 : XI.$session_id) ? {
              batchGroup: yI.properties.$session_id + (yI.properties.$window_id ? `-${yI.properties.$window_id}` : "")
            } : {}), (null == eI ? void 0 : eI.transport) ? {
              transport: eI.transport
            } : {}), mI.length ? {
              fireCallbackOnDrop: !0,
              callback: II => {
                if (II.statusCode >= 200 && 300 > II.statusCode)
                  for (const {
                      channel: LI,
                      update: eI
                    }
                    of mI) this._markMetaIdentifierDelivered(LI, eI.value)
              }
            } : {});
          if (!this.config.request_batching || eI && !(null == eI ? void 0 : eI._batchKey) || (null == eI ? void 0 : eI.send_instantly)) {
            var lI;
            let II;
            !WI.transport && !WI.callback && Ce(null !== (lI = this.config.request_headers) && void 0 !== lI ? lI : {}) && this._isPageUnloading && (II = "sendBeacon"), this._send_retriable_request(WI, II)
          } else this._requestQueue.enqueue(WI);
          return yI
        }
        _addCaptureHook(II) {
          return this.on("eventCaptured", (LI => II(LI.event, LI)))
        }
        getExtension(II) {
          var LI;
          return null === (LI = this._browserClientAdapter) || void 0 === LI ? void 0 : LI.getExtension(II)
        }
        _getBrowserClientAdapter() {
          var II;
          return null !== (II = this._browserClientAdapter) && void 0 !== II ? II : this._browserClientAdapter = new wy(this)
        }
        _registerExtensionEventProperties(II) {
          this._extensionEventPropertyProducers.push(II);
          let LI = !0;
          return () => {
            if (!LI) return;
            LI = !1;
            const eI = this._extensionEventPropertyProducers.indexOf(II); - 1 !== eI && this._extensionEventPropertyProducers.splice(eI, 1)
          }
        }
        _processCookieIdentityChange() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var LI, eI, AI;
          return !!(null === (LI = this.persistence) || void 0 === LI ? void 0 : LI.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (AI = this.sessionPersistence) || void 0 === AI || AI.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (eI = this.featureFlags) || void 0 === eI || eI.reset(), II && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(II, LI, eI, AI, aI) {
          if (eI = eI || new Date, !this.persistence || !this.sessionPersistence) return LI;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const KI = aI ? void 0 : this.persistence.remove_event_timer(II);
          let SI = hX({}, LI);
          if (SI.token = this.config.token, SI.$config_defaults = this.config.defaults, this._inCookielessMode() && (SI[sL] = !0), "$snapshot" === II) {
            const II = hX(hX({}, this.persistence.properties()), this.sessionPersistence.properties());
            return SI.distinct_id = II.distinct_id, (!me(SI.distinct_id) && !Fe(SI.distinct_id) || Ue(SI.distinct_id)) && ZK.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), SI
          }
          const fI = function(II, LI, eI) {
            let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var aI, KI, SI, fI;
            if (!ae) return {};
            const GI = II ? [...Yf, ...LI || []] : [],
              [uI, yI] = PA(ae),
              [TI, HI] = function(II) {
                for (let LI = 0; IX.length > LI; LI++) {
                  const [eI, AI, XI] = IX[LI], aI = II.match(eI);
                  if (aI) {
                    const LI = XI && II.match(XI) || aI;
                    return [AI, (null == LI ? void 0 : LI[1]) || ""]
                  }
                }
                return ["", ""]
              }(ae),
              vI = function() {
                const II = "u" > typeof navigator ? navigator : void 0;
                return (null == II ? void 0 : II.brave) ? {
                  brave: !0
                } : {}
              }(),
              cI = {};
            we(eI) || (cI.detectGoogleSearchApp = eI);
            const JI = {},
              BI = null === (aI = navigator) || void 0 === aI || null === (aI = aI.userAgentData) || void 0 === aI ? void 0 : aI.platform,
              hI = null === (KI = navigator) || void 0 === KI ? void 0 : KI.maxTouchPoints,
              pI = null == PL || null === (SI = PL.screen) || void 0 === SI ? void 0 : SI.width,
              zI = null == PL || null === (fI = PL.screen) || void 0 === fI ? void 0 : fI.height,
              dI = null == PL ? void 0 : PL.devicePixelRatio;
            we(BI) || (JI.userAgentDataPlatform = BI), we(hI) || (JI.maxTouchPoints = hI), we(pI) || (JI.screenWidth = pI), we(zI) || (JI.screenHeight = zI), we(dI) || (JI.devicePixelRatio = dI);
            const CI = VK(YK({
              $os: uI,
              $os_version: yI,
              $browser: RA(ae, navigator.vendor, vI, cI),
              $webview_app: TI,
              $webview_app_version: HI,
              $device: bA(ae),
              $device_type: kA(ae, JI),
              $timezone: Of(),
              $timezone_offset: AG()
            }), {
              $current_url: Ef(AI ? uX(null == Ie ? void 0 : Ie.href) : null == Ie ? void 0 : Ie.href, GI, Rf),
              $host: null == Ie ? void 0 : Ie.host,
              $pathname: null == Ie ? void 0 : Ie.pathname,
              $raw_user_agent: ae.length > 1e3 ? ae.substring(0, 997) + "..." : ae,
              $browser_version: tA(ae, navigator.vendor, vI, cI),
              $browser_language: bf(),
              $browser_language_prefix: kf(),
              $screen_height: null == PL ? void 0 : PL.screen.height,
              $screen_width: null == PL ? void 0 : PL.screen.width,
              $viewport_height: null == PL ? void 0 : PL.innerHeight,
              $viewport_width: null == PL ? void 0 : PL.innerWidth,
              $lib: XI.LIB_NAME,
              $lib_version: XI.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return XI.SDK_DIST_CHANNEL && (CI.$sdk_dist_channel = XI.SDK_DIST_CHANNEL), CI
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: II,
              windowId: LI
            } = this.sessionManager.checkAndGetSessionAndWindowId(aI, eI.getTime(), !0);
            SI.$session_id = II, SI.$window_id = LI
          }
          this.sessionPropsManager && VK(SI, this.sessionPropsManager.getSessionProps());
          try {
            var GI;
            if (this.sessionRecording) {
              const LI = this.sessionRecording.sdkDebugProperties,
                eI = !this._replayDebugPropertiesPaused && My(II);
              for (const II in LI)(eI || Te(Dy, II)) && (SI[II] = LI[II])
            }
            SI.$sdk_debug_retry_queue_size = null === (GI = this._retryQueue) || void 0 === GI ? void 0 : GI.length
          } catch (II) {
            SI.$sdk_debug_error_capturing_properties = String(II)
          }
          let uI;
          if (this.requestRouter.region === Ky && (SI.$lib_custom_api_host = this.config.api_host), uI = "$pageview" !== II || aI ? "$pageleave" !== II || aI ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(eI) : this.pageViewManager.doPageView(eI, AI), SI = VK(SI, uI), "$pageview" === II && oL && (SI.title = oL.title), !we(KI)) {
            const II = eI.getTime() - KI;
            SI.$duration = parseFloat((II / 1e3).toFixed(3))
          }
          ae && this.config.opt_out_useragent_filter && (SI.$browser_type = this._is_bot() ? "bot" : "browser");
          const yI = this.persistence.properties(),
            TI = this.sessionPersistence.properties(),
            HI = SI.$groups,
            vI = yI.$groups;
          de(HI) && !Ce(HI) && (SI.$groups = hX(hX({}, de(vI) ? vI : {}), HI)), iK(["$referrer", "$referring_domain"], (II => {
            II in yI && delete TI[II]
          }));
          const cI = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const XI of this._extensionEventPropertyProducers.slice()) try {
              VK(cI, XI())
            } catch (II) {
              ZK.error("Failed to produce browser extension event properties", II)
            }
          SI = VK({}, fI, yI, TI, hX(hX({}, cI), SI)), SI.$is_identified = this._isIdentified(), pe(this.config.property_denylist) ? iK(this.config.property_denylist, (function(II) {
            delete SI[II]
          })) : ZK.error(ny + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const JI = this.config.sanitize_properties;
          JI && (ZK.error(ly), SI = JI(SI, II));
          const BI = this._hasPersonProcessing();
          return SI.$process_person_profile = BI, BI && !aI && this._requirePersonProcessing("_calculate_event_properties"), SI
        }
        _calculate_set_once_properties(II) {
          let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var AI;
          if (!this.persistence || !this._hasPersonProcessing()) return II;
          if (this._personProcessingSetOncePropertiesSent && !eI) return II;
          const XI = this.persistence.get_initial_props(),
            aI = null === (AI = this.sessionPropsManager) || void 0 === AI ? void 0 : AI.getSetOnceProps();
          let KI = VK({}, XI, aI || {}, II || {});
          const SI = this.config.sanitize_properties;
          return SI && (ZK.error(ly), KI = SI(KI, "$set_once")), LI && (this._personProcessingSetOncePropertiesSent = !0), Ce(KI) ? void 0 : KI
        }
        register(II, LI) {
          var eI;
          null === (eI = this.persistence) || void 0 === eI || eI.register(II, LI)
        }
        register_once(II, LI, eI) {
          var AI;
          null === (AI = this.persistence) || void 0 === AI || AI.register_once(II, LI, eI)
        }
        register_for_session(II) {
          var LI, eI;
          null === (LI = this.persistence) || void 0 === LI || LI.syncCookieProperties(), this._processCookieIdentityChange(), null === (eI = this.sessionPersistence) || void 0 === eI || eI.register(II), Object.keys(II).forEach((II => this._sessionRegisteredPropKeys.add(II))), this._persistSessionRegisteredPropKeys()
        }
        unregister(II) {
          var LI;
          null === (LI = this.persistence) || void 0 === LI || LI.unregister(II)
        }
        unregister_for_session(II) {
          var LI;
          null === (LI = this.sessionPersistence) || void 0 === LI || LI.unregister(II), this._sessionRegisteredPropKeys.delete(II), this._persistSessionRegisteredPropKeys()
        }
        _register_single(II, LI) {
          this.register({
            [II]: LI
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((II => {
            var LI;
            null === (LI = this.sessionPersistence) || void 0 === LI || LI.unregister(II)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var II;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (II = this.sessionPersistence) || void 0 === II ? void 0 : II._disabled) || !wS._is_supported()) return void wS._remove(this._sessionRegisteredPropertiesStorageKey);
          const LI = [];
          this._sessionRegisteredPropKeys.forEach((II => LI.push(II))), LI.length > 0 ? wS._set(this._sessionRegisteredPropertiesStorageKey, LI) : wS._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(II, LI) {
          var eI;
          return null === (eI = this.featureFlags) || void 0 === eI ? void 0 : eI.getFeatureFlag(II, LI)
        }
        getFeatureFlagPayload(II) {
          var LI;
          return null === (LI = this.featureFlags) || void 0 === LI ? void 0 : LI.getFeatureFlagPayload(II)
        }
        getFeatureFlagResult(II, LI) {
          var eI;
          return null === (eI = this.featureFlags) || void 0 === eI ? void 0 : eI.getFeatureFlagResult(II, LI)
        }
        getAllFeatureFlags() {
          var II, LI;
          return null !== (II = null === (LI = this.featureFlags) || void 0 === LI ? void 0 : LI.getAllFeatureFlags()) && void 0 !== II ? II : []
        }
        isFeatureEnabled(II, LI) {
          var eI, AI;
          return null !== (eI = null === (AI = this.featureFlags) || void 0 === AI ? void 0 : AI.isFeatureEnabled(II, LI)) && void 0 !== eI ? eI : null == LI ? void 0 : LI.defaultValue
        }
        reloadFeatureFlags() {
          var II;
          null === (II = this.featureFlags) || void 0 === II || II.reloadFeatureFlags()
        }
        updateFlags(II, LI, eI) {
          var AI;
          null === (AI = this.featureFlags) || void 0 === AI || AI.updateFlags(II, LI, eI)
        }
        updateEarlyAccessFeatureEnrollment(II, LI, eI) {
          var AI;
          null === (AI = this.featureFlags) || void 0 === AI || AI.updateEarlyAccessFeatureEnrollment(II, LI, eI)
        }
        getEarlyAccessFeatures(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eI = arguments.length > 2 ? arguments[2] : void 0;
          var AI;
          return null === (AI = this.featureFlags) || void 0 === AI ? void 0 : AI.getEarlyAccessFeatures(II, LI, eI)
        }
        on(II, LI) {
          return this._internalEventEmitter.on(II, LI)
        }
        onFeatureFlags(II) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(II) : (II([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(II) {
          return this.surveys ? this.surveys.onSurveysLoaded(II) : (II([], {
            isLoaded: !1,
            error: Fy
          }), () => {})
        }
        onSessionId(II) {
          var LI, eI;
          return null !== (LI = null === (eI = this.sessionManager) || void 0 === eI ? void 0 : eI.onSessionId(II)) && void 0 !== LI ? LI : () => {}
        }
        getSurveys(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(II, LI) : II([], {
            isLoaded: !1,
            error: Fy
          })
        }
        getActiveMatchingSurveys(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(II, LI) : II([], {
            isLoaded: !1,
            error: Fy
          })
        }
        onActiveMatchingSurveysChanged(II) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(II) : (II([], {
            isLoaded: !1,
            error: Fy
          }), () => {})
        }
        renderSurvey(II, LI) {
          var eI;
          null === (eI = this.surveys) || void 0 === eI || eI.renderSurvey(II, LI)
        }
        displaySurvey(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vy;
          var eI;
          null === (eI = this.surveys) || void 0 === eI || eI.displaySurvey(II, LI)
        }
        cancelPendingSurvey(II) {
          var LI;
          null === (LI = this.surveys) || void 0 === LI || LI.cancelPendingSurvey(II)
        }
        canRenderSurvey(II) {
          var LI, eI;
          return null !== (LI = null === (eI = this.surveys) || void 0 === eI ? void 0 : eI.canRenderSurvey(II)) && void 0 !== LI ? LI : {
            visible: !1,
            disabledReason: Fy
          }
        }
        canRenderSurveyAsync(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var eI, AI;
          return null !== (eI = null === (AI = this.surveys) || void 0 === AI ? void 0 : AI.canRenderSurveyAsync(II, LI)) && void 0 !== eI ? eI : Promise.resolve({
            visible: !1,
            disabledReason: Fy
          })
        }
        _validateIdentifyId(II) {
          return !II || Ue(II) ? (ZK.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === II ? (ZK.critical(`The string "${II}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(II.toLowerCase()) && !["undefined", "null"].includes(II.toLowerCase()) || (ZK.critical(`The string "${II}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(II, LI, eI) {
          if (!this.__loaded || !this.persistence) return ZK.uninitializedWarning("posthog.identify");
          if (Fe(II) && (II = II.toString(), ZK.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(II)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const AI = this.get_distinct_id(),
            XI = this.persistence.syncCookieProperties() && this.get_distinct_id() !== AI,
            aI = this._processCookieIdentityChange(!1),
            KI = this.persistence._beginCookieSyncSuppression();
          let SI = !1;
          try {
            const AI = this.get_distinct_id();
            this.register({
              $user_id: II
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: AI
            }, ""), II !== AI && II !== this.get_property("__alias") && (this.unregister(sI), this.register({
              distinct_id: II
            }));
            const KI = (this.persistence.get_property("$user_state") || "anonymous") === EL,
              GI = II !== AI,
              uI = !GI && KI;
            if (GI && KI) {
              var fI;
              const XI = this.config.reuseAnonymousId ? {
                distinct_id: II
              } : {
                distinct_id: II,
                $anon_distinct_id: AI
              };
              this.persistence.set_property(hL, xL), this.setPersonPropertiesForFlags({
                $set: LI || {},
                $set_once: eI || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", XI, {
                $set: LI || {},
                $set_once: eI || {}
              }) && (this._cachedPersonProperties = ay(II, LI, eI)), null === (fI = this.featureFlags) || void 0 === fI || fI.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : AI)
            } else if (uI) {
              this.persistence.set_property(hL, xL);
              const AI = LI || {},
                XI = eI || {};
              this.setPersonPropertiesForFlags({
                $set: AI,
                $set_once: XI
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: AI,
                $set_once: XI
              }) && (this._cachedPersonProperties = ay(II, LI, eI))
            } else(LI || eI) && this.setPersonProperties(LI, eI);
            GI || XI || aI ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(JI)) : uI && (LI || eI) && this.reloadFeatureFlags(), SI = !0
          } finally {
            KI && this.persistence._endCookieSyncSuppression(SI)
          }
        }
        setPersonProperties(II, LI) {
          if (!II && !LI) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const eI = ay(this.get_distinct_id(), II, LI);
          this._cachedPersonProperties !== eI ? (this.setPersonPropertiesForFlags({
            $set: II || {},
            $set_once: LI || {}
          }, !0), this.capture("$set", {
            $set: II || {},
            $set_once: LI || {}
          }) && (this._cachedPersonProperties = eI)) : ZK.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(II) {
          var LI;
          const eI = (pe(II) ? II : [II]).filter((II => me(II) && II.length > 0));
          0 !== eI.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (LI = this.featureFlags) || void 0 === LI || LI.unsetPersonPropertiesForFlags(eI, !0), this.capture("$set", {
            $unset: eI
          }), this._cachedPersonProperties = null)
        }
        group(II, LI, eI) {
          var AI;
          if (!II || !LI) return void ZK.error("posthog.group requires a group type and group key");
          null === (AI = this.persistence) || void 0 === AI || AI.syncCookieProperties(), this._processCookieIdentityChange();
          const XI = this.getGroups(),
            aI = XI[II] !== LI;
          if (aI && this.resetGroupPropertiesForFlags(II), this.register({
              $groups: hX(hX({}, XI), {}, {
                [II]: LI
              })
            }), (aI || eI) && this._hasPersonProcessing()) {
            const AI = {
              $group_type: II,
              $group_key: LI
            };
            eI && (AI.$group_set = eI), this.capture(gL, AI)
          }
          eI && this.setGroupPropertiesForFlags({
            [II]: eI
          }), aI && !eI && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(II) {
          let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var eI;
          null === (eI = this.featureFlags) || void 0 === eI || eI.setPersonPropertiesForFlags(II, LI)
        }
        resetPersonPropertiesForFlags() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var LI;
          null === (LI = this.featureFlags) || void 0 === LI || LI.resetPersonPropertiesForFlags(II)
        }
        setGroupPropertiesForFlags(II) {
          let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var eI;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (eI = this.featureFlags) || void 0 === eI || eI.setGroupPropertiesForFlags(II, LI))
        }
        resetGroupPropertiesForFlags(II) {
          var LI;
          null === (LI = this.featureFlags) || void 0 === LI || LI.resetGroupPropertiesForFlags(II)
        }
        reset(II) {
          const LI = ne(II) ? II : null == II ? void 0 : II.resetDeviceID,
            eI = ne(II) || null == II ? void 0 : II.bootstrap;
          this._reset(LI, !1, eI)
        }
        _reset(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eI = arguments.length > 2 ? arguments[2] : void 0;
          var AI, XI, aI, KI, SI, fI;
          if (ZK.info("reset"), !this.__loaded) return ZK.uninitializedWarning("posthog.reset");
          const GI = null == eI ? void 0 : eI.sessionID;
          this.config.bootstrap = eI || (null === (AI = this._originalUserConfig) || void 0 === AI ? void 0 : AI.bootstrap) || {}, null === (XI = this.featureFlags) || void 0 === XI || null === (aI = XI.updateConfig) || void 0 === aI || aI.call(XI, this.config, this._shouldDisableFlags());
          const uI = this.get_property(mI),
            yI = this.get_property(UI),
            TI = this.get_property(rI);
          null === (KI = this.sessionRecording) || void 0 === KI || KI.flushBeforeIdentityReset();
          const HI = this.is_capturing();
          LI || this.consent.reset(), LI || !HI || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const vI = null === (SI = this.persistence) || void 0 === SI || null === (fI = SI._beginCookieSyncSuppression) || void 0 === fI ? void 0 : fI.call(SI),
            cI = this._isConsentTransition;
          this._isConsentTransition = cI || LI;
          let JI = !1;
          try {
            var BI, hI, pI, zI, dI, CI, wI, sI, WI, FI, lI, nI, DI;
            if (null === (BI = this.persistence) || void 0 === BI || BI.clear(), null === (hI = this.sessionPersistence) || void 0 === hI || hI.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), we(TI) || null === (FI = this.persistence) || void 0 === FI || FI.register({
                $session_recording_remote_config: TI
              }), null === (pI = this.surveys) || void 0 === pI || pI.reset(), null === (zI = this.featureFlags) || void 0 === zI || zI.reset(), null === (dI = this.conversations) || void 0 === dI || dI.reset(), null === (CI = this.logs) || void 0 === CI || CI.reset(), null === (wI = this.metrics) || void 0 === wI || wI.reset(), null === (sI = this.persistence) || void 0 === sI || sI.set_property("$user_state", "anonymous"), null === (WI = this.sessionManager) || void 0 === WI || WI.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: UL,
              $device_id: null
            }, "");
            else {
              const LI = this.config.get_device_id(eS());
              this.register_once({
                distinct_id: LI,
                $device_id: II ? LI : uI
              }, ""), II || we(yI) || this.register({
                [UI]: yI
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), eI && (eI.distinctID && !this._inCookielessMode() && (null === (DI = this.persistence) || void 0 === DI || DI.set_property("$user_state", eI.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: eI.distinctID
              })), null === (lI = this.featureFlags) || void 0 === lI || lI.initialize(), !We(GI) && !(null === (nI = this.sessionManager) || void 0 === nI ? void 0 : nI.setBootstrapSessionId(GI, !0)))) {
              const II = hX({}, eI);
              delete II.sessionID, this.config.bootstrap = II
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, JI = !0
          } finally {
            var OI, MI;
            this._isConsentTransition = cI, vI && (null === (OI = this.persistence) || void 0 === OI || null === (MI = OI._endCookieSyncSuppression) || void 0 === MI || MI.call(OI, JI))
          }
          this.reloadFeatureFlags()
        }
        shutdown(II) {
          var LI = this;
          return Ye((function*() {
            if (!LI.__loaded) return void ZK.uninitializedWarning("posthog.shutdown");
            LI._isShutdown = !0, clearTimeout(LI._extensionInitTimeout), LI._extensionInitTimeout = void 0;
            const II = LI._featureFlagsReloadingUnsubscribe;
            LI._featureFlagsReloadingUnsubscribe = void 0;
            for (const eI of [() => {
                var II;
                return null === (II = LI.sessionRecording) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = LI.logs) || void 0 === II ? void 0 : II.flushLogs("sendBeacon")
              }, () => {
                var II;
                return null === (II = LI.metrics) || void 0 === II ? void 0 : II.flush("sendBeacon")
              }, () => {
                var II;
                return null === (II = LI.metrics) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = LI.logs) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = LI.surveys) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = LI.autocapture) || void 0 === II ? void 0 : II.dispose()
              }, () => null == II ? void 0 : II(), () => {
                var II;
                return null === (II = LI._requestQueue) || void 0 === II ? void 0 : II.unload()
              }, () => {
                var II;
                return null === (II = LI._retryQueue) || void 0 === II ? void 0 : II.unload()
              }, () => {
                var II;
                return null === (II = LI.featureFlags) || void 0 === II ? void 0 : II.destroy()
              }, () => {
                var II;
                return null === (II = LI.persistence) || void 0 === II ? void 0 : II.destroy()
              }, () => {
                var II;
                return null === (II = LI.sessionPersistence) || void 0 === II ? void 0 : II.destroy()
              }]) try {
              const II = eI();
              II && ze(II.then) && II.then(void 0, (II => {
                ZK.error("Error during shutdown", II)
              }))
            } catch (II) {
              ZK.error("Error during shutdown", II)
            }
          }))()
        }
        setIdentity(II, LI) {
          var eI;
          delete this.config.identity_claims, this.config.identity_distinct_id = II, this.config.identity_hash = LI, this.alias(II), null === (eI = this.conversations) || void 0 === eI || eI._onIdentityChanged()
        }
        clearIdentity() {
          var II;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (II = this.conversations) || void 0 === II || II._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var II, LI;
          return null !== (II = null === (LI = this.sessionManager) || void 0 === LI ? void 0 : LI.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== II ? II : ""
        }
        get_session_replay_url(II) {
          if (!this.sessionManager) return "";
          const {
            sessionId: LI,
            sessionStartTimestamp: eI
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let AI = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${LI}`);
          if ((null == II ? void 0 : II.withTimestamp) && eI) {
            var XI;
            const LI = null !== (XI = II.timestampLookBack) && void 0 !== XI ? XI : 10;
            if (!eI) return AI;
            AI += `?t=${Math.max(Math.floor(((new Date).getTime()-eI)/1e3)-LI,0)}`
          }
          return AI
        }
        alias(II, LI) {
          return II === this.get_property("$people_distinct_id") ? (ZK.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (we(LI) && (LI = this.get_distinct_id()), II !== LI ? (this._register_single(sI, II), this.capture("$create_alias", {
            alias: II,
            distinct_id: LI
          })) : (ZK.warn("alias matches current distinct_id - skipping api call."), this.identify(II), -1)) : void 0
        }
        set_config(II) {
          const LI = hX({}, this.config);
          if (de(II)) {
            var eI, AI, XI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI;
            VK(this.config, Yy(II));
            const dI = this._is_persistence_disabled();
            if (this.persistence) {
              const II = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var BI, hI;
              if (II && this.sessionPersistence !== this.persistence && (null === (BI = this.sessionPersistence) || void 0 === BI || BI.remove(), null === (hI = this.sessionPersistence) || void 0 === hI || hI.destroy()), this.persistence.update_config(this.config, LI, dI), II) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new JG(hX(hX({}, this.config), {}, {
                persistence: "sessionStorage"
              }), dI, !1);
              else {
                var pI;
                null === (pI = this.sessionPersistence) || void 0 === pI || pI.update_config(hX(hX({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), hX(hX({}, LI), {}, {
                  persistence: "sessionStorage"
                }), dI)
              }
            }
            const CI = this._checkLocalStorageForDebug(this.config.debug);
            var zI;
            ne(CI) && (this.config.debug = CI), ne(this.config.debug) && (this.config.debug ? (aI.DEBUG = !0, GS._is_supported() && GS._set("ph_debug", !0), ZK.info("set_config", {
              config: II,
              oldConfig: LI,
              newConfig: hX({}, this.config)
            })) : (aI.DEBUG = !1, GS._is_supported() && GS._remove("ph_debug"))), null === (eI = this.featureFlags) || void 0 === eI || null === (AI = eI.updateConfig) || void 0 === AI || AI.call(eI, this.config, this._shouldDisableFlags()), null === (XI = this.exceptionObserver) || void 0 === XI || XI.onConfigChange(), null === (KI = this.exceptions) || void 0 === KI || KI.onConfigChange(), null === (SI = this.metrics) || void 0 === SI || SI.onConfigChange(), null === (fI = this.webMCP) || void 0 === fI || fI.startIfEnabled(), null === (GI = this.sessionRecording) || void 0 === GI || GI.startIfEnabledOrStop(), null === (uI = this.tracingHeaders) || void 0 === uI || uI.startIfEnabledOrStop(), null === (yI = this.autocapture) || void 0 === yI || yI.startIfEnabled(), null === (TI = this.heatmaps) || void 0 === TI || TI.startIfEnabled(), ("capture_pageview" in II || "disable_capture_url_hashes" in II) && (null === (zI = this.historyAutocapture) || void 0 === zI || zI.startIfEnabledOrStop()), null === (HI = this.exceptionObserver) || void 0 === HI || HI.startIfEnabledOrStop(), null === (vI = this.deadClicksAutocapture) || void 0 === vI || vI.startIfEnabledOrStop(), null === (cI = this.surveys) || void 0 === cI || cI.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (JI = this.externalIntegrations) || void 0 === JI || JI.startIfEnabledOrStop(), !LI.segment && this.config.segment && this.persistence && wf(this, sy, !1)
          }
        }
        _overrideSDKInfo(II, LI) {
          aI.LIB_NAME = II, aI.LIB_VERSION = LI
        }
        startSessionRecording(II) {
          const LI = !0 === II,
            eI = {
              sampling: LI || !!(null == II ? void 0 : II.sampling),
              linked_flag: LI || !!(null == II ? void 0 : II.linked_flag),
              url_trigger: LI || !!(null == II ? void 0 : II.url_trigger),
              event_trigger: LI || !!(null == II ? void 0 : II.event_trigger)
            };
          var AI, XI, aI, KI, SI;
          Object.values(eI).some(Boolean) && (null === (AI = this.sessionManager) || void 0 === AI || AI.checkAndGetSessionAndWindowId(), eI.sampling && (null === (XI = this.sessionRecording) || void 0 === XI || XI.overrideSampling()), eI.linked_flag && (null === (aI = this.sessionRecording) || void 0 === aI || aI.overrideLinkedFlag()), eI.url_trigger && (null === (KI = this.sessionRecording) || void 0 === KI || KI.overrideTrigger("url")), eI.event_trigger && (null === (SI = this.sessionRecording) || void 0 === SI || SI.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var II;
          return !!(null === (II = this.sessionRecording) || void 0 === II ? void 0 : II.started)
        }
        captureException(II, LI) {
          try {
            if (!this.exceptions) return;
            const eI = this.exceptions.buildProperties(II, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(hX(hX({}, eI), LI))
          } catch (II) {
            return
          }
        }
        addExceptionStep(II, LI) {
          var eI;
          null === (eI = this.exceptions) || void 0 === eI || eI.addExceptionStep(II, LI)
        }
        captureLog(II) {
          var LI;
          null === (LI = this.logs) || void 0 === LI || LI.captureLog(II)
        }
        get logger() {
          var LI, eI;
          return null !== (LI = null === (eI = this.logs) || void 0 === eI ? void 0 : eI.logger) && void 0 !== LI ? LI : II._noopLogger
        }
        startExceptionAutocapture(II) {
          this.set_config({
            capture_exceptions: null == II || II
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(II) {
          var LI, eI;
          return null !== (LI = null === (eI = this.toolbar) || void 0 === eI ? void 0 : eI.loadToolbar(II)) && void 0 !== LI && LI
        }
        get_property(II) {
          var LI;
          return null === (LI = this.persistence) || void 0 === LI ? void 0 : LI.props[II]
        }
        getSessionProperty(II) {
          var LI;
          return null === (LI = this.sessionPersistence) || void 0 === LI ? void 0 : LI.props[II]
        }
        toString() {
          var II;
          let LI = null !== (II = this.config.name) && void 0 !== II ? II : iy;
          return LI !== iy && (LI = "posthog." + LI), LI
        }
        _isIdentified() {
          var II, LI;
          return "identified" === (null === (II = this.persistence) || void 0 === II ? void 0 : II.get_property("$user_state")) || "identified" === (null === (LI = this.sessionPersistence) || void 0 === LI ? void 0 : LI.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var II, LI;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Ce(this.getGroups()) && !(null === (II = this.persistence) || void 0 === II || null === (II = II.props) || void 0 === II ? void 0 : II.__alias) && !(null === (LI = this.persistence) || void 0 === LI || null === (LI = LI.props) || void 0 === LI ? void 0 : LI.$epp))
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
        _requirePersonProcessing(II) {
          return "never" === this.config.person_profiles ? (ZK.error(II + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(mL, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const II = this.consent.isOptedOut();
          return this.config.disable_persistence || II && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var II, LI;
          const eI = this._is_persistence_disabled();
          var AI, XI, aI;
          return this.is_capturing() || null === (AI = this.logs) || void 0 === AI || AI._onOptOut(), (null === (II = this.persistence) || void 0 === II ? void 0 : II._disabled) !== eI && (null === (XI = this.persistence) || void 0 === XI || XI.set_disabled(eI)), (null === (LI = this.sessionPersistence) || void 0 === LI ? void 0 : LI._disabled) !== eI && (null === (aI = this.sessionPersistence) || void 0 === aI || aI.set_disabled(eI)), this._persistSessionRegisteredPropKeys(), eI
        }
        opt_in_capturing(LI) {
          var eI;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var AI, XI, aI, KI, SI, fI;
              null === (AI = this.sessionRecording) || void 0 === AI || AI.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (XI = this.sessionManager) || void 0 === XI || XI.destroy(), null === (aI = this.pageViewManager) || void 0 === aI || aI.destroy(), this.sessionManager = new Pu(this), this.pageViewManager = new Wf(this), this.persistence && (this.sessionPropsManager = new Ru(this, this.sessionManager, this.persistence));
              const LI = null !== (KI = null === (SI = this.config.__extensionClasses) || void 0 === SI ? void 0 : SI.sessionRecording) && void 0 !== KI ? KI : null === (fI = II.__defaultExtensionClasses) || void 0 === fI ? void 0 : fI.sessionRecording;
              var GI, uI;
              LI && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new LI(this)), this._lastRemoteConfig && (null === (GI = this.sessionRecording) || void 0 === GI || null === (uI = GI.onRemoteConfig) || void 0 === uI || uI.call(GI, this._lastRemoteConfig)))
            }
            var yI, TI;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (eI = this.sessionRecording) || void 0 === eI || eI.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (yI = this.surveys) || void 0 === yI || yI.loadIfEnabled()), (we(null == LI ? void 0 : LI.captureEventName) || (null == LI ? void 0 : LI.captureEventName)) && this.capture(null !== (TI = null == LI ? void 0 : LI.captureEventName) && void 0 !== TI ? TI : "$opt_in", null == LI ? void 0 : LI.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else ZK.warn(Wy)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : ZK.warn(Wy)
        }
        _enterCookielessMode() {
          var II, LI;
          const eI = this.sessionRecording;
          null == eI || eI.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: UL,
            $device_id: null
          }), this._removeExtension(eI), this.sessionRecording = void 0, null === (II = this.sessionManager) || void 0 === II || II.destroy(), null === (LI = this.pageViewManager) || void 0 === LI || LI.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const II = this.consent.consent;
          return 1 === II ? "granted" : 0 === II ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return kL ? bu(kL, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          oL && ("visible" === oL.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(RL, {
            title: oL.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (oL.removeEventListener(dI, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), tK(oL, dI, this._visibilityStateListener)))
        }
        debug(II) {
          !1 === II ? (null == PL || PL.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == PL || PL.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const II = this._originalUserConfig || {};
          return "advanced_disable_flags" in II ? !!II.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ZK.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(II, LI, eI, AI, XI) {
            const aI = LI in II && !We(II[LI]),
              KI = eI in II && !We(II[eI]);
            return aI ? II[LI] : !!KI && (XI && XI.warn(`Config field '${eI}' is deprecated. Please use '${LI}' instead. The old field will be removed in a future major version.`), II[eI])
          }(II, "advanced_disable_flags", "advanced_disable_decide", 0, ZK)
        }
        _runBeforeSend(II) {
          var LI;
          if (We(this.config.before_send)) return II;
          const eI = Object.keys(null !== (LI = II.properties) && void 0 !== LI ? LI : {}).filter(Oe),
            AI = pe(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let XI = II;
          for (const aI of AI) try {
            if (XI = aI(XI), We(XI)) {
              const LI = `Event '${II.event}' was rejected in beforeSend function`;
              return De(II.event) ? ZK.warn(`${LI}. This can cause unexpected behavior.`) : ZK.info(LI), null
            }
            XI.properties && !Ce(XI.properties) || ZK.warn(`Event '${II.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (LI) {
            return ZK.error(`Error in beforeSend function for event '${II.event}':`, LI), null
          }
          for (const aI of eI)
            if (XI.properties && We(XI.properties[aI])) return ZK.warn(`Event '${II.event}' had its '${aI}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return XI
        }
        getPageViewId() {
          var II;
          return null === (II = this.pageViewManager._currentPageview) || void 0 === II ? void 0 : II.pageViewId
        }
        captureTraceFeedback(II, LI) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(II),
            $ai_feedback_text: LI
          })
        }
        captureTraceMetric(II, LI, eI) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(II),
            $ai_metric_name: LI,
            $ai_metric_value: String(eI)
          })
        }
        _checkLocalStorageForDebug(II) {
          const LI = ne(II) && !II,
            eI = GS._is_supported() && "true" === GS._get("ph_debug");
          return !LI && (!!eI || II)
        }
      };
    Ry.__defaultExtensionClasses = {}, Ry._noopLogger = (() => {
        const II = () => {};
        return {
          trace: II,
          debug: II,
          info: II,
          warn: II,
          error: II,
          fatal: II
        }
      })(),
      function(II, LI) {
        for (let eI = 0; LI.length > eI; eI++) II.prototype[LI[eI]] = xK(II.prototype[LI[eI]])
      }(Ry, ["identify"]);
    var qy = class {
      constructor(II) {
        this.disabled = !1 === II;
        const LI = de(II) ? II : {};
        this.thresholdPx = LI.threshold_px || 30, this.timeoutMs = LI.timeout_ms || 1e3, this.clickCount = LI.click_count || 3, this.clicks = []
      }
      isRageClick(II, LI, eI) {
        if (this.disabled) return !1;
        const AI = this.clicks[this.clicks.length - 1];
        if (AI && Math.abs(II - AI.x) + Math.abs(LI - AI.y) < this.thresholdPx && this.timeoutMs > eI - AI.timestamp) {
          if (this.clicks.push({
              x: II,
              y: LI,
              timestamp: eI
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: II,
          y: LI,
          timestamp: eI
        }];
        return !1
      }
    };
    const ty = "$copy_autocapture",
      gy = jK("[AutoCapture]");

    function Py(II, LI) {
      return LI.length > II ? LI.slice(0, II) + "..." : LI
    }

    function by(II) {
      if (II.previousElementSibling) return II.previousElementSibling;
      let LI = II;
      do {
        LI = LI.previousSibling
      } while (LI && !WS(LI));
      return LI
    }
    var ky = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(II) {
          var LI;
          if (!Af(II)) return !0;
          const eI = null !== (LI = this._refreshConfig().css_selector_ignorelist) && void 0 !== LI ? LI : xS,
            AI = new Set;
          let XI = II;
          for (; XI;) {
            if (AI.size >= 1e3 || AI.has(XI)) return !0;
            AI.add(XI);
            const II = XI,
              LI = MS(II);
            if (Te(LI, "ph-no-capture") || Te(LI, "ph-sensitive") || Xf(II) || eI.some((LI => iS(II, LI)))) return !0;
            const aI = XI.parentNode;
            XI = nS(aI) ? aI.host : aI && WS(aI) ? aI : null
          }
          return !1
        }
        _trackPointer(II) {
          if (!this.isEnabled || "pointercancel" === II.type) return void this._clearPointer();
          if ("pointerdown" === II.type) {
            this._clearPointer();
            const eI = jS(II);
            var LI;
            return void(II.isPrimary && 0 === II.button && !II.ctrlKey && eI && WS(eI) && (this._pointerDown = {
              target: eI,
              excluded: this._isExcludedPointerTarget(eI),
              id: II.pointerId,
              x: II.clientX,
              y: II.clientY,
              released: !1,
              distinctId: null === (LI = this._client) || void 0 === LI ? void 0 : LI.distinctId
            }))
          }
          const eI = this._pointerDown;
          eI && (II.pointerId !== eI.id || Math.abs(II.clientX - eI.x) > 5 || Math.abs(II.clientY - eI.y) > 5 ? this._clearPointer() : "pointerup" === II.type && (eI.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(II) {
          var LI;
          const eI = this._pointerDown;
          this._clearPointer();
          const AI = jS(II);
          if ((null == eI ? void 0 : eI.released) && eI.target.isConnected && eI.distinctId === (null === (LI = this._client) || void 0 === LI ? void 0 : LI.distinctId) && II.pointerId === eI.id && (II.detail > 0 || "touch" === II.pointerType || "pen" === II.pointerType) && 0 === II.button && 5 >= Math.abs(II.clientX - eI.x) && 5 >= Math.abs(II.clientY - eI.y) && AI && (FS(AI, "html") || FS(AI, "body"))) {
            var XI;
            if (eI.excluded) return null;
            const II = null !== (XI = this._refreshConfig().css_selector_ignorelist) && void 0 !== XI ? XI : xS;
            return [AI, null == oL ? void 0 : oL.documentElement, null == oL ? void 0 : oL.body].some((LI => {
              if (!LI) return !1;
              const eI = MS(LI);
              return Te(eI, "ph-no-capture") || Te(eI, "ph-sensitive") || !Af(LI) || Xf(LI) || II.some((II => iS(LI, II)))
            })) ? null : eI.target
          }
        }
        constructor(II) {
          this._configSource = II, this.name = hy, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new qy(this._config.rageclick), this._elementSelectors = null
        }
        setup(II) {
          this._compileUrlPatterns(), this._client = II;
          const LI = II.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? LI.dispose() : (this._remoteConfigSubscription = LI, this.startIfEnabled())
        }
        dispose() {
          var II;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var II, LI;
          return this._refreshConfig(), this._config.url_allowlist = null === (II = this._config.url_allowlist) || void 0 === II ? void 0 : II.map((II => new RegExp(II))), this._config.url_ignorelist = null === (LI = this._config.url_ignorelist) || void 0 === LI ? void 0 : LI.map((II => new RegExp(II))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void gy.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!PL || !oL) return;
          const II = this._domEventHandler = II => {
            II = II || (null == PL ? void 0 : PL.event);
            try {
              if ("blur" === II.type) return void this._clearPointer();
              if (0 === II.type.indexOf("pointer")) return void this._trackPointer(II);
              const LI = "click" === II.type ? this._recoverClickTarget(II) : void 0;
              if (se(LI)) return;
              this._captureEvent(II, "$autocapture", LI)
            } catch (II) {
              gy.error("Failed to capture event", II)
            }
          };
          if (tK(PL, "blur", II), tK(oL, "submit", II, {
              capture: !0
            }), tK(oL, "change", II, {
              capture: !0
            }), tK(oL, "click", II, {
              capture: !0
            }), iK(["pointerdown", "pointermove", "pointerup", "pointercancel"], (LI => {
              tK(oL, LI, II, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const II = this._copiedTextHandler = II => {
              II = II || (null == PL ? void 0 : PL.event);
              try {
                this._captureEvent(II, ty)
              } catch (II) {
                gy.error("Failed to capture clipboard event", II)
              }
            };
            tK(oL, "copy", II, {
              capture: !0
            }), tK(oL, "cut", II, {
              capture: !0
            }), tK(oL, "paste", II, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == PL || PL.removeEventListener("blur", this._domEventHandler), iK(["pointerdown", "pointermove", "pointerup", "pointercancel"], (II => {
            null == oL || oL.removeEventListener(II, this._domEventHandler, !0)
          })), null == oL || oL.removeEventListener("submit", this._domEventHandler, !0), null == oL || oL.removeEventListener("change", this._domEventHandler, !0), null == oL || oL.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == oL || oL.removeEventListener("copy", this._copiedTextHandler, !0), null == oL || oL.removeEventListener("cut", this._copiedTextHandler, !0), null == oL || oL.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(II) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !II.ok) return void this.startIfEnabled();
          const LI = II.config;
          LI.elementsChainAsString && (this._elementsChainAsString = LI.elementsChainAsString);
          const eI = LI.autocapture_opt_out;
          var AI;
          ne(eI) && (null === (AI = this._client) || void 0 === AI || AI.kv.set("$autocapture_disabled_server_side", eI), this._isDisabledServerSide = eI), this.startIfEnabled()
        }
        setElementSelectors(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          II.size ? this._elementSelectorsByOwner.set(LI, new Set(II)) : this._elementSelectorsByOwner.delete(LI);
          const eI = new Set;
          this._elementSelectorsByOwner.forEach((II => {
            II.forEach((II => eI.add(II)))
          })), this._elementSelectors = eI
        }
        getElementSelectors(II, LI) {
          var eI;
          const AI = [];
          return null === (eI = this._elementSelectors) || void 0 === eI || eI.forEach((eI => {
            const XI = null == oL ? void 0 : oL.querySelectorAll(eI);
            null == XI || XI.forEach((XI => {
              II !== XI && LI !== XI || Te(AI, eI) || AI.push(eI)
            }))
          })), AI
        }
        get isEnabled() {
          var II, LI;
          if (this._disposed) return !1;
          const eI = null === (II = this._client) || void 0 === II ? void 0 : II.kv.get(MI),
            AI = this._isDisabledServerSide,
            XI = this._refreshConfig();
          if (!XI.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const aI = XI.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (se(AI) && !ne(eI) && !aI) return !1;
          const KI = null !== (LI = this._isDisabledServerSide) && void 0 !== LI ? LI : !!eI;
          return !!XI.enabled && !KI
        }
        _captureEvent(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            eI = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let AI = eI || jS(II);
          lS(AI) && (AI = AI.parentNode || null);
          const XI = this._compileUrlPatterns();
          var aI;
          "$autocapture" === LI && "click" === II.type && II instanceof MouseEvent && XI.rageclick && (null === (aI = this.rageclicks) || void 0 === aI ? void 0 : aI.isRageClick(II.clientX, II.clientY, II.timeStamp || (new Date).getTime())) && If(AI, XI.rageclick) && this._captureEvent(II, "$rageclick", eI);
          const KI = LI === ty,
            SI = KI ? hX(hX({}, XI), {}, {
              dom_event_allowlist: void 0
            }) : XI;
          if (AI && function(II, LI, eI, AI, XI, aI) {
              var KI;
              if (!PL || Lf(II)) return !1;
              if ((null == eI ? void 0 : eI.url_allowlist) && !OS(eI.url_allowlist, aI)) return !1;
              if ((null == eI ? void 0 : eI.url_ignorelist) && OS(eI.url_ignorelist, aI)) return !1;
              if (null == eI ? void 0 : eI.dom_event_allowlist) {
                const II = eI.dom_event_allowlist;
                if (II && !II.some((II => LI.type === II))) return !1
              }
              const {
                parentIsUsefulElement: SI,
                targetElementList: fI
              } = ef(II, AI);
              if (! function(II, LI) {
                  const eI = null == LI ? void 0 : LI.element_allowlist;
                  if (we(eI)) return !0;
                  for (const AI of II)
                    if (eI.some((II => AI.tagName.toLowerCase() === II))) return !0;
                  return !1
                }(fI, eI)) return !1;
              if (!VS(fI, null == eI ? void 0 : eI.css_selector_allowlist)) return !1;
              if (VS(fI, null !== (KI = null == eI ? void 0 : eI.css_selector_ignorelist) && void 0 !== KI ? KI : xS)) return !1;
              try {
                const eI = PL.getComputedStyle(II);
                if (eI && "pointer" === eI.getPropertyValue("cursor") && "click" === LI.type) return !0
              } catch (II) {}
              const GI = II.tagName.toLowerCase();
              switch (GI) {
                case "html":
                  return !1;
                case "form":
                  return (XI || ["submit"]).indexOf(LI.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (XI || ["change", "click"]).indexOf(LI.type) >= 0;
                default:
                  return SI ? (XI || ["click"]).indexOf(LI.type) >= 0 : (XI || ["click"]).indexOf(LI.type) >= 0 && (QS.indexOf(GI) > -1 || "true" === II.getAttribute("contenteditable"))
              }
            }(AI, II, SI, KI, KI ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: XI.getCurrentUrl
              }
            })) {
            var fI;
            const {
              props: eI,
              explicitNoCapture: aI,
              target: KI
            } = function(II, LI) {
              let {
                e: eI,
                maskAllElementAttributes: AI,
                maskAllText: XI,
                elementAttributeIgnoreList: aI,
                elementsChainAsString: KI,
                disableCaptureUrlHashes: SI
              } = LI;
              var fI, GI;
              if (!WS(II)) return {
                props: {}
              };
              const uI = [II],
                yI = new Set([II]);
              let TI = II;
              for (; TI.parentNode && !FS(TI, "body") && 1e3 > uI.length;)
                if (nS(TI.parentNode)) {
                  const II = TI.parentNode.host;
                  if (yI.has(II)) break;
                  yI.add(II), uI.push(II), TI = II
                } else {
                  if (!WS(TI.parentNode)) break;
                  if (yI.has(TI.parentNode)) break;
                  yI.add(TI.parentNode), uI.push(TI.parentNode), TI = TI.parentNode
                } const HI = "click" === eI.type && "http://www.w3.org/2000/svg" === II.namespaceURI ? uI.findIndex((II => FS(II, "button") || FS(II, "a"))) : -1;
              HI > 0 && (XI = XI || uI.slice(0, HI + 1).some((II => !Af(II) || Xf(II))));
              const vI = [],
                cI = {};
              let JI, BI = !1,
                hI = !1;
              if (iK(uI, (II => {
                  const LI = Af(II);
                  if (FS(II, "a") && !AI && !(null == aI ? void 0 : aI.includes("href"))) {
                    const eI = II.getAttribute("href");
                    BI = !!(LI && eI && Tf(eI)) && (SI ? uX(eI) : eI)
                  }
                  Te(MS(II), "ph-no-capture") && (hI = !0), vI.push(function(II, LI, eI, AI) {
                    let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const aI = II.tagName.toLowerCase(),
                      KI = {
                        tag_name: aI
                      };
                    QS.indexOf(aI) > -1 && !eI && (KI.$el_text = "a" === aI.toLowerCase() || "button" === aI.toLowerCase() ? Py(1024, Hf(II)) : Py(1024, ZS(II)));
                    const SI = MS(II);
                    LI || (null == AI ? void 0 : AI.includes("class")) || 0 >= SI.length || (KI.classes = SI.filter((function(II) {
                      return "" !== II
                    }))), iK(II.attributes, (function(eI) {
                      var aI;
                      if ((!Xf(II) || -1 !== ["name", "id", "class", "aria-label"].indexOf(eI.name)) && !(null == AI ? void 0 : AI.includes(eI.name)) && !LI && Tf(eI.value) && (!me(aI = eI.name) || "_ngcontent" !== aI.substring(0, 10) && "_nghost" !== aI.substring(0, 7))) {
                        let II = eI.value;
                        "class" === eI.name && (II = DS(II).join(" ")), KI["attr__" + eI.name] = Py(1024, "href" === eI.name && XI ? uX(II) : II)
                      }
                    }));
                    let fI = 1,
                      GI = 1,
                      uI = II;
                    for (; uI = by(uI);) fI++, uI.tagName === II.tagName && GI++;
                    return KI.nth_child = fI, KI.nth_of_type = GI, KI
                  }(II, AI, XI, aI, SI)), iK(function(II) {
                    if (!Af(II)) return {};
                    const LI = {};
                    return iK(II.attributes, (function(II) {
                      if (II.name && 0 === II.name.indexOf("data-ph-capture-attribute")) {
                        const eI = II.name.replace("data-ph-capture-attribute-", ""),
                          AI = II.value;
                        eI && AI && Tf(AI) && (LI[eI] = AI)
                      }
                    })), LI
                  }(II), ((II, LI) => {
                    ({}).hasOwnProperty.call(cI, LI) || (cI[LI] = II)
                  }))
                })), hI) return {
                props: {},
                explicitNoCapture: hI
              };
              if (HI > 0 && (II = uI[HI], vI.splice(0, HI)), XI || (vI[0].$el_text = FS(II, "a") || FS(II, "button") ? Hf(II) : ZS(II)), BI) {
                var pI, zI;
                vI[0].attr__href = BI;
                const II = null === (pI = Qf(BI)) || void 0 === pI ? void 0 : pI.host,
                  LI = null == PL || null === (zI = PL.location) || void 0 === zI ? void 0 : zI.host;
                II && LI && II !== LI && (JI = BI)
              }
              return {
                props: VK((CI = eI.type, {
                  $event_type: CI,
                  $ce_version: 1
                }), KI ? {} : {
                  $elements: vI
                }, {
                  $elements_chain: (dI = vI, pe(dI) ? function(II) {
                    return II.map((II => {
                      var LI, eI;
                      let AI = "";
                      if (II.tag_name && (AI += II.tag_name), II.attr_class) {
                        II.attr_class.sort();
                        for (const LI of II.attr_class) AI += `.${LI.replace(/"/g,"")}`
                      }
                      const XI = hX(hX(hX(hX({}, II.text ? {
                          text: II.text
                        } : {}), {}, {
                          "nth-child": null !== (LI = II.nth_child) && void 0 !== LI ? LI : 0,
                          "nth-of-type": null !== (eI = II.nth_of_type) && void 0 !== eI ? eI : 0
                        }, II.href ? {
                          href: II.href
                        } : {}), II.attr_id ? {
                          attr_id: II.attr_id
                        } : {}), II.attributes),
                        aI = {};
                      return EK(XI).sort(((II, LI) => {
                        let [eI] = II, [AI] = LI;
                        return function(II, LI) {
                          return LI > II ? -1 : II > LI ? 1 : 0
                        }(eI, AI)
                      })).forEach((II => {
                        let [LI, eI] = II;
                        return aI[Jf(LI.toString())] = Jf(eI.toString())
                      })), AI += ":", AI += EK(aI).map((II => {
                        let [LI, eI] = II;
                        return `${LI}="${eI}"`
                      })).join(""), AI
                    })).join(";")
                  }(function(II) {
                    return II.map((II => {
                      var LI, eI;
                      const AI = {
                        text: null === (LI = II.$el_text) || void 0 === LI ? void 0 : LI.slice(0, 400),
                        tag_name: II.tag_name,
                        href: null === (eI = II.attr__href) || void 0 === eI ? void 0 : eI.slice(0, 2048),
                        attr_class: Bf(II),
                        attr_id: II.attr__id,
                        nth_child: II.nth_child,
                        nth_of_type: II.nth_of_type,
                        attributes: {}
                      };
                      return EK(II).filter((II => {
                        let [LI] = II;
                        return 0 === LI.indexOf("attr__")
                      })).forEach((II => {
                        let [LI, eI] = II;
                        return AI.attributes[LI] = eI
                      })), AI
                    }))
                  }(dI)) : "")
                }, (null === (fI = vI[0]) || void 0 === fI ? void 0 : fI.$el_text) ? {
                  $el_text: null === (GI = vI[0]) || void 0 === GI ? void 0 : GI.$el_text
                } : {}, JI && "click" === eI.type ? {
                  $external_click_url: JI
                } : {}, cI),
                target: II
              };
              var dI, CI
            }(AI, {
              e: II,
              maskAllElementAttributes: XI.maskAllElementAttributes,
              maskAllText: XI.maskAllText,
              elementAttributeIgnoreList: XI.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: XI.disableCaptureUrlHashes
            });
            if (aI) return !1;
            const SI = this.getElementSelectors(AI, KI);
            if (SI && SI.length > 0 && (eI.$element_selectors = SI), LI === ty) {
              const LI = II.type || "clipboard";
              if ("paste" !== LI) {
                var GI, uI;
                const II = null == PL || null === (GI = PL.getSelection()) || void 0 === GI ? void 0 : GI.toString(),
                  LI = NS(II);
                if (!LI) return !1;
                eI.$selected_content = LI, eI.$clipboard_text_length = null !== (uI = null == II ? void 0 : II.length) && void 0 !== uI ? uI : 0
              }
              eI.$copy_type = LI
            }
            return null === (fI = this._client) || void 0 === fI || fI.capture(LI, eI), !0
          }
        }
        isBrowserSupported() {
          return ze(null == oL ? void 0 : oL.querySelectorAll)
        }
      },
      oy = class {
        constructor(II) {
          this._instance = II
        }
        refresh(II) {
          const LI = this._instance.config,
            eI = de(LI.autocapture) ? LI.autocapture : void 0;
          II.enabled = !!LI.autocapture, II.rageclick = LI.rageclick, II.maskAllElementAttributes = LI.mask_all_element_attributes, II.maskAllText = LI.mask_all_text, II.disableCaptureUrlHashes = LI.disable_capture_url_hashes, II.getCurrentUrl = LI.get_current_url, II.remoteRequestsDisabled = this._instance._shouldDisableFlags(), II.url_allowlist = null == eI ? void 0 : eI.url_allowlist, II.url_ignorelist = null == eI ? void 0 : eI.url_ignorelist, II.dom_event_allowlist = null == eI ? void 0 : eI.dom_event_allowlist, II.element_allowlist = null == eI ? void 0 : eI.element_allowlist, II.css_selector_allowlist = null == eI ? void 0 : eI.css_selector_allowlist, II.css_selector_ignorelist = null == eI ? void 0 : eI.css_selector_ignorelist, II.element_attribute_ignorelist = null == eI ? void 0 : eI.element_attribute_ignorelist, II.capture_copied_text = null == eI ? void 0 : eI.capture_copied_text
        }
      };
    const IT = jK("[ExceptionAutocapture]"),
      LT = () => {},
      eT = II => {
        var LI;
        if (ze(II)) return null !== (LI = II.__posthog_layer__) && void 0 !== LI ? LI : II.__rrweb_layer__
      };

    function AT(II, LI, eI) {
      try {
        if (!(LI in II)) return LT;
        const AI = {
            next: II[LI]
          },
          XI = eI((function() {
            for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
            return AI.next.apply(this, LI)
          }));
        return ze(XI) && (XI.prototype = XI.prototype || {}, Object.defineProperties(XI, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: AI
          }
        })), II[LI] = XI, () => {
          if (II[LI] === XI) return void(II[LI] = AI.next);
          let eI = II[LI],
            aI = eT(eI);
          for (; aI;) {
            if (aI.next === XI) return void(aI.next = AI.next);
            eI = aI.next, aI = eT(eI)
          }
        }
      } catch (II) {
        return LT
      }
    }
    const XT = jK("[TracingHeaders]"),
      aT = jK("[Web Vitals]"),
      KT = 9e5,
      ST = ["CLS", "FCP", "INP", "LCP"],
      fT = ["INP", "LCP"],
      GT = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      uT = "disabled",
      yT = "lazy_loading",
      TT = jK("[SessionRecording]"),
      HT = [lL, nL, DL, OL, ML, NL, ZL, jL, QL],
      vT = jK("[Heatmaps]");

    function cT(II) {
      return de(II) && "clientX" in II && "clientY" in II && Fe(II.clientX) && Fe(II.clientY)
    }
    const JT = jK("[Product Tours]"),
      BT = II => {
        var LI;
        return !II.config.disable_product_tours && !!(null === (LI = II.persistence) || void 0 === LI ? void 0 : LI.get_property(EI))
      },
      hT = ["$set_once", "$set"],
      pT = jK("[SiteApps]"),
      zT = "Error while initializing PostHog app with config id ",
      dT = (II, LI) => (null == II ? void 0 : II.then) ? II.then(LI) : LI(II),
      CT = "SDK is not enabled or survey functionality is not yet loaded",
      wT = "Disabled. Not loading surveys.";
    var mT = class {
      constructor(II, LI) {
        this._configSource = II, this._initialClientState = LI, this.name = dy, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = II => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!II.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), yy.warn("Remote config unavailable. Not loading surveys.");
          const LI = II.config.surveys;
          if (We(LI)) return yy.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = ne(LI) ? LI : LI.length > 0, yy.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = II => {
          this._activeMatchingSurveyCallbacks.slice().forEach((LI => this._notifyActiveMatchingSurveyCallback(LI, II)))
        }
      }
      setup(II) {
        if (!this._disposed) return this._initializingClient = II, dT(II.kv.initialize(), (() => {
          if (this._initializingClient !== II || this._disposed) return;
          this._initializingClient = void 0, this._client = II;
          const LI = II.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? LI.dispose() : (this._remoteConfigSubscription = LI, this.loadIfEnabled())
        }))
      }
      dispose() {
        var II, LI, eI, AI, XI;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, null === (LI = this._surveyEventReceiver) || void 0 === LI || LI.dispose(), this._surveyEventReceiver = null, null === (eI = this._surveyManager) || void 0 === eI || null === (AI = eI.dispose) || void 0 === AI || AI.call(eI), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((II => {
          II.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (XI = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === XI || XI.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((II => clearTimeout(II))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var II, LI;
        null === (II = this._surveyManager) || void 0 === II || null === (LI = II.clearInMemoryInProgressSurveyState) || void 0 === LI || LI.call(II);
        try {
          var eI;
          null === (eI = this._surveyEventReceiver) || void 0 === eI || eI.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const II = [];
          for (let LI = 0; LI < localStorage.length; LI++) {
            const eI = localStorage.key(LI);
            ((null == eI ? void 0 : eI.startsWith("seenSurvey_")) || (null == eI ? void 0 : eI.startsWith("inProgressSurvey_"))) && II.push(eI)
          }
          II.forEach((II => localStorage.removeItem(II)))
        } catch (II) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const II = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void yy.info("Already initializing surveys, skipping...");
        if (II.disableSurveys) return void yy.info(wT);
        if (II.cookielessMode && this._configSource.isOptedOut()) return void yy.info("Not loading surveys in cookieless mode without consent.");
        const LI = this._configSource.getExtensions();
        if (!LI) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (we(this._isSurveysEnabled) && !II.advancedEnableSurveys) return;
        const eI = this._isSurveysEnabled || II.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const II = LI.generateSurveys;
          if (II) return this._completeSurveyInitialization(II, eI), void(this._isInitializingSurveys = !1);
          const AI = LI.loadExternalDependency;
          if (!AI) return this._handleSurveyLoadError(VL), void(this._isInitializingSurveys = !1);
          AI((II => {
            try {
              if (this._disposed) return;
              const LI = this._configSource.getExtensions();
              II || !(null == LI ? void 0 : LI.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", II) : this._completeSurveyInitialization(LI.generateSurveys, eI)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (II) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", II), II
        }
      }
      _completeSurveyInitialization(II, LI) {
        var eI, AI;
        if (this._disposed) return;
        this._surveyManager = II(LI), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const XI = null === (eI = null !== (AI = this._client) && void 0 !== AI ? AI : this._initialClientState) || void 0 === eI ? void 0 : eI.kv.get(KL);
        XI && this._registerEventOrActionBasedSurveys(XI), yy.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(II, LI) {
        this._surveyInitializationFailed = !0, yy.error(II, LI), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: II
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: II
        })
      }
      onSurveysLoaded(II) {
        return this._surveyCallbacks.push(II), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((LI => LI !== II))
        }
      }
      getSurveys(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var eI;
        const AI = null !== (eI = this._client) && void 0 !== eI ? eI : this._initialClientState;
        if (!AI || this._disposed) return;
        if (this._config.disableSurveys) return yy.info(wT), II([]);
        const XI = AI.kv.get(KL);
        if (XI && !LI) return II(XI, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((LI => {
          let {
            surveys: eI,
            context: AI
          } = LI;
          this._disposed || II(eI, AI)
        })).catch((II => yy.error("Error in survey callback", II)));
        const aI = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: AI.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((II => {
          try {
            return this._handleSurveyResponse(AI, II)
          } catch (II) {
            return yy.error("Error processing surveys response", II), this._handleSurveyResponse(AI, {
              statusCode: 0,
              error: II
            })
          }
        }), (II => this._handleSurveyResponse(AI, {
          statusCode: 0,
          error: II
        })));
        this._getSurveysInFlightPromise = aI;
        const KI = () => {
          this._getSurveysInFlightPromise === aI && (this._getSurveysInFlightPromise = null)
        };
        aI.then((LI => {
          KI(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(LI.context), II(LI.surveys, LI.context))
        }), KI).catch((II => yy.error("Error in survey callback", II)))
      }
      _sendSurveysRequest(II, LI) {
        const eI = this._client;
        return eI ? eI.sendRequest(II, LI) : new Promise((II => II({
          statusCode: 0,
          error: new Error(CT)
        })))
      }
      _handleSurveyResponse(II, LI) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: CT
          }
        };
        const eI = LI.statusCode;
        if (200 !== eI || !LI.json) {
          const II = `Surveys API could not be loaded, status: ${eI}`;
          return 0 !== eI ? yy.error(II) : LI.error || yy.warn(II), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: II
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const AI = LI.json.surveys || [];
        return II.kv.set({
          [KL]: AI,
          [SL]: Date.now()
        }), this._registerEventOrActionBasedSurveys(AI), {
          surveys: AI,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(II) {
        var LI;
        const eI = II.filter((II => function(II) {
          return !(!II.start_date || II.end_date)
        }(II) && (Iy(II) || function(II) {
          var LI;
          return !!(null === (LI = II.conditions) || void 0 === LI || null === (LI = LI.actions) || void 0 === LI || null === (LI = LI.values) || void 0 === LI ? void 0 : LI.length)
        }(II))));
        null === (LI = this._surveyEventReceiver) || void 0 === LI || LI.replace(eI)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var II, LI;
        const eI = null === (II = null !== (LI = this._client) && void 0 !== LI ? LI : this._initialClientState) || void 0 === II ? void 0 : II.kv.get(SL);
        return Fe(eI) && Date.now() - eI > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Fe(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(II, LI) {
        var eI;
        const AI = {
          id: II,
          current_iteration: null !== (eI = null == LI ? void 0 : LI.iteration) && void 0 !== eI ? eI : null
        };
        Ty(AI);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (II) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(II) {
        for (const LI of this._surveyCallbacks) try {
          if (!II.isLoaded) return LI([], II);
          this.getSurveys(LI)
        } catch (II) {
          yy.error("Error in survey callback", II)
        }
      }
      getActiveMatchingSurveys(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!We(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(II, LI);
        yy.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(II) {
        var LI, eI;
        if (this._disposed) return () => {};
        const AI = {
          callback: II,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(AI), this._startActiveMatchingSurveyConditions();
        const XI = null === (LI = null !== (eI = this._client) && void 0 !== eI ? eI : this._initialClientState) || void 0 === LI ? void 0 : LI.kv.get(KL);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !XI && !We(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(AI, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(AI), () => {
          var II;
          AI.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((II => II !== AI)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (II = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === II || II.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var II, LI, eI;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (II = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== II || (this._activeMatchingSurveyConditionsUnsubscribe = null === (LI = (eI = this._configSource).onMatchingConditionsChanged) || void 0 === LI ? void 0 : LI.call(eI, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(II, LI) {
        if (this._disposed || !II.active) return;
        const eI = ++II.revision,
          AI = AI => {
            if (!this._disposed && II.active && eI === II.revision) try {
              const eI = null != LI ? LI : {
                  isLoaded: !0
                },
                XI = JSON.stringify([AI, eI]);
              if (XI === II.lastResult) return;
              II.lastResult = XI, II.callback(AI, eI)
            } catch (II) {
              yy.error("Error in active matching surveys callback", II)
            }
          };
        try {
          LI && !LI.isLoaded ? AI([]) : this.getActiveMatchingSurveys(AI)
        } catch (II) {
          yy.error("Error in active matching surveys callback", II)
        }
      }
      _getSurveyById(II) {
        let LI = null;
        return this.getSurveys((eI => {
          var AI;
          LI = null !== (AI = eI.find((LI => LI.id === II))) && void 0 !== AI ? AI : null
        })), LI
      }
      _checkSurveyEligibility(II) {
        if (We(this._surveyManager)) return {
          eligible: !1,
          reason: CT
        };
        const LI = "string" == typeof II ? this._getSurveyById(II) : II;
        return LI ? this._surveyManager.checkSurveyEligibility(LI) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(II) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (We(this._surveyManager)) return {
          eligible: !1,
          reason: CT
        };
        const LI = "string" == typeof II ? this._getSurveyById(II) : II;
        return LI ? this._surveyManager.checkSurveyRenderability(LI) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(II) {
        if (We(this._surveyManager)) return yy.warn("init was not called"), {
          visible: !1,
          disabledReason: CT
        };
        const LI = this._checkSurveyRenderability(II);
        return {
          visible: LI.eligible,
          disabledReason: LI.reason
        }
      }
      canRenderSurveyAsync(II, LI) {
        return We(this._surveyManager) ? (yy.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: CT
        })) : new Promise((eI => {
          this.getSurveys((LI => {
            var AI;
            const XI = null !== (AI = LI.find((LI => LI.id === II))) && void 0 !== AI ? AI : null;
            if (XI) {
              const II = this._checkSurveyRenderability(XI);
              eI({
                visible: II.eligible,
                disabledReason: II.reason
              })
            } else eI({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), LI)
        }))
      }
      renderSurvey(II, LI, eI) {
        var AI;
        if (!this._configSource.isCapturing()) return;
        if (We(this._surveyManager)) return void yy.warn("init was not called");
        const XI = "string" == typeof II ? this._getSurveyById(II) : II;
        if (!(null == XI ? void 0 : XI.id)) return void yy.warn("Survey not found");
        if (!Hy.includes(XI.type)) return void yy.warn(`Surveys of type ${XI.type} cannot be rendered in the app`);
        const aI = null == oL ? void 0 : oL.querySelector(LI);
        if (aI) {
          if (null === (AI = XI.appearance) || void 0 === AI ? void 0 : AI.surveyPopupDelaySeconds) {
            yy.info(`Rendering survey ${XI.id} with delay of ${XI.appearance.surveyPopupDelaySeconds} seconds`);
            const II = setTimeout((() => {
              var LI, AI;
              this._renderTimeouts.delete(II), !this._disposed && this._configSource.isCapturing() && (yy.info(`Rendering survey ${XI.id} with delay of ${null===(LI=XI.appearance)||void 0===LI?void 0:LI.surveyPopupDelaySeconds} seconds`), null === (AI = this._surveyManager) || void 0 === AI || AI.renderSurvey(XI, aI, eI), yy.info(`Survey ${XI.id} rendered`))
            }), 1e3 * XI.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(II)
          }
          this._surveyManager.renderSurvey(XI, aI, eI)
        } else yy.warn("Survey element not found")
      }
      displaySurvey(II, LI) {
        var eI;
        if (!this._configSource.isCapturing()) return;
        if (We(this._surveyManager)) return void yy.warn("init was not called");
        const AI = this._getSurveyById(II);
        if (!AI) return void yy.warn("Survey not found");
        let XI = AI;
        if ((null === (eI = AI.appearance) || void 0 === eI ? void 0 : eI.surveyPopupDelaySeconds) && LI.ignoreDelay && (XI = hX(hX({}, AI), {}, {
            appearance: hX(hX({}, AI.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), LI.displayType !== lG && LI.initialResponses && yy.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === LI.ignoreConditions) {
          const II = this._checkSurveyEligibility(AI);
          if (!II.eligible) return void yy.warn("Survey is not eligible to be displayed: ", II.reason)
        }
        LI.displayType !== nG ? this._surveyManager.handlePopoverSurvey(XI, LI) : this.renderSurvey(XI, LI.selector, LI.properties)
      }
      cancelPendingSurvey(II) {
        We(this._surveyManager) ? yy.warn("init was not called") : this._surveyManager.cancelSurvey(II)
      }
      handlePageUnload() {
        var II, LI;
        null === (II = this._surveyManager) || void 0 === II || null === (LI = II.handlePageUnload) || void 0 === LI || LI.call(II)
      }
    };

    function UT(II, LI, eI) {
      if (We(II)) return !1;
      switch (eI) {
        case "exact":
          return II === LI;
        case "contains": {
          const eI = LI.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(eI, "i").test(II)
        }
        case "regex":
          try {
            return new RegExp(LI).test(II)
          } catch (II) {
            return !1
          }
        default:
          return !1
      }
    }
    var sT = class {
        constructor(II) {
          this._instance = II, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new qu, this._checkStep = (II, LI) => this._checkStepEvent(II, LI) && this._checkStepUrl(II, LI) && this._checkStepElement(II, LI) && this._checkStepProperties(II, LI), this._checkStepEvent = (II, LI) => !(null == LI ? void 0 : LI.event) || (null == II ? void 0 : II.event) === (null == LI ? void 0 : LI.event)
        }
        init() {
          var II, LI;
          we(null === (II = this._instance) || void 0 === II ? void 0 : II._addCaptureHook) || (this._captureHookUnsubscribe = null === (LI = this._instance) || void 0 === LI ? void 0 : LI._addCaptureHook(((II, LI) => {
            this.on(II, LI)
          })))
        }
        dispose() {
          var II, LI;
          null === (II = this._captureHookUnsubscribe) || void 0 === II || II.call(this), this._captureHookUnsubscribe = void 0, null === (LI = this._instance) || void 0 === LI || null === (LI = LI.autocapture) || void 0 === LI || LI.setElementSelectors(new Set, this), this._debugEventEmitter = new qu
        }
        register(II) {
          var LI, eI;
          if (!we(null === (LI = this._instance) || void 0 === LI ? void 0 : LI._addCaptureHook) && (II.forEach((II => {
              var LI;
              this._actionRegistry.add(II), null === (LI = II.steps) || void 0 === LI || LI.forEach((II => {
                this._actionEvents.add((null == II ? void 0 : II.event) || "")
              }))
            })), null === (eI = this._instance) || void 0 === eI ? void 0 : eI.autocapture)) {
            const II = new Set;
            this._actionRegistry.forEach((LI => {
              var eI;
              null === (eI = LI.steps) || void 0 === eI || eI.forEach((LI => {
                (null == LI ? void 0 : LI.selector) && II.add(LI.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(II, this)
          }
        }
        replace(II) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(II)
        }
        on(II, LI) {
          null != LI && 0 != II.length && (this._actionEvents.has(II) || this._actionEvents.has(LI.event)) && this._actionRegistry.forEach((II => {
            this._checkAction(LI, II) && this._debugEventEmitter.emit("actionCaptured", II.name)
          }))
        }
        _addActionHook(II) {
          this.onAction("actionCaptured", (LI => II(LI)))
        }
        _checkAction(II, LI) {
          if (null == (null == LI ? void 0 : LI.steps)) return !1;
          for (const eI of LI.steps)
            if (this._checkStep(II, eI)) return !0;
          return !1
        }
        onAction(II, LI) {
          return this._debugEventEmitter.on(II, LI)
        }
        _checkStepUrl(II, LI) {
          if (null == LI ? void 0 : LI.url) {
            var eI;
            const AI = null == II || null === (eI = II.properties) || void 0 === eI ? void 0 : eI.$current_url;
            if (!AI || "string" != typeof AI) return !1;
            if (!UT(AI, LI.url, LI.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(II, LI) {
          return !!this._checkStepHref(II, LI) && !!this._checkStepText(II, LI) && !!this._checkStepSelector(II, LI)
        }
        _checkStepHref(II, LI) {
          var eI;
          if (!(null == LI ? void 0 : LI.href)) return !0;
          const AI = this._getElementsList(II);
          if (AI.length > 0) return AI.some((II => UT(II.href, LI.href, LI.href_matching || "exact")));
          const XI = (null == II || null === (eI = II.properties) || void 0 === eI ? void 0 : eI.$elements_chain) || "";
          return !!XI && UT(function(II) {
            const LI = II.match(/(?::|")href="(.*?)"/);
            return LI ? LI[1] : ""
          }(XI), LI.href, LI.href_matching || "exact")
        }
        _checkStepText(II, LI) {
          var eI;
          if (!(null == LI ? void 0 : LI.text)) return !0;
          const AI = this._getElementsList(II);
          if (AI.length > 0) return AI.some((II => UT(II.text, LI.text, LI.text_matching || "exact") || UT(II.$el_text, LI.text, LI.text_matching || "exact")));
          const XI = (null == II || null === (eI = II.properties) || void 0 === eI ? void 0 : eI.$elements_chain) || "";
          return !!XI && (aI = function(II) {
            const LI = [],
              eI = /(?::|")text="(.*?)"/g;
            let AI;
            for (; !We(AI = eI.exec(II));) LI.includes(AI[1]) || LI.push(AI[1]);
            return LI
          }(XI), KI = LI.text, SI = LI.text_matching || "exact", aI.some((II => UT(II, KI, SI))));
          var aI, KI, SI
        }
        _checkStepSelector(II, LI) {
          var eI, AI;
          if (!(null == LI ? void 0 : LI.selector)) return !0;
          const XI = null == II || null === (eI = II.properties) || void 0 === eI ? void 0 : eI.$element_selectors;
          if (null == XI ? void 0 : XI.includes(LI.selector)) return !0;
          const aI = (null == II || null === (AI = II.properties) || void 0 === AI ? void 0 : AI.$elements_chain) || "";
          if (LI.selector_regex && aI) try {
            return new RegExp(LI.selector_regex).test(aI)
          } catch (II) {
            return !1
          }
          return !1
        }
        _getElementsList(II) {
          var LI;
          return null == (null == II || null === (LI = II.properties) || void 0 === LI ? void 0 : LI.$elements) ? [] : null == II ? void 0 : II.properties.$elements
        }
        _checkStepProperties(II, LI) {
          return !(null == LI ? void 0 : LI.properties) || 0 === LI.properties.length || Xy(LI.properties.reduce(((II, LI) => {
            const eI = pe(LI.value) ? LI.value.map(String) : null != LI.value ? [String(LI.value)] : [];
            return II[LI.key] = {
              values: eI,
              operator: LI.operator || "exact"
            }, II
          }), {}), null == II ? void 0 : II.properties)
        }
      },
      WT = class {
        constructor(II, LI) {
          var eI, AI;
          this._pendingActivatedItems = [], this._instance = II, this._onActivationChanged = LI, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (eI = this._instance) || void 0 === eI || null === (AI = eI.onSessionId) || void 0 === AI ? void 0 : AI.call(eI, (II => this._onSessionIdChanged(II)))
        }
        _shouldPersistArmedActivation(II) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(II) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(II, LI) {
          return !!II && Xy(II.propertyFilters, null == LI ? void 0 : LI.properties)
        }
        _buildEventToItemMap(II, LI) {
          const eI = new Map;
          return II.forEach((II => {
            var AI;
            null === (AI = II.conditions) || void 0 === AI || null === (AI = AI[LI]) || void 0 === AI || null === (AI = AI.values) || void 0 === AI || AI.forEach((LI => {
              if (null == LI ? void 0 : LI.name) {
                const AI = eI.get(LI.name) || [];
                AI.push(II.id), eI.set(LI.name, AI)
              }
            }))
          })), eI
        }
        _getMatchingItems(II, LI, eI) {
          const AI = (eI === hG ? this._eventToItems : this._cancelEventToItems).get(II);
          let XI = [];
          return this._getItems((II => {
            XI = II.filter((II => null == AI ? void 0 : AI.includes(II.id)))
          })), XI.filter((AI => {
            var XI;
            const aI = null === (XI = AI.conditions) || void 0 === XI || null === (XI = XI[eI]) || void 0 === XI || null === (XI = XI.values) || void 0 === XI ? void 0 : XI.find((LI => LI.name === II));
            return this._doesEventMatchFilter(aI, LI)
          }))
        }
        register(II) {
          this._register(II, !1)
        }
        replace(II) {
          this._register(II, !0)
        }
        _register(II, LI) {
          var eI;
          we(null === (eI = this._instance) || void 0 === eI ? void 0 : eI._addCaptureHook) || (this._setupEventBasedItems(II, LI), this._setupActionBasedItems(II, LI))
        }
        _setupActionBasedItems(II, LI) {
          const eI = II.filter((II => {
            var LI;
            return null === (LI = II.conditions) || void 0 === LI || null === (LI = LI.actions) || void 0 === LI || null === (LI = LI.values) || void 0 === LI ? void 0 : LI.length
          }));
          var AI;
          if (LI && this._actionToItems.clear(), 0 === eI.length) return void(LI && (null === (AI = this._actionMatcher) || void 0 === AI || AI.replace([])));
          this._actionMatcher || (this._actionMatcher = new sT(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((II => this.onAction(II))));
          const XI = [];
          eI.forEach((II => {
            var LI;
            null === (LI = II.conditions) || void 0 === LI || null === (LI = LI.actions) || void 0 === LI || LI.values.forEach((LI => {
              if (XI.push(LI), LI.name) {
                var eI;
                const AI = null !== (eI = this._actionToItems.get(LI.name)) && void 0 !== eI ? eI : [];
                AI.includes(II.id) || AI.push(II.id), this._actionToItems.set(LI.name, AI)
              }
            }))
          })), LI ? this._actionMatcher.replace(XI) : this._actionMatcher.register(XI)
        }
        _mergeItemMaps(II, LI) {
          LI.forEach(((LI, eI) => {
            var AI;
            const XI = null !== (AI = II.get(eI)) && void 0 !== AI ? AI : [];
            LI.forEach((II => {
              XI.includes(II) || XI.push(II)
            })), II.set(eI, XI)
          }))
        }
        _setupEventBasedItems(II, LI) {
          var eI, AI;
          const XI = II.filter((II => {
              var LI, eI;
              return (null === (LI = II.conditions) || void 0 === LI ? void 0 : LI.events) && (null === (eI = II.conditions) || void 0 === eI || null === (eI = eI.events) || void 0 === eI || null === (eI = eI.values) || void 0 === eI ? void 0 : eI.length) > 0
            })),
            aI = II.filter((II => {
              var LI, eI;
              return (null === (LI = II.conditions) || void 0 === LI ? void 0 : LI.cancelEvents) && (null === (eI = II.conditions) || void 0 === eI || null === (eI = eI.cancelEvents) || void 0 === eI || null === (eI = eI.values) || void 0 === eI ? void 0 : eI.length) > 0
            })),
            KI = this._buildEventToItemMap(II, hG),
            SI = this._buildEventToItemMap(II, pG);
          LI ? (this._eventToItems = KI, this._cancelEventToItems = SI) : (this._mergeItemMaps(this._eventToItems, KI), this._mergeItemMaps(this._cancelEventToItems, SI)), (0 !== XI.length || 0 !== aI.length || II.some((II => {
            var LI;
            return null === (LI = II.conditions) || void 0 === LI || null === (LI = LI.actions) || void 0 === LI || null === (LI = LI.values) || void 0 === LI ? void 0 : LI.length
          }))) && (null !== (eI = this._captureHookUnsubscribe) && void 0 !== eI || (this._captureHookUnsubscribe = null === (AI = this._instance) || void 0 === AI ? void 0 : AI._addCaptureHook(((II, LI) => {
            this.onEvent(II, LI)
          }))))
        }
        onEvent(II, LI) {
          var eI, AI;
          const XI = this._getLogger(),
            aI = (null == LI || null === (eI = LI.properties) || void 0 === eI ? void 0 : eI.$survey_id) || (null == LI || null === (AI = LI.properties) || void 0 === AI ? void 0 : AI.$product_tour_id);
          if (aI && this.getActivatedIds().includes(aI)) {
            const eI = this._activationOutcome(II, aI, LI);
            if ("consume" === eI) return XI.info("event consumed activated item, removing it", {
              event: II,
              itemId: aI
            }), void this._deactivateItems([aI]);
            if ("persist" === eI) return XI.info("shown item promoted to persisted activation", {
              event: II,
              itemId: aI
            }), this._persistActivation(aI), void this._clearActivationTimestamps([aI])
          }
          if (this._cancelEventToItems.has(II)) {
            const eI = this._getMatchingItems(II, LI, pG);
            eI.length > 0 && (XI.info("cancel event matched, cancelling items", {
              event: II,
              itemsToCancel: eI.map((II => II.id))
            }), this._deactivateItems(eI.map((II => II.id))), eI.forEach((II => this._cancelPendingItem(II.id))))
          }
          if (!this._eventToItems.has(II)) return;
          XI.info("event name matched", {
            event: II,
            eventPayload: LI,
            items: this._eventToItems.get(II)
          });
          const KI = this._getMatchingItems(II, LI, hG);
          this._activateItems(KI.map((II => II.id)))
        }
        onAction(II) {
          this._actionToItems.has(II) && this._activateItems(this._actionToItems.get(II) || [])
        }
        _activateItems(II) {
          var LI, eI;
          if (0 === II.length) return;
          const AI = !!(null === (LI = this._instance) || void 0 === LI || null === (eI = LI.get_session_id) || void 0 === eI ? void 0 : eI.call(LI)),
            XI = [];
          for (const aI of II) AI && this._shouldPersistArmedActivation(aI) ? this._persistActivation(aI) && this._recordActivationTimestamp(aI) : XI.push(aI);
          XI.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...XI])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(II) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((LI => LI !== II));
          const LI = this._getPersistedActivatedIds();
          return !LI.includes(II) && (this._setActivatedItems([...LI, II]), this._stampActivationSession(), !0)
        }
        _deactivateItems(II) {
          const LI = new Set(II);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((II => !LI.has(II)));
          const eI = this._getRawPersistedActivatedIds(),
            AI = eI.filter((II => !LI.has(II)));
          AI.length !== eI.length && (this._setActivatedItems(AI), 0 === AI.length && this._clearActivationSession()), this._clearActivationTimestamps(II), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var II;
            null === (II = this._onActivationChanged) || void 0 === II || II.call(this)
          } catch (II) {
            this._getLogger().error("Error while handling activated items change", II)
          }
        }
        _getRawActivationTimestamps() {
          var II;
          const LI = this._getActivationTimestampsKey();
          if (!LI) return {};
          const eI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[LI];
          return eI && "object" == typeof eI ? eI : {}
        }
        _recordActivationTimestamp(II) {
          if (!this._getActivationTimestampsKey()) return;
          const LI = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(hX(hX({}, LI), {}, {
            [II]: Date.now()
          }))
        }
        _clearActivationTimestamps(II) {
          if (!this._getActivationTimestampsKey()) return;
          const LI = this._getRawActivationTimestamps(),
            eI = {};
          let AI = !1;
          for (const [XI, aI] of Object.entries(LI)) II.includes(XI) ? AI = !0 : eI[XI] = aI;
          AI && (Ce(eI) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(eI))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(II) {
          if (!this._getPersistedActivatedIds().includes(II)) return;
          const LI = this._getRawActivationTimestamps()[II];
          return Fe(LI) ? LI : void 0
        }
        _getRawPersistedActivatedIds() {
          var II;
          const LI = this._getActivatedKey();
          return (null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[LI]) || []
        }
        _getPersistedActivatedIds() {
          var II, LI, eI;
          const AI = this._getRawPersistedActivatedIds();
          if (0 === AI.length) return [];
          const XI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[this._getActivatedSessionKey()],
            aI = null === (LI = this._instance) || void 0 === LI || null === (eI = LI.get_session_id) || void 0 === eI ? void 0 : eI.call(LI);
          return aI && XI === aI ? AI : []
        }
        _stampActivationSession() {
          var II, LI;
          const eI = null === (II = this._instance) || void 0 === II || null === (LI = II.get_session_id) || void 0 === LI ? void 0 : LI.call(II);
          eI && this._setActivatedSession(eI)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(II) {
          var LI;
          const eI = null === (LI = this._instance) || void 0 === LI || null === (LI = LI.persistence) || void 0 === LI ? void 0 : LI.props[this._getActivatedSessionKey()];
          if (eI && eI !== II) {
            const II = this._getRawPersistedActivatedIds(),
              LI = this._getRawActivationTimestamps();
            II.length > 0 && (this._setActivatedItems([]), II.filter((II => Fe(LI[II]))).forEach((II => this._cancelPendingItem(II)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), II.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((II => !this._isItemPermanentlyIneligible(II)))
        }
        dispose() {
          var II, LI, eI;
          null === (II = this._sessionIdUnsubscribe) || void 0 === II || II.call(this), this._sessionIdUnsubscribe = void 0, null === (LI = this._captureHookUnsubscribe) || void 0 === LI || LI.call(this), this._captureHookUnsubscribe = void 0, null === (eI = this._actionMatcher) || void 0 === eI || eI.dispose(), this._actionMatcher = void 0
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
      FT = class extends WT {
        constructor(II, LI) {
          super(II, LI)
        }
        _getActivatedKey() {
          return fL
        }
        _getActivatedSessionKey() {
          return GL
        }
        _getActivationTimestampsKey() {
          return uL
        }
        _writeActivationTimestamps(II) {
          var LI;
          null === (LI = this._instance) || void 0 === LI || null === (LI = LI.persistence) || void 0 === LI || LI.register({
            $surveys_activated_timestamps: II
          })
        }
        _clearActivationTimestampsStore() {
          var II;
          null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II || II.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(II) {
          var LI;
          let eI;
          this._getItems((LI => {
            eI = LI.find((LI => LI.id === II))
          }));
          const AI = null == eI || null === (LI = eI.appearance) || void 0 === LI ? void 0 : LI.surveyPopupDelaySeconds;
          return Fe(AI) && AI > 0
        }
        _getShownEventName() {
          return wG
        }
        _getItems(II) {
          var LI;
          null === (LI = this._instance) || void 0 === LI || LI.getSurveys(II)
        }
        _cancelPendingItem(II) {
          var LI;
          null === (LI = this._instance) || void 0 === LI || LI.cancelPendingSurvey(II)
        }
        _getLogger() {
          return yy
        }
        _setActivatedItems(II) {
          var LI;
          null === (LI = this._instance) || void 0 === LI || null === (LI = LI.persistence) || void 0 === LI || LI.register({
            $surveys_activated: II
          })
        }
        _setActivatedSession(II) {
          var LI;
          null === (LI = this._instance) || void 0 === LI || null === (LI = LI.persistence) || void 0 === LI || LI.register({
            $surveys_activated_session: II
          })
        }
        _clearActivatedSession() {
          var II;
          null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II || II.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(II, LI, eI) {
          var AI;
          if (II === UG && !1 === (null == eI || null === (AI = eI.properties) || void 0 === AI ? void 0 : AI.$survey_completed)) return "ignore";
          let XI;
          return this._getItems((II => {
            XI = II.find((II => II.id === LI))
          })), !XI || function(II) {
            var LI;
            return Iy(II) && !!(null === (LI = II.conditions) || void 0 === LI || null === (LI = LI.events) || void 0 === LI ? void 0 : LI.repeatedActivation) || "always" === II.schedule
          }(XI) ? II === wG ? "consume" : "ignore" : II === wG ? "persist" : II === mG || II === UG ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      lT = class {
        constructor(II) {
          this._instance = II
        }
        initialize() {}
        get(II) {
          if ("string" == typeof II) return this._instance.get_property(II);
          const LI = {};
          for (const eI of II) {
            const II = this._instance.get_property(eI);
            we(II) || (LI[eI] = II)
          }
          return LI
        }
        set(II, LI) {
          this._instance.register("string" == typeof II ? {
            [II]: LI
          } : II)
        }
        remove(II) {
          "string" != typeof II ? II.forEach((II => this._instance.unregister(II))) : this._instance.unregister(II)
        }
      },
      nT = class {
        constructor(II) {
          this._instance = II
        }
        get() {
          const II = this._instance.config;
          return {
            disableSurveys: II.disable_surveys,
            cookielessMode: !!II.cookieless_mode,
            advancedEnableSurveys: II.advanced_enable_surveys,
            requestTimeoutMs: II.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const II = null == Se ? void 0 : Se.__PosthogExtensions__;
          if (!II) return;
          const {
            generateSurveys: LI,
            loadExternalDependency: eI
          } = II;
          return {
            generateSurveys: LI ? II => LI(this._instance, II) : void 0,
            loadExternalDependency: eI ? II => eI(this._instance, "surveys", II) : void 0
          }
        }
        createEventReceiver(II) {
          return new FT(this._instance, II)
        }
        onMatchingConditionsChanged(II) {
          const LI = this._instance._addCaptureHook((LI => {
              "$pageview" !== LI && LI !== wG && LI !== mG && LI !== UG || II()
            })),
            eI = () => II();
          tK(PL, "PHSurveyShown", eI);
          let AI = !1;
          const XI = this._instance.onFeatureFlags((() => {
            AI && II()
          }));
          return AI = !0, () => {
            AI = !1, LI(), XI(), null == PL || PL.removeEventListener("PHSurveyShown", eI)
          }
        }
      };
    const DT = (null == PL ? void 0 : PL.location) ? xf(PL.location.hash, "__posthog") || xf(location.hash, "state") : null,
      OT = "_postHogToolbarParams",
      MT = jK("[Toolbar]"),
      NT = jK("[FeatureFlags]"),
      ZT = jK("[FeatureFlags]", {
        debugEnabled: !0
      }),
      jT = "\" failed. Feature flags didn't load in time.",
      QT = [502, 504],
      iT = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      VT = "connection_error",
      ET = II => {
        const LI = {};
        for (let eI = 0; II.length > eI; eI++) LI[II[eI]] = !0;
        return LI
      },
      xT = II => {
        const LI = {};
        for (const [eI, AI] of EK(II || {})) AI && (LI[eI] = AI);
        return LI
      };
    var YT = class {
      constructor(II) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = NT, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const II = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, II && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var II, LI;
          const eI = this._refreshIntervalMs,
            AI = null !== (II = this._dueRefreshIntervalMs) && void 0 !== II ? II : eI;
          we(eI) || we(AI) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (LI = this._lastRefreshAt) && void 0 !== LI ? LI : 0) < AI || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? eI : Math.min(2 * AI, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var II;
          "visible" === (null === (II = this._document) || void 0 === II ? void 0 : II.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = II
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(II) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (II) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = II, this._logger = II.logger.createLogger("[FeatureFlags]"), dT(II.kv.initialize(), (() => {
          this._initializingClient === II && (this._initializingClient = void 0, this._client = II, this._finishSetup(II))
        }))
      }
      _finishSetup(II) {
        var LI;
        if (this._client === II) return this._window && tK(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = II.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (LI = this._crossTabPersistence) || void 0 === LI ? void 0 : LI.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var II;
        const LI = this._config.refreshIntervalMs,
          eI = !this._config.remoteRequestsDisabled && this._document && !we(LI) && LI > 0 ? LI : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = eI), eI !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), we(eI) || (this._refreshIntervalMs = eI, this._dueRefreshIntervalMs = eI, this._scheduleNextRefresh(), (null === (II = this._document) || void 0 === II ? void 0 : II.addEventListener) && (tK(this._document, dI, this._onVisibilityChange), QK(iT, (II => {
          tK(this._document, II, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        we(this._refreshIntervalMs) || (we(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var II, LI;
        we(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (II = this._document) || void 0 === II || null === (LI = II.removeEventListener) || void 0 === LI || LI.call(II, "visibilitychange", this._onVisibilityChange), QK(iT, (II => {
          var LI, eI;
          null === (LI = this._document) || void 0 === LI || null === (eI = LI.removeEventListener) || void 0 === eI || eI.call(LI, II, this._onUserInteraction, {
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
        var II, LI, eI;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "VL"), this._settleReloads(this._activeReloads, "VL"), this._client && (this._clearDebouncer(), null === (II = this._dynamicProperties) || void 0 === II || II.dispose(), this._dynamicProperties = void 0, null === (LI = this._crossTabPersistenceUnsubscribe) || void 0 === LI || LI.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (eI = this._window) || void 0 === eI || eI.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(II) {
        var LI;
        return this._bootstrapState && II in this._bootstrapState ? this._bootstrapState[II] : null === (LI = this._client) || void 0 === LI ? void 0 : LI.kv.get(II)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var II;
        return !we(null === (II = this._client) || void 0 === II ? void 0 : II.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(II) {
        this._persist((() => {
          var LI;
          return null === (LI = this._client) || void 0 === LI ? void 0 : LI.kv.set(II)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(II, LI, eI) {
        if (!this._crossTabPersistence || !II.$enabled_feature_flags) return;
        const AI = this._prop("$enabled_feature_flags") || {},
          XI = II.$enabled_feature_flags || {},
          aI = LI.flags || LI.featureFlags,
          KI = LI.flags ? Object.entries(LI.flags).filter((II => {
            let [, LI] = II;
            return !(null == LI ? void 0 : LI.failed)
          })).map((II => {
            let [LI] = II;
            return LI
          })) : [],
          GI = !!LI.errorsWhileComputingFlags && !!LI.flags,
          vI = GI ? KI : eI && !pe(aI) ? Object.keys(aI || {}) : Array.from(new Set([...Object.keys(AI), ...Object.keys(XI)])),
          cI = this._prop("$feature_flag_payloads") || {},
          JI = II.$feature_flag_payloads || {},
          BI = GI || eI ? vI : Array.from(new Set([...Object.keys(cI), ...Object.keys(JI)])),
          pI = !GI && !eI,
          zI = !!pI || vI,
          dI = !!pI || BI,
          CI = {
            [SI]: zI,
            [HI]: zI,
            [hI]: dI
          };
        II.$feature_flag_details && (CI[fI] = zI);
        for (const SI of [yI, uI, TI]) we(II[SI]) || (CI[SI] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(CI)
      }
      _remove(II) {
        this._persist((() => {
          var LI;
          return null === (LI = this._client) || void 0 === LI ? void 0 : LI.kv.remove(II)
        }))
      }
      _persist(II) {
        try {
          II()
        } catch (II) {
          this._logger.error("Failed to update feature flag persistence", II)
        }
      }
      _rebuildEventProperties() {
        const II = {};
        for (const AI of [SI, hI, yI, pI]) {
          const LI = this._prop(AI);
          we(LI) || (II[AI] = LI)
        }
        this._baseEventProperties = II;
        const LI = hX({}, II),
          eI = this._prop(HI);
        if (eI)
          for (const [AI, XI] of Object.entries(eI)) LI[`$feature/${AI}`] = XI;
        this._eventPropertiesWithFlagValues = LI
      }
      _isCacheStale() {
        const II = this._config.cacheTtlMs;
        if (!II || 0 >= II) return !1;
        const LI = this._prop(uI);
        return "number" != typeof LI || Date.now() - LI > II
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const II = this._config.evaluationContexts;
        return (null == II ? void 0 : II.length) ? II.filter((II => {
          const LI = II && "string" == typeof II && II.trim().length > 0;
          return LI || this._logger.error("Invalid evaluation context found:", II, "Expected non-empty string"), LI
        })) : []
      }
      _getValidFlagKeys() {
        const II = this._config.flagKeys;
        if (!we(II)) return II.filter((II => {
          const LI = II && "string" == typeof II && II.trim().length > 0;
          return LI || this._logger.error("Invalid flag key found:", II, "Expected non-empty string"), LI
        }))
      }
      initialize() {
        var II, LI;
        const eI = this._config,
          AI = null !== (II = null === (LI = eI.bootstrap) || void 0 === LI ? void 0 : LI.featureFlags) && void 0 !== II ? II : {};
        if (Object.keys(AI).length) {
          var XI, aI;
          const II = null !== (XI = null === (aI = eI.bootstrap) || void 0 === aI ? void 0 : aI.featureFlagPayloads) && void 0 !== XI ? XI : {},
            LI = Object.keys(AI).filter((II => !we(AI[II]))).reduce(((II, LI) => (II[LI] = AI[LI], II)), {}),
            KI = Object.keys(II).filter((II => LI[II])).reduce(((LI, eI) => (LI[eI] = II[eI], LI)), {});
          return this._receivedFeatureFlags({
            featureFlags: LI,
            featureFlagPayloads: KI
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(II, LI, eI) {
        var AI, XI;
        const aI = (null == eI ? void 0 : eI.merge) && null !== (AI = this._prop("$enabled_feature_flags")) && void 0 !== AI ? AI : {},
          KI = (null == eI ? void 0 : eI.merge) && null !== (XI = this._prop("$feature_flag_payloads")) && void 0 !== XI ? XI : {},
          SI = hX(hX({}, aI), II),
          fI = hX(hX({}, KI), LI),
          GI = {};
        for (const [uI, yI] of Object.entries(SI)) GI[uI] = {
          key: uI,
          enabled: Ha(yI),
          variant: va(yI),
          reason: void 0,
          metadata: we(null == fI ? void 0 : fI[uI]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: fI[uI]
          }
        };
        this._receivedFeatureFlags({
          flags: GI
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const II = this._prop(fI),
          LI = this._prop(pI),
          eI = this._prop(zI);
        if (!eI && !LI) return II || {};
        const AI = VK({}, II || {}),
          XI = [...new Set([...Object.keys(eI || {}), ...Object.keys(LI || {})])];
        for (const SI of XI) {
          var aI, KI;
          const II = AI[SI],
            XI = null == LI ? void 0 : LI[SI],
            fI = we(XI) ? null !== (aI = null == II ? void 0 : II.enabled) && void 0 !== aI && aI : !!XI,
            GI = we(XI) ? null == II ? void 0 : II.variant : "string" == typeof XI ? XI : void 0,
            uI = null == eI ? void 0 : eI[SI],
            yI = hX(hX({}, II), {}, {
              enabled: fI,
              variant: fI ? null != GI ? GI : null == II ? void 0 : II.variant : void 0
            });
          fI !== (null == II ? void 0 : II.enabled) && (yI.original_enabled = null == II ? void 0 : II.enabled), GI !== (null == II ? void 0 : II.variant) && (yI.original_variant = null == II ? void 0 : II.variant), uI && (yI.metadata = hX(hX({}, null == II ? void 0 : II.metadata), {}, {
            payload: uI,
            original_payload: null == II || null === (KI = II.metadata) || void 0 === KI ? void 0 : KI.payload
          })), AI[SI] = yI
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: II,
          overriddenPayloads: eI,
          finalDetails: AI
        }), this._override_warning = !0), AI
      }
      getAllFeatureFlags() {
        const II = this.getFlagVariants(),
          LI = this.getFlagPayloads();
        return Object.keys(II).map((eI => {
          const AI = II[eI];
          return {
            key: eI,
            enabled: Ha(AI),
            variant: va(AI),
            payload: Ta(LI[eI])
          }
        }))
      }
      getFlagVariants() {
        const II = this._prop(HI),
          LI = this._prop(pI);
        if (!LI) return II || {};
        const eI = VK({}, II || {}),
          AI = Object.keys(LI);
        for (let XI = 0; AI.length > XI; XI++) eI[AI[XI]] = LI[AI[XI]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: II,
          overriddenFlags: LI,
          finalFlags: eI
        }), this._override_warning = !0), eI
      }
      getFlagPayloads() {
        const II = this._prop(hI),
          LI = this._prop(zI);
        if (!LI) return II || {};
        const eI = VK({}, II || {}),
          AI = Object.keys(LI);
        for (let XI = 0; AI.length > XI; XI++) eI[AI[XI]] = LI[AI[XI]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: II,
          overriddenPayloads: LI,
          finalPayloads: eI
        }), this._override_warning = !0), eI
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((II => {
          try {
            II()
          } catch (II) {
            this._logger.error("Error while running feature flags reloading callback", II)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((II => {
          this._pendingReloads.add(II), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(II, LI) {
        II.forEach((II => II({
          status: LI
        }))), II.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(II) {
        return this._reloadingHandlers.push(II), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((LI => LI !== II))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(II) {
        this.$anon_distinct_id = II
      }
      setReloadingPaused(II) {
        this._reloadingDisabled = II
      }
      resetFlagCallReported() {
        this._remove(JI)
      }
      _callFlagsEndpoint(II) {
        var LI;
        this._clearDebouncer();
        const eI = this._client;
        if (!eI || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const AI = {
          token: eI.projectToken,
          distinct_id: eI.distinctId,
          groups: eI.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: hX(hX(hX({}, eI.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: eI.library.name,
            $lib_version: eI.library.version
          }),
          group_properties: this._prop(vI),
          timezone: Of()
        };
        we(eI.deviceId) || (AI.$device_id = eI.deviceId), ((null == II ? void 0 : II.disableFlags) || this._config.featureFlagsDisabled) && (AI.disable_flags = !0);
        const XI = this._getValidEvaluationEnvironments();
        XI.length && (AI.evaluation_contexts = XI);
        const aI = this._getValidFlagKeys();
        we(aI) || (AI.flag_keys = aI);
        const KI = this._config.onlyEvaluateSurveyFeatureFlags,
          SI = "/flags/?v=2" + (KI ? "&only_evaluate_survey_feature_flags=true" : ""),
          fI = this._requestGeneration,
          uI = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = uI, this._requestInFlight = !0;
        const yI = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          TI = II => {
            var LI, eI;
            const XI = null !== (LI = II.json) && void 0 !== LI ? LI : {},
              aI = 200 !== II.statusCode;
            if (this._requestInFlight = !1, fI !== this._requestGeneration) return void yI();
            if (this._trackStatusZeroReachability(II.statusCode), aI || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), AI.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(uI, "skipped");
            this._flagsLoadedFromRemote = !aI;
            const SI = [];
            II.error ? SI.push(II.error instanceof Error && "AbortError" === II.error.name ? "timeout" : II.error instanceof Error ? VT : "unknown_error") : 200 !== II.statusCode && SI.push(`api_error_${II.statusCode}`), XI.errorsWhileComputingFlags && SI.push("errors_while_computing_flags");
            const TI = !!(null === (eI = XI.quotaLimited) || void 0 === eI ? void 0 : eI.includes("feature_flags"));
            TI && SI.push("quota_limited"), this._set({
              [GI]: SI
            }), TI ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : AI.disable_flags || this._receivedFeatureFlags(XI, aI, {
              partialResponse: KI
            }), this._settleReloads(uI, AI.disable_flags ? "skipped" : SI.length || !XI.flags && !XI.featureFlags ? "error" : "loaded"), yI()
          },
          HI = II => {
            this._requestInFlight = !1, fI === this._requestGeneration ? (this._set({
              [GI]: [VT]
            }), this._logger.error("Feature flag request failed", II), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(uI, "error"), yI()) : yI()
          };
        let cI = null !== (LI = this._config.requestMaxRetries) && void 0 !== LI ? LI : 1;
        const JI = () => cI > 0 && fI === this._requestGeneration,
          BI = () => {
            if (fI !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(uI, "skipped"), void yI();
            try {
              eI.sendRequest(SI, {
                target: "flags",
                method: "POST",
                body: AI,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((II => {
                if ((II => QT.includes(II.statusCode) || (II => 0 === II.statusCode && II.error instanceof Error && "AbortError" === II.error.name)(II))(II) && JI()) return cI--, void setTimeout(BI, 500);
                TI(II)
              })).catch(HI)
            } catch (II) {
              HI(II)
            }
          };
        BI()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Nf(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(II) {
        this._consecutiveStatusZeroFailures = Zf(II, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var eI;
        if (LI.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + II + jT);
        if (this._checkAndTriggerStaleRefresh()) return;
        const AI = this.getFeatureFlagResult(II, LI);
        return null !== (eI = null == AI ? void 0 : AI.variant) && void 0 !== eI ? eI : null == AI ? void 0 : AI.enabled
      }
      getFeatureFlagDetails(II) {
        return this.getFlagsWithDetails()[II]
      }
      getFeatureFlagPayload(II) {
        const LI = this.getFeatureFlagResult(II, {
          send_event: !1
        });
        return null == LI ? void 0 : LI.payload
      }
      getFeatureFlagResult(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (LI.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + II + jT);
        if (this._checkAndTriggerStaleRefresh()) return;
        const eI = this.getFlagVariants(),
          AI = II in eI,
          XI = eI[II],
          aI = this.getFlagPayloads()[II],
          KI = String(XI),
          SI = this._prop("$feature_flag_request_id") || void 0,
          fI = this._prop("$feature_flag_evaluated_at") || void 0;
        let GI, uI = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var yI;
          const II = null === (yI = this._client) || void 0 === yI || null === (yI = yI.session) || void 0 === yI ? void 0 : yI.sessionId,
            LI = this._prop(BI);
          II && II !== LI && (uI = {}, GI = II)
        }
        if (!LI.send_event && "send_event" in LI) GI && this._set({
          [JI]: uI,
          [BI]: GI
        });
        else if (II in uI && uI[II].includes(KI)) GI && this._set({
          [JI]: uI,
          [BI]: GI
        });
        else {
          var TI, HI, vI, cI, hI, pI, zI, dI, CI, wI, mI, UI, sI;
          pe(uI[II]) ? uI[II].push(KI) : uI[II] = [KI], this._set(hX({
            [JI]: uI
          }, GI ? {
            [BI]: GI
          } : {}));
          const LI = this.getFeatureFlagDetails(II),
            eI = [...null !== (TI = this._prop("$feature_flag_errors")) && void 0 !== TI ? TI : []];
          we(XI) && eI.push("flag_missing");
          const AI = {
            $feature_flag: II,
            $feature_flag_response: XI,
            $feature_flag_payload: null != aI ? aI : null,
            $feature_flag_request_id: SI,
            $feature_flag_evaluated_at: fI,
            $feature_flag_bootstrapped_response: null !== (HI = null === (vI = this._config.bootstrap) || void 0 === vI || null === (vI = vI.featureFlags) || void 0 === vI ? void 0 : vI[II]) && void 0 !== HI ? HI : null,
            $feature_flag_bootstrapped_payload: null !== (cI = null === (hI = this._config.bootstrap) || void 0 === hI || null === (hI = hI.featureFlagPayloads) || void 0 === hI ? void 0 : hI[II]) && void 0 !== cI ? cI : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          we(null == LI || null === (pI = LI.metadata) || void 0 === pI ? void 0 : pI.has_experiment) || (AI.$feature_flag_has_experiment = LI.metadata.has_experiment), we(null == LI || null === (zI = LI.metadata) || void 0 === zI ? void 0 : zI.version) || (AI.$feature_flag_version = LI.metadata.version);
          const yI = null !== (dI = null == LI || null === (CI = LI.reason) || void 0 === CI ? void 0 : CI.description) && void 0 !== dI ? dI : null == LI || null === (wI = LI.reason) || void 0 === wI ? void 0 : wI.code;
          yI && (AI.$feature_flag_reason = yI), (null == LI || null === (mI = LI.metadata) || void 0 === mI ? void 0 : mI.id) && (AI.$feature_flag_id = LI.metadata.id), we(null == LI ? void 0 : LI.original_variant) && we(null == LI ? void 0 : LI.original_enabled) || (AI.$feature_flag_original_response = we(LI.original_variant) ? LI.original_enabled : LI.original_variant), (null == LI || null === (UI = LI.metadata) || void 0 === UI ? void 0 : UI.original_payload) && (AI.$feature_flag_original_payload = null == LI || null === (sI = LI.metadata) || void 0 === sI ? void 0 : sI.original_payload), eI.length && (AI.$feature_flag_error = eI.join(",")), this._captureFeatureFlagCalled(AI)
        }
        return AI ? {
          key: II,
          enabled: !!XI,
          variant: "string" == typeof XI ? XI : void 0,
          payload: Ta(aI)
        } : void 0
      }
      _captureFeatureFlagCalled(II) {
        try {
          var LI;
          null === (LI = this._client) || void 0 === LI || LI.capture("$feature_flag_called", II)
        } catch (II) {
          this._logger.error("Failed to capture feature flag call", II)
        }
      }
      getRemoteConfigPayload(II, LI) {
        this._getRemoteConfigPayload(II, LI)
      }
      _getRemoteConfigPayload(II, LI) {
        var eI = this;
        return Ye((function*() {
          const AI = eI._client;
          if (!AI) return;
          const XI = {
              distinct_id: AI.distinctId,
              token: AI.projectToken,
              person_properties: {
                $lib: AI.library.name,
                $lib_version: AI.library.version
              }
            },
            aI = eI._getValidEvaluationEnvironments();
          aI.length && (XI.evaluation_contexts = aI);
          const KI = eI._getValidFlagKeys();
          let SI;
          we(KI) || (XI.flag_keys = KI);
          try {
            var fI;
            const LI = null === (fI = (yield AI.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: XI,
              compression: eI._config.compression,
              sentAt: "body",
              timeoutMs: eI._config.requestTimeoutMs
            })).json) || void 0 === fI ? void 0 : fI.featureFlagPayloads;
            SI = (null == LI ? void 0 : LI[II]) || void 0
          } catch (II) {
            return void eI._logger.error("Remote config feature flag request failed", II)
          }
          try {
            LI(SI)
          } catch (II) {
            eI._logger.error("Remote config feature flag callback failed", II)
          }
        }))()
      }
      isFeatureEnabled(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (LI.fresh && !this._flagsLoadedFromRemote) return LI.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + II + jT), LI.defaultValue;
        const eI = this.getFeatureFlag(II, LI);
        return we(eI) ? LI.defaultValue : !!eI
      }
      addFeatureFlagsHandler(II) {
        this.featureFlagEventHandlers.push(II)
      }
      removeFeatureFlagsHandler(II) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((LI => LI !== II))
      }
      receivedFeatureFlags(II, LI, eI) {
        this._receivedFeatureFlags(II, LI, eI)
      }
      _receivedFeatureFlags(II, LI, eI) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const AI = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            XI = arguments.length > 4 ? arguments[4] : void 0,
            aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NT;
          const KI = ((II, LI) => {
              const eI = II.flags;
              if (eI) {
                const LI = Object.fromEntries(Object.keys(eI).map((II => {
                    var LI;
                    return [II, null !== (LI = eI[II].variant) && void 0 !== LI ? LI : eI[II].enabled]
                  }))),
                  AI = Object.fromEntries(Object.keys(eI).filter((II => eI[II].enabled)).filter((II => {
                    var LI;
                    return !we(null === (LI = eI[II].metadata) || void 0 === LI ? void 0 : LI.payload)
                  })).map((II => {
                    var LI;
                    return [II, null === (LI = eI[II].metadata) || void 0 === LI ? void 0 : LI.payload]
                  })));
                return hX(hX({}, II), {}, {
                  featureFlags: LI,
                  featureFlagPayloads: AI
                })
              }
              return II.featureFlags && LI.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), II
            })(II, aI),
            GI = KI.flags,
            vI = KI.featureFlags,
            cI = KI.featureFlagPayloads;
          if (!vI) return;
          const JI = II.requestId,
            BI = II.evaluatedAt;
          if (pe(vI)) {
            aI.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const II = {};
            if (vI)
              for (let LI = 0; vI.length > LI; LI++) II[vI[LI]] = !0;
            return {
              [SI]: vI,
              [HI]: II,
              [TI]: !1
            }
          }
          let pI = vI,
            zI = cI,
            dI = GI;
          if (null == XI ? void 0 : XI.partialResponse) {
            const II = Object.keys(pI),
              XI = zI || {};
            pI = hX(hX({}, LI), pI), zI = hX(hX({}, eI), XI), II.forEach((II => {
              II in XI || null == zI || delete zI[II]
            })), dI = hX(hX({}, AI), dI)
          } else if (II.errorsWhileComputingFlags)
            if (GI) {
              const II = new Set(Object.keys(GI).filter((II => {
                var LI;
                return !(null === (LI = GI[II]) || void 0 === LI ? void 0 : LI.failed)
              })));
              pI = hX(hX({}, LI), Object.fromEntries(Object.entries(pI).filter((LI => {
                let [eI] = LI;
                return II.has(eI)
              }))));
              const XI = Object.fromEntries(Object.entries(zI || {}).filter((LI => {
                let [eI] = LI;
                return II.has(eI)
              })));
              zI = hX(hX({}, eI), XI), II.forEach((II => {
                II in XI || null == zI || delete zI[II]
              })), dI = hX(hX({}, AI), Object.fromEntries(Object.entries(dI || {}).filter((LI => {
                let [eI] = LI;
                return II.has(eI)
              }))))
            } else pI = hX(hX({}, LI), pI), zI = hX(hX({}, eI), zI), dI = hX(hX({}, AI), dI);
          return hX(hX({
            [SI]: Object.keys(xT(pI)),
            [HI]: pI || {},
            [hI]: zI || {},
            [fI]: dI || {},
            [TI]: !0 === II.minimalFlagCalledEvents
          }, JI ? {
            [yI]: JI
          } : {}), BI ? {
            [uI]: BI
          } : {})
        }(II, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), eI, this._logger);
        if (AI)
          if (!1 === (null == eI ? void 0 : eI.persist)) {
            const II = !we(this._client.kv.get(HI));
            this._bootstrapState = AI, II || this._set(AI)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(AI, II, !!(null == eI ? void 0 : eI.partialResponse)), this._set(AI);
        else LI && this._fallBackToPersistedFlags();
        LI || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(LI)
      }
      override(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: II,
          suppressWarning: LI
        })
      }
      overrideFeatureFlags(II) {
        this._overrideFeatureFlags(II)
      }
      _overrideFeatureFlags(II) {
        if (this._client) {
          if (!1 === II) return this._remove([pI, zI]), this._fireFeatureFlagsCallbacks(), void ZT.info("All overrides cleared");
          if (pe(II)) return this._set({
            [pI]: ET(II)
          }), this._fireFeatureFlagsCallbacks(), void ZT.info("Flag overrides set", {
            flags: II
          });
          if (II && "object" == typeof II && ("flags" in II || "payloads" in II)) {
            var LI;
            const eI = II;
            this._override_warning = Boolean(null !== (LI = eI.suppressWarning) && void 0 !== LI && LI);
            const AI = {},
              XI = eI.flags,
              aI = eI.payloads;
            return XI && (AI[pI] = pe(XI) ? ET(XI) : XI), aI && (AI[zI] = aI), Object.keys(AI).length && this._set(AI), !1 === XI && !1 === aI ? this._remove([pI, zI]) : !1 === XI ? this._remove(pI) : !1 === aI && this._remove(zI), this._fireFeatureFlagsCallbacks(), !1 === XI ? ZT.info("Flag overrides cleared") : XI && ZT.info("Flag overrides set", {
              flags: XI
            }), void(!1 === aI ? ZT.info("Payload overrides cleared") : aI && ZT.info("Payload overrides set", {
              payloads: aI
            }))
          }
          if (II && "object" == typeof II) return this._set({
            [pI]: II
          }), this._fireFeatureFlagsCallbacks(), void ZT.info("Flag overrides set", {
            flags: II
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: II
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(II) {
        if (this.addFeatureFlagsHandler(II), this._hasLoadedFlags) {
          const {
            flags: LI,
            flagVariants: eI
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            II(LI, eI)
          } catch (II) {
            this._logger.error("Error while running feature flags callback", II)
          }
        }
        return () => this.removeFeatureFlagsHandler(II)
      }
      updateEarlyAccessFeatureEnrollment(II, LI, eI) {
        var AI;
        const XI = (this._prop("$early_access_features") || []).find((LI => LI.flagKey === II)),
          aI = {
            [`$feature_enrollment/${II}`]: LI
          },
          KI = {
            $feature_flag: II,
            $feature_enrollment: LI,
            $set: aI
          };
        XI && (KI.$early_access_feature_name = XI.name), eI && (KI.$feature_enrollment_stage = eI);
        const fI = hX(hX({}, this.getFlagVariants()), {}, {
          [II]: LI
        });
        null === (AI = this._crossTabPersistence) || void 0 === AI || AI.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [II],
          $enabled_feature_flags: [II],
          $stored_person_properties: Object.keys(aI)
        }), this._set({
          [SI]: Object.keys(xT(fI)),
          [HI]: fI,
          [cI]: hX(hX({}, this._prop("$stored_person_properties") || {}), aI)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var GI;
          null === (GI = this._client) || void 0 === GI || GI.capture("$feature_enrollment_update", KI)
        } catch (II) {
          this._logger.error("Failed to capture early access feature enrollment", II)
        }
      }
      getEarlyAccessFeatures(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = arguments.length > 2 ? arguments[2] : void 0;
        const AI = this._prop(KI);
        !AI || LI ? this._getEarlyAccessFeatures(II, eI) : II(AI)
      }
      _getEarlyAccessFeatures(II, LI) {
        var eI = this;
        return Ye((function*() {
          const AI = eI._client;
          if (!AI) return;
          const XI = LI ? `&${LI.map((II=>`stage=${II}`)).join("&")}` : "";
          let aI;
          try {
            const II = yield AI.sendRequest(`/api/early_access_features/?token=${AI.projectToken}${XI}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!II.json) return;
            aI = II.json.earlyAccessFeatures, eI._set({
              [KI]: aI
            })
          } catch (II) {
            return void eI._logger.error("Early access feature request failed", II)
          }
          try {
            II(aI)
          } catch (II) {
            eI._logger.error("Early access feature callback failed", II)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const II = this.getFlags(),
          LI = this.getFlagVariants();
        return {
          flags: II.filter((II => LI[II])),
          flagVariants: Object.keys(LI).filter((II => LI[II])).reduce(((II, eI) => (II[eI] = LI[eI], II)), {})
        }
      }
      _fireFeatureFlagsCallbacks(II) {
        this._rebuildEventProperties();
        const {
          flags: LI,
          flagVariants: eI
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((AI => {
          try {
            AI(LI, eI, {
              errorsLoading: II
            })
          } catch (II) {
            this._logger.error("Error while running feature flags callback", II)
          }
        }))
      }
      setPersonPropertiesForFlags(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(II, LI)
      }
      _setPersonPropertiesForFlags(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eI = this._prop("$stored_person_properties") || {},
          AI = (null == II ? void 0 : II.$set) || ((null == II ? void 0 : II.$set_once) ? {} : II),
          XI = null == II ? void 0 : II.$set_once,
          aI = {};
        if (XI)
          for (const KI in XI)({}).hasOwnProperty.call(XI, KI) && (KI in eI || (aI[KI] = XI[KI]));
        this._set({
          [cI]: hX(hX(hX({}, eI), aI), AI)
        }), LI && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eI = hX({}, this._prop("$stored_person_properties") || {});
        II.forEach((II => {
          delete eI[II]
        })), this._set({
          [cI]: eI
        }), LI && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(cI), II && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eI = this._prop("$stored_group_properties") || {},
          AI = hX({}, eI);
        for (const XI of Object.keys(II)) AI[XI] = hX(hX({}, eI[XI]), II[XI]);
        this._set({
          [vI]: AI
        }), LI && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(II) {
        if (II) {
          const LI = this._prop("$stored_group_properties") || {};
          this._set({
            [vI]: hX(hX({}, LI), {}, {
              [II]: {}
            })
          })
        } else this._remove(vI)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "VL"), this._settleReloads(this._activeReloads, "VL"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const rT = jK("[FeatureFlags]");
    var RT = class {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(II, LI)
      }
      update(II, LI) {
        this._snapshot = ((II, LI) => {
          var eI, AI, XI, aI, KI, SI, fI, GI;
          return {
            bootstrap: {
              featureFlags: null !== (eI = null === (AI = II.bootstrap) || void 0 === AI ? void 0 : AI.featureFlags) && void 0 !== eI ? eI : void 0,
              featureFlagPayloads: null !== (XI = null === (aI = II.bootstrap) || void 0 === aI ? void 0 : aI.featureFlagPayloads) && void 0 !== XI ? XI : void 0
            },
            remoteRequestsDisabled: LI,
            featureFlagsDisabled: !!II.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!II.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!II.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: II.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (KI = II.remote_config_refresh_interval_ms) && void 0 !== KI ? KI : 3e5,
            idleRefreshBackoff: we(II.remote_config_refresh_interval_ms),
            requestTimeoutMs: II.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (SI = II.feature_flag_request_max_retries) && void 0 !== SI ? SI : 1),
            compression: II.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (fI = null !== (GI = II.evaluation_contexts) && void 0 !== GI ? GI : II.evaluation_environments) && void 0 !== fI ? fI : [],
            flagKeys: pe(II.flag_keys) ? II.flag_keys : void 0
          }
        })(II, LI), !II.evaluation_environments || II.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (rT.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), we(II.flag_keys) || pe(II.flag_keys) || rT.error("Invalid flag_keys found:", II.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const qT = II => Ze(II) && ("RangeError" === II.name && 0 === II.message.indexOf("Maximum call stack size exceeded") || "InternalError" === II.name && "too much recursion" === II.message),
      tT = jK("[Error tracking]"),
      gT = "webkit-masked-url:",
      PT = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      bT = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", gT],
      kT = ["__firefox__", "__gCrWeb"],
      oT = "Refusing to render web experiment since the viewer is a likely bot",
      IH = {
        icontains: (II, LI) => LI.toLowerCase().indexOf(II.toLowerCase()) > -1,
        not_icontains: (II, LI) => -1 === LI.toLowerCase().indexOf(II.toLowerCase()),
        regex: (II, LI) => Ly(LI, II),
        not_regex: (II, LI) => !Ly(LI, II),
        exact: (II, LI) => LI === II,
        is_not: (II, LI) => LI !== II
      },
      LH = jK("[Conversations]"),
      eH = "Conversations not available yet.";

    function AH(II, LI) {
      var eI, AI, XI, aI, KI, SI, fI;
      const GI = null !== (eI = null == II ? void 0 : II.flushIntervalMs) && void 0 !== eI ? eI : 3e3,
        uI = null !== (AI = null == II ? void 0 : II.maxBufferSize) && void 0 !== AI ? AI : 100,
        yI = (null == LI ? void 0 : LI.consoleCapture) ? void 0 : null !== (XI = null == II ? void 0 : II.maxLogsPerInterval) && void 0 !== XI ? XI : 1e3,
        TI = we(yI) ? Math.max(uI, 2048) : Math.max(uI, yI),
        HI = hX(hX({}, function() {
          let II = "",
            LI = "";
          try {
            var eI;
            const AI = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              XI = null == AI || null === (eI = AI.navigator) || void 0 === eI ? void 0 : eI.userAgent;
            XI && ([II, LI] = PA(XI))
          } catch (II) {}
          return function(II, LI) {
            const eI = function(II) {
              if (II) return {}.hasOwnProperty.call(pK, II) ? pK[II] : II
            }(II);
            return hX(hX({}, eI ? {
              "os.name": eI
            } : {}), LI ? {
              "os.version": LI
            } : {})
          }(II, LI)
        }()), null == II ? void 0 : II.resourceAttributes);
      return {
        serviceName: null !== (aI = null !== (KI = null == HI ? void 0 : HI["service.name"]) && void 0 !== KI ? KI : null == II ? void 0 : II.serviceName) && void 0 !== aI ? aI : null == LI ? void 0 : LI.serviceNameDefault,
        serviceVersion: null !== (SI = null == HI ? void 0 : HI["service.version"]) && void 0 !== SI ? SI : null == II ? void 0 : II.serviceVersion,
        environment: null !== (fI = null == HI ? void 0 : HI["deployment.environment"]) && void 0 !== fI ? fI : null == II ? void 0 : II.environment,
        resourceAttributes: HI,
        beforeSend: null == II ? void 0 : II.beforeSend,
        flushIntervalMs: GI,
        maxBufferSize: uI,
        maxQueueSize: TI,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: GI,
        maxLogsPerInterval: yI,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const XH = ["debug", "log", "warn", "error", "info"],
      aH = II => {
        for (; null == II ? void 0 : II.__rrweb_original__;) II = II.__rrweb_original__;
        return II
      },
      KH = "console",
      SH = "__posthogHandledLogsRequestError",
      fH = (II, LI) => {
        const eI = II instanceof Error ? II : new Error(LI);
        return eI[SH] = !0, eI
      },
      GH = II => !!II && "object" == typeof II && !0 === II[SH];
    var uH = class {
      get _coreLogger() {
        var II = this;
        return hX(hX({}, this._logger), {}, {
          error: function() {
            for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
            eI.some(GH) || II._logger.error(...eI)
          }
        })
      }
      constructor(II, LI) {
        var eI;
        this._configSource = II, this._getSdkContext = LI, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = jK("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var II, LI;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (II = this._core) || void 0 === II || II.onReconnect(), null === (LI = this._consoleCore) || void 0 === LI || LI.onReconnect())
        }, this._isLogsEnabled = !!(null === (eI = II.get()) || void 0 === eI ? void 0 : eI.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (AI) {
            this._window = void 0
          }
          this._window && (tK(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(II, LI, eI, AI) {
        this._listenForReconnect();
        const XI = AH(this._configSource.get(), eI);
        return [new lK(this._createHost(II, LI), XI, this._coreLogger, (() => this._getSdkContext()), (II => II()), void 0, AI), XI]
      }
      _getCore() {
        const II = this._configSource.get();
        var LI;
        return this._core && this._resolvedFrom === II || (null === (LI = this._core) || void 0 === LI || LI.reset(), this._resolvedFrom = II, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (II => {
          this._queue = II
        }))), this._core
      }
      _getConsoleCore() {
        const II = this._configSource.get();
        var LI;
        return this._consoleCore && this._consoleResolvedFrom === II || (null === (LI = this._consoleCore) || void 0 === LI || LI.reset(), this._consoleResolvedFrom = II, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (II => {
          this._consoleQueue = II
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, KH)), this._consoleCore
      }
      setup(II) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = II, this._logger = II.logger.createLogger("[logs]"), dT(II.kv.initialize(), (() => {
          this._disposed || this._finishSetup(II)
        }))
      }
      _finishSetup(II) {
        var LI;
        this._listenForReconnect(), (null === (LI = this._configSource.get()) || void 0 === LI ? void 0 : LI.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && II.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let eI = !1;
        const AI = II.onRemoteConfig((II => {
          var LI;
          eI = II.ok && !0 === (null === (LI = II.config.logs) || void 0 === LI ? void 0 : LI.captureConsoleLogs), this.onRemoteConfig(II)
        }));
        this._disposed ? AI.dispose() : (this._remoteConfigSubscription = AI, eI || this.loadIfEnabled())
      }
      dispose() {
        var II, LI, eI, AI, XI, aI, KI;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (LI = this._window) || void 0 === LI || LI.removeEventListener("online", this._onReconnect), null === (eI = this._consoleLogsDispose) || void 0 === eI || eI.call(this), this._consoleLogsDispose = void 0, null === (AI = this._core) || void 0 === AI || AI.clearQueue(), null === (XI = this._consoleCore) || void 0 === XI || XI.clearQueue(), null === (aI = this._core) || void 0 === aI || aI.reset(), null === (KI = this._consoleCore) || void 0 === KI || KI.reset())
      }
      onRemoteConfig(II) {
        var LI, eI;
        if (this._disposed) return;
        const AI = II.ok ? null === (LI = II.config.logs) || void 0 === LI ? void 0 : LI.captureConsoleLogs : void 0;
        We(AI) ? this._stopRecorderStartedByPersistedHint() : (null === (eI = this._client) || void 0 === eI || eI.kv.set(this._configSource.captureHintKey, !!AI), AI ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var II, LI, eI, AI;
        this._stopConsoleRecorder(), null === (II = this._core) || void 0 === II || II.clearQueue(), this._queue = [], null === (LI = this._core) || void 0 === LI || LI.reset(), null === (eI = this._consoleCore) || void 0 === eI || eI.clearQueue(), this._consoleQueue = [], null === (AI = this._consoleCore) || void 0 === AI || AI.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(II) {
        !this._disposed && this._client && this._getCore().captureLog(II)
      }
      captureConsoleLog(II) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(II)
      }
      captureBufferedConsoleLog(II, LI, eI) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(II, {
          context: LI,
          occurredAtMs: eI
        })
      }
      _onOptOut() {
        var II;
        this._stopConsoleRecorder(), null === (II = this._consoleCore) || void 0 === II || II.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var II, LI = this;
        if (this._isRecordingConsole || !(null === (II = this._window) || void 0 === II ? void 0 : II.console)) return;
        const eI = AH(this._configSource.get()).maxBufferSize;
        let AI = !0;
        this._consoleRecorderUnpatchers.push((() => {
          AI = !1
        }));
        for (const XI of XH) {
          let aI;
          try {
            aI = aH(this._window.console[XI])
          } catch (II) {
            continue
          }
          aI && this._consoleRecorderUnpatchers.push(AT(this._window.console, XI, (II => {
            const KI = function() {
              for (var aI = arguments.length, KI = new Array(aI), SI = 0; SI < aI; SI++) KI[SI] = arguments[SI];
              try {
                AI && LI._recordConsoleEntry(XI, KI, eI)
              } catch (XI) {}
              return II.apply(LI._window.console, KI)
            };
            return KI.__rrweb_original__ = aI, KI
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(II, LI, eI) {
        var AI;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== LI.length)
          if (null === (AI = this._client) || void 0 === AI ? void 0 : AI.canCapture) {
            if (eI > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: II,
                  args: LI,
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
          for (const II of this._consoleRecorderUnpatchers) II();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const II = this._consoleBuffer;
        return this._stopConsoleRecorder(), II
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (II, LI) => this.captureLog({
            body: II,
            level: "trace",
            attributes: LI
          }),
          debug: (II, LI) => this.captureLog({
            body: II,
            level: "debug",
            attributes: LI
          }),
          info: (II, LI) => this.captureLog({
            body: II,
            level: "info",
            attributes: LI
          }),
          warn: (II, LI) => this.captureLog({
            body: II,
            level: "warn",
            attributes: LI
          }),
          error: (II, LI) => this.captureLog({
            body: II,
            level: "error",
            attributes: LI
          }),
          fatal: (II, LI) => this.captureLog({
            body: II,
            level: "fatal",
            attributes: LI
          })
        }), this._capture_logger
      }
      flushLogs(II) {
        this._client && (II ? this._flushViaTransport(II) : (this._core && this._core.flush().catch((II => this._logFlushError(II))), this._consoleCore && this._consoleCore.flush().catch((II => this._logFlushError(II)))))
      }
      flush() {
        var II = this;
        return Ye((function*() {
          var LI, eI;
          const AI = null === (LI = II._core) || void 0 === LI ? void 0 : LI.flush().catch((LI => II._logFlushError(LI))),
            XI = null === (eI = II._consoleCore) || void 0 === eI ? void 0 : eI.flush().catch((LI => II._logFlushError(LI)));
          yield AI, yield XI
        }))()
      }
      _logFlushError(II) {
        GH(II) || this._logger.error("PostHog logs flush failed:", II)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const II = this._getConsoleLoader();
        if (II) {
          this._isLoading = !0;
          try {
            II(((II, LI) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (II || !LI) this._logger.error("Could not load logs script", II), this._stopConsoleRecorder();
                else {
                  const II = this._takeConsoleBuffer();
                  this._consoleLogsDispose = LI.initialize(this._client), this._isLoaded = !0, II.length > 0 && LI.replay(this._client, II)
                }
            }))
          } catch (II) {
            throw this._isLoading = !1, II
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(II, LI) {
        const eI = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !eI.canCapture
          },
          getPersistedProperty: LI => LI === fe.LogsQueue ? II() : void 0,
          setPersistedProperty(II, eI) {
            II === fe.LogsQueue && LI(null != eI ? eI : [])
          },
          _sendLogsBatch: II => this._sendLogsBatch(II),
          getLibraryId: () => eI.library.name,
          getLibraryVersion: () => eI.library.version
        }
      }
      _sendLogsBatch(II) {
        return new Promise((LI => {
          if (Nf(this._consecutiveStatusZeroFailures, 3)) return void LI({
            kind: "fatal",
            error: fH(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let eI = !1;
          const AI = II => {
              eI || (eI = !0, clearTimeout(XI), LI(II))
            },
            XI = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), AI({
                kind: "retry-later",
                error: fH(void 0, "logs request timed out")
              })
            }), 9e4),
            aI = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: II,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((II => {
            var LI;
            const eI = II.statusCode;
            this._trackEndpointReachability(eI, aI), eI >= 200 && 300 > eI ? AI({
              kind: "ok"
            }) : 413 === eI ? AI({
              kind: "too-large"
            }) : 0 !== eI && 408 !== eI && 429 !== eI && 500 > eI ? AI({
              kind: "fatal",
              error: new Error(`logs request failed with status ${eI}`)
            }) : 0 === eI ? (II.error || this._logger.warn("Logs request failed before receiving an HTTP response"), AI({
              kind: "retry-later",
              error: fH(II.error, "logs request failed before receiving an HTTP response")
            })) : AI({
              kind: "retry-later",
              error: null !== (LI = II.error) && void 0 !== LI ? LI : new Error(`logs request failed with status ${eI}`)
            })
          }), (II => {
            AI({
              kind: "retry-later",
              error: II
            })
          }))
        }))
      }
      _trackEndpointReachability(II, LI) {
        (0 !== II || LI) && (this._consecutiveStatusZeroFailures = Zf(II, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(II) {
        this._queue.length > 0 && this._drainQueueViaTransport(II, this._queue, this._resolvedConfig, this._client.library.name, (II => {
          this._queue = II
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(II, this._consoleQueue, this._consoleResolvedConfig, KH, (II => {
          this._consoleQueue = II
        }))
      }
      _drainQueueViaTransport(II, LI, eI, AI, XI) {
        if (0 === LI.length) return;
        const aI = LI.map((II => II.record));
        XI([]);
        const KI = UK(aI, mK(eI, this._client.library.name, this._client.library.version), AI, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: KI,
          compression: "best-available",
          transport: II,
          timeoutMs: 6e4
        }).catch((II => this._logFlushError(II)))
      }
    };
    const yH = jK("[NetworkMetrics]"),
      TH = () => {
        var II;
        return (null == PL || null === (II = PL.performance) || void 0 === II ? void 0 : II.now) ? PL.performance.now() : Date.now()
      },
      HH = {
        "http:": 80,
        "https:": 443
      },
      vH = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      cH = (II, LI) => {
        var eI;
        const AI = String(LI);
        return {
          method: String(II).toUpperCase(),
          url: (null === (eI = Qf(AI)) || void 0 === eI ? void 0 : eI.href) || AI
        }
      },
      JH = function(II, LI, eI, AI, XI, aI) {
        let KI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var SI, fI;
          const GI = XI();
          if (!GI) return;
          const uI = eI || void 0,
            yI = TH() - AI,
            TI = Qf(LI.url);
          if (TI && "http:" !== TI.protocol && "https:" !== TI.protocol) return;
          const HI = {
              url: (null == TI ? void 0 : TI.href) || LI.url,
              method: LI.method
            },
            vI = ze(GI.name) ? GI.name(HI) : me(GI.name) ? GI.name : "http.client.request.duration";
          if (!vI) return;
          const cI = KI && !uI ? void 0 : ((II, LI) => II ? 400 > II ? void 0 : String(II) : (null == LI ? void 0 : LI.name) || "_OTHER")(uI, aI),
            JI = hX(hX(hX(hX(hX({}, (II => {
              const LI = vH.has(II) ? II : "_OTHER";
              return hX({
                "http.request.method": LI
              }, "_OTHER" === LI && II !== LI ? {
                "http.request.method_original": II
              } : {})
            })(HI.method)), TI ? (II => {
              return {
                "server.address": II.hostname.startsWith("[") && II.hostname.endsWith("]") ? II.hostname.slice(1, -1) : II.hostname,
                "server.port": Number(II.port) || HH[II.protocol],
                "url.scheme": II.protocol.slice(0, -1),
                "url.template": (LI = II.pathname, LI.split("/").map((II => (II => /^\d+$/.test(II) || II.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(II))(II) ? ":id" : II)).join("/"))
              };
              var LI
            })(TI) : {}), uI ? {
              "http.response.status_code": uI
            } : {}), cI ? {
              "error.type": cI
            } : {}), null === (SI = GI.attributes) || void 0 === SI ? void 0 : SI.call(GI, HI, {
              status: uI,
              durationMs: yI
            }));
          null === (fI = II.metrics) || void 0 === fI || fI.histogram(vI, yI, {
            unit: "ms",
            attributes: JI
          })
        } catch (II) {
          yH.error("Failed to record network metric", II)
        }
      },
      BH = () => {},
      hH = (II, LI) => ze(null == PL ? void 0 : PL.fetch) ? AT(PL, "fetch", (eI => function() {
        for (var AI = arguments.length, XI = new Array(AI), aI = 0; aI < AI; aI++) XI[aI] = arguments[aI];
        const KI = TH(),
          SI = eI.apply(this, XI);
        if (!LI()) return SI;
        try {
          var fI, GI, uI;
          const [eI, AI] = XI, aI = cH(null !== (fI = null !== (GI = null == AI ? void 0 : AI.method) && void 0 !== GI ? GI : null == eI ? void 0 : eI.method) && void 0 !== fI ? fI : "GET", null !== (uI = null == eI ? void 0 : eI.url) && void 0 !== uI ? uI : eI);
          return SI.then((eI => (JH(II, aI, null == eI ? void 0 : eI.status, KI, LI, void 0, !0), eI)), (eI => {
            throw JH(II, aI, void 0, KI, LI, eI), eI
          }))
        } catch (II) {
          return yH.error("Failed to observe fetch", II), SI
        }
      })) : BH,
      pH = (II, LI) => {
        var eI;
        const AI = null == PL || null === (eI = PL.XMLHttpRequest) || void 0 === eI ? void 0 : eI.prototype;
        if (!AI) return BH;
        const XI = new WeakMap,
          aI = AT(AI, "open", (II => function() {
            for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
            try {
              (() => pu.has(this))() || XI.set(this, cH(eI[0], eI[1]))
            } catch (II) {
              yH.error("Failed to observe XHR open", II)
            }
            return II.apply(this, eI)
          })),
          KI = AT(AI, "send", (eI => function() {
            let AI;
            try {
              const eI = XI.get(this);
              if (eI && LI()) {
                const XI = TH();
                AI = () => {
                  this.removeEventListener("loadend", AI), JH(II, eI, this.status, XI, LI)
                }, tK(this, "loadend", AI)
              }
            } catch (II) {
              yH.error("Failed to observe XHR send", II)
            }
            try {
              for (var aI = arguments.length, KI = new Array(aI), SI = 0; SI < aI; SI++) KI[SI] = arguments[SI];
              return eI.apply(this, KI)
            } catch (II) {
              throw AI && this.removeEventListener("loadend", AI), II
            }
          }));
        return () => {
          aI(), KI()
        }
      },
      zH = new WeakMap,
      dH = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      CH = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function wH(II) {
      if (II) return !0 === II ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== II.intent,
        model: !1 !== II.model
      }
    }

    function mH(II, LI) {
      return {}.hasOwnProperty.call(II, LI)
    }

    function UH(II, LI) {
      const eI = Object.create(II);
      return LI && Object.defineProperty(eI, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: LI
      }), eI
    }

    function sH(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!me(II)) return;
      const AI = II.trim();
      return AI ? (eI ? function(II, LI) {
        return function(II) {
          return II.length >= 10240 && (Wa.test(II) || function(II) {
            const LI = na.exec(II);
            if (!LI) return !1;
            let eI;
            try {
              eI = decodeURIComponent(II.slice(LI[0].length))
            } catch (II) {
              return !1
            }
            return Da.test(eI.replace(/[\r\n]/g, ""))
          }(II) || la.test(II) && Fa.test(II))
        }(II) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(II, LI, eI) {
          const AI = 4 * eI.maxStringLength;
          if (II.length > AI) {
            const XI = LI(II.slice(0, function(II, LI) {
              let eI = LI;
              for (; eI > 0 && !Za.test(II[eI - 1]);) eI--;
              return eI
            }(II, AI)));
            if (XI.length >= 2 * eI.maxStringLength) return XI + eI.truncationSuffix
          }
          return LI(II)
        }(II, (II => function(II) {
          return SK(II, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(II) {
          let LI = II.replace(Ya, " ");
          return LI = LI.replace(ra, sa), LI = LI.replace(Ra, sa), LI = LI.replace(qa, `$1${sa}`), LI = LI.replace(ga, uK), LI = LI.replace(ta, sa), LI = LI.replace(ba, `$1${sa}`), LI = LI.replace(ka, `$1${sa}`), LI
        }(fK(II)))), LI)
      }(AI, CH) : AI).slice(0, LI) : void 0
    }

    function WH(II) {
      try {
        return de(II) && !0 === II.isError
      } catch (II) {
        return !1
      }
    }
    const FH = {
        featureFlags: class extends YT {
          constructor(II) {
            const LI = new RT(II.config, II._shouldDisableFlags());
            super(LI), this.name = py, this._instance = II, this._mutableConfigSource = LI
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(II, LI) {
            this._mutableConfigSource.update(II, LI), this._onConfigUpdated()
          }
        }
      },
      lH = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var II;
            return !!(null === (II = this._lazyLoadedSessionRecording) || void 0 === II ? void 0 : II.isStarted)
          }
          get status() {
            var II, LI;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (II = null === (LI = this._lazyLoadedSessionRecording) || void 0 === LI ? void 0 : LI.status) && void 0 !== II ? II : this._recordingStatus
          }
          constructor(II) {
            if (this._instance = II, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = uT, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var II, LI;
                if (!(null == oL ? void 0 : oL.visibilityState) || "visible" === oL.visibilityState) return !0;
                const eI = null == PL || null === (II = PL.performance) || void 0 === II || null === (LI = II.getEntriesByType) || void 0 === LI ? void 0 : LI.call(II, "visibility-state");
                return !(null == eI ? void 0 : eI.length) || eI.some((II => "visible" === II.name))
              })(), this._onVisibilityChange = () => {
                var II, LI;
                "visible" === (null == oL ? void 0 : oL.visibilityState) && (this._documentWasEverVisible = !0, null === (II = this._lazyLoadedSessionRecording) || void 0 === II || null === (LI = II.setDocumentWasEverVisible) || void 0 === LI || LI.call(II, !0))
              }, !this._instance.sessionManager) throw TT.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == oL ? void 0 : oL.addEventListener) && tK(oL, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: II = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var LI;
            this._sessionRecordingDisposed = !0, null == oL || null === (LI = oL.removeEventListener) || void 0 === LI || LI.call(oL, "visibilitychange", this._onVisibilityChange), II ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var II;
            const LI = !!(null === (II = this._instance.get_property("$session_recording_remote_config")) || void 0 === II ? void 0 : II.enabled),
              eI = !this._config.disable_session_recording,
              AI = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return PL && LI && eI && !AI
          }
          startIfEnabledOrStop(II) {
            var LI;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (LI = this._lazyLoadedSessionRecording) || void 0 === LI ? void 0 : LI.isStarted)) return;
            const eI = !we(Object.assign) && !we(Array.from);
            this._isRecordingEnabled && eI ? (this._lazyLoadAndStart(II), TT.info("starting")) : (this._recordingStatus = uT, this.stopRecording())
          }
          _lazyLoadAndStart(II) {
            var LI, eI;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = yT), (null == Se || null === (LI = Se.__PosthogExtensions__) || void 0 === LI || null === (LI = LI.rrweb) || void 0 === LI ? void 0 : LI.record) && (null === (eI = Se.__PosthogExtensions__) || void 0 === eI ? void 0 : eI.initSessionRecording)) this._onScriptLoaded(II);
              else {
                var AI, XI;
                const LI = this._instance.sessionManager;
                null === (AI = Se.__PosthogExtensions__) || void 0 === AI || null === (XI = AI.loadExternalDependency) || void 0 === XI || XI.call(AI, this._instance, this._scriptName, (eI => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === LI) return eI ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), TT.error("could not load recorder", eI)) : void this._onScriptLoaded(II);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var II, LI;
            null === (II = this._persistFlagsOnSessionListener) || void 0 === II || II.call(this), this._persistFlagsOnSessionListener = void 0, null === (LI = this._lazyLoadedSessionRecording) || void 0 === LI || LI.stop()
          }
          _discardRecording() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var LI, eI;
            null === (LI = this._persistFlagsOnSessionListener) || void 0 === LI || LI.call(this), this._persistFlagsOnSessionListener = void 0, null === (eI = this._lazyLoadedSessionRecording) || void 0 === eI || eI.discard({
              discardProducerEvents: II
            })
          }
          _resetSampling() {
            var II, LI;
            null === (II = this._persistence) || void 0 === II || II.unregister("$session_is_sampled"), null === (LI = this._persistence) || void 0 === LI || LI.unregister("$replay_sample_rate")
          }
          _validateSampleRate(II, LI) {
            if (We(II)) return null;
            const eI = Fe(II) ? II : parseFloat(II);
            return "number" != typeof(AI = eI) || !Number.isFinite(AI) || 0 > AI || AI > 1 ? (TT.warn(`${LI} must be between 0 and 1. Ignoring invalid value:`, II), null) : eI;
            var AI
          }
          _persistRemoteConfig(II) {
            if (this._persistence) {
              var LI, eI;
              const AI = this._persistence,
                XI = () => {
                  var LI;
                  const eI = !1 === II.sessionRecording ? void 0 : II.sessionRecording,
                    XI = this._validateSampleRate(null === (LI = this._config.session_recording) || void 0 === LI ? void 0 : LI.sampleRate, "session_recording.sampleRate"),
                    aI = this._validateSampleRate(null == eI ? void 0 : eI.sampleRate, "remote config sampleRate"),
                    KI = null != XI ? XI : aI;
                  We(KI) && this._resetSampling();
                  const SI = null == eI ? void 0 : eI.minimumDurationMilliseconds;
                  AI.register({
                    [rI]: hX(hX({
                      cache_timestamp: Date.now(),
                      enabled: !!eI
                    }, eI), {}, {
                      networkPayloadCapture: hX({
                        capturePerformance: II.capturePerformance
                      }, null == eI ? void 0 : eI.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == eI ? void 0 : eI.recordCanvas,
                        fps: null == eI ? void 0 : eI.canvasFps,
                        quality: null == eI ? void 0 : eI.canvasQuality
                      },
                      sampleRate: KI,
                      minimumDurationMilliseconds: we(SI) ? null : SI,
                      endpoint: null == eI ? void 0 : eI.endpoint,
                      triggerMatchType: null == eI ? void 0 : eI.triggerMatchType,
                      masking: null == eI ? void 0 : eI.masking,
                      urlTriggers: null == eI ? void 0 : eI.urlTriggers,
                      version: null == eI ? void 0 : eI.version,
                      triggerGroups: null == eI ? void 0 : eI.triggerGroups
                    })
                  })
                };
              XI(), null === (LI = this._persistFlagsOnSessionListener) || void 0 === LI || LI.call(this), this._persistFlagsOnSessionListener = null === (eI = this._instance.sessionManager) || void 0 === eI ? void 0 : eI.onSessionId(XI)
            }
          }
          onRemoteConfig(II) {
            const LI = II.ok ? II.config : void 0;
            return LI && "sessionRecording" in LI ? !1 === LI.sessionRecording ? (this._persistRemoteConfig(LI), void this._discardRecording()) : (this._persistRemoteConfig(LI), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [nL]: !0
            }), TT.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var eI;
            (null === (eI = this._lazyLoadedSessionRecording) || void 0 === eI ? void 0 : eI.log) ? this._lazyLoadedSessionRecording.log(II, LI): TT.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var II, LI;
            const eI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.get_property(rI);
            return (null == eI || null === (LI = eI.scriptConfig) || void 0 === LI ? void 0 : LI.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const II = this._instance.get_property(rI);
            if (!II) return !1;
            let LI;
            try {
              LI = "object" == typeof II ? II : JSON.parse(II)
            } catch (II) {
              return TT.warn("persisted remote config for session recording is invalid and will be ignored", II), !1
            }
            return !We(LI.cache_timestamp) && 36e5 >= Date.now() - LI.cache_timestamp
          }
          _onScriptLoaded(II) {
            var LI, eI, AI;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (LI = Se.__PosthogExtensions__) || void 0 === LI ? void 0 : LI.initSessionRecording)) return TT.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [lL]: !0
              });
              var XI;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (XI = Se.__PosthogExtensions__) || void 0 === XI ? void 0 : XI.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", TT.info("persisted remote config is stale, requesting fresh config before starting"), void new iG(this._instance).load()
              }
              this._recordingStatus = yT, null === (eI = (AI = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === eI || eI.call(AI, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(II)
            } else this._recordingStatus = uT
          }
          onRRwebEmit(II) {
            var LI, eI;
            null === (LI = this._lazyLoadedSessionRecording) || void 0 === LI || null === (eI = LI.onRRwebEmit) || void 0 === eI || eI.call(LI, II)
          }
          overrideLinkedFlag() {
            var II, LI;
            this._lazyLoadedSessionRecording || null === (LI = this._persistence) || void 0 === LI || LI.register({
              $replay_override_linked_flag: !0
            }), null === (II = this._lazyLoadedSessionRecording) || void 0 === II || II.overrideLinkedFlag()
          }
          overrideSampling() {
            var II, LI;
            this._lazyLoadedSessionRecording || null === (LI = this._persistence) || void 0 === LI || LI.register({
              $replay_override_sampling: !0
            }), null === (II = this._lazyLoadedSessionRecording) || void 0 === II || II.overrideSampling()
          }
          overrideTrigger(II) {
            var LI, eI;
            this._lazyLoadedSessionRecording || null === (eI = this._persistence) || void 0 === eI || eI.register({
              ["url" === II ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (LI = this._lazyLoadedSessionRecording) || void 0 === LI || LI.overrideTrigger(II)
          }
          get sdkDebugProperties() {
            var II;
            const LI = {};
            for (const AI of HT) {
              var eI;
              const II = null === (eI = this._instance.sessionPersistence) || void 0 === eI ? void 0 : eI.get_property(AI);
              we(II) || (LI[AI] = II)
            }
            return hX(hX({}, LI), (null === (II = this._lazyLoadedSessionRecording) || void 0 === II ? void 0 : II.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(II, LI) {
            var eI;
            return !!(null === (eI = this._lazyLoadedSessionRecording) || void 0 === eI ? void 0 : eI.tryAddCustomEvent(II, LI))
          }
          flushBeforeIdentityReset() {
            var II, LI;
            null === (II = this._lazyLoadedSessionRecording) || void 0 === II || null === (LI = II.flushBeforeIdentityReset) || void 0 === LI || LI.call(II)
          }
        }
      },
      nH = {
        autocapture: class extends ky {
          constructor(II) {
            super(new oy(II)), this.instance = II
          }
        },
        historyAutocapture: class {
          constructor(II) {
            this._isFlushingPageview = !1, this._instance = II, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const II = this._getCaptureOptions();
            return !!(II.path || II.search || this._shouldCaptureHashChanges(II))
          }
          startIfEnabled() {
            this.isEnabled && (ZK.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, ZK.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            PL && PL.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(II) {
            var LI;
            if (!PL || (null === (LI = PL.history[II]) || void 0 === LI ? void 0 : LI.__posthog_wrapped__)) return;
            const eI = this;
            AT(PL.history, II, (LI => function(AI, XI, aI) {
              var KI;
              eI._isUrlChanging(aI) && eI._flushPendingPageview(), LI.call(this, AI, XI, aI), eI._capturePageview(II, !eI._isFlushingPageview && "popstate" !== (null == PL || null === (KI = PL.event) || void 0 === KI ? void 0 : KI.type))
            }))
          }
          _getCurrentLocation() {
            const II = null == PL ? void 0 : PL.location;
            if (null == II ? void 0 : II.pathname) return {
              pathname: II.pathname,
              search: II.search,
              hash: II.hash
            }
          }
          _getCaptureOptions() {
            const II = this._instance.config.capture_pageview;
            return "history_change" === II ? {
              path: !0
            } : de(II) ? II : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(II) {
            const LI = this._getCaptureOptions(),
              eI = this._lastLocation;
            return !(!eI || !(LI.path && II.pathname !== eI.pathname || LI.search && II.search !== eI.search || this._shouldCaptureHashChanges(LI) && II.hash !== eI.hash))
          }
          _capturePageview(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              LI || this._flushPendingPageview();
              const eI = this._getCurrentLocation();
              if (!eI) return;
              if (this._hasLocationChanged(eI)) {
                const eI = () => this._instance.capture(RL, {
                  navigation_type: II
                });
                LI ? (this._pendingPageview = eI, Promise.resolve().then((() => this._flushPendingPageview()))) : eI()
              }
              this._lastLocation = eI
            } catch (LI) {
              ZK.error(`Error capturing ${II} pageview`, LI)
            }
          }
          _isUrlChanging(II) {
            var LI, eI;
            return !(We(II) || !PL) && (null === (LI = Qf(String(II))) || void 0 === LI ? void 0 : LI.href) !== (null === (eI = PL.location) || void 0 === eI ? void 0 : eI.href)
          }
          _flushPendingPageview() {
            const II = this._pendingPageview;
            if (II) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                II()
              } catch (II) {
                ZK.error("Error capturing deferred pageview", II)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const II = () => {
              this._capturePageview("popstate")
            };
            tK(PL, "popstate", II), this._popstateListener = () => {
              PL && PL.removeEventListener("popstate", II)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const II = () => {
              this._capturePageview("hashchange")
            };
            tK(PL, "hashchange", II), this._hashchangeListener = () => {
              PL && PL.removeEventListener("hashchange", II)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(II) {
            var LI;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = II, this._enabledServerSide = !!(null === (LI = this.instance.persistence) || void 0 === LI ? void 0 : LI.props[NI]), this.rageclicks = new qy(II.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let II = 5e3;
            return de(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (II = this._config.capture_heatmaps.flush_interval_milliseconds), II
          }
          get isEnabled() {
            return We(this._config.capture_heatmaps) ? We(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              vT.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var II;
              clearInterval(null !== (II = this._flushInterval) && void 0 !== II ? II : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const LI = II.config;
            if (!("heatmaps" in LI)) return;
            const eI = !!LI.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [NI]: eI
            }), this._enabledServerSide = eI, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const II = this._buffer;
            return this._buffer = void 0, II
          }
          _onDeadClick(II) {
            cT(II.originalEvent) && this._onClick(II.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == oL ? void 0 : oL.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            PL && oL && (this._flushHandler = this._flush.bind(this), tK(PL, rL, this._flushHandler), this._onClickHandler = II => this._onClick(II || (null == PL ? void 0 : PL.event)), tK(oL, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = II => this._onMouseMove(II || (null == PL ? void 0 : PL.event)), tK(oL, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new df(this.instance, pf, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), tK(oL, dI, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var II;
            PL && oL && (this._flushHandler && PL.removeEventListener(rL, this._flushHandler), this._onClickHandler && oL.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && oL.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && oL.removeEventListener(dI, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (II = this._deadClicksCapture) || void 0 === II || II.stop(), this._initialized = !1)
          }
          _getProperties(II, LI) {
            const eI = this.instance.scrollManager.scrollY(),
              AI = this.instance.scrollManager.scrollX(),
              XI = this.instance.scrollManager.scrollElement(),
              aI = function(II, LI, eI) {
                let AI = II;
                for (; AI && WS(AI) && !FS(AI, "body");) {
                  if (AI === eI) return !1;
                  let SI;
                  try {
                    var XI, aI, KI;
                    SI = null === (XI = null !== (aI = null === (KI = AI.ownerDocument) || void 0 === KI ? void 0 : KI.defaultView) && void 0 !== aI ? aI : PL) || void 0 === XI ? void 0 : XI.getComputedStyle(AI).position
                  } catch (II) {
                    return !1
                  }
                  if (Te(LI, SI)) return !0;
                  AI = ES(AI)
                }
                return !1
              }(jS(II), ["fixed", "sticky"], XI);
            return {
              x: II.clientX + (aI ? 0 : AI),
              y: II.clientY + (aI ? 0 : eI),
              target_fixed: aI,
              type: LI
            }
          }
          _onClick(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var eI;
            if (sS(II.target) || !cT(II)) return;
            const AI = this._getProperties(II, LI);
            (null === (eI = this.rageclicks) || void 0 === eI ? void 0 : eI.isRageClick(II.clientX, II.clientY, (new Date).getTime())) && If(jS(II), this.instance.config.rageclick) && this._capture(hX(hX({}, AI), {}, {
              type: "rageclick"
            })), this._capture(AI)
          }
          _onMouseMove(II) {
            !sS(II.target) && cT(II) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(II, "mousemove"))
            }), 500))
          }
          _capture(II) {
            if (!PL) return;
            const LI = this._config.disable_capture_url_hashes ? uX(PL.location.href) : PL.location.href,
              eI = this._config.custom_personal_data_properties,
              AI = this._config.mask_personal_data_properties ? [...Yf, ...eI || []] : [],
              XI = Ef(LI, AI, Rf);
            this._buffer = this._buffer || {}, this._buffer[XI] || (this._buffer[XI] = []), this._buffer[XI].push(II)
          }
          _flush() {
            this._buffer && !Ce(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: df,
        webVitalsAutocapture: class {
          constructor(II) {
            var LI;
            this._instance = II, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", hX({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((II, LI) => hX(hX({}, II), {}, {
                [`$web_vitals_${LI.name}_event`]: hX({}, LI),
                [`$web_vitals_${LI.name}_value`]: LI.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = II => {
              var LI;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, We(null == II ? void 0 : II.name) || We(null == II ? void 0 : II.value)) return void aT.error("Invalid metric received", II);
              const eI = "string" == typeof II.navigationURL ? II.navigationURL : void 0,
                AI = this._maskedURL(eI);
              if (we(AI)) return;
              const XI = Fe(II.navigationId) || "string" == typeof II.navigationId ? `navigation:${II.navigationId}` : `url:${AI}`;
              if (this._maxAllowedValue && II.value >= this._maxAllowedValue) return void aT.error("Ignoring metric with value >= " + this._maxAllowedValue, II);
              this._buffer.navigationKey !== XI && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), we(this._buffer.navigationKey) && (this._buffer.navigationKey = XI, this._buffer.url = AI), this._buffer.firstMetricTimestamp = we(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const aI = null === (LI = this._instance.sessionManager) || void 0 === LI ? void 0 : LI.checkAndGetSessionAndWindowId(!0),
                KI = hX(hX(hX({}, II), eI ? {
                  navigationURL: AI
                } : {}), {}, {
                  $current_url: AI,
                  timestamp: Date.now()
                });
              if (delete KI.entries, de(II.attribution) && this.attributionMetrics.indexOf(II.name) > -1) {
                const LI = {};
                for (const eI of GT) {
                  const AI = "url" === eI && "string" == typeof II.attribution[eI] ? this._maskedURL(II.attribution[eI]) : II.attribution[eI];
                  we(AI) || (LI[eI] = AI)
                }
                KI.attribution = LI
              } else delete KI.attribution;
              we(aI) || (KI.$session_id = aI.sessionId, KI.$window_id = aI.windowId), this._buffer.metrics.push(KI), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let II, LI, eI, AI, XI = !1;
              const aI = Se.__PosthogExtensions__,
                KI = null == aI ? void 0 : aI.postHogWebVitalsCallbacksByFlavor,
                SI = (null == KI ? void 0 : KI[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && we(KI) ? null == aI ? void 0 : aI.postHogWebVitalsCallbacks : void 0);
              if (!we(SI)) {
                const aI = SI.withoutAttribution,
                  KI = this.attributionMetrics;
                XI = !we(aI), II = KI.indexOf("LCP") > -1 ? SI.onLCP : (null == aI ? void 0 : aI.onLCP) || SI.onLCP, LI = KI.indexOf("CLS") > -1 ? SI.onCLS : (null == aI ? void 0 : aI.onCLS) || SI.onCLS, eI = KI.indexOf("FCP") > -1 ? SI.onFCP : (null == aI ? void 0 : aI.onFCP) || SI.onFCP, AI = KI.indexOf("INP") > -1 ? SI.onINP : (null == aI ? void 0 : aI.onINP) || SI.onINP
              }
              if (!(II && LI && eI && AI)) return void aT.error("web vitals callbacks not loaded - not starting");
              const fI = {
                  reportSoftNavs: this.useSoftNavs
                },
                GI = XI && this.attributionMetrics.indexOf("INP") > -1 ? hX(hX({}, fI), {}, {
                  includeProcessedEventEntries: !1
                }) : fI;
              this.allowedMetrics.indexOf("LCP") > -1 && II(this._addToBuffer.bind(this), fI), this.allowedMetrics.indexOf("CLS") > -1 && LI(this._addToBuffer.bind(this), fI), this.allowedMetrics.indexOf("FCP") > -1 && eI(this._addToBuffer.bind(this), fI), this.allowedMetrics.indexOf("INP") > -1 && AI(this._addToBuffer.bind(this), GI), this._initialized = !0
            }, this._enabledServerSide = !!(null === (LI = this._instance.persistence) || void 0 === LI ? void 0 : LI.props[iI]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var II, LI;
            const eI = de(this._perfConfig) ? null === (II = this._perfConfig) || void 0 === II ? void 0 : II.web_vitals_allowed_metrics : void 0;
            return We(eI) ? (null === (LI = this._instance.persistence) || void 0 === LI ? void 0 : LI.props.$web_vitals_allowed_metrics) || ST : eI
          }
          get flushToCaptureTimeoutMs() {
            return (de(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const II = de(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return ne(II) ? II ? ST : [] : pe(II) ? II : fT
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const II = de(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != II && II
          }
          get _maxAllowedValue() {
            const II = de(this._perfConfig) && Fe(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : KT;
            return II > 0 && 6e4 >= II ? KT : II
          }
          get isEnabled() {
            const II = null == Ie ? void 0 : Ie.protocol;
            if ("http:" !== II && "https:" !== II) return aT.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const LI = de(this._perfConfig) ? this._perfConfig.web_vitals : ne(this._perfConfig) ? this._perfConfig : void 0;
            return ne(LI) ? LI : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (aT.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const LI = II.config;
            if (!("capturePerformance" in LI)) return;
            const eI = de(LI.capturePerformance) && !!LI.capturePerformance.web_vitals,
              AI = de(LI.capturePerformance) ? LI.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [iI]: eI
            }), this._instance.persistence.register({
              [YI]: AI
            })), this._enabledServerSide = eI, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(II) {
            var LI;
            const eI = Se.__PosthogExtensions__,
              AI = this._callbackFlavor,
              XI = null == eI ? void 0 : eI.postHogWebVitalsCallbacksByFlavor;
            (null == XI ? void 0 : XI[AI]) || "web-vitals" === AI && we(XI) && (null == eI ? void 0 : eI.postHogWebVitalsCallbacks) ? II() : null == eI || null === (LI = eI.loadExternalDependency) || void 0 === LI || LI.call(eI, this._instance, AI, (LI => {
              LI ? aT.error("failed to load script", LI) : II()
            }))
          }
          _maskedURL(II) {
            const LI = II || (null == PL ? void 0 : PL.location.href);
            if (!LI) return void aT.error("Could not determine current URL");
            const eI = this._instance.config.disable_capture_url_hashes ? uX(LI) : LI,
              AI = this._instance.config.custom_personal_data_properties,
              XI = this._instance.config.mask_personal_data_properties ? [...Yf, ...AI || []] : [];
            return Ef(eI, XI, Rf)
          }
        }
      },
      DH = {
        exceptionObserver: class {
          constructor(II) {
            var LI;
            this._startCapturing = () => {
              var II;
              if (!PL || !this.isEnabled || !(null === (II = Se.__PosthogExtensions__) || void 0 === II ? void 0 : II.errorWrappingFunctions)) return;
              const LI = Se.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                eI = Se.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                AI = Se.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = LI(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = eI(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = AI(this.captureException.bind(this)))
              } catch (II) {
                IT.error("failed to start", II), this._stopCapturing()
              }
            }, this._instance = II, this._remoteEnabled = !!(null === (LI = this._instance.persistence) || void 0 === LI ? void 0 : LI.props[ZI]), this._rateLimiter = new ge(hX(hX({}, function() {
              let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var LI, eI, AI, XI;
              return {
                refillRate: null !== (LI = null !== (eI = II.exceptionRateLimiterRefillRate) && void 0 !== eI ? eI : II.__exceptionRateLimiterRefillRate) && void 0 !== LI ? LI : 1,
                bucketSize: null !== (AI = null !== (XI = II.exceptionRateLimiterBucketSize) && void 0 !== XI ? XI : II.__exceptionRateLimiterBucketSize) && void 0 !== AI ? AI : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: IT
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const II = this._instance.config.capture_exceptions;
            let LI = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return de(II) ? LI = hX(hX({}, LI), II) : (we(II) ? this._remoteEnabled : II) && (LI = hX(hX({}, LI), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), LI
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (IT.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(II) {
            var LI, eI, AI;
            (null === (LI = Se.__PosthogExtensions__) || void 0 === LI ? void 0 : LI.errorWrappingFunctions) ? II(): null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (AI = eI.loadExternalDependency) || void 0 === AI || AI.call(eI, this._instance, "exception-autocapture", (LI => {
              if (LI) return IT.error("failed to load script", LI);
              II()
            }))
          }
          _stopCapturing() {
            var II, LI, eI;
            null === (II = this._unwrapOnError) || void 0 === II || II.call(this), this._unwrapOnError = void 0, null === (LI = this._unwrapUnhandledRejection) || void 0 === LI || LI.call(this), this._unwrapUnhandledRejection = void 0, null === (eI = this._unwrapConsoleError) || void 0 === eI || eI.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const LI = II.config;
            "autocaptureExceptions" in LI && (this._remoteEnabled = !!LI.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [ZI]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(II) {
            try {
              var LI, eI, AI;
              const XI = null !== (LI = null == II || null === (eI = II.$exception_list) || void 0 === eI || null === (eI = eI[0]) || void 0 === eI ? void 0 : eI.type) && void 0 !== LI ? LI : "Exception";
              if (this._rateLimiter.consumeRateLimit(XI)) return void IT.info("Skipping exception capture because of client rate limiting.", {
                exception: XI
              });
              null === (AI = this._instance.exceptions) || void 0 === AI || AI.sendExceptionEvent(II)
            } catch (II) {}
          }
        },
        exceptions: class {
          constructor(II) {
            var LI, eI;
            this._suppressionRules = [], this._errorPropertiesBuilder = new UX([new tX, new Xa, new PX, new gX, new ea, new La, new kX, new Aa], function(II) {
              for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
              return function(LI) {
                let AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const XI = [],
                  aI = LI.split("\n"),
                  KI = Math.min(aI.length, AI + 1e3),
                  SI = [];
                for (let uI = AI; KI > uI; uI++) {
                  const LI = aI[uI];
                  if (LI.length > 1024) continue;
                  const AI = iX.test(LI) ? LI.replace(iX, "$1") : LI;
                  if (!AI.match(/\S*Error: /)) {
                    for (const LI of eI) {
                      const eI = LI(AI, II);
                      if (eI) {
                        XI.push(eI);
                        const II = EX(XI);
                        if (II) {
                          for (let LI = SI.length - 1; LI >= 0; LI--) {
                            const eI = SI[LI];
                            if (II.start >= eI.start + eI.length) break;
                            SI.pop()
                          }
                          SI.push(II)
                        }
                        break
                      }
                    }
                    if (RX(XI, SI) >= 50) break
                  }
                }
                const fI = [...SI].sort(((II, LI) => LI.start - II.start)),
                  GI = fI[fI.length - 1];
                if (GI) {
                  const II = YX(XI, GI);
                  XI.splice(GI.start - II, II);
                  for (const LI of fI) LI.start -= II
                }
                for (const II of fI) xX(XI, II);
                return SI.some((II => 0 === II.start && XI.length === II.length)) && function(II) {
                    const LI = II.map((II => `${II.function}|${II.filename}|${II.lineno}|${II.colno}|${II.module}`));
                    let eI = 0;
                    for (let AI = 1; LI.length > AI; AI++) qX(LI, AI, eI) && (eI = AI);
                    II.push(...II.splice(0, eI))
                  }(XI),
                  function(II) {
                    if (!II.length) return [];
                    const LI = Array.from(II);
                    return LI.reverse(), LI.slice(0, 50).map((II => {
                      return hX(hX({}, II), {}, {
                        filename: II.filename || (eI = LI, eI[eI.length - 1] || {}).filename,
                        function: II.function || "?"
                      });
                      var eI
                    }))
                  }(XI)
              }
            }("web:javascript", NX, QX)), this._instance = II, this._suppressionRules = null !== (LI = null === (eI = this._instance.persistence) || void 0 === eI ? void 0 : eI.get_property("$error_tracking_suppression_rules")) && void 0 !== LI ? LI : [], this._exceptionStepsConfig = Ga(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new ua(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Ga(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(II) {
            var LI, eI, AI;
            if (!II.ok) return;
            const XI = II.config;
            if (!("errorTracking" in XI)) return;
            const aI = null !== (LI = null === (eI = XI.errorTracking) || void 0 === eI ? void 0 : eI.suppressionRules) && void 0 !== LI ? LI : [],
              KI = null === (AI = XI.errorTracking) || void 0 === AI ? void 0 : AI.captureExtensionExceptions;
            this._suppressionRules = aI, this._instance.persistence && this._instance.persistence.register({
              [jI]: this._suppressionRules,
              [QI]: KI
            })
          }
          get _captureExtensionExceptions() {
            var II;
            const LI = !!this._instance.get_property(QI),
              eI = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (II = null != eI ? eI : LI) && void 0 !== II && II
          }
          buildProperties(II, LI) {
            return this._errorPropertiesBuilder.buildFromUnknown(II, {
              syntheticException: null == LI ? void 0 : LI.syntheticException,
              mechanism: {
                handled: null == LI ? void 0 : LI.handled
              }
            })
          }
          addExceptionStep(II, LI) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!me(II) || 0 === II.trim().length) return void tT.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: eI,
                droppedKeys: AI
              } = function(II) {
                if (!II) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const LI = [];
                return {
                  sanitizedProperties: Object.keys(II).reduce(((eI, AI) => Sa.has(AI) ? (LI.push(AI), eI) : (eI[AI] = II[AI], eI)), {}),
                  droppedKeys: LI
                }
              }(this._coerceExceptionStepProperties(LI));
              AI.length > 0 && tT.warn("Ignoring reserved exception step fields", {
                droppedKeys: AI
              }), this._exceptionStepsBuffer.add(hX({
                [aa]: II,
                [Ka]: (new Date).toISOString()
              }, eI))
            } catch (II) {
              tT.error("Failed to add exception step. Ignoring breadcrumb.", II)
            }
          }
          sendExceptionEvent(II) {
            try {
              const LI = II.$exception_list;
              if (this._isExceptionList(LI)) {
                if (this._matchesSuppressionRule(LI)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void tT.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(LI)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void tT.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(LI)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void tT.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(LI)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void tT.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const eI = this._exceptionStepsConfig.enabled && We(II.$exception_steps) ? this._addBufferedExceptionSteps(II) : II,
                AI = function() {
                  if ("u" > typeof process) {
                    var II;
                    const LI = null === (II = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === II ? void 0 : II.trim();
                    if (LI) return LI
                  }
                  const LI = globalThis._posthogReleaseId;
                  return "string" == typeof LI && LI.length > 0 ? LI : void 0
                }();
              AI && (eI.$release_id = AI);
              try {
                const II = this._instance.capture("$exception", eI, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return II && this._exceptionStepsBuffer.clear(), II
              } catch (II) {
                return qT(II) || tT.error("Failed to capture exception event. Dropping this exception.", II), void this._exceptionStepsBuffer.clear()
              }
            } catch (II) {
              return void(qT(II) || tT.error("Failed to process exception event. Ignoring this exception.", II))
            }
          }
          _addBufferedExceptionSteps(II) {
            try {
              const LI = this._exceptionStepsBuffer.getAttachable();
              return 0 === LI.length ? II : hX(hX({}, II), {}, {
                $exception_steps: LI
              })
            } catch (XI) {
              return tT.error("Failed to read buffered exception steps. Capturing exception without steps.", XI), II
            }
          }
          _addDroppedExceptionStep(II) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [aa]: II,
              [Ka]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(II) {
            return de(II) ? hX({}, II) : {}
          }
          _getExceptionStepsConfig() {
            var II, LI;
            return null !== (II = null === (LI = this._instance.config.error_tracking) || void 0 === LI ? void 0 : LI.exception_steps) && void 0 !== II ? II : {}
          }
          _matchesSuppressionRule(II) {
            if (0 === II.length) return !1;
            try {
              const LI = II.reduce(((II, LI) => {
                let {
                  type: eI,
                  value: AI
                } = LI;
                return me(eI) && eI.length > 0 && II.$exception_types.push(eI), me(AI) && AI.length > 0 && II.$exception_values.push(AI), II
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((II => {
                const eI = II.values.map((II => {
                  const eI = Ay[II.operator],
                    AI = LI[II.key];
                  if (!eI || !AI) return !1;
                  const XI = pe(II.value) ? II.value : [II.value];
                  return XI.length > 0 && eI(XI, AI)
                }));
                return "OR" === II.type ? eI.some(Boolean) : eI.every(Boolean)
              }))
            } catch (II) {
              return tT.warn("Failed to evaluate suppression rules. Capturing the exception.", II), !1
            }
          }
          _isExtensionException(II) {
            const LI = II.flatMap((II => {
                var LI, eI;
                return null !== (LI = null === (eI = II.stacktrace) || void 0 === eI ? void 0 : eI.frames) && void 0 !== LI ? LI : []
              })),
              eI = LI.filter((II => {
                let {
                  filename: LI
                } = II;
                return !!LI && bT.some((II => LI.startsWith(II)))
              }));
            return 0 !== eI.length && (!eI.every((II => {
              let {
                filename: LI
              } = II;
              return !!LI && LI.startsWith(gT)
            })) || II.some((II => {
              let {
                type: LI,
                value: eI
              } = II;
              return "NoResponse" === LI || me(eI) && PT.some((II => {
                let {
                  value: LI,
                  exact: AI
                } = II;
                return AI ? eI === LI : eI.includes(LI)
              }))
            })) && !LI.some((II => {
              let {
                in_app: LI,
                filename: eI
              } = II;
              return LI && !(null == eI ? void 0 : eI.startsWith(gT))
            })))
          }
          _isInjectedBrowserScriptException(II) {
            return II.some((II => {
              let {
                value: LI
              } = II;
              return me(LI) && kT.some((II => LI.includes(II)))
            }))
          }
          _isPostHogException(II) {
            if (II.length > 0) {
              var LI, eI, AI, XI;
              const aI = null !== (LI = null === (eI = II[0].stacktrace) || void 0 === eI ? void 0 : eI.frames) && void 0 !== LI ? LI : [],
                KI = aI[aI.length - 1];
              return null !== (AI = null == KI || null === (XI = KI.filename) || void 0 === XI ? void 0 : XI.includes("posthog.com/static")) && void 0 !== AI && AI
            }
            return !1
          }
          _isExceptionList(II) {
            return !We(II) && pe(II)
          }
        }
      },
      OH = hX({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(II) {
            this._productTourManager = null, this._cachedTours = null, this._instance = II
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const LI = II.config;
            if ("productTours" in LI) {
              var eI, AI;
              if (this._persistence && this._persistence.register({
                  [EI]: !!LI.productTours
                }), !BT(this._instance)) return !this._productTourManager && We(null === (eI = this._persistence) || void 0 === eI ? void 0 : eI.props.ph_product_tours) || JT.info("product tours disabled; stopping and clearing cached tours"), null === (AI = this._productTourManager) || void 0 === AI || AI.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && BT(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(II) {
            var LI, eI, AI;
            (null === (LI = Se.__PosthogExtensions__) || void 0 === LI ? void 0 : LI.generateProductTours) ? II(): null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (AI = eI.loadExternalDependency) || void 0 === AI || AI.call(eI, this._instance, "product-tours", (LI => {
              LI ? JT.error("Could not load product tours script", LI) : II()
            }))
          }
          _startProductTours() {
            var II;
            !this._productTourManager && (null === (II = Se.__PosthogExtensions__) || void 0 === II ? void 0 : II.generateProductTours) && (this._productTourManager = Se.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (pe(this._cachedTours) && !LI) return void II(this._cachedTours, {
              isLoaded: !0
            });
            const eI = this._persistence;
            if (eI) {
              const AI = eI.props[yL];
              if (pe(AI) && !LI) return this._cachedTours = AI, void II(AI, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: LI => {
                if (!BT(this._instance)) return void II([], {
                  isLoaded: !0
                });
                const AI = LI.statusCode;
                if (200 !== AI || !LI.json) {
                  const eI = `Product Tours API could not be loaded, status: ${AI}`;
                  return 0 === AI ? LI.error || JT.warn(eI) : JT.error(eI), void II([], {
                    isLoaded: !1,
                    error: eI
                  })
                }
                const XI = pe(LI.json.product_tours) ? LI.json.product_tours : [];
                this._cachedTours = XI, eI && eI.register({
                  [yL]: XI
                }), II(XI, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(II) {
            We(this._productTourManager) ? II([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(II)
          }
          showProductTour(II) {
            var LI;
            null === (LI = this._productTourManager) || void 0 === LI || LI.showTourById(II)
          }
          previewTour(II) {
            this._productTourManager ? this._productTourManager.previewTour(II) : this._loadScript((() => {
              var LI;
              this._startProductTours(), null === (LI = this._productTourManager) || void 0 === LI || LI.previewTour(II)
            }))
          }
          dismissProductTour() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.nextStep()
          }
          previousStep() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.previousStep()
          }
          clearCache() {
            var II;
            this._cachedTours = null, null === (II = this._persistence) || void 0 === II || II.unregister("ph_product_tours")
          }
          resetTour(II) {
            var LI;
            null === (LI = this._productTourManager) || void 0 === LI || LI.resetTour(II)
          }
          resetAllTours() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.resetAllTours()
          }
          cancelPendingTour(II) {
            var LI;
            null === (LI = this._productTourManager) || void 0 === LI || LI.cancelPendingTour(II)
          }
        }
      }, FH),
      MH = {
        siteApps: class {
          constructor(II) {
            this._instance = II, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(II, LI) {
            if (!LI) return;
            const eI = this.globalsForEvent(LI);
            this._bufferedInvocations.push(eI), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var II;
            return null === (II = Se._POSTHOG_REMOTE_CONFIG) || void 0 === II || null === (II = II[this._instance.config.token]) || void 0 === II ? void 0 : II.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const II = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                II(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(II) {
            var LI, eI, AI, XI, aI, KI, SI;
            if (!II) throw new Error("Event payload is required");
            const fI = {},
              GI = this._instance.get_property("$groups") || [],
              uI = this._instance.get_property("$stored_group_properties") || {};
            for (const [HI, vI] of Object.entries(uI)) fI[HI] = {
              id: GI[HI],
              type: HI,
              properties: vI
            };
            const {
              $set_once: yI,
              $set: TI
            } = II;
            return {
              event: hX(hX({}, Ua(II, hT)), {}, {
                properties: hX(hX(hX({}, II.properties), TI ? {
                  $set: hX(hX({}, null !== (LI = null === (eI = II.properties) || void 0 === eI ? void 0 : eI.$set) && void 0 !== LI ? LI : {}), TI)
                } : {}), yI ? {
                  $set_once: hX(hX({}, null !== (AI = null === (XI = II.properties) || void 0 === XI ? void 0 : XI.$set_once) && void 0 !== AI ? AI : {}), yI)
                } : {}),
                elements_chain: null !== (aI = null === (KI = II.properties) || void 0 === KI ? void 0 : KI.$elements_chain) && void 0 !== aI ? aI : "",
                distinct_id: null === (SI = II.properties) || void 0 === SI ? void 0 : SI.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: fI
            }
          }
          _prepareElementForSiteApp(II) {
            var LI;
            const eI = null === (LI = II.tagName) || void 0 === LI ? void 0 : LI.toLowerCase();
            return "style" === eI && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(II) || (pT.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === eI && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(II) || (pT.error("prepare_external_dependency_script returned null"), null) : II
          }
          _patchSiteAppElementInsertionMethods() {
            var II, LI, eI, AI, XI, aI, KI, SI;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const fI = null == oL ? void 0 : oL.defaultView,
              GI = null == fI || null === (II = fI.Node) || void 0 === II ? void 0 : II.prototype;
            if (!fI || !GI) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const uI = [],
              yI = this,
              TI = new WeakSet,
              HI = (II, LI, eI) => {
                if (!(null == II ? void 0 : II[LI])) return;
                const AI = II[LI];
                II[LI] = eI(AI), uI.push((() => {
                  II[LI] = AI
                }))
              },
              vI = II => {
                if (TI.has(II)) return II;
                const LI = yI._prepareElementForSiteApp(II);
                return LI && TI.add(LI), LI
              },
              cI = II => II.map((II => "string" == typeof II ? II : vI(II))).filter((II => !se(II)));
            return HI(GI, "appendChild", (II => function(LI) {
              const eI = vI(LI);
              return eI ? II.call(this, eI) : LI
            })), HI(GI, "insertBefore", (II => function(LI, eI) {
              const AI = vI(LI);
              return AI ? II.call(this, AI, eI) : LI
            })), HI(GI, "replaceChild", (II => function(LI, eI) {
              const AI = vI(LI);
              return AI ? II.call(this, AI, eI) : eI
            })), [null === (LI = fI.Element) || void 0 === LI ? void 0 : LI.prototype, null === (eI = fI.Document) || void 0 === eI ? void 0 : eI.prototype, null === (AI = fI.DocumentFragment) || void 0 === AI ? void 0 : AI.prototype].forEach((II => {
              HI(II, "append", (II => function() {
                for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
                return II.apply(this, cI(eI))
              })), HI(II, "prepend", (II => function() {
                for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
                return II.apply(this, cI(eI))
              }))
            })), [null === (XI = fI.Element) || void 0 === XI ? void 0 : XI.prototype, null === (aI = fI.CharacterData) || void 0 === aI ? void 0 : aI.prototype, null === (KI = fI.DocumentType) || void 0 === KI ? void 0 : KI.prototype].forEach((II => {
              HI(II, "before", (II => function() {
                for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
                return II.apply(this, cI(eI))
              })), HI(II, "after", (II => function() {
                for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
                return II.apply(this, cI(eI))
              })), HI(II, "replaceWith", (II => function() {
                for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
                const XI = cI(eI);
                return eI.length && !XI.length ? void 0 : II.apply(this, XI)
              }))
            })), HI(null === (SI = fI.Element) || void 0 === SI ? void 0 : SI.prototype, "insertAdjacentElement", (II => function(LI, eI) {
              const AI = vI(eI);
              return AI ? II.call(this, LI, AI) : null
            })), this._restoreSiteAppElementPatches = () => {
              uI.forEach((II => II())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let II = !1;
            return () => {
              var LI;
              II || (II = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (LI = this._restoreSiteAppElementPatches) || void 0 === LI || LI.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(II) {
            let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const eI = this._patchSiteAppElementInsertionMethods();
            try {
              const AI = II(eI);
              return LI && eI(), AI
            } catch (II) {
              throw eI(), II
            }
          }
          setupSiteApp(II) {
            const LI = this.apps[II.id],
              eI = () => {
                var eI;
                !LI.errored && this._bufferedInvocations.length && (pT.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${II.id}`), this._bufferedInvocations.forEach((II => this._runWithPreparedSiteAppElements((() => {
                  var eI;
                  return null === (eI = LI.processEvent) || void 0 === eI ? void 0 : eI.call(LI, II)
                })))), LI.processedBuffer = !0), Object.values(this.apps).every((II => II.processedBuffer || II.errored)) && (null === (eI = this._stopBuffering) || void 0 === eI || eI.call(this))
              };
            let AI = !1;
            const XI = XI => {
              LI.errored = !XI, LI.loaded = !0, pT.info(`Site app with id ${II.id} ${XI?"loaded":"errored"}`), AI && eI()
            };
            try {
              const {
                processEvent: eI
              } = this._runWithPreparedSiteAppElements((LI => II.init({
                posthog: this._instance,
                callback(II) {
                  LI(), XI(II)
                }
              })), !1);
              eI && (LI.processEvent = eI), AI = !0
            } catch (LI) {
              pT.error(zT + II.id, LI), XI(!1)
            }
            if (AI && LI.loaded) try {
              eI()
            } catch (eI) {
              pT.error(`Error while processing buffered events PostHog app with config id ${II.id}`, eI), LI.errored = !0
            }
          }
          _setupSiteApps() {
            const II = this.siteAppLoaders || [];
            for (const LI of II) this.apps[LI.id] = {
              id: LI.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const LI of II) this.setupSiteApp(LI)
          }
          _onCapturedEvent(II) {
            if (0 === Object.keys(this.apps).length) return;
            const LI = this.globalsForEvent(II);
            for (const eI of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var II;
                return null === (II = eI.processEvent) || void 0 === II ? void 0 : II.call(eI, LI)
              }))
            } catch (LI) {
              pT.error(`Error while processing event ${II.event} for site app ${eI.id}`, LI)
            }
          }
          onRemoteConfig(II) {
            var LI, eI, AI;
            if (null === (LI = this.siteAppLoaders) || void 0 === LI ? void 0 : LI.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (II => this._onCapturedEvent(II)))) : void pT.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (eI = this._stopBuffering) || void 0 === eI || eI.call(this), !II.ok) return;
            const XI = II.config;
            if (null === (AI = XI.siteApps) || void 0 === AI ? void 0 : AI.length)
              if (this.isEnabled)
                for (const {
                    id: SI,
                    url: fI
                  }
                  of XI.siteApps) {
                  var aI, KI;
                  Se[`__$$ph_site_app_${SI}`] = this._instance, null === (aI = Se.__PosthogExtensions__) || void 0 === aI || null === (KI = aI.loadSiteApp) || void 0 === KI || KI.call(aI, this._instance, fI, (II => {
                    if (II) return pT.error(zT + SI, II)
                  }))
                } else pT.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      NH = {
        tracingHeaders: class {
          constructor(II) {
            this._instance = II, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const II = this._syncHostnamesForPatch();
              var LI, eI;
              II ? (we(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (LI = Se.__PosthogExtensions__) || void 0 === LI || null === (LI = LI.tracingHeadersPatchFns) || void 0 === LI ? void 0 : LI._patchXHR(II, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), we(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (eI = eI.tracingHeadersPatchFns) || void 0 === eI ? void 0 : eI._patchFetch(II, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(II) {
            var LI, eI, AI;
            (null === (LI = Se.__PosthogExtensions__) || void 0 === LI ? void 0 : LI.tracingHeadersPatchFns) ? II(): null === (eI = Se.__PosthogExtensions__) || void 0 === eI || null === (AI = eI.loadExternalDependency) || void 0 === AI || AI.call(eI, this._instance, "tracing-headers", (LI => {
              if (LI) return XT.error("failed to load script", LI);
              II()
            }))
          }
          _getConfiguredHostnames() {
            var II, LI;
            return null !== (II = null !== (LI = this._instance.config.tracing_headers) && void 0 !== LI ? LI : this._instance.config.addTracingHeaders) && void 0 !== II ? II : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const II = this._getConfiguredHostnames();
            return pe(II) ? (pe(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...II) : this._hostnamesForPatch = [...II], II.length > 0 ? this._hostnamesForPatch : void 0) : (pe(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = II || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var II, LI;
            null === (II = this._restoreXHRPatch) || void 0 === II || II.call(this), null === (LI = this._restoreFetchPatch) || void 0 === LI || LI.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      ZH = hX({
        surveys: class extends mT {
          constructor(II) {
            var LI;
            super(new nT(II), (LI = II, {
              get projectToken() {
                return LI.config.token
              },
              kv: new lT(LI)
            })), this._instance = II
          }
          _sendSurveysRequest(II, LI) {
            const eI = LI.query ? mu(II, LI.query) : II;
            return new Promise((II => {
              var AI;
              this._instance._send_request({
                method: LI.method,
                url: this._instance.requestRouter.endpointFor(null !== (AI = LI.target) && void 0 !== AI ? AI : "api", eI),
                data: LI.body,
                headers: LI.headers,
                timeout: LI.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: LI.transport,
                compression: LI.compression,
                timestampMode: LI.sentAt,
                callback: II
              })
            }))
          }
        }
      }, FH),
      jH = {
        toolbar: class {
          constructor(II) {
            this.instance = II
          }
          _setToolbarState(II) {
            Se.ph_toolbar_state = II
          }
          _getToolbarState() {
            var II;
            return null !== (II = Se.ph_toolbar_state) && void 0 !== II ? II : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var AI, XI;
            if (gK(this.instance.config)) return !1;
            if (!PL || !oL) return !1;
            II = null !== (AI = II) && void 0 !== AI ? AI : PL.location, eI = null !== (XI = eI) && void 0 !== XI ? XI : PL.history;
            try {
              if (!LI) {
                try {
                  PL.localStorage.setItem("test", "test"), PL.localStorage.removeItem("test")
                } catch (II) {
                  return !1
                }
                LI = null == PL ? void 0 : PL.localStorage
              }
              const AI = DT || xf(II.hash, "__posthog") || xf(II.hash, "state");
              let XI;
              const aI = AI ? yX((() => JSON.parse(atob(decodeURIComponent(AI))))) || yX((() => JSON.parse(decodeURIComponent(AI)))) : null;
              return aI && "ph_authorize" === aI.action ? (XI = aI, XI.source = "url", XI && Object.keys(XI).length > 0 && (aI.desiredHash ? II.hash = aI.desiredHash : eI ? eI.replaceState(eI.state, "", II.pathname + II.search) : II.hash = "")) : (XI = JSON.parse(LI.getItem(OT) || "{}"), XI.source = "localstorage", delete XI.userIntent), !(!XI.token || this.instance.config.token !== XI.token || (this.loadToolbar(XI), 0))
            } catch (II) {
              return !1
            }
          }
          _callLoadToolbar(II) {
            const LI = Se.ph_load_toolbar || Se.ph_load_editor;
            !We(LI) && ze(LI) ? LI(II, this.instance) : MT.warn("No toolbar load function found")
          }
          loadToolbar(II) {
            const LI = !!(null == oL ? void 0 : oL.getElementById("__POSTHOG_TOOLBAR__"));
            if (!PL || LI) return !1;
            const eI = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              AI = hX(hX({
                token: this.instance.config.token
              }, II), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, eI ? {
                instrument: !1
              } : {});
            if (PL.localStorage.setItem(OT, JSON.stringify(hX(hX({}, AI), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(AI);
            else if (0 === this._getToolbarState()) {
              var XI, aI;
              this._setToolbarState(1), null === (XI = Se.__PosthogExtensions__) || void 0 === XI || null === (aI = XI.loadExternalDependency) || void 0 === aI || aI.call(XI, this.instance, "toolbar", (II => {
                if (II) return MT.error("[Toolbar] Failed to load", II), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(AI)
              })), tK(PL, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(AI)
              }))
            }
            return !0
          }
          _loadEditor(II) {
            return this.loadToolbar(II)
          }
          maybeLoadEditor() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(II, LI, eI)
          }
        }
      },
      QH = hX({
        experiments: class II {
          get _config() {
            return this._instance.config
          }
          constructor(LI) {
            var eI = this;
            this._instance = LI, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              eI.getWebExperiments((LI => {
                II._logInfo("retrieved web experiments from the server"), eI._flagToExperiments = new Map, LI.forEach((LI => {
                  if (LI.feature_flag_key) {
                    var AI;
                    eI._flagToExperiments && (II._logInfo("setting flag key ", LI.feature_flag_key, " to web experiment ", LI), null === (AI = eI._flagToExperiments) || void 0 === AI || AI.set(LI.feature_flag_key, LI));
                    const XI = eI._instance.getFeatureFlag(LI.feature_flag_key);
                    me(XI) && LI.variants[XI] && eI._applyTransforms(LI.name, XI, LI.variants[XI].transforms)
                  } else if (LI.variants)
                    for (const XI in LI.variants) {
                      const AI = LI.variants[XI];
                      II._matchesTestVariant(AI, eI._instance) && eI._applyTransforms(LI.name, XI, AI.transforms)
                    }
                }))
              }), LI)
            }, this._instance.onFeatureFlags((II => {
              this.onFeatureFlags(II)
            }))
          }
          initialize() {}
          onFeatureFlags(LI) {
            if (this._is_bot()) II._logInfo(oT);
            else if (!this._config.disable_web_experiments) {
              if (We(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              II._logInfo("applying feature flags", LI), LI.forEach((II => {
                var LI;
                if (this._flagToExperiments && (null === (LI = this._flagToExperiments) || void 0 === LI ? void 0 : LI.has(II))) {
                  var eI;
                  const LI = this._instance.getFeatureFlag(II),
                    AI = null === (eI = this._flagToExperiments) || void 0 === eI ? void 0 : eI.get(II);
                  LI && (null == AI ? void 0 : AI.variants[LI]) && this._applyTransforms(AI.name, LI, AI.variants[LI].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const LI = II.getWindowLocation();
            if (null == LI ? void 0 : LI.search) {
              const eI = Vf(null == LI ? void 0 : LI.search, "__experiment_id"),
                AI = Vf(null == LI ? void 0 : LI.search, "__experiment_variant");
              eI && AI && (II._logInfo(`previewing web experiments ${eI} && ${AI}`), this.getWebExperiments((II => {
                this._showPreviewWebExperiment(parseInt(eI), AI, II)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(II, LI, eI) {
            if (this._config.disable_web_experiments && !eI) return II([]);
            const AI = this._instance.get_property("$web_experiments");
            if (AI && !LI) return II(AI);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: LI => II(200 === LI.statusCode && LI.json && LI.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(LI, eI, AI) {
            const XI = AI.filter((II => II.id === LI));
            XI && XI.length > 0 && (II._logInfo(`Previewing web experiment [${XI[0].name}] with variant [${eI}]`), this._applyTransforms(XI[0].name, eI, XI[0].variants[eI].transforms))
          }
          static _matchesTestVariant(LI, eI) {
            return !We(LI.conditions) && II._matchUrlConditions(LI, eI) && II._matchUTMConditions(LI)
          }
          static _matchUrlConditions(LI, eI) {
            var AI;
            if (We(LI.conditions) || We(null === (AI = LI.conditions) || void 0 === AI ? void 0 : AI.url)) return !0;
            const XI = II.getWindowLocation();
            if (XI) {
              var aI, KI, SI;
              const II = US(eI, XI.href);
              return !(null === (aI = LI.conditions) || void 0 === aI ? void 0 : aI.url) || IH[null !== (KI = null === (SI = LI.conditions) || void 0 === SI ? void 0 : SI.urlMatchType) && void 0 !== KI ? KI : "icontains"](LI.conditions.url, II)
            }
            return !1
          }
          static getWindowLocation() {
            return null == PL ? void 0 : PL.location
          }
          static _matchUTMConditions(II) {
            var LI;
            if (We(II.conditions) || We(null === (LI = II.conditions) || void 0 === LI ? void 0 : LI.utm)) return !0;
            const eI = tf();
            if (eI.utm_source) {
              var AI, XI, aI, KI, SI, fI, GI, uI;
              const LI = !(null === (AI = II.conditions) || void 0 === AI || null === (AI = AI.utm) || void 0 === AI ? void 0 : AI.utm_campaign) || (null === (XI = II.conditions) || void 0 === XI || null === (XI = XI.utm) || void 0 === XI ? void 0 : XI.utm_campaign) == eI.utm_campaign,
                yI = !(null === (aI = II.conditions) || void 0 === aI || null === (aI = aI.utm) || void 0 === aI ? void 0 : aI.utm_source) || (null === (KI = II.conditions) || void 0 === KI || null === (KI = KI.utm) || void 0 === KI ? void 0 : KI.utm_source) == eI.utm_source,
                TI = !(null === (SI = II.conditions) || void 0 === SI || null === (SI = SI.utm) || void 0 === SI ? void 0 : SI.utm_medium) || (null === (fI = II.conditions) || void 0 === fI || null === (fI = fI.utm) || void 0 === fI ? void 0 : fI.utm_medium) == eI.utm_medium,
                HI = !(null === (GI = II.conditions) || void 0 === GI || null === (GI = GI.utm) || void 0 === GI ? void 0 : GI.utm_term) || (null === (uI = II.conditions) || void 0 === uI || null === (uI = uI.utm) || void 0 === uI ? void 0 : uI.utm_term) == eI.utm_term;
              return LI && TI && HI && yI
            }
            return !1
          }
          static _logInfo(II) {
            for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
            ZK.info(`[WebExperiments] ${II}`, eI)
          }
          _applyTransforms(LI, eI, AI) {
            this._is_bot() ? II._logInfo(oT) : "control" !== eI ? AI.forEach((AI => {
              if (AI.selector) {
                var XI;
                II._logInfo(`applying transform of variant ${eI} for experiment ${LI} `, AI);
                const aI = null === (XI = document) || void 0 === XI ? void 0 : XI.querySelectorAll(AI.selector);
                null == aI || aI.forEach((II => {
                  const LI = II;
                  AI.html && (LI.innerHTML = AI.html), AI.css && LI.setAttribute("style", AI.css)
                }))
              }
            })) : II._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return kL && this._instance ? bu(kL, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, FH),
      iH = {
        conversations: class {
          constructor(II) {
            this._instance = II, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(II) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = II.ok, !II.ok) return;
            const LI = II.config.conversations;
            We(LI) || (ne(LI) ? this._isConversationsEnabled = LI : (this._isConversationsEnabled = LI.enabled, this._remoteConfig = LI), this.loadIfEnabled())
          }
          reset() {
            var II;
            null === (II = this._conversationsManager) || void 0 === II || II.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (gK(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const II = null == Se ? void 0 : Se.__PosthogExtensions__;
            if (II && !we(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const LI = II.initConversations;
                  if (LI) return this._completeInitialization(LI), void(this._isInitializing = !1);
                  const eI = II.loadExternalDependency;
                  if (!eI) return void this._handleLoadError(VL);
                  eI(this._instance, "conversations", (LI => {
                    LI || !II.initConversations ? this._handleLoadError("Could not load conversations script", LI) : this._completeInitialization(II.initConversations), this._isInitializing = !1
                  }))
                } catch (II) {
                  this._handleLoadError("Error initializing conversations", II), this._isInitializing = !1
                }
              } else LH.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(II) {
            if (this._remoteConfig) try {
              this._conversationsManager = II(this._remoteConfig, this._instance), this._loadFailed = !1, LH.info("Conversations loaded successfully")
            } catch (II) {
              this._handleLoadError("Error completing conversations initialization", II)
            } else LH.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(II, LI) {
            LH.error(II, LI), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : LH.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !se(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : gK(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : we(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? We(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Se ? void 0 : Se.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var II, LI;
            return null !== (II = null === (LI = this._conversationsManager) || void 0 === LI ? void 0 : LI.isVisible()) && void 0 !== II && II
          }
          sendMessage(II, LI, eI) {
            var AI = this;
            return Ye((function*() {
              return AI._conversationsManager ? AI._conversationsManager.sendMessage(II, LI, eI) : (LH.warn(eH), null)
            }))()
          }
          getMessages(II, LI) {
            var eI = this;
            return Ye((function*() {
              return eI._conversationsManager ? eI._conversationsManager.getMessages(II, LI) : (LH.warn(eH), null)
            }))()
          }
          markAsRead(II) {
            var LI = this;
            return Ye((function*() {
              return LI._conversationsManager ? LI._conversationsManager.markAsRead(II) : (LH.warn(eH), null)
            }))()
          }
          getTickets(II) {
            var LI = this;
            return Ye((function*() {
              return LI._conversationsManager ? LI._conversationsManager.getTickets(II) : (LH.warn(eH), null)
            }))()
          }
          requestRestoreLink(II) {
            var LI = this;
            return Ye((function*() {
              return LI._conversationsManager ? LI._conversationsManager.requestRestoreLink(II) : (LH.warn(eH), null)
            }))()
          }
          restoreFromToken(II) {
            var LI = this;
            return Ye((function*() {
              return LI._conversationsManager ? LI._conversationsManager.restoreFromToken(II) : (LH.warn(eH), null)
            }))()
          }
          restoreFromUrlToken() {
            var II = this;
            return Ye((function*() {
              return II._conversationsManager ? II._conversationsManager.restoreFromUrlToken() : (LH.warn(eH), null)
            }))()
          }
          getCurrentTicketId() {
            var II, LI;
            return null !== (II = null === (LI = this._conversationsManager) || void 0 === LI ? void 0 : LI.getCurrentTicketId()) && void 0 !== II ? II : null
          }
          getWidgetSessionId() {
            var II, LI;
            return null !== (II = null === (LI = this._conversationsManager) || void 0 === LI ? void 0 : LI.getWidgetSessionId()) && void 0 !== II ? II : null
          }
          _onIdentityChanged() {
            var II;
            null === (II = this._conversationsManager) || void 0 === II || II.setIdentity()
          }
          _onIdentityCleared() {
            var II;
            null === (II = this._conversationsManager) || void 0 === II || II.clearIdentity()
          }
        }
      },
      VH = {
        logs: class extends uH {
          constructor(II) {
            super({
              get() {
                var LI;
                return null == II || null === (LI = II.config) || void 0 === LI ? void 0 : LI.logs
              },
              captureHintKey: xI,
              get remoteConfigWillArrive() {
                var LI, eI;
                return !(null === (LI = II._shouldDisableFlags) || void 0 === LI ? void 0 : LI.call(II)) || !!(null === (eI = Se._POSTHOG_REMOTE_CONFIG) || void 0 === eI || null === (eI = eI[II.config.token]) || void 0 === eI ? void 0 : eI.config)
              }
            }, (() => function(II) {
              var LI;
              const eI = {};
              if (eI.distinctId = II.get_distinct_id(), II.sessionManager) {
                const {
                  sessionId: LI,
                  windowId: AI,
                  sessionStartTimestamp: XI,
                  lastActivityTimestamp: aI
                } = II.sessionManager.checkAndGetSessionAndWindowId(!0);
                eI.sessionId = LI, eI.windowId = AI, We(XI) || (eI.sessionStartTimestamp = XI), We(aI) || (eI.lastActivityTimestamp = aI)
              }
              if ((null == Se || null === (LI = Se.location) || void 0 === LI ? void 0 : LI.href) && (eI.currentUrl = II.config.disable_capture_url_hashes ? uX(Se.location.href) : Se.location.href), II.featureFlags) {
                const LI = II.featureFlags.getFlags();
                LI && LI.length > 0 && (eI.activeFeatureFlags = LI)
              }
              return eI
            }(II))), this._instance = II, this.name = zy, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const II = jK("[logs]"),
              LI = null == Se ? void 0 : Se.__PosthogExtensions__;
            if (!LI) return void II.error("PostHog Extensions not found.");
            const eI = LI.loadExternalDependency;
            if (eI) return II => {
              eI(this._instance, "logs", (eI => {
                const AI = LI.logs;
                II(eI, (null == AI ? void 0 : AI.initializeLogs) ? {
                  initialize: II => AI.initializeLogs(II),
                  replay(II, LI) {
                    var eI;
                    return null === (eI = AI.replayConsoleBuffer) || void 0 === eI ? void 0 : eI.call(AI, II, LI)
                  }
                } : void 0)
              }))
            };
            II.error(VL)
          }
        }
      },
      EH = {
        metrics: class {
          constructor(II) {
            this._instance = II, this._logger = jK("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var II;
            if (this._disposed) return;
            const LI = !!(null === (II = this._instance.config.metrics) || void 0 === II ? void 0 : II.network);
            LI && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (II => {
              let LI = !0;
              const eI = () => LI ? (II => {
                  var LI;
                  const eI = null === (LI = II.config.metrics) || void 0 === LI ? void 0 : LI.network;
                  return !0 === eI ? {} : eI || void 0
                })(II) : void 0,
                AI = hH(II, eI),
                XI = pH(II, eI);
              return () => {
                LI = !1, AI(), XI()
              }
            })(this._instance) : !LI && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var II;
            const LI = null === (II = this._instance) || void 0 === II || null === (II = II.config) || void 0 === II ? void 0 : II.metrics;
            var eI;
            return this._core && this._resolvedFrom === LI || (null === (eI = this._core) || void 0 === eI || eI.reset(), this._resolvedFrom = LI, this._core = new MK(this._createHost(), function(II) {
              var LI, eI, AI, XI, aI;
              const KI = null == II ? void 0 : II.resourceAttributes;
              return {
                serviceName: null !== (LI = null == KI ? void 0 : KI["service.name"]) && void 0 !== LI ? LI : null == II ? void 0 : II.serviceName,
                serviceVersion: null !== (eI = null == KI ? void 0 : KI["service.version"]) && void 0 !== eI ? eI : null == II ? void 0 : II.serviceVersion,
                environment: null !== (AI = null == KI ? void 0 : KI["deployment.environment"]) && void 0 !== AI ? AI : null == II ? void 0 : II.environment,
                resourceAttributes: KI,
                beforeSend: null == II ? void 0 : II.beforeSend,
                flushIntervalMs: null !== (XI = null == II ? void 0 : II.flushIntervalMs) && void 0 !== XI ? XI : 1e4,
                maxSeriesPerFlush: null !== (aI = null == II ? void 0 : II.maxSeriesPerFlush) && void 0 !== aI ? aI : 1e3
              }
            }(LI), this._logger)), this._core
          }
          count(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              eI = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(II, LI, eI)
          }
          gauge(II, LI, eI) {
            this._getCore().gauge(II, LI, eI)
          }
          histogram(II, LI, eI) {
            this._getCore().histogram(II, LI, eI)
          }
          flush(II) {
            if (!this._core) return Promise.resolve();
            if (II) {
              const LI = this._core.drainWindow();
              return LI && this._sendMetricsBatch(LI, II), Promise.resolve()
            }
            return this._core.flush().catch((II => this._logger.error("PostHog metrics flush failed:", II)))
          }
          reset() {
            var II;
            null === (II = this._core) || void 0 === II || II.reset()
          }
          dispose() {
            var II, LI;
            this._disposed = !0, null === (II = this._stopNetworkMetrics) || void 0 === II || II.call(this), this._stopNetworkMetrics = void 0, null === (LI = this._core) || void 0 === LI || LI.reset()
          }
          _createHost() {
            const II = this._instance,
              LI = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !II.is_capturing()
              },
              _sendMetricsBatch: II => LI._sendMetricsBatch(II),
              getLibraryId: () => aI.LIB_NAME,
              getLibraryVersion: () => aI.LIB_VERSION
            }
          }
          _sendMetricsBatch(II, LI) {
            return new Promise((eI => {
              let AI = !1;
              const XI = II => {
                  AI || (AI = !0, clearTimeout(aI), eI(II))
                },
                aI = setTimeout((() => XI({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(hX(hX({
                method: "POST",
                url: this._metricsUrl(),
                data: II,
                compression: "best-available",
                batchKey: "metrics"
              }, LI && {
                transport: LI
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(II) {
                  const LI = II.statusCode;
                  if (LI >= 200 && 300 > LI) XI({
                    kind: "ok"
                  });
                  else if (413 === LI) XI({
                    kind: "too-large"
                  });
                  else if (0 !== LI && 408 !== LI && 429 !== LI && 500 > LI) XI({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${LI}`)
                  });
                  else {
                    var eI;
                    XI({
                      kind: "retry-later",
                      error: null !== (eI = II.error) && void 0 !== eI ? eI : new Error(`metrics request failed with status ${LI}`)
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
      xH = {
        webMCP: class {
          constructor(II) {
            this._instance = II, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const II = null == oL ? void 0 : oL.modelContext;
            if (!II || !ze(II.registerTool)) return;
            const LI = zH.get(II);
            if (LI) return LI.instances.add(this._instance), void(this._isPatched = !0);
            const eI = {
                instances: new Set([this._instance])
              },
              AI = II.registerTool,
              XI = this;
            AT(II, "registerTool", (II => {
              const LI = II;
              return function(II) {
                let AI = II;
                for (var aI = arguments.length, KI = new Array(aI > 1 ? aI - 1 : 0), SI = 1; SI < aI; SI++) KI[SI - 1] = arguments[SI];
                try {
                  AI = XI._wrapTool(II, eI)
                } catch (eI) {
                  return LI.call(this, II, ...KI)
                }
                return LI.call(this, AI, ...KI)
              }
            })), II.registerTool !== AI && (zH.set(II, eI), this._isPatched = !0)
          }
          _wrapTool(II, LI) {
            if (!II || !ze(II.execute)) return II;
            const eI = II.execute,
              AI = this,
              {
                tool: XI,
                injected: aI
              } = function(II, LI) {
                const eI = {
                    intent: !1,
                    model: !1
                  },
                  AI = II.inputSchema;
                if (! function(II) {
                    return !!we(II) || de(II) && Object.keys(II).every((II => dH.has(II) || II.startsWith("x-"))) && !0 !== II.additionalProperties && !de(II.additionalProperties) && (!II.type || "object" === II.type) && (!II.properties || de(II.properties)) && (!II.required || pe(II.required))
                  }(AI)) return {
                  tool: UH(II),
                  injected: eI
                };
                const XI = (null == AI ? void 0 : AI.properties) || {},
                  aI = II => mH(XI, II) || pe(null == AI ? void 0 : AI.required) && AI.required.includes(II);
                if (eI.intent = LI.intent && !aI("context"), eI.model = LI.model && !aI("llm_model"), !eI.intent && !eI.model) return {
                  tool: UH(II),
                  injected: eI
                };
                const KI = hX({}, XI),
                  SI = pe(null == AI ? void 0 : AI.required) ? [...AI.required] : [];
                return eI.intent && (KI.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, SI.includes("context") || SI.push("context")), eI.model && (KI.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, SI.includes("llm_model") || SI.push("llm_model")), {
                  tool: UH(II, hX(hX({}, AI), {}, {
                    type: (null == AI ? void 0 : AI.type) || "object",
                    properties: KI,
                    required: SI
                  })),
                  injected: eI
                }
              }(II, function(II) {
                const LI = {
                  intent: !1,
                  model: !1
                };
                for (const eI of II.instances) {
                  const II = wH(eI.config.capture_webmcp);
                  LI.intent || (LI.intent = !0 === (null == II ? void 0 : II.intent)), LI.model || (LI.model = !0 === (null == II ? void 0 : II.model))
                }
                return LI
              }(LI));
            return Object.defineProperty(XI, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var KI = arguments.length, SI = new Array(KI), fI = 0; fI < KI; fI++) SI[fI] = arguments[fI];
                const GI = new Date,
                  uI = function(II, LI) {
                    if (!de(II)) return {};
                    try {
                      const eI = LI.intent ? sH(II.context, 2048, !0) : void 0,
                        AI = LI.model ? sH(II.llm_model, 256) : void 0;
                      return hX(hX({}, eI && "{}" !== eI ? {
                        intent: eI
                      } : {}), AI && "unknown" !== AI.toLowerCase() ? {
                        model: AI
                      } : {})
                    } catch (II) {
                      return {}
                    }
                  }(SI[0], aI),
                  yI = function(II, LI) {
                    const eI = II[0];
                    if (!de(eI)) return II;
                    try {
                      const AI = LI.intent && mH(eI, "context"),
                        XI = LI.model && mH(eI, "llm_model");
                      if (!AI && !XI) return II;
                      const aI = hX({}, eI);
                      return AI && delete aI.context, XI && delete aI.llm_model, [aI, ...II.slice(1)]
                    } catch (LI) {
                      return II
                    }
                  }(SI, aI);
                let TI;
                try {
                  TI = eI.apply(this === XI ? II : this, yI)
                } catch (II) {
                  throw AI._captureToolCall(LI, XI, GI, !0, uI), II
                }
                return (HI = TI) && "function" == typeof HI.then ? Promise.resolve(TI).then((II => (AI._captureToolCall(LI, XI, GI, WH(II), uI), II)), (II => {
                  throw AI._captureToolCall(LI, XI, GI, !0, uI), II
                })) : (AI._captureToolCall(LI, XI, GI, WH(TI), uI), TI);
                var HI
              }
            }), XI
          }
          _captureToolCall(II, LI, eI, AI, XI) {
            const aI = Date.now() - eI.getTime();
            for (const KI of II.instances) {
              const SI = wH(KI.config.capture_webmcp);
              if (SI) try {
                KI.capture("$mcp_tool_call", hX(hX({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: LI.name,
                  $mcp_resource_name: LI.name,
                  $mcp_tool_description: LI.description,
                  $mcp_server_name: null == Ie ? void 0 : Ie.hostname,
                  $mcp_duration_ms: aI,
                  $mcp_is_error: AI
                }, SI.intent && XI.intent ? {
                  $mcp_intent: XI.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), SI.model && XI.model ? {
                  $mcp_llm_model: XI.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: eI
                })
              } catch (II) {
                continue
              }
            }
          }
        }
      };
    Ry.__defaultExtensionClasses = hX({}, hX(hX(hX(hX(hX(hX(hX(hX(hX(hX(hX(hX(hX(hX({}, FH), lH), nH), DH), OH), MH), ZH), NH), jH), QH), iH), VH), EH), xH));
    const YH = function() {
      aI.SDK_DIST_CHANNEL = "npm";
      const II = my[iy] = new Ry;
      return function() {
        function II() {
          II.done || (II.done = !0, Qu = !1, iK(my, (function(II) {
            II._dom_loaded()
          })))
        }(null == oL ? void 0 : oL.addEventListener) ? "complete" === oL.readyState ? II() : tK(oL, "DOMContentLoaded", II, {
          capture: !1
        }): PL && ZK.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), II
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);