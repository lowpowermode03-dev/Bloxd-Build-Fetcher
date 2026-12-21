export const id = 326;
export const ids = [326];
export const modules = {
  42449: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => Pq,
      e: () => vL
    });
    const uE = "0.9.4",
      OE = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: uE
      };
    var pE = OE;
    const lE = "$early_access_features",
      UE = "$active_feature_flags",
      DE = "$feature_flag_details",
      qE = "$feature_flag_errors",
      CE = "$feature_flag_evaluated_at",
      IE = "$feature_flag_request_id",
      cE = "$minimal_flag_called_events",
      LE = "$enabled_feature_flags",
      ME = "$stored_group_properties",
      eE = "$stored_person_properties",
      AE = "$flag_call_reported",
      PE = "$flag_call_reported_session_id",
      oE = "$feature_flag_payloads",
      JE = "$override_feature_flags",
      TE = "$override_feature_flag_payloads",
      yE = "visibilitychange",
      bE = "$people_distinct_id",
      HE = "distinct_id",
      hE = "$device_id",
      jE = "$device_model",
      zE = "__alias",
      QE = "__cmpns",
      SE = "$fbc",
      iE = "$fbc_persistence",
      sE = "$fbp",
      RE = "$fbp_persistence",
      BE = "__timers",
      fE = "$autocapture_disabled_server_side",
      KE = "$heatmaps_enabled_server_side",
      gE = "$exception_capture_enabled_server_side",
      WE = "$error_tracking_suppression_rules",
      xE = "$error_tracking_capture_extension_exceptions",
      NE = "$web_vitals_enabled_server_side",
      FE = "$dead_clicks_enabled_server_side",
      wE = "$product_tours_enabled_server_side",
      GE = "$logs_capture_enabled_server_side",
      vE = "$web_vitals_allowed_metrics",
      nE = "$session_recording_remote_config",
      VE = "$session_recording_enabled_server_side",
      YE = "$replay_sample_rate",
      kE = "$replay_override_sampling",
      rE = "$replay_override_linked_flag",
      ZE = "$replay_override_url_trigger",
      dE = "$replay_override_event_trigger",
      aE = "$sesid",
      tE = "$session_is_sampled",
      Em = "$session_past_minimum_duration",
      mm = "$session_recording_url_trigger_activated_session",
      Xm = "$session_recording_event_trigger_activated_session",
      um = "$debug_first_full_snapshot_timestamp",
      Om = "$sess_rec_flush_size",
      pm = "$groups",
      lm = "$surveys",
      Um = "$surveys_loaded_at",
      Dm = "$surveys_activated",
      qm = "$surveys_activated_session",
      Cm = "$surveys_activated_timestamps",
      Im = "ph_product_tours",
      cm = "$product_tours_activated",
      Lm = "$product_tours_activated_session",
      Mm = "$conversations_widget_session_id",
      em = "$conversations_ticket_id",
      Am = "$conversations_widget_state",
      Pm = "$conversations_user_traits",
      om = "$user_state",
      Jm = "$client_session_props",
      Tm = "$capture_rate_limit",
      ym = "$initial_campaign_params",
      bm = "$initial_referrer_info",
      Hm = "$initial_person_info",
      hm = "$epp",
      jm = "$posthog_cookieless",
      zm = "$cookieless_mode",
      Qm = "$sdk_debug_extensions_init_method",
      Sm = "$sdk_debug_extensions_init_time_ms",
      im = "$sdk_debug_recording_script_not_loaded",
      sm = "$sdk_debug_replay_stale_config",
      Rm = "$sdk_debug_replay_event_trigger_status",
      Bm = "$sdk_debug_replay_linked_flag_trigger_status",
      fm = "$sdk_debug_replay_matched_recording_trigger_groups",
      Km = "$sdk_debug_replay_pending_trigger_conditions",
      gm = "$sdk_debug_replay_remote_trigger_matching_config",
      Wm = "$sdk_debug_replay_trigger_groups_count",
      xm = "$sdk_debug_replay_url_trigger_status",
      Nm = "$session_recording_start_reason",
      Fm = "PostHog loadExternalDependency extension not found.",
      wm = "anonymous",
      Gm = "identified",
      nm = "identified_only",
      Vm = "beforeunload",
      Ym = "$pageview",
      km = "$pageleave",
      rm = "$identify",
      Zm = "$groupidentify",
      dm = "u" > typeof window ? window : void 0,
      am = "u" > typeof globalThis ? globalThis : dm,
      tm = null == am ? void 0 : am.navigator,
      EX = null == am ? void 0 : am.document,
      mX = null == am ? void 0 : am.location,
      XX = null == am ? void 0 : am.fetch,
      uX = (null == am ? void 0 : am.XMLHttpRequest) && "withCredentials" in new am.XMLHttpRequest ? am.XMLHttpRequest : void 0,
      OX = null == am ? void 0 : am.AbortController,
      pX = null == am ? void 0 : am.CompressionStream,
      lX = null == tm ? void 0 : tm.userAgent,
      UX = "undefined" != typeof globalThis ? globalThis : dm;
    UX && "undefined" == typeof self && (UX.self = UX), UX && "undefined" == typeof File && (UX.File = function() {});
    const DX = null != dm ? dm : {};
    var qX = function(EE) {
        return EE.AnonymousId = "anonymous_id", EE.DistinctId = "distinct_id", EE.Props = "props", EE.EnablePersonProcessing = "enable_person_processing", EE.PersonMode = "person_mode", EE.FeatureFlagDetails = "feature_flag_details", EE.FeatureFlags = "feature_flags", EE.FeatureFlagPayloads = "feature_flag_payloads", EE.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", EE.BootstrapFeatureFlags = "bootstrap_feature_flags", EE.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", EE.OverrideFeatureFlags = "override_feature_flags", EE.Queue = "queue", EE.AiQueue = "ai_queue", EE.AiCaptureQueue = "ai_capture_queue", EE.LogsQueue = "logs_queue", EE.OptedOut = "opted_out", EE.SessionId = "session_id", EE.SessionStartTimestamp = "session_start_timestamp", EE.SessionLastTimestamp = "session_timestamp", EE.PersonProperties = "person_properties", EE.GroupProperties = "group_properties", EE.InstalledAppBuild = "installed_app_build", EE.InstalledAppVersion = "installed_app_version", EE.SessionReplay = "session_replay", EE.PushRegistered = "push_registered", EE.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", EE.SurveyLastSeenDate = "survey_last_seen_date", EE.SurveysInProgress = "surveys_in_progress", EE.SurveysSeen = "surveys_seen", EE.Surveys = "surveys", EE.RemoteConfig = "remote_config", EE.FlagsEndpointWasHit = "flags_endpoint_was_hit", EE.DeviceId = "device_id", EE
      }({}),
      CX = function(EE) {
        return EE.GZipJS = "gzip-js", EE.Base64 = "base64", EE
      }({});
    const IX = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      cX = ["token"];

    function LX(EE, mE) {
      return -1 !== EE.indexOf(mE)
    }
    const MX = function(EE) {
        return EE.trim()
      },
      eX = function(EE) {
        return EE.replace(/^\$/, "")
      };

    function AX(EE) {
      var mE;
      const XE = [];
      return null !== (mE = JSON.stringify(EE, (function(EE, mE) {
        if ("bigint" == typeof mE) return mE.toString();
        if ("function" != typeof mE && "symbol" != typeof mE) {
          if (mE instanceof Error) return {
            name: mE.name,
            message: mE.message,
            stack: mE.stack
          };
          if (mE && "object" == typeof mE) {
            for (; XE.length > 0 && XE[XE.length - 1] !== this;) XE.pop();
            if (XE.includes(mE)) return "[Circular]";
            XE.push(mE)
          }
          return mE
        }
      }))) && void 0 !== mE ? mE : "null"
    }
    const PX = Object.prototype,
      oX = PX.hasOwnProperty,
      JX = PX.toString,
      TX = Array.isArray || function(EE) {
        return "[object Array]" === JX.call(EE)
      },
      yX = EE => "function" == typeof EE,
      bX = EE => EE === Object(EE) && !TX(EE),
      HX = EE => {
        if (bX(EE)) {
          for (const mE in EE)
            if (oX.call(EE, mE)) return !1;
          return !0
        }
        return !1
      },
      hX = EE => void 0 === EE,
      jX = EE => "[object String]" == JX.call(EE),
      zX = EE => jX(EE) && 0 === EE.trim().length,
      QX = EE => null === EE,
      SX = EE => hX(EE) || QX(EE),
      iX = EE => "[object Number]" == JX.call(EE) && EE == EE,
      sX = EE => iX(EE) && EE > 0,
      RX = EE => "[object Boolean]" === JX.call(EE),
      BX = EE => LX(IX, EE),
      fX = EE => LX(cX, EE);

    function KX(EE) {
      return null === EE || "object" != typeof EE
    }

    function gX(EE, mE) {
      return {}.toString.call(EE) === `[object ${mE}]`
    }

    function WX(EE) {
      switch ({}.toString.call(EE)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return NX(EE, Error)
      }
    }

    function xX(EE) {
      return "u" > typeof Event && NX(EE, Event)
    }

    function NX(EE, mE) {
      try {
        return EE instanceof mE
      } catch (EE) {
        return !1
      }
    }
    const FX = [!0, "true", 1, "1", "yes"],
      wX = EE => LX(FX, EE),
      GX = [!1, "false", 0, "0", "no"];

    function vX(EE, mE, XE, uE, OE, pE, lE) {
      try {
        var UE = EE[pE](lE),
          DE = UE.value
      } catch (EE) {
        return void XE(EE)
      }
      UE.done ? mE(DE) : Promise.resolve(DE).then(uE, OE)
    }

    function nX(EE) {
      return function() {
        var mE = this,
          XE = arguments;
        return new Promise((function(uE, OE) {
          var pE = EE.apply(mE, XE);

          function lE(EE) {
            vX(pE, uE, OE, lE, UE, "next", EE)
          }

          function UE(EE) {
            vX(pE, uE, OE, lE, UE, "throw", EE)
          }
          lE(void 0)
        }))
      }
    }
    const VX = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      YX = new Map,
      kX = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!EE) return !1;
        const XE = function(EE, mE) {
            let XE = "";
            for (let uE = 0; mE.length > uE; uE++) {
              const EE = mE[uE];
              XE += EE.length + ":" + EE
            }
            return EE.length + ":" + EE + "|" + mE.length + ":" + XE
          }(EE, mE),
          uE = YX.get(XE);
        if (void 0 !== uE) return uE;
        const OE = EE.toLowerCase(),
          pE = VX.concat(mE).some((EE => -1 !== OE.indexOf(EE.toLowerCase())));
        return 256 > YX.size || YX.clear(), YX.set(XE, pE), pE
      };

    function rX(EE, mE, XE, uE, OE) {
      return mE > XE && (uE.warn("min cannot be greater than max."), mE = XE), iX(EE) ? EE > XE ? (uE.warn(" cannot be  greater than max: " + XE + ". Using max value instead."), XE) : mE > EE ? (uE.warn(" cannot be less than min: " + mE + ". Using min value instead."), mE) : EE : (uE.warn(" must be a number. using max or fallback. max: " + XE + ", fallback: " + OE), rX(null != OE ? OE : XE, mE, XE, uE))
    }
    var ZX = class {
      constructor(EE) {
        this._buckets = {}, this._onBucketRateLimited = EE._onBucketRateLimited, this._bucketSize = rX(EE.bucketSize, 0, 100, EE._logger), this._refillRate = rX(EE.refillRate, 0, this._bucketSize, EE._logger), this._refillInterval = rX(EE.refillInterval, 0, 864e5, EE._logger)
      }
      _applyRefill(EE, mE) {
        const XE = Math.floor((mE - EE.lastAccess) / this._refillInterval);
        XE > 0 && (EE.tokens = Math.min(EE.tokens + XE * this._refillRate, this._bucketSize), EE.lastAccess = EE.lastAccess + XE * this._refillInterval)
      }
      consumeRateLimit(EE) {
        var mE;
        const XE = Date.now(),
          uE = String(EE);
        let OE = this._buckets[uE];
        return OE ? this._applyRefill(OE, XE) : (OE = {
          tokens: this._bucketSize,
          lastAccess: XE
        }, this._buckets[uE] = OE), 0 === OE.tokens || (OE.tokens--, 0 === OE.tokens && (null === (mE = this._onBucketRateLimited) || void 0 === mE || mE.call(this, EE)), 0 === OE.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const dX = "Mobile",
      aX = "Android",
      tX = "Tablet",
      Eu = "Android Tablet",
      mu = "iPad",
      Xu = "Apple Watch",
      uu = "Safari",
      Ou = "BlackBerry",
      pu = "Samsung Internet",
      lu = "Chrome",
      Uu = "Chrome iOS",
      Du = "Internet Explorer",
      qu = "Internet Explorer Mobile",
      Cu = "Opera",
      Iu = "Microsoft Edge",
      cu = "Firefox",
      Lu = "Firefox iOS",
      Mu = "Nintendo",
      eu = "PlayStation",
      Au = "Xbox",
      Pu = "Android Mobile",
      ou = "Mobile Safari",
      Ju = "Windows",
      Tu = "Windows Phone",
      yu = "Nokia",
      bu = "Ouya",
      Hu = "Generic " + dX.toLowerCase(),
      hu = "Generic " + tX.toLowerCase(),
      ju = "Konqueror",
      zu = "Oculus Browser",
      Qu = "Vivaldi",
      Su = "Yandex",
      iu = "Whale",
      su = "DuckDuckGo",
      Ru = "Pale Moon",
      Bu = "Waterfox",
      fu = "Brave",
      Ku = "Claude",
      gu = "Codex",
      Wu = "ChatGPT",
      xu = "Google Search App",
      Nu = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Fu = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      wu = new RegExp(Au, "i"),
      Gu = new RegExp("PlayStation \\w+", "i"),
      vu = new RegExp("Nintendo \\w+", "i"),
      nu = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Vu = {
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
      Yu = function(EE, mE, XE, uE) {
        mE = mE || "";
        const OE = function(EE) {
          return (null == EE ? void 0 : EE.brave) ? fu : null
        }(XE);
        return OE || ((null == uE ? void 0 : uE.detectGoogleSearchApp) && LX(EE, "GSA/") ? xu : LX(EE, " OPR/") && LX(EE, "Mini") ? "Opera Mini" : LX(EE, " OPR/") ? Cu : nu.test(EE) ? Ou : LX(EE, "IEMobile") || LX(EE, "WPDesktop") ? qu : LX(EE, "OculusBrowser") ? zu : LX(EE, "SamsungBrowser") ? pu : LX(EE, "Edge") || LX(EE, "Edg/") ? Iu : LX(EE, "Vivaldi/") ? Qu : LX(EE, "YaBrowser/") ? Su : LX(EE, "Whale/") ? iu : LX(EE, "DuckDuckGo/") || LX(EE, "Ddg/") ? su : LX(EE, "Claude/") ? Ku : LX(EE, "Codex/") ? gu : LX(EE, "ChatGPT/") ? Wu : LX(EE, "FBIOS") ? "Facebook Mobile" : LX(EE, "UCWEB") || LX(EE, "UCBrowser") ? "UC Browser" : LX(EE, "CriOS") ? Uu : LX(EE, "CrMo") || LX(EE, lu) ? lu : LX(EE, aX) && LX(EE, uu) ? Pu : LX(EE, "FxiOS") ? Lu : LX(EE.toLowerCase(), ju.toLowerCase()) ? ju : LX(EE, "Brave/") ? fu : ((EE, mE) => mE && LX(mE, "Apple") || function(EE) {
          return LX(EE, uu) && !LX(EE, lu) && !LX(EE, aX)
        }(EE))(EE, mE) ? LX(EE, dX) ? ou : uu : LX(EE, "PaleMoon/") ? Ru : LX(EE, "Waterfox/") ? Bu : LX(EE, cu) ? cu : LX(EE, "MSIE") || LX(EE, "Trident/") ? Du : LX(EE, "Gecko") ? cu : "")
      },
      ku = {
        [qu]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Iu]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [lu]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Uu]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [uu]: [Nu],
        [ou]: [Nu],
        [Cu]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [cu]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Lu]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [ju]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Ou]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Nu],
        [Pu]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [pu]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [zu]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Qu]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Su]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [iu]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [fu]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Ku]: [Fu],
        [gu]: [Fu],
        [Wu]: [Fu],
        [su]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Ru]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Bu]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [xu]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Du]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      ru = function(EE, mE, XE, uE) {
        const OE = Yu(EE, mE, XE, uE),
          pE = ku[OE];
        if (hX(pE)) return null;
        for (let lE = 0; pE.length > lE; lE++) {
          const mE = EE.match(pE[lE]);
          if (mE) return parseFloat(mE[mE.length - 2])
        }
        return null
      },
      Zu = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), EE => [Au, EE && EE[1] || ""]],
        [new RegExp(Mu, "i"), [Mu, ""]],
        [new RegExp(eu, "i"), [eu, ""]],
        [nu, [Ou, ""]],
        [new RegExp(Ju, "i"), (EE, mE) => {
          if (/Phone/.test(mE) || /WPDesktop/.test(mE)) return [Tu, ""];
          if (new RegExp(dX).test(mE) && !/IEMobile\b/.test(mE)) return ["Windows Mobile", ""];
          const XE = /Windows NT ([0-9.]+)/i.exec(mE);
          if (XE && XE[1]) {
            let EE = Vu[XE[1]] || "";
            return /arm/i.test(mE) && (EE = "RT"), [Ju, EE]
          }
          return [Ju, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, EE => EE && EE[3] ? ["iOS", [EE[3], EE[4], EE[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, EE => {
          let mE = "";
          return EE && EE.length >= 3 && (mE = hX(EE[2]) ? EE[3] : EE[2]), ["watchOS", mE]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), EE => EE && EE[2] ? [aX, [EE[2], EE[3], EE[4] || "0"].join(".")] : [aX, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, EE => {
          const mE = ["Mac OS X", ""];
          return EE && EE[1] && (mE[1] = [EE[1], EE[2], EE[3] || "0"].join(".")), mE
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      du = function(EE) {
        for (let mE = 0; Zu.length > mE; mE++) {
          const [XE, uE] = Zu[mE], OE = XE.exec(EE), pE = OE && (yX(uE) ? uE(OE, EE) : uE);
          if (pE) return pE
        }
        return ["", ""]
      },
      au = function(EE) {
        return vu.test(EE) ? Mu : Gu.test(EE) ? eu : wu.test(EE) ? Au : new RegExp(bu, "i").test(EE) ? bu : new RegExp("(Windows Phone|WPDesktop)", "i").test(EE) ? Tu : /iPad/.test(EE) ? mu : /iPod/.test(EE) ? "iPod Touch" : /iPhone/.test(EE) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(EE) ? Xu : nu.test(EE) ? Ou : /(kobo)\s(ereader|touch)/i.test(EE) ? "Kobo" : new RegExp(yu, "i").test(EE) ? yu : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(EE) || /(kf[a-z]+)( bui|\)).+silk\//i.test(EE) ? "Kindle Fire" : /(Android|ZTE)/i.test(EE) ? new RegExp(dX).test(EE) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(EE) || /pixel[\daxl ]{1,6}/i.test(EE) && !/pixel c/i.test(EE) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(EE) || /lmy47v/i.test(EE) && !/QTAQZ3/i.test(EE) ? aX : Eu : new RegExp("(pda|Mobile)", "i").test(EE) ? Hu : new RegExp(tX, "i").test(EE) && !new RegExp("Tablet pc", "i").test(EE) ? hu : ""
      },
      tu = function(EE, mE) {
        var XE;
        const uE = au(EE);
        return uE === mu || uE === Eu || "Kobo" === uE || "Kindle Fire" === uE || uE === hu ? tX : uE === Mu || uE === Au || uE === eu || uE === bu ? "Console" : uE === Xu ? "Wearable" : uE ? dX : "Android" === (null == mE ? void 0 : mE.userAgentDataPlatform) && (null !== (XE = null == mE ? void 0 : mE.maxTouchPoints) && void 0 !== XE ? XE : 0) > 0 ? 600 > Math.min(null !== (OE = null == mE ? void 0 : mE.screenWidth) && void 0 !== OE ? OE : 0, null !== (pE = null == mE ? void 0 : mE.screenHeight) && void 0 !== pE ? pE : 0) / (null !== (lE = null == mE ? void 0 : mE.devicePixelRatio) && void 0 !== lE ? lE : 1) ? dX : tX : "Desktop";
        var OE, pE, lE
      },
      EO = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      mO = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", EO],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", EO],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", EO],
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
      XO = "[Truncated]",
      uO = "[Unserializable]";

    function OO(EE) {
      let mE = "";
      for (let XE = 0; EE.length > XE; XE++) {
        const uE = EE.charCodeAt(XE);
        if (55296 > uE || uE > 56319) mE += 56320 > uE || uE > 57343 ? EE[XE] : "\ufffd";
        else {
          const uE = EE.charCodeAt(XE + 1);
          56320 > uE || uE > 57343 ? mE += "\ufffd" : (mE += EE[XE] + EE[XE + 1], XE++)
        }
      }
      return mE
    }

    function pO(EE, mE) {
      if (!mE) return EE;
      let XE = [];
      try {
        XE = Object.keys(mE)
      } catch (EE) {
        XE = []
      }
      for (const uE of XE) {
        let XE;
        try {
          XE = mE[uE]
        } catch (EE) {
          XE = uO
        }
        Object.defineProperty(EE, uE, {
          value: XE,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return EE
    }
    Date, Date;
    const lO = 3e5;
    var UO = class {
      record(EE) {
        if ("too-large" === EE.kind) return;
        if ("retry-later" !== EE.kind) return void this.reset();
        if (!EE.retryAfterMs) return;
        const mE = this.isOpen(),
          XE = Date.now(),
          uE = Math.min(EE.retryAfterMs, lO);
        if (!mE) return this._installedAt = XE, void(this._until = XE + uE);
        this._until = Math.max(this._until, Math.min(XE + uE, this._installedAt + lO))
      }
      remainingMs() {
        const EE = Date.now();
        if (this._installedAt - 5e3 > EE) return this.reset(), 0;
        const mE = Math.min(lO, Math.max(0, this._until - EE));
        return 0 === mE && this.reset(), mE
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
    const DO = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function qO(EE, mE) {
      return "string" == typeof(XE = EE) && DO.test(XE) ? EE : mE();
      var XE
    }

    function CO(EE, mE) {
      const XE = new Error(mE);
      try {
        Object.defineProperty(XE, "name", {
          value: EE,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (EE) {}
      return XE
    }

    function IO(EE) {
      return EE ? EE.split("#")[0] : EE
    }

    function cO(EE) {
      try {
        return EE()
      } catch (EE) {
        return
      }
    }

    function LO(EE, mE) {
      const XE = setTimeout(EE, mE);
      return null != XE && XE.unref && (null == XE || XE.unref()), XE
    }

    function MO(EE, mE, XE) {
      return eO.apply(this, arguments)
    }

    function eO() {
      return (eO = nX((function*(EE, mE, XE) {
        let uE;
        try {
          return yield Promise.race([EE, new Promise(((EE, OE) => {
            uE = LO((() => {
              try {
                null == XE || XE(), EE()
              } catch (EE) {
                OE(EE)
              }
            }), mE)
          }))])
        } finally {
          clearTimeout(uE)
        }
      }))).apply(this, arguments)
    }

    function AO(EE) {
      return AO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
        return typeof EE
      } : function(EE) {
        return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
      }, AO(EE)
    }

    function PO(EE, mE, XE) {
      return (mE = function(EE) {
        var mE = function(EE) {
          if ("object" != AO(EE) || !EE) return EE;
          var mE = EE[Symbol.toPrimitive];
          if (void 0 !== mE) {
            var XE = mE.call(EE, "string");
            if ("object" != AO(XE)) return XE;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(EE)
        }(EE);
        return "symbol" == AO(mE) ? mE : mE + ""
      }(mE)) in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }

    function oO(EE, mE) {
      var XE = Object.keys(EE);
      if (Object.getOwnPropertySymbols) {
        var uE = Object.getOwnPropertySymbols(EE);
        mE && (uE = uE.filter((function(mE) {
          return Object.getOwnPropertyDescriptor(EE, mE).enumerable
        }))), XE.push.apply(XE, uE)
      }
      return XE
    }

    function JO(EE) {
      for (var mE = 1; arguments.length > mE; mE++) {
        var XE = null != arguments[mE] ? arguments[mE] : {};
        mE % 2 ? oO(Object(XE), !0).forEach((function(mE) {
          PO(EE, mE, XE[mE])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : oO(Object(XE)).forEach((function(mE) {
          Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
        }))
      }
      return EE
    }
    let TO, yO, bO, HO;

    function hO(EE) {
      var mE;
      const XE = globalThis._posthogChunkIds,
        uE = globalThis._debugIds;
      if (!XE && !uE) return;
      const OE = XE ? Object.keys(XE) : [],
        pE = uE ? Object.keys(uE) : [];
      if (HO && jO(XE, OE, yO) && jO(uE, pE, bO)) return HO;
      yO = XE ? JO({}, XE) : void 0, bO = uE ? JO({}, uE) : void 0, HO = {}, null !== (mE = TO) && void 0 !== mE || (TO = {});
      const lE = (mE, XE) => {
        for (const OE of mE) {
          const mE = XE[OE];
          if (!mE) continue;
          const pE = null == TO ? void 0 : TO[OE];
          if (pE) {
            HO[pE] = mE;
            continue
          }
          const lE = EE(OE);
          for (let EE = lE.length - 1; EE >= 0; EE--) {
            var uE;
            const XE = null === (uE = lE[EE]) || void 0 === uE ? void 0 : uE.filename;
            if (XE) {
              HO[XE] = mE, TO[OE] = XE;
              break
            }
          }
        }
      };
      return uE && lE(pE, uE), XE && lE(OE, XE), HO
    }

    function jO(EE, mE, XE) {
      return EE && XE ? mE.length === Object.keys(XE).length && mE.every((mE => EE[mE] === XE[mE])) : EE === XE
    }
    var zO = class {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = EE, this.stackParser = mE, this.modifiers = XE
      }
      buildFromUnknown(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const XE = mE && mE.mechanism || {
            handled: !0,
            type: "generic"
          },
          uE = this.buildCoercingContext(XE, mE, 0).apply(EE),
          OE = this.buildParsingContext(mE),
          pE = this.parseStacktrace(uE, OE);
        return {
          $exception_list: this.convertToExceptionList(pE, XE),
          $exception_level: "error"
        }
      }
      modifyFrames(EE) {
        var mE = this;
        return nX((function*() {
          for (const XE of EE) XE.stacktrace && XE.stacktrace.frames && TX(XE.stacktrace.frames) && (XE.stacktrace.frames = yield mE.applyModifiers(XE.stacktrace.frames));
          return EE
        }))()
      }
      coerceFallback(EE) {
        var mE;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (mE = EE.syntheticException) || void 0 === mE ? void 0 : mE.stack,
          synthetic: !0
        }
      }
      parseStacktrace(EE, mE) {
        var XE;
        let uE, OE;
        if (null != EE.cause && (uE = this.parseStacktrace(EE.cause, mE)), "" != EE.stack && null != EE.stack) try {
          OE = this.applyChunkIds(this.stackParser(EE.stack, EE.synthetic ? mE.skipFirstLines : 0), mE.chunkIdMap)
        } catch (EE) {}
        return JO(JO({}, EE), {}, {
          cause: uE,
          stack: OE,
          errors: null === (XE = EE.errors) || void 0 === XE ? void 0 : XE.map((EE => this.parseStacktrace(EE, mE)))
        })
      }
      applyChunkIds(EE, mE) {
        return EE.map((EE => (EE.filename && mE && (EE.chunk_id = mE[EE.filename]), EE)))
      }
      applyCoercers(EE, mE) {
        for (const XE of this.coercers)
          if (XE.match(EE)) return XE.coerce(EE, mE);
        return this.coerceFallback(mE)
      }
      applyModifiers(EE) {
        var mE = this;
        return nX((function*() {
          let XE = EE;
          for (const EE of mE.modifiers) XE = yield EE(XE);
          return XE
        }))()
      }
      convertToExceptionList(EE, mE) {
        const XE = [],
          uE = (EE, OE, pE) => {
            var lE;
            const UE = XE.length,
              DE = void 0 === OE ? JO(JO({
                type: "string" == typeof mE.type && mE.type.length > 0 ? mE.type : "generic"
              }, "boolean" == typeof mE.handled ? {
                handled: mE.handled
              } : void 0 === mE.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof mE.synthetic ? mE.synthetic : EE.synthetic,
                exception_id: UE
              }) : {
                type: "chained",
                source: pE,
                synthetic: EE.synthetic,
                exception_id: UE,
                parent_id: OE
              },
              qE = {
                type: EE.type,
                value: EE.value,
                mechanism: DE
              };
            EE.stack && (qE.stacktrace = {
              type: "raw",
              frames: EE.stack
            }), XE.push(qE), EE.cause && uE(EE.cause, UE, "cause");
            for (const mE of null !== (lE = EE.errors) && void 0 !== lE ? lE : []) uE(mE, UE, "member")
          };
        return uE(EE), XE
      }
      buildParsingContext(EE) {
        var mE;
        return {
          chunkIdMap: hO(this.stackParser),
          skipFirstLines: null !== (mE = EE.skipFirstLines) && void 0 !== mE ? mE : 1
        }
      }
      getAggregateErrors(EE) {
        try {
          if (WX(EE)) {
            let XE = Object.getPrototypeOf(EE);
            for (let uE = 0; XE && 100 > uE; uE++) {
              var mE;
              const uE = null === (mE = Object.getOwnPropertyDescriptor(XE, "constructor")) || void 0 === mE ? void 0 : mE.value;
              if ("function" == typeof uE && "AggregateError" === uE.name) {
                const mE = EE.errors;
                return TX(mE) ? mE : void 0
              }
              XE = Object.getPrototypeOf(XE)
            }
          }
        } catch (EE) {}
      }
      buildCoercingContext(EE, mE) {
        var XE = this;
        let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          OE = 0,
          pE = 0,
          lE = !1;
        const UE = new Set,
          DE = [],
          qE = {},
          CE = function(EE, mE) {
            let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const CE = IE(mE, uE),
              cE = CE.apply;
            if (CE.apply = mE => {
                DE.push(EE);
                try {
                  return cE(mE)
                } finally {
                  DE.pop()
                }
              }, uE > 4 || uE > 0 && -1 !== DE.indexOf(EE)) return XE.coerceFallback(CE);
            const LE = "object" == typeof EE && null !== EE || "function" == typeof EE;
            if (0 === uE && OE >= 50 || LE && UE.has(EE)) return;
            LE && UE.add(EE), 0 === uE && OE++;
            const ME = XE.getAggregateErrors(EE);
            let eE, AE;
            lE || (lE = !!ME);
            try {
              if (eE = XE.applyCoercers(EE, CE), !eE) throw qE
            } catch (EE) {
              if (EE === qE) return void(0 === uE && OE--);
              if (!lE) throw EE;
              eE = XE.coerceFallback(CE)
            }
            if (!ME || OE >= 50) return eE;
            try {
              AE = ME.length
            } catch (EE) {
              return eE
            }
            if (!Number.isInteger(AE) || 0 > AE || AE > 4294967295) return eE;
            const PE = [];
            for (let lE = 0; 50 > OE && 1e3 > pE && AE > lE; lE++) {
              let uE;
              pE++;
              try {
                uE = CE.next(ME[lE])
              } catch (EE) {
                OE++, uE = XE.coerceFallback(IE(mE + 1))
              }
              uE && PE.push(uE)
            }
            return JO(JO({}, eE), {}, {
              errors: PE
            })
          },
          IE = function(XE) {
            let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return JO(JO({}, mE), {}, {
              syntheticException: 0 == XE ? mE.syntheticException : void 0,
              mechanism: 0 == XE ? EE : {},
              apply(EE) {
                const mE = CE(EE, XE, uE + 1);
                if (!mE) throw qE;
                return mE
              },
              next: EE => CE(EE, XE + 1)
            })
          },
          cE = IE(uE);
        return JO(JO({}, cE), {}, {
          apply: EE => {
            var mE;
            return null !== (mE = CE(EE, uE)) && void 0 !== mE ? mE : this.coerceFallback(cE)
          }
        })
      }
    };
    const QO = /^([a-z][a-z0-9.+-]+):/i,
      SO = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function iO(EE) {
      if (!EE || "<anonymous>" === EE) return !1;
      const mE = QO.exec(EE);
      return !mE || SO.includes(mE[1].toLowerCase())
    }

    function sO(EE, mE, XE, uE, OE) {
      const pE = {
        platform: EE,
        filename: mE,
        function: "<anonymous>" === XE ? "?" : XE,
        in_app: iO(mE)
      };
      return hX(uE) || (pE.lineno = uE), hX(OE) || (pE.colno = OE), pE
    }
    const RO = (EE, mE) => {
        const XE = -1 !== EE.indexOf("safari-extension"),
          uE = -1 !== EE.indexOf("safari-web-extension");
        return XE || uE ? [-1 !== EE.indexOf("@") ? EE.split("@")[0] : "?", XE ? `safari-extension:${mE}` : `safari-web-extension:${mE}`] : [EE, mE]
      },
      BO = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      fO = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      KO = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      gO = (EE, mE) => {
        const XE = BO.exec(EE);
        if (XE) {
          const [, EE, uE, OE] = XE;
          return sO(mE, EE, "?", +uE, +OE)
        }
        const uE = fO.exec(EE);
        if (uE) {
          if (uE[2] && 0 === uE[2].indexOf("eval")) {
            const EE = KO.exec(uE[2]);
            EE && (uE[2] = EE[1], uE[3] = EE[2], uE[4] = EE[3])
          }
          const [EE, XE] = RO(uE[1] || "?", uE[2]);
          return sO(mE, XE, EE, uE[3] ? +uE[3] : void 0, uE[4] ? +uE[4] : void 0)
        }
      },
      WO = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      xO = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      NO = (EE, mE) => {
        const XE = WO.exec(EE);
        if (XE) {
          if (XE[3] && XE[3].indexOf(" > eval") > -1) {
            const EE = xO.exec(XE[3]);
            EE && (XE[1] = XE[1] || "eval", XE[3] = EE[1], XE[4] = EE[2], XE[5] = "")
          }
          let EE = XE[3],
            uE = XE[1] || "?";
          return [uE, EE] = RO(uE, EE), sO(mE, EE, uE, XE[4] ? +XE[4] : void 0, XE[5] ? +XE[5] : void 0)
        }
      },
      FO = /\(error: (.*)\)/;

    function wO(EE, mE) {
      return EE.filename === mE.filename && EE.function === mE.function && EE.module === mE.module && EE.lineno === mE.lineno && EE.colno === mE.colno
    }

    function GO(EE) {
      for (let mE = 1; 10 >= mE; mE++) {
        const XE = EE.length - 2 * mE;
        if (0 > XE) break;
        let uE = !0;
        for (let OE = 0; mE > OE; OE++)
          if (!wO(EE[XE + OE], EE[XE + mE + OE])) {
            uE = !1;
            break
          } if (uE) {
          for (let uE = 0; mE > uE; uE++) EE[XE + uE] = EE[XE + mE + uE];
          return EE.length = XE + mE, {
            start: XE,
            length: mE
          }
        }
      }
    }

    function vO(EE, mE) {
      const XE = mE.start + mE.length,
        uE = VO(EE, mE);
      uE && EE.splice(XE + uE === EE.length ? XE : mE.start, uE)
    }

    function nO(EE, mE) {
      let XE = mE.start;
      for (; XE > 0 && wO(EE[XE - 1], EE[XE - 1 + mE.length]);) XE--;
      return mE.start - XE
    }

    function VO(EE, mE) {
      const XE = mE.start + mE.length;
      let uE = XE;
      for (; EE.length > uE && wO(EE[uE], EE[uE - mE.length]);) uE++;
      return uE - XE
    }

    function YO(EE, mE) {
      const XE = mE[0];
      let uE = EE.length - (XE ? nO(EE, XE) : 0);
      for (const OE of mE) uE -= VO(EE, OE);
      return uE
    }

    function kO(EE, mE, XE) {
      for (let uE = 0; EE.length > uE; uE++) {
        const OE = EE[(mE + uE) % EE.length],
          pE = EE[(XE + uE) % EE.length];
        if (OE !== pE) return pE > OE
      }
      return !1
    }
    var rO = class {
        match(EE) {
          return this.isDOMException(EE) || this.isDOMError(EE)
        }
        coerce(EE, mE) {
          const XE = jX(EE.stack);
          return {
            type: this.getType(EE),
            value: this.getValue(EE),
            stack: XE ? EE.stack : void 0,
            cause: EE.cause ? mE.next(EE.cause) : void 0,
            synthetic: !1
          }
        }
        getType(EE) {
          return this.isDOMError(EE) ? "DOMError" : "DOMException"
        }
        getValue(EE) {
          const mE = EE.name || (this.isDOMError(EE) ? "DOMError" : "DOMException");
          return EE.message ? `${mE}: ${EE.message}` : mE
        }
        isDOMException(EE) {
          return gX(EE, "DOMException")
        }
        isDOMError(EE) {
          return gX(EE, "DOMError")
        }
      },
      ZO = class {
        match(EE) {
          return WX(EE)
        }
        coerce(EE, mE) {
          var XE;
          const uE = this.getStack(EE),
            OE = void 0 === uE ? null === (XE = mE.syntheticException) || void 0 === XE ? void 0 : XE.stack : void 0,
            pE = !!OE;
          return {
            type: this.getType(EE),
            value: this.getMessage(EE, mE),
            stack: null != uE ? uE : OE,
            cause: EE.cause ? mE.next(EE.cause) : void 0,
            synthetic: pE
          }
        }
        getType(EE) {
          return EE.name || EE.constructor.name
        }
        getMessage(EE, mE) {
          const XE = EE.message;
          return String(XE.error && "string" == typeof XE.error.message ? XE.error.message : XE)
        }
        getStack(EE) {
          try {
            const mE = EE.stacktrace;
            if ("string" == typeof mE && mE.length > 0) return mE;
            const XE = EE.stack;
            return "string" == typeof XE && XE.length > 0 ? XE : void 0
          } catch (EE) {
            return
          }
        }
      },
      dO = class {
        match(EE) {
          return !!gX(EE, "ErrorEvent") && (null != EE.error || this._hasUsableMessage(EE))
        }
        coerce(EE, mE) {
          var XE;
          if (null != EE.error) return mE.apply(EE.error);
          const uE = mE.apply(EE.message);
          return JO(JO({}, uE), {}, {
            stack: null !== (XE = this._buildLocationStack(EE)) && void 0 !== XE ? XE : uE.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(EE) {
          return jX(EE.message) && EE.message.length > 0
        }
        _buildLocationStack(EE) {
          var mE, XE;
          const uE = EE,
            OE = null !== (mE = uE.lineno) && void 0 !== mE ? mE : 0,
            pE = null !== (XE = uE.colno) && void 0 !== XE ? XE : 0;
          if (jX(uE.filename) && 0 !== uE.filename.length && 0 !== OE) return `Error\n    at ${uE.filename}:${OE}:${pE}`
        }
      };
    const aO = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var tO = class {
      match(EE) {
        return "string" == typeof EE
      }
      coerce(EE, mE) {
        var XE;
        const [uE, OE] = this.getInfos(EE);
        return {
          type: null != uE ? uE : "Error",
          value: null != OE ? OE : EE,
          stack: null === (XE = mE.syntheticException) || void 0 === XE ? void 0 : XE.stack,
          synthetic: !0
        }
      }
      getInfos(EE) {
        let mE = "Error",
          XE = EE;
        const uE = EE.match(aO);
        return uE && (mE = uE[1], XE = uE[2]), [mE, XE]
      }
    };
    const Ep = ["fatal", "error", "warning", "log", "info", "debug"];

    function mp(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const XE = Object.keys(EE);
      if (XE.sort(), !XE.length) return "[object has no keys]";
      for (let uE = XE.length; uE > 0; uE--) {
        const EE = XE.slice(0, uE).join(", ");
        if (mE >= EE.length) return uE === XE.length ? EE : EE.length > mE ? `${EE.slice(0,mE)}...` : EE
      }
      return ""
    }
    var Xp = class {
        match(EE) {
          return "object" == typeof EE && null !== EE
        }
        coerce(EE, mE) {
          var XE, uE;
          const OE = this.getErrorPropertyFromObject(EE);
          return OE ? mE.apply(OE) : {
            type: this.getType(EE),
            value: this.getValue(EE),
            stack: null !== (XE = this.getStack(EE)) && void 0 !== XE ? XE : null === (uE = mE.syntheticException) || void 0 === uE ? void 0 : uE.stack,
            level: this.isSeverityLevel(EE.level) ? EE.level : "error",
            synthetic: !0
          }
        }
        getType(EE) {
          if (xX(EE)) return EE.constructor.name;
          const mE = "name" in EE ? EE.name : void 0;
          return jX(mE) && !zX(mE) ? mE : "Error"
        }
        getValue(EE) {
          if ("name" in EE && "string" == typeof EE.name) {
            let mE = `'${EE.name}' captured as exception`;
            return "message" in EE && "string" == typeof EE.message && (mE += ` with message: '${EE.message}'`), mE
          }
          if ("message" in EE && "string" == typeof EE.message) return EE.message;
          const mE = this.getObjectClassName(EE);
          return `${mE&&"Object"!==mE?`'${mE}'`:"Object"} captured as exception with keys: ${mp(EE)}`
        }
        isSeverityLevel(EE) {
          return jX(EE) && !zX(EE) && Ep.indexOf(EE) >= 0
        }
        getStack(EE) {
          try {
            return jX(EE.stacktrace) && EE.stacktrace.length > 0 ? EE.stacktrace : jX(EE.stack) && EE.stack.length > 0 ? EE.stack : void 0
          } catch (EE) {
            return
          }
        }
        getErrorPropertyFromObject(EE) {
          for (const mE in EE)
            if ({}.hasOwnProperty.call(EE, mE)) {
              const XE = EE[mE];
              if (WX(XE)) return XE
            }
        }
        getObjectClassName(EE) {
          try {
            const mE = Object.getPrototypeOf(EE);
            return mE ? mE.constructor.name : void 0
          } catch (EE) {
            return
          }
        }
      },
      Op = class {
        match(EE) {
          return xX(EE)
        }
        coerce(EE, mE) {
          var XE;
          const uE = EE.constructor.name;
          return {
            type: uE,
            value: `${uE} captured as exception with keys: ${mp(EE)}`,
            stack: null === (XE = mE.syntheticException) || void 0 === XE ? void 0 : XE.stack,
            synthetic: !0
          }
        }
      },
      pp = class {
        match(EE) {
          return KX(EE)
        }
        coerce(EE, mE) {
          var XE;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(EE)}`,
            stack: null === (XE = mE.syntheticException) || void 0 === XE ? void 0 : XE.stack,
            synthetic: !0
          }
        }
      },
      lp = class {
        match(EE) {
          return gX(EE, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(EE)
        }
        isCustomEventWrappingRejection(EE) {
          if (!xX(EE)) return !1;
          try {
            const mE = EE.detail;
            return null != mE && "object" == typeof mE && "reason" in mE
          } catch (EE) {
            return !1
          }
        }
        coerce(EE, mE) {
          var XE;
          const uE = this.getUnhandledRejectionReason(EE);
          return KX(uE) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(uE)}`,
            stack: null === (XE = mE.syntheticException) || void 0 === XE ? void 0 : XE.stack,
            synthetic: !0
          } : mE.apply(uE)
        }
        getUnhandledRejectionReason(EE) {
          try {
            if ("reason" in EE) return EE.reason;
            if ("detail" in EE && null != EE.detail && "object" == typeof EE.detail && "reason" in EE.detail) return EE.detail.reason
          } catch (EE) {}
          return EE
        }
      };
    const Up = "$message",
      Dp = "$timestamp",
      qp = new Set([Up, Dp]),
      Cp = {
        enabled: !0,
        max_bytes: 32768
      };

    function Ip(EE) {
      var mE;
      return EE ? {
        enabled: null !== (mE = EE.enabled) && void 0 !== mE ? mE : Cp.enabled,
        max_bytes: Lp(EE.max_bytes, Cp.max_bytes)
      } : JO({}, Cp)
    }
    var cp = class {
      constructor(EE) {
        this._entries = [], this._totalBytes = 0, this._config = Ip(EE)
      }
      setConfig(EE) {
        this._config = Ip(EE), this._trimToMaxBytes()
      }
      add(EE) {
        const mE = function(EE) {
          let mE;
          try {
            mE = AX(EE)
          } catch (EE) {
            return
          }
          try {
            const EE = JSON.parse(mE);
            if (!bX(EE)) return;
            const XE = EE,
              uE = XE[Up],
              OE = XE[Dp];
            if (!jX(uE) || 0 === uE.trim().length) return;
            if (!jX(OE) && !iX(OE)) return;
            return {
              step: XE,
              json: mE
            }
          } catch (EE) {
            return
          }
        }(EE);
        if (!mE) return;
        const XE = function(EE) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(EE).length;
          const mE = encodeURIComponent(EE);
          let XE = 0;
          for (let uE = 0; mE.length > uE; uE++) "%" === mE[uE] ? (XE += 1, uE += 2) : XE += 1;
          return XE
        }(mE.json);
        XE > this._config.max_bytes || (this._entries.push({
          step: mE.step,
          bytes: XE
        }), this._totalBytes += XE, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((EE => EE.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const EE = this._entries.shift();
          EE && (this._totalBytes -= EE.bytes)
        }
      }
    };

    function Lp(EE, mE) {
      if (!iX(EE) || 1 / 0 === EE || -1 / 0 === EE) return mE;
      const XE = Math.floor(EE);
      return 0 > XE ? mE : XE
    }
    const Mp = EE => {
      if ("string" != typeof EE) return EE;
      try {
        return JSON.parse(EE)
      } catch (OE) {
        return EE
      }
    };

    function ep(EE) {
      return "string" == typeof EE || EE
    }

    function Ap(EE) {
      return "string" == typeof EE ? EE : void 0
    }
    const Pp = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      op = "NativeGzipValidationError",
      Jp = EE => EE.length >= 2 && 31 === EE[0] && 139 === EE[1],
      Tp = (EE, mE) => EE === CX.GZipJS || mE === CX.GZipJS || "gzip" === mE,
      yp = EE => !(!EE || "object" != typeof EE) && "NotReadableError" === ("name" in EE ? String(EE.name) : "");
    let bp;
    const Hp = EE => {
        throw CO(op, `Native gzip produced invalid output: ${EE}`)
      },
      hp = (jp = nX((function*(EE, mE) {
        18 > EE.size && Hp("too-short");
        const XE = new Uint8Array(yield EE.slice(0, 10).arrayBuffer());
        Jp(XE) && 8 === XE[2] || Hp("invalid-header");
        const uE = new DataView(yield EE.slice(EE.size - 8).arrayBuffer());
        uE.getUint32(0, !0) !== (EE => {
          const mE = (() => {
            if (bp) return bp;
            bp = [];
            for (let EE = 0; 256 > EE; EE++) {
              let mE = EE;
              for (let EE = 0; 8 > EE; EE++) mE = 1 & mE ? 3988292384 ^ mE >>> 1 : mE >>> 1;
              bp[EE] = mE >>> 0
            }
            return bp
          })();
          let XE = 4294967295;
          for (let uE = 0; EE.length > uE; uE++) XE = mE[255 & (XE ^ EE[uE])] ^ XE >>> 8;
          return (4294967295 ^ XE) >>> 0
        })(mE) && Hp("invalid-crc");
        const OE = mE.length >>> 0;
        uE.getUint32(4, !0) !== OE && Hp("invalid-size")
      })), function(EE, mE) {
        return jp.apply(this, arguments)
      });
    var jp;

    function zp() {
      return zp = nX((function*(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          XE = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const mE = (new TextEncoder).encode(EE),
            XE = new globalThis.CompressionStream("gzip"),
            OE = XE.writable.getWriter(),
            pE = OE.write(mE).then((() => OE.close())).catch((uE = nX((function*(EE) {
              try {
                yield OE.abort(EE)
              } catch (EE) {}
              throw EE
            })), function(EE) {
              return uE.apply(this, arguments)
            })),
            lE = new Response(XE.readable).blob(),
            [UE] = yield Promise.all([lE, pE]);
          return yield hp(UE, mE), UE
        } catch (EE) {
          if (null == XE ? void 0 : XE.rethrow) throw EE;
          return mE && console.error("Failed to gzip compress data", EE), null
        }
        var uE
      })), zp.apply(this, arguments)
    }

    function Qp(EE, mE) {
      if (null == EE) return {};
      var XE, uE, OE = function(EE, mE) {
        if (null == EE) return {};
        var XE = {};
        for (var uE in EE)
          if ({}.hasOwnProperty.call(EE, uE)) {
            if (mE.includes(uE)) continue;
            XE[uE] = EE[uE]
          } return XE
      }(EE, mE);
      if (Object.getOwnPropertySymbols) {
        var pE = Object.getOwnPropertySymbols(EE);
        for (uE = 0; pE.length > uE; uE++) mE.includes(XE = pE[uE]) || {}.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
      }
      return OE
    }
    const Sp = "[redacted]",
      ip = /^[A-Za-z0-9+/\n\r]+=*$/,
      sp = /^[A-Za-z0-9_-]+={0,2}$/,
      Rp = /[-_]/,
      Bp = /^data:[^,\s]*;base64,/i,
      fp = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Kp = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      gp = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Wp = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      xp = /[\s<>"]/,
      Np = new RegExp(Wp.source, "i"),
      Fp = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      wp = new RegExp(`^${Fp.source}`, "i"),
      Gp = new RegExp(Fp.source, "gi"),
      vp = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      np = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Vp = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Yp = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      kp = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      rp = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Zp = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      dp = /\b\d(?:[ ./-]?\d){12,}\b/g,
      ap = /\d+/g,
      tp = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      El = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function ml(EE) {
      return function(EE) {
        return gp.test(EE)
      }(EE) || vp.test(EE) || np.test(EE)
    }

    function Xl(EE) {
      return EE.split("&", 129).length > 128
    }

    function ul(EE, mE, XE) {
      return ml(EE) || mE.includes(";") && function(EE) {
        return EE.split(";").some((EE => ml(EE.split("=", 1)[0])))
      }(mE) ? Sp : Np.test(mE) ? XE ? ql(mE, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Sp : mE
    }

    function Ol(EE, mE) {
      const XE = new URLSearchParams;
      let uE = !1,
        OE = !1;
      for (const [pE, lE] of new URLSearchParams(EE)) {
        const EE = Cl(pE),
          UE = Cl(lE);
        uE || (uE = EE !== pE || UE !== lE);
        const DE = ul(EE, UE, mE);
        uE || (uE = DE !== UE), OE = ml(EE) || DE !== UE, XE.append(EE, DE)
      }
      return {
        changed: uE,
        lastFieldSensitive: OE,
        serialized: XE.toString()
      }
    }

    function pl(EE, mE) {
      if (!EE.includes("=")) return {
        value: ll(EE, mE),
        lastFieldSensitive: !1
      };
      const XE = Ol(EE, mE);
      return {
        value: XE.changed ? XE.serialized : EE,
        lastFieldSensitive: XE.lastFieldSensitive
      }
    }

    function ll(EE, mE) {
      return mE ? ql(EE, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Np.test(EE) ? Sp : EE
    }

    function Ul(EE, mE, XE) {
      return "#" === EE ? !mE.fragment && (mE.fragment = !0) : "?" === EE && (mE.fragment ? "=" !== XE && !mE.fragmentQuery && (mE.fragmentQuery = !0) : !mE.query && (mE.query = !0))
    }

    function Dl(EE, mE) {
      var XE;
      if (EE.length > 8192 && wp.test(EE)) return Sp;
      const {
        address: uE,
        suffix: OE
      } = mE.stripPunctuation ? function(EE) {
        let mE = EE.length;
        for (; mE > 0 && ".,;:!?)]}'".includes(EE[mE - 1]);) mE--;
        return {
          address: EE.slice(0, mE),
          suffix: EE.slice(mE)
        }
      }(EE) : {
        address: EE,
        suffix: ""
      };
      let pE;
      try {
        pE = new URL(uE)
      } catch (EE) {
        return Sp + OE
      }
      const lE = pE.search.slice(1),
        UE = "" !== pE.hash,
        DE = function(EE) {
          const mE = EE.slice(1),
            XE = mE.indexOf("?");
          return 0 > XE ? {
            head: mE,
            tail: null
          } : {
            head: mE.slice(0, XE),
            tail: mE.slice(XE + 1)
          }
        }(pE.hash);
      if (Xl(lE) || Xl(DE.head) || Xl(null !== (XE = DE.tail) && void 0 !== XE ? XE : "")) return Sp + OE;
      let qE = !1;
      (pE.username || pE.password) && (pE.username = Sp, pE.password = "", qE = !0);
      const CE = Ol(lE, mE.allowNestedUrls);
      CE.changed && (pE.search = CE.serialized, qE = !0);
      const IE = pl(DE.head, mE.allowNestedUrls),
        cE = null === DE.tail ? null : (LE = DE.tail, IE.lastFieldSensitive ? {
          value: "" === LE ? "" : Sp,
          lastFieldSensitive: !0
        } : pl(LE, mE.allowNestedUrls));
      var LE;
      const ME = null === cE ? IE.value : `${IE.value}?${cE.value}`;
      ME !== pE.hash.slice(1) && (pE.hash = ME, qE = !0);
      const eE = UE ? null != cE ? cE : IE : CE;
      return (qE ? Cl(pE.toString()) : uE) + (eE.lastFieldSensitive ? "" : OE)
    }

    function ql(EE, mE) {
      return EE.replace(Wp, (XE => function(EE, mE) {
        const XE = function(EE) {
          if (!EE.includes("://")) return [];
          const mE = [...EE.matchAll(Gp)].map((EE => EE.index)),
            XE = [],
            uE = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let OE = 0,
            pE = !1,
            lE = "";
          for (let UE = 0; EE.length > UE && mE.length > OE; UE++) {
            mE[OE] === UE && (UE > 0 && "=" !== lE && XE.push(UE), OE++);
            const DE = EE[UE];
            Ul(DE, uE, lE) ? (lE = DE, pE = !0) : pE && "=&".includes(DE) && (lE = DE)
          }
          return XE
        }(EE);
        if (0 === XE.length) return Dl(EE, mE);
        let uE = "",
          OE = 0;
        for (const pE of XE) uE += Dl(EE.slice(OE, pE), JO(JO({}, mE), {}, {
          stripPunctuation: !1
        })), OE = pE;
        return uE + Dl(EE.slice(OE), mE)
      }(XE, JO(JO({}, mE), {}, {
        stripPunctuation: mE.stripPunctuation && XE.length !== EE.length
      }))))
    }

    function Cl(EE) {
      return EE.replace(Kp, Sp)
    }

    function Il(EE) {
      let mE = 0,
        XE = !1;
      for (let uE = EE.length - 1; uE >= 0; uE--) {
        let OE = EE.charCodeAt(uE) - 48;
        if (0 > OE || OE > 9) return !1;
        XE && (OE *= 2, OE > 9 && (OE -= 9)), mE += OE, XE = !XE
      }
      return mE % 10 == 0
    }

    function cl(EE) {
      const mE = [];
      for (let pE = ap.exec(EE); null !== pE; pE = ap.exec(EE)) mE.push({
        digits: pE[0],
        start: pE.index,
        end: pE.index + pE[0].length
      });
      let XE = "",
        uE = 0,
        OE = 0;
      for (; mE.length > OE;) {
        let pE = "",
          lE = -1;
        for (let EE = OE; mE.length > EE && (pE += mE[EE].digits, 19 >= pE.length); EE++) pE.length >= 13 && Il(pE) && (lE = EE);
        0 > lE ? OE++ : (XE += EE.slice(uE, mE[OE].start) + Sp, uE = mE[lE].end, OE = lE + 1)
      }
      return XE + EE.slice(uE)
    }
    const Ll = {}.propertyIsEnumerable;

    function Ml(EE, mE) {
      try {
        return Pl(EE, mE, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (EE) {
        return []
      }
    }

    function el(EE, mE, XE, uE) {
      if (0 >= XE.remainingNodes) return {
        stringValue: XO
      };
      if (XE.remainingNodes--, RX(EE)) return {
        boolValue: EE
      };
      if ("bigint" == typeof EE) return function(EE, mE) {
        const XE = EE.toString(),
          uE = BigInt("9223372036854775808");
        return EE >= uE || -uE > EE ? (null == mE || mE.debug(`Attribute ${XE} is outside the int64 range; encoding it as a string`), {
          stringValue: XE
        }) : {
          intValue: XE
        }
      }(EE, mE);
      if ("number" == typeof EE) {
        if (!Number.isFinite(EE)) return {
          stringValue: String(EE)
        };
        if (Number.isInteger(EE)) {
          if (Number.isSafeInteger(EE)) return {
            intValue: String(EE)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(EE)
          };
          const XE = BigInt(EE).toString();
          return EE >= 0x8000000000000000 || -0x8000000000000000 > EE ? (null == mE || mE.debug(`Attribute ${XE} is outside the int64 range; encoding it as a string`), {
            stringValue: XE
          }) : {
            intValue: XE
          }
        }
        return {
          doubleValue: EE
        }
      }
      if ("string" == typeof EE) return {
        stringValue: OO(EE)
      };
      if ("function" == typeof EE) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof EE) return {
        stringValue: String(EE)
      };
      if ("object" == typeof EE && null !== EE) {
        if (XE.ancestors.has(EE)) return {
          stringValue: "[Circular]"
        };
        if (uE >= 20) return {
          stringValue: XO
        };
        if (EE instanceof Date) {
          const mE = EE.getTime(),
            XE = Number.isFinite(mE) ? EE.toISOString() : String(EE);
          return {
            stringValue: "string" == typeof XE ? OO(XE) : String(XE)
          }
        }
        XE.ancestors.add(EE);
        try {
          try {
            const OE = EE.toJSON;
            if ("function" == typeof OE) return el(OE.call(EE), mE, XE, uE + 1)
          } catch (EE) {}
          return TX(EE) ? {
            arrayValue: {
              values: Al(EE, mE, XE, uE + 1)
            }
          } : {
            kvlistValue: {
              values: Pl(EE, mE, XE, uE + 1)
            }
          }
        } finally {
          XE.ancestors.delete(EE)
        }
      }
      return {
        stringValue: OO(String(EE))
      }
    }

    function Al(EE, mE, XE, uE) {
      const OE = [],
        pE = Math.min(EE.length, 1e3);
      let lE = 0;
      for (; pE > lE && XE.remainingNodes > 0; lE++) try {
        const pE = lE in EE ? EE[lE] : void 0;
        if (SX(pE)) continue;
        OE.push(el(pE, mE, XE, uE))
      } catch (EE) {
        OE.push({
          stringValue: uO
        })
      }
      return EE.length > lE && OE.push({
        stringValue: XO
      }), OE
    }

    function Pl(EE, mE, XE, uE) {
      const OE = [];
      for (const pE in EE)
        if (Ll.call(EE, pE)) {
          if (!pE) {
            null == mE || mE.debug("Dropping an attribute with an empty key");
            continue
          }
          if (OE.length >= 1e3 || 0 >= XE.remainingNodes) {
            null == mE || mE.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const lE = EE[pE];
            if (QX(lE) || hX(lE)) continue;
            OE.push({
              key: OO(pE),
              value: el(lE, mE, XE, uE)
            })
          } catch (EE) {
            OE.push({
              key: OO(pE),
              value: {
                stringValue: uO
              }
            })
          }
        } return OE
    }

    function ol(EE, mE, XE) {
      return JO(JO(JO(JO({}, pO({}, EE.resourceAttributes)), {}, {
        "service.name": EE.serviceName || "unknown_service"
      }, EE.environment && {
        "deployment.environment": EE.environment
      }), EE.serviceVersion && {
        "service.version": EE.serviceVersion
      }), {}, {
        "telemetry.sdk.name": mE,
        "telemetry.sdk.version": XE
      })
    }
    const Jl = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Tl(EE, mE) {
      const XE = pO({}, EE),
        uE = {};
      for (const OE of Jl)({}).hasOwnProperty.call(XE, OE) && (uE[OE] = XE[OE], delete XE[OE]);
      return [...Ml(XE, mE), ...Ml(uE, mE)]
    }
    const yl = {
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
      bl = {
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
      Hl = bl.info;

    function hl(EE) {
      try {
        return OO(String(EE))
      } catch (EE) {
        return uO
      }
    }

    function jl(EE, mE, XE, uE) {
      const OE = EE.level || "info",
        {
          text: pE,
          number: lE
        } = bl[OE] || Hl,
        UE = function() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(EE) + "000000"
        }(iX(uE) ? uE : void 0),
        DE = {};
      mE.distinctId && (DE.posthogDistinctId = mE.distinctId), mE.sessionId && (DE.sessionId = mE.sessionId), mE.windowId && (DE["window.id"] = mE.windowId), SX(mE.sessionStartTimestamp) || (DE.sessionStartTimestamp = String(mE.sessionStartTimestamp)), SX(mE.lastActivityTimestamp) || (DE.lastActivityTimestamp = String(mE.lastActivityTimestamp)), mE.currentUrl && (DE["url.full"] = mE.currentUrl), mE.screenName && (DE["screen.name"] = mE.screenName), mE.appState && (DE["app.state"] = mE.appState), mE.activeFeatureFlags && mE.activeFeatureFlags.length > 0 && (DE.feature_flags = mE.activeFeatureFlags);
      const qE = JO({}, DE),
        CE = EE.attributes;
      if (CE) {
        let EE = [];
        try {
          EE = Object.keys(CE)
        } catch (mE) {
          EE = []
        }
        for (const XE of EE) {
          let EE;
          try {
            EE = CE[XE]
          } catch (mE) {
            EE = uO
          }
          Object.defineProperty(qE, XE, {
            value: EE,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const IE = {
        timeUnixNano: UE,
        observedTimeUnixNano: UE,
        severityNumber: lE,
        severityText: pE,
        body: {
          stringValue: hl(EE.body)
        },
        attributes: Ml(qE, XE)
      };
      return EE.trace_id && (IE.traceId = EE.trace_id), EE.span_id && (IE.spanId = EE.span_id), hX(EE.trace_flags) || (IE.flags = EE.trace_flags), IE
    }

    function zl(EE, mE, XE) {
      return ol(EE, mE, XE)
    }

    function Ql(EE, mE, XE, uE) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Tl(mE)
          },
          scopeLogs: [{
            scope: {
              name: XE,
              version: uE
            },
            logRecords: EE
          }]
        }]
      }
    }
    var Sl = class {
      constructor(EE) {
        this._onFire = EE, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(EE) {
        this.clear(), this._firesAt = Date.now() + EE, this._timer = LO((() => {
          this._timer = void 0, this._onFire()
        }), EE)
      }
      armNoEarlierThan(EE) {
        this._timer && Date.now() + EE <= this._firesAt || this.arm(EE)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function il() {
      return .75 + .5 * Math.random()
    }

    function sl(EE, mE, XE, uE) {
      const OE = Math.min(Math.max(0, mE - 1), 6),
        pE = EE * Math.pow(2, OE);
      return Math.round((void 0 === uE ? pE : Math.min(pE, Math.max(uE, EE))) * XE)
    }
    var Rl = class {
      constructor(EE, mE, XE, uE, OE) {
        let pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          lE = arguments.length > 6 ? arguments[6] : void 0;
        var UE;
        this._instance = EE, this._config = mE, this._logger = XE, this._getContext = uE, this._onReady = OE, this._waitForStoragePersist = pE, this._scopeName = lE, this._flushTimer = new Sl((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new UO, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = mE.maxBufferSize, this._maxQueueSize = Math.max(null !== (UE = mE.maxQueueSize) && void 0 !== UE ? UE : mE.maxBufferSize, mE.maxBufferSize), this._flushIntervalMs = mE.flushIntervalMs, this._maxBatchRecordsPerPost = mE.maxBatchRecordsPerPost, this._rateCapWindowMs = mE.rateCapWindowMs, this._maxLogsPerInterval = mE.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(qX.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(EE, mE) {
        var XE;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == EE ? void 0 : EE.body)) return;
        const uE = this._runBeforeSend(EE);
        if (null === uE) return;
        if (!uE.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const OE = {
          record: jl(uE, null !== (XE = null == mE ? void 0 : mE.context) && void 0 !== XE ? XE : this._getContext(), this._logger, null == mE ? void 0 : mE.occurredAtMs)
        };
        this._onReady((() => this._enqueue(OE)))
      }
      _runBeforeSend(EE) {
        const mE = this._config.beforeSend;
        if (!mE) return EE;
        const XE = TX(mE) ? mE : [mE];
        let uE = EE;
        for (const OE of XE) try {
          const EE = OE(uE);
          if (!EE) return this._logger.info("Log was rejected in beforeSend function"), null;
          uE = EE
        } catch (EE) {
          return this._logger.error("Error in beforeSend function for log:", EE), null
        }
        return uE
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const EE = Date.now(),
          mE = EE - this._intervalWindowStart;
        return this._rateCapWindowMs > mE && mE >= 0 || (this._intervalWindowStart = EE, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var EE = this;
        return nX((function*() {
          if (!EE._instance.isDisabled) return EE._flushPromise || (EE._flushPromise = EE._flushInner().finally((() => {
            EE._flushPromise = null
          }))), EE._flushPromise
        }))()
      }
      _flushInner() {
        var EE = this;
        return nX((function*() {
          var mE;
          EE._flushTimer.clear();
          let XE = null !== (mE = EE._instance.getPersistedProperty(qX.LogsQueue)) && void 0 !== mE ? mE : [];
          if (0 === XE.length) return;
          const uE = XE.length;
          let OE = 0;
          for (; XE.length > 0 && uE > OE;) {
            var pE, lE;
            const mE = EE._queueGeneration;
            EE._evictedSinceAdvance = 0;
            const uE = Math.min(XE.length, EE._maxBatchRecordsPerPost),
              UE = XE.slice(0, uE),
              DE = Ql(UE.map((EE => EE.record)), EE._buildResourceAttributes(), null !== (pE = EE._scopeName) && void 0 !== pE ? pE : EE._instance.getLibraryId(), EE._instance.getLibraryVersion()),
              qE = yield EE._instance._sendLogsBatch(DE);
            if (EE._queueGeneration !== mE) return;
            if ("too-large" === qE.kind && UE.length > 1) EE._maxBatchRecordsPerPost = Math.max(1, Math.floor(UE.length / 2)), EE._logger.warn(`Logs batch of size ${UE.length} was too large for the ingestion endpoint, reducing batch size to ${EE._maxBatchRecordsPerPost}`);
            else {
              if (EE._retryAfter.record(qE), EE._flushTimer.pending && EE._flushTimer.arm(Math.max(EE._flushIntervalMs, EE._retryAfter.remainingMs())), "retry-later" === qE.kind) throw qE.error;
              if ("too-large" === qE.kind ? EE._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === qE.kind && EE._config.maxBatchRecordsPerPost > EE._maxBatchRecordsPerPost && (EE._maxBatchRecordsPerPost = Math.min(EE._config.maxBatchRecordsPerPost, EE._maxBatchRecordsPerPost + 1)), yield EE._persistQueueAdvance(UE.length), XE = null !== (lE = EE._instance.getPersistedProperty(qX.LogsQueue)) && void 0 !== lE ? lE : [], OE += UE.length, "fatal" === qE.kind) throw qE.error
            }
          }
        }))()
      }
      _persistQueueAdvance(EE) {
        var mE = this;
        return nX((function*() {
          var XE;
          const uE = Math.max(0, EE - mE._evictedSinceAdvance),
            OE = null !== (XE = mE._instance.getPersistedProperty(qX.LogsQueue)) && void 0 !== XE ? XE : [];
          mE._instance.setPersistedProperty(qX.LogsQueue, OE.slice(uE)), yield mE._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return zl(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(EE) {
        var mE;
        if (this._instance.optedOut) return;
        const XE = null !== (mE = this._instance.getPersistedProperty(qX.LogsQueue)) && void 0 !== mE ? mE : [];
        this._maxQueueSize > XE.length || (XE.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), XE.push(EE), this._instance.setPersistedProperty(qX.LogsQueue, XE), this._maxBufferSize > XE.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(sl(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const EE = this._instance.getPersistedProperty(qX.LogsQueue);
        return !!EE && EE.length > 0
      }
      shutdown(EE) {
        var mE = this;
        return nX((function*() {
          mE._flushTimer.clear();
          const XE = mE.flush().catch((() => {}));
          void 0 !== EE ? yield MO(XE, EE): yield XE
        }))()
      }
      flushWithTimeout(EE) {
        var mE = this;
        return nX((function*() {
          const XE = mE.flush();
          yield MO(XE, EE, (() => {
            XE.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (EE => {
          this._consecutiveFlushFailures++, this._flushJitter = il(), this._logger.error("PostHog logs flush failed:", EE)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Bl = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function fl(EE) {
      return String(EE) + "000000"
    }

    function Kl(EE, mE, XE, uE) {
      let OE = "";
      return uE && (OE = Object.keys(uE).sort().map((EE => `${JSON.stringify(EE)}:${JSON.stringify(uE[EE])}`)).join(",")), `${EE}\0${mE}\0${null!=XE?XE:""}\0${OE}`
    }
    var gl = class {
      constructor(EE, mE, XE) {
        this._instance = EE, this._config = mE, this._logger = XE, this._series = new Map, this._flushTimer = new Sl((() => this.flush().catch((EE => {
          this._logger.error("Metrics flush failed:", EE)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new UO, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          XE = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: EE,
          type: "count",
          value: mE,
          unit: null == XE ? void 0 : XE.unit,
          attributes: null == XE ? void 0 : XE.attributes
        })
      }
      gauge(EE, mE, XE) {
        this._capture({
          name: EE,
          type: "gauge",
          value: mE,
          unit: null == XE ? void 0 : XE.unit,
          attributes: null == XE ? void 0 : XE.attributes
        })
      }
      histogram(EE, mE, XE) {
        this._capture({
          name: EE,
          type: "histogram",
          value: mE,
          unit: null == XE ? void 0 : XE.unit,
          attributes: null == XE ? void 0 : XE.attributes
        })
      }
      flush() {
        var EE = this;
        const mE = this._flushPromise,
          XE = function() {
            var XE = nX((function*() {
              mE && (yield mE.catch((() => {}))), yield EE._doFlush()
            }));
            return function() {
              return XE.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === XE && (this._flushPromise = null)
          }));
        return this._flushPromise = XE, XE
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const EE = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(EE)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(EE) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const mE = this._runBeforeSend(EE);
        if (null === mE) return;
        if (!mE.name || "string" != typeof mE.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof mE.value || !Number.isFinite(mE.value)) return void this._logger.warn(`Dropping metric '${mE.name}': value must be a finite number`);
        if ("count" === mE.type && 0 > mE.value) return void this._logger.warn(`Dropping count '${mE.name}': counters are monotonic, value must be >= 0`);
        let XE, uE;
        try {
          XE = mE.attributes ? JO({}, mE.attributes) : void 0, uE = Kl(mE.type, mE.name, mE.unit, XE)
        } catch (EE) {
          return void this._logger.warn(`Dropping metric '${mE.name}': attributes could not be serialized`, EE)
        }
        let OE = this._series.get(uE);
        if (!OE) {
          if (!this._admitNewSeries()) return;
          OE = {
            name: mE.name,
            type: mE.type,
            unit: mE.unit,
            attributes: XE,
            windowStartMs: Date.now()
          }, this._series.set(uE, OE)
        }
        const pE = this._typeByName.get(mE.name);
        void 0 === pE ? this._typeByName.set(mE.name, mE.type) : pE === mE.type || this._typeCollisionWarned.has(mE.name) || (this._typeCollisionWarned.add(mE.name), this._logger.warn(`Metric name '${mE.name}' is already used as a ${pE}; recording it as a ${mE.type} too will blend both series in charts. Use a distinct name.`)), this._fold(OE, mE.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(EE, mE) {
        switch (EE.type) {
          case "count":
            var XE;
            EE.total = (null !== (XE = EE.total) && void 0 !== XE ? XE : 0) + mE;
            break;
          case "gauge":
            EE.last = mE;
            break;
          case "histogram": {
            EE.hist || (EE.hist = {
              count: 0,
              sum: 0,
              min: mE,
              max: mE,
              bucketCounts: new Array(Bl.length + 1).fill(0)
            });
            const XE = EE.hist;
            XE.count += 1, XE.sum += mE, XE.min = Math.min(XE.min, mE), XE.max = Math.max(XE.max, mE), XE.bucketCounts[function(EE, mE) {
              for (let XE = 0; mE.length > XE; XE++)
                if (mE[XE] >= EE) return XE;
              return mE.length
            }(mE, Bl)] += 1;
            break
          }
        }
      }
      _runBeforeSend(EE) {
        const mE = this._config.beforeSend;
        if (!mE) return EE;
        const XE = TX(mE) ? mE : [mE];
        let uE = EE;
        for (const OE of XE) try {
          const EE = OE(uE);
          if (!EE) return this._logger.info("Metric was rejected in beforeSend function"), null;
          uE = EE
        } catch (EE) {
          return this._logger.error("Error in beforeSend function for metric:", EE), null
        }
        return uE
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(sl(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var EE = this;
        return nX((function*() {
          if (EE._flushTimer.clear(), 0 === EE._series.size) return;
          const mE = EE._series;
          EE._series = new Map, EE._seriesCapWarned = !1, EE._typeByName = new Map, EE._typeCollisionWarned = new Set;
          const XE = EE._generation,
            uE = yield EE._instance._sendMetricsBatch(EE._buildPayload(mE));
          if (XE === EE._generation) switch (EE._retryAfter.record(uE), "retry-later" === uE.kind ? (EE._consecutiveFlushFailures++, EE._flushJitter = il()) : (EE._consecutiveFlushFailures = 0, EE._flushJitter = 1), EE._flushTimer.pending && EE._flushTimer.arm(EE._nextFlushDelay()), uE.kind) {
            case "ok":
              return;
            case "retry-later":
              return EE._mergeWindowBack(mE), void EE._flushTimer.armNoEarlierThan(EE._nextFlushDelay());
            case "too-large":
              return void EE._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void EE._logger.error("Failed to send metrics batch:", uE.error)
          }
        }))()
      }
      _buildPayload(EE) {
        return mE = this._buildMetrics(EE), XE = function(EE, mE, XE) {
          return ol(EE, mE, XE)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), uE = this._instance.getLibraryId(), OE = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Tl(XE)
            },
            scopeMetrics: [{
              scope: {
                name: uE,
                version: OE
              },
              metrics: mE
            }]
          }]
        };
        var mE, XE, uE, OE
      }
      _buildMetrics(EE) {
        const mE = fl(Date.now()),
          XE = new Map;
        for (const lE of EE.values()) {
          var uE;
          const EE = Kl(lE.type, lE.name, lE.unit, void 0);
          let UE = XE.get(EE);
          UE || (UE = JO({
            name: lE.name
          }, lE.unit && {
            unit: lE.unit
          }), "count" === lE.type ? UE.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === lE.type ? UE.gauge = {
            dataPoints: []
          } : UE.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, XE.set(EE, UE));
          const DE = Ml(null !== (uE = lE.attributes) && void 0 !== uE ? uE : {}, this._logger),
            qE = fl(lE.windowStartMs);
          if ("count" === lE.type) {
            var OE;
            const EE = {
              attributes: DE,
              startTimeUnixNano: qE,
              timeUnixNano: mE,
              asDouble: null !== (OE = lE.total) && void 0 !== OE ? OE : 0
            };
            UE.sum.dataPoints.push(EE)
          } else if ("gauge" === lE.type) {
            var pE;
            const EE = {
              attributes: DE,
              timeUnixNano: mE,
              asDouble: null !== (pE = lE.last) && void 0 !== pE ? pE : 0
            };
            UE.gauge.dataPoints.push(EE)
          } else lE.hist && UE.histogram.dataPoints.push({
            attributes: DE,
            startTimeUnixNano: qE,
            timeUnixNano: mE,
            count: lE.hist.count,
            sum: lE.hist.sum,
            min: lE.hist.min,
            max: lE.hist.max,
            bucketCounts: lE.hist.bucketCounts,
            explicitBounds: Bl
          })
        }
        return Array.from(XE.values())
      }
      _mergeWindowBack(EE) {
        for (const [uE, OE] of EE) {
          const EE = this._series.get(uE);
          if (EE) switch (EE.windowStartMs = Math.min(EE.windowStartMs, OE.windowStartMs), EE.type) {
            case "count":
              var mE, XE;
              EE.total = (null !== (mE = EE.total) && void 0 !== mE ? mE : 0) + (null !== (XE = OE.total) && void 0 !== XE ? XE : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (OE.hist)
                if (EE.hist) {
                  EE.hist.count += OE.hist.count, EE.hist.sum += OE.hist.sum, EE.hist.min = Math.min(EE.hist.min, OE.hist.min), EE.hist.max = Math.max(EE.hist.max, OE.hist.max);
                  for (let mE = 0; EE.hist.bucketCounts.length > mE; mE++) EE.hist.bucketCounts[mE] += OE.hist.bucketCounts[mE]
                } else EE.hist = OE.hist
          } else this._admitNewSeries() && this._series.set(uE, OE)
        }
      }
    };
    const Wl = function(EE) {
        let {
          debugEnabled: mE
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const XE = {
          _log(XE) {
            let uE;
            try {
              uE = typeof window > "u" ? void 0 : window
            } catch (EE) {
              return
            }
            for (var pE = arguments.length, lE = new Array(pE > 1 ? pE - 1 : 0), UE = 1; UE < pE; UE++) lE[UE - 1] = arguments[UE];
            uE && (OE.DEBUG || uE.POSTHOG_DEBUG || mE) && !hX(uE.console) && uE.console && ("__rrweb_original__" in uE.console[XE] ? uE.console[XE].__rrweb_original__ : uE.console[XE])(EE, ...lE)
          },
          debug() {
            for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
            XE._log("debug", ...mE)
          },
          info() {
            for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
            XE._log("log", ...mE)
          },
          warn() {
            for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
            XE._log("warn", ...mE)
          },
          error() {
            for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
            XE._log("error", ...mE)
          },
          critical() {
            for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
            console.error(EE, ...XE)
          },
          uninitializedWarning(EE) {
            XE.error(`You must initialize PostHog before calling ${EE}`)
          },
          createLogger: (mE, XE) => Wl(`${EE} ${mE}`, XE)
        };
        return XE
      },
      xl = Wl("[PostHog.js]"),
      Nl = xl.createLogger;

    function Fl(EE, mE) {
      TX(EE) && EE.forEach(mE)
    }

    function wl(EE, mE) {
      if (!SX(EE))
        if (TX(EE)) EE.forEach(mE);
        else if ((EE => EE instanceof FormData)(EE)) EE.forEach(((EE, XE) => mE(EE, XE)));
      else
        for (const XE in EE) oX.call(EE, XE) && mE(EE[XE], XE)
    }
    const Gl = function(EE) {
      for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
      for (const OE of XE)
        for (const mE in OE) void 0 !== OE[mE] && (EE[mE] = OE[mE]);
      return EE
    };

    function vl(EE) {
      const mE = Object.keys(EE);
      let XE = mE.length;
      const uE = new Array(XE);
      for (; XE--;) uE[XE] = [mE[XE], EE[mE[XE]]];
      return uE
    }
    const nl = function(EE) {
        return function() {
          try {
            for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
            return EE.apply(this, XE)
          } catch (EE) {
            xl.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), xl.critical(EE)
          }
        }
      },
      Vl = function(EE) {
        const mE = {};
        return wl(EE, (function(EE, XE) {
          (jX(EE) && EE.length > 0 || iX(EE)) && (mE[XE] = EE)
        })), mE
      };

    function Yl(EE) {
      const mE = JO({}, EE);
      for (const XE of ["name", "message", "stack", "cause", "errors"]) try {
        XE in EE && (mE[XE] = EE[XE])
      } catch (EE) {}
      return mE
    }
    const kl = ["herokuapp.com", "vercel.app", "netlify.app"];

    function rl(EE) {
      const mE = null == EE ? void 0 : EE.hostname;
      if (!jX(mE)) return !1;
      const XE = mE.split(".").slice(-2).join(".");
      for (const uE of kl)
        if (XE === uE) return !1;
      return !0
    }

    function Zl(EE, mE, XE, uE) {
      const {
        capture: OE = !1,
        passive: pE = !0
      } = null != uE ? uE : {};
      null == EE || EE.addEventListener(mE, XE, {
        capture: OE,
        passive: pE
      })
    }

    function dl(EE) {
      return "ph_toolbar_internal" === EE.name
    }
    const al = EE => {
      if (EX) {
        try {
          const mE = EE + "=",
            XE = EX.cookie.split(";").filter((EE => EE.length));
          for (let EE = 0; XE.length > EE; EE++) {
            let uE = XE[EE];
            for (;
              " " == uE.charAt(0);) uE = uE.substring(1, uE.length);
            if (0 === uE.indexOf(mE)) return decodeURIComponent(uE.substring(mE.length, uE.length))
          }
        } catch (EE) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(EE) {
      return 0 > EE ? Math.ceil(EE) : Math.floor(EE)
    }), Number.isInteger || (Number.isInteger = function(EE) {
      return iX(EE) && isFinite(EE) && Math.floor(EE) === EE
    });
    var tl = class EE {
        constructor(EE) {
          if (this.bytes = EE, 16 !== EE.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(mE, XE, uE, OE) {
          if (!Number.isInteger(mE) || !Number.isInteger(XE) || !Number.isInteger(uE) || !Number.isInteger(OE) || 0 > mE || 0 > XE || 0 > uE || 0 > OE || mE > 0xffffffffffff || XE > 4095 || uE > 1073741823 || OE > 4294967295) throw new RangeError("invalid field value");
          const pE = new Uint8Array(16);
          return pE[0] = mE / Math.pow(2, 40), pE[1] = mE / Math.pow(2, 32), pE[2] = mE / Math.pow(2, 24), pE[3] = mE / Math.pow(2, 16), pE[4] = mE / 256, pE[5] = mE, pE[6] = 112 | XE >>> 8, pE[7] = XE, pE[8] = 128 | uE >>> 24, pE[9] = uE >>> 16, pE[10] = uE >>> 8, pE[11] = uE, pE[12] = OE >>> 24, pE[13] = OE >>> 16, pE[14] = OE >>> 8, pE[15] = OE, new EE(pE)
        }
        toString() {
          let EE = "";
          for (let mE = 0; this.bytes.length > mE; mE++) EE = EE + (this.bytes[mE] >>> 4).toString(16) + (15 & this.bytes[mE]).toString(16), 3 !== mE && 5 !== mE && 7 !== mE && 9 !== mE || (EE += "-");
          if (36 !== EE.length) throw new Error("Invalid UUIDv7 was generated");
          return EE
        }
        clone() {
          return new EE(this.bytes.slice(0))
        }
        equals(EE) {
          return 0 === this.compareTo(EE)
        }
        compareTo(EE) {
          for (let mE = 0; 16 > mE; mE++) {
            const XE = this.bytes[mE] - EE.bytes[mE];
            if (0 !== XE) return Math.sign(XE)
          }
          return 0
        }
      },
      EU = class {
        generate() {
          const EE = this.generateOrAbort();
          if (!hX(EE)) return EE;
          {
            this._timestamp = 0;
            const EE = this.generateOrAbort();
            if (hX(EE)) throw new Error("Could not generate UUID after timestamp reset");
            return EE
          }
        }
        generateOrAbort() {
          const EE = (() => {
            const EE = Date.now();
            return iX(EE) && isFinite(EE) ? Math.min(Math.max(Math.floor(EE), 0), 0xffffffffffff) : 0
          })();
          if (EE > this._timestamp) this._timestamp = EE, this._resetCounter();
          else {
            if (this._timestamp >= EE + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return tl.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new XU
        }
      };
    let mU = EE => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let mE = 0; EE.length > mE; mE++) EE[mE] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return EE
    };
    dm && !hX(dm.crypto) && crypto.getRandomValues && (mU = EE => crypto.getRandomValues(EE));
    var XU = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (mU(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let uU;
    const OU = () => pU().toString(),
      pU = () => (uU || (uU = new EU)).generate();
    let lU = "";
    const UU = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let DU = null;
    const qU = {
      _is_supported() {
        if (!QX(DU)) return DU;
        if (DU = !1, EX) try {
          const EE = `__ph_cookie_support_${OU()}`;
          qU._set(EE, "xyz"), DU = '"xyz"' === al(EE), qU._remove(EE)
        } catch (uE) {
          DU = !1
        }
        return DU
      },
      _error(EE) {
        xl.error("cookieStore error: " + EE)
      },
      _get: al,
      _parse(EE) {
        let mE;
        try {
          mE = JSON.parse(qU._get(EE)) || {}
        } catch (EE) {}
        return mE
      },
      _set(EE, mE, XE, uE, OE) {
        if (!EX) return !1;
        try {
          let pE = "",
            lE = "";
          const UE = function(EE, mE) {
            if (mE) {
              let mE = function(EE) {
                let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EX;
                if (lU) return lU;
                if (!mE) return "";
                if (["localhost", "127.0.0.1"].includes(EE)) return "";
                const XE = EE.split(".");
                let uE = Math.min(XE.length, 8);
                const OE = "dmn_chk_" + OU();
                for (; !lU && uE--;) {
                  const EE = XE.slice(uE).join("."),
                    pE = OE + "=1;domain=." + EE + ";path=/";
                  mE.cookie = pE + ";max-age=3", mE.cookie.includes(OE) && (mE.cookie = pE + ";max-age=0", lU = EE)
                }
                return lU
              }(EE);
              if (!mE) {
                const XE = (EE => {
                  const mE = EE.match(UU);
                  return mE ? mE[0] : ""
                })(EE);
                XE !== mE && xl.info("Warning: cookie subdomain discovery mismatch", XE, mE), mE = XE
              }
              return mE ? "; domain=." + mE : ""
            }
            return ""
          }(EX.location.hostname, uE);
          if (XE) {
            const EE = new Date;
            EE.setTime(EE.getTime() + 864e5 * XE), pE = "; expires=" + EE.toUTCString()
          }
          OE && (lE = "; secure");
          const DE = EE + "=" + encodeURIComponent(JSON.stringify(mE)) + pE + "; SameSite=Lax; path=/" + UE + lE;
          return DE.length > 3686.4 && xl.warn("cookieStore warning: large cookie, len=" + DE.length), EX.cookie = DE, !0
        } catch (EE) {
          return !1
        }
      },
      _remove(EE, mE) {
        if ((null == EX ? void 0 : EX.cookie) && (!mE || !QX(al(EE)))) try {
          qU._set(EE, "", -1, mE)
        } catch (EE) {
          return
        }
      }
    };
    let CU = null;
    const IU = {
        _is_supported() {
          if (!QX(CU)) return CU;
          let EE = !0;
          if (hX(dm)) EE = !1;
          else try {
            const mE = "__mplssupport__";
            IU._set(mE, "xyz"), '"xyz"' !== IU._get(mE) && (EE = !1), IU._remove(mE)
          } catch (OE) {
            EE = !1
          }
          return EE || xl.error("localStorage unsupported; falling back to cookie store"), CU = EE, EE
        },
        _error(EE) {
          xl.error("localStorage error: " + EE)
        },
        _get(EE) {
          try {
            return null == dm ? void 0 : dm.localStorage.getItem(EE)
          } catch (EE) {
            IU._error(EE)
          }
          return null
        },
        _parse(EE) {
          try {
            return JSON.parse(IU._get(EE)) || {}
          } catch (EE) {}
          return null
        },
        _set(EE, mE) {
          try {
            return null == dm || dm.localStorage.setItem(EE, JSON.stringify(mE)), !0
          } catch (EE) {
            IU._error(EE)
          }
          return !1
        },
        _remove(EE) {
          try {
            null == dm || dm.localStorage.removeItem(EE)
          } catch (EE) {
            IU._error(EE)
          }
        }
      },
      cU = [eE, UE, LE, DE, oE, IE, CE, qE, AE],
      LU = [hE, HE, aE, tE, hm, Hm, iE, om],
      MU = EE => EE + "_cpm",
      eU = ["__proto__", "constructor", "prototype"],
      AU = EE => {
        if (!bX(EE)) return {};
        const mE = {};
        return Object.keys(EE).forEach((XE => {
          -1 === eU.indexOf(XE) && (mE[XE] = EE[XE])
        })), mE
      },
      PU = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const XE = {};
        return [...LU, ...mE].forEach((mE => {
          const uE = EE[mE];
          hX(uE) || QX(uE) || "" === uE || (XE[mE] = uE)
        })), XE
      },
      oU = EE => {
        let mE = 5381,
          XE = 2166136261;
        for (let uE = 0; EE.length > uE; uE++) {
          const OE = EE.charCodeAt(uE);
          mE = 33 * mE ^ OE, XE = Math.imul(XE ^ OE, 16777619)
        }
        return EE.length.toString(36) + "." + (mE >>> 0).toString(36) + "." + (XE >>> 0).toString(36)
      },
      JU = (EE, mE) => ({
        p: mE,
        f: oU(JSON.stringify(EE))
      }),
      TU = (EE, mE) => {
        if (!mE) return {
          properties: [],
          isValid: !1
        };
        try {
          const XE = qU._parse(MU(EE)),
            uE = (null == XE ? void 0 : XE.f) === oU(mE) && TX(XE.p);
          return {
            properties: uE ? XE.p : [],
            isValid: uE
          }
        } catch (EE) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      yU = (EE, mE) => mE + "|" + (qU._get(MU(EE)) || ""),
      bU = {},
      HU = {
        _is_supported: () => !0,
        _error(EE) {
          xl.error("memoryStorage error: " + EE)
        },
        _get: EE => EE in bU ? bU[EE] : null,
        _parse: EE => EE in bU ? bU[EE] : null,
        _set: (EE, mE) => (bU[EE] = mE, !0),
        _remove(EE) {
          delete bU[EE]
        }
      };
    let hU = null;
    const jU = {
      _is_supported() {
        if (!QX(hU)) return hU;
        if (hU = !0, hX(dm)) hU = !1;
        else try {
          const EE = "__support__";
          jU._set(EE, "xyz"), '"xyz"' !== jU._get(EE) && (hU = !1), jU._remove(EE)
        } catch (uE) {
          hU = !1
        }
        return hU
      },
      _error(EE) {
        xl.error("sessionStorage error: ", EE)
      },
      _get(EE) {
        try {
          return null == dm ? void 0 : dm.sessionStorage.getItem(EE)
        } catch (EE) {
          jU._error(EE)
        }
        return null
      },
      _parse(EE) {
        try {
          return JSON.parse(jU._get(EE)) || null
        } catch (EE) {}
        return null
      },
      _set(EE, mE) {
        try {
          return null == dm || dm.sessionStorage.setItem(EE, JSON.stringify(mE)), !0
        } catch (EE) {
          jU._error(EE)
        }
        return !1
      },
      _remove(EE) {
        try {
          null == dm || dm.sessionStorage.removeItem(EE)
        } catch (EE) {
          jU._error(EE)
        }
      }
    };
    var zU = class {
      constructor(EE) {
        this._instance = EE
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
      optInOut(EE) {
        this.Nk._set(this._storageKey, EE ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Nk._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: EE,
          opt_out_capturing_cookie_prefix: mE,
          consent_persistence_name: XE
        } = this._instance.config;
        return XE || (mE ? mE + EE : "__ph_opt_in_out_" + EE)
      }
      get _storedConsent() {
        const EE = this.Nk._get(this._storageKey);
        return wX(EE) ? 1 : LX(GX, EE) ? 0 : -1
      }
      get Nk() {
        const EE = this._config.opt_out_capturing_persistence_type,
          mE = "localStorage" === EE ? IU : qU,
          XE = mE._is_supported() ? mE : HU;
        if (!this._persistentStore || this._persistentStore !== XE) {
          this._persistentStore = XE;
          const mE = "localStorage" === EE ? qU : IU;
          mE._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(wX(mE._get(this._storageKey))), mE._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == tm ? void 0 : tm.doNotTrack, null == tm ? void 0 : tm.msDoNotTrack, DX.doNotTrack, null == tm ? void 0 : tm.globalPrivacyControl].some((EE => wX(EE)))
      }
    };

    function QU(EE, mE) {
      var XE;
      const uE = null == EE || null === (XE = EE.config) || void 0 === XE ? void 0 : XE.get_current_url;
      if (!yX(uE)) return mE;
      try {
        const EE = uE(mE);
        return jX(EE) && EE ? EE : mE
      } catch (EE) {
        return xl.error("Error in get_current_url, falling back to window.location.href", EE), mE
      }
    }

    function SU(EE) {
      var mE;
      return EE instanceof Element && ("__POSTHOG_TOOLBAR__" === EE.id || !!(null === (mE = EE.closest) || void 0 === mE ? void 0 : mE.call(EE, ".toolbar-global-fade-container")))
    }

    function iU(EE) {
      return !!EE && 1 === EE.nodeType
    }

    function sU(EE, mE) {
      return !!EE && !!EE.tagName && EE.tagName.toLowerCase() === mE.toLowerCase()
    }

    function RU(EE) {
      return !!EE && 3 === EE.nodeType
    }

    function BU(EE) {
      return !!EE && 11 === EE.nodeType && iU(EE.host)
    }

    function fU(EE) {
      return EE ? MX(EE).split(/\s+/) : []
    }

    function KU(EE, mE) {
      const XE = function(EE) {
        var mE;
        const XE = null == dm || null === (mE = dm.location) || void 0 === mE ? void 0 : mE.href;
        return hX(XE) ? void 0 : QU(EE, XE)
      }(mE);
      return !!(XE && EE && EE.some((EE => XE.match(EE))))
    }

    function gU(EE) {
      let mE = "";
      switch (typeof EE.className) {
        case "string":
          mE = EE.className;
          break;
        case "object":
          mE = (EE.className && "baseVal" in EE.className ? EE.className.baseVal : null) || EE.getAttribute("class") || "";
          break;
        default:
          mE = ""
      }
      return fU(mE)
    }

    function WU(EE) {
      return SX(EE) ? null : MX(EE).split(/(\s+)/).filter((EE => MD(EE))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function xU(EE) {
      let mE = "";
      return pD(EE) && !lD(EE) && EE.childNodes && EE.childNodes.length && wl(EE.childNodes, (function(EE) {
        var XE;
        RU(EE) && EE.textContent && (mE += null !== (XE = WU(EE.textContent)) && void 0 !== XE ? XE : "")
      })), MX(mE)
    }

    function NU(EE) {
      var mE;
      return hX(EE.target) ? EE.srcElement || null : (null === (mE = EE.target) || void 0 === mE ? void 0 : mE.shadowRoot) ? EE.composedPath()[0] || null : EE.target || null
    }
    const FU = ["a", "button", "form", "input", "select", "textarea", "label"];

    function wU(EE, mE) {
      const XE = EE.matches || EE.matchesSelector || EE.msMatchesSelector || EE.mozMatchesSelector || EE.webkitMatchesSelector || EE.oMatchesSelector;
      try {
        return !!XE && XE.call(EE, mE)
      } catch (EE) {
        return !1
      }
    }

    function GU(EE, mE) {
      if (hX(mE)) return !0;
      for (const XE of EE)
        if (mE.some((EE => wU(XE, EE)))) return !0;
      return !1
    }

    function vU(EE) {
      const mE = EE.parentNode;
      return !(!mE || !iU(mE)) && mE
    }
    const nU = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      VU = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      YU = [...VU, "+", "-", "\u2212", "\u2013"],
      kU = YU.length + 10,
      rU = ["button", "a", "input", "select", "textarea", "label"],
      ZU = ["button", "link", "tab", "menuitem", "option"],
      dU = (EE, mE) => /[a-z0-9]/i.test(mE) ? LX(YU, mE) ? new RegExp(`\\b${mE}\\b`).test(EE) : EE.includes(mE) : EE === mE,
      aU = EE => LX(rU, EE.tagName.toLowerCase()) || LX(ZU, (EE.getAttribute("role") || "").toLowerCase());

    function tU(EE) {
      let mE = "",
        XE = "";
      const uE = EE => {
        iU(EE) && pD(EE) && !lD(EE) && (mE += ` ${xU(EE)}`, XE = XE || EE.getAttribute("aria-label") || "", wl(EE.childNodes, uE))
      };
      uE(EE), mE = MX(mE.replace(/\s+/g, " "));
      const OE = (MD(mE) ? mE : "").toLowerCase(),
        pE = EE.getAttribute("aria-label") || (OE ? "" : XE);
      return {
        safeText: OE,
        ariaLabel: MX(pE).toLowerCase()
      }
    }
    const ED = [".ph-no-rageclick", ".ph-no-capture"],
      mD = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function XD(EE, mE) {
      if (!dm || uD(EE)) return !1;
      let XE, uE, OE;
      var pE, lE;
      if (RX(mE) ? (XE = !!mE && ED, uE = void 0, OE = !1) : (XE = null !== (pE = null == mE ? void 0 : mE.css_selector_ignorelist) && void 0 !== pE ? pE : ED, uE = null == mE ? void 0 : mE.content_ignorelist, OE = null !== (lE = null == mE ? void 0 : mE.ignore_text_selection) && void 0 !== lE && lE), !1 === XE) return !1;
      if (OE && function(EE) {
          return !(!EE || !iU(EE)) && (!!sU(EE, "textarea") || (sU(EE, "input") ? LX(mD, (EE.getAttribute("type") || "").toLowerCase()) : function(EE) {
            var mE;
            if (EE.isContentEditable) return !0;
            const XE = null === (mE = EE.getAttribute) || void 0 === mE ? void 0 : mE.call(EE, "contenteditable");
            return "true" === XE || "" === XE
          }(EE)))
        }(EE)) return !1;
      const {
        targetElementList: UE
      } = OD(EE, !1);
      return !(uE && function(EE, mE) {
        let XE, {
          safeText: uE,
          ariaLabel: OE
        } = mE;
        if (!0 === EE) XE = VU;
        else {
          if (!TX(EE)) return !1;
          if (EE.length > kU) return xl.error(`[PostHog] content_ignorelist array cannot exceed ${kU} items. Use css_selector_ignorelist for more complex matching.`), !1;
          XE = EE.map((EE => EE.toLowerCase()))
        }
        return XE.some((EE => dU(uE, EE) || dU(OE, EE)))
      }(uE, function(EE, mE) {
        for (const XE of mE)
          if (aU(XE)) return tU(XE);
        for (const XE of mE) {
          try {
            if ("pointer" !== (null == dm ? void 0 : dm.getComputedStyle(XE).getPropertyValue("cursor"))) break
          } catch (EE) {
            break
          }
          const mE = tU(XE);
          if (mE.safeText || mE.ariaLabel) return mE
        }
        return tU(EE)
      }(EE, UE)) || GU(UE, XE))
    }
    const uD = EE => !EE || sU(EE, "html") || !iU(EE),
      OD = (EE, mE) => {
        if (!dm || uD(EE)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let XE = !1;
        const uE = [EE];
        let OE = EE;
        for (; OE.parentNode && !sU(OE, "body");) {
          if (BU(OE.parentNode)) {
            uE.push(OE.parentNode.host), OE = OE.parentNode.host;
            continue
          }
          const pE = vU(OE);
          if (!pE) break;
          if (mE || FU.indexOf(pE.tagName.toLowerCase()) > -1) XE = !0;
          else try {
            const EE = dm.getComputedStyle(pE);
            EE && "pointer" === EE.getPropertyValue("cursor") && (XE = !0)
          } catch (EE) {}
          uE.push(pE), OE = pE
        }
        return {
          parentIsUsefulElement: XE,
          targetElementList: uE
        }
      };

    function pD(EE) {
      const mE = new Set;
      let XE = 0;
      for (let pE = EE; pE.parentNode && !sU(pE, "body"); pE = pE.parentNode) {
        if (XE++ >= 1e3 || mE.has(pE)) return !1;
        mE.add(pE);
        const EE = gU(pE);
        if (LX(EE, "ph-sensitive") || LX(EE, "ph-no-capture")) return !1
      }
      if (LX(gU(EE), "ph-include")) return !0;
      const uE = EE.type || "";
      if (jX(uE)) switch (uE.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const OE = EE.name || EE.id || "";
      return !jX(OE) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(OE.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function lD(EE) {
      return !!(sU(EE, "input") && !["button", "checkbox", "submit", "reset"].includes(EE.type) || sU(EE, "select") || sU(EE, "textarea") || "true" === EE.getAttribute("contenteditable"))
    }
    const UD = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      DD = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      qD = [16, 15, 14, 13],
      CD = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      ID = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      cD = /[0-9A-Za-z_]/;

    function LD(EE) {
      let mE = 0,
        XE = !1;
      for (let uE = EE.length - 1; uE >= 0; uE--) {
        let OE = EE.charCodeAt(uE) - 48;
        XE && (OE *= 2, OE > 9 && (OE -= 9)), mE += OE, XE = !XE
      }
      return mE % 10 == 0
    }

    function MD(EE) {
      let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (SX(EE)) return !1;
      if (jX(EE)) {
        if (EE = MX(EE), mE ? UD.test((EE || "").replace(/[- ]/g, "")) : function(EE) {
            let mE;
            for (DD.lastIndex = 0; mE = DD.exec(EE);) {
              const EE = mE[2];
              if (!EE) continue;
              const XE = EE.replace(/[- ]/g, "");
              for (let mE = 0; XE.length > mE; mE++)
                for (const EE of qD) {
                  const uE = mE + EE;
                  if (XE.length >= uE) {
                    const EE = XE.slice(mE, uE);
                    if (UD.test(EE) && LD(EE)) return !0
                  }
                }
            }
            return !1
          }(EE)) return !1;
        if (mE ? CD.test(EE) : function(EE) {
            let mE;
            for (ID.lastIndex = 0; mE = ID.exec(EE);) {
              const EE = mE[1],
                XE = mE[3];
              if (!(EE && XE && cD.test(EE) && cD.test(XE))) return !0
            }
            return !1
          }(EE)) return !1
      }
      return !0
    }

    function eD(EE) {
      let mE = xU(EE);
      return mE = `${mE} ${AD(EE)}`.trim(), MD(mE) ? mE : ""
    }

    function AD(EE) {
      let mE = "";
      return EE && EE.childNodes && EE.childNodes.length && wl(EE.childNodes, (function(EE) {
        var XE;
        if (EE && "span" === (null === (XE = EE.tagName) || void 0 === XE ? void 0 : XE.toLowerCase())) try {
          const XE = xU(EE);
          mE = `${mE} ${XE}`.trim(), EE.childNodes && EE.childNodes.length && (mE = `${mE} ${AD(EE)}`.trim())
        } catch (EE) {
          xl.error("[AutoCapture]", EE)
        }
      })), mE
    }

    function PD(EE) {
      return EE.replace(/"|\\"/g, '\\"')
    }

    function oD(EE) {
      const mE = EE.attr__class;
      if (mE) return TX(mE) ? mE : fU(mE)
    }
    const JD = Nl("[Dead Clicks]"),
      TD = () => !0,
      yD = EE => {
        var mE;
        const XE = !!(null === (mE = EE.instance.persistence) || void 0 === mE ? void 0 : mE.get_property(FE)),
          uE = EE.instance.config.capture_dead_clicks;
        return RX(uE) ? uE : !!bX(uE) || XE
      };
    var bD = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(EE, mE, XE) {
        this.instance = EE, this.isEnabled = mE, this.onCapture = XE, this.startIfEnabledOrStop()
      }
      onRemoteConfig(EE) {
        if (!EE.ok) return;
        const mE = EE.config;
        "captureDeadClicks" in mE && (this.instance.persistence && this.instance.persistence.register({
          [FE]: mE.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(EE) {
        var mE, XE, uE;
        (null === (mE = DX.__PosthogExtensions__) || void 0 === mE ? void 0 : mE.initDeadClicksAutocapture) ? EE(): null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (uE = XE.loadExternalDependency) || void 0 === uE || uE.call(XE, this.instance, "dead-clicks-autocapture", (mE => {
          mE ? JD.error("failed to load script", mE) : EE()
        }))
      }
      _start() {
        var EE;
        if (EX) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (EE = DX.__PosthogExtensions__) || void 0 === EE ? void 0 : EE.initDeadClicksAutocapture)) {
            const EE = bX(this.instance.config.capture_dead_clicks) ? JO({}, this.instance.config.capture_dead_clicks) : {};
            EE.__onCapture = this.onCapture, this.onCapture && (EE.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = DX.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, EE), this._lazyLoadedDeadClicksAutocapture.start(EX), JD.info("starting...")
          }
        } else JD.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, JD.info("stopping..."))
      }
    };
    const HD = Nl("[SegmentIntegration]");

    function hD(EE, mE) {
      let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const uE = EE.config.segment;
      if (!uE) return mE();
      const {
        analytics: OE,
        filterProperties: pE
      } = (EE => yX(EE.register))(lE = uE) ? {
        analytics: lE
      } : lE;
      var lE;
      ! function(EE, mE, XE, uE) {
        const OE = mE => {
            const OE = () => mE.anonymousId() || OU();
            EE.config.get_device_id = OE, uE && mE.id() && (EE.register({
              distinct_id: mE.id(),
              $device_id: OE()
            }), EE.persistence.set_property(om, Gm)), XE(uE ? void 0 : mE.anonymousId() || void 0)
          },
          pE = mE.user();
        "then" in pE && yX(pE.then) ? pE.then(OE) : OE(pE)
      }(EE, OE, (XE => {
        OE.register(function(EE, mE) {
          let {
            filterProperties: XE
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || HD.warn("This browser does not have Promise support, and can not use the segment integration");
          const uE = (uE, OE) => {
            if (!OE) return uE;
            const pE = !!mE && uE.event.anonymousId === mE && !uE.event.userId;
            pE || uE.event.userId || uE.event.anonymousId === EE.get_distinct_id() || (HD.info("No userId set, resetting PostHog"), EE.reset()), pE || (mE = void 0), uE.event.userId && uE.event.userId !== EE.get_distinct_id() && (HD.info("UserId set, identifying with PostHog"), EE.identify(uE.event.userId));
            let lE = EE.calculateEventProperties(OE, uE.event.properties);
            if (!SX(XE)) {
              const EE = uE.event.properties || {},
                mE = {};
              for (const XE of Object.keys(lE)) oX.call(EE, XE) || (mE[XE] = lE[XE]);
              const OE = ((EE, mE) => {
                const XE = TX(EE) ? EE : [EE];
                let uE = JO({}, mE);
                for (const OE of XE) try {
                  if (uE = OE(uE), SX(uE)) return null
                } catch (EE) {
                  return HD.error("Error in Segment filterProperties:", EE), null
                }
                return uE
              })(XE, mE);
              if (SX(OE)) return uE;
              lE = OE
            }
            return uE.event.properties = Object.assign({}, lE, uE.event.properties), uE
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: EE => uE(EE, EE.event.event),
            page: EE => uE(EE, Ym),
            identify: EE => uE(EE, rm),
            screen: EE => uE(EE, "$screen")
          }
        }(EE, XE, {
          filterProperties: pE
        })).then((() => {
          mE()
        }), (EE => {
          HD.error("Failed to register the Segment integration", EE), mE()
        }))
      }), XE)
    }
    const jD = "posthog-js";

    function zD(EE) {
      let {
        organization: mE,
        projectId: XE,
        prefix: uE,
        severityAllowList: OE = ["error"],
        sendExceptionsToPostHog: pE = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return lE => {
        var UE, DE, qE, CE, IE;
        if ("*" !== OE && !OE.includes(lE.level) || !EE.__loaded) return lE;
        lE.tags || (lE.tags = {});
        const cE = EE.requestRouter.endpointFor("ui", `/project/${EE.config.token}/person/${EE.get_distinct_id()}`);
        lE.tags["PostHog Person URL"] = cE, EE.sessionRecordingStarted() && (lE.tags["PostHog Recording URL"] = EE.get_session_replay_url({
          withTimestamp: !0
        }));
        const LE = (null === (UE = lE.exception) || void 0 === UE ? void 0 : UE.values) || [],
          ME = LE.map((EE => JO(JO({}, EE), {}, {
            stacktrace: EE.stacktrace ? JO(JO({}, EE.stacktrace), {}, {
              type: "raw",
              frames: (EE.stacktrace.frames || []).map((EE => JO(JO({}, EE), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          eE = {
            $exception_message: (null === (DE = LE[0]) || void 0 === DE ? void 0 : DE.value) || lE.message,
            $exception_type: null === (qE = LE[0]) || void 0 === qE ? void 0 : qE.type,
            $exception_level: lE.level,
            $exception_list: ME,
            $sentry_event_id: lE.event_id,
            $sentry_exception: lE.exception,
            $sentry_exception_message: (null === (CE = LE[0]) || void 0 === CE ? void 0 : CE.value) || lE.message,
            $sentry_exception_type: null === (IE = LE[0]) || void 0 === IE ? void 0 : IE.type,
            $sentry_tags: lE.tags
          };
        var AE;
        return mE && XE && (eE.$sentry_url = (uE || "https://sentry.io/organizations/") + mE + "/issues/?project=" + XE + "&query=" + lE.event_id), pE && (null === (AE = EE.exceptions) || void 0 === AE || AE.sendExceptionEvent(eE)), lE
      }
    }
    var QD = class {
        constructor(EE, mE, XE, uE, OE, pE) {
          this.name = jD, this.setupOnce = function(lE) {
            lE(zD(EE, {
              organization: mE,
              projectId: XE,
              prefix: uE,
              severityAllowList: OE,
              sendExceptionsToPostHog: null == pE || pE
            }))
          }
        }
      },
      SD = class {
        constructor(EE) {
          this._onSessionIdChange = (EE, mE, XE) => {
            XE && (XE.noSessionId || XE.activityTimeout || XE.sessionPastMaximumLength || XE.crossTabAdoption) && (xl.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: EE,
              changeReason: XE
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = EE, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var EE;
          this._unsubscribeSessionId = null === (EE = this._instance.sessionManager) || void 0 === EE ? void 0 : EE.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var EE;
          null === (EE = this._unsubscribeSessionId) || void 0 === EE || EE.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(EE, mE) {
          var XE;
          const uE = this._previousPageViewProperties(EE, mE);
          return this._currentPageview = {
            pathname: null !== (XE = null == dm ? void 0 : dm.location.pathname) && void 0 !== XE ? XE : "",
            pageViewId: mE,
            timestamp: EE
          }, this._instance.scrollManager.resetContext(), uE
        }
        doPageLeave(EE) {
          var mE;
          return this._previousPageViewProperties(EE, null === (mE = this._currentPageview) || void 0 === mE ? void 0 : mE.pageViewId)
        }
        doEvent() {
          var EE;
          return {
            $pageview_id: null === (EE = this._currentPageview) || void 0 === EE ? void 0 : EE.pageViewId
          }
        }
        _previousPageViewProperties(EE, mE) {
          const XE = this._currentPageview;
          if (!XE) return {
            $pageview_id: mE
          };
          let uE = {
            $pageview_id: mE,
            $prev_pageview_id: XE.pageViewId
          };
          const OE = this._instance.scrollManager.getContext();
          if (OE && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: EE,
              lastScrollY: mE,
              maxScrollY: XE,
              maxContentHeight: pE,
              lastContentY: lE,
              maxContentY: UE
            } = OE;
            if (!(hX(EE) || hX(mE) || hX(XE) || hX(pE) || hX(lE) || hX(UE))) {
              EE = Math.ceil(EE), mE = Math.ceil(mE), XE = Math.ceil(XE), pE = Math.ceil(pE), lE = Math.ceil(lE), UE = Math.ceil(UE);
              const OE = EE > 1 ? rX(mE / EE, 0, 1, xl) : 1,
                DE = EE > 1 ? rX(XE / EE, 0, 1, xl) : 1,
                qE = pE > 1 ? rX(lE / pE, 0, 1, xl) : 1,
                CE = pE > 1 ? rX(UE / pE, 0, 1, xl) : 1;
              uE = Gl(uE, {
                $prev_pageview_last_scroll: mE,
                $prev_pageview_last_scroll_percentage: OE,
                $prev_pageview_max_scroll: XE,
                $prev_pageview_max_scroll_percentage: DE,
                $prev_pageview_last_content: lE,
                $prev_pageview_last_content_percentage: qE,
                $prev_pageview_max_content: UE,
                $prev_pageview_max_content_percentage: CE
              })
            }
          }
          return XE.pathname && (uE.$prev_pageview_pathname = XE.pathname), XE.timestamp && (uE.$prev_pageview_duration = (EE.getTime() - XE.timestamp.getTime()) / 1e3), uE
        }
      };
    const iD = ["flags", "surveys"],
      sD = {
        [bE]: {
          exposure: "hidden"
        },
        [zE]: {
          exposure: "hidden"
        },
        [QE]: {
          exposure: "hidden"
        },
        [BE]: {
          exposure: "hidden"
        },
        [iE]: {
          exposure: "hidden"
        },
        [RE]: {
          exposure: "hidden"
        },
        [fE]: {
          exposure: "event"
        },
        [KE]: {
          exposure: "hidden"
        },
        [GE]: {
          exposure: "hidden"
        },
        [gE]: {
          exposure: "event"
        },
        [WE]: {
          exposure: "hidden"
        },
        [xE]: {
          exposure: "event"
        },
        [NE]: {
          exposure: "event"
        },
        [FE]: {
          exposure: "event"
        },
        [wE]: {
          exposure: "hidden"
        },
        [vE]: {
          exposure: "event"
        },
        [nE]: {
          exposure: "hidden"
        },
        [VE]: {
          exposure: "hidden"
        },
        [aE]: {
          exposure: "hidden"
        },
        [tE]: {
          exposure: "event"
        },
        [YE]: {
          exposure: "event",
          shouldSkipFromEventProperties: EE => QX(EE)
        },
        [Em]: {
          exposure: "event"
        },
        [mm]: {
          exposure: "event"
        },
        [Xm]: {
          exposure: "event"
        },
        [um]: {
          exposure: "event"
        },
        [Om]: {
          exposure: "hidden"
        },
        [LE]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [UE]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [lE]: {
          exposure: "hidden"
        },
        [DE]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [oE]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [IE]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [cE]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [JE]: {
          exposure: "hidden"
        },
        [TE]: {
          exposure: "hidden"
        },
        [eE]: {
          exposure: "hidden"
        },
        [ME]: {
          exposure: "hidden"
        },
        [lm]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Um]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Dm]: {
          exposure: "event"
        },
        [qm]: {
          exposure: "hidden"
        },
        [Cm]: {
          exposure: "hidden"
        },
        [Im]: {
          exposure: "hidden"
        },
        [cm]: {
          exposure: "hidden"
        },
        [Lm]: {
          exposure: "hidden"
        },
        [Mm]: {
          exposure: "event"
        },
        [em]: {
          exposure: "event"
        },
        [Am]: {
          exposure: "event"
        },
        [Pm]: {
          exposure: "event"
        },
        [AE]: {
          exposure: "hidden"
        },
        [PE]: {
          exposure: "hidden"
        },
        [pm]: {
          exposure: "event"
        },
        [qE]: {
          exposure: "hidden"
        },
        [CE]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [om]: {
          exposure: "hidden"
        },
        [Jm]: {
          exposure: "hidden"
        },
        [Tm]: {
          exposure: "hidden"
        },
        [ym]: {
          exposure: "hidden"
        },
        [bm]: {
          exposure: "hidden"
        },
        [Hm]: {
          exposure: "hidden"
        },
        [hm]: {
          exposure: "hidden"
        },
        [kE]: {
          exposure: "event"
        },
        [rE]: {
          exposure: "event"
        },
        [ZE]: {
          exposure: "event"
        },
        [dE]: {
          exposure: "event"
        },
        [Qm]: {
          exposure: "event"
        },
        [Sm]: {
          exposure: "event"
        },
        [im]: {
          exposure: "hidden"
        },
        [sm]: {
          exposure: "hidden"
        },
        [Rm]: {
          exposure: "hidden"
        },
        [Bm]: {
          exposure: "hidden"
        },
        [fm]: {
          exposure: "hidden"
        },
        [Km]: {
          exposure: "hidden"
        },
        [gm]: {
          exposure: "hidden"
        },
        [Wm]: {
          exposure: "hidden"
        },
        [xm]: {
          exposure: "hidden"
        },
        [Nm]: {
          exposure: "event"
        }
      },
      RD = [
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
      BD = EE => {
        const mE = sD[EE];
        if (mE) return mE;
        for (const [XE, uE] of RD)
          if (0 === EE.indexOf(XE)) return uE
      };

    function fD() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (uE) {
        return
      }
    }
    const KD = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (uE) {
          return !1
        }
      },
      gD = (EE, mE) => EE >= mE && KD(),
      WD = (EE, mE, XE, uE) => {
        if (0 === EE) {
          if (KD()) {
            const EE = mE + 1;
            return EE === XE && uE(), EE
          }
          return mE
        }
        return 0
      },
      xD = (EE, mE) => {
        try {
          let XE;
          return JSON.stringify(EE, ((EE, mE) => {
            var uE;
            return WX(mE) ? (null !== (uE = XE) && void 0 !== uE || (XE = new WeakMap), XE.has(mE) || XE.set(mE, Yl(mE)), XE.get(mE)) : "bigint" == typeof mE ? mE.toString() : mE
          }), mE)
        } catch (mE) {
          return AX(EE)
        }
      },
      ND = EE => {
        const mE = null == EX ? void 0 : EX.createElement("a");
        return hX(mE) ? null : (mE.href = EE, mE)
      },
      FD = function(EE, mE) {
        const XE = ((EE.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let uE;
        for (let OE = 0; XE.length > OE; OE++) {
          const EE = XE[OE].split("=");
          if (EE[0] === mE) {
            uE = EE;
            break
          }
        }
        if (!TX(uE) || 2 > uE.length) return "";
        {
          let EE = uE[1];
          try {
            EE = decodeURIComponent(EE)
          } catch (mE) {
            xl.error("Skipping decoding for malformed query param: " + EE)
          }
          return EE.replace(/\+/g, " ")
        }
      },
      wD = function(EE, mE, XE) {
        if (!EE || !mE || !mE.length) return EE;
        const uE = EE.split("#"),
          OE = uE[1],
          pE = (uE[0] || "").split("?"),
          lE = pE[1],
          UE = pE[0],
          DE = (lE || "").split("&"),
          qE = [];
        for (let IE = 0; DE.length > IE; IE++) {
          const EE = DE[IE].split("=");
          TX(EE) && (mE.includes(EE[0]) ? qE.push(EE[0] + "=" + XE) : qE.push(DE[IE]))
        }
        let CE = UE;
        return null != lE && (CE += "?" + qE.join("&")), null != OE && (CE += "#" + OE), CE
      },
      GD = function(EE, mE) {
        const XE = EE.match(new RegExp(mE + "=([^&]*)"));
        return XE ? XE[1] : null
      },
      vD = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      nD = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...vD],
      VD = "<masked>",
      YD = ["li_fat_id"];

    function kD(EE, mE, XE) {
      if (!EX) return {};
      const uE = mE ? [...vD, ...XE || []] : [],
        OE = rD(wD(EX.URL, uE, VD), EE),
        pE = function() {
          const EE = {};
          return wl(YD, (function(mE) {
            const XE = al(mE);
            EE[mE] = XE || null
          })), EE
        }();
      return Gl(pE, OE)
    }

    function rD(EE, mE) {
      const XE = nD.concat(mE || []),
        uE = {};
      return wl(XE, (function(mE) {
        const XE = FD(EE, mE);
        uE[mE] = XE || null
      })), uE
    }

    function ZD(EE) {
      const mE = function(EE) {
          return EE ? 0 === EE.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === EE.search("https?://(.*)bing.com") ? "bing" : 0 === EE.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === EE.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(EE),
        XE = "yahoo" != mE ? "q" : "p",
        uE = {};
      if (!QX(mE)) {
        uE.$search_engine = mE;
        const EE = EX ? FD(EX.referrer, XE) : "";
        EE.length && (uE.ph_keyword = EE)
      }
      return uE
    }

    function dD() {
      return navigator.language || navigator.userLanguage
    }

    function aD() {
      const EE = dD();
      return "string" == typeof EE ? EE.split("-")[0] : void 0
    }
    const tD = "$direct";

    function Eq() {
      return (null == EX ? void 0 : EX.referrer) || tD
    }

    function mq(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const uE = EE ? [...vD, ...mE || []] : [],
        OE = XE ? IO(null == mX ? void 0 : mX.href) : null == mX ? void 0 : mX.href,
        pE = null == OE ? void 0 : OE.substring(0, 1e3);
      return {
        r: Eq().substring(0, 1e3),
        u: pE ? wD(pE, uE, VD) : void 0
      }
    }

    function Xq(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var XE;
      const {
        r: uE,
        u: OE
      } = EE, pE = mE ? IO(OE) : OE, lE = {
        $referrer: uE,
        $referring_domain: null == uE ? void 0 : uE == tD ? tD : null === (XE = ND(uE)) || void 0 === XE ? void 0 : XE.host
      };
      if (pE) {
        lE.$current_url = pE;
        const EE = ND(pE);
        lE.$host = null == EE ? void 0 : EE.host, lE.$pathname = null == EE ? void 0 : EE.pathname;
        const mE = rD(pE);
        Gl(lE, mE)
      }
      if (uE) {
        const EE = ZD(uE);
        Gl(lE, EE)
      }
      return lE
    }

    function uq() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (uE) {
        return
      }
    }
    const Oq = {
        flags: CE,
        surveys: Um
      },
      pq = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      lq = EE => `${EE}_cookie_identity_change_pending`,
      Uq = EE => {
        let mE = "",
          XE = 0;
        for (const uE of EE) {
          const EE = encodeURIComponent(JSON.stringify(uE).slice(1, -1)).length;
          if (XE + EE > 1e3) break;
          mE += uE, XE += EE
        }
        return mE
      },
      Dq = "main",
      qq = [LE, UE, DE, oE, IE, CE, cE, eE],
      Cq = EE => -1 !== qq.indexOf(EE),
      Iq = [iE, RE],
      cq = EE => -1 !== Iq.indexOf(EE),
      Lq = (EE, mE) => {
        try {
          return JSON.stringify(EE) === JSON.stringify(mE)
        } catch (pE) {
          return EE === mE
        }
      },
      Mq = EE => {
        if (!EE) return {};
        const mE = JSON.parse(EE);
        return bX(mE) ? mE : {}
      },
      eq = (EE, mE) => {
        wl(EE, ((XE, uE) => {
          const OE = BD(uE);
          OE && "event" !== OE.exposure || {}.hasOwnProperty.call(mE, uE) || delete EE[uE]
        }))
      };
    var Aq = class {
      constructor(EE, mE) {
        let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !EE.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = EE, this._ownsSplitStorage = XE, this.props = {}, this._campaign_params_url = void 0, this._name = (EE => {
            let mE = "";
            return EE.token && (mE = EE.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), EE.persistence_name ? "ph_" + EE.persistence_name : "ph_" + mE + "_posthog"
          })(EE), this._disabled = EE.disable_persistence || !!mE, this.Nk = this._buildStorage(EE), this._splitStorage = this._resolveSplitStorage(EE), this.load(uE), this._markLoadedCrossTabFeatureFlagChangesPending(), EE.debug && xl.info("Persistence loaded", EE.persistence, JO({}, this.props)), this.update_config(EE, EE, mE), this.save(), dm) {
          const EE = () => this.flush();
          Zl(dm, "beforeunload", EE, {
            capture: !1
          }), Zl(dm, "pagehide", EE, {
            capture: !1
          }), this._onStorage = EE => {
            if (this._splitStorageEligible && (!EE.storageArea || EE.storageArea === (null == dm ? void 0 : dm.localStorage)) && EE.key)
              if (EE.key !== this._name) {
                if (this._splitStorage) {
                  const mE = iD.find((mE => EE.key === this._groupEntryName(mE)));
                  mE && this._syncCrossTabFeatureFlagProperties(EE.key, mE)
                }
              } else this._syncCrossTabFeatureFlagProperties(EE.key, Dq)
          }, Zl(dm, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(EE) {
        Object.entries(EE).forEach((EE => {
          let [mE, XE] = EE;
          const uE = this._pendingCrossTabFeatureFlagChanges.get(mE);
          if (!Cq(mE) || !0 === uE) return;
          if (!0 === XE) return void this._setCrossTabFeatureFlagChangesPending(mE, !0);
          const OE = new Set(uE || []);
          XE.forEach((EE => OE.add(EE))), OE.size && this._setCrossTabFeatureFlagChangesPending(mE, OE)
        }))
      }
      onCrossTabFeatureFlagChange(EE) {
        return this._crossTabFeatureFlagHandlers.add(EE), () => this._crossTabFeatureFlagHandlers.delete(EE)
      }
      destroy() {
        this._onStorage && dm && (dm.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(EE, mE) {
        let XE, uE, OE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (uE = IU._get(EE), QX(uE)) {
            const EE = this._slotWriteState(mE);
            return EE.storageValue = null, mE !== Dq && (EE.persisted = !1), !1
          }
          XE = Mq(uE)
        } catch (EE) {
          return !1
        }
        const pE = mE === Dq ? XE : IU._parse(this._name);
        if (pE && this._hasCrossTabFeatureFlagIdentityMismatch(pE)) return !1;
        const lE = this._mergeCrossTabFeatureFlagProperties(XE, mE, OE);
        return mE === Dq && this._splitStorage && !Lq(this._partitionProps().main, XE) || this._rememberCrossTabStorageFingerprint(XE, mE, !0, uE), lE
      }
      _hasCrossTabFeatureFlagIdentityMismatch(EE) {
        const mE = this.props[HE],
          XE = EE[HE];
        return !hX(mE) && !hX(XE) && mE !== XE
      }
      _rememberCrossTabStorageFingerprint(EE, mE, XE, uE) {
        const OE = this._slotWriteState(mE);
        OE.storageValue = uE, mE !== Dq && (OE.persisted = XE);
        try {
          OE.fingerprint = this._entryFingerprint(EE, mE)
        } catch (EE) {
          OE.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(EE, mE, XE) {
        let uE = !1;
        return qq.forEach((XE => {
          var OE;
          const pE = null === (OE = BD(XE)) || void 0 === OE ? void 0 : OE.storageGroup;
          if (mE === Dq && this._splitStorage && pE || mE !== Dq && pE !== mE) return;
          const lE = XE in EE,
            UE = this._mergePendingCrossTabFeatureFlagChanges(XE, lE ? EE[XE] : void 0),
            DE = this._pendingCrossTabFeatureFlagChanges.has(XE) ? XE in this.props : lE;
          DE === XE in this.props && Lq(UE, this.props[XE]) || (DE ? this._setProp(XE, UE, !1) : this._deleteProp(XE, !1), uE = !0)
        })), uE && XE && this._crossTabFeatureFlagHandlers.forEach((EE => EE())), uE
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const EE = IU._get(this._name),
            mE = this._slotWriteState(Dq);
          let XE, uE = !1,
            OE = !1;
          if (EE !== mE.storageValue)
            if (QX(EE)) mE.storageValue = null;
            else {
              if (XE = Mq(EE), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(XE), this._crossTabFeatureFlagIdentityMismatch) return !1;
              OE = this._mergeCrossTabFeatureFlagProperties(XE, Dq, !1), !this._splitStorage || Lq(this._partitionProps().main, XE) ? this._rememberCrossTabStorageFingerprint(XE, Dq, !0, EE) : mE.storageValue = EE, uE = !0
            } return this._splitStorage && iD.forEach((EE => {
            const mE = IU._get(this._groupEntryName(EE)),
              pE = this._slotWriteState(EE),
              lE = XE || {},
              UE = uE && qq.some((mE => {
                var XE;
                return (null === (XE = BD(mE)) || void 0 === XE ? void 0 : XE.storageGroup) === EE && mE in lE
              }));
            if (mE === pE.storageValue && !UE) return;
            if (QX(mE)) return pE.storageValue = null, pE.persisted = !1, void(UE && (OE = this._mergeCrossTabFeatureFlagProperties(lE, EE, !1) || OE));
            const DE = Mq(mE);
            OE = this._mergeCrossTabFeatureFlagProperties(DE, EE, !1) || OE, this._rememberCrossTabStorageFingerprint(DE, EE, !0, mE)
          })), OE
        } catch (uE) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(EE, mE) {
        this._pendingCrossTabFeatureFlagChanges.set(EE, mE);
        const XE = BD(EE);
        (null == XE ? void 0 : XE.volatile) || (this._slotWriteState((this._splitStorage ? null == XE ? void 0 : XE.storageGroup : void 0) || Dq).fingerprint = void 0, this._markGroupDirty(EE))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        qq.forEach((EE => this._pendingCrossTabFeatureFlagChanges.set(EE, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const EE = IU._get(this._name),
            mE = Mq(EE);
          this._slotWriteState(Dq).storageValue = EE, qq.forEach((EE => {
            var XE;
            const uE = this._splitStorage ? null === (XE = BD(EE)) || void 0 === XE ? void 0 : XE.storageGroup : void 0,
              OE = uE ? IU._get(this._groupEntryName(uE)) : null;
            if (uE) {
              const EE = this._slotWriteState(uE);
              EE.storageValue = OE, EE.persisted = !QX(OE)
            }
            const pE = uE && !QX(OE) ? Mq(OE) : mE;
            EE in this.props ? this._markPendingCrossTabFeatureFlagChanges(EE, pE[EE], this.props[EE]) : EE in pE && this._setCrossTabFeatureFlagChangesPending(EE, !0)
          }))
        } catch (uE) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(EE, mE) {
        const XE = this._pendingCrossTabFeatureFlagChanges.get(EE);
        if (!XE) return mE;
        if (!0 === XE) return this.props[EE];
        if ("$active_feature_flags" === EE) {
          const uE = new Set(TX(mE) ? mE : []),
            OE = new Set(TX(this.props[EE]) ? this.props[EE] : []);
          return XE.forEach((EE => OE.has(EE) ? uE.add(EE) : uE.delete(EE))), Array.from(uE)
        }
        const uE = bX(mE) ? JO({}, mE) : {},
          OE = bX(this.props[EE]) ? this.props[EE] : {};
        return XE.forEach((EE => {
          EE in OE ? uE[EE] = OE[EE] : delete uE[EE]
        })), uE
      }
      _markPendingCrossTabFeatureFlagChanges(EE, mE, XE) {
        if (!Cq(EE)) return;
        const uE = this._pendingCrossTabFeatureFlagChanges.get(EE);
        if (!0 === uE) return;
        let OE = mE;
        if (this._splitStorageEligible) try {
          var pE;
          const mE = this._splitStorage ? null === (pE = BD(EE)) || void 0 === pE ? void 0 : pE.storageGroup : void 0,
            XE = mE ? this._groupEntryName(mE) : this._name;
          OE = Mq(IU._get(XE))[EE]
        } catch (EE) {}
        const lE = new Set(uE || []);
        if ("$active_feature_flags" === EE) {
          if (!hX(mE) && !TX(mE) || !hX(OE) && !TX(OE) || !TX(XE)) return void this._setCrossTabFeatureFlagChangesPending(EE, !0);
          const uE = new Set(mE || []),
            pE = new Set(OE || []),
            UE = new Set(XE);
          new Set([...uE, ...UE]).forEach((EE => {
            uE.has(EE) !== UE.has(EE) && lE.add(EE)
          })), lE.forEach((EE => {
            pE.has(EE) === UE.has(EE) && lE.delete(EE)
          }))
        } else {
          if (!bX(XE)) return void(Lq(OE, XE) ? this._pendingCrossTabFeatureFlagChanges.delete(EE) : this._setCrossTabFeatureFlagChangesPending(EE, !0));
          {
            if (!hX(mE) && !bX(mE) || hX(mE) && HX(XE) && hX(OE)) return void this._setCrossTabFeatureFlagChangesPending(EE, !0);
            const uE = bX(mE) ? mE : {},
              pE = bX(OE) ? OE : {};
            new Set([...Object.keys(uE), ...Object.keys(XE)]).forEach((EE => {
              EE in uE == EE in XE && Lq(uE[EE], XE[EE]) || lE.add(EE)
            })), lE.forEach((EE => {
              EE in pE == EE in XE && Lq(pE[EE], XE[EE]) && lE.delete(EE)
            }))
          }
        }
        lE.size ? this._setCrossTabFeatureFlagChangesPending(EE, lE) : this._pendingCrossTabFeatureFlagChanges.delete(EE)
      }
      _saveDebounceMs() {
        var EE;
        const mE = null === (EE = this._config) || void 0 === EE ? void 0 : EE.persistence_save_debounce_ms;
        return iX(mE) && mE > 0 ? mE : 0
      }
      _rememberCurrentCookieProperties(EE) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (EE) try {
            const mE = PU(EE, this._config.cookie_persisted_properties || []),
              XE = JU(mE, this._config.cookie_persisted_properties || []),
              uE = JSON.stringify(mE) + "|" + JSON.stringify(XE),
              OE = qU._get(this._name) || void 0;
            OE && yU(this._name, OE) === uE && (this._lastSeenCookiePropertiesFingerprint = uE, this._lastSeenMainCookieValue = OE)
          } catch (EE) {} else try {
            const EE = qU._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = EE ? yU(this._name, EE) : void 0, this._lastSeenMainCookieValue = EE
          } catch (EE) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(EE) {
        let mE, XE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !XE || this._cookieSyncSuppressed || !EE.cookieWinsOnConflict || "localstorage+cookie" !== EE.persistence.toLowerCase()) return !1;
        try {
          mE = qU._get(this._name) || void 0
        } catch (EE) {}
        if (!mE || mE === this._lastSeenMainCookieValue) return !1;
        const uE = yU(this._name, mE);
        let OE;
        try {
          OE = AU(JSON.parse(mE))
        } catch (EE) {
          return !1
        }
        if ((qU._get(this._name) || void 0) !== mE) return !1;
        this._lastSeenCookiePropertiesFingerprint = uE, this._lastSeenMainCookieValue = mE;
        const pE = TU(this._name, mE),
          lE = [...LU, ...pE.properties],
          cE = {};
        if (Object.keys(OE).forEach((EE => {
            const mE = OE[EE];
            (hX(mE) || QX(mE) || "" === mE || "$user_state" === EE && "anonymous" !== mE && "identified" !== mE) && (cE[EE] = !0, delete OE[EE])
          })), HX(OE)) return !1;
        const PE = "distinct_id" in OE || "anonymous" === OE.$user_state || "identified" === OE.$user_state,
          JE = this.props,
          TE = JE[HE],
          yE = JE[om],
          bE = Gl({}, JE);
        [...LU, ...EE.cookie_persisted_properties || []].forEach((EE => {
          if (-1 !== lE.indexOf(EE) && !(EE in OE) && !cE[EE] && (PE || "distinct_id" !== EE && "$user_state" !== EE)) {
            const mE = bE[EE];
            (pE.isValid || -1 === LU.indexOf(EE) || !1 !== mE && 0 !== mE) && delete bE[EE]
          }
        })), this.props = Gl(bE, OE), qq.forEach((EE => {
          const mE = EE in this.props;
          EE in JE === mE && Lq(JE[EE], this.props[EE]) || (mE ? this._markPendingCrossTabFeatureFlagChanges(EE, JE[EE], this.props[EE]) : this._setCrossTabFeatureFlagChangesPending(EE, !0))
        })), !PE || "$user_state" in OE || "$user_state" in this.props || this._setProp(om, wm);
        const hE = this.props[HE],
          jE = this.props[om];
        return !PE || hE === TE && jE === yE || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, jU._set(lq(this._name), !0), this._deleteProp(eE), this._deleteProp(UE), this._deleteProp(LE), this._deleteProp(DE), this._deleteProp(oE), this._deleteProp(IE), this._deleteProp(CE), this._deleteProp(qE), this._deleteProp(AE), "anonymous" !== jE || "identified" !== yE && "anonymous" !== OE.$user_state && (hX(TE) || hE === TE) || (eq(this.props, OE), this._deleteProp(ME)), "identified" === jE ? this.props.$user_id = hE : delete this.props.$user_id, this._deleteProp(zE)), !0
      }
      consumeCookieIdentityChange() {
        const EE = lq(this._name),
          mE = this._cookieIdentityChangePending || !!jU._get(EE);
        return this._cookieIdentityChangePending = !1, mE && jU._remove(EE), mE
      }
      _beginCookieSyncSuppression() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !EE || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (hX(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Dq], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          EE ? this._publishSuppressedCookieSnapshot() : hX(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(EE) {
        -1 === pq.indexOf(EE.persistence.toLowerCase()) && (xl.critical("Unknown persistence type " + EE.persistence + "; falling back to localStorage+cookie"), EE.persistence = "localStorage+cookie");
        const mE = function() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const uE = [...LU, ...EE];
          return JO(JO({}, IU), {}, {
            _parse(EE) {
              try {
                let pE, lE = {};
                try {
                  pE = qU._get(EE) || void 0, lE = pE ? AU(JSON.parse(pE)) : {}
                } catch (EE) {}
                const UE = JSON.parse(IU._get(EE) || "{}");
                let DE;
                if (mE) {
                  const mE = TU(EE, pE),
                    XE = [...LU, ...mE.properties],
                    qE = {};
                  Object.keys(lE).forEach((EE => {
                    const mE = lE[EE];
                    QX(mE) || "" === mE || "$user_state" === EE && "anonymous" !== mE && "identified" !== mE || (qE[EE] = mE)
                  }));
                  const CE = "distinct_id" in qE || "anonymous" === qE.$user_state || "identified" === qE.$user_state;
                  if (Object.keys(qE).length > 0) {
                    var OE;
                    const EE = UE[HE],
                      pE = null !== (OE = UE.$user_state) && void 0 !== OE ? OE : wm;
                    uE.forEach((EE => {
                      if (-1 !== XE.indexOf(EE) && !(EE in lE) && (CE || "distinct_id" !== EE && "$user_state" !== EE)) {
                        const XE = UE[EE];
                        (mE.isValid || -1 === LU.indexOf(EE) || !1 !== XE && 0 !== XE) && delete UE[EE]
                      }
                    })), !CE || "$user_state" in lE || "$user_state" in UE || (UE[om] = wm), !CE || ("distinct_id" in qE ? qE[HE] : UE[HE]) === EE && ("$user_state" in qE ? qE[om] : UE[om]) === pE || (cU.forEach((EE => delete UE[EE])), "identified" === qE.$user_state && "distinct_id" in qE ? UE.$user_id = qE[HE] : delete UE.$user_id, "identified" !== qE.$user_state && (delete UE[pm], delete UE[ME]), delete UE.__alias)
                  }
                  DE = Gl(UE, qE)
                } else DE = Gl(lE, UE);
                return XE() || IU._set(EE, DE), DE
              } catch (EE) {}
              return null
            },
            _set(XE, uE, OE, pE, lE, UE) {
              const DE = IU._set(XE, uE, void 0, void 0, UE);
              try {
                const qE = PU(uE, EE);
                if (Object.keys(qE).length) {
                  if (mE) {
                    const mE = MU(XE),
                      CE = JU(qE, EE);
                    if (qU._set(mE, CE, OE, pE, lE, UE), qU._get(mE) !== JSON.stringify(CE)) {
                      qU._remove(mE, pE);
                      const EE = PU(uE);
                      return qU._set(XE, EE, OE, pE, lE, UE), DE
                    }
                  }
                  qU._set(XE, qE, OE, pE, lE, UE)
                }
              } catch (EE) {
                IU._error(EE)
              }
              return DE
            },
            _remove(EE, mE) {
              try {
                null == dm || dm.localStorage.removeItem(EE), qU._remove(EE, mE), qU._remove(MU(EE), mE)
              } catch (EE) {
                IU._error(EE)
              }
            }
          })
        }(EE.cookie_persisted_properties || [], EE.cookieWinsOnConflict, (() => !!this._disabled));
        let XE, uE = !1,
          OE = !1;
        const pE = EE.persistence.toLowerCase();
        return "localstorage" === pE && IU._is_supported() ? (XE = IU, OE = !0) : "localstorage+cookie" === pE && mE._is_supported() ? (XE = mE, OE = !0, uE = !0) : "sessionstorage" === pE && jU._is_supported() ? XE = jU : "memory" === pE ? XE = HU : "cookie" === pE && qU._is_supported() ? (XE = qU, uE = !0) : mE._is_supported() ? (XE = mE, OE = !0, uE = !0) : qU._is_supported() ? (XE = qU, uE = !0) : XE = HU, this._splitStorageEligible = OE, this._storesIdentityInCookie = uE, XE
      }
      _groupEntryName(EE) {
        return `${this._name}__${EE}`
      }
      _resolveSplitStorage(EE) {
        return this._splitStorageEligible && !!EE.split_storage
      }
      properties() {
        const EE = {};
        return wl(this.props, ((mE, XE) => {
          const uE = BD(XE);
          if (!uE || "event" === uE.exposure) {
            var OE;
            if (null == uE || null === (OE = uE.shouldSkipFromEventProperties) || void 0 === OE ? void 0 : OE.call(uE, mE)) return;
            EE[XE] = mE
          }
        })), EE
      }
      load() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !EE) return;
        const mE = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          XE = mE ? IU._parse(this._name) : null;
        let uE = {};
        if (mE) try {
          uE = AU(qU._parse(this._name)), wl(uE, ((EE, mE) => {
            (hX(EE) || QX(EE) || "" === EE) && delete uE[mE]
          }))
        } catch (EE) {}
        const OE = this.Nk._parse(this._name);
        if (OE && (this.props = Gl({}, OE)), this._splitStorage && this._loadGroupEntries(), mE && OE) {
          var pE, lE;
          const EE = null == XE ? void 0 : XE[HE],
            mE = null !== (pE = null == XE ? void 0 : XE.$user_state) && void 0 !== pE ? pE : wm,
            UE = OE[HE],
            DE = null !== (lE = OE.$user_state) && void 0 !== lE ? lE : wm;
          if (UE !== EE || DE !== mE) {
            this._cookieIdentityChangePending = !0, this._disabled || jU._set(lq(this._name), !0);
            const XE = Gl({}, this.props);
            cU.forEach((EE => delete XE[EE])), "anonymous" !== DE || "identified" !== mE && "anonymous" !== uE.$user_state && (hX(EE) || UE === EE) || (eq(XE, uE), delete XE[ME]), this.props = XE;
            const OE = new Set;
            cU.forEach((EE => {
              var mE;
              const XE = null === (mE = BD(EE)) || void 0 === mE ? void 0 : mE.storageGroup;
              XE && OE.add(XE)
            })), OE.forEach((EE => {
              if (this._disabled) return;
              const mE = {};
              wl(this.props, ((XE, uE) => {
                var OE;
                (null === (OE = BD(uE)) || void 0 === OE ? void 0 : OE.storageGroup) === EE && (mE[uE] = XE)
              })), HX(mE) ? (IU._remove(this._groupEntryName(EE)), this._slotState[EE] = {}) : IU._set(this._groupEntryName(EE), mE) && (this._slotState[EE] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(mE, EE)
              })
            }))
          }
        }
        jU._get(lq(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const EE of iD) {
          const mE = IU._parse(this._groupEntryName(EE));
          if (mE && !HX(mE)) {
            const XE = this._slotWriteState(EE);
            XE.persisted = !0, this._mainCarriesGroupKey(EE) || (XE.fingerprint = this._entryFingerprint(mE, EE)), this._groupEntryIsStale(EE, mE) || Gl(this.props, mE)
          }
        }
      }
      _mainCarriesGroupKey(EE) {
        return Object.keys(this.props).some((mE => {
          var XE;
          return (null === (XE = BD(mE)) || void 0 === XE ? void 0 : XE.storageGroup) === EE
        }))
      }
      _groupEntryIsStale(EE, mE) {
        const XE = Oq[EE];
        if (!XE) return !1;
        const uE = mE[XE],
          OE = this.props[XE];
        return iX(uE) && iX(OE) && OE > uE
      }
      refreshKey(EE) {
        var mE;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(EE)) return;
        const XE = this._splitStorage ? null === (mE = BD(EE)) || void 0 === mE ? void 0 : mE.storageGroup : void 0,
          uE = XE ? IU._parse(this._groupEntryName(XE)) : this.Nk._parse(this._name);
        if (uE && EE in uE) this._setProp(EE, uE[EE], !1);
        else {
          if (XE) {
            const mE = this.Nk._parse(this._name);
            if (mE && EE in mE) return void this._setProp(EE, mE[EE], !1)
          }
          this._deleteProp(EE, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const EE = this._saveDebounceMs();
        EE > 0 ? hX(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), EE)) : this._writeNow()
      }
      flush() {
        hX(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !EE) return;
        EE || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Iq.forEach((EE => this.refreshKey(EE))));
        const mE = !EE && !this._storageMigrationInProgress;
        mE || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const XE = !!mE && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && xl.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(XE && this._crossTabFeatureFlagHandlers.forEach((EE => EE())));
        const uE = this._writeEntry(this.Nk, this._name, this.props, Dq);
        "written" === uE && this._rememberCurrentCookieProperties(this.props), "failed" !== uE && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), XE && this._crossTabFeatureFlagHandlers.forEach((EE => EE()))
      }
      _writeNowSplit() {
        const {
          main: EE,
          groups: mE
        } = this._partitionProps(), XE = this._writeEntry(this.Nk, this._name, EE, Dq);
        "written" === XE && this._rememberCurrentCookieProperties(EE), "failed" !== XE && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), qq.forEach((EE => {
          var mE;
          (null === (mE = BD(EE)) || void 0 === mE ? void 0 : mE.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(EE)
        })));
        for (const OE of iD) {
          var uE;
          const EE = mE[OE];
          if (HX(EE) && !(null === (uE = this._slotState[OE]) || void 0 === uE ? void 0 : uE.persisted)) {
            qq.forEach((EE => {
              var mE;
              (null === (mE = BD(EE)) || void 0 === mE ? void 0 : mE.storageGroup) === OE && this._pendingCrossTabFeatureFlagChanges.delete(EE)
            }));
            continue
          }
          const XE = this._writeEntry(IU, this._groupEntryName(OE), EE, OE);
          "failed" !== XE && qq.forEach((EE => {
            const mE = BD(EE);
            (null == mE ? void 0 : mE.storageGroup) !== OE || "written" !== XE && mE.volatile || this._pendingCrossTabFeatureFlagChanges.delete(EE)
          }))
        }
      }
      _partitionProps() {
        const EE = {},
          mE = {
            flags: {},
            surveys: {}
          };
        return wl(this.props, ((XE, uE) => {
          var OE;
          const pE = null === (OE = BD(uE)) || void 0 === OE ? void 0 : OE.storageGroup;
          pE ? mE[pE][uE] = XE : EE[uE] = XE
        })), {
          main: EE,
          groups: mE
        }
      }
      _entryFingerprint(EE, mE) {
        if (mE === Dq) return JSON.stringify(EE) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const XE = {};
        return wl(EE, ((EE, mE) => {
          var uE;
          XE[mE] = (null === (uE = BD(mE)) || void 0 === uE ? void 0 : uE.volatile) ? "__volatile__" : EE
        })), JSON.stringify(XE)
      }
      _writeEntry(EE, mE, XE, uE) {
        const OE = this._slotWriteState(uE);
        if (uE !== Dq && !OE.JF && !hX(OE.fingerprint)) return "skipped";
        let pE;
        try {
          if (pE = this._entryFingerprint(XE, uE), pE === OE.fingerprint) return OE.JF = !1, "skipped"
        } catch (EE) {
          pE = void 0
        }
        return EE._set(mE, XE, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (OE.JF = !1, uE !== Dq && (OE.persisted = !0), hX(pE) || (OE.fingerprint = pE), this._splitStorageEligible && (OE.storageValue = IU._get(mE)), "written") : (this._config.debug && xl.warn(`failed to persist storage entry "${mE}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: EE = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), hX(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Nk._remove(this._name, !1), this.Nk._remove(this._name, !0), !EE && this._ownsSplitStorage)
          for (const mE of iD) IU._remove(this._groupEntryName(mE));
        EE ? delete this._slotState[Dq] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(EE, mE, XE) {
        if (bX(EE)) {
          this.syncCookieProperties(), hX(mE) && (mE = "None"), this._expire_days = hX(XE) ? this._default_expiry : XE;
          let uE = !1;
          if (wl(EE, ((EE, XE) => {
              this.props.hasOwnProperty(XE) && this.props[XE] !== mE || (this._setProp(XE, EE), uE = !0)
            })), uE) return this.save(), !0
        }
        return !1
      }
      register(EE, mE) {
        if (bX(EE)) {
          this.syncCookieProperties(), this._expire_days = hX(mE) ? this._default_expiry : mE;
          let XE = !1;
          if (wl(EE, ((mE, uE) => {
              EE.hasOwnProperty(uE) && (this.props[uE] !== mE || bX(mE) || TX(mE)) && (this._setProp(uE, mE), XE = !0)
            })), XE) return this.save(), !0
        }
        return !1
      }
      unregister(EE) {
        this.syncCookieProperties();
        const mE = "string" == typeof EE ? [EE] : EE;
        let XE = !1;
        for (const uE of mE) uE in this.props && (this._deleteProp(uE), XE = !0);
        XE && this.save()
      }
      update_campaign_params() {
        const EE = null == EX ? void 0 : EX.URL;
        if (EE === this._campaign_params_url) return;
        const mE = kD(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          XE = !HX(Vl(mE));
        return XE && this.register(mE), this._campaign_params_url = EE, XE ? mE : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const EE = null == EX ? void 0 : EX.referrer;
          return EE ? ZD(EE) : {}
        }())
      }
      update_referrer_info() {
        var EE;
        this.register_once({
          $referrer: Eq(),
          $referring_domain: (null == EX ? void 0 : EX.referrer) && (null === (EE = ND(EX.referrer)) || void 0 === EE ? void 0 : EE.host) || tD
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const EE = mq(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Hm]: this._storesIdentityInCookie ? {
            r: Uq(EE.r),
            u: EE.u ? Uq(EE.u) : void 0
          } : EE
        }, void 0)
      }
      get_initial_props() {
        const EE = {};
        wl([bm, ym], (mE => {
          const XE = this.props[mE];
          XE && wl(XE, (function(mE, XE) {
            EE["$initial_" + eX(XE)] = mE
          }))
        }));
        const mE = this.props[Hm];
        if (mE) {
          const XE = function(EE) {
            const mE = Xq(EE, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              XE = {};
            return wl(mE, (function(EE, mE) {
              XE[`$initial_${eX(mE)}`] = EE
            })), XE
          }(mE, this._config.disable_capture_url_hashes);
          Gl(EE, XE)
        }
        return EE
      }
      safe_merge(EE) {
        return wl(this.props, (function(mE, XE) {
          XE in EE || (EE[XE] = mE)
        })), EE
      }
      update_config(EE, mE, XE) {
        const uE = EE.persistence !== mE.persistence,
          OE = !((EE, mE) => {
            if (EE.length !== mE.length) return !1;
            const XE = [...EE].sort(),
              uE = [...mE].sort();
            return XE.every(((EE, mE) => EE === uE[mE]))
          })(EE.cookie_persisted_properties || [], mE.cookie_persisted_properties || []),
          pE = uE || OE,
          lE = EE.cookieWinsOnConflict !== mE.cookieWinsOnConflict,
          UE = EE.disable_persistence || !!XE,
          DE = !!this._disabled && !UE;
        UE || this._syncCookieProperties(mE, DE), this._config = EE, !UE && (uE || OE || lE) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(JO(JO({}, EE), {}, {
          cookie_persisted_properties: mE.cookie_persisted_properties
        }), DE));
        const qE = pE || lE ? this._buildStorage(EE) : this.Nk;
        this._truncateExistingPersonInfoForCookie();
        const CE = this._resolveSplitStorage(EE),
          IE = pE || CE !== this._splitStorage,
          cE = !UE && (IE || EE.cross_subdomain_cookie !== this._cross_subdomain || EE.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(DE);
        this._storageMigrationInProgress = IE;
        try {
          if (this._default_expiry = this._expire_days = EE.cookie_expiration, this.set_disabled(UE), this.set_cross_subdomain(EE.cross_subdomain_cookie), this.set_secure(EE.secure_cookie), IE) {
            const EE = this.props;
            this.clear(), this.Nk = qE, this._splitStorage = CE, this.props = EE, this.save()
          } else lE && (this.Nk = qE, UE || (delete this._slotState[Dq], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, cE && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const EE = this.props[Hm];
        if (!this._storesIdentityInCookie || !bX(EE) || "string" != typeof EE.r) return;
        const mE = Uq(EE.r),
          XE = "string" == typeof EE.u ? Uq(EE.u) : EE.u;
        mE === EE.r && XE === EE.u || this._setProp(Hm, JO(JO({}, EE), {}, {
          r: mE,
          u: XE
        }))
      }
      set_disabled(EE) {
        this._disabled = EE, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(EE) {
        EE !== this._cross_subdomain && (this._cross_subdomain = EE, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(EE) {
        EE !== this._secure && (this._secure = EE, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(EE, mE) {
        const XE = this.props.__timers || {};
        XE[EE] = mE, this._setProp(BE, XE), this.save()
      }
      remove_event_timer(EE) {
        const mE = this.props.__timers || {},
          XE = mE[EE];
        return hX(XE) || (delete mE[EE], this._setProp(BE, mE), this.save()), XE
      }
      get_property(EE) {
        return this.props[EE]
      }
      set_property(EE, mE) {
        this._setProp(EE, mE), this.save()
      }
      _setProp(EE, mE) {
        let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var uE;
        const OE = this.props[EE];
        this.props[EE] = mE, XE && ("distinct_id" !== EE && "$user_state" !== EE || OE === mE || (this._localIdentityChangePending = !0), cq(EE) && !Lq(OE, mE) && this._metaIdentifierChangePending.add(EE), this._markPendingCrossTabFeatureFlagChanges(EE, OE, mE), (null === (uE = BD(EE)) || void 0 === uE ? void 0 : uE.volatile) || this._markGroupDirty(EE))
      }
      _deleteProp(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[EE], mE && (Cq(EE) && this._setCrossTabFeatureFlagChangesPending(EE, !0), cq(EE) && this._metaIdentifierChangePending.add(EE), this._markGroupDirty(EE))
      }
      _markGroupDirty(EE) {
        var mE;
        const XE = null === (mE = BD(EE)) || void 0 === mE ? void 0 : mE.storageGroup;
        XE && (this._slotWriteState(XE).JF = !0)
      }
      _slotWriteState(EE) {
        return this._slotState[EE] || (this._slotState[EE] = {})
      }
    };
    const Pq = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      oq = "events",
      Jq = "cancelEvents",
      Tq = "popover",
      yq = "api",
      bq = "widget",
      Hq = "survey shown",
      hq = "survey dismissed",
      jq = "survey sent",
      zq = "$survey_id",
      Qq = "$survey_iteration",
      Sq = "$survey_last_seen_date",
      iq = "popover",
      sq = "inline";

    function Rq(EE) {
      let mE = !0;
      return {
        dispose() {
          if (mE) {
            mE = !1;
            const XE = EE();
            XE && yX(XE.then) && XE.then(void 0, (() => {}))
          }
        }
      }
    }
    const Bq = "product tour shown",
      fq = "$product_tour_last_seen_date",
      Kq = "$product_tour_type",
      gq = Nl("[RateLimiter]");
    var Wq = class {
      constructor(EE) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = EE => {
          const mE = EE.text;
          if (mE && mE.length) try {
            (JSON.parse(mE).quota_limited || []).forEach((EE => {
              gq.info(`${EE||"events"} is quota limited.`), this.serverLimits[EE] = (new Date).getTime() + 6e4
            }))
          } catch (EE) {
            return void gq.warn(`could not rate limit - continuing. Error: "${null==EE?void 0:EE.message}"`, {
              text: mE
            })
          }
        }, this.instance = EE, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var EE;
        return (null === (EE = this.instance.config.rate_limiting) || void 0 === EE ? void 0 : EE.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var EE;
        return Math.max((null === (EE = this.instance.config.rate_limiting) || void 0 === EE ? void 0 : EE.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var mE, XE, uE;
        const {
          captureEventsBurstLimit: OE,
          captureEventsPerSecond: pE
        } = this, lE = (new Date).getTime(), UE = null !== (mE = null === (XE = this.instance.persistence) || void 0 === XE ? void 0 : XE.get_property("$capture_rate_limit")) && void 0 !== mE ? mE : {
          tokens: OE,
          last: lE
        };
        UE.tokens += (lE - UE.last) / 1e3 * pE, UE.last = lE, UE.tokens > OE && (UE.tokens = OE);
        const DE = 1 > UE.tokens;
        if (DE || EE || (UE.tokens = Math.max(0, UE.tokens - 1)), DE && !EE) {
          const EE = (iX(UE.dropped) ? UE.dropped : 0) + 1;
          UE.dropped = EE, !this.lastEventRateLimited && this._captureWarning(EE) && (UE.dropped = 0)
        }
        return this.lastEventRateLimited = DE, null === (uE = this.instance.persistence) || void 0 === uE || uE.set_property("$capture_rate_limit", UE), {
          isRateLimited: DE,
          remainingTokens: UE.tokens
        }
      }
      _isPropertyAllowed(EE) {
        const mE = this.instance.config.property_denylist;
        return !TX(mE) || !mE.includes(EE)
      }
      _triggeringPage() {
        var EE;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == mX ? void 0 : mX.pathname)) return `${null!==(EE=mX.origin)&&void 0!==EE?EE:""}${mX.pathname}`
      }
      _captureWarning(EE) {
        var mE, XE;
        const {
          captureEventsBurstLimit: uE,
          captureEventsPerSecond: OE
        } = this, pE = this._triggeringPage(), lE = this._isPropertyAllowed("$session_id") ? null === (mE = (XE = this.instance).get_session_id) || void 0 === mE ? void 0 : mE.call(XE) : void 0, UE = [`${EE} event(s) dropped since the last warning`, pE ? `triggered on ${pE}` : void 0, lE ? `session ${lE}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${UE}. Config is set to ${OE} events per second and ${uE} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(EE) {
        const mE = this.serverLimits[EE || "events"] || !1;
        return !1 !== mE && (new Date).getTime() < mE
      }
    };
    const xq = Nl("[RemoteConfig]");
    var Nq = class {
      constructor(EE) {
        this._instance = EE
      }
      get remoteConfig() {
        var EE;
        return null === (EE = DX._POSTHOG_REMOTE_CONFIG) || void 0 === EE || null === (EE = EE[this._instance.config.token]) || void 0 === EE ? void 0 : EE.config
      }
      _loadRemoteConfigJs(EE) {
        var mE, XE, uE;
        (null === (mE = DX.__PosthogExtensions__) || void 0 === mE ? void 0 : mE.loadExternalDependency) ? null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (uE = XE.loadExternalDependency) || void 0 === uE || uE.call(XE, this._instance, "remote-config", (() => EE(this.remoteConfig))): EE()
      }
      _loadRemoteConfigJSON(EE) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: EE
        })
      }
      load() {
        try {
          if (this.remoteConfig) return xq.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void xq.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((EE => {
            if (!EE) return xq.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((EE => {
              this._onRemoteConfig(EE.json, EE)
            }));
            this._onRemoteConfig(EE)
          }))
        } catch (uE) {
          xq.error("Error loading remote config", uE), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(EE, mE) {
        !EE && mE && (0 === mE.statusCode ? mE.error || xq.warn("Failed to fetch remote config from PostHog.") : xq.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(EE ? {
            ok: !0,
            config: EE
          } : {
            ok: !1
          })
        } catch (EE) {
          xq.error("Error applying remote config", EE)
        }
        if (!1 !== (null == EE ? void 0 : EE.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var XE;
          null === (XE = this._instance.featureFlags) || void 0 === XE || XE.ensureFlagsLoaded()
        } catch (EE) {
          xq.error("Error loading feature flags", EE)
        }
      }
    };
    var Fq = Uint8Array,
      wq = Uint16Array,
      Gq = Uint32Array,
      vq = new Fq([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      nq = new Fq([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Vq = new Fq([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Yq = function(EE, mE) {
        for (var XE = new wq(31), uE = 0; 31 > uE; ++uE) XE[uE] = mE += 1 << EE[uE - 1];
        var OE = new Gq(XE[30]);
        for (uE = 1; 30 > uE; ++uE)
          for (var pE = XE[uE]; XE[uE + 1] > pE; ++pE) OE[pE] = pE - XE[uE] << 5 | uE;
        return [XE, OE]
      },
      kq = Yq(vq, 2),
      rq = kq[1];
    kq[0][28] = 258, rq[258] = 28;
    for (var Zq = Yq(nq, 0)[1], dq = new wq(32768), aq = 0; 32768 > aq; ++aq) {
      var tq = (43690 & aq) >>> 1 | (21845 & aq) << 1;
      dq[aq] = ((65280 & (tq = (61680 & (tq = (52428 & tq) >>> 2 | (13107 & tq) << 2)) >>> 4 | (3855 & tq) << 4)) >>> 8 | (255 & tq) << 8) >>> 1
    }
    var EC = function(EE, mE, XE) {
        for (var uE = EE.length, OE = 0, pE = new wq(mE); uE > OE; ++OE) ++pE[EE[OE] - 1];
        var lE, UE = new wq(mE);
        for (OE = 0; mE > OE; ++OE) UE[OE] = UE[OE - 1] + pE[OE - 1] << 1;
        if (XE) {
          lE = new wq(1 << mE);
          var DE = 15 - mE;
          for (OE = 0; uE > OE; ++OE)
            if (EE[OE])
              for (var qE = OE << 4 | EE[OE], CE = mE - EE[OE], IE = UE[EE[OE] - 1]++ << CE, cE = IE | (1 << CE) - 1; cE >= IE; ++IE) lE[dq[IE] >>> DE] = qE
        } else
          for (lE = new wq(uE), OE = 0; uE > OE; ++OE) lE[OE] = dq[UE[EE[OE] - 1]++] >>> 15 - EE[OE];
        return lE
      },
      mC = new Fq(288);
    for (aq = 0; 144 > aq; ++aq) mC[aq] = 8;
    for (aq = 144; 256 > aq; ++aq) mC[aq] = 9;
    for (aq = 256; 280 > aq; ++aq) mC[aq] = 7;
    for (aq = 280; 288 > aq; ++aq) mC[aq] = 8;
    var XC = new Fq(32);
    for (aq = 0; 32 > aq; ++aq) XC[aq] = 5;
    var uC = EC(mC, 9, 0),
      OC = EC(XC, 5, 0),
      pC = function(EE) {
        return (EE / 8 | 0) + (7 & EE && 1)
      },
      lC = function(EE, mE, XE) {
        (null == mE || 0 > mE) && (mE = 0), (null == XE || XE > EE.length) && (XE = EE.length);
        var uE = new(EE instanceof wq ? wq : EE instanceof Gq ? Gq : Fq)(XE - mE);
        return uE.set(EE.subarray(mE, XE)), uE
      },
      UC = function(EE, mE, XE) {
        var uE = mE / 8 | 0;
        EE[uE] |= XE <<= 7 & mE, EE[uE + 1] |= XE >>> 8
      },
      DC = function(EE, mE, XE) {
        var uE = mE / 8 | 0;
        EE[uE] |= XE <<= 7 & mE, EE[uE + 1] |= XE >>> 8, EE[uE + 2] |= XE >>> 16
      },
      qC = function(EE, mE) {
        for (var XE = [], uE = 0; EE.length > uE; ++uE) EE[uE] && XE.push({
          s: uE,
          f: EE[uE]
        });
        var OE = XE.length,
          pE = XE.slice();
        if (!OE) return [new Fq(0), 0];
        if (1 == OE) {
          var lE = new Fq(XE[0].s + 1);
          return lE[XE[0].s] = 1, [lE, 1]
        }
        XE.sort((function(EE, mE) {
          return EE.f - mE.f
        })), XE.push({
          s: -1,
          f: 25001
        });
        var UE = XE[0],
          DE = XE[1],
          qE = 0,
          CE = 1,
          IE = 2;
        for (XE[0] = {
            s: -1,
            f: UE.f + DE.f,
            l: UE,
            r: DE
          }; CE != OE - 1;) UE = XE[XE[IE].f > XE[qE].f ? qE++ : IE++], DE = XE[qE != CE && XE[IE].f > XE[qE].f ? qE++ : IE++], XE[CE++] = {
          s: -1,
          f: UE.f + DE.f,
          l: UE,
          r: DE
        };
        var cE = pE[0].s;
        for (uE = 1; OE > uE; ++uE) pE[uE].s > cE && (cE = pE[uE].s);
        var LE = new wq(cE + 1),
          ME = CC(XE[CE - 1], LE, 0);
        if (ME > mE) {
          uE = 0;
          var eE = 0,
            AE = ME - mE,
            PE = 1 << AE;
          for (pE.sort((function(EE, mE) {
              return LE[mE.s] - LE[EE.s] || EE.f - mE.f
            })); OE > uE; ++uE) {
            var oE = pE[uE].s;
            if (mE >= LE[oE]) break;
            eE += PE - (1 << ME - LE[oE]), LE[oE] = mE
          }
          for (eE >>>= AE; eE > 0;) {
            var JE = pE[uE].s;
            mE > LE[JE] ? eE -= 1 << mE - LE[JE]++ - 1 : ++uE
          }
          for (; uE >= 0 && eE; --uE) {
            var TE = pE[uE].s;
            LE[TE] == mE && (--LE[TE], ++eE)
          }
          ME = mE
        }
        return [new Fq(LE), ME]
      },
      CC = function(EE, mE, XE) {
        return -1 == EE.s ? Math.max(CC(EE.l, mE, XE + 1), CC(EE.r, mE, XE + 1)) : mE[EE.s] = XE
      },
      IC = function(EE) {
        for (var mE = EE.length; mE && !EE[--mE];);
        for (var XE = new wq(++mE), uE = 0, OE = EE[0], pE = 1, lE = function(EE) {
            XE[uE++] = EE
          }, UE = 1; mE >= UE; ++UE)
          if (EE[UE] == OE && UE != mE) ++pE;
          else {
            if (!OE && pE > 2) {
              for (; pE > 138; pE -= 138) lE(32754);
              pE > 2 && (lE(pE > 10 ? pE - 11 << 5 | 28690 : pE - 3 << 5 | 12305), pE = 0)
            } else if (pE > 3) {
              for (lE(OE), --pE; pE > 6; pE -= 6) lE(8304);
              pE > 2 && (lE(pE - 3 << 5 | 8208), pE = 0)
            }
            for (; pE--;) lE(OE);
            pE = 1, OE = EE[UE]
          } return [XE.subarray(0, uE), mE]
      },
      cC = function(EE, mE) {
        for (var XE = 0, uE = 0; mE.length > uE; ++uE) XE += EE[uE] * mE[uE];
        return XE
      },
      LC = function(EE, mE, XE) {
        var uE = XE.length,
          OE = pC(mE + 2);
        EE[OE] = 255 & uE, EE[OE + 1] = uE >>> 8, EE[OE + 2] = 255 ^ EE[OE], EE[OE + 3] = 255 ^ EE[OE + 1];
        for (var pE = 0; uE > pE; ++pE) EE[OE + pE + 4] = XE[pE];
        return 8 * (OE + 4 + uE)
      },
      MC = function(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
        UC(mE, CE++, XE), ++OE[256];
        for (var IE = qC(OE, 15), cE = IE[0], LE = IE[1], ME = qC(pE, 15), eE = ME[0], AE = ME[1], PE = IC(cE), oE = PE[0], JE = PE[1], TE = IC(eE), yE = TE[0], bE = TE[1], HE = new wq(19), hE = 0; oE.length > hE; ++hE) HE[31 & oE[hE]]++;
        for (hE = 0; yE.length > hE; ++hE) HE[31 & yE[hE]]++;
        for (var jE = qC(HE, 7), zE = jE[0], QE = jE[1], SE = 19; SE > 4 && !zE[Vq[SE - 1]]; --SE);
        var iE, sE, RE, BE, fE = qE + 5 << 3,
          KE = cC(OE, mC) + cC(pE, XC) + lE,
          gE = cC(OE, cE) + cC(pE, eE) + lE + 14 + 3 * SE + cC(HE, zE) + (2 * HE[16] + 3 * HE[17] + 7 * HE[18]);
        if (KE >= fE && gE >= fE) return LC(mE, CE, EE.subarray(DE, DE + qE));
        if (UC(mE, CE, 1 + (KE > gE)), CE += 2, KE > gE) {
          iE = EC(cE, LE, 0), sE = cE, RE = EC(eE, AE, 0), BE = eE;
          var WE = EC(zE, QE, 0);
          for (UC(mE, CE, JE - 257), UC(mE, CE + 5, bE - 1), UC(mE, CE + 10, SE - 4), CE += 14, hE = 0; SE > hE; ++hE) UC(mE, CE + 3 * hE, zE[Vq[hE]]);
          CE += 3 * SE;
          for (var xE = [oE, yE], NE = 0; 2 > NE; ++NE) {
            var FE = xE[NE];
            for (hE = 0; FE.length > hE; ++hE) UC(mE, CE, WE[wE = 31 & FE[hE]]), CE += zE[wE], wE > 15 && (UC(mE, CE, FE[hE] >>> 5 & 127), CE += FE[hE] >>> 12)
          }
        } else iE = uC, sE = mC, RE = OC, BE = XC;
        for (hE = 0; UE > hE; ++hE)
          if (uE[hE] > 255) {
            var wE;
            DC(mE, CE, iE[257 + (wE = uE[hE] >>> 18 & 31)]), CE += sE[wE + 257], wE > 7 && (UC(mE, CE, uE[hE] >>> 23 & 31), CE += vq[wE]);
            var GE = 31 & uE[hE];
            DC(mE, CE, RE[GE]), CE += BE[GE], GE > 3 && (DC(mE, CE, uE[hE] >>> 5 & 8191), CE += nq[GE])
          } else DC(mE, CE, iE[uE[hE]]), CE += sE[uE[hE]];
        return DC(mE, CE, iE[256]), CE + sE[256]
      },
      eC = new Gq([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      AC = (new Fq(0), function() {
        for (var EE = new Gq(256), mE = 0; 256 > mE; ++mE) {
          for (var XE = mE, uE = 9; --uE;) XE = (1 & XE && 3988292384) ^ XE >>> 1;
          EE[mE] = XE
        }
        return EE
      }()),
      PC = function(EE, mE, XE) {
        for (; XE; ++mE) EE[mE] = XE, XE >>>= 8
      };
    const oC = !!uX || !!XX,
      JC = new WeakMap,
      TC = "text/plain";
    let yC = 0,
      bC = !1;
    const HC = (EE, mE) => {
        const [XE, uE] = EE.split("#"), [OE, pE] = XE.split("?");
        if (!pE) return EE;
        const lE = pE.split("&").filter((EE => EE.split("=")[0] !== mE)).join("&");
        return `${OE}${lE?`?${lE}`:""}${uE?`#${uE}`:""}`
      },
      hC = function(EE, mE) {
        let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var uE;
        const [OE, pE] = EE.split("?"), lE = JO({}, mE), UE = null !== (uE = null == pE ? void 0 : pE.split("&").map((EE => {
          var mE;
          const [uE, OE] = EE.split("="), pE = XE && null !== (mE = lE[uE]) && void 0 !== mE ? mE : OE;
          return delete lE[uE], `${uE}=${pE}`
        }))) && void 0 !== uE ? uE : [], DE = function(EE) {
          let mE, XE, uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const OE = [];
          return wl(EE, (function(EE, uE) {
            hX(EE) || hX(uE) || "undefined" === uE || (mE = encodeURIComponent((EE => EE instanceof File)(EE) ? EE.name : EE.toString()), XE = encodeURIComponent(uE), OE[OE.length] = XE + "=" + mE)
          })), OE.join(uE)
        }(lE);
        return DE && UE.push(DE), UE.length > 0 ? `${OE}?${UE.join("&")}` : OE
      },
      jC = EE => {
        if (EE._encodedBody) return EE._encodedBody;
        const {
          data: mE,
          compression: XE
        } = EE;
        if (!mE) return;
        if (XE === Pq.GZipJS) {
          const EE = function(EE, mE) {
            void 0 === mE && (mE = {});
            var XE = function() {
                var EE = 4294967295;
                return {
                  p(mE) {
                    for (var XE = EE, uE = 0; mE.length > uE; ++uE) XE = AC[255 & XE ^ mE[uE]] ^ XE >>> 8;
                    EE = XE
                  },
                  d: () => 4294967295 ^ EE
                }
              }(),
              uE = EE.length;
            XE.p(EE);
            var OE, pE, lE, UE, DE = (UE = 10 + ((OE = mE).filename && OE.filename.length + 1 || 0), function(EE, mE, XE, uE, OE, pE) {
                var lE = EE.length,
                  UE = new Fq(uE + lE + 5 * (1 + Math.floor(lE / 7e3)) + 8),
                  DE = UE.subarray(uE, UE.length - 8),
                  qE = 0;
                if (!mE || 8 > lE)
                  for (var CE = 0; lE >= CE; CE += 65535) {
                    var IE = CE + 65535;
                    lE > IE ? qE = LC(DE, qE, EE.subarray(CE, IE)) : (DE[CE] = pE, qE = LC(DE, qE, EE.subarray(CE, lE)))
                  } else {
                    for (var cE = eC[mE - 1], LE = cE >>> 13, ME = 8191 & cE, eE = (1 << XE) - 1, AE = new wq(32768), PE = new wq(eE + 1), oE = Math.ceil(XE / 3), JE = 2 * oE, TE = function(mE) {
                        return (EE[mE] ^ EE[mE + 1] << oE ^ EE[mE + 2] << JE) & eE
                      }, yE = new Gq(25e3), bE = new wq(288), HE = new wq(32), hE = 0, jE = 0, zE = (CE = 0, 0), QE = 0, SE = 0; lE > CE; ++CE) {
                      var iE = TE(CE),
                        sE = 32767 & CE,
                        RE = PE[iE];
                      if (AE[sE] = RE, PE[iE] = sE, CE >= QE) {
                        var BE = lE - CE;
                        if ((hE > 7e3 || zE > 24576) && BE > 423) {
                          qE = MC(EE, DE, 0, yE, bE, HE, jE, zE, SE, CE - SE, qE), zE = hE = jE = 0, SE = CE;
                          for (var fE = 0; 286 > fE; ++fE) bE[fE] = 0;
                          for (fE = 0; 30 > fE; ++fE) HE[fE] = 0
                        }
                        var KE = 2,
                          gE = 0,
                          WE = ME,
                          xE = sE - RE & 32767;
                        if (BE > 2 && iE == TE(CE - xE))
                          for (var NE = Math.min(LE, BE) - 1, FE = Math.min(32767, CE), wE = Math.min(258, BE); FE >= xE && --WE && sE != RE;) {
                            if (EE[CE + KE] == EE[CE + KE - xE]) {
                              for (var GE = 0; wE > GE && EE[CE + GE] == EE[CE + GE - xE]; ++GE);
                              if (GE > KE) {
                                if (KE = GE, gE = xE, GE > NE) break;
                                var vE = Math.min(xE, GE - 2),
                                  nE = 0;
                                for (fE = 0; vE > fE; ++fE) {
                                  var VE = CE - xE + fE + 32768 & 32767,
                                    YE = VE - AE[VE] + 32768 & 32767;
                                  YE > nE && (nE = YE, RE = VE)
                                }
                              }
                            }
                            xE += (sE = RE) - (RE = AE[sE]) + 32768 & 32767
                          }
                        if (gE) {
                          yE[zE++] = 268435456 | rq[KE] << 18 | Zq[gE];
                          var kE = 31 & rq[KE],
                            rE = 31 & Zq[gE];
                          jE += vq[kE] + nq[rE], ++bE[257 + kE], ++HE[rE], QE = CE + KE, ++hE
                        } else yE[zE++] = EE[CE], ++bE[EE[CE]]
                      }
                    }
                    qE = MC(EE, DE, pE, yE, bE, HE, jE, zE, SE, CE - SE, qE)
                  }
                return lC(UE, 0, uE + pC(qE) + 8)
              }(pE = EE, null == (lE = mE).level ? 6 : lE.level, null == lE.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(pE.length)))) : 12 + lE.mem, UE, 0, !0)),
              qE = DE.length;
            return function(EE, mE) {
              var XE = mE.filename;
              if (EE[0] = 31, EE[1] = 139, EE[2] = 8, EE[8] = 2 > mE.level ? 4 : 9 == mE.level ? 2 : 0, EE[9] = 3, 0 != mE.mtime && PC(EE, 4, Math.floor(new Date(mE.mtime || Date.now()) / 1e3)), XE) {
                EE[3] = 8;
                for (var uE = 0; XE.length >= uE; ++uE) EE[uE + 10] = XE.charCodeAt(uE)
              }
            }(DE, mE), PC(DE, qE - 8, XE.d()), PC(DE, qE - 4, uE), DE
          }(function(EE) {
            var mE = EE.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(EE);
            for (var XE = new Fq(EE.length + (EE.length >>> 1)), uE = 0, OE = function(EE) {
                XE[uE++] = EE
              }, pE = 0; mE > pE; ++pE) {
              if (uE + 5 > XE.length) {
                var lE = new Fq(uE + 8 + (mE - pE << 1));
                lE.set(XE), XE = lE
              }
              var UE = EE.charCodeAt(pE);
              128 > UE ? OE(UE) : 2048 > UE ? (OE(192 | UE >>> 6), OE(128 | 63 & UE)) : UE > 55295 && 57344 > UE ? (OE(240 | (UE = 65536 + (1047552 & UE) | 1023 & EE.charCodeAt(++pE)) >>> 18), OE(128 | UE >>> 12 & 63), OE(128 | UE >>> 6 & 63), OE(128 | 63 & UE)) : (OE(224 | UE >>> 12), OE(128 | UE >>> 6 & 63), OE(128 | 63 & UE))
            }
            return lC(XE, 0, uE)
          }(xD(mE)), {
            mtime: 0
          });
          return {
            contentType: TC,
            body: EE.buffer.slice(EE.byteOffset, EE.byteOffset + EE.byteLength),
            estimatedSize: EE.byteLength
          }
        }
        if (XE === Pq.Base64) {
          const EE = function(EE) {
              return EE ? btoa(encodeURIComponent(EE).replace(/%([0-9A-F]{2})/g, ((EE, mE) => String.fromCharCode(parseInt(mE, 16))))) : EE
            }(xD(mE)),
            XE = (EE => "data=" + encodeURIComponent("string" == typeof EE ? EE : xD(EE)))(EE);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: XE,
            estimatedSize: new Blob([XE]).size
          }
        }
        const uE = xD(mE);
        return {
          contentType: "application/json",
          body: uE,
          estimatedSize: new Blob([uE]).size
        }
      },
      zC = EE => {
        const mE = () => "sendBeacon" === EE.transport ? {
          url: hC(EE.url, {
            compression: Pq.Base64
          }),
          encodedBody: jC(JO(JO({}, EE), {}, {
            compression: Pq.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: HC(EE.url, "compression"),
          encodedBody: jC(JO(JO({}, EE), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let XE;
        try {
          XE = jC(EE)
        } catch (XE) {
          if (Tp(EE.compression, FD(EE.url, "compression"))) return xl.error("Failed to gzip request body, sending uncompressed payload", XE), mE();
          throw XE
        }
        return XE && Tp(EE.compression, FD(EE.url, "compression")) && !((uE = XE.body) instanceof ArrayBuffer ? Jp(new Uint8Array(uE)) : ArrayBuffer.isView(uE) && Jp(new Uint8Array(uE.buffer, uE.byteOffset, uE.byteLength))) ? (bC = !0, mE()) : {
          url: EE.url,
          encodedBody: XE
        };
        var uE
      },
      QC = EE => {
        try {
          return zC(EE)
        } catch (pE) {
          var mE;
          return xl.error(pE), void(null === (mE = EE.callback) || void 0 === mE || mE.call(EE, {
            statusCode: 0,
            error: pE
          }))
        }
      },
      SC = function() {
        var EE = nX((function*(EE) {
          const mE = yield function(EE) {
            return zp.apply(this, arguments)
          }(xD(EE.data), pE.DEBUG, {
            rethrow: !0
          });
          if (!mE) return EE;
          const XE = yield mE.arrayBuffer();
          return JO(JO({}, EE), {}, {
            _encodedBody: {
              contentType: TC,
              body: XE,
              estimatedSize: XE.byteLength
            }
          })
        }));
        return function(mE) {
          return EE.apply(this, arguments)
        }
      }(),
      iC = /Failed to fetch|NetworkError|Load failed/i,
      sC = EE => "TypeError" === (null == EE ? void 0 : EE.name) && iC.test((null == EE ? void 0 : EE.message) || ""),
      RC = EE => {
        try {
          const mE = function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof EE || !EE) return;
            const XE = EE.trim(),
              uE = /^\d+\s*,/.test(XE) ? XE.slice(0, XE.indexOf(",")).trim() : XE;
            if (/^\d+$/.test(uE)) {
              const EE = 1e3 * Math.min(Number(uE), 300);
              return EE > 0 ? EE : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(uE)) return;
            const OE = /^\w{3} \w{3} /.test(uE) ? uE + " GMT" : uE,
              pE = Date.parse(OE) - mE;
            return Number.isFinite(pE) && pE > 0 ? Math.min(pE, lO) : void 0
          }(EE());
          return hX(mE) ? void 0 : Math.min(mE, 3e4)
        } catch (EE) {
          return
        }
      },
      BC = EE => {
        const mE = QC(EE);
        if (!mE) return;
        const XE = new uX;
        JC.set(XE, !0);
        const {
          url: uE,
          encodedBody: OE
        } = mE;
        XE.open(EE.method || "GET", uE, !0);
        const {
          contentType: pE,
          body: lE
        } = null != OE ? OE : {};
        wl(EE.headers, (function(EE, mE) {
          XE.setRequestHeader(mE, EE)
        })), pE && XE.setRequestHeader("Content-Type", pE), EE.timeout && (XE.timeout = EE.timeout), XE.onreadystatechange = () => {
          if (4 === XE.readyState) {
            var mE;
            const uE = {
              statusCode: XE.status,
              text: XE.responseText
            };
            if (200 === XE.status) try {
              uE.json = JSON.parse(XE.responseText)
            } catch (EE) {}
            null === (mE = EE.callback) || void 0 === mE || mE.call(EE, uE, RC((() => XE.getResponseHeader("Retry-After"))))
          }
        }, XE.send(lE)
      },
      fC = EE => {
        const mE = QC(EE);
        if (!mE) return;
        const {
          url: XE,
          encodedBody: uE
        } = mE, {
          contentType: OE,
          body: pE,
          estimatedSize: lE
        } = null != uE ? uE : {}, UE = new Headers;
        wl(EE.headers, (function(EE, mE) {
          UE.append(mE, EE)
        })), OE && UE.append("Content-Type", OE);
        let DE = null,
          qE = !1;
        if (OX) {
          const mE = new OX;
          DE = {
            signal: mE.signal,
            timeout: setTimeout((() => {
              qE = !0;
              try {
                mE.abort(CO("AbortError", "PostHog request timed out" + ((XE = EE.timeout) ? ` after ${XE}ms` : "")))
              } catch (EE) {
                IE(EE)
              }
              var XE
            }), EE.timeout)
          }
        }
        let CE = !1;
        const IE = mE => {
          var XE;
          CE || (CE = !0, qE && "AbortError" === (null == mE ? void 0 : mE.name) || sC(mE) ? xl.warn(mE) : xl.error(mE), null === (XE = EE.callback) || void 0 === XE || XE.call(EE, {
            statusCode: 0,
            error: mE
          }))
        };
        let cE = 0;
        const LE = () => {
          yC -= cE, cE = 0, DE && clearTimeout(DE.timeout)
        };
        try {
          const mE = JO({
              method: (null == EE ? void 0 : EE.method) || "GET",
              headers: UE,
              referrerPolicy: "strict-origin",
              body: pE,
              signal: null == DE ? void 0 : DE.signal
            }, EE.fetchOptions),
            uE = null != lE ? lE : hX(pE) ? 0 : void 0;
          mE.keepalive = "POST" === mE.method && !EE._keepaliveDisabled && !1 !== mE.keepalive && mE.body === pE && !hX(uE) && uE >= 0 && 52428.8 > yC + uE, mE.keepalive && (cE = uE, yC += cE), XX(XE, mE).then((mE => mE.text().then((XE => {
            var uE;
            if (CE) return;
            const OE = {
              statusCode: mE.status,
              text: XE
            };
            if (200 === mE.status) try {
              OE.json = JSON.parse(XE)
            } catch (EE) {
              xl.error(EE)
            }
            CE = !0, LE(), null === (uE = EE.callback) || void 0 === uE || uE.call(EE, OE, RC((() => mE.headers.get("Retry-After"))))
          })))).catch((EE => {
            LE(), IE(EE)
          })).finally(LE)
        } catch (EE) {
          LE(), IE(EE)
        }
      },
      KC = EE => {
        try {
          var mE;
          const {
            url: XE,
            encodedBody: uE
          } = zC(EE), {
            contentType: OE,
            body: pE,
            estimatedSize: lE
          } = null != uE ? uE : {};
          if (!pE) return;
          const UE = pE instanceof Blob ? pE : new Blob([pE], {
            type: OE
          });
          if (tm.sendBeacon(XE, UE)) return;
          const DE = TX(EE.data) ? EE.data : null === (mE = EE.data) || void 0 === mE ? void 0 : mE.batch;
          if (TX(DE) && DE.length > 1 && (null != lE ? lE : 0) > 16384) {
            const mE = Math.ceil(DE.length / 2),
              XE = mE => TX(EE.data) ? mE : JO(JO({}, EE.data), {}, {
                batch: mE
              });
            return KC(JO(JO({}, EE), {}, {
              data: XE(DE.slice(0, mE))
            })), void KC(JO(JO({}, EE), {}, {
              data: XE(DE.slice(mE))
            }))
          }
          xl.warn(`Beacon of ~${null!=lE?lE:0} bytes was rejected by the browser, falling back to ${XX?"fetch":"XHR"}`), XX ? fC(JO(JO({}, EE), {}, {
            _keepaliveDisabled: !0
          })) : BC(EE)
        } catch (EE) {
          xl.warn("Beacon send failed", EE)
        }
      },
      gC = (EE, mE, XE, uE) => {
        const OE = "query" === uE ? "POST" === mE ? "sent_at" : "_" : void 0;
        return hC(XE === Pq.GZipJS ? HC(EE, "compression") : EE, JO(JO({}, OE ? {
          [OE]: Date.now().toString()
        } : {}), XE === Pq.GZipJS ? {} : {
          compression: XE
        }))
      },
      WC = (() => {
        const EE = [];
        return XX && EE.push({
          transport: "fetch",
          method: fC
        }), uX && EE.push({
          transport: "XHR",
          method: BC
        }), (null == tm ? void 0 : tm.sendBeacon) && EE.push({
          transport: "sendBeacon",
          method: KC
        }), EE
      })();
    let xC = !oC && -1 === (null == lX ? void 0 : lX.indexOf("MSIE")) && -1 === (null == lX ? void 0 : lX.indexOf("Mozilla"));

    function NC(EE, mE, XE) {
      var uE, OE, pE;
      XE && (mE = JO(JO({}, mE), {}, {
        callback: EE => XE(EE)
      })), EE.__loaded ? xC ? EE.__request_queue.push(mE) : EE.rateLimiter.isServerRateLimited(mE.batchKey) ? mE.fireCallbackOnDrop && (null === (OE = mE.callback) || void 0 === OE || OE.call(mE, {
        statusCode: 429
      })) : (mE.transport = mE.transport || EE.config.api_transport, mE.headers = JO(JO({}, EE.config.request_headers), mE.headers), mE.compression = "best-available" === mE.compression ? null !== (uE = EE.compression) && void 0 !== uE ? uE : mE.compressionFallback : mE.compression, (hX(EE.config.disable_beacon) ? EE.config.__preview_disable_beacon : EE.config.disable_beacon) && (mE.disableTransport = ["sendBeacon"]), mE.fetchOptions = mE.fetchOptions || EE.config.fetch_options, ((EE, mE) => {
        var XE, uE, OE;
        const pE = JO(JO({}, EE), {}, {
          callback: null != mE ? mE : mE => {
            var XE;
            return null === (XE = EE.callback) || void 0 === XE ? void 0 : XE.call(EE, mE)
          }
        });
        pE.timeout = pE.timeout || 6e4;
        const lE = null !== (XE = pE.transport) && void 0 !== XE ? XE : "fetch";
        "sendBeacon" === lE && hX(pE.compression) && pE.data && (pE.compression = Pq.Base64), "POST" === pE.method && pE.data && ("capture-body" === pE.timestampMode ? pE.data = (EE => {
          var mE, XE;
          const uE = (TX(EE) ? EE : [EE]).map((EE => JO(JO({}, EE), EE.timestamp instanceof Date && !isNaN(EE.timestamp.getTime()) ? {
              timestamp: EE.timestamp.toISOString()
            } : {}))),
            OE = uE[0];
          return {
            api_key: null !== (mE = null == OE || null === (XE = OE.properties) || void 0 === XE ? void 0 : XE.token) && void 0 !== mE ? mE : null == OE ? void 0 : OE.token,
            batch: uE,
            sent_at: (new Date).toISOString()
          }
        })(pE.data) : "body" === pE.timestampMode && (pE.data = function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return TX(EE) ? EE.map((EE => JO(JO({}, EE), {}, {
            sent_at: mE
          }))) : JO(JO({}, EE), {}, {
            sent_at: mE
          })
        }(pE.data))), pE.url = gC(pE.url, pE.method, pE.compression, pE.timestampMode);
        const UE = WC.filter((EE => !pE.disableTransport || !EE.transport || !pE.disableTransport.includes(EE.transport))),
          DE = null !== (uE = null === (OE = function(EE, mE) {
            for (let XE = 0; EE.length > XE; XE++)
              if (mE(EE[XE])) return EE[XE]
          }(UE, (EE => EE.transport === lE))) || void 0 === OE ? void 0 : OE.method) && void 0 !== uE ? uE : UE[0].method;
        if (!DE) throw new Error("No available transport method");
        const qE = EE => {
          try {
            DE(EE)
          } catch (EE) {
            var mE;
            sC(EE) ? xl.warn(EE) : xl.error(EE), null === (mE = pE.callback) || void 0 === mE || mE.call(pE, {
              statusCode: 0,
              error: EE
            })
          }
        };
        "sendBeacon" !== lE && !pE.preferSyncCompression && pE.data && pE.compression === Pq.GZipJS && pX && "undefined" != typeof Promise && !bC ? SC(pE).then((EE => {
          qE(EE)
        })).catch((mE => {
          if (yp(mE)) return bC = !0, void qE(JO(JO({}, pE), {}, {
            compression: void 0,
            url: gC(EE.url, EE.method, void 0, EE.timestampMode)
          }));
          (EE => {
            if (!EE || "object" != typeof EE) return !1;
            const mE = "name" in EE ? String(EE.name) : "";
            return yp(EE) || mE === op
          })(mE) && (bC = !0), qE(pE)
        })) : qE(pE)
      })(mE, ((uE, OE) => {
        var pE, lE, UE;
        EE.rateLimiter.checkForLimiting(uE), 400 > uE.statusCode || null === (pE = (lE = EE.config).on_request_error) || void 0 === pE || pE.call(lE, uE), XE ? XE(uE, OE) : null === (UE = mE.callback) || void 0 === UE || UE.call(mE, uE)
      }))) : mE.fireCallbackOnDrop && (null === (pE = mE.callback) || void 0 === pE || pE.call(mE, {
        statusCode: 0
      }))
    }
    var FC = class {
      constructor(EE, mE) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = rX((null == mE ? void 0 : mE.flush_interval_ms) || 3e3, 250, 5e3, xl.createLogger("flush interval"), 3e3), this._sendRequest = EE
      }
      enqueue(EE) {
        this._queue.push(EE), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const EE = this._queue.length > 0 ? this._formatQueue() : {},
          mE = Object.values(EE);
        [...mE.filter((EE => 0 === EE.url.indexOf("/e"))), ...mE.filter((EE => 0 !== EE.url.indexOf("/e")))].map((EE => {
          this._sendRequestSafely(JO(JO({}, EE), {}, {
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
          const EE = this._formatQueue();
          for (const mE in EE) this._sendRequestSafely(EE[mE])
        }
      }
      _sendRequestSafely(EE, mE) {
        try {
          this._sendRequest(EE, mE)
        } catch (EE) {
          xl.error(EE)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const EE = {},
          mE = {};
        wl(this._queue, (XE => {
          var uE;
          const OE = XE,
            pE = ((OE ? OE.batchKey : null) || OE.url) + (OE.batchGroup ? `:${OE.batchGroup}` : "");
          hX(EE[pE]) && (EE[pE] = JO(JO({}, OE), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), mE[pE] = []), null === (uE = EE[pE].data) || void 0 === uE || uE.push(OE.data), OE.callback && mE[pE].push(OE.callback)
        }));
        for (const XE in mE) {
          const uE = mE[XE];
          uE.length && (EE[XE].callback = EE => {
            for (const mE of uE) mE(EE)
          })
        }
        return this._queue = [], EE
      }
    };
    const wC = ["retriesPerformedSoFar"];
    var GC = class {
        constructor(EE) {
          this._instance = EE, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!hX(dm) && "onLine" in dm.navigator) {
            if (this._areWeOnline = dm.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Zl(dm, "online", this._onlineListener), Zl(dm, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(EE, mE) {
          let {
            retriesPerformedSoFar: XE
          } = EE, uE = Qp(EE, wC);
          sX(XE) && (uE.url = hC(uE.url, {
            retry_count: XE
          })), NC(this._instance, mE ? JO(JO({}, uE), {}, {
            transport: mE
          }) : uE, ((EE, mE) => {
            var OE;
            if (200 !== EE.statusCode && (400 > EE.statusCode || EE.statusCode >= 500)) {
              if ((0 === EE.statusCode ? 3 : 10) > (null != XE ? XE : 0)) return void this._enqueue(JO({
                retriesPerformedSoFar: XE
              }, uE), mE);
              0 === EE.statusCode && xl.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=XE?XE:0} retries.`)
            }
            null === (OE = uE.callback) || void 0 === OE || OE.call(uE, EE)
          }))
        }
        _enqueue(EE, mE) {
          const XE = EE.retriesPerformedSoFar || 0;
          EE.retriesPerformedSoFar = XE + 1;
          const uE = Math.max(function(EE) {
              const mE = 3e3 * Math.pow(2, EE),
                XE = mE / 2,
                uE = Math.min(18e5, mE),
                OE = (Math.random() - .5) * (uE - XE);
              return Math.ceil(uE + OE)
            }(XE), null != mE ? mE : 0),
            OE = Date.now() + uE;
          this._queue.push({
            retryAt: OE,
            requestOptions: EE
          });
          let pE = `Enqueued failed request for retry in ${uE}`;
          navigator.onLine || (pE += " (Browser is offline)"), xl.warn(pE), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const EE = Date.now(),
            mE = [],
            XE = this._queue.filter((XE => EE > XE.retryAt || (mE.push(XE), !1)));
          if (this._queue = mE, XE.length > 0)
            for (const {
                requestOptions: uE
              }
              of XE) this.retriableRequest(uE)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, hX(dm) || (this._onlineListener && (dm.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (dm.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: EE
            }
            of this._queue) try {
            this._instance._send_request(JO(JO({}, EE), {}, {
              callback: TX(EE.data) ? void 0 : EE.callback,
              transport: "sendBeacon"
            }))
          } catch (uE) {
            xl.error(uE)
          }
          this._queue = []
        }
      },
      vC = class {
        constructor(EE) {
          this._instance = EE, this._updateScrollData = () => {
            var EE, mE, XE, uE;
            this._context || (this._context = {});
            const OE = this.scrollElement(),
              pE = this.scrollY(),
              lE = OE ? Math.max(0, OE.scrollHeight - OE.clientHeight) : 0,
              UE = pE + ((null == OE ? void 0 : OE.clientHeight) || 0),
              DE = (null == OE ? void 0 : OE.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(pE), this._context.maxScrollY = Math.max(pE, null !== (EE = this._context.maxScrollY) && void 0 !== EE ? EE : 0), this._context.maxScrollHeight = Math.max(lE, null !== (mE = this._context.maxScrollHeight) && void 0 !== mE ? mE : 0), this._context.lastContentY = UE, this._context.maxContentY = Math.max(UE, null !== (XE = this._context.maxContentY) && void 0 !== XE ? XE : 0), this._context.maxContentHeight = Math.max(DE, null !== (uE = this._context.maxContentHeight) && void 0 !== uE ? uE : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const EE = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), EE
        }
        startMeasuringScrollPosition() {
          Zl(dm, "scroll", this._updateScrollData, {
            capture: !0
          }), Zl(dm, "scrollend", this._updateScrollData, {
            capture: !0
          }), Zl(dm, "resize", this._updateScrollData)
        }
        scrollElement() {
          var EE;
          if (!this._scrollRoot) return null == dm || null === (EE = dm.document) || void 0 === EE ? void 0 : EE.documentElement;
          {
            const EE = TX(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const XE of EE) {
              var mE;
              const EE = null == dm || null === (mE = dm.document) || void 0 === mE ? void 0 : mE.querySelector(XE);
              if (EE) return EE
            }
          }
        }
        _scrollPosition(EE) {
          var mE, XE;
          const uE = "y" === EE ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const EE = this.scrollElement();
            return EE && EE[uE] || 0
          }
          return dm ? "y" === EE ? dm.scrollY || dm.pageYOffset || (null === (mE = dm.document) || void 0 === mE || null === (mE = mE.documentElement) || void 0 === mE ? void 0 : mE.scrollTop) || 0 : dm.scrollX || dm.pageXOffset || (null === (XE = dm.document) || void 0 === XE || null === (XE = XE.documentElement) || void 0 === XE ? void 0 : XE.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const nC = EE => mq(null == EE ? void 0 : EE.config.mask_personal_data_properties, null == EE ? void 0 : EE.config.custom_personal_data_properties, null == EE ? void 0 : EE.config.disable_capture_url_hashes);
    var VC = class {
        constructor(EE, mE, XE, uE) {
          this._onSessionIdCallback = EE => {
            const mE = this._getStored();
            if (mE && mE.sessionId === EE) return;
            const XE = {
              sessionId: EE,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Jm]: XE
            })
          }, this._instance = EE, this._sessionIdManager = mE, this._persistence = XE, this._sessionSourceParamGenerator = uE || nC, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Jm]
        }
        getSetOnceProps() {
          var EE;
          const mE = null === (EE = this._getStored()) || void 0 === EE ? void 0 : EE.props;
          return mE ? "r" in mE ? Xq(mE, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: mE.referringDomain,
            $pathname: mE.initialPathName,
            utm_source: mE.utm_source,
            utm_campaign: mE.utm_campaign,
            utm_medium: mE.utm_medium,
            utm_content: mE.utm_content,
            utm_term: mE.utm_term
          } : {}
        }
        getSessionProps() {
          const EE = {};
          return wl(Vl(this.getSetOnceProps()), ((mE, XE) => {
            "$current_url" === XE && (XE = "url"), EE[`$session_entry_${eX(XE)}`] = mE
          })), EE
        }
      },
      YC = class {
        on(EE, mE) {
          return this._events[EE] || (this._events[EE] = []), this._events[EE].push(mE), () => {
            this._events[EE] = this._events[EE].filter((EE => EE !== mE))
          }
        }
        emit(EE, mE) {
          for (const XE of this._events[EE] || []) XE(mE);
          for (const XE of this._events["*"] || []) XE(EE, mE)
        }
        constructor() {
          this._events = {}
        }
      };
    const kC = Nl("[SessionId]"),
      rC = 864e5;
    var ZC = class {
      on(EE, mE) {
        return this._eventEmitter.on(EE, mE)
      }
      constructor(EE, mE, XE) {
        var uE;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new YC, this._sessionHasBeenIdleTooLong = (EE, mE) => !(!sX(EE) || !sX(mE)) && Math.abs(EE - mE) > this.sessionTimeoutMs, !EE.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === EE.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = EE.config, this._persistence = EE.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = mE || OU, this._windowIdGenerator = XE || OU;
        const OE = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * rX(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, kC.createLogger("session_idle_timeout_seconds"), 1800), EE.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + OE + "_window_id", this._primary_window_exists_storage_key = "ph_" + OE + "_primary_window_exists", this._canUseSessionStorage()) {
          const EE = jU._parse(this._window_id_storage_key),
            mE = jU._parse(this._primary_window_exists_storage_key);
          EE && !mE ? this._windowId = EE : jU._remove(this._window_id_storage_key), jU._set(this._primary_window_exists_storage_key, !0)
        }(null === (uE = this._config.bootstrap) || void 0 === uE ? void 0 : uE.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(EE) {
        return hX(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(EE), this._sessionId && EE(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((mE => mE !== EE))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && jU._is_supported()
      }
      _setWindowId(EE) {
        EE !== this._windowId && (this._windowId = EE, this._canUseSessionStorage() && jU._set(this._window_id_storage_key, EE))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? jU._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(EE) {
        const mE = this._lastPersistedActivityTimestamp;
        return !QX(mE) && !QX(EE) && 5e3 > Math.abs(EE - mE)
      }
      _setSessionId(EE, mE, XE) {
        const uE = mE !== this._sessionActivityTimestamp,
          OE = !(EE !== this._sessionId || XE !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = XE, this._sessionActivityTimestamp = mE, this._sessionId = EE, OE && !uE || OE && this._isActivityChangeBelowGranularity(mE) || (this._lastPersistedActivityTimestamp = mE, this._persistence.register({
          [aE]: [mE, EE, XE]
        }))
      }
      _useCrossTabRefreshHardening() {
        var EE;
        const mE = null === (EE = this._config) || void 0 === EE ? void 0 : EE.persistence_save_debounce_ms;
        return sX(mE) && mE > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(aE) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var EE;
        if (QX(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, mE, XE] = this._getSessionId();
        mE === this._sessionId && XE === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [aE]: [this._sessionActivityTimestamp, null !== (EE = this._sessionId) && void 0 !== EE ? EE : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [EE] = this._getSessionId(), mE = sX(EE) ? EE : 0, XE = sX(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(mE, XE)
      }
      _isSessionIdleAfterCrossTabRefresh(EE) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(EE, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const EE = this._persistence.props[aE];
        return TX(EE) && 2 === EE.length && EE.push(EE[0]), EE || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const XE = (EE => {
              const mE = EE.replace(/-/g, "");
              if (32 !== mE.length) throw new Error("Not a valid UUID");
              if ("7" !== mE[12]) throw new Error("Not a UUIDv7");
              return parseInt(mE.substring(0, 12), 16)
            })(EE);
            return XE > mE + 6e4 ? void kC.error("Bootstrap sessionID cannot be in the future") : XE
          } catch (EE) {
            return void kC.error("Invalid sessionID in bootstrap", EE)
          }
        }(EE);
        return !hX(XE) && (mE ? this._pendingBootstrapSession = {
          sessionId: EE,
          sessionStartTimestamp: XE
        } : this._setSessionId(EE, (new Date).getTime(), XE), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && dm && (dm.removeEventListener(Vm, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && jU._remove(this._primary_window_exists_storage_key)
        }, Zl(dm, Vm, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const uE = mE || (new Date).getTime(),
          OE = this._sessionId;
        if (XE) this._lastCookieSyncTimestamp = uE;
        else if (QX(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > uE || uE - this._lastCookieSyncTimestamp >= 1e3) {
          var pE, lE;
          null === (pE = (lE = this._persistence).syncCookieProperties) || void 0 === pE || pE.call(lE), this._lastCookieSyncTimestamp = uE
        }
        let [, UE, DE] = this._getSessionId();
        const qE = !hX(OE) && UE !== OE,
          CE = this._freshestActivityTimestamp();
        let IE = this._getWindowId();
        const cE = this._pendingBootstrapSession,
          LE = !!cE && (cE.sessionStartTimestamp > uE + 6e4 || uE - cE.sessionStartTimestamp > rC),
          ME = cE ? LE : sX(DE) && Math.abs(uE - DE) > rC;
        let eE = !1,
          AE = qE,
          PE = !UE || !!cE;
        const oE = UE;
        let JE = !PE && !EE && this._sessionHasBeenIdleTooLong(uE, CE);
        if (JE && (JE = this._isSessionIdleAfterCrossTabRefresh(uE), JE || kC.info("cross-tab refresh kept the session alive", {
            sessionId: UE
          }), [, UE, DE] = this._getSessionId(), JE || (PE = !UE || !!cE)), PE || JE || ME) {
          AE = !1;
          const EE = cE && !LE;
          UE = EE ? cE.sessionId : this._sessionIdGenerator(), IE = this._windowIdGenerator(), kC.info("new session ID assigned", {
            sessionId: UE,
            windowId: IE,
            bootstrapped: !!EE,
            changeReason: {
              noSessionId: PE,
              activityTimeout: JE,
              sessionPastMaximumLength: ME
            }
          }), DE = EE ? cE.sessionStartTimestamp : uE, this._pendingBootstrapSession = void 0, eE = !0
        } else IE || (IE = this._windowIdGenerator(), eE = !0), AE = AE || UE !== oE, AE && (kC.info("adopted cross-tab session id", {
          sessionId: UE,
          windowId: IE
        }), eE = !0);
        const TE = sX(CE) && EE && !ME ? CE : uE,
          yE = sX(DE) ? DE : (new Date).getTime();
        this._setWindowId(IE), this._setSessionId(UE, TE, yE), EE || this._resetIdleTimer();
        const bE = {
          noSessionId: PE,
          activityTimeout: JE,
          sessionPastMaximumLength: ME,
          crossTabAdoption: AE
        };
        return eE && this._sessionIdChangedHandlers.forEach((EE => EE(UE, IE, bE))), {
          sessionId: UE,
          windowId: IE,
          sessionStartTimestamp: yE,
          changeReason: eE ? bE : void 0,
          lastActivityTimestamp: CE
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const EE = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: EE
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const dC = function(EE, mE) {
      if (!EE) return !1;
      const XE = EE.userAgent;
      if (XE && kX(XE, mE)) return !0;
      try {
        const XE = null == EE ? void 0 : EE.userAgentData;
        if ((null == XE ? void 0 : XE.brands) && XE.brands.some((EE => kX(null == EE ? void 0 : EE.brand, mE)))) return !0
      } catch (EE) {}
      return !!EE.webdriver
    };

    function aC() {
      return (aC = nX((function*() {
        const EE = null == tm ? void 0 : tm.userAgentData;
        if (null == EE ? void 0 : EE.getHighEntropyValues) try {
          const mE = yield EE.getHighEntropyValues(["model"]), XE = null == mE ? void 0 : mE.model;
          return jX(XE) && XE.length > 0 ? XE : void 0
        } catch (EE) {
          return void xl.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", EE)
        }
      }))).apply(this, arguments)
    }

    function tC(EE, mE) {
      let XE = `$survey_${mE}/${EE.id}`;
      return EE.current_iteration && EE.current_iteration > 0 && (XE = `$survey_${mE}/${EE.id}/${EE.current_iteration}`), XE
    }

    function EI(EE) {
      var mE;
      return !!(null === (mE = EE.conditions) || void 0 === mE || null === (mE = mE.events) || void 0 === mE || null === (mE = mE.values) || void 0 === mE ? void 0 : mE.length)
    }
    const mI = (EE, mE) => {
        if (!(EE => {
            try {
              new RegExp(EE)
            } catch (EE) {
              return !1
            }
            return !0
          })(mE)) return !1;
        try {
          return new RegExp(mE).test(EE)
        } catch (EE) {
          return !1
        }
      },
      XI = EE => EE.toLowerCase(),
      uI = {
        exact: (EE, mE) => mE.some((mE => EE.some((EE => mE === EE)))),
        is_not: (EE, mE) => mE.every((mE => EE.every((EE => mE !== EE)))),
        regex: (EE, mE) => mE.some((mE => EE.some((EE => mI(mE, EE))))),
        not_regex: (EE, mE) => mE.every((mE => EE.every((EE => !mI(mE, EE))))),
        icontains: (EE, mE) => mE.map(XI).some((mE => EE.map(XI).some((EE => mE.includes(EE))))),
        not_icontains: (EE, mE) => mE.map(XI).every((mE => EE.map(XI).every((EE => !mE.includes(EE))))),
        gt: (EE, mE) => mE.some((mE => {
          const XE = parseFloat(mE);
          return !isNaN(XE) && EE.some((EE => XE > parseFloat(EE)))
        })),
        lt: (EE, mE) => mE.some((mE => {
          const XE = parseFloat(mE);
          return !isNaN(XE) && EE.some((EE => XE < parseFloat(EE)))
        }))
      };

    function OI(EE, mE) {
      return !EE || Object.entries(EE).every((EE => {
        let [XE, uE] = EE;
        const OE = null == mE ? void 0 : mE[XE];
        if (null == OE) return !1;
        const pE = uI[uE.operator];
        return !!pE && pE(uE.values.map(String), [String(OE)])
      }))
    }

    function pI(EE, mE, XE) {
      return xD({
        distinct_id: EE,
        userPropertiesToSet: mE,
        userPropertiesToSetOnce: XE
      })
    }
    const lI = "custom",
      UI = "i.posthog.com",
      DI = /^\/static\//,
      qI = ["/s/", "/e/", "/i/"];
    var CI = class {
      constructor(EE) {
        this._regionCache = {}, this.instance = EE
      }
      get apiHost() {
        const EE = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === EE ? "https://us.i.posthog.com" : EE
      }
      get flagsApiHost() {
        const EE = this.instance.config.flags_api_host;
        return EE ? EE.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var EE;
        let mE = null === (EE = this.instance.config.ui_host) || void 0 === EE ? void 0 : EE.replace(/\/$/, "");
        return mE || (mE = this.apiHost.replace(`.${UI}`, ".posthog.com")), "https://app.posthog.com" === mE ? "https://us.posthog.com" : mE
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : lI), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(EE) {
        if (!DI.test(EE)) return;
        const mE = this.instance.config.asset_host;
        return "string" == typeof mE && mE.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(EE) {
        const mE = ND(EE);
        return mE ? mE.protocol + "//" + mE.host + mE.pathname : void 0
      }
      _prepareEndpoint(EE, mE, XE) {
        if ("ui" === EE) return XE;
        let uE = XE;
        const OE = this.instance.config.rewriteRequestPath;
        if (OE) {
          var pE;
          const EE = (null === (pE = ND(XE)) || void 0 === pE ? void 0 : pE.href) || XE;
          uE = OE(new URL(EE)).toString()
        }
        if (OE && "api" === EE && qI.some((EE => 0 === mE.indexOf(EE)))) {
          const EE = this._urlKey(uE);
          if (EE) {
            const mE = this.apiHost;
            let XE = this._ingestionEndpoints;
            (null == XE ? void 0 : XE.apiHost) === mE && XE.rewriteRequestPath === OE || (XE = {
              apiHost: mE,
              rewriteRequestPath: OE,
              urls: new Set
            }, this._ingestionEndpoints = XE), XE.urls.add(EE)
          }
        }
        return uE
      }
      isIngestionEndpoint(EE) {
        const mE = this._ingestionEndpoints,
          XE = this._urlKey(EE);
        return (null == mE ? void 0 : mE.apiHost) === this.apiHost && mE.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!XE && mE.urls.has(XE)
      }
      endpointFor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (mE && (mE = "/" === mE[0] ? mE : `/${mE}`), "ui" === EE) return this._prepareEndpoint(EE, mE, this.uiHost + mE);
        if ("flags" === EE) return this._prepareEndpoint(EE, mE, this.flagsApiHost + mE);
        if ("assets" === EE) {
          const XE = this._staticAssetHostOverride(mE);
          if (XE) return this._prepareEndpoint(EE, mE, `${XE}${mE}`)
        }
        if (this.region === lI) return this._prepareEndpoint(EE, mE, this.apiHost + mE);
        const XE = UI + mE;
        switch (EE) {
          case "assets":
            return this._prepareEndpoint(EE, mE, `https://${this.region}-assets.${XE}`);
          case "api":
            return this._prepareEndpoint(EE, mE, `https://${this.region}.${XE}`)
        }
      }
    };
    const II = Nl("[Surveys]"),
      cI = EE => {
        try {
          const mE = (EE => ((EE, mE) => `seenSurvey_${function(EE){return EE.current_iteration&&EE.current_iteration>0?`${EE.id}_${EE.current_iteration}`:EE.id}(mE)}`)(0, EE))(EE);
          if (localStorage.getItem(mE)) return;
          localStorage.setItem(mE, "true")
        } catch (EE) {
          II.error("Failed to persist survey seen state", EE)
        }
      },
      LI = [Tq, bq, yq],
      MI = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: iq
      },
      eI = Nl("[PostHog ExternalIntegrations]"),
      AI = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var PI = class {
      constructor(EE) {
        this._instance = EE
      }
      _loadScript(EE, mE) {
        var XE, uE;
        null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (uE = XE.loadExternalDependency) || void 0 === uE || uE.call(XE, this._instance, EE, (EE => {
          if (EE) return eI.error("failed to load script", EE);
          mE()
        }))
      }
      startIfEnabledOrStop() {
        var EE;
        for (const [OE, pE] of Object.entries(null !== (EE = this._instance.config.integrations) && void 0 !== EE ? EE : {})) {
          var mE, XE, uE;
          pE && !(null === (mE = DX.__PosthogExtensions__) || void 0 === mE || null === (mE = mE.integrations) || void 0 === mE ? void 0 : mE[OE]) && this._loadScript(AI[OE], (() => {
            var EE;
            null === (EE = DX.__PosthogExtensions__) || void 0 === EE || null === (EE = EE.integrations) || void 0 === EE || null === (EE = EE[OE]) || void 0 === EE || EE.start(this._instance)
          })), !pE && (null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (XE = XE.integrations) || void 0 === XE ? void 0 : XE[OE]) && (null === (uE = DX.__PosthogExtensions__) || void 0 === uE || null === (uE = uE.integrations) || void 0 === uE || null === (uE = uE[OE]) || void 0 === uE || uE.stop())
        }
      }
    };
    const oI = "autocapture",
      JI = "featureFlags",
      TI = "logs",
      yI = "surveys";
    var bI = class {
        constructor(EE) {
          this._instance = EE
        }
        initialize() {}
        get(EE) {
          const mE = this._instance.persistence;
          if ("string" == typeof EE) return null == mE ? void 0 : mE.get_property(EE);
          const XE = {};
          for (const uE of EE) {
            const EE = null == mE ? void 0 : mE.get_property(uE);
            hX(EE) || (XE[uE] = EE)
          }
          return XE
        }
        set(EE, mE) {
          var XE;
          null === (XE = this._instance.persistence) || void 0 === XE || XE.register("string" == typeof EE ? {
            [EE]: mE
          } : EE)
        }
        remove(EE) {
          var mE;
          null === (mE = this._instance.persistence) || void 0 === mE || mE.unregister(EE)
        }
      },
      HI = class {
        constructor(EE) {
          this.instance = EE, this._logger = xl, this.kv = new bI(EE), this.onEvent = EE => Rq(this.instance._addCaptureHook(((mE, XE) => {
            if (XE) try {
              EE({
                event: mE,
                properties: XE.properties
              })
            } catch (EE) {
              this._logger.error("Browser extension event listener failed", EE)
            }
          }))), this.onRemoteConfig = EE => {
            const mE = mE => {
                try {
                  EE(mE)
                } catch (EE) {
                  this._logger.error("Browser extension remote config listener failed", EE)
                }
              },
              XE = this.instance._internalEventEmitter.on("extensionsRemoteConfig", mE);
            return this.instance._lastRemoteConfig && mE(this.instance._lastRemoteConfig), Rq(XE)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var EE;
          return null !== (EE = this.instance.get_property("$device_id")) && void 0 !== EE ? EE : this.distinctId
        }
        get deviceId() {
          const EE = this.instance.get_property(hE);
          return "string" == typeof EE ? EE : void 0
        }
        get library() {
          return {
            name: pE.LIB_NAME,
            version: pE.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var EE, mE;
          return null !== (EE = null === (mE = this.instance.persistence) || void 0 === mE ? void 0 : mE.get_initial_props()) && void 0 !== EE ? EE : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var EE, mE, XE, uE, OE;
            const pE = null === (EE = this.instance.sessionManager) || void 0 === EE ? void 0 : EE.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (mE = null == pE ? void 0 : pE.sessionId) && void 0 !== mE ? mE : "",
              windowId: null !== (XE = null == pE ? void 0 : pE.windowId) && void 0 !== XE ? XE : "",
              sessionStartTimestamp: null !== (uE = null == pE ? void 0 : pE.sessionStartTimestamp) && void 0 !== uE ? uE : 0,
              lastActivityTimestamp: null !== (OE = null == pE ? void 0 : pE.lastActivityTimestamp) && void 0 !== OE ? OE : 0
            }
          } catch (EE) {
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
          return yX(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(EE) {
          let mE;
          switch (EE) {
            case JI:
            case "featureFlagsCommon":
              mE = this.instance.featureFlags;
              break;
            case TI:
              mE = this.instance.logs;
              break;
            case yI:
              mE = this.instance.surveys;
              break;
            case oI:
              mE = this.instance.autocapture
          }
          return mE
        }
        capture(EE, mE, XE) {
          XE ? this.instance.capture(EE, mE, {
            timestamp: XE.timestamp,
            uuid: XE.uuid,
            $set: XE.set,
            $set_once: XE.setOnce
          }) : this.instance.capture(EE, mE)
        }
        registerDynamicEventProperties(EE) {
          return Rq(this.instance._registerExtensionEventProperties(EE))
        }
        sendRequest(EE) {
          var mE = this;
          return nX((function*(EE) {
            let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var uE;
            const OE = null !== (uE = XE.target) && void 0 !== uE ? uE : "api",
              pE = mE.instance.requestRouter.endpointFor(OE, EE),
              lE = "api" === OE && "/i/v1/logs" === EE,
              UE = {
                method: XE.method,
                url: XE.query ? hC(pE, XE.query) : pE,
                data: XE.body,
                headers: XE.headers,
                timeout: XE.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: XE.transport,
                compression: XE.compression,
                compressionFallback: "flags" === XE.target && "best-available" === XE.compression ? CX.Base64 : void 0,
                timestampMode: XE.sentAt
              };
            return lE && (UE.batchKey = "logs"), "sendBeacon" === XE.transport ? (mE.instance._send_request(UE), {
              statusCode: 202
            }) : new Promise((EE => {
              UE.callback = EE, mE.instance._send_request(UE)
            }))
          })).apply(this, arguments)
        }
      };
    const hI = {};
    let jI = 0;
    const zI = () => {},
      QI = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      SI = "Surveys module not available",
      iI = "sanitize_properties is deprecated. Use before_send instead",
      sI = "Invalid value for property_denylist config: ",
      RI = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      BI = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      fI = EE => "$" === EE.charAt(0) && !LX(BI, EE),
      KI = /^[A-Za-z0-9_-]{1,400}$/,
      gI = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      WI = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      xI = ["token", "distinct_id", zm],
      NI = "posthog",
      FI = EE => {
        const mE = {};
        return EE && "unset" !== EE ? ("2025-11-30" > EE || (mE.strictMinimumDuration = !0), "2026-05-30" > EE || (mE.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > EE || (mE.streamNetworkBody = !0), "2026-08-30" > EE || (mE.captureJsonLd = !0), mE) : mE
      },
      wI = EE => {
        var mE;
        return JO({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: rl(null == EX ? void 0 : EX.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: zI,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != EE ? EE : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: mX && jX(null == mX ? void 0 : mX.search) && -1 !== mX.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == dm || null === (mE = dm.location) || void 0 === mE ? void 0 : mE.protocol),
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
          on_request_error(EE) {
            xl.error("Bad HTTP status: " + EE.statusCode + " " + EE.text)
          },
          get_device_id: EE => EE,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: nm,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: zI
        }, (EE => ({
          rageclick: EE && EE >= "2026-05-30" ? {
            content_ignorelist: YU,
            ignore_text_selection: !0
          } : !EE || "2025-11-30" > EE || {
            content_ignorelist: !0
          },
          capture_pageview: !EE || "2025-05-24" > EE || "history_change",
          session_recording: FI(EE),
          external_scripts_inject_target: EE && EE >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: EE && EE >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: EE && EE >= "2026-05-30" ? 250 : 0,
          split_storage: !(!EE || "2026-05-30" > EE),
          detect_google_search_app: !(!EE || "2026-05-30" > EE),
          disable_capture_url_hashes: !(!EE || "2026-06-25" > EE),
          cookieWinsOnConflict: !(!EE || "unset" === EE || "2026-08-29" > EE)
        }))(EE))
      },
      GI = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      vI = EE => {
        const mE = {};
        for (const [OE, pE] of GI) hX(EE[OE]) || (mE[pE] = EE[OE]);
        const XE = Gl({}, mE, EE),
          uE = EE.__preview_external_dependency_versioned_paths;
        return hX(uE) || (hX(EE.strict_script_versioning) && (XE.strict_script_versioning = !!uE), jX(uE) && hX(EE.asset_host) && (XE.asset_host = uE)), TX(EE.property_blacklist) && (hX(EE.property_denylist) ? XE.property_denylist = EE.property_blacklist : TX(EE.property_denylist) ? XE.property_denylist = [...EE.property_blacklist, ...EE.property_denylist] : xl.error(sI + EE.property_denylist)), XE
      };
    var nI = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(EE) {
          xl.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = EE
        }
      },
      VI = class EE {
        _removeExtension(EE) {
          if (!EE) return;
          const mE = this._extensions.indexOf(EE); - 1 !== mE && this._extensions.splice(mE, 1)
        }
        _replaceExtension(EE, mE) {
          var XE;
          return this._removeExtension(EE), this._extensions.push(mE), null === (XE = mE.initialize) || void 0 === XE || XE.call(mE), mE
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const EE = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!EE && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let mE, XE, uE;
          EE ? (mE = `persistence is set to '${this.config.persistence}'`, XE = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", uE = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (mE = "persistence is disabled (disable_persistence is true)", XE = "on every page load", uE = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${mE} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${XE}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${uE}`)
        }
        _syncCookielessIdentity() {
          const EE = this.persistence;
          if (!EE || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || EE.load(!0);
          const mE = this.get_distinct_id();
          if (!mE || "$posthog_cookieless" === mE) {
            const mE = this.config.get_device_id(OU());
            this.register({
              distinct_id: mE,
              $device_id: mE
            }), EE.set_property(om, wm)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var EE, mE;
          return null !== (EE = null === (mE = this.featureFlags) || void 0 === mE ? void 0 : mE.hasLoadedFlags) && void 0 !== EE && EE
        }
        get flagsEndpointWasHit() {
          var EE, mE;
          return null !== (EE = null === (mE = this.featureFlags) || void 0 === mE ? void 0 : mE.hasLoadedFlags) && void 0 !== EE && EE
        }
        constructor() {
          var mE;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new nI, this._personProcessingSetOncePropertiesSent = !1, this.version = pE.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new YC, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = wI(), this.SentryIntegration = QD, this.sentryIntegration = EE => function(EE, mE) {
            const XE = zD(EE, mE);
            return {
              name: jD,
              processEvent: EE => XE(EE)
            }
          }(this, EE), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new vC(this), this.pageViewManager = new SD(this), this.rateLimiter = new Wq(this), this.requestRouter = new CI(this), this.consent = new zU(this), this.externalIntegrations = new PI(this);
          const XE = null !== (mE = EE.__defaultExtensionClasses) && void 0 !== mE ? mE : {};
          this.featureFlags = XE.featureFlags && new XE.featureFlags(this), this.toolbar = XE.toolbar && new XE.toolbar(this), this.surveys = XE.surveys && new XE.surveys(this), this.conversations = XE.conversations && new XE.conversations(this), this.logs = XE.logs && new XE.logs(this), this.metrics = XE.metrics && new XE.metrics(this), this.experiments = XE.experiments && new XE.experiments(this), this.exceptions = XE.exceptions && new XE.exceptions(this), this.people = {
            set: (EE, mE, XE) => {
              const uE = jX(EE) ? {
                [EE]: mE
              } : EE;
              this.setPersonProperties(uE), null == XE || XE({})
            },
            set_once: (EE, mE, XE) => {
              const uE = jX(EE) ? {
                [EE]: mE
              } : EE;
              this.setPersonProperties(void 0, uE), null == XE || XE({})
            }
          }, this.on("eventCaptured", (EE => xl.info(`send "${null==EE?void 0:EE.event}"`, EE)))
        }
        init(mE, XE, uE) {
          if (uE && uE !== NI) {
            var OE;
            const pE = null !== (OE = hI[uE]) && void 0 !== OE ? OE : new EE;
            return pE._init(mE, XE, uE), hI[uE] = pE, hI[NI][uE] = pE, pE
          }
          return this._init(mE, XE, uE)
        }
        _init(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            XE = arguments.length > 2 ? arguments[2] : void 0;
          var uE, OE, lE;
          const UE = jX(EE) ? EE.trim() : "";
          if (!UE) return xl.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var DE;
          if (this.__loaded) return UE !== (null === (DE = this.config) || void 0 === DE ? void 0 : DE.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${UE}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = wI(mE.defaults), mE.debug = this._checkLocalStorageForDebug(mE.debug), this._originalUserConfig = mE, this._triggered_notifs = [], mE.person_profiles ? this._initialPersonProfilesConfig = mE.person_profiles : mE.process_person && (this._initialPersonProfilesConfig = mE.process_person);
          const qE = wI(mE.defaults),
            CE = vI(mE),
            IE = Gl({}, qE, CE, {
              name: XE,
              token: UE
            });
          bX(qE.rageclick) && bX(CE.rageclick) && (IE.rageclick = Gl({}, qE.rageclick, CE.rageclick)), bX(qE.session_recording) && bX(CE.session_recording) && (IE.session_recording = Gl({}, qE.session_recording, CE.session_recording)), this.set_config(IE), this.config.on_xhr_error && xl.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = mE.disable_compression ? void 0 : Pq.GZipJS;
          const cE = this._is_persistence_disabled(),
            LE = !this._inCookielessMode();
          if (this.persistence = new Aq(this.config, cE, !0, LE), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Aq(JO(JO({}, this.config), {}, {
              persistence: "sessionStorage"
            }), cE, !1, LE), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !cE && jU._is_supported()) {
            const EE = jU._parse(this._sessionRegisteredPropertiesStorageKey);
            TX(EE) && EE.forEach((EE => {
              jX(EE) && this._sessionRegisteredPropKeys.add(EE)
            }))
          } else jU._remove(this._sessionRegisteredPropertiesStorageKey);
          const ME = JO({}, this.persistence.props),
            eE = JO({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new FC(((EE, mE) => this._send_retriable_request(EE, mE)), this.config.request_queue_config), this._retryQueue = new GC(this), this.__request_queue = [];
          const AE = this._inCookielessMode();
          AE || (this.sessionManager = new ZC(this), this.sessionPropsManager = new VC(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((EE, mE, XE) => {
            ((null == XE ? void 0 : XE.activityTimeout) || (null == XE ? void 0 : XE.sessionPastMaximumLength) || (null == XE ? void 0 : XE.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (xl.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(AE)
          }), 0)) : (xl.info("Initializing extensions synchronously"), this._initExtensions(AE)), pE.DEBUG = pE.DEBUG || this.config.debug, pE.DEBUG && xl.info("Starting in debug mode", {
            this: this,
            config: mE,
            thisC: JO({}, this.config),
            p: ME,
            s: eE
          }), this.config.identity_distinct_id && !(null === (uE = mE.bootstrap) || void 0 === uE ? void 0 : uE.distinctID) && (mE.bootstrap = JO(JO({}, mE.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const PE = null === (OE = mE.bootstrap) || void 0 === OE ? void 0 : OE.distinctID;
          if (this._hasStableInitialDistinctId = !!PE && !zX(PE), null === (lE = mE.bootstrap) || void 0 === lE ? void 0 : lE.distinctID) {
            const EE = mE.bootstrap.distinctID,
              XE = this.get_distinct_id(),
              uE = this.persistence.get_property(om);
            if (mE.bootstrap.isIdentifiedID && null != XE && XE !== EE && "anonymous" === uE) this.identify(EE);
            else if (mE.bootstrap.isIdentifiedID && null != XE && XE !== EE && "identified" === uE) xl.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const XE = this.config.get_device_id(OU()),
                uE = mE.bootstrap.isIdentifiedID ? XE : EE;
              this.persistence.set_property(om, mE.bootstrap.isIdentifiedID ? Gm : wm), this.register({
                distinct_id: EE,
                $device_id: uE
              })
            }
          }
          if (AE) this.register_once({
            distinct_id: jm,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const EE = this.config.get_device_id(OU());
            this.register_once({
              distinct_id: EE,
              $device_id: EE
            }, ""), this.persistence.set_property(om, wm)
          }
          return Zl(dm, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Zl(dm, "pageshow", (() => {
            var EE;
            this._isPageUnloading = !1, this._isShutdown || null === (EE = this._retryQueue) || void 0 === EE || EE.resume()
          })), mE.segment ? hD(this, (() => this._loaded())) : this._loaded(), yX(this.config._onCapture) && this.config._onCapture !== zI && (xl.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (EE => this.config._onCapture(EE.event, EE)))), this.config.ip && xl.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return aC.apply(this, arguments)
          }().then((EE => {
            EE && this.register({
              [jE]: EE
            })
          })).catch(zI), this
        }
        _isSharedExtension(EE) {
          const mE = EE;
          return jX(mE.name) && yX(mE.setup)
        }
        _enrollExtension(EE, mE) {
          var XE = this;
          this._isSharedExtension(EE) ? mE.push(nX((function*() {
            try {
              yield EE.setup(XE._getBrowserClientAdapter())
            } catch (XE) {
              xl.error(`Failed to set up extension "${EE.name}"`, XE);
              try {
                var mE;
                yield null === (mE = EE.dispose) || void 0 === mE ? void 0 : mE.call(EE)
              } catch (mE) {
                xl.error(`Failed to dispose extension "${EE.name}"`, mE)
              }
            }
          }))) : this._extensions.push(EE)
        }
        _enrollFeatureFlags() {
          var mE, XE, uE, OE = this;
          const pE = null !== (mE = null === (XE = this.config.__extensionClasses) || void 0 === XE ? void 0 : XE.featureFlags) && void 0 !== mE ? mE : null === (uE = EE.__defaultExtensionClasses) || void 0 === uE ? void 0 : uE.featureFlags;
          var lE, UE, DE;
          if (pE)
            if (this.featureFlags && this.featureFlags instanceof pE || (null === (lE = this._featureFlagsReloadingUnsubscribe) || void 0 === lE || lE.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new pE(this)), yX(this.featureFlags.onReloading) && yX(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const EE = this.featureFlags;
                nX((function*() {
                  try {
                    yield EE.setup(OE._getBrowserClientAdapter())
                  } catch (mE) {
                    xl.error("Failed to set up feature flags", mE);
                    const uE = OE._featureFlagsReloadingUnsubscribe;
                    OE._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == uE || uE()
                    } catch (EE) {
                      xl.error("Failed to unsubscribe feature flag reloading", EE)
                    }
                    try {
                      yield EE.dispose()
                    } catch (EE) {
                      xl.error("Failed to dispose feature flags", EE)
                    }
                  }
                }))()
              }
            } else null === (UE = (DE = this.featureFlags).initialize) || void 0 === UE || UE.call(DE)
        }
        _initExtensions(mE) {
          const XE = performance.now(),
            uE = JO(JO({}, EE.__defaultExtensionClasses), this.config.__extensionClasses),
            OE = [];
          var pE, lE, UE, DE, qE, CE, IE, cE;
          uE.exceptions && this._extensions.push(this.exceptions = null !== (pE = this.exceptions) && void 0 !== pE ? pE : new uE.exceptions(this)), uE.historyAutocapture && this._extensions.push(this.historyAutocapture = new uE.historyAutocapture(this)), uE.tracingHeaders && this._extensions.push(this.tracingHeaders = new uE.tracingHeaders(this)), uE.siteApps && this._extensions.push(this.siteApps = new uE.siteApps(this)), uE.sessionRecording && !mE && this._extensions.push(this.sessionRecording = new uE.sessionRecording(this)), this.config.disable_scroll_properties || OE.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), uE.autocapture && this._enrollExtension(this.autocapture = new uE.autocapture(this), OE), uE.surveys && this._enrollExtension(this.surveys = null !== (lE = this.surveys) && void 0 !== lE ? lE : new uE.surveys(this), OE), uE.logs && this._enrollExtension(this.logs = null !== (UE = this.logs) && void 0 !== UE ? UE : new uE.logs(this), OE), uE.metrics && this._extensions.push(this.metrics = null !== (DE = this.metrics) && void 0 !== DE ? DE : new uE.metrics(this)), uE.conversations && this._extensions.push(this.conversations = null !== (qE = this.conversations) && void 0 !== qE ? qE : new uE.conversations(this)), uE.productTours && this._extensions.push(this.productTours = new uE.productTours(this)), uE.heatmaps && this._extensions.push(this.heatmaps = new uE.heatmaps(this)), uE.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new uE.webVitalsAutocapture(this)), uE.exceptionObserver && this._extensions.push(this.exceptionObserver = new uE.exceptionObserver(this)), uE.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new uE.deadClicksAutocapture(this, yD)), uE.toolbar && this._extensions.push(this.toolbar = null !== (CE = this.toolbar) && void 0 !== CE ? CE : new uE.toolbar(this)), uE.experiments && this._extensions.push(this.experiments = null !== (IE = this.experiments) && void 0 !== IE ? IE : new uE.experiments(this)), uE.webMCP && this._extensions.push(this.webMCP = null !== (cE = this.webMCP) && void 0 !== cE ? cE : new uE.webMCP(this)), this._extensions.forEach((EE => {
            EE.initialize && OE.push((() => {
              var mE;
              null === (mE = EE.initialize) || void 0 === mE || mE.call(EE)
            }))
          })), OE.push((() => {
            if (this._pendingRemoteConfig) {
              const EE = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((mE => {
                var XE;
                return null === (XE = mE.onRemoteConfig) || void 0 === XE ? void 0 : XE.call(mE, EE)
              }))
            }
          })), this._processInitTaskQueue(OE, XE)
        }
        _processInitTaskQueue(EE, mE) {
          for (; EE.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - mE >= 30 && EE.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(EE, mE)
            }), 0));
            const XE = EE.shift();
            if (XE) try {
              XE()
            } catch (EE) {
              xl.error("Error initializing extension:", EE)
            }
          }
          const XE = Math.round(performance.now() - mE);
          this.register_for_session({
            [Qm]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Sm]: XE
          }), this.config.__preview_deferred_init_extensions && xl.info(`PostHog extensions initialized (${XE}ms)`)
        }
        _onRemoteConfig(EE) {
          if (!EX || !EX.body) return xl.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(EE)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = EE), this._lastRemoteConfig = EE, this.compression = void 0, EE.ok) {
            var mE;
            const XE = EE.config;
            XE.supportedCompression && !this.config.disable_compression && (this.compression = LX(XE.supportedCompression, Pq.GZipJS) ? Pq.GZipJS : LX(XE.supportedCompression, Pq.Base64) ? Pq.Base64 : void 0), (null === (mE = XE.analytics) || void 0 === mE ? void 0 : mE.endpoint) && (this.analyticsDefaultEndpoint = XE.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : nm
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", EE), this._extensions.forEach((mE => {
            var XE;
            return null === (XE = mE.onRemoteConfig) || void 0 === XE ? void 0 : XE.call(mE, EE)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (EE) {
            xl.critical("`loaded` function failed", EE)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == mX ? void 0 : mX.hostname)) {
            const EE = mX.hostname,
              mE = this.config.internal_or_test_user_hostname;
            ("string" == typeof mE ? EE === mE : mE.test(EE)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Nq(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var EE;
          this.is_capturing() && this.config.request_batching && (null === (EE = this._requestQueue) || void 0 === EE || EE.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Fl(this.__request_queue, (EE => this._send_retriable_request(EE))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var EE, mE, XE, uE, OE, pE;
          this._isPageUnloading = !0, null === (EE = this.surveys) || void 0 === EE || null === (mE = EE.handlePageUnload) || void 0 === mE || mE.call(EE), null === (XE = this.metrics) || void 0 === XE || XE.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(km), null === (uE = this.logs) || void 0 === uE || uE.flushLogs("sendBeacon"), null === (OE = this._requestQueue) || void 0 === OE || OE.unload(), null === (pE = this._retryQueue) || void 0 === pE || pE.unload()) : this._shouldCapturePageleave() && this.capture(km, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(EE) {
          NC(this, EE)
        }
        _send_retriable_request(EE, mE) {
          this._retryQueue ? this._retryQueue.retriableRequest(EE, mE) : this._send_request(mE ? JO(JO({}, EE), {}, {
            transport: mE
          }) : EE)
        }
        _execute_array(EE) {
          jI++;
          try {
            let mE;
            const XE = [],
              uE = [],
              OE = [];
            Fl(EE, (EE => {
              if (EE)
                if (mE = EE[0], TX(mE)) OE.push(EE);
                else if (yX(EE)) try {
                EE.call(this)
              } catch (mE) {
                xl.error("Error executing queued PostHog call", EE, mE)
              } else TX(EE) && "alias" === mE ? XE.push(EE) : TX(EE) && -1 !== mE.indexOf("capture") && yX(this[mE]) ? OE.push(EE) : uE.push(EE)
            }));
            const pE = function(EE, mE) {
              Fl(EE, (function(EE) {
                try {
                  if (TX(EE[0])) {
                    let XE = mE;
                    wl(EE, (function(EE) {
                      XE = XE[EE[0]].apply(XE, EE.slice(1))
                    }))
                  } else mE[EE[0]].apply(mE, EE.slice(1))
                } catch (mE) {
                  xl.error("Error executing queued PostHog call", EE, mE)
                }
              }))
            };
            pE(XE, this), pE(uE, this), pE(OE, this)
          } finally {
            jI--
          }
        }
        push(mE) {
          if (jI > 0 && TX(mE) && jX(mE[0])) {
            const XE = EE.prototype[mE[0]];
            yX(XE) && XE.apply(this, mE.slice(1))
          } else this._execute_array([mE])
        }
        get _facebookClickIdChannel() {
          return {
            property: SE,
            persistenceKey: iE,
            cookieName: "_fbc",
            pattern: gI,
            register: (EE, mE) => {
              var XE;
              return null === (XE = this.persistence) || void 0 === XE ? void 0 : XE.register({
                [iE]: {
                  value: EE,
                  delivered: mE
                }
              })
            },
            unregister: () => {
              var EE;
              return null === (EE = this.persistence) || void 0 === EE ? void 0 : EE.unregister(iE)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: sE,
            persistenceKey: RE,
            cookieName: "_fbp",
            pattern: WI,
            register: (EE, mE) => {
              var XE;
              return null === (XE = this.persistence) || void 0 === XE ? void 0 : XE.register({
                [RE]: {
                  value: EE,
                  delivered: mE
                }
              })
            },
            unregister: () => {
              var EE;
              return null === (EE = this.persistence) || void 0 === EE ? void 0 : EE.unregister(RE)
            }
          }
        }
        _getPersistedMetaIdentifier(EE) {
          var mE;
          const XE = null === (mE = this.persistence) || void 0 === mE ? void 0 : mE.get_property(EE.persistenceKey);
          return jX(XE) && EE.pattern.test(XE) ? {
            value: XE,
            delivered: !1
          } : bX(XE) && jX(XE.value) && EE.pattern.test(XE.value) ? {
            value: XE.value,
            delivered: !0 === XE.delivered
          } : void 0
        }
        _storeMetaIdentifier(EE, mE, XE) {
          return mE === (null == XE ? void 0 : XE.value) ? {
            value: mE,
            pending: !XE.delivered
          } : (EE.register(mE, !1), {
            value: mE,
            pending: !0
          })
        }
        _readMetaCookie(EE) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const mE = al(EE.cookieName);
          return jX(mE) && EE.pattern.test(mE) ? mE : void 0
        }
        _updateFacebookClickId(EE, mE, XE, uE) {
          if (!this.persistence) return;
          const OE = this._facebookClickIdChannel;
          this.persistence.refreshKey(OE.persistenceKey);
          const pE = this._getPersistedMetaIdentifier(OE);
          if (uE) return void OE.unregister();
          if (XE) return jX(mE) && gI.test(mE) ? this._storeMetaIdentifier(OE, mE, pE) : void OE.unregister();
          const lE = jX(EE) && KI.test(EE) ? EE : void 0,
            UE = this._readMetaCookie(OE);
          return UE && ((EE, mE, XE) => {
            const uE = EE.split(".");
            if (mE) return uE[3] === mE;
            if (!XE) return !0;
            const OE = XE.value.split(".");
            return uE[3] === OE[3] || Number(uE[2]) > Number(OE[2])
          })(UE, lE, pE) ? this._storeMetaIdentifier(OE, UE, pE) : lE ? (null == pE ? void 0 : pE.value.split(".")[3]) === lE ? {
            value: pE.value,
            pending: !pE.delivered
          } : this._storeMetaIdentifier(OE, `fb.1.${Date.now()}.${lE}`, pE) : pE ? {
            value: pE.value,
            pending: !pE.delivered
          } : void 0
        }
        _updateFacebookBrowserId(EE, mE, XE) {
          if (!this.persistence) return;
          const uE = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(uE.persistenceKey);
          const OE = this._getPersistedMetaIdentifier(uE);
          if (XE) return void uE.unregister();
          if (mE) return jX(EE) && WI.test(EE) ? this._storeMetaIdentifier(uE, EE, OE) : void uE.unregister();
          const pE = this._readMetaCookie(uE);
          return pE ? this._storeMetaIdentifier(uE, pE, OE) : OE ? {
            value: OE.value,
            pending: !OE.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(EE, mE) {
          if (!this.persistence) return;
          this.persistence.refreshKey(EE.persistenceKey);
          const XE = this._getPersistedMetaIdentifier(EE);
          (null == XE ? void 0 : XE.value) !== mE || XE.delivered || EE.register(mE, !0)
        }
        capture(EE, mE, XE) {
          var uE, OE;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void xl.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (hX(EE) || !jX(EE)) return void xl.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === EE && this._inCookielessMode()) return;
          const pE = !this.config.opt_out_useragent_filter && this._is_bot();
          if (pE && !this.config.__preview_capture_bot_pageviews) return;
          const lE = (null == XE ? void 0 : XE.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == lE ? void 0 : lE.isRateLimited) return void xl.critical("This capture call is ignored due to client rate limiting.");
          let UE;
          (null == mE ? void 0 : mE.$current_url) && !jX(null == mE ? void 0 : mE.$current_url) && (xl.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == mE || delete mE.$current_url), "$exception" !== EE || (null == XE ? void 0 : XE._originatedFromCaptureException) || xl.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (UE = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const DE = new Date,
            qE = (null == XE ? void 0 : XE.timestamp) || DE,
            CE = qO(null == XE ? void 0 : XE.uuid, OU);
          let IE = {
            uuid: CE,
            event: EE,
            properties: this.calculateEventProperties(EE, mE || {}, qE, CE)
          };
          "$pageview" === EE && this.config.__preview_capture_bot_pageviews && pE && (IE.event = "$bot_pageview", IE.properties.$browser_type = "bot"), lE && (IE.properties.$lib_rate_limit_remaining_tokens = lE.remainingTokens);
          const cE = "$feature_flag_called" === EE && !1 === IE.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == XE ? void 0 : XE.$set) && !cE && (IE.$set = null == XE ? void 0 : XE.$set);
          const LE = bX(null == mE ? void 0 : mE.$set) ? mE.$set : void 0,
            ME = TX(null == mE ? void 0 : mE.$unset) ? mE.$unset : [],
            eE = (null == XE ? void 0 : XE.$unset) || [],
            AE = EE => {
              var mE;
              const uE = !!(null == XE ? void 0 : XE.$set) && EE in XE.$set;
              return {
                hasProvided: uE || !!LE && EE in LE,
                provided: uE ? null == XE || null === (mE = XE.$set) || void 0 === mE ? void 0 : mE[EE] : null == LE ? void 0 : LE[EE],
                unset: -1 !== ME.indexOf(EE) || -1 !== eE.indexOf(EE)
              }
            },
            PE = AE(SE),
            oE = AE(sE),
            JE = [{
              channel: this._facebookClickIdChannel,
              hasProvided: PE.hasProvided,
              update: this._updateFacebookClickId(null == UE ? void 0 : UE.fbclid, PE.provided, PE.hasProvided, PE.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: oE.hasProvided,
              update: this._updateFacebookBrowserId(oE.provided, oE.hasProvided, oE.unset)
            }];
          for (const {
              channel: SE,
              hasProvided: sE,
              update: RE
            }
            of JE) RE && !0 === IE.properties.$process_person_profile && RE.pending && !sE && !cE && (IE.$set = JO({
            [SE.property]: RE.value
          }, IE.$set));
          const TE = null == XE ? void 0 : XE.$unset;
          TE && (IE.$unset = TE);
          const yE = cE ? void 0 : this._calculate_set_once_properties(null == XE ? void 0 : XE.$set_once, EE !== Zm, EE === rm);
          if (yE && (IE.$set_once = yE), (null == XE ? void 0 : XE._noTruncate) || (bE = this.config.properties_string_max_length, IE = function(EE, mE) {
              const XE = new Set;
              return function EE(uE, OE) {
                if (uE !== Object(uE)) return mE ? mE(uE) : uE;
                if (XE.has(uE)) return;
                let pE;
                if (XE.add(uE), TX(uE)) pE = [], Fl(uE, (mE => {
                  pE.push(EE(mE))
                }));
                else {
                  const mE = {};
                  wl(WX(uE) ? Yl(uE) : uE, ((uE, OE) => {
                    XE.has(uE) || (mE[OE] = EE(uE, OE))
                  })), pE = mE
                }
                return pE
              }(EE)
            }(IE, (EE => jX(EE) ? EE.slice(0, bE) : EE))), IE.timestamp = qE, hX(null == XE ? void 0 : XE.timestamp) || (IE.properties.$event_time_override_provided = !0, IE.properties.$event_time_override_system_time = DE), cE && (IE.properties = function(EE) {
              let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const XE = {},
                uE = mE => {
                  void 0 !== EE[mE] && (XE[mE] = EE[mE])
                };
              return Pp.forEach(uE), mE.forEach(uE), XE
            }(IE.properties, xI)), EE === hq || EE === jq) {
            const XE = null == mE ? void 0 : mE[zq],
              uE = null == mE ? void 0 : mE[Qq];
            cI({
              id: XE,
              current_iteration: uE
            }), IE.$set = JO(JO({}, IE.$set), {}, {
              [tC({
                id: XE,
                current_iteration: uE
              }, EE === jq ? "responded" : "dismissed")]: !0
            })
          } else EE === Hq && (IE.$set = JO(JO({}, IE.$set), {}, {
            [Sq]: (new Date).toISOString()
          }));
          var bE;
          if (EE === Bq) {
            const EE = null == mE ? void 0 : mE[Kq];
            EE && (IE.$set = JO(JO({}, IE.$set), {}, {
              [`${fq}/${EE}`]: (new Date).toISOString()
            }))
          }
          const HE = JO(JO({}, IE.properties.$set), IE.$set);
          if (HX(HE) || this.setPersonPropertiesForFlags(HE), !SX(this.config.before_send)) {
            const EE = this._runBeforeSend(IE);
            if (!EE) return;
            IE = EE, IE.uuid = qO(IE.uuid, OU)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && fI(EE) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const hE = JE.filter((EE => {
            let {
              channel: mE,
              update: XE
            } = EE;
            var uE, OE, pE;
            const lE = null !== (uE = null === (OE = IE.$set) || void 0 === OE ? void 0 : OE[mE.property]) && void 0 !== uE ? uE : bX(null === (pE = IE.properties) || void 0 === pE ? void 0 : pE.$set) ? IE.properties.$set[mE.property] : void 0;
            return (null == XE ? void 0 : XE.pending) && lE === XE.value
          }));
          this._internalEventEmitter.emit("eventCaptured", IE);
          const jE = null !== (uE = null == XE ? void 0 : XE._url) && void 0 !== uE ? uE : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            zE = "recordings" === (null == XE ? void 0 : XE._batchKey) || /\/s\/(?:\?|$)/.test(jE),
            QE = JO(JO(JO({
              method: "POST",
              url: jE,
              data: IE,
              compression: "best-available",
              preferSyncCompression: null == XE ? void 0 : XE.send_instantly,
              timestampMode: zE ? "body" : "capture-body",
              batchKey: null == XE ? void 0 : XE._batchKey
            }, zE && (null === (OE = IE.properties) || void 0 === OE ? void 0 : OE.$session_id) ? {
              batchGroup: IE.properties.$session_id + (IE.properties.$window_id ? `-${IE.properties.$window_id}` : "")
            } : {}), (null == XE ? void 0 : XE.transport) ? {
              transport: XE.transport
            } : {}), hE.length ? {
              fireCallbackOnDrop: !0,
              callback: EE => {
                if (EE.statusCode >= 200 && 300 > EE.statusCode)
                  for (const {
                      channel: mE,
                      update: XE
                    }
                    of hE) this._markMetaIdentifierDelivered(mE, XE.value)
              }
            } : {});
          if (!this.config.request_batching || XE && !(null == XE ? void 0 : XE._batchKey) || (null == XE ? void 0 : XE.send_instantly)) {
            var iE;
            let EE;
            !QE.transport && !QE.callback && HX(null !== (iE = this.config.request_headers) && void 0 !== iE ? iE : {}) && this._isPageUnloading && (EE = "sendBeacon"), this._send_retriable_request(QE, EE)
          } else this._requestQueue.enqueue(QE);
          return IE
        }
        _addCaptureHook(EE) {
          return this.on("eventCaptured", (mE => EE(mE.event, mE)))
        }
        getExtension(EE) {
          var mE;
          return null === (mE = this._browserClientAdapter) || void 0 === mE ? void 0 : mE.getExtension(EE)
        }
        _getBrowserClientAdapter() {
          var EE;
          return null !== (EE = this._browserClientAdapter) && void 0 !== EE ? EE : this._browserClientAdapter = new HI(this)
        }
        _registerExtensionEventProperties(EE) {
          this._extensionEventPropertyProducers.push(EE);
          let mE = !0;
          return () => {
            if (!mE) return;
            mE = !1;
            const XE = this._extensionEventPropertyProducers.indexOf(EE); - 1 !== XE && this._extensionEventPropertyProducers.splice(XE, 1)
          }
        }
        _processCookieIdentityChange() {
          let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var mE, XE, uE;
          return !!(null === (mE = this.persistence) || void 0 === mE ? void 0 : mE.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (uE = this.sessionPersistence) || void 0 === uE || uE.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (XE = this.featureFlags) || void 0 === XE || XE.reset(), EE && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(EE, mE, XE, uE, pE) {
          if (XE = XE || new Date, !this.persistence || !this.sessionPersistence) return mE;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const lE = pE ? void 0 : this.persistence.remove_event_timer(EE);
          let UE = JO({}, mE);
          if (UE.token = this.config.token, UE.$config_defaults = this.config.defaults, this._inCookielessMode() && (UE[zm] = !0), "$snapshot" === EE) {
            const EE = JO(JO({}, this.persistence.properties()), this.sessionPersistence.properties());
            return UE.distinct_id = EE.distinct_id, (!jX(UE.distinct_id) && !iX(UE.distinct_id) || zX(UE.distinct_id)) && xl.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), UE
          }
          const DE = function(EE, mE, XE) {
            let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var pE, lE, UE, DE;
            if (!lX) return {};
            const qE = EE ? [...vD, ...mE || []] : [],
              [CE, IE] = du(lX),
              [cE, LE] = function(EE) {
                for (let mE = 0; mO.length > mE; mE++) {
                  const [XE, uE, OE] = mO[mE], pE = EE.match(XE);
                  if (pE) {
                    const mE = OE && EE.match(OE) || pE;
                    return [uE, (null == mE ? void 0 : mE[1]) || ""]
                  }
                }
                return ["", ""]
              }(lX),
              ME = function() {
                const EE = "u" > typeof navigator ? navigator : void 0;
                return (null == EE ? void 0 : EE.brave) ? {
                  brave: !0
                } : {}
              }(),
              eE = {};
            hX(XE) || (eE.detectGoogleSearchApp = XE);
            const AE = {},
              PE = null === (pE = navigator) || void 0 === pE || null === (pE = pE.userAgentData) || void 0 === pE ? void 0 : pE.platform,
              oE = null === (lE = navigator) || void 0 === lE ? void 0 : lE.maxTouchPoints,
              JE = null == dm || null === (UE = dm.screen) || void 0 === UE ? void 0 : UE.width,
              TE = null == dm || null === (DE = dm.screen) || void 0 === DE ? void 0 : DE.height,
              yE = null == dm ? void 0 : dm.devicePixelRatio;
            hX(PE) || (AE.userAgentDataPlatform = PE), hX(oE) || (AE.maxTouchPoints = oE), hX(JE) || (AE.screenWidth = JE), hX(TE) || (AE.screenHeight = TE), hX(yE) || (AE.devicePixelRatio = yE);
            const bE = Gl(Vl({
              $os: CE,
              $os_version: IE,
              $browser: Yu(lX, navigator.vendor, ME, eE),
              $webview_app: cE,
              $webview_app_version: LE,
              $device: au(lX),
              $device_type: tu(lX, AE),
              $timezone: fD(),
              $timezone_offset: uq()
            }), {
              $current_url: wD(uE ? IO(null == mX ? void 0 : mX.href) : null == mX ? void 0 : mX.href, qE, VD),
              $host: null == mX ? void 0 : mX.host,
              $pathname: null == mX ? void 0 : mX.pathname,
              $raw_user_agent: lX.length > 1e3 ? lX.substring(0, 997) + "..." : lX,
              $browser_version: ru(lX, navigator.vendor, ME, eE),
              $browser_language: dD(),
              $browser_language_prefix: aD(),
              $screen_height: null == dm ? void 0 : dm.screen.height,
              $screen_width: null == dm ? void 0 : dm.screen.width,
              $viewport_height: null == dm ? void 0 : dm.innerHeight,
              $viewport_width: null == dm ? void 0 : dm.innerWidth,
              $lib: OE.LIB_NAME,
              $lib_version: OE.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return OE.SDK_DIST_CHANNEL && (bE.$sdk_dist_channel = OE.SDK_DIST_CHANNEL), bE
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: EE,
              windowId: mE
            } = this.sessionManager.checkAndGetSessionAndWindowId(pE, XE.getTime(), !0);
            UE.$session_id = EE, UE.$window_id = mE
          }
          this.sessionPropsManager && Gl(UE, this.sessionPropsManager.getSessionProps());
          try {
            var qE;
            if (this.sessionRecording) {
              const mE = this.sessionRecording.sdkDebugProperties,
                XE = !this._replayDebugPropertiesPaused && fI(EE);
              for (const EE in mE)(XE || LX(RI, EE)) && (UE[EE] = mE[EE])
            }
            UE.$sdk_debug_retry_queue_size = null === (qE = this._retryQueue) || void 0 === qE ? void 0 : qE.length
          } catch (EE) {
            UE.$sdk_debug_error_capturing_properties = String(EE)
          }
          let CE;
          if (this.requestRouter.region === lI && (UE.$lib_custom_api_host = this.config.api_host), CE = "$pageview" !== EE || pE ? "$pageleave" !== EE || pE ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(XE) : this.pageViewManager.doPageView(XE, uE), UE = Gl(UE, CE), "$pageview" === EE && EX && (UE.title = EX.title), !hX(lE)) {
            const EE = XE.getTime() - lE;
            UE.$duration = parseFloat((EE / 1e3).toFixed(3))
          }
          lX && this.config.opt_out_useragent_filter && (UE.$browser_type = this._is_bot() ? "bot" : "browser");
          const IE = this.persistence.properties(),
            cE = this.sessionPersistence.properties(),
            LE = UE.$groups,
            ME = IE.$groups;
          bX(LE) && !HX(LE) && (UE.$groups = JO(JO({}, bX(ME) ? ME : {}), LE)), wl(["$referrer", "$referring_domain"], (EE => {
            EE in IE && delete cE[EE]
          }));
          const eE = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const OE of this._extensionEventPropertyProducers.slice()) try {
              Gl(eE, OE())
            } catch (EE) {
              xl.error("Failed to produce browser extension event properties", EE)
            }
          UE = Gl({}, DE, IE, cE, JO(JO({}, eE), UE)), UE.$is_identified = this._isIdentified(), TX(this.config.property_denylist) ? wl(this.config.property_denylist, (function(EE) {
            delete UE[EE]
          })) : xl.error(sI + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const AE = this.config.sanitize_properties;
          AE && (xl.error(iI), UE = AE(UE, EE));
          const PE = this._hasPersonProcessing();
          return UE.$process_person_profile = PE, PE && !pE && this._requirePersonProcessing("_calculate_event_properties"), UE
        }
        _calculate_set_once_properties(EE) {
          let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var uE;
          if (!this.persistence || !this._hasPersonProcessing()) return EE;
          if (this._personProcessingSetOncePropertiesSent && !XE) return EE;
          const OE = this.persistence.get_initial_props(),
            pE = null === (uE = this.sessionPropsManager) || void 0 === uE ? void 0 : uE.getSetOnceProps();
          let lE = Gl({}, OE, pE || {}, EE || {});
          const UE = this.config.sanitize_properties;
          return UE && (xl.error(iI), lE = UE(lE, "$set_once")), mE && (this._personProcessingSetOncePropertiesSent = !0), HX(lE) ? void 0 : lE
        }
        register(EE, mE) {
          var XE;
          null === (XE = this.persistence) || void 0 === XE || XE.register(EE, mE)
        }
        register_once(EE, mE, XE) {
          var uE;
          null === (uE = this.persistence) || void 0 === uE || uE.register_once(EE, mE, XE)
        }
        register_for_session(EE) {
          var mE, XE;
          null === (mE = this.persistence) || void 0 === mE || mE.syncCookieProperties(), this._processCookieIdentityChange(), null === (XE = this.sessionPersistence) || void 0 === XE || XE.register(EE), Object.keys(EE).forEach((EE => this._sessionRegisteredPropKeys.add(EE))), this._persistSessionRegisteredPropKeys()
        }
        unregister(EE) {
          var mE;
          null === (mE = this.persistence) || void 0 === mE || mE.unregister(EE)
        }
        unregister_for_session(EE) {
          var mE;
          null === (mE = this.sessionPersistence) || void 0 === mE || mE.unregister(EE), this._sessionRegisteredPropKeys.delete(EE), this._persistSessionRegisteredPropKeys()
        }
        _register_single(EE, mE) {
          this.register({
            [EE]: mE
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((EE => {
            var mE;
            null === (mE = this.sessionPersistence) || void 0 === mE || mE.unregister(EE)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var EE;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (EE = this.sessionPersistence) || void 0 === EE ? void 0 : EE._disabled) || !jU._is_supported()) return void jU._remove(this._sessionRegisteredPropertiesStorageKey);
          const mE = [];
          this._sessionRegisteredPropKeys.forEach((EE => mE.push(EE))), mE.length > 0 ? jU._set(this._sessionRegisteredPropertiesStorageKey, mE) : jU._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(EE, mE) {
          var XE;
          return null === (XE = this.featureFlags) || void 0 === XE ? void 0 : XE.getFeatureFlag(EE, mE)
        }
        getFeatureFlagPayload(EE) {
          var mE;
          return null === (mE = this.featureFlags) || void 0 === mE ? void 0 : mE.getFeatureFlagPayload(EE)
        }
        getFeatureFlagResult(EE, mE) {
          var XE;
          return null === (XE = this.featureFlags) || void 0 === XE ? void 0 : XE.getFeatureFlagResult(EE, mE)
        }
        getAllFeatureFlags() {
          var EE, mE;
          return null !== (EE = null === (mE = this.featureFlags) || void 0 === mE ? void 0 : mE.getAllFeatureFlags()) && void 0 !== EE ? EE : []
        }
        isFeatureEnabled(EE, mE) {
          var XE, uE;
          return null !== (XE = null === (uE = this.featureFlags) || void 0 === uE ? void 0 : uE.isFeatureEnabled(EE, mE)) && void 0 !== XE ? XE : null == mE ? void 0 : mE.defaultValue
        }
        reloadFeatureFlags() {
          var EE;
          null === (EE = this.featureFlags) || void 0 === EE || EE.reloadFeatureFlags()
        }
        updateFlags(EE, mE, XE) {
          var uE;
          null === (uE = this.featureFlags) || void 0 === uE || uE.updateFlags(EE, mE, XE)
        }
        updateEarlyAccessFeatureEnrollment(EE, mE, XE) {
          var uE;
          null === (uE = this.featureFlags) || void 0 === uE || uE.updateEarlyAccessFeatureEnrollment(EE, mE, XE)
        }
        getEarlyAccessFeatures(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            XE = arguments.length > 2 ? arguments[2] : void 0;
          var uE;
          return null === (uE = this.featureFlags) || void 0 === uE ? void 0 : uE.getEarlyAccessFeatures(EE, mE, XE)
        }
        on(EE, mE) {
          return this._internalEventEmitter.on(EE, mE)
        }
        onFeatureFlags(EE) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(EE) : (EE([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(EE) {
          return this.surveys ? this.surveys.onSurveysLoaded(EE) : (EE([], {
            isLoaded: !1,
            error: SI
          }), () => {})
        }
        onSessionId(EE) {
          var mE, XE;
          return null !== (mE = null === (XE = this.sessionManager) || void 0 === XE ? void 0 : XE.onSessionId(EE)) && void 0 !== mE ? mE : () => {}
        }
        getSurveys(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(EE, mE) : EE([], {
            isLoaded: !1,
            error: SI
          })
        }
        getActiveMatchingSurveys(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(EE, mE) : EE([], {
            isLoaded: !1,
            error: SI
          })
        }
        onActiveMatchingSurveysChanged(EE) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(EE) : (EE([], {
            isLoaded: !1,
            error: SI
          }), () => {})
        }
        renderSurvey(EE, mE) {
          var XE;
          null === (XE = this.surveys) || void 0 === XE || XE.renderSurvey(EE, mE)
        }
        displaySurvey(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI;
          var XE;
          null === (XE = this.surveys) || void 0 === XE || XE.displaySurvey(EE, mE)
        }
        cancelPendingSurvey(EE) {
          var mE;
          null === (mE = this.surveys) || void 0 === mE || mE.cancelPendingSurvey(EE)
        }
        canRenderSurvey(EE) {
          var mE, XE;
          return null !== (mE = null === (XE = this.surveys) || void 0 === XE ? void 0 : XE.canRenderSurvey(EE)) && void 0 !== mE ? mE : {
            visible: !1,
            disabledReason: SI
          }
        }
        canRenderSurveyAsync(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var XE, uE;
          return null !== (XE = null === (uE = this.surveys) || void 0 === uE ? void 0 : uE.canRenderSurveyAsync(EE, mE)) && void 0 !== XE ? XE : Promise.resolve({
            visible: !1,
            disabledReason: SI
          })
        }
        _validateIdentifyId(EE) {
          return !EE || zX(EE) ? (xl.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === EE ? (xl.critical(`The string "${EE}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(EE.toLowerCase()) && !["undefined", "null"].includes(EE.toLowerCase()) || (xl.critical(`The string "${EE}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(EE, mE, XE) {
          if (!this.__loaded || !this.persistence) return xl.uninitializedWarning("posthog.identify");
          if (iX(EE) && (EE = EE.toString(), xl.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(EE)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const uE = this.get_distinct_id(),
            OE = this.persistence.syncCookieProperties() && this.get_distinct_id() !== uE,
            pE = this._processCookieIdentityChange(!1),
            lE = this.persistence._beginCookieSyncSuppression();
          let UE = !1;
          try {
            const uE = this.get_distinct_id();
            this.register({
              $user_id: EE
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: uE
            }, ""), EE !== uE && EE !== this.get_property("__alias") && (this.unregister(zE), this.register({
              distinct_id: EE
            }));
            const lE = (this.persistence.get_property("$user_state") || "anonymous") === wm,
              qE = EE !== uE,
              CE = !qE && lE;
            if (qE && lE) {
              var DE;
              const OE = this.config.reuseAnonymousId ? {
                distinct_id: EE
              } : {
                distinct_id: EE,
                $anon_distinct_id: uE
              };
              this.persistence.set_property(om, Gm), this.setPersonPropertiesForFlags({
                $set: mE || {},
                $set_once: XE || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", OE, {
                $set: mE || {},
                $set_once: XE || {}
              }) && (this._cachedPersonProperties = pI(EE, mE, XE)), null === (DE = this.featureFlags) || void 0 === DE || DE.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : uE)
            } else if (CE) {
              this.persistence.set_property(om, Gm);
              const uE = mE || {},
                OE = XE || {};
              this.setPersonPropertiesForFlags({
                $set: uE,
                $set_once: OE
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: uE,
                $set_once: OE
              }) && (this._cachedPersonProperties = pI(EE, mE, XE))
            } else(mE || XE) && this.setPersonProperties(mE, XE);
            qE || OE || pE ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(AE)) : CE && (mE || XE) && this.reloadFeatureFlags(), UE = !0
          } finally {
            lE && this.persistence._endCookieSyncSuppression(UE)
          }
        }
        setPersonProperties(EE, mE) {
          if (!EE && !mE) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const XE = pI(this.get_distinct_id(), EE, mE);
          this._cachedPersonProperties !== XE ? (this.setPersonPropertiesForFlags({
            $set: EE || {},
            $set_once: mE || {}
          }, !0), this.capture("$set", {
            $set: EE || {},
            $set_once: mE || {}
          }) && (this._cachedPersonProperties = XE)) : xl.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(EE) {
          var mE;
          const XE = (TX(EE) ? EE : [EE]).filter((EE => jX(EE) && EE.length > 0));
          0 !== XE.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (mE = this.featureFlags) || void 0 === mE || mE.unsetPersonPropertiesForFlags(XE, !0), this.capture("$set", {
            $unset: XE
          }), this._cachedPersonProperties = null)
        }
        group(EE, mE, XE) {
          var uE;
          if (!EE || !mE) return void xl.error("posthog.group requires a group type and group key");
          null === (uE = this.persistence) || void 0 === uE || uE.syncCookieProperties(), this._processCookieIdentityChange();
          const OE = this.getGroups(),
            pE = OE[EE] !== mE;
          if (pE && this.resetGroupPropertiesForFlags(EE), this.register({
              $groups: JO(JO({}, OE), {}, {
                [EE]: mE
              })
            }), (pE || XE) && this._hasPersonProcessing()) {
            const uE = {
              $group_type: EE,
              $group_key: mE
            };
            XE && (uE.$group_set = XE), this.capture(Zm, uE)
          }
          XE && this.setGroupPropertiesForFlags({
            [EE]: XE
          }), pE && !XE && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(EE) {
          let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var XE;
          null === (XE = this.featureFlags) || void 0 === XE || XE.setPersonPropertiesForFlags(EE, mE)
        }
        resetPersonPropertiesForFlags() {
          let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var mE;
          null === (mE = this.featureFlags) || void 0 === mE || mE.resetPersonPropertiesForFlags(EE)
        }
        setGroupPropertiesForFlags(EE) {
          let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var XE;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (XE = this.featureFlags) || void 0 === XE || XE.setGroupPropertiesForFlags(EE, mE))
        }
        resetGroupPropertiesForFlags(EE) {
          var mE;
          null === (mE = this.featureFlags) || void 0 === mE || mE.resetGroupPropertiesForFlags(EE)
        }
        reset(EE) {
          const mE = RX(EE) ? EE : null == EE ? void 0 : EE.resetDeviceID,
            XE = RX(EE) || null == EE ? void 0 : EE.bootstrap;
          this._reset(mE, !1, XE)
        }
        _reset(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            XE = arguments.length > 2 ? arguments[2] : void 0;
          var uE, OE, pE, lE, UE, DE;
          if (xl.info("reset"), !this.__loaded) return xl.uninitializedWarning("posthog.reset");
          const qE = null == XE ? void 0 : XE.sessionID;
          this.config.bootstrap = XE || (null === (uE = this._originalUserConfig) || void 0 === uE ? void 0 : uE.bootstrap) || {}, null === (OE = this.featureFlags) || void 0 === OE || null === (pE = OE.updateConfig) || void 0 === pE || pE.call(OE, this.config, this._shouldDisableFlags());
          const CE = this.get_property(hE),
            IE = this.get_property(jE),
            cE = this.get_property(nE);
          null === (lE = this.sessionRecording) || void 0 === lE || lE.flushBeforeIdentityReset();
          const LE = this.is_capturing();
          mE || this.consent.reset(), mE || !LE || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const ME = null === (UE = this.persistence) || void 0 === UE || null === (DE = UE._beginCookieSyncSuppression) || void 0 === DE ? void 0 : DE.call(UE),
            eE = this._isConsentTransition;
          this._isConsentTransition = eE || mE;
          let AE = !1;
          try {
            var PE, oE, JE, TE, yE, bE, HE, zE, QE, SE, iE, sE, RE;
            if (null === (PE = this.persistence) || void 0 === PE || PE.clear(), null === (oE = this.sessionPersistence) || void 0 === oE || oE.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), hX(cE) || null === (SE = this.persistence) || void 0 === SE || SE.register({
                $session_recording_remote_config: cE
              }), null === (JE = this.surveys) || void 0 === JE || JE.reset(), null === (TE = this.featureFlags) || void 0 === TE || TE.reset(), null === (yE = this.conversations) || void 0 === yE || yE.reset(), null === (bE = this.logs) || void 0 === bE || bE.reset(), null === (HE = this.metrics) || void 0 === HE || HE.reset(), null === (zE = this.persistence) || void 0 === zE || zE.set_property("$user_state", "anonymous"), null === (QE = this.sessionManager) || void 0 === QE || QE.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: jm,
              $device_id: null
            }, "");
            else {
              const mE = this.config.get_device_id(OU());
              this.register_once({
                distinct_id: mE,
                $device_id: EE ? mE : CE
              }, ""), EE || hX(IE) || this.register({
                [jE]: IE
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), XE && (XE.distinctID && !this._inCookielessMode() && (null === (RE = this.persistence) || void 0 === RE || RE.set_property("$user_state", XE.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: XE.distinctID
              })), null === (iE = this.featureFlags) || void 0 === iE || iE.initialize(), !SX(qE) && !(null === (sE = this.sessionManager) || void 0 === sE ? void 0 : sE.setBootstrapSessionId(qE, !0)))) {
              const EE = JO({}, XE);
              delete EE.sessionID, this.config.bootstrap = EE
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, AE = !0
          } finally {
            var BE, fE;
            this._isConsentTransition = eE, ME && (null === (BE = this.persistence) || void 0 === BE || null === (fE = BE._endCookieSyncSuppression) || void 0 === fE || fE.call(BE, AE))
          }
          this.reloadFeatureFlags()
        }
        shutdown(EE) {
          var mE = this;
          return nX((function*() {
            if (!mE.__loaded) return void xl.uninitializedWarning("posthog.shutdown");
            mE._isShutdown = !0, clearTimeout(mE._extensionInitTimeout), mE._extensionInitTimeout = void 0;
            const EE = mE._featureFlagsReloadingUnsubscribe;
            mE._featureFlagsReloadingUnsubscribe = void 0;
            for (const XE of [() => {
                var EE;
                return null === (EE = mE.sessionRecording) || void 0 === EE ? void 0 : EE.dispose()
              }, () => {
                var EE;
                return null === (EE = mE.logs) || void 0 === EE ? void 0 : EE.flushLogs("sendBeacon")
              }, () => {
                var EE;
                return null === (EE = mE.metrics) || void 0 === EE ? void 0 : EE.flush("sendBeacon")
              }, () => {
                var EE;
                return null === (EE = mE.metrics) || void 0 === EE ? void 0 : EE.dispose()
              }, () => {
                var EE;
                return null === (EE = mE.logs) || void 0 === EE ? void 0 : EE.dispose()
              }, () => {
                var EE;
                return null === (EE = mE.surveys) || void 0 === EE ? void 0 : EE.dispose()
              }, () => {
                var EE;
                return null === (EE = mE.autocapture) || void 0 === EE ? void 0 : EE.dispose()
              }, () => null == EE ? void 0 : EE(), () => {
                var EE;
                return null === (EE = mE._requestQueue) || void 0 === EE ? void 0 : EE.unload()
              }, () => {
                var EE;
                return null === (EE = mE._retryQueue) || void 0 === EE ? void 0 : EE.unload()
              }, () => {
                var EE;
                return null === (EE = mE.featureFlags) || void 0 === EE ? void 0 : EE.destroy()
              }, () => {
                var EE;
                return null === (EE = mE.persistence) || void 0 === EE ? void 0 : EE.destroy()
              }, () => {
                var EE;
                return null === (EE = mE.sessionPersistence) || void 0 === EE ? void 0 : EE.destroy()
              }]) try {
              const EE = XE();
              EE && yX(EE.then) && EE.then(void 0, (EE => {
                xl.error("Error during shutdown", EE)
              }))
            } catch (EE) {
              xl.error("Error during shutdown", EE)
            }
          }))()
        }
        setIdentity(EE, mE) {
          var XE;
          delete this.config.identity_claims, this.config.identity_distinct_id = EE, this.config.identity_hash = mE, this.alias(EE), null === (XE = this.conversations) || void 0 === XE || XE._onIdentityChanged()
        }
        clearIdentity() {
          var EE;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (EE = this.conversations) || void 0 === EE || EE._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var EE, mE;
          return null !== (EE = null === (mE = this.sessionManager) || void 0 === mE ? void 0 : mE.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== EE ? EE : ""
        }
        get_session_replay_url(EE) {
          if (!this.sessionManager) return "";
          const {
            sessionId: mE,
            sessionStartTimestamp: XE
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let uE = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${mE}`);
          if ((null == EE ? void 0 : EE.withTimestamp) && XE) {
            var OE;
            const mE = null !== (OE = EE.timestampLookBack) && void 0 !== OE ? OE : 10;
            if (!XE) return uE;
            uE += `?t=${Math.max(Math.floor(((new Date).getTime()-XE)/1e3)-mE,0)}`
          }
          return uE
        }
        alias(EE, mE) {
          return EE === this.get_property("$people_distinct_id") ? (xl.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (hX(mE) && (mE = this.get_distinct_id()), EE !== mE ? (this._register_single(zE, EE), this.capture("$create_alias", {
            alias: EE,
            distinct_id: mE
          })) : (xl.warn("alias matches current distinct_id - skipping api call."), this.identify(EE), -1)) : void 0
        }
        set_config(EE) {
          const mE = JO({}, this.config);
          if (bX(EE)) {
            var XE, uE, OE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE;
            Gl(this.config, vI(EE));
            const yE = this._is_persistence_disabled();
            if (this.persistence) {
              const EE = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var PE, oE;
              if (EE && this.sessionPersistence !== this.persistence && (null === (PE = this.sessionPersistence) || void 0 === PE || PE.remove(), null === (oE = this.sessionPersistence) || void 0 === oE || oE.destroy()), this.persistence.update_config(this.config, mE, yE), EE) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Aq(JO(JO({}, this.config), {}, {
                persistence: "sessionStorage"
              }), yE, !1);
              else {
                var JE;
                null === (JE = this.sessionPersistence) || void 0 === JE || JE.update_config(JO(JO({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), JO(JO({}, mE), {}, {
                  persistence: "sessionStorage"
                }), yE)
              }
            }
            const bE = this._checkLocalStorageForDebug(this.config.debug);
            var TE;
            RX(bE) && (this.config.debug = bE), RX(this.config.debug) && (this.config.debug ? (pE.DEBUG = !0, IU._is_supported() && IU._set("ph_debug", !0), xl.info("set_config", {
              config: EE,
              oldConfig: mE,
              newConfig: JO({}, this.config)
            })) : (pE.DEBUG = !1, IU._is_supported() && IU._remove("ph_debug"))), null === (XE = this.featureFlags) || void 0 === XE || null === (uE = XE.updateConfig) || void 0 === uE || uE.call(XE, this.config, this._shouldDisableFlags()), null === (OE = this.exceptionObserver) || void 0 === OE || OE.onConfigChange(), null === (lE = this.exceptions) || void 0 === lE || lE.onConfigChange(), null === (UE = this.metrics) || void 0 === UE || UE.onConfigChange(), null === (DE = this.webMCP) || void 0 === DE || DE.startIfEnabled(), null === (qE = this.sessionRecording) || void 0 === qE || qE.startIfEnabledOrStop(), null === (CE = this.tracingHeaders) || void 0 === CE || CE.startIfEnabledOrStop(), null === (IE = this.autocapture) || void 0 === IE || IE.startIfEnabled(), null === (cE = this.heatmaps) || void 0 === cE || cE.startIfEnabled(), ("capture_pageview" in EE || "disable_capture_url_hashes" in EE) && (null === (TE = this.historyAutocapture) || void 0 === TE || TE.startIfEnabledOrStop()), null === (LE = this.exceptionObserver) || void 0 === LE || LE.startIfEnabledOrStop(), null === (ME = this.deadClicksAutocapture) || void 0 === ME || ME.startIfEnabledOrStop(), null === (eE = this.surveys) || void 0 === eE || eE.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (AE = this.externalIntegrations) || void 0 === AE || AE.startIfEnabledOrStop(), !mE.segment && this.config.segment && this.persistence && hD(this, zI, !1)
          }
        }
        _overrideSDKInfo(EE, mE) {
          pE.LIB_NAME = EE, pE.LIB_VERSION = mE
        }
        startSessionRecording(EE) {
          const mE = !0 === EE,
            XE = {
              sampling: mE || !!(null == EE ? void 0 : EE.sampling),
              linked_flag: mE || !!(null == EE ? void 0 : EE.linked_flag),
              url_trigger: mE || !!(null == EE ? void 0 : EE.url_trigger),
              event_trigger: mE || !!(null == EE ? void 0 : EE.event_trigger)
            };
          var uE, OE, pE, lE, UE;
          Object.values(XE).some(Boolean) && (null === (uE = this.sessionManager) || void 0 === uE || uE.checkAndGetSessionAndWindowId(), XE.sampling && (null === (OE = this.sessionRecording) || void 0 === OE || OE.overrideSampling()), XE.linked_flag && (null === (pE = this.sessionRecording) || void 0 === pE || pE.overrideLinkedFlag()), XE.url_trigger && (null === (lE = this.sessionRecording) || void 0 === lE || lE.overrideTrigger("url")), XE.event_trigger && (null === (UE = this.sessionRecording) || void 0 === UE || UE.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var EE;
          return !!(null === (EE = this.sessionRecording) || void 0 === EE ? void 0 : EE.started)
        }
        captureException(EE, mE) {
          try {
            if (!this.exceptions) return;
            const XE = this.exceptions.buildProperties(EE, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(JO(JO({}, XE), mE))
          } catch (EE) {
            return
          }
        }
        addExceptionStep(EE, mE) {
          var XE;
          null === (XE = this.exceptions) || void 0 === XE || XE.addExceptionStep(EE, mE)
        }
        captureLog(EE) {
          var mE;
          null === (mE = this.logs) || void 0 === mE || mE.captureLog(EE)
        }
        get logger() {
          var mE, XE;
          return null !== (mE = null === (XE = this.logs) || void 0 === XE ? void 0 : XE.logger) && void 0 !== mE ? mE : EE._noopLogger
        }
        startExceptionAutocapture(EE) {
          this.set_config({
            capture_exceptions: null == EE || EE
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(EE) {
          var mE, XE;
          return null !== (mE = null === (XE = this.toolbar) || void 0 === XE ? void 0 : XE.loadToolbar(EE)) && void 0 !== mE && mE
        }
        get_property(EE) {
          var mE;
          return null === (mE = this.persistence) || void 0 === mE ? void 0 : mE.props[EE]
        }
        getSessionProperty(EE) {
          var mE;
          return null === (mE = this.sessionPersistence) || void 0 === mE ? void 0 : mE.props[EE]
        }
        toString() {
          var EE;
          let mE = null !== (EE = this.config.name) && void 0 !== EE ? EE : NI;
          return mE !== NI && (mE = "posthog." + mE), mE
        }
        _isIdentified() {
          var EE, mE;
          return "identified" === (null === (EE = this.persistence) || void 0 === EE ? void 0 : EE.get_property("$user_state")) || "identified" === (null === (mE = this.sessionPersistence) || void 0 === mE ? void 0 : mE.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var EE, mE;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && HX(this.getGroups()) && !(null === (EE = this.persistence) || void 0 === EE || null === (EE = EE.props) || void 0 === EE ? void 0 : EE.__alias) && !(null === (mE = this.persistence) || void 0 === mE || null === (mE = mE.props) || void 0 === mE ? void 0 : mE.$epp))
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
        _requirePersonProcessing(EE) {
          return "never" === this.config.person_profiles ? (xl.error(EE + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(hm, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const EE = this.consent.isOptedOut();
          return this.config.disable_persistence || EE && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var EE, mE;
          const XE = this._is_persistence_disabled();
          var uE, OE, pE;
          return this.is_capturing() || null === (uE = this.logs) || void 0 === uE || uE._onOptOut(), (null === (EE = this.persistence) || void 0 === EE ? void 0 : EE._disabled) !== XE && (null === (OE = this.persistence) || void 0 === OE || OE.set_disabled(XE)), (null === (mE = this.sessionPersistence) || void 0 === mE ? void 0 : mE._disabled) !== XE && (null === (pE = this.sessionPersistence) || void 0 === pE || pE.set_disabled(XE)), this._persistSessionRegisteredPropKeys(), XE
        }
        opt_in_capturing(mE) {
          var XE;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var uE, OE, pE, lE, UE, DE;
              null === (uE = this.sessionRecording) || void 0 === uE || uE.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (OE = this.sessionManager) || void 0 === OE || OE.destroy(), null === (pE = this.pageViewManager) || void 0 === pE || pE.destroy(), this.sessionManager = new ZC(this), this.pageViewManager = new SD(this), this.persistence && (this.sessionPropsManager = new VC(this, this.sessionManager, this.persistence));
              const mE = null !== (lE = null === (UE = this.config.__extensionClasses) || void 0 === UE ? void 0 : UE.sessionRecording) && void 0 !== lE ? lE : null === (DE = EE.__defaultExtensionClasses) || void 0 === DE ? void 0 : DE.sessionRecording;
              var qE, CE;
              mE && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new mE(this)), this._lastRemoteConfig && (null === (qE = this.sessionRecording) || void 0 === qE || null === (CE = qE.onRemoteConfig) || void 0 === CE || CE.call(qE, this._lastRemoteConfig)))
            }
            var IE, cE;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (XE = this.sessionRecording) || void 0 === XE || XE.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (IE = this.surveys) || void 0 === IE || IE.loadIfEnabled()), (hX(null == mE ? void 0 : mE.captureEventName) || (null == mE ? void 0 : mE.captureEventName)) && this.capture(null !== (cE = null == mE ? void 0 : mE.captureEventName) && void 0 !== cE ? cE : "$opt_in", null == mE ? void 0 : mE.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else xl.warn(QI)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : xl.warn(QI)
        }
        _enterCookielessMode() {
          var EE, mE;
          const XE = this.sessionRecording;
          null == XE || XE.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: jm,
            $device_id: null
          }), this._removeExtension(XE), this.sessionRecording = void 0, null === (EE = this.sessionManager) || void 0 === EE || EE.destroy(), null === (mE = this.pageViewManager) || void 0 === mE || mE.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const EE = this.consent.consent;
          return 1 === EE ? "granted" : 0 === EE ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return tm ? dC(tm, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          EX && ("visible" === EX.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Ym, {
            title: EX.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (EX.removeEventListener(yE, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Zl(EX, yE, this._visibilityStateListener)))
        }
        debug(EE) {
          !1 === EE ? (null == dm || dm.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == dm || dm.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const EE = this._originalUserConfig || {};
          return "advanced_disable_flags" in EE ? !!EE.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (xl.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(EE, mE, XE, uE, OE) {
            const pE = mE in EE && !SX(EE[mE]),
              lE = XE in EE && !SX(EE[XE]);
            return pE ? EE[mE] : !!lE && (OE && OE.warn(`Config field '${XE}' is deprecated. Please use '${mE}' instead. The old field will be removed in a future major version.`), EE[XE])
          }(EE, "advanced_disable_flags", "advanced_disable_decide", 0, xl)
        }
        _runBeforeSend(EE) {
          var mE;
          if (SX(this.config.before_send)) return EE;
          const XE = Object.keys(null !== (mE = EE.properties) && void 0 !== mE ? mE : {}).filter(fX),
            uE = TX(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let OE = EE;
          for (const pE of uE) try {
            if (OE = pE(OE), SX(OE)) {
              const mE = `Event '${EE.event}' was rejected in beforeSend function`;
              return BX(EE.event) ? xl.warn(`${mE}. This can cause unexpected behavior.`) : xl.info(mE), null
            }
            OE.properties && !HX(OE.properties) || xl.warn(`Event '${EE.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (mE) {
            return xl.error(`Error in beforeSend function for event '${EE.event}':`, mE), null
          }
          for (const pE of XE)
            if (OE.properties && SX(OE.properties[pE])) return xl.warn(`Event '${EE.event}' had its '${pE}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return OE
        }
        getPageViewId() {
          var EE;
          return null === (EE = this.pageViewManager._currentPageview) || void 0 === EE ? void 0 : EE.pageViewId
        }
        captureTraceFeedback(EE, mE) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(EE),
            $ai_feedback_text: mE
          })
        }
        captureTraceMetric(EE, mE, XE) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(EE),
            $ai_metric_name: mE,
            $ai_metric_value: String(XE)
          })
        }
        _checkLocalStorageForDebug(EE) {
          const mE = RX(EE) && !EE,
            XE = IU._is_supported() && "true" === IU._get("ph_debug");
          return !mE && (!!XE || EE)
        }
      };
    VI.__defaultExtensionClasses = {}, VI._noopLogger = (() => {
        const EE = () => {};
        return {
          trace: EE,
          debug: EE,
          info: EE,
          warn: EE,
          error: EE,
          fatal: EE
        }
      })(),
      function(EE, mE) {
        for (let XE = 0; mE.length > XE; XE++) EE.prototype[mE[XE]] = nl(EE.prototype[mE[XE]])
      }(VI, ["identify"]);
    var YI = class {
      constructor(EE) {
        this.disabled = !1 === EE;
        const mE = bX(EE) ? EE : {};
        this.thresholdPx = mE.threshold_px || 30, this.timeoutMs = mE.timeout_ms || 1e3, this.clickCount = mE.click_count || 3, this.clicks = []
      }
      isRageClick(EE, mE, XE) {
        if (this.disabled) return !1;
        const uE = this.clicks[this.clicks.length - 1];
        if (uE && Math.abs(EE - uE.x) + Math.abs(mE - uE.y) < this.thresholdPx && this.timeoutMs > XE - uE.timestamp) {
          if (this.clicks.push({
              x: EE,
              y: mE,
              timestamp: XE
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: EE,
          y: mE,
          timestamp: XE
        }];
        return !1
      }
    };
    const kI = "$copy_autocapture",
      rI = Nl("[AutoCapture]");

    function ZI(EE, mE) {
      return mE.length > EE ? mE.slice(0, EE) + "..." : mE
    }

    function dI(EE) {
      if (EE.previousElementSibling) return EE.previousElementSibling;
      let mE = EE;
      do {
        mE = mE.previousSibling
      } while (mE && !iU(mE));
      return mE
    }
    var aI = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(EE) {
          var mE;
          if (!pD(EE)) return !0;
          const XE = null !== (mE = this._refreshConfig().css_selector_ignorelist) && void 0 !== mE ? mE : nU,
            uE = new Set;
          let OE = EE;
          for (; OE;) {
            if (uE.size >= 1e3 || uE.has(OE)) return !0;
            uE.add(OE);
            const EE = OE,
              mE = gU(EE);
            if (LX(mE, "ph-no-capture") || LX(mE, "ph-sensitive") || lD(EE) || XE.some((mE => wU(EE, mE)))) return !0;
            const pE = OE.parentNode;
            OE = BU(pE) ? pE.host : pE && iU(pE) ? pE : null
          }
          return !1
        }
        _trackPointer(EE) {
          if (!this.isEnabled || "pointercancel" === EE.type) return void this._clearPointer();
          if ("pointerdown" === EE.type) {
            this._clearPointer();
            const XE = NU(EE);
            var mE;
            return void(EE.isPrimary && 0 === EE.button && !EE.ctrlKey && XE && iU(XE) && (this._pointerDown = {
              target: XE,
              excluded: this._isExcludedPointerTarget(XE),
              id: EE.pointerId,
              x: EE.clientX,
              y: EE.clientY,
              released: !1,
              distinctId: null === (mE = this._client) || void 0 === mE ? void 0 : mE.distinctId
            }))
          }
          const XE = this._pointerDown;
          XE && (EE.pointerId !== XE.id || Math.abs(EE.clientX - XE.x) > 5 || Math.abs(EE.clientY - XE.y) > 5 ? this._clearPointer() : "pointerup" === EE.type && (XE.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(EE) {
          var mE;
          const XE = this._pointerDown;
          this._clearPointer();
          const uE = NU(EE);
          if ((null == XE ? void 0 : XE.released) && XE.target.isConnected && XE.distinctId === (null === (mE = this._client) || void 0 === mE ? void 0 : mE.distinctId) && EE.pointerId === XE.id && (EE.detail > 0 || "touch" === EE.pointerType || "pen" === EE.pointerType) && 0 === EE.button && 5 >= Math.abs(EE.clientX - XE.x) && 5 >= Math.abs(EE.clientY - XE.y) && uE && (sU(uE, "html") || sU(uE, "body"))) {
            var OE;
            if (XE.excluded) return null;
            const EE = null !== (OE = this._refreshConfig().css_selector_ignorelist) && void 0 !== OE ? OE : nU;
            return [uE, null == EX ? void 0 : EX.documentElement, null == EX ? void 0 : EX.body].some((mE => {
              if (!mE) return !1;
              const XE = gU(mE);
              return LX(XE, "ph-no-capture") || LX(XE, "ph-sensitive") || !pD(mE) || lD(mE) || EE.some((EE => wU(mE, EE)))
            })) ? null : XE.target
          }
        }
        constructor(EE) {
          this._configSource = EE, this.name = oI, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new YI(this._config.rageclick), this._elementSelectors = null
        }
        setup(EE) {
          this._compileUrlPatterns(), this._client = EE;
          const mE = EE.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? mE.dispose() : (this._remoteConfigSubscription = mE, this.startIfEnabled())
        }
        dispose() {
          var EE;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (EE = this._remoteConfigSubscription) || void 0 === EE || EE.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var EE, mE;
          return this._refreshConfig(), this._config.url_allowlist = null === (EE = this._config.url_allowlist) || void 0 === EE ? void 0 : EE.map((EE => new RegExp(EE))), this._config.url_ignorelist = null === (mE = this._config.url_ignorelist) || void 0 === mE ? void 0 : mE.map((EE => new RegExp(EE))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void rI.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!dm || !EX) return;
          const EE = this._domEventHandler = EE => {
            EE = EE || (null == dm ? void 0 : dm.event);
            try {
              if ("blur" === EE.type) return void this._clearPointer();
              if (0 === EE.type.indexOf("pointer")) return void this._trackPointer(EE);
              const mE = "click" === EE.type ? this._recoverClickTarget(EE) : void 0;
              if (QX(mE)) return;
              this._captureEvent(EE, "$autocapture", mE)
            } catch (EE) {
              rI.error("Failed to capture event", EE)
            }
          };
          if (Zl(dm, "blur", EE), Zl(EX, "submit", EE, {
              capture: !0
            }), Zl(EX, "change", EE, {
              capture: !0
            }), Zl(EX, "click", EE, {
              capture: !0
            }), wl(["pointerdown", "pointermove", "pointerup", "pointercancel"], (mE => {
              Zl(EX, mE, EE, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const EE = this._copiedTextHandler = EE => {
              EE = EE || (null == dm ? void 0 : dm.event);
              try {
                this._captureEvent(EE, kI)
              } catch (EE) {
                rI.error("Failed to capture clipboard event", EE)
              }
            };
            Zl(EX, "copy", EE, {
              capture: !0
            }), Zl(EX, "cut", EE, {
              capture: !0
            }), Zl(EX, "paste", EE, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == dm || dm.removeEventListener("blur", this._domEventHandler), wl(["pointerdown", "pointermove", "pointerup", "pointercancel"], (EE => {
            null == EX || EX.removeEventListener(EE, this._domEventHandler, !0)
          })), null == EX || EX.removeEventListener("submit", this._domEventHandler, !0), null == EX || EX.removeEventListener("change", this._domEventHandler, !0), null == EX || EX.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == EX || EX.removeEventListener("copy", this._copiedTextHandler, !0), null == EX || EX.removeEventListener("cut", this._copiedTextHandler, !0), null == EX || EX.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(EE) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !EE.ok) return void this.startIfEnabled();
          const mE = EE.config;
          mE.elementsChainAsString && (this._elementsChainAsString = mE.elementsChainAsString);
          const XE = mE.autocapture_opt_out;
          var uE;
          RX(XE) && (null === (uE = this._client) || void 0 === uE || uE.kv.set("$autocapture_disabled_server_side", XE), this._isDisabledServerSide = XE), this.startIfEnabled()
        }
        setElementSelectors(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          EE.size ? this._elementSelectorsByOwner.set(mE, new Set(EE)) : this._elementSelectorsByOwner.delete(mE);
          const XE = new Set;
          this._elementSelectorsByOwner.forEach((EE => {
            EE.forEach((EE => XE.add(EE)))
          })), this._elementSelectors = XE
        }
        getElementSelectors(EE, mE) {
          var XE;
          const uE = [];
          return null === (XE = this._elementSelectors) || void 0 === XE || XE.forEach((XE => {
            const OE = null == EX ? void 0 : EX.querySelectorAll(XE);
            null == OE || OE.forEach((OE => {
              EE !== OE && mE !== OE || LX(uE, XE) || uE.push(XE)
            }))
          })), uE
        }
        get isEnabled() {
          var EE, mE;
          if (this._disposed) return !1;
          const XE = null === (EE = this._client) || void 0 === EE ? void 0 : EE.kv.get(fE),
            uE = this._isDisabledServerSide,
            OE = this._refreshConfig();
          if (!OE.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const pE = OE.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (QX(uE) && !RX(XE) && !pE) return !1;
          const lE = null !== (mE = this._isDisabledServerSide) && void 0 !== mE ? mE : !!XE;
          return !!OE.enabled && !lE
        }
        _captureEvent(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            XE = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let uE = XE || NU(EE);
          RU(uE) && (uE = uE.parentNode || null);
          const OE = this._compileUrlPatterns();
          var pE;
          "$autocapture" === mE && "click" === EE.type && EE instanceof MouseEvent && OE.rageclick && (null === (pE = this.rageclicks) || void 0 === pE ? void 0 : pE.isRageClick(EE.clientX, EE.clientY, EE.timeStamp || (new Date).getTime())) && XD(uE, OE.rageclick) && this._captureEvent(EE, "$rageclick", XE);
          const lE = mE === kI,
            UE = lE ? JO(JO({}, OE), {}, {
              dom_event_allowlist: void 0
            }) : OE;
          if (uE && function(EE, mE, XE, uE, OE, pE) {
              var lE;
              if (!dm || uD(EE)) return !1;
              if ((null == XE ? void 0 : XE.url_allowlist) && !KU(XE.url_allowlist, pE)) return !1;
              if ((null == XE ? void 0 : XE.url_ignorelist) && KU(XE.url_ignorelist, pE)) return !1;
              if (null == XE ? void 0 : XE.dom_event_allowlist) {
                const EE = XE.dom_event_allowlist;
                if (EE && !EE.some((EE => mE.type === EE))) return !1
              }
              const {
                parentIsUsefulElement: UE,
                targetElementList: DE
              } = OD(EE, uE);
              if (! function(EE, mE) {
                  const XE = null == mE ? void 0 : mE.element_allowlist;
                  if (hX(XE)) return !0;
                  for (const uE of EE)
                    if (XE.some((EE => uE.tagName.toLowerCase() === EE))) return !0;
                  return !1
                }(DE, XE)) return !1;
              if (!GU(DE, null == XE ? void 0 : XE.css_selector_allowlist)) return !1;
              if (GU(DE, null !== (lE = null == XE ? void 0 : XE.css_selector_ignorelist) && void 0 !== lE ? lE : nU)) return !1;
              try {
                const XE = dm.getComputedStyle(EE);
                if (XE && "pointer" === XE.getPropertyValue("cursor") && "click" === mE.type) return !0
              } catch (EE) {}
              const qE = EE.tagName.toLowerCase();
              switch (qE) {
                case "html":
                  return !1;
                case "form":
                  return (OE || ["submit"]).indexOf(mE.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (OE || ["change", "click"]).indexOf(mE.type) >= 0;
                default:
                  return UE ? (OE || ["click"]).indexOf(mE.type) >= 0 : (OE || ["click"]).indexOf(mE.type) >= 0 && (FU.indexOf(qE) > -1 || "true" === EE.getAttribute("contenteditable"))
              }
            }(uE, EE, UE, lE, lE ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: OE.getCurrentUrl
              }
            })) {
            var DE;
            const {
              props: XE,
              explicitNoCapture: pE,
              target: lE
            } = function(EE, mE) {
              let {
                e: XE,
                maskAllElementAttributes: uE,
                maskAllText: OE,
                elementAttributeIgnoreList: pE,
                elementsChainAsString: lE,
                disableCaptureUrlHashes: UE
              } = mE;
              var DE, qE;
              if (!iU(EE)) return {
                props: {}
              };
              const CE = [EE],
                IE = new Set([EE]);
              let cE = EE;
              for (; cE.parentNode && !sU(cE, "body") && 1e3 > CE.length;)
                if (BU(cE.parentNode)) {
                  const EE = cE.parentNode.host;
                  if (IE.has(EE)) break;
                  IE.add(EE), CE.push(EE), cE = EE
                } else {
                  if (!iU(cE.parentNode)) break;
                  if (IE.has(cE.parentNode)) break;
                  IE.add(cE.parentNode), CE.push(cE.parentNode), cE = cE.parentNode
                } const LE = "click" === XE.type && "http://www.w3.org/2000/svg" === EE.namespaceURI ? CE.findIndex((EE => sU(EE, "button") || sU(EE, "a"))) : -1;
              LE > 0 && (OE = OE || CE.slice(0, LE + 1).some((EE => !pD(EE) || lD(EE))));
              const ME = [],
                eE = {};
              let AE, PE = !1,
                oE = !1;
              if (wl(CE, (EE => {
                  const mE = pD(EE);
                  if (sU(EE, "a") && !uE && !(null == pE ? void 0 : pE.includes("href"))) {
                    const XE = EE.getAttribute("href");
                    PE = !!(mE && XE && MD(XE)) && (UE ? IO(XE) : XE)
                  }
                  LX(gU(EE), "ph-no-capture") && (oE = !0), ME.push(function(EE, mE, XE, uE) {
                    let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const pE = EE.tagName.toLowerCase(),
                      lE = {
                        tag_name: pE
                      };
                    FU.indexOf(pE) > -1 && !XE && (lE.$el_text = "a" === pE.toLowerCase() || "button" === pE.toLowerCase() ? ZI(1024, eD(EE)) : ZI(1024, xU(EE)));
                    const UE = gU(EE);
                    mE || (null == uE ? void 0 : uE.includes("class")) || 0 >= UE.length || (lE.classes = UE.filter((function(EE) {
                      return "" !== EE
                    }))), wl(EE.attributes, (function(XE) {
                      var pE;
                      if ((!lD(EE) || -1 !== ["name", "id", "class", "aria-label"].indexOf(XE.name)) && !(null == uE ? void 0 : uE.includes(XE.name)) && !mE && MD(XE.value) && (!jX(pE = XE.name) || "_ngcontent" !== pE.substring(0, 10) && "_nghost" !== pE.substring(0, 7))) {
                        let EE = XE.value;
                        "class" === XE.name && (EE = fU(EE).join(" ")), lE["attr__" + XE.name] = ZI(1024, "href" === XE.name && OE ? IO(EE) : EE)
                      }
                    }));
                    let DE = 1,
                      qE = 1,
                      CE = EE;
                    for (; CE = dI(CE);) DE++, CE.tagName === EE.tagName && qE++;
                    return lE.nth_child = DE, lE.nth_of_type = qE, lE
                  }(EE, uE, OE, pE, UE)), wl(function(EE) {
                    if (!pD(EE)) return {};
                    const mE = {};
                    return wl(EE.attributes, (function(EE) {
                      if (EE.name && 0 === EE.name.indexOf("data-ph-capture-attribute")) {
                        const XE = EE.name.replace("data-ph-capture-attribute-", ""),
                          uE = EE.value;
                        XE && uE && MD(uE) && (mE[XE] = uE)
                      }
                    })), mE
                  }(EE), ((EE, mE) => {
                    ({}).hasOwnProperty.call(eE, mE) || (eE[mE] = EE)
                  }))
                })), oE) return {
                props: {},
                explicitNoCapture: oE
              };
              if (LE > 0 && (EE = CE[LE], ME.splice(0, LE)), OE || (ME[0].$el_text = sU(EE, "a") || sU(EE, "button") ? eD(EE) : xU(EE)), PE) {
                var JE, TE;
                ME[0].attr__href = PE;
                const EE = null === (JE = ND(PE)) || void 0 === JE ? void 0 : JE.host,
                  mE = null == dm || null === (TE = dm.location) || void 0 === TE ? void 0 : TE.host;
                EE && mE && EE !== mE && (AE = PE)
              }
              return {
                props: Gl((bE = XE.type, {
                  $event_type: bE,
                  $ce_version: 1
                }), lE ? {} : {
                  $elements: ME
                }, {
                  $elements_chain: (yE = ME, TX(yE) ? function(EE) {
                    return EE.map((EE => {
                      var mE, XE;
                      let uE = "";
                      if (EE.tag_name && (uE += EE.tag_name), EE.attr_class) {
                        EE.attr_class.sort();
                        for (const mE of EE.attr_class) uE += `.${mE.replace(/"/g,"")}`
                      }
                      const OE = JO(JO(JO(JO({}, EE.text ? {
                          text: EE.text
                        } : {}), {}, {
                          "nth-child": null !== (mE = EE.nth_child) && void 0 !== mE ? mE : 0,
                          "nth-of-type": null !== (XE = EE.nth_of_type) && void 0 !== XE ? XE : 0
                        }, EE.href ? {
                          href: EE.href
                        } : {}), EE.attr_id ? {
                          attr_id: EE.attr_id
                        } : {}), EE.attributes),
                        pE = {};
                      return vl(OE).sort(((EE, mE) => {
                        let [XE] = EE, [uE] = mE;
                        return function(EE, mE) {
                          return mE > EE ? -1 : EE > mE ? 1 : 0
                        }(XE, uE)
                      })).forEach((EE => {
                        let [mE, XE] = EE;
                        return pE[PD(mE.toString())] = PD(XE.toString())
                      })), uE += ":", uE += vl(pE).map((EE => {
                        let [mE, XE] = EE;
                        return `${mE}="${XE}"`
                      })).join(""), uE
                    })).join(";")
                  }(function(EE) {
                    return EE.map((EE => {
                      var mE, XE;
                      const uE = {
                        text: null === (mE = EE.$el_text) || void 0 === mE ? void 0 : mE.slice(0, 400),
                        tag_name: EE.tag_name,
                        href: null === (XE = EE.attr__href) || void 0 === XE ? void 0 : XE.slice(0, 2048),
                        attr_class: oD(EE),
                        attr_id: EE.attr__id,
                        nth_child: EE.nth_child,
                        nth_of_type: EE.nth_of_type,
                        attributes: {}
                      };
                      return vl(EE).filter((EE => {
                        let [mE] = EE;
                        return 0 === mE.indexOf("attr__")
                      })).forEach((EE => {
                        let [mE, XE] = EE;
                        return uE.attributes[mE] = XE
                      })), uE
                    }))
                  }(yE)) : "")
                }, (null === (DE = ME[0]) || void 0 === DE ? void 0 : DE.$el_text) ? {
                  $el_text: null === (qE = ME[0]) || void 0 === qE ? void 0 : qE.$el_text
                } : {}, AE && "click" === XE.type ? {
                  $external_click_url: AE
                } : {}, eE),
                target: EE
              };
              var yE, bE
            }(uE, {
              e: EE,
              maskAllElementAttributes: OE.maskAllElementAttributes,
              maskAllText: OE.maskAllText,
              elementAttributeIgnoreList: OE.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: OE.disableCaptureUrlHashes
            });
            if (pE) return !1;
            const UE = this.getElementSelectors(uE, lE);
            if (UE && UE.length > 0 && (XE.$element_selectors = UE), mE === kI) {
              const mE = EE.type || "clipboard";
              if ("paste" !== mE) {
                var qE, CE;
                const EE = null == dm || null === (qE = dm.getSelection()) || void 0 === qE ? void 0 : qE.toString(),
                  mE = WU(EE);
                if (!mE) return !1;
                XE.$selected_content = mE, XE.$clipboard_text_length = null !== (CE = null == EE ? void 0 : EE.length) && void 0 !== CE ? CE : 0
              }
              XE.$copy_type = mE
            }
            return null === (DE = this._client) || void 0 === DE || DE.capture(mE, XE), !0
          }
        }
        isBrowserSupported() {
          return yX(null == EX ? void 0 : EX.querySelectorAll)
        }
      },
      tI = class {
        constructor(EE) {
          this._instance = EE
        }
        refresh(EE) {
          const mE = this._instance.config,
            XE = bX(mE.autocapture) ? mE.autocapture : void 0;
          EE.enabled = !!mE.autocapture, EE.rageclick = mE.rageclick, EE.maskAllElementAttributes = mE.mask_all_element_attributes, EE.maskAllText = mE.mask_all_text, EE.disableCaptureUrlHashes = mE.disable_capture_url_hashes, EE.getCurrentUrl = mE.get_current_url, EE.remoteRequestsDisabled = this._instance._shouldDisableFlags(), EE.url_allowlist = null == XE ? void 0 : XE.url_allowlist, EE.url_ignorelist = null == XE ? void 0 : XE.url_ignorelist, EE.dom_event_allowlist = null == XE ? void 0 : XE.dom_event_allowlist, EE.element_allowlist = null == XE ? void 0 : XE.element_allowlist, EE.css_selector_allowlist = null == XE ? void 0 : XE.css_selector_allowlist, EE.css_selector_ignorelist = null == XE ? void 0 : XE.css_selector_ignorelist, EE.element_attribute_ignorelist = null == XE ? void 0 : XE.element_attribute_ignorelist, EE.capture_copied_text = null == XE ? void 0 : XE.capture_copied_text
        }
      };
    const Ec = Nl("[ExceptionAutocapture]"),
      mc = () => {},
      Xc = EE => {
        var mE;
        if (yX(EE)) return null !== (mE = EE.__posthog_layer__) && void 0 !== mE ? mE : EE.__rrweb_layer__
      };

    function uc(EE, mE, XE) {
      try {
        if (!(mE in EE)) return mc;
        const uE = {
            next: EE[mE]
          },
          OE = XE((function() {
            for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
            return uE.next.apply(this, mE)
          }));
        return yX(OE) && (OE.prototype = OE.prototype || {}, Object.defineProperties(OE, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: uE
          }
        })), EE[mE] = OE, () => {
          if (EE[mE] === OE) return void(EE[mE] = uE.next);
          let XE = EE[mE],
            pE = Xc(XE);
          for (; pE;) {
            if (pE.next === OE) return void(pE.next = uE.next);
            XE = pE.next, pE = Xc(XE)
          }
        }
      } catch (EE) {
        return mc
      }
    }
    const Oc = Nl("[TracingHeaders]"),
      pc = Nl("[Web Vitals]"),
      lc = 9e5,
      Uc = ["CLS", "FCP", "INP", "LCP"],
      Dc = ["INP", "LCP"],
      qc = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Cc = "disabled",
      Ic = "lazy_loading",
      cc = Nl("[SessionRecording]"),
      Lc = [im, sm, Rm, Bm, fm, Km, gm, Wm, xm],
      Mc = Nl("[Heatmaps]");

    function ec(EE) {
      return bX(EE) && "clientX" in EE && "clientY" in EE && iX(EE.clientX) && iX(EE.clientY)
    }
    const Ac = Nl("[Product Tours]"),
      Pc = EE => {
        var mE;
        return !EE.config.disable_product_tours && !!(null === (mE = EE.persistence) || void 0 === mE ? void 0 : mE.get_property(wE))
      },
      oc = ["$set_once", "$set"],
      Jc = Nl("[SiteApps]"),
      Tc = "Error while initializing PostHog app with config id ",
      yc = (EE, mE) => (null == EE ? void 0 : EE.then) ? EE.then(mE) : mE(EE),
      bc = "SDK is not enabled or survey functionality is not yet loaded",
      Hc = "Disabled. Not loading surveys.";
    var hc = class {
      constructor(EE, mE) {
        this._configSource = EE, this._initialClientState = mE, this.name = yI, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = EE => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!EE.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), II.warn("Remote config unavailable. Not loading surveys.");
          const mE = EE.config.surveys;
          if (SX(mE)) return II.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = RX(mE) ? mE : mE.length > 0, II.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = EE => {
          this._activeMatchingSurveyCallbacks.slice().forEach((mE => this._notifyActiveMatchingSurveyCallback(mE, EE)))
        }
      }
      setup(EE) {
        if (!this._disposed) return this._initializingClient = EE, yc(EE.kv.initialize(), (() => {
          if (this._initializingClient !== EE || this._disposed) return;
          this._initializingClient = void 0, this._client = EE;
          const mE = EE.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? mE.dispose() : (this._remoteConfigSubscription = mE, this.loadIfEnabled())
        }))
      }
      dispose() {
        var EE, mE, XE, uE, OE;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (EE = this._remoteConfigSubscription) || void 0 === EE || EE.dispose(), this._remoteConfigSubscription = void 0, null === (mE = this._surveyEventReceiver) || void 0 === mE || mE.dispose(), this._surveyEventReceiver = null, null === (XE = this._surveyManager) || void 0 === XE || null === (uE = XE.dispose) || void 0 === uE || uE.call(XE), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((EE => {
          EE.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (OE = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === OE || OE.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((EE => clearTimeout(EE))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var EE, mE;
        null === (EE = this._surveyManager) || void 0 === EE || null === (mE = EE.clearInMemoryInProgressSurveyState) || void 0 === mE || mE.call(EE);
        try {
          var XE;
          null === (XE = this._surveyEventReceiver) || void 0 === XE || XE.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const EE = [];
          for (let mE = 0; mE < localStorage.length; mE++) {
            const XE = localStorage.key(mE);
            ((null == XE ? void 0 : XE.startsWith("seenSurvey_")) || (null == XE ? void 0 : XE.startsWith("inProgressSurvey_"))) && EE.push(XE)
          }
          EE.forEach((EE => localStorage.removeItem(EE)))
        } catch (EE) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const EE = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void II.info("Already initializing surveys, skipping...");
        if (EE.disableSurveys) return void II.info(Hc);
        if (EE.cookielessMode && this._configSource.isOptedOut()) return void II.info("Not loading surveys in cookieless mode without consent.");
        const mE = this._configSource.getExtensions();
        if (!mE) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (hX(this._isSurveysEnabled) && !EE.advancedEnableSurveys) return;
        const XE = this._isSurveysEnabled || EE.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const EE = mE.generateSurveys;
          if (EE) return this._completeSurveyInitialization(EE, XE), void(this._isInitializingSurveys = !1);
          const uE = mE.loadExternalDependency;
          if (!uE) return this._handleSurveyLoadError(Fm), void(this._isInitializingSurveys = !1);
          uE((EE => {
            try {
              if (this._disposed) return;
              const mE = this._configSource.getExtensions();
              EE || !(null == mE ? void 0 : mE.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", EE) : this._completeSurveyInitialization(mE.generateSurveys, XE)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (EE) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", EE), EE
        }
      }
      _completeSurveyInitialization(EE, mE) {
        var XE, uE;
        if (this._disposed) return;
        this._surveyManager = EE(mE), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const OE = null === (XE = null !== (uE = this._client) && void 0 !== uE ? uE : this._initialClientState) || void 0 === XE ? void 0 : XE.kv.get(lm);
        OE && this._registerEventOrActionBasedSurveys(OE), II.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(EE, mE) {
        this._surveyInitializationFailed = !0, II.error(EE, mE), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: EE
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: EE
        })
      }
      onSurveysLoaded(EE) {
        return this._surveyCallbacks.push(EE), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((mE => mE !== EE))
        }
      }
      getSurveys(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var XE;
        const uE = null !== (XE = this._client) && void 0 !== XE ? XE : this._initialClientState;
        if (!uE || this._disposed) return;
        if (this._config.disableSurveys) return II.info(Hc), EE([]);
        const OE = uE.kv.get(lm);
        if (OE && !mE) return EE(OE, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((mE => {
          let {
            surveys: XE,
            context: uE
          } = mE;
          this._disposed || EE(XE, uE)
        })).catch((EE => II.error("Error in survey callback", EE)));
        const pE = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: uE.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((EE => {
          try {
            return this._handleSurveyResponse(uE, EE)
          } catch (EE) {
            return II.error("Error processing surveys response", EE), this._handleSurveyResponse(uE, {
              statusCode: 0,
              error: EE
            })
          }
        }), (EE => this._handleSurveyResponse(uE, {
          statusCode: 0,
          error: EE
        })));
        this._getSurveysInFlightPromise = pE;
        const lE = () => {
          this._getSurveysInFlightPromise === pE && (this._getSurveysInFlightPromise = null)
        };
        pE.then((mE => {
          lE(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(mE.context), EE(mE.surveys, mE.context))
        }), lE).catch((EE => II.error("Error in survey callback", EE)))
      }
      _sendSurveysRequest(EE, mE) {
        const XE = this._client;
        return XE ? XE.sendRequest(EE, mE) : new Promise((EE => EE({
          statusCode: 0,
          error: new Error(bc)
        })))
      }
      _handleSurveyResponse(EE, mE) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: bc
          }
        };
        const XE = mE.statusCode;
        if (200 !== XE || !mE.json) {
          const EE = `Surveys API could not be loaded, status: ${XE}`;
          return 0 !== XE ? II.error(EE) : mE.error || II.warn(EE), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: EE
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const uE = mE.json.surveys || [];
        return EE.kv.set({
          [lm]: uE,
          [Um]: Date.now()
        }), this._registerEventOrActionBasedSurveys(uE), {
          surveys: uE,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(EE) {
        var mE;
        const XE = EE.filter((EE => function(EE) {
          return !(!EE.start_date || EE.end_date)
        }(EE) && (EI(EE) || function(EE) {
          var mE;
          return !!(null === (mE = EE.conditions) || void 0 === mE || null === (mE = mE.actions) || void 0 === mE || null === (mE = mE.values) || void 0 === mE ? void 0 : mE.length)
        }(EE))));
        null === (mE = this._surveyEventReceiver) || void 0 === mE || mE.replace(XE)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var EE, mE;
        const XE = null === (EE = null !== (mE = this._client) && void 0 !== mE ? mE : this._initialClientState) || void 0 === EE ? void 0 : EE.kv.get(Um);
        return iX(XE) && Date.now() - XE > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return iX(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(EE, mE) {
        var XE;
        const uE = {
          id: EE,
          current_iteration: null !== (XE = null == mE ? void 0 : mE.iteration) && void 0 !== XE ? XE : null
        };
        cI(uE);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (EE) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(EE) {
        for (const mE of this._surveyCallbacks) try {
          if (!EE.isLoaded) return mE([], EE);
          this.getSurveys(mE)
        } catch (EE) {
          II.error("Error in survey callback", EE)
        }
      }
      getActiveMatchingSurveys(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!SX(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(EE, mE);
        II.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(EE) {
        var mE, XE;
        if (this._disposed) return () => {};
        const uE = {
          callback: EE,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(uE), this._startActiveMatchingSurveyConditions();
        const OE = null === (mE = null !== (XE = this._client) && void 0 !== XE ? XE : this._initialClientState) || void 0 === mE ? void 0 : mE.kv.get(lm);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !OE && !SX(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(uE, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(uE), () => {
          var EE;
          uE.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((EE => EE !== uE)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (EE = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === EE || EE.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var EE, mE, XE;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (EE = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== EE || (this._activeMatchingSurveyConditionsUnsubscribe = null === (mE = (XE = this._configSource).onMatchingConditionsChanged) || void 0 === mE ? void 0 : mE.call(XE, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(EE, mE) {
        if (this._disposed || !EE.active) return;
        const XE = ++EE.revision,
          uE = uE => {
            if (!this._disposed && EE.active && XE === EE.revision) try {
              const XE = null != mE ? mE : {
                  isLoaded: !0
                },
                OE = JSON.stringify([uE, XE]);
              if (OE === EE.lastResult) return;
              EE.lastResult = OE, EE.callback(uE, XE)
            } catch (EE) {
              II.error("Error in active matching surveys callback", EE)
            }
          };
        try {
          mE && !mE.isLoaded ? uE([]) : this.getActiveMatchingSurveys(uE)
        } catch (EE) {
          II.error("Error in active matching surveys callback", EE)
        }
      }
      _getSurveyById(EE) {
        let mE = null;
        return this.getSurveys((XE => {
          var uE;
          mE = null !== (uE = XE.find((mE => mE.id === EE))) && void 0 !== uE ? uE : null
        })), mE
      }
      _checkSurveyEligibility(EE) {
        if (SX(this._surveyManager)) return {
          eligible: !1,
          reason: bc
        };
        const mE = "string" == typeof EE ? this._getSurveyById(EE) : EE;
        return mE ? this._surveyManager.checkSurveyEligibility(mE) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(EE) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (SX(this._surveyManager)) return {
          eligible: !1,
          reason: bc
        };
        const mE = "string" == typeof EE ? this._getSurveyById(EE) : EE;
        return mE ? this._surveyManager.checkSurveyRenderability(mE) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(EE) {
        if (SX(this._surveyManager)) return II.warn("init was not called"), {
          visible: !1,
          disabledReason: bc
        };
        const mE = this._checkSurveyRenderability(EE);
        return {
          visible: mE.eligible,
          disabledReason: mE.reason
        }
      }
      canRenderSurveyAsync(EE, mE) {
        return SX(this._surveyManager) ? (II.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: bc
        })) : new Promise((XE => {
          this.getSurveys((mE => {
            var uE;
            const OE = null !== (uE = mE.find((mE => mE.id === EE))) && void 0 !== uE ? uE : null;
            if (OE) {
              const EE = this._checkSurveyRenderability(OE);
              XE({
                visible: EE.eligible,
                disabledReason: EE.reason
              })
            } else XE({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), mE)
        }))
      }
      renderSurvey(EE, mE, XE) {
        var uE;
        if (!this._configSource.isCapturing()) return;
        if (SX(this._surveyManager)) return void II.warn("init was not called");
        const OE = "string" == typeof EE ? this._getSurveyById(EE) : EE;
        if (!(null == OE ? void 0 : OE.id)) return void II.warn("Survey not found");
        if (!LI.includes(OE.type)) return void II.warn(`Surveys of type ${OE.type} cannot be rendered in the app`);
        const pE = null == EX ? void 0 : EX.querySelector(mE);
        if (pE) {
          if (null === (uE = OE.appearance) || void 0 === uE ? void 0 : uE.surveyPopupDelaySeconds) {
            II.info(`Rendering survey ${OE.id} with delay of ${OE.appearance.surveyPopupDelaySeconds} seconds`);
            const EE = setTimeout((() => {
              var mE, uE;
              this._renderTimeouts.delete(EE), !this._disposed && this._configSource.isCapturing() && (II.info(`Rendering survey ${OE.id} with delay of ${null===(mE=OE.appearance)||void 0===mE?void 0:mE.surveyPopupDelaySeconds} seconds`), null === (uE = this._surveyManager) || void 0 === uE || uE.renderSurvey(OE, pE, XE), II.info(`Survey ${OE.id} rendered`))
            }), 1e3 * OE.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(EE)
          }
          this._surveyManager.renderSurvey(OE, pE, XE)
        } else II.warn("Survey element not found")
      }
      displaySurvey(EE, mE) {
        var XE;
        if (!this._configSource.isCapturing()) return;
        if (SX(this._surveyManager)) return void II.warn("init was not called");
        const uE = this._getSurveyById(EE);
        if (!uE) return void II.warn("Survey not found");
        let OE = uE;
        if ((null === (XE = uE.appearance) || void 0 === XE ? void 0 : XE.surveyPopupDelaySeconds) && mE.ignoreDelay && (OE = JO(JO({}, uE), {}, {
            appearance: JO(JO({}, uE.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), mE.displayType !== iq && mE.initialResponses && II.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === mE.ignoreConditions) {
          const EE = this._checkSurveyEligibility(uE);
          if (!EE.eligible) return void II.warn("Survey is not eligible to be displayed: ", EE.reason)
        }
        mE.displayType !== sq ? this._surveyManager.handlePopoverSurvey(OE, mE) : this.renderSurvey(OE, mE.selector, mE.properties)
      }
      cancelPendingSurvey(EE) {
        SX(this._surveyManager) ? II.warn("init was not called") : this._surveyManager.cancelSurvey(EE)
      }
      handlePageUnload() {
        var EE, mE;
        null === (EE = this._surveyManager) || void 0 === EE || null === (mE = EE.handlePageUnload) || void 0 === mE || mE.call(EE)
      }
    };

    function jc(EE, mE, XE) {
      if (SX(EE)) return !1;
      switch (XE) {
        case "exact":
          return EE === mE;
        case "contains": {
          const XE = mE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(XE, "i").test(EE)
        }
        case "regex":
          try {
            return new RegExp(mE).test(EE)
          } catch (EE) {
            return !1
          }
        default:
          return !1
      }
    }
    var zc = class {
        constructor(EE) {
          this._instance = EE, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new YC, this._checkStep = (EE, mE) => this._checkStepEvent(EE, mE) && this._checkStepUrl(EE, mE) && this._checkStepElement(EE, mE) && this._checkStepProperties(EE, mE), this._checkStepEvent = (EE, mE) => !(null == mE ? void 0 : mE.event) || (null == EE ? void 0 : EE.event) === (null == mE ? void 0 : mE.event)
        }
        init() {
          var EE, mE;
          hX(null === (EE = this._instance) || void 0 === EE ? void 0 : EE._addCaptureHook) || (this._captureHookUnsubscribe = null === (mE = this._instance) || void 0 === mE ? void 0 : mE._addCaptureHook(((EE, mE) => {
            this.on(EE, mE)
          })))
        }
        dispose() {
          var EE, mE;
          null === (EE = this._captureHookUnsubscribe) || void 0 === EE || EE.call(this), this._captureHookUnsubscribe = void 0, null === (mE = this._instance) || void 0 === mE || null === (mE = mE.autocapture) || void 0 === mE || mE.setElementSelectors(new Set, this), this._debugEventEmitter = new YC
        }
        register(EE) {
          var mE, XE;
          if (!hX(null === (mE = this._instance) || void 0 === mE ? void 0 : mE._addCaptureHook) && (EE.forEach((EE => {
              var mE;
              this._actionRegistry.add(EE), null === (mE = EE.steps) || void 0 === mE || mE.forEach((EE => {
                this._actionEvents.add((null == EE ? void 0 : EE.event) || "")
              }))
            })), null === (XE = this._instance) || void 0 === XE ? void 0 : XE.autocapture)) {
            const EE = new Set;
            this._actionRegistry.forEach((mE => {
              var XE;
              null === (XE = mE.steps) || void 0 === XE || XE.forEach((mE => {
                (null == mE ? void 0 : mE.selector) && EE.add(mE.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(EE, this)
          }
        }
        replace(EE) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(EE)
        }
        on(EE, mE) {
          null != mE && 0 != EE.length && (this._actionEvents.has(EE) || this._actionEvents.has(mE.event)) && this._actionRegistry.forEach((EE => {
            this._checkAction(mE, EE) && this._debugEventEmitter.emit("actionCaptured", EE.name)
          }))
        }
        _addActionHook(EE) {
          this.onAction("actionCaptured", (mE => EE(mE)))
        }
        _checkAction(EE, mE) {
          if (null == (null == mE ? void 0 : mE.steps)) return !1;
          for (const XE of mE.steps)
            if (this._checkStep(EE, XE)) return !0;
          return !1
        }
        onAction(EE, mE) {
          return this._debugEventEmitter.on(EE, mE)
        }
        _checkStepUrl(EE, mE) {
          if (null == mE ? void 0 : mE.url) {
            var XE;
            const uE = null == EE || null === (XE = EE.properties) || void 0 === XE ? void 0 : XE.$current_url;
            if (!uE || "string" != typeof uE) return !1;
            if (!jc(uE, mE.url, mE.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(EE, mE) {
          return !!this._checkStepHref(EE, mE) && !!this._checkStepText(EE, mE) && !!this._checkStepSelector(EE, mE)
        }
        _checkStepHref(EE, mE) {
          var XE;
          if (!(null == mE ? void 0 : mE.href)) return !0;
          const uE = this._getElementsList(EE);
          if (uE.length > 0) return uE.some((EE => jc(EE.href, mE.href, mE.href_matching || "exact")));
          const OE = (null == EE || null === (XE = EE.properties) || void 0 === XE ? void 0 : XE.$elements_chain) || "";
          return !!OE && jc(function(EE) {
            const mE = EE.match(/(?::|")href="(.*?)"/);
            return mE ? mE[1] : ""
          }(OE), mE.href, mE.href_matching || "exact")
        }
        _checkStepText(EE, mE) {
          var XE;
          if (!(null == mE ? void 0 : mE.text)) return !0;
          const uE = this._getElementsList(EE);
          if (uE.length > 0) return uE.some((EE => jc(EE.text, mE.text, mE.text_matching || "exact") || jc(EE.$el_text, mE.text, mE.text_matching || "exact")));
          const OE = (null == EE || null === (XE = EE.properties) || void 0 === XE ? void 0 : XE.$elements_chain) || "";
          return !!OE && (pE = function(EE) {
            const mE = [],
              XE = /(?::|")text="(.*?)"/g;
            let uE;
            for (; !SX(uE = XE.exec(EE));) mE.includes(uE[1]) || mE.push(uE[1]);
            return mE
          }(OE), lE = mE.text, UE = mE.text_matching || "exact", pE.some((EE => jc(EE, lE, UE))));
          var pE, lE, UE
        }
        _checkStepSelector(EE, mE) {
          var XE, uE;
          if (!(null == mE ? void 0 : mE.selector)) return !0;
          const OE = null == EE || null === (XE = EE.properties) || void 0 === XE ? void 0 : XE.$element_selectors;
          if (null == OE ? void 0 : OE.includes(mE.selector)) return !0;
          const pE = (null == EE || null === (uE = EE.properties) || void 0 === uE ? void 0 : uE.$elements_chain) || "";
          if (mE.selector_regex && pE) try {
            return new RegExp(mE.selector_regex).test(pE)
          } catch (EE) {
            return !1
          }
          return !1
        }
        _getElementsList(EE) {
          var mE;
          return null == (null == EE || null === (mE = EE.properties) || void 0 === mE ? void 0 : mE.$elements) ? [] : null == EE ? void 0 : EE.properties.$elements
        }
        _checkStepProperties(EE, mE) {
          return !(null == mE ? void 0 : mE.properties) || 0 === mE.properties.length || OI(mE.properties.reduce(((EE, mE) => {
            const XE = TX(mE.value) ? mE.value.map(String) : null != mE.value ? [String(mE.value)] : [];
            return EE[mE.key] = {
              values: XE,
              operator: mE.operator || "exact"
            }, EE
          }), {}), null == EE ? void 0 : EE.properties)
        }
      },
      Qc = class {
        constructor(EE, mE) {
          var XE, uE;
          this._pendingActivatedItems = [], this._instance = EE, this._onActivationChanged = mE, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (XE = this._instance) || void 0 === XE || null === (uE = XE.onSessionId) || void 0 === uE ? void 0 : uE.call(XE, (EE => this._onSessionIdChanged(EE)))
        }
        _shouldPersistArmedActivation(EE) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(EE) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(EE, mE) {
          return !!EE && OI(EE.propertyFilters, null == mE ? void 0 : mE.properties)
        }
        _buildEventToItemMap(EE, mE) {
          const XE = new Map;
          return EE.forEach((EE => {
            var uE;
            null === (uE = EE.conditions) || void 0 === uE || null === (uE = uE[mE]) || void 0 === uE || null === (uE = uE.values) || void 0 === uE || uE.forEach((mE => {
              if (null == mE ? void 0 : mE.name) {
                const uE = XE.get(mE.name) || [];
                uE.push(EE.id), XE.set(mE.name, uE)
              }
            }))
          })), XE
        }
        _getMatchingItems(EE, mE, XE) {
          const uE = (XE === oq ? this._eventToItems : this._cancelEventToItems).get(EE);
          let OE = [];
          return this._getItems((EE => {
            OE = EE.filter((EE => null == uE ? void 0 : uE.includes(EE.id)))
          })), OE.filter((uE => {
            var OE;
            const pE = null === (OE = uE.conditions) || void 0 === OE || null === (OE = OE[XE]) || void 0 === OE || null === (OE = OE.values) || void 0 === OE ? void 0 : OE.find((mE => mE.name === EE));
            return this._doesEventMatchFilter(pE, mE)
          }))
        }
        register(EE) {
          this._register(EE, !1)
        }
        replace(EE) {
          this._register(EE, !0)
        }
        _register(EE, mE) {
          var XE;
          hX(null === (XE = this._instance) || void 0 === XE ? void 0 : XE._addCaptureHook) || (this._setupEventBasedItems(EE, mE), this._setupActionBasedItems(EE, mE))
        }
        _setupActionBasedItems(EE, mE) {
          const XE = EE.filter((EE => {
            var mE;
            return null === (mE = EE.conditions) || void 0 === mE || null === (mE = mE.actions) || void 0 === mE || null === (mE = mE.values) || void 0 === mE ? void 0 : mE.length
          }));
          var uE;
          if (mE && this._actionToItems.clear(), 0 === XE.length) return void(mE && (null === (uE = this._actionMatcher) || void 0 === uE || uE.replace([])));
          this._actionMatcher || (this._actionMatcher = new zc(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((EE => this.onAction(EE))));
          const OE = [];
          XE.forEach((EE => {
            var mE;
            null === (mE = EE.conditions) || void 0 === mE || null === (mE = mE.actions) || void 0 === mE || mE.values.forEach((mE => {
              if (OE.push(mE), mE.name) {
                var XE;
                const uE = null !== (XE = this._actionToItems.get(mE.name)) && void 0 !== XE ? XE : [];
                uE.includes(EE.id) || uE.push(EE.id), this._actionToItems.set(mE.name, uE)
              }
            }))
          })), mE ? this._actionMatcher.replace(OE) : this._actionMatcher.register(OE)
        }
        _mergeItemMaps(EE, mE) {
          mE.forEach(((mE, XE) => {
            var uE;
            const OE = null !== (uE = EE.get(XE)) && void 0 !== uE ? uE : [];
            mE.forEach((EE => {
              OE.includes(EE) || OE.push(EE)
            })), EE.set(XE, OE)
          }))
        }
        _setupEventBasedItems(EE, mE) {
          var XE, uE;
          const OE = EE.filter((EE => {
              var mE, XE;
              return (null === (mE = EE.conditions) || void 0 === mE ? void 0 : mE.events) && (null === (XE = EE.conditions) || void 0 === XE || null === (XE = XE.events) || void 0 === XE || null === (XE = XE.values) || void 0 === XE ? void 0 : XE.length) > 0
            })),
            pE = EE.filter((EE => {
              var mE, XE;
              return (null === (mE = EE.conditions) || void 0 === mE ? void 0 : mE.cancelEvents) && (null === (XE = EE.conditions) || void 0 === XE || null === (XE = XE.cancelEvents) || void 0 === XE || null === (XE = XE.values) || void 0 === XE ? void 0 : XE.length) > 0
            })),
            lE = this._buildEventToItemMap(EE, oq),
            UE = this._buildEventToItemMap(EE, Jq);
          mE ? (this._eventToItems = lE, this._cancelEventToItems = UE) : (this._mergeItemMaps(this._eventToItems, lE), this._mergeItemMaps(this._cancelEventToItems, UE)), (0 !== OE.length || 0 !== pE.length || EE.some((EE => {
            var mE;
            return null === (mE = EE.conditions) || void 0 === mE || null === (mE = mE.actions) || void 0 === mE || null === (mE = mE.values) || void 0 === mE ? void 0 : mE.length
          }))) && (null !== (XE = this._captureHookUnsubscribe) && void 0 !== XE || (this._captureHookUnsubscribe = null === (uE = this._instance) || void 0 === uE ? void 0 : uE._addCaptureHook(((EE, mE) => {
            this.onEvent(EE, mE)
          }))))
        }
        onEvent(EE, mE) {
          var XE, uE;
          const OE = this._getLogger(),
            pE = (null == mE || null === (XE = mE.properties) || void 0 === XE ? void 0 : XE.$survey_id) || (null == mE || null === (uE = mE.properties) || void 0 === uE ? void 0 : uE.$product_tour_id);
          if (pE && this.getActivatedIds().includes(pE)) {
            const XE = this._activationOutcome(EE, pE, mE);
            if ("consume" === XE) return OE.info("event consumed activated item, removing it", {
              event: EE,
              itemId: pE
            }), void this._deactivateItems([pE]);
            if ("persist" === XE) return OE.info("shown item promoted to persisted activation", {
              event: EE,
              itemId: pE
            }), this._persistActivation(pE), void this._clearActivationTimestamps([pE])
          }
          if (this._cancelEventToItems.has(EE)) {
            const XE = this._getMatchingItems(EE, mE, Jq);
            XE.length > 0 && (OE.info("cancel event matched, cancelling items", {
              event: EE,
              itemsToCancel: XE.map((EE => EE.id))
            }), this._deactivateItems(XE.map((EE => EE.id))), XE.forEach((EE => this._cancelPendingItem(EE.id))))
          }
          if (!this._eventToItems.has(EE)) return;
          OE.info("event name matched", {
            event: EE,
            eventPayload: mE,
            items: this._eventToItems.get(EE)
          });
          const lE = this._getMatchingItems(EE, mE, oq);
          this._activateItems(lE.map((EE => EE.id)))
        }
        onAction(EE) {
          this._actionToItems.has(EE) && this._activateItems(this._actionToItems.get(EE) || [])
        }
        _activateItems(EE) {
          var mE, XE;
          if (0 === EE.length) return;
          const uE = !!(null === (mE = this._instance) || void 0 === mE || null === (XE = mE.get_session_id) || void 0 === XE ? void 0 : XE.call(mE)),
            OE = [];
          for (const pE of EE) uE && this._shouldPersistArmedActivation(pE) ? this._persistActivation(pE) && this._recordActivationTimestamp(pE) : OE.push(pE);
          OE.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...OE])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(EE) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((mE => mE !== EE));
          const mE = this._getPersistedActivatedIds();
          return !mE.includes(EE) && (this._setActivatedItems([...mE, EE]), this._stampActivationSession(), !0)
        }
        _deactivateItems(EE) {
          const mE = new Set(EE);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((EE => !mE.has(EE)));
          const XE = this._getRawPersistedActivatedIds(),
            uE = XE.filter((EE => !mE.has(EE)));
          uE.length !== XE.length && (this._setActivatedItems(uE), 0 === uE.length && this._clearActivationSession()), this._clearActivationTimestamps(EE), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var EE;
            null === (EE = this._onActivationChanged) || void 0 === EE || EE.call(this)
          } catch (EE) {
            this._getLogger().error("Error while handling activated items change", EE)
          }
        }
        _getRawActivationTimestamps() {
          var EE;
          const mE = this._getActivationTimestampsKey();
          if (!mE) return {};
          const XE = null === (EE = this._instance) || void 0 === EE || null === (EE = EE.persistence) || void 0 === EE ? void 0 : EE.props[mE];
          return XE && "object" == typeof XE ? XE : {}
        }
        _recordActivationTimestamp(EE) {
          if (!this._getActivationTimestampsKey()) return;
          const mE = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(JO(JO({}, mE), {}, {
            [EE]: Date.now()
          }))
        }
        _clearActivationTimestamps(EE) {
          if (!this._getActivationTimestampsKey()) return;
          const mE = this._getRawActivationTimestamps(),
            XE = {};
          let uE = !1;
          for (const [OE, pE] of Object.entries(mE)) EE.includes(OE) ? uE = !0 : XE[OE] = pE;
          uE && (HX(XE) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(XE))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(EE) {
          if (!this._getPersistedActivatedIds().includes(EE)) return;
          const mE = this._getRawActivationTimestamps()[EE];
          return iX(mE) ? mE : void 0
        }
        _getRawPersistedActivatedIds() {
          var EE;
          const mE = this._getActivatedKey();
          return (null === (EE = this._instance) || void 0 === EE || null === (EE = EE.persistence) || void 0 === EE ? void 0 : EE.props[mE]) || []
        }
        _getPersistedActivatedIds() {
          var EE, mE, XE;
          const uE = this._getRawPersistedActivatedIds();
          if (0 === uE.length) return [];
          const OE = null === (EE = this._instance) || void 0 === EE || null === (EE = EE.persistence) || void 0 === EE ? void 0 : EE.props[this._getActivatedSessionKey()],
            pE = null === (mE = this._instance) || void 0 === mE || null === (XE = mE.get_session_id) || void 0 === XE ? void 0 : XE.call(mE);
          return pE && OE === pE ? uE : []
        }
        _stampActivationSession() {
          var EE, mE;
          const XE = null === (EE = this._instance) || void 0 === EE || null === (mE = EE.get_session_id) || void 0 === mE ? void 0 : mE.call(EE);
          XE && this._setActivatedSession(XE)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(EE) {
          var mE;
          const XE = null === (mE = this._instance) || void 0 === mE || null === (mE = mE.persistence) || void 0 === mE ? void 0 : mE.props[this._getActivatedSessionKey()];
          if (XE && XE !== EE) {
            const EE = this._getRawPersistedActivatedIds(),
              mE = this._getRawActivationTimestamps();
            EE.length > 0 && (this._setActivatedItems([]), EE.filter((EE => iX(mE[EE]))).forEach((EE => this._cancelPendingItem(EE)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), EE.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((EE => !this._isItemPermanentlyIneligible(EE)))
        }
        dispose() {
          var EE, mE, XE;
          null === (EE = this._sessionIdUnsubscribe) || void 0 === EE || EE.call(this), this._sessionIdUnsubscribe = void 0, null === (mE = this._captureHookUnsubscribe) || void 0 === mE || mE.call(this), this._captureHookUnsubscribe = void 0, null === (XE = this._actionMatcher) || void 0 === XE || XE.dispose(), this._actionMatcher = void 0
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
      Sc = class extends Qc {
        constructor(EE, mE) {
          super(EE, mE)
        }
        _getActivatedKey() {
          return Dm
        }
        _getActivatedSessionKey() {
          return qm
        }
        _getActivationTimestampsKey() {
          return Cm
        }
        _writeActivationTimestamps(EE) {
          var mE;
          null === (mE = this._instance) || void 0 === mE || null === (mE = mE.persistence) || void 0 === mE || mE.register({
            $surveys_activated_timestamps: EE
          })
        }
        _clearActivationTimestampsStore() {
          var EE;
          null === (EE = this._instance) || void 0 === EE || null === (EE = EE.persistence) || void 0 === EE || EE.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(EE) {
          var mE;
          let XE;
          this._getItems((mE => {
            XE = mE.find((mE => mE.id === EE))
          }));
          const uE = null == XE || null === (mE = XE.appearance) || void 0 === mE ? void 0 : mE.surveyPopupDelaySeconds;
          return iX(uE) && uE > 0
        }
        _getShownEventName() {
          return Hq
        }
        _getItems(EE) {
          var mE;
          null === (mE = this._instance) || void 0 === mE || mE.getSurveys(EE)
        }
        _cancelPendingItem(EE) {
          var mE;
          null === (mE = this._instance) || void 0 === mE || mE.cancelPendingSurvey(EE)
        }
        _getLogger() {
          return II
        }
        _setActivatedItems(EE) {
          var mE;
          null === (mE = this._instance) || void 0 === mE || null === (mE = mE.persistence) || void 0 === mE || mE.register({
            $surveys_activated: EE
          })
        }
        _setActivatedSession(EE) {
          var mE;
          null === (mE = this._instance) || void 0 === mE || null === (mE = mE.persistence) || void 0 === mE || mE.register({
            $surveys_activated_session: EE
          })
        }
        _clearActivatedSession() {
          var EE;
          null === (EE = this._instance) || void 0 === EE || null === (EE = EE.persistence) || void 0 === EE || EE.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(EE, mE, XE) {
          var uE;
          if (EE === jq && !1 === (null == XE || null === (uE = XE.properties) || void 0 === uE ? void 0 : uE.$survey_completed)) return "ignore";
          let OE;
          return this._getItems((EE => {
            OE = EE.find((EE => EE.id === mE))
          })), !OE || function(EE) {
            var mE;
            return EI(EE) && !!(null === (mE = EE.conditions) || void 0 === mE || null === (mE = mE.events) || void 0 === mE ? void 0 : mE.repeatedActivation) || "always" === EE.schedule
          }(OE) ? EE === Hq ? "consume" : "ignore" : EE === Hq ? "persist" : EE === hq || EE === jq ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      ic = class {
        constructor(EE) {
          this._instance = EE
        }
        initialize() {}
        get(EE) {
          if ("string" == typeof EE) return this._instance.get_property(EE);
          const mE = {};
          for (const XE of EE) {
            const EE = this._instance.get_property(XE);
            hX(EE) || (mE[XE] = EE)
          }
          return mE
        }
        set(EE, mE) {
          this._instance.register("string" == typeof EE ? {
            [EE]: mE
          } : EE)
        }
        remove(EE) {
          "string" != typeof EE ? EE.forEach((EE => this._instance.unregister(EE))) : this._instance.unregister(EE)
        }
      },
      sc = class {
        constructor(EE) {
          this._instance = EE
        }
        get() {
          const EE = this._instance.config;
          return {
            disableSurveys: EE.disable_surveys,
            cookielessMode: !!EE.cookieless_mode,
            advancedEnableSurveys: EE.advanced_enable_surveys,
            requestTimeoutMs: EE.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const EE = null == DX ? void 0 : DX.__PosthogExtensions__;
          if (!EE) return;
          const {
            generateSurveys: mE,
            loadExternalDependency: XE
          } = EE;
          return {
            generateSurveys: mE ? EE => mE(this._instance, EE) : void 0,
            loadExternalDependency: XE ? EE => XE(this._instance, "surveys", EE) : void 0
          }
        }
        createEventReceiver(EE) {
          return new Sc(this._instance, EE)
        }
        onMatchingConditionsChanged(EE) {
          const mE = this._instance._addCaptureHook((mE => {
              "$pageview" !== mE && mE !== Hq && mE !== hq && mE !== jq || EE()
            })),
            XE = () => EE();
          Zl(dm, "PHSurveyShown", XE);
          let uE = !1;
          const OE = this._instance.onFeatureFlags((() => {
            uE && EE()
          }));
          return uE = !0, () => {
            uE = !1, mE(), OE(), null == dm || dm.removeEventListener("PHSurveyShown", XE)
          }
        }
      };
    const Rc = (null == dm ? void 0 : dm.location) ? GD(dm.location.hash, "__posthog") || GD(location.hash, "state") : null,
      Bc = "_postHogToolbarParams",
      fc = Nl("[Toolbar]"),
      Kc = Nl("[FeatureFlags]"),
      gc = Nl("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Wc = "\" failed. Feature flags didn't load in time.",
      xc = [502, 504],
      Nc = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Fc = "connection_error",
      wc = EE => {
        const mE = {};
        for (let XE = 0; EE.length > XE; XE++) mE[EE[XE]] = !0;
        return mE
      },
      Gc = EE => {
        const mE = {};
        for (const [XE, uE] of vl(EE || {})) uE && (mE[XE] = uE);
        return mE
      };
    var vc = class {
      constructor(EE) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Kc, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const EE = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, EE && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var EE, mE;
          const XE = this._refreshIntervalMs,
            uE = null !== (EE = this._dueRefreshIntervalMs) && void 0 !== EE ? EE : XE;
          hX(XE) || hX(uE) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (mE = this._lastRefreshAt) && void 0 !== mE ? mE : 0) < uE || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? XE : Math.min(2 * uE, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var EE;
          "visible" === (null === (EE = this._document) || void 0 === EE ? void 0 : EE.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = EE
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(EE) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (EE) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = EE, this._logger = EE.logger.createLogger("[FeatureFlags]"), yc(EE.kv.initialize(), (() => {
          this._initializingClient === EE && (this._initializingClient = void 0, this._client = EE, this._finishSetup(EE))
        }))
      }
      _finishSetup(EE) {
        var mE;
        if (this._client === EE) return this._window && Zl(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = EE.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (mE = this._crossTabPersistence) || void 0 === mE ? void 0 : mE.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var EE;
        const mE = this._config.refreshIntervalMs,
          XE = !this._config.remoteRequestsDisabled && this._document && !hX(mE) && mE > 0 ? mE : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = XE), XE !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), hX(XE) || (this._refreshIntervalMs = XE, this._dueRefreshIntervalMs = XE, this._scheduleNextRefresh(), (null === (EE = this._document) || void 0 === EE ? void 0 : EE.addEventListener) && (Zl(this._document, yE, this._onVisibilityChange), Fl(Nc, (EE => {
          Zl(this._document, EE, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        hX(this._refreshIntervalMs) || (hX(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var EE, mE;
        hX(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (EE = this._document) || void 0 === EE || null === (mE = EE.removeEventListener) || void 0 === mE || mE.call(EE, "visibilitychange", this._onVisibilityChange), Fl(Nc, (EE => {
          var mE, XE;
          null === (mE = this._document) || void 0 === mE || null === (XE = mE.removeEventListener) || void 0 === XE || XE.call(mE, EE, this._onUserInteraction, {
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
        var EE, mE, XE;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "zu"), this._settleReloads(this._activeReloads, "zu"), this._client && (this._clearDebouncer(), null === (EE = this._dynamicProperties) || void 0 === EE || EE.dispose(), this._dynamicProperties = void 0, null === (mE = this._crossTabPersistenceUnsubscribe) || void 0 === mE || mE.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (XE = this._window) || void 0 === XE || XE.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(EE) {
        var mE;
        return this._bootstrapState && EE in this._bootstrapState ? this._bootstrapState[EE] : null === (mE = this._client) || void 0 === mE ? void 0 : mE.kv.get(EE)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var EE;
        return !hX(null === (EE = this._client) || void 0 === EE ? void 0 : EE.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(EE) {
        this._persist((() => {
          var mE;
          return null === (mE = this._client) || void 0 === mE ? void 0 : mE.kv.set(EE)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(EE, mE, XE) {
        if (!this._crossTabPersistence || !EE.$enabled_feature_flags) return;
        const uE = this._prop("$enabled_feature_flags") || {},
          OE = EE.$enabled_feature_flags || {},
          pE = mE.flags || mE.featureFlags,
          lE = mE.flags ? Object.entries(mE.flags).filter((EE => {
            let [, mE] = EE;
            return !(null == mE ? void 0 : mE.failed)
          })).map((EE => {
            let [mE] = EE;
            return mE
          })) : [],
          qE = !!mE.errorsWhileComputingFlags && !!mE.flags,
          ME = qE ? lE : XE && !TX(pE) ? Object.keys(pE || {}) : Array.from(new Set([...Object.keys(uE), ...Object.keys(OE)])),
          eE = this._prop("$feature_flag_payloads") || {},
          AE = EE.$feature_flag_payloads || {},
          PE = qE || XE ? ME : Array.from(new Set([...Object.keys(eE), ...Object.keys(AE)])),
          JE = !qE && !XE,
          TE = !!JE || ME,
          yE = !!JE || PE,
          bE = {
            [UE]: TE,
            [LE]: TE,
            [oE]: yE
          };
        EE.$feature_flag_details && (bE[DE] = TE);
        for (const UE of [IE, CE, cE]) hX(EE[UE]) || (bE[UE] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(bE)
      }
      _remove(EE) {
        this._persist((() => {
          var mE;
          return null === (mE = this._client) || void 0 === mE ? void 0 : mE.kv.remove(EE)
        }))
      }
      _persist(EE) {
        try {
          EE()
        } catch (EE) {
          this._logger.error("Failed to update feature flag persistence", EE)
        }
      }
      _rebuildEventProperties() {
        const EE = {};
        for (const uE of [UE, oE, IE, JE]) {
          const mE = this._prop(uE);
          hX(mE) || (EE[uE] = mE)
        }
        this._baseEventProperties = EE;
        const mE = JO({}, EE),
          XE = this._prop(LE);
        if (XE)
          for (const [uE, OE] of Object.entries(XE)) mE[`$feature/${uE}`] = OE;
        this._eventPropertiesWithFlagValues = mE
      }
      _isCacheStale() {
        const EE = this._config.cacheTtlMs;
        if (!EE || 0 >= EE) return !1;
        const mE = this._prop(CE);
        return "number" != typeof mE || Date.now() - mE > EE
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const EE = this._config.evaluationContexts;
        return (null == EE ? void 0 : EE.length) ? EE.filter((EE => {
          const mE = EE && "string" == typeof EE && EE.trim().length > 0;
          return mE || this._logger.error("Invalid evaluation context found:", EE, "Expected non-empty string"), mE
        })) : []
      }
      _getValidFlagKeys() {
        const EE = this._config.flagKeys;
        if (!hX(EE)) return EE.filter((EE => {
          const mE = EE && "string" == typeof EE && EE.trim().length > 0;
          return mE || this._logger.error("Invalid flag key found:", EE, "Expected non-empty string"), mE
        }))
      }
      initialize() {
        var EE, mE;
        const XE = this._config,
          uE = null !== (EE = null === (mE = XE.bootstrap) || void 0 === mE ? void 0 : mE.featureFlags) && void 0 !== EE ? EE : {};
        if (Object.keys(uE).length) {
          var OE, pE;
          const EE = null !== (OE = null === (pE = XE.bootstrap) || void 0 === pE ? void 0 : pE.featureFlagPayloads) && void 0 !== OE ? OE : {},
            mE = Object.keys(uE).filter((EE => !hX(uE[EE]))).reduce(((EE, mE) => (EE[mE] = uE[mE], EE)), {}),
            lE = Object.keys(EE).filter((EE => mE[EE])).reduce(((mE, XE) => (mE[XE] = EE[XE], mE)), {});
          return this._receivedFeatureFlags({
            featureFlags: mE,
            featureFlagPayloads: lE
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(EE, mE, XE) {
        var uE, OE;
        const pE = (null == XE ? void 0 : XE.merge) && null !== (uE = this._prop("$enabled_feature_flags")) && void 0 !== uE ? uE : {},
          lE = (null == XE ? void 0 : XE.merge) && null !== (OE = this._prop("$feature_flag_payloads")) && void 0 !== OE ? OE : {},
          UE = JO(JO({}, pE), EE),
          DE = JO(JO({}, lE), mE),
          qE = {};
        for (const [CE, IE] of Object.entries(UE)) qE[CE] = {
          key: CE,
          enabled: ep(IE),
          variant: Ap(IE),
          reason: void 0,
          metadata: hX(null == DE ? void 0 : DE[CE]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: DE[CE]
          }
        };
        this._receivedFeatureFlags({
          flags: qE
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const EE = this._prop(DE),
          mE = this._prop(JE),
          XE = this._prop(TE);
        if (!XE && !mE) return EE || {};
        const uE = Gl({}, EE || {}),
          OE = [...new Set([...Object.keys(XE || {}), ...Object.keys(mE || {})])];
        for (const UE of OE) {
          var pE, lE;
          const EE = uE[UE],
            OE = null == mE ? void 0 : mE[UE],
            DE = hX(OE) ? null !== (pE = null == EE ? void 0 : EE.enabled) && void 0 !== pE && pE : !!OE,
            qE = hX(OE) ? null == EE ? void 0 : EE.variant : "string" == typeof OE ? OE : void 0,
            CE = null == XE ? void 0 : XE[UE],
            IE = JO(JO({}, EE), {}, {
              enabled: DE,
              variant: DE ? null != qE ? qE : null == EE ? void 0 : EE.variant : void 0
            });
          DE !== (null == EE ? void 0 : EE.enabled) && (IE.original_enabled = null == EE ? void 0 : EE.enabled), qE !== (null == EE ? void 0 : EE.variant) && (IE.original_variant = null == EE ? void 0 : EE.variant), CE && (IE.metadata = JO(JO({}, null == EE ? void 0 : EE.metadata), {}, {
            payload: CE,
            original_payload: null == EE || null === (lE = EE.metadata) || void 0 === lE ? void 0 : lE.payload
          })), uE[UE] = IE
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: EE,
          overriddenPayloads: XE,
          finalDetails: uE
        }), this._override_warning = !0), uE
      }
      getAllFeatureFlags() {
        const EE = this.getFlagVariants(),
          mE = this.getFlagPayloads();
        return Object.keys(EE).map((XE => {
          const uE = EE[XE];
          return {
            key: XE,
            enabled: ep(uE),
            variant: Ap(uE),
            payload: Mp(mE[XE])
          }
        }))
      }
      getFlagVariants() {
        const EE = this._prop(LE),
          mE = this._prop(JE);
        if (!mE) return EE || {};
        const XE = Gl({}, EE || {}),
          uE = Object.keys(mE);
        for (let OE = 0; uE.length > OE; OE++) XE[uE[OE]] = mE[uE[OE]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: EE,
          overriddenFlags: mE,
          finalFlags: XE
        }), this._override_warning = !0), XE
      }
      getFlagPayloads() {
        const EE = this._prop(oE),
          mE = this._prop(TE);
        if (!mE) return EE || {};
        const XE = Gl({}, EE || {}),
          uE = Object.keys(mE);
        for (let OE = 0; uE.length > OE; OE++) XE[uE[OE]] = mE[uE[OE]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: EE,
          overriddenPayloads: mE,
          finalPayloads: XE
        }), this._override_warning = !0), XE
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((EE => {
          try {
            EE()
          } catch (EE) {
            this._logger.error("Error while running feature flags reloading callback", EE)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((EE => {
          this._pendingReloads.add(EE), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(EE, mE) {
        EE.forEach((EE => EE({
          status: mE
        }))), EE.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(EE) {
        return this._reloadingHandlers.push(EE), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((mE => mE !== EE))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(EE) {
        this.$anon_distinct_id = EE
      }
      setReloadingPaused(EE) {
        this._reloadingDisabled = EE
      }
      resetFlagCallReported() {
        this._remove(AE)
      }
      _callFlagsEndpoint(EE) {
        var mE;
        this._clearDebouncer();
        const XE = this._client;
        if (!XE || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const uE = {
          token: XE.projectToken,
          distinct_id: XE.distinctId,
          groups: XE.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: JO(JO(JO({}, XE.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: XE.library.name,
            $lib_version: XE.library.version
          }),
          group_properties: this._prop(ME),
          timezone: fD()
        };
        hX(XE.deviceId) || (uE.$device_id = XE.deviceId), ((null == EE ? void 0 : EE.disableFlags) || this._config.featureFlagsDisabled) && (uE.disable_flags = !0);
        const OE = this._getValidEvaluationEnvironments();
        OE.length && (uE.evaluation_contexts = OE);
        const pE = this._getValidFlagKeys();
        hX(pE) || (uE.flag_keys = pE);
        const lE = this._config.onlyEvaluateSurveyFeatureFlags,
          UE = "/flags/?v=2" + (lE ? "&only_evaluate_survey_feature_flags=true" : ""),
          DE = this._requestGeneration,
          CE = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = CE, this._requestInFlight = !0;
        const IE = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          cE = EE => {
            var mE, XE;
            const OE = null !== (mE = EE.json) && void 0 !== mE ? mE : {},
              pE = 200 !== EE.statusCode;
            if (this._requestInFlight = !1, DE !== this._requestGeneration) return void IE();
            if (this._trackStatusZeroReachability(EE.statusCode), pE || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), uE.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(CE, "skipped");
            this._flagsLoadedFromRemote = !pE;
            const UE = [];
            EE.error ? UE.push(EE.error instanceof Error && "AbortError" === EE.error.name ? "timeout" : EE.error instanceof Error ? Fc : "unknown_error") : 200 !== EE.statusCode && UE.push(`api_error_${EE.statusCode}`), OE.errorsWhileComputingFlags && UE.push("errors_while_computing_flags");
            const cE = !!(null === (XE = OE.quotaLimited) || void 0 === XE ? void 0 : XE.includes("feature_flags"));
            cE && UE.push("quota_limited"), this._set({
              [qE]: UE
            }), cE ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : uE.disable_flags || this._receivedFeatureFlags(OE, pE, {
              partialResponse: lE
            }), this._settleReloads(CE, uE.disable_flags ? "skipped" : UE.length || !OE.flags && !OE.featureFlags ? "error" : "loaded"), IE()
          },
          LE = EE => {
            this._requestInFlight = !1, DE === this._requestGeneration ? (this._set({
              [qE]: [Fc]
            }), this._logger.error("Feature flag request failed", EE), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(CE, "error"), IE()) : IE()
          };
        let eE = null !== (mE = this._config.requestMaxRetries) && void 0 !== mE ? mE : 1;
        const AE = () => eE > 0 && DE === this._requestGeneration,
          PE = () => {
            if (DE !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(CE, "skipped"), void IE();
            try {
              XE.sendRequest(UE, {
                target: "flags",
                method: "POST",
                body: uE,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((EE => {
                if ((EE => xc.includes(EE.statusCode) || (EE => 0 === EE.statusCode && EE.error instanceof Error && "AbortError" === EE.error.name)(EE))(EE) && AE()) return eE--, void setTimeout(PE, 500);
                cE(EE)
              })).catch(LE)
            } catch (EE) {
              LE(EE)
            }
          };
        PE()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return gD(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(EE) {
        this._consecutiveStatusZeroFailures = WD(EE, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var XE;
        if (mE.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + EE + Wc);
        if (this._checkAndTriggerStaleRefresh()) return;
        const uE = this.getFeatureFlagResult(EE, mE);
        return null !== (XE = null == uE ? void 0 : uE.variant) && void 0 !== XE ? XE : null == uE ? void 0 : uE.enabled
      }
      getFeatureFlagDetails(EE) {
        return this.getFlagsWithDetails()[EE]
      }
      getFeatureFlagPayload(EE) {
        const mE = this.getFeatureFlagResult(EE, {
          send_event: !1
        });
        return null == mE ? void 0 : mE.payload
      }
      getFeatureFlagResult(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (mE.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + EE + Wc);
        if (this._checkAndTriggerStaleRefresh()) return;
        const XE = this.getFlagVariants(),
          uE = EE in XE,
          OE = XE[EE],
          pE = this.getFlagPayloads()[EE],
          lE = String(OE),
          UE = this._prop("$feature_flag_request_id") || void 0,
          DE = this._prop("$feature_flag_evaluated_at") || void 0;
        let qE, CE = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var IE;
          const EE = null === (IE = this._client) || void 0 === IE || null === (IE = IE.session) || void 0 === IE ? void 0 : IE.sessionId,
            mE = this._prop(PE);
          EE && EE !== mE && (CE = {}, qE = EE)
        }
        if (!mE.send_event && "send_event" in mE) qE && this._set({
          [AE]: CE,
          [PE]: qE
        });
        else if (EE in CE && CE[EE].includes(lE)) qE && this._set({
          [AE]: CE,
          [PE]: qE
        });
        else {
          var cE, LE, ME, eE, oE, JE, TE, yE, bE, HE, hE, jE, zE;
          TX(CE[EE]) ? CE[EE].push(lE) : CE[EE] = [lE], this._set(JO({
            [AE]: CE
          }, qE ? {
            [PE]: qE
          } : {}));
          const mE = this.getFeatureFlagDetails(EE),
            XE = [...null !== (cE = this._prop("$feature_flag_errors")) && void 0 !== cE ? cE : []];
          hX(OE) && XE.push("flag_missing");
          const uE = {
            $feature_flag: EE,
            $feature_flag_response: OE,
            $feature_flag_payload: null != pE ? pE : null,
            $feature_flag_request_id: UE,
            $feature_flag_evaluated_at: DE,
            $feature_flag_bootstrapped_response: null !== (LE = null === (ME = this._config.bootstrap) || void 0 === ME || null === (ME = ME.featureFlags) || void 0 === ME ? void 0 : ME[EE]) && void 0 !== LE ? LE : null,
            $feature_flag_bootstrapped_payload: null !== (eE = null === (oE = this._config.bootstrap) || void 0 === oE || null === (oE = oE.featureFlagPayloads) || void 0 === oE ? void 0 : oE[EE]) && void 0 !== eE ? eE : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          hX(null == mE || null === (JE = mE.metadata) || void 0 === JE ? void 0 : JE.has_experiment) || (uE.$feature_flag_has_experiment = mE.metadata.has_experiment), hX(null == mE || null === (TE = mE.metadata) || void 0 === TE ? void 0 : TE.version) || (uE.$feature_flag_version = mE.metadata.version);
          const IE = null !== (yE = null == mE || null === (bE = mE.reason) || void 0 === bE ? void 0 : bE.description) && void 0 !== yE ? yE : null == mE || null === (HE = mE.reason) || void 0 === HE ? void 0 : HE.code;
          IE && (uE.$feature_flag_reason = IE), (null == mE || null === (hE = mE.metadata) || void 0 === hE ? void 0 : hE.id) && (uE.$feature_flag_id = mE.metadata.id), hX(null == mE ? void 0 : mE.original_variant) && hX(null == mE ? void 0 : mE.original_enabled) || (uE.$feature_flag_original_response = hX(mE.original_variant) ? mE.original_enabled : mE.original_variant), (null == mE || null === (jE = mE.metadata) || void 0 === jE ? void 0 : jE.original_payload) && (uE.$feature_flag_original_payload = null == mE || null === (zE = mE.metadata) || void 0 === zE ? void 0 : zE.original_payload), XE.length && (uE.$feature_flag_error = XE.join(",")), this._captureFeatureFlagCalled(uE)
        }
        return uE ? {
          key: EE,
          enabled: !!OE,
          variant: "string" == typeof OE ? OE : void 0,
          payload: Mp(pE)
        } : void 0
      }
      _captureFeatureFlagCalled(EE) {
        try {
          var mE;
          null === (mE = this._client) || void 0 === mE || mE.capture("$feature_flag_called", EE)
        } catch (EE) {
          this._logger.error("Failed to capture feature flag call", EE)
        }
      }
      getRemoteConfigPayload(EE, mE) {
        this._getRemoteConfigPayload(EE, mE)
      }
      _getRemoteConfigPayload(EE, mE) {
        var XE = this;
        return nX((function*() {
          const uE = XE._client;
          if (!uE) return;
          const OE = {
              distinct_id: uE.distinctId,
              token: uE.projectToken,
              person_properties: {
                $lib: uE.library.name,
                $lib_version: uE.library.version
              }
            },
            pE = XE._getValidEvaluationEnvironments();
          pE.length && (OE.evaluation_contexts = pE);
          const lE = XE._getValidFlagKeys();
          let UE;
          hX(lE) || (OE.flag_keys = lE);
          try {
            var DE;
            const mE = null === (DE = (yield uE.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: OE,
              compression: XE._config.compression,
              sentAt: "body",
              timeoutMs: XE._config.requestTimeoutMs
            })).json) || void 0 === DE ? void 0 : DE.featureFlagPayloads;
            UE = (null == mE ? void 0 : mE[EE]) || void 0
          } catch (EE) {
            return void XE._logger.error("Remote config feature flag request failed", EE)
          }
          try {
            mE(UE)
          } catch (EE) {
            XE._logger.error("Remote config feature flag callback failed", EE)
          }
        }))()
      }
      isFeatureEnabled(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (mE.fresh && !this._flagsLoadedFromRemote) return mE.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + EE + Wc), mE.defaultValue;
        const XE = this.getFeatureFlag(EE, mE);
        return hX(XE) ? mE.defaultValue : !!XE
      }
      addFeatureFlagsHandler(EE) {
        this.featureFlagEventHandlers.push(EE)
      }
      removeFeatureFlagsHandler(EE) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((mE => mE !== EE))
      }
      receivedFeatureFlags(EE, mE, XE) {
        this._receivedFeatureFlags(EE, mE, XE)
      }
      _receivedFeatureFlags(EE, mE, XE) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const uE = function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            OE = arguments.length > 4 ? arguments[4] : void 0,
            pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Kc;
          const lE = ((EE, mE) => {
              const XE = EE.flags;
              if (XE) {
                const mE = Object.fromEntries(Object.keys(XE).map((EE => {
                    var mE;
                    return [EE, null !== (mE = XE[EE].variant) && void 0 !== mE ? mE : XE[EE].enabled]
                  }))),
                  uE = Object.fromEntries(Object.keys(XE).filter((EE => XE[EE].enabled)).filter((EE => {
                    var mE;
                    return !hX(null === (mE = XE[EE].metadata) || void 0 === mE ? void 0 : mE.payload)
                  })).map((EE => {
                    var mE;
                    return [EE, null === (mE = XE[EE].metadata) || void 0 === mE ? void 0 : mE.payload]
                  })));
                return JO(JO({}, EE), {}, {
                  featureFlags: mE,
                  featureFlagPayloads: uE
                })
              }
              return EE.featureFlags && mE.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), EE
            })(EE, pE),
            qE = lE.flags,
            ME = lE.featureFlags,
            eE = lE.featureFlagPayloads;
          if (!ME) return;
          const AE = EE.requestId,
            PE = EE.evaluatedAt;
          if (TX(ME)) {
            pE.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const EE = {};
            if (ME)
              for (let mE = 0; ME.length > mE; mE++) EE[ME[mE]] = !0;
            return {
              [UE]: ME,
              [LE]: EE,
              [cE]: !1
            }
          }
          let JE = ME,
            TE = eE,
            yE = qE;
          if (null == OE ? void 0 : OE.partialResponse) {
            const EE = Object.keys(JE),
              OE = TE || {};
            JE = JO(JO({}, mE), JE), TE = JO(JO({}, XE), OE), EE.forEach((EE => {
              EE in OE || null == TE || delete TE[EE]
            })), yE = JO(JO({}, uE), yE)
          } else if (EE.errorsWhileComputingFlags)
            if (qE) {
              const EE = new Set(Object.keys(qE).filter((EE => {
                var mE;
                return !(null === (mE = qE[EE]) || void 0 === mE ? void 0 : mE.failed)
              })));
              JE = JO(JO({}, mE), Object.fromEntries(Object.entries(JE).filter((mE => {
                let [XE] = mE;
                return EE.has(XE)
              }))));
              const OE = Object.fromEntries(Object.entries(TE || {}).filter((mE => {
                let [XE] = mE;
                return EE.has(XE)
              })));
              TE = JO(JO({}, XE), OE), EE.forEach((EE => {
                EE in OE || null == TE || delete TE[EE]
              })), yE = JO(JO({}, uE), Object.fromEntries(Object.entries(yE || {}).filter((mE => {
                let [XE] = mE;
                return EE.has(XE)
              }))))
            } else JE = JO(JO({}, mE), JE), TE = JO(JO({}, XE), TE), yE = JO(JO({}, uE), yE);
          return JO(JO({
            [UE]: Object.keys(Gc(JE)),
            [LE]: JE || {},
            [oE]: TE || {},
            [DE]: yE || {},
            [cE]: !0 === EE.minimalFlagCalledEvents
          }, AE ? {
            [IE]: AE
          } : {}), PE ? {
            [CE]: PE
          } : {})
        }(EE, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), XE, this._logger);
        if (uE)
          if (!1 === (null == XE ? void 0 : XE.persist)) {
            const EE = !hX(this._client.kv.get(LE));
            this._bootstrapState = uE, EE || this._set(uE)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(uE, EE, !!(null == XE ? void 0 : XE.partialResponse)), this._set(uE);
        else mE && this._fallBackToPersistedFlags();
        mE || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(mE)
      }
      override(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: EE,
          suppressWarning: mE
        })
      }
      overrideFeatureFlags(EE) {
        this._overrideFeatureFlags(EE)
      }
      _overrideFeatureFlags(EE) {
        if (this._client) {
          if (!1 === EE) return this._remove([JE, TE]), this._fireFeatureFlagsCallbacks(), void gc.info("All overrides cleared");
          if (TX(EE)) return this._set({
            [JE]: wc(EE)
          }), this._fireFeatureFlagsCallbacks(), void gc.info("Flag overrides set", {
            flags: EE
          });
          if (EE && "object" == typeof EE && ("flags" in EE || "payloads" in EE)) {
            var mE;
            const XE = EE;
            this._override_warning = Boolean(null !== (mE = XE.suppressWarning) && void 0 !== mE && mE);
            const uE = {},
              OE = XE.flags,
              pE = XE.payloads;
            return OE && (uE[JE] = TX(OE) ? wc(OE) : OE), pE && (uE[TE] = pE), Object.keys(uE).length && this._set(uE), !1 === OE && !1 === pE ? this._remove([JE, TE]) : !1 === OE ? this._remove(JE) : !1 === pE && this._remove(TE), this._fireFeatureFlagsCallbacks(), !1 === OE ? gc.info("Flag overrides cleared") : OE && gc.info("Flag overrides set", {
              flags: OE
            }), void(!1 === pE ? gc.info("Payload overrides cleared") : pE && gc.info("Payload overrides set", {
              payloads: pE
            }))
          }
          if (EE && "object" == typeof EE) return this._set({
            [JE]: EE
          }), this._fireFeatureFlagsCallbacks(), void gc.info("Flag overrides set", {
            flags: EE
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: EE
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(EE) {
        if (this.addFeatureFlagsHandler(EE), this._hasLoadedFlags) {
          const {
            flags: mE,
            flagVariants: XE
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            EE(mE, XE)
          } catch (EE) {
            this._logger.error("Error while running feature flags callback", EE)
          }
        }
        return () => this.removeFeatureFlagsHandler(EE)
      }
      updateEarlyAccessFeatureEnrollment(EE, mE, XE) {
        var uE;
        const OE = (this._prop("$early_access_features") || []).find((mE => mE.flagKey === EE)),
          pE = {
            [`$feature_enrollment/${EE}`]: mE
          },
          lE = {
            $feature_flag: EE,
            $feature_enrollment: mE,
            $set: pE
          };
        OE && (lE.$early_access_feature_name = OE.name), XE && (lE.$feature_enrollment_stage = XE);
        const DE = JO(JO({}, this.getFlagVariants()), {}, {
          [EE]: mE
        });
        null === (uE = this._crossTabPersistence) || void 0 === uE || uE.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [EE],
          $enabled_feature_flags: [EE],
          $stored_person_properties: Object.keys(pE)
        }), this._set({
          [UE]: Object.keys(Gc(DE)),
          [LE]: DE,
          [eE]: JO(JO({}, this._prop("$stored_person_properties") || {}), pE)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var qE;
          null === (qE = this._client) || void 0 === qE || qE.capture("$feature_enrollment_update", lE)
        } catch (EE) {
          this._logger.error("Failed to capture early access feature enrollment", EE)
        }
      }
      getEarlyAccessFeatures(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = arguments.length > 2 ? arguments[2] : void 0;
        const uE = this._prop(lE);
        !uE || mE ? this._getEarlyAccessFeatures(EE, XE) : EE(uE)
      }
      _getEarlyAccessFeatures(EE, mE) {
        var XE = this;
        return nX((function*() {
          const uE = XE._client;
          if (!uE) return;
          const OE = mE ? `&${mE.map((EE=>`stage=${EE}`)).join("&")}` : "";
          let pE;
          try {
            const EE = yield uE.sendRequest(`/api/early_access_features/?token=${uE.projectToken}${OE}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!EE.json) return;
            pE = EE.json.earlyAccessFeatures, XE._set({
              [lE]: pE
            })
          } catch (EE) {
            return void XE._logger.error("Early access feature request failed", EE)
          }
          try {
            EE(pE)
          } catch (EE) {
            XE._logger.error("Early access feature callback failed", EE)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const EE = this.getFlags(),
          mE = this.getFlagVariants();
        return {
          flags: EE.filter((EE => mE[EE])),
          flagVariants: Object.keys(mE).filter((EE => mE[EE])).reduce(((EE, XE) => (EE[XE] = mE[XE], EE)), {})
        }
      }
      _fireFeatureFlagsCallbacks(EE) {
        this._rebuildEventProperties();
        const {
          flags: mE,
          flagVariants: XE
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((uE => {
          try {
            uE(mE, XE, {
              errorsLoading: EE
            })
          } catch (EE) {
            this._logger.error("Error while running feature flags callback", EE)
          }
        }))
      }
      setPersonPropertiesForFlags(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(EE, mE)
      }
      _setPersonPropertiesForFlags(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const XE = this._prop("$stored_person_properties") || {},
          uE = (null == EE ? void 0 : EE.$set) || ((null == EE ? void 0 : EE.$set_once) ? {} : EE),
          OE = null == EE ? void 0 : EE.$set_once,
          pE = {};
        if (OE)
          for (const lE in OE)({}).hasOwnProperty.call(OE, lE) && (lE in XE || (pE[lE] = OE[lE]));
        this._set({
          [eE]: JO(JO(JO({}, XE), pE), uE)
        }), mE && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const XE = JO({}, this._prop("$stored_person_properties") || {});
        EE.forEach((EE => {
          delete XE[EE]
        })), this._set({
          [eE]: XE
        }), mE && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(eE), EE && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const XE = this._prop("$stored_group_properties") || {},
          uE = JO({}, XE);
        for (const OE of Object.keys(EE)) uE[OE] = JO(JO({}, XE[OE]), EE[OE]);
        this._set({
          [ME]: uE
        }), mE && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(EE) {
        if (EE) {
          const mE = this._prop("$stored_group_properties") || {};
          this._set({
            [ME]: JO(JO({}, mE), {}, {
              [EE]: {}
            })
          })
        } else this._remove(ME)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "zu"), this._settleReloads(this._activeReloads, "zu"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const nc = Nl("[FeatureFlags]");
    var Vc = class {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(EE, mE)
      }
      update(EE, mE) {
        this._snapshot = ((EE, mE) => {
          var XE, uE, OE, pE, lE, UE, DE, qE;
          return {
            bootstrap: {
              featureFlags: null !== (XE = null === (uE = EE.bootstrap) || void 0 === uE ? void 0 : uE.featureFlags) && void 0 !== XE ? XE : void 0,
              featureFlagPayloads: null !== (OE = null === (pE = EE.bootstrap) || void 0 === pE ? void 0 : pE.featureFlagPayloads) && void 0 !== OE ? OE : void 0
            },
            remoteRequestsDisabled: mE,
            featureFlagsDisabled: !!EE.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!EE.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!EE.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: EE.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (lE = EE.remote_config_refresh_interval_ms) && void 0 !== lE ? lE : 3e5,
            idleRefreshBackoff: hX(EE.remote_config_refresh_interval_ms),
            requestTimeoutMs: EE.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (UE = EE.feature_flag_request_max_retries) && void 0 !== UE ? UE : 1),
            compression: EE.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (DE = null !== (qE = EE.evaluation_contexts) && void 0 !== qE ? qE : EE.evaluation_environments) && void 0 !== DE ? DE : [],
            flagKeys: TX(EE.flag_keys) ? EE.flag_keys : void 0
          }
        })(EE, mE), !EE.evaluation_environments || EE.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (nc.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), hX(EE.flag_keys) || TX(EE.flag_keys) || nc.error("Invalid flag_keys found:", EE.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Yc = EE => WX(EE) && ("RangeError" === EE.name && 0 === EE.message.indexOf("Maximum call stack size exceeded") || "InternalError" === EE.name && "too much recursion" === EE.message),
      kc = Nl("[Error tracking]"),
      rc = "webkit-masked-url:",
      Zc = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      dc = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", rc],
      ac = ["__firefox__", "__gCrWeb"],
      tc = "Refusing to render web experiment since the viewer is a likely bot",
      EL = {
        icontains: (EE, mE) => mE.toLowerCase().indexOf(EE.toLowerCase()) > -1,
        not_icontains: (EE, mE) => -1 === mE.toLowerCase().indexOf(EE.toLowerCase()),
        regex: (EE, mE) => mI(mE, EE),
        not_regex: (EE, mE) => !mI(mE, EE),
        exact: (EE, mE) => mE === EE,
        is_not: (EE, mE) => mE !== EE
      },
      mL = Nl("[Conversations]"),
      XL = "Conversations not available yet.";

    function uL(EE, mE) {
      var XE, uE, OE, pE, lE, UE, DE;
      const qE = null !== (XE = null == EE ? void 0 : EE.flushIntervalMs) && void 0 !== XE ? XE : 3e3,
        CE = null !== (uE = null == EE ? void 0 : EE.maxBufferSize) && void 0 !== uE ? uE : 100,
        IE = (null == mE ? void 0 : mE.consoleCapture) ? void 0 : null !== (OE = null == EE ? void 0 : EE.maxLogsPerInterval) && void 0 !== OE ? OE : 1e3,
        cE = hX(IE) ? Math.max(CE, 2048) : Math.max(CE, IE),
        LE = JO(JO({}, function() {
          let EE = "",
            mE = "";
          try {
            var XE;
            const uE = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              OE = null == uE || null === (XE = uE.navigator) || void 0 === XE ? void 0 : XE.userAgent;
            OE && ([EE, mE] = du(OE))
          } catch (EE) {}
          return function(EE, mE) {
            const XE = function(EE) {
              if (EE) return {}.hasOwnProperty.call(yl, EE) ? yl[EE] : EE
            }(EE);
            return JO(JO({}, XE ? {
              "os.name": XE
            } : {}), mE ? {
              "os.version": mE
            } : {})
          }(EE, mE)
        }()), null == EE ? void 0 : EE.resourceAttributes);
      return {
        serviceName: null !== (pE = null !== (lE = null == LE ? void 0 : LE["service.name"]) && void 0 !== lE ? lE : null == EE ? void 0 : EE.serviceName) && void 0 !== pE ? pE : null == mE ? void 0 : mE.serviceNameDefault,
        serviceVersion: null !== (UE = null == LE ? void 0 : LE["service.version"]) && void 0 !== UE ? UE : null == EE ? void 0 : EE.serviceVersion,
        environment: null !== (DE = null == LE ? void 0 : LE["deployment.environment"]) && void 0 !== DE ? DE : null == EE ? void 0 : EE.environment,
        resourceAttributes: LE,
        beforeSend: null == EE ? void 0 : EE.beforeSend,
        flushIntervalMs: qE,
        maxBufferSize: CE,
        maxQueueSize: cE,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: qE,
        maxLogsPerInterval: IE,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const OL = ["debug", "log", "warn", "error", "info"],
      pL = EE => {
        for (; null == EE ? void 0 : EE.__rrweb_original__;) EE = EE.__rrweb_original__;
        return EE
      },
      lL = "console",
      UL = "__posthogHandledLogsRequestError",
      DL = (EE, mE) => {
        const XE = EE instanceof Error ? EE : new Error(mE);
        return XE[UL] = !0, XE
      },
      qL = EE => !!EE && "object" == typeof EE && !0 === EE[UL];
    var CL = class {
      get _coreLogger() {
        var EE = this;
        return JO(JO({}, this._logger), {}, {
          error: function() {
            for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
            XE.some(qL) || EE._logger.error(...XE)
          }
        })
      }
      constructor(EE, mE) {
        var XE;
        this._configSource = EE, this._getSdkContext = mE, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Nl("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var EE, mE;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (EE = this._core) || void 0 === EE || EE.onReconnect(), null === (mE = this._consoleCore) || void 0 === mE || mE.onReconnect())
        }, this._isLogsEnabled = !!(null === (XE = EE.get()) || void 0 === XE ? void 0 : XE.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (uE) {
            this._window = void 0
          }
          this._window && (Zl(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(EE, mE, XE, uE) {
        this._listenForReconnect();
        const OE = uL(this._configSource.get(), XE);
        return [new Rl(this._createHost(EE, mE), OE, this._coreLogger, (() => this._getSdkContext()), (EE => EE()), void 0, uE), OE]
      }
      _getCore() {
        const EE = this._configSource.get();
        var mE;
        return this._core && this._resolvedFrom === EE || (null === (mE = this._core) || void 0 === mE || mE.reset(), this._resolvedFrom = EE, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (EE => {
          this._queue = EE
        }))), this._core
      }
      _getConsoleCore() {
        const EE = this._configSource.get();
        var mE;
        return this._consoleCore && this._consoleResolvedFrom === EE || (null === (mE = this._consoleCore) || void 0 === mE || mE.reset(), this._consoleResolvedFrom = EE, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (EE => {
          this._consoleQueue = EE
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, lL)), this._consoleCore
      }
      setup(EE) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = EE, this._logger = EE.logger.createLogger("[logs]"), yc(EE.kv.initialize(), (() => {
          this._disposed || this._finishSetup(EE)
        }))
      }
      _finishSetup(EE) {
        var mE;
        this._listenForReconnect(), (null === (mE = this._configSource.get()) || void 0 === mE ? void 0 : mE.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && EE.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let XE = !1;
        const uE = EE.onRemoteConfig((EE => {
          var mE;
          XE = EE.ok && !0 === (null === (mE = EE.config.logs) || void 0 === mE ? void 0 : mE.captureConsoleLogs), this.onRemoteConfig(EE)
        }));
        this._disposed ? uE.dispose() : (this._remoteConfigSubscription = uE, XE || this.loadIfEnabled())
      }
      dispose() {
        var EE, mE, XE, uE, OE, pE, lE;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (EE = this._remoteConfigSubscription) || void 0 === EE || EE.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (mE = this._window) || void 0 === mE || mE.removeEventListener("online", this._onReconnect), null === (XE = this._consoleLogsDispose) || void 0 === XE || XE.call(this), this._consoleLogsDispose = void 0, null === (uE = this._core) || void 0 === uE || uE.clearQueue(), null === (OE = this._consoleCore) || void 0 === OE || OE.clearQueue(), null === (pE = this._core) || void 0 === pE || pE.reset(), null === (lE = this._consoleCore) || void 0 === lE || lE.reset())
      }
      onRemoteConfig(EE) {
        var mE, XE;
        if (this._disposed) return;
        const uE = EE.ok ? null === (mE = EE.config.logs) || void 0 === mE ? void 0 : mE.captureConsoleLogs : void 0;
        SX(uE) ? this._stopRecorderStartedByPersistedHint() : (null === (XE = this._client) || void 0 === XE || XE.kv.set(this._configSource.captureHintKey, !!uE), uE ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var EE, mE, XE, uE;
        this._stopConsoleRecorder(), null === (EE = this._core) || void 0 === EE || EE.clearQueue(), this._queue = [], null === (mE = this._core) || void 0 === mE || mE.reset(), null === (XE = this._consoleCore) || void 0 === XE || XE.clearQueue(), this._consoleQueue = [], null === (uE = this._consoleCore) || void 0 === uE || uE.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(EE) {
        !this._disposed && this._client && this._getCore().captureLog(EE)
      }
      captureConsoleLog(EE) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(EE)
      }
      captureBufferedConsoleLog(EE, mE, XE) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(EE, {
          context: mE,
          occurredAtMs: XE
        })
      }
      _onOptOut() {
        var EE;
        this._stopConsoleRecorder(), null === (EE = this._consoleCore) || void 0 === EE || EE.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var EE, mE = this;
        if (this._isRecordingConsole || !(null === (EE = this._window) || void 0 === EE ? void 0 : EE.console)) return;
        const XE = uL(this._configSource.get()).maxBufferSize;
        let uE = !0;
        this._consoleRecorderUnpatchers.push((() => {
          uE = !1
        }));
        for (const OE of OL) {
          let pE;
          try {
            pE = pL(this._window.console[OE])
          } catch (EE) {
            continue
          }
          pE && this._consoleRecorderUnpatchers.push(uc(this._window.console, OE, (EE => {
            const lE = function() {
              for (var pE = arguments.length, lE = new Array(pE), UE = 0; UE < pE; UE++) lE[UE] = arguments[UE];
              try {
                uE && mE._recordConsoleEntry(OE, lE, XE)
              } catch (OE) {}
              return EE.apply(mE._window.console, lE)
            };
            return lE.__rrweb_original__ = pE, lE
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(EE, mE, XE) {
        var uE;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== mE.length)
          if (null === (uE = this._client) || void 0 === uE ? void 0 : uE.canCapture) {
            if (XE > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: EE,
                  args: mE,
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
          for (const EE of this._consoleRecorderUnpatchers) EE();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const EE = this._consoleBuffer;
        return this._stopConsoleRecorder(), EE
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (EE, mE) => this.captureLog({
            body: EE,
            level: "trace",
            attributes: mE
          }),
          debug: (EE, mE) => this.captureLog({
            body: EE,
            level: "debug",
            attributes: mE
          }),
          info: (EE, mE) => this.captureLog({
            body: EE,
            level: "info",
            attributes: mE
          }),
          warn: (EE, mE) => this.captureLog({
            body: EE,
            level: "warn",
            attributes: mE
          }),
          error: (EE, mE) => this.captureLog({
            body: EE,
            level: "error",
            attributes: mE
          }),
          fatal: (EE, mE) => this.captureLog({
            body: EE,
            level: "fatal",
            attributes: mE
          })
        }), this._capture_logger
      }
      flushLogs(EE) {
        this._client && (EE ? this._flushViaTransport(EE) : (this._core && this._core.flush().catch((EE => this._logFlushError(EE))), this._consoleCore && this._consoleCore.flush().catch((EE => this._logFlushError(EE)))))
      }
      flush() {
        var EE = this;
        return nX((function*() {
          var mE, XE;
          const uE = null === (mE = EE._core) || void 0 === mE ? void 0 : mE.flush().catch((mE => EE._logFlushError(mE))),
            OE = null === (XE = EE._consoleCore) || void 0 === XE ? void 0 : XE.flush().catch((mE => EE._logFlushError(mE)));
          yield uE, yield OE
        }))()
      }
      _logFlushError(EE) {
        qL(EE) || this._logger.error("PostHog logs flush failed:", EE)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const EE = this._getConsoleLoader();
        if (EE) {
          this._isLoading = !0;
          try {
            EE(((EE, mE) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (EE || !mE) this._logger.error("Could not load logs script", EE), this._stopConsoleRecorder();
                else {
                  const EE = this._takeConsoleBuffer();
                  this._consoleLogsDispose = mE.initialize(this._client), this._isLoaded = !0, EE.length > 0 && mE.replay(this._client, EE)
                }
            }))
          } catch (EE) {
            throw this._isLoading = !1, EE
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(EE, mE) {
        const XE = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !XE.canCapture
          },
          getPersistedProperty: mE => mE === qX.LogsQueue ? EE() : void 0,
          setPersistedProperty(EE, XE) {
            EE === qX.LogsQueue && mE(null != XE ? XE : [])
          },
          _sendLogsBatch: EE => this._sendLogsBatch(EE),
          getLibraryId: () => XE.library.name,
          getLibraryVersion: () => XE.library.version
        }
      }
      _sendLogsBatch(EE) {
        return new Promise((mE => {
          if (gD(this._consecutiveStatusZeroFailures, 3)) return void mE({
            kind: "fatal",
            error: DL(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let XE = !1;
          const uE = EE => {
              XE || (XE = !0, clearTimeout(OE), mE(EE))
            },
            OE = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), uE({
                kind: "retry-later",
                error: DL(void 0, "logs request timed out")
              })
            }), 9e4),
            pE = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: EE,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((EE => {
            var mE;
            const XE = EE.statusCode;
            this._trackEndpointReachability(XE, pE), XE >= 200 && 300 > XE ? uE({
              kind: "ok"
            }) : 413 === XE ? uE({
              kind: "too-large"
            }) : 0 !== XE && 408 !== XE && 429 !== XE && 500 > XE ? uE({
              kind: "fatal",
              error: new Error(`logs request failed with status ${XE}`)
            }) : 0 === XE ? (EE.error || this._logger.warn("Logs request failed before receiving an HTTP response"), uE({
              kind: "retry-later",
              error: DL(EE.error, "logs request failed before receiving an HTTP response")
            })) : uE({
              kind: "retry-later",
              error: null !== (mE = EE.error) && void 0 !== mE ? mE : new Error(`logs request failed with status ${XE}`)
            })
          }), (EE => {
            uE({
              kind: "retry-later",
              error: EE
            })
          }))
        }))
      }
      _trackEndpointReachability(EE, mE) {
        (0 !== EE || mE) && (this._consecutiveStatusZeroFailures = WD(EE, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(EE) {
        this._queue.length > 0 && this._drainQueueViaTransport(EE, this._queue, this._resolvedConfig, this._client.library.name, (EE => {
          this._queue = EE
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(EE, this._consoleQueue, this._consoleResolvedConfig, lL, (EE => {
          this._consoleQueue = EE
        }))
      }
      _drainQueueViaTransport(EE, mE, XE, uE, OE) {
        if (0 === mE.length) return;
        const pE = mE.map((EE => EE.record));
        OE([]);
        const lE = Ql(pE, zl(XE, this._client.library.name, this._client.library.version), uE, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: lE,
          compression: "best-available",
          transport: EE,
          timeoutMs: 6e4
        }).catch((EE => this._logFlushError(EE)))
      }
    };
    const IL = Nl("[NetworkMetrics]"),
      cL = () => {
        var EE;
        return (null == dm || null === (EE = dm.performance) || void 0 === EE ? void 0 : EE.now) ? dm.performance.now() : Date.now()
      },
      LL = {
        "http:": 80,
        "https:": 443
      },
      ML = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      eL = (EE, mE) => {
        var XE;
        const uE = String(mE);
        return {
          method: String(EE).toUpperCase(),
          url: (null === (XE = ND(uE)) || void 0 === XE ? void 0 : XE.href) || uE
        }
      },
      AL = function(EE, mE, XE, uE, OE, pE) {
        let lE = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var UE, DE;
          const qE = OE();
          if (!qE) return;
          const CE = XE || void 0,
            IE = cL() - uE,
            cE = ND(mE.url);
          if (cE && "http:" !== cE.protocol && "https:" !== cE.protocol) return;
          const LE = {
              url: (null == cE ? void 0 : cE.href) || mE.url,
              method: mE.method
            },
            ME = yX(qE.name) ? qE.name(LE) : jX(qE.name) ? qE.name : "http.client.request.duration";
          if (!ME) return;
          const eE = lE && !CE ? void 0 : ((EE, mE) => EE ? 400 > EE ? void 0 : String(EE) : (null == mE ? void 0 : mE.name) || "_OTHER")(CE, pE),
            AE = JO(JO(JO(JO(JO({}, (EE => {
              const mE = ML.has(EE) ? EE : "_OTHER";
              return JO({
                "http.request.method": mE
              }, "_OTHER" === mE && EE !== mE ? {
                "http.request.method_original": EE
              } : {})
            })(LE.method)), cE ? (EE => {
              return {
                "server.address": EE.hostname.startsWith("[") && EE.hostname.endsWith("]") ? EE.hostname.slice(1, -1) : EE.hostname,
                "server.port": Number(EE.port) || LL[EE.protocol],
                "url.scheme": EE.protocol.slice(0, -1),
                "url.template": (mE = EE.pathname, mE.split("/").map((EE => (EE => /^\d+$/.test(EE) || EE.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(EE))(EE) ? ":id" : EE)).join("/"))
              };
              var mE
            })(cE) : {}), CE ? {
              "http.response.status_code": CE
            } : {}), eE ? {
              "error.type": eE
            } : {}), null === (UE = qE.attributes) || void 0 === UE ? void 0 : UE.call(qE, LE, {
              status: CE,
              durationMs: IE
            }));
          null === (DE = EE.metrics) || void 0 === DE || DE.histogram(ME, IE, {
            unit: "ms",
            attributes: AE
          })
        } catch (EE) {
          IL.error("Failed to record network metric", EE)
        }
      },
      PL = () => {},
      oL = (EE, mE) => yX(null == dm ? void 0 : dm.fetch) ? uc(dm, "fetch", (XE => function() {
        for (var uE = arguments.length, OE = new Array(uE), pE = 0; pE < uE; pE++) OE[pE] = arguments[pE];
        const lE = cL(),
          UE = XE.apply(this, OE);
        if (!mE()) return UE;
        try {
          var DE, qE, CE;
          const [XE, uE] = OE, pE = eL(null !== (DE = null !== (qE = null == uE ? void 0 : uE.method) && void 0 !== qE ? qE : null == XE ? void 0 : XE.method) && void 0 !== DE ? DE : "GET", null !== (CE = null == XE ? void 0 : XE.url) && void 0 !== CE ? CE : XE);
          return UE.then((XE => (AL(EE, pE, null == XE ? void 0 : XE.status, lE, mE, void 0, !0), XE)), (XE => {
            throw AL(EE, pE, void 0, lE, mE, XE), XE
          }))
        } catch (EE) {
          return IL.error("Failed to observe fetch", EE), UE
        }
      })) : PL,
      JL = (EE, mE) => {
        var XE;
        const uE = null == dm || null === (XE = dm.XMLHttpRequest) || void 0 === XE ? void 0 : XE.prototype;
        if (!uE) return PL;
        const OE = new WeakMap,
          pE = uc(uE, "open", (EE => function() {
            for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
            try {
              (() => JC.has(this))() || OE.set(this, eL(XE[0], XE[1]))
            } catch (EE) {
              IL.error("Failed to observe XHR open", EE)
            }
            return EE.apply(this, XE)
          })),
          lE = uc(uE, "send", (XE => function() {
            let uE;
            try {
              const XE = OE.get(this);
              if (XE && mE()) {
                const OE = cL();
                uE = () => {
                  this.removeEventListener("loadend", uE), AL(EE, XE, this.status, OE, mE)
                }, Zl(this, "loadend", uE)
              }
            } catch (EE) {
              IL.error("Failed to observe XHR send", EE)
            }
            try {
              for (var pE = arguments.length, lE = new Array(pE), UE = 0; UE < pE; UE++) lE[UE] = arguments[UE];
              return XE.apply(this, lE)
            } catch (EE) {
              throw uE && this.removeEventListener("loadend", uE), EE
            }
          }));
        return () => {
          pE(), lE()
        }
      },
      TL = new WeakMap,
      yL = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      bL = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function HL(EE) {
      if (EE) return !0 === EE ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== EE.intent,
        model: !1 !== EE.model
      }
    }

    function hL(EE, mE) {
      return {}.hasOwnProperty.call(EE, mE)
    }

    function jL(EE, mE) {
      const XE = Object.create(EE);
      return mE && Object.defineProperty(XE, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: mE
      }), XE
    }

    function zL(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!jX(EE)) return;
      const uE = EE.trim();
      return uE ? (XE ? function(EE, mE) {
        return function(EE) {
          return EE.length >= 10240 && (ip.test(EE) || function(EE) {
            const mE = Bp.exec(EE);
            if (!mE) return !1;
            let XE;
            try {
              XE = decodeURIComponent(EE.slice(mE[0].length))
            } catch (EE) {
              return !1
            }
            return fp.test(XE.replace(/[\r\n]/g, ""))
          }(EE) || Rp.test(EE) && sp.test(EE))
        }(EE) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(EE, mE, XE) {
          const uE = 4 * XE.maxStringLength;
          if (EE.length > uE) {
            const OE = mE(EE.slice(0, function(EE, mE) {
              let XE = mE;
              for (; XE > 0 && !xp.test(EE[XE - 1]);) XE--;
              return XE
            }(EE, uE)));
            if (OE.length >= 2 * XE.maxStringLength) return OE + XE.truncationSuffix
          }
          return mE(EE)
        }(EE, (EE => function(EE) {
          return ql(EE, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(EE) {
          let mE = EE.replace(Vp, " ");
          return mE = mE.replace(Yp, Sp), mE = mE.replace(kp, Sp), mE = mE.replace(rp, `$1${Sp}`), mE = mE.replace(dp, cl), mE = mE.replace(Zp, Sp), mE = mE.replace(tp, `$1${Sp}`), mE = mE.replace(El, `$1${Sp}`), mE
        }(Cl(EE)))), mE)
      }(uE, bL) : uE).slice(0, mE) : void 0
    }

    function QL(EE) {
      try {
        return bX(EE) && !0 === EE.isError
      } catch (EE) {
        return !1
      }
    }
    const SL = {
        featureFlags: class extends vc {
          constructor(EE) {
            const mE = new Vc(EE.config, EE._shouldDisableFlags());
            super(mE), this.name = JI, this._instance = EE, this._mutableConfigSource = mE
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(EE, mE) {
            this._mutableConfigSource.update(EE, mE), this._onConfigUpdated()
          }
        }
      },
      iL = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var EE;
            return !!(null === (EE = this._lazyLoadedSessionRecording) || void 0 === EE ? void 0 : EE.isStarted)
          }
          get status() {
            var EE, mE;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (EE = null === (mE = this._lazyLoadedSessionRecording) || void 0 === mE ? void 0 : mE.status) && void 0 !== EE ? EE : this._recordingStatus
          }
          constructor(EE) {
            if (this._instance = EE, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Cc, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var EE, mE;
                if (!(null == EX ? void 0 : EX.visibilityState) || "visible" === EX.visibilityState) return !0;
                const XE = null == dm || null === (EE = dm.performance) || void 0 === EE || null === (mE = EE.getEntriesByType) || void 0 === mE ? void 0 : mE.call(EE, "visibility-state");
                return !(null == XE ? void 0 : XE.length) || XE.some((EE => "visible" === EE.name))
              })(), this._onVisibilityChange = () => {
                var EE, mE;
                "visible" === (null == EX ? void 0 : EX.visibilityState) && (this._documentWasEverVisible = !0, null === (EE = this._lazyLoadedSessionRecording) || void 0 === EE || null === (mE = EE.setDocumentWasEverVisible) || void 0 === mE || mE.call(EE, !0))
              }, !this._instance.sessionManager) throw cc.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == EX ? void 0 : EX.addEventListener) && Zl(EX, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: EE = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var mE;
            this._sessionRecordingDisposed = !0, null == EX || null === (mE = EX.removeEventListener) || void 0 === mE || mE.call(EX, "visibilitychange", this._onVisibilityChange), EE ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var EE;
            const mE = !!(null === (EE = this._instance.get_property("$session_recording_remote_config")) || void 0 === EE ? void 0 : EE.enabled),
              XE = !this._config.disable_session_recording,
              uE = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return dm && mE && XE && !uE
          }
          startIfEnabledOrStop(EE) {
            var mE;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (mE = this._lazyLoadedSessionRecording) || void 0 === mE ? void 0 : mE.isStarted)) return;
            const XE = !hX(Object.assign) && !hX(Array.from);
            this._isRecordingEnabled && XE ? (this._lazyLoadAndStart(EE), cc.info("starting")) : (this._recordingStatus = Cc, this.stopRecording())
          }
          _lazyLoadAndStart(EE) {
            var mE, XE;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Ic), (null == DX || null === (mE = DX.__PosthogExtensions__) || void 0 === mE || null === (mE = mE.rrweb) || void 0 === mE ? void 0 : mE.record) && (null === (XE = DX.__PosthogExtensions__) || void 0 === XE ? void 0 : XE.initSessionRecording)) this._onScriptLoaded(EE);
              else {
                var uE, OE;
                const mE = this._instance.sessionManager;
                null === (uE = DX.__PosthogExtensions__) || void 0 === uE || null === (OE = uE.loadExternalDependency) || void 0 === OE || OE.call(uE, this._instance, this._scriptName, (XE => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === mE) return XE ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), cc.error("could not load recorder", XE)) : void this._onScriptLoaded(EE);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var EE, mE;
            null === (EE = this._persistFlagsOnSessionListener) || void 0 === EE || EE.call(this), this._persistFlagsOnSessionListener = void 0, null === (mE = this._lazyLoadedSessionRecording) || void 0 === mE || mE.stop()
          }
          _discardRecording() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var mE, XE;
            null === (mE = this._persistFlagsOnSessionListener) || void 0 === mE || mE.call(this), this._persistFlagsOnSessionListener = void 0, null === (XE = this._lazyLoadedSessionRecording) || void 0 === XE || XE.discard({
              discardProducerEvents: EE
            })
          }
          _resetSampling() {
            var EE, mE;
            null === (EE = this._persistence) || void 0 === EE || EE.unregister("$session_is_sampled"), null === (mE = this._persistence) || void 0 === mE || mE.unregister("$replay_sample_rate")
          }
          _validateSampleRate(EE, mE) {
            if (SX(EE)) return null;
            const XE = iX(EE) ? EE : parseFloat(EE);
            return "number" != typeof(uE = XE) || !Number.isFinite(uE) || 0 > uE || uE > 1 ? (cc.warn(`${mE} must be between 0 and 1. Ignoring invalid value:`, EE), null) : XE;
            var uE
          }
          _persistRemoteConfig(EE) {
            if (this._persistence) {
              var mE, XE;
              const uE = this._persistence,
                OE = () => {
                  var mE;
                  const XE = !1 === EE.sessionRecording ? void 0 : EE.sessionRecording,
                    OE = this._validateSampleRate(null === (mE = this._config.session_recording) || void 0 === mE ? void 0 : mE.sampleRate, "session_recording.sampleRate"),
                    pE = this._validateSampleRate(null == XE ? void 0 : XE.sampleRate, "remote config sampleRate"),
                    lE = null != OE ? OE : pE;
                  SX(lE) && this._resetSampling();
                  const UE = null == XE ? void 0 : XE.minimumDurationMilliseconds;
                  uE.register({
                    [nE]: JO(JO({
                      cache_timestamp: Date.now(),
                      enabled: !!XE
                    }, XE), {}, {
                      networkPayloadCapture: JO({
                        capturePerformance: EE.capturePerformance
                      }, null == XE ? void 0 : XE.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == XE ? void 0 : XE.recordCanvas,
                        fps: null == XE ? void 0 : XE.canvasFps,
                        quality: null == XE ? void 0 : XE.canvasQuality
                      },
                      sampleRate: lE,
                      minimumDurationMilliseconds: hX(UE) ? null : UE,
                      endpoint: null == XE ? void 0 : XE.endpoint,
                      triggerMatchType: null == XE ? void 0 : XE.triggerMatchType,
                      masking: null == XE ? void 0 : XE.masking,
                      urlTriggers: null == XE ? void 0 : XE.urlTriggers,
                      version: null == XE ? void 0 : XE.version,
                      triggerGroups: null == XE ? void 0 : XE.triggerGroups
                    })
                  })
                };
              OE(), null === (mE = this._persistFlagsOnSessionListener) || void 0 === mE || mE.call(this), this._persistFlagsOnSessionListener = null === (XE = this._instance.sessionManager) || void 0 === XE ? void 0 : XE.onSessionId(OE)
            }
          }
          onRemoteConfig(EE) {
            const mE = EE.ok ? EE.config : void 0;
            return mE && "sessionRecording" in mE ? !1 === mE.sessionRecording ? (this._persistRemoteConfig(mE), void this._discardRecording()) : (this._persistRemoteConfig(mE), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [sm]: !0
            }), cc.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var XE;
            (null === (XE = this._lazyLoadedSessionRecording) || void 0 === XE ? void 0 : XE.log) ? this._lazyLoadedSessionRecording.log(EE, mE): cc.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var EE, mE;
            const XE = null === (EE = this._instance) || void 0 === EE || null === (EE = EE.persistence) || void 0 === EE ? void 0 : EE.get_property(nE);
            return (null == XE || null === (mE = XE.scriptConfig) || void 0 === mE ? void 0 : mE.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const EE = this._instance.get_property(nE);
            if (!EE) return !1;
            let mE;
            try {
              mE = "object" == typeof EE ? EE : JSON.parse(EE)
            } catch (EE) {
              return cc.warn("persisted remote config for session recording is invalid and will be ignored", EE), !1
            }
            return !SX(mE.cache_timestamp) && 36e5 >= Date.now() - mE.cache_timestamp
          }
          _onScriptLoaded(EE) {
            var mE, XE, uE;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (mE = DX.__PosthogExtensions__) || void 0 === mE ? void 0 : mE.initSessionRecording)) return cc.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [im]: !0
              });
              var OE;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (OE = DX.__PosthogExtensions__) || void 0 === OE ? void 0 : OE.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", cc.info("persisted remote config is stale, requesting fresh config before starting"), void new Nq(this._instance).load()
              }
              this._recordingStatus = Ic, null === (XE = (uE = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === XE || XE.call(uE, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(EE)
            } else this._recordingStatus = Cc
          }
          onRRwebEmit(EE) {
            var mE, XE;
            null === (mE = this._lazyLoadedSessionRecording) || void 0 === mE || null === (XE = mE.onRRwebEmit) || void 0 === XE || XE.call(mE, EE)
          }
          overrideLinkedFlag() {
            var EE, mE;
            this._lazyLoadedSessionRecording || null === (mE = this._persistence) || void 0 === mE || mE.register({
              $replay_override_linked_flag: !0
            }), null === (EE = this._lazyLoadedSessionRecording) || void 0 === EE || EE.overrideLinkedFlag()
          }
          overrideSampling() {
            var EE, mE;
            this._lazyLoadedSessionRecording || null === (mE = this._persistence) || void 0 === mE || mE.register({
              $replay_override_sampling: !0
            }), null === (EE = this._lazyLoadedSessionRecording) || void 0 === EE || EE.overrideSampling()
          }
          overrideTrigger(EE) {
            var mE, XE;
            this._lazyLoadedSessionRecording || null === (XE = this._persistence) || void 0 === XE || XE.register({
              ["url" === EE ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (mE = this._lazyLoadedSessionRecording) || void 0 === mE || mE.overrideTrigger(EE)
          }
          get sdkDebugProperties() {
            var EE;
            const mE = {};
            for (const uE of Lc) {
              var XE;
              const EE = null === (XE = this._instance.sessionPersistence) || void 0 === XE ? void 0 : XE.get_property(uE);
              hX(EE) || (mE[uE] = EE)
            }
            return JO(JO({}, mE), (null === (EE = this._lazyLoadedSessionRecording) || void 0 === EE ? void 0 : EE.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(EE, mE) {
            var XE;
            return !!(null === (XE = this._lazyLoadedSessionRecording) || void 0 === XE ? void 0 : XE.tryAddCustomEvent(EE, mE))
          }
          flushBeforeIdentityReset() {
            var EE, mE;
            null === (EE = this._lazyLoadedSessionRecording) || void 0 === EE || null === (mE = EE.flushBeforeIdentityReset) || void 0 === mE || mE.call(EE)
          }
        }
      },
      sL = {
        autocapture: class extends aI {
          constructor(EE) {
            super(new tI(EE)), this.instance = EE
          }
        },
        historyAutocapture: class {
          constructor(EE) {
            this._isFlushingPageview = !1, this._instance = EE, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const EE = this._getCaptureOptions();
            return !!(EE.path || EE.search || this._shouldCaptureHashChanges(EE))
          }
          startIfEnabled() {
            this.isEnabled && (xl.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, xl.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            dm && dm.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(EE) {
            var mE;
            if (!dm || (null === (mE = dm.history[EE]) || void 0 === mE ? void 0 : mE.__posthog_wrapped__)) return;
            const XE = this;
            uc(dm.history, EE, (mE => function(uE, OE, pE) {
              var lE;
              XE._isUrlChanging(pE) && XE._flushPendingPageview(), mE.call(this, uE, OE, pE), XE._capturePageview(EE, !XE._isFlushingPageview && "popstate" !== (null == dm || null === (lE = dm.event) || void 0 === lE ? void 0 : lE.type))
            }))
          }
          _getCurrentLocation() {
            const EE = null == dm ? void 0 : dm.location;
            if (null == EE ? void 0 : EE.pathname) return {
              pathname: EE.pathname,
              search: EE.search,
              hash: EE.hash
            }
          }
          _getCaptureOptions() {
            const EE = this._instance.config.capture_pageview;
            return "history_change" === EE ? {
              path: !0
            } : bX(EE) ? EE : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(EE) {
            const mE = this._getCaptureOptions(),
              XE = this._lastLocation;
            return !(!XE || !(mE.path && EE.pathname !== XE.pathname || mE.search && EE.search !== XE.search || this._shouldCaptureHashChanges(mE) && EE.hash !== XE.hash))
          }
          _capturePageview(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              mE || this._flushPendingPageview();
              const XE = this._getCurrentLocation();
              if (!XE) return;
              if (this._hasLocationChanged(XE)) {
                const XE = () => this._instance.capture(Ym, {
                  navigation_type: EE
                });
                mE ? (this._pendingPageview = XE, Promise.resolve().then((() => this._flushPendingPageview()))) : XE()
              }
              this._lastLocation = XE
            } catch (mE) {
              xl.error(`Error capturing ${EE} pageview`, mE)
            }
          }
          _isUrlChanging(EE) {
            var mE, XE;
            return !(SX(EE) || !dm) && (null === (mE = ND(String(EE))) || void 0 === mE ? void 0 : mE.href) !== (null === (XE = dm.location) || void 0 === XE ? void 0 : XE.href)
          }
          _flushPendingPageview() {
            const EE = this._pendingPageview;
            if (EE) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                EE()
              } catch (EE) {
                xl.error("Error capturing deferred pageview", EE)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const EE = () => {
              this._capturePageview("popstate")
            };
            Zl(dm, "popstate", EE), this._popstateListener = () => {
              dm && dm.removeEventListener("popstate", EE)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const EE = () => {
              this._capturePageview("hashchange")
            };
            Zl(dm, "hashchange", EE), this._hashchangeListener = () => {
              dm && dm.removeEventListener("hashchange", EE)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(EE) {
            var mE;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = EE, this._enabledServerSide = !!(null === (mE = this.instance.persistence) || void 0 === mE ? void 0 : mE.props[KE]), this.rageclicks = new YI(EE.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let EE = 5e3;
            return bX(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (EE = this._config.capture_heatmaps.flush_interval_milliseconds), EE
          }
          get isEnabled() {
            return SX(this._config.capture_heatmaps) ? SX(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Mc.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var EE;
              clearInterval(null !== (EE = this._flushInterval) && void 0 !== EE ? EE : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(EE) {
            if (!EE.ok) return;
            const mE = EE.config;
            if (!("heatmaps" in mE)) return;
            const XE = !!mE.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [KE]: XE
            }), this._enabledServerSide = XE, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const EE = this._buffer;
            return this._buffer = void 0, EE
          }
          _onDeadClick(EE) {
            ec(EE.originalEvent) && this._onClick(EE.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == EX ? void 0 : EX.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            dm && EX && (this._flushHandler = this._flush.bind(this), Zl(dm, Vm, this._flushHandler), this._onClickHandler = EE => this._onClick(EE || (null == dm ? void 0 : dm.event)), Zl(EX, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = EE => this._onMouseMove(EE || (null == dm ? void 0 : dm.event)), Zl(EX, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new bD(this.instance, TD, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Zl(EX, yE, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var EE;
            dm && EX && (this._flushHandler && dm.removeEventListener(Vm, this._flushHandler), this._onClickHandler && EX.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && EX.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && EX.removeEventListener(yE, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (EE = this._deadClicksCapture) || void 0 === EE || EE.stop(), this._initialized = !1)
          }
          _getProperties(EE, mE) {
            const XE = this.instance.scrollManager.scrollY(),
              uE = this.instance.scrollManager.scrollX(),
              OE = this.instance.scrollManager.scrollElement(),
              pE = function(EE, mE, XE) {
                let uE = EE;
                for (; uE && iU(uE) && !sU(uE, "body");) {
                  if (uE === XE) return !1;
                  let UE;
                  try {
                    var OE, pE, lE;
                    UE = null === (OE = null !== (pE = null === (lE = uE.ownerDocument) || void 0 === lE ? void 0 : lE.defaultView) && void 0 !== pE ? pE : dm) || void 0 === OE ? void 0 : OE.getComputedStyle(uE).position
                  } catch (EE) {
                    return !1
                  }
                  if (LX(mE, UE)) return !0;
                  uE = vU(uE)
                }
                return !1
              }(NU(EE), ["fixed", "sticky"], OE);
            return {
              x: EE.clientX + (pE ? 0 : uE),
              y: EE.clientY + (pE ? 0 : XE),
              target_fixed: pE,
              type: mE
            }
          }
          _onClick(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var XE;
            if (SU(EE.target) || !ec(EE)) return;
            const uE = this._getProperties(EE, mE);
            (null === (XE = this.rageclicks) || void 0 === XE ? void 0 : XE.isRageClick(EE.clientX, EE.clientY, (new Date).getTime())) && XD(NU(EE), this.instance.config.rageclick) && this._capture(JO(JO({}, uE), {}, {
              type: "rageclick"
            })), this._capture(uE)
          }
          _onMouseMove(EE) {
            !SU(EE.target) && ec(EE) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(EE, "mousemove"))
            }), 500))
          }
          _capture(EE) {
            if (!dm) return;
            const mE = this._config.disable_capture_url_hashes ? IO(dm.location.href) : dm.location.href,
              XE = this._config.custom_personal_data_properties,
              uE = this._config.mask_personal_data_properties ? [...vD, ...XE || []] : [],
              OE = wD(mE, uE, VD);
            this._buffer = this._buffer || {}, this._buffer[OE] || (this._buffer[OE] = []), this._buffer[OE].push(EE)
          }
          _flush() {
            this._buffer && !HX(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: bD,
        webVitalsAutocapture: class {
          constructor(EE) {
            var mE;
            this._instance = EE, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", JO({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((EE, mE) => JO(JO({}, EE), {}, {
                [`$web_vitals_${mE.name}_event`]: JO({}, mE),
                [`$web_vitals_${mE.name}_value`]: mE.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = EE => {
              var mE;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, SX(null == EE ? void 0 : EE.name) || SX(null == EE ? void 0 : EE.value)) return void pc.error("Invalid metric received", EE);
              const XE = "string" == typeof EE.navigationURL ? EE.navigationURL : void 0,
                uE = this._maskedURL(XE);
              if (hX(uE)) return;
              const OE = iX(EE.navigationId) || "string" == typeof EE.navigationId ? `navigation:${EE.navigationId}` : `url:${uE}`;
              if (this._maxAllowedValue && EE.value >= this._maxAllowedValue) return void pc.error("Ignoring metric with value >= " + this._maxAllowedValue, EE);
              this._buffer.navigationKey !== OE && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), hX(this._buffer.navigationKey) && (this._buffer.navigationKey = OE, this._buffer.url = uE), this._buffer.firstMetricTimestamp = hX(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const pE = null === (mE = this._instance.sessionManager) || void 0 === mE ? void 0 : mE.checkAndGetSessionAndWindowId(!0),
                lE = JO(JO(JO({}, EE), XE ? {
                  navigationURL: uE
                } : {}), {}, {
                  $current_url: uE,
                  timestamp: Date.now()
                });
              if (delete lE.entries, bX(EE.attribution) && this.attributionMetrics.indexOf(EE.name) > -1) {
                const mE = {};
                for (const XE of qc) {
                  const uE = "url" === XE && "string" == typeof EE.attribution[XE] ? this._maskedURL(EE.attribution[XE]) : EE.attribution[XE];
                  hX(uE) || (mE[XE] = uE)
                }
                lE.attribution = mE
              } else delete lE.attribution;
              hX(pE) || (lE.$session_id = pE.sessionId, lE.$window_id = pE.windowId), this._buffer.metrics.push(lE), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let EE, mE, XE, uE, OE = !1;
              const pE = DX.__PosthogExtensions__,
                lE = null == pE ? void 0 : pE.postHogWebVitalsCallbacksByFlavor,
                UE = (null == lE ? void 0 : lE[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && hX(lE) ? null == pE ? void 0 : pE.postHogWebVitalsCallbacks : void 0);
              if (!hX(UE)) {
                const pE = UE.withoutAttribution,
                  lE = this.attributionMetrics;
                OE = !hX(pE), EE = lE.indexOf("LCP") > -1 ? UE.onLCP : (null == pE ? void 0 : pE.onLCP) || UE.onLCP, mE = lE.indexOf("CLS") > -1 ? UE.onCLS : (null == pE ? void 0 : pE.onCLS) || UE.onCLS, XE = lE.indexOf("FCP") > -1 ? UE.onFCP : (null == pE ? void 0 : pE.onFCP) || UE.onFCP, uE = lE.indexOf("INP") > -1 ? UE.onINP : (null == pE ? void 0 : pE.onINP) || UE.onINP
              }
              if (!(EE && mE && XE && uE)) return void pc.error("web vitals callbacks not loaded - not starting");
              const DE = {
                  reportSoftNavs: this.useSoftNavs
                },
                qE = OE && this.attributionMetrics.indexOf("INP") > -1 ? JO(JO({}, DE), {}, {
                  includeProcessedEventEntries: !1
                }) : DE;
              this.allowedMetrics.indexOf("LCP") > -1 && EE(this._addToBuffer.bind(this), DE), this.allowedMetrics.indexOf("CLS") > -1 && mE(this._addToBuffer.bind(this), DE), this.allowedMetrics.indexOf("FCP") > -1 && XE(this._addToBuffer.bind(this), DE), this.allowedMetrics.indexOf("INP") > -1 && uE(this._addToBuffer.bind(this), qE), this._initialized = !0
            }, this._enabledServerSide = !!(null === (mE = this._instance.persistence) || void 0 === mE ? void 0 : mE.props[NE]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var EE, mE;
            const XE = bX(this._perfConfig) ? null === (EE = this._perfConfig) || void 0 === EE ? void 0 : EE.web_vitals_allowed_metrics : void 0;
            return SX(XE) ? (null === (mE = this._instance.persistence) || void 0 === mE ? void 0 : mE.props.$web_vitals_allowed_metrics) || Uc : XE
          }
          get flushToCaptureTimeoutMs() {
            return (bX(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const EE = bX(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return RX(EE) ? EE ? Uc : [] : TX(EE) ? EE : Dc
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const EE = bX(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != EE && EE
          }
          get _maxAllowedValue() {
            const EE = bX(this._perfConfig) && iX(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : lc;
            return EE > 0 && 6e4 >= EE ? lc : EE
          }
          get isEnabled() {
            const EE = null == mX ? void 0 : mX.protocol;
            if ("http:" !== EE && "https:" !== EE) return pc.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const mE = bX(this._perfConfig) ? this._perfConfig.web_vitals : RX(this._perfConfig) ? this._perfConfig : void 0;
            return RX(mE) ? mE : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (pc.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(EE) {
            if (!EE.ok) return;
            const mE = EE.config;
            if (!("capturePerformance" in mE)) return;
            const XE = bX(mE.capturePerformance) && !!mE.capturePerformance.web_vitals,
              uE = bX(mE.capturePerformance) ? mE.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [NE]: XE
            }), this._instance.persistence.register({
              [vE]: uE
            })), this._enabledServerSide = XE, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(EE) {
            var mE;
            const XE = DX.__PosthogExtensions__,
              uE = this._callbackFlavor,
              OE = null == XE ? void 0 : XE.postHogWebVitalsCallbacksByFlavor;
            (null == OE ? void 0 : OE[uE]) || "web-vitals" === uE && hX(OE) && (null == XE ? void 0 : XE.postHogWebVitalsCallbacks) ? EE() : null == XE || null === (mE = XE.loadExternalDependency) || void 0 === mE || mE.call(XE, this._instance, uE, (mE => {
              mE ? pc.error("failed to load script", mE) : EE()
            }))
          }
          _maskedURL(EE) {
            const mE = EE || (null == dm ? void 0 : dm.location.href);
            if (!mE) return void pc.error("Could not determine current URL");
            const XE = this._instance.config.disable_capture_url_hashes ? IO(mE) : mE,
              uE = this._instance.config.custom_personal_data_properties,
              OE = this._instance.config.mask_personal_data_properties ? [...vD, ...uE || []] : [];
            return wD(XE, OE, VD)
          }
        }
      },
      RL = {
        exceptionObserver: class {
          constructor(EE) {
            var mE;
            this._startCapturing = () => {
              var EE;
              if (!dm || !this.isEnabled || !(null === (EE = DX.__PosthogExtensions__) || void 0 === EE ? void 0 : EE.errorWrappingFunctions)) return;
              const mE = DX.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                XE = DX.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                uE = DX.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = mE(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = XE(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = uE(this.captureException.bind(this)))
              } catch (EE) {
                Ec.error("failed to start", EE), this._stopCapturing()
              }
            }, this._instance = EE, this._remoteEnabled = !!(null === (mE = this._instance.persistence) || void 0 === mE ? void 0 : mE.props[gE]), this._rateLimiter = new ZX(JO(JO({}, function() {
              let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var mE, XE, uE, OE;
              return {
                refillRate: null !== (mE = null !== (XE = EE.exceptionRateLimiterRefillRate) && void 0 !== XE ? XE : EE.__exceptionRateLimiterRefillRate) && void 0 !== mE ? mE : 1,
                bucketSize: null !== (uE = null !== (OE = EE.exceptionRateLimiterBucketSize) && void 0 !== OE ? OE : EE.__exceptionRateLimiterBucketSize) && void 0 !== uE ? uE : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Ec
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const EE = this._instance.config.capture_exceptions;
            let mE = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return bX(EE) ? mE = JO(JO({}, mE), EE) : (hX(EE) ? this._remoteEnabled : EE) && (mE = JO(JO({}, mE), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), mE
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Ec.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(EE) {
            var mE, XE, uE;
            (null === (mE = DX.__PosthogExtensions__) || void 0 === mE ? void 0 : mE.errorWrappingFunctions) ? EE(): null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (uE = XE.loadExternalDependency) || void 0 === uE || uE.call(XE, this._instance, "exception-autocapture", (mE => {
              if (mE) return Ec.error("failed to load script", mE);
              EE()
            }))
          }
          _stopCapturing() {
            var EE, mE, XE;
            null === (EE = this._unwrapOnError) || void 0 === EE || EE.call(this), this._unwrapOnError = void 0, null === (mE = this._unwrapUnhandledRejection) || void 0 === mE || mE.call(this), this._unwrapUnhandledRejection = void 0, null === (XE = this._unwrapConsoleError) || void 0 === XE || XE.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(EE) {
            if (!EE.ok) return;
            const mE = EE.config;
            "autocaptureExceptions" in mE && (this._remoteEnabled = !!mE.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [gE]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(EE) {
            try {
              var mE, XE, uE;
              const OE = null !== (mE = null == EE || null === (XE = EE.$exception_list) || void 0 === XE || null === (XE = XE[0]) || void 0 === XE ? void 0 : XE.type) && void 0 !== mE ? mE : "Exception";
              if (this._rateLimiter.consumeRateLimit(OE)) return void Ec.info("Skipping exception capture because of client rate limiting.", {
                exception: OE
              });
              null === (uE = this._instance.exceptions) || void 0 === uE || uE.sendExceptionEvent(EE)
            } catch (EE) {}
          }
        },
        exceptions: class {
          constructor(EE) {
            var mE, XE;
            this._suppressionRules = [], this._errorPropertiesBuilder = new zO([new rO, new lp, new dO, new ZO, new Op, new Xp, new tO, new pp], function(EE) {
              for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
              return function(mE) {
                let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const OE = [],
                  pE = mE.split("\n"),
                  lE = Math.min(pE.length, uE + 1e3),
                  UE = [];
                for (let CE = uE; lE > CE; CE++) {
                  const mE = pE[CE];
                  if (mE.length > 1024) continue;
                  const uE = FO.test(mE) ? mE.replace(FO, "$1") : mE;
                  if (!uE.match(/\S*Error: /)) {
                    for (const mE of XE) {
                      const XE = mE(uE, EE);
                      if (XE) {
                        OE.push(XE);
                        const EE = GO(OE);
                        if (EE) {
                          for (let mE = UE.length - 1; mE >= 0; mE--) {
                            const XE = UE[mE];
                            if (EE.start >= XE.start + XE.length) break;
                            UE.pop()
                          }
                          UE.push(EE)
                        }
                        break
                      }
                    }
                    if (YO(OE, UE) >= 50) break
                  }
                }
                const DE = [...UE].sort(((EE, mE) => mE.start - EE.start)),
                  qE = DE[DE.length - 1];
                if (qE) {
                  const EE = nO(OE, qE);
                  OE.splice(qE.start - EE, EE);
                  for (const mE of DE) mE.start -= EE
                }
                for (const EE of DE) vO(OE, EE);
                return UE.some((EE => 0 === EE.start && OE.length === EE.length)) && function(EE) {
                    const mE = EE.map((EE => `${EE.function}|${EE.filename}|${EE.lineno}|${EE.colno}|${EE.module}`));
                    let XE = 0;
                    for (let uE = 1; mE.length > uE; uE++) kO(mE, uE, XE) && (XE = uE);
                    EE.push(...EE.splice(0, XE))
                  }(OE),
                  function(EE) {
                    if (!EE.length) return [];
                    const mE = Array.from(EE);
                    return mE.reverse(), mE.slice(0, 50).map((EE => {
                      return JO(JO({}, EE), {}, {
                        filename: EE.filename || (XE = mE, XE[XE.length - 1] || {}).filename,
                        function: EE.function || "?"
                      });
                      var XE
                    }))
                  }(OE)
              }
            }("web:javascript", gO, NO)), this._instance = EE, this._suppressionRules = null !== (mE = null === (XE = this._instance.persistence) || void 0 === XE ? void 0 : XE.get_property("$error_tracking_suppression_rules")) && void 0 !== mE ? mE : [], this._exceptionStepsConfig = Ip(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new cp(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Ip(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(EE) {
            var mE, XE, uE;
            if (!EE.ok) return;
            const OE = EE.config;
            if (!("errorTracking" in OE)) return;
            const pE = null !== (mE = null === (XE = OE.errorTracking) || void 0 === XE ? void 0 : XE.suppressionRules) && void 0 !== mE ? mE : [],
              lE = null === (uE = OE.errorTracking) || void 0 === uE ? void 0 : uE.captureExtensionExceptions;
            this._suppressionRules = pE, this._instance.persistence && this._instance.persistence.register({
              [WE]: this._suppressionRules,
              [xE]: lE
            })
          }
          get _captureExtensionExceptions() {
            var EE;
            const mE = !!this._instance.get_property(xE),
              XE = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (EE = null != XE ? XE : mE) && void 0 !== EE && EE
          }
          buildProperties(EE, mE) {
            return this._errorPropertiesBuilder.buildFromUnknown(EE, {
              syntheticException: null == mE ? void 0 : mE.syntheticException,
              mechanism: {
                handled: null == mE ? void 0 : mE.handled
              }
            })
          }
          addExceptionStep(EE, mE) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!jX(EE) || 0 === EE.trim().length) return void kc.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: XE,
                droppedKeys: uE
              } = function(EE) {
                if (!EE) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const mE = [];
                return {
                  sanitizedProperties: Object.keys(EE).reduce(((XE, uE) => qp.has(uE) ? (mE.push(uE), XE) : (XE[uE] = EE[uE], XE)), {}),
                  droppedKeys: mE
                }
              }(this._coerceExceptionStepProperties(mE));
              uE.length > 0 && kc.warn("Ignoring reserved exception step fields", {
                droppedKeys: uE
              }), this._exceptionStepsBuffer.add(JO({
                [Up]: EE,
                [Dp]: (new Date).toISOString()
              }, XE))
            } catch (EE) {
              kc.error("Failed to add exception step. Ignoring breadcrumb.", EE)
            }
          }
          sendExceptionEvent(EE) {
            try {
              const mE = EE.$exception_list;
              if (this._isExceptionList(mE)) {
                if (this._matchesSuppressionRule(mE)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void kc.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(mE)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void kc.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(mE)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void kc.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(mE)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void kc.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const XE = this._exceptionStepsConfig.enabled && SX(EE.$exception_steps) ? this._addBufferedExceptionSteps(EE) : EE,
                uE = function() {
                  if ("u" > typeof process) {
                    var EE;
                    const mE = null === (EE = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === EE ? void 0 : EE.trim();
                    if (mE) return mE
                  }
                  const mE = globalThis._posthogReleaseId;
                  return "string" == typeof mE && mE.length > 0 ? mE : void 0
                }();
              uE && (XE.$release_id = uE);
              try {
                const EE = this._instance.capture("$exception", XE, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return EE && this._exceptionStepsBuffer.clear(), EE
              } catch (EE) {
                return Yc(EE) || kc.error("Failed to capture exception event. Dropping this exception.", EE), void this._exceptionStepsBuffer.clear()
              }
            } catch (EE) {
              return void(Yc(EE) || kc.error("Failed to process exception event. Ignoring this exception.", EE))
            }
          }
          _addBufferedExceptionSteps(EE) {
            try {
              const mE = this._exceptionStepsBuffer.getAttachable();
              return 0 === mE.length ? EE : JO(JO({}, EE), {}, {
                $exception_steps: mE
              })
            } catch (OE) {
              return kc.error("Failed to read buffered exception steps. Capturing exception without steps.", OE), EE
            }
          }
          _addDroppedExceptionStep(EE) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Up]: EE,
              [Dp]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(EE) {
            return bX(EE) ? JO({}, EE) : {}
          }
          _getExceptionStepsConfig() {
            var EE, mE;
            return null !== (EE = null === (mE = this._instance.config.error_tracking) || void 0 === mE ? void 0 : mE.exception_steps) && void 0 !== EE ? EE : {}
          }
          _matchesSuppressionRule(EE) {
            if (0 === EE.length) return !1;
            try {
              const mE = EE.reduce(((EE, mE) => {
                let {
                  type: XE,
                  value: uE
                } = mE;
                return jX(XE) && XE.length > 0 && EE.$exception_types.push(XE), jX(uE) && uE.length > 0 && EE.$exception_values.push(uE), EE
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((EE => {
                const XE = EE.values.map((EE => {
                  const XE = uI[EE.operator],
                    uE = mE[EE.key];
                  if (!XE || !uE) return !1;
                  const OE = TX(EE.value) ? EE.value : [EE.value];
                  return OE.length > 0 && XE(OE, uE)
                }));
                return "OR" === EE.type ? XE.some(Boolean) : XE.every(Boolean)
              }))
            } catch (EE) {
              return kc.warn("Failed to evaluate suppression rules. Capturing the exception.", EE), !1
            }
          }
          _isExtensionException(EE) {
            const mE = EE.flatMap((EE => {
                var mE, XE;
                return null !== (mE = null === (XE = EE.stacktrace) || void 0 === XE ? void 0 : XE.frames) && void 0 !== mE ? mE : []
              })),
              XE = mE.filter((EE => {
                let {
                  filename: mE
                } = EE;
                return !!mE && dc.some((EE => mE.startsWith(EE)))
              }));
            return 0 !== XE.length && (!XE.every((EE => {
              let {
                filename: mE
              } = EE;
              return !!mE && mE.startsWith(rc)
            })) || EE.some((EE => {
              let {
                type: mE,
                value: XE
              } = EE;
              return "NoResponse" === mE || jX(XE) && Zc.some((EE => {
                let {
                  value: mE,
                  exact: uE
                } = EE;
                return uE ? XE === mE : XE.includes(mE)
              }))
            })) && !mE.some((EE => {
              let {
                in_app: mE,
                filename: XE
              } = EE;
              return mE && !(null == XE ? void 0 : XE.startsWith(rc))
            })))
          }
          _isInjectedBrowserScriptException(EE) {
            return EE.some((EE => {
              let {
                value: mE
              } = EE;
              return jX(mE) && ac.some((EE => mE.includes(EE)))
            }))
          }
          _isPostHogException(EE) {
            if (EE.length > 0) {
              var mE, XE, uE, OE;
              const pE = null !== (mE = null === (XE = EE[0].stacktrace) || void 0 === XE ? void 0 : XE.frames) && void 0 !== mE ? mE : [],
                lE = pE[pE.length - 1];
              return null !== (uE = null == lE || null === (OE = lE.filename) || void 0 === OE ? void 0 : OE.includes("posthog.com/static")) && void 0 !== uE && uE
            }
            return !1
          }
          _isExceptionList(EE) {
            return !SX(EE) && TX(EE)
          }
        }
      },
      BL = JO({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(EE) {
            this._productTourManager = null, this._cachedTours = null, this._instance = EE
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(EE) {
            if (!EE.ok) return;
            const mE = EE.config;
            if ("productTours" in mE) {
              var XE, uE;
              if (this._persistence && this._persistence.register({
                  [wE]: !!mE.productTours
                }), !Pc(this._instance)) return !this._productTourManager && SX(null === (XE = this._persistence) || void 0 === XE ? void 0 : XE.props.ph_product_tours) || Ac.info("product tours disabled; stopping and clearing cached tours"), null === (uE = this._productTourManager) || void 0 === uE || uE.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Pc(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(EE) {
            var mE, XE, uE;
            (null === (mE = DX.__PosthogExtensions__) || void 0 === mE ? void 0 : mE.generateProductTours) ? EE(): null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (uE = XE.loadExternalDependency) || void 0 === uE || uE.call(XE, this._instance, "product-tours", (mE => {
              mE ? Ac.error("Could not load product tours script", mE) : EE()
            }))
          }
          _startProductTours() {
            var EE;
            !this._productTourManager && (null === (EE = DX.__PosthogExtensions__) || void 0 === EE ? void 0 : EE.generateProductTours) && (this._productTourManager = DX.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (TX(this._cachedTours) && !mE) return void EE(this._cachedTours, {
              isLoaded: !0
            });
            const XE = this._persistence;
            if (XE) {
              const uE = XE.props[Im];
              if (TX(uE) && !mE) return this._cachedTours = uE, void EE(uE, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: mE => {
                if (!Pc(this._instance)) return void EE([], {
                  isLoaded: !0
                });
                const uE = mE.statusCode;
                if (200 !== uE || !mE.json) {
                  const XE = `Product Tours API could not be loaded, status: ${uE}`;
                  return 0 === uE ? mE.error || Ac.warn(XE) : Ac.error(XE), void EE([], {
                    isLoaded: !1,
                    error: XE
                  })
                }
                const OE = TX(mE.json.product_tours) ? mE.json.product_tours : [];
                this._cachedTours = OE, XE && XE.register({
                  [Im]: OE
                }), EE(OE, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(EE) {
            SX(this._productTourManager) ? EE([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(EE)
          }
          showProductTour(EE) {
            var mE;
            null === (mE = this._productTourManager) || void 0 === mE || mE.showTourById(EE)
          }
          previewTour(EE) {
            this._productTourManager ? this._productTourManager.previewTour(EE) : this._loadScript((() => {
              var mE;
              this._startProductTours(), null === (mE = this._productTourManager) || void 0 === mE || mE.previewTour(EE)
            }))
          }
          dismissProductTour() {
            var EE;
            null === (EE = this._productTourManager) || void 0 === EE || EE.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var EE;
            null === (EE = this._productTourManager) || void 0 === EE || EE.nextStep()
          }
          previousStep() {
            var EE;
            null === (EE = this._productTourManager) || void 0 === EE || EE.previousStep()
          }
          clearCache() {
            var EE;
            this._cachedTours = null, null === (EE = this._persistence) || void 0 === EE || EE.unregister("ph_product_tours")
          }
          resetTour(EE) {
            var mE;
            null === (mE = this._productTourManager) || void 0 === mE || mE.resetTour(EE)
          }
          resetAllTours() {
            var EE;
            null === (EE = this._productTourManager) || void 0 === EE || EE.resetAllTours()
          }
          cancelPendingTour(EE) {
            var mE;
            null === (mE = this._productTourManager) || void 0 === mE || mE.cancelPendingTour(EE)
          }
        }
      }, SL),
      fL = {
        siteApps: class {
          constructor(EE) {
            this._instance = EE, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(EE, mE) {
            if (!mE) return;
            const XE = this.globalsForEvent(mE);
            this._bufferedInvocations.push(XE), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var EE;
            return null === (EE = DX._POSTHOG_REMOTE_CONFIG) || void 0 === EE || null === (EE = EE[this._instance.config.token]) || void 0 === EE ? void 0 : EE.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const EE = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                EE(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(EE) {
            var mE, XE, uE, OE, pE, lE, UE;
            if (!EE) throw new Error("Event payload is required");
            const DE = {},
              qE = this._instance.get_property("$groups") || [],
              CE = this._instance.get_property("$stored_group_properties") || {};
            for (const [LE, ME] of Object.entries(CE)) DE[LE] = {
              id: qE[LE],
              type: LE,
              properties: ME
            };
            const {
              $set_once: IE,
              $set: cE
            } = EE;
            return {
              event: JO(JO({}, Qp(EE, oc)), {}, {
                properties: JO(JO(JO({}, EE.properties), cE ? {
                  $set: JO(JO({}, null !== (mE = null === (XE = EE.properties) || void 0 === XE ? void 0 : XE.$set) && void 0 !== mE ? mE : {}), cE)
                } : {}), IE ? {
                  $set_once: JO(JO({}, null !== (uE = null === (OE = EE.properties) || void 0 === OE ? void 0 : OE.$set_once) && void 0 !== uE ? uE : {}), IE)
                } : {}),
                elements_chain: null !== (pE = null === (lE = EE.properties) || void 0 === lE ? void 0 : lE.$elements_chain) && void 0 !== pE ? pE : "",
                distinct_id: null === (UE = EE.properties) || void 0 === UE ? void 0 : UE.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: DE
            }
          }
          _prepareElementForSiteApp(EE) {
            var mE;
            const XE = null === (mE = EE.tagName) || void 0 === mE ? void 0 : mE.toLowerCase();
            return "style" === XE && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(EE) || (Jc.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === XE && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(EE) || (Jc.error("prepare_external_dependency_script returned null"), null) : EE
          }
          _patchSiteAppElementInsertionMethods() {
            var EE, mE, XE, uE, OE, pE, lE, UE;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const DE = null == EX ? void 0 : EX.defaultView,
              qE = null == DE || null === (EE = DE.Node) || void 0 === EE ? void 0 : EE.prototype;
            if (!DE || !qE) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const CE = [],
              IE = this,
              cE = new WeakSet,
              LE = (EE, mE, XE) => {
                if (!(null == EE ? void 0 : EE[mE])) return;
                const uE = EE[mE];
                EE[mE] = XE(uE), CE.push((() => {
                  EE[mE] = uE
                }))
              },
              ME = EE => {
                if (cE.has(EE)) return EE;
                const mE = IE._prepareElementForSiteApp(EE);
                return mE && cE.add(mE), mE
              },
              eE = EE => EE.map((EE => "string" == typeof EE ? EE : ME(EE))).filter((EE => !QX(EE)));
            return LE(qE, "appendChild", (EE => function(mE) {
              const XE = ME(mE);
              return XE ? EE.call(this, XE) : mE
            })), LE(qE, "insertBefore", (EE => function(mE, XE) {
              const uE = ME(mE);
              return uE ? EE.call(this, uE, XE) : mE
            })), LE(qE, "replaceChild", (EE => function(mE, XE) {
              const uE = ME(mE);
              return uE ? EE.call(this, uE, XE) : XE
            })), [null === (mE = DE.Element) || void 0 === mE ? void 0 : mE.prototype, null === (XE = DE.Document) || void 0 === XE ? void 0 : XE.prototype, null === (uE = DE.DocumentFragment) || void 0 === uE ? void 0 : uE.prototype].forEach((EE => {
              LE(EE, "append", (EE => function() {
                for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
                return EE.apply(this, eE(XE))
              })), LE(EE, "prepend", (EE => function() {
                for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
                return EE.apply(this, eE(XE))
              }))
            })), [null === (OE = DE.Element) || void 0 === OE ? void 0 : OE.prototype, null === (pE = DE.CharacterData) || void 0 === pE ? void 0 : pE.prototype, null === (lE = DE.DocumentType) || void 0 === lE ? void 0 : lE.prototype].forEach((EE => {
              LE(EE, "before", (EE => function() {
                for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
                return EE.apply(this, eE(XE))
              })), LE(EE, "after", (EE => function() {
                for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
                return EE.apply(this, eE(XE))
              })), LE(EE, "replaceWith", (EE => function() {
                for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
                const OE = eE(XE);
                return XE.length && !OE.length ? void 0 : EE.apply(this, OE)
              }))
            })), LE(null === (UE = DE.Element) || void 0 === UE ? void 0 : UE.prototype, "insertAdjacentElement", (EE => function(mE, XE) {
              const uE = ME(XE);
              return uE ? EE.call(this, mE, uE) : null
            })), this._restoreSiteAppElementPatches = () => {
              CE.forEach((EE => EE())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let EE = !1;
            return () => {
              var mE;
              EE || (EE = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (mE = this._restoreSiteAppElementPatches) || void 0 === mE || mE.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(EE) {
            let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const XE = this._patchSiteAppElementInsertionMethods();
            try {
              const uE = EE(XE);
              return mE && XE(), uE
            } catch (EE) {
              throw XE(), EE
            }
          }
          setupSiteApp(EE) {
            const mE = this.apps[EE.id],
              XE = () => {
                var XE;
                !mE.errored && this._bufferedInvocations.length && (Jc.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${EE.id}`), this._bufferedInvocations.forEach((EE => this._runWithPreparedSiteAppElements((() => {
                  var XE;
                  return null === (XE = mE.processEvent) || void 0 === XE ? void 0 : XE.call(mE, EE)
                })))), mE.processedBuffer = !0), Object.values(this.apps).every((EE => EE.processedBuffer || EE.errored)) && (null === (XE = this._stopBuffering) || void 0 === XE || XE.call(this))
              };
            let uE = !1;
            const OE = OE => {
              mE.errored = !OE, mE.loaded = !0, Jc.info(`Site app with id ${EE.id} ${OE?"loaded":"errored"}`), uE && XE()
            };
            try {
              const {
                processEvent: XE
              } = this._runWithPreparedSiteAppElements((mE => EE.init({
                posthog: this._instance,
                callback(EE) {
                  mE(), OE(EE)
                }
              })), !1);
              XE && (mE.processEvent = XE), uE = !0
            } catch (mE) {
              Jc.error(Tc + EE.id, mE), OE(!1)
            }
            if (uE && mE.loaded) try {
              XE()
            } catch (XE) {
              Jc.error(`Error while processing buffered events PostHog app with config id ${EE.id}`, XE), mE.errored = !0
            }
          }
          _setupSiteApps() {
            const EE = this.siteAppLoaders || [];
            for (const mE of EE) this.apps[mE.id] = {
              id: mE.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const mE of EE) this.setupSiteApp(mE)
          }
          _onCapturedEvent(EE) {
            if (0 === Object.keys(this.apps).length) return;
            const mE = this.globalsForEvent(EE);
            for (const XE of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var EE;
                return null === (EE = XE.processEvent) || void 0 === EE ? void 0 : EE.call(XE, mE)
              }))
            } catch (mE) {
              Jc.error(`Error while processing event ${EE.event} for site app ${XE.id}`, mE)
            }
          }
          onRemoteConfig(EE) {
            var mE, XE, uE;
            if (null === (mE = this.siteAppLoaders) || void 0 === mE ? void 0 : mE.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (EE => this._onCapturedEvent(EE)))) : void Jc.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (XE = this._stopBuffering) || void 0 === XE || XE.call(this), !EE.ok) return;
            const OE = EE.config;
            if (null === (uE = OE.siteApps) || void 0 === uE ? void 0 : uE.length)
              if (this.isEnabled)
                for (const {
                    id: UE,
                    url: DE
                  }
                  of OE.siteApps) {
                  var pE, lE;
                  DX[`__$$ph_site_app_${UE}`] = this._instance, null === (pE = DX.__PosthogExtensions__) || void 0 === pE || null === (lE = pE.loadSiteApp) || void 0 === lE || lE.call(pE, this._instance, DE, (EE => {
                    if (EE) return Jc.error(Tc + UE, EE)
                  }))
                } else Jc.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      KL = {
        tracingHeaders: class {
          constructor(EE) {
            this._instance = EE, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const EE = this._syncHostnamesForPatch();
              var mE, XE;
              EE ? (hX(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (mE = DX.__PosthogExtensions__) || void 0 === mE || null === (mE = mE.tracingHeadersPatchFns) || void 0 === mE ? void 0 : mE._patchXHR(EE, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), hX(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (XE = XE.tracingHeadersPatchFns) || void 0 === XE ? void 0 : XE._patchFetch(EE, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(EE) {
            var mE, XE, uE;
            (null === (mE = DX.__PosthogExtensions__) || void 0 === mE ? void 0 : mE.tracingHeadersPatchFns) ? EE(): null === (XE = DX.__PosthogExtensions__) || void 0 === XE || null === (uE = XE.loadExternalDependency) || void 0 === uE || uE.call(XE, this._instance, "tracing-headers", (mE => {
              if (mE) return Oc.error("failed to load script", mE);
              EE()
            }))
          }
          _getConfiguredHostnames() {
            var EE, mE;
            return null !== (EE = null !== (mE = this._instance.config.tracing_headers) && void 0 !== mE ? mE : this._instance.config.addTracingHeaders) && void 0 !== EE ? EE : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const EE = this._getConfiguredHostnames();
            return TX(EE) ? (TX(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...EE) : this._hostnamesForPatch = [...EE], EE.length > 0 ? this._hostnamesForPatch : void 0) : (TX(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = EE || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var EE, mE;
            null === (EE = this._restoreXHRPatch) || void 0 === EE || EE.call(this), null === (mE = this._restoreFetchPatch) || void 0 === mE || mE.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      gL = JO({
        surveys: class extends hc {
          constructor(EE) {
            var mE;
            super(new sc(EE), (mE = EE, {
              get projectToken() {
                return mE.config.token
              },
              kv: new ic(mE)
            })), this._instance = EE
          }
          _sendSurveysRequest(EE, mE) {
            const XE = mE.query ? hC(EE, mE.query) : EE;
            return new Promise((EE => {
              var uE;
              this._instance._send_request({
                method: mE.method,
                url: this._instance.requestRouter.endpointFor(null !== (uE = mE.target) && void 0 !== uE ? uE : "api", XE),
                data: mE.body,
                headers: mE.headers,
                timeout: mE.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: mE.transport,
                compression: mE.compression,
                timestampMode: mE.sentAt,
                callback: EE
              })
            }))
          }
        }
      }, SL),
      WL = {
        toolbar: class {
          constructor(EE) {
            this.instance = EE
          }
          _setToolbarState(EE) {
            DX.ph_toolbar_state = EE
          }
          _getToolbarState() {
            var EE;
            return null !== (EE = DX.ph_toolbar_state) && void 0 !== EE ? EE : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var uE, OE;
            if (dl(this.instance.config)) return !1;
            if (!dm || !EX) return !1;
            EE = null !== (uE = EE) && void 0 !== uE ? uE : dm.location, XE = null !== (OE = XE) && void 0 !== OE ? OE : dm.history;
            try {
              if (!mE) {
                try {
                  dm.localStorage.setItem("test", "test"), dm.localStorage.removeItem("test")
                } catch (EE) {
                  return !1
                }
                mE = null == dm ? void 0 : dm.localStorage
              }
              const uE = Rc || GD(EE.hash, "__posthog") || GD(EE.hash, "state");
              let OE;
              const pE = uE ? cO((() => JSON.parse(atob(decodeURIComponent(uE))))) || cO((() => JSON.parse(decodeURIComponent(uE)))) : null;
              return pE && "ph_authorize" === pE.action ? (OE = pE, OE.source = "url", OE && Object.keys(OE).length > 0 && (pE.desiredHash ? EE.hash = pE.desiredHash : XE ? XE.replaceState(XE.state, "", EE.pathname + EE.search) : EE.hash = "")) : (OE = JSON.parse(mE.getItem(Bc) || "{}"), OE.source = "localstorage", delete OE.userIntent), !(!OE.token || this.instance.config.token !== OE.token || (this.loadToolbar(OE), 0))
            } catch (EE) {
              return !1
            }
          }
          _callLoadToolbar(EE) {
            const mE = DX.ph_load_toolbar || DX.ph_load_editor;
            !SX(mE) && yX(mE) ? mE(EE, this.instance) : fc.warn("No toolbar load function found")
          }
          loadToolbar(EE) {
            const mE = !!(null == EX ? void 0 : EX.getElementById("__POSTHOG_TOOLBAR__"));
            if (!dm || mE) return !1;
            const XE = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              uE = JO(JO({
                token: this.instance.config.token
              }, EE), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, XE ? {
                instrument: !1
              } : {});
            if (dm.localStorage.setItem(Bc, JSON.stringify(JO(JO({}, uE), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(uE);
            else if (0 === this._getToolbarState()) {
              var OE, pE;
              this._setToolbarState(1), null === (OE = DX.__PosthogExtensions__) || void 0 === OE || null === (pE = OE.loadExternalDependency) || void 0 === pE || pE.call(OE, this.instance, "toolbar", (EE => {
                if (EE) return fc.error("[Toolbar] Failed to load", EE), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(uE)
              })), Zl(dm, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(uE)
              }))
            }
            return !0
          }
          _loadEditor(EE) {
            return this.loadToolbar(EE)
          }
          maybeLoadEditor() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(EE, mE, XE)
          }
        }
      },
      xL = JO({
        experiments: class EE {
          get _config() {
            return this._instance.config
          }
          constructor(mE) {
            var XE = this;
            this._instance = mE, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let mE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              XE.getWebExperiments((mE => {
                EE._logInfo("retrieved web experiments from the server"), XE._flagToExperiments = new Map, mE.forEach((mE => {
                  if (mE.feature_flag_key) {
                    var uE;
                    XE._flagToExperiments && (EE._logInfo("setting flag key ", mE.feature_flag_key, " to web experiment ", mE), null === (uE = XE._flagToExperiments) || void 0 === uE || uE.set(mE.feature_flag_key, mE));
                    const OE = XE._instance.getFeatureFlag(mE.feature_flag_key);
                    jX(OE) && mE.variants[OE] && XE._applyTransforms(mE.name, OE, mE.variants[OE].transforms)
                  } else if (mE.variants)
                    for (const OE in mE.variants) {
                      const uE = mE.variants[OE];
                      EE._matchesTestVariant(uE, XE._instance) && XE._applyTransforms(mE.name, OE, uE.transforms)
                    }
                }))
              }), mE)
            }, this._instance.onFeatureFlags((EE => {
              this.onFeatureFlags(EE)
            }))
          }
          initialize() {}
          onFeatureFlags(mE) {
            if (this._is_bot()) EE._logInfo(tc);
            else if (!this._config.disable_web_experiments) {
              if (SX(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              EE._logInfo("applying feature flags", mE), mE.forEach((EE => {
                var mE;
                if (this._flagToExperiments && (null === (mE = this._flagToExperiments) || void 0 === mE ? void 0 : mE.has(EE))) {
                  var XE;
                  const mE = this._instance.getFeatureFlag(EE),
                    uE = null === (XE = this._flagToExperiments) || void 0 === XE ? void 0 : XE.get(EE);
                  mE && (null == uE ? void 0 : uE.variants[mE]) && this._applyTransforms(uE.name, mE, uE.variants[mE].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const mE = EE.getWindowLocation();
            if (null == mE ? void 0 : mE.search) {
              const XE = FD(null == mE ? void 0 : mE.search, "__experiment_id"),
                uE = FD(null == mE ? void 0 : mE.search, "__experiment_variant");
              XE && uE && (EE._logInfo(`previewing web experiments ${XE} && ${uE}`), this.getWebExperiments((EE => {
                this._showPreviewWebExperiment(parseInt(XE), uE, EE)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(EE, mE, XE) {
            if (this._config.disable_web_experiments && !XE) return EE([]);
            const uE = this._instance.get_property("$web_experiments");
            if (uE && !mE) return EE(uE);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: mE => EE(200 === mE.statusCode && mE.json && mE.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(mE, XE, uE) {
            const OE = uE.filter((EE => EE.id === mE));
            OE && OE.length > 0 && (EE._logInfo(`Previewing web experiment [${OE[0].name}] with variant [${XE}]`), this._applyTransforms(OE[0].name, XE, OE[0].variants[XE].transforms))
          }
          static _matchesTestVariant(mE, XE) {
            return !SX(mE.conditions) && EE._matchUrlConditions(mE, XE) && EE._matchUTMConditions(mE)
          }
          static _matchUrlConditions(mE, XE) {
            var uE;
            if (SX(mE.conditions) || SX(null === (uE = mE.conditions) || void 0 === uE ? void 0 : uE.url)) return !0;
            const OE = EE.getWindowLocation();
            if (OE) {
              var pE, lE, UE;
              const EE = QU(XE, OE.href);
              return !(null === (pE = mE.conditions) || void 0 === pE ? void 0 : pE.url) || EL[null !== (lE = null === (UE = mE.conditions) || void 0 === UE ? void 0 : UE.urlMatchType) && void 0 !== lE ? lE : "icontains"](mE.conditions.url, EE)
            }
            return !1
          }
          static getWindowLocation() {
            return null == dm ? void 0 : dm.location
          }
          static _matchUTMConditions(EE) {
            var mE;
            if (SX(EE.conditions) || SX(null === (mE = EE.conditions) || void 0 === mE ? void 0 : mE.utm)) return !0;
            const XE = kD();
            if (XE.utm_source) {
              var uE, OE, pE, lE, UE, DE, qE, CE;
              const mE = !(null === (uE = EE.conditions) || void 0 === uE || null === (uE = uE.utm) || void 0 === uE ? void 0 : uE.utm_campaign) || (null === (OE = EE.conditions) || void 0 === OE || null === (OE = OE.utm) || void 0 === OE ? void 0 : OE.utm_campaign) == XE.utm_campaign,
                IE = !(null === (pE = EE.conditions) || void 0 === pE || null === (pE = pE.utm) || void 0 === pE ? void 0 : pE.utm_source) || (null === (lE = EE.conditions) || void 0 === lE || null === (lE = lE.utm) || void 0 === lE ? void 0 : lE.utm_source) == XE.utm_source,
                cE = !(null === (UE = EE.conditions) || void 0 === UE || null === (UE = UE.utm) || void 0 === UE ? void 0 : UE.utm_medium) || (null === (DE = EE.conditions) || void 0 === DE || null === (DE = DE.utm) || void 0 === DE ? void 0 : DE.utm_medium) == XE.utm_medium,
                LE = !(null === (qE = EE.conditions) || void 0 === qE || null === (qE = qE.utm) || void 0 === qE ? void 0 : qE.utm_term) || (null === (CE = EE.conditions) || void 0 === CE || null === (CE = CE.utm) || void 0 === CE ? void 0 : CE.utm_term) == XE.utm_term;
              return mE && cE && LE && IE
            }
            return !1
          }
          static _logInfo(EE) {
            for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
            xl.info(`[WebExperiments] ${EE}`, XE)
          }
          _applyTransforms(mE, XE, uE) {
            this._is_bot() ? EE._logInfo(tc) : "control" !== XE ? uE.forEach((uE => {
              if (uE.selector) {
                var OE;
                EE._logInfo(`applying transform of variant ${XE} for experiment ${mE} `, uE);
                const pE = null === (OE = document) || void 0 === OE ? void 0 : OE.querySelectorAll(uE.selector);
                null == pE || pE.forEach((EE => {
                  const mE = EE;
                  uE.html && (mE.innerHTML = uE.html), uE.css && mE.setAttribute("style", uE.css)
                }))
              }
            })) : EE._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return tm && this._instance ? dC(tm, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, SL),
      NL = {
        conversations: class {
          constructor(EE) {
            this._instance = EE, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(EE) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = EE.ok, !EE.ok) return;
            const mE = EE.config.conversations;
            SX(mE) || (RX(mE) ? this._isConversationsEnabled = mE : (this._isConversationsEnabled = mE.enabled, this._remoteConfig = mE), this.loadIfEnabled())
          }
          reset() {
            var EE;
            null === (EE = this._conversationsManager) || void 0 === EE || EE.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (dl(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const EE = null == DX ? void 0 : DX.__PosthogExtensions__;
            if (EE && !hX(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const mE = EE.initConversations;
                  if (mE) return this._completeInitialization(mE), void(this._isInitializing = !1);
                  const XE = EE.loadExternalDependency;
                  if (!XE) return void this._handleLoadError(Fm);
                  XE(this._instance, "conversations", (mE => {
                    mE || !EE.initConversations ? this._handleLoadError("Could not load conversations script", mE) : this._completeInitialization(EE.initConversations), this._isInitializing = !1
                  }))
                } catch (EE) {
                  this._handleLoadError("Error initializing conversations", EE), this._isInitializing = !1
                }
              } else mL.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(EE) {
            if (this._remoteConfig) try {
              this._conversationsManager = EE(this._remoteConfig, this._instance), this._loadFailed = !1, mL.info("Conversations loaded successfully")
            } catch (EE) {
              this._handleLoadError("Error completing conversations initialization", EE)
            } else mL.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(EE, mE) {
            mL.error(EE, mE), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : mL.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !QX(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : dl(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : hX(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? SX(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == DX ? void 0 : DX.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var EE, mE;
            return null !== (EE = null === (mE = this._conversationsManager) || void 0 === mE ? void 0 : mE.isVisible()) && void 0 !== EE && EE
          }
          sendMessage(EE, mE, XE) {
            var uE = this;
            return nX((function*() {
              return uE._conversationsManager ? uE._conversationsManager.sendMessage(EE, mE, XE) : (mL.warn(XL), null)
            }))()
          }
          getMessages(EE, mE) {
            var XE = this;
            return nX((function*() {
              return XE._conversationsManager ? XE._conversationsManager.getMessages(EE, mE) : (mL.warn(XL), null)
            }))()
          }
          markAsRead(EE) {
            var mE = this;
            return nX((function*() {
              return mE._conversationsManager ? mE._conversationsManager.markAsRead(EE) : (mL.warn(XL), null)
            }))()
          }
          getTickets(EE) {
            var mE = this;
            return nX((function*() {
              return mE._conversationsManager ? mE._conversationsManager.getTickets(EE) : (mL.warn(XL), null)
            }))()
          }
          requestRestoreLink(EE) {
            var mE = this;
            return nX((function*() {
              return mE._conversationsManager ? mE._conversationsManager.requestRestoreLink(EE) : (mL.warn(XL), null)
            }))()
          }
          restoreFromToken(EE) {
            var mE = this;
            return nX((function*() {
              return mE._conversationsManager ? mE._conversationsManager.restoreFromToken(EE) : (mL.warn(XL), null)
            }))()
          }
          restoreFromUrlToken() {
            var EE = this;
            return nX((function*() {
              return EE._conversationsManager ? EE._conversationsManager.restoreFromUrlToken() : (mL.warn(XL), null)
            }))()
          }
          getCurrentTicketId() {
            var EE, mE;
            return null !== (EE = null === (mE = this._conversationsManager) || void 0 === mE ? void 0 : mE.getCurrentTicketId()) && void 0 !== EE ? EE : null
          }
          getWidgetSessionId() {
            var EE, mE;
            return null !== (EE = null === (mE = this._conversationsManager) || void 0 === mE ? void 0 : mE.getWidgetSessionId()) && void 0 !== EE ? EE : null
          }
          _onIdentityChanged() {
            var EE;
            null === (EE = this._conversationsManager) || void 0 === EE || EE.setIdentity()
          }
          _onIdentityCleared() {
            var EE;
            null === (EE = this._conversationsManager) || void 0 === EE || EE.clearIdentity()
          }
        }
      },
      FL = {
        logs: class extends CL {
          constructor(EE) {
            super({
              get() {
                var mE;
                return null == EE || null === (mE = EE.config) || void 0 === mE ? void 0 : mE.logs
              },
              captureHintKey: GE,
              get remoteConfigWillArrive() {
                var mE, XE;
                return !(null === (mE = EE._shouldDisableFlags) || void 0 === mE ? void 0 : mE.call(EE)) || !!(null === (XE = DX._POSTHOG_REMOTE_CONFIG) || void 0 === XE || null === (XE = XE[EE.config.token]) || void 0 === XE ? void 0 : XE.config)
              }
            }, (() => function(EE) {
              var mE;
              const XE = {};
              if (XE.distinctId = EE.get_distinct_id(), EE.sessionManager) {
                const {
                  sessionId: mE,
                  windowId: uE,
                  sessionStartTimestamp: OE,
                  lastActivityTimestamp: pE
                } = EE.sessionManager.checkAndGetSessionAndWindowId(!0);
                XE.sessionId = mE, XE.windowId = uE, SX(OE) || (XE.sessionStartTimestamp = OE), SX(pE) || (XE.lastActivityTimestamp = pE)
              }
              if ((null == DX || null === (mE = DX.location) || void 0 === mE ? void 0 : mE.href) && (XE.currentUrl = EE.config.disable_capture_url_hashes ? IO(DX.location.href) : DX.location.href), EE.featureFlags) {
                const mE = EE.featureFlags.getFlags();
                mE && mE.length > 0 && (XE.activeFeatureFlags = mE)
              }
              return XE
            }(EE))), this._instance = EE, this.name = TI, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const EE = Nl("[logs]"),
              mE = null == DX ? void 0 : DX.__PosthogExtensions__;
            if (!mE) return void EE.error("PostHog Extensions not found.");
            const XE = mE.loadExternalDependency;
            if (XE) return EE => {
              XE(this._instance, "logs", (XE => {
                const uE = mE.logs;
                EE(XE, (null == uE ? void 0 : uE.initializeLogs) ? {
                  initialize: EE => uE.initializeLogs(EE),
                  replay(EE, mE) {
                    var XE;
                    return null === (XE = uE.replayConsoleBuffer) || void 0 === XE ? void 0 : XE.call(uE, EE, mE)
                  }
                } : void 0)
              }))
            };
            EE.error(Fm)
          }
        }
      },
      wL = {
        metrics: class {
          constructor(EE) {
            this._instance = EE, this._logger = Nl("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var EE;
            if (this._disposed) return;
            const mE = !!(null === (EE = this._instance.config.metrics) || void 0 === EE ? void 0 : EE.network);
            mE && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (EE => {
              let mE = !0;
              const XE = () => mE ? (EE => {
                  var mE;
                  const XE = null === (mE = EE.config.metrics) || void 0 === mE ? void 0 : mE.network;
                  return !0 === XE ? {} : XE || void 0
                })(EE) : void 0,
                uE = oL(EE, XE),
                OE = JL(EE, XE);
              return () => {
                mE = !1, uE(), OE()
              }
            })(this._instance) : !mE && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var EE;
            const mE = null === (EE = this._instance) || void 0 === EE || null === (EE = EE.config) || void 0 === EE ? void 0 : EE.metrics;
            var XE;
            return this._core && this._resolvedFrom === mE || (null === (XE = this._core) || void 0 === XE || XE.reset(), this._resolvedFrom = mE, this._core = new gl(this._createHost(), function(EE) {
              var mE, XE, uE, OE, pE;
              const lE = null == EE ? void 0 : EE.resourceAttributes;
              return {
                serviceName: null !== (mE = null == lE ? void 0 : lE["service.name"]) && void 0 !== mE ? mE : null == EE ? void 0 : EE.serviceName,
                serviceVersion: null !== (XE = null == lE ? void 0 : lE["service.version"]) && void 0 !== XE ? XE : null == EE ? void 0 : EE.serviceVersion,
                environment: null !== (uE = null == lE ? void 0 : lE["deployment.environment"]) && void 0 !== uE ? uE : null == EE ? void 0 : EE.environment,
                resourceAttributes: lE,
                beforeSend: null == EE ? void 0 : EE.beforeSend,
                flushIntervalMs: null !== (OE = null == EE ? void 0 : EE.flushIntervalMs) && void 0 !== OE ? OE : 1e4,
                maxSeriesPerFlush: null !== (pE = null == EE ? void 0 : EE.maxSeriesPerFlush) && void 0 !== pE ? pE : 1e3
              }
            }(mE), this._logger)), this._core
          }
          count(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              XE = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(EE, mE, XE)
          }
          gauge(EE, mE, XE) {
            this._getCore().gauge(EE, mE, XE)
          }
          histogram(EE, mE, XE) {
            this._getCore().histogram(EE, mE, XE)
          }
          flush(EE) {
            if (!this._core) return Promise.resolve();
            if (EE) {
              const mE = this._core.drainWindow();
              return mE && this._sendMetricsBatch(mE, EE), Promise.resolve()
            }
            return this._core.flush().catch((EE => this._logger.error("PostHog metrics flush failed:", EE)))
          }
          reset() {
            var EE;
            null === (EE = this._core) || void 0 === EE || EE.reset()
          }
          dispose() {
            var EE, mE;
            this._disposed = !0, null === (EE = this._stopNetworkMetrics) || void 0 === EE || EE.call(this), this._stopNetworkMetrics = void 0, null === (mE = this._core) || void 0 === mE || mE.reset()
          }
          _createHost() {
            const EE = this._instance,
              mE = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !EE.is_capturing()
              },
              _sendMetricsBatch: EE => mE._sendMetricsBatch(EE),
              getLibraryId: () => pE.LIB_NAME,
              getLibraryVersion: () => pE.LIB_VERSION
            }
          }
          _sendMetricsBatch(EE, mE) {
            return new Promise((XE => {
              let uE = !1;
              const OE = EE => {
                  uE || (uE = !0, clearTimeout(pE), XE(EE))
                },
                pE = setTimeout((() => OE({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(JO(JO({
                method: "POST",
                url: this._metricsUrl(),
                data: EE,
                compression: "best-available",
                batchKey: "metrics"
              }, mE && {
                transport: mE
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(EE) {
                  const mE = EE.statusCode;
                  if (mE >= 200 && 300 > mE) OE({
                    kind: "ok"
                  });
                  else if (413 === mE) OE({
                    kind: "too-large"
                  });
                  else if (0 !== mE && 408 !== mE && 429 !== mE && 500 > mE) OE({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${mE}`)
                  });
                  else {
                    var XE;
                    OE({
                      kind: "retry-later",
                      error: null !== (XE = EE.error) && void 0 !== XE ? XE : new Error(`metrics request failed with status ${mE}`)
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
      GL = {
        webMCP: class {
          constructor(EE) {
            this._instance = EE, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const EE = null == EX ? void 0 : EX.modelContext;
            if (!EE || !yX(EE.registerTool)) return;
            const mE = TL.get(EE);
            if (mE) return mE.instances.add(this._instance), void(this._isPatched = !0);
            const XE = {
                instances: new Set([this._instance])
              },
              uE = EE.registerTool,
              OE = this;
            uc(EE, "registerTool", (EE => {
              const mE = EE;
              return function(EE) {
                let uE = EE;
                for (var pE = arguments.length, lE = new Array(pE > 1 ? pE - 1 : 0), UE = 1; UE < pE; UE++) lE[UE - 1] = arguments[UE];
                try {
                  uE = OE._wrapTool(EE, XE)
                } catch (XE) {
                  return mE.call(this, EE, ...lE)
                }
                return mE.call(this, uE, ...lE)
              }
            })), EE.registerTool !== uE && (TL.set(EE, XE), this._isPatched = !0)
          }
          _wrapTool(EE, mE) {
            if (!EE || !yX(EE.execute)) return EE;
            const XE = EE.execute,
              uE = this,
              {
                tool: OE,
                injected: pE
              } = function(EE, mE) {
                const XE = {
                    intent: !1,
                    model: !1
                  },
                  uE = EE.inputSchema;
                if (! function(EE) {
                    return !!hX(EE) || bX(EE) && Object.keys(EE).every((EE => yL.has(EE) || EE.startsWith("x-"))) && !0 !== EE.additionalProperties && !bX(EE.additionalProperties) && (!EE.type || "object" === EE.type) && (!EE.properties || bX(EE.properties)) && (!EE.required || TX(EE.required))
                  }(uE)) return {
                  tool: jL(EE),
                  injected: XE
                };
                const OE = (null == uE ? void 0 : uE.properties) || {},
                  pE = EE => hL(OE, EE) || TX(null == uE ? void 0 : uE.required) && uE.required.includes(EE);
                if (XE.intent = mE.intent && !pE("context"), XE.model = mE.model && !pE("llm_model"), !XE.intent && !XE.model) return {
                  tool: jL(EE),
                  injected: XE
                };
                const lE = JO({}, OE),
                  UE = TX(null == uE ? void 0 : uE.required) ? [...uE.required] : [];
                return XE.intent && (lE.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, UE.includes("context") || UE.push("context")), XE.model && (lE.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, UE.includes("llm_model") || UE.push("llm_model")), {
                  tool: jL(EE, JO(JO({}, uE), {}, {
                    type: (null == uE ? void 0 : uE.type) || "object",
                    properties: lE,
                    required: UE
                  })),
                  injected: XE
                }
              }(EE, function(EE) {
                const mE = {
                  intent: !1,
                  model: !1
                };
                for (const XE of EE.instances) {
                  const EE = HL(XE.config.capture_webmcp);
                  mE.intent || (mE.intent = !0 === (null == EE ? void 0 : EE.intent)), mE.model || (mE.model = !0 === (null == EE ? void 0 : EE.model))
                }
                return mE
              }(mE));
            return Object.defineProperty(OE, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var lE = arguments.length, UE = new Array(lE), DE = 0; DE < lE; DE++) UE[DE] = arguments[DE];
                const qE = new Date,
                  CE = function(EE, mE) {
                    if (!bX(EE)) return {};
                    try {
                      const XE = mE.intent ? zL(EE.context, 2048, !0) : void 0,
                        uE = mE.model ? zL(EE.llm_model, 256) : void 0;
                      return JO(JO({}, XE && "{}" !== XE ? {
                        intent: XE
                      } : {}), uE && "unknown" !== uE.toLowerCase() ? {
                        model: uE
                      } : {})
                    } catch (EE) {
                      return {}
                    }
                  }(UE[0], pE),
                  IE = function(EE, mE) {
                    const XE = EE[0];
                    if (!bX(XE)) return EE;
                    try {
                      const uE = mE.intent && hL(XE, "context"),
                        OE = mE.model && hL(XE, "llm_model");
                      if (!uE && !OE) return EE;
                      const pE = JO({}, XE);
                      return uE && delete pE.context, OE && delete pE.llm_model, [pE, ...EE.slice(1)]
                    } catch (mE) {
                      return EE
                    }
                  }(UE, pE);
                let cE;
                try {
                  cE = XE.apply(this === OE ? EE : this, IE)
                } catch (EE) {
                  throw uE._captureToolCall(mE, OE, qE, !0, CE), EE
                }
                return (LE = cE) && "function" == typeof LE.then ? Promise.resolve(cE).then((EE => (uE._captureToolCall(mE, OE, qE, QL(EE), CE), EE)), (EE => {
                  throw uE._captureToolCall(mE, OE, qE, !0, CE), EE
                })) : (uE._captureToolCall(mE, OE, qE, QL(cE), CE), cE);
                var LE
              }
            }), OE
          }
          _captureToolCall(EE, mE, XE, uE, OE) {
            const pE = Date.now() - XE.getTime();
            for (const lE of EE.instances) {
              const UE = HL(lE.config.capture_webmcp);
              if (UE) try {
                lE.capture("$mcp_tool_call", JO(JO({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: mE.name,
                  $mcp_resource_name: mE.name,
                  $mcp_tool_description: mE.description,
                  $mcp_server_name: null == mX ? void 0 : mX.hostname,
                  $mcp_duration_ms: pE,
                  $mcp_is_error: uE
                }, UE.intent && OE.intent ? {
                  $mcp_intent: OE.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), UE.model && OE.model ? {
                  $mcp_llm_model: OE.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: XE
                })
              } catch (EE) {
                continue
              }
            }
          }
        }
      };
    VI.__defaultExtensionClasses = JO({}, JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO({}, SL), iL), sL), RL), BL), fL), gL), KL), WL), xL), NL), FL), wL), GL));
    const vL = function() {
      pE.SDK_DIST_CHANNEL = "npm";
      const EE = hI[NI] = new VI;
      return function() {
        function EE() {
          EE.done || (EE.done = !0, xC = !1, wl(hI, (function(EE) {
            EE._dom_loaded()
          })))
        }(null == EX ? void 0 : EX.addEventListener) ? "complete" === EX.readyState ? EE() : Zl(EX, "DOMContentLoaded", EE, {
          capture: !1
        }): dm && xl.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), EE
    }()
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);