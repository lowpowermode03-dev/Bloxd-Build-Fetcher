export const id = 338;
export const ids = [338];
export const modules = {
  43639: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ws,
      f: () => gS
    });
    const cD = "0.9.4",
      mD = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: cD
      };
    var kD = mD;
    const TD = "$early_access_features",
      vD = "$active_feature_flags",
      nD = "$feature_flag_details",
      sD = "$feature_flag_errors",
      ID = "$feature_flag_evaluated_at",
      uD = "$feature_flag_request_id",
      yD = "$minimal_flag_called_events",
      SD = "$enabled_feature_flags",
      CD = "$stored_group_properties",
      FD = "$stored_person_properties",
      jD = "$flag_call_reported",
      VD = "$flag_call_reported_session_id",
      eD = "$feature_flag_payloads",
      bD = "$override_feature_flags",
      WD = "$override_feature_flag_payloads",
      wD = "visibilitychange",
      MD = "$people_distinct_id",
      AD = "distinct_id",
      PD = "$device_id",
      ND = "$device_model",
      GD = "__alias",
      tD = "__cmpns",
      KD = "$fbc",
      HD = "$fbc_persistence",
      QD = "$fbp",
      rD = "$fbp_persistence",
      qD = "__timers",
      BD = "$autocapture_disabled_server_side",
      JD = "$heatmaps_enabled_server_side",
      RD = "$exception_capture_enabled_server_side",
      XD = "$error_tracking_suppression_rules",
      oD = "$error_tracking_capture_extension_exceptions",
      LD = "$web_vitals_enabled_server_side",
      xD = "$dead_clicks_enabled_server_side",
      iD = "$product_tours_enabled_server_side",
      zD = "$logs_capture_enabled_server_side",
      fD = "$web_vitals_allowed_metrics",
      lD = "$session_recording_remote_config",
      hD = "$session_recording_enabled_server_side",
      YD = "$replay_sample_rate",
      UD = "$replay_override_sampling",
      pD = "$replay_override_linked_flag",
      gD = "$replay_override_url_trigger",
      ZD = "$replay_override_event_trigger",
      OD = "$sesid",
      dD = "$session_is_sampled",
      DE = "$session_past_minimum_duration",
      EE = "$session_recording_url_trigger_activated_session",
      aE = "$session_recording_event_trigger_activated_session",
      cE = "$debug_first_full_snapshot_timestamp",
      mE = "$sess_rec_flush_size",
      kE = "$groups",
      TE = "$surveys",
      vE = "$surveys_loaded_at",
      nE = "$surveys_activated",
      sE = "$surveys_activated_session",
      IE = "$surveys_activated_timestamps",
      uE = "ph_product_tours",
      yE = "$product_tours_activated",
      SE = "$product_tours_activated_session",
      CE = "$conversations_widget_session_id",
      FE = "$conversations_ticket_id",
      jE = "$conversations_widget_state",
      VE = "$conversations_user_traits",
      eE = "$user_state",
      bE = "$client_session_props",
      WE = "$capture_rate_limit",
      wE = "$initial_campaign_params",
      ME = "$initial_referrer_info",
      AE = "$initial_person_info",
      PE = "$epp",
      NE = "$posthog_cookieless",
      GE = "$cookieless_mode",
      tE = "$sdk_debug_extensions_init_method",
      KE = "$sdk_debug_extensions_init_time_ms",
      HE = "$sdk_debug_recording_script_not_loaded",
      QE = "$sdk_debug_replay_stale_config",
      rE = "$sdk_debug_replay_event_trigger_status",
      qE = "$sdk_debug_replay_linked_flag_trigger_status",
      BE = "$sdk_debug_replay_matched_recording_trigger_groups",
      JE = "$sdk_debug_replay_pending_trigger_conditions",
      RE = "$sdk_debug_replay_remote_trigger_matching_config",
      XE = "$sdk_debug_replay_trigger_groups_count",
      oE = "$sdk_debug_replay_url_trigger_status",
      LE = "$session_recording_start_reason",
      xE = "PostHog loadExternalDependency extension not found.",
      iE = "anonymous",
      zE = "identified",
      fE = "identified_only",
      lE = "beforeunload",
      hE = "$pageview",
      YE = "$pageleave",
      UE = "$identify",
      pE = "$groupidentify",
      gE = "u" > typeof window ? window : void 0,
      ZE = "u" > typeof globalThis ? globalThis : gE,
      OE = null == ZE ? void 0 : ZE.navigator,
      dE = null == ZE ? void 0 : ZE.document,
      Da = null == ZE ? void 0 : ZE.location,
      Ea = null == ZE ? void 0 : ZE.fetch,
      aa = (null == ZE ? void 0 : ZE.XMLHttpRequest) && "withCredentials" in new ZE.XMLHttpRequest ? ZE.XMLHttpRequest : void 0,
      ca = null == ZE ? void 0 : ZE.AbortController,
      ma = null == ZE ? void 0 : ZE.CompressionStream,
      ka = null == OE ? void 0 : OE.userAgent,
      Ta = "undefined" != typeof globalThis ? globalThis : gE;
    Ta && "undefined" == typeof self && (Ta.self = Ta), Ta && "undefined" == typeof File && (Ta.File = function() {});
    const va = null != gE ? gE : {};
    var na = function(DD) {
        return DD.AnonymousId = "anonymous_id", DD.DistinctId = "distinct_id", DD.Props = "props", DD.EnablePersonProcessing = "enable_person_processing", DD.PersonMode = "person_mode", DD.FeatureFlagDetails = "feature_flag_details", DD.FeatureFlags = "feature_flags", DD.FeatureFlagPayloads = "feature_flag_payloads", DD.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", DD.BootstrapFeatureFlags = "bootstrap_feature_flags", DD.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", DD.OverrideFeatureFlags = "override_feature_flags", DD.Queue = "queue", DD.AiQueue = "ai_queue", DD.AiCaptureQueue = "ai_capture_queue", DD.LogsQueue = "logs_queue", DD.OptedOut = "opted_out", DD.SessionId = "session_id", DD.SessionStartTimestamp = "session_start_timestamp", DD.SessionLastTimestamp = "session_timestamp", DD.PersonProperties = "person_properties", DD.GroupProperties = "group_properties", DD.InstalledAppBuild = "installed_app_build", DD.InstalledAppVersion = "installed_app_version", DD.SessionReplay = "session_replay", DD.PushRegistered = "push_registered", DD.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", DD.SurveyLastSeenDate = "survey_last_seen_date", DD.SurveysInProgress = "surveys_in_progress", DD.SurveysSeen = "surveys_seen", DD.Surveys = "surveys", DD.RemoteConfig = "remote_config", DD.FlagsEndpointWasHit = "flags_endpoint_was_hit", DD.DeviceId = "device_id", DD
      }({}),
      sa = function(DD) {
        return DD.GZipJS = "gzip-js", DD.Base64 = "base64", DD
      }({});
    const Ia = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      ua = ["token"];

    function ya(DD, ED) {
      return -1 !== DD.indexOf(ED)
    }
    const Sa = function(DD) {
        return DD.trim()
      },
      Ca = function(DD) {
        return DD.replace(/^\$/, "")
      };

    function Fa(DD) {
      var ED;
      const aD = [];
      return null !== (ED = JSON.stringify(DD, (function(DD, ED) {
        if ("bigint" == typeof ED) return ED.toString();
        if ("function" != typeof ED && "symbol" != typeof ED) {
          if (ED instanceof Error) return {
            name: ED.name,
            message: ED.message,
            stack: ED.stack
          };
          if (ED && "object" == typeof ED) {
            for (; aD.length > 0 && aD[aD.length - 1] !== this;) aD.pop();
            if (aD.includes(ED)) return "[Circular]";
            aD.push(ED)
          }
          return ED
        }
      }))) && void 0 !== ED ? ED : "null"
    }
    const ja = Object.prototype,
      Va = ja.hasOwnProperty,
      ea = ja.toString,
      ba = Array.isArray || function(DD) {
        return "[object Array]" === ea.call(DD)
      },
      Wa = DD => "function" == typeof DD,
      wa = DD => DD === Object(DD) && !ba(DD),
      Ma = DD => {
        if (wa(DD)) {
          for (const ED in DD)
            if (Va.call(DD, ED)) return !1;
          return !0
        }
        return !1
      },
      Aa = DD => void 0 === DD,
      Pa = DD => "[object String]" == ea.call(DD),
      Na = DD => Pa(DD) && 0 === DD.trim().length,
      Ga = DD => null === DD,
      ta = DD => Aa(DD) || Ga(DD),
      Ka = DD => "[object Number]" == ea.call(DD) && DD == DD,
      Ha = DD => Ka(DD) && DD > 0,
      Qa = DD => "[object Boolean]" === ea.call(DD),
      ra = DD => ya(Ia, DD),
      qa = DD => ya(ua, DD);

    function Ba(DD) {
      return null === DD || "object" != typeof DD
    }

    function Ja(DD, ED) {
      return {}.toString.call(DD) === `[object ${ED}]`
    }

    function Ra(DD) {
      switch ({}.toString.call(DD)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return oa(DD, Error)
      }
    }

    function Xa(DD) {
      return "u" > typeof Event && oa(DD, Event)
    }

    function oa(DD, ED) {
      try {
        return DD instanceof ED
      } catch (DD) {
        return !1
      }
    }
    const La = [!0, "true", 1, "1", "yes"],
      xa = DD => ya(La, DD),
      ia = [!1, "false", 0, "0", "no"];

    function za(DD, ED, aD, cD, mD, kD, TD) {
      try {
        var vD = DD[kD](TD),
          nD = vD.value
      } catch (DD) {
        return void aD(DD)
      }
      vD.done ? ED(nD) : Promise.resolve(nD).then(cD, mD)
    }

    function fa(DD) {
      return function() {
        var ED = this,
          aD = arguments;
        return new Promise((function(cD, mD) {
          var kD = DD.apply(ED, aD);

          function TD(DD) {
            za(kD, cD, mD, TD, vD, "next", DD)
          }

          function vD(DD) {
            za(kD, cD, mD, TD, vD, "throw", DD)
          }
          TD(void 0)
        }))
      }
    }
    const la = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ha = new Map,
      Ya = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!DD) return !1;
        const aD = function(DD, ED) {
            let aD = "";
            for (let cD = 0; ED.length > cD; cD++) {
              const DD = ED[cD];
              aD += DD.length + ":" + DD
            }
            return DD.length + ":" + DD + "|" + ED.length + ":" + aD
          }(DD, ED),
          cD = ha.get(aD);
        if (void 0 !== cD) return cD;
        const mD = DD.toLowerCase(),
          kD = la.concat(ED).some((DD => -1 !== mD.indexOf(DD.toLowerCase())));
        return 256 > ha.size || ha.clear(), ha.set(aD, kD), kD
      };

    function Ua(DD, ED, aD, cD, mD) {
      return ED > aD && (cD.warn("min cannot be greater than max."), ED = aD), Ka(DD) ? DD > aD ? (cD.warn(" cannot be  greater than max: " + aD + ". Using max value instead."), aD) : ED > DD ? (cD.warn(" cannot be less than min: " + ED + ". Using min value instead."), ED) : DD : (cD.warn(" must be a number. using max or fallback. max: " + aD + ", fallback: " + mD), Ua(null != mD ? mD : aD, ED, aD, cD))
    }
    var pa = class {
      constructor(DD) {
        this._buckets = {}, this._onBucketRateLimited = DD._onBucketRateLimited, this._bucketSize = Ua(DD.bucketSize, 0, 100, DD._logger), this._refillRate = Ua(DD.refillRate, 0, this._bucketSize, DD._logger), this._refillInterval = Ua(DD.refillInterval, 0, 864e5, DD._logger)
      }
      _applyRefill(DD, ED) {
        const aD = Math.floor((ED - DD.lastAccess) / this._refillInterval);
        aD > 0 && (DD.tokens = Math.min(DD.tokens + aD * this._refillRate, this._bucketSize), DD.lastAccess = DD.lastAccess + aD * this._refillInterval)
      }
      consumeRateLimit(DD) {
        var ED;
        const aD = Date.now(),
          cD = String(DD);
        let mD = this._buckets[cD];
        return mD ? this._applyRefill(mD, aD) : (mD = {
          tokens: this._bucketSize,
          lastAccess: aD
        }, this._buckets[cD] = mD), 0 === mD.tokens || (mD.tokens--, 0 === mD.tokens && (null === (ED = this._onBucketRateLimited) || void 0 === ED || ED.call(this, DD)), 0 === mD.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const ga = "Mobile",
      Za = "Android",
      Oa = "Tablet",
      da = "Android Tablet",
      Dc = "iPad",
      Ec = "Apple Watch",
      ac = "Safari",
      cc = "BlackBerry",
      mc = "Samsung Internet",
      kc = "Chrome",
      Tc = "Chrome iOS",
      vc = "Internet Explorer",
      nc = "Internet Explorer Mobile",
      sc = "Opera",
      Ic = "Microsoft Edge",
      uc = "Firefox",
      yc = "Firefox iOS",
      Sc = "Nintendo",
      Cc = "PlayStation",
      Fc = "Xbox",
      jc = "Android Mobile",
      Vc = "Mobile Safari",
      ec = "Windows",
      bc = "Windows Phone",
      Wc = "Nokia",
      wc = "Ouya",
      Mc = "Generic " + ga.toLowerCase(),
      Ac = "Generic " + Oa.toLowerCase(),
      Pc = "Konqueror",
      Nc = "Oculus Browser",
      Gc = "Vivaldi",
      tc = "Yandex",
      Kc = "Whale",
      Hc = "DuckDuckGo",
      Qc = "Pale Moon",
      rc = "Waterfox",
      qc = "Brave",
      Bc = "Claude",
      Jc = "Codex",
      Rc = "ChatGPT",
      Xc = "Google Search App",
      oc = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Lc = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      xc = new RegExp(Fc, "i"),
      ic = new RegExp("PlayStation \\w+", "i"),
      zc = new RegExp("Nintendo \\w+", "i"),
      fc = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      lc = {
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
      hc = function(DD, ED, aD, cD) {
        ED = ED || "";
        const mD = function(DD) {
          return (null == DD ? void 0 : DD.brave) ? qc : null
        }(aD);
        return mD || ((null == cD ? void 0 : cD.detectGoogleSearchApp) && ya(DD, "GSA/") ? Xc : ya(DD, " OPR/") && ya(DD, "Mini") ? "Opera Mini" : ya(DD, " OPR/") ? sc : fc.test(DD) ? cc : ya(DD, "IEMobile") || ya(DD, "WPDesktop") ? nc : ya(DD, "OculusBrowser") ? Nc : ya(DD, "SamsungBrowser") ? mc : ya(DD, "Edge") || ya(DD, "Edg/") ? Ic : ya(DD, "Vivaldi/") ? Gc : ya(DD, "YaBrowser/") ? tc : ya(DD, "Whale/") ? Kc : ya(DD, "DuckDuckGo/") || ya(DD, "Ddg/") ? Hc : ya(DD, "Claude/") ? Bc : ya(DD, "Codex/") ? Jc : ya(DD, "ChatGPT/") ? Rc : ya(DD, "FBIOS") ? "Facebook Mobile" : ya(DD, "UCWEB") || ya(DD, "UCBrowser") ? "UC Browser" : ya(DD, "CriOS") ? Tc : ya(DD, "CrMo") || ya(DD, kc) ? kc : ya(DD, Za) && ya(DD, ac) ? jc : ya(DD, "FxiOS") ? yc : ya(DD.toLowerCase(), Pc.toLowerCase()) ? Pc : ya(DD, "Brave/") ? qc : ((DD, ED) => ED && ya(ED, "Apple") || function(DD) {
          return ya(DD, ac) && !ya(DD, kc) && !ya(DD, Za)
        }(DD))(DD, ED) ? ya(DD, ga) ? Vc : ac : ya(DD, "PaleMoon/") ? Qc : ya(DD, "Waterfox/") ? rc : ya(DD, uc) ? uc : ya(DD, "MSIE") || ya(DD, "Trident/") ? vc : ya(DD, "Gecko") ? uc : "")
      },
      Yc = {
        [nc]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Ic]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [kc]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Tc]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [ac]: [oc],
        [Vc]: [oc],
        [sc]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [uc]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [yc]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Pc]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [cc]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), oc],
        [jc]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [mc]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Nc]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Gc]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [tc]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Kc]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [qc]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Bc]: [Lc],
        [Jc]: [Lc],
        [Rc]: [Lc],
        [Hc]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Qc]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [rc]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Xc]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [vc]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Uc = function(DD, ED, aD, cD) {
        const mD = hc(DD, ED, aD, cD),
          kD = Yc[mD];
        if (Aa(kD)) return null;
        for (let TD = 0; kD.length > TD; TD++) {
          const ED = DD.match(kD[TD]);
          if (ED) return parseFloat(ED[ED.length - 2])
        }
        return null
      },
      pc = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), DD => [Fc, DD && DD[1] || ""]],
        [new RegExp(Sc, "i"), [Sc, ""]],
        [new RegExp(Cc, "i"), [Cc, ""]],
        [fc, [cc, ""]],
        [new RegExp(ec, "i"), (DD, ED) => {
          if (/Phone/.test(ED) || /WPDesktop/.test(ED)) return [bc, ""];
          if (new RegExp(ga).test(ED) && !/IEMobile\b/.test(ED)) return ["Windows Mobile", ""];
          const aD = /Windows NT ([0-9.]+)/i.exec(ED);
          if (aD && aD[1]) {
            let DD = lc[aD[1]] || "";
            return /arm/i.test(ED) && (DD = "RT"), [ec, DD]
          }
          return [ec, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, DD => DD && DD[3] ? ["iOS", [DD[3], DD[4], DD[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, DD => {
          let ED = "";
          return DD && DD.length >= 3 && (ED = Aa(DD[2]) ? DD[3] : DD[2]), ["watchOS", ED]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), DD => DD && DD[2] ? [Za, [DD[2], DD[3], DD[4] || "0"].join(".")] : [Za, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, DD => {
          const ED = ["Mac OS X", ""];
          return DD && DD[1] && (ED[1] = [DD[1], DD[2], DD[3] || "0"].join(".")), ED
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      gc = function(DD) {
        for (let ED = 0; pc.length > ED; ED++) {
          const [aD, cD] = pc[ED], mD = aD.exec(DD), kD = mD && (Wa(cD) ? cD(mD, DD) : cD);
          if (kD) return kD
        }
        return ["", ""]
      },
      Zc = function(DD) {
        return zc.test(DD) ? Sc : ic.test(DD) ? Cc : xc.test(DD) ? Fc : new RegExp(wc, "i").test(DD) ? wc : new RegExp("(Windows Phone|WPDesktop)", "i").test(DD) ? bc : /iPad/.test(DD) ? Dc : /iPod/.test(DD) ? "iPod Touch" : /iPhone/.test(DD) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(DD) ? Ec : fc.test(DD) ? cc : /(kobo)\s(ereader|touch)/i.test(DD) ? "Kobo" : new RegExp(Wc, "i").test(DD) ? Wc : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(DD) || /(kf[a-z]+)( bui|\)).+silk\//i.test(DD) ? "Kindle Fire" : /(Android|ZTE)/i.test(DD) ? new RegExp(ga).test(DD) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(DD) || /pixel[\daxl ]{1,6}/i.test(DD) && !/pixel c/i.test(DD) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(DD) || /lmy47v/i.test(DD) && !/QTAQZ3/i.test(DD) ? Za : da : new RegExp("(pda|Mobile)", "i").test(DD) ? Mc : new RegExp(Oa, "i").test(DD) && !new RegExp("Tablet pc", "i").test(DD) ? Ac : ""
      },
      Oc = function(DD, ED) {
        var aD;
        const cD = Zc(DD);
        return cD === Dc || cD === da || "Kobo" === cD || "Kindle Fire" === cD || cD === Ac ? Oa : cD === Sc || cD === Fc || cD === Cc || cD === wc ? "Console" : cD === Ec ? "Wearable" : cD ? ga : "Android" === (null == ED ? void 0 : ED.userAgentDataPlatform) && (null !== (aD = null == ED ? void 0 : ED.maxTouchPoints) && void 0 !== aD ? aD : 0) > 0 ? 600 > Math.min(null !== (mD = null == ED ? void 0 : ED.screenWidth) && void 0 !== mD ? mD : 0, null !== (kD = null == ED ? void 0 : ED.screenHeight) && void 0 !== kD ? kD : 0) / (null !== (TD = null == ED ? void 0 : ED.devicePixelRatio) && void 0 !== TD ? TD : 1) ? ga : Oa : "Desktop";
        var mD, kD, TD
      },
      dc = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Dm = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", dc],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", dc],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", dc],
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
      Em = "[Truncated]",
      am = "[Unserializable]";

    function cm(DD) {
      let ED = "";
      for (let aD = 0; DD.length > aD; aD++) {
        const cD = DD.charCodeAt(aD);
        if (55296 > cD || cD > 56319) ED += 56320 > cD || cD > 57343 ? DD[aD] : "\ufffd";
        else {
          const cD = DD.charCodeAt(aD + 1);
          56320 > cD || cD > 57343 ? ED += "\ufffd" : (ED += DD[aD] + DD[aD + 1], aD++)
        }
      }
      return ED
    }

    function mm(DD, ED) {
      if (!ED) return DD;
      let aD = [];
      try {
        aD = Object.keys(ED)
      } catch (DD) {
        aD = []
      }
      for (const cD of aD) {
        let aD;
        try {
          aD = ED[cD]
        } catch (DD) {
          aD = am
        }
        Object.defineProperty(DD, cD, {
          value: aD,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return DD
    }
    Date, Date;
    const km = 3e5;
    var Tm = class {
      record(DD) {
        if ("too-large" === DD.kind) return;
        if ("retry-later" !== DD.kind) return void this.reset();
        if (!DD.retryAfterMs) return;
        const ED = this.isOpen(),
          aD = Date.now(),
          cD = Math.min(DD.retryAfterMs, km);
        if (!ED) return this._installedAt = aD, void(this._until = aD + cD);
        this._until = Math.max(this._until, Math.min(aD + cD, this._installedAt + km))
      }
      remainingMs() {
        const DD = Date.now();
        if (this._installedAt - 5e3 > DD) return this.reset(), 0;
        const ED = Math.min(km, Math.max(0, this._until - DD));
        return 0 === ED && this.reset(), ED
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
    const nm = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function sm(DD, ED) {
      return "string" == typeof(aD = DD) && nm.test(aD) ? DD : ED();
      var aD
    }

    function Im(DD, ED) {
      const aD = new Error(ED);
      try {
        Object.defineProperty(aD, "name", {
          value: DD,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (DD) {}
      return aD
    }

    function um(DD) {
      return DD ? DD.split("#")[0] : DD
    }

    function ym(DD) {
      try {
        return DD()
      } catch (DD) {
        return
      }
    }

    function Sm(DD, ED) {
      const aD = setTimeout(DD, ED);
      return null != aD && aD.unref && (null == aD || aD.unref()), aD
    }

    function Cm(DD, ED, aD) {
      return Fm.apply(this, arguments)
    }

    function Fm() {
      return (Fm = fa((function*(DD, ED, aD) {
        let cD;
        try {
          return yield Promise.race([DD, new Promise(((DD, mD) => {
            cD = Sm((() => {
              try {
                null == aD || aD(), DD()
              } catch (DD) {
                mD(DD)
              }
            }), ED)
          }))])
        } finally {
          clearTimeout(cD)
        }
      }))).apply(this, arguments)
    }

    function jm(DD) {
      return jm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, jm(DD)
    }

    function Vm(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD) {
          if ("object" != jm(DD) || !DD) return DD;
          var ED = DD[Symbol.toPrimitive];
          if (void 0 !== ED) {
            var aD = ED.call(DD, "string");
            if ("object" != jm(aD)) return aD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(DD)
        }(DD);
        return "symbol" == jm(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function em(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function bm(DD) {
      for (var ED = 1; arguments.length > ED; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? em(Object(aD), !0).forEach((function(ED) {
          Vm(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : em(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }
    let Wm, wm, Mm, Am;

    function Pm(DD) {
      var ED;
      const aD = globalThis._posthogChunkIds,
        cD = globalThis._debugIds;
      if (!aD && !cD) return;
      const mD = aD ? Object.keys(aD) : [],
        kD = cD ? Object.keys(cD) : [];
      if (Am && Nm(aD, mD, wm) && Nm(cD, kD, Mm)) return Am;
      wm = aD ? bm({}, aD) : void 0, Mm = cD ? bm({}, cD) : void 0, Am = {}, null !== (ED = Wm) && void 0 !== ED || (Wm = {});
      const TD = (ED, aD) => {
        for (const mD of ED) {
          const ED = aD[mD];
          if (!ED) continue;
          const kD = null == Wm ? void 0 : Wm[mD];
          if (kD) {
            Am[kD] = ED;
            continue
          }
          const TD = DD(mD);
          for (let DD = TD.length - 1; DD >= 0; DD--) {
            var cD;
            const aD = null === (cD = TD[DD]) || void 0 === cD ? void 0 : cD.filename;
            if (aD) {
              Am[aD] = ED, Wm[mD] = aD;
              break
            }
          }
        }
      };
      return cD && TD(kD, cD), aD && TD(mD, aD), Am
    }

    function Nm(DD, ED, aD) {
      return DD && aD ? ED.length === Object.keys(aD).length && ED.every((ED => DD[ED] === aD[ED])) : DD === aD
    }
    var Gm = class {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = DD, this.stackParser = ED, this.modifiers = aD
      }
      buildFromUnknown(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = ED && ED.mechanism || {
            handled: !0,
            type: "generic"
          },
          cD = this.buildCoercingContext(aD, ED, 0).apply(DD),
          mD = this.buildParsingContext(ED),
          kD = this.parseStacktrace(cD, mD);
        return {
          $exception_list: this.convertToExceptionList(kD, aD),
          $exception_level: "error"
        }
      }
      modifyFrames(DD) {
        var ED = this;
        return fa((function*() {
          for (const aD of DD) aD.stacktrace && aD.stacktrace.frames && ba(aD.stacktrace.frames) && (aD.stacktrace.frames = yield ED.applyModifiers(aD.stacktrace.frames));
          return DD
        }))()
      }
      coerceFallback(DD) {
        var ED;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (ED = DD.syntheticException) || void 0 === ED ? void 0 : ED.stack,
          synthetic: !0
        }
      }
      parseStacktrace(DD, ED) {
        var aD;
        let cD, mD;
        if (null != DD.cause && (cD = this.parseStacktrace(DD.cause, ED)), "" != DD.stack && null != DD.stack) try {
          mD = this.applyChunkIds(this.stackParser(DD.stack, DD.synthetic ? ED.skipFirstLines : 0), ED.chunkIdMap)
        } catch (DD) {}
        return bm(bm({}, DD), {}, {
          cause: cD,
          stack: mD,
          errors: null === (aD = DD.errors) || void 0 === aD ? void 0 : aD.map((DD => this.parseStacktrace(DD, ED)))
        })
      }
      applyChunkIds(DD, ED) {
        return DD.map((DD => (DD.filename && ED && (DD.chunk_id = ED[DD.filename]), DD)))
      }
      applyCoercers(DD, ED) {
        for (const aD of this.coercers)
          if (aD.match(DD)) return aD.coerce(DD, ED);
        return this.coerceFallback(ED)
      }
      applyModifiers(DD) {
        var ED = this;
        return fa((function*() {
          let aD = DD;
          for (const DD of ED.modifiers) aD = yield DD(aD);
          return aD
        }))()
      }
      convertToExceptionList(DD, ED) {
        const aD = [],
          cD = (DD, mD, kD) => {
            var TD;
            const vD = aD.length,
              nD = void 0 === mD ? bm(bm({
                type: "string" == typeof ED.type && ED.type.length > 0 ? ED.type : "generic"
              }, "boolean" == typeof ED.handled ? {
                handled: ED.handled
              } : void 0 === ED.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof ED.synthetic ? ED.synthetic : DD.synthetic,
                exception_id: vD
              }) : {
                type: "chained",
                source: kD,
                synthetic: DD.synthetic,
                exception_id: vD,
                parent_id: mD
              },
              sD = {
                type: DD.type,
                value: DD.value,
                mechanism: nD
              };
            DD.stack && (sD.stacktrace = {
              type: "raw",
              frames: DD.stack
            }), aD.push(sD), DD.cause && cD(DD.cause, vD, "cause");
            for (const ED of null !== (TD = DD.errors) && void 0 !== TD ? TD : []) cD(ED, vD, "member")
          };
        return cD(DD), aD
      }
      buildParsingContext(DD) {
        var ED;
        return {
          chunkIdMap: Pm(this.stackParser),
          skipFirstLines: null !== (ED = DD.skipFirstLines) && void 0 !== ED ? ED : 1
        }
      }
      getAggregateErrors(DD) {
        try {
          if (Ra(DD)) {
            let aD = Object.getPrototypeOf(DD);
            for (let cD = 0; aD && 100 > cD; cD++) {
              var ED;
              const cD = null === (ED = Object.getOwnPropertyDescriptor(aD, "constructor")) || void 0 === ED ? void 0 : ED.value;
              if ("function" == typeof cD && "AggregateError" === cD.name) {
                const ED = DD.errors;
                return ba(ED) ? ED : void 0
              }
              aD = Object.getPrototypeOf(aD)
            }
          }
        } catch (DD) {}
      }
      buildCoercingContext(DD, ED) {
        var aD = this;
        let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mD = 0,
          kD = 0,
          TD = !1;
        const vD = new Set,
          nD = [],
          sD = {},
          ID = function(DD, ED) {
            let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ID = uD(ED, cD),
              yD = ID.apply;
            if (ID.apply = ED => {
                nD.push(DD);
                try {
                  return yD(ED)
                } finally {
                  nD.pop()
                }
              }, cD > 4 || cD > 0 && -1 !== nD.indexOf(DD)) return aD.coerceFallback(ID);
            const SD = "object" == typeof DD && null !== DD || "function" == typeof DD;
            if (0 === cD && mD >= 50 || SD && vD.has(DD)) return;
            SD && vD.add(DD), 0 === cD && mD++;
            const CD = aD.getAggregateErrors(DD);
            let FD, jD;
            TD || (TD = !!CD);
            try {
              if (FD = aD.applyCoercers(DD, ID), !FD) throw sD
            } catch (DD) {
              if (DD === sD) return void(0 === cD && mD--);
              if (!TD) throw DD;
              FD = aD.coerceFallback(ID)
            }
            if (!CD || mD >= 50) return FD;
            try {
              jD = CD.length
            } catch (DD) {
              return FD
            }
            if (!Number.isInteger(jD) || 0 > jD || jD > 4294967295) return FD;
            const VD = [];
            for (let TD = 0; 50 > mD && 1e3 > kD && jD > TD; TD++) {
              let cD;
              kD++;
              try {
                cD = ID.next(CD[TD])
              } catch (DD) {
                mD++, cD = aD.coerceFallback(uD(ED + 1))
              }
              cD && VD.push(cD)
            }
            return bm(bm({}, FD), {}, {
              errors: VD
            })
          },
          uD = function(aD) {
            let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return bm(bm({}, ED), {}, {
              syntheticException: 0 == aD ? ED.syntheticException : void 0,
              mechanism: 0 == aD ? DD : {},
              apply(DD) {
                const ED = ID(DD, aD, cD + 1);
                if (!ED) throw sD;
                return ED
              },
              next: DD => ID(DD, aD + 1)
            })
          },
          yD = uD(cD);
        return bm(bm({}, yD), {}, {
          apply: DD => {
            var ED;
            return null !== (ED = ID(DD, cD)) && void 0 !== ED ? ED : this.coerceFallback(yD)
          }
        })
      }
    };
    const tm = /^([a-z][a-z0-9.+-]+):/i,
      Km = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Hm(DD) {
      if (!DD || "<anonymous>" === DD) return !1;
      const ED = tm.exec(DD);
      return !ED || Km.includes(ED[1].toLowerCase())
    }

    function Qm(DD, ED, aD, cD, mD) {
      const kD = {
        platform: DD,
        filename: ED,
        function: "<anonymous>" === aD ? "?" : aD,
        in_app: Hm(ED)
      };
      return Aa(cD) || (kD.lineno = cD), Aa(mD) || (kD.colno = mD), kD
    }
    const rm = (DD, ED) => {
        const aD = -1 !== DD.indexOf("safari-extension"),
          cD = -1 !== DD.indexOf("safari-web-extension");
        return aD || cD ? [-1 !== DD.indexOf("@") ? DD.split("@")[0] : "?", aD ? `safari-extension:${ED}` : `safari-web-extension:${ED}`] : [DD, ED]
      },
      qm = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Bm = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Jm = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Rm = (DD, ED) => {
        const aD = qm.exec(DD);
        if (aD) {
          const [, DD, cD, mD] = aD;
          return Qm(ED, DD, "?", +cD, +mD)
        }
        const cD = Bm.exec(DD);
        if (cD) {
          if (cD[2] && 0 === cD[2].indexOf("eval")) {
            const DD = Jm.exec(cD[2]);
            DD && (cD[2] = DD[1], cD[3] = DD[2], cD[4] = DD[3])
          }
          const [DD, aD] = rm(cD[1] || "?", cD[2]);
          return Qm(ED, aD, DD, cD[3] ? +cD[3] : void 0, cD[4] ? +cD[4] : void 0)
        }
      },
      Xm = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      om = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Lm = (DD, ED) => {
        const aD = Xm.exec(DD);
        if (aD) {
          if (aD[3] && aD[3].indexOf(" > eval") > -1) {
            const DD = om.exec(aD[3]);
            DD && (aD[1] = aD[1] || "eval", aD[3] = DD[1], aD[4] = DD[2], aD[5] = "")
          }
          let DD = aD[3],
            cD = aD[1] || "?";
          return [cD, DD] = rm(cD, DD), Qm(ED, DD, cD, aD[4] ? +aD[4] : void 0, aD[5] ? +aD[5] : void 0)
        }
      },
      xm = /\(error: (.*)\)/;

    function im(DD, ED) {
      return DD.filename === ED.filename && DD.function === ED.function && DD.module === ED.module && DD.lineno === ED.lineno && DD.colno === ED.colno
    }

    function zm(DD) {
      for (let ED = 1; 10 >= ED; ED++) {
        const aD = DD.length - 2 * ED;
        if (0 > aD) break;
        let cD = !0;
        for (let mD = 0; ED > mD; mD++)
          if (!im(DD[aD + mD], DD[aD + ED + mD])) {
            cD = !1;
            break
          } if (cD) {
          for (let cD = 0; ED > cD; cD++) DD[aD + cD] = DD[aD + ED + cD];
          return DD.length = aD + ED, {
            start: aD,
            length: ED
          }
        }
      }
    }

    function fm(DD, ED) {
      const aD = ED.start + ED.length,
        cD = hm(DD, ED);
      cD && DD.splice(aD + cD === DD.length ? aD : ED.start, cD)
    }

    function lm(DD, ED) {
      let aD = ED.start;
      for (; aD > 0 && im(DD[aD - 1], DD[aD - 1 + ED.length]);) aD--;
      return ED.start - aD
    }

    function hm(DD, ED) {
      const aD = ED.start + ED.length;
      let cD = aD;
      for (; DD.length > cD && im(DD[cD], DD[cD - ED.length]);) cD++;
      return cD - aD
    }

    function Ym(DD, ED) {
      const aD = ED[0];
      let cD = DD.length - (aD ? lm(DD, aD) : 0);
      for (const mD of ED) cD -= hm(DD, mD);
      return cD
    }

    function Um(DD, ED, aD) {
      for (let cD = 0; DD.length > cD; cD++) {
        const mD = DD[(ED + cD) % DD.length],
          kD = DD[(aD + cD) % DD.length];
        if (mD !== kD) return kD > mD
      }
      return !1
    }
    var pm = class {
        match(DD) {
          return this.isDOMException(DD) || this.isDOMError(DD)
        }
        coerce(DD, ED) {
          const aD = Pa(DD.stack);
          return {
            type: this.getType(DD),
            value: this.getValue(DD),
            stack: aD ? DD.stack : void 0,
            cause: DD.cause ? ED.next(DD.cause) : void 0,
            synthetic: !1
          }
        }
        getType(DD) {
          return this.isDOMError(DD) ? "DOMError" : "DOMException"
        }
        getValue(DD) {
          const ED = DD.name || (this.isDOMError(DD) ? "DOMError" : "DOMException");
          return DD.message ? `${ED}: ${DD.message}` : ED
        }
        isDOMException(DD) {
          return Ja(DD, "DOMException")
        }
        isDOMError(DD) {
          return Ja(DD, "DOMError")
        }
      },
      gm = class {
        match(DD) {
          return Ra(DD)
        }
        coerce(DD, ED) {
          var aD;
          const cD = this.getStack(DD),
            mD = void 0 === cD ? null === (aD = ED.syntheticException) || void 0 === aD ? void 0 : aD.stack : void 0,
            kD = !!mD;
          return {
            type: this.getType(DD),
            value: this.getMessage(DD, ED),
            stack: null != cD ? cD : mD,
            cause: DD.cause ? ED.next(DD.cause) : void 0,
            synthetic: kD
          }
        }
        getType(DD) {
          return DD.name || DD.constructor.name
        }
        getMessage(DD, ED) {
          const aD = DD.message;
          return String(aD.error && "string" == typeof aD.error.message ? aD.error.message : aD)
        }
        getStack(DD) {
          try {
            const ED = DD.stacktrace;
            if ("string" == typeof ED && ED.length > 0) return ED;
            const aD = DD.stack;
            return "string" == typeof aD && aD.length > 0 ? aD : void 0
          } catch (DD) {
            return
          }
        }
      },
      Zm = class {
        match(DD) {
          return !!Ja(DD, "ErrorEvent") && (null != DD.error || this._hasUsableMessage(DD))
        }
        coerce(DD, ED) {
          var aD;
          if (null != DD.error) return ED.apply(DD.error);
          const cD = ED.apply(DD.message);
          return bm(bm({}, cD), {}, {
            stack: null !== (aD = this._buildLocationStack(DD)) && void 0 !== aD ? aD : cD.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(DD) {
          return Pa(DD.message) && DD.message.length > 0
        }
        _buildLocationStack(DD) {
          var ED, aD;
          const cD = DD,
            mD = null !== (ED = cD.lineno) && void 0 !== ED ? ED : 0,
            kD = null !== (aD = cD.colno) && void 0 !== aD ? aD : 0;
          if (Pa(cD.filename) && 0 !== cD.filename.length && 0 !== mD) return `Error\n    at ${cD.filename}:${mD}:${kD}`
        }
      };
    const Om = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var dm = class {
      match(DD) {
        return "string" == typeof DD
      }
      coerce(DD, ED) {
        var aD;
        const [cD, mD] = this.getInfos(DD);
        return {
          type: null != cD ? cD : "Error",
          value: null != mD ? mD : DD,
          stack: null === (aD = ED.syntheticException) || void 0 === aD ? void 0 : aD.stack,
          synthetic: !0
        }
      }
      getInfos(DD) {
        let ED = "Error",
          aD = DD;
        const cD = DD.match(Om);
        return cD && (ED = cD[1], aD = cD[2]), [ED, aD]
      }
    };
    const Dk = ["fatal", "error", "warning", "log", "info", "debug"];

    function Ek(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const aD = Object.keys(DD);
      if (aD.sort(), !aD.length) return "[object has no keys]";
      for (let cD = aD.length; cD > 0; cD--) {
        const DD = aD.slice(0, cD).join(", ");
        if (ED >= DD.length) return cD === aD.length ? DD : DD.length > ED ? `${DD.slice(0,ED)}...` : DD
      }
      return ""
    }
    var ak = class {
        match(DD) {
          return "object" == typeof DD && null !== DD
        }
        coerce(DD, ED) {
          var aD, cD;
          const mD = this.getErrorPropertyFromObject(DD);
          return mD ? ED.apply(mD) : {
            type: this.getType(DD),
            value: this.getValue(DD),
            stack: null !== (aD = this.getStack(DD)) && void 0 !== aD ? aD : null === (cD = ED.syntheticException) || void 0 === cD ? void 0 : cD.stack,
            level: this.isSeverityLevel(DD.level) ? DD.level : "error",
            synthetic: !0
          }
        }
        getType(DD) {
          if (Xa(DD)) return DD.constructor.name;
          const ED = "name" in DD ? DD.name : void 0;
          return Pa(ED) && !Na(ED) ? ED : "Error"
        }
        getValue(DD) {
          if ("name" in DD && "string" == typeof DD.name) {
            let ED = `'${DD.name}' captured as exception`;
            return "message" in DD && "string" == typeof DD.message && (ED += ` with message: '${DD.message}'`), ED
          }
          if ("message" in DD && "string" == typeof DD.message) return DD.message;
          const ED = this.getObjectClassName(DD);
          return `${ED&&"Object"!==ED?`'${ED}'`:"Object"} captured as exception with keys: ${Ek(DD)}`
        }
        isSeverityLevel(DD) {
          return Pa(DD) && !Na(DD) && Dk.indexOf(DD) >= 0
        }
        getStack(DD) {
          try {
            return Pa(DD.stacktrace) && DD.stacktrace.length > 0 ? DD.stacktrace : Pa(DD.stack) && DD.stack.length > 0 ? DD.stack : void 0
          } catch (DD) {
            return
          }
        }
        getErrorPropertyFromObject(DD) {
          for (const ED in DD)
            if ({}.hasOwnProperty.call(DD, ED)) {
              const aD = DD[ED];
              if (Ra(aD)) return aD
            }
        }
        getObjectClassName(DD) {
          try {
            const ED = Object.getPrototypeOf(DD);
            return ED ? ED.constructor.name : void 0
          } catch (DD) {
            return
          }
        }
      },
      ck = class {
        match(DD) {
          return Xa(DD)
        }
        coerce(DD, ED) {
          var aD;
          const cD = DD.constructor.name;
          return {
            type: cD,
            value: `${cD} captured as exception with keys: ${Ek(DD)}`,
            stack: null === (aD = ED.syntheticException) || void 0 === aD ? void 0 : aD.stack,
            synthetic: !0
          }
        }
      },
      mk = class {
        match(DD) {
          return Ba(DD)
        }
        coerce(DD, ED) {
          var aD;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(DD)}`,
            stack: null === (aD = ED.syntheticException) || void 0 === aD ? void 0 : aD.stack,
            synthetic: !0
          }
        }
      },
      kk = class {
        match(DD) {
          return Ja(DD, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(DD)
        }
        isCustomEventWrappingRejection(DD) {
          if (!Xa(DD)) return !1;
          try {
            const ED = DD.detail;
            return null != ED && "object" == typeof ED && "reason" in ED
          } catch (DD) {
            return !1
          }
        }
        coerce(DD, ED) {
          var aD;
          const cD = this.getUnhandledRejectionReason(DD);
          return Ba(cD) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(cD)}`,
            stack: null === (aD = ED.syntheticException) || void 0 === aD ? void 0 : aD.stack,
            synthetic: !0
          } : ED.apply(cD)
        }
        getUnhandledRejectionReason(DD) {
          try {
            if ("reason" in DD) return DD.reason;
            if ("detail" in DD && null != DD.detail && "object" == typeof DD.detail && "reason" in DD.detail) return DD.detail.reason
          } catch (DD) {}
          return DD
        }
      };
    const Tk = "$message",
      vk = "$timestamp",
      nk = new Set([Tk, vk]),
      sk = {
        enabled: !0,
        max_bytes: 32768
      };

    function Ik(DD) {
      var ED;
      return DD ? {
        enabled: null !== (ED = DD.enabled) && void 0 !== ED ? ED : sk.enabled,
        max_bytes: yk(DD.max_bytes, sk.max_bytes)
      } : bm({}, sk)
    }
    var uk = class {
      constructor(DD) {
        this._entries = [], this._totalBytes = 0, this._config = Ik(DD)
      }
      setConfig(DD) {
        this._config = Ik(DD), this._trimToMaxBytes()
      }
      add(DD) {
        const ED = function(DD) {
          let ED;
          try {
            ED = Fa(DD)
          } catch (DD) {
            return
          }
          try {
            const DD = JSON.parse(ED);
            if (!wa(DD)) return;
            const aD = DD,
              cD = aD[Tk],
              mD = aD[vk];
            if (!Pa(cD) || 0 === cD.trim().length) return;
            if (!Pa(mD) && !Ka(mD)) return;
            return {
              step: aD,
              json: ED
            }
          } catch (DD) {
            return
          }
        }(DD);
        if (!ED) return;
        const aD = function(DD) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(DD).length;
          const ED = encodeURIComponent(DD);
          let aD = 0;
          for (let cD = 0; ED.length > cD; cD++) "%" === ED[cD] ? (aD += 1, cD += 2) : aD += 1;
          return aD
        }(ED.json);
        aD > this._config.max_bytes || (this._entries.push({
          step: ED.step,
          bytes: aD
        }), this._totalBytes += aD, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((DD => DD.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const DD = this._entries.shift();
          DD && (this._totalBytes -= DD.bytes)
        }
      }
    };

    function yk(DD, ED) {
      if (!Ka(DD) || 1 / 0 === DD || -1 / 0 === DD) return ED;
      const aD = Math.floor(DD);
      return 0 > aD ? ED : aD
    }
    const Sk = DD => {
      if ("string" != typeof DD) return DD;
      try {
        return JSON.parse(DD)
      } catch (mD) {
        return DD
      }
    };

    function Ck(DD) {
      return "string" == typeof DD || DD
    }

    function Fk(DD) {
      return "string" == typeof DD ? DD : void 0
    }
    const jk = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Vk = "NativeGzipValidationError",
      ek = DD => DD.length >= 2 && 31 === DD[0] && 139 === DD[1],
      bk = (DD, ED) => DD === sa.GZipJS || ED === sa.GZipJS || "gzip" === ED,
      Wk = DD => !(!DD || "object" != typeof DD) && "NotReadableError" === ("name" in DD ? String(DD.name) : "");
    let wk;
    const Mk = DD => {
        throw Im(Vk, `Native gzip produced invalid output: ${DD}`)
      },
      Ak = (Pk = fa((function*(DD, ED) {
        18 > DD.size && Mk("too-short");
        const aD = new Uint8Array(yield DD.slice(0, 10).arrayBuffer());
        ek(aD) && 8 === aD[2] || Mk("invalid-header");
        const cD = new DataView(yield DD.slice(DD.size - 8).arrayBuffer());
        cD.getUint32(0, !0) !== (DD => {
          const ED = (() => {
            if (wk) return wk;
            wk = [];
            for (let DD = 0; 256 > DD; DD++) {
              let ED = DD;
              for (let DD = 0; 8 > DD; DD++) ED = 1 & ED ? 3988292384 ^ ED >>> 1 : ED >>> 1;
              wk[DD] = ED >>> 0
            }
            return wk
          })();
          let aD = 4294967295;
          for (let cD = 0; DD.length > cD; cD++) aD = ED[255 & (aD ^ DD[cD])] ^ aD >>> 8;
          return (4294967295 ^ aD) >>> 0
        })(ED) && Mk("invalid-crc");
        const mD = ED.length >>> 0;
        cD.getUint32(4, !0) !== mD && Mk("invalid-size")
      })), function(DD, ED) {
        return Pk.apply(this, arguments)
      });
    var Pk;

    function Nk() {
      return Nk = fa((function*(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          aD = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ED = (new TextEncoder).encode(DD),
            aD = new globalThis.CompressionStream("gzip"),
            mD = aD.writable.getWriter(),
            kD = mD.write(ED).then((() => mD.close())).catch((cD = fa((function*(DD) {
              try {
                yield mD.abort(DD)
              } catch (DD) {}
              throw DD
            })), function(DD) {
              return cD.apply(this, arguments)
            })),
            TD = new Response(aD.readable).blob(),
            [vD] = yield Promise.all([TD, kD]);
          return yield Ak(vD, ED), vD
        } catch (DD) {
          if (null == aD ? void 0 : aD.rethrow) throw DD;
          return ED && console.error("Failed to gzip compress data", DD), null
        }
        var cD
      })), Nk.apply(this, arguments)
    }

    function Gk(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if ({}.hasOwnProperty.call(DD, cD)) {
            if (ED.includes(cD)) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; kD.length > cD; cD++) ED.includes(aD = kD[cD]) || {}.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }
    const tk = "[redacted]",
      Kk = /^[A-Za-z0-9+/\n\r]+=*$/,
      Hk = /^[A-Za-z0-9_-]+={0,2}$/,
      Qk = /[-_]/,
      rk = /^data:[^,\s]*;base64,/i,
      qk = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Bk = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Jk = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Rk = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Xk = /[\s<>"]/,
      Lk = new RegExp(Rk.source, "i"),
      xk = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      ik = new RegExp(`^${xk.source}`, "i"),
      zk = new RegExp(xk.source, "gi"),
      fk = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      lk = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      hk = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Yk = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Uk = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      pk = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      gk = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Zk = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Ok = /\d+/g,
      dk = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      DT = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function ET(DD) {
      return function(DD) {
        return Jk.test(DD)
      }(DD) || fk.test(DD) || lk.test(DD)
    }

    function aT(DD) {
      return DD.split("&", 129).length > 128
    }

    function cT(DD, ED, aD) {
      return ET(DD) || ED.includes(";") && function(DD) {
        return DD.split(";").some((DD => ET(DD.split("=", 1)[0])))
      }(ED) ? tk : Lk.test(ED) ? aD ? sT(ED, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : tk : ED
    }

    function mT(DD, ED) {
      const aD = new URLSearchParams;
      let cD = !1,
        mD = !1;
      for (const [kD, TD] of new URLSearchParams(DD)) {
        const DD = IT(kD),
          vD = IT(TD);
        cD || (cD = DD !== kD || vD !== TD);
        const nD = cT(DD, vD, ED);
        cD || (cD = nD !== vD), mD = ET(DD) || nD !== vD, aD.append(DD, nD)
      }
      return {
        changed: cD,
        lastFieldSensitive: mD,
        serialized: aD.toString()
      }
    }

    function kT(DD, ED) {
      if (!DD.includes("=")) return {
        value: TT(DD, ED),
        lastFieldSensitive: !1
      };
      const aD = mT(DD, ED);
      return {
        value: aD.changed ? aD.serialized : DD,
        lastFieldSensitive: aD.lastFieldSensitive
      }
    }

    function TT(DD, ED) {
      return ED ? sT(DD, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Lk.test(DD) ? tk : DD
    }

    function vT(DD, ED, aD) {
      return "#" === DD ? !ED.fragment && (ED.fragment = !0) : "?" === DD && (ED.fragment ? "=" !== aD && !ED.fragmentQuery && (ED.fragmentQuery = !0) : !ED.query && (ED.query = !0))
    }

    function nT(DD, ED) {
      var aD;
      if (DD.length > 8192 && ik.test(DD)) return tk;
      const {
        address: cD,
        suffix: mD
      } = ED.stripPunctuation ? function(DD) {
        let ED = DD.length;
        for (; ED > 0 && ".,;:!?)]}'".includes(DD[ED - 1]);) ED--;
        return {
          address: DD.slice(0, ED),
          suffix: DD.slice(ED)
        }
      }(DD) : {
        address: DD,
        suffix: ""
      };
      let kD;
      try {
        kD = new URL(cD)
      } catch (DD) {
        return tk + mD
      }
      const TD = kD.search.slice(1),
        vD = "" !== kD.hash,
        nD = function(DD) {
          const ED = DD.slice(1),
            aD = ED.indexOf("?");
          return 0 > aD ? {
            head: ED,
            tail: null
          } : {
            head: ED.slice(0, aD),
            tail: ED.slice(aD + 1)
          }
        }(kD.hash);
      if (aT(TD) || aT(nD.head) || aT(null !== (aD = nD.tail) && void 0 !== aD ? aD : "")) return tk + mD;
      let sD = !1;
      (kD.username || kD.password) && (kD.username = tk, kD.password = "", sD = !0);
      const ID = mT(TD, ED.allowNestedUrls);
      ID.changed && (kD.search = ID.serialized, sD = !0);
      const uD = kT(nD.head, ED.allowNestedUrls),
        yD = null === nD.tail ? null : (SD = nD.tail, uD.lastFieldSensitive ? {
          value: "" === SD ? "" : tk,
          lastFieldSensitive: !0
        } : kT(SD, ED.allowNestedUrls));
      var SD;
      const CD = null === yD ? uD.value : `${uD.value}?${yD.value}`;
      CD !== kD.hash.slice(1) && (kD.hash = CD, sD = !0);
      const FD = vD ? null != yD ? yD : uD : ID;
      return (sD ? IT(kD.toString()) : cD) + (FD.lastFieldSensitive ? "" : mD)
    }

    function sT(DD, ED) {
      return DD.replace(Rk, (aD => function(DD, ED) {
        const aD = function(DD) {
          if (!DD.includes("://")) return [];
          const ED = [...DD.matchAll(zk)].map((DD => DD.index)),
            aD = [],
            cD = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let mD = 0,
            kD = !1,
            TD = "";
          for (let vD = 0; DD.length > vD && ED.length > mD; vD++) {
            ED[mD] === vD && (vD > 0 && "=" !== TD && aD.push(vD), mD++);
            const nD = DD[vD];
            vT(nD, cD, TD) ? (TD = nD, kD = !0) : kD && "=&".includes(nD) && (TD = nD)
          }
          return aD
        }(DD);
        if (0 === aD.length) return nT(DD, ED);
        let cD = "",
          mD = 0;
        for (const kD of aD) cD += nT(DD.slice(mD, kD), bm(bm({}, ED), {}, {
          stripPunctuation: !1
        })), mD = kD;
        return cD + nT(DD.slice(mD), ED)
      }(aD, bm(bm({}, ED), {}, {
        stripPunctuation: ED.stripPunctuation && aD.length !== DD.length
      }))))
    }

    function IT(DD) {
      return DD.replace(Bk, tk)
    }

    function uT(DD) {
      let ED = 0,
        aD = !1;
      for (let cD = DD.length - 1; cD >= 0; cD--) {
        let mD = DD.charCodeAt(cD) - 48;
        if (0 > mD || mD > 9) return !1;
        aD && (mD *= 2, mD > 9 && (mD -= 9)), ED += mD, aD = !aD
      }
      return ED % 10 == 0
    }

    function yT(DD) {
      const ED = [];
      for (let kD = Ok.exec(DD); null !== kD; kD = Ok.exec(DD)) ED.push({
        digits: kD[0],
        start: kD.index,
        end: kD.index + kD[0].length
      });
      let aD = "",
        cD = 0,
        mD = 0;
      for (; ED.length > mD;) {
        let kD = "",
          TD = -1;
        for (let DD = mD; ED.length > DD && (kD += ED[DD].digits, 19 >= kD.length); DD++) kD.length >= 13 && uT(kD) && (TD = DD);
        0 > TD ? mD++ : (aD += DD.slice(cD, ED[mD].start) + tk, cD = ED[TD].end, mD = TD + 1)
      }
      return aD + DD.slice(cD)
    }
    const ST = {}.propertyIsEnumerable;

    function CT(DD, ED) {
      try {
        return VT(DD, ED, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (DD) {
        return []
      }
    }

    function FT(DD, ED, aD, cD) {
      if (0 >= aD.remainingNodes) return {
        stringValue: Em
      };
      if (aD.remainingNodes--, Qa(DD)) return {
        boolValue: DD
      };
      if ("bigint" == typeof DD) return function(DD, ED) {
        const aD = DD.toString(),
          cD = BigInt("9223372036854775808");
        return DD >= cD || -cD > DD ? (null == ED || ED.debug(`Attribute ${aD} is outside the int64 range; encoding it as a string`), {
          stringValue: aD
        }) : {
          intValue: aD
        }
      }(DD, ED);
      if ("number" == typeof DD) {
        if (!Number.isFinite(DD)) return {
          stringValue: String(DD)
        };
        if (Number.isInteger(DD)) {
          if (Number.isSafeInteger(DD)) return {
            intValue: String(DD)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(DD)
          };
          const aD = BigInt(DD).toString();
          return DD >= 0x8000000000000000 || -0x8000000000000000 > DD ? (null == ED || ED.debug(`Attribute ${aD} is outside the int64 range; encoding it as a string`), {
            stringValue: aD
          }) : {
            intValue: aD
          }
        }
        return {
          doubleValue: DD
        }
      }
      if ("string" == typeof DD) return {
        stringValue: cm(DD)
      };
      if ("function" == typeof DD) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof DD) return {
        stringValue: String(DD)
      };
      if ("object" == typeof DD && null !== DD) {
        if (aD.ancestors.has(DD)) return {
          stringValue: "[Circular]"
        };
        if (cD >= 20) return {
          stringValue: Em
        };
        if (DD instanceof Date) {
          const ED = DD.getTime(),
            aD = Number.isFinite(ED) ? DD.toISOString() : String(DD);
          return {
            stringValue: "string" == typeof aD ? cm(aD) : String(aD)
          }
        }
        aD.ancestors.add(DD);
        try {
          try {
            const mD = DD.toJSON;
            if ("function" == typeof mD) return FT(mD.call(DD), ED, aD, cD + 1)
          } catch (DD) {}
          return ba(DD) ? {
            arrayValue: {
              values: jT(DD, ED, aD, cD + 1)
            }
          } : {
            kvlistValue: {
              values: VT(DD, ED, aD, cD + 1)
            }
          }
        } finally {
          aD.ancestors.delete(DD)
        }
      }
      return {
        stringValue: cm(String(DD))
      }
    }

    function jT(DD, ED, aD, cD) {
      const mD = [],
        kD = Math.min(DD.length, 1e3);
      let TD = 0;
      for (; kD > TD && aD.remainingNodes > 0; TD++) try {
        const kD = TD in DD ? DD[TD] : void 0;
        if (ta(kD)) continue;
        mD.push(FT(kD, ED, aD, cD))
      } catch (DD) {
        mD.push({
          stringValue: am
        })
      }
      return DD.length > TD && mD.push({
        stringValue: Em
      }), mD
    }

    function VT(DD, ED, aD, cD) {
      const mD = [];
      for (const kD in DD)
        if (ST.call(DD, kD)) {
          if (!kD) {
            null == ED || ED.debug("Dropping an attribute with an empty key");
            continue
          }
          if (mD.length >= 1e3 || 0 >= aD.remainingNodes) {
            null == ED || ED.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const TD = DD[kD];
            if (Ga(TD) || Aa(TD)) continue;
            mD.push({
              key: cm(kD),
              value: FT(TD, ED, aD, cD)
            })
          } catch (DD) {
            mD.push({
              key: cm(kD),
              value: {
                stringValue: am
              }
            })
          }
        } return mD
    }

    function eT(DD, ED, aD) {
      return bm(bm(bm(bm({}, mm({}, DD.resourceAttributes)), {}, {
        "service.name": DD.serviceName || "unknown_service"
      }, DD.environment && {
        "deployment.environment": DD.environment
      }), DD.serviceVersion && {
        "service.version": DD.serviceVersion
      }), {}, {
        "telemetry.sdk.name": ED,
        "telemetry.sdk.version": aD
      })
    }
    const bT = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function WT(DD, ED) {
      const aD = mm({}, DD),
        cD = {};
      for (const mD of bT)({}).hasOwnProperty.call(aD, mD) && (cD[mD] = aD[mD], delete aD[mD]);
      return [...CT(aD, ED), ...CT(cD, ED)]
    }
    const wT = {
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
      MT = {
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
      AT = MT.info;

    function PT(DD) {
      try {
        return cm(String(DD))
      } catch (DD) {
        return am
      }
    }

    function NT(DD, ED, aD, cD) {
      const mD = DD.level || "info",
        {
          text: kD,
          number: TD
        } = MT[mD] || AT,
        vD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(DD) + "000000"
        }(Ka(cD) ? cD : void 0),
        nD = {};
      ED.distinctId && (nD.posthogDistinctId = ED.distinctId), ED.sessionId && (nD.sessionId = ED.sessionId), ED.windowId && (nD["window.id"] = ED.windowId), ta(ED.sessionStartTimestamp) || (nD.sessionStartTimestamp = String(ED.sessionStartTimestamp)), ta(ED.lastActivityTimestamp) || (nD.lastActivityTimestamp = String(ED.lastActivityTimestamp)), ED.currentUrl && (nD["url.full"] = ED.currentUrl), ED.screenName && (nD["screen.name"] = ED.screenName), ED.appState && (nD["app.state"] = ED.appState), ED.activeFeatureFlags && ED.activeFeatureFlags.length > 0 && (nD.feature_flags = ED.activeFeatureFlags);
      const sD = bm({}, nD),
        ID = DD.attributes;
      if (ID) {
        let DD = [];
        try {
          DD = Object.keys(ID)
        } catch (ED) {
          DD = []
        }
        for (const aD of DD) {
          let DD;
          try {
            DD = ID[aD]
          } catch (ED) {
            DD = am
          }
          Object.defineProperty(sD, aD, {
            value: DD,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const uD = {
        timeUnixNano: vD,
        observedTimeUnixNano: vD,
        severityNumber: TD,
        severityText: kD,
        body: {
          stringValue: PT(DD.body)
        },
        attributes: CT(sD, aD)
      };
      return DD.trace_id && (uD.traceId = DD.trace_id), DD.span_id && (uD.spanId = DD.span_id), Aa(DD.trace_flags) || (uD.flags = DD.trace_flags), uD
    }

    function GT(DD, ED, aD) {
      return eT(DD, ED, aD)
    }

    function tT(DD, ED, aD, cD) {
      return {
        resourceLogs: [{
          resource: {
            attributes: WT(ED)
          },
          scopeLogs: [{
            scope: {
              name: aD,
              version: cD
            },
            logRecords: DD
          }]
        }]
      }
    }
    var KT = class {
      constructor(DD) {
        this._onFire = DD, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(DD) {
        this.clear(), this._firesAt = Date.now() + DD, this._timer = Sm((() => {
          this._timer = void 0, this._onFire()
        }), DD)
      }
      armNoEarlierThan(DD) {
        this._timer && Date.now() + DD <= this._firesAt || this.arm(DD)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function HT() {
      return .75 + .5 * Math.random()
    }

    function QT(DD, ED, aD, cD) {
      const mD = Math.min(Math.max(0, ED - 1), 6),
        kD = DD * Math.pow(2, mD);
      return Math.round((void 0 === cD ? kD : Math.min(kD, Math.max(cD, DD))) * aD)
    }
    var rT = class {
      constructor(DD, ED, aD, cD, mD) {
        let kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          TD = arguments.length > 6 ? arguments[6] : void 0;
        var vD;
        this._instance = DD, this._config = ED, this._logger = aD, this._getContext = cD, this._onReady = mD, this._waitForStoragePersist = kD, this._scopeName = TD, this._flushTimer = new KT((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Tm, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = ED.maxBufferSize, this._maxQueueSize = Math.max(null !== (vD = ED.maxQueueSize) && void 0 !== vD ? vD : ED.maxBufferSize, ED.maxBufferSize), this._flushIntervalMs = ED.flushIntervalMs, this._maxBatchRecordsPerPost = ED.maxBatchRecordsPerPost, this._rateCapWindowMs = ED.rateCapWindowMs, this._maxLogsPerInterval = ED.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(na.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(DD, ED) {
        var aD;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == DD ? void 0 : DD.body)) return;
        const cD = this._runBeforeSend(DD);
        if (null === cD) return;
        if (!cD.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const mD = {
          record: NT(cD, null !== (aD = null == ED ? void 0 : ED.context) && void 0 !== aD ? aD : this._getContext(), this._logger, null == ED ? void 0 : ED.occurredAtMs)
        };
        this._onReady((() => this._enqueue(mD)))
      }
      _runBeforeSend(DD) {
        const ED = this._config.beforeSend;
        if (!ED) return DD;
        const aD = ba(ED) ? ED : [ED];
        let cD = DD;
        for (const mD of aD) try {
          const DD = mD(cD);
          if (!DD) return this._logger.info("Log was rejected in beforeSend function"), null;
          cD = DD
        } catch (DD) {
          return this._logger.error("Error in beforeSend function for log:", DD), null
        }
        return cD
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const DD = Date.now(),
          ED = DD - this._intervalWindowStart;
        return this._rateCapWindowMs > ED && ED >= 0 || (this._intervalWindowStart = DD, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var DD = this;
        return fa((function*() {
          if (!DD._instance.isDisabled) return DD._flushPromise || (DD._flushPromise = DD._flushInner().finally((() => {
            DD._flushPromise = null
          }))), DD._flushPromise
        }))()
      }
      _flushInner() {
        var DD = this;
        return fa((function*() {
          var ED;
          DD._flushTimer.clear();
          let aD = null !== (ED = DD._instance.getPersistedProperty(na.LogsQueue)) && void 0 !== ED ? ED : [];
          if (0 === aD.length) return;
          const cD = aD.length;
          let mD = 0;
          for (; aD.length > 0 && cD > mD;) {
            var kD, TD;
            const ED = DD._queueGeneration;
            DD._evictedSinceAdvance = 0;
            const cD = Math.min(aD.length, DD._maxBatchRecordsPerPost),
              vD = aD.slice(0, cD),
              nD = tT(vD.map((DD => DD.record)), DD._buildResourceAttributes(), null !== (kD = DD._scopeName) && void 0 !== kD ? kD : DD._instance.getLibraryId(), DD._instance.getLibraryVersion()),
              sD = yield DD._instance._sendLogsBatch(nD);
            if (DD._queueGeneration !== ED) return;
            if ("too-large" === sD.kind && vD.length > 1) DD._maxBatchRecordsPerPost = Math.max(1, Math.floor(vD.length / 2)), DD._logger.warn(`Logs batch of size ${vD.length} was too large for the ingestion endpoint, reducing batch size to ${DD._maxBatchRecordsPerPost}`);
            else {
              if (DD._retryAfter.record(sD), DD._flushTimer.pending && DD._flushTimer.arm(Math.max(DD._flushIntervalMs, DD._retryAfter.remainingMs())), "retry-later" === sD.kind) throw sD.error;
              if ("too-large" === sD.kind ? DD._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === sD.kind && DD._config.maxBatchRecordsPerPost > DD._maxBatchRecordsPerPost && (DD._maxBatchRecordsPerPost = Math.min(DD._config.maxBatchRecordsPerPost, DD._maxBatchRecordsPerPost + 1)), yield DD._persistQueueAdvance(vD.length), aD = null !== (TD = DD._instance.getPersistedProperty(na.LogsQueue)) && void 0 !== TD ? TD : [], mD += vD.length, "fatal" === sD.kind) throw sD.error
            }
          }
        }))()
      }
      _persistQueueAdvance(DD) {
        var ED = this;
        return fa((function*() {
          var aD;
          const cD = Math.max(0, DD - ED._evictedSinceAdvance),
            mD = null !== (aD = ED._instance.getPersistedProperty(na.LogsQueue)) && void 0 !== aD ? aD : [];
          ED._instance.setPersistedProperty(na.LogsQueue, mD.slice(cD)), yield ED._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return GT(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(DD) {
        var ED;
        if (this._instance.optedOut) return;
        const aD = null !== (ED = this._instance.getPersistedProperty(na.LogsQueue)) && void 0 !== ED ? ED : [];
        this._maxQueueSize > aD.length || (aD.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), aD.push(DD), this._instance.setPersistedProperty(na.LogsQueue, aD), this._maxBufferSize > aD.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(QT(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const DD = this._instance.getPersistedProperty(na.LogsQueue);
        return !!DD && DD.length > 0
      }
      shutdown(DD) {
        var ED = this;
        return fa((function*() {
          ED._flushTimer.clear();
          const aD = ED.flush().catch((() => {}));
          void 0 !== DD ? yield Cm(aD, DD): yield aD
        }))()
      }
      flushWithTimeout(DD) {
        var ED = this;
        return fa((function*() {
          const aD = ED.flush();
          yield Cm(aD, DD, (() => {
            aD.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (DD => {
          this._consecutiveFlushFailures++, this._flushJitter = HT(), this._logger.error("PostHog logs flush failed:", DD)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const qT = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function BT(DD) {
      return String(DD) + "000000"
    }

    function JT(DD, ED, aD, cD) {
      let mD = "";
      return cD && (mD = Object.keys(cD).sort().map((DD => `${JSON.stringify(DD)}:${JSON.stringify(cD[DD])}`)).join(",")), `${DD}\0${ED}\0${null!=aD?aD:""}\0${mD}`
    }
    var RT = class {
      constructor(DD, ED, aD) {
        this._instance = DD, this._config = ED, this._logger = aD, this._series = new Map, this._flushTimer = new KT((() => this.flush().catch((DD => {
          this._logger.error("Metrics flush failed:", DD)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Tm, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          aD = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: DD,
          type: "count",
          value: ED,
          unit: null == aD ? void 0 : aD.unit,
          attributes: null == aD ? void 0 : aD.attributes
        })
      }
      gauge(DD, ED, aD) {
        this._capture({
          name: DD,
          type: "gauge",
          value: ED,
          unit: null == aD ? void 0 : aD.unit,
          attributes: null == aD ? void 0 : aD.attributes
        })
      }
      histogram(DD, ED, aD) {
        this._capture({
          name: DD,
          type: "histogram",
          value: ED,
          unit: null == aD ? void 0 : aD.unit,
          attributes: null == aD ? void 0 : aD.attributes
        })
      }
      flush() {
        var DD = this;
        const ED = this._flushPromise,
          aD = function() {
            var aD = fa((function*() {
              ED && (yield ED.catch((() => {}))), yield DD._doFlush()
            }));
            return function() {
              return aD.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === aD && (this._flushPromise = null)
          }));
        return this._flushPromise = aD, aD
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const DD = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(DD)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(DD) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const ED = this._runBeforeSend(DD);
        if (null === ED) return;
        if (!ED.name || "string" != typeof ED.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof ED.value || !Number.isFinite(ED.value)) return void this._logger.warn(`Dropping metric '${ED.name}': value must be a finite number`);
        if ("count" === ED.type && 0 > ED.value) return void this._logger.warn(`Dropping count '${ED.name}': counters are monotonic, value must be >= 0`);
        let aD, cD;
        try {
          aD = ED.attributes ? bm({}, ED.attributes) : void 0, cD = JT(ED.type, ED.name, ED.unit, aD)
        } catch (DD) {
          return void this._logger.warn(`Dropping metric '${ED.name}': attributes could not be serialized`, DD)
        }
        let mD = this._series.get(cD);
        if (!mD) {
          if (!this._admitNewSeries()) return;
          mD = {
            name: ED.name,
            type: ED.type,
            unit: ED.unit,
            attributes: aD,
            windowStartMs: Date.now()
          }, this._series.set(cD, mD)
        }
        const kD = this._typeByName.get(ED.name);
        void 0 === kD ? this._typeByName.set(ED.name, ED.type) : kD === ED.type || this._typeCollisionWarned.has(ED.name) || (this._typeCollisionWarned.add(ED.name), this._logger.warn(`Metric name '${ED.name}' is already used as a ${kD}; recording it as a ${ED.type} too will blend both series in charts. Use a distinct name.`)), this._fold(mD, ED.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(DD, ED) {
        switch (DD.type) {
          case "count":
            var aD;
            DD.total = (null !== (aD = DD.total) && void 0 !== aD ? aD : 0) + ED;
            break;
          case "gauge":
            DD.last = ED;
            break;
          case "histogram": {
            DD.hist || (DD.hist = {
              count: 0,
              sum: 0,
              min: ED,
              max: ED,
              bucketCounts: new Array(qT.length + 1).fill(0)
            });
            const aD = DD.hist;
            aD.count += 1, aD.sum += ED, aD.min = Math.min(aD.min, ED), aD.max = Math.max(aD.max, ED), aD.bucketCounts[function(DD, ED) {
              for (let aD = 0; ED.length > aD; aD++)
                if (ED[aD] >= DD) return aD;
              return ED.length
            }(ED, qT)] += 1;
            break
          }
        }
      }
      _runBeforeSend(DD) {
        const ED = this._config.beforeSend;
        if (!ED) return DD;
        const aD = ba(ED) ? ED : [ED];
        let cD = DD;
        for (const mD of aD) try {
          const DD = mD(cD);
          if (!DD) return this._logger.info("Metric was rejected in beforeSend function"), null;
          cD = DD
        } catch (DD) {
          return this._logger.error("Error in beforeSend function for metric:", DD), null
        }
        return cD
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(QT(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var DD = this;
        return fa((function*() {
          if (DD._flushTimer.clear(), 0 === DD._series.size) return;
          const ED = DD._series;
          DD._series = new Map, DD._seriesCapWarned = !1, DD._typeByName = new Map, DD._typeCollisionWarned = new Set;
          const aD = DD._generation,
            cD = yield DD._instance._sendMetricsBatch(DD._buildPayload(ED));
          if (aD === DD._generation) switch (DD._retryAfter.record(cD), "retry-later" === cD.kind ? (DD._consecutiveFlushFailures++, DD._flushJitter = HT()) : (DD._consecutiveFlushFailures = 0, DD._flushJitter = 1), DD._flushTimer.pending && DD._flushTimer.arm(DD._nextFlushDelay()), cD.kind) {
            case "ok":
              return;
            case "retry-later":
              return DD._mergeWindowBack(ED), void DD._flushTimer.armNoEarlierThan(DD._nextFlushDelay());
            case "too-large":
              return void DD._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void DD._logger.error("Failed to send metrics batch:", cD.error)
          }
        }))()
      }
      _buildPayload(DD) {
        return ED = this._buildMetrics(DD), aD = function(DD, ED, aD) {
          return eT(DD, ED, aD)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), cD = this._instance.getLibraryId(), mD = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: WT(aD)
            },
            scopeMetrics: [{
              scope: {
                name: cD,
                version: mD
              },
              metrics: ED
            }]
          }]
        };
        var ED, aD, cD, mD
      }
      _buildMetrics(DD) {
        const ED = BT(Date.now()),
          aD = new Map;
        for (const TD of DD.values()) {
          var cD;
          const DD = JT(TD.type, TD.name, TD.unit, void 0);
          let vD = aD.get(DD);
          vD || (vD = bm({
            name: TD.name
          }, TD.unit && {
            unit: TD.unit
          }), "count" === TD.type ? vD.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === TD.type ? vD.gauge = {
            dataPoints: []
          } : vD.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, aD.set(DD, vD));
          const nD = CT(null !== (cD = TD.attributes) && void 0 !== cD ? cD : {}, this._logger),
            sD = BT(TD.windowStartMs);
          if ("count" === TD.type) {
            var mD;
            const DD = {
              attributes: nD,
              startTimeUnixNano: sD,
              timeUnixNano: ED,
              asDouble: null !== (mD = TD.total) && void 0 !== mD ? mD : 0
            };
            vD.sum.dataPoints.push(DD)
          } else if ("gauge" === TD.type) {
            var kD;
            const DD = {
              attributes: nD,
              timeUnixNano: ED,
              asDouble: null !== (kD = TD.last) && void 0 !== kD ? kD : 0
            };
            vD.gauge.dataPoints.push(DD)
          } else TD.hist && vD.histogram.dataPoints.push({
            attributes: nD,
            startTimeUnixNano: sD,
            timeUnixNano: ED,
            count: TD.hist.count,
            sum: TD.hist.sum,
            min: TD.hist.min,
            max: TD.hist.max,
            bucketCounts: TD.hist.bucketCounts,
            explicitBounds: qT
          })
        }
        return Array.from(aD.values())
      }
      _mergeWindowBack(DD) {
        for (const [cD, mD] of DD) {
          const DD = this._series.get(cD);
          if (DD) switch (DD.windowStartMs = Math.min(DD.windowStartMs, mD.windowStartMs), DD.type) {
            case "count":
              var ED, aD;
              DD.total = (null !== (ED = DD.total) && void 0 !== ED ? ED : 0) + (null !== (aD = mD.total) && void 0 !== aD ? aD : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (mD.hist)
                if (DD.hist) {
                  DD.hist.count += mD.hist.count, DD.hist.sum += mD.hist.sum, DD.hist.min = Math.min(DD.hist.min, mD.hist.min), DD.hist.max = Math.max(DD.hist.max, mD.hist.max);
                  for (let ED = 0; DD.hist.bucketCounts.length > ED; ED++) DD.hist.bucketCounts[ED] += mD.hist.bucketCounts[ED]
                } else DD.hist = mD.hist
          } else this._admitNewSeries() && this._series.set(cD, mD)
        }
      }
    };
    const XT = function(DD) {
        let {
          debugEnabled: ED
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = {
          _log(aD) {
            let cD;
            try {
              cD = typeof window > "u" ? void 0 : window
            } catch (DD) {
              return
            }
            for (var kD = arguments.length, TD = new Array(kD > 1 ? kD - 1 : 0), vD = 1; vD < kD; vD++) TD[vD - 1] = arguments[vD];
            cD && (mD.DEBUG || cD.POSTHOG_DEBUG || ED) && !Aa(cD.console) && cD.console && ("__rrweb_original__" in cD.console[aD] ? cD.console[aD].__rrweb_original__ : cD.console[aD])(DD, ...TD)
          },
          debug() {
            for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
            aD._log("debug", ...ED)
          },
          info() {
            for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
            aD._log("log", ...ED)
          },
          warn() {
            for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
            aD._log("warn", ...ED)
          },
          error() {
            for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
            aD._log("error", ...ED)
          },
          critical() {
            for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
            console.error(DD, ...aD)
          },
          uninitializedWarning(DD) {
            aD.error(`You must initialize PostHog before calling ${DD}`)
          },
          createLogger: (ED, aD) => XT(`${DD} ${ED}`, aD)
        };
        return aD
      },
      oT = XT("[PostHog.js]"),
      LT = oT.createLogger;

    function xT(DD, ED) {
      ba(DD) && DD.forEach(ED)
    }

    function iT(DD, ED) {
      if (!ta(DD))
        if (ba(DD)) DD.forEach(ED);
        else if ((DD => DD instanceof FormData)(DD)) DD.forEach(((DD, aD) => ED(DD, aD)));
      else
        for (const aD in DD) Va.call(DD, aD) && ED(DD[aD], aD)
    }
    const zT = function(DD) {
      for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
      for (const mD of aD)
        for (const ED in mD) void 0 !== mD[ED] && (DD[ED] = mD[ED]);
      return DD
    };

    function fT(DD) {
      const ED = Object.keys(DD);
      let aD = ED.length;
      const cD = new Array(aD);
      for (; aD--;) cD[aD] = [ED[aD], DD[ED[aD]]];
      return cD
    }
    const lT = function(DD) {
        return function() {
          try {
            for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
            return DD.apply(this, aD)
          } catch (DD) {
            oT.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), oT.critical(DD)
          }
        }
      },
      hT = function(DD) {
        const ED = {};
        return iT(DD, (function(DD, aD) {
          (Pa(DD) && DD.length > 0 || Ka(DD)) && (ED[aD] = DD)
        })), ED
      };

    function YT(DD) {
      const ED = bm({}, DD);
      for (const aD of ["name", "message", "stack", "cause", "errors"]) try {
        aD in DD && (ED[aD] = DD[aD])
      } catch (DD) {}
      return ED
    }
    const UT = ["herokuapp.com", "vercel.app", "netlify.app"];

    function pT(DD) {
      const ED = null == DD ? void 0 : DD.hostname;
      if (!Pa(ED)) return !1;
      const aD = ED.split(".").slice(-2).join(".");
      for (const cD of UT)
        if (aD === cD) return !1;
      return !0
    }

    function gT(DD, ED, aD, cD) {
      const {
        capture: mD = !1,
        passive: kD = !0
      } = null != cD ? cD : {};
      null == DD || DD.addEventListener(ED, aD, {
        capture: mD,
        passive: kD
      })
    }

    function ZT(DD) {
      return "ph_toolbar_internal" === DD.name
    }
    const OT = DD => {
      if (dE) {
        try {
          const ED = DD + "=",
            aD = dE.cookie.split(";").filter((DD => DD.length));
          for (let DD = 0; aD.length > DD; DD++) {
            let cD = aD[DD];
            for (;
              " " == cD.charAt(0);) cD = cD.substring(1, cD.length);
            if (0 === cD.indexOf(ED)) return decodeURIComponent(cD.substring(ED.length, cD.length))
          }
        } catch (DD) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(DD) {
      return 0 > DD ? Math.ceil(DD) : Math.floor(DD)
    }), Number.isInteger || (Number.isInteger = function(DD) {
      return Ka(DD) && isFinite(DD) && Math.floor(DD) === DD
    });
    var dT = class DD {
        constructor(DD) {
          if (this.bytes = DD, 16 !== DD.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(ED, aD, cD, mD) {
          if (!Number.isInteger(ED) || !Number.isInteger(aD) || !Number.isInteger(cD) || !Number.isInteger(mD) || 0 > ED || 0 > aD || 0 > cD || 0 > mD || ED > 0xffffffffffff || aD > 4095 || cD > 1073741823 || mD > 4294967295) throw new RangeError("invalid field value");
          const kD = new Uint8Array(16);
          return kD[0] = ED / Math.pow(2, 40), kD[1] = ED / Math.pow(2, 32), kD[2] = ED / Math.pow(2, 24), kD[3] = ED / Math.pow(2, 16), kD[4] = ED / 256, kD[5] = ED, kD[6] = 112 | aD >>> 8, kD[7] = aD, kD[8] = 128 | cD >>> 24, kD[9] = cD >>> 16, kD[10] = cD >>> 8, kD[11] = cD, kD[12] = mD >>> 24, kD[13] = mD >>> 16, kD[14] = mD >>> 8, kD[15] = mD, new DD(kD)
        }
        toString() {
          let DD = "";
          for (let ED = 0; this.bytes.length > ED; ED++) DD = DD + (this.bytes[ED] >>> 4).toString(16) + (15 & this.bytes[ED]).toString(16), 3 !== ED && 5 !== ED && 7 !== ED && 9 !== ED || (DD += "-");
          if (36 !== DD.length) throw new Error("Invalid UUIDv7 was generated");
          return DD
        }
        clone() {
          return new DD(this.bytes.slice(0))
        }
        equals(DD) {
          return 0 === this.compareTo(DD)
        }
        compareTo(DD) {
          for (let ED = 0; 16 > ED; ED++) {
            const aD = this.bytes[ED] - DD.bytes[ED];
            if (0 !== aD) return Math.sign(aD)
          }
          return 0
        }
      },
      Dv = class {
        generate() {
          const DD = this.generateOrAbort();
          if (!Aa(DD)) return DD;
          {
            this._timestamp = 0;
            const DD = this.generateOrAbort();
            if (Aa(DD)) throw new Error("Could not generate UUID after timestamp reset");
            return DD
          }
        }
        generateOrAbort() {
          const DD = (() => {
            const DD = Date.now();
            return Ka(DD) && isFinite(DD) ? Math.min(Math.max(Math.floor(DD), 0), 0xffffffffffff) : 0
          })();
          if (DD > this._timestamp) this._timestamp = DD, this._resetCounter();
          else {
            if (this._timestamp >= DD + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return dT.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new av
        }
      };
    let Ev = DD => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let ED = 0; DD.length > ED; ED++) DD[ED] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return DD
    };
    gE && !Aa(gE.crypto) && crypto.getRandomValues && (Ev = DD => crypto.getRandomValues(DD));
    var av = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Ev(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let cv;
    const mv = () => kv().toString(),
      kv = () => (cv || (cv = new Dv)).generate();
    let Tv = "";
    const vv = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let nv = null;
    const sv = {
      _is_supported() {
        if (!Ga(nv)) return nv;
        if (nv = !1, dE) try {
          const DD = `__ph_cookie_support_${mv()}`;
          sv._set(DD, "xyz"), nv = '"xyz"' === OT(DD), sv._remove(DD)
        } catch (cD) {
          nv = !1
        }
        return nv
      },
      _error(DD) {
        oT.error("cookieStore error: " + DD)
      },
      _get: OT,
      _parse(DD) {
        let ED;
        try {
          ED = JSON.parse(sv._get(DD)) || {}
        } catch (DD) {}
        return ED
      },
      _set(DD, ED, aD, cD, mD) {
        if (!dE) return !1;
        try {
          let kD = "",
            TD = "";
          const vD = function(DD, ED) {
            if (ED) {
              let ED = function(DD) {
                let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dE;
                if (Tv) return Tv;
                if (!ED) return "";
                if (["localhost", "127.0.0.1"].includes(DD)) return "";
                const aD = DD.split(".");
                let cD = Math.min(aD.length, 8);
                const mD = "dmn_chk_" + mv();
                for (; !Tv && cD--;) {
                  const DD = aD.slice(cD).join("."),
                    kD = mD + "=1;domain=." + DD + ";path=/";
                  ED.cookie = kD + ";max-age=3", ED.cookie.includes(mD) && (ED.cookie = kD + ";max-age=0", Tv = DD)
                }
                return Tv
              }(DD);
              if (!ED) {
                const aD = (DD => {
                  const ED = DD.match(vv);
                  return ED ? ED[0] : ""
                })(DD);
                aD !== ED && oT.info("Warning: cookie subdomain discovery mismatch", aD, ED), ED = aD
              }
              return ED ? "; domain=." + ED : ""
            }
            return ""
          }(dE.location.hostname, cD);
          if (aD) {
            const DD = new Date;
            DD.setTime(DD.getTime() + 864e5 * aD), kD = "; expires=" + DD.toUTCString()
          }
          mD && (TD = "; secure");
          const nD = DD + "=" + encodeURIComponent(JSON.stringify(ED)) + kD + "; SameSite=Lax; path=/" + vD + TD;
          return nD.length > 3686.4 && oT.warn("cookieStore warning: large cookie, len=" + nD.length), dE.cookie = nD, !0
        } catch (DD) {
          return !1
        }
      },
      _remove(DD, ED) {
        if ((null == dE ? void 0 : dE.cookie) && (!ED || !Ga(OT(DD)))) try {
          sv._set(DD, "", -1, ED)
        } catch (DD) {
          return
        }
      }
    };
    let Iv = null;
    const uv = {
        _is_supported() {
          if (!Ga(Iv)) return Iv;
          let DD = !0;
          if (Aa(gE)) DD = !1;
          else try {
            const ED = "__mplssupport__";
            uv._set(ED, "xyz"), '"xyz"' !== uv._get(ED) && (DD = !1), uv._remove(ED)
          } catch (mD) {
            DD = !1
          }
          return DD || oT.error("localStorage unsupported; falling back to cookie store"), Iv = DD, DD
        },
        _error(DD) {
          oT.error("localStorage error: " + DD)
        },
        _get(DD) {
          try {
            return null == gE ? void 0 : gE.localStorage.getItem(DD)
          } catch (DD) {
            uv._error(DD)
          }
          return null
        },
        _parse(DD) {
          try {
            return JSON.parse(uv._get(DD)) || {}
          } catch (DD) {}
          return null
        },
        _set(DD, ED) {
          try {
            return null == gE || gE.localStorage.setItem(DD, JSON.stringify(ED)), !0
          } catch (DD) {
            uv._error(DD)
          }
          return !1
        },
        _remove(DD) {
          try {
            null == gE || gE.localStorage.removeItem(DD)
          } catch (DD) {
            uv._error(DD)
          }
        }
      },
      yv = [FD, vD, SD, nD, eD, uD, ID, sD, jD],
      Sv = [PD, AD, OD, dD, PE, AE, HD, eE],
      Cv = DD => DD + "_cpm",
      Fv = ["__proto__", "constructor", "prototype"],
      jv = DD => {
        if (!wa(DD)) return {};
        const ED = {};
        return Object.keys(DD).forEach((aD => {
          -1 === Fv.indexOf(aD) && (ED[aD] = DD[aD])
        })), ED
      },
      Vv = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const aD = {};
        return [...Sv, ...ED].forEach((ED => {
          const cD = DD[ED];
          Aa(cD) || Ga(cD) || "" === cD || (aD[ED] = cD)
        })), aD
      },
      ev = DD => {
        let ED = 5381,
          aD = 2166136261;
        for (let cD = 0; DD.length > cD; cD++) {
          const mD = DD.charCodeAt(cD);
          ED = 33 * ED ^ mD, aD = Math.imul(aD ^ mD, 16777619)
        }
        return DD.length.toString(36) + "." + (ED >>> 0).toString(36) + "." + (aD >>> 0).toString(36)
      },
      bv = (DD, ED) => ({
        p: ED,
        f: ev(JSON.stringify(DD))
      }),
      Wv = (DD, ED) => {
        if (!ED) return {
          properties: [],
          isValid: !1
        };
        try {
          const aD = sv._parse(Cv(DD)),
            cD = (null == aD ? void 0 : aD.f) === ev(ED) && ba(aD.p);
          return {
            properties: cD ? aD.p : [],
            isValid: cD
          }
        } catch (DD) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      wv = (DD, ED) => ED + "|" + (sv._get(Cv(DD)) || ""),
      Mv = {},
      Av = {
        _is_supported: () => !0,
        _error(DD) {
          oT.error("memoryStorage error: " + DD)
        },
        _get: DD => DD in Mv ? Mv[DD] : null,
        _parse: DD => DD in Mv ? Mv[DD] : null,
        _set: (DD, ED) => (Mv[DD] = ED, !0),
        _remove(DD) {
          delete Mv[DD]
        }
      };
    let Pv = null;
    const Nv = {
      _is_supported() {
        if (!Ga(Pv)) return Pv;
        if (Pv = !0, Aa(gE)) Pv = !1;
        else try {
          const DD = "__support__";
          Nv._set(DD, "xyz"), '"xyz"' !== Nv._get(DD) && (Pv = !1), Nv._remove(DD)
        } catch (cD) {
          Pv = !1
        }
        return Pv
      },
      _error(DD) {
        oT.error("sessionStorage error: ", DD)
      },
      _get(DD) {
        try {
          return null == gE ? void 0 : gE.sessionStorage.getItem(DD)
        } catch (DD) {
          Nv._error(DD)
        }
        return null
      },
      _parse(DD) {
        try {
          return JSON.parse(Nv._get(DD)) || null
        } catch (DD) {}
        return null
      },
      _set(DD, ED) {
        try {
          return null == gE || gE.sessionStorage.setItem(DD, JSON.stringify(ED)), !0
        } catch (DD) {
          Nv._error(DD)
        }
        return !1
      },
      _remove(DD) {
        try {
          null == gE || gE.sessionStorage.removeItem(DD)
        } catch (DD) {
          Nv._error(DD)
        }
      }
    };
    var Gv = class {
      constructor(DD) {
        this._instance = DD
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
      optInOut(DD) {
        this.naD._set(this._storageKey, DD ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.naD._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: DD,
          opt_out_capturing_cookie_prefix: ED,
          consent_persistence_name: aD
        } = this._instance.config;
        return aD || (ED ? ED + DD : "__ph_opt_in_out_" + DD)
      }
      get _storedConsent() {
        const DD = this.naD._get(this._storageKey);
        return xa(DD) ? 1 : ya(ia, DD) ? 0 : -1
      }
      get naD() {
        const DD = this._config.opt_out_capturing_persistence_type,
          ED = "localStorage" === DD ? uv : sv,
          aD = ED._is_supported() ? ED : Av;
        if (!this._persistentStore || this._persistentStore !== aD) {
          this._persistentStore = aD;
          const ED = "localStorage" === DD ? sv : uv;
          ED._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(xa(ED._get(this._storageKey))), ED._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == OE ? void 0 : OE.doNotTrack, null == OE ? void 0 : OE.msDoNotTrack, va.doNotTrack, null == OE ? void 0 : OE.globalPrivacyControl].some((DD => xa(DD)))
      }
    };

    function tv(DD, ED) {
      var aD;
      const cD = null == DD || null === (aD = DD.config) || void 0 === aD ? void 0 : aD.get_current_url;
      if (!Wa(cD)) return ED;
      try {
        const DD = cD(ED);
        return Pa(DD) && DD ? DD : ED
      } catch (DD) {
        return oT.error("Error in get_current_url, falling back to window.location.href", DD), ED
      }
    }

    function Kv(DD) {
      var ED;
      return DD instanceof Element && ("__POSTHOG_TOOLBAR__" === DD.id || !!(null === (ED = DD.closest) || void 0 === ED ? void 0 : ED.call(DD, ".toolbar-global-fade-container")))
    }

    function Hv(DD) {
      return !!DD && 1 === DD.nodeType
    }

    function Qv(DD, ED) {
      return !!DD && !!DD.tagName && DD.tagName.toLowerCase() === ED.toLowerCase()
    }

    function rv(DD) {
      return !!DD && 3 === DD.nodeType
    }

    function qv(DD) {
      return !!DD && 11 === DD.nodeType && Hv(DD.host)
    }

    function Bv(DD) {
      return DD ? Sa(DD).split(/\s+/) : []
    }

    function Jv(DD, ED) {
      const aD = function(DD) {
        var ED;
        const aD = null == gE || null === (ED = gE.location) || void 0 === ED ? void 0 : ED.href;
        return Aa(aD) ? void 0 : tv(DD, aD)
      }(ED);
      return !!(aD && DD && DD.some((DD => aD.match(DD))))
    }

    function Rv(DD) {
      let ED = "";
      switch (typeof DD.className) {
        case "string":
          ED = DD.className;
          break;
        case "object":
          ED = (DD.className && "baseVal" in DD.className ? DD.className.baseVal : null) || DD.getAttribute("class") || "";
          break;
        default:
          ED = ""
      }
      return Bv(ED)
    }

    function Xv(DD) {
      return ta(DD) ? null : Sa(DD).split(/(\s+)/).filter((DD => Cn(DD))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function ov(DD) {
      let ED = "";
      return kn(DD) && !Tn(DD) && DD.childNodes && DD.childNodes.length && iT(DD.childNodes, (function(DD) {
        var aD;
        rv(DD) && DD.textContent && (ED += null !== (aD = Xv(DD.textContent)) && void 0 !== aD ? aD : "")
      })), Sa(ED)
    }

    function Lv(DD) {
      var ED;
      return Aa(DD.target) ? DD.srcElement || null : (null === (ED = DD.target) || void 0 === ED ? void 0 : ED.shadowRoot) ? DD.composedPath()[0] || null : DD.target || null
    }
    const xv = ["a", "button", "form", "input", "select", "textarea", "label"];

    function iv(DD, ED) {
      const aD = DD.matches || DD.matchesSelector || DD.msMatchesSelector || DD.mozMatchesSelector || DD.webkitMatchesSelector || DD.oMatchesSelector;
      try {
        return !!aD && aD.call(DD, ED)
      } catch (DD) {
        return !1
      }
    }

    function zv(DD, ED) {
      if (Aa(ED)) return !0;
      for (const aD of DD)
        if (ED.some((DD => iv(aD, DD)))) return !0;
      return !1
    }

    function fv(DD) {
      const ED = DD.parentNode;
      return !(!ED || !Hv(ED)) && ED
    }
    const lv = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      hv = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Yv = [...hv, "+", "-", "\u2212", "\u2013"],
      Uv = Yv.length + 10,
      pv = ["button", "a", "input", "select", "textarea", "label"],
      gv = ["button", "link", "tab", "menuitem", "option"],
      Zv = (DD, ED) => /[a-z0-9]/i.test(ED) ? ya(Yv, ED) ? new RegExp(`\\b${ED}\\b`).test(DD) : DD.includes(ED) : DD === ED,
      Ov = DD => ya(pv, DD.tagName.toLowerCase()) || ya(gv, (DD.getAttribute("role") || "").toLowerCase());

    function dv(DD) {
      let ED = "",
        aD = "";
      const cD = DD => {
        Hv(DD) && kn(DD) && !Tn(DD) && (ED += ` ${ov(DD)}`, aD = aD || DD.getAttribute("aria-label") || "", iT(DD.childNodes, cD))
      };
      cD(DD), ED = Sa(ED.replace(/\s+/g, " "));
      const mD = (Cn(ED) ? ED : "").toLowerCase(),
        kD = DD.getAttribute("aria-label") || (mD ? "" : aD);
      return {
        safeText: mD,
        ariaLabel: Sa(kD).toLowerCase()
      }
    }
    const Dn = [".ph-no-rageclick", ".ph-no-capture"],
      En = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function an(DD, ED) {
      if (!gE || cn(DD)) return !1;
      let aD, cD, mD;
      var kD, TD;
      if (Qa(ED) ? (aD = !!ED && Dn, cD = void 0, mD = !1) : (aD = null !== (kD = null == ED ? void 0 : ED.css_selector_ignorelist) && void 0 !== kD ? kD : Dn, cD = null == ED ? void 0 : ED.content_ignorelist, mD = null !== (TD = null == ED ? void 0 : ED.ignore_text_selection) && void 0 !== TD && TD), !1 === aD) return !1;
      if (mD && function(DD) {
          return !(!DD || !Hv(DD)) && (!!Qv(DD, "textarea") || (Qv(DD, "input") ? ya(En, (DD.getAttribute("type") || "").toLowerCase()) : function(DD) {
            var ED;
            if (DD.isContentEditable) return !0;
            const aD = null === (ED = DD.getAttribute) || void 0 === ED ? void 0 : ED.call(DD, "contenteditable");
            return "true" === aD || "" === aD
          }(DD)))
        }(DD)) return !1;
      const {
        targetElementList: vD
      } = mn(DD, !1);
      return !(cD && function(DD, ED) {
        let aD, {
          safeText: cD,
          ariaLabel: mD
        } = ED;
        if (!0 === DD) aD = hv;
        else {
          if (!ba(DD)) return !1;
          if (DD.length > Uv) return oT.error(`[PostHog] content_ignorelist array cannot exceed ${Uv} items. Use css_selector_ignorelist for more complex matching.`), !1;
          aD = DD.map((DD => DD.toLowerCase()))
        }
        return aD.some((DD => Zv(cD, DD) || Zv(mD, DD)))
      }(cD, function(DD, ED) {
        for (const aD of ED)
          if (Ov(aD)) return dv(aD);
        for (const aD of ED) {
          try {
            if ("pointer" !== (null == gE ? void 0 : gE.getComputedStyle(aD).getPropertyValue("cursor"))) break
          } catch (DD) {
            break
          }
          const ED = dv(aD);
          if (ED.safeText || ED.ariaLabel) return ED
        }
        return dv(DD)
      }(DD, vD)) || zv(vD, aD))
    }
    const cn = DD => !DD || Qv(DD, "html") || !Hv(DD),
      mn = (DD, ED) => {
        if (!gE || cn(DD)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let aD = !1;
        const cD = [DD];
        let mD = DD;
        for (; mD.parentNode && !Qv(mD, "body");) {
          if (qv(mD.parentNode)) {
            cD.push(mD.parentNode.host), mD = mD.parentNode.host;
            continue
          }
          const kD = fv(mD);
          if (!kD) break;
          if (ED || xv.indexOf(kD.tagName.toLowerCase()) > -1) aD = !0;
          else try {
            const DD = gE.getComputedStyle(kD);
            DD && "pointer" === DD.getPropertyValue("cursor") && (aD = !0)
          } catch (DD) {}
          cD.push(kD), mD = kD
        }
        return {
          parentIsUsefulElement: aD,
          targetElementList: cD
        }
      };

    function kn(DD) {
      const ED = new Set;
      let aD = 0;
      for (let kD = DD; kD.parentNode && !Qv(kD, "body"); kD = kD.parentNode) {
        if (aD++ >= 1e3 || ED.has(kD)) return !1;
        ED.add(kD);
        const DD = Rv(kD);
        if (ya(DD, "ph-sensitive") || ya(DD, "ph-no-capture")) return !1
      }
      if (ya(Rv(DD), "ph-include")) return !0;
      const cD = DD.type || "";
      if (Pa(cD)) switch (cD.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const mD = DD.name || DD.id || "";
      return !Pa(mD) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(mD.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Tn(DD) {
      return !!(Qv(DD, "input") && !["button", "checkbox", "submit", "reset"].includes(DD.type) || Qv(DD, "select") || Qv(DD, "textarea") || "true" === DD.getAttribute("contenteditable"))
    }
    const vn = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      nn = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      sn = [16, 15, 14, 13],
      In = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      un = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      yn = /[0-9A-Za-z_]/;

    function Sn(DD) {
      let ED = 0,
        aD = !1;
      for (let cD = DD.length - 1; cD >= 0; cD--) {
        let mD = DD.charCodeAt(cD) - 48;
        aD && (mD *= 2, mD > 9 && (mD -= 9)), ED += mD, aD = !aD
      }
      return ED % 10 == 0
    }

    function Cn(DD) {
      let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ta(DD)) return !1;
      if (Pa(DD)) {
        if (DD = Sa(DD), ED ? vn.test((DD || "").replace(/[- ]/g, "")) : function(DD) {
            let ED;
            for (nn.lastIndex = 0; ED = nn.exec(DD);) {
              const DD = ED[2];
              if (!DD) continue;
              const aD = DD.replace(/[- ]/g, "");
              for (let ED = 0; aD.length > ED; ED++)
                for (const DD of sn) {
                  const cD = ED + DD;
                  if (aD.length >= cD) {
                    const DD = aD.slice(ED, cD);
                    if (vn.test(DD) && Sn(DD)) return !0
                  }
                }
            }
            return !1
          }(DD)) return !1;
        if (ED ? In.test(DD) : function(DD) {
            let ED;
            for (un.lastIndex = 0; ED = un.exec(DD);) {
              const DD = ED[1],
                aD = ED[3];
              if (!(DD && aD && yn.test(DD) && yn.test(aD))) return !0
            }
            return !1
          }(DD)) return !1
      }
      return !0
    }

    function Fn(DD) {
      let ED = ov(DD);
      return ED = `${ED} ${jn(DD)}`.trim(), Cn(ED) ? ED : ""
    }

    function jn(DD) {
      let ED = "";
      return DD && DD.childNodes && DD.childNodes.length && iT(DD.childNodes, (function(DD) {
        var aD;
        if (DD && "span" === (null === (aD = DD.tagName) || void 0 === aD ? void 0 : aD.toLowerCase())) try {
          const aD = ov(DD);
          ED = `${ED} ${aD}`.trim(), DD.childNodes && DD.childNodes.length && (ED = `${ED} ${jn(DD)}`.trim())
        } catch (DD) {
          oT.error("[AutoCapture]", DD)
        }
      })), ED
    }

    function Vn(DD) {
      return DD.replace(/"|\\"/g, '\\"')
    }

    function en(DD) {
      const ED = DD.attr__class;
      if (ED) return ba(ED) ? ED : Bv(ED)
    }
    const bn = LT("[Dead Clicks]"),
      Wn = () => !0,
      wn = DD => {
        var ED;
        const aD = !!(null === (ED = DD.instance.persistence) || void 0 === ED ? void 0 : ED.get_property(xD)),
          cD = DD.instance.config.capture_dead_clicks;
        return Qa(cD) ? cD : !!wa(cD) || aD
      };
    var Mn = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(DD, ED, aD) {
        this.instance = DD, this.isEnabled = ED, this.onCapture = aD, this.startIfEnabledOrStop()
      }
      onRemoteConfig(DD) {
        if (!DD.ok) return;
        const ED = DD.config;
        "captureDeadClicks" in ED && (this.instance.persistence && this.instance.persistence.register({
          [xD]: ED.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(DD) {
        var ED, aD, cD;
        (null === (ED = va.__PosthogExtensions__) || void 0 === ED ? void 0 : ED.initDeadClicksAutocapture) ? DD(): null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (cD = aD.loadExternalDependency) || void 0 === cD || cD.call(aD, this.instance, "dead-clicks-autocapture", (ED => {
          ED ? bn.error("failed to load script", ED) : DD()
        }))
      }
      _start() {
        var DD;
        if (dE) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (DD = va.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.initDeadClicksAutocapture)) {
            const DD = wa(this.instance.config.capture_dead_clicks) ? bm({}, this.instance.config.capture_dead_clicks) : {};
            DD.__onCapture = this.onCapture, this.onCapture && (DD.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = va.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, DD), this._lazyLoadedDeadClicksAutocapture.start(dE), bn.info("starting...")
          }
        } else bn.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, bn.info("stopping..."))
      }
    };
    const An = LT("[SegmentIntegration]");

    function Pn(DD, ED) {
      let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const cD = DD.config.segment;
      if (!cD) return ED();
      const {
        analytics: mD,
        filterProperties: kD
      } = (DD => Wa(DD.register))(TD = cD) ? {
        analytics: TD
      } : TD;
      var TD;
      ! function(DD, ED, aD, cD) {
        const mD = ED => {
            const mD = () => ED.anonymousId() || mv();
            DD.config.get_device_id = mD, cD && ED.id() && (DD.register({
              distinct_id: ED.id(),
              $device_id: mD()
            }), DD.persistence.set_property(eE, zE)), aD(cD ? void 0 : ED.anonymousId() || void 0)
          },
          kD = ED.user();
        "then" in kD && Wa(kD.then) ? kD.then(mD) : mD(kD)
      }(DD, mD, (aD => {
        mD.register(function(DD, ED) {
          let {
            filterProperties: aD
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || An.warn("This browser does not have Promise support, and can not use the segment integration");
          const cD = (cD, mD) => {
            if (!mD) return cD;
            const kD = !!ED && cD.event.anonymousId === ED && !cD.event.userId;
            kD || cD.event.userId || cD.event.anonymousId === DD.get_distinct_id() || (An.info("No userId set, resetting PostHog"), DD.reset()), kD || (ED = void 0), cD.event.userId && cD.event.userId !== DD.get_distinct_id() && (An.info("UserId set, identifying with PostHog"), DD.identify(cD.event.userId));
            let TD = DD.calculateEventProperties(mD, cD.event.properties);
            if (!ta(aD)) {
              const DD = cD.event.properties || {},
                ED = {};
              for (const aD of Object.keys(TD)) Va.call(DD, aD) || (ED[aD] = TD[aD]);
              const mD = ((DD, ED) => {
                const aD = ba(DD) ? DD : [DD];
                let cD = bm({}, ED);
                for (const mD of aD) try {
                  if (cD = mD(cD), ta(cD)) return null
                } catch (DD) {
                  return An.error("Error in Segment filterProperties:", DD), null
                }
                return cD
              })(aD, ED);
              if (ta(mD)) return cD;
              TD = mD
            }
            return cD.event.properties = Object.assign({}, TD, cD.event.properties), cD
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: DD => cD(DD, DD.event.event),
            page: DD => cD(DD, hE),
            identify: DD => cD(DD, UE),
            screen: DD => cD(DD, "$screen")
          }
        }(DD, aD, {
          filterProperties: kD
        })).then((() => {
          ED()
        }), (DD => {
          An.error("Failed to register the Segment integration", DD), ED()
        }))
      }), aD)
    }
    const Nn = "posthog-js";

    function Gn(DD) {
      let {
        organization: ED,
        projectId: aD,
        prefix: cD,
        severityAllowList: mD = ["error"],
        sendExceptionsToPostHog: kD = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return TD => {
        var vD, nD, sD, ID, uD;
        if ("*" !== mD && !mD.includes(TD.level) || !DD.__loaded) return TD;
        TD.tags || (TD.tags = {});
        const yD = DD.requestRouter.endpointFor("ui", `/project/${DD.config.token}/person/${DD.get_distinct_id()}`);
        TD.tags["PostHog Person URL"] = yD, DD.sessionRecordingStarted() && (TD.tags["PostHog Recording URL"] = DD.get_session_replay_url({
          withTimestamp: !0
        }));
        const SD = (null === (vD = TD.exception) || void 0 === vD ? void 0 : vD.values) || [],
          CD = SD.map((DD => bm(bm({}, DD), {}, {
            stacktrace: DD.stacktrace ? bm(bm({}, DD.stacktrace), {}, {
              type: "raw",
              frames: (DD.stacktrace.frames || []).map((DD => bm(bm({}, DD), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          FD = {
            $exception_message: (null === (nD = SD[0]) || void 0 === nD ? void 0 : nD.value) || TD.message,
            $exception_type: null === (sD = SD[0]) || void 0 === sD ? void 0 : sD.type,
            $exception_level: TD.level,
            $exception_list: CD,
            $sentry_event_id: TD.event_id,
            $sentry_exception: TD.exception,
            $sentry_exception_message: (null === (ID = SD[0]) || void 0 === ID ? void 0 : ID.value) || TD.message,
            $sentry_exception_type: null === (uD = SD[0]) || void 0 === uD ? void 0 : uD.type,
            $sentry_tags: TD.tags
          };
        var jD;
        return ED && aD && (FD.$sentry_url = (cD || "https://sentry.io/organizations/") + ED + "/issues/?project=" + aD + "&query=" + TD.event_id), kD && (null === (jD = DD.exceptions) || void 0 === jD || jD.sendExceptionEvent(FD)), TD
      }
    }
    var tn = class {
        constructor(DD, ED, aD, cD, mD, kD) {
          this.name = Nn, this.setupOnce = function(TD) {
            TD(Gn(DD, {
              organization: ED,
              projectId: aD,
              prefix: cD,
              severityAllowList: mD,
              sendExceptionsToPostHog: null == kD || kD
            }))
          }
        }
      },
      Kn = class {
        constructor(DD) {
          this._onSessionIdChange = (DD, ED, aD) => {
            aD && (aD.noSessionId || aD.activityTimeout || aD.sessionPastMaximumLength || aD.crossTabAdoption) && (oT.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: DD,
              changeReason: aD
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = DD, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var DD;
          this._unsubscribeSessionId = null === (DD = this._instance.sessionManager) || void 0 === DD ? void 0 : DD.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var DD;
          null === (DD = this._unsubscribeSessionId) || void 0 === DD || DD.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(DD, ED) {
          var aD;
          const cD = this._previousPageViewProperties(DD, ED);
          return this._currentPageview = {
            pathname: null !== (aD = null == gE ? void 0 : gE.location.pathname) && void 0 !== aD ? aD : "",
            pageViewId: ED,
            timestamp: DD
          }, this._instance.scrollManager.resetContext(), cD
        }
        doPageLeave(DD) {
          var ED;
          return this._previousPageViewProperties(DD, null === (ED = this._currentPageview) || void 0 === ED ? void 0 : ED.pageViewId)
        }
        doEvent() {
          var DD;
          return {
            $pageview_id: null === (DD = this._currentPageview) || void 0 === DD ? void 0 : DD.pageViewId
          }
        }
        _previousPageViewProperties(DD, ED) {
          const aD = this._currentPageview;
          if (!aD) return {
            $pageview_id: ED
          };
          let cD = {
            $pageview_id: ED,
            $prev_pageview_id: aD.pageViewId
          };
          const mD = this._instance.scrollManager.getContext();
          if (mD && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: DD,
              lastScrollY: ED,
              maxScrollY: aD,
              maxContentHeight: kD,
              lastContentY: TD,
              maxContentY: vD
            } = mD;
            if (!(Aa(DD) || Aa(ED) || Aa(aD) || Aa(kD) || Aa(TD) || Aa(vD))) {
              DD = Math.ceil(DD), ED = Math.ceil(ED), aD = Math.ceil(aD), kD = Math.ceil(kD), TD = Math.ceil(TD), vD = Math.ceil(vD);
              const mD = DD > 1 ? Ua(ED / DD, 0, 1, oT) : 1,
                nD = DD > 1 ? Ua(aD / DD, 0, 1, oT) : 1,
                sD = kD > 1 ? Ua(TD / kD, 0, 1, oT) : 1,
                ID = kD > 1 ? Ua(vD / kD, 0, 1, oT) : 1;
              cD = zT(cD, {
                $prev_pageview_last_scroll: ED,
                $prev_pageview_last_scroll_percentage: mD,
                $prev_pageview_max_scroll: aD,
                $prev_pageview_max_scroll_percentage: nD,
                $prev_pageview_last_content: TD,
                $prev_pageview_last_content_percentage: sD,
                $prev_pageview_max_content: vD,
                $prev_pageview_max_content_percentage: ID
              })
            }
          }
          return aD.pathname && (cD.$prev_pageview_pathname = aD.pathname), aD.timestamp && (cD.$prev_pageview_duration = (DD.getTime() - aD.timestamp.getTime()) / 1e3), cD
        }
      };
    const Hn = ["flags", "surveys"],
      Qn = {
        [MD]: {
          exposure: "hidden"
        },
        [GD]: {
          exposure: "hidden"
        },
        [tD]: {
          exposure: "hidden"
        },
        [qD]: {
          exposure: "hidden"
        },
        [HD]: {
          exposure: "hidden"
        },
        [rD]: {
          exposure: "hidden"
        },
        [BD]: {
          exposure: "event"
        },
        [JD]: {
          exposure: "hidden"
        },
        [zD]: {
          exposure: "hidden"
        },
        [RD]: {
          exposure: "event"
        },
        [XD]: {
          exposure: "hidden"
        },
        [oD]: {
          exposure: "event"
        },
        [LD]: {
          exposure: "event"
        },
        [xD]: {
          exposure: "event"
        },
        [iD]: {
          exposure: "hidden"
        },
        [fD]: {
          exposure: "event"
        },
        [lD]: {
          exposure: "hidden"
        },
        [hD]: {
          exposure: "hidden"
        },
        [OD]: {
          exposure: "hidden"
        },
        [dD]: {
          exposure: "event"
        },
        [YD]: {
          exposure: "event",
          shouldSkipFromEventProperties: DD => Ga(DD)
        },
        [DE]: {
          exposure: "event"
        },
        [EE]: {
          exposure: "event"
        },
        [aE]: {
          exposure: "event"
        },
        [cE]: {
          exposure: "event"
        },
        [mE]: {
          exposure: "hidden"
        },
        [SD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [vD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [TD]: {
          exposure: "hidden"
        },
        [nD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [eD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [uD]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [yD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [bD]: {
          exposure: "hidden"
        },
        [WD]: {
          exposure: "hidden"
        },
        [FD]: {
          exposure: "hidden"
        },
        [CD]: {
          exposure: "hidden"
        },
        [TE]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [vE]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [nE]: {
          exposure: "event"
        },
        [sE]: {
          exposure: "hidden"
        },
        [IE]: {
          exposure: "hidden"
        },
        [uE]: {
          exposure: "hidden"
        },
        [yE]: {
          exposure: "hidden"
        },
        [SE]: {
          exposure: "hidden"
        },
        [CE]: {
          exposure: "event"
        },
        [FE]: {
          exposure: "event"
        },
        [jE]: {
          exposure: "event"
        },
        [VE]: {
          exposure: "event"
        },
        [jD]: {
          exposure: "hidden"
        },
        [VD]: {
          exposure: "hidden"
        },
        [kE]: {
          exposure: "event"
        },
        [sD]: {
          exposure: "hidden"
        },
        [ID]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [eE]: {
          exposure: "hidden"
        },
        [bE]: {
          exposure: "hidden"
        },
        [WE]: {
          exposure: "hidden"
        },
        [wE]: {
          exposure: "hidden"
        },
        [ME]: {
          exposure: "hidden"
        },
        [AE]: {
          exposure: "hidden"
        },
        [PE]: {
          exposure: "hidden"
        },
        [UD]: {
          exposure: "event"
        },
        [pD]: {
          exposure: "event"
        },
        [gD]: {
          exposure: "event"
        },
        [ZD]: {
          exposure: "event"
        },
        [tE]: {
          exposure: "event"
        },
        [KE]: {
          exposure: "event"
        },
        [HE]: {
          exposure: "hidden"
        },
        [QE]: {
          exposure: "hidden"
        },
        [rE]: {
          exposure: "hidden"
        },
        [qE]: {
          exposure: "hidden"
        },
        [BE]: {
          exposure: "hidden"
        },
        [JE]: {
          exposure: "hidden"
        },
        [RE]: {
          exposure: "hidden"
        },
        [XE]: {
          exposure: "hidden"
        },
        [oE]: {
          exposure: "hidden"
        },
        [LE]: {
          exposure: "event"
        }
      },
      rn = [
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
      qn = DD => {
        const ED = Qn[DD];
        if (ED) return ED;
        for (const [aD, cD] of rn)
          if (0 === DD.indexOf(aD)) return cD
      };

    function Bn() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (cD) {
        return
      }
    }
    const Jn = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (cD) {
          return !1
        }
      },
      Rn = (DD, ED) => DD >= ED && Jn(),
      Xn = (DD, ED, aD, cD) => {
        if (0 === DD) {
          if (Jn()) {
            const DD = ED + 1;
            return DD === aD && cD(), DD
          }
          return ED
        }
        return 0
      },
      Ln = (DD, ED) => {
        try {
          let aD;
          return JSON.stringify(DD, ((DD, ED) => {
            var cD;
            return Ra(ED) ? (null !== (cD = aD) && void 0 !== cD || (aD = new WeakMap), aD.has(ED) || aD.set(ED, YT(ED)), aD.get(ED)) : "bigint" == typeof ED ? ED.toString() : ED
          }), ED)
        } catch (ED) {
          return Fa(DD)
        }
      },
      xn = DD => {
        const ED = null == dE ? void 0 : dE.createElement("a");
        return Aa(ED) ? null : (ED.href = DD, ED)
      },
      zn = function(DD, ED) {
        const aD = ((DD.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let cD;
        for (let mD = 0; aD.length > mD; mD++) {
          const DD = aD[mD].split("=");
          if (DD[0] === ED) {
            cD = DD;
            break
          }
        }
        if (!ba(cD) || 2 > cD.length) return "";
        {
          let DD = cD[1];
          try {
            DD = decodeURIComponent(DD)
          } catch (ED) {
            oT.error("Skipping decoding for malformed query param: " + DD)
          }
          return DD.replace(/\+/g, " ")
        }
      },
      fn = function(DD, ED, aD) {
        if (!DD || !ED || !ED.length) return DD;
        const cD = DD.split("#"),
          mD = cD[1],
          kD = (cD[0] || "").split("?"),
          TD = kD[1],
          vD = kD[0],
          nD = (TD || "").split("&"),
          sD = [];
        for (let uD = 0; nD.length > uD; uD++) {
          const DD = nD[uD].split("=");
          ba(DD) && (ED.includes(DD[0]) ? sD.push(DD[0] + "=" + aD) : sD.push(nD[uD]))
        }
        let ID = vD;
        return null != TD && (ID += "?" + sD.join("&")), null != mD && (ID += "#" + mD), ID
      },
      hn = function(DD, ED) {
        const aD = DD.match(new RegExp(ED + "=([^&]*)"));
        return aD ? aD[1] : null
      },
      Yn = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Un = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Yn],
      pn = "<masked>",
      gn = ["li_fat_id"];

    function Zn(DD, ED, aD) {
      if (!dE) return {};
      const cD = ED ? [...Yn, ...aD || []] : [],
        mD = On(fn(dE.URL, cD, pn), DD),
        kD = function() {
          const DD = {};
          return iT(gn, (function(ED) {
            const aD = OT(ED);
            DD[ED] = aD || null
          })), DD
        }();
      return zT(kD, mD)
    }

    function On(DD, ED) {
      const aD = Un.concat(ED || []),
        cD = {};
      return iT(aD, (function(ED) {
        const aD = zn(DD, ED);
        cD[ED] = aD || null
      })), cD
    }

    function dn(DD) {
      const ED = function(DD) {
          return DD ? 0 === DD.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === DD.search("https?://(.*)bing.com") ? "bing" : 0 === DD.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === DD.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(DD),
        aD = "yahoo" != ED ? "q" : "p",
        cD = {};
      if (!Ga(ED)) {
        cD.$search_engine = ED;
        const DD = dE ? zn(dE.referrer, aD) : "";
        DD.length && (cD.ph_keyword = DD)
      }
      return cD
    }

    function Ds() {
      return navigator.language || navigator.userLanguage
    }

    function Es() {
      const DD = Ds();
      return "string" == typeof DD ? DD.split("-")[0] : void 0
    }
    const as = "$direct";

    function cs() {
      return (null == dE ? void 0 : dE.referrer) || as
    }

    function ms(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const cD = DD ? [...Yn, ...ED || []] : [],
        mD = aD ? um(null == Da ? void 0 : Da.href) : null == Da ? void 0 : Da.href,
        kD = null == mD ? void 0 : mD.substring(0, 1e3);
      return {
        r: cs().substring(0, 1e3),
        u: kD ? fn(kD, cD, pn) : void 0
      }
    }

    function ks(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var aD;
      const {
        r: cD,
        u: mD
      } = DD, kD = ED ? um(mD) : mD, TD = {
        $referrer: cD,
        $referring_domain: null == cD ? void 0 : cD == as ? as : null === (aD = xn(cD)) || void 0 === aD ? void 0 : aD.host
      };
      if (kD) {
        TD.$current_url = kD;
        const DD = xn(kD);
        TD.$host = null == DD ? void 0 : DD.host, TD.$pathname = null == DD ? void 0 : DD.pathname;
        const ED = On(kD);
        zT(TD, ED)
      }
      if (cD) {
        const DD = dn(cD);
        zT(TD, DD)
      }
      return TD
    }

    function Ts() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (cD) {
        return
      }
    }
    const vs = {
        flags: ID,
        surveys: vE
      },
      ns = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      ss = DD => `${DD}_cookie_identity_change_pending`,
      Is = DD => {
        let ED = "",
          aD = 0;
        for (const cD of DD) {
          const DD = encodeURIComponent(JSON.stringify(cD).slice(1, -1)).length;
          if (aD + DD > 1e3) break;
          ED += cD, aD += DD
        }
        return ED
      },
      us = "main",
      ys = [SD, vD, nD, eD, uD, ID, yD, FD],
      Ss = DD => -1 !== ys.indexOf(DD),
      Cs = [HD, rD],
      Fs = DD => -1 !== Cs.indexOf(DD),
      Vs = (DD, ED) => {
        try {
          return JSON.stringify(DD) === JSON.stringify(ED)
        } catch (kD) {
          return DD === ED
        }
      },
      es = DD => {
        if (!DD) return {};
        const ED = JSON.parse(DD);
        return wa(ED) ? ED : {}
      },
      bs = (DD, ED) => {
        iT(DD, ((aD, cD) => {
          const mD = qn(cD);
          mD && "event" !== mD.exposure || {}.hasOwnProperty.call(ED, cD) || delete DD[cD]
        }))
      };
    var Ws = class {
      constructor(DD, ED) {
        let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !DD.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = DD, this._ownsSplitStorage = aD, this.props = {}, this._campaign_params_url = void 0, this._name = (DD => {
            let ED = "";
            return DD.token && (ED = DD.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), DD.persistence_name ? "ph_" + DD.persistence_name : "ph_" + ED + "_posthog"
          })(DD), this._disabled = DD.disable_persistence || !!ED, this.naD = this._buildStorage(DD), this._splitStorage = this._resolveSplitStorage(DD), this.load(cD), this._markLoadedCrossTabFeatureFlagChangesPending(), DD.debug && oT.info("Persistence loaded", DD.persistence, bm({}, this.props)), this.update_config(DD, DD, ED), this.save(), gE) {
          const DD = () => this.flush();
          gT(gE, "beforeunload", DD, {
            capture: !1
          }), gT(gE, "pagehide", DD, {
            capture: !1
          }), this._onStorage = DD => {
            if (this._splitStorageEligible && (!DD.storageArea || DD.storageArea === (null == gE ? void 0 : gE.localStorage)) && DD.key)
              if (DD.key !== this._name) {
                if (this._splitStorage) {
                  const ED = Hn.find((ED => DD.key === this._groupEntryName(ED)));
                  ED && this._syncCrossTabFeatureFlagProperties(DD.key, ED)
                }
              } else this._syncCrossTabFeatureFlagProperties(DD.key, us)
          }, gT(gE, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(DD) {
        Object.entries(DD).forEach((DD => {
          let [ED, aD] = DD;
          const cD = this._pendingCrossTabFeatureFlagChanges.get(ED);
          if (!Ss(ED) || !0 === cD) return;
          if (!0 === aD) return void this._setCrossTabFeatureFlagChangesPending(ED, !0);
          const mD = new Set(cD || []);
          aD.forEach((DD => mD.add(DD))), mD.size && this._setCrossTabFeatureFlagChangesPending(ED, mD)
        }))
      }
      onCrossTabFeatureFlagChange(DD) {
        return this._crossTabFeatureFlagHandlers.add(DD), () => this._crossTabFeatureFlagHandlers.delete(DD)
      }
      destroy() {
        this._onStorage && gE && (gE.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(DD, ED) {
        let aD, cD, mD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (cD = uv._get(DD), Ga(cD)) {
            const DD = this._slotWriteState(ED);
            return DD.storageValue = null, ED !== us && (DD.persisted = !1), !1
          }
          aD = es(cD)
        } catch (DD) {
          return !1
        }
        const kD = ED === us ? aD : uv._parse(this._name);
        if (kD && this._hasCrossTabFeatureFlagIdentityMismatch(kD)) return !1;
        const TD = this._mergeCrossTabFeatureFlagProperties(aD, ED, mD);
        return ED === us && this._splitStorage && !Vs(this._partitionProps().main, aD) || this._rememberCrossTabStorageFingerprint(aD, ED, !0, cD), TD
      }
      _hasCrossTabFeatureFlagIdentityMismatch(DD) {
        const ED = this.props[AD],
          aD = DD[AD];
        return !Aa(ED) && !Aa(aD) && ED !== aD
      }
      _rememberCrossTabStorageFingerprint(DD, ED, aD, cD) {
        const mD = this._slotWriteState(ED);
        mD.storageValue = cD, ED !== us && (mD.persisted = aD);
        try {
          mD.fingerprint = this._entryFingerprint(DD, ED)
        } catch (DD) {
          mD.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(DD, ED, aD) {
        let cD = !1;
        return ys.forEach((aD => {
          var mD;
          const kD = null === (mD = qn(aD)) || void 0 === mD ? void 0 : mD.storageGroup;
          if (ED === us && this._splitStorage && kD || ED !== us && kD !== ED) return;
          const TD = aD in DD,
            vD = this._mergePendingCrossTabFeatureFlagChanges(aD, TD ? DD[aD] : void 0),
            nD = this._pendingCrossTabFeatureFlagChanges.has(aD) ? aD in this.props : TD;
          nD === aD in this.props && Vs(vD, this.props[aD]) || (nD ? this._setProp(aD, vD, !1) : this._deleteProp(aD, !1), cD = !0)
        })), cD && aD && this._crossTabFeatureFlagHandlers.forEach((DD => DD())), cD
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const DD = uv._get(this._name),
            ED = this._slotWriteState(us);
          let aD, cD = !1,
            mD = !1;
          if (DD !== ED.storageValue)
            if (Ga(DD)) ED.storageValue = null;
            else {
              if (aD = es(DD), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(aD), this._crossTabFeatureFlagIdentityMismatch) return !1;
              mD = this._mergeCrossTabFeatureFlagProperties(aD, us, !1), !this._splitStorage || Vs(this._partitionProps().main, aD) ? this._rememberCrossTabStorageFingerprint(aD, us, !0, DD) : ED.storageValue = DD, cD = !0
            } return this._splitStorage && Hn.forEach((DD => {
            const ED = uv._get(this._groupEntryName(DD)),
              kD = this._slotWriteState(DD),
              TD = aD || {},
              vD = cD && ys.some((ED => {
                var aD;
                return (null === (aD = qn(ED)) || void 0 === aD ? void 0 : aD.storageGroup) === DD && ED in TD
              }));
            if (ED === kD.storageValue && !vD) return;
            if (Ga(ED)) return kD.storageValue = null, kD.persisted = !1, void(vD && (mD = this._mergeCrossTabFeatureFlagProperties(TD, DD, !1) || mD));
            const nD = es(ED);
            mD = this._mergeCrossTabFeatureFlagProperties(nD, DD, !1) || mD, this._rememberCrossTabStorageFingerprint(nD, DD, !0, ED)
          })), mD
        } catch (cD) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(DD, ED) {
        this._pendingCrossTabFeatureFlagChanges.set(DD, ED);
        const aD = qn(DD);
        (null == aD ? void 0 : aD.volatile) || (this._slotWriteState((this._splitStorage ? null == aD ? void 0 : aD.storageGroup : void 0) || us).fingerprint = void 0, this._markGroupDirty(DD))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ys.forEach((DD => this._pendingCrossTabFeatureFlagChanges.set(DD, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const DD = uv._get(this._name),
            ED = es(DD);
          this._slotWriteState(us).storageValue = DD, ys.forEach((DD => {
            var aD;
            const cD = this._splitStorage ? null === (aD = qn(DD)) || void 0 === aD ? void 0 : aD.storageGroup : void 0,
              mD = cD ? uv._get(this._groupEntryName(cD)) : null;
            if (cD) {
              const DD = this._slotWriteState(cD);
              DD.storageValue = mD, DD.persisted = !Ga(mD)
            }
            const kD = cD && !Ga(mD) ? es(mD) : ED;
            DD in this.props ? this._markPendingCrossTabFeatureFlagChanges(DD, kD[DD], this.props[DD]) : DD in kD && this._setCrossTabFeatureFlagChangesPending(DD, !0)
          }))
        } catch (cD) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(DD, ED) {
        const aD = this._pendingCrossTabFeatureFlagChanges.get(DD);
        if (!aD) return ED;
        if (!0 === aD) return this.props[DD];
        if ("$active_feature_flags" === DD) {
          const cD = new Set(ba(ED) ? ED : []),
            mD = new Set(ba(this.props[DD]) ? this.props[DD] : []);
          return aD.forEach((DD => mD.has(DD) ? cD.add(DD) : cD.delete(DD))), Array.from(cD)
        }
        const cD = wa(ED) ? bm({}, ED) : {},
          mD = wa(this.props[DD]) ? this.props[DD] : {};
        return aD.forEach((DD => {
          DD in mD ? cD[DD] = mD[DD] : delete cD[DD]
        })), cD
      }
      _markPendingCrossTabFeatureFlagChanges(DD, ED, aD) {
        if (!Ss(DD)) return;
        const cD = this._pendingCrossTabFeatureFlagChanges.get(DD);
        if (!0 === cD) return;
        let mD = ED;
        if (this._splitStorageEligible) try {
          var kD;
          const ED = this._splitStorage ? null === (kD = qn(DD)) || void 0 === kD ? void 0 : kD.storageGroup : void 0,
            aD = ED ? this._groupEntryName(ED) : this._name;
          mD = es(uv._get(aD))[DD]
        } catch (DD) {}
        const TD = new Set(cD || []);
        if ("$active_feature_flags" === DD) {
          if (!Aa(ED) && !ba(ED) || !Aa(mD) && !ba(mD) || !ba(aD)) return void this._setCrossTabFeatureFlagChangesPending(DD, !0);
          const cD = new Set(ED || []),
            kD = new Set(mD || []),
            vD = new Set(aD);
          new Set([...cD, ...vD]).forEach((DD => {
            cD.has(DD) !== vD.has(DD) && TD.add(DD)
          })), TD.forEach((DD => {
            kD.has(DD) === vD.has(DD) && TD.delete(DD)
          }))
        } else {
          if (!wa(aD)) return void(Vs(mD, aD) ? this._pendingCrossTabFeatureFlagChanges.delete(DD) : this._setCrossTabFeatureFlagChangesPending(DD, !0));
          {
            if (!Aa(ED) && !wa(ED) || Aa(ED) && Ma(aD) && Aa(mD)) return void this._setCrossTabFeatureFlagChangesPending(DD, !0);
            const cD = wa(ED) ? ED : {},
              kD = wa(mD) ? mD : {};
            new Set([...Object.keys(cD), ...Object.keys(aD)]).forEach((DD => {
              DD in cD == DD in aD && Vs(cD[DD], aD[DD]) || TD.add(DD)
            })), TD.forEach((DD => {
              DD in kD == DD in aD && Vs(kD[DD], aD[DD]) && TD.delete(DD)
            }))
          }
        }
        TD.size ? this._setCrossTabFeatureFlagChangesPending(DD, TD) : this._pendingCrossTabFeatureFlagChanges.delete(DD)
      }
      _saveDebounceMs() {
        var DD;
        const ED = null === (DD = this._config) || void 0 === DD ? void 0 : DD.persistence_save_debounce_ms;
        return Ka(ED) && ED > 0 ? ED : 0
      }
      _rememberCurrentCookieProperties(DD) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (DD) try {
            const ED = Vv(DD, this._config.cookie_persisted_properties || []),
              aD = bv(ED, this._config.cookie_persisted_properties || []),
              cD = JSON.stringify(ED) + "|" + JSON.stringify(aD),
              mD = sv._get(this._name) || void 0;
            mD && wv(this._name, mD) === cD && (this._lastSeenCookiePropertiesFingerprint = cD, this._lastSeenMainCookieValue = mD)
          } catch (DD) {} else try {
            const DD = sv._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = DD ? wv(this._name, DD) : void 0, this._lastSeenMainCookieValue = DD
          } catch (DD) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(DD) {
        let ED, aD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !aD || this._cookieSyncSuppressed || !DD.cookieWinsOnConflict || "localstorage+cookie" !== DD.persistence.toLowerCase()) return !1;
        try {
          ED = sv._get(this._name) || void 0
        } catch (DD) {}
        if (!ED || ED === this._lastSeenMainCookieValue) return !1;
        const cD = wv(this._name, ED);
        let mD;
        try {
          mD = jv(JSON.parse(ED))
        } catch (DD) {
          return !1
        }
        if ((sv._get(this._name) || void 0) !== ED) return !1;
        this._lastSeenCookiePropertiesFingerprint = cD, this._lastSeenMainCookieValue = ED;
        const kD = Wv(this._name, ED),
          TD = [...Sv, ...kD.properties],
          yD = {};
        if (Object.keys(mD).forEach((DD => {
            const ED = mD[DD];
            (Aa(ED) || Ga(ED) || "" === ED || "$user_state" === DD && "anonymous" !== ED && "identified" !== ED) && (yD[DD] = !0, delete mD[DD])
          })), Ma(mD)) return !1;
        const VD = "distinct_id" in mD || "anonymous" === mD.$user_state || "identified" === mD.$user_state,
          bD = this.props,
          WD = bD[AD],
          wD = bD[eE],
          MD = zT({}, bD);
        [...Sv, ...DD.cookie_persisted_properties || []].forEach((DD => {
          if (-1 !== TD.indexOf(DD) && !(DD in mD) && !yD[DD] && (VD || "distinct_id" !== DD && "$user_state" !== DD)) {
            const ED = MD[DD];
            (kD.isValid || -1 === Sv.indexOf(DD) || !1 !== ED && 0 !== ED) && delete MD[DD]
          }
        })), this.props = zT(MD, mD), ys.forEach((DD => {
          const ED = DD in this.props;
          DD in bD === ED && Vs(bD[DD], this.props[DD]) || (ED ? this._markPendingCrossTabFeatureFlagChanges(DD, bD[DD], this.props[DD]) : this._setCrossTabFeatureFlagChangesPending(DD, !0))
        })), !VD || "$user_state" in mD || "$user_state" in this.props || this._setProp(eE, iE);
        const PD = this.props[AD],
          ND = this.props[eE];
        return !VD || PD === WD && ND === wD || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Nv._set(ss(this._name), !0), this._deleteProp(FD), this._deleteProp(vD), this._deleteProp(SD), this._deleteProp(nD), this._deleteProp(eD), this._deleteProp(uD), this._deleteProp(ID), this._deleteProp(sD), this._deleteProp(jD), "anonymous" !== ND || "identified" !== wD && "anonymous" !== mD.$user_state && (Aa(WD) || PD === WD) || (bs(this.props, mD), this._deleteProp(CD)), "identified" === ND ? this.props.$user_id = PD : delete this.props.$user_id, this._deleteProp(GD)), !0
      }
      consumeCookieIdentityChange() {
        const DD = ss(this._name),
          ED = this._cookieIdentityChangePending || !!Nv._get(DD);
        return this._cookieIdentityChangePending = !1, ED && Nv._remove(DD), ED
      }
      _beginCookieSyncSuppression() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !DD || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Aa(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[us], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          DD ? this._publishSuppressedCookieSnapshot() : Aa(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(DD) {
        -1 === ns.indexOf(DD.persistence.toLowerCase()) && (oT.critical("Unknown persistence type " + DD.persistence + "; falling back to localStorage+cookie"), DD.persistence = "localStorage+cookie");
        const ED = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const cD = [...Sv, ...DD];
          return bm(bm({}, uv), {}, {
            _parse(DD) {
              try {
                let kD, TD = {};
                try {
                  kD = sv._get(DD) || void 0, TD = kD ? jv(JSON.parse(kD)) : {}
                } catch (DD) {}
                const vD = JSON.parse(uv._get(DD) || "{}");
                let nD;
                if (ED) {
                  const ED = Wv(DD, kD),
                    aD = [...Sv, ...ED.properties],
                    sD = {};
                  Object.keys(TD).forEach((DD => {
                    const ED = TD[DD];
                    Ga(ED) || "" === ED || "$user_state" === DD && "anonymous" !== ED && "identified" !== ED || (sD[DD] = ED)
                  }));
                  const ID = "distinct_id" in sD || "anonymous" === sD.$user_state || "identified" === sD.$user_state;
                  if (Object.keys(sD).length > 0) {
                    var mD;
                    const DD = vD[AD],
                      kD = null !== (mD = vD.$user_state) && void 0 !== mD ? mD : iE;
                    cD.forEach((DD => {
                      if (-1 !== aD.indexOf(DD) && !(DD in TD) && (ID || "distinct_id" !== DD && "$user_state" !== DD)) {
                        const aD = vD[DD];
                        (ED.isValid || -1 === Sv.indexOf(DD) || !1 !== aD && 0 !== aD) && delete vD[DD]
                      }
                    })), !ID || "$user_state" in TD || "$user_state" in vD || (vD[eE] = iE), !ID || ("distinct_id" in sD ? sD[AD] : vD[AD]) === DD && ("$user_state" in sD ? sD[eE] : vD[eE]) === kD || (yv.forEach((DD => delete vD[DD])), "identified" === sD.$user_state && "distinct_id" in sD ? vD.$user_id = sD[AD] : delete vD.$user_id, "identified" !== sD.$user_state && (delete vD[kE], delete vD[CD]), delete vD.__alias)
                  }
                  nD = zT(vD, sD)
                } else nD = zT(TD, vD);
                return aD() || uv._set(DD, nD), nD
              } catch (DD) {}
              return null
            },
            _set(aD, cD, mD, kD, TD, vD) {
              const nD = uv._set(aD, cD, void 0, void 0, vD);
              try {
                const sD = Vv(cD, DD);
                if (Object.keys(sD).length) {
                  if (ED) {
                    const ED = Cv(aD),
                      ID = bv(sD, DD);
                    if (sv._set(ED, ID, mD, kD, TD, vD), sv._get(ED) !== JSON.stringify(ID)) {
                      sv._remove(ED, kD);
                      const DD = Vv(cD);
                      return sv._set(aD, DD, mD, kD, TD, vD), nD
                    }
                  }
                  sv._set(aD, sD, mD, kD, TD, vD)
                }
              } catch (DD) {
                uv._error(DD)
              }
              return nD
            },
            _remove(DD, ED) {
              try {
                null == gE || gE.localStorage.removeItem(DD), sv._remove(DD, ED), sv._remove(Cv(DD), ED)
              } catch (DD) {
                uv._error(DD)
              }
            }
          })
        }(DD.cookie_persisted_properties || [], DD.cookieWinsOnConflict, (() => !!this._disabled));
        let aD, cD = !1,
          mD = !1;
        const kD = DD.persistence.toLowerCase();
        return "localstorage" === kD && uv._is_supported() ? (aD = uv, mD = !0) : "localstorage+cookie" === kD && ED._is_supported() ? (aD = ED, mD = !0, cD = !0) : "sessionstorage" === kD && Nv._is_supported() ? aD = Nv : "memory" === kD ? aD = Av : "cookie" === kD && sv._is_supported() ? (aD = sv, cD = !0) : ED._is_supported() ? (aD = ED, mD = !0, cD = !0) : sv._is_supported() ? (aD = sv, cD = !0) : aD = Av, this._splitStorageEligible = mD, this._storesIdentityInCookie = cD, aD
      }
      _groupEntryName(DD) {
        return `${this._name}__${DD}`
      }
      _resolveSplitStorage(DD) {
        return this._splitStorageEligible && !!DD.split_storage
      }
      properties() {
        const DD = {};
        return iT(this.props, ((ED, aD) => {
          const cD = qn(aD);
          if (!cD || "event" === cD.exposure) {
            var mD;
            if (null == cD || null === (mD = cD.shouldSkipFromEventProperties) || void 0 === mD ? void 0 : mD.call(cD, ED)) return;
            DD[aD] = ED
          }
        })), DD
      }
      load() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !DD) return;
        const ED = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          aD = ED ? uv._parse(this._name) : null;
        let cD = {};
        if (ED) try {
          cD = jv(sv._parse(this._name)), iT(cD, ((DD, ED) => {
            (Aa(DD) || Ga(DD) || "" === DD) && delete cD[ED]
          }))
        } catch (DD) {}
        const mD = this.naD._parse(this._name);
        if (mD && (this.props = zT({}, mD)), this._splitStorage && this._loadGroupEntries(), ED && mD) {
          var kD, TD;
          const DD = null == aD ? void 0 : aD[AD],
            ED = null !== (kD = null == aD ? void 0 : aD.$user_state) && void 0 !== kD ? kD : iE,
            vD = mD[AD],
            nD = null !== (TD = mD.$user_state) && void 0 !== TD ? TD : iE;
          if (vD !== DD || nD !== ED) {
            this._cookieIdentityChangePending = !0, this._disabled || Nv._set(ss(this._name), !0);
            const aD = zT({}, this.props);
            yv.forEach((DD => delete aD[DD])), "anonymous" !== nD || "identified" !== ED && "anonymous" !== cD.$user_state && (Aa(DD) || vD === DD) || (bs(aD, cD), delete aD[CD]), this.props = aD;
            const mD = new Set;
            yv.forEach((DD => {
              var ED;
              const aD = null === (ED = qn(DD)) || void 0 === ED ? void 0 : ED.storageGroup;
              aD && mD.add(aD)
            })), mD.forEach((DD => {
              if (this._disabled) return;
              const ED = {};
              iT(this.props, ((aD, cD) => {
                var mD;
                (null === (mD = qn(cD)) || void 0 === mD ? void 0 : mD.storageGroup) === DD && (ED[cD] = aD)
              })), Ma(ED) ? (uv._remove(this._groupEntryName(DD)), this._slotState[DD] = {}) : uv._set(this._groupEntryName(DD), ED) && (this._slotState[DD] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(ED, DD)
              })
            }))
          }
        }
        Nv._get(ss(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const DD of Hn) {
          const ED = uv._parse(this._groupEntryName(DD));
          if (ED && !Ma(ED)) {
            const aD = this._slotWriteState(DD);
            aD.persisted = !0, this._mainCarriesGroupKey(DD) || (aD.fingerprint = this._entryFingerprint(ED, DD)), this._groupEntryIsStale(DD, ED) || zT(this.props, ED)
          }
        }
      }
      _mainCarriesGroupKey(DD) {
        return Object.keys(this.props).some((ED => {
          var aD;
          return (null === (aD = qn(ED)) || void 0 === aD ? void 0 : aD.storageGroup) === DD
        }))
      }
      _groupEntryIsStale(DD, ED) {
        const aD = vs[DD];
        if (!aD) return !1;
        const cD = ED[aD],
          mD = this.props[aD];
        return Ka(cD) && Ka(mD) && mD > cD
      }
      refreshKey(DD) {
        var ED;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(DD)) return;
        const aD = this._splitStorage ? null === (ED = qn(DD)) || void 0 === ED ? void 0 : ED.storageGroup : void 0,
          cD = aD ? uv._parse(this._groupEntryName(aD)) : this.naD._parse(this._name);
        if (cD && DD in cD) this._setProp(DD, cD[DD], !1);
        else {
          if (aD) {
            const ED = this.naD._parse(this._name);
            if (ED && DD in ED) return void this._setProp(DD, ED[DD], !1)
          }
          this._deleteProp(DD, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const DD = this._saveDebounceMs();
        DD > 0 ? Aa(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), DD)) : this._writeNow()
      }
      flush() {
        Aa(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !DD) return;
        DD || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Cs.forEach((DD => this.refreshKey(DD))));
        const ED = !DD && !this._storageMigrationInProgress;
        ED || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const aD = !!ED && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && oT.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(aD && this._crossTabFeatureFlagHandlers.forEach((DD => DD())));
        const cD = this._writeEntry(this.naD, this._name, this.props, us);
        "written" === cD && this._rememberCurrentCookieProperties(this.props), "failed" !== cD && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), aD && this._crossTabFeatureFlagHandlers.forEach((DD => DD()))
      }
      _writeNowSplit() {
        const {
          main: DD,
          groups: ED
        } = this._partitionProps(), aD = this._writeEntry(this.naD, this._name, DD, us);
        "written" === aD && this._rememberCurrentCookieProperties(DD), "failed" !== aD && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ys.forEach((DD => {
          var ED;
          (null === (ED = qn(DD)) || void 0 === ED ? void 0 : ED.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(DD)
        })));
        for (const mD of Hn) {
          var cD;
          const DD = ED[mD];
          if (Ma(DD) && !(null === (cD = this._slotState[mD]) || void 0 === cD ? void 0 : cD.persisted)) {
            ys.forEach((DD => {
              var ED;
              (null === (ED = qn(DD)) || void 0 === ED ? void 0 : ED.storageGroup) === mD && this._pendingCrossTabFeatureFlagChanges.delete(DD)
            }));
            continue
          }
          const aD = this._writeEntry(uv, this._groupEntryName(mD), DD, mD);
          "failed" !== aD && ys.forEach((DD => {
            const ED = qn(DD);
            (null == ED ? void 0 : ED.storageGroup) !== mD || "written" !== aD && ED.volatile || this._pendingCrossTabFeatureFlagChanges.delete(DD)
          }))
        }
      }
      _partitionProps() {
        const DD = {},
          ED = {
            flags: {},
            surveys: {}
          };
        return iT(this.props, ((aD, cD) => {
          var mD;
          const kD = null === (mD = qn(cD)) || void 0 === mD ? void 0 : mD.storageGroup;
          kD ? ED[kD][cD] = aD : DD[cD] = aD
        })), {
          main: DD,
          groups: ED
        }
      }
      _entryFingerprint(DD, ED) {
        if (ED === us) return JSON.stringify(DD) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const aD = {};
        return iT(DD, ((DD, ED) => {
          var cD;
          aD[ED] = (null === (cD = qn(ED)) || void 0 === cD ? void 0 : cD.volatile) ? "__volatile__" : DD
        })), JSON.stringify(aD)
      }
      _writeEntry(DD, ED, aD, cD) {
        const mD = this._slotWriteState(cD);
        if (cD !== us && !mD.nH && !Aa(mD.fingerprint)) return "skipped";
        let kD;
        try {
          if (kD = this._entryFingerprint(aD, cD), kD === mD.fingerprint) return mD.nH = !1, "skipped"
        } catch (DD) {
          kD = void 0
        }
        return DD._set(ED, aD, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (mD.nH = !1, cD !== us && (mD.persisted = !0), Aa(kD) || (mD.fingerprint = kD), this._splitStorageEligible && (mD.storageValue = uv._get(ED)), "written") : (this._config.debug && oT.warn(`failed to persist storage entry "${ED}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: DD = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Aa(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.naD._remove(this._name, !1), this.naD._remove(this._name, !0), !DD && this._ownsSplitStorage)
          for (const ED of Hn) uv._remove(this._groupEntryName(ED));
        DD ? delete this._slotState[us] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(DD, ED, aD) {
        if (wa(DD)) {
          this.syncCookieProperties(), Aa(ED) && (ED = "None"), this._expire_days = Aa(aD) ? this._default_expiry : aD;
          let cD = !1;
          if (iT(DD, ((DD, aD) => {
              this.props.hasOwnProperty(aD) && this.props[aD] !== ED || (this._setProp(aD, DD), cD = !0)
            })), cD) return this.save(), !0
        }
        return !1
      }
      register(DD, ED) {
        if (wa(DD)) {
          this.syncCookieProperties(), this._expire_days = Aa(ED) ? this._default_expiry : ED;
          let aD = !1;
          if (iT(DD, ((ED, cD) => {
              DD.hasOwnProperty(cD) && (this.props[cD] !== ED || wa(ED) || ba(ED)) && (this._setProp(cD, ED), aD = !0)
            })), aD) return this.save(), !0
        }
        return !1
      }
      unregister(DD) {
        this.syncCookieProperties();
        const ED = "string" == typeof DD ? [DD] : DD;
        let aD = !1;
        for (const cD of ED) cD in this.props && (this._deleteProp(cD), aD = !0);
        aD && this.save()
      }
      update_campaign_params() {
        const DD = null == dE ? void 0 : dE.URL;
        if (DD === this._campaign_params_url) return;
        const ED = Zn(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          aD = !Ma(hT(ED));
        return aD && this.register(ED), this._campaign_params_url = DD, aD ? ED : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const DD = null == dE ? void 0 : dE.referrer;
          return DD ? dn(DD) : {}
        }())
      }
      update_referrer_info() {
        var DD;
        this.register_once({
          $referrer: cs(),
          $referring_domain: (null == dE ? void 0 : dE.referrer) && (null === (DD = xn(dE.referrer)) || void 0 === DD ? void 0 : DD.host) || as
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const DD = ms(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [AE]: this._storesIdentityInCookie ? {
            r: Is(DD.r),
            u: DD.u ? Is(DD.u) : void 0
          } : DD
        }, void 0)
      }
      get_initial_props() {
        const DD = {};
        iT([ME, wE], (ED => {
          const aD = this.props[ED];
          aD && iT(aD, (function(ED, aD) {
            DD["$initial_" + Ca(aD)] = ED
          }))
        }));
        const ED = this.props[AE];
        if (ED) {
          const aD = function(DD) {
            const ED = ks(DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              aD = {};
            return iT(ED, (function(DD, ED) {
              aD[`$initial_${Ca(ED)}`] = DD
            })), aD
          }(ED, this._config.disable_capture_url_hashes);
          zT(DD, aD)
        }
        return DD
      }
      safe_merge(DD) {
        return iT(this.props, (function(ED, aD) {
          aD in DD || (DD[aD] = ED)
        })), DD
      }
      update_config(DD, ED, aD) {
        const cD = DD.persistence !== ED.persistence,
          mD = !((DD, ED) => {
            if (DD.length !== ED.length) return !1;
            const aD = [...DD].sort(),
              cD = [...ED].sort();
            return aD.every(((DD, ED) => DD === cD[ED]))
          })(DD.cookie_persisted_properties || [], ED.cookie_persisted_properties || []),
          kD = cD || mD,
          TD = DD.cookieWinsOnConflict !== ED.cookieWinsOnConflict,
          vD = DD.disable_persistence || !!aD,
          nD = !!this._disabled && !vD;
        vD || this._syncCookieProperties(ED, nD), this._config = DD, !vD && (cD || mD || TD) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(bm(bm({}, DD), {}, {
          cookie_persisted_properties: ED.cookie_persisted_properties
        }), nD));
        const sD = kD || TD ? this._buildStorage(DD) : this.naD;
        this._truncateExistingPersonInfoForCookie();
        const ID = this._resolveSplitStorage(DD),
          uD = kD || ID !== this._splitStorage,
          yD = !vD && (uD || DD.cross_subdomain_cookie !== this._cross_subdomain || DD.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(nD);
        this._storageMigrationInProgress = uD;
        try {
          if (this._default_expiry = this._expire_days = DD.cookie_expiration, this.set_disabled(vD), this.set_cross_subdomain(DD.cross_subdomain_cookie), this.set_secure(DD.secure_cookie), uD) {
            const DD = this.props;
            this.clear(), this.naD = sD, this._splitStorage = ID, this.props = DD, this.save()
          } else TD && (this.naD = sD, vD || (delete this._slotState[us], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, yD && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const DD = this.props[AE];
        if (!this._storesIdentityInCookie || !wa(DD) || "string" != typeof DD.r) return;
        const ED = Is(DD.r),
          aD = "string" == typeof DD.u ? Is(DD.u) : DD.u;
        ED === DD.r && aD === DD.u || this._setProp(AE, bm(bm({}, DD), {}, {
          r: ED,
          u: aD
        }))
      }
      set_disabled(DD) {
        this._disabled = DD, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(DD) {
        DD !== this._cross_subdomain && (this._cross_subdomain = DD, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(DD) {
        DD !== this._secure && (this._secure = DD, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(DD, ED) {
        const aD = this.props.__timers || {};
        aD[DD] = ED, this._setProp(qD, aD), this.save()
      }
      remove_event_timer(DD) {
        const ED = this.props.__timers || {},
          aD = ED[DD];
        return Aa(aD) || (delete ED[DD], this._setProp(qD, ED), this.save()), aD
      }
      get_property(DD) {
        return this.props[DD]
      }
      set_property(DD, ED) {
        this._setProp(DD, ED), this.save()
      }
      _setProp(DD, ED) {
        let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var cD;
        const mD = this.props[DD];
        this.props[DD] = ED, aD && ("distinct_id" !== DD && "$user_state" !== DD || mD === ED || (this._localIdentityChangePending = !0), Fs(DD) && !Vs(mD, ED) && this._metaIdentifierChangePending.add(DD), this._markPendingCrossTabFeatureFlagChanges(DD, mD, ED), (null === (cD = qn(DD)) || void 0 === cD ? void 0 : cD.volatile) || this._markGroupDirty(DD))
      }
      _deleteProp(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[DD], ED && (Ss(DD) && this._setCrossTabFeatureFlagChangesPending(DD, !0), Fs(DD) && this._metaIdentifierChangePending.add(DD), this._markGroupDirty(DD))
      }
      _markGroupDirty(DD) {
        var ED;
        const aD = null === (ED = qn(DD)) || void 0 === ED ? void 0 : ED.storageGroup;
        aD && (this._slotWriteState(aD).nH = !0)
      }
      _slotWriteState(DD) {
        return this._slotState[DD] || (this._slotState[DD] = {})
      }
    };
    const ws = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Ms = "events",
      As = "cancelEvents",
      Ps = "popover",
      Ns = "api",
      Gs = "widget",
      ts = "survey shown",
      Ks = "survey dismissed",
      Hs = "survey sent",
      Qs = "$survey_id",
      rs = "$survey_iteration",
      qs = "$survey_last_seen_date",
      Bs = "popover",
      Rs = "inline";

    function Xs(DD) {
      let ED = !0;
      return {
        dispose() {
          if (ED) {
            ED = !1;
            const aD = DD();
            aD && Wa(aD.then) && aD.then(void 0, (() => {}))
          }
        }
      }
    }
    const os = "product tour shown",
      Ls = "$product_tour_last_seen_date",
      xs = "$product_tour_type",
      zs = LT("[RateLimiter]");
    var fs = class {
      constructor(DD) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = DD => {
          const ED = DD.text;
          if (ED && ED.length) try {
            (JSON.parse(ED).quota_limited || []).forEach((DD => {
              zs.info(`${DD||"events"} is quota limited.`), this.serverLimits[DD] = (new Date).getTime() + 6e4
            }))
          } catch (DD) {
            return void zs.warn(`could not rate limit - continuing. Error: "${null==DD?void 0:DD.message}"`, {
              text: ED
            })
          }
        }, this.instance = DD, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var DD;
        return (null === (DD = this.instance.config.rate_limiting) || void 0 === DD ? void 0 : DD.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var DD;
        return Math.max((null === (DD = this.instance.config.rate_limiting) || void 0 === DD ? void 0 : DD.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var ED, aD, cD;
        const {
          captureEventsBurstLimit: mD,
          captureEventsPerSecond: kD
        } = this, TD = (new Date).getTime(), vD = null !== (ED = null === (aD = this.instance.persistence) || void 0 === aD ? void 0 : aD.get_property("$capture_rate_limit")) && void 0 !== ED ? ED : {
          tokens: mD,
          last: TD
        };
        vD.tokens += (TD - vD.last) / 1e3 * kD, vD.last = TD, vD.tokens > mD && (vD.tokens = mD);
        const nD = 1 > vD.tokens;
        if (nD || DD || (vD.tokens = Math.max(0, vD.tokens - 1)), nD && !DD) {
          const DD = (Ka(vD.dropped) ? vD.dropped : 0) + 1;
          vD.dropped = DD, !this.lastEventRateLimited && this._captureWarning(DD) && (vD.dropped = 0)
        }
        return this.lastEventRateLimited = nD, null === (cD = this.instance.persistence) || void 0 === cD || cD.set_property("$capture_rate_limit", vD), {
          isRateLimited: nD,
          remainingTokens: vD.tokens
        }
      }
      _isPropertyAllowed(DD) {
        const ED = this.instance.config.property_denylist;
        return !ba(ED) || !ED.includes(DD)
      }
      _triggeringPage() {
        var DD;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Da ? void 0 : Da.pathname)) return `${null!==(DD=Da.origin)&&void 0!==DD?DD:""}${Da.pathname}`
      }
      _captureWarning(DD) {
        var ED, aD;
        const {
          captureEventsBurstLimit: cD,
          captureEventsPerSecond: mD
        } = this, kD = this._triggeringPage(), TD = this._isPropertyAllowed("$session_id") ? null === (ED = (aD = this.instance).get_session_id) || void 0 === ED ? void 0 : ED.call(aD) : void 0, vD = [`${DD} event(s) dropped since the last warning`, kD ? `triggered on ${kD}` : void 0, TD ? `session ${TD}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${vD}. Config is set to ${mD} events per second and ${cD} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(DD) {
        const ED = this.serverLimits[DD || "events"] || !1;
        return !1 !== ED && (new Date).getTime() < ED
      }
    };
    const ls = LT("[RemoteConfig]");
    var hs = class {
      constructor(DD) {
        this._instance = DD
      }
      get remoteConfig() {
        var DD;
        return null === (DD = va._POSTHOG_REMOTE_CONFIG) || void 0 === DD || null === (DD = DD[this._instance.config.token]) || void 0 === DD ? void 0 : DD.config
      }
      _loadRemoteConfigJs(DD) {
        var ED, aD, cD;
        (null === (ED = va.__PosthogExtensions__) || void 0 === ED ? void 0 : ED.loadExternalDependency) ? null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (cD = aD.loadExternalDependency) || void 0 === cD || cD.call(aD, this._instance, "remote-config", (() => DD(this.remoteConfig))): DD()
      }
      _loadRemoteConfigJSON(DD) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: DD
        })
      }
      load() {
        try {
          if (this.remoteConfig) return ls.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void ls.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((DD => {
            if (!DD) return ls.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((DD => {
              this._onRemoteConfig(DD.json, DD)
            }));
            this._onRemoteConfig(DD)
          }))
        } catch (cD) {
          ls.error("Error loading remote config", cD), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(DD, ED) {
        !DD && ED && (0 === ED.statusCode ? ED.error || ls.warn("Failed to fetch remote config from PostHog.") : ls.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(DD ? {
            ok: !0,
            config: DD
          } : {
            ok: !1
          })
        } catch (DD) {
          ls.error("Error applying remote config", DD)
        }
        if (!1 !== (null == DD ? void 0 : DD.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var aD;
          null === (aD = this._instance.featureFlags) || void 0 === aD || aD.ensureFlagsLoaded()
        } catch (DD) {
          ls.error("Error loading feature flags", DD)
        }
      }
    };
    var Ys = Uint8Array,
      Us = Uint16Array,
      ps = Uint32Array,
      gs = new Ys([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Zs = new Ys([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Os = new Ys([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      ds = function(DD, ED) {
        for (var aD = new Us(31), cD = 0; 31 > cD; ++cD) aD[cD] = ED += 1 << DD[cD - 1];
        var mD = new ps(aD[30]);
        for (cD = 1; 30 > cD; ++cD)
          for (var kD = aD[cD]; aD[cD + 1] > kD; ++kD) mD[kD] = kD - aD[cD] << 5 | cD;
        return [aD, mD]
      },
      DI = ds(gs, 2),
      EI = DI[1];
    DI[0][28] = 258, EI[258] = 28;
    for (var aI = ds(Zs, 0)[1], cI = new Us(32768), mI = 0; 32768 > mI; ++mI) {
      var kI = (43690 & mI) >>> 1 | (21845 & mI) << 1;
      cI[mI] = ((65280 & (kI = (61680 & (kI = (52428 & kI) >>> 2 | (13107 & kI) << 2)) >>> 4 | (3855 & kI) << 4)) >>> 8 | (255 & kI) << 8) >>> 1
    }
    var TI = function(DD, ED, aD) {
        for (var cD = DD.length, mD = 0, kD = new Us(ED); cD > mD; ++mD) ++kD[DD[mD] - 1];
        var TD, vD = new Us(ED);
        for (mD = 0; ED > mD; ++mD) vD[mD] = vD[mD - 1] + kD[mD - 1] << 1;
        if (aD) {
          TD = new Us(1 << ED);
          var nD = 15 - ED;
          for (mD = 0; cD > mD; ++mD)
            if (DD[mD])
              for (var sD = mD << 4 | DD[mD], ID = ED - DD[mD], uD = vD[DD[mD] - 1]++ << ID, yD = uD | (1 << ID) - 1; yD >= uD; ++uD) TD[cI[uD] >>> nD] = sD
        } else
          for (TD = new Us(cD), mD = 0; cD > mD; ++mD) TD[mD] = cI[vD[DD[mD] - 1]++] >>> 15 - DD[mD];
        return TD
      },
      vI = new Ys(288);
    for (mI = 0; 144 > mI; ++mI) vI[mI] = 8;
    for (mI = 144; 256 > mI; ++mI) vI[mI] = 9;
    for (mI = 256; 280 > mI; ++mI) vI[mI] = 7;
    for (mI = 280; 288 > mI; ++mI) vI[mI] = 8;
    var nI = new Ys(32);
    for (mI = 0; 32 > mI; ++mI) nI[mI] = 5;
    var sI = TI(vI, 9, 0),
      II = TI(nI, 5, 0),
      uI = function(DD) {
        return (DD / 8 | 0) + (7 & DD && 1)
      },
      yI = function(DD, ED, aD) {
        (null == ED || 0 > ED) && (ED = 0), (null == aD || aD > DD.length) && (aD = DD.length);
        var cD = new(DD instanceof Us ? Us : DD instanceof ps ? ps : Ys)(aD - ED);
        return cD.set(DD.subarray(ED, aD)), cD
      },
      SI = function(DD, ED, aD) {
        var cD = ED / 8 | 0;
        DD[cD] |= aD <<= 7 & ED, DD[cD + 1] |= aD >>> 8
      },
      CI = function(DD, ED, aD) {
        var cD = ED / 8 | 0;
        DD[cD] |= aD <<= 7 & ED, DD[cD + 1] |= aD >>> 8, DD[cD + 2] |= aD >>> 16
      },
      FI = function(DD, ED) {
        for (var aD = [], cD = 0; DD.length > cD; ++cD) DD[cD] && aD.push({
          s: cD,
          f: DD[cD]
        });
        var mD = aD.length,
          kD = aD.slice();
        if (!mD) return [new Ys(0), 0];
        if (1 == mD) {
          var TD = new Ys(aD[0].s + 1);
          return TD[aD[0].s] = 1, [TD, 1]
        }
        aD.sort((function(DD, ED) {
          return DD.f - ED.f
        })), aD.push({
          s: -1,
          f: 25001
        });
        var vD = aD[0],
          nD = aD[1],
          sD = 0,
          ID = 1,
          uD = 2;
        for (aD[0] = {
            s: -1,
            f: vD.f + nD.f,
            l: vD,
            r: nD
          }; ID != mD - 1;) vD = aD[aD[uD].f > aD[sD].f ? sD++ : uD++], nD = aD[sD != ID && aD[uD].f > aD[sD].f ? sD++ : uD++], aD[ID++] = {
          s: -1,
          f: vD.f + nD.f,
          l: vD,
          r: nD
        };
        var yD = kD[0].s;
        for (cD = 1; mD > cD; ++cD) kD[cD].s > yD && (yD = kD[cD].s);
        var SD = new Us(yD + 1),
          CD = jI(aD[ID - 1], SD, 0);
        if (CD > ED) {
          cD = 0;
          var FD = 0,
            jD = CD - ED,
            VD = 1 << jD;
          for (kD.sort((function(DD, ED) {
              return SD[ED.s] - SD[DD.s] || DD.f - ED.f
            })); mD > cD; ++cD) {
            var eD = kD[cD].s;
            if (ED >= SD[eD]) break;
            FD += VD - (1 << CD - SD[eD]), SD[eD] = ED
          }
          for (FD >>>= jD; FD > 0;) {
            var bD = kD[cD].s;
            ED > SD[bD] ? FD -= 1 << ED - SD[bD]++ - 1 : ++cD
          }
          for (; cD >= 0 && FD; --cD) {
            var WD = kD[cD].s;
            SD[WD] == ED && (--SD[WD], ++FD)
          }
          CD = ED
        }
        return [new Ys(SD), CD]
      },
      jI = function(DD, ED, aD) {
        return -1 == DD.s ? Math.max(jI(DD.l, ED, aD + 1), jI(DD.r, ED, aD + 1)) : ED[DD.s] = aD
      },
      VI = function(DD) {
        for (var ED = DD.length; ED && !DD[--ED];);
        for (var aD = new Us(++ED), cD = 0, mD = DD[0], kD = 1, TD = function(DD) {
            aD[cD++] = DD
          }, vD = 1; ED >= vD; ++vD)
          if (DD[vD] == mD && vD != ED) ++kD;
          else {
            if (!mD && kD > 2) {
              for (; kD > 138; kD -= 138) TD(32754);
              kD > 2 && (TD(kD > 10 ? kD - 11 << 5 | 28690 : kD - 3 << 5 | 12305), kD = 0)
            } else if (kD > 3) {
              for (TD(mD), --kD; kD > 6; kD -= 6) TD(8304);
              kD > 2 && (TD(kD - 3 << 5 | 8208), kD = 0)
            }
            for (; kD--;) TD(mD);
            kD = 1, mD = DD[vD]
          } return [aD.subarray(0, cD), ED]
      },
      eI = function(DD, ED) {
        for (var aD = 0, cD = 0; ED.length > cD; ++cD) aD += DD[cD] * ED[cD];
        return aD
      },
      bI = function(DD, ED, aD) {
        var cD = aD.length,
          mD = uI(ED + 2);
        DD[mD] = 255 & cD, DD[mD + 1] = cD >>> 8, DD[mD + 2] = 255 ^ DD[mD], DD[mD + 3] = 255 ^ DD[mD + 1];
        for (var kD = 0; cD > kD; ++kD) DD[mD + kD + 4] = aD[kD];
        return 8 * (mD + 4 + cD)
      },
      WI = function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
        SI(ED, ID++, aD), ++mD[256];
        for (var uD = FI(mD, 15), yD = uD[0], SD = uD[1], CD = FI(kD, 15), FD = CD[0], jD = CD[1], VD = VI(yD), eD = VD[0], bD = VD[1], WD = VI(FD), wD = WD[0], MD = WD[1], AD = new Us(19), PD = 0; eD.length > PD; ++PD) AD[31 & eD[PD]]++;
        for (PD = 0; wD.length > PD; ++PD) AD[31 & wD[PD]]++;
        for (var ND = FI(AD, 7), GD = ND[0], tD = ND[1], KD = 19; KD > 4 && !GD[Os[KD - 1]]; --KD);
        var HD, QD, rD, qD, BD = sD + 5 << 3,
          JD = eI(mD, vI) + eI(kD, nI) + TD,
          RD = eI(mD, yD) + eI(kD, FD) + TD + 14 + 3 * KD + eI(AD, GD) + (2 * AD[16] + 3 * AD[17] + 7 * AD[18]);
        if (JD >= BD && RD >= BD) return bI(ED, ID, DD.subarray(nD, nD + sD));
        if (SI(ED, ID, 1 + (JD > RD)), ID += 2, JD > RD) {
          HD = TI(yD, SD, 0), QD = yD, rD = TI(FD, jD, 0), qD = FD;
          var XD = TI(GD, tD, 0);
          for (SI(ED, ID, bD - 257), SI(ED, ID + 5, MD - 1), SI(ED, ID + 10, KD - 4), ID += 14, PD = 0; KD > PD; ++PD) SI(ED, ID + 3 * PD, GD[Os[PD]]);
          ID += 3 * KD;
          for (var oD = [eD, wD], LD = 0; 2 > LD; ++LD) {
            var xD = oD[LD];
            for (PD = 0; xD.length > PD; ++PD) SI(ED, ID, XD[iD = 31 & xD[PD]]), ID += GD[iD], iD > 15 && (SI(ED, ID, xD[PD] >>> 5 & 127), ID += xD[PD] >>> 12)
          }
        } else HD = sI, QD = vI, rD = II, qD = nI;
        for (PD = 0; vD > PD; ++PD)
          if (cD[PD] > 255) {
            var iD;
            CI(ED, ID, HD[257 + (iD = cD[PD] >>> 18 & 31)]), ID += QD[iD + 257], iD > 7 && (SI(ED, ID, cD[PD] >>> 23 & 31), ID += gs[iD]);
            var zD = 31 & cD[PD];
            CI(ED, ID, rD[zD]), ID += qD[zD], zD > 3 && (CI(ED, ID, cD[PD] >>> 5 & 8191), ID += Zs[zD])
          } else CI(ED, ID, HD[cD[PD]]), ID += QD[cD[PD]];
        return CI(ED, ID, HD[256]), ID + QD[256]
      },
      wI = new ps([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      MI = (new Ys(0), function() {
        for (var DD = new ps(256), ED = 0; 256 > ED; ++ED) {
          for (var aD = ED, cD = 9; --cD;) aD = (1 & aD && 3988292384) ^ aD >>> 1;
          DD[ED] = aD
        }
        return DD
      }()),
      AI = function(DD, ED, aD) {
        for (; aD; ++ED) DD[ED] = aD, aD >>>= 8
      };
    const PI = !!aa || !!Ea,
      NI = new WeakMap,
      GI = "text/plain";
    let tI = 0,
      KI = !1;
    const HI = (DD, ED) => {
        const [aD, cD] = DD.split("#"), [mD, kD] = aD.split("?");
        if (!kD) return DD;
        const TD = kD.split("&").filter((DD => DD.split("=")[0] !== ED)).join("&");
        return `${mD}${TD?`?${TD}`:""}${cD?`#${cD}`:""}`
      },
      QI = function(DD, ED) {
        let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var cD;
        const [mD, kD] = DD.split("?"), TD = bm({}, ED), vD = null !== (cD = null == kD ? void 0 : kD.split("&").map((DD => {
          var ED;
          const [cD, mD] = DD.split("="), kD = aD && null !== (ED = TD[cD]) && void 0 !== ED ? ED : mD;
          return delete TD[cD], `${cD}=${kD}`
        }))) && void 0 !== cD ? cD : [], nD = function(DD) {
          let ED, aD, cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const mD = [];
          return iT(DD, (function(DD, cD) {
            Aa(DD) || Aa(cD) || "undefined" === cD || (ED = encodeURIComponent((DD => DD instanceof File)(DD) ? DD.name : DD.toString()), aD = encodeURIComponent(cD), mD[mD.length] = aD + "=" + ED)
          })), mD.join(cD)
        }(TD);
        return nD && vD.push(nD), vD.length > 0 ? `${mD}?${vD.join("&")}` : mD
      },
      rI = DD => {
        if (DD._encodedBody) return DD._encodedBody;
        const {
          data: ED,
          compression: aD
        } = DD;
        if (!ED) return;
        if (aD === ws.GZipJS) {
          const DD = function(DD, ED) {
            void 0 === ED && (ED = {});
            var aD = function() {
                var DD = 4294967295;
                return {
                  p(ED) {
                    for (var aD = DD, cD = 0; ED.length > cD; ++cD) aD = MI[255 & aD ^ ED[cD]] ^ aD >>> 8;
                    DD = aD
                  },
                  d: () => 4294967295 ^ DD
                }
              }(),
              cD = DD.length;
            aD.p(DD);
            var mD, kD, TD, vD, nD = (vD = 10 + ((mD = ED).filename && mD.filename.length + 1 || 0), function(DD, ED, aD, cD, mD, kD) {
                var TD = DD.length,
                  vD = new Ys(cD + TD + 5 * (1 + Math.floor(TD / 7e3)) + 8),
                  nD = vD.subarray(cD, vD.length - 8),
                  sD = 0;
                if (!ED || 8 > TD)
                  for (var ID = 0; TD >= ID; ID += 65535) {
                    var uD = ID + 65535;
                    TD > uD ? sD = bI(nD, sD, DD.subarray(ID, uD)) : (nD[ID] = kD, sD = bI(nD, sD, DD.subarray(ID, TD)))
                  } else {
                    for (var yD = wI[ED - 1], SD = yD >>> 13, CD = 8191 & yD, FD = (1 << aD) - 1, jD = new Us(32768), VD = new Us(FD + 1), eD = Math.ceil(aD / 3), bD = 2 * eD, WD = function(ED) {
                        return (DD[ED] ^ DD[ED + 1] << eD ^ DD[ED + 2] << bD) & FD
                      }, wD = new ps(25e3), MD = new Us(288), AD = new Us(32), PD = 0, ND = 0, GD = (ID = 0, 0), tD = 0, KD = 0; TD > ID; ++ID) {
                      var HD = WD(ID),
                        QD = 32767 & ID,
                        rD = VD[HD];
                      if (jD[QD] = rD, VD[HD] = QD, ID >= tD) {
                        var qD = TD - ID;
                        if ((PD > 7e3 || GD > 24576) && qD > 423) {
                          sD = WI(DD, nD, 0, wD, MD, AD, ND, GD, KD, ID - KD, sD), GD = PD = ND = 0, KD = ID;
                          for (var BD = 0; 286 > BD; ++BD) MD[BD] = 0;
                          for (BD = 0; 30 > BD; ++BD) AD[BD] = 0
                        }
                        var JD = 2,
                          RD = 0,
                          XD = CD,
                          oD = QD - rD & 32767;
                        if (qD > 2 && HD == WD(ID - oD))
                          for (var LD = Math.min(SD, qD) - 1, xD = Math.min(32767, ID), iD = Math.min(258, qD); xD >= oD && --XD && QD != rD;) {
                            if (DD[ID + JD] == DD[ID + JD - oD]) {
                              for (var zD = 0; iD > zD && DD[ID + zD] == DD[ID + zD - oD]; ++zD);
                              if (zD > JD) {
                                if (JD = zD, RD = oD, zD > LD) break;
                                var fD = Math.min(oD, zD - 2),
                                  lD = 0;
                                for (BD = 0; fD > BD; ++BD) {
                                  var hD = ID - oD + BD + 32768 & 32767,
                                    YD = hD - jD[hD] + 32768 & 32767;
                                  YD > lD && (lD = YD, rD = hD)
                                }
                              }
                            }
                            oD += (QD = rD) - (rD = jD[QD]) + 32768 & 32767
                          }
                        if (RD) {
                          wD[GD++] = 268435456 | EI[JD] << 18 | aI[RD];
                          var UD = 31 & EI[JD],
                            pD = 31 & aI[RD];
                          ND += gs[UD] + Zs[pD], ++MD[257 + UD], ++AD[pD], tD = ID + JD, ++PD
                        } else wD[GD++] = DD[ID], ++MD[DD[ID]]
                      }
                    }
                    sD = WI(DD, nD, kD, wD, MD, AD, ND, GD, KD, ID - KD, sD)
                  }
                return yI(vD, 0, cD + uI(sD) + 8)
              }(kD = DD, null == (TD = ED).level ? 6 : TD.level, null == TD.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(kD.length)))) : 12 + TD.mem, vD, 0, !0)),
              sD = nD.length;
            return function(DD, ED) {
              var aD = ED.filename;
              if (DD[0] = 31, DD[1] = 139, DD[2] = 8, DD[8] = 2 > ED.level ? 4 : 9 == ED.level ? 2 : 0, DD[9] = 3, 0 != ED.mtime && AI(DD, 4, Math.floor(new Date(ED.mtime || Date.now()) / 1e3)), aD) {
                DD[3] = 8;
                for (var cD = 0; aD.length >= cD; ++cD) DD[cD + 10] = aD.charCodeAt(cD)
              }
            }(nD, ED), AI(nD, sD - 8, aD.d()), AI(nD, sD - 4, cD), nD
          }(function(DD) {
            var ED = DD.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(DD);
            for (var aD = new Ys(DD.length + (DD.length >>> 1)), cD = 0, mD = function(DD) {
                aD[cD++] = DD
              }, kD = 0; ED > kD; ++kD) {
              if (cD + 5 > aD.length) {
                var TD = new Ys(cD + 8 + (ED - kD << 1));
                TD.set(aD), aD = TD
              }
              var vD = DD.charCodeAt(kD);
              128 > vD ? mD(vD) : 2048 > vD ? (mD(192 | vD >>> 6), mD(128 | 63 & vD)) : vD > 55295 && 57344 > vD ? (mD(240 | (vD = 65536 + (1047552 & vD) | 1023 & DD.charCodeAt(++kD)) >>> 18), mD(128 | vD >>> 12 & 63), mD(128 | vD >>> 6 & 63), mD(128 | 63 & vD)) : (mD(224 | vD >>> 12), mD(128 | vD >>> 6 & 63), mD(128 | 63 & vD))
            }
            return yI(aD, 0, cD)
          }(Ln(ED)), {
            mtime: 0
          });
          return {
            contentType: GI,
            body: DD.buffer.slice(DD.byteOffset, DD.byteOffset + DD.byteLength),
            estimatedSize: DD.byteLength
          }
        }
        if (aD === ws.Base64) {
          const DD = function(DD) {
              return DD ? btoa(encodeURIComponent(DD).replace(/%([0-9A-F]{2})/g, ((DD, ED) => String.fromCharCode(parseInt(ED, 16))))) : DD
            }(Ln(ED)),
            aD = (DD => "data=" + encodeURIComponent("string" == typeof DD ? DD : Ln(DD)))(DD);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: aD,
            estimatedSize: new Blob([aD]).size
          }
        }
        const cD = Ln(ED);
        return {
          contentType: "application/json",
          body: cD,
          estimatedSize: new Blob([cD]).size
        }
      },
      qI = DD => {
        const ED = () => "sendBeacon" === DD.transport ? {
          url: QI(DD.url, {
            compression: ws.Base64
          }),
          encodedBody: rI(bm(bm({}, DD), {}, {
            compression: ws.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: HI(DD.url, "compression"),
          encodedBody: rI(bm(bm({}, DD), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let aD;
        try {
          aD = rI(DD)
        } catch (aD) {
          if (bk(DD.compression, zn(DD.url, "compression"))) return oT.error("Failed to gzip request body, sending uncompressed payload", aD), ED();
          throw aD
        }
        return aD && bk(DD.compression, zn(DD.url, "compression")) && !((cD = aD.body) instanceof ArrayBuffer ? ek(new Uint8Array(cD)) : ArrayBuffer.isView(cD) && ek(new Uint8Array(cD.buffer, cD.byteOffset, cD.byteLength))) ? (KI = !0, ED()) : {
          url: DD.url,
          encodedBody: aD
        };
        var cD
      },
      BI = DD => {
        try {
          return qI(DD)
        } catch (kD) {
          var ED;
          return oT.error(kD), void(null === (ED = DD.callback) || void 0 === ED || ED.call(DD, {
            statusCode: 0,
            error: kD
          }))
        }
      },
      JI = function() {
        var DD = fa((function*(DD) {
          const ED = yield function(DD) {
            return Nk.apply(this, arguments)
          }(Ln(DD.data), kD.DEBUG, {
            rethrow: !0
          });
          if (!ED) return DD;
          const aD = yield ED.arrayBuffer();
          return bm(bm({}, DD), {}, {
            _encodedBody: {
              contentType: GI,
              body: aD,
              estimatedSize: aD.byteLength
            }
          })
        }));
        return function(ED) {
          return DD.apply(this, arguments)
        }
      }(),
      RI = /Failed to fetch|NetworkError|Load failed/i,
      XI = DD => "TypeError" === (null == DD ? void 0 : DD.name) && RI.test((null == DD ? void 0 : DD.message) || ""),
      oI = DD => {
        try {
          const ED = function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof DD || !DD) return;
            const aD = DD.trim(),
              cD = /^\d+\s*,/.test(aD) ? aD.slice(0, aD.indexOf(",")).trim() : aD;
            if (/^\d+$/.test(cD)) {
              const DD = 1e3 * Math.min(Number(cD), 300);
              return DD > 0 ? DD : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(cD)) return;
            const mD = /^\w{3} \w{3} /.test(cD) ? cD + " GMT" : cD,
              kD = Date.parse(mD) - ED;
            return Number.isFinite(kD) && kD > 0 ? Math.min(kD, km) : void 0
          }(DD());
          return Aa(ED) ? void 0 : Math.min(ED, 3e4)
        } catch (DD) {
          return
        }
      },
      LI = DD => {
        const ED = BI(DD);
        if (!ED) return;
        const aD = new aa;
        NI.set(aD, !0);
        const {
          url: cD,
          encodedBody: mD
        } = ED;
        aD.open(DD.method || "GET", cD, !0);
        const {
          contentType: kD,
          body: TD
        } = null != mD ? mD : {};
        iT(DD.headers, (function(DD, ED) {
          aD.setRequestHeader(ED, DD)
        })), kD && aD.setRequestHeader("Content-Type", kD), DD.timeout && (aD.timeout = DD.timeout), aD.onreadystatechange = () => {
          if (4 === aD.readyState) {
            var ED;
            const cD = {
              statusCode: aD.status,
              text: aD.responseText
            };
            if (200 === aD.status) try {
              cD.json = JSON.parse(aD.responseText)
            } catch (DD) {}
            null === (ED = DD.callback) || void 0 === ED || ED.call(DD, cD, oI((() => aD.getResponseHeader("Retry-After"))))
          }
        }, aD.send(TD)
      },
      xI = DD => {
        const ED = BI(DD);
        if (!ED) return;
        const {
          url: aD,
          encodedBody: cD
        } = ED, {
          contentType: mD,
          body: kD,
          estimatedSize: TD
        } = null != cD ? cD : {}, vD = new Headers;
        iT(DD.headers, (function(DD, ED) {
          vD.append(ED, DD)
        })), mD && vD.append("Content-Type", mD);
        let nD = null,
          sD = !1;
        if (ca) {
          const ED = new ca;
          nD = {
            signal: ED.signal,
            timeout: setTimeout((() => {
              sD = !0;
              try {
                ED.abort(Im("AbortError", "PostHog request timed out" + ((aD = DD.timeout) ? ` after ${aD}ms` : "")))
              } catch (DD) {
                uD(DD)
              }
              var aD
            }), DD.timeout)
          }
        }
        let ID = !1;
        const uD = ED => {
          var aD;
          ID || (ID = !0, sD && "AbortError" === (null == ED ? void 0 : ED.name) || XI(ED) ? oT.warn(ED) : oT.error(ED), null === (aD = DD.callback) || void 0 === aD || aD.call(DD, {
            statusCode: 0,
            error: ED
          }))
        };
        let yD = 0;
        const SD = () => {
          tI -= yD, yD = 0, nD && clearTimeout(nD.timeout)
        };
        try {
          const ED = bm({
              method: (null == DD ? void 0 : DD.method) || "GET",
              headers: vD,
              referrerPolicy: "strict-origin",
              body: kD,
              signal: null == nD ? void 0 : nD.signal
            }, DD.fetchOptions),
            cD = null != TD ? TD : Aa(kD) ? 0 : void 0;
          ED.keepalive = "POST" === ED.method && !DD._keepaliveDisabled && !1 !== ED.keepalive && ED.body === kD && !Aa(cD) && cD >= 0 && 52428.8 > tI + cD, ED.keepalive && (yD = cD, tI += yD), Ea(aD, ED).then((ED => ED.text().then((aD => {
            var cD;
            if (ID) return;
            const mD = {
              statusCode: ED.status,
              text: aD
            };
            if (200 === ED.status) try {
              mD.json = JSON.parse(aD)
            } catch (DD) {
              oT.error(DD)
            }
            ID = !0, SD(), null === (cD = DD.callback) || void 0 === cD || cD.call(DD, mD, oI((() => ED.headers.get("Retry-After"))))
          })))).catch((DD => {
            SD(), uD(DD)
          })).finally(SD)
        } catch (DD) {
          SD(), uD(DD)
        }
      },
      iI = DD => {
        try {
          var ED;
          const {
            url: aD,
            encodedBody: cD
          } = qI(DD), {
            contentType: mD,
            body: kD,
            estimatedSize: TD
          } = null != cD ? cD : {};
          if (!kD) return;
          const vD = kD instanceof Blob ? kD : new Blob([kD], {
            type: mD
          });
          if (OE.sendBeacon(aD, vD)) return;
          const nD = ba(DD.data) ? DD.data : null === (ED = DD.data) || void 0 === ED ? void 0 : ED.batch;
          if (ba(nD) && nD.length > 1 && (null != TD ? TD : 0) > 16384) {
            const ED = Math.ceil(nD.length / 2),
              aD = ED => ba(DD.data) ? ED : bm(bm({}, DD.data), {}, {
                batch: ED
              });
            return iI(bm(bm({}, DD), {}, {
              data: aD(nD.slice(0, ED))
            })), void iI(bm(bm({}, DD), {}, {
              data: aD(nD.slice(ED))
            }))
          }
          oT.warn(`Beacon of ~${null!=TD?TD:0} bytes was rejected by the browser, falling back to ${Ea?"fetch":"XHR"}`), Ea ? xI(bm(bm({}, DD), {}, {
            _keepaliveDisabled: !0
          })) : LI(DD)
        } catch (DD) {
          oT.warn("Beacon send failed", DD)
        }
      },
      zI = (DD, ED, aD, cD) => {
        const mD = "query" === cD ? "POST" === ED ? "sent_at" : "_" : void 0;
        return QI(aD === ws.GZipJS ? HI(DD, "compression") : DD, bm(bm({}, mD ? {
          [mD]: Date.now().toString()
        } : {}), aD === ws.GZipJS ? {} : {
          compression: aD
        }))
      },
      fI = (() => {
        const DD = [];
        return Ea && DD.push({
          transport: "fetch",
          method: xI
        }), aa && DD.push({
          transport: "XHR",
          method: LI
        }), (null == OE ? void 0 : OE.sendBeacon) && DD.push({
          transport: "sendBeacon",
          method: iI
        }), DD
      })();
    let lI = !PI && -1 === (null == ka ? void 0 : ka.indexOf("MSIE")) && -1 === (null == ka ? void 0 : ka.indexOf("Mozilla"));

    function hI(DD, ED, aD) {
      var cD, mD, kD;
      aD && (ED = bm(bm({}, ED), {}, {
        callback: DD => aD(DD)
      })), DD.__loaded ? lI ? DD.__request_queue.push(ED) : DD.rateLimiter.isServerRateLimited(ED.batchKey) ? ED.fireCallbackOnDrop && (null === (mD = ED.callback) || void 0 === mD || mD.call(ED, {
        statusCode: 429
      })) : (ED.transport = ED.transport || DD.config.api_transport, ED.headers = bm(bm({}, DD.config.request_headers), ED.headers), ED.compression = "best-available" === ED.compression ? null !== (cD = DD.compression) && void 0 !== cD ? cD : ED.compressionFallback : ED.compression, (Aa(DD.config.disable_beacon) ? DD.config.__preview_disable_beacon : DD.config.disable_beacon) && (ED.disableTransport = ["sendBeacon"]), ED.fetchOptions = ED.fetchOptions || DD.config.fetch_options, ((DD, ED) => {
        var aD, cD, mD;
        const kD = bm(bm({}, DD), {}, {
          callback: null != ED ? ED : ED => {
            var aD;
            return null === (aD = DD.callback) || void 0 === aD ? void 0 : aD.call(DD, ED)
          }
        });
        kD.timeout = kD.timeout || 6e4;
        const TD = null !== (aD = kD.transport) && void 0 !== aD ? aD : "fetch";
        "sendBeacon" === TD && Aa(kD.compression) && kD.data && (kD.compression = ws.Base64), "POST" === kD.method && kD.data && ("capture-body" === kD.timestampMode ? kD.data = (DD => {
          var ED, aD;
          const cD = (ba(DD) ? DD : [DD]).map((DD => bm(bm({}, DD), DD.timestamp instanceof Date && !isNaN(DD.timestamp.getTime()) ? {
              timestamp: DD.timestamp.toISOString()
            } : {}))),
            mD = cD[0];
          return {
            api_key: null !== (ED = null == mD || null === (aD = mD.properties) || void 0 === aD ? void 0 : aD.token) && void 0 !== ED ? ED : null == mD ? void 0 : mD.token,
            batch: cD,
            sent_at: (new Date).toISOString()
          }
        })(kD.data) : "body" === kD.timestampMode && (kD.data = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return ba(DD) ? DD.map((DD => bm(bm({}, DD), {}, {
            sent_at: ED
          }))) : bm(bm({}, DD), {}, {
            sent_at: ED
          })
        }(kD.data))), kD.url = zI(kD.url, kD.method, kD.compression, kD.timestampMode);
        const vD = fI.filter((DD => !kD.disableTransport || !DD.transport || !kD.disableTransport.includes(DD.transport))),
          nD = null !== (cD = null === (mD = function(DD, ED) {
            for (let aD = 0; DD.length > aD; aD++)
              if (ED(DD[aD])) return DD[aD]
          }(vD, (DD => DD.transport === TD))) || void 0 === mD ? void 0 : mD.method) && void 0 !== cD ? cD : vD[0].method;
        if (!nD) throw new Error("No available transport method");
        const sD = DD => {
          try {
            nD(DD)
          } catch (DD) {
            var ED;
            XI(DD) ? oT.warn(DD) : oT.error(DD), null === (ED = kD.callback) || void 0 === ED || ED.call(kD, {
              statusCode: 0,
              error: DD
            })
          }
        };
        "sendBeacon" !== TD && !kD.preferSyncCompression && kD.data && kD.compression === ws.GZipJS && ma && "undefined" != typeof Promise && !KI ? JI(kD).then((DD => {
          sD(DD)
        })).catch((ED => {
          if (Wk(ED)) return KI = !0, void sD(bm(bm({}, kD), {}, {
            compression: void 0,
            url: zI(DD.url, DD.method, void 0, DD.timestampMode)
          }));
          (DD => {
            if (!DD || "object" != typeof DD) return !1;
            const ED = "name" in DD ? String(DD.name) : "";
            return Wk(DD) || ED === Vk
          })(ED) && (KI = !0), sD(kD)
        })) : sD(kD)
      })(ED, ((cD, mD) => {
        var kD, TD, vD;
        DD.rateLimiter.checkForLimiting(cD), 400 > cD.statusCode || null === (kD = (TD = DD.config).on_request_error) || void 0 === kD || kD.call(TD, cD), aD ? aD(cD, mD) : null === (vD = ED.callback) || void 0 === vD || vD.call(ED, cD)
      }))) : ED.fireCallbackOnDrop && (null === (kD = ED.callback) || void 0 === kD || kD.call(ED, {
        statusCode: 0
      }))
    }
    var YI = class {
      constructor(DD, ED) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Ua((null == ED ? void 0 : ED.flush_interval_ms) || 3e3, 250, 5e3, oT.createLogger("flush interval"), 3e3), this._sendRequest = DD
      }
      enqueue(DD) {
        this._queue.push(DD), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const DD = this._queue.length > 0 ? this._formatQueue() : {},
          ED = Object.values(DD);
        [...ED.filter((DD => 0 === DD.url.indexOf("/e"))), ...ED.filter((DD => 0 !== DD.url.indexOf("/e")))].map((DD => {
          this._sendRequestSafely(bm(bm({}, DD), {}, {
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
          const DD = this._formatQueue();
          for (const ED in DD) this._sendRequestSafely(DD[ED])
        }
      }
      _sendRequestSafely(DD, ED) {
        try {
          this._sendRequest(DD, ED)
        } catch (DD) {
          oT.error(DD)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const DD = {},
          ED = {};
        iT(this._queue, (aD => {
          var cD;
          const mD = aD,
            kD = ((mD ? mD.batchKey : null) || mD.url) + (mD.batchGroup ? `:${mD.batchGroup}` : "");
          Aa(DD[kD]) && (DD[kD] = bm(bm({}, mD), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), ED[kD] = []), null === (cD = DD[kD].data) || void 0 === cD || cD.push(mD.data), mD.callback && ED[kD].push(mD.callback)
        }));
        for (const aD in ED) {
          const cD = ED[aD];
          cD.length && (DD[aD].callback = DD => {
            for (const ED of cD) ED(DD)
          })
        }
        return this._queue = [], DD
      }
    };
    const UI = ["retriesPerformedSoFar"];
    var pI = class {
        constructor(DD) {
          this._instance = DD, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Aa(gE) && "onLine" in gE.navigator) {
            if (this._areWeOnline = gE.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, gT(gE, "online", this._onlineListener), gT(gE, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(DD, ED) {
          let {
            retriesPerformedSoFar: aD
          } = DD, cD = Gk(DD, UI);
          Ha(aD) && (cD.url = QI(cD.url, {
            retry_count: aD
          })), hI(this._instance, ED ? bm(bm({}, cD), {}, {
            transport: ED
          }) : cD, ((DD, ED) => {
            var mD;
            if (200 !== DD.statusCode && (400 > DD.statusCode || DD.statusCode >= 500)) {
              if ((0 === DD.statusCode ? 3 : 10) > (null != aD ? aD : 0)) return void this._enqueue(bm({
                retriesPerformedSoFar: aD
              }, cD), ED);
              0 === DD.statusCode && oT.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=aD?aD:0} retries.`)
            }
            null === (mD = cD.callback) || void 0 === mD || mD.call(cD, DD)
          }))
        }
        _enqueue(DD, ED) {
          const aD = DD.retriesPerformedSoFar || 0;
          DD.retriesPerformedSoFar = aD + 1;
          const cD = Math.max(function(DD) {
              const ED = 3e3 * Math.pow(2, DD),
                aD = ED / 2,
                cD = Math.min(18e5, ED),
                mD = (Math.random() - .5) * (cD - aD);
              return Math.ceil(cD + mD)
            }(aD), null != ED ? ED : 0),
            mD = Date.now() + cD;
          this._queue.push({
            retryAt: mD,
            requestOptions: DD
          });
          let kD = `Enqueued failed request for retry in ${cD}`;
          navigator.onLine || (kD += " (Browser is offline)"), oT.warn(kD), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const DD = Date.now(),
            ED = [],
            aD = this._queue.filter((aD => DD > aD.retryAt || (ED.push(aD), !1)));
          if (this._queue = ED, aD.length > 0)
            for (const {
                requestOptions: cD
              }
              of aD) this.retriableRequest(cD)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Aa(gE) || (this._onlineListener && (gE.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (gE.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: DD
            }
            of this._queue) try {
            this._instance._send_request(bm(bm({}, DD), {}, {
              callback: ba(DD.data) ? void 0 : DD.callback,
              transport: "sendBeacon"
            }))
          } catch (cD) {
            oT.error(cD)
          }
          this._queue = []
        }
      },
      gI = class {
        constructor(DD) {
          this._instance = DD, this._updateScrollData = () => {
            var DD, ED, aD, cD;
            this._context || (this._context = {});
            const mD = this.scrollElement(),
              kD = this.scrollY(),
              TD = mD ? Math.max(0, mD.scrollHeight - mD.clientHeight) : 0,
              vD = kD + ((null == mD ? void 0 : mD.clientHeight) || 0),
              nD = (null == mD ? void 0 : mD.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(kD), this._context.maxScrollY = Math.max(kD, null !== (DD = this._context.maxScrollY) && void 0 !== DD ? DD : 0), this._context.maxScrollHeight = Math.max(TD, null !== (ED = this._context.maxScrollHeight) && void 0 !== ED ? ED : 0), this._context.lastContentY = vD, this._context.maxContentY = Math.max(vD, null !== (aD = this._context.maxContentY) && void 0 !== aD ? aD : 0), this._context.maxContentHeight = Math.max(nD, null !== (cD = this._context.maxContentHeight) && void 0 !== cD ? cD : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const DD = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), DD
        }
        startMeasuringScrollPosition() {
          gT(gE, "scroll", this._updateScrollData, {
            capture: !0
          }), gT(gE, "scrollend", this._updateScrollData, {
            capture: !0
          }), gT(gE, "resize", this._updateScrollData)
        }
        scrollElement() {
          var DD;
          if (!this._scrollRoot) return null == gE || null === (DD = gE.document) || void 0 === DD ? void 0 : DD.documentElement;
          {
            const DD = ba(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const aD of DD) {
              var ED;
              const DD = null == gE || null === (ED = gE.document) || void 0 === ED ? void 0 : ED.querySelector(aD);
              if (DD) return DD
            }
          }
        }
        _scrollPosition(DD) {
          var ED, aD;
          const cD = "y" === DD ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const DD = this.scrollElement();
            return DD && DD[cD] || 0
          }
          return gE ? "y" === DD ? gE.scrollY || gE.pageYOffset || (null === (ED = gE.document) || void 0 === ED || null === (ED = ED.documentElement) || void 0 === ED ? void 0 : ED.scrollTop) || 0 : gE.scrollX || gE.pageXOffset || (null === (aD = gE.document) || void 0 === aD || null === (aD = aD.documentElement) || void 0 === aD ? void 0 : aD.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const ZI = DD => ms(null == DD ? void 0 : DD.config.mask_personal_data_properties, null == DD ? void 0 : DD.config.custom_personal_data_properties, null == DD ? void 0 : DD.config.disable_capture_url_hashes);
    var OI = class {
        constructor(DD, ED, aD, cD) {
          this._onSessionIdCallback = DD => {
            const ED = this._getStored();
            if (ED && ED.sessionId === DD) return;
            const aD = {
              sessionId: DD,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [bE]: aD
            })
          }, this._instance = DD, this._sessionIdManager = ED, this._persistence = aD, this._sessionSourceParamGenerator = cD || ZI, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[bE]
        }
        getSetOnceProps() {
          var DD;
          const ED = null === (DD = this._getStored()) || void 0 === DD ? void 0 : DD.props;
          return ED ? "r" in ED ? ks(ED, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: ED.referringDomain,
            $pathname: ED.initialPathName,
            utm_source: ED.utm_source,
            utm_campaign: ED.utm_campaign,
            utm_medium: ED.utm_medium,
            utm_content: ED.utm_content,
            utm_term: ED.utm_term
          } : {}
        }
        getSessionProps() {
          const DD = {};
          return iT(hT(this.getSetOnceProps()), ((ED, aD) => {
            "$current_url" === aD && (aD = "url"), DD[`$session_entry_${Ca(aD)}`] = ED
          })), DD
        }
      },
      dI = class {
        on(DD, ED) {
          return this._events[DD] || (this._events[DD] = []), this._events[DD].push(ED), () => {
            this._events[DD] = this._events[DD].filter((DD => DD !== ED))
          }
        }
        emit(DD, ED) {
          for (const aD of this._events[DD] || []) aD(ED);
          for (const aD of this._events["*"] || []) aD(DD, ED)
        }
        constructor() {
          this._events = {}
        }
      };
    const Du = LT("[SessionId]"),
      Eu = 864e5;
    var au = class {
      on(DD, ED) {
        return this._eventEmitter.on(DD, ED)
      }
      constructor(DD, ED, aD) {
        var cD;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new dI, this._sessionHasBeenIdleTooLong = (DD, ED) => !(!Ha(DD) || !Ha(ED)) && Math.abs(DD - ED) > this.sessionTimeoutMs, !DD.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === DD.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = DD.config, this._persistence = DD.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ED || mv, this._windowIdGenerator = aD || mv;
        const mD = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * Ua(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Du.createLogger("session_idle_timeout_seconds"), 1800), DD.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + mD + "_window_id", this._primary_window_exists_storage_key = "ph_" + mD + "_primary_window_exists", this._canUseSessionStorage()) {
          const DD = Nv._parse(this._window_id_storage_key),
            ED = Nv._parse(this._primary_window_exists_storage_key);
          DD && !ED ? this._windowId = DD : Nv._remove(this._window_id_storage_key), Nv._set(this._primary_window_exists_storage_key, !0)
        }(null === (cD = this._config.bootstrap) || void 0 === cD ? void 0 : cD.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(DD) {
        return Aa(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(DD), this._sessionId && DD(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((ED => ED !== DD))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Nv._is_supported()
      }
      _setWindowId(DD) {
        DD !== this._windowId && (this._windowId = DD, this._canUseSessionStorage() && Nv._set(this._window_id_storage_key, DD))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Nv._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(DD) {
        const ED = this._lastPersistedActivityTimestamp;
        return !Ga(ED) && !Ga(DD) && 5e3 > Math.abs(DD - ED)
      }
      _setSessionId(DD, ED, aD) {
        const cD = ED !== this._sessionActivityTimestamp,
          mD = !(DD !== this._sessionId || aD !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = aD, this._sessionActivityTimestamp = ED, this._sessionId = DD, mD && !cD || mD && this._isActivityChangeBelowGranularity(ED) || (this._lastPersistedActivityTimestamp = ED, this._persistence.register({
          [OD]: [ED, DD, aD]
        }))
      }
      _useCrossTabRefreshHardening() {
        var DD;
        const ED = null === (DD = this._config) || void 0 === DD ? void 0 : DD.persistence_save_debounce_ms;
        return Ha(ED) && ED > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(OD) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var DD;
        if (Ga(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, ED, aD] = this._getSessionId();
        ED === this._sessionId && aD === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [OD]: [this._sessionActivityTimestamp, null !== (DD = this._sessionId) && void 0 !== DD ? DD : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [DD] = this._getSessionId(), ED = Ha(DD) ? DD : 0, aD = Ha(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(ED, aD)
      }
      _isSessionIdleAfterCrossTabRefresh(DD) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(DD, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const DD = this._persistence.props[OD];
        return ba(DD) && 2 === DD.length && DD.push(DD[0]), DD || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const aD = (DD => {
              const ED = DD.replace(/-/g, "");
              if (32 !== ED.length) throw new Error("Not a valid UUID");
              if ("7" !== ED[12]) throw new Error("Not a UUIDv7");
              return parseInt(ED.substring(0, 12), 16)
            })(DD);
            return aD > ED + 6e4 ? void Du.error("Bootstrap sessionID cannot be in the future") : aD
          } catch (DD) {
            return void Du.error("Invalid sessionID in bootstrap", DD)
          }
        }(DD);
        return !Aa(aD) && (ED ? this._pendingBootstrapSession = {
          sessionId: DD,
          sessionStartTimestamp: aD
        } : this._setSessionId(DD, (new Date).getTime(), aD), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && gE && (gE.removeEventListener(lE, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Nv._remove(this._primary_window_exists_storage_key)
        }, gT(gE, lE, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const cD = ED || (new Date).getTime(),
          mD = this._sessionId;
        if (aD) this._lastCookieSyncTimestamp = cD;
        else if (Ga(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > cD || cD - this._lastCookieSyncTimestamp >= 1e3) {
          var kD, TD;
          null === (kD = (TD = this._persistence).syncCookieProperties) || void 0 === kD || kD.call(TD), this._lastCookieSyncTimestamp = cD
        }
        let [, vD, nD] = this._getSessionId();
        const sD = !Aa(mD) && vD !== mD,
          ID = this._freshestActivityTimestamp();
        let uD = this._getWindowId();
        const yD = this._pendingBootstrapSession,
          SD = !!yD && (yD.sessionStartTimestamp > cD + 6e4 || cD - yD.sessionStartTimestamp > Eu),
          CD = yD ? SD : Ha(nD) && Math.abs(cD - nD) > Eu;
        let FD = !1,
          jD = sD,
          VD = !vD || !!yD;
        const eD = vD;
        let bD = !VD && !DD && this._sessionHasBeenIdleTooLong(cD, ID);
        if (bD && (bD = this._isSessionIdleAfterCrossTabRefresh(cD), bD || Du.info("cross-tab refresh kept the session alive", {
            sessionId: vD
          }), [, vD, nD] = this._getSessionId(), bD || (VD = !vD || !!yD)), VD || bD || CD) {
          jD = !1;
          const DD = yD && !SD;
          vD = DD ? yD.sessionId : this._sessionIdGenerator(), uD = this._windowIdGenerator(), Du.info("new session ID assigned", {
            sessionId: vD,
            windowId: uD,
            bootstrapped: !!DD,
            changeReason: {
              noSessionId: VD,
              activityTimeout: bD,
              sessionPastMaximumLength: CD
            }
          }), nD = DD ? yD.sessionStartTimestamp : cD, this._pendingBootstrapSession = void 0, FD = !0
        } else uD || (uD = this._windowIdGenerator(), FD = !0), jD = jD || vD !== eD, jD && (Du.info("adopted cross-tab session id", {
          sessionId: vD,
          windowId: uD
        }), FD = !0);
        const WD = Ha(ID) && DD && !CD ? ID : cD,
          wD = Ha(nD) ? nD : (new Date).getTime();
        this._setWindowId(uD), this._setSessionId(vD, WD, wD), DD || this._resetIdleTimer();
        const MD = {
          noSessionId: VD,
          activityTimeout: bD,
          sessionPastMaximumLength: CD,
          crossTabAdoption: jD
        };
        return FD && this._sessionIdChangedHandlers.forEach((DD => DD(vD, uD, MD))), {
          sessionId: vD,
          windowId: uD,
          sessionStartTimestamp: wD,
          changeReason: FD ? MD : void 0,
          lastActivityTimestamp: ID
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const DD = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: DD
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const cu = function(DD, ED) {
      if (!DD) return !1;
      const aD = DD.userAgent;
      if (aD && Ya(aD, ED)) return !0;
      try {
        const aD = null == DD ? void 0 : DD.userAgentData;
        if ((null == aD ? void 0 : aD.brands) && aD.brands.some((DD => Ya(null == DD ? void 0 : DD.brand, ED)))) return !0
      } catch (DD) {}
      return !!DD.webdriver
    };

    function mu() {
      return (mu = fa((function*() {
        const DD = null == OE ? void 0 : OE.userAgentData;
        if (null == DD ? void 0 : DD.getHighEntropyValues) try {
          const ED = yield DD.getHighEntropyValues(["model"]), aD = null == ED ? void 0 : ED.model;
          return Pa(aD) && aD.length > 0 ? aD : void 0
        } catch (DD) {
          return void oT.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", DD)
        }
      }))).apply(this, arguments)
    }

    function ku(DD, ED) {
      let aD = `$survey_${ED}/${DD.id}`;
      return DD.current_iteration && DD.current_iteration > 0 && (aD = `$survey_${ED}/${DD.id}/${DD.current_iteration}`), aD
    }

    function Tu(DD) {
      var ED;
      return !!(null === (ED = DD.conditions) || void 0 === ED || null === (ED = ED.events) || void 0 === ED || null === (ED = ED.values) || void 0 === ED ? void 0 : ED.length)
    }
    const vu = (DD, ED) => {
        if (!(DD => {
            try {
              new RegExp(DD)
            } catch (DD) {
              return !1
            }
            return !0
          })(ED)) return !1;
        try {
          return new RegExp(ED).test(DD)
        } catch (DD) {
          return !1
        }
      },
      nu = DD => DD.toLowerCase(),
      su = {
        exact: (DD, ED) => ED.some((ED => DD.some((DD => ED === DD)))),
        is_not: (DD, ED) => ED.every((ED => DD.every((DD => ED !== DD)))),
        regex: (DD, ED) => ED.some((ED => DD.some((DD => vu(ED, DD))))),
        not_regex: (DD, ED) => ED.every((ED => DD.every((DD => !vu(ED, DD))))),
        icontains: (DD, ED) => ED.map(nu).some((ED => DD.map(nu).some((DD => ED.includes(DD))))),
        not_icontains: (DD, ED) => ED.map(nu).every((ED => DD.map(nu).every((DD => !ED.includes(DD))))),
        gt: (DD, ED) => ED.some((ED => {
          const aD = parseFloat(ED);
          return !isNaN(aD) && DD.some((DD => aD > parseFloat(DD)))
        })),
        lt: (DD, ED) => ED.some((ED => {
          const aD = parseFloat(ED);
          return !isNaN(aD) && DD.some((DD => aD < parseFloat(DD)))
        }))
      };

    function Iu(DD, ED) {
      return !DD || Object.entries(DD).every((DD => {
        let [aD, cD] = DD;
        const mD = null == ED ? void 0 : ED[aD];
        if (null == mD) return !1;
        const kD = su[cD.operator];
        return !!kD && kD(cD.values.map(String), [String(mD)])
      }))
    }

    function uu(DD, ED, aD) {
      return Ln({
        distinct_id: DD,
        userPropertiesToSet: ED,
        userPropertiesToSetOnce: aD
      })
    }
    const yu = "custom",
      Su = "i.posthog.com",
      Cu = /^\/static\//,
      Fu = ["/s/", "/e/", "/i/"];
    var ju = class {
      constructor(DD) {
        this._regionCache = {}, this.instance = DD
      }
      get apiHost() {
        const DD = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === DD ? "https://us.i.posthog.com" : DD
      }
      get flagsApiHost() {
        const DD = this.instance.config.flags_api_host;
        return DD ? DD.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var DD;
        let ED = null === (DD = this.instance.config.ui_host) || void 0 === DD ? void 0 : DD.replace(/\/$/, "");
        return ED || (ED = this.apiHost.replace(`.${Su}`, ".posthog.com")), "https://app.posthog.com" === ED ? "https://us.posthog.com" : ED
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : yu), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(DD) {
        if (!Cu.test(DD)) return;
        const ED = this.instance.config.asset_host;
        return "string" == typeof ED && ED.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(DD) {
        const ED = xn(DD);
        return ED ? ED.protocol + "//" + ED.host + ED.pathname : void 0
      }
      _prepareEndpoint(DD, ED, aD) {
        if ("ui" === DD) return aD;
        let cD = aD;
        const mD = this.instance.config.rewriteRequestPath;
        if (mD) {
          var kD;
          const DD = (null === (kD = xn(aD)) || void 0 === kD ? void 0 : kD.href) || aD;
          cD = mD(new URL(DD)).toString()
        }
        if (mD && "api" === DD && Fu.some((DD => 0 === ED.indexOf(DD)))) {
          const DD = this._urlKey(cD);
          if (DD) {
            const ED = this.apiHost;
            let aD = this._ingestionEndpoints;
            (null == aD ? void 0 : aD.apiHost) === ED && aD.rewriteRequestPath === mD || (aD = {
              apiHost: ED,
              rewriteRequestPath: mD,
              urls: new Set
            }, this._ingestionEndpoints = aD), aD.urls.add(DD)
          }
        }
        return cD
      }
      isIngestionEndpoint(DD) {
        const ED = this._ingestionEndpoints,
          aD = this._urlKey(DD);
        return (null == ED ? void 0 : ED.apiHost) === this.apiHost && ED.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!aD && ED.urls.has(aD)
      }
      endpointFor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (ED && (ED = "/" === ED[0] ? ED : `/${ED}`), "ui" === DD) return this._prepareEndpoint(DD, ED, this.uiHost + ED);
        if ("flags" === DD) return this._prepareEndpoint(DD, ED, this.flagsApiHost + ED);
        if ("assets" === DD) {
          const aD = this._staticAssetHostOverride(ED);
          if (aD) return this._prepareEndpoint(DD, ED, `${aD}${ED}`)
        }
        if (this.region === yu) return this._prepareEndpoint(DD, ED, this.apiHost + ED);
        const aD = Su + ED;
        switch (DD) {
          case "assets":
            return this._prepareEndpoint(DD, ED, `https://${this.region}-assets.${aD}`);
          case "api":
            return this._prepareEndpoint(DD, ED, `https://${this.region}.${aD}`)
        }
      }
    };
    const Vu = LT("[Surveys]"),
      eu = DD => {
        try {
          const ED = (DD => ((DD, ED) => `seenSurvey_${function(DD){return DD.current_iteration&&DD.current_iteration>0?`${DD.id}_${DD.current_iteration}`:DD.id}(ED)}`)(0, DD))(DD);
          if (localStorage.getItem(ED)) return;
          localStorage.setItem(ED, "true")
        } catch (DD) {
          Vu.error("Failed to persist survey seen state", DD)
        }
      },
      bu = [Ps, Gs, Ns],
      Wu = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Bs
      },
      wu = LT("[PostHog ExternalIntegrations]"),
      Mu = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Au = class {
      constructor(DD) {
        this._instance = DD
      }
      _loadScript(DD, ED) {
        var aD, cD;
        null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (cD = aD.loadExternalDependency) || void 0 === cD || cD.call(aD, this._instance, DD, (DD => {
          if (DD) return wu.error("failed to load script", DD);
          ED()
        }))
      }
      startIfEnabledOrStop() {
        var DD;
        for (const [mD, kD] of Object.entries(null !== (DD = this._instance.config.integrations) && void 0 !== DD ? DD : {})) {
          var ED, aD, cD;
          kD && !(null === (ED = va.__PosthogExtensions__) || void 0 === ED || null === (ED = ED.integrations) || void 0 === ED ? void 0 : ED[mD]) && this._loadScript(Mu[mD], (() => {
            var DD;
            null === (DD = va.__PosthogExtensions__) || void 0 === DD || null === (DD = DD.integrations) || void 0 === DD || null === (DD = DD[mD]) || void 0 === DD || DD.start(this._instance)
          })), !kD && (null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (aD = aD.integrations) || void 0 === aD ? void 0 : aD[mD]) && (null === (cD = va.__PosthogExtensions__) || void 0 === cD || null === (cD = cD.integrations) || void 0 === cD || null === (cD = cD[mD]) || void 0 === cD || cD.stop())
        }
      }
    };
    const Pu = "autocapture",
      Nu = "featureFlags",
      Gu = "logs",
      tu = "surveys";
    var Ku = class {
        constructor(DD) {
          this._instance = DD
        }
        initialize() {}
        get(DD) {
          const ED = this._instance.persistence;
          if ("string" == typeof DD) return null == ED ? void 0 : ED.get_property(DD);
          const aD = {};
          for (const cD of DD) {
            const DD = null == ED ? void 0 : ED.get_property(cD);
            Aa(DD) || (aD[cD] = DD)
          }
          return aD
        }
        set(DD, ED) {
          var aD;
          null === (aD = this._instance.persistence) || void 0 === aD || aD.register("string" == typeof DD ? {
            [DD]: ED
          } : DD)
        }
        remove(DD) {
          var ED;
          null === (ED = this._instance.persistence) || void 0 === ED || ED.unregister(DD)
        }
      },
      Hu = class {
        constructor(DD) {
          this.instance = DD, this._logger = oT, this.kv = new Ku(DD), this.onEvent = DD => Xs(this.instance._addCaptureHook(((ED, aD) => {
            if (aD) try {
              DD({
                event: ED,
                properties: aD.properties
              })
            } catch (DD) {
              this._logger.error("Browser extension event listener failed", DD)
            }
          }))), this.onRemoteConfig = DD => {
            const ED = ED => {
                try {
                  DD(ED)
                } catch (DD) {
                  this._logger.error("Browser extension remote config listener failed", DD)
                }
              },
              aD = this.instance._internalEventEmitter.on("extensionsRemoteConfig", ED);
            return this.instance._lastRemoteConfig && ED(this.instance._lastRemoteConfig), Xs(aD)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var DD;
          return null !== (DD = this.instance.get_property("$device_id")) && void 0 !== DD ? DD : this.distinctId
        }
        get deviceId() {
          const DD = this.instance.get_property(PD);
          return "string" == typeof DD ? DD : void 0
        }
        get library() {
          return {
            name: kD.LIB_NAME,
            version: kD.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var DD, ED;
          return null !== (DD = null === (ED = this.instance.persistence) || void 0 === ED ? void 0 : ED.get_initial_props()) && void 0 !== DD ? DD : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var DD, ED, aD, cD, mD;
            const kD = null === (DD = this.instance.sessionManager) || void 0 === DD ? void 0 : DD.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (ED = null == kD ? void 0 : kD.sessionId) && void 0 !== ED ? ED : "",
              windowId: null !== (aD = null == kD ? void 0 : kD.windowId) && void 0 !== aD ? aD : "",
              sessionStartTimestamp: null !== (cD = null == kD ? void 0 : kD.sessionStartTimestamp) && void 0 !== cD ? cD : 0,
              lastActivityTimestamp: null !== (mD = null == kD ? void 0 : kD.lastActivityTimestamp) && void 0 !== mD ? mD : 0
            }
          } catch (DD) {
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
          return Wa(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(DD) {
          let ED;
          switch (DD) {
            case Nu:
            case "featureFlagsCommon":
              ED = this.instance.featureFlags;
              break;
            case Gu:
              ED = this.instance.logs;
              break;
            case tu:
              ED = this.instance.surveys;
              break;
            case Pu:
              ED = this.instance.autocapture
          }
          return ED
        }
        capture(DD, ED, aD) {
          aD ? this.instance.capture(DD, ED, {
            timestamp: aD.timestamp,
            uuid: aD.uuid,
            $set: aD.set,
            $set_once: aD.setOnce
          }) : this.instance.capture(DD, ED)
        }
        registerDynamicEventProperties(DD) {
          return Xs(this.instance._registerExtensionEventProperties(DD))
        }
        sendRequest(DD) {
          var ED = this;
          return fa((function*(DD) {
            let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var cD;
            const mD = null !== (cD = aD.target) && void 0 !== cD ? cD : "api",
              kD = ED.instance.requestRouter.endpointFor(mD, DD),
              TD = "api" === mD && "/i/v1/logs" === DD,
              vD = {
                method: aD.method,
                url: aD.query ? QI(kD, aD.query) : kD,
                data: aD.body,
                headers: aD.headers,
                timeout: aD.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: aD.transport,
                compression: aD.compression,
                compressionFallback: "flags" === aD.target && "best-available" === aD.compression ? sa.Base64 : void 0,
                timestampMode: aD.sentAt
              };
            return TD && (vD.batchKey = "logs"), "sendBeacon" === aD.transport ? (ED.instance._send_request(vD), {
              statusCode: 202
            }) : new Promise((DD => {
              vD.callback = DD, ED.instance._send_request(vD)
            }))
          })).apply(this, arguments)
        }
      };
    const Qu = {};
    let ru = 0;
    const qu = () => {},
      Bu = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Ju = "Surveys module not available",
      Ru = "sanitize_properties is deprecated. Use before_send instead",
      Xu = "Invalid value for property_denylist config: ",
      ou = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Lu = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      xu = DD => "$" === DD.charAt(0) && !ya(Lu, DD),
      iu = /^[A-Za-z0-9_-]{1,400}$/,
      zu = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      fu = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      lu = ["token", "distinct_id", GE],
      hu = "posthog",
      Yu = DD => {
        const ED = {};
        return DD && "unset" !== DD ? ("2025-11-30" > DD || (ED.strictMinimumDuration = !0), "2026-05-30" > DD || (ED.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > DD || (ED.streamNetworkBody = !0), "2026-08-30" > DD || (ED.captureJsonLd = !0), ED) : ED
      },
      Uu = DD => {
        var ED;
        return bm({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: pT(null == dE ? void 0 : dE.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: qu,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != DD ? DD : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Da && Pa(null == Da ? void 0 : Da.search) && -1 !== Da.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == gE || null === (ED = gE.location) || void 0 === ED ? void 0 : ED.protocol),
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
          on_request_error(DD) {
            oT.error("Bad HTTP status: " + DD.statusCode + " " + DD.text)
          },
          get_device_id: DD => DD,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: fE,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: qu
        }, (DD => ({
          rageclick: DD && DD >= "2026-05-30" ? {
            content_ignorelist: Yv,
            ignore_text_selection: !0
          } : !DD || "2025-11-30" > DD || {
            content_ignorelist: !0
          },
          capture_pageview: !DD || "2025-05-24" > DD || "history_change",
          session_recording: Yu(DD),
          external_scripts_inject_target: DD && DD >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: DD && DD >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: DD && DD >= "2026-05-30" ? 250 : 0,
          split_storage: !(!DD || "2026-05-30" > DD),
          detect_google_search_app: !(!DD || "2026-05-30" > DD),
          disable_capture_url_hashes: !(!DD || "2026-06-25" > DD),
          cookieWinsOnConflict: !(!DD || "unset" === DD || "2026-08-29" > DD)
        }))(DD))
      },
      pu = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      gu = DD => {
        const ED = {};
        for (const [mD, kD] of pu) Aa(DD[mD]) || (ED[kD] = DD[mD]);
        const aD = zT({}, ED, DD),
          cD = DD.__preview_external_dependency_versioned_paths;
        return Aa(cD) || (Aa(DD.strict_script_versioning) && (aD.strict_script_versioning = !!cD), Pa(cD) && Aa(DD.asset_host) && (aD.asset_host = cD)), ba(DD.property_blacklist) && (Aa(DD.property_denylist) ? aD.property_denylist = DD.property_blacklist : ba(DD.property_denylist) ? aD.property_denylist = [...DD.property_blacklist, ...DD.property_denylist] : oT.error(Xu + DD.property_denylist)), aD
      };
    var Zu = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(DD) {
          oT.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = DD
        }
      },
      Ou = class DD {
        _removeExtension(DD) {
          if (!DD) return;
          const ED = this._extensions.indexOf(DD); - 1 !== ED && this._extensions.splice(ED, 1)
        }
        _replaceExtension(DD, ED) {
          var aD;
          return this._removeExtension(DD), this._extensions.push(ED), null === (aD = ED.initialize) || void 0 === aD || aD.call(ED), ED
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const DD = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!DD && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let ED, aD, cD;
          DD ? (ED = `persistence is set to '${this.config.persistence}'`, aD = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", cD = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (ED = "persistence is disabled (disable_persistence is true)", aD = "on every page load", cD = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${ED} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${aD}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${cD}`)
        }
        _syncCookielessIdentity() {
          const DD = this.persistence;
          if (!DD || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || DD.load(!0);
          const ED = this.get_distinct_id();
          if (!ED || "$posthog_cookieless" === ED) {
            const ED = this.config.get_device_id(mv());
            this.register({
              distinct_id: ED,
              $device_id: ED
            }), DD.set_property(eE, iE)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var DD, ED;
          return null !== (DD = null === (ED = this.featureFlags) || void 0 === ED ? void 0 : ED.hasLoadedFlags) && void 0 !== DD && DD
        }
        get flagsEndpointWasHit() {
          var DD, ED;
          return null !== (DD = null === (ED = this.featureFlags) || void 0 === ED ? void 0 : ED.hasLoadedFlags) && void 0 !== DD && DD
        }
        constructor() {
          var ED;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Zu, this._personProcessingSetOncePropertiesSent = !1, this.version = kD.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new dI, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Uu(), this.SentryIntegration = tn, this.sentryIntegration = DD => function(DD, ED) {
            const aD = Gn(DD, ED);
            return {
              name: Nn,
              processEvent: DD => aD(DD)
            }
          }(this, DD), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new gI(this), this.pageViewManager = new Kn(this), this.rateLimiter = new fs(this), this.requestRouter = new ju(this), this.consent = new Gv(this), this.externalIntegrations = new Au(this);
          const aD = null !== (ED = DD.__defaultExtensionClasses) && void 0 !== ED ? ED : {};
          this.featureFlags = aD.featureFlags && new aD.featureFlags(this), this.toolbar = aD.toolbar && new aD.toolbar(this), this.surveys = aD.surveys && new aD.surveys(this), this.conversations = aD.conversations && new aD.conversations(this), this.logs = aD.logs && new aD.logs(this), this.metrics = aD.metrics && new aD.metrics(this), this.experiments = aD.experiments && new aD.experiments(this), this.exceptions = aD.exceptions && new aD.exceptions(this), this.people = {
            set: (DD, ED, aD) => {
              const cD = Pa(DD) ? {
                [DD]: ED
              } : DD;
              this.setPersonProperties(cD), null == aD || aD({})
            },
            set_once: (DD, ED, aD) => {
              const cD = Pa(DD) ? {
                [DD]: ED
              } : DD;
              this.setPersonProperties(void 0, cD), null == aD || aD({})
            }
          }, this.on("eventCaptured", (DD => oT.info(`send "${null==DD?void 0:DD.event}"`, DD)))
        }
        init(ED, aD, cD) {
          if (cD && cD !== hu) {
            var mD;
            const kD = null !== (mD = Qu[cD]) && void 0 !== mD ? mD : new DD;
            return kD._init(ED, aD, cD), Qu[cD] = kD, Qu[hu][cD] = kD, kD
          }
          return this._init(ED, aD, cD)
        }
        _init(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aD = arguments.length > 2 ? arguments[2] : void 0;
          var cD, mD, TD;
          const vD = Pa(DD) ? DD.trim() : "";
          if (!vD) return oT.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var nD;
          if (this.__loaded) return vD !== (null === (nD = this.config) || void 0 === nD ? void 0 : nD.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${vD}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Uu(ED.defaults), ED.debug = this._checkLocalStorageForDebug(ED.debug), this._originalUserConfig = ED, this._triggered_notifs = [], ED.person_profiles ? this._initialPersonProfilesConfig = ED.person_profiles : ED.process_person && (this._initialPersonProfilesConfig = ED.process_person);
          const sD = Uu(ED.defaults),
            ID = gu(ED),
            uD = zT({}, sD, ID, {
              name: aD,
              token: vD
            });
          wa(sD.rageclick) && wa(ID.rageclick) && (uD.rageclick = zT({}, sD.rageclick, ID.rageclick)), wa(sD.session_recording) && wa(ID.session_recording) && (uD.session_recording = zT({}, sD.session_recording, ID.session_recording)), this.set_config(uD), this.config.on_xhr_error && oT.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = ED.disable_compression ? void 0 : ws.GZipJS;
          const yD = this._is_persistence_disabled(),
            SD = !this._inCookielessMode();
          if (this.persistence = new Ws(this.config, yD, !0, SD), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Ws(bm(bm({}, this.config), {}, {
              persistence: "sessionStorage"
            }), yD, !1, SD), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !yD && Nv._is_supported()) {
            const DD = Nv._parse(this._sessionRegisteredPropertiesStorageKey);
            ba(DD) && DD.forEach((DD => {
              Pa(DD) && this._sessionRegisteredPropKeys.add(DD)
            }))
          } else Nv._remove(this._sessionRegisteredPropertiesStorageKey);
          const CD = bm({}, this.persistence.props),
            FD = bm({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new YI(((DD, ED) => this._send_retriable_request(DD, ED)), this.config.request_queue_config), this._retryQueue = new pI(this), this.__request_queue = [];
          const jD = this._inCookielessMode();
          jD || (this.sessionManager = new au(this), this.sessionPropsManager = new OI(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((DD, ED, aD) => {
            ((null == aD ? void 0 : aD.activityTimeout) || (null == aD ? void 0 : aD.sessionPastMaximumLength) || (null == aD ? void 0 : aD.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (oT.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(jD)
          }), 0)) : (oT.info("Initializing extensions synchronously"), this._initExtensions(jD)), kD.DEBUG = kD.DEBUG || this.config.debug, kD.DEBUG && oT.info("Starting in debug mode", {
            this: this,
            config: ED,
            thisC: bm({}, this.config),
            p: CD,
            s: FD
          }), this.config.identity_distinct_id && !(null === (cD = ED.bootstrap) || void 0 === cD ? void 0 : cD.distinctID) && (ED.bootstrap = bm(bm({}, ED.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const VD = null === (mD = ED.bootstrap) || void 0 === mD ? void 0 : mD.distinctID;
          if (this._hasStableInitialDistinctId = !!VD && !Na(VD), null === (TD = ED.bootstrap) || void 0 === TD ? void 0 : TD.distinctID) {
            const DD = ED.bootstrap.distinctID,
              aD = this.get_distinct_id(),
              cD = this.persistence.get_property(eE);
            if (ED.bootstrap.isIdentifiedID && null != aD && aD !== DD && "anonymous" === cD) this.identify(DD);
            else if (ED.bootstrap.isIdentifiedID && null != aD && aD !== DD && "identified" === cD) oT.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const aD = this.config.get_device_id(mv()),
                cD = ED.bootstrap.isIdentifiedID ? aD : DD;
              this.persistence.set_property(eE, ED.bootstrap.isIdentifiedID ? zE : iE), this.register({
                distinct_id: DD,
                $device_id: cD
              })
            }
          }
          if (jD) this.register_once({
            distinct_id: NE,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const DD = this.config.get_device_id(mv());
            this.register_once({
              distinct_id: DD,
              $device_id: DD
            }, ""), this.persistence.set_property(eE, iE)
          }
          return gT(gE, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), gT(gE, "pageshow", (() => {
            var DD;
            this._isPageUnloading = !1, this._isShutdown || null === (DD = this._retryQueue) || void 0 === DD || DD.resume()
          })), ED.segment ? Pn(this, (() => this._loaded())) : this._loaded(), Wa(this.config._onCapture) && this.config._onCapture !== qu && (oT.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (DD => this.config._onCapture(DD.event, DD)))), this.config.ip && oT.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return mu.apply(this, arguments)
          }().then((DD => {
            DD && this.register({
              [ND]: DD
            })
          })).catch(qu), this
        }
        _isSharedExtension(DD) {
          const ED = DD;
          return Pa(ED.name) && Wa(ED.setup)
        }
        _enrollExtension(DD, ED) {
          var aD = this;
          this._isSharedExtension(DD) ? ED.push(fa((function*() {
            try {
              yield DD.setup(aD._getBrowserClientAdapter())
            } catch (aD) {
              oT.error(`Failed to set up extension "${DD.name}"`, aD);
              try {
                var ED;
                yield null === (ED = DD.dispose) || void 0 === ED ? void 0 : ED.call(DD)
              } catch (ED) {
                oT.error(`Failed to dispose extension "${DD.name}"`, ED)
              }
            }
          }))) : this._extensions.push(DD)
        }
        _enrollFeatureFlags() {
          var ED, aD, cD, mD = this;
          const kD = null !== (ED = null === (aD = this.config.__extensionClasses) || void 0 === aD ? void 0 : aD.featureFlags) && void 0 !== ED ? ED : null === (cD = DD.__defaultExtensionClasses) || void 0 === cD ? void 0 : cD.featureFlags;
          var TD, vD, nD;
          if (kD)
            if (this.featureFlags && this.featureFlags instanceof kD || (null === (TD = this._featureFlagsReloadingUnsubscribe) || void 0 === TD || TD.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new kD(this)), Wa(this.featureFlags.onReloading) && Wa(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const DD = this.featureFlags;
                fa((function*() {
                  try {
                    yield DD.setup(mD._getBrowserClientAdapter())
                  } catch (ED) {
                    oT.error("Failed to set up feature flags", ED);
                    const cD = mD._featureFlagsReloadingUnsubscribe;
                    mD._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == cD || cD()
                    } catch (DD) {
                      oT.error("Failed to unsubscribe feature flag reloading", DD)
                    }
                    try {
                      yield DD.dispose()
                    } catch (DD) {
                      oT.error("Failed to dispose feature flags", DD)
                    }
                  }
                }))()
              }
            } else null === (vD = (nD = this.featureFlags).initialize) || void 0 === vD || vD.call(nD)
        }
        _initExtensions(ED) {
          const aD = performance.now(),
            cD = bm(bm({}, DD.__defaultExtensionClasses), this.config.__extensionClasses),
            mD = [];
          var kD, TD, vD, nD, sD, ID, uD, yD;
          cD.exceptions && this._extensions.push(this.exceptions = null !== (kD = this.exceptions) && void 0 !== kD ? kD : new cD.exceptions(this)), cD.historyAutocapture && this._extensions.push(this.historyAutocapture = new cD.historyAutocapture(this)), cD.tracingHeaders && this._extensions.push(this.tracingHeaders = new cD.tracingHeaders(this)), cD.siteApps && this._extensions.push(this.siteApps = new cD.siteApps(this)), cD.sessionRecording && !ED && this._extensions.push(this.sessionRecording = new cD.sessionRecording(this)), this.config.disable_scroll_properties || mD.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), cD.autocapture && this._enrollExtension(this.autocapture = new cD.autocapture(this), mD), cD.surveys && this._enrollExtension(this.surveys = null !== (TD = this.surveys) && void 0 !== TD ? TD : new cD.surveys(this), mD), cD.logs && this._enrollExtension(this.logs = null !== (vD = this.logs) && void 0 !== vD ? vD : new cD.logs(this), mD), cD.metrics && this._extensions.push(this.metrics = null !== (nD = this.metrics) && void 0 !== nD ? nD : new cD.metrics(this)), cD.conversations && this._extensions.push(this.conversations = null !== (sD = this.conversations) && void 0 !== sD ? sD : new cD.conversations(this)), cD.productTours && this._extensions.push(this.productTours = new cD.productTours(this)), cD.heatmaps && this._extensions.push(this.heatmaps = new cD.heatmaps(this)), cD.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new cD.webVitalsAutocapture(this)), cD.exceptionObserver && this._extensions.push(this.exceptionObserver = new cD.exceptionObserver(this)), cD.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new cD.deadClicksAutocapture(this, wn)), cD.toolbar && this._extensions.push(this.toolbar = null !== (ID = this.toolbar) && void 0 !== ID ? ID : new cD.toolbar(this)), cD.experiments && this._extensions.push(this.experiments = null !== (uD = this.experiments) && void 0 !== uD ? uD : new cD.experiments(this)), cD.webMCP && this._extensions.push(this.webMCP = null !== (yD = this.webMCP) && void 0 !== yD ? yD : new cD.webMCP(this)), this._extensions.forEach((DD => {
            DD.initialize && mD.push((() => {
              var ED;
              null === (ED = DD.initialize) || void 0 === ED || ED.call(DD)
            }))
          })), mD.push((() => {
            if (this._pendingRemoteConfig) {
              const DD = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((ED => {
                var aD;
                return null === (aD = ED.onRemoteConfig) || void 0 === aD ? void 0 : aD.call(ED, DD)
              }))
            }
          })), this._processInitTaskQueue(mD, aD)
        }
        _processInitTaskQueue(DD, ED) {
          for (; DD.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - ED >= 30 && DD.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(DD, ED)
            }), 0));
            const aD = DD.shift();
            if (aD) try {
              aD()
            } catch (DD) {
              oT.error("Error initializing extension:", DD)
            }
          }
          const aD = Math.round(performance.now() - ED);
          this.register_for_session({
            [tE]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [KE]: aD
          }), this.config.__preview_deferred_init_extensions && oT.info(`PostHog extensions initialized (${aD}ms)`)
        }
        _onRemoteConfig(DD) {
          if (!dE || !dE.body) return oT.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(DD)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = DD), this._lastRemoteConfig = DD, this.compression = void 0, DD.ok) {
            var ED;
            const aD = DD.config;
            aD.supportedCompression && !this.config.disable_compression && (this.compression = ya(aD.supportedCompression, ws.GZipJS) ? ws.GZipJS : ya(aD.supportedCompression, ws.Base64) ? ws.Base64 : void 0), (null === (ED = aD.analytics) || void 0 === ED ? void 0 : ED.endpoint) && (this.analyticsDefaultEndpoint = aD.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : fE
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", DD), this._extensions.forEach((ED => {
            var aD;
            return null === (aD = ED.onRemoteConfig) || void 0 === aD ? void 0 : aD.call(ED, DD)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (DD) {
            oT.critical("`loaded` function failed", DD)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Da ? void 0 : Da.hostname)) {
            const DD = Da.hostname,
              ED = this.config.internal_or_test_user_hostname;
            ("string" == typeof ED ? DD === ED : ED.test(DD)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new hs(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var DD;
          this.is_capturing() && this.config.request_batching && (null === (DD = this._requestQueue) || void 0 === DD || DD.enable())
        }
        _dom_loaded() {
          this.is_capturing() && xT(this.__request_queue, (DD => this._send_retriable_request(DD))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var DD, ED, aD, cD, mD, kD;
          this._isPageUnloading = !0, null === (DD = this.surveys) || void 0 === DD || null === (ED = DD.handlePageUnload) || void 0 === ED || ED.call(DD), null === (aD = this.metrics) || void 0 === aD || aD.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(YE), null === (cD = this.logs) || void 0 === cD || cD.flushLogs("sendBeacon"), null === (mD = this._requestQueue) || void 0 === mD || mD.unload(), null === (kD = this._retryQueue) || void 0 === kD || kD.unload()) : this._shouldCapturePageleave() && this.capture(YE, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(DD) {
          hI(this, DD)
        }
        _send_retriable_request(DD, ED) {
          this._retryQueue ? this._retryQueue.retriableRequest(DD, ED) : this._send_request(ED ? bm(bm({}, DD), {}, {
            transport: ED
          }) : DD)
        }
        _execute_array(DD) {
          ru++;
          try {
            let ED;
            const aD = [],
              cD = [],
              mD = [];
            xT(DD, (DD => {
              if (DD)
                if (ED = DD[0], ba(ED)) mD.push(DD);
                else if (Wa(DD)) try {
                DD.call(this)
              } catch (ED) {
                oT.error("Error executing queued PostHog call", DD, ED)
              } else ba(DD) && "alias" === ED ? aD.push(DD) : ba(DD) && -1 !== ED.indexOf("capture") && Wa(this[ED]) ? mD.push(DD) : cD.push(DD)
            }));
            const kD = function(DD, ED) {
              xT(DD, (function(DD) {
                try {
                  if (ba(DD[0])) {
                    let aD = ED;
                    iT(DD, (function(DD) {
                      aD = aD[DD[0]].apply(aD, DD.slice(1))
                    }))
                  } else ED[DD[0]].apply(ED, DD.slice(1))
                } catch (ED) {
                  oT.error("Error executing queued PostHog call", DD, ED)
                }
              }))
            };
            kD(aD, this), kD(cD, this), kD(mD, this)
          } finally {
            ru--
          }
        }
        push(ED) {
          if (ru > 0 && ba(ED) && Pa(ED[0])) {
            const aD = DD.prototype[ED[0]];
            Wa(aD) && aD.apply(this, ED.slice(1))
          } else this._execute_array([ED])
        }
        get _facebookClickIdChannel() {
          return {
            property: KD,
            persistenceKey: HD,
            cookieName: "_fbc",
            pattern: zu,
            register: (DD, ED) => {
              var aD;
              return null === (aD = this.persistence) || void 0 === aD ? void 0 : aD.register({
                [HD]: {
                  value: DD,
                  delivered: ED
                }
              })
            },
            unregister: () => {
              var DD;
              return null === (DD = this.persistence) || void 0 === DD ? void 0 : DD.unregister(HD)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: QD,
            persistenceKey: rD,
            cookieName: "_fbp",
            pattern: fu,
            register: (DD, ED) => {
              var aD;
              return null === (aD = this.persistence) || void 0 === aD ? void 0 : aD.register({
                [rD]: {
                  value: DD,
                  delivered: ED
                }
              })
            },
            unregister: () => {
              var DD;
              return null === (DD = this.persistence) || void 0 === DD ? void 0 : DD.unregister(rD)
            }
          }
        }
        _getPersistedMetaIdentifier(DD) {
          var ED;
          const aD = null === (ED = this.persistence) || void 0 === ED ? void 0 : ED.get_property(DD.persistenceKey);
          return Pa(aD) && DD.pattern.test(aD) ? {
            value: aD,
            delivered: !1
          } : wa(aD) && Pa(aD.value) && DD.pattern.test(aD.value) ? {
            value: aD.value,
            delivered: !0 === aD.delivered
          } : void 0
        }
        _storeMetaIdentifier(DD, ED, aD) {
          return ED === (null == aD ? void 0 : aD.value) ? {
            value: ED,
            pending: !aD.delivered
          } : (DD.register(ED, !1), {
            value: ED,
            pending: !0
          })
        }
        _readMetaCookie(DD) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const ED = OT(DD.cookieName);
          return Pa(ED) && DD.pattern.test(ED) ? ED : void 0
        }
        _updateFacebookClickId(DD, ED, aD, cD) {
          if (!this.persistence) return;
          const mD = this._facebookClickIdChannel;
          this.persistence.refreshKey(mD.persistenceKey);
          const kD = this._getPersistedMetaIdentifier(mD);
          if (cD) return void mD.unregister();
          if (aD) return Pa(ED) && zu.test(ED) ? this._storeMetaIdentifier(mD, ED, kD) : void mD.unregister();
          const TD = Pa(DD) && iu.test(DD) ? DD : void 0,
            vD = this._readMetaCookie(mD);
          return vD && ((DD, ED, aD) => {
            const cD = DD.split(".");
            if (ED) return cD[3] === ED;
            if (!aD) return !0;
            const mD = aD.value.split(".");
            return cD[3] === mD[3] || Number(cD[2]) > Number(mD[2])
          })(vD, TD, kD) ? this._storeMetaIdentifier(mD, vD, kD) : TD ? (null == kD ? void 0 : kD.value.split(".")[3]) === TD ? {
            value: kD.value,
            pending: !kD.delivered
          } : this._storeMetaIdentifier(mD, `fb.1.${Date.now()}.${TD}`, kD) : kD ? {
            value: kD.value,
            pending: !kD.delivered
          } : void 0
        }
        _updateFacebookBrowserId(DD, ED, aD) {
          if (!this.persistence) return;
          const cD = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(cD.persistenceKey);
          const mD = this._getPersistedMetaIdentifier(cD);
          if (aD) return void cD.unregister();
          if (ED) return Pa(DD) && fu.test(DD) ? this._storeMetaIdentifier(cD, DD, mD) : void cD.unregister();
          const kD = this._readMetaCookie(cD);
          return kD ? this._storeMetaIdentifier(cD, kD, mD) : mD ? {
            value: mD.value,
            pending: !mD.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(DD, ED) {
          if (!this.persistence) return;
          this.persistence.refreshKey(DD.persistenceKey);
          const aD = this._getPersistedMetaIdentifier(DD);
          (null == aD ? void 0 : aD.value) !== ED || aD.delivered || DD.register(ED, !0)
        }
        capture(DD, ED, aD) {
          var cD, mD;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void oT.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Aa(DD) || !Pa(DD)) return void oT.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === DD && this._inCookielessMode()) return;
          const kD = !this.config.opt_out_useragent_filter && this._is_bot();
          if (kD && !this.config.__preview_capture_bot_pageviews) return;
          const TD = (null == aD ? void 0 : aD.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == TD ? void 0 : TD.isRateLimited) return void oT.critical("This capture call is ignored due to client rate limiting.");
          let vD;
          (null == ED ? void 0 : ED.$current_url) && !Pa(null == ED ? void 0 : ED.$current_url) && (oT.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == ED || delete ED.$current_url), "$exception" !== DD || (null == aD ? void 0 : aD._originatedFromCaptureException) || oT.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (vD = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const nD = new Date,
            sD = (null == aD ? void 0 : aD.timestamp) || nD,
            ID = sm(null == aD ? void 0 : aD.uuid, mv);
          let uD = {
            uuid: ID,
            event: DD,
            properties: this.calculateEventProperties(DD, ED || {}, sD, ID)
          };
          "$pageview" === DD && this.config.__preview_capture_bot_pageviews && kD && (uD.event = "$bot_pageview", uD.properties.$browser_type = "bot"), TD && (uD.properties.$lib_rate_limit_remaining_tokens = TD.remainingTokens);
          const yD = "$feature_flag_called" === DD && !1 === uD.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == aD ? void 0 : aD.$set) && !yD && (uD.$set = null == aD ? void 0 : aD.$set);
          const SD = wa(null == ED ? void 0 : ED.$set) ? ED.$set : void 0,
            CD = ba(null == ED ? void 0 : ED.$unset) ? ED.$unset : [],
            FD = (null == aD ? void 0 : aD.$unset) || [],
            jD = DD => {
              var ED;
              const cD = !!(null == aD ? void 0 : aD.$set) && DD in aD.$set;
              return {
                hasProvided: cD || !!SD && DD in SD,
                provided: cD ? null == aD || null === (ED = aD.$set) || void 0 === ED ? void 0 : ED[DD] : null == SD ? void 0 : SD[DD],
                unset: -1 !== CD.indexOf(DD) || -1 !== FD.indexOf(DD)
              }
            },
            VD = jD(KD),
            eD = jD(QD),
            bD = [{
              channel: this._facebookClickIdChannel,
              hasProvided: VD.hasProvided,
              update: this._updateFacebookClickId(null == vD ? void 0 : vD.fbclid, VD.provided, VD.hasProvided, VD.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: eD.hasProvided,
              update: this._updateFacebookBrowserId(eD.provided, eD.hasProvided, eD.unset)
            }];
          for (const {
              channel: KD,
              hasProvided: QD,
              update: rD
            }
            of bD) rD && !0 === uD.properties.$process_person_profile && rD.pending && !QD && !yD && (uD.$set = bm({
            [KD.property]: rD.value
          }, uD.$set));
          const WD = null == aD ? void 0 : aD.$unset;
          WD && (uD.$unset = WD);
          const wD = yD ? void 0 : this._calculate_set_once_properties(null == aD ? void 0 : aD.$set_once, DD !== pE, DD === UE);
          if (wD && (uD.$set_once = wD), (null == aD ? void 0 : aD._noTruncate) || (MD = this.config.properties_string_max_length, uD = function(DD, ED) {
              const aD = new Set;
              return function DD(cD, mD) {
                if (cD !== Object(cD)) return ED ? ED(cD) : cD;
                if (aD.has(cD)) return;
                let kD;
                if (aD.add(cD), ba(cD)) kD = [], xT(cD, (ED => {
                  kD.push(DD(ED))
                }));
                else {
                  const ED = {};
                  iT(Ra(cD) ? YT(cD) : cD, ((cD, mD) => {
                    aD.has(cD) || (ED[mD] = DD(cD, mD))
                  })), kD = ED
                }
                return kD
              }(DD)
            }(uD, (DD => Pa(DD) ? DD.slice(0, MD) : DD))), uD.timestamp = sD, Aa(null == aD ? void 0 : aD.timestamp) || (uD.properties.$event_time_override_provided = !0, uD.properties.$event_time_override_system_time = nD), yD && (uD.properties = function(DD) {
              let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const aD = {},
                cD = ED => {
                  void 0 !== DD[ED] && (aD[ED] = DD[ED])
                };
              return jk.forEach(cD), ED.forEach(cD), aD
            }(uD.properties, lu)), DD === Ks || DD === Hs) {
            const aD = null == ED ? void 0 : ED[Qs],
              cD = null == ED ? void 0 : ED[rs];
            eu({
              id: aD,
              current_iteration: cD
            }), uD.$set = bm(bm({}, uD.$set), {}, {
              [ku({
                id: aD,
                current_iteration: cD
              }, DD === Hs ? "responded" : "dismissed")]: !0
            })
          } else DD === ts && (uD.$set = bm(bm({}, uD.$set), {}, {
            [qs]: (new Date).toISOString()
          }));
          var MD;
          if (DD === os) {
            const DD = null == ED ? void 0 : ED[xs];
            DD && (uD.$set = bm(bm({}, uD.$set), {}, {
              [`${Ls}/${DD}`]: (new Date).toISOString()
            }))
          }
          const AD = bm(bm({}, uD.properties.$set), uD.$set);
          if (Ma(AD) || this.setPersonPropertiesForFlags(AD), !ta(this.config.before_send)) {
            const DD = this._runBeforeSend(uD);
            if (!DD) return;
            uD = DD, uD.uuid = sm(uD.uuid, mv)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && xu(DD) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const PD = bD.filter((DD => {
            let {
              channel: ED,
              update: aD
            } = DD;
            var cD, mD, kD;
            const TD = null !== (cD = null === (mD = uD.$set) || void 0 === mD ? void 0 : mD[ED.property]) && void 0 !== cD ? cD : wa(null === (kD = uD.properties) || void 0 === kD ? void 0 : kD.$set) ? uD.properties.$set[ED.property] : void 0;
            return (null == aD ? void 0 : aD.pending) && TD === aD.value
          }));
          this._internalEventEmitter.emit("eventCaptured", uD);
          const ND = null !== (cD = null == aD ? void 0 : aD._url) && void 0 !== cD ? cD : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            GD = "recordings" === (null == aD ? void 0 : aD._batchKey) || /\/s\/(?:\?|$)/.test(ND),
            tD = bm(bm(bm({
              method: "POST",
              url: ND,
              data: uD,
              compression: "best-available",
              preferSyncCompression: null == aD ? void 0 : aD.send_instantly,
              timestampMode: GD ? "body" : "capture-body",
              batchKey: null == aD ? void 0 : aD._batchKey
            }, GD && (null === (mD = uD.properties) || void 0 === mD ? void 0 : mD.$session_id) ? {
              batchGroup: uD.properties.$session_id + (uD.properties.$window_id ? `-${uD.properties.$window_id}` : "")
            } : {}), (null == aD ? void 0 : aD.transport) ? {
              transport: aD.transport
            } : {}), PD.length ? {
              fireCallbackOnDrop: !0,
              callback: DD => {
                if (DD.statusCode >= 200 && 300 > DD.statusCode)
                  for (const {
                      channel: ED,
                      update: aD
                    }
                    of PD) this._markMetaIdentifierDelivered(ED, aD.value)
              }
            } : {});
          if (!this.config.request_batching || aD && !(null == aD ? void 0 : aD._batchKey) || (null == aD ? void 0 : aD.send_instantly)) {
            var HD;
            let DD;
            !tD.transport && !tD.callback && Ma(null !== (HD = this.config.request_headers) && void 0 !== HD ? HD : {}) && this._isPageUnloading && (DD = "sendBeacon"), this._send_retriable_request(tD, DD)
          } else this._requestQueue.enqueue(tD);
          return uD
        }
        _addCaptureHook(DD) {
          return this.on("eventCaptured", (ED => DD(ED.event, ED)))
        }
        getExtension(DD) {
          var ED;
          return null === (ED = this._browserClientAdapter) || void 0 === ED ? void 0 : ED.getExtension(DD)
        }
        _getBrowserClientAdapter() {
          var DD;
          return null !== (DD = this._browserClientAdapter) && void 0 !== DD ? DD : this._browserClientAdapter = new Hu(this)
        }
        _registerExtensionEventProperties(DD) {
          this._extensionEventPropertyProducers.push(DD);
          let ED = !0;
          return () => {
            if (!ED) return;
            ED = !1;
            const aD = this._extensionEventPropertyProducers.indexOf(DD); - 1 !== aD && this._extensionEventPropertyProducers.splice(aD, 1)
          }
        }
        _processCookieIdentityChange() {
          let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ED, aD, cD;
          return !!(null === (ED = this.persistence) || void 0 === ED ? void 0 : ED.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (cD = this.sessionPersistence) || void 0 === cD || cD.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (aD = this.featureFlags) || void 0 === aD || aD.reset(), DD && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(DD, ED, aD, cD, kD) {
          if (aD = aD || new Date, !this.persistence || !this.sessionPersistence) return ED;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const TD = kD ? void 0 : this.persistence.remove_event_timer(DD);
          let vD = bm({}, ED);
          if (vD.token = this.config.token, vD.$config_defaults = this.config.defaults, this._inCookielessMode() && (vD[GE] = !0), "$snapshot" === DD) {
            const DD = bm(bm({}, this.persistence.properties()), this.sessionPersistence.properties());
            return vD.distinct_id = DD.distinct_id, (!Pa(vD.distinct_id) && !Ka(vD.distinct_id) || Na(vD.distinct_id)) && oT.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), vD
          }
          const nD = function(DD, ED, aD) {
            let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var kD, TD, vD, nD;
            if (!ka) return {};
            const sD = DD ? [...Yn, ...ED || []] : [],
              [ID, uD] = gc(ka),
              [yD, SD] = function(DD) {
                for (let ED = 0; Dm.length > ED; ED++) {
                  const [aD, cD, mD] = Dm[ED], kD = DD.match(aD);
                  if (kD) {
                    const ED = mD && DD.match(mD) || kD;
                    return [cD, (null == ED ? void 0 : ED[1]) || ""]
                  }
                }
                return ["", ""]
              }(ka),
              CD = function() {
                const DD = "u" > typeof navigator ? navigator : void 0;
                return (null == DD ? void 0 : DD.brave) ? {
                  brave: !0
                } : {}
              }(),
              FD = {};
            Aa(aD) || (FD.detectGoogleSearchApp = aD);
            const jD = {},
              VD = null === (kD = navigator) || void 0 === kD || null === (kD = kD.userAgentData) || void 0 === kD ? void 0 : kD.platform,
              eD = null === (TD = navigator) || void 0 === TD ? void 0 : TD.maxTouchPoints,
              bD = null == gE || null === (vD = gE.screen) || void 0 === vD ? void 0 : vD.width,
              WD = null == gE || null === (nD = gE.screen) || void 0 === nD ? void 0 : nD.height,
              wD = null == gE ? void 0 : gE.devicePixelRatio;
            Aa(VD) || (jD.userAgentDataPlatform = VD), Aa(eD) || (jD.maxTouchPoints = eD), Aa(bD) || (jD.screenWidth = bD), Aa(WD) || (jD.screenHeight = WD), Aa(wD) || (jD.devicePixelRatio = wD);
            const MD = zT(hT({
              $os: ID,
              $os_version: uD,
              $browser: hc(ka, navigator.vendor, CD, FD),
              $webview_app: yD,
              $webview_app_version: SD,
              $device: Zc(ka),
              $device_type: Oc(ka, jD),
              $timezone: Bn(),
              $timezone_offset: Ts()
            }), {
              $current_url: fn(cD ? um(null == Da ? void 0 : Da.href) : null == Da ? void 0 : Da.href, sD, pn),
              $host: null == Da ? void 0 : Da.host,
              $pathname: null == Da ? void 0 : Da.pathname,
              $raw_user_agent: ka.length > 1e3 ? ka.substring(0, 997) + "..." : ka,
              $browser_version: Uc(ka, navigator.vendor, CD, FD),
              $browser_language: Ds(),
              $browser_language_prefix: Es(),
              $screen_height: null == gE ? void 0 : gE.screen.height,
              $screen_width: null == gE ? void 0 : gE.screen.width,
              $viewport_height: null == gE ? void 0 : gE.innerHeight,
              $viewport_width: null == gE ? void 0 : gE.innerWidth,
              $lib: mD.LIB_NAME,
              $lib_version: mD.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return mD.SDK_DIST_CHANNEL && (MD.$sdk_dist_channel = mD.SDK_DIST_CHANNEL), MD
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: DD,
              windowId: ED
            } = this.sessionManager.checkAndGetSessionAndWindowId(kD, aD.getTime(), !0);
            vD.$session_id = DD, vD.$window_id = ED
          }
          this.sessionPropsManager && zT(vD, this.sessionPropsManager.getSessionProps());
          try {
            var sD;
            if (this.sessionRecording) {
              const ED = this.sessionRecording.sdkDebugProperties,
                aD = !this._replayDebugPropertiesPaused && xu(DD);
              for (const DD in ED)(aD || ya(ou, DD)) && (vD[DD] = ED[DD])
            }
            vD.$sdk_debug_retry_queue_size = null === (sD = this._retryQueue) || void 0 === sD ? void 0 : sD.length
          } catch (DD) {
            vD.$sdk_debug_error_capturing_properties = String(DD)
          }
          let ID;
          if (this.requestRouter.region === yu && (vD.$lib_custom_api_host = this.config.api_host), ID = "$pageview" !== DD || kD ? "$pageleave" !== DD || kD ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(aD) : this.pageViewManager.doPageView(aD, cD), vD = zT(vD, ID), "$pageview" === DD && dE && (vD.title = dE.title), !Aa(TD)) {
            const DD = aD.getTime() - TD;
            vD.$duration = parseFloat((DD / 1e3).toFixed(3))
          }
          ka && this.config.opt_out_useragent_filter && (vD.$browser_type = this._is_bot() ? "bot" : "browser");
          const uD = this.persistence.properties(),
            yD = this.sessionPersistence.properties(),
            SD = vD.$groups,
            CD = uD.$groups;
          wa(SD) && !Ma(SD) && (vD.$groups = bm(bm({}, wa(CD) ? CD : {}), SD)), iT(["$referrer", "$referring_domain"], (DD => {
            DD in uD && delete yD[DD]
          }));
          const FD = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const mD of this._extensionEventPropertyProducers.slice()) try {
              zT(FD, mD())
            } catch (DD) {
              oT.error("Failed to produce browser extension event properties", DD)
            }
          vD = zT({}, nD, uD, yD, bm(bm({}, FD), vD)), vD.$is_identified = this._isIdentified(), ba(this.config.property_denylist) ? iT(this.config.property_denylist, (function(DD) {
            delete vD[DD]
          })) : oT.error(Xu + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const jD = this.config.sanitize_properties;
          jD && (oT.error(Ru), vD = jD(vD, DD));
          const VD = this._hasPersonProcessing();
          return vD.$process_person_profile = VD, VD && !kD && this._requirePersonProcessing("_calculate_event_properties"), vD
        }
        _calculate_set_once_properties(DD) {
          let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var cD;
          if (!this.persistence || !this._hasPersonProcessing()) return DD;
          if (this._personProcessingSetOncePropertiesSent && !aD) return DD;
          const mD = this.persistence.get_initial_props(),
            kD = null === (cD = this.sessionPropsManager) || void 0 === cD ? void 0 : cD.getSetOnceProps();
          let TD = zT({}, mD, kD || {}, DD || {});
          const vD = this.config.sanitize_properties;
          return vD && (oT.error(Ru), TD = vD(TD, "$set_once")), ED && (this._personProcessingSetOncePropertiesSent = !0), Ma(TD) ? void 0 : TD
        }
        register(DD, ED) {
          var aD;
          null === (aD = this.persistence) || void 0 === aD || aD.register(DD, ED)
        }
        register_once(DD, ED, aD) {
          var cD;
          null === (cD = this.persistence) || void 0 === cD || cD.register_once(DD, ED, aD)
        }
        register_for_session(DD) {
          var ED, aD;
          null === (ED = this.persistence) || void 0 === ED || ED.syncCookieProperties(), this._processCookieIdentityChange(), null === (aD = this.sessionPersistence) || void 0 === aD || aD.register(DD), Object.keys(DD).forEach((DD => this._sessionRegisteredPropKeys.add(DD))), this._persistSessionRegisteredPropKeys()
        }
        unregister(DD) {
          var ED;
          null === (ED = this.persistence) || void 0 === ED || ED.unregister(DD)
        }
        unregister_for_session(DD) {
          var ED;
          null === (ED = this.sessionPersistence) || void 0 === ED || ED.unregister(DD), this._sessionRegisteredPropKeys.delete(DD), this._persistSessionRegisteredPropKeys()
        }
        _register_single(DD, ED) {
          this.register({
            [DD]: ED
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((DD => {
            var ED;
            null === (ED = this.sessionPersistence) || void 0 === ED || ED.unregister(DD)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var DD;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (DD = this.sessionPersistence) || void 0 === DD ? void 0 : DD._disabled) || !Nv._is_supported()) return void Nv._remove(this._sessionRegisteredPropertiesStorageKey);
          const ED = [];
          this._sessionRegisteredPropKeys.forEach((DD => ED.push(DD))), ED.length > 0 ? Nv._set(this._sessionRegisteredPropertiesStorageKey, ED) : Nv._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(DD, ED) {
          var aD;
          return null === (aD = this.featureFlags) || void 0 === aD ? void 0 : aD.getFeatureFlag(DD, ED)
        }
        getFeatureFlagPayload(DD) {
          var ED;
          return null === (ED = this.featureFlags) || void 0 === ED ? void 0 : ED.getFeatureFlagPayload(DD)
        }
        getFeatureFlagResult(DD, ED) {
          var aD;
          return null === (aD = this.featureFlags) || void 0 === aD ? void 0 : aD.getFeatureFlagResult(DD, ED)
        }
        getAllFeatureFlags() {
          var DD, ED;
          return null !== (DD = null === (ED = this.featureFlags) || void 0 === ED ? void 0 : ED.getAllFeatureFlags()) && void 0 !== DD ? DD : []
        }
        isFeatureEnabled(DD, ED) {
          var aD, cD;
          return null !== (aD = null === (cD = this.featureFlags) || void 0 === cD ? void 0 : cD.isFeatureEnabled(DD, ED)) && void 0 !== aD ? aD : null == ED ? void 0 : ED.defaultValue
        }
        reloadFeatureFlags() {
          var DD;
          null === (DD = this.featureFlags) || void 0 === DD || DD.reloadFeatureFlags()
        }
        updateFlags(DD, ED, aD) {
          var cD;
          null === (cD = this.featureFlags) || void 0 === cD || cD.updateFlags(DD, ED, aD)
        }
        updateEarlyAccessFeatureEnrollment(DD, ED, aD) {
          var cD;
          null === (cD = this.featureFlags) || void 0 === cD || cD.updateEarlyAccessFeatureEnrollment(DD, ED, aD)
        }
        getEarlyAccessFeatures(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            aD = arguments.length > 2 ? arguments[2] : void 0;
          var cD;
          return null === (cD = this.featureFlags) || void 0 === cD ? void 0 : cD.getEarlyAccessFeatures(DD, ED, aD)
        }
        on(DD, ED) {
          return this._internalEventEmitter.on(DD, ED)
        }
        onFeatureFlags(DD) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(DD) : (DD([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(DD) {
          return this.surveys ? this.surveys.onSurveysLoaded(DD) : (DD([], {
            isLoaded: !1,
            error: Ju
          }), () => {})
        }
        onSessionId(DD) {
          var ED, aD;
          return null !== (ED = null === (aD = this.sessionManager) || void 0 === aD ? void 0 : aD.onSessionId(DD)) && void 0 !== ED ? ED : () => {}
        }
        getSurveys(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(DD, ED) : DD([], {
            isLoaded: !1,
            error: Ju
          })
        }
        getActiveMatchingSurveys(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(DD, ED) : DD([], {
            isLoaded: !1,
            error: Ju
          })
        }
        onActiveMatchingSurveysChanged(DD) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(DD) : (DD([], {
            isLoaded: !1,
            error: Ju
          }), () => {})
        }
        renderSurvey(DD, ED) {
          var aD;
          null === (aD = this.surveys) || void 0 === aD || aD.renderSurvey(DD, ED)
        }
        displaySurvey(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wu;
          var aD;
          null === (aD = this.surveys) || void 0 === aD || aD.displaySurvey(DD, ED)
        }
        cancelPendingSurvey(DD) {
          var ED;
          null === (ED = this.surveys) || void 0 === ED || ED.cancelPendingSurvey(DD)
        }
        canRenderSurvey(DD) {
          var ED, aD;
          return null !== (ED = null === (aD = this.surveys) || void 0 === aD ? void 0 : aD.canRenderSurvey(DD)) && void 0 !== ED ? ED : {
            visible: !1,
            disabledReason: Ju
          }
        }
        canRenderSurveyAsync(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var aD, cD;
          return null !== (aD = null === (cD = this.surveys) || void 0 === cD ? void 0 : cD.canRenderSurveyAsync(DD, ED)) && void 0 !== aD ? aD : Promise.resolve({
            visible: !1,
            disabledReason: Ju
          })
        }
        _validateIdentifyId(DD) {
          return !DD || Na(DD) ? (oT.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === DD ? (oT.critical(`The string "${DD}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(DD.toLowerCase()) && !["undefined", "null"].includes(DD.toLowerCase()) || (oT.critical(`The string "${DD}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(DD, ED, aD) {
          if (!this.__loaded || !this.persistence) return oT.uninitializedWarning("posthog.identify");
          if (Ka(DD) && (DD = DD.toString(), oT.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(DD)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const cD = this.get_distinct_id(),
            mD = this.persistence.syncCookieProperties() && this.get_distinct_id() !== cD,
            kD = this._processCookieIdentityChange(!1),
            TD = this.persistence._beginCookieSyncSuppression();
          let vD = !1;
          try {
            const cD = this.get_distinct_id();
            this.register({
              $user_id: DD
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: cD
            }, ""), DD !== cD && DD !== this.get_property("__alias") && (this.unregister(GD), this.register({
              distinct_id: DD
            }));
            const TD = (this.persistence.get_property("$user_state") || "anonymous") === iE,
              sD = DD !== cD,
              ID = !sD && TD;
            if (sD && TD) {
              var nD;
              const mD = this.config.reuseAnonymousId ? {
                distinct_id: DD
              } : {
                distinct_id: DD,
                $anon_distinct_id: cD
              };
              this.persistence.set_property(eE, zE), this.setPersonPropertiesForFlags({
                $set: ED || {},
                $set_once: aD || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", mD, {
                $set: ED || {},
                $set_once: aD || {}
              }) && (this._cachedPersonProperties = uu(DD, ED, aD)), null === (nD = this.featureFlags) || void 0 === nD || nD.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : cD)
            } else if (ID) {
              this.persistence.set_property(eE, zE);
              const cD = ED || {},
                mD = aD || {};
              this.setPersonPropertiesForFlags({
                $set: cD,
                $set_once: mD
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: cD,
                $set_once: mD
              }) && (this._cachedPersonProperties = uu(DD, ED, aD))
            } else(ED || aD) && this.setPersonProperties(ED, aD);
            sD || mD || kD ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(jD)) : ID && (ED || aD) && this.reloadFeatureFlags(), vD = !0
          } finally {
            TD && this.persistence._endCookieSyncSuppression(vD)
          }
        }
        setPersonProperties(DD, ED) {
          if (!DD && !ED) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const aD = uu(this.get_distinct_id(), DD, ED);
          this._cachedPersonProperties !== aD ? (this.setPersonPropertiesForFlags({
            $set: DD || {},
            $set_once: ED || {}
          }, !0), this.capture("$set", {
            $set: DD || {},
            $set_once: ED || {}
          }) && (this._cachedPersonProperties = aD)) : oT.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(DD) {
          var ED;
          const aD = (ba(DD) ? DD : [DD]).filter((DD => Pa(DD) && DD.length > 0));
          0 !== aD.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (ED = this.featureFlags) || void 0 === ED || ED.unsetPersonPropertiesForFlags(aD, !0), this.capture("$set", {
            $unset: aD
          }), this._cachedPersonProperties = null)
        }
        group(DD, ED, aD) {
          var cD;
          if (!DD || !ED) return void oT.error("posthog.group requires a group type and group key");
          null === (cD = this.persistence) || void 0 === cD || cD.syncCookieProperties(), this._processCookieIdentityChange();
          const mD = this.getGroups(),
            kD = mD[DD] !== ED;
          if (kD && this.resetGroupPropertiesForFlags(DD), this.register({
              $groups: bm(bm({}, mD), {}, {
                [DD]: ED
              })
            }), (kD || aD) && this._hasPersonProcessing()) {
            const cD = {
              $group_type: DD,
              $group_key: ED
            };
            aD && (cD.$group_set = aD), this.capture(pE, cD)
          }
          aD && this.setGroupPropertiesForFlags({
            [DD]: aD
          }), kD && !aD && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(DD) {
          let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var aD;
          null === (aD = this.featureFlags) || void 0 === aD || aD.setPersonPropertiesForFlags(DD, ED)
        }
        resetPersonPropertiesForFlags() {
          let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ED;
          null === (ED = this.featureFlags) || void 0 === ED || ED.resetPersonPropertiesForFlags(DD)
        }
        setGroupPropertiesForFlags(DD) {
          let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var aD;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (aD = this.featureFlags) || void 0 === aD || aD.setGroupPropertiesForFlags(DD, ED))
        }
        resetGroupPropertiesForFlags(DD) {
          var ED;
          null === (ED = this.featureFlags) || void 0 === ED || ED.resetGroupPropertiesForFlags(DD)
        }
        reset(DD) {
          const ED = Qa(DD) ? DD : null == DD ? void 0 : DD.resetDeviceID,
            aD = Qa(DD) || null == DD ? void 0 : DD.bootstrap;
          this._reset(ED, !1, aD)
        }
        _reset(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            aD = arguments.length > 2 ? arguments[2] : void 0;
          var cD, mD, kD, TD, vD, nD;
          if (oT.info("reset"), !this.__loaded) return oT.uninitializedWarning("posthog.reset");
          const sD = null == aD ? void 0 : aD.sessionID;
          this.config.bootstrap = aD || (null === (cD = this._originalUserConfig) || void 0 === cD ? void 0 : cD.bootstrap) || {}, null === (mD = this.featureFlags) || void 0 === mD || null === (kD = mD.updateConfig) || void 0 === kD || kD.call(mD, this.config, this._shouldDisableFlags());
          const ID = this.get_property(PD),
            uD = this.get_property(ND),
            yD = this.get_property(lD);
          null === (TD = this.sessionRecording) || void 0 === TD || TD.flushBeforeIdentityReset();
          const SD = this.is_capturing();
          ED || this.consent.reset(), ED || !SD || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const CD = null === (vD = this.persistence) || void 0 === vD || null === (nD = vD._beginCookieSyncSuppression) || void 0 === nD ? void 0 : nD.call(vD),
            FD = this._isConsentTransition;
          this._isConsentTransition = FD || ED;
          let jD = !1;
          try {
            var VD, eD, bD, WD, wD, MD, AD, GD, tD, KD, HD, QD, rD;
            if (null === (VD = this.persistence) || void 0 === VD || VD.clear(), null === (eD = this.sessionPersistence) || void 0 === eD || eD.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Aa(yD) || null === (KD = this.persistence) || void 0 === KD || KD.register({
                $session_recording_remote_config: yD
              }), null === (bD = this.surveys) || void 0 === bD || bD.reset(), null === (WD = this.featureFlags) || void 0 === WD || WD.reset(), null === (wD = this.conversations) || void 0 === wD || wD.reset(), null === (MD = this.logs) || void 0 === MD || MD.reset(), null === (AD = this.metrics) || void 0 === AD || AD.reset(), null === (GD = this.persistence) || void 0 === GD || GD.set_property("$user_state", "anonymous"), null === (tD = this.sessionManager) || void 0 === tD || tD.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: NE,
              $device_id: null
            }, "");
            else {
              const ED = this.config.get_device_id(mv());
              this.register_once({
                distinct_id: ED,
                $device_id: DD ? ED : ID
              }, ""), DD || Aa(uD) || this.register({
                [ND]: uD
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), aD && (aD.distinctID && !this._inCookielessMode() && (null === (rD = this.persistence) || void 0 === rD || rD.set_property("$user_state", aD.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: aD.distinctID
              })), null === (HD = this.featureFlags) || void 0 === HD || HD.initialize(), !ta(sD) && !(null === (QD = this.sessionManager) || void 0 === QD ? void 0 : QD.setBootstrapSessionId(sD, !0)))) {
              const DD = bm({}, aD);
              delete DD.sessionID, this.config.bootstrap = DD
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, jD = !0
          } finally {
            var qD, BD;
            this._isConsentTransition = FD, CD && (null === (qD = this.persistence) || void 0 === qD || null === (BD = qD._endCookieSyncSuppression) || void 0 === BD || BD.call(qD, jD))
          }
          this.reloadFeatureFlags()
        }
        shutdown(DD) {
          var ED = this;
          return fa((function*() {
            if (!ED.__loaded) return void oT.uninitializedWarning("posthog.shutdown");
            ED._isShutdown = !0, clearTimeout(ED._extensionInitTimeout), ED._extensionInitTimeout = void 0;
            const DD = ED._featureFlagsReloadingUnsubscribe;
            ED._featureFlagsReloadingUnsubscribe = void 0;
            for (const aD of [() => {
                var DD;
                return null === (DD = ED.sessionRecording) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = ED.logs) || void 0 === DD ? void 0 : DD.flushLogs("sendBeacon")
              }, () => {
                var DD;
                return null === (DD = ED.metrics) || void 0 === DD ? void 0 : DD.flush("sendBeacon")
              }, () => {
                var DD;
                return null === (DD = ED.metrics) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = ED.logs) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = ED.surveys) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = ED.autocapture) || void 0 === DD ? void 0 : DD.dispose()
              }, () => null == DD ? void 0 : DD(), () => {
                var DD;
                return null === (DD = ED._requestQueue) || void 0 === DD ? void 0 : DD.unload()
              }, () => {
                var DD;
                return null === (DD = ED._retryQueue) || void 0 === DD ? void 0 : DD.unload()
              }, () => {
                var DD;
                return null === (DD = ED.featureFlags) || void 0 === DD ? void 0 : DD.destroy()
              }, () => {
                var DD;
                return null === (DD = ED.persistence) || void 0 === DD ? void 0 : DD.destroy()
              }, () => {
                var DD;
                return null === (DD = ED.sessionPersistence) || void 0 === DD ? void 0 : DD.destroy()
              }]) try {
              const DD = aD();
              DD && Wa(DD.then) && DD.then(void 0, (DD => {
                oT.error("Error during shutdown", DD)
              }))
            } catch (DD) {
              oT.error("Error during shutdown", DD)
            }
          }))()
        }
        setIdentity(DD, ED) {
          var aD;
          delete this.config.identity_claims, this.config.identity_distinct_id = DD, this.config.identity_hash = ED, this.alias(DD), null === (aD = this.conversations) || void 0 === aD || aD._onIdentityChanged()
        }
        clearIdentity() {
          var DD;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (DD = this.conversations) || void 0 === DD || DD._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var DD, ED;
          return null !== (DD = null === (ED = this.sessionManager) || void 0 === ED ? void 0 : ED.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== DD ? DD : ""
        }
        get_session_replay_url(DD) {
          if (!this.sessionManager) return "";
          const {
            sessionId: ED,
            sessionStartTimestamp: aD
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let cD = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${ED}`);
          if ((null == DD ? void 0 : DD.withTimestamp) && aD) {
            var mD;
            const ED = null !== (mD = DD.timestampLookBack) && void 0 !== mD ? mD : 10;
            if (!aD) return cD;
            cD += `?t=${Math.max(Math.floor(((new Date).getTime()-aD)/1e3)-ED,0)}`
          }
          return cD
        }
        alias(DD, ED) {
          return DD === this.get_property("$people_distinct_id") ? (oT.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Aa(ED) && (ED = this.get_distinct_id()), DD !== ED ? (this._register_single(GD, DD), this.capture("$create_alias", {
            alias: DD,
            distinct_id: ED
          })) : (oT.warn("alias matches current distinct_id - skipping api call."), this.identify(DD), -1)) : void 0
        }
        set_config(DD) {
          const ED = bm({}, this.config);
          if (wa(DD)) {
            var aD, cD, mD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD;
            zT(this.config, gu(DD));
            const wD = this._is_persistence_disabled();
            if (this.persistence) {
              const DD = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var VD, eD;
              if (DD && this.sessionPersistence !== this.persistence && (null === (VD = this.sessionPersistence) || void 0 === VD || VD.remove(), null === (eD = this.sessionPersistence) || void 0 === eD || eD.destroy()), this.persistence.update_config(this.config, ED, wD), DD) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Ws(bm(bm({}, this.config), {}, {
                persistence: "sessionStorage"
              }), wD, !1);
              else {
                var bD;
                null === (bD = this.sessionPersistence) || void 0 === bD || bD.update_config(bm(bm({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), bm(bm({}, ED), {}, {
                  persistence: "sessionStorage"
                }), wD)
              }
            }
            const MD = this._checkLocalStorageForDebug(this.config.debug);
            var WD;
            Qa(MD) && (this.config.debug = MD), Qa(this.config.debug) && (this.config.debug ? (kD.DEBUG = !0, uv._is_supported() && uv._set("ph_debug", !0), oT.info("set_config", {
              config: DD,
              oldConfig: ED,
              newConfig: bm({}, this.config)
            })) : (kD.DEBUG = !1, uv._is_supported() && uv._remove("ph_debug"))), null === (aD = this.featureFlags) || void 0 === aD || null === (cD = aD.updateConfig) || void 0 === cD || cD.call(aD, this.config, this._shouldDisableFlags()), null === (mD = this.exceptionObserver) || void 0 === mD || mD.onConfigChange(), null === (TD = this.exceptions) || void 0 === TD || TD.onConfigChange(), null === (vD = this.metrics) || void 0 === vD || vD.onConfigChange(), null === (nD = this.webMCP) || void 0 === nD || nD.startIfEnabled(), null === (sD = this.sessionRecording) || void 0 === sD || sD.startIfEnabledOrStop(), null === (ID = this.tracingHeaders) || void 0 === ID || ID.startIfEnabledOrStop(), null === (uD = this.autocapture) || void 0 === uD || uD.startIfEnabled(), null === (yD = this.heatmaps) || void 0 === yD || yD.startIfEnabled(), ("capture_pageview" in DD || "disable_capture_url_hashes" in DD) && (null === (WD = this.historyAutocapture) || void 0 === WD || WD.startIfEnabledOrStop()), null === (SD = this.exceptionObserver) || void 0 === SD || SD.startIfEnabledOrStop(), null === (CD = this.deadClicksAutocapture) || void 0 === CD || CD.startIfEnabledOrStop(), null === (FD = this.surveys) || void 0 === FD || FD.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (jD = this.externalIntegrations) || void 0 === jD || jD.startIfEnabledOrStop(), !ED.segment && this.config.segment && this.persistence && Pn(this, qu, !1)
          }
        }
        _overrideSDKInfo(DD, ED) {
          kD.LIB_NAME = DD, kD.LIB_VERSION = ED
        }
        startSessionRecording(DD) {
          const ED = !0 === DD,
            aD = {
              sampling: ED || !!(null == DD ? void 0 : DD.sampling),
              linked_flag: ED || !!(null == DD ? void 0 : DD.linked_flag),
              url_trigger: ED || !!(null == DD ? void 0 : DD.url_trigger),
              event_trigger: ED || !!(null == DD ? void 0 : DD.event_trigger)
            };
          var cD, mD, kD, TD, vD;
          Object.values(aD).some(Boolean) && (null === (cD = this.sessionManager) || void 0 === cD || cD.checkAndGetSessionAndWindowId(), aD.sampling && (null === (mD = this.sessionRecording) || void 0 === mD || mD.overrideSampling()), aD.linked_flag && (null === (kD = this.sessionRecording) || void 0 === kD || kD.overrideLinkedFlag()), aD.url_trigger && (null === (TD = this.sessionRecording) || void 0 === TD || TD.overrideTrigger("url")), aD.event_trigger && (null === (vD = this.sessionRecording) || void 0 === vD || vD.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var DD;
          return !!(null === (DD = this.sessionRecording) || void 0 === DD ? void 0 : DD.started)
        }
        captureException(DD, ED) {
          try {
            if (!this.exceptions) return;
            const aD = this.exceptions.buildProperties(DD, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(bm(bm({}, aD), ED))
          } catch (DD) {
            return
          }
        }
        addExceptionStep(DD, ED) {
          var aD;
          null === (aD = this.exceptions) || void 0 === aD || aD.addExceptionStep(DD, ED)
        }
        captureLog(DD) {
          var ED;
          null === (ED = this.logs) || void 0 === ED || ED.captureLog(DD)
        }
        get logger() {
          var ED, aD;
          return null !== (ED = null === (aD = this.logs) || void 0 === aD ? void 0 : aD.logger) && void 0 !== ED ? ED : DD._noopLogger
        }
        startExceptionAutocapture(DD) {
          this.set_config({
            capture_exceptions: null == DD || DD
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(DD) {
          var ED, aD;
          return null !== (ED = null === (aD = this.toolbar) || void 0 === aD ? void 0 : aD.loadToolbar(DD)) && void 0 !== ED && ED
        }
        get_property(DD) {
          var ED;
          return null === (ED = this.persistence) || void 0 === ED ? void 0 : ED.props[DD]
        }
        getSessionProperty(DD) {
          var ED;
          return null === (ED = this.sessionPersistence) || void 0 === ED ? void 0 : ED.props[DD]
        }
        toString() {
          var DD;
          let ED = null !== (DD = this.config.name) && void 0 !== DD ? DD : hu;
          return ED !== hu && (ED = "posthog." + ED), ED
        }
        _isIdentified() {
          var DD, ED;
          return "identified" === (null === (DD = this.persistence) || void 0 === DD ? void 0 : DD.get_property("$user_state")) || "identified" === (null === (ED = this.sessionPersistence) || void 0 === ED ? void 0 : ED.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var DD, ED;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Ma(this.getGroups()) && !(null === (DD = this.persistence) || void 0 === DD || null === (DD = DD.props) || void 0 === DD ? void 0 : DD.__alias) && !(null === (ED = this.persistence) || void 0 === ED || null === (ED = ED.props) || void 0 === ED ? void 0 : ED.$epp))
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
        _requirePersonProcessing(DD) {
          return "never" === this.config.person_profiles ? (oT.error(DD + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(PE, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const DD = this.consent.isOptedOut();
          return this.config.disable_persistence || DD && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var DD, ED;
          const aD = this._is_persistence_disabled();
          var cD, mD, kD;
          return this.is_capturing() || null === (cD = this.logs) || void 0 === cD || cD._onOptOut(), (null === (DD = this.persistence) || void 0 === DD ? void 0 : DD._disabled) !== aD && (null === (mD = this.persistence) || void 0 === mD || mD.set_disabled(aD)), (null === (ED = this.sessionPersistence) || void 0 === ED ? void 0 : ED._disabled) !== aD && (null === (kD = this.sessionPersistence) || void 0 === kD || kD.set_disabled(aD)), this._persistSessionRegisteredPropKeys(), aD
        }
        opt_in_capturing(ED) {
          var aD;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var cD, mD, kD, TD, vD, nD;
              null === (cD = this.sessionRecording) || void 0 === cD || cD.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (mD = this.sessionManager) || void 0 === mD || mD.destroy(), null === (kD = this.pageViewManager) || void 0 === kD || kD.destroy(), this.sessionManager = new au(this), this.pageViewManager = new Kn(this), this.persistence && (this.sessionPropsManager = new OI(this, this.sessionManager, this.persistence));
              const ED = null !== (TD = null === (vD = this.config.__extensionClasses) || void 0 === vD ? void 0 : vD.sessionRecording) && void 0 !== TD ? TD : null === (nD = DD.__defaultExtensionClasses) || void 0 === nD ? void 0 : nD.sessionRecording;
              var sD, ID;
              ED && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new ED(this)), this._lastRemoteConfig && (null === (sD = this.sessionRecording) || void 0 === sD || null === (ID = sD.onRemoteConfig) || void 0 === ID || ID.call(sD, this._lastRemoteConfig)))
            }
            var uD, yD;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (aD = this.sessionRecording) || void 0 === aD || aD.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (uD = this.surveys) || void 0 === uD || uD.loadIfEnabled()), (Aa(null == ED ? void 0 : ED.captureEventName) || (null == ED ? void 0 : ED.captureEventName)) && this.capture(null !== (yD = null == ED ? void 0 : ED.captureEventName) && void 0 !== yD ? yD : "$opt_in", null == ED ? void 0 : ED.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else oT.warn(Bu)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : oT.warn(Bu)
        }
        _enterCookielessMode() {
          var DD, ED;
          const aD = this.sessionRecording;
          null == aD || aD.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: NE,
            $device_id: null
          }), this._removeExtension(aD), this.sessionRecording = void 0, null === (DD = this.sessionManager) || void 0 === DD || DD.destroy(), null === (ED = this.pageViewManager) || void 0 === ED || ED.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const DD = this.consent.consent;
          return 1 === DD ? "granted" : 0 === DD ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return OE ? cu(OE, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          dE && ("visible" === dE.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(hE, {
            title: dE.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (dE.removeEventListener(wD, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), gT(dE, wD, this._visibilityStateListener)))
        }
        debug(DD) {
          !1 === DD ? (null == gE || gE.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == gE || gE.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const DD = this._originalUserConfig || {};
          return "advanced_disable_flags" in DD ? !!DD.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (oT.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(DD, ED, aD, cD, mD) {
            const kD = ED in DD && !ta(DD[ED]),
              TD = aD in DD && !ta(DD[aD]);
            return kD ? DD[ED] : !!TD && (mD && mD.warn(`Config field '${aD}' is deprecated. Please use '${ED}' instead. The old field will be removed in a future major version.`), DD[aD])
          }(DD, "advanced_disable_flags", "advanced_disable_decide", 0, oT)
        }
        _runBeforeSend(DD) {
          var ED;
          if (ta(this.config.before_send)) return DD;
          const aD = Object.keys(null !== (ED = DD.properties) && void 0 !== ED ? ED : {}).filter(qa),
            cD = ba(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let mD = DD;
          for (const kD of cD) try {
            if (mD = kD(mD), ta(mD)) {
              const ED = `Event '${DD.event}' was rejected in beforeSend function`;
              return ra(DD.event) ? oT.warn(`${ED}. This can cause unexpected behavior.`) : oT.info(ED), null
            }
            mD.properties && !Ma(mD.properties) || oT.warn(`Event '${DD.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (ED) {
            return oT.error(`Error in beforeSend function for event '${DD.event}':`, ED), null
          }
          for (const kD of aD)
            if (mD.properties && ta(mD.properties[kD])) return oT.warn(`Event '${DD.event}' had its '${kD}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return mD
        }
        getPageViewId() {
          var DD;
          return null === (DD = this.pageViewManager._currentPageview) || void 0 === DD ? void 0 : DD.pageViewId
        }
        captureTraceFeedback(DD, ED) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(DD),
            $ai_feedback_text: ED
          })
        }
        captureTraceMetric(DD, ED, aD) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(DD),
            $ai_metric_name: ED,
            $ai_metric_value: String(aD)
          })
        }
        _checkLocalStorageForDebug(DD) {
          const ED = Qa(DD) && !DD,
            aD = uv._is_supported() && "true" === uv._get("ph_debug");
          return !ED && (!!aD || DD)
        }
      };
    Ou.__defaultExtensionClasses = {}, Ou._noopLogger = (() => {
        const DD = () => {};
        return {
          trace: DD,
          debug: DD,
          info: DD,
          warn: DD,
          error: DD,
          fatal: DD
        }
      })(),
      function(DD, ED) {
        for (let aD = 0; ED.length > aD; aD++) DD.prototype[ED[aD]] = lT(DD.prototype[ED[aD]])
      }(Ou, ["identify"]);
    var du = class {
      constructor(DD) {
        this.disabled = !1 === DD;
        const ED = wa(DD) ? DD : {};
        this.thresholdPx = ED.threshold_px || 30, this.timeoutMs = ED.timeout_ms || 1e3, this.clickCount = ED.click_count || 3, this.clicks = []
      }
      isRageClick(DD, ED, aD) {
        if (this.disabled) return !1;
        const cD = this.clicks[this.clicks.length - 1];
        if (cD && Math.abs(DD - cD.x) + Math.abs(ED - cD.y) < this.thresholdPx && this.timeoutMs > aD - cD.timestamp) {
          if (this.clicks.push({
              x: DD,
              y: ED,
              timestamp: aD
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: DD,
          y: ED,
          timestamp: aD
        }];
        return !1
      }
    };
    const Dy = "$copy_autocapture",
      Ey = LT("[AutoCapture]");

    function ay(DD, ED) {
      return ED.length > DD ? ED.slice(0, DD) + "..." : ED
    }

    function cy(DD) {
      if (DD.previousElementSibling) return DD.previousElementSibling;
      let ED = DD;
      do {
        ED = ED.previousSibling
      } while (ED && !Hv(ED));
      return ED
    }
    var my = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(DD) {
          var ED;
          if (!kn(DD)) return !0;
          const aD = null !== (ED = this._refreshConfig().css_selector_ignorelist) && void 0 !== ED ? ED : lv,
            cD = new Set;
          let mD = DD;
          for (; mD;) {
            if (cD.size >= 1e3 || cD.has(mD)) return !0;
            cD.add(mD);
            const DD = mD,
              ED = Rv(DD);
            if (ya(ED, "ph-no-capture") || ya(ED, "ph-sensitive") || Tn(DD) || aD.some((ED => iv(DD, ED)))) return !0;
            const kD = mD.parentNode;
            mD = qv(kD) ? kD.host : kD && Hv(kD) ? kD : null
          }
          return !1
        }
        _trackPointer(DD) {
          if (!this.isEnabled || "pointercancel" === DD.type) return void this._clearPointer();
          if ("pointerdown" === DD.type) {
            this._clearPointer();
            const aD = Lv(DD);
            var ED;
            return void(DD.isPrimary && 0 === DD.button && !DD.ctrlKey && aD && Hv(aD) && (this._pointerDown = {
              target: aD,
              excluded: this._isExcludedPointerTarget(aD),
              id: DD.pointerId,
              x: DD.clientX,
              y: DD.clientY,
              released: !1,
              distinctId: null === (ED = this._client) || void 0 === ED ? void 0 : ED.distinctId
            }))
          }
          const aD = this._pointerDown;
          aD && (DD.pointerId !== aD.id || Math.abs(DD.clientX - aD.x) > 5 || Math.abs(DD.clientY - aD.y) > 5 ? this._clearPointer() : "pointerup" === DD.type && (aD.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(DD) {
          var ED;
          const aD = this._pointerDown;
          this._clearPointer();
          const cD = Lv(DD);
          if ((null == aD ? void 0 : aD.released) && aD.target.isConnected && aD.distinctId === (null === (ED = this._client) || void 0 === ED ? void 0 : ED.distinctId) && DD.pointerId === aD.id && (DD.detail > 0 || "touch" === DD.pointerType || "pen" === DD.pointerType) && 0 === DD.button && 5 >= Math.abs(DD.clientX - aD.x) && 5 >= Math.abs(DD.clientY - aD.y) && cD && (Qv(cD, "html") || Qv(cD, "body"))) {
            var mD;
            if (aD.excluded) return null;
            const DD = null !== (mD = this._refreshConfig().css_selector_ignorelist) && void 0 !== mD ? mD : lv;
            return [cD, null == dE ? void 0 : dE.documentElement, null == dE ? void 0 : dE.body].some((ED => {
              if (!ED) return !1;
              const aD = Rv(ED);
              return ya(aD, "ph-no-capture") || ya(aD, "ph-sensitive") || !kn(ED) || Tn(ED) || DD.some((DD => iv(ED, DD)))
            })) ? null : aD.target
          }
        }
        constructor(DD) {
          this._configSource = DD, this.name = Pu, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new du(this._config.rageclick), this._elementSelectors = null
        }
        setup(DD) {
          this._compileUrlPatterns(), this._client = DD;
          const ED = DD.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? ED.dispose() : (this._remoteConfigSubscription = ED, this.startIfEnabled())
        }
        dispose() {
          var DD;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (DD = this._remoteConfigSubscription) || void 0 === DD || DD.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var DD, ED;
          return this._refreshConfig(), this._config.url_allowlist = null === (DD = this._config.url_allowlist) || void 0 === DD ? void 0 : DD.map((DD => new RegExp(DD))), this._config.url_ignorelist = null === (ED = this._config.url_ignorelist) || void 0 === ED ? void 0 : ED.map((DD => new RegExp(DD))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Ey.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!gE || !dE) return;
          const DD = this._domEventHandler = DD => {
            DD = DD || (null == gE ? void 0 : gE.event);
            try {
              if ("blur" === DD.type) return void this._clearPointer();
              if (0 === DD.type.indexOf("pointer")) return void this._trackPointer(DD);
              const ED = "click" === DD.type ? this._recoverClickTarget(DD) : void 0;
              if (Ga(ED)) return;
              this._captureEvent(DD, "$autocapture", ED)
            } catch (DD) {
              Ey.error("Failed to capture event", DD)
            }
          };
          if (gT(gE, "blur", DD), gT(dE, "submit", DD, {
              capture: !0
            }), gT(dE, "change", DD, {
              capture: !0
            }), gT(dE, "click", DD, {
              capture: !0
            }), iT(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ED => {
              gT(dE, ED, DD, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const DD = this._copiedTextHandler = DD => {
              DD = DD || (null == gE ? void 0 : gE.event);
              try {
                this._captureEvent(DD, Dy)
              } catch (DD) {
                Ey.error("Failed to capture clipboard event", DD)
              }
            };
            gT(dE, "copy", DD, {
              capture: !0
            }), gT(dE, "cut", DD, {
              capture: !0
            }), gT(dE, "paste", DD, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == gE || gE.removeEventListener("blur", this._domEventHandler), iT(["pointerdown", "pointermove", "pointerup", "pointercancel"], (DD => {
            null == dE || dE.removeEventListener(DD, this._domEventHandler, !0)
          })), null == dE || dE.removeEventListener("submit", this._domEventHandler, !0), null == dE || dE.removeEventListener("change", this._domEventHandler, !0), null == dE || dE.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == dE || dE.removeEventListener("copy", this._copiedTextHandler, !0), null == dE || dE.removeEventListener("cut", this._copiedTextHandler, !0), null == dE || dE.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(DD) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !DD.ok) return void this.startIfEnabled();
          const ED = DD.config;
          ED.elementsChainAsString && (this._elementsChainAsString = ED.elementsChainAsString);
          const aD = ED.autocapture_opt_out;
          var cD;
          Qa(aD) && (null === (cD = this._client) || void 0 === cD || cD.kv.set("$autocapture_disabled_server_side", aD), this._isDisabledServerSide = aD), this.startIfEnabled()
        }
        setElementSelectors(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          DD.size ? this._elementSelectorsByOwner.set(ED, new Set(DD)) : this._elementSelectorsByOwner.delete(ED);
          const aD = new Set;
          this._elementSelectorsByOwner.forEach((DD => {
            DD.forEach((DD => aD.add(DD)))
          })), this._elementSelectors = aD
        }
        getElementSelectors(DD, ED) {
          var aD;
          const cD = [];
          return null === (aD = this._elementSelectors) || void 0 === aD || aD.forEach((aD => {
            const mD = null == dE ? void 0 : dE.querySelectorAll(aD);
            null == mD || mD.forEach((mD => {
              DD !== mD && ED !== mD || ya(cD, aD) || cD.push(aD)
            }))
          })), cD
        }
        get isEnabled() {
          var DD, ED;
          if (this._disposed) return !1;
          const aD = null === (DD = this._client) || void 0 === DD ? void 0 : DD.kv.get(BD),
            cD = this._isDisabledServerSide,
            mD = this._refreshConfig();
          if (!mD.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const kD = mD.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Ga(cD) && !Qa(aD) && !kD) return !1;
          const TD = null !== (ED = this._isDisabledServerSide) && void 0 !== ED ? ED : !!aD;
          return !!mD.enabled && !TD
        }
        _captureEvent(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            aD = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let cD = aD || Lv(DD);
          rv(cD) && (cD = cD.parentNode || null);
          const mD = this._compileUrlPatterns();
          var kD;
          "$autocapture" === ED && "click" === DD.type && DD instanceof MouseEvent && mD.rageclick && (null === (kD = this.rageclicks) || void 0 === kD ? void 0 : kD.isRageClick(DD.clientX, DD.clientY, DD.timeStamp || (new Date).getTime())) && an(cD, mD.rageclick) && this._captureEvent(DD, "$rageclick", aD);
          const TD = ED === Dy,
            vD = TD ? bm(bm({}, mD), {}, {
              dom_event_allowlist: void 0
            }) : mD;
          if (cD && function(DD, ED, aD, cD, mD, kD) {
              var TD;
              if (!gE || cn(DD)) return !1;
              if ((null == aD ? void 0 : aD.url_allowlist) && !Jv(aD.url_allowlist, kD)) return !1;
              if ((null == aD ? void 0 : aD.url_ignorelist) && Jv(aD.url_ignorelist, kD)) return !1;
              if (null == aD ? void 0 : aD.dom_event_allowlist) {
                const DD = aD.dom_event_allowlist;
                if (DD && !DD.some((DD => ED.type === DD))) return !1
              }
              const {
                parentIsUsefulElement: vD,
                targetElementList: nD
              } = mn(DD, cD);
              if (! function(DD, ED) {
                  const aD = null == ED ? void 0 : ED.element_allowlist;
                  if (Aa(aD)) return !0;
                  for (const cD of DD)
                    if (aD.some((DD => cD.tagName.toLowerCase() === DD))) return !0;
                  return !1
                }(nD, aD)) return !1;
              if (!zv(nD, null == aD ? void 0 : aD.css_selector_allowlist)) return !1;
              if (zv(nD, null !== (TD = null == aD ? void 0 : aD.css_selector_ignorelist) && void 0 !== TD ? TD : lv)) return !1;
              try {
                const aD = gE.getComputedStyle(DD);
                if (aD && "pointer" === aD.getPropertyValue("cursor") && "click" === ED.type) return !0
              } catch (DD) {}
              const sD = DD.tagName.toLowerCase();
              switch (sD) {
                case "html":
                  return !1;
                case "form":
                  return (mD || ["submit"]).indexOf(ED.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (mD || ["change", "click"]).indexOf(ED.type) >= 0;
                default:
                  return vD ? (mD || ["click"]).indexOf(ED.type) >= 0 : (mD || ["click"]).indexOf(ED.type) >= 0 && (xv.indexOf(sD) > -1 || "true" === DD.getAttribute("contenteditable"))
              }
            }(cD, DD, vD, TD, TD ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: mD.getCurrentUrl
              }
            })) {
            var nD;
            const {
              props: aD,
              explicitNoCapture: kD,
              target: TD
            } = function(DD, ED) {
              let {
                e: aD,
                maskAllElementAttributes: cD,
                maskAllText: mD,
                elementAttributeIgnoreList: kD,
                elementsChainAsString: TD,
                disableCaptureUrlHashes: vD
              } = ED;
              var nD, sD;
              if (!Hv(DD)) return {
                props: {}
              };
              const ID = [DD],
                uD = new Set([DD]);
              let yD = DD;
              for (; yD.parentNode && !Qv(yD, "body") && 1e3 > ID.length;)
                if (qv(yD.parentNode)) {
                  const DD = yD.parentNode.host;
                  if (uD.has(DD)) break;
                  uD.add(DD), ID.push(DD), yD = DD
                } else {
                  if (!Hv(yD.parentNode)) break;
                  if (uD.has(yD.parentNode)) break;
                  uD.add(yD.parentNode), ID.push(yD.parentNode), yD = yD.parentNode
                } const SD = "click" === aD.type && "http://www.w3.org/2000/svg" === DD.namespaceURI ? ID.findIndex((DD => Qv(DD, "button") || Qv(DD, "a"))) : -1;
              SD > 0 && (mD = mD || ID.slice(0, SD + 1).some((DD => !kn(DD) || Tn(DD))));
              const CD = [],
                FD = {};
              let jD, VD = !1,
                eD = !1;
              if (iT(ID, (DD => {
                  const ED = kn(DD);
                  if (Qv(DD, "a") && !cD && !(null == kD ? void 0 : kD.includes("href"))) {
                    const aD = DD.getAttribute("href");
                    VD = !!(ED && aD && Cn(aD)) && (vD ? um(aD) : aD)
                  }
                  ya(Rv(DD), "ph-no-capture") && (eD = !0), CD.push(function(DD, ED, aD, cD) {
                    let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const kD = DD.tagName.toLowerCase(),
                      TD = {
                        tag_name: kD
                      };
                    xv.indexOf(kD) > -1 && !aD && (TD.$el_text = "a" === kD.toLowerCase() || "button" === kD.toLowerCase() ? ay(1024, Fn(DD)) : ay(1024, ov(DD)));
                    const vD = Rv(DD);
                    ED || (null == cD ? void 0 : cD.includes("class")) || 0 >= vD.length || (TD.classes = vD.filter((function(DD) {
                      return "" !== DD
                    }))), iT(DD.attributes, (function(aD) {
                      var kD;
                      if ((!Tn(DD) || -1 !== ["name", "id", "class", "aria-label"].indexOf(aD.name)) && !(null == cD ? void 0 : cD.includes(aD.name)) && !ED && Cn(aD.value) && (!Pa(kD = aD.name) || "_ngcontent" !== kD.substring(0, 10) && "_nghost" !== kD.substring(0, 7))) {
                        let DD = aD.value;
                        "class" === aD.name && (DD = Bv(DD).join(" ")), TD["attr__" + aD.name] = ay(1024, "href" === aD.name && mD ? um(DD) : DD)
                      }
                    }));
                    let nD = 1,
                      sD = 1,
                      ID = DD;
                    for (; ID = cy(ID);) nD++, ID.tagName === DD.tagName && sD++;
                    return TD.nth_child = nD, TD.nth_of_type = sD, TD
                  }(DD, cD, mD, kD, vD)), iT(function(DD) {
                    if (!kn(DD)) return {};
                    const ED = {};
                    return iT(DD.attributes, (function(DD) {
                      if (DD.name && 0 === DD.name.indexOf("data-ph-capture-attribute")) {
                        const aD = DD.name.replace("data-ph-capture-attribute-", ""),
                          cD = DD.value;
                        aD && cD && Cn(cD) && (ED[aD] = cD)
                      }
                    })), ED
                  }(DD), ((DD, ED) => {
                    ({}).hasOwnProperty.call(FD, ED) || (FD[ED] = DD)
                  }))
                })), eD) return {
                props: {},
                explicitNoCapture: eD
              };
              if (SD > 0 && (DD = ID[SD], CD.splice(0, SD)), mD || (CD[0].$el_text = Qv(DD, "a") || Qv(DD, "button") ? Fn(DD) : ov(DD)), VD) {
                var bD, WD;
                CD[0].attr__href = VD;
                const DD = null === (bD = xn(VD)) || void 0 === bD ? void 0 : bD.host,
                  ED = null == gE || null === (WD = gE.location) || void 0 === WD ? void 0 : WD.host;
                DD && ED && DD !== ED && (jD = VD)
              }
              return {
                props: zT((MD = aD.type, {
                  $event_type: MD,
                  $ce_version: 1
                }), TD ? {} : {
                  $elements: CD
                }, {
                  $elements_chain: (wD = CD, ba(wD) ? function(DD) {
                    return DD.map((DD => {
                      var ED, aD;
                      let cD = "";
                      if (DD.tag_name && (cD += DD.tag_name), DD.attr_class) {
                        DD.attr_class.sort();
                        for (const ED of DD.attr_class) cD += `.${ED.replace(/"/g,"")}`
                      }
                      const mD = bm(bm(bm(bm({}, DD.text ? {
                          text: DD.text
                        } : {}), {}, {
                          "nth-child": null !== (ED = DD.nth_child) && void 0 !== ED ? ED : 0,
                          "nth-of-type": null !== (aD = DD.nth_of_type) && void 0 !== aD ? aD : 0
                        }, DD.href ? {
                          href: DD.href
                        } : {}), DD.attr_id ? {
                          attr_id: DD.attr_id
                        } : {}), DD.attributes),
                        kD = {};
                      return fT(mD).sort(((DD, ED) => {
                        let [aD] = DD, [cD] = ED;
                        return function(DD, ED) {
                          return ED > DD ? -1 : DD > ED ? 1 : 0
                        }(aD, cD)
                      })).forEach((DD => {
                        let [ED, aD] = DD;
                        return kD[Vn(ED.toString())] = Vn(aD.toString())
                      })), cD += ":", cD += fT(kD).map((DD => {
                        let [ED, aD] = DD;
                        return `${ED}="${aD}"`
                      })).join(""), cD
                    })).join(";")
                  }(function(DD) {
                    return DD.map((DD => {
                      var ED, aD;
                      const cD = {
                        text: null === (ED = DD.$el_text) || void 0 === ED ? void 0 : ED.slice(0, 400),
                        tag_name: DD.tag_name,
                        href: null === (aD = DD.attr__href) || void 0 === aD ? void 0 : aD.slice(0, 2048),
                        attr_class: en(DD),
                        attr_id: DD.attr__id,
                        nth_child: DD.nth_child,
                        nth_of_type: DD.nth_of_type,
                        attributes: {}
                      };
                      return fT(DD).filter((DD => {
                        let [ED] = DD;
                        return 0 === ED.indexOf("attr__")
                      })).forEach((DD => {
                        let [ED, aD] = DD;
                        return cD.attributes[ED] = aD
                      })), cD
                    }))
                  }(wD)) : "")
                }, (null === (nD = CD[0]) || void 0 === nD ? void 0 : nD.$el_text) ? {
                  $el_text: null === (sD = CD[0]) || void 0 === sD ? void 0 : sD.$el_text
                } : {}, jD && "click" === aD.type ? {
                  $external_click_url: jD
                } : {}, FD),
                target: DD
              };
              var wD, MD
            }(cD, {
              e: DD,
              maskAllElementAttributes: mD.maskAllElementAttributes,
              maskAllText: mD.maskAllText,
              elementAttributeIgnoreList: mD.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: mD.disableCaptureUrlHashes
            });
            if (kD) return !1;
            const vD = this.getElementSelectors(cD, TD);
            if (vD && vD.length > 0 && (aD.$element_selectors = vD), ED === Dy) {
              const ED = DD.type || "clipboard";
              if ("paste" !== ED) {
                var sD, ID;
                const DD = null == gE || null === (sD = gE.getSelection()) || void 0 === sD ? void 0 : sD.toString(),
                  ED = Xv(DD);
                if (!ED) return !1;
                aD.$selected_content = ED, aD.$clipboard_text_length = null !== (ID = null == DD ? void 0 : DD.length) && void 0 !== ID ? ID : 0
              }
              aD.$copy_type = ED
            }
            return null === (nD = this._client) || void 0 === nD || nD.capture(ED, aD), !0
          }
        }
        isBrowserSupported() {
          return Wa(null == dE ? void 0 : dE.querySelectorAll)
        }
      },
      ky = class {
        constructor(DD) {
          this._instance = DD
        }
        refresh(DD) {
          const ED = this._instance.config,
            aD = wa(ED.autocapture) ? ED.autocapture : void 0;
          DD.enabled = !!ED.autocapture, DD.rageclick = ED.rageclick, DD.maskAllElementAttributes = ED.mask_all_element_attributes, DD.maskAllText = ED.mask_all_text, DD.disableCaptureUrlHashes = ED.disable_capture_url_hashes, DD.getCurrentUrl = ED.get_current_url, DD.remoteRequestsDisabled = this._instance._shouldDisableFlags(), DD.url_allowlist = null == aD ? void 0 : aD.url_allowlist, DD.url_ignorelist = null == aD ? void 0 : aD.url_ignorelist, DD.dom_event_allowlist = null == aD ? void 0 : aD.dom_event_allowlist, DD.element_allowlist = null == aD ? void 0 : aD.element_allowlist, DD.css_selector_allowlist = null == aD ? void 0 : aD.css_selector_allowlist, DD.css_selector_ignorelist = null == aD ? void 0 : aD.css_selector_ignorelist, DD.element_attribute_ignorelist = null == aD ? void 0 : aD.element_attribute_ignorelist, DD.capture_copied_text = null == aD ? void 0 : aD.capture_copied_text
        }
      };
    const Ty = LT("[ExceptionAutocapture]"),
      vy = () => {},
      ny = DD => {
        var ED;
        if (Wa(DD)) return null !== (ED = DD.__posthog_layer__) && void 0 !== ED ? ED : DD.__rrweb_layer__
      };

    function sy(DD, ED, aD) {
      try {
        if (!(ED in DD)) return vy;
        const cD = {
            next: DD[ED]
          },
          mD = aD((function() {
            for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
            return cD.next.apply(this, ED)
          }));
        return Wa(mD) && (mD.prototype = mD.prototype || {}, Object.defineProperties(mD, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: cD
          }
        })), DD[ED] = mD, () => {
          if (DD[ED] === mD) return void(DD[ED] = cD.next);
          let aD = DD[ED],
            kD = ny(aD);
          for (; kD;) {
            if (kD.next === mD) return void(kD.next = cD.next);
            aD = kD.next, kD = ny(aD)
          }
        }
      } catch (DD) {
        return vy
      }
    }
    const Iy = LT("[TracingHeaders]"),
      uy = LT("[Web Vitals]"),
      yy = 9e5,
      Sy = ["CLS", "FCP", "INP", "LCP"],
      Cy = ["INP", "LCP"],
      Fy = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      jy = "disabled",
      Vy = "lazy_loading",
      ey = LT("[SessionRecording]"),
      by = [HE, QE, rE, qE, BE, JE, RE, XE, oE],
      Wy = LT("[Heatmaps]");

    function wy(DD) {
      return wa(DD) && "clientX" in DD && "clientY" in DD && Ka(DD.clientX) && Ka(DD.clientY)
    }
    const My = LT("[Product Tours]"),
      Ay = DD => {
        var ED;
        return !DD.config.disable_product_tours && !!(null === (ED = DD.persistence) || void 0 === ED ? void 0 : ED.get_property(iD))
      },
      Py = ["$set_once", "$set"],
      Ny = LT("[SiteApps]"),
      Gy = "Error while initializing PostHog app with config id ",
      ty = (DD, ED) => (null == DD ? void 0 : DD.then) ? DD.then(ED) : ED(DD),
      Ky = "SDK is not enabled or survey functionality is not yet loaded",
      Hy = "Disabled. Not loading surveys.";
    var Qy = class {
      constructor(DD, ED) {
        this._configSource = DD, this._initialClientState = ED, this.name = tu, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = DD => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!DD.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Vu.warn("Remote config unavailable. Not loading surveys.");
          const ED = DD.config.surveys;
          if (ta(ED)) return Vu.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Qa(ED) ? ED : ED.length > 0, Vu.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = DD => {
          this._activeMatchingSurveyCallbacks.slice().forEach((ED => this._notifyActiveMatchingSurveyCallback(ED, DD)))
        }
      }
      setup(DD) {
        if (!this._disposed) return this._initializingClient = DD, ty(DD.kv.initialize(), (() => {
          if (this._initializingClient !== DD || this._disposed) return;
          this._initializingClient = void 0, this._client = DD;
          const ED = DD.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? ED.dispose() : (this._remoteConfigSubscription = ED, this.loadIfEnabled())
        }))
      }
      dispose() {
        var DD, ED, aD, cD, mD;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (DD = this._remoteConfigSubscription) || void 0 === DD || DD.dispose(), this._remoteConfigSubscription = void 0, null === (ED = this._surveyEventReceiver) || void 0 === ED || ED.dispose(), this._surveyEventReceiver = null, null === (aD = this._surveyManager) || void 0 === aD || null === (cD = aD.dispose) || void 0 === cD || cD.call(aD), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((DD => {
          DD.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (mD = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === mD || mD.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((DD => clearTimeout(DD))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var DD, ED;
        null === (DD = this._surveyManager) || void 0 === DD || null === (ED = DD.clearInMemoryInProgressSurveyState) || void 0 === ED || ED.call(DD);
        try {
          var aD;
          null === (aD = this._surveyEventReceiver) || void 0 === aD || aD.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const DD = [];
          for (let ED = 0; ED < localStorage.length; ED++) {
            const aD = localStorage.key(ED);
            ((null == aD ? void 0 : aD.startsWith("seenSurvey_")) || (null == aD ? void 0 : aD.startsWith("inProgressSurvey_"))) && DD.push(aD)
          }
          DD.forEach((DD => localStorage.removeItem(DD)))
        } catch (DD) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const DD = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Vu.info("Already initializing surveys, skipping...");
        if (DD.disableSurveys) return void Vu.info(Hy);
        if (DD.cookielessMode && this._configSource.isOptedOut()) return void Vu.info("Not loading surveys in cookieless mode without consent.");
        const ED = this._configSource.getExtensions();
        if (!ED) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Aa(this._isSurveysEnabled) && !DD.advancedEnableSurveys) return;
        const aD = this._isSurveysEnabled || DD.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const DD = ED.generateSurveys;
          if (DD) return this._completeSurveyInitialization(DD, aD), void(this._isInitializingSurveys = !1);
          const cD = ED.loadExternalDependency;
          if (!cD) return this._handleSurveyLoadError(xE), void(this._isInitializingSurveys = !1);
          cD((DD => {
            try {
              if (this._disposed) return;
              const ED = this._configSource.getExtensions();
              DD || !(null == ED ? void 0 : ED.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", DD) : this._completeSurveyInitialization(ED.generateSurveys, aD)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (DD) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", DD), DD
        }
      }
      _completeSurveyInitialization(DD, ED) {
        var aD, cD;
        if (this._disposed) return;
        this._surveyManager = DD(ED), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const mD = null === (aD = null !== (cD = this._client) && void 0 !== cD ? cD : this._initialClientState) || void 0 === aD ? void 0 : aD.kv.get(TE);
        mD && this._registerEventOrActionBasedSurveys(mD), Vu.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(DD, ED) {
        this._surveyInitializationFailed = !0, Vu.error(DD, ED), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: DD
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: DD
        })
      }
      onSurveysLoaded(DD) {
        return this._surveyCallbacks.push(DD), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((ED => ED !== DD))
        }
      }
      getSurveys(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var aD;
        const cD = null !== (aD = this._client) && void 0 !== aD ? aD : this._initialClientState;
        if (!cD || this._disposed) return;
        if (this._config.disableSurveys) return Vu.info(Hy), DD([]);
        const mD = cD.kv.get(TE);
        if (mD && !ED) return DD(mD, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ED => {
          let {
            surveys: aD,
            context: cD
          } = ED;
          this._disposed || DD(aD, cD)
        })).catch((DD => Vu.error("Error in survey callback", DD)));
        const kD = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: cD.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((DD => {
          try {
            return this._handleSurveyResponse(cD, DD)
          } catch (DD) {
            return Vu.error("Error processing surveys response", DD), this._handleSurveyResponse(cD, {
              statusCode: 0,
              error: DD
            })
          }
        }), (DD => this._handleSurveyResponse(cD, {
          statusCode: 0,
          error: DD
        })));
        this._getSurveysInFlightPromise = kD;
        const TD = () => {
          this._getSurveysInFlightPromise === kD && (this._getSurveysInFlightPromise = null)
        };
        kD.then((ED => {
          TD(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(ED.context), DD(ED.surveys, ED.context))
        }), TD).catch((DD => Vu.error("Error in survey callback", DD)))
      }
      _sendSurveysRequest(DD, ED) {
        const aD = this._client;
        return aD ? aD.sendRequest(DD, ED) : new Promise((DD => DD({
          statusCode: 0,
          error: new Error(Ky)
        })))
      }
      _handleSurveyResponse(DD, ED) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Ky
          }
        };
        const aD = ED.statusCode;
        if (200 !== aD || !ED.json) {
          const DD = `Surveys API could not be loaded, status: ${aD}`;
          return 0 !== aD ? Vu.error(DD) : ED.error || Vu.warn(DD), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: DD
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const cD = ED.json.surveys || [];
        return DD.kv.set({
          [TE]: cD,
          [vE]: Date.now()
        }), this._registerEventOrActionBasedSurveys(cD), {
          surveys: cD,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(DD) {
        var ED;
        const aD = DD.filter((DD => function(DD) {
          return !(!DD.start_date || DD.end_date)
        }(DD) && (Tu(DD) || function(DD) {
          var ED;
          return !!(null === (ED = DD.conditions) || void 0 === ED || null === (ED = ED.actions) || void 0 === ED || null === (ED = ED.values) || void 0 === ED ? void 0 : ED.length)
        }(DD))));
        null === (ED = this._surveyEventReceiver) || void 0 === ED || ED.replace(aD)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var DD, ED;
        const aD = null === (DD = null !== (ED = this._client) && void 0 !== ED ? ED : this._initialClientState) || void 0 === DD ? void 0 : DD.kv.get(vE);
        return Ka(aD) && Date.now() - aD > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Ka(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(DD, ED) {
        var aD;
        const cD = {
          id: DD,
          current_iteration: null !== (aD = null == ED ? void 0 : ED.iteration) && void 0 !== aD ? aD : null
        };
        eu(cD);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (DD) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(DD) {
        for (const ED of this._surveyCallbacks) try {
          if (!DD.isLoaded) return ED([], DD);
          this.getSurveys(ED)
        } catch (DD) {
          Vu.error("Error in survey callback", DD)
        }
      }
      getActiveMatchingSurveys(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!ta(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(DD, ED);
        Vu.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(DD) {
        var ED, aD;
        if (this._disposed) return () => {};
        const cD = {
          callback: DD,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(cD), this._startActiveMatchingSurveyConditions();
        const mD = null === (ED = null !== (aD = this._client) && void 0 !== aD ? aD : this._initialClientState) || void 0 === ED ? void 0 : ED.kv.get(TE);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !mD && !ta(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(cD, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(cD), () => {
          var DD;
          cD.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((DD => DD !== cD)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (DD = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === DD || DD.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var DD, ED, aD;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (DD = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== DD || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ED = (aD = this._configSource).onMatchingConditionsChanged) || void 0 === ED ? void 0 : ED.call(aD, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(DD, ED) {
        if (this._disposed || !DD.active) return;
        const aD = ++DD.revision,
          cD = cD => {
            if (!this._disposed && DD.active && aD === DD.revision) try {
              const aD = null != ED ? ED : {
                  isLoaded: !0
                },
                mD = JSON.stringify([cD, aD]);
              if (mD === DD.lastResult) return;
              DD.lastResult = mD, DD.callback(cD, aD)
            } catch (DD) {
              Vu.error("Error in active matching surveys callback", DD)
            }
          };
        try {
          ED && !ED.isLoaded ? cD([]) : this.getActiveMatchingSurveys(cD)
        } catch (DD) {
          Vu.error("Error in active matching surveys callback", DD)
        }
      }
      _getSurveyById(DD) {
        let ED = null;
        return this.getSurveys((aD => {
          var cD;
          ED = null !== (cD = aD.find((ED => ED.id === DD))) && void 0 !== cD ? cD : null
        })), ED
      }
      _checkSurveyEligibility(DD) {
        if (ta(this._surveyManager)) return {
          eligible: !1,
          reason: Ky
        };
        const ED = "string" == typeof DD ? this._getSurveyById(DD) : DD;
        return ED ? this._surveyManager.checkSurveyEligibility(ED) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(DD) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (ta(this._surveyManager)) return {
          eligible: !1,
          reason: Ky
        };
        const ED = "string" == typeof DD ? this._getSurveyById(DD) : DD;
        return ED ? this._surveyManager.checkSurveyRenderability(ED) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(DD) {
        if (ta(this._surveyManager)) return Vu.warn("init was not called"), {
          visible: !1,
          disabledReason: Ky
        };
        const ED = this._checkSurveyRenderability(DD);
        return {
          visible: ED.eligible,
          disabledReason: ED.reason
        }
      }
      canRenderSurveyAsync(DD, ED) {
        return ta(this._surveyManager) ? (Vu.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Ky
        })) : new Promise((aD => {
          this.getSurveys((ED => {
            var cD;
            const mD = null !== (cD = ED.find((ED => ED.id === DD))) && void 0 !== cD ? cD : null;
            if (mD) {
              const DD = this._checkSurveyRenderability(mD);
              aD({
                visible: DD.eligible,
                disabledReason: DD.reason
              })
            } else aD({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), ED)
        }))
      }
      renderSurvey(DD, ED, aD) {
        var cD;
        if (!this._configSource.isCapturing()) return;
        if (ta(this._surveyManager)) return void Vu.warn("init was not called");
        const mD = "string" == typeof DD ? this._getSurveyById(DD) : DD;
        if (!(null == mD ? void 0 : mD.id)) return void Vu.warn("Survey not found");
        if (!bu.includes(mD.type)) return void Vu.warn(`Surveys of type ${mD.type} cannot be rendered in the app`);
        const kD = null == dE ? void 0 : dE.querySelector(ED);
        if (kD) {
          if (null === (cD = mD.appearance) || void 0 === cD ? void 0 : cD.surveyPopupDelaySeconds) {
            Vu.info(`Rendering survey ${mD.id} with delay of ${mD.appearance.surveyPopupDelaySeconds} seconds`);
            const DD = setTimeout((() => {
              var ED, cD;
              this._renderTimeouts.delete(DD), !this._disposed && this._configSource.isCapturing() && (Vu.info(`Rendering survey ${mD.id} with delay of ${null===(ED=mD.appearance)||void 0===ED?void 0:ED.surveyPopupDelaySeconds} seconds`), null === (cD = this._surveyManager) || void 0 === cD || cD.renderSurvey(mD, kD, aD), Vu.info(`Survey ${mD.id} rendered`))
            }), 1e3 * mD.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(DD)
          }
          this._surveyManager.renderSurvey(mD, kD, aD)
        } else Vu.warn("Survey element not found")
      }
      displaySurvey(DD, ED) {
        var aD;
        if (!this._configSource.isCapturing()) return;
        if (ta(this._surveyManager)) return void Vu.warn("init was not called");
        const cD = this._getSurveyById(DD);
        if (!cD) return void Vu.warn("Survey not found");
        let mD = cD;
        if ((null === (aD = cD.appearance) || void 0 === aD ? void 0 : aD.surveyPopupDelaySeconds) && ED.ignoreDelay && (mD = bm(bm({}, cD), {}, {
            appearance: bm(bm({}, cD.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), ED.displayType !== Bs && ED.initialResponses && Vu.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === ED.ignoreConditions) {
          const DD = this._checkSurveyEligibility(cD);
          if (!DD.eligible) return void Vu.warn("Survey is not eligible to be displayed: ", DD.reason)
        }
        ED.displayType !== Rs ? this._surveyManager.handlePopoverSurvey(mD, ED) : this.renderSurvey(mD, ED.selector, ED.properties)
      }
      cancelPendingSurvey(DD) {
        ta(this._surveyManager) ? Vu.warn("init was not called") : this._surveyManager.cancelSurvey(DD)
      }
      handlePageUnload() {
        var DD, ED;
        null === (DD = this._surveyManager) || void 0 === DD || null === (ED = DD.handlePageUnload) || void 0 === ED || ED.call(DD)
      }
    };

    function ry(DD, ED, aD) {
      if (ta(DD)) return !1;
      switch (aD) {
        case "exact":
          return DD === ED;
        case "contains": {
          const aD = ED.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(aD, "i").test(DD)
        }
        case "regex":
          try {
            return new RegExp(ED).test(DD)
          } catch (DD) {
            return !1
          }
        default:
          return !1
      }
    }
    var qy = class {
        constructor(DD) {
          this._instance = DD, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new dI, this._checkStep = (DD, ED) => this._checkStepEvent(DD, ED) && this._checkStepUrl(DD, ED) && this._checkStepElement(DD, ED) && this._checkStepProperties(DD, ED), this._checkStepEvent = (DD, ED) => !(null == ED ? void 0 : ED.event) || (null == DD ? void 0 : DD.event) === (null == ED ? void 0 : ED.event)
        }
        init() {
          var DD, ED;
          Aa(null === (DD = this._instance) || void 0 === DD ? void 0 : DD._addCaptureHook) || (this._captureHookUnsubscribe = null === (ED = this._instance) || void 0 === ED ? void 0 : ED._addCaptureHook(((DD, ED) => {
            this.on(DD, ED)
          })))
        }
        dispose() {
          var DD, ED;
          null === (DD = this._captureHookUnsubscribe) || void 0 === DD || DD.call(this), this._captureHookUnsubscribe = void 0, null === (ED = this._instance) || void 0 === ED || null === (ED = ED.autocapture) || void 0 === ED || ED.setElementSelectors(new Set, this), this._debugEventEmitter = new dI
        }
        register(DD) {
          var ED, aD;
          if (!Aa(null === (ED = this._instance) || void 0 === ED ? void 0 : ED._addCaptureHook) && (DD.forEach((DD => {
              var ED;
              this._actionRegistry.add(DD), null === (ED = DD.steps) || void 0 === ED || ED.forEach((DD => {
                this._actionEvents.add((null == DD ? void 0 : DD.event) || "")
              }))
            })), null === (aD = this._instance) || void 0 === aD ? void 0 : aD.autocapture)) {
            const DD = new Set;
            this._actionRegistry.forEach((ED => {
              var aD;
              null === (aD = ED.steps) || void 0 === aD || aD.forEach((ED => {
                (null == ED ? void 0 : ED.selector) && DD.add(ED.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(DD, this)
          }
        }
        replace(DD) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(DD)
        }
        on(DD, ED) {
          null != ED && 0 != DD.length && (this._actionEvents.has(DD) || this._actionEvents.has(ED.event)) && this._actionRegistry.forEach((DD => {
            this._checkAction(ED, DD) && this._debugEventEmitter.emit("actionCaptured", DD.name)
          }))
        }
        _addActionHook(DD) {
          this.onAction("actionCaptured", (ED => DD(ED)))
        }
        _checkAction(DD, ED) {
          if (null == (null == ED ? void 0 : ED.steps)) return !1;
          for (const aD of ED.steps)
            if (this._checkStep(DD, aD)) return !0;
          return !1
        }
        onAction(DD, ED) {
          return this._debugEventEmitter.on(DD, ED)
        }
        _checkStepUrl(DD, ED) {
          if (null == ED ? void 0 : ED.url) {
            var aD;
            const cD = null == DD || null === (aD = DD.properties) || void 0 === aD ? void 0 : aD.$current_url;
            if (!cD || "string" != typeof cD) return !1;
            if (!ry(cD, ED.url, ED.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(DD, ED) {
          return !!this._checkStepHref(DD, ED) && !!this._checkStepText(DD, ED) && !!this._checkStepSelector(DD, ED)
        }
        _checkStepHref(DD, ED) {
          var aD;
          if (!(null == ED ? void 0 : ED.href)) return !0;
          const cD = this._getElementsList(DD);
          if (cD.length > 0) return cD.some((DD => ry(DD.href, ED.href, ED.href_matching || "exact")));
          const mD = (null == DD || null === (aD = DD.properties) || void 0 === aD ? void 0 : aD.$elements_chain) || "";
          return !!mD && ry(function(DD) {
            const ED = DD.match(/(?::|")href="(.*?)"/);
            return ED ? ED[1] : ""
          }(mD), ED.href, ED.href_matching || "exact")
        }
        _checkStepText(DD, ED) {
          var aD;
          if (!(null == ED ? void 0 : ED.text)) return !0;
          const cD = this._getElementsList(DD);
          if (cD.length > 0) return cD.some((DD => ry(DD.text, ED.text, ED.text_matching || "exact") || ry(DD.$el_text, ED.text, ED.text_matching || "exact")));
          const mD = (null == DD || null === (aD = DD.properties) || void 0 === aD ? void 0 : aD.$elements_chain) || "";
          return !!mD && (kD = function(DD) {
            const ED = [],
              aD = /(?::|")text="(.*?)"/g;
            let cD;
            for (; !ta(cD = aD.exec(DD));) ED.includes(cD[1]) || ED.push(cD[1]);
            return ED
          }(mD), TD = ED.text, vD = ED.text_matching || "exact", kD.some((DD => ry(DD, TD, vD))));
          var kD, TD, vD
        }
        _checkStepSelector(DD, ED) {
          var aD, cD;
          if (!(null == ED ? void 0 : ED.selector)) return !0;
          const mD = null == DD || null === (aD = DD.properties) || void 0 === aD ? void 0 : aD.$element_selectors;
          if (null == mD ? void 0 : mD.includes(ED.selector)) return !0;
          const kD = (null == DD || null === (cD = DD.properties) || void 0 === cD ? void 0 : cD.$elements_chain) || "";
          if (ED.selector_regex && kD) try {
            return new RegExp(ED.selector_regex).test(kD)
          } catch (DD) {
            return !1
          }
          return !1
        }
        _getElementsList(DD) {
          var ED;
          return null == (null == DD || null === (ED = DD.properties) || void 0 === ED ? void 0 : ED.$elements) ? [] : null == DD ? void 0 : DD.properties.$elements
        }
        _checkStepProperties(DD, ED) {
          return !(null == ED ? void 0 : ED.properties) || 0 === ED.properties.length || Iu(ED.properties.reduce(((DD, ED) => {
            const aD = ba(ED.value) ? ED.value.map(String) : null != ED.value ? [String(ED.value)] : [];
            return DD[ED.key] = {
              values: aD,
              operator: ED.operator || "exact"
            }, DD
          }), {}), null == DD ? void 0 : DD.properties)
        }
      },
      By = class {
        constructor(DD, ED) {
          var aD, cD;
          this._pendingActivatedItems = [], this._instance = DD, this._onActivationChanged = ED, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (aD = this._instance) || void 0 === aD || null === (cD = aD.onSessionId) || void 0 === cD ? void 0 : cD.call(aD, (DD => this._onSessionIdChanged(DD)))
        }
        _shouldPersistArmedActivation(DD) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(DD) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(DD, ED) {
          return !!DD && Iu(DD.propertyFilters, null == ED ? void 0 : ED.properties)
        }
        _buildEventToItemMap(DD, ED) {
          const aD = new Map;
          return DD.forEach((DD => {
            var cD;
            null === (cD = DD.conditions) || void 0 === cD || null === (cD = cD[ED]) || void 0 === cD || null === (cD = cD.values) || void 0 === cD || cD.forEach((ED => {
              if (null == ED ? void 0 : ED.name) {
                const cD = aD.get(ED.name) || [];
                cD.push(DD.id), aD.set(ED.name, cD)
              }
            }))
          })), aD
        }
        _getMatchingItems(DD, ED, aD) {
          const cD = (aD === Ms ? this._eventToItems : this._cancelEventToItems).get(DD);
          let mD = [];
          return this._getItems((DD => {
            mD = DD.filter((DD => null == cD ? void 0 : cD.includes(DD.id)))
          })), mD.filter((cD => {
            var mD;
            const kD = null === (mD = cD.conditions) || void 0 === mD || null === (mD = mD[aD]) || void 0 === mD || null === (mD = mD.values) || void 0 === mD ? void 0 : mD.find((ED => ED.name === DD));
            return this._doesEventMatchFilter(kD, ED)
          }))
        }
        register(DD) {
          this._register(DD, !1)
        }
        replace(DD) {
          this._register(DD, !0)
        }
        _register(DD, ED) {
          var aD;
          Aa(null === (aD = this._instance) || void 0 === aD ? void 0 : aD._addCaptureHook) || (this._setupEventBasedItems(DD, ED), this._setupActionBasedItems(DD, ED))
        }
        _setupActionBasedItems(DD, ED) {
          const aD = DD.filter((DD => {
            var ED;
            return null === (ED = DD.conditions) || void 0 === ED || null === (ED = ED.actions) || void 0 === ED || null === (ED = ED.values) || void 0 === ED ? void 0 : ED.length
          }));
          var cD;
          if (ED && this._actionToItems.clear(), 0 === aD.length) return void(ED && (null === (cD = this._actionMatcher) || void 0 === cD || cD.replace([])));
          this._actionMatcher || (this._actionMatcher = new qy(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((DD => this.onAction(DD))));
          const mD = [];
          aD.forEach((DD => {
            var ED;
            null === (ED = DD.conditions) || void 0 === ED || null === (ED = ED.actions) || void 0 === ED || ED.values.forEach((ED => {
              if (mD.push(ED), ED.name) {
                var aD;
                const cD = null !== (aD = this._actionToItems.get(ED.name)) && void 0 !== aD ? aD : [];
                cD.includes(DD.id) || cD.push(DD.id), this._actionToItems.set(ED.name, cD)
              }
            }))
          })), ED ? this._actionMatcher.replace(mD) : this._actionMatcher.register(mD)
        }
        _mergeItemMaps(DD, ED) {
          ED.forEach(((ED, aD) => {
            var cD;
            const mD = null !== (cD = DD.get(aD)) && void 0 !== cD ? cD : [];
            ED.forEach((DD => {
              mD.includes(DD) || mD.push(DD)
            })), DD.set(aD, mD)
          }))
        }
        _setupEventBasedItems(DD, ED) {
          var aD, cD;
          const mD = DD.filter((DD => {
              var ED, aD;
              return (null === (ED = DD.conditions) || void 0 === ED ? void 0 : ED.events) && (null === (aD = DD.conditions) || void 0 === aD || null === (aD = aD.events) || void 0 === aD || null === (aD = aD.values) || void 0 === aD ? void 0 : aD.length) > 0
            })),
            kD = DD.filter((DD => {
              var ED, aD;
              return (null === (ED = DD.conditions) || void 0 === ED ? void 0 : ED.cancelEvents) && (null === (aD = DD.conditions) || void 0 === aD || null === (aD = aD.cancelEvents) || void 0 === aD || null === (aD = aD.values) || void 0 === aD ? void 0 : aD.length) > 0
            })),
            TD = this._buildEventToItemMap(DD, Ms),
            vD = this._buildEventToItemMap(DD, As);
          ED ? (this._eventToItems = TD, this._cancelEventToItems = vD) : (this._mergeItemMaps(this._eventToItems, TD), this._mergeItemMaps(this._cancelEventToItems, vD)), (0 !== mD.length || 0 !== kD.length || DD.some((DD => {
            var ED;
            return null === (ED = DD.conditions) || void 0 === ED || null === (ED = ED.actions) || void 0 === ED || null === (ED = ED.values) || void 0 === ED ? void 0 : ED.length
          }))) && (null !== (aD = this._captureHookUnsubscribe) && void 0 !== aD || (this._captureHookUnsubscribe = null === (cD = this._instance) || void 0 === cD ? void 0 : cD._addCaptureHook(((DD, ED) => {
            this.onEvent(DD, ED)
          }))))
        }
        onEvent(DD, ED) {
          var aD, cD;
          const mD = this._getLogger(),
            kD = (null == ED || null === (aD = ED.properties) || void 0 === aD ? void 0 : aD.$survey_id) || (null == ED || null === (cD = ED.properties) || void 0 === cD ? void 0 : cD.$product_tour_id);
          if (kD && this.getActivatedIds().includes(kD)) {
            const aD = this._activationOutcome(DD, kD, ED);
            if ("consume" === aD) return mD.info("event consumed activated item, removing it", {
              event: DD,
              itemId: kD
            }), void this._deactivateItems([kD]);
            if ("persist" === aD) return mD.info("shown item promoted to persisted activation", {
              event: DD,
              itemId: kD
            }), this._persistActivation(kD), void this._clearActivationTimestamps([kD])
          }
          if (this._cancelEventToItems.has(DD)) {
            const aD = this._getMatchingItems(DD, ED, As);
            aD.length > 0 && (mD.info("cancel event matched, cancelling items", {
              event: DD,
              itemsToCancel: aD.map((DD => DD.id))
            }), this._deactivateItems(aD.map((DD => DD.id))), aD.forEach((DD => this._cancelPendingItem(DD.id))))
          }
          if (!this._eventToItems.has(DD)) return;
          mD.info("event name matched", {
            event: DD,
            eventPayload: ED,
            items: this._eventToItems.get(DD)
          });
          const TD = this._getMatchingItems(DD, ED, Ms);
          this._activateItems(TD.map((DD => DD.id)))
        }
        onAction(DD) {
          this._actionToItems.has(DD) && this._activateItems(this._actionToItems.get(DD) || [])
        }
        _activateItems(DD) {
          var ED, aD;
          if (0 === DD.length) return;
          const cD = !!(null === (ED = this._instance) || void 0 === ED || null === (aD = ED.get_session_id) || void 0 === aD ? void 0 : aD.call(ED)),
            mD = [];
          for (const kD of DD) cD && this._shouldPersistArmedActivation(kD) ? this._persistActivation(kD) && this._recordActivationTimestamp(kD) : mD.push(kD);
          mD.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...mD])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(DD) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ED => ED !== DD));
          const ED = this._getPersistedActivatedIds();
          return !ED.includes(DD) && (this._setActivatedItems([...ED, DD]), this._stampActivationSession(), !0)
        }
        _deactivateItems(DD) {
          const ED = new Set(DD);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((DD => !ED.has(DD)));
          const aD = this._getRawPersistedActivatedIds(),
            cD = aD.filter((DD => !ED.has(DD)));
          cD.length !== aD.length && (this._setActivatedItems(cD), 0 === cD.length && this._clearActivationSession()), this._clearActivationTimestamps(DD), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var DD;
            null === (DD = this._onActivationChanged) || void 0 === DD || DD.call(this)
          } catch (DD) {
            this._getLogger().error("Error while handling activated items change", DD)
          }
        }
        _getRawActivationTimestamps() {
          var DD;
          const ED = this._getActivationTimestampsKey();
          if (!ED) return {};
          const aD = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.props[ED];
          return aD && "object" == typeof aD ? aD : {}
        }
        _recordActivationTimestamp(DD) {
          if (!this._getActivationTimestampsKey()) return;
          const ED = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(bm(bm({}, ED), {}, {
            [DD]: Date.now()
          }))
        }
        _clearActivationTimestamps(DD) {
          if (!this._getActivationTimestampsKey()) return;
          const ED = this._getRawActivationTimestamps(),
            aD = {};
          let cD = !1;
          for (const [mD, kD] of Object.entries(ED)) DD.includes(mD) ? cD = !0 : aD[mD] = kD;
          cD && (Ma(aD) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(aD))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(DD) {
          if (!this._getPersistedActivatedIds().includes(DD)) return;
          const ED = this._getRawActivationTimestamps()[DD];
          return Ka(ED) ? ED : void 0
        }
        _getRawPersistedActivatedIds() {
          var DD;
          const ED = this._getActivatedKey();
          return (null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.props[ED]) || []
        }
        _getPersistedActivatedIds() {
          var DD, ED, aD;
          const cD = this._getRawPersistedActivatedIds();
          if (0 === cD.length) return [];
          const mD = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.props[this._getActivatedSessionKey()],
            kD = null === (ED = this._instance) || void 0 === ED || null === (aD = ED.get_session_id) || void 0 === aD ? void 0 : aD.call(ED);
          return kD && mD === kD ? cD : []
        }
        _stampActivationSession() {
          var DD, ED;
          const aD = null === (DD = this._instance) || void 0 === DD || null === (ED = DD.get_session_id) || void 0 === ED ? void 0 : ED.call(DD);
          aD && this._setActivatedSession(aD)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(DD) {
          var ED;
          const aD = null === (ED = this._instance) || void 0 === ED || null === (ED = ED.persistence) || void 0 === ED ? void 0 : ED.props[this._getActivatedSessionKey()];
          if (aD && aD !== DD) {
            const DD = this._getRawPersistedActivatedIds(),
              ED = this._getRawActivationTimestamps();
            DD.length > 0 && (this._setActivatedItems([]), DD.filter((DD => Ka(ED[DD]))).forEach((DD => this._cancelPendingItem(DD)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), DD.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((DD => !this._isItemPermanentlyIneligible(DD)))
        }
        dispose() {
          var DD, ED, aD;
          null === (DD = this._sessionIdUnsubscribe) || void 0 === DD || DD.call(this), this._sessionIdUnsubscribe = void 0, null === (ED = this._captureHookUnsubscribe) || void 0 === ED || ED.call(this), this._captureHookUnsubscribe = void 0, null === (aD = this._actionMatcher) || void 0 === aD || aD.dispose(), this._actionMatcher = void 0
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
      Jy = class extends By {
        constructor(DD, ED) {
          super(DD, ED)
        }
        _getActivatedKey() {
          return nE
        }
        _getActivatedSessionKey() {
          return sE
        }
        _getActivationTimestampsKey() {
          return IE
        }
        _writeActivationTimestamps(DD) {
          var ED;
          null === (ED = this._instance) || void 0 === ED || null === (ED = ED.persistence) || void 0 === ED || ED.register({
            $surveys_activated_timestamps: DD
          })
        }
        _clearActivationTimestampsStore() {
          var DD;
          null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD || DD.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(DD) {
          var ED;
          let aD;
          this._getItems((ED => {
            aD = ED.find((ED => ED.id === DD))
          }));
          const cD = null == aD || null === (ED = aD.appearance) || void 0 === ED ? void 0 : ED.surveyPopupDelaySeconds;
          return Ka(cD) && cD > 0
        }
        _getShownEventName() {
          return ts
        }
        _getItems(DD) {
          var ED;
          null === (ED = this._instance) || void 0 === ED || ED.getSurveys(DD)
        }
        _cancelPendingItem(DD) {
          var ED;
          null === (ED = this._instance) || void 0 === ED || ED.cancelPendingSurvey(DD)
        }
        _getLogger() {
          return Vu
        }
        _setActivatedItems(DD) {
          var ED;
          null === (ED = this._instance) || void 0 === ED || null === (ED = ED.persistence) || void 0 === ED || ED.register({
            $surveys_activated: DD
          })
        }
        _setActivatedSession(DD) {
          var ED;
          null === (ED = this._instance) || void 0 === ED || null === (ED = ED.persistence) || void 0 === ED || ED.register({
            $surveys_activated_session: DD
          })
        }
        _clearActivatedSession() {
          var DD;
          null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD || DD.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(DD, ED, aD) {
          var cD;
          if (DD === Hs && !1 === (null == aD || null === (cD = aD.properties) || void 0 === cD ? void 0 : cD.$survey_completed)) return "ignore";
          let mD;
          return this._getItems((DD => {
            mD = DD.find((DD => DD.id === ED))
          })), !mD || function(DD) {
            var ED;
            return Tu(DD) && !!(null === (ED = DD.conditions) || void 0 === ED || null === (ED = ED.events) || void 0 === ED ? void 0 : ED.repeatedActivation) || "always" === DD.schedule
          }(mD) ? DD === ts ? "consume" : "ignore" : DD === ts ? "persist" : DD === Ks || DD === Hs ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Ry = class {
        constructor(DD) {
          this._instance = DD
        }
        initialize() {}
        get(DD) {
          if ("string" == typeof DD) return this._instance.get_property(DD);
          const ED = {};
          for (const aD of DD) {
            const DD = this._instance.get_property(aD);
            Aa(DD) || (ED[aD] = DD)
          }
          return ED
        }
        set(DD, ED) {
          this._instance.register("string" == typeof DD ? {
            [DD]: ED
          } : DD)
        }
        remove(DD) {
          "string" != typeof DD ? DD.forEach((DD => this._instance.unregister(DD))) : this._instance.unregister(DD)
        }
      },
      Xy = class {
        constructor(DD) {
          this._instance = DD
        }
        get() {
          const DD = this._instance.config;
          return {
            disableSurveys: DD.disable_surveys,
            cookielessMode: !!DD.cookieless_mode,
            advancedEnableSurveys: DD.advanced_enable_surveys,
            requestTimeoutMs: DD.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const DD = null == va ? void 0 : va.__PosthogExtensions__;
          if (!DD) return;
          const {
            generateSurveys: ED,
            loadExternalDependency: aD
          } = DD;
          return {
            generateSurveys: ED ? DD => ED(this._instance, DD) : void 0,
            loadExternalDependency: aD ? DD => aD(this._instance, "surveys", DD) : void 0
          }
        }
        createEventReceiver(DD) {
          return new Jy(this._instance, DD)
        }
        onMatchingConditionsChanged(DD) {
          const ED = this._instance._addCaptureHook((ED => {
              "$pageview" !== ED && ED !== ts && ED !== Ks && ED !== Hs || DD()
            })),
            aD = () => DD();
          gT(gE, "PHSurveyShown", aD);
          let cD = !1;
          const mD = this._instance.onFeatureFlags((() => {
            cD && DD()
          }));
          return cD = !0, () => {
            cD = !1, ED(), mD(), null == gE || gE.removeEventListener("PHSurveyShown", aD)
          }
        }
      };
    const oy = (null == gE ? void 0 : gE.location) ? hn(gE.location.hash, "__posthog") || hn(location.hash, "state") : null,
      Ly = "_postHogToolbarParams",
      xy = LT("[Toolbar]"),
      iy = LT("[FeatureFlags]"),
      zy = LT("[FeatureFlags]", {
        debugEnabled: !0
      }),
      fy = "\" failed. Feature flags didn't load in time.",
      ly = [502, 504],
      hy = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Yy = "connection_error",
      Uy = DD => {
        const ED = {};
        for (let aD = 0; DD.length > aD; aD++) ED[DD[aD]] = !0;
        return ED
      },
      py = DD => {
        const ED = {};
        for (const [aD, cD] of fT(DD || {})) cD && (ED[aD] = cD);
        return ED
      };
    var gy = class {
      constructor(DD) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = iy, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const DD = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, DD && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var DD, ED;
          const aD = this._refreshIntervalMs,
            cD = null !== (DD = this._dueRefreshIntervalMs) && void 0 !== DD ? DD : aD;
          Aa(aD) || Aa(cD) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (ED = this._lastRefreshAt) && void 0 !== ED ? ED : 0) < cD || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? aD : Math.min(2 * cD, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var DD;
          "visible" === (null === (DD = this._document) || void 0 === DD ? void 0 : DD.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = DD
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(DD) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (DD) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = DD, this._logger = DD.logger.createLogger("[FeatureFlags]"), ty(DD.kv.initialize(), (() => {
          this._initializingClient === DD && (this._initializingClient = void 0, this._client = DD, this._finishSetup(DD))
        }))
      }
      _finishSetup(DD) {
        var ED;
        if (this._client === DD) return this._window && gT(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = DD.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (ED = this._crossTabPersistence) || void 0 === ED ? void 0 : ED.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var DD;
        const ED = this._config.refreshIntervalMs,
          aD = !this._config.remoteRequestsDisabled && this._document && !Aa(ED) && ED > 0 ? ED : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = aD), aD !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Aa(aD) || (this._refreshIntervalMs = aD, this._dueRefreshIntervalMs = aD, this._scheduleNextRefresh(), (null === (DD = this._document) || void 0 === DD ? void 0 : DD.addEventListener) && (gT(this._document, wD, this._onVisibilityChange), xT(hy, (DD => {
          gT(this._document, DD, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Aa(this._refreshIntervalMs) || (Aa(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var DD, ED;
        Aa(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (DD = this._document) || void 0 === DD || null === (ED = DD.removeEventListener) || void 0 === ED || ED.call(DD, "visibilitychange", this._onVisibilityChange), xT(hy, (DD => {
          var ED, aD;
          null === (ED = this._document) || void 0 === ED || null === (aD = ED.removeEventListener) || void 0 === aD || aD.call(ED, DD, this._onUserInteraction, {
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
        var DD, ED, aD;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "ka"), this._settleReloads(this._activeReloads, "ka"), this._client && (this._clearDebouncer(), null === (DD = this._dynamicProperties) || void 0 === DD || DD.dispose(), this._dynamicProperties = void 0, null === (ED = this._crossTabPersistenceUnsubscribe) || void 0 === ED || ED.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (aD = this._window) || void 0 === aD || aD.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(DD) {
        var ED;
        return this._bootstrapState && DD in this._bootstrapState ? this._bootstrapState[DD] : null === (ED = this._client) || void 0 === ED ? void 0 : ED.kv.get(DD)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var DD;
        return !Aa(null === (DD = this._client) || void 0 === DD ? void 0 : DD.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(DD) {
        this._persist((() => {
          var ED;
          return null === (ED = this._client) || void 0 === ED ? void 0 : ED.kv.set(DD)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(DD, ED, aD) {
        if (!this._crossTabPersistence || !DD.$enabled_feature_flags) return;
        const cD = this._prop("$enabled_feature_flags") || {},
          mD = DD.$enabled_feature_flags || {},
          kD = ED.flags || ED.featureFlags,
          TD = ED.flags ? Object.entries(ED.flags).filter((DD => {
            let [, ED] = DD;
            return !(null == ED ? void 0 : ED.failed)
          })).map((DD => {
            let [ED] = DD;
            return ED
          })) : [],
          sD = !!ED.errorsWhileComputingFlags && !!ED.flags,
          CD = sD ? TD : aD && !ba(kD) ? Object.keys(kD || {}) : Array.from(new Set([...Object.keys(cD), ...Object.keys(mD)])),
          FD = this._prop("$feature_flag_payloads") || {},
          jD = DD.$feature_flag_payloads || {},
          VD = sD || aD ? CD : Array.from(new Set([...Object.keys(FD), ...Object.keys(jD)])),
          bD = !sD && !aD,
          WD = !!bD || CD,
          wD = !!bD || VD,
          MD = {
            [vD]: WD,
            [SD]: WD,
            [eD]: wD
          };
        DD.$feature_flag_details && (MD[nD] = WD);
        for (const vD of [uD, ID, yD]) Aa(DD[vD]) || (MD[vD] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(MD)
      }
      _remove(DD) {
        this._persist((() => {
          var ED;
          return null === (ED = this._client) || void 0 === ED ? void 0 : ED.kv.remove(DD)
        }))
      }
      _persist(DD) {
        try {
          DD()
        } catch (DD) {
          this._logger.error("Failed to update feature flag persistence", DD)
        }
      }
      _rebuildEventProperties() {
        const DD = {};
        for (const cD of [vD, eD, uD, bD]) {
          const ED = this._prop(cD);
          Aa(ED) || (DD[cD] = ED)
        }
        this._baseEventProperties = DD;
        const ED = bm({}, DD),
          aD = this._prop(SD);
        if (aD)
          for (const [cD, mD] of Object.entries(aD)) ED[`$feature/${cD}`] = mD;
        this._eventPropertiesWithFlagValues = ED
      }
      _isCacheStale() {
        const DD = this._config.cacheTtlMs;
        if (!DD || 0 >= DD) return !1;
        const ED = this._prop(ID);
        return "number" != typeof ED || Date.now() - ED > DD
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const DD = this._config.evaluationContexts;
        return (null == DD ? void 0 : DD.length) ? DD.filter((DD => {
          const ED = DD && "string" == typeof DD && DD.trim().length > 0;
          return ED || this._logger.error("Invalid evaluation context found:", DD, "Expected non-empty string"), ED
        })) : []
      }
      _getValidFlagKeys() {
        const DD = this._config.flagKeys;
        if (!Aa(DD)) return DD.filter((DD => {
          const ED = DD && "string" == typeof DD && DD.trim().length > 0;
          return ED || this._logger.error("Invalid flag key found:", DD, "Expected non-empty string"), ED
        }))
      }
      initialize() {
        var DD, ED;
        const aD = this._config,
          cD = null !== (DD = null === (ED = aD.bootstrap) || void 0 === ED ? void 0 : ED.featureFlags) && void 0 !== DD ? DD : {};
        if (Object.keys(cD).length) {
          var mD, kD;
          const DD = null !== (mD = null === (kD = aD.bootstrap) || void 0 === kD ? void 0 : kD.featureFlagPayloads) && void 0 !== mD ? mD : {},
            ED = Object.keys(cD).filter((DD => !Aa(cD[DD]))).reduce(((DD, ED) => (DD[ED] = cD[ED], DD)), {}),
            TD = Object.keys(DD).filter((DD => ED[DD])).reduce(((ED, aD) => (ED[aD] = DD[aD], ED)), {});
          return this._receivedFeatureFlags({
            featureFlags: ED,
            featureFlagPayloads: TD
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(DD, ED, aD) {
        var cD, mD;
        const kD = (null == aD ? void 0 : aD.merge) && null !== (cD = this._prop("$enabled_feature_flags")) && void 0 !== cD ? cD : {},
          TD = (null == aD ? void 0 : aD.merge) && null !== (mD = this._prop("$feature_flag_payloads")) && void 0 !== mD ? mD : {},
          vD = bm(bm({}, kD), DD),
          nD = bm(bm({}, TD), ED),
          sD = {};
        for (const [ID, uD] of Object.entries(vD)) sD[ID] = {
          key: ID,
          enabled: Ck(uD),
          variant: Fk(uD),
          reason: void 0,
          metadata: Aa(null == nD ? void 0 : nD[ID]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: nD[ID]
          }
        };
        this._receivedFeatureFlags({
          flags: sD
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const DD = this._prop(nD),
          ED = this._prop(bD),
          aD = this._prop(WD);
        if (!aD && !ED) return DD || {};
        const cD = zT({}, DD || {}),
          mD = [...new Set([...Object.keys(aD || {}), ...Object.keys(ED || {})])];
        for (const vD of mD) {
          var kD, TD;
          const DD = cD[vD],
            mD = null == ED ? void 0 : ED[vD],
            nD = Aa(mD) ? null !== (kD = null == DD ? void 0 : DD.enabled) && void 0 !== kD && kD : !!mD,
            sD = Aa(mD) ? null == DD ? void 0 : DD.variant : "string" == typeof mD ? mD : void 0,
            ID = null == aD ? void 0 : aD[vD],
            uD = bm(bm({}, DD), {}, {
              enabled: nD,
              variant: nD ? null != sD ? sD : null == DD ? void 0 : DD.variant : void 0
            });
          nD !== (null == DD ? void 0 : DD.enabled) && (uD.original_enabled = null == DD ? void 0 : DD.enabled), sD !== (null == DD ? void 0 : DD.variant) && (uD.original_variant = null == DD ? void 0 : DD.variant), ID && (uD.metadata = bm(bm({}, null == DD ? void 0 : DD.metadata), {}, {
            payload: ID,
            original_payload: null == DD || null === (TD = DD.metadata) || void 0 === TD ? void 0 : TD.payload
          })), cD[vD] = uD
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: DD,
          overriddenPayloads: aD,
          finalDetails: cD
        }), this._override_warning = !0), cD
      }
      getAllFeatureFlags() {
        const DD = this.getFlagVariants(),
          ED = this.getFlagPayloads();
        return Object.keys(DD).map((aD => {
          const cD = DD[aD];
          return {
            key: aD,
            enabled: Ck(cD),
            variant: Fk(cD),
            payload: Sk(ED[aD])
          }
        }))
      }
      getFlagVariants() {
        const DD = this._prop(SD),
          ED = this._prop(bD);
        if (!ED) return DD || {};
        const aD = zT({}, DD || {}),
          cD = Object.keys(ED);
        for (let mD = 0; cD.length > mD; mD++) aD[cD[mD]] = ED[cD[mD]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: DD,
          overriddenFlags: ED,
          finalFlags: aD
        }), this._override_warning = !0), aD
      }
      getFlagPayloads() {
        const DD = this._prop(eD),
          ED = this._prop(WD);
        if (!ED) return DD || {};
        const aD = zT({}, DD || {}),
          cD = Object.keys(ED);
        for (let mD = 0; cD.length > mD; mD++) aD[cD[mD]] = ED[cD[mD]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: DD,
          overriddenPayloads: ED,
          finalPayloads: aD
        }), this._override_warning = !0), aD
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((DD => {
          try {
            DD()
          } catch (DD) {
            this._logger.error("Error while running feature flags reloading callback", DD)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((DD => {
          this._pendingReloads.add(DD), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(DD, ED) {
        DD.forEach((DD => DD({
          status: ED
        }))), DD.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(DD) {
        return this._reloadingHandlers.push(DD), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((ED => ED !== DD))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(DD) {
        this.$anon_distinct_id = DD
      }
      setReloadingPaused(DD) {
        this._reloadingDisabled = DD
      }
      resetFlagCallReported() {
        this._remove(jD)
      }
      _callFlagsEndpoint(DD) {
        var ED;
        this._clearDebouncer();
        const aD = this._client;
        if (!aD || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const cD = {
          token: aD.projectToken,
          distinct_id: aD.distinctId,
          groups: aD.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: bm(bm(bm({}, aD.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: aD.library.name,
            $lib_version: aD.library.version
          }),
          group_properties: this._prop(CD),
          timezone: Bn()
        };
        Aa(aD.deviceId) || (cD.$device_id = aD.deviceId), ((null == DD ? void 0 : DD.disableFlags) || this._config.featureFlagsDisabled) && (cD.disable_flags = !0);
        const mD = this._getValidEvaluationEnvironments();
        mD.length && (cD.evaluation_contexts = mD);
        const kD = this._getValidFlagKeys();
        Aa(kD) || (cD.flag_keys = kD);
        const TD = this._config.onlyEvaluateSurveyFeatureFlags,
          vD = "/flags/?v=2" + (TD ? "&only_evaluate_survey_feature_flags=true" : ""),
          nD = this._requestGeneration,
          ID = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = ID, this._requestInFlight = !0;
        const uD = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          yD = DD => {
            var ED, aD;
            const mD = null !== (ED = DD.json) && void 0 !== ED ? ED : {},
              kD = 200 !== DD.statusCode;
            if (this._requestInFlight = !1, nD !== this._requestGeneration) return void uD();
            if (this._trackStatusZeroReachability(DD.statusCode), kD || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), cD.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(ID, "skipped");
            this._flagsLoadedFromRemote = !kD;
            const vD = [];
            DD.error ? vD.push(DD.error instanceof Error && "AbortError" === DD.error.name ? "timeout" : DD.error instanceof Error ? Yy : "unknown_error") : 200 !== DD.statusCode && vD.push(`api_error_${DD.statusCode}`), mD.errorsWhileComputingFlags && vD.push("errors_while_computing_flags");
            const yD = !!(null === (aD = mD.quotaLimited) || void 0 === aD ? void 0 : aD.includes("feature_flags"));
            yD && vD.push("quota_limited"), this._set({
              [sD]: vD
            }), yD ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : cD.disable_flags || this._receivedFeatureFlags(mD, kD, {
              partialResponse: TD
            }), this._settleReloads(ID, cD.disable_flags ? "skipped" : vD.length || !mD.flags && !mD.featureFlags ? "error" : "loaded"), uD()
          },
          SD = DD => {
            this._requestInFlight = !1, nD === this._requestGeneration ? (this._set({
              [sD]: [Yy]
            }), this._logger.error("Feature flag request failed", DD), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(ID, "error"), uD()) : uD()
          };
        let FD = null !== (ED = this._config.requestMaxRetries) && void 0 !== ED ? ED : 1;
        const jD = () => FD > 0 && nD === this._requestGeneration,
          VD = () => {
            if (nD !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(ID, "skipped"), void uD();
            try {
              aD.sendRequest(vD, {
                target: "flags",
                method: "POST",
                body: cD,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((DD => {
                if ((DD => ly.includes(DD.statusCode) || (DD => 0 === DD.statusCode && DD.error instanceof Error && "AbortError" === DD.error.name)(DD))(DD) && jD()) return FD--, void setTimeout(VD, 500);
                yD(DD)
              })).catch(SD)
            } catch (DD) {
              SD(DD)
            }
          };
        VD()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Rn(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(DD) {
        this._consecutiveStatusZeroFailures = Xn(DD, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var aD;
        if (ED.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + DD + fy);
        if (this._checkAndTriggerStaleRefresh()) return;
        const cD = this.getFeatureFlagResult(DD, ED);
        return null !== (aD = null == cD ? void 0 : cD.variant) && void 0 !== aD ? aD : null == cD ? void 0 : cD.enabled
      }
      getFeatureFlagDetails(DD) {
        return this.getFlagsWithDetails()[DD]
      }
      getFeatureFlagPayload(DD) {
        const ED = this.getFeatureFlagResult(DD, {
          send_event: !1
        });
        return null == ED ? void 0 : ED.payload
      }
      getFeatureFlagResult(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ED.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + DD + fy);
        if (this._checkAndTriggerStaleRefresh()) return;
        const aD = this.getFlagVariants(),
          cD = DD in aD,
          mD = aD[DD],
          kD = this.getFlagPayloads()[DD],
          TD = String(mD),
          vD = this._prop("$feature_flag_request_id") || void 0,
          nD = this._prop("$feature_flag_evaluated_at") || void 0;
        let sD, ID = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var uD;
          const DD = null === (uD = this._client) || void 0 === uD || null === (uD = uD.session) || void 0 === uD ? void 0 : uD.sessionId,
            ED = this._prop(VD);
          DD && DD !== ED && (ID = {}, sD = DD)
        }
        if (!ED.send_event && "send_event" in ED) sD && this._set({
          [jD]: ID,
          [VD]: sD
        });
        else if (DD in ID && ID[DD].includes(TD)) sD && this._set({
          [jD]: ID,
          [VD]: sD
        });
        else {
          var yD, SD, CD, FD, eD, bD, WD, wD, MD, AD, PD, ND, GD;
          ba(ID[DD]) ? ID[DD].push(TD) : ID[DD] = [TD], this._set(bm({
            [jD]: ID
          }, sD ? {
            [VD]: sD
          } : {}));
          const ED = this.getFeatureFlagDetails(DD),
            aD = [...null !== (yD = this._prop("$feature_flag_errors")) && void 0 !== yD ? yD : []];
          Aa(mD) && aD.push("flag_missing");
          const cD = {
            $feature_flag: DD,
            $feature_flag_response: mD,
            $feature_flag_payload: null != kD ? kD : null,
            $feature_flag_request_id: vD,
            $feature_flag_evaluated_at: nD,
            $feature_flag_bootstrapped_response: null !== (SD = null === (CD = this._config.bootstrap) || void 0 === CD || null === (CD = CD.featureFlags) || void 0 === CD ? void 0 : CD[DD]) && void 0 !== SD ? SD : null,
            $feature_flag_bootstrapped_payload: null !== (FD = null === (eD = this._config.bootstrap) || void 0 === eD || null === (eD = eD.featureFlagPayloads) || void 0 === eD ? void 0 : eD[DD]) && void 0 !== FD ? FD : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Aa(null == ED || null === (bD = ED.metadata) || void 0 === bD ? void 0 : bD.has_experiment) || (cD.$feature_flag_has_experiment = ED.metadata.has_experiment), Aa(null == ED || null === (WD = ED.metadata) || void 0 === WD ? void 0 : WD.version) || (cD.$feature_flag_version = ED.metadata.version);
          const uD = null !== (wD = null == ED || null === (MD = ED.reason) || void 0 === MD ? void 0 : MD.description) && void 0 !== wD ? wD : null == ED || null === (AD = ED.reason) || void 0 === AD ? void 0 : AD.code;
          uD && (cD.$feature_flag_reason = uD), (null == ED || null === (PD = ED.metadata) || void 0 === PD ? void 0 : PD.id) && (cD.$feature_flag_id = ED.metadata.id), Aa(null == ED ? void 0 : ED.original_variant) && Aa(null == ED ? void 0 : ED.original_enabled) || (cD.$feature_flag_original_response = Aa(ED.original_variant) ? ED.original_enabled : ED.original_variant), (null == ED || null === (ND = ED.metadata) || void 0 === ND ? void 0 : ND.original_payload) && (cD.$feature_flag_original_payload = null == ED || null === (GD = ED.metadata) || void 0 === GD ? void 0 : GD.original_payload), aD.length && (cD.$feature_flag_error = aD.join(",")), this._captureFeatureFlagCalled(cD)
        }
        return cD ? {
          key: DD,
          enabled: !!mD,
          variant: "string" == typeof mD ? mD : void 0,
          payload: Sk(kD)
        } : void 0
      }
      _captureFeatureFlagCalled(DD) {
        try {
          var ED;
          null === (ED = this._client) || void 0 === ED || ED.capture("$feature_flag_called", DD)
        } catch (DD) {
          this._logger.error("Failed to capture feature flag call", DD)
        }
      }
      getRemoteConfigPayload(DD, ED) {
        this._getRemoteConfigPayload(DD, ED)
      }
      _getRemoteConfigPayload(DD, ED) {
        var aD = this;
        return fa((function*() {
          const cD = aD._client;
          if (!cD) return;
          const mD = {
              distinct_id: cD.distinctId,
              token: cD.projectToken,
              person_properties: {
                $lib: cD.library.name,
                $lib_version: cD.library.version
              }
            },
            kD = aD._getValidEvaluationEnvironments();
          kD.length && (mD.evaluation_contexts = kD);
          const TD = aD._getValidFlagKeys();
          let vD;
          Aa(TD) || (mD.flag_keys = TD);
          try {
            var nD;
            const ED = null === (nD = (yield cD.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: mD,
              compression: aD._config.compression,
              sentAt: "body",
              timeoutMs: aD._config.requestTimeoutMs
            })).json) || void 0 === nD ? void 0 : nD.featureFlagPayloads;
            vD = (null == ED ? void 0 : ED[DD]) || void 0
          } catch (DD) {
            return void aD._logger.error("Remote config feature flag request failed", DD)
          }
          try {
            ED(vD)
          } catch (DD) {
            aD._logger.error("Remote config feature flag callback failed", DD)
          }
        }))()
      }
      isFeatureEnabled(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ED.fresh && !this._flagsLoadedFromRemote) return ED.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + DD + fy), ED.defaultValue;
        const aD = this.getFeatureFlag(DD, ED);
        return Aa(aD) ? ED.defaultValue : !!aD
      }
      addFeatureFlagsHandler(DD) {
        this.featureFlagEventHandlers.push(DD)
      }
      removeFeatureFlagsHandler(DD) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ED => ED !== DD))
      }
      receivedFeatureFlags(DD, ED, aD) {
        this._receivedFeatureFlags(DD, ED, aD)
      }
      _receivedFeatureFlags(DD, ED, aD) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const cD = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            mD = arguments.length > 4 ? arguments[4] : void 0,
            kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : iy;
          const TD = ((DD, ED) => {
              const aD = DD.flags;
              if (aD) {
                const ED = Object.fromEntries(Object.keys(aD).map((DD => {
                    var ED;
                    return [DD, null !== (ED = aD[DD].variant) && void 0 !== ED ? ED : aD[DD].enabled]
                  }))),
                  cD = Object.fromEntries(Object.keys(aD).filter((DD => aD[DD].enabled)).filter((DD => {
                    var ED;
                    return !Aa(null === (ED = aD[DD].metadata) || void 0 === ED ? void 0 : ED.payload)
                  })).map((DD => {
                    var ED;
                    return [DD, null === (ED = aD[DD].metadata) || void 0 === ED ? void 0 : ED.payload]
                  })));
                return bm(bm({}, DD), {}, {
                  featureFlags: ED,
                  featureFlagPayloads: cD
                })
              }
              return DD.featureFlags && ED.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), DD
            })(DD, kD),
            sD = TD.flags,
            CD = TD.featureFlags,
            FD = TD.featureFlagPayloads;
          if (!CD) return;
          const jD = DD.requestId,
            VD = DD.evaluatedAt;
          if (ba(CD)) {
            kD.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const DD = {};
            if (CD)
              for (let ED = 0; CD.length > ED; ED++) DD[CD[ED]] = !0;
            return {
              [vD]: CD,
              [SD]: DD,
              [yD]: !1
            }
          }
          let bD = CD,
            WD = FD,
            wD = sD;
          if (null == mD ? void 0 : mD.partialResponse) {
            const DD = Object.keys(bD),
              mD = WD || {};
            bD = bm(bm({}, ED), bD), WD = bm(bm({}, aD), mD), DD.forEach((DD => {
              DD in mD || null == WD || delete WD[DD]
            })), wD = bm(bm({}, cD), wD)
          } else if (DD.errorsWhileComputingFlags)
            if (sD) {
              const DD = new Set(Object.keys(sD).filter((DD => {
                var ED;
                return !(null === (ED = sD[DD]) || void 0 === ED ? void 0 : ED.failed)
              })));
              bD = bm(bm({}, ED), Object.fromEntries(Object.entries(bD).filter((ED => {
                let [aD] = ED;
                return DD.has(aD)
              }))));
              const mD = Object.fromEntries(Object.entries(WD || {}).filter((ED => {
                let [aD] = ED;
                return DD.has(aD)
              })));
              WD = bm(bm({}, aD), mD), DD.forEach((DD => {
                DD in mD || null == WD || delete WD[DD]
              })), wD = bm(bm({}, cD), Object.fromEntries(Object.entries(wD || {}).filter((ED => {
                let [aD] = ED;
                return DD.has(aD)
              }))))
            } else bD = bm(bm({}, ED), bD), WD = bm(bm({}, aD), WD), wD = bm(bm({}, cD), wD);
          return bm(bm({
            [vD]: Object.keys(py(bD)),
            [SD]: bD || {},
            [eD]: WD || {},
            [nD]: wD || {},
            [yD]: !0 === DD.minimalFlagCalledEvents
          }, jD ? {
            [uD]: jD
          } : {}), VD ? {
            [ID]: VD
          } : {})
        }(DD, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), aD, this._logger);
        if (cD)
          if (!1 === (null == aD ? void 0 : aD.persist)) {
            const DD = !Aa(this._client.kv.get(SD));
            this._bootstrapState = cD, DD || this._set(cD)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(cD, DD, !!(null == aD ? void 0 : aD.partialResponse)), this._set(cD);
        else ED && this._fallBackToPersistedFlags();
        ED || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(ED)
      }
      override(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: DD,
          suppressWarning: ED
        })
      }
      overrideFeatureFlags(DD) {
        this._overrideFeatureFlags(DD)
      }
      _overrideFeatureFlags(DD) {
        if (this._client) {
          if (!1 === DD) return this._remove([bD, WD]), this._fireFeatureFlagsCallbacks(), void zy.info("All overrides cleared");
          if (ba(DD)) return this._set({
            [bD]: Uy(DD)
          }), this._fireFeatureFlagsCallbacks(), void zy.info("Flag overrides set", {
            flags: DD
          });
          if (DD && "object" == typeof DD && ("flags" in DD || "payloads" in DD)) {
            var ED;
            const aD = DD;
            this._override_warning = Boolean(null !== (ED = aD.suppressWarning) && void 0 !== ED && ED);
            const cD = {},
              mD = aD.flags,
              kD = aD.payloads;
            return mD && (cD[bD] = ba(mD) ? Uy(mD) : mD), kD && (cD[WD] = kD), Object.keys(cD).length && this._set(cD), !1 === mD && !1 === kD ? this._remove([bD, WD]) : !1 === mD ? this._remove(bD) : !1 === kD && this._remove(WD), this._fireFeatureFlagsCallbacks(), !1 === mD ? zy.info("Flag overrides cleared") : mD && zy.info("Flag overrides set", {
              flags: mD
            }), void(!1 === kD ? zy.info("Payload overrides cleared") : kD && zy.info("Payload overrides set", {
              payloads: kD
            }))
          }
          if (DD && "object" == typeof DD) return this._set({
            [bD]: DD
          }), this._fireFeatureFlagsCallbacks(), void zy.info("Flag overrides set", {
            flags: DD
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: DD
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(DD) {
        if (this.addFeatureFlagsHandler(DD), this._hasLoadedFlags) {
          const {
            flags: ED,
            flagVariants: aD
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            DD(ED, aD)
          } catch (DD) {
            this._logger.error("Error while running feature flags callback", DD)
          }
        }
        return () => this.removeFeatureFlagsHandler(DD)
      }
      updateEarlyAccessFeatureEnrollment(DD, ED, aD) {
        var cD;
        const mD = (this._prop("$early_access_features") || []).find((ED => ED.flagKey === DD)),
          kD = {
            [`$feature_enrollment/${DD}`]: ED
          },
          TD = {
            $feature_flag: DD,
            $feature_enrollment: ED,
            $set: kD
          };
        mD && (TD.$early_access_feature_name = mD.name), aD && (TD.$feature_enrollment_stage = aD);
        const nD = bm(bm({}, this.getFlagVariants()), {}, {
          [DD]: ED
        });
        null === (cD = this._crossTabPersistence) || void 0 === cD || cD.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [DD],
          $enabled_feature_flags: [DD],
          $stored_person_properties: Object.keys(kD)
        }), this._set({
          [vD]: Object.keys(py(nD)),
          [SD]: nD,
          [FD]: bm(bm({}, this._prop("$stored_person_properties") || {}), kD)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var sD;
          null === (sD = this._client) || void 0 === sD || sD.capture("$feature_enrollment_update", TD)
        } catch (DD) {
          this._logger.error("Failed to capture early access feature enrollment", DD)
        }
      }
      getEarlyAccessFeatures(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = arguments.length > 2 ? arguments[2] : void 0;
        const cD = this._prop(TD);
        !cD || ED ? this._getEarlyAccessFeatures(DD, aD) : DD(cD)
      }
      _getEarlyAccessFeatures(DD, ED) {
        var aD = this;
        return fa((function*() {
          const cD = aD._client;
          if (!cD) return;
          const mD = ED ? `&${ED.map((DD=>`stage=${DD}`)).join("&")}` : "";
          let kD;
          try {
            const DD = yield cD.sendRequest(`/api/early_access_features/?token=${cD.projectToken}${mD}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!DD.json) return;
            kD = DD.json.earlyAccessFeatures, aD._set({
              [TD]: kD
            })
          } catch (DD) {
            return void aD._logger.error("Early access feature request failed", DD)
          }
          try {
            DD(kD)
          } catch (DD) {
            aD._logger.error("Early access feature callback failed", DD)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const DD = this.getFlags(),
          ED = this.getFlagVariants();
        return {
          flags: DD.filter((DD => ED[DD])),
          flagVariants: Object.keys(ED).filter((DD => ED[DD])).reduce(((DD, aD) => (DD[aD] = ED[aD], DD)), {})
        }
      }
      _fireFeatureFlagsCallbacks(DD) {
        this._rebuildEventProperties();
        const {
          flags: ED,
          flagVariants: aD
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((cD => {
          try {
            cD(ED, aD, {
              errorsLoading: DD
            })
          } catch (DD) {
            this._logger.error("Error while running feature flags callback", DD)
          }
        }))
      }
      setPersonPropertiesForFlags(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(DD, ED)
      }
      _setPersonPropertiesForFlags(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aD = this._prop("$stored_person_properties") || {},
          cD = (null == DD ? void 0 : DD.$set) || ((null == DD ? void 0 : DD.$set_once) ? {} : DD),
          mD = null == DD ? void 0 : DD.$set_once,
          kD = {};
        if (mD)
          for (const TD in mD)({}).hasOwnProperty.call(mD, TD) && (TD in aD || (kD[TD] = mD[TD]));
        this._set({
          [FD]: bm(bm(bm({}, aD), kD), cD)
        }), ED && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aD = bm({}, this._prop("$stored_person_properties") || {});
        DD.forEach((DD => {
          delete aD[DD]
        })), this._set({
          [FD]: aD
        }), ED && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(FD), DD && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aD = this._prop("$stored_group_properties") || {},
          cD = bm({}, aD);
        for (const mD of Object.keys(DD)) cD[mD] = bm(bm({}, aD[mD]), DD[mD]);
        this._set({
          [CD]: cD
        }), ED && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(DD) {
        if (DD) {
          const ED = this._prop("$stored_group_properties") || {};
          this._set({
            [CD]: bm(bm({}, ED), {}, {
              [DD]: {}
            })
          })
        } else this._remove(CD)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "ka"), this._settleReloads(this._activeReloads, "ka"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Zy = LT("[FeatureFlags]");
    var Oy = class {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(DD, ED)
      }
      update(DD, ED) {
        this._snapshot = ((DD, ED) => {
          var aD, cD, mD, kD, TD, vD, nD, sD;
          return {
            bootstrap: {
              featureFlags: null !== (aD = null === (cD = DD.bootstrap) || void 0 === cD ? void 0 : cD.featureFlags) && void 0 !== aD ? aD : void 0,
              featureFlagPayloads: null !== (mD = null === (kD = DD.bootstrap) || void 0 === kD ? void 0 : kD.featureFlagPayloads) && void 0 !== mD ? mD : void 0
            },
            remoteRequestsDisabled: ED,
            featureFlagsDisabled: !!DD.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!DD.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!DD.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: DD.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (TD = DD.remote_config_refresh_interval_ms) && void 0 !== TD ? TD : 3e5,
            idleRefreshBackoff: Aa(DD.remote_config_refresh_interval_ms),
            requestTimeoutMs: DD.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (vD = DD.feature_flag_request_max_retries) && void 0 !== vD ? vD : 1),
            compression: DD.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (nD = null !== (sD = DD.evaluation_contexts) && void 0 !== sD ? sD : DD.evaluation_environments) && void 0 !== nD ? nD : [],
            flagKeys: ba(DD.flag_keys) ? DD.flag_keys : void 0
          }
        })(DD, ED), !DD.evaluation_environments || DD.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Zy.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Aa(DD.flag_keys) || ba(DD.flag_keys) || Zy.error("Invalid flag_keys found:", DD.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const dy = DD => Ra(DD) && ("RangeError" === DD.name && 0 === DD.message.indexOf("Maximum call stack size exceeded") || "InternalError" === DD.name && "too much recursion" === DD.message),
      DS = LT("[Error tracking]"),
      ES = "webkit-masked-url:",
      aS = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      cS = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", ES],
      mS = ["__firefox__", "__gCrWeb"],
      kS = "Refusing to render web experiment since the viewer is a likely bot",
      TS = {
        icontains: (DD, ED) => ED.toLowerCase().indexOf(DD.toLowerCase()) > -1,
        not_icontains: (DD, ED) => -1 === ED.toLowerCase().indexOf(DD.toLowerCase()),
        regex: (DD, ED) => vu(ED, DD),
        not_regex: (DD, ED) => !vu(ED, DD),
        exact: (DD, ED) => ED === DD,
        is_not: (DD, ED) => ED !== DD
      },
      vS = LT("[Conversations]"),
      nS = "Conversations not available yet.";

    function sS(DD, ED) {
      var aD, cD, mD, kD, TD, vD, nD;
      const sD = null !== (aD = null == DD ? void 0 : DD.flushIntervalMs) && void 0 !== aD ? aD : 3e3,
        ID = null !== (cD = null == DD ? void 0 : DD.maxBufferSize) && void 0 !== cD ? cD : 100,
        uD = (null == ED ? void 0 : ED.consoleCapture) ? void 0 : null !== (mD = null == DD ? void 0 : DD.maxLogsPerInterval) && void 0 !== mD ? mD : 1e3,
        yD = Aa(uD) ? Math.max(ID, 2048) : Math.max(ID, uD),
        SD = bm(bm({}, function() {
          let DD = "",
            ED = "";
          try {
            var aD;
            const cD = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              mD = null == cD || null === (aD = cD.navigator) || void 0 === aD ? void 0 : aD.userAgent;
            mD && ([DD, ED] = gc(mD))
          } catch (DD) {}
          return function(DD, ED) {
            const aD = function(DD) {
              if (DD) return {}.hasOwnProperty.call(wT, DD) ? wT[DD] : DD
            }(DD);
            return bm(bm({}, aD ? {
              "os.name": aD
            } : {}), ED ? {
              "os.version": ED
            } : {})
          }(DD, ED)
        }()), null == DD ? void 0 : DD.resourceAttributes);
      return {
        serviceName: null !== (kD = null !== (TD = null == SD ? void 0 : SD["service.name"]) && void 0 !== TD ? TD : null == DD ? void 0 : DD.serviceName) && void 0 !== kD ? kD : null == ED ? void 0 : ED.serviceNameDefault,
        serviceVersion: null !== (vD = null == SD ? void 0 : SD["service.version"]) && void 0 !== vD ? vD : null == DD ? void 0 : DD.serviceVersion,
        environment: null !== (nD = null == SD ? void 0 : SD["deployment.environment"]) && void 0 !== nD ? nD : null == DD ? void 0 : DD.environment,
        resourceAttributes: SD,
        beforeSend: null == DD ? void 0 : DD.beforeSend,
        flushIntervalMs: sD,
        maxBufferSize: ID,
        maxQueueSize: yD,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: sD,
        maxLogsPerInterval: uD,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const IS = ["debug", "log", "warn", "error", "info"],
      uS = DD => {
        for (; null == DD ? void 0 : DD.__rrweb_original__;) DD = DD.__rrweb_original__;
        return DD
      },
      yS = "console",
      SS = "__posthogHandledLogsRequestError",
      CS = (DD, ED) => {
        const aD = DD instanceof Error ? DD : new Error(ED);
        return aD[SS] = !0, aD
      },
      FS = DD => !!DD && "object" == typeof DD && !0 === DD[SS];
    var jS = class {
      get _coreLogger() {
        var DD = this;
        return bm(bm({}, this._logger), {}, {
          error: function() {
            for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
            aD.some(FS) || DD._logger.error(...aD)
          }
        })
      }
      constructor(DD, ED) {
        var aD;
        this._configSource = DD, this._getSdkContext = ED, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = LT("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var DD, ED;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (DD = this._core) || void 0 === DD || DD.onReconnect(), null === (ED = this._consoleCore) || void 0 === ED || ED.onReconnect())
        }, this._isLogsEnabled = !!(null === (aD = DD.get()) || void 0 === aD ? void 0 : aD.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (cD) {
            this._window = void 0
          }
          this._window && (gT(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(DD, ED, aD, cD) {
        this._listenForReconnect();
        const mD = sS(this._configSource.get(), aD);
        return [new rT(this._createHost(DD, ED), mD, this._coreLogger, (() => this._getSdkContext()), (DD => DD()), void 0, cD), mD]
      }
      _getCore() {
        const DD = this._configSource.get();
        var ED;
        return this._core && this._resolvedFrom === DD || (null === (ED = this._core) || void 0 === ED || ED.reset(), this._resolvedFrom = DD, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (DD => {
          this._queue = DD
        }))), this._core
      }
      _getConsoleCore() {
        const DD = this._configSource.get();
        var ED;
        return this._consoleCore && this._consoleResolvedFrom === DD || (null === (ED = this._consoleCore) || void 0 === ED || ED.reset(), this._consoleResolvedFrom = DD, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (DD => {
          this._consoleQueue = DD
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, yS)), this._consoleCore
      }
      setup(DD) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = DD, this._logger = DD.logger.createLogger("[logs]"), ty(DD.kv.initialize(), (() => {
          this._disposed || this._finishSetup(DD)
        }))
      }
      _finishSetup(DD) {
        var ED;
        this._listenForReconnect(), (null === (ED = this._configSource.get()) || void 0 === ED ? void 0 : ED.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && DD.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let aD = !1;
        const cD = DD.onRemoteConfig((DD => {
          var ED;
          aD = DD.ok && !0 === (null === (ED = DD.config.logs) || void 0 === ED ? void 0 : ED.captureConsoleLogs), this.onRemoteConfig(DD)
        }));
        this._disposed ? cD.dispose() : (this._remoteConfigSubscription = cD, aD || this.loadIfEnabled())
      }
      dispose() {
        var DD, ED, aD, cD, mD, kD, TD;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (DD = this._remoteConfigSubscription) || void 0 === DD || DD.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (ED = this._window) || void 0 === ED || ED.removeEventListener("online", this._onReconnect), null === (aD = this._consoleLogsDispose) || void 0 === aD || aD.call(this), this._consoleLogsDispose = void 0, null === (cD = this._core) || void 0 === cD || cD.clearQueue(), null === (mD = this._consoleCore) || void 0 === mD || mD.clearQueue(), null === (kD = this._core) || void 0 === kD || kD.reset(), null === (TD = this._consoleCore) || void 0 === TD || TD.reset())
      }
      onRemoteConfig(DD) {
        var ED, aD;
        if (this._disposed) return;
        const cD = DD.ok ? null === (ED = DD.config.logs) || void 0 === ED ? void 0 : ED.captureConsoleLogs : void 0;
        ta(cD) ? this._stopRecorderStartedByPersistedHint() : (null === (aD = this._client) || void 0 === aD || aD.kv.set(this._configSource.captureHintKey, !!cD), cD ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var DD, ED, aD, cD;
        this._stopConsoleRecorder(), null === (DD = this._core) || void 0 === DD || DD.clearQueue(), this._queue = [], null === (ED = this._core) || void 0 === ED || ED.reset(), null === (aD = this._consoleCore) || void 0 === aD || aD.clearQueue(), this._consoleQueue = [], null === (cD = this._consoleCore) || void 0 === cD || cD.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(DD) {
        !this._disposed && this._client && this._getCore().captureLog(DD)
      }
      captureConsoleLog(DD) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(DD)
      }
      captureBufferedConsoleLog(DD, ED, aD) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(DD, {
          context: ED,
          occurredAtMs: aD
        })
      }
      _onOptOut() {
        var DD;
        this._stopConsoleRecorder(), null === (DD = this._consoleCore) || void 0 === DD || DD.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var DD, ED = this;
        if (this._isRecordingConsole || !(null === (DD = this._window) || void 0 === DD ? void 0 : DD.console)) return;
        const aD = sS(this._configSource.get()).maxBufferSize;
        let cD = !0;
        this._consoleRecorderUnpatchers.push((() => {
          cD = !1
        }));
        for (const mD of IS) {
          let kD;
          try {
            kD = uS(this._window.console[mD])
          } catch (DD) {
            continue
          }
          kD && this._consoleRecorderUnpatchers.push(sy(this._window.console, mD, (DD => {
            const TD = function() {
              for (var kD = arguments.length, TD = new Array(kD), vD = 0; vD < kD; vD++) TD[vD] = arguments[vD];
              try {
                cD && ED._recordConsoleEntry(mD, TD, aD)
              } catch (mD) {}
              return DD.apply(ED._window.console, TD)
            };
            return TD.__rrweb_original__ = kD, TD
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(DD, ED, aD) {
        var cD;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== ED.length)
          if (null === (cD = this._client) || void 0 === cD ? void 0 : cD.canCapture) {
            if (aD > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: DD,
                  args: ED,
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
          for (const DD of this._consoleRecorderUnpatchers) DD();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const DD = this._consoleBuffer;
        return this._stopConsoleRecorder(), DD
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (DD, ED) => this.captureLog({
            body: DD,
            level: "trace",
            attributes: ED
          }),
          debug: (DD, ED) => this.captureLog({
            body: DD,
            level: "debug",
            attributes: ED
          }),
          info: (DD, ED) => this.captureLog({
            body: DD,
            level: "info",
            attributes: ED
          }),
          warn: (DD, ED) => this.captureLog({
            body: DD,
            level: "warn",
            attributes: ED
          }),
          error: (DD, ED) => this.captureLog({
            body: DD,
            level: "error",
            attributes: ED
          }),
          fatal: (DD, ED) => this.captureLog({
            body: DD,
            level: "fatal",
            attributes: ED
          })
        }), this._capture_logger
      }
      flushLogs(DD) {
        this._client && (DD ? this._flushViaTransport(DD) : (this._core && this._core.flush().catch((DD => this._logFlushError(DD))), this._consoleCore && this._consoleCore.flush().catch((DD => this._logFlushError(DD)))))
      }
      flush() {
        var DD = this;
        return fa((function*() {
          var ED, aD;
          const cD = null === (ED = DD._core) || void 0 === ED ? void 0 : ED.flush().catch((ED => DD._logFlushError(ED))),
            mD = null === (aD = DD._consoleCore) || void 0 === aD ? void 0 : aD.flush().catch((ED => DD._logFlushError(ED)));
          yield cD, yield mD
        }))()
      }
      _logFlushError(DD) {
        FS(DD) || this._logger.error("PostHog logs flush failed:", DD)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const DD = this._getConsoleLoader();
        if (DD) {
          this._isLoading = !0;
          try {
            DD(((DD, ED) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (DD || !ED) this._logger.error("Could not load logs script", DD), this._stopConsoleRecorder();
                else {
                  const DD = this._takeConsoleBuffer();
                  this._consoleLogsDispose = ED.initialize(this._client), this._isLoaded = !0, DD.length > 0 && ED.replay(this._client, DD)
                }
            }))
          } catch (DD) {
            throw this._isLoading = !1, DD
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(DD, ED) {
        const aD = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !aD.canCapture
          },
          getPersistedProperty: ED => ED === na.LogsQueue ? DD() : void 0,
          setPersistedProperty(DD, aD) {
            DD === na.LogsQueue && ED(null != aD ? aD : [])
          },
          _sendLogsBatch: DD => this._sendLogsBatch(DD),
          getLibraryId: () => aD.library.name,
          getLibraryVersion: () => aD.library.version
        }
      }
      _sendLogsBatch(DD) {
        return new Promise((ED => {
          if (Rn(this._consecutiveStatusZeroFailures, 3)) return void ED({
            kind: "fatal",
            error: CS(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let aD = !1;
          const cD = DD => {
              aD || (aD = !0, clearTimeout(mD), ED(DD))
            },
            mD = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), cD({
                kind: "retry-later",
                error: CS(void 0, "logs request timed out")
              })
            }), 9e4),
            kD = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: DD,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((DD => {
            var ED;
            const aD = DD.statusCode;
            this._trackEndpointReachability(aD, kD), aD >= 200 && 300 > aD ? cD({
              kind: "ok"
            }) : 413 === aD ? cD({
              kind: "too-large"
            }) : 0 !== aD && 408 !== aD && 429 !== aD && 500 > aD ? cD({
              kind: "fatal",
              error: new Error(`logs request failed with status ${aD}`)
            }) : 0 === aD ? (DD.error || this._logger.warn("Logs request failed before receiving an HTTP response"), cD({
              kind: "retry-later",
              error: CS(DD.error, "logs request failed before receiving an HTTP response")
            })) : cD({
              kind: "retry-later",
              error: null !== (ED = DD.error) && void 0 !== ED ? ED : new Error(`logs request failed with status ${aD}`)
            })
          }), (DD => {
            cD({
              kind: "retry-later",
              error: DD
            })
          }))
        }))
      }
      _trackEndpointReachability(DD, ED) {
        (0 !== DD || ED) && (this._consecutiveStatusZeroFailures = Xn(DD, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(DD) {
        this._queue.length > 0 && this._drainQueueViaTransport(DD, this._queue, this._resolvedConfig, this._client.library.name, (DD => {
          this._queue = DD
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(DD, this._consoleQueue, this._consoleResolvedConfig, yS, (DD => {
          this._consoleQueue = DD
        }))
      }
      _drainQueueViaTransport(DD, ED, aD, cD, mD) {
        if (0 === ED.length) return;
        const kD = ED.map((DD => DD.record));
        mD([]);
        const TD = tT(kD, GT(aD, this._client.library.name, this._client.library.version), cD, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: TD,
          compression: "best-available",
          transport: DD,
          timeoutMs: 6e4
        }).catch((DD => this._logFlushError(DD)))
      }
    };
    const VS = LT("[NetworkMetrics]"),
      eS = () => {
        var DD;
        return (null == gE || null === (DD = gE.performance) || void 0 === DD ? void 0 : DD.now) ? gE.performance.now() : Date.now()
      },
      bS = {
        "http:": 80,
        "https:": 443
      },
      WS = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      wS = (DD, ED) => {
        var aD;
        const cD = String(ED);
        return {
          method: String(DD).toUpperCase(),
          url: (null === (aD = xn(cD)) || void 0 === aD ? void 0 : aD.href) || cD
        }
      },
      MS = function(DD, ED, aD, cD, mD, kD) {
        let TD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var vD, nD;
          const sD = mD();
          if (!sD) return;
          const ID = aD || void 0,
            uD = eS() - cD,
            yD = xn(ED.url);
          if (yD && "http:" !== yD.protocol && "https:" !== yD.protocol) return;
          const SD = {
              url: (null == yD ? void 0 : yD.href) || ED.url,
              method: ED.method
            },
            CD = Wa(sD.name) ? sD.name(SD) : Pa(sD.name) ? sD.name : "http.client.request.duration";
          if (!CD) return;
          const FD = TD && !ID ? void 0 : ((DD, ED) => DD ? 400 > DD ? void 0 : String(DD) : (null == ED ? void 0 : ED.name) || "_OTHER")(ID, kD),
            jD = bm(bm(bm(bm(bm({}, (DD => {
              const ED = WS.has(DD) ? DD : "_OTHER";
              return bm({
                "http.request.method": ED
              }, "_OTHER" === ED && DD !== ED ? {
                "http.request.method_original": DD
              } : {})
            })(SD.method)), yD ? (DD => {
              return {
                "server.address": DD.hostname.startsWith("[") && DD.hostname.endsWith("]") ? DD.hostname.slice(1, -1) : DD.hostname,
                "server.port": Number(DD.port) || bS[DD.protocol],
                "url.scheme": DD.protocol.slice(0, -1),
                "url.template": (ED = DD.pathname, ED.split("/").map((DD => (DD => /^\d+$/.test(DD) || DD.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(DD))(DD) ? ":id" : DD)).join("/"))
              };
              var ED
            })(yD) : {}), ID ? {
              "http.response.status_code": ID
            } : {}), FD ? {
              "error.type": FD
            } : {}), null === (vD = sD.attributes) || void 0 === vD ? void 0 : vD.call(sD, SD, {
              status: ID,
              durationMs: uD
            }));
          null === (nD = DD.metrics) || void 0 === nD || nD.histogram(CD, uD, {
            unit: "ms",
            attributes: jD
          })
        } catch (DD) {
          VS.error("Failed to record network metric", DD)
        }
      },
      AS = () => {},
      PS = (DD, ED) => Wa(null == gE ? void 0 : gE.fetch) ? sy(gE, "fetch", (aD => function() {
        for (var cD = arguments.length, mD = new Array(cD), kD = 0; kD < cD; kD++) mD[kD] = arguments[kD];
        const TD = eS(),
          vD = aD.apply(this, mD);
        if (!ED()) return vD;
        try {
          var nD, sD, ID;
          const [aD, cD] = mD, kD = wS(null !== (nD = null !== (sD = null == cD ? void 0 : cD.method) && void 0 !== sD ? sD : null == aD ? void 0 : aD.method) && void 0 !== nD ? nD : "GET", null !== (ID = null == aD ? void 0 : aD.url) && void 0 !== ID ? ID : aD);
          return vD.then((aD => (MS(DD, kD, null == aD ? void 0 : aD.status, TD, ED, void 0, !0), aD)), (aD => {
            throw MS(DD, kD, void 0, TD, ED, aD), aD
          }))
        } catch (DD) {
          return VS.error("Failed to observe fetch", DD), vD
        }
      })) : AS,
      NS = (DD, ED) => {
        var aD;
        const cD = null == gE || null === (aD = gE.XMLHttpRequest) || void 0 === aD ? void 0 : aD.prototype;
        if (!cD) return AS;
        const mD = new WeakMap,
          kD = sy(cD, "open", (DD => function() {
            for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
            try {
              (() => NI.has(this))() || mD.set(this, wS(aD[0], aD[1]))
            } catch (DD) {
              VS.error("Failed to observe XHR open", DD)
            }
            return DD.apply(this, aD)
          })),
          TD = sy(cD, "send", (aD => function() {
            let cD;
            try {
              const aD = mD.get(this);
              if (aD && ED()) {
                const mD = eS();
                cD = () => {
                  this.removeEventListener("loadend", cD), MS(DD, aD, this.status, mD, ED)
                }, gT(this, "loadend", cD)
              }
            } catch (DD) {
              VS.error("Failed to observe XHR send", DD)
            }
            try {
              for (var kD = arguments.length, TD = new Array(kD), vD = 0; vD < kD; vD++) TD[vD] = arguments[vD];
              return aD.apply(this, TD)
            } catch (DD) {
              throw cD && this.removeEventListener("loadend", cD), DD
            }
          }));
        return () => {
          kD(), TD()
        }
      },
      GS = new WeakMap,
      tS = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      KS = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function HS(DD) {
      if (DD) return !0 === DD ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== DD.intent,
        model: !1 !== DD.model
      }
    }

    function QS(DD, ED) {
      return {}.hasOwnProperty.call(DD, ED)
    }

    function rS(DD, ED) {
      const aD = Object.create(DD);
      return ED && Object.defineProperty(aD, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: ED
      }), aD
    }

    function qS(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Pa(DD)) return;
      const cD = DD.trim();
      return cD ? (aD ? function(DD, ED) {
        return function(DD) {
          return DD.length >= 10240 && (Kk.test(DD) || function(DD) {
            const ED = rk.exec(DD);
            if (!ED) return !1;
            let aD;
            try {
              aD = decodeURIComponent(DD.slice(ED[0].length))
            } catch (DD) {
              return !1
            }
            return qk.test(aD.replace(/[\r\n]/g, ""))
          }(DD) || Qk.test(DD) && Hk.test(DD))
        }(DD) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(DD, ED, aD) {
          const cD = 4 * aD.maxStringLength;
          if (DD.length > cD) {
            const mD = ED(DD.slice(0, function(DD, ED) {
              let aD = ED;
              for (; aD > 0 && !Xk.test(DD[aD - 1]);) aD--;
              return aD
            }(DD, cD)));
            if (mD.length >= 2 * aD.maxStringLength) return mD + aD.truncationSuffix
          }
          return ED(DD)
        }(DD, (DD => function(DD) {
          return sT(DD, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(DD) {
          let ED = DD.replace(hk, " ");
          return ED = ED.replace(Yk, tk), ED = ED.replace(Uk, tk), ED = ED.replace(pk, `$1${tk}`), ED = ED.replace(Zk, yT), ED = ED.replace(gk, tk), ED = ED.replace(dk, `$1${tk}`), ED = ED.replace(DT, `$1${tk}`), ED
        }(IT(DD)))), ED)
      }(cD, KS) : cD).slice(0, ED) : void 0
    }

    function BS(DD) {
      try {
        return wa(DD) && !0 === DD.isError
      } catch (DD) {
        return !1
      }
    }
    const JS = {
        featureFlags: class extends gy {
          constructor(DD) {
            const ED = new Oy(DD.config, DD._shouldDisableFlags());
            super(ED), this.name = Nu, this._instance = DD, this._mutableConfigSource = ED
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(DD, ED) {
            this._mutableConfigSource.update(DD, ED), this._onConfigUpdated()
          }
        }
      },
      RS = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var DD;
            return !!(null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD ? void 0 : DD.isStarted)
          }
          get status() {
            var DD, ED;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (DD = null === (ED = this._lazyLoadedSessionRecording) || void 0 === ED ? void 0 : ED.status) && void 0 !== DD ? DD : this._recordingStatus
          }
          constructor(DD) {
            if (this._instance = DD, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = jy, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var DD, ED;
                if (!(null == dE ? void 0 : dE.visibilityState) || "visible" === dE.visibilityState) return !0;
                const aD = null == gE || null === (DD = gE.performance) || void 0 === DD || null === (ED = DD.getEntriesByType) || void 0 === ED ? void 0 : ED.call(DD, "visibility-state");
                return !(null == aD ? void 0 : aD.length) || aD.some((DD => "visible" === DD.name))
              })(), this._onVisibilityChange = () => {
                var DD, ED;
                "visible" === (null == dE ? void 0 : dE.visibilityState) && (this._documentWasEverVisible = !0, null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || null === (ED = DD.setDocumentWasEverVisible) || void 0 === ED || ED.call(DD, !0))
              }, !this._instance.sessionManager) throw ey.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == dE ? void 0 : dE.addEventListener) && gT(dE, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: DD = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var ED;
            this._sessionRecordingDisposed = !0, null == dE || null === (ED = dE.removeEventListener) || void 0 === ED || ED.call(dE, "visibilitychange", this._onVisibilityChange), DD ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var DD;
            const ED = !!(null === (DD = this._instance.get_property("$session_recording_remote_config")) || void 0 === DD ? void 0 : DD.enabled),
              aD = !this._config.disable_session_recording,
              cD = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return gE && ED && aD && !cD
          }
          startIfEnabledOrStop(DD) {
            var ED;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (ED = this._lazyLoadedSessionRecording) || void 0 === ED ? void 0 : ED.isStarted)) return;
            const aD = !Aa(Object.assign) && !Aa(Array.from);
            this._isRecordingEnabled && aD ? (this._lazyLoadAndStart(DD), ey.info("starting")) : (this._recordingStatus = jy, this.stopRecording())
          }
          _lazyLoadAndStart(DD) {
            var ED, aD;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Vy), (null == va || null === (ED = va.__PosthogExtensions__) || void 0 === ED || null === (ED = ED.rrweb) || void 0 === ED ? void 0 : ED.record) && (null === (aD = va.__PosthogExtensions__) || void 0 === aD ? void 0 : aD.initSessionRecording)) this._onScriptLoaded(DD);
              else {
                var cD, mD;
                const ED = this._instance.sessionManager;
                null === (cD = va.__PosthogExtensions__) || void 0 === cD || null === (mD = cD.loadExternalDependency) || void 0 === mD || mD.call(cD, this._instance, this._scriptName, (aD => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === ED) return aD ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), ey.error("could not load recorder", aD)) : void this._onScriptLoaded(DD);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var DD, ED;
            null === (DD = this._persistFlagsOnSessionListener) || void 0 === DD || DD.call(this), this._persistFlagsOnSessionListener = void 0, null === (ED = this._lazyLoadedSessionRecording) || void 0 === ED || ED.stop()
          }
          _discardRecording() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var ED, aD;
            null === (ED = this._persistFlagsOnSessionListener) || void 0 === ED || ED.call(this), this._persistFlagsOnSessionListener = void 0, null === (aD = this._lazyLoadedSessionRecording) || void 0 === aD || aD.discard({
              discardProducerEvents: DD
            })
          }
          _resetSampling() {
            var DD, ED;
            null === (DD = this._persistence) || void 0 === DD || DD.unregister("$session_is_sampled"), null === (ED = this._persistence) || void 0 === ED || ED.unregister("$replay_sample_rate")
          }
          _validateSampleRate(DD, ED) {
            if (ta(DD)) return null;
            const aD = Ka(DD) ? DD : parseFloat(DD);
            return "number" != typeof(cD = aD) || !Number.isFinite(cD) || 0 > cD || cD > 1 ? (ey.warn(`${ED} must be between 0 and 1. Ignoring invalid value:`, DD), null) : aD;
            var cD
          }
          _persistRemoteConfig(DD) {
            if (this._persistence) {
              var ED, aD;
              const cD = this._persistence,
                mD = () => {
                  var ED;
                  const aD = !1 === DD.sessionRecording ? void 0 : DD.sessionRecording,
                    mD = this._validateSampleRate(null === (ED = this._config.session_recording) || void 0 === ED ? void 0 : ED.sampleRate, "session_recording.sampleRate"),
                    kD = this._validateSampleRate(null == aD ? void 0 : aD.sampleRate, "remote config sampleRate"),
                    TD = null != mD ? mD : kD;
                  ta(TD) && this._resetSampling();
                  const vD = null == aD ? void 0 : aD.minimumDurationMilliseconds;
                  cD.register({
                    [lD]: bm(bm({
                      cache_timestamp: Date.now(),
                      enabled: !!aD
                    }, aD), {}, {
                      networkPayloadCapture: bm({
                        capturePerformance: DD.capturePerformance
                      }, null == aD ? void 0 : aD.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == aD ? void 0 : aD.recordCanvas,
                        fps: null == aD ? void 0 : aD.canvasFps,
                        quality: null == aD ? void 0 : aD.canvasQuality
                      },
                      sampleRate: TD,
                      minimumDurationMilliseconds: Aa(vD) ? null : vD,
                      endpoint: null == aD ? void 0 : aD.endpoint,
                      triggerMatchType: null == aD ? void 0 : aD.triggerMatchType,
                      masking: null == aD ? void 0 : aD.masking,
                      urlTriggers: null == aD ? void 0 : aD.urlTriggers,
                      version: null == aD ? void 0 : aD.version,
                      triggerGroups: null == aD ? void 0 : aD.triggerGroups
                    })
                  })
                };
              mD(), null === (ED = this._persistFlagsOnSessionListener) || void 0 === ED || ED.call(this), this._persistFlagsOnSessionListener = null === (aD = this._instance.sessionManager) || void 0 === aD ? void 0 : aD.onSessionId(mD)
            }
          }
          onRemoteConfig(DD) {
            const ED = DD.ok ? DD.config : void 0;
            return ED && "sessionRecording" in ED ? !1 === ED.sessionRecording ? (this._persistRemoteConfig(ED), void this._discardRecording()) : (this._persistRemoteConfig(ED), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [QE]: !0
            }), ey.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var aD;
            (null === (aD = this._lazyLoadedSessionRecording) || void 0 === aD ? void 0 : aD.log) ? this._lazyLoadedSessionRecording.log(DD, ED): ey.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var DD, ED;
            const aD = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.get_property(lD);
            return (null == aD || null === (ED = aD.scriptConfig) || void 0 === ED ? void 0 : ED.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const DD = this._instance.get_property(lD);
            if (!DD) return !1;
            let ED;
            try {
              ED = "object" == typeof DD ? DD : JSON.parse(DD)
            } catch (DD) {
              return ey.warn("persisted remote config for session recording is invalid and will be ignored", DD), !1
            }
            return !ta(ED.cache_timestamp) && 36e5 >= Date.now() - ED.cache_timestamp
          }
          _onScriptLoaded(DD) {
            var ED, aD, cD;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (ED = va.__PosthogExtensions__) || void 0 === ED ? void 0 : ED.initSessionRecording)) return ey.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [HE]: !0
              });
              var mD;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (mD = va.__PosthogExtensions__) || void 0 === mD ? void 0 : mD.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", ey.info("persisted remote config is stale, requesting fresh config before starting"), void new hs(this._instance).load()
              }
              this._recordingStatus = Vy, null === (aD = (cD = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === aD || aD.call(cD, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(DD)
            } else this._recordingStatus = jy
          }
          onRRwebEmit(DD) {
            var ED, aD;
            null === (ED = this._lazyLoadedSessionRecording) || void 0 === ED || null === (aD = ED.onRRwebEmit) || void 0 === aD || aD.call(ED, DD)
          }
          overrideLinkedFlag() {
            var DD, ED;
            this._lazyLoadedSessionRecording || null === (ED = this._persistence) || void 0 === ED || ED.register({
              $replay_override_linked_flag: !0
            }), null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || DD.overrideLinkedFlag()
          }
          overrideSampling() {
            var DD, ED;
            this._lazyLoadedSessionRecording || null === (ED = this._persistence) || void 0 === ED || ED.register({
              $replay_override_sampling: !0
            }), null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || DD.overrideSampling()
          }
          overrideTrigger(DD) {
            var ED, aD;
            this._lazyLoadedSessionRecording || null === (aD = this._persistence) || void 0 === aD || aD.register({
              ["url" === DD ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (ED = this._lazyLoadedSessionRecording) || void 0 === ED || ED.overrideTrigger(DD)
          }
          get sdkDebugProperties() {
            var DD;
            const ED = {};
            for (const cD of by) {
              var aD;
              const DD = null === (aD = this._instance.sessionPersistence) || void 0 === aD ? void 0 : aD.get_property(cD);
              Aa(DD) || (ED[cD] = DD)
            }
            return bm(bm({}, ED), (null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD ? void 0 : DD.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(DD, ED) {
            var aD;
            return !!(null === (aD = this._lazyLoadedSessionRecording) || void 0 === aD ? void 0 : aD.tryAddCustomEvent(DD, ED))
          }
          flushBeforeIdentityReset() {
            var DD, ED;
            null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || null === (ED = DD.flushBeforeIdentityReset) || void 0 === ED || ED.call(DD)
          }
        }
      },
      XS = {
        autocapture: class extends my {
          constructor(DD) {
            super(new ky(DD)), this.instance = DD
          }
        },
        historyAutocapture: class {
          constructor(DD) {
            this._isFlushingPageview = !1, this._instance = DD, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const DD = this._getCaptureOptions();
            return !!(DD.path || DD.search || this._shouldCaptureHashChanges(DD))
          }
          startIfEnabled() {
            this.isEnabled && (oT.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, oT.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            gE && gE.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(DD) {
            var ED;
            if (!gE || (null === (ED = gE.history[DD]) || void 0 === ED ? void 0 : ED.__posthog_wrapped__)) return;
            const aD = this;
            sy(gE.history, DD, (ED => function(cD, mD, kD) {
              var TD;
              aD._isUrlChanging(kD) && aD._flushPendingPageview(), ED.call(this, cD, mD, kD), aD._capturePageview(DD, !aD._isFlushingPageview && "popstate" !== (null == gE || null === (TD = gE.event) || void 0 === TD ? void 0 : TD.type))
            }))
          }
          _getCurrentLocation() {
            const DD = null == gE ? void 0 : gE.location;
            if (null == DD ? void 0 : DD.pathname) return {
              pathname: DD.pathname,
              search: DD.search,
              hash: DD.hash
            }
          }
          _getCaptureOptions() {
            const DD = this._instance.config.capture_pageview;
            return "history_change" === DD ? {
              path: !0
            } : wa(DD) ? DD : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(DD) {
            const ED = this._getCaptureOptions(),
              aD = this._lastLocation;
            return !(!aD || !(ED.path && DD.pathname !== aD.pathname || ED.search && DD.search !== aD.search || this._shouldCaptureHashChanges(ED) && DD.hash !== aD.hash))
          }
          _capturePageview(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              ED || this._flushPendingPageview();
              const aD = this._getCurrentLocation();
              if (!aD) return;
              if (this._hasLocationChanged(aD)) {
                const aD = () => this._instance.capture(hE, {
                  navigation_type: DD
                });
                ED ? (this._pendingPageview = aD, Promise.resolve().then((() => this._flushPendingPageview()))) : aD()
              }
              this._lastLocation = aD
            } catch (ED) {
              oT.error(`Error capturing ${DD} pageview`, ED)
            }
          }
          _isUrlChanging(DD) {
            var ED, aD;
            return !(ta(DD) || !gE) && (null === (ED = xn(String(DD))) || void 0 === ED ? void 0 : ED.href) !== (null === (aD = gE.location) || void 0 === aD ? void 0 : aD.href)
          }
          _flushPendingPageview() {
            const DD = this._pendingPageview;
            if (DD) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                DD()
              } catch (DD) {
                oT.error("Error capturing deferred pageview", DD)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const DD = () => {
              this._capturePageview("popstate")
            };
            gT(gE, "popstate", DD), this._popstateListener = () => {
              gE && gE.removeEventListener("popstate", DD)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const DD = () => {
              this._capturePageview("hashchange")
            };
            gT(gE, "hashchange", DD), this._hashchangeListener = () => {
              gE && gE.removeEventListener("hashchange", DD)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(DD) {
            var ED;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = DD, this._enabledServerSide = !!(null === (ED = this.instance.persistence) || void 0 === ED ? void 0 : ED.props[JD]), this.rageclicks = new du(DD.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let DD = 5e3;
            return wa(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (DD = this._config.capture_heatmaps.flush_interval_milliseconds), DD
          }
          get isEnabled() {
            return ta(this._config.capture_heatmaps) ? ta(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Wy.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var DD;
              clearInterval(null !== (DD = this._flushInterval) && void 0 !== DD ? DD : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const ED = DD.config;
            if (!("heatmaps" in ED)) return;
            const aD = !!ED.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [JD]: aD
            }), this._enabledServerSide = aD, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const DD = this._buffer;
            return this._buffer = void 0, DD
          }
          _onDeadClick(DD) {
            wy(DD.originalEvent) && this._onClick(DD.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == dE ? void 0 : dE.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            gE && dE && (this._flushHandler = this._flush.bind(this), gT(gE, lE, this._flushHandler), this._onClickHandler = DD => this._onClick(DD || (null == gE ? void 0 : gE.event)), gT(dE, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = DD => this._onMouseMove(DD || (null == gE ? void 0 : gE.event)), gT(dE, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Mn(this.instance, Wn, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), gT(dE, wD, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var DD;
            gE && dE && (this._flushHandler && gE.removeEventListener(lE, this._flushHandler), this._onClickHandler && dE.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && dE.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && dE.removeEventListener(wD, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (DD = this._deadClicksCapture) || void 0 === DD || DD.stop(), this._initialized = !1)
          }
          _getProperties(DD, ED) {
            const aD = this.instance.scrollManager.scrollY(),
              cD = this.instance.scrollManager.scrollX(),
              mD = this.instance.scrollManager.scrollElement(),
              kD = function(DD, ED, aD) {
                let cD = DD;
                for (; cD && Hv(cD) && !Qv(cD, "body");) {
                  if (cD === aD) return !1;
                  let vD;
                  try {
                    var mD, kD, TD;
                    vD = null === (mD = null !== (kD = null === (TD = cD.ownerDocument) || void 0 === TD ? void 0 : TD.defaultView) && void 0 !== kD ? kD : gE) || void 0 === mD ? void 0 : mD.getComputedStyle(cD).position
                  } catch (DD) {
                    return !1
                  }
                  if (ya(ED, vD)) return !0;
                  cD = fv(cD)
                }
                return !1
              }(Lv(DD), ["fixed", "sticky"], mD);
            return {
              x: DD.clientX + (kD ? 0 : cD),
              y: DD.clientY + (kD ? 0 : aD),
              target_fixed: kD,
              type: ED
            }
          }
          _onClick(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var aD;
            if (Kv(DD.target) || !wy(DD)) return;
            const cD = this._getProperties(DD, ED);
            (null === (aD = this.rageclicks) || void 0 === aD ? void 0 : aD.isRageClick(DD.clientX, DD.clientY, (new Date).getTime())) && an(Lv(DD), this.instance.config.rageclick) && this._capture(bm(bm({}, cD), {}, {
              type: "rageclick"
            })), this._capture(cD)
          }
          _onMouseMove(DD) {
            !Kv(DD.target) && wy(DD) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(DD, "mousemove"))
            }), 500))
          }
          _capture(DD) {
            if (!gE) return;
            const ED = this._config.disable_capture_url_hashes ? um(gE.location.href) : gE.location.href,
              aD = this._config.custom_personal_data_properties,
              cD = this._config.mask_personal_data_properties ? [...Yn, ...aD || []] : [],
              mD = fn(ED, cD, pn);
            this._buffer = this._buffer || {}, this._buffer[mD] || (this._buffer[mD] = []), this._buffer[mD].push(DD)
          }
          _flush() {
            this._buffer && !Ma(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Mn,
        webVitalsAutocapture: class {
          constructor(DD) {
            var ED;
            this._instance = DD, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", bm({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((DD, ED) => bm(bm({}, DD), {}, {
                [`$web_vitals_${ED.name}_event`]: bm({}, ED),
                [`$web_vitals_${ED.name}_value`]: ED.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = DD => {
              var ED;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, ta(null == DD ? void 0 : DD.name) || ta(null == DD ? void 0 : DD.value)) return void uy.error("Invalid metric received", DD);
              const aD = "string" == typeof DD.navigationURL ? DD.navigationURL : void 0,
                cD = this._maskedURL(aD);
              if (Aa(cD)) return;
              const mD = Ka(DD.navigationId) || "string" == typeof DD.navigationId ? `navigation:${DD.navigationId}` : `url:${cD}`;
              if (this._maxAllowedValue && DD.value >= this._maxAllowedValue) return void uy.error("Ignoring metric with value >= " + this._maxAllowedValue, DD);
              this._buffer.navigationKey !== mD && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Aa(this._buffer.navigationKey) && (this._buffer.navigationKey = mD, this._buffer.url = cD), this._buffer.firstMetricTimestamp = Aa(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const kD = null === (ED = this._instance.sessionManager) || void 0 === ED ? void 0 : ED.checkAndGetSessionAndWindowId(!0),
                TD = bm(bm(bm({}, DD), aD ? {
                  navigationURL: cD
                } : {}), {}, {
                  $current_url: cD,
                  timestamp: Date.now()
                });
              if (delete TD.entries, wa(DD.attribution) && this.attributionMetrics.indexOf(DD.name) > -1) {
                const ED = {};
                for (const aD of Fy) {
                  const cD = "url" === aD && "string" == typeof DD.attribution[aD] ? this._maskedURL(DD.attribution[aD]) : DD.attribution[aD];
                  Aa(cD) || (ED[aD] = cD)
                }
                TD.attribution = ED
              } else delete TD.attribution;
              Aa(kD) || (TD.$session_id = kD.sessionId, TD.$window_id = kD.windowId), this._buffer.metrics.push(TD), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let DD, ED, aD, cD, mD = !1;
              const kD = va.__PosthogExtensions__,
                TD = null == kD ? void 0 : kD.postHogWebVitalsCallbacksByFlavor,
                vD = (null == TD ? void 0 : TD[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Aa(TD) ? null == kD ? void 0 : kD.postHogWebVitalsCallbacks : void 0);
              if (!Aa(vD)) {
                const kD = vD.withoutAttribution,
                  TD = this.attributionMetrics;
                mD = !Aa(kD), DD = TD.indexOf("LCP") > -1 ? vD.onLCP : (null == kD ? void 0 : kD.onLCP) || vD.onLCP, ED = TD.indexOf("CLS") > -1 ? vD.onCLS : (null == kD ? void 0 : kD.onCLS) || vD.onCLS, aD = TD.indexOf("FCP") > -1 ? vD.onFCP : (null == kD ? void 0 : kD.onFCP) || vD.onFCP, cD = TD.indexOf("INP") > -1 ? vD.onINP : (null == kD ? void 0 : kD.onINP) || vD.onINP
              }
              if (!(DD && ED && aD && cD)) return void uy.error("web vitals callbacks not loaded - not starting");
              const nD = {
                  reportSoftNavs: this.useSoftNavs
                },
                sD = mD && this.attributionMetrics.indexOf("INP") > -1 ? bm(bm({}, nD), {}, {
                  includeProcessedEventEntries: !1
                }) : nD;
              this.allowedMetrics.indexOf("LCP") > -1 && DD(this._addToBuffer.bind(this), nD), this.allowedMetrics.indexOf("CLS") > -1 && ED(this._addToBuffer.bind(this), nD), this.allowedMetrics.indexOf("FCP") > -1 && aD(this._addToBuffer.bind(this), nD), this.allowedMetrics.indexOf("INP") > -1 && cD(this._addToBuffer.bind(this), sD), this._initialized = !0
            }, this._enabledServerSide = !!(null === (ED = this._instance.persistence) || void 0 === ED ? void 0 : ED.props[LD]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var DD, ED;
            const aD = wa(this._perfConfig) ? null === (DD = this._perfConfig) || void 0 === DD ? void 0 : DD.web_vitals_allowed_metrics : void 0;
            return ta(aD) ? (null === (ED = this._instance.persistence) || void 0 === ED ? void 0 : ED.props.$web_vitals_allowed_metrics) || Sy : aD
          }
          get flushToCaptureTimeoutMs() {
            return (wa(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const DD = wa(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Qa(DD) ? DD ? Sy : [] : ba(DD) ? DD : Cy
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const DD = wa(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != DD && DD
          }
          get _maxAllowedValue() {
            const DD = wa(this._perfConfig) && Ka(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : yy;
            return DD > 0 && 6e4 >= DD ? yy : DD
          }
          get isEnabled() {
            const DD = null == Da ? void 0 : Da.protocol;
            if ("http:" !== DD && "https:" !== DD) return uy.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const ED = wa(this._perfConfig) ? this._perfConfig.web_vitals : Qa(this._perfConfig) ? this._perfConfig : void 0;
            return Qa(ED) ? ED : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (uy.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const ED = DD.config;
            if (!("capturePerformance" in ED)) return;
            const aD = wa(ED.capturePerformance) && !!ED.capturePerformance.web_vitals,
              cD = wa(ED.capturePerformance) ? ED.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [LD]: aD
            }), this._instance.persistence.register({
              [fD]: cD
            })), this._enabledServerSide = aD, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(DD) {
            var ED;
            const aD = va.__PosthogExtensions__,
              cD = this._callbackFlavor,
              mD = null == aD ? void 0 : aD.postHogWebVitalsCallbacksByFlavor;
            (null == mD ? void 0 : mD[cD]) || "web-vitals" === cD && Aa(mD) && (null == aD ? void 0 : aD.postHogWebVitalsCallbacks) ? DD() : null == aD || null === (ED = aD.loadExternalDependency) || void 0 === ED || ED.call(aD, this._instance, cD, (ED => {
              ED ? uy.error("failed to load script", ED) : DD()
            }))
          }
          _maskedURL(DD) {
            const ED = DD || (null == gE ? void 0 : gE.location.href);
            if (!ED) return void uy.error("Could not determine current URL");
            const aD = this._instance.config.disable_capture_url_hashes ? um(ED) : ED,
              cD = this._instance.config.custom_personal_data_properties,
              mD = this._instance.config.mask_personal_data_properties ? [...Yn, ...cD || []] : [];
            return fn(aD, mD, pn)
          }
        }
      },
      oS = {
        exceptionObserver: class {
          constructor(DD) {
            var ED;
            this._startCapturing = () => {
              var DD;
              if (!gE || !this.isEnabled || !(null === (DD = va.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.errorWrappingFunctions)) return;
              const ED = va.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                aD = va.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                cD = va.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ED(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = aD(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = cD(this.captureException.bind(this)))
              } catch (DD) {
                Ty.error("failed to start", DD), this._stopCapturing()
              }
            }, this._instance = DD, this._remoteEnabled = !!(null === (ED = this._instance.persistence) || void 0 === ED ? void 0 : ED.props[RD]), this._rateLimiter = new pa(bm(bm({}, function() {
              let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var ED, aD, cD, mD;
              return {
                refillRate: null !== (ED = null !== (aD = DD.exceptionRateLimiterRefillRate) && void 0 !== aD ? aD : DD.__exceptionRateLimiterRefillRate) && void 0 !== ED ? ED : 1,
                bucketSize: null !== (cD = null !== (mD = DD.exceptionRateLimiterBucketSize) && void 0 !== mD ? mD : DD.__exceptionRateLimiterBucketSize) && void 0 !== cD ? cD : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Ty
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const DD = this._instance.config.capture_exceptions;
            let ED = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return wa(DD) ? ED = bm(bm({}, ED), DD) : (Aa(DD) ? this._remoteEnabled : DD) && (ED = bm(bm({}, ED), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), ED
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Ty.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(DD) {
            var ED, aD, cD;
            (null === (ED = va.__PosthogExtensions__) || void 0 === ED ? void 0 : ED.errorWrappingFunctions) ? DD(): null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (cD = aD.loadExternalDependency) || void 0 === cD || cD.call(aD, this._instance, "exception-autocapture", (ED => {
              if (ED) return Ty.error("failed to load script", ED);
              DD()
            }))
          }
          _stopCapturing() {
            var DD, ED, aD;
            null === (DD = this._unwrapOnError) || void 0 === DD || DD.call(this), this._unwrapOnError = void 0, null === (ED = this._unwrapUnhandledRejection) || void 0 === ED || ED.call(this), this._unwrapUnhandledRejection = void 0, null === (aD = this._unwrapConsoleError) || void 0 === aD || aD.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const ED = DD.config;
            "autocaptureExceptions" in ED && (this._remoteEnabled = !!ED.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [RD]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(DD) {
            try {
              var ED, aD, cD;
              const mD = null !== (ED = null == DD || null === (aD = DD.$exception_list) || void 0 === aD || null === (aD = aD[0]) || void 0 === aD ? void 0 : aD.type) && void 0 !== ED ? ED : "Exception";
              if (this._rateLimiter.consumeRateLimit(mD)) return void Ty.info("Skipping exception capture because of client rate limiting.", {
                exception: mD
              });
              null === (cD = this._instance.exceptions) || void 0 === cD || cD.sendExceptionEvent(DD)
            } catch (DD) {}
          }
        },
        exceptions: class {
          constructor(DD) {
            var ED, aD;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Gm([new pm, new kk, new Zm, new gm, new ck, new ak, new dm, new mk], function(DD) {
              for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
              return function(ED) {
                let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const mD = [],
                  kD = ED.split("\n"),
                  TD = Math.min(kD.length, cD + 1e3),
                  vD = [];
                for (let ID = cD; TD > ID; ID++) {
                  const ED = kD[ID];
                  if (ED.length > 1024) continue;
                  const cD = xm.test(ED) ? ED.replace(xm, "$1") : ED;
                  if (!cD.match(/\S*Error: /)) {
                    for (const ED of aD) {
                      const aD = ED(cD, DD);
                      if (aD) {
                        mD.push(aD);
                        const DD = zm(mD);
                        if (DD) {
                          for (let ED = vD.length - 1; ED >= 0; ED--) {
                            const aD = vD[ED];
                            if (DD.start >= aD.start + aD.length) break;
                            vD.pop()
                          }
                          vD.push(DD)
                        }
                        break
                      }
                    }
                    if (Ym(mD, vD) >= 50) break
                  }
                }
                const nD = [...vD].sort(((DD, ED) => ED.start - DD.start)),
                  sD = nD[nD.length - 1];
                if (sD) {
                  const DD = lm(mD, sD);
                  mD.splice(sD.start - DD, DD);
                  for (const ED of nD) ED.start -= DD
                }
                for (const DD of nD) fm(mD, DD);
                return vD.some((DD => 0 === DD.start && mD.length === DD.length)) && function(DD) {
                    const ED = DD.map((DD => `${DD.function}|${DD.filename}|${DD.lineno}|${DD.colno}|${DD.module}`));
                    let aD = 0;
                    for (let cD = 1; ED.length > cD; cD++) Um(ED, cD, aD) && (aD = cD);
                    DD.push(...DD.splice(0, aD))
                  }(mD),
                  function(DD) {
                    if (!DD.length) return [];
                    const ED = Array.from(DD);
                    return ED.reverse(), ED.slice(0, 50).map((DD => {
                      return bm(bm({}, DD), {}, {
                        filename: DD.filename || (aD = ED, aD[aD.length - 1] || {}).filename,
                        function: DD.function || "?"
                      });
                      var aD
                    }))
                  }(mD)
              }
            }("web:javascript", Rm, Lm)), this._instance = DD, this._suppressionRules = null !== (ED = null === (aD = this._instance.persistence) || void 0 === aD ? void 0 : aD.get_property("$error_tracking_suppression_rules")) && void 0 !== ED ? ED : [], this._exceptionStepsConfig = Ik(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new uk(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Ik(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(DD) {
            var ED, aD, cD;
            if (!DD.ok) return;
            const mD = DD.config;
            if (!("errorTracking" in mD)) return;
            const kD = null !== (ED = null === (aD = mD.errorTracking) || void 0 === aD ? void 0 : aD.suppressionRules) && void 0 !== ED ? ED : [],
              TD = null === (cD = mD.errorTracking) || void 0 === cD ? void 0 : cD.captureExtensionExceptions;
            this._suppressionRules = kD, this._instance.persistence && this._instance.persistence.register({
              [XD]: this._suppressionRules,
              [oD]: TD
            })
          }
          get _captureExtensionExceptions() {
            var DD;
            const ED = !!this._instance.get_property(oD),
              aD = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (DD = null != aD ? aD : ED) && void 0 !== DD && DD
          }
          buildProperties(DD, ED) {
            return this._errorPropertiesBuilder.buildFromUnknown(DD, {
              syntheticException: null == ED ? void 0 : ED.syntheticException,
              mechanism: {
                handled: null == ED ? void 0 : ED.handled
              }
            })
          }
          addExceptionStep(DD, ED) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Pa(DD) || 0 === DD.trim().length) return void DS.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: aD,
                droppedKeys: cD
              } = function(DD) {
                if (!DD) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const ED = [];
                return {
                  sanitizedProperties: Object.keys(DD).reduce(((aD, cD) => nk.has(cD) ? (ED.push(cD), aD) : (aD[cD] = DD[cD], aD)), {}),
                  droppedKeys: ED
                }
              }(this._coerceExceptionStepProperties(ED));
              cD.length > 0 && DS.warn("Ignoring reserved exception step fields", {
                droppedKeys: cD
              }), this._exceptionStepsBuffer.add(bm({
                [Tk]: DD,
                [vk]: (new Date).toISOString()
              }, aD))
            } catch (DD) {
              DS.error("Failed to add exception step. Ignoring breadcrumb.", DD)
            }
          }
          sendExceptionEvent(DD) {
            try {
              const ED = DD.$exception_list;
              if (this._isExceptionList(ED)) {
                if (this._matchesSuppressionRule(ED)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void DS.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(ED)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void DS.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(ED)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void DS.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(ED)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void DS.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const aD = this._exceptionStepsConfig.enabled && ta(DD.$exception_steps) ? this._addBufferedExceptionSteps(DD) : DD,
                cD = function() {
                  if ("u" > typeof process) {
                    var DD;
                    const ED = null === (DD = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === DD ? void 0 : DD.trim();
                    if (ED) return ED
                  }
                  const ED = globalThis._posthogReleaseId;
                  return "string" == typeof ED && ED.length > 0 ? ED : void 0
                }();
              cD && (aD.$release_id = cD);
              try {
                const DD = this._instance.capture("$exception", aD, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return DD && this._exceptionStepsBuffer.clear(), DD
              } catch (DD) {
                return dy(DD) || DS.error("Failed to capture exception event. Dropping this exception.", DD), void this._exceptionStepsBuffer.clear()
              }
            } catch (DD) {
              return void(dy(DD) || DS.error("Failed to process exception event. Ignoring this exception.", DD))
            }
          }
          _addBufferedExceptionSteps(DD) {
            try {
              const ED = this._exceptionStepsBuffer.getAttachable();
              return 0 === ED.length ? DD : bm(bm({}, DD), {}, {
                $exception_steps: ED
              })
            } catch (mD) {
              return DS.error("Failed to read buffered exception steps. Capturing exception without steps.", mD), DD
            }
          }
          _addDroppedExceptionStep(DD) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Tk]: DD,
              [vk]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(DD) {
            return wa(DD) ? bm({}, DD) : {}
          }
          _getExceptionStepsConfig() {
            var DD, ED;
            return null !== (DD = null === (ED = this._instance.config.error_tracking) || void 0 === ED ? void 0 : ED.exception_steps) && void 0 !== DD ? DD : {}
          }
          _matchesSuppressionRule(DD) {
            if (0 === DD.length) return !1;
            try {
              const ED = DD.reduce(((DD, ED) => {
                let {
                  type: aD,
                  value: cD
                } = ED;
                return Pa(aD) && aD.length > 0 && DD.$exception_types.push(aD), Pa(cD) && cD.length > 0 && DD.$exception_values.push(cD), DD
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((DD => {
                const aD = DD.values.map((DD => {
                  const aD = su[DD.operator],
                    cD = ED[DD.key];
                  if (!aD || !cD) return !1;
                  const mD = ba(DD.value) ? DD.value : [DD.value];
                  return mD.length > 0 && aD(mD, cD)
                }));
                return "OR" === DD.type ? aD.some(Boolean) : aD.every(Boolean)
              }))
            } catch (DD) {
              return DS.warn("Failed to evaluate suppression rules. Capturing the exception.", DD), !1
            }
          }
          _isExtensionException(DD) {
            const ED = DD.flatMap((DD => {
                var ED, aD;
                return null !== (ED = null === (aD = DD.stacktrace) || void 0 === aD ? void 0 : aD.frames) && void 0 !== ED ? ED : []
              })),
              aD = ED.filter((DD => {
                let {
                  filename: ED
                } = DD;
                return !!ED && cS.some((DD => ED.startsWith(DD)))
              }));
            return 0 !== aD.length && (!aD.every((DD => {
              let {
                filename: ED
              } = DD;
              return !!ED && ED.startsWith(ES)
            })) || DD.some((DD => {
              let {
                type: ED,
                value: aD
              } = DD;
              return "NoResponse" === ED || Pa(aD) && aS.some((DD => {
                let {
                  value: ED,
                  exact: cD
                } = DD;
                return cD ? aD === ED : aD.includes(ED)
              }))
            })) && !ED.some((DD => {
              let {
                in_app: ED,
                filename: aD
              } = DD;
              return ED && !(null == aD ? void 0 : aD.startsWith(ES))
            })))
          }
          _isInjectedBrowserScriptException(DD) {
            return DD.some((DD => {
              let {
                value: ED
              } = DD;
              return Pa(ED) && mS.some((DD => ED.includes(DD)))
            }))
          }
          _isPostHogException(DD) {
            if (DD.length > 0) {
              var ED, aD, cD, mD;
              const kD = null !== (ED = null === (aD = DD[0].stacktrace) || void 0 === aD ? void 0 : aD.frames) && void 0 !== ED ? ED : [],
                TD = kD[kD.length - 1];
              return null !== (cD = null == TD || null === (mD = TD.filename) || void 0 === mD ? void 0 : mD.includes("posthog.com/static")) && void 0 !== cD && cD
            }
            return !1
          }
          _isExceptionList(DD) {
            return !ta(DD) && ba(DD)
          }
        }
      },
      LS = bm({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(DD) {
            this._productTourManager = null, this._cachedTours = null, this._instance = DD
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const ED = DD.config;
            if ("productTours" in ED) {
              var aD, cD;
              if (this._persistence && this._persistence.register({
                  [iD]: !!ED.productTours
                }), !Ay(this._instance)) return !this._productTourManager && ta(null === (aD = this._persistence) || void 0 === aD ? void 0 : aD.props.ph_product_tours) || My.info("product tours disabled; stopping and clearing cached tours"), null === (cD = this._productTourManager) || void 0 === cD || cD.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Ay(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(DD) {
            var ED, aD, cD;
            (null === (ED = va.__PosthogExtensions__) || void 0 === ED ? void 0 : ED.generateProductTours) ? DD(): null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (cD = aD.loadExternalDependency) || void 0 === cD || cD.call(aD, this._instance, "product-tours", (ED => {
              ED ? My.error("Could not load product tours script", ED) : DD()
            }))
          }
          _startProductTours() {
            var DD;
            !this._productTourManager && (null === (DD = va.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.generateProductTours) && (this._productTourManager = va.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (ba(this._cachedTours) && !ED) return void DD(this._cachedTours, {
              isLoaded: !0
            });
            const aD = this._persistence;
            if (aD) {
              const cD = aD.props[uE];
              if (ba(cD) && !ED) return this._cachedTours = cD, void DD(cD, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ED => {
                if (!Ay(this._instance)) return void DD([], {
                  isLoaded: !0
                });
                const cD = ED.statusCode;
                if (200 !== cD || !ED.json) {
                  const aD = `Product Tours API could not be loaded, status: ${cD}`;
                  return 0 === cD ? ED.error || My.warn(aD) : My.error(aD), void DD([], {
                    isLoaded: !1,
                    error: aD
                  })
                }
                const mD = ba(ED.json.product_tours) ? ED.json.product_tours : [];
                this._cachedTours = mD, aD && aD.register({
                  [uE]: mD
                }), DD(mD, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(DD) {
            ta(this._productTourManager) ? DD([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(DD)
          }
          showProductTour(DD) {
            var ED;
            null === (ED = this._productTourManager) || void 0 === ED || ED.showTourById(DD)
          }
          previewTour(DD) {
            this._productTourManager ? this._productTourManager.previewTour(DD) : this._loadScript((() => {
              var ED;
              this._startProductTours(), null === (ED = this._productTourManager) || void 0 === ED || ED.previewTour(DD)
            }))
          }
          dismissProductTour() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.nextStep()
          }
          previousStep() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.previousStep()
          }
          clearCache() {
            var DD;
            this._cachedTours = null, null === (DD = this._persistence) || void 0 === DD || DD.unregister("ph_product_tours")
          }
          resetTour(DD) {
            var ED;
            null === (ED = this._productTourManager) || void 0 === ED || ED.resetTour(DD)
          }
          resetAllTours() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.resetAllTours()
          }
          cancelPendingTour(DD) {
            var ED;
            null === (ED = this._productTourManager) || void 0 === ED || ED.cancelPendingTour(DD)
          }
        }
      }, JS),
      xS = {
        siteApps: class {
          constructor(DD) {
            this._instance = DD, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(DD, ED) {
            if (!ED) return;
            const aD = this.globalsForEvent(ED);
            this._bufferedInvocations.push(aD), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var DD;
            return null === (DD = va._POSTHOG_REMOTE_CONFIG) || void 0 === DD || null === (DD = DD[this._instance.config.token]) || void 0 === DD ? void 0 : DD.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const DD = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                DD(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(DD) {
            var ED, aD, cD, mD, kD, TD, vD;
            if (!DD) throw new Error("Event payload is required");
            const nD = {},
              sD = this._instance.get_property("$groups") || [],
              ID = this._instance.get_property("$stored_group_properties") || {};
            for (const [SD, CD] of Object.entries(ID)) nD[SD] = {
              id: sD[SD],
              type: SD,
              properties: CD
            };
            const {
              $set_once: uD,
              $set: yD
            } = DD;
            return {
              event: bm(bm({}, Gk(DD, Py)), {}, {
                properties: bm(bm(bm({}, DD.properties), yD ? {
                  $set: bm(bm({}, null !== (ED = null === (aD = DD.properties) || void 0 === aD ? void 0 : aD.$set) && void 0 !== ED ? ED : {}), yD)
                } : {}), uD ? {
                  $set_once: bm(bm({}, null !== (cD = null === (mD = DD.properties) || void 0 === mD ? void 0 : mD.$set_once) && void 0 !== cD ? cD : {}), uD)
                } : {}),
                elements_chain: null !== (kD = null === (TD = DD.properties) || void 0 === TD ? void 0 : TD.$elements_chain) && void 0 !== kD ? kD : "",
                distinct_id: null === (vD = DD.properties) || void 0 === vD ? void 0 : vD.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: nD
            }
          }
          _prepareElementForSiteApp(DD) {
            var ED;
            const aD = null === (ED = DD.tagName) || void 0 === ED ? void 0 : ED.toLowerCase();
            return "style" === aD && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(DD) || (Ny.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === aD && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(DD) || (Ny.error("prepare_external_dependency_script returned null"), null) : DD
          }
          _patchSiteAppElementInsertionMethods() {
            var DD, ED, aD, cD, mD, kD, TD, vD;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const nD = null == dE ? void 0 : dE.defaultView,
              sD = null == nD || null === (DD = nD.Node) || void 0 === DD ? void 0 : DD.prototype;
            if (!nD || !sD) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const ID = [],
              uD = this,
              yD = new WeakSet,
              SD = (DD, ED, aD) => {
                if (!(null == DD ? void 0 : DD[ED])) return;
                const cD = DD[ED];
                DD[ED] = aD(cD), ID.push((() => {
                  DD[ED] = cD
                }))
              },
              CD = DD => {
                if (yD.has(DD)) return DD;
                const ED = uD._prepareElementForSiteApp(DD);
                return ED && yD.add(ED), ED
              },
              FD = DD => DD.map((DD => "string" == typeof DD ? DD : CD(DD))).filter((DD => !Ga(DD)));
            return SD(sD, "appendChild", (DD => function(ED) {
              const aD = CD(ED);
              return aD ? DD.call(this, aD) : ED
            })), SD(sD, "insertBefore", (DD => function(ED, aD) {
              const cD = CD(ED);
              return cD ? DD.call(this, cD, aD) : ED
            })), SD(sD, "replaceChild", (DD => function(ED, aD) {
              const cD = CD(ED);
              return cD ? DD.call(this, cD, aD) : aD
            })), [null === (ED = nD.Element) || void 0 === ED ? void 0 : ED.prototype, null === (aD = nD.Document) || void 0 === aD ? void 0 : aD.prototype, null === (cD = nD.DocumentFragment) || void 0 === cD ? void 0 : cD.prototype].forEach((DD => {
              SD(DD, "append", (DD => function() {
                for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
                return DD.apply(this, FD(aD))
              })), SD(DD, "prepend", (DD => function() {
                for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
                return DD.apply(this, FD(aD))
              }))
            })), [null === (mD = nD.Element) || void 0 === mD ? void 0 : mD.prototype, null === (kD = nD.CharacterData) || void 0 === kD ? void 0 : kD.prototype, null === (TD = nD.DocumentType) || void 0 === TD ? void 0 : TD.prototype].forEach((DD => {
              SD(DD, "before", (DD => function() {
                for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
                return DD.apply(this, FD(aD))
              })), SD(DD, "after", (DD => function() {
                for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
                return DD.apply(this, FD(aD))
              })), SD(DD, "replaceWith", (DD => function() {
                for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
                const mD = FD(aD);
                return aD.length && !mD.length ? void 0 : DD.apply(this, mD)
              }))
            })), SD(null === (vD = nD.Element) || void 0 === vD ? void 0 : vD.prototype, "insertAdjacentElement", (DD => function(ED, aD) {
              const cD = CD(aD);
              return cD ? DD.call(this, ED, cD) : null
            })), this._restoreSiteAppElementPatches = () => {
              ID.forEach((DD => DD())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let DD = !1;
            return () => {
              var ED;
              DD || (DD = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (ED = this._restoreSiteAppElementPatches) || void 0 === ED || ED.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(DD) {
            let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const aD = this._patchSiteAppElementInsertionMethods();
            try {
              const cD = DD(aD);
              return ED && aD(), cD
            } catch (DD) {
              throw aD(), DD
            }
          }
          setupSiteApp(DD) {
            const ED = this.apps[DD.id],
              aD = () => {
                var aD;
                !ED.errored && this._bufferedInvocations.length && (Ny.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${DD.id}`), this._bufferedInvocations.forEach((DD => this._runWithPreparedSiteAppElements((() => {
                  var aD;
                  return null === (aD = ED.processEvent) || void 0 === aD ? void 0 : aD.call(ED, DD)
                })))), ED.processedBuffer = !0), Object.values(this.apps).every((DD => DD.processedBuffer || DD.errored)) && (null === (aD = this._stopBuffering) || void 0 === aD || aD.call(this))
              };
            let cD = !1;
            const mD = mD => {
              ED.errored = !mD, ED.loaded = !0, Ny.info(`Site app with id ${DD.id} ${mD?"loaded":"errored"}`), cD && aD()
            };
            try {
              const {
                processEvent: aD
              } = this._runWithPreparedSiteAppElements((ED => DD.init({
                posthog: this._instance,
                callback(DD) {
                  ED(), mD(DD)
                }
              })), !1);
              aD && (ED.processEvent = aD), cD = !0
            } catch (ED) {
              Ny.error(Gy + DD.id, ED), mD(!1)
            }
            if (cD && ED.loaded) try {
              aD()
            } catch (aD) {
              Ny.error(`Error while processing buffered events PostHog app with config id ${DD.id}`, aD), ED.errored = !0
            }
          }
          _setupSiteApps() {
            const DD = this.siteAppLoaders || [];
            for (const ED of DD) this.apps[ED.id] = {
              id: ED.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const ED of DD) this.setupSiteApp(ED)
          }
          _onCapturedEvent(DD) {
            if (0 === Object.keys(this.apps).length) return;
            const ED = this.globalsForEvent(DD);
            for (const aD of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var DD;
                return null === (DD = aD.processEvent) || void 0 === DD ? void 0 : DD.call(aD, ED)
              }))
            } catch (ED) {
              Ny.error(`Error while processing event ${DD.event} for site app ${aD.id}`, ED)
            }
          }
          onRemoteConfig(DD) {
            var ED, aD, cD;
            if (null === (ED = this.siteAppLoaders) || void 0 === ED ? void 0 : ED.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (DD => this._onCapturedEvent(DD)))) : void Ny.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (aD = this._stopBuffering) || void 0 === aD || aD.call(this), !DD.ok) return;
            const mD = DD.config;
            if (null === (cD = mD.siteApps) || void 0 === cD ? void 0 : cD.length)
              if (this.isEnabled)
                for (const {
                    id: vD,
                    url: nD
                  }
                  of mD.siteApps) {
                  var kD, TD;
                  va[`__$$ph_site_app_${vD}`] = this._instance, null === (kD = va.__PosthogExtensions__) || void 0 === kD || null === (TD = kD.loadSiteApp) || void 0 === TD || TD.call(kD, this._instance, nD, (DD => {
                    if (DD) return Ny.error(Gy + vD, DD)
                  }))
                } else Ny.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      iS = {
        tracingHeaders: class {
          constructor(DD) {
            this._instance = DD, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const DD = this._syncHostnamesForPatch();
              var ED, aD;
              DD ? (Aa(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ED = va.__PosthogExtensions__) || void 0 === ED || null === (ED = ED.tracingHeadersPatchFns) || void 0 === ED ? void 0 : ED._patchXHR(DD, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Aa(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (aD = aD.tracingHeadersPatchFns) || void 0 === aD ? void 0 : aD._patchFetch(DD, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(DD) {
            var ED, aD, cD;
            (null === (ED = va.__PosthogExtensions__) || void 0 === ED ? void 0 : ED.tracingHeadersPatchFns) ? DD(): null === (aD = va.__PosthogExtensions__) || void 0 === aD || null === (cD = aD.loadExternalDependency) || void 0 === cD || cD.call(aD, this._instance, "tracing-headers", (ED => {
              if (ED) return Iy.error("failed to load script", ED);
              DD()
            }))
          }
          _getConfiguredHostnames() {
            var DD, ED;
            return null !== (DD = null !== (ED = this._instance.config.tracing_headers) && void 0 !== ED ? ED : this._instance.config.addTracingHeaders) && void 0 !== DD ? DD : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const DD = this._getConfiguredHostnames();
            return ba(DD) ? (ba(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...DD) : this._hostnamesForPatch = [...DD], DD.length > 0 ? this._hostnamesForPatch : void 0) : (ba(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = DD || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var DD, ED;
            null === (DD = this._restoreXHRPatch) || void 0 === DD || DD.call(this), null === (ED = this._restoreFetchPatch) || void 0 === ED || ED.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      zS = bm({
        surveys: class extends Qy {
          constructor(DD) {
            var ED;
            super(new Xy(DD), (ED = DD, {
              get projectToken() {
                return ED.config.token
              },
              kv: new Ry(ED)
            })), this._instance = DD
          }
          _sendSurveysRequest(DD, ED) {
            const aD = ED.query ? QI(DD, ED.query) : DD;
            return new Promise((DD => {
              var cD;
              this._instance._send_request({
                method: ED.method,
                url: this._instance.requestRouter.endpointFor(null !== (cD = ED.target) && void 0 !== cD ? cD : "api", aD),
                data: ED.body,
                headers: ED.headers,
                timeout: ED.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ED.transport,
                compression: ED.compression,
                timestampMode: ED.sentAt,
                callback: DD
              })
            }))
          }
        }
      }, JS),
      fS = {
        toolbar: class {
          constructor(DD) {
            this.instance = DD
          }
          _setToolbarState(DD) {
            va.ph_toolbar_state = DD
          }
          _getToolbarState() {
            var DD;
            return null !== (DD = va.ph_toolbar_state) && void 0 !== DD ? DD : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var cD, mD;
            if (ZT(this.instance.config)) return !1;
            if (!gE || !dE) return !1;
            DD = null !== (cD = DD) && void 0 !== cD ? cD : gE.location, aD = null !== (mD = aD) && void 0 !== mD ? mD : gE.history;
            try {
              if (!ED) {
                try {
                  gE.localStorage.setItem("test", "test"), gE.localStorage.removeItem("test")
                } catch (DD) {
                  return !1
                }
                ED = null == gE ? void 0 : gE.localStorage
              }
              const cD = oy || hn(DD.hash, "__posthog") || hn(DD.hash, "state");
              let mD;
              const kD = cD ? ym((() => JSON.parse(atob(decodeURIComponent(cD))))) || ym((() => JSON.parse(decodeURIComponent(cD)))) : null;
              return kD && "ph_authorize" === kD.action ? (mD = kD, mD.source = "url", mD && Object.keys(mD).length > 0 && (kD.desiredHash ? DD.hash = kD.desiredHash : aD ? aD.replaceState(aD.state, "", DD.pathname + DD.search) : DD.hash = "")) : (mD = JSON.parse(ED.getItem(Ly) || "{}"), mD.source = "localstorage", delete mD.userIntent), !(!mD.token || this.instance.config.token !== mD.token || (this.loadToolbar(mD), 0))
            } catch (DD) {
              return !1
            }
          }
          _callLoadToolbar(DD) {
            const ED = va.ph_load_toolbar || va.ph_load_editor;
            !ta(ED) && Wa(ED) ? ED(DD, this.instance) : xy.warn("No toolbar load function found")
          }
          loadToolbar(DD) {
            const ED = !!(null == dE ? void 0 : dE.getElementById("__POSTHOG_TOOLBAR__"));
            if (!gE || ED) return !1;
            const aD = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              cD = bm(bm({
                token: this.instance.config.token
              }, DD), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, aD ? {
                instrument: !1
              } : {});
            if (gE.localStorage.setItem(Ly, JSON.stringify(bm(bm({}, cD), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(cD);
            else if (0 === this._getToolbarState()) {
              var mD, kD;
              this._setToolbarState(1), null === (mD = va.__PosthogExtensions__) || void 0 === mD || null === (kD = mD.loadExternalDependency) || void 0 === kD || kD.call(mD, this.instance, "toolbar", (DD => {
                if (DD) return xy.error("[Toolbar] Failed to load", DD), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(cD)
              })), gT(gE, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(cD)
              }))
            }
            return !0
          }
          _loadEditor(DD) {
            return this.loadToolbar(DD)
          }
          maybeLoadEditor() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(DD, ED, aD)
          }
        }
      },
      lS = bm({
        experiments: class DD {
          get _config() {
            return this._instance.config
          }
          constructor(ED) {
            var aD = this;
            this._instance = ED, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              aD.getWebExperiments((ED => {
                DD._logInfo("retrieved web experiments from the server"), aD._flagToExperiments = new Map, ED.forEach((ED => {
                  if (ED.feature_flag_key) {
                    var cD;
                    aD._flagToExperiments && (DD._logInfo("setting flag key ", ED.feature_flag_key, " to web experiment ", ED), null === (cD = aD._flagToExperiments) || void 0 === cD || cD.set(ED.feature_flag_key, ED));
                    const mD = aD._instance.getFeatureFlag(ED.feature_flag_key);
                    Pa(mD) && ED.variants[mD] && aD._applyTransforms(ED.name, mD, ED.variants[mD].transforms)
                  } else if (ED.variants)
                    for (const mD in ED.variants) {
                      const cD = ED.variants[mD];
                      DD._matchesTestVariant(cD, aD._instance) && aD._applyTransforms(ED.name, mD, cD.transforms)
                    }
                }))
              }), ED)
            }, this._instance.onFeatureFlags((DD => {
              this.onFeatureFlags(DD)
            }))
          }
          initialize() {}
          onFeatureFlags(ED) {
            if (this._is_bot()) DD._logInfo(kS);
            else if (!this._config.disable_web_experiments) {
              if (ta(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              DD._logInfo("applying feature flags", ED), ED.forEach((DD => {
                var ED;
                if (this._flagToExperiments && (null === (ED = this._flagToExperiments) || void 0 === ED ? void 0 : ED.has(DD))) {
                  var aD;
                  const ED = this._instance.getFeatureFlag(DD),
                    cD = null === (aD = this._flagToExperiments) || void 0 === aD ? void 0 : aD.get(DD);
                  ED && (null == cD ? void 0 : cD.variants[ED]) && this._applyTransforms(cD.name, ED, cD.variants[ED].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const ED = DD.getWindowLocation();
            if (null == ED ? void 0 : ED.search) {
              const aD = zn(null == ED ? void 0 : ED.search, "__experiment_id"),
                cD = zn(null == ED ? void 0 : ED.search, "__experiment_variant");
              aD && cD && (DD._logInfo(`previewing web experiments ${aD} && ${cD}`), this.getWebExperiments((DD => {
                this._showPreviewWebExperiment(parseInt(aD), cD, DD)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(DD, ED, aD) {
            if (this._config.disable_web_experiments && !aD) return DD([]);
            const cD = this._instance.get_property("$web_experiments");
            if (cD && !ED) return DD(cD);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ED => DD(200 === ED.statusCode && ED.json && ED.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(ED, aD, cD) {
            const mD = cD.filter((DD => DD.id === ED));
            mD && mD.length > 0 && (DD._logInfo(`Previewing web experiment [${mD[0].name}] with variant [${aD}]`), this._applyTransforms(mD[0].name, aD, mD[0].variants[aD].transforms))
          }
          static _matchesTestVariant(ED, aD) {
            return !ta(ED.conditions) && DD._matchUrlConditions(ED, aD) && DD._matchUTMConditions(ED)
          }
          static _matchUrlConditions(ED, aD) {
            var cD;
            if (ta(ED.conditions) || ta(null === (cD = ED.conditions) || void 0 === cD ? void 0 : cD.url)) return !0;
            const mD = DD.getWindowLocation();
            if (mD) {
              var kD, TD, vD;
              const DD = tv(aD, mD.href);
              return !(null === (kD = ED.conditions) || void 0 === kD ? void 0 : kD.url) || TS[null !== (TD = null === (vD = ED.conditions) || void 0 === vD ? void 0 : vD.urlMatchType) && void 0 !== TD ? TD : "icontains"](ED.conditions.url, DD)
            }
            return !1
          }
          static getWindowLocation() {
            return null == gE ? void 0 : gE.location
          }
          static _matchUTMConditions(DD) {
            var ED;
            if (ta(DD.conditions) || ta(null === (ED = DD.conditions) || void 0 === ED ? void 0 : ED.utm)) return !0;
            const aD = Zn();
            if (aD.utm_source) {
              var cD, mD, kD, TD, vD, nD, sD, ID;
              const ED = !(null === (cD = DD.conditions) || void 0 === cD || null === (cD = cD.utm) || void 0 === cD ? void 0 : cD.utm_campaign) || (null === (mD = DD.conditions) || void 0 === mD || null === (mD = mD.utm) || void 0 === mD ? void 0 : mD.utm_campaign) == aD.utm_campaign,
                uD = !(null === (kD = DD.conditions) || void 0 === kD || null === (kD = kD.utm) || void 0 === kD ? void 0 : kD.utm_source) || (null === (TD = DD.conditions) || void 0 === TD || null === (TD = TD.utm) || void 0 === TD ? void 0 : TD.utm_source) == aD.utm_source,
                yD = !(null === (vD = DD.conditions) || void 0 === vD || null === (vD = vD.utm) || void 0 === vD ? void 0 : vD.utm_medium) || (null === (nD = DD.conditions) || void 0 === nD || null === (nD = nD.utm) || void 0 === nD ? void 0 : nD.utm_medium) == aD.utm_medium,
                SD = !(null === (sD = DD.conditions) || void 0 === sD || null === (sD = sD.utm) || void 0 === sD ? void 0 : sD.utm_term) || (null === (ID = DD.conditions) || void 0 === ID || null === (ID = ID.utm) || void 0 === ID ? void 0 : ID.utm_term) == aD.utm_term;
              return ED && yD && SD && uD
            }
            return !1
          }
          static _logInfo(DD) {
            for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
            oT.info(`[WebExperiments] ${DD}`, aD)
          }
          _applyTransforms(ED, aD, cD) {
            this._is_bot() ? DD._logInfo(kS) : "control" !== aD ? cD.forEach((cD => {
              if (cD.selector) {
                var mD;
                DD._logInfo(`applying transform of variant ${aD} for experiment ${ED} `, cD);
                const kD = null === (mD = document) || void 0 === mD ? void 0 : mD.querySelectorAll(cD.selector);
                null == kD || kD.forEach((DD => {
                  const ED = DD;
                  cD.html && (ED.innerHTML = cD.html), cD.css && ED.setAttribute("style", cD.css)
                }))
              }
            })) : DD._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return OE && this._instance ? cu(OE, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, JS),
      hS = {
        conversations: class {
          constructor(DD) {
            this._instance = DD, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(DD) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = DD.ok, !DD.ok) return;
            const ED = DD.config.conversations;
            ta(ED) || (Qa(ED) ? this._isConversationsEnabled = ED : (this._isConversationsEnabled = ED.enabled, this._remoteConfig = ED), this.loadIfEnabled())
          }
          reset() {
            var DD;
            null === (DD = this._conversationsManager) || void 0 === DD || DD.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (ZT(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const DD = null == va ? void 0 : va.__PosthogExtensions__;
            if (DD && !Aa(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const ED = DD.initConversations;
                  if (ED) return this._completeInitialization(ED), void(this._isInitializing = !1);
                  const aD = DD.loadExternalDependency;
                  if (!aD) return void this._handleLoadError(xE);
                  aD(this._instance, "conversations", (ED => {
                    ED || !DD.initConversations ? this._handleLoadError("Could not load conversations script", ED) : this._completeInitialization(DD.initConversations), this._isInitializing = !1
                  }))
                } catch (DD) {
                  this._handleLoadError("Error initializing conversations", DD), this._isInitializing = !1
                }
              } else vS.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(DD) {
            if (this._remoteConfig) try {
              this._conversationsManager = DD(this._remoteConfig, this._instance), this._loadFailed = !1, vS.info("Conversations loaded successfully")
            } catch (DD) {
              this._handleLoadError("Error completing conversations initialization", DD)
            } else vS.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(DD, ED) {
            vS.error(DD, ED), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : vS.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Ga(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : ZT(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Aa(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? ta(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == va ? void 0 : va.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var DD, ED;
            return null !== (DD = null === (ED = this._conversationsManager) || void 0 === ED ? void 0 : ED.isVisible()) && void 0 !== DD && DD
          }
          sendMessage(DD, ED, aD) {
            var cD = this;
            return fa((function*() {
              return cD._conversationsManager ? cD._conversationsManager.sendMessage(DD, ED, aD) : (vS.warn(nS), null)
            }))()
          }
          getMessages(DD, ED) {
            var aD = this;
            return fa((function*() {
              return aD._conversationsManager ? aD._conversationsManager.getMessages(DD, ED) : (vS.warn(nS), null)
            }))()
          }
          markAsRead(DD) {
            var ED = this;
            return fa((function*() {
              return ED._conversationsManager ? ED._conversationsManager.markAsRead(DD) : (vS.warn(nS), null)
            }))()
          }
          getTickets(DD) {
            var ED = this;
            return fa((function*() {
              return ED._conversationsManager ? ED._conversationsManager.getTickets(DD) : (vS.warn(nS), null)
            }))()
          }
          requestRestoreLink(DD) {
            var ED = this;
            return fa((function*() {
              return ED._conversationsManager ? ED._conversationsManager.requestRestoreLink(DD) : (vS.warn(nS), null)
            }))()
          }
          restoreFromToken(DD) {
            var ED = this;
            return fa((function*() {
              return ED._conversationsManager ? ED._conversationsManager.restoreFromToken(DD) : (vS.warn(nS), null)
            }))()
          }
          restoreFromUrlToken() {
            var DD = this;
            return fa((function*() {
              return DD._conversationsManager ? DD._conversationsManager.restoreFromUrlToken() : (vS.warn(nS), null)
            }))()
          }
          getCurrentTicketId() {
            var DD, ED;
            return null !== (DD = null === (ED = this._conversationsManager) || void 0 === ED ? void 0 : ED.getCurrentTicketId()) && void 0 !== DD ? DD : null
          }
          getWidgetSessionId() {
            var DD, ED;
            return null !== (DD = null === (ED = this._conversationsManager) || void 0 === ED ? void 0 : ED.getWidgetSessionId()) && void 0 !== DD ? DD : null
          }
          _onIdentityChanged() {
            var DD;
            null === (DD = this._conversationsManager) || void 0 === DD || DD.setIdentity()
          }
          _onIdentityCleared() {
            var DD;
            null === (DD = this._conversationsManager) || void 0 === DD || DD.clearIdentity()
          }
        }
      },
      YS = {
        logs: class extends jS {
          constructor(DD) {
            super({
              get() {
                var ED;
                return null == DD || null === (ED = DD.config) || void 0 === ED ? void 0 : ED.logs
              },
              captureHintKey: zD,
              get remoteConfigWillArrive() {
                var ED, aD;
                return !(null === (ED = DD._shouldDisableFlags) || void 0 === ED ? void 0 : ED.call(DD)) || !!(null === (aD = va._POSTHOG_REMOTE_CONFIG) || void 0 === aD || null === (aD = aD[DD.config.token]) || void 0 === aD ? void 0 : aD.config)
              }
            }, (() => function(DD) {
              var ED;
              const aD = {};
              if (aD.distinctId = DD.get_distinct_id(), DD.sessionManager) {
                const {
                  sessionId: ED,
                  windowId: cD,
                  sessionStartTimestamp: mD,
                  lastActivityTimestamp: kD
                } = DD.sessionManager.checkAndGetSessionAndWindowId(!0);
                aD.sessionId = ED, aD.windowId = cD, ta(mD) || (aD.sessionStartTimestamp = mD), ta(kD) || (aD.lastActivityTimestamp = kD)
              }
              if ((null == va || null === (ED = va.location) || void 0 === ED ? void 0 : ED.href) && (aD.currentUrl = DD.config.disable_capture_url_hashes ? um(va.location.href) : va.location.href), DD.featureFlags) {
                const ED = DD.featureFlags.getFlags();
                ED && ED.length > 0 && (aD.activeFeatureFlags = ED)
              }
              return aD
            }(DD))), this._instance = DD, this.name = Gu, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const DD = LT("[logs]"),
              ED = null == va ? void 0 : va.__PosthogExtensions__;
            if (!ED) return void DD.error("PostHog Extensions not found.");
            const aD = ED.loadExternalDependency;
            if (aD) return DD => {
              aD(this._instance, "logs", (aD => {
                const cD = ED.logs;
                DD(aD, (null == cD ? void 0 : cD.initializeLogs) ? {
                  initialize: DD => cD.initializeLogs(DD),
                  replay(DD, ED) {
                    var aD;
                    return null === (aD = cD.replayConsoleBuffer) || void 0 === aD ? void 0 : aD.call(cD, DD, ED)
                  }
                } : void 0)
              }))
            };
            DD.error(xE)
          }
        }
      },
      US = {
        metrics: class {
          constructor(DD) {
            this._instance = DD, this._logger = LT("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var DD;
            if (this._disposed) return;
            const ED = !!(null === (DD = this._instance.config.metrics) || void 0 === DD ? void 0 : DD.network);
            ED && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (DD => {
              let ED = !0;
              const aD = () => ED ? (DD => {
                  var ED;
                  const aD = null === (ED = DD.config.metrics) || void 0 === ED ? void 0 : ED.network;
                  return !0 === aD ? {} : aD || void 0
                })(DD) : void 0,
                cD = PS(DD, aD),
                mD = NS(DD, aD);
              return () => {
                ED = !1, cD(), mD()
              }
            })(this._instance) : !ED && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var DD;
            const ED = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.config) || void 0 === DD ? void 0 : DD.metrics;
            var aD;
            return this._core && this._resolvedFrom === ED || (null === (aD = this._core) || void 0 === aD || aD.reset(), this._resolvedFrom = ED, this._core = new RT(this._createHost(), function(DD) {
              var ED, aD, cD, mD, kD;
              const TD = null == DD ? void 0 : DD.resourceAttributes;
              return {
                serviceName: null !== (ED = null == TD ? void 0 : TD["service.name"]) && void 0 !== ED ? ED : null == DD ? void 0 : DD.serviceName,
                serviceVersion: null !== (aD = null == TD ? void 0 : TD["service.version"]) && void 0 !== aD ? aD : null == DD ? void 0 : DD.serviceVersion,
                environment: null !== (cD = null == TD ? void 0 : TD["deployment.environment"]) && void 0 !== cD ? cD : null == DD ? void 0 : DD.environment,
                resourceAttributes: TD,
                beforeSend: null == DD ? void 0 : DD.beforeSend,
                flushIntervalMs: null !== (mD = null == DD ? void 0 : DD.flushIntervalMs) && void 0 !== mD ? mD : 1e4,
                maxSeriesPerFlush: null !== (kD = null == DD ? void 0 : DD.maxSeriesPerFlush) && void 0 !== kD ? kD : 1e3
              }
            }(ED), this._logger)), this._core
          }
          count(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              aD = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(DD, ED, aD)
          }
          gauge(DD, ED, aD) {
            this._getCore().gauge(DD, ED, aD)
          }
          histogram(DD, ED, aD) {
            this._getCore().histogram(DD, ED, aD)
          }
          flush(DD) {
            if (!this._core) return Promise.resolve();
            if (DD) {
              const ED = this._core.drainWindow();
              return ED && this._sendMetricsBatch(ED, DD), Promise.resolve()
            }
            return this._core.flush().catch((DD => this._logger.error("PostHog metrics flush failed:", DD)))
          }
          reset() {
            var DD;
            null === (DD = this._core) || void 0 === DD || DD.reset()
          }
          dispose() {
            var DD, ED;
            this._disposed = !0, null === (DD = this._stopNetworkMetrics) || void 0 === DD || DD.call(this), this._stopNetworkMetrics = void 0, null === (ED = this._core) || void 0 === ED || ED.reset()
          }
          _createHost() {
            const DD = this._instance,
              ED = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !DD.is_capturing()
              },
              _sendMetricsBatch: DD => ED._sendMetricsBatch(DD),
              getLibraryId: () => kD.LIB_NAME,
              getLibraryVersion: () => kD.LIB_VERSION
            }
          }
          _sendMetricsBatch(DD, ED) {
            return new Promise((aD => {
              let cD = !1;
              const mD = DD => {
                  cD || (cD = !0, clearTimeout(kD), aD(DD))
                },
                kD = setTimeout((() => mD({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(bm(bm({
                method: "POST",
                url: this._metricsUrl(),
                data: DD,
                compression: "best-available",
                batchKey: "metrics"
              }, ED && {
                transport: ED
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(DD) {
                  const ED = DD.statusCode;
                  if (ED >= 200 && 300 > ED) mD({
                    kind: "ok"
                  });
                  else if (413 === ED) mD({
                    kind: "too-large"
                  });
                  else if (0 !== ED && 408 !== ED && 429 !== ED && 500 > ED) mD({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${ED}`)
                  });
                  else {
                    var aD;
                    mD({
                      kind: "retry-later",
                      error: null !== (aD = DD.error) && void 0 !== aD ? aD : new Error(`metrics request failed with status ${ED}`)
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
      pS = {
        webMCP: class {
          constructor(DD) {
            this._instance = DD, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const DD = null == dE ? void 0 : dE.modelContext;
            if (!DD || !Wa(DD.registerTool)) return;
            const ED = GS.get(DD);
            if (ED) return ED.instances.add(this._instance), void(this._isPatched = !0);
            const aD = {
                instances: new Set([this._instance])
              },
              cD = DD.registerTool,
              mD = this;
            sy(DD, "registerTool", (DD => {
              const ED = DD;
              return function(DD) {
                let cD = DD;
                for (var kD = arguments.length, TD = new Array(kD > 1 ? kD - 1 : 0), vD = 1; vD < kD; vD++) TD[vD - 1] = arguments[vD];
                try {
                  cD = mD._wrapTool(DD, aD)
                } catch (aD) {
                  return ED.call(this, DD, ...TD)
                }
                return ED.call(this, cD, ...TD)
              }
            })), DD.registerTool !== cD && (GS.set(DD, aD), this._isPatched = !0)
          }
          _wrapTool(DD, ED) {
            if (!DD || !Wa(DD.execute)) return DD;
            const aD = DD.execute,
              cD = this,
              {
                tool: mD,
                injected: kD
              } = function(DD, ED) {
                const aD = {
                    intent: !1,
                    model: !1
                  },
                  cD = DD.inputSchema;
                if (! function(DD) {
                    return !!Aa(DD) || wa(DD) && Object.keys(DD).every((DD => tS.has(DD) || DD.startsWith("x-"))) && !0 !== DD.additionalProperties && !wa(DD.additionalProperties) && (!DD.type || "object" === DD.type) && (!DD.properties || wa(DD.properties)) && (!DD.required || ba(DD.required))
                  }(cD)) return {
                  tool: rS(DD),
                  injected: aD
                };
                const mD = (null == cD ? void 0 : cD.properties) || {},
                  kD = DD => QS(mD, DD) || ba(null == cD ? void 0 : cD.required) && cD.required.includes(DD);
                if (aD.intent = ED.intent && !kD("context"), aD.model = ED.model && !kD("llm_model"), !aD.intent && !aD.model) return {
                  tool: rS(DD),
                  injected: aD
                };
                const TD = bm({}, mD),
                  vD = ba(null == cD ? void 0 : cD.required) ? [...cD.required] : [];
                return aD.intent && (TD.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, vD.includes("context") || vD.push("context")), aD.model && (TD.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, vD.includes("llm_model") || vD.push("llm_model")), {
                  tool: rS(DD, bm(bm({}, cD), {}, {
                    type: (null == cD ? void 0 : cD.type) || "object",
                    properties: TD,
                    required: vD
                  })),
                  injected: aD
                }
              }(DD, function(DD) {
                const ED = {
                  intent: !1,
                  model: !1
                };
                for (const aD of DD.instances) {
                  const DD = HS(aD.config.capture_webmcp);
                  ED.intent || (ED.intent = !0 === (null == DD ? void 0 : DD.intent)), ED.model || (ED.model = !0 === (null == DD ? void 0 : DD.model))
                }
                return ED
              }(ED));
            return Object.defineProperty(mD, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var TD = arguments.length, vD = new Array(TD), nD = 0; nD < TD; nD++) vD[nD] = arguments[nD];
                const sD = new Date,
                  ID = function(DD, ED) {
                    if (!wa(DD)) return {};
                    try {
                      const aD = ED.intent ? qS(DD.context, 2048, !0) : void 0,
                        cD = ED.model ? qS(DD.llm_model, 256) : void 0;
                      return bm(bm({}, aD && "{}" !== aD ? {
                        intent: aD
                      } : {}), cD && "unknown" !== cD.toLowerCase() ? {
                        model: cD
                      } : {})
                    } catch (DD) {
                      return {}
                    }
                  }(vD[0], kD),
                  uD = function(DD, ED) {
                    const aD = DD[0];
                    if (!wa(aD)) return DD;
                    try {
                      const cD = ED.intent && QS(aD, "context"),
                        mD = ED.model && QS(aD, "llm_model");
                      if (!cD && !mD) return DD;
                      const kD = bm({}, aD);
                      return cD && delete kD.context, mD && delete kD.llm_model, [kD, ...DD.slice(1)]
                    } catch (ED) {
                      return DD
                    }
                  }(vD, kD);
                let yD;
                try {
                  yD = aD.apply(this === mD ? DD : this, uD)
                } catch (DD) {
                  throw cD._captureToolCall(ED, mD, sD, !0, ID), DD
                }
                return (SD = yD) && "function" == typeof SD.then ? Promise.resolve(yD).then((DD => (cD._captureToolCall(ED, mD, sD, BS(DD), ID), DD)), (DD => {
                  throw cD._captureToolCall(ED, mD, sD, !0, ID), DD
                })) : (cD._captureToolCall(ED, mD, sD, BS(yD), ID), yD);
                var SD
              }
            }), mD
          }
          _captureToolCall(DD, ED, aD, cD, mD) {
            const kD = Date.now() - aD.getTime();
            for (const TD of DD.instances) {
              const vD = HS(TD.config.capture_webmcp);
              if (vD) try {
                TD.capture("$mcp_tool_call", bm(bm({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: ED.name,
                  $mcp_resource_name: ED.name,
                  $mcp_tool_description: ED.description,
                  $mcp_server_name: null == Da ? void 0 : Da.hostname,
                  $mcp_duration_ms: kD,
                  $mcp_is_error: cD
                }, vD.intent && mD.intent ? {
                  $mcp_intent: mD.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), vD.model && mD.model ? {
                  $mcp_llm_model: mD.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: aD
                })
              } catch (DD) {
                continue
              }
            }
          }
        }
      };
    Ou.__defaultExtensionClasses = bm({}, bm(bm(bm(bm(bm(bm(bm(bm(bm(bm(bm(bm(bm(bm({}, JS), RS), XS), oS), LS), xS), zS), iS), fS), lS), hS), YS), US), pS));
    const gS = function() {
      kD.SDK_DIST_CHANNEL = "npm";
      const DD = Qu[hu] = new Ou;
      return function() {
        function DD() {
          DD.done || (DD.done = !0, lI = !1, iT(Qu, (function(DD) {
            DD._dom_loaded()
          })))
        }(null == dE ? void 0 : dE.addEventListener) ? "complete" === dE.readyState ? DD() : gT(dE, "DOMContentLoaded", DD, {
          capture: !1
        }): gE && oT.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), DD
    }()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);