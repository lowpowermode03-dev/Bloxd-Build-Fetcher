export const id = 340;
export const ids = [340];
export const modules = {
  43630: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => fG,
      g: () => rM
    });
    const IC = "0.9.4",
      wC = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: IC
      };
    var cC = wC;
    const gC = "$early_access_features",
      yC = "$active_feature_flags",
      kC = "$feature_flag_details",
      GC = "$feature_flag_errors",
      vC = "$feature_flag_evaluated_at",
      pC = "$feature_flag_request_id",
      nC = "$minimal_flag_called_events",
      MC = "$enabled_feature_flags",
      NC = "$stored_group_properties",
      iC = "$stored_person_properties",
      tC = "$flag_call_reported",
      JC = "$flag_call_reported_session_id",
      fC = "$feature_flag_payloads",
      UC = "$override_feature_flags",
      SC = "$override_feature_flag_payloads",
      PC = "visibilitychange",
      WC = "$people_distinct_id",
      VC = "distinct_id",
      aC = "$device_id",
      HC = "$device_model",
      RC = "__alias",
      OC = "__cmpns",
      bC = "$fbc",
      xC = "$fbc_persistence",
      ZC = "$fbp",
      EC = "$fbp_persistence",
      QC = "__timers",
      DC = "$autocapture_disabled_server_side",
      uC = "$heatmaps_enabled_server_side",
      qC = "$exception_capture_enabled_server_side",
      dC = "$error_tracking_suppression_rules",
      hC = "$error_tracking_capture_extension_exceptions",
      TC = "$web_vitals_enabled_server_side",
      BC = "$dead_clicks_enabled_server_side",
      XC = "$product_tours_enabled_server_side",
      mC = "$logs_capture_enabled_server_side",
      LC = "$web_vitals_allowed_metrics",
      lC = "$session_recording_remote_config",
      eC = "$session_recording_enabled_server_side",
      sC = "$replay_sample_rate",
      jC = "$replay_override_sampling",
      KC = "$replay_override_linked_flag",
      YC = "$replay_override_url_trigger",
      rC = "$replay_override_event_trigger",
      AC = "$sesid",
      oC = "$session_is_sampled",
      CF = "$session_past_minimum_duration",
      FF = "$session_recording_url_trigger_activated_session",
      zF = "$session_recording_event_trigger_activated_session",
      IF = "$debug_first_full_snapshot_timestamp",
      wF = "$sess_rec_flush_size",
      cF = "$groups",
      gF = "$surveys",
      yF = "$surveys_loaded_at",
      kF = "$surveys_activated",
      GF = "$surveys_activated_session",
      vF = "$surveys_activated_timestamps",
      pF = "ph_product_tours",
      nF = "$product_tours_activated",
      MF = "$product_tours_activated_session",
      NF = "$conversations_widget_session_id",
      iF = "$conversations_ticket_id",
      tF = "$conversations_widget_state",
      JF = "$conversations_user_traits",
      fF = "$user_state",
      UF = "$client_session_props",
      SF = "$capture_rate_limit",
      PF = "$initial_campaign_params",
      WF = "$initial_referrer_info",
      VF = "$initial_person_info",
      aF = "$epp",
      HF = "$posthog_cookieless",
      RF = "$cookieless_mode",
      OF = "$sdk_debug_extensions_init_method",
      bF = "$sdk_debug_extensions_init_time_ms",
      xF = "$sdk_debug_recording_script_not_loaded",
      ZF = "$sdk_debug_replay_stale_config",
      EF = "$sdk_debug_replay_event_trigger_status",
      QF = "$sdk_debug_replay_linked_flag_trigger_status",
      DF = "$sdk_debug_replay_matched_recording_trigger_groups",
      uF = "$sdk_debug_replay_pending_trigger_conditions",
      qF = "$sdk_debug_replay_remote_trigger_matching_config",
      dF = "$sdk_debug_replay_trigger_groups_count",
      hF = "$sdk_debug_replay_url_trigger_status",
      TF = "$session_recording_start_reason",
      BF = "PostHog loadExternalDependency extension not found.",
      XF = "anonymous",
      mF = "identified",
      LF = "identified_only",
      lF = "beforeunload",
      eF = "$pageview",
      sF = "$pageleave",
      jF = "$identify",
      KF = "$groupidentify",
      YF = "u" > typeof window ? window : void 0,
      rF = "u" > typeof globalThis ? globalThis : YF,
      AF = null == rF ? void 0 : rF.navigator,
      oF = null == rF ? void 0 : rF.document,
      Cz = null == rF ? void 0 : rF.location,
      Fz = null == rF ? void 0 : rF.fetch,
      zz = (null == rF ? void 0 : rF.XMLHttpRequest) && "withCredentials" in new rF.XMLHttpRequest ? rF.XMLHttpRequest : void 0,
      Iz = null == rF ? void 0 : rF.AbortController,
      wz = null == rF ? void 0 : rF.CompressionStream,
      cz = null == AF ? void 0 : AF.userAgent,
      gz = "undefined" != typeof globalThis ? globalThis : YF;
    gz && "undefined" == typeof self && (gz.self = gz), gz && "undefined" == typeof File && (gz.File = function() {});
    const yz = null != YF ? YF : {};
    var kz = function(CC) {
        return CC.AnonymousId = "anonymous_id", CC.DistinctId = "distinct_id", CC.Props = "props", CC.EnablePersonProcessing = "enable_person_processing", CC.PersonMode = "person_mode", CC.FeatureFlagDetails = "feature_flag_details", CC.FeatureFlags = "feature_flags", CC.FeatureFlagPayloads = "feature_flag_payloads", CC.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", CC.BootstrapFeatureFlags = "bootstrap_feature_flags", CC.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", CC.OverrideFeatureFlags = "override_feature_flags", CC.Queue = "queue", CC.AiQueue = "ai_queue", CC.AiCaptureQueue = "ai_capture_queue", CC.LogsQueue = "logs_queue", CC.OptedOut = "opted_out", CC.SessionId = "session_id", CC.SessionStartTimestamp = "session_start_timestamp", CC.SessionLastTimestamp = "session_timestamp", CC.PersonProperties = "person_properties", CC.GroupProperties = "group_properties", CC.InstalledAppBuild = "installed_app_build", CC.InstalledAppVersion = "installed_app_version", CC.SessionReplay = "session_replay", CC.PushRegistered = "push_registered", CC.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", CC.SurveyLastSeenDate = "survey_last_seen_date", CC.SurveysInProgress = "surveys_in_progress", CC.SurveysSeen = "surveys_seen", CC.Surveys = "surveys", CC.RemoteConfig = "remote_config", CC.FlagsEndpointWasHit = "flags_endpoint_was_hit", CC.DeviceId = "device_id", CC
      }({}),
      Gz = function(CC) {
        return CC.GZipJS = "gzip-js", CC.Base64 = "base64", CC
      }({});
    const vz = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      pz = ["token"];

    function nz(CC, FC) {
      return -1 !== CC.indexOf(FC)
    }
    const Mz = function(CC) {
        return CC.trim()
      },
      Nz = function(CC) {
        return CC.replace(/^\$/, "")
      };

    function iz(CC) {
      var FC;
      const zC = [];
      return null !== (FC = JSON.stringify(CC, (function(CC, FC) {
        if ("bigint" == typeof FC) return FC.toString();
        if ("function" != typeof FC && "symbol" != typeof FC) {
          if (FC instanceof Error) return {
            name: FC.name,
            message: FC.message,
            stack: FC.stack
          };
          if (FC && "object" == typeof FC) {
            for (; zC.length > 0 && zC[zC.length - 1] !== this;) zC.pop();
            if (zC.includes(FC)) return "[Circular]";
            zC.push(FC)
          }
          return FC
        }
      }))) && void 0 !== FC ? FC : "null"
    }
    const tz = Object.prototype,
      Jz = tz.hasOwnProperty,
      fz = tz.toString,
      Uz = Array.isArray || function(CC) {
        return "[object Array]" === fz.call(CC)
      },
      Sz = CC => "function" == typeof CC,
      Pz = CC => CC === Object(CC) && !Uz(CC),
      Wz = CC => {
        if (Pz(CC)) {
          for (const FC in CC)
            if (Jz.call(CC, FC)) return !1;
          return !0
        }
        return !1
      },
      Vz = CC => void 0 === CC,
      az = CC => "[object String]" == fz.call(CC),
      Hz = CC => az(CC) && 0 === CC.trim().length,
      Rz = CC => null === CC,
      Oz = CC => Vz(CC) || Rz(CC),
      bz = CC => "[object Number]" == fz.call(CC) && CC == CC,
      xz = CC => bz(CC) && CC > 0,
      Zz = CC => "[object Boolean]" === fz.call(CC),
      Ez = CC => nz(vz, CC),
      Qz = CC => nz(pz, CC);

    function Dz(CC) {
      return null === CC || "object" != typeof CC
    }

    function uz(CC, FC) {
      return {}.toString.call(CC) === `[object ${FC}]`
    }

    function qz(CC) {
      switch ({}.toString.call(CC)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return hz(CC, Error)
      }
    }

    function dz(CC) {
      return "u" > typeof Event && hz(CC, Event)
    }

    function hz(CC, FC) {
      try {
        return CC instanceof FC
      } catch (CC) {
        return !1
      }
    }
    const Tz = [!0, "true", 1, "1", "yes"],
      Bz = CC => nz(Tz, CC),
      Xz = [!1, "false", 0, "0", "no"];

    function mz(CC, FC, zC, IC, wC, cC, gC) {
      try {
        var yC = CC[cC](gC),
          kC = yC.value
      } catch (CC) {
        return void zC(CC)
      }
      yC.done ? FC(kC) : Promise.resolve(kC).then(IC, wC)
    }

    function Lz(CC) {
      return function() {
        var FC = this,
          zC = arguments;
        return new Promise((function(IC, wC) {
          var cC = CC.apply(FC, zC);

          function gC(CC) {
            mz(cC, IC, wC, gC, yC, "next", CC)
          }

          function yC(CC) {
            mz(cC, IC, wC, gC, yC, "throw", CC)
          }
          gC(void 0)
        }))
      }
    }
    const lz = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ez = new Map,
      sz = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!CC) return !1;
        const zC = function(CC, FC) {
            let zC = "";
            for (let IC = 0; FC.length > IC; IC++) {
              const CC = FC[IC];
              zC += CC.length + ":" + CC
            }
            return CC.length + ":" + CC + "|" + FC.length + ":" + zC
          }(CC, FC),
          IC = ez.get(zC);
        if (void 0 !== IC) return IC;
        const wC = CC.toLowerCase(),
          cC = lz.concat(FC).some((CC => -1 !== wC.indexOf(CC.toLowerCase())));
        return 256 > ez.size || ez.clear(), ez.set(zC, cC), cC
      };

    function jz(CC, FC, zC, IC, wC) {
      return FC > zC && (IC.warn("min cannot be greater than max."), FC = zC), bz(CC) ? CC > zC ? (IC.warn(" cannot be  greater than max: " + zC + ". Using max value instead."), zC) : FC > CC ? (IC.warn(" cannot be less than min: " + FC + ". Using min value instead."), FC) : CC : (IC.warn(" must be a number. using max or fallback. max: " + zC + ", fallback: " + wC), jz(null != wC ? wC : zC, FC, zC, IC))
    }
    var Kz = class {
      constructor(CC) {
        this._buckets = {}, this._onBucketRateLimited = CC._onBucketRateLimited, this._bucketSize = jz(CC.bucketSize, 0, 100, CC._logger), this._refillRate = jz(CC.refillRate, 0, this._bucketSize, CC._logger), this._refillInterval = jz(CC.refillInterval, 0, 864e5, CC._logger)
      }
      _applyRefill(CC, FC) {
        const zC = Math.floor((FC - CC.lastAccess) / this._refillInterval);
        zC > 0 && (CC.tokens = Math.min(CC.tokens + zC * this._refillRate, this._bucketSize), CC.lastAccess = CC.lastAccess + zC * this._refillInterval)
      }
      consumeRateLimit(CC) {
        var FC;
        const zC = Date.now(),
          IC = String(CC);
        let wC = this._buckets[IC];
        return wC ? this._applyRefill(wC, zC) : (wC = {
          tokens: this._bucketSize,
          lastAccess: zC
        }, this._buckets[IC] = wC), 0 === wC.tokens || (wC.tokens--, 0 === wC.tokens && (null === (FC = this._onBucketRateLimited) || void 0 === FC || FC.call(this, CC)), 0 === wC.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Yz = "Mobile",
      rz = "Android",
      Az = "Tablet",
      oz = "Android Tablet",
      CI = "iPad",
      FI = "Apple Watch",
      zI = "Safari",
      II = "BlackBerry",
      wI = "Samsung Internet",
      cI = "Chrome",
      gI = "Chrome iOS",
      yI = "Internet Explorer",
      kI = "Internet Explorer Mobile",
      GI = "Opera",
      vI = "Microsoft Edge",
      pI = "Firefox",
      nI = "Firefox iOS",
      MI = "Nintendo",
      NI = "PlayStation",
      iI = "Xbox",
      tI = "Android Mobile",
      JI = "Mobile Safari",
      fI = "Windows",
      UI = "Windows Phone",
      SI = "Nokia",
      PI = "Ouya",
      WI = "Generic " + Yz.toLowerCase(),
      VI = "Generic " + Az.toLowerCase(),
      aI = "Konqueror",
      HI = "Oculus Browser",
      RI = "Vivaldi",
      OI = "Yandex",
      bI = "Whale",
      xI = "DuckDuckGo",
      ZI = "Pale Moon",
      EI = "Waterfox",
      QI = "Brave",
      DI = "Claude",
      uI = "Codex",
      qI = "ChatGPT",
      dI = "Google Search App",
      hI = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      TI = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      BI = new RegExp(iI, "i"),
      XI = new RegExp("PlayStation \\w+", "i"),
      mI = new RegExp("Nintendo \\w+", "i"),
      LI = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      lI = {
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
      eI = function(CC, FC, zC, IC) {
        FC = FC || "";
        const wC = function(CC) {
          return (null == CC ? void 0 : CC.brave) ? QI : null
        }(zC);
        return wC || ((null == IC ? void 0 : IC.detectGoogleSearchApp) && nz(CC, "GSA/") ? dI : nz(CC, " OPR/") && nz(CC, "Mini") ? "Opera Mini" : nz(CC, " OPR/") ? GI : LI.test(CC) ? II : nz(CC, "IEMobile") || nz(CC, "WPDesktop") ? kI : nz(CC, "OculusBrowser") ? HI : nz(CC, "SamsungBrowser") ? wI : nz(CC, "Edge") || nz(CC, "Edg/") ? vI : nz(CC, "Vivaldi/") ? RI : nz(CC, "YaBrowser/") ? OI : nz(CC, "Whale/") ? bI : nz(CC, "DuckDuckGo/") || nz(CC, "Ddg/") ? xI : nz(CC, "Claude/") ? DI : nz(CC, "Codex/") ? uI : nz(CC, "ChatGPT/") ? qI : nz(CC, "FBIOS") ? "Facebook Mobile" : nz(CC, "UCWEB") || nz(CC, "UCBrowser") ? "UC Browser" : nz(CC, "CriOS") ? gI : nz(CC, "CrMo") || nz(CC, cI) ? cI : nz(CC, rz) && nz(CC, zI) ? tI : nz(CC, "FxiOS") ? nI : nz(CC.toLowerCase(), aI.toLowerCase()) ? aI : nz(CC, "Brave/") ? QI : ((CC, FC) => FC && nz(FC, "Apple") || function(CC) {
          return nz(CC, zI) && !nz(CC, cI) && !nz(CC, rz)
        }(CC))(CC, FC) ? nz(CC, Yz) ? JI : zI : nz(CC, "PaleMoon/") ? ZI : nz(CC, "Waterfox/") ? EI : nz(CC, pI) ? pI : nz(CC, "MSIE") || nz(CC, "Trident/") ? yI : nz(CC, "Gecko") ? pI : "")
      },
      sI = {
        [kI]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [vI]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [cI]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [gI]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [zI]: [hI],
        [JI]: [hI],
        [GI]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [pI]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [nI]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [aI]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [II]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), hI],
        [tI]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [wI]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [HI]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [RI]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [OI]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [bI]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [QI]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [DI]: [TI],
        [uI]: [TI],
        [qI]: [TI],
        [xI]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [ZI]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [EI]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [dI]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [yI]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      jI = function(CC, FC, zC, IC) {
        const wC = eI(CC, FC, zC, IC),
          cC = sI[wC];
        if (Vz(cC)) return null;
        for (let gC = 0; cC.length > gC; gC++) {
          const FC = CC.match(cC[gC]);
          if (FC) return parseFloat(FC[FC.length - 2])
        }
        return null
      },
      KI = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), CC => [iI, CC && CC[1] || ""]],
        [new RegExp(MI, "i"), [MI, ""]],
        [new RegExp(NI, "i"), [NI, ""]],
        [LI, [II, ""]],
        [new RegExp(fI, "i"), (CC, FC) => {
          if (/Phone/.test(FC) || /WPDesktop/.test(FC)) return [UI, ""];
          if (new RegExp(Yz).test(FC) && !/IEMobile\b/.test(FC)) return ["Windows Mobile", ""];
          const zC = /Windows NT ([0-9.]+)/i.exec(FC);
          if (zC && zC[1]) {
            let CC = lI[zC[1]] || "";
            return /arm/i.test(FC) && (CC = "RT"), [fI, CC]
          }
          return [fI, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, CC => CC && CC[3] ? ["iOS", [CC[3], CC[4], CC[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, CC => {
          let FC = "";
          return CC && CC.length >= 3 && (FC = Vz(CC[2]) ? CC[3] : CC[2]), ["watchOS", FC]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), CC => CC && CC[2] ? [rz, [CC[2], CC[3], CC[4] || "0"].join(".")] : [rz, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, CC => {
          const FC = ["Mac OS X", ""];
          return CC && CC[1] && (FC[1] = [CC[1], CC[2], CC[3] || "0"].join(".")), FC
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      YI = function(CC) {
        for (let FC = 0; KI.length > FC; FC++) {
          const [zC, IC] = KI[FC], wC = zC.exec(CC), cC = wC && (Sz(IC) ? IC(wC, CC) : IC);
          if (cC) return cC
        }
        return ["", ""]
      },
      rI = function(CC) {
        return mI.test(CC) ? MI : XI.test(CC) ? NI : BI.test(CC) ? iI : new RegExp(PI, "i").test(CC) ? PI : new RegExp("(Windows Phone|WPDesktop)", "i").test(CC) ? UI : /iPad/.test(CC) ? CI : /iPod/.test(CC) ? "iPod Touch" : /iPhone/.test(CC) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(CC) ? FI : LI.test(CC) ? II : /(kobo)\s(ereader|touch)/i.test(CC) ? "Kobo" : new RegExp(SI, "i").test(CC) ? SI : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(CC) || /(kf[a-z]+)( bui|\)).+silk\//i.test(CC) ? "Kindle Fire" : /(Android|ZTE)/i.test(CC) ? new RegExp(Yz).test(CC) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(CC) || /pixel[\daxl ]{1,6}/i.test(CC) && !/pixel c/i.test(CC) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(CC) || /lmy47v/i.test(CC) && !/QTAQZ3/i.test(CC) ? rz : oz : new RegExp("(pda|Mobile)", "i").test(CC) ? WI : new RegExp(Az, "i").test(CC) && !new RegExp("Tablet pc", "i").test(CC) ? VI : ""
      },
      AI = function(CC, FC) {
        var zC;
        const IC = rI(CC);
        return IC === CI || IC === oz || "Kobo" === IC || "Kindle Fire" === IC || IC === VI ? Az : IC === MI || IC === iI || IC === NI || IC === PI ? "Console" : IC === FI ? "Wearable" : IC ? Yz : "Android" === (null == FC ? void 0 : FC.userAgentDataPlatform) && (null !== (zC = null == FC ? void 0 : FC.maxTouchPoints) && void 0 !== zC ? zC : 0) > 0 ? 600 > Math.min(null !== (wC = null == FC ? void 0 : FC.screenWidth) && void 0 !== wC ? wC : 0, null !== (cC = null == FC ? void 0 : FC.screenHeight) && void 0 !== cC ? cC : 0) / (null !== (gC = null == FC ? void 0 : FC.devicePixelRatio) && void 0 !== gC ? gC : 1) ? Yz : Az : "Desktop";
        var wC, cC, gC
      },
      oI = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Cw = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", oI],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", oI],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", oI],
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
      Fw = "[Truncated]",
      zw = "[Unserializable]";

    function Iw(CC) {
      let FC = "";
      for (let zC = 0; CC.length > zC; zC++) {
        const IC = CC.charCodeAt(zC);
        if (55296 > IC || IC > 56319) FC += 56320 > IC || IC > 57343 ? CC[zC] : "\ufffd";
        else {
          const IC = CC.charCodeAt(zC + 1);
          56320 > IC || IC > 57343 ? FC += "\ufffd" : (FC += CC[zC] + CC[zC + 1], zC++)
        }
      }
      return FC
    }

    function ww(CC, FC) {
      if (!FC) return CC;
      let zC = [];
      try {
        zC = Object.keys(FC)
      } catch (CC) {
        zC = []
      }
      for (const IC of zC) {
        let zC;
        try {
          zC = FC[IC]
        } catch (CC) {
          zC = zw
        }
        Object.defineProperty(CC, IC, {
          value: zC,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return CC
    }
    Date, Date;
    const gw = 3e5;
    var yw = class {
      record(CC) {
        if ("too-large" === CC.kind) return;
        if ("retry-later" !== CC.kind) return void this.reset();
        if (!CC.retryAfterMs) return;
        const FC = this.isOpen(),
          zC = Date.now(),
          IC = Math.min(CC.retryAfterMs, gw);
        if (!FC) return this._installedAt = zC, void(this._until = zC + IC);
        this._until = Math.max(this._until, Math.min(zC + IC, this._installedAt + gw))
      }
      remainingMs() {
        const CC = Date.now();
        if (this._installedAt - 5e3 > CC) return this.reset(), 0;
        const FC = Math.min(gw, Math.max(0, this._until - CC));
        return 0 === FC && this.reset(), FC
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
    const kw = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Gw(CC, FC) {
      return "string" == typeof(zC = CC) && kw.test(zC) ? CC : FC();
      var zC
    }

    function vw(CC, FC) {
      const zC = new Error(FC);
      try {
        Object.defineProperty(zC, "name", {
          value: CC,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (CC) {}
      return zC
    }

    function pw(CC) {
      return CC ? CC.split("#")[0] : CC
    }

    function nw(CC) {
      try {
        return CC()
      } catch (CC) {
        return
      }
    }

    function Mw(CC, FC) {
      const zC = setTimeout(CC, FC);
      return null != zC && zC.unref && (null == zC || zC.unref()), zC
    }

    function Nw(CC, FC, zC) {
      return iw.apply(this, arguments)
    }

    function iw() {
      return (iw = Lz((function*(CC, FC, zC) {
        let IC;
        try {
          return yield Promise.race([CC, new Promise(((CC, wC) => {
            IC = Mw((() => {
              try {
                null == zC || zC(), CC()
              } catch (CC) {
                wC(CC)
              }
            }), FC)
          }))])
        } finally {
          clearTimeout(IC)
        }
      }))).apply(this, arguments)
    }

    function tw(CC) {
      return tw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, tw(CC)
    }

    function Jw(CC, FC, zC) {
      return (FC = function(CC) {
        var FC = function(CC) {
          if ("object" != tw(CC) || !CC) return CC;
          var FC = CC[Symbol.toPrimitive];
          if (void 0 !== FC) {
            var zC = FC.call(CC, "string");
            if ("object" != tw(zC)) return zC;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(CC)
        }(CC);
        return "symbol" == tw(FC) ? FC : FC + ""
      }(FC)) in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }

    function fw(CC, FC) {
      var zC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var IC = Object.getOwnPropertySymbols(CC);
        FC && (IC = IC.filter((function(FC) {
          return Object.getOwnPropertyDescriptor(CC, FC).enumerable
        }))), zC.push.apply(zC, IC)
      }
      return zC
    }

    function Uw(CC) {
      for (var FC = 1; arguments.length > FC; FC++) {
        var zC = null != arguments[FC] ? arguments[FC] : {};
        FC % 2 ? fw(Object(zC), !0).forEach((function(FC) {
          Jw(CC, FC, zC[FC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(zC)) : fw(Object(zC)).forEach((function(FC) {
          Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(zC, FC))
        }))
      }
      return CC
    }
    let Sw, Pw, Ww, Vw;

    function aw(CC) {
      var FC;
      const zC = globalThis._posthogChunkIds,
        IC = globalThis._debugIds;
      if (!zC && !IC) return;
      const wC = zC ? Object.keys(zC) : [],
        cC = IC ? Object.keys(IC) : [];
      if (Vw && Hw(zC, wC, Pw) && Hw(IC, cC, Ww)) return Vw;
      Pw = zC ? Uw({}, zC) : void 0, Ww = IC ? Uw({}, IC) : void 0, Vw = {}, null !== (FC = Sw) && void 0 !== FC || (Sw = {});
      const gC = (FC, zC) => {
        for (const wC of FC) {
          const FC = zC[wC];
          if (!FC) continue;
          const cC = null == Sw ? void 0 : Sw[wC];
          if (cC) {
            Vw[cC] = FC;
            continue
          }
          const gC = CC(wC);
          for (let CC = gC.length - 1; CC >= 0; CC--) {
            var IC;
            const zC = null === (IC = gC[CC]) || void 0 === IC ? void 0 : IC.filename;
            if (zC) {
              Vw[zC] = FC, Sw[wC] = zC;
              break
            }
          }
        }
      };
      return IC && gC(cC, IC), zC && gC(wC, zC), Vw
    }

    function Hw(CC, FC, zC) {
      return CC && zC ? FC.length === Object.keys(zC).length && FC.every((FC => CC[FC] === zC[FC])) : CC === zC
    }
    var Rw = class {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = CC, this.stackParser = FC, this.modifiers = zC
      }
      buildFromUnknown(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = FC && FC.mechanism || {
            handled: !0,
            type: "generic"
          },
          IC = this.buildCoercingContext(zC, FC, 0).apply(CC),
          wC = this.buildParsingContext(FC),
          cC = this.parseStacktrace(IC, wC);
        return {
          $exception_list: this.convertToExceptionList(cC, zC),
          $exception_level: "error"
        }
      }
      modifyFrames(CC) {
        var FC = this;
        return Lz((function*() {
          for (const zC of CC) zC.stacktrace && zC.stacktrace.frames && Uz(zC.stacktrace.frames) && (zC.stacktrace.frames = yield FC.applyModifiers(zC.stacktrace.frames));
          return CC
        }))()
      }
      coerceFallback(CC) {
        var FC;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (FC = CC.syntheticException) || void 0 === FC ? void 0 : FC.stack,
          synthetic: !0
        }
      }
      parseStacktrace(CC, FC) {
        var zC;
        let IC, wC;
        if (null != CC.cause && (IC = this.parseStacktrace(CC.cause, FC)), "" != CC.stack && null != CC.stack) try {
          wC = this.applyChunkIds(this.stackParser(CC.stack, CC.synthetic ? FC.skipFirstLines : 0), FC.chunkIdMap)
        } catch (CC) {}
        return Uw(Uw({}, CC), {}, {
          cause: IC,
          stack: wC,
          errors: null === (zC = CC.errors) || void 0 === zC ? void 0 : zC.map((CC => this.parseStacktrace(CC, FC)))
        })
      }
      applyChunkIds(CC, FC) {
        return CC.map((CC => (CC.filename && FC && (CC.chunk_id = FC[CC.filename]), CC)))
      }
      applyCoercers(CC, FC) {
        for (const zC of this.coercers)
          if (zC.match(CC)) return zC.coerce(CC, FC);
        return this.coerceFallback(FC)
      }
      applyModifiers(CC) {
        var FC = this;
        return Lz((function*() {
          let zC = CC;
          for (const CC of FC.modifiers) zC = yield CC(zC);
          return zC
        }))()
      }
      convertToExceptionList(CC, FC) {
        const zC = [],
          IC = (CC, wC, cC) => {
            var gC;
            const yC = zC.length,
              kC = void 0 === wC ? Uw(Uw({
                type: "string" == typeof FC.type && FC.type.length > 0 ? FC.type : "generic"
              }, "boolean" == typeof FC.handled ? {
                handled: FC.handled
              } : void 0 === FC.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof FC.synthetic ? FC.synthetic : CC.synthetic,
                exception_id: yC
              }) : {
                type: "chained",
                source: cC,
                synthetic: CC.synthetic,
                exception_id: yC,
                parent_id: wC
              },
              GC = {
                type: CC.type,
                value: CC.value,
                mechanism: kC
              };
            CC.stack && (GC.stacktrace = {
              type: "raw",
              frames: CC.stack
            }), zC.push(GC), CC.cause && IC(CC.cause, yC, "cause");
            for (const FC of null !== (gC = CC.errors) && void 0 !== gC ? gC : []) IC(FC, yC, "member")
          };
        return IC(CC), zC
      }
      buildParsingContext(CC) {
        var FC;
        return {
          chunkIdMap: aw(this.stackParser),
          skipFirstLines: null !== (FC = CC.skipFirstLines) && void 0 !== FC ? FC : 1
        }
      }
      getAggregateErrors(CC) {
        try {
          if (qz(CC)) {
            let zC = Object.getPrototypeOf(CC);
            for (let IC = 0; zC && 100 > IC; IC++) {
              var FC;
              const IC = null === (FC = Object.getOwnPropertyDescriptor(zC, "constructor")) || void 0 === FC ? void 0 : FC.value;
              if ("function" == typeof IC && "AggregateError" === IC.name) {
                const FC = CC.errors;
                return Uz(FC) ? FC : void 0
              }
              zC = Object.getPrototypeOf(zC)
            }
          }
        } catch (CC) {}
      }
      buildCoercingContext(CC, FC) {
        var zC = this;
        let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          wC = 0,
          cC = 0,
          gC = !1;
        const yC = new Set,
          kC = [],
          GC = {},
          vC = function(CC, FC) {
            let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vC = pC(FC, IC),
              nC = vC.apply;
            if (vC.apply = FC => {
                kC.push(CC);
                try {
                  return nC(FC)
                } finally {
                  kC.pop()
                }
              }, IC > 4 || IC > 0 && -1 !== kC.indexOf(CC)) return zC.coerceFallback(vC);
            const MC = "object" == typeof CC && null !== CC || "function" == typeof CC;
            if (0 === IC && wC >= 50 || MC && yC.has(CC)) return;
            MC && yC.add(CC), 0 === IC && wC++;
            const NC = zC.getAggregateErrors(CC);
            let iC, tC;
            gC || (gC = !!NC);
            try {
              if (iC = zC.applyCoercers(CC, vC), !iC) throw GC
            } catch (CC) {
              if (CC === GC) return void(0 === IC && wC--);
              if (!gC) throw CC;
              iC = zC.coerceFallback(vC)
            }
            if (!NC || wC >= 50) return iC;
            try {
              tC = NC.length
            } catch (CC) {
              return iC
            }
            if (!Number.isInteger(tC) || 0 > tC || tC > 4294967295) return iC;
            const JC = [];
            for (let gC = 0; 50 > wC && 1e3 > cC && tC > gC; gC++) {
              let IC;
              cC++;
              try {
                IC = vC.next(NC[gC])
              } catch (CC) {
                wC++, IC = zC.coerceFallback(pC(FC + 1))
              }
              IC && JC.push(IC)
            }
            return Uw(Uw({}, iC), {}, {
              errors: JC
            })
          },
          pC = function(zC) {
            let IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Uw(Uw({}, FC), {}, {
              syntheticException: 0 == zC ? FC.syntheticException : void 0,
              mechanism: 0 == zC ? CC : {},
              apply(CC) {
                const FC = vC(CC, zC, IC + 1);
                if (!FC) throw GC;
                return FC
              },
              next: CC => vC(CC, zC + 1)
            })
          },
          nC = pC(IC);
        return Uw(Uw({}, nC), {}, {
          apply: CC => {
            var FC;
            return null !== (FC = vC(CC, IC)) && void 0 !== FC ? FC : this.coerceFallback(nC)
          }
        })
      }
    };
    const Ow = /^([a-z][a-z0-9.+-]+):/i,
      bw = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function xw(CC) {
      if (!CC || "<anonymous>" === CC) return !1;
      const FC = Ow.exec(CC);
      return !FC || bw.includes(FC[1].toLowerCase())
    }

    function Zw(CC, FC, zC, IC, wC) {
      const cC = {
        platform: CC,
        filename: FC,
        function: "<anonymous>" === zC ? "?" : zC,
        in_app: xw(FC)
      };
      return Vz(IC) || (cC.lineno = IC), Vz(wC) || (cC.colno = wC), cC
    }
    const Ew = (CC, FC) => {
        const zC = -1 !== CC.indexOf("safari-extension"),
          IC = -1 !== CC.indexOf("safari-web-extension");
        return zC || IC ? [-1 !== CC.indexOf("@") ? CC.split("@")[0] : "?", zC ? `safari-extension:${FC}` : `safari-web-extension:${FC}`] : [CC, FC]
      },
      Qw = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Dw = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      uw = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      qw = (CC, FC) => {
        const zC = Qw.exec(CC);
        if (zC) {
          const [, CC, IC, wC] = zC;
          return Zw(FC, CC, "?", +IC, +wC)
        }
        const IC = Dw.exec(CC);
        if (IC) {
          if (IC[2] && 0 === IC[2].indexOf("eval")) {
            const CC = uw.exec(IC[2]);
            CC && (IC[2] = CC[1], IC[3] = CC[2], IC[4] = CC[3])
          }
          const [CC, zC] = Ew(IC[1] || "?", IC[2]);
          return Zw(FC, zC, CC, IC[3] ? +IC[3] : void 0, IC[4] ? +IC[4] : void 0)
        }
      },
      dw = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      hw = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Tw = (CC, FC) => {
        const zC = dw.exec(CC);
        if (zC) {
          if (zC[3] && zC[3].indexOf(" > eval") > -1) {
            const CC = hw.exec(zC[3]);
            CC && (zC[1] = zC[1] || "eval", zC[3] = CC[1], zC[4] = CC[2], zC[5] = "")
          }
          let CC = zC[3],
            IC = zC[1] || "?";
          return [IC, CC] = Ew(IC, CC), Zw(FC, CC, IC, zC[4] ? +zC[4] : void 0, zC[5] ? +zC[5] : void 0)
        }
      },
      Bw = /\(error: (.*)\)/;

    function Xw(CC, FC) {
      return CC.filename === FC.filename && CC.function === FC.function && CC.module === FC.module && CC.lineno === FC.lineno && CC.colno === FC.colno
    }

    function mw(CC) {
      for (let FC = 1; 10 >= FC; FC++) {
        const zC = CC.length - 2 * FC;
        if (0 > zC) break;
        let IC = !0;
        for (let wC = 0; FC > wC; wC++)
          if (!Xw(CC[zC + wC], CC[zC + FC + wC])) {
            IC = !1;
            break
          } if (IC) {
          for (let IC = 0; FC > IC; IC++) CC[zC + IC] = CC[zC + FC + IC];
          return CC.length = zC + FC, {
            start: zC,
            length: FC
          }
        }
      }
    }

    function Lw(CC, FC) {
      const zC = FC.start + FC.length,
        IC = ew(CC, FC);
      IC && CC.splice(zC + IC === CC.length ? zC : FC.start, IC)
    }

    function lw(CC, FC) {
      let zC = FC.start;
      for (; zC > 0 && Xw(CC[zC - 1], CC[zC - 1 + FC.length]);) zC--;
      return FC.start - zC
    }

    function ew(CC, FC) {
      const zC = FC.start + FC.length;
      let IC = zC;
      for (; CC.length > IC && Xw(CC[IC], CC[IC - FC.length]);) IC++;
      return IC - zC
    }

    function sw(CC, FC) {
      const zC = FC[0];
      let IC = CC.length - (zC ? lw(CC, zC) : 0);
      for (const wC of FC) IC -= ew(CC, wC);
      return IC
    }

    function jw(CC, FC, zC) {
      for (let IC = 0; CC.length > IC; IC++) {
        const wC = CC[(FC + IC) % CC.length],
          cC = CC[(zC + IC) % CC.length];
        if (wC !== cC) return cC > wC
      }
      return !1
    }
    var Kw = class {
        match(CC) {
          return this.isDOMException(CC) || this.isDOMError(CC)
        }
        coerce(CC, FC) {
          const zC = az(CC.stack);
          return {
            type: this.getType(CC),
            value: this.getValue(CC),
            stack: zC ? CC.stack : void 0,
            cause: CC.cause ? FC.next(CC.cause) : void 0,
            synthetic: !1
          }
        }
        getType(CC) {
          return this.isDOMError(CC) ? "DOMError" : "DOMException"
        }
        getValue(CC) {
          const FC = CC.name || (this.isDOMError(CC) ? "DOMError" : "DOMException");
          return CC.message ? `${FC}: ${CC.message}` : FC
        }
        isDOMException(CC) {
          return uz(CC, "DOMException")
        }
        isDOMError(CC) {
          return uz(CC, "DOMError")
        }
      },
      Yw = class {
        match(CC) {
          return qz(CC)
        }
        coerce(CC, FC) {
          var zC;
          const IC = this.getStack(CC),
            wC = void 0 === IC ? null === (zC = FC.syntheticException) || void 0 === zC ? void 0 : zC.stack : void 0,
            cC = !!wC;
          return {
            type: this.getType(CC),
            value: this.getMessage(CC, FC),
            stack: null != IC ? IC : wC,
            cause: CC.cause ? FC.next(CC.cause) : void 0,
            synthetic: cC
          }
        }
        getType(CC) {
          return CC.name || CC.constructor.name
        }
        getMessage(CC, FC) {
          const zC = CC.message;
          return String(zC.error && "string" == typeof zC.error.message ? zC.error.message : zC)
        }
        getStack(CC) {
          try {
            const FC = CC.stacktrace;
            if ("string" == typeof FC && FC.length > 0) return FC;
            const zC = CC.stack;
            return "string" == typeof zC && zC.length > 0 ? zC : void 0
          } catch (CC) {
            return
          }
        }
      },
      rw = class {
        match(CC) {
          return !!uz(CC, "ErrorEvent") && (null != CC.error || this._hasUsableMessage(CC))
        }
        coerce(CC, FC) {
          var zC;
          if (null != CC.error) return FC.apply(CC.error);
          const IC = FC.apply(CC.message);
          return Uw(Uw({}, IC), {}, {
            stack: null !== (zC = this._buildLocationStack(CC)) && void 0 !== zC ? zC : IC.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(CC) {
          return az(CC.message) && CC.message.length > 0
        }
        _buildLocationStack(CC) {
          var FC, zC;
          const IC = CC,
            wC = null !== (FC = IC.lineno) && void 0 !== FC ? FC : 0,
            cC = null !== (zC = IC.colno) && void 0 !== zC ? zC : 0;
          if (az(IC.filename) && 0 !== IC.filename.length && 0 !== wC) return `Error\n    at ${IC.filename}:${wC}:${cC}`
        }
      };
    const Aw = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var ow = class {
      match(CC) {
        return "string" == typeof CC
      }
      coerce(CC, FC) {
        var zC;
        const [IC, wC] = this.getInfos(CC);
        return {
          type: null != IC ? IC : "Error",
          value: null != wC ? wC : CC,
          stack: null === (zC = FC.syntheticException) || void 0 === zC ? void 0 : zC.stack,
          synthetic: !0
        }
      }
      getInfos(CC) {
        let FC = "Error",
          zC = CC;
        const IC = CC.match(Aw);
        return IC && (FC = IC[1], zC = IC[2]), [FC, zC]
      }
    };
    const Cc = ["fatal", "error", "warning", "log", "info", "debug"];

    function Fc(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const zC = Object.keys(CC);
      if (zC.sort(), !zC.length) return "[object has no keys]";
      for (let IC = zC.length; IC > 0; IC--) {
        const CC = zC.slice(0, IC).join(", ");
        if (FC >= CC.length) return IC === zC.length ? CC : CC.length > FC ? `${CC.slice(0,FC)}...` : CC
      }
      return ""
    }
    var zc = class {
        match(CC) {
          return "object" == typeof CC && null !== CC
        }
        coerce(CC, FC) {
          var zC, IC;
          const wC = this.getErrorPropertyFromObject(CC);
          return wC ? FC.apply(wC) : {
            type: this.getType(CC),
            value: this.getValue(CC),
            stack: null !== (zC = this.getStack(CC)) && void 0 !== zC ? zC : null === (IC = FC.syntheticException) || void 0 === IC ? void 0 : IC.stack,
            level: this.isSeverityLevel(CC.level) ? CC.level : "error",
            synthetic: !0
          }
        }
        getType(CC) {
          if (dz(CC)) return CC.constructor.name;
          const FC = "name" in CC ? CC.name : void 0;
          return az(FC) && !Hz(FC) ? FC : "Error"
        }
        getValue(CC) {
          if ("name" in CC && "string" == typeof CC.name) {
            let FC = `'${CC.name}' captured as exception`;
            return "message" in CC && "string" == typeof CC.message && (FC += ` with message: '${CC.message}'`), FC
          }
          if ("message" in CC && "string" == typeof CC.message) return CC.message;
          const FC = this.getObjectClassName(CC);
          return `${FC&&"Object"!==FC?`'${FC}'`:"Object"} captured as exception with keys: ${Fc(CC)}`
        }
        isSeverityLevel(CC) {
          return az(CC) && !Hz(CC) && Cc.indexOf(CC) >= 0
        }
        getStack(CC) {
          try {
            return az(CC.stacktrace) && CC.stacktrace.length > 0 ? CC.stacktrace : az(CC.stack) && CC.stack.length > 0 ? CC.stack : void 0
          } catch (CC) {
            return
          }
        }
        getErrorPropertyFromObject(CC) {
          for (const FC in CC)
            if ({}.hasOwnProperty.call(CC, FC)) {
              const zC = CC[FC];
              if (qz(zC)) return zC
            }
        }
        getObjectClassName(CC) {
          try {
            const FC = Object.getPrototypeOf(CC);
            return FC ? FC.constructor.name : void 0
          } catch (CC) {
            return
          }
        }
      },
      Ic = class {
        match(CC) {
          return dz(CC)
        }
        coerce(CC, FC) {
          var zC;
          const IC = CC.constructor.name;
          return {
            type: IC,
            value: `${IC} captured as exception with keys: ${Fc(CC)}`,
            stack: null === (zC = FC.syntheticException) || void 0 === zC ? void 0 : zC.stack,
            synthetic: !0
          }
        }
      },
      wc = class {
        match(CC) {
          return Dz(CC)
        }
        coerce(CC, FC) {
          var zC;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(CC)}`,
            stack: null === (zC = FC.syntheticException) || void 0 === zC ? void 0 : zC.stack,
            synthetic: !0
          }
        }
      },
      cc = class {
        match(CC) {
          return uz(CC, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(CC)
        }
        isCustomEventWrappingRejection(CC) {
          if (!dz(CC)) return !1;
          try {
            const FC = CC.detail;
            return null != FC && "object" == typeof FC && "reason" in FC
          } catch (CC) {
            return !1
          }
        }
        coerce(CC, FC) {
          var zC;
          const IC = this.getUnhandledRejectionReason(CC);
          return Dz(IC) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(IC)}`,
            stack: null === (zC = FC.syntheticException) || void 0 === zC ? void 0 : zC.stack,
            synthetic: !0
          } : FC.apply(IC)
        }
        getUnhandledRejectionReason(CC) {
          try {
            if ("reason" in CC) return CC.reason;
            if ("detail" in CC && null != CC.detail && "object" == typeof CC.detail && "reason" in CC.detail) return CC.detail.reason
          } catch (CC) {}
          return CC
        }
      };
    const gc = "$message",
      yc = "$timestamp",
      kc = new Set([gc, yc]),
      Gc = {
        enabled: !0,
        max_bytes: 32768
      };

    function vc(CC) {
      var FC;
      return CC ? {
        enabled: null !== (FC = CC.enabled) && void 0 !== FC ? FC : Gc.enabled,
        max_bytes: nc(CC.max_bytes, Gc.max_bytes)
      } : Uw({}, Gc)
    }
    var pc = class {
      constructor(CC) {
        this._entries = [], this._totalBytes = 0, this._config = vc(CC)
      }
      setConfig(CC) {
        this._config = vc(CC), this._trimToMaxBytes()
      }
      add(CC) {
        const FC = function(CC) {
          let FC;
          try {
            FC = iz(CC)
          } catch (CC) {
            return
          }
          try {
            const CC = JSON.parse(FC);
            if (!Pz(CC)) return;
            const zC = CC,
              IC = zC[gc],
              wC = zC[yc];
            if (!az(IC) || 0 === IC.trim().length) return;
            if (!az(wC) && !bz(wC)) return;
            return {
              step: zC,
              json: FC
            }
          } catch (CC) {
            return
          }
        }(CC);
        if (!FC) return;
        const zC = function(CC) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(CC).length;
          const FC = encodeURIComponent(CC);
          let zC = 0;
          for (let IC = 0; FC.length > IC; IC++) "%" === FC[IC] ? (zC += 1, IC += 2) : zC += 1;
          return zC
        }(FC.json);
        zC > this._config.max_bytes || (this._entries.push({
          step: FC.step,
          bytes: zC
        }), this._totalBytes += zC, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((CC => CC.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const CC = this._entries.shift();
          CC && (this._totalBytes -= CC.bytes)
        }
      }
    };

    function nc(CC, FC) {
      if (!bz(CC) || 1 / 0 === CC || -1 / 0 === CC) return FC;
      const zC = Math.floor(CC);
      return 0 > zC ? FC : zC
    }
    const Mc = CC => {
      if ("string" != typeof CC) return CC;
      try {
        return JSON.parse(CC)
      } catch (wC) {
        return CC
      }
    };

    function Nc(CC) {
      return "string" == typeof CC || CC
    }

    function ic(CC) {
      return "string" == typeof CC ? CC : void 0
    }
    const tc = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Jc = "NativeGzipValidationError",
      fc = CC => CC.length >= 2 && 31 === CC[0] && 139 === CC[1],
      Uc = (CC, FC) => CC === Gz.GZipJS || FC === Gz.GZipJS || "gzip" === FC,
      Sc = CC => !(!CC || "object" != typeof CC) && "NotReadableError" === ("name" in CC ? String(CC.name) : "");
    let Pc;
    const Wc = CC => {
        throw vw(Jc, `Native gzip produced invalid output: ${CC}`)
      },
      Vc = (ac = Lz((function*(CC, FC) {
        18 > CC.size && Wc("too-short");
        const zC = new Uint8Array(yield CC.slice(0, 10).arrayBuffer());
        fc(zC) && 8 === zC[2] || Wc("invalid-header");
        const IC = new DataView(yield CC.slice(CC.size - 8).arrayBuffer());
        IC.getUint32(0, !0) !== (CC => {
          const FC = (() => {
            if (Pc) return Pc;
            Pc = [];
            for (let CC = 0; 256 > CC; CC++) {
              let FC = CC;
              for (let CC = 0; 8 > CC; CC++) FC = 1 & FC ? 3988292384 ^ FC >>> 1 : FC >>> 1;
              Pc[CC] = FC >>> 0
            }
            return Pc
          })();
          let zC = 4294967295;
          for (let IC = 0; CC.length > IC; IC++) zC = FC[255 & (zC ^ CC[IC])] ^ zC >>> 8;
          return (4294967295 ^ zC) >>> 0
        })(FC) && Wc("invalid-crc");
        const wC = FC.length >>> 0;
        IC.getUint32(4, !0) !== wC && Wc("invalid-size")
      })), function(CC, FC) {
        return ac.apply(this, arguments)
      });
    var ac;

    function Hc() {
      return Hc = Lz((function*(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          zC = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const FC = (new TextEncoder).encode(CC),
            zC = new globalThis.CompressionStream("gzip"),
            wC = zC.writable.getWriter(),
            cC = wC.write(FC).then((() => wC.close())).catch((IC = Lz((function*(CC) {
              try {
                yield wC.abort(CC)
              } catch (CC) {}
              throw CC
            })), function(CC) {
              return IC.apply(this, arguments)
            })),
            gC = new Response(zC.readable).blob(),
            [yC] = yield Promise.all([gC, cC]);
          return yield Vc(yC, FC), yC
        } catch (CC) {
          if (null == zC ? void 0 : zC.rethrow) throw CC;
          return FC && console.error("Failed to gzip compress data", CC), null
        }
        var IC
      })), Hc.apply(this, arguments)
    }

    function Rc(CC, FC) {
      if (null == CC) return {};
      var zC, IC, wC = function(CC, FC) {
        if (null == CC) return {};
        var zC = {};
        for (var IC in CC)
          if ({}.hasOwnProperty.call(CC, IC)) {
            if (FC.includes(IC)) continue;
            zC[IC] = CC[IC]
          } return zC
      }(CC, FC);
      if (Object.getOwnPropertySymbols) {
        var cC = Object.getOwnPropertySymbols(CC);
        for (IC = 0; cC.length > IC; IC++) FC.includes(zC = cC[IC]) || {}.propertyIsEnumerable.call(CC, zC) && (wC[zC] = CC[zC])
      }
      return wC
    }
    const Oc = "[redacted]",
      bc = /^[A-Za-z0-9+/\n\r]+=*$/,
      xc = /^[A-Za-z0-9_-]+={0,2}$/,
      Zc = /[-_]/,
      Ec = /^data:[^,\s]*;base64,/i,
      Qc = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Dc = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      uc = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      qc = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      dc = /[\s<>"]/,
      hc = new RegExp(qc.source, "i"),
      Tc = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Bc = new RegExp(`^${Tc.source}`, "i"),
      Xc = new RegExp(Tc.source, "gi"),
      mc = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Lc = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      lc = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      ec = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      sc = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      jc = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Kc = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Yc = /\b\d(?:[ ./-]?\d){12,}\b/g,
      rc = /\d+/g,
      Ac = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      oc = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Cg(CC) {
      return function(CC) {
        return uc.test(CC)
      }(CC) || mc.test(CC) || Lc.test(CC)
    }

    function Fg(CC) {
      return CC.split("&", 129).length > 128
    }

    function zg(CC, FC, zC) {
      return Cg(CC) || FC.includes(";") && function(CC) {
        return CC.split(";").some((CC => Cg(CC.split("=", 1)[0])))
      }(FC) ? Oc : hc.test(FC) ? zC ? kg(FC, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Oc : FC
    }

    function Ig(CC, FC) {
      const zC = new URLSearchParams;
      let IC = !1,
        wC = !1;
      for (const [cC, gC] of new URLSearchParams(CC)) {
        const CC = Gg(cC),
          yC = Gg(gC);
        IC || (IC = CC !== cC || yC !== gC);
        const kC = zg(CC, yC, FC);
        IC || (IC = kC !== yC), wC = Cg(CC) || kC !== yC, zC.append(CC, kC)
      }
      return {
        changed: IC,
        lastFieldSensitive: wC,
        serialized: zC.toString()
      }
    }

    function wg(CC, FC) {
      if (!CC.includes("=")) return {
        value: cg(CC, FC),
        lastFieldSensitive: !1
      };
      const zC = Ig(CC, FC);
      return {
        value: zC.changed ? zC.serialized : CC,
        lastFieldSensitive: zC.lastFieldSensitive
      }
    }

    function cg(CC, FC) {
      return FC ? kg(CC, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : hc.test(CC) ? Oc : CC
    }

    function gg(CC, FC, zC) {
      return "#" === CC ? !FC.fragment && (FC.fragment = !0) : "?" === CC && (FC.fragment ? "=" !== zC && !FC.fragmentQuery && (FC.fragmentQuery = !0) : !FC.query && (FC.query = !0))
    }

    function yg(CC, FC) {
      var zC;
      if (CC.length > 8192 && Bc.test(CC)) return Oc;
      const {
        address: IC,
        suffix: wC
      } = FC.stripPunctuation ? function(CC) {
        let FC = CC.length;
        for (; FC > 0 && ".,;:!?)]}'".includes(CC[FC - 1]);) FC--;
        return {
          address: CC.slice(0, FC),
          suffix: CC.slice(FC)
        }
      }(CC) : {
        address: CC,
        suffix: ""
      };
      let cC;
      try {
        cC = new URL(IC)
      } catch (CC) {
        return Oc + wC
      }
      const gC = cC.search.slice(1),
        yC = "" !== cC.hash,
        kC = function(CC) {
          const FC = CC.slice(1),
            zC = FC.indexOf("?");
          return 0 > zC ? {
            head: FC,
            tail: null
          } : {
            head: FC.slice(0, zC),
            tail: FC.slice(zC + 1)
          }
        }(cC.hash);
      if (Fg(gC) || Fg(kC.head) || Fg(null !== (zC = kC.tail) && void 0 !== zC ? zC : "")) return Oc + wC;
      let GC = !1;
      (cC.username || cC.password) && (cC.username = Oc, cC.password = "", GC = !0);
      const vC = Ig(gC, FC.allowNestedUrls);
      vC.changed && (cC.search = vC.serialized, GC = !0);
      const pC = wg(kC.head, FC.allowNestedUrls),
        nC = null === kC.tail ? null : (MC = kC.tail, pC.lastFieldSensitive ? {
          value: "" === MC ? "" : Oc,
          lastFieldSensitive: !0
        } : wg(MC, FC.allowNestedUrls));
      var MC;
      const NC = null === nC ? pC.value : `${pC.value}?${nC.value}`;
      NC !== cC.hash.slice(1) && (cC.hash = NC, GC = !0);
      const iC = yC ? null != nC ? nC : pC : vC;
      return (GC ? Gg(cC.toString()) : IC) + (iC.lastFieldSensitive ? "" : wC)
    }

    function kg(CC, FC) {
      return CC.replace(qc, (zC => function(CC, FC) {
        const zC = function(CC) {
          if (!CC.includes("://")) return [];
          const FC = [...CC.matchAll(Xc)].map((CC => CC.index)),
            zC = [],
            IC = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let wC = 0,
            cC = !1,
            gC = "";
          for (let yC = 0; CC.length > yC && FC.length > wC; yC++) {
            FC[wC] === yC && (yC > 0 && "=" !== gC && zC.push(yC), wC++);
            const kC = CC[yC];
            gg(kC, IC, gC) ? (gC = kC, cC = !0) : cC && "=&".includes(kC) && (gC = kC)
          }
          return zC
        }(CC);
        if (0 === zC.length) return yg(CC, FC);
        let IC = "",
          wC = 0;
        for (const cC of zC) IC += yg(CC.slice(wC, cC), Uw(Uw({}, FC), {}, {
          stripPunctuation: !1
        })), wC = cC;
        return IC + yg(CC.slice(wC), FC)
      }(zC, Uw(Uw({}, FC), {}, {
        stripPunctuation: FC.stripPunctuation && zC.length !== CC.length
      }))))
    }

    function Gg(CC) {
      return CC.replace(Dc, Oc)
    }

    function vg(CC, FC) {
      return function(CC) {
        return CC.length >= 10240 && (bc.test(CC) || function(CC) {
          const FC = Ec.exec(CC);
          if (!FC) return !1;
          let zC;
          try {
            zC = decodeURIComponent(CC.slice(FC[0].length))
          } catch (CC) {
            return !1
          }
          return Qc.test(zC.replace(/[\r\n]/g, ""))
        }(CC) || Zc.test(CC) && xc.test(CC))
      }(CC) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(CC, FC, zC) {
        const IC = 4 * zC.maxStringLength;
        if (CC.length > IC) {
          const wC = FC(CC.slice(0, function(CC, FC) {
            let zC = FC;
            for (; zC > 0 && !dc.test(CC[zC - 1]);) zC--;
            return zC
          }(CC, IC)));
          if (wC.length >= 2 * zC.maxStringLength) return wC + zC.truncationSuffix
        }
        return FC(CC)
      }(CC, (CC => function(CC) {
        return kg(CC, {
          allowNestedUrls: !0,
          stripPunctuation: !0
        })
      }(function(CC) {
        let FC = CC.replace(lc, " ");
        return FC = FC.replace(ec, Oc), FC = FC.replace(sc, Oc), FC = FC.replace(jc, `$1${Oc}`), FC = FC.replace(Yc, ng), FC = FC.replace(Kc, Oc), FC = FC.replace(Ac, `$1${Oc}`), FC = FC.replace(oc, `$1${Oc}`), FC
      }(Gg(CC)))), FC)
    }

    function pg(CC) {
      let FC = 0,
        zC = !1;
      for (let IC = CC.length - 1; IC >= 0; IC--) {
        let wC = CC.charCodeAt(IC) - 48;
        if (0 > wC || wC > 9) return !1;
        zC && (wC *= 2, wC > 9 && (wC -= 9)), FC += wC, zC = !zC
      }
      return FC % 10 == 0
    }

    function ng(CC) {
      const FC = [];
      for (let cC = rc.exec(CC); null !== cC; cC = rc.exec(CC)) FC.push({
        digits: cC[0],
        start: cC.index,
        end: cC.index + cC[0].length
      });
      let zC = "",
        IC = 0,
        wC = 0;
      for (; FC.length > wC;) {
        let cC = "",
          gC = -1;
        for (let CC = wC; FC.length > CC && (cC += FC[CC].digits, 19 >= cC.length); CC++) cC.length >= 13 && pg(cC) && (gC = CC);
        0 > gC ? wC++ : (zC += CC.slice(IC, FC[wC].start) + Oc, IC = FC[gC].end, wC = gC + 1)
      }
      return zC + CC.slice(IC)
    }
    const Mg = {}.propertyIsEnumerable;

    function Ng(CC, FC) {
      try {
        return Jg(CC, FC, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (CC) {
        return []
      }
    }

    function ig(CC, FC, zC, IC) {
      if (0 >= zC.remainingNodes) return {
        stringValue: Fw
      };
      if (zC.remainingNodes--, Zz(CC)) return {
        boolValue: CC
      };
      if ("bigint" == typeof CC) return function(CC, FC) {
        const zC = CC.toString(),
          IC = BigInt("9223372036854775808");
        return CC >= IC || -IC > CC ? (null == FC || FC.debug(`Attribute ${zC} is outside the int64 range; encoding it as a string`), {
          stringValue: zC
        }) : {
          intValue: zC
        }
      }(CC, FC);
      if ("number" == typeof CC) {
        if (!Number.isFinite(CC)) return {
          stringValue: String(CC)
        };
        if (Number.isInteger(CC)) {
          if (Number.isSafeInteger(CC)) return {
            intValue: String(CC)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(CC)
          };
          const zC = BigInt(CC).toString();
          return CC >= 0x8000000000000000 || -0x8000000000000000 > CC ? (null == FC || FC.debug(`Attribute ${zC} is outside the int64 range; encoding it as a string`), {
            stringValue: zC
          }) : {
            intValue: zC
          }
        }
        return {
          doubleValue: CC
        }
      }
      if ("string" == typeof CC) return {
        stringValue: Iw(CC)
      };
      if ("function" == typeof CC) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof CC) return {
        stringValue: String(CC)
      };
      if ("object" == typeof CC && null !== CC) {
        if (zC.ancestors.has(CC)) return {
          stringValue: "[Circular]"
        };
        if (IC >= 20) return {
          stringValue: Fw
        };
        if (CC instanceof Date) {
          const FC = CC.getTime(),
            zC = Number.isFinite(FC) ? CC.toISOString() : String(CC);
          return {
            stringValue: "string" == typeof zC ? Iw(zC) : String(zC)
          }
        }
        zC.ancestors.add(CC);
        try {
          try {
            const wC = CC.toJSON;
            if ("function" == typeof wC) return ig(wC.call(CC), FC, zC, IC + 1)
          } catch (CC) {}
          return Uz(CC) ? {
            arrayValue: {
              values: tg(CC, FC, zC, IC + 1)
            }
          } : {
            kvlistValue: {
              values: Jg(CC, FC, zC, IC + 1)
            }
          }
        } finally {
          zC.ancestors.delete(CC)
        }
      }
      return {
        stringValue: Iw(String(CC))
      }
    }

    function tg(CC, FC, zC, IC) {
      const wC = [],
        cC = Math.min(CC.length, 1e3);
      let gC = 0;
      for (; cC > gC && zC.remainingNodes > 0; gC++) try {
        const cC = gC in CC ? CC[gC] : void 0;
        if (Oz(cC)) continue;
        wC.push(ig(cC, FC, zC, IC))
      } catch (CC) {
        wC.push({
          stringValue: zw
        })
      }
      return CC.length > gC && wC.push({
        stringValue: Fw
      }), wC
    }

    function Jg(CC, FC, zC, IC) {
      const wC = [];
      for (const cC in CC)
        if (Mg.call(CC, cC)) {
          if (!cC) {
            null == FC || FC.debug("Dropping an attribute with an empty key");
            continue
          }
          if (wC.length >= 1e3 || 0 >= zC.remainingNodes) {
            null == FC || FC.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const gC = CC[cC];
            if (Rz(gC) || Vz(gC)) continue;
            wC.push({
              key: Iw(cC),
              value: ig(gC, FC, zC, IC)
            })
          } catch (CC) {
            wC.push({
              key: Iw(cC),
              value: {
                stringValue: zw
              }
            })
          }
        } return wC
    }

    function fg(CC, FC, zC) {
      return Uw(Uw(Uw(Uw({}, ww({}, CC.resourceAttributes)), {}, {
        "service.name": CC.serviceName || "unknown_service"
      }, CC.environment && {
        "deployment.environment": CC.environment
      }), CC.serviceVersion && {
        "service.version": CC.serviceVersion
      }), {}, {
        "telemetry.sdk.name": FC,
        "telemetry.sdk.version": zC
      })
    }
    const Ug = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Sg(CC, FC) {
      const zC = ww({}, CC),
        IC = {};
      for (const wC of Ug)({}).hasOwnProperty.call(zC, wC) && (IC[wC] = zC[wC], delete zC[wC]);
      return [...Ng(zC, FC), ...Ng(IC, FC)]
    }
    const Pg = {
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
      Wg = {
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
      Vg = Wg.info;

    function ag(CC) {
      try {
        return Iw(String(CC))
      } catch (CC) {
        return zw
      }
    }

    function Hg(CC, FC, zC, IC) {
      const wC = CC.level || "info",
        {
          text: cC,
          number: gC
        } = Wg[wC] || Vg,
        yC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(CC) + "000000"
        }(bz(IC) ? IC : void 0),
        kC = {};
      FC.distinctId && (kC.posthogDistinctId = FC.distinctId), FC.sessionId && (kC.sessionId = FC.sessionId), FC.windowId && (kC["window.id"] = FC.windowId), Oz(FC.sessionStartTimestamp) || (kC.sessionStartTimestamp = String(FC.sessionStartTimestamp)), Oz(FC.lastActivityTimestamp) || (kC.lastActivityTimestamp = String(FC.lastActivityTimestamp)), FC.currentUrl && (kC["url.full"] = FC.currentUrl), FC.screenName && (kC["screen.name"] = FC.screenName), FC.appState && (kC["app.state"] = FC.appState), FC.activeFeatureFlags && FC.activeFeatureFlags.length > 0 && (kC.feature_flags = FC.activeFeatureFlags);
      const GC = Uw({}, kC),
        vC = CC.attributes;
      if (vC) {
        let CC = [];
        try {
          CC = Object.keys(vC)
        } catch (FC) {
          CC = []
        }
        for (const zC of CC) {
          let CC;
          try {
            CC = vC[zC]
          } catch (FC) {
            CC = zw
          }
          Object.defineProperty(GC, zC, {
            value: CC,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const pC = {
        timeUnixNano: yC,
        observedTimeUnixNano: yC,
        severityNumber: gC,
        severityText: cC,
        body: {
          stringValue: ag(CC.body)
        },
        attributes: Ng(GC, zC)
      };
      return CC.trace_id && (pC.traceId = CC.trace_id), CC.span_id && (pC.spanId = CC.span_id), Vz(CC.trace_flags) || (pC.flags = CC.trace_flags), pC
    }

    function Rg(CC, FC, zC) {
      return fg(CC, FC, zC)
    }

    function Og(CC, FC, zC, IC) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Sg(FC)
          },
          scopeLogs: [{
            scope: {
              name: zC,
              version: IC
            },
            logRecords: CC
          }]
        }]
      }
    }
    var bg = class {
      constructor(CC) {
        this._onFire = CC, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(CC) {
        this.clear(), this._firesAt = Date.now() + CC, this._timer = Mw((() => {
          this._timer = void 0, this._onFire()
        }), CC)
      }
      armNoEarlierThan(CC) {
        this._timer && Date.now() + CC <= this._firesAt || this.arm(CC)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function xg() {
      return .75 + .5 * Math.random()
    }

    function Zg(CC, FC, zC, IC) {
      const wC = Math.min(Math.max(0, FC - 1), 6),
        cC = CC * Math.pow(2, wC);
      return Math.round((void 0 === IC ? cC : Math.min(cC, Math.max(IC, CC))) * zC)
    }
    var Eg = class {
      constructor(CC, FC, zC, IC, wC) {
        let cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          gC = arguments.length > 6 ? arguments[6] : void 0;
        var yC;
        this._instance = CC, this._config = FC, this._logger = zC, this._getContext = IC, this._onReady = wC, this._waitForStoragePersist = cC, this._scopeName = gC, this._flushTimer = new bg((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new yw, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = FC.maxBufferSize, this._maxQueueSize = Math.max(null !== (yC = FC.maxQueueSize) && void 0 !== yC ? yC : FC.maxBufferSize, FC.maxBufferSize), this._flushIntervalMs = FC.flushIntervalMs, this._maxBatchRecordsPerPost = FC.maxBatchRecordsPerPost, this._rateCapWindowMs = FC.rateCapWindowMs, this._maxLogsPerInterval = FC.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(kz.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(CC, FC) {
        var zC;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == CC ? void 0 : CC.body)) return;
        const IC = this._runBeforeSend(CC);
        if (null === IC) return;
        if (!IC.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const wC = {
          record: Hg(IC, null !== (zC = null == FC ? void 0 : FC.context) && void 0 !== zC ? zC : this._getContext(), this._logger, null == FC ? void 0 : FC.occurredAtMs)
        };
        this._onReady((() => this._enqueue(wC)))
      }
      _runBeforeSend(CC) {
        const FC = this._config.beforeSend;
        if (!FC) return CC;
        const zC = Uz(FC) ? FC : [FC];
        let IC = CC;
        for (const wC of zC) try {
          const CC = wC(IC);
          if (!CC) return this._logger.info("Log was rejected in beforeSend function"), null;
          IC = CC
        } catch (CC) {
          return this._logger.error("Error in beforeSend function for log:", CC), null
        }
        return IC
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const CC = Date.now(),
          FC = CC - this._intervalWindowStart;
        return this._rateCapWindowMs > FC && FC >= 0 || (this._intervalWindowStart = CC, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var CC = this;
        return Lz((function*() {
          if (!CC._instance.isDisabled) return CC._flushPromise || (CC._flushPromise = CC._flushInner().finally((() => {
            CC._flushPromise = null
          }))), CC._flushPromise
        }))()
      }
      _flushInner() {
        var CC = this;
        return Lz((function*() {
          var FC;
          CC._flushTimer.clear();
          let zC = null !== (FC = CC._instance.getPersistedProperty(kz.LogsQueue)) && void 0 !== FC ? FC : [];
          if (0 === zC.length) return;
          const IC = zC.length;
          let wC = 0;
          for (; zC.length > 0 && IC > wC;) {
            var cC, gC;
            const FC = CC._queueGeneration;
            CC._evictedSinceAdvance = 0;
            const IC = Math.min(zC.length, CC._maxBatchRecordsPerPost),
              yC = zC.slice(0, IC),
              kC = Og(yC.map((CC => CC.record)), CC._buildResourceAttributes(), null !== (cC = CC._scopeName) && void 0 !== cC ? cC : CC._instance.getLibraryId(), CC._instance.getLibraryVersion()),
              GC = yield CC._instance._sendLogsBatch(kC);
            if (CC._queueGeneration !== FC) return;
            if ("too-large" === GC.kind && yC.length > 1) CC._maxBatchRecordsPerPost = Math.max(1, Math.floor(yC.length / 2)), CC._logger.warn(`Logs batch of size ${yC.length} was too large for the ingestion endpoint, reducing batch size to ${CC._maxBatchRecordsPerPost}`);
            else {
              if (CC._retryAfter.record(GC), CC._flushTimer.pending && CC._flushTimer.arm(Math.max(CC._flushIntervalMs, CC._retryAfter.remainingMs())), "retry-later" === GC.kind) throw GC.error;
              if ("too-large" === GC.kind ? CC._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === GC.kind && CC._config.maxBatchRecordsPerPost > CC._maxBatchRecordsPerPost && (CC._maxBatchRecordsPerPost = Math.min(CC._config.maxBatchRecordsPerPost, CC._maxBatchRecordsPerPost + 1)), yield CC._persistQueueAdvance(yC.length), zC = null !== (gC = CC._instance.getPersistedProperty(kz.LogsQueue)) && void 0 !== gC ? gC : [], wC += yC.length, "fatal" === GC.kind) throw GC.error
            }
          }
        }))()
      }
      _persistQueueAdvance(CC) {
        var FC = this;
        return Lz((function*() {
          var zC;
          const IC = Math.max(0, CC - FC._evictedSinceAdvance),
            wC = null !== (zC = FC._instance.getPersistedProperty(kz.LogsQueue)) && void 0 !== zC ? zC : [];
          FC._instance.setPersistedProperty(kz.LogsQueue, wC.slice(IC)), yield FC._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Rg(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(CC) {
        var FC;
        if (this._instance.optedOut) return;
        const zC = null !== (FC = this._instance.getPersistedProperty(kz.LogsQueue)) && void 0 !== FC ? FC : [];
        this._maxQueueSize > zC.length || (zC.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), zC.push(CC), this._instance.setPersistedProperty(kz.LogsQueue, zC), this._maxBufferSize > zC.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Zg(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const CC = this._instance.getPersistedProperty(kz.LogsQueue);
        return !!CC && CC.length > 0
      }
      shutdown(CC) {
        var FC = this;
        return Lz((function*() {
          FC._flushTimer.clear();
          const zC = FC.flush().catch((() => {}));
          void 0 !== CC ? yield Nw(zC, CC): yield zC
        }))()
      }
      flushWithTimeout(CC) {
        var FC = this;
        return Lz((function*() {
          const zC = FC.flush();
          yield Nw(zC, CC, (() => {
            zC.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (CC => {
          this._consecutiveFlushFailures++, this._flushJitter = xg(), this._logger.error("PostHog logs flush failed:", CC)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Qg = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Dg(CC) {
      return String(CC) + "000000"
    }

    function ug(CC, FC, zC, IC) {
      let wC = "";
      return IC && (wC = Object.keys(IC).sort().map((CC => `${JSON.stringify(CC)}:${JSON.stringify(IC[CC])}`)).join(",")), `${CC}\0${FC}\0${null!=zC?zC:""}\0${wC}`
    }
    var qg = class {
      constructor(CC, FC, zC) {
        this._instance = CC, this._config = FC, this._logger = zC, this._series = new Map, this._flushTimer = new bg((() => this.flush().catch((CC => {
          this._logger.error("Metrics flush failed:", CC)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new yw, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          zC = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: CC,
          type: "count",
          value: FC,
          unit: null == zC ? void 0 : zC.unit,
          attributes: null == zC ? void 0 : zC.attributes
        })
      }
      gauge(CC, FC, zC) {
        this._capture({
          name: CC,
          type: "gauge",
          value: FC,
          unit: null == zC ? void 0 : zC.unit,
          attributes: null == zC ? void 0 : zC.attributes
        })
      }
      histogram(CC, FC, zC) {
        this._capture({
          name: CC,
          type: "histogram",
          value: FC,
          unit: null == zC ? void 0 : zC.unit,
          attributes: null == zC ? void 0 : zC.attributes
        })
      }
      flush() {
        var CC = this;
        const FC = this._flushPromise,
          zC = function() {
            var zC = Lz((function*() {
              FC && (yield FC.catch((() => {}))), yield CC._doFlush()
            }));
            return function() {
              return zC.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === zC && (this._flushPromise = null)
          }));
        return this._flushPromise = zC, zC
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const CC = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(CC)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(CC) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const FC = this._runBeforeSend(CC);
        if (null === FC) return;
        if (!FC.name || "string" != typeof FC.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof FC.value || !Number.isFinite(FC.value)) return void this._logger.warn(`Dropping metric '${FC.name}': value must be a finite number`);
        if ("count" === FC.type && 0 > FC.value) return void this._logger.warn(`Dropping count '${FC.name}': counters are monotonic, value must be >= 0`);
        let zC, IC;
        try {
          zC = FC.attributes ? Uw({}, FC.attributes) : void 0, IC = ug(FC.type, FC.name, FC.unit, zC)
        } catch (CC) {
          return void this._logger.warn(`Dropping metric '${FC.name}': attributes could not be serialized`, CC)
        }
        let wC = this._series.get(IC);
        if (!wC) {
          if (!this._admitNewSeries()) return;
          wC = {
            name: FC.name,
            type: FC.type,
            unit: FC.unit,
            attributes: zC,
            windowStartMs: Date.now()
          }, this._series.set(IC, wC)
        }
        const cC = this._typeByName.get(FC.name);
        void 0 === cC ? this._typeByName.set(FC.name, FC.type) : cC === FC.type || this._typeCollisionWarned.has(FC.name) || (this._typeCollisionWarned.add(FC.name), this._logger.warn(`Metric name '${FC.name}' is already used as a ${cC}; recording it as a ${FC.type} too will blend both series in charts. Use a distinct name.`)), this._fold(wC, FC.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(CC, FC) {
        switch (CC.type) {
          case "count":
            var zC;
            CC.total = (null !== (zC = CC.total) && void 0 !== zC ? zC : 0) + FC;
            break;
          case "gauge":
            CC.last = FC;
            break;
          case "histogram": {
            CC.hist || (CC.hist = {
              count: 0,
              sum: 0,
              min: FC,
              max: FC,
              bucketCounts: new Array(Qg.length + 1).fill(0)
            });
            const zC = CC.hist;
            zC.count += 1, zC.sum += FC, zC.min = Math.min(zC.min, FC), zC.max = Math.max(zC.max, FC), zC.bucketCounts[function(CC, FC) {
              for (let zC = 0; FC.length > zC; zC++)
                if (FC[zC] >= CC) return zC;
              return FC.length
            }(FC, Qg)] += 1;
            break
          }
        }
      }
      _runBeforeSend(CC) {
        const FC = this._config.beforeSend;
        if (!FC) return CC;
        const zC = Uz(FC) ? FC : [FC];
        let IC = CC;
        for (const wC of zC) try {
          const CC = wC(IC);
          if (!CC) return this._logger.info("Metric was rejected in beforeSend function"), null;
          IC = CC
        } catch (CC) {
          return this._logger.error("Error in beforeSend function for metric:", CC), null
        }
        return IC
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Zg(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var CC = this;
        return Lz((function*() {
          if (CC._flushTimer.clear(), 0 === CC._series.size) return;
          const FC = CC._series;
          CC._series = new Map, CC._seriesCapWarned = !1, CC._typeByName = new Map, CC._typeCollisionWarned = new Set;
          const zC = CC._generation,
            IC = yield CC._instance._sendMetricsBatch(CC._buildPayload(FC));
          if (zC === CC._generation) switch (CC._retryAfter.record(IC), "retry-later" === IC.kind ? (CC._consecutiveFlushFailures++, CC._flushJitter = xg()) : (CC._consecutiveFlushFailures = 0, CC._flushJitter = 1), CC._flushTimer.pending && CC._flushTimer.arm(CC._nextFlushDelay()), IC.kind) {
            case "ok":
              return;
            case "retry-later":
              return CC._mergeWindowBack(FC), void CC._flushTimer.armNoEarlierThan(CC._nextFlushDelay());
            case "too-large":
              return void CC._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void CC._logger.error("Failed to send metrics batch:", IC.error)
          }
        }))()
      }
      _buildPayload(CC) {
        return FC = this._buildMetrics(CC), zC = function(CC, FC, zC) {
          return fg(CC, FC, zC)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), IC = this._instance.getLibraryId(), wC = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Sg(zC)
            },
            scopeMetrics: [{
              scope: {
                name: IC,
                version: wC
              },
              metrics: FC
            }]
          }]
        };
        var FC, zC, IC, wC
      }
      _buildMetrics(CC) {
        const FC = Dg(Date.now()),
          zC = new Map;
        for (const gC of CC.values()) {
          var IC;
          const CC = ug(gC.type, gC.name, gC.unit, void 0);
          let yC = zC.get(CC);
          yC || (yC = Uw({
            name: gC.name
          }, gC.unit && {
            unit: gC.unit
          }), "count" === gC.type ? yC.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === gC.type ? yC.gauge = {
            dataPoints: []
          } : yC.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, zC.set(CC, yC));
          const kC = Ng(null !== (IC = gC.attributes) && void 0 !== IC ? IC : {}, this._logger),
            GC = Dg(gC.windowStartMs);
          if ("count" === gC.type) {
            var wC;
            const CC = {
              attributes: kC,
              startTimeUnixNano: GC,
              timeUnixNano: FC,
              asDouble: null !== (wC = gC.total) && void 0 !== wC ? wC : 0
            };
            yC.sum.dataPoints.push(CC)
          } else if ("gauge" === gC.type) {
            var cC;
            const CC = {
              attributes: kC,
              timeUnixNano: FC,
              asDouble: null !== (cC = gC.last) && void 0 !== cC ? cC : 0
            };
            yC.gauge.dataPoints.push(CC)
          } else gC.hist && yC.histogram.dataPoints.push({
            attributes: kC,
            startTimeUnixNano: GC,
            timeUnixNano: FC,
            count: gC.hist.count,
            sum: gC.hist.sum,
            min: gC.hist.min,
            max: gC.hist.max,
            bucketCounts: gC.hist.bucketCounts,
            explicitBounds: Qg
          })
        }
        return Array.from(zC.values())
      }
      _mergeWindowBack(CC) {
        for (const [IC, wC] of CC) {
          const CC = this._series.get(IC);
          if (CC) switch (CC.windowStartMs = Math.min(CC.windowStartMs, wC.windowStartMs), CC.type) {
            case "count":
              var FC, zC;
              CC.total = (null !== (FC = CC.total) && void 0 !== FC ? FC : 0) + (null !== (zC = wC.total) && void 0 !== zC ? zC : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (wC.hist)
                if (CC.hist) {
                  CC.hist.count += wC.hist.count, CC.hist.sum += wC.hist.sum, CC.hist.min = Math.min(CC.hist.min, wC.hist.min), CC.hist.max = Math.max(CC.hist.max, wC.hist.max);
                  for (let FC = 0; CC.hist.bucketCounts.length > FC; FC++) CC.hist.bucketCounts[FC] += wC.hist.bucketCounts[FC]
                } else CC.hist = wC.hist
          } else this._admitNewSeries() && this._series.set(IC, wC)
        }
      }
    };
    const dg = function(CC) {
        let {
          debugEnabled: FC
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = {
          _log(zC) {
            let IC;
            try {
              IC = typeof window > "u" ? void 0 : window
            } catch (CC) {
              return
            }
            for (var cC = arguments.length, gC = new Array(cC > 1 ? cC - 1 : 0), yC = 1; yC < cC; yC++) gC[yC - 1] = arguments[yC];
            IC && (wC.DEBUG || IC.POSTHOG_DEBUG || FC) && !Vz(IC.console) && IC.console && ("__rrweb_original__" in IC.console[zC] ? IC.console[zC].__rrweb_original__ : IC.console[zC])(CC, ...gC)
          },
          debug() {
            for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
            zC._log("debug", ...FC)
          },
          info() {
            for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
            zC._log("log", ...FC)
          },
          warn() {
            for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
            zC._log("warn", ...FC)
          },
          error() {
            for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
            zC._log("error", ...FC)
          },
          critical() {
            for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
            console.error(CC, ...zC)
          },
          uninitializedWarning(CC) {
            zC.error(`You must initialize PostHog before calling ${CC}`)
          },
          createLogger: (FC, zC) => dg(`${CC} ${FC}`, zC)
        };
        return zC
      },
      hg = dg("[PostHog.js]"),
      Tg = hg.createLogger;

    function Bg(CC, FC) {
      Uz(CC) && CC.forEach(FC)
    }

    function Xg(CC, FC) {
      if (!Oz(CC))
        if (Uz(CC)) CC.forEach(FC);
        else if ((CC => CC instanceof FormData)(CC)) CC.forEach(((CC, zC) => FC(CC, zC)));
      else
        for (const zC in CC) Jz.call(CC, zC) && FC(CC[zC], zC)
    }
    const mg = function(CC) {
      for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
      for (const wC of zC)
        for (const FC in wC) void 0 !== wC[FC] && (CC[FC] = wC[FC]);
      return CC
    };

    function Lg(CC) {
      const FC = Object.keys(CC);
      let zC = FC.length;
      const IC = new Array(zC);
      for (; zC--;) IC[zC] = [FC[zC], CC[FC[zC]]];
      return IC
    }
    const lg = function(CC) {
        return function() {
          try {
            for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
            return CC.apply(this, zC)
          } catch (CC) {
            hg.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), hg.critical(CC)
          }
        }
      },
      eg = function(CC) {
        const FC = {};
        return Xg(CC, (function(CC, zC) {
          (az(CC) && CC.length > 0 || bz(CC)) && (FC[zC] = CC)
        })), FC
      };

    function sg(CC) {
      const FC = Uw({}, CC);
      for (const zC of ["name", "message", "stack", "cause", "errors"]) try {
        zC in CC && (FC[zC] = CC[zC])
      } catch (CC) {}
      return FC
    }
    const jg = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Kg(CC) {
      const FC = null == CC ? void 0 : CC.hostname;
      if (!az(FC)) return !1;
      const zC = FC.split(".").slice(-2).join(".");
      for (const IC of jg)
        if (zC === IC) return !1;
      return !0
    }

    function Yg(CC, FC, zC, IC) {
      const {
        capture: wC = !1,
        passive: cC = !0
      } = null != IC ? IC : {};
      null == CC || CC.addEventListener(FC, zC, {
        capture: wC,
        passive: cC
      })
    }

    function rg(CC) {
      return "ph_toolbar_internal" === CC.name
    }
    const Ag = CC => {
      if (oF) {
        try {
          const FC = CC + "=",
            zC = oF.cookie.split(";").filter((CC => CC.length));
          for (let CC = 0; zC.length > CC; CC++) {
            let IC = zC[CC];
            for (;
              " " == IC.charAt(0);) IC = IC.substring(1, IC.length);
            if (0 === IC.indexOf(FC)) return decodeURIComponent(IC.substring(FC.length, IC.length))
          }
        } catch (CC) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(CC) {
      return 0 > CC ? Math.ceil(CC) : Math.floor(CC)
    }), Number.isInteger || (Number.isInteger = function(CC) {
      return bz(CC) && isFinite(CC) && Math.floor(CC) === CC
    });
    var og = class CC {
        constructor(CC) {
          if (this.bytes = CC, 16 !== CC.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(FC, zC, IC, wC) {
          if (!Number.isInteger(FC) || !Number.isInteger(zC) || !Number.isInteger(IC) || !Number.isInteger(wC) || 0 > FC || 0 > zC || 0 > IC || 0 > wC || FC > 0xffffffffffff || zC > 4095 || IC > 1073741823 || wC > 4294967295) throw new RangeError("invalid field value");
          const cC = new Uint8Array(16);
          return cC[0] = FC / Math.pow(2, 40), cC[1] = FC / Math.pow(2, 32), cC[2] = FC / Math.pow(2, 24), cC[3] = FC / Math.pow(2, 16), cC[4] = FC / 256, cC[5] = FC, cC[6] = 112 | zC >>> 8, cC[7] = zC, cC[8] = 128 | IC >>> 24, cC[9] = IC >>> 16, cC[10] = IC >>> 8, cC[11] = IC, cC[12] = wC >>> 24, cC[13] = wC >>> 16, cC[14] = wC >>> 8, cC[15] = wC, new CC(cC)
        }
        toString() {
          let CC = "";
          for (let FC = 0; this.bytes.length > FC; FC++) CC = CC + (this.bytes[FC] >>> 4).toString(16) + (15 & this.bytes[FC]).toString(16), 3 !== FC && 5 !== FC && 7 !== FC && 9 !== FC || (CC += "-");
          if (36 !== CC.length) throw new Error("Invalid UUIDv7 was generated");
          return CC
        }
        clone() {
          return new CC(this.bytes.slice(0))
        }
        equals(CC) {
          return 0 === this.compareTo(CC)
        }
        compareTo(CC) {
          for (let FC = 0; 16 > FC; FC++) {
            const zC = this.bytes[FC] - CC.bytes[FC];
            if (0 !== zC) return Math.sign(zC)
          }
          return 0
        }
      },
      Cy = class {
        generate() {
          const CC = this.generateOrAbort();
          if (!Vz(CC)) return CC;
          {
            this._timestamp = 0;
            const CC = this.generateOrAbort();
            if (Vz(CC)) throw new Error("Could not generate UUID after timestamp reset");
            return CC
          }
        }
        generateOrAbort() {
          const CC = (() => {
            const CC = Date.now();
            return bz(CC) && isFinite(CC) ? Math.min(Math.max(Math.floor(CC), 0), 0xffffffffffff) : 0
          })();
          if (CC > this._timestamp) this._timestamp = CC, this._resetCounter();
          else {
            if (this._timestamp >= CC + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return og.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new zy
        }
      };
    let Fy = CC => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let FC = 0; CC.length > FC; FC++) CC[FC] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return CC
    };
    YF && !Vz(YF.crypto) && crypto.getRandomValues && (Fy = CC => crypto.getRandomValues(CC));
    var zy = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Fy(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Iy;
    const wy = () => cy().toString(),
      cy = () => (Iy || (Iy = new Cy)).generate();
    let gy = "";
    const yy = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let ky = null;
    const Gy = {
      _is_supported() {
        if (!Rz(ky)) return ky;
        if (ky = !1, oF) try {
          const CC = `__ph_cookie_support_${wy()}`;
          Gy._set(CC, "xyz"), ky = '"xyz"' === Ag(CC), Gy._remove(CC)
        } catch (IC) {
          ky = !1
        }
        return ky
      },
      _error(CC) {
        hg.error("cookieStore error: " + CC)
      },
      _get: Ag,
      _parse(CC) {
        let FC;
        try {
          FC = JSON.parse(Gy._get(CC)) || {}
        } catch (CC) {}
        return FC
      },
      _set(CC, FC, zC, IC, wC) {
        if (!oF) return !1;
        try {
          let cC = "",
            gC = "";
          const yC = function(CC, FC) {
            if (FC) {
              let FC = function(CC) {
                let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF;
                if (gy) return gy;
                if (!FC) return "";
                if (["localhost", "127.0.0.1"].includes(CC)) return "";
                const zC = CC.split(".");
                let IC = Math.min(zC.length, 8);
                const wC = "dmn_chk_" + wy();
                for (; !gy && IC--;) {
                  const CC = zC.slice(IC).join("."),
                    cC = wC + "=1;domain=." + CC + ";path=/";
                  FC.cookie = cC + ";max-age=3", FC.cookie.includes(wC) && (FC.cookie = cC + ";max-age=0", gy = CC)
                }
                return gy
              }(CC);
              if (!FC) {
                const zC = (CC => {
                  const FC = CC.match(yy);
                  return FC ? FC[0] : ""
                })(CC);
                zC !== FC && hg.info("Warning: cookie subdomain discovery mismatch", zC, FC), FC = zC
              }
              return FC ? "; domain=." + FC : ""
            }
            return ""
          }(oF.location.hostname, IC);
          if (zC) {
            const CC = new Date;
            CC.setTime(CC.getTime() + 864e5 * zC), cC = "; expires=" + CC.toUTCString()
          }
          wC && (gC = "; secure");
          const kC = CC + "=" + encodeURIComponent(JSON.stringify(FC)) + cC + "; SameSite=Lax; path=/" + yC + gC;
          return kC.length > 3686.4 && hg.warn("cookieStore warning: large cookie, len=" + kC.length), oF.cookie = kC, !0
        } catch (CC) {
          return !1
        }
      },
      _remove(CC, FC) {
        if ((null == oF ? void 0 : oF.cookie) && (!FC || !Rz(Ag(CC)))) try {
          Gy._set(CC, "", -1, FC)
        } catch (CC) {
          return
        }
      }
    };
    let vy = null;
    const py = {
        _is_supported() {
          if (!Rz(vy)) return vy;
          let CC = !0;
          if (Vz(YF)) CC = !1;
          else try {
            const FC = "__mplssupport__";
            py._set(FC, "xyz"), '"xyz"' !== py._get(FC) && (CC = !1), py._remove(FC)
          } catch (wC) {
            CC = !1
          }
          return CC || hg.error("localStorage unsupported; falling back to cookie store"), vy = CC, CC
        },
        _error(CC) {
          hg.error("localStorage error: " + CC)
        },
        _get(CC) {
          try {
            return null == YF ? void 0 : YF.localStorage.getItem(CC)
          } catch (CC) {
            py._error(CC)
          }
          return null
        },
        _parse(CC) {
          try {
            return JSON.parse(py._get(CC)) || {}
          } catch (CC) {}
          return null
        },
        _set(CC, FC) {
          try {
            return null == YF || YF.localStorage.setItem(CC, JSON.stringify(FC)), !0
          } catch (CC) {
            py._error(CC)
          }
          return !1
        },
        _remove(CC) {
          try {
            null == YF || YF.localStorage.removeItem(CC)
          } catch (CC) {
            py._error(CC)
          }
        }
      },
      ny = [iC, yC, MC, kC, fC, pC, vC, GC, tC],
      My = [aC, VC, AC, oC, aF, VF, xC, fF],
      Ny = CC => CC + "_cpm",
      iy = ["__proto__", "constructor", "prototype"],
      ty = CC => {
        if (!Pz(CC)) return {};
        const FC = {};
        return Object.keys(CC).forEach((zC => {
          -1 === iy.indexOf(zC) && (FC[zC] = CC[zC])
        })), FC
      },
      Jy = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const zC = {};
        return [...My, ...FC].forEach((FC => {
          const IC = CC[FC];
          Vz(IC) || Rz(IC) || "" === IC || (zC[FC] = IC)
        })), zC
      },
      fy = CC => {
        let FC = 5381,
          zC = 2166136261;
        for (let IC = 0; CC.length > IC; IC++) {
          const wC = CC.charCodeAt(IC);
          FC = 33 * FC ^ wC, zC = Math.imul(zC ^ wC, 16777619)
        }
        return CC.length.toString(36) + "." + (FC >>> 0).toString(36) + "." + (zC >>> 0).toString(36)
      },
      Uy = (CC, FC) => ({
        p: FC,
        f: fy(JSON.stringify(CC))
      }),
      Sy = (CC, FC) => {
        if (!FC) return {
          properties: [],
          isValid: !1
        };
        try {
          const zC = Gy._parse(Ny(CC)),
            IC = (null == zC ? void 0 : zC.f) === fy(FC) && Uz(zC.p);
          return {
            properties: IC ? zC.p : [],
            isValid: IC
          }
        } catch (CC) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Py = (CC, FC) => FC + "|" + (Gy._get(Ny(CC)) || ""),
      Wy = {},
      Vy = {
        _is_supported: () => !0,
        _error(CC) {
          hg.error("memoryStorage error: " + CC)
        },
        _get: CC => CC in Wy ? Wy[CC] : null,
        _parse: CC => CC in Wy ? Wy[CC] : null,
        _set: (CC, FC) => (Wy[CC] = FC, !0),
        _remove(CC) {
          delete Wy[CC]
        }
      };
    let ay = null;
    const Hy = {
      _is_supported() {
        if (!Rz(ay)) return ay;
        if (ay = !0, Vz(YF)) ay = !1;
        else try {
          const CC = "__support__";
          Hy._set(CC, "xyz"), '"xyz"' !== Hy._get(CC) && (ay = !1), Hy._remove(CC)
        } catch (IC) {
          ay = !1
        }
        return ay
      },
      _error(CC) {
        hg.error("sessionStorage error: ", CC)
      },
      _get(CC) {
        try {
          return null == YF ? void 0 : YF.sessionStorage.getItem(CC)
        } catch (CC) {
          Hy._error(CC)
        }
        return null
      },
      _parse(CC) {
        try {
          return JSON.parse(Hy._get(CC)) || null
        } catch (CC) {}
        return null
      },
      _set(CC, FC) {
        try {
          return null == YF || YF.sessionStorage.setItem(CC, JSON.stringify(FC)), !0
        } catch (CC) {
          Hy._error(CC)
        }
        return !1
      },
      _remove(CC) {
        try {
          null == YF || YF.sessionStorage.removeItem(CC)
        } catch (CC) {
          Hy._error(CC)
        }
      }
    };
    var Ry = class {
      constructor(CC) {
        this._instance = CC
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
      optInOut(CC) {
        this.JzC._set(this._storageKey, CC ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.JzC._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: CC,
          opt_out_capturing_cookie_prefix: FC,
          consent_persistence_name: zC
        } = this._instance.config;
        return zC || (FC ? FC + CC : "__ph_opt_in_out_" + CC)
      }
      get _storedConsent() {
        const CC = this.JzC._get(this._storageKey);
        return Bz(CC) ? 1 : nz(Xz, CC) ? 0 : -1
      }
      get JzC() {
        const CC = this._config.opt_out_capturing_persistence_type,
          FC = "localStorage" === CC ? py : Gy,
          zC = FC._is_supported() ? FC : Vy;
        if (!this._persistentStore || this._persistentStore !== zC) {
          this._persistentStore = zC;
          const FC = "localStorage" === CC ? Gy : py;
          FC._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Bz(FC._get(this._storageKey))), FC._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == AF ? void 0 : AF.doNotTrack, null == AF ? void 0 : AF.msDoNotTrack, yz.doNotTrack, null == AF ? void 0 : AF.globalPrivacyControl].some((CC => Bz(CC)))
      }
    };

    function Oy(CC, FC) {
      var zC;
      const IC = null == CC || null === (zC = CC.config) || void 0 === zC ? void 0 : zC.get_current_url;
      if (!Sz(IC)) return FC;
      try {
        const CC = IC(FC);
        return az(CC) && CC ? CC : FC
      } catch (CC) {
        return hg.error("Error in get_current_url, falling back to window.location.href", CC), FC
      }
    }

    function by(CC) {
      var FC;
      return CC instanceof Element && ("__POSTHOG_TOOLBAR__" === CC.id || !!(null === (FC = CC.closest) || void 0 === FC ? void 0 : FC.call(CC, ".toolbar-global-fade-container")))
    }

    function xy(CC) {
      return !!CC && 1 === CC.nodeType
    }

    function Zy(CC, FC) {
      return !!CC && !!CC.tagName && CC.tagName.toLowerCase() === FC.toLowerCase()
    }

    function Ey(CC) {
      return !!CC && 3 === CC.nodeType
    }

    function Qy(CC) {
      return !!CC && 11 === CC.nodeType && xy(CC.host)
    }

    function Dy(CC) {
      return CC ? Mz(CC).split(/\s+/) : []
    }

    function uy(CC, FC) {
      const zC = function(CC) {
        var FC;
        const zC = null == YF || null === (FC = YF.location) || void 0 === FC ? void 0 : FC.href;
        return Vz(zC) ? void 0 : Oy(CC, zC)
      }(FC);
      return !!(zC && CC && CC.some((CC => zC.match(CC))))
    }

    function qy(CC) {
      let FC = "";
      switch (typeof CC.className) {
        case "string":
          FC = CC.className;
          break;
        case "object":
          FC = (CC.className && "baseVal" in CC.className ? CC.className.baseVal : null) || CC.getAttribute("class") || "";
          break;
        default:
          FC = ""
      }
      return Dy(FC)
    }

    function dy(CC) {
      return Oz(CC) ? null : Mz(CC).split(/(\s+)/).filter((CC => Nk(CC))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function hy(CC) {
      let FC = "";
      return ck(CC) && !gk(CC) && CC.childNodes && CC.childNodes.length && Xg(CC.childNodes, (function(CC) {
        var zC;
        Ey(CC) && CC.textContent && (FC += null !== (zC = dy(CC.textContent)) && void 0 !== zC ? zC : "")
      })), Mz(FC)
    }

    function Ty(CC) {
      var FC;
      return Vz(CC.target) ? CC.srcElement || null : (null === (FC = CC.target) || void 0 === FC ? void 0 : FC.shadowRoot) ? CC.composedPath()[0] || null : CC.target || null
    }
    const By = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Xy(CC, FC) {
      const zC = CC.matches || CC.matchesSelector || CC.msMatchesSelector || CC.mozMatchesSelector || CC.webkitMatchesSelector || CC.oMatchesSelector;
      try {
        return !!zC && zC.call(CC, FC)
      } catch (CC) {
        return !1
      }
    }

    function my(CC, FC) {
      if (Vz(FC)) return !0;
      for (const zC of CC)
        if (FC.some((CC => Xy(zC, CC)))) return !0;
      return !1
    }

    function Ly(CC) {
      const FC = CC.parentNode;
      return !(!FC || !xy(FC)) && FC
    }
    const ly = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      ey = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      sy = [...ey, "+", "-", "\u2212", "\u2013"],
      jy = sy.length + 10,
      Ky = ["button", "a", "input", "select", "textarea", "label"],
      Yy = ["button", "link", "tab", "menuitem", "option"],
      ry = (CC, FC) => /[a-z0-9]/i.test(FC) ? nz(sy, FC) ? new RegExp(`\\b${FC}\\b`).test(CC) : CC.includes(FC) : CC === FC,
      Ay = CC => nz(Ky, CC.tagName.toLowerCase()) || nz(Yy, (CC.getAttribute("role") || "").toLowerCase());

    function oy(CC) {
      let FC = "",
        zC = "";
      const IC = CC => {
        xy(CC) && ck(CC) && !gk(CC) && (FC += ` ${hy(CC)}`, zC = zC || CC.getAttribute("aria-label") || "", Xg(CC.childNodes, IC))
      };
      IC(CC), FC = Mz(FC.replace(/\s+/g, " "));
      const wC = (Nk(FC) ? FC : "").toLowerCase(),
        cC = CC.getAttribute("aria-label") || (wC ? "" : zC);
      return {
        safeText: wC,
        ariaLabel: Mz(cC).toLowerCase()
      }
    }
    const Ck = [".ph-no-rageclick", ".ph-no-capture"],
      Fk = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function zk(CC, FC) {
      if (!YF || Ik(CC)) return !1;
      let zC, IC, wC;
      var cC, gC;
      if (Zz(FC) ? (zC = !!FC && Ck, IC = void 0, wC = !1) : (zC = null !== (cC = null == FC ? void 0 : FC.css_selector_ignorelist) && void 0 !== cC ? cC : Ck, IC = null == FC ? void 0 : FC.content_ignorelist, wC = null !== (gC = null == FC ? void 0 : FC.ignore_text_selection) && void 0 !== gC && gC), !1 === zC) return !1;
      if (wC && function(CC) {
          return !(!CC || !xy(CC)) && (!!Zy(CC, "textarea") || (Zy(CC, "input") ? nz(Fk, (CC.getAttribute("type") || "").toLowerCase()) : function(CC) {
            var FC;
            if (CC.isContentEditable) return !0;
            const zC = null === (FC = CC.getAttribute) || void 0 === FC ? void 0 : FC.call(CC, "contenteditable");
            return "true" === zC || "" === zC
          }(CC)))
        }(CC)) return !1;
      const {
        targetElementList: yC
      } = wk(CC, !1);
      return !(IC && function(CC, FC) {
        let zC, {
          safeText: IC,
          ariaLabel: wC
        } = FC;
        if (!0 === CC) zC = ey;
        else {
          if (!Uz(CC)) return !1;
          if (CC.length > jy) return hg.error(`[PostHog] content_ignorelist array cannot exceed ${jy} items. Use css_selector_ignorelist for more complex matching.`), !1;
          zC = CC.map((CC => CC.toLowerCase()))
        }
        return zC.some((CC => ry(IC, CC) || ry(wC, CC)))
      }(IC, function(CC, FC) {
        for (const zC of FC)
          if (Ay(zC)) return oy(zC);
        for (const zC of FC) {
          try {
            if ("pointer" !== (null == YF ? void 0 : YF.getComputedStyle(zC).getPropertyValue("cursor"))) break
          } catch (CC) {
            break
          }
          const FC = oy(zC);
          if (FC.safeText || FC.ariaLabel) return FC
        }
        return oy(CC)
      }(CC, yC)) || my(yC, zC))
    }
    const Ik = CC => !CC || Zy(CC, "html") || !xy(CC),
      wk = (CC, FC) => {
        if (!YF || Ik(CC)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let zC = !1;
        const IC = [CC];
        let wC = CC;
        for (; wC.parentNode && !Zy(wC, "body");) {
          if (Qy(wC.parentNode)) {
            IC.push(wC.parentNode.host), wC = wC.parentNode.host;
            continue
          }
          const cC = Ly(wC);
          if (!cC) break;
          if (FC || By.indexOf(cC.tagName.toLowerCase()) > -1) zC = !0;
          else try {
            const CC = YF.getComputedStyle(cC);
            CC && "pointer" === CC.getPropertyValue("cursor") && (zC = !0)
          } catch (CC) {}
          IC.push(cC), wC = cC
        }
        return {
          parentIsUsefulElement: zC,
          targetElementList: IC
        }
      };

    function ck(CC) {
      const FC = new Set;
      let zC = 0;
      for (let cC = CC; cC.parentNode && !Zy(cC, "body"); cC = cC.parentNode) {
        if (zC++ >= 1e3 || FC.has(cC)) return !1;
        FC.add(cC);
        const CC = qy(cC);
        if (nz(CC, "ph-sensitive") || nz(CC, "ph-no-capture")) return !1
      }
      if (nz(qy(CC), "ph-include")) return !0;
      const IC = CC.type || "";
      if (az(IC)) switch (IC.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const wC = CC.name || CC.id || "";
      return !az(wC) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(wC.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function gk(CC) {
      return !!(Zy(CC, "input") && !["button", "checkbox", "submit", "reset"].includes(CC.type) || Zy(CC, "select") || Zy(CC, "textarea") || "true" === CC.getAttribute("contenteditable"))
    }
    const yk = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      kk = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Gk = [16, 15, 14, 13],
      vk = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      pk = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      nk = /[0-9A-Za-z_]/;

    function Mk(CC) {
      let FC = 0,
        zC = !1;
      for (let IC = CC.length - 1; IC >= 0; IC--) {
        let wC = CC.charCodeAt(IC) - 48;
        zC && (wC *= 2, wC > 9 && (wC -= 9)), FC += wC, zC = !zC
      }
      return FC % 10 == 0
    }

    function Nk(CC) {
      let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Oz(CC)) return !1;
      if (az(CC)) {
        if (CC = Mz(CC), FC ? yk.test((CC || "").replace(/[- ]/g, "")) : function(CC) {
            let FC;
            for (kk.lastIndex = 0; FC = kk.exec(CC);) {
              const CC = FC[2];
              if (!CC) continue;
              const zC = CC.replace(/[- ]/g, "");
              for (let FC = 0; zC.length > FC; FC++)
                for (const CC of Gk) {
                  const IC = FC + CC;
                  if (zC.length >= IC) {
                    const CC = zC.slice(FC, IC);
                    if (yk.test(CC) && Mk(CC)) return !0
                  }
                }
            }
            return !1
          }(CC)) return !1;
        if (FC ? vk.test(CC) : function(CC) {
            let FC;
            for (pk.lastIndex = 0; FC = pk.exec(CC);) {
              const CC = FC[1],
                zC = FC[3];
              if (!(CC && zC && nk.test(CC) && nk.test(zC))) return !0
            }
            return !1
          }(CC)) return !1
      }
      return !0
    }

    function ik(CC) {
      let FC = hy(CC);
      return FC = `${FC} ${tk(CC)}`.trim(), Nk(FC) ? FC : ""
    }

    function tk(CC) {
      let FC = "";
      return CC && CC.childNodes && CC.childNodes.length && Xg(CC.childNodes, (function(CC) {
        var zC;
        if (CC && "span" === (null === (zC = CC.tagName) || void 0 === zC ? void 0 : zC.toLowerCase())) try {
          const zC = hy(CC);
          FC = `${FC} ${zC}`.trim(), CC.childNodes && CC.childNodes.length && (FC = `${FC} ${tk(CC)}`.trim())
        } catch (CC) {
          hg.error("[AutoCapture]", CC)
        }
      })), FC
    }

    function Jk(CC) {
      return CC.replace(/"|\\"/g, '\\"')
    }

    function fk(CC) {
      const FC = CC.attr__class;
      if (FC) return Uz(FC) ? FC : Dy(FC)
    }
    const Uk = Tg("[Dead Clicks]"),
      Sk = () => !0,
      Pk = CC => {
        var FC;
        const zC = !!(null === (FC = CC.instance.persistence) || void 0 === FC ? void 0 : FC.get_property(BC)),
          IC = CC.instance.config.capture_dead_clicks;
        return Zz(IC) ? IC : !!Pz(IC) || zC
      };
    var Wk = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(CC, FC, zC) {
        this.instance = CC, this.isEnabled = FC, this.onCapture = zC, this.startIfEnabledOrStop()
      }
      onRemoteConfig(CC) {
        if (!CC.ok) return;
        const FC = CC.config;
        "captureDeadClicks" in FC && (this.instance.persistence && this.instance.persistence.register({
          [BC]: FC.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(CC) {
        var FC, zC, IC;
        (null === (FC = yz.__PosthogExtensions__) || void 0 === FC ? void 0 : FC.initDeadClicksAutocapture) ? CC(): null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (IC = zC.loadExternalDependency) || void 0 === IC || IC.call(zC, this.instance, "dead-clicks-autocapture", (FC => {
          FC ? Uk.error("failed to load script", FC) : CC()
        }))
      }
      _start() {
        var CC;
        if (oF) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (CC = yz.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.initDeadClicksAutocapture)) {
            const CC = Pz(this.instance.config.capture_dead_clicks) ? Uw({}, this.instance.config.capture_dead_clicks) : {};
            CC.__onCapture = this.onCapture, this.onCapture && (CC.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = yz.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, CC), this._lazyLoadedDeadClicksAutocapture.start(oF), Uk.info("starting...")
          }
        } else Uk.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Uk.info("stopping..."))
      }
    };
    const Vk = Tg("[SegmentIntegration]");

    function ak(CC, FC) {
      let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const IC = CC.config.segment;
      if (!IC) return FC();
      const {
        analytics: wC,
        filterProperties: cC
      } = (CC => Sz(CC.register))(gC = IC) ? {
        analytics: gC
      } : gC;
      var gC;
      ! function(CC, FC, zC, IC) {
        const wC = FC => {
            const wC = () => FC.anonymousId() || wy();
            CC.config.get_device_id = wC, IC && FC.id() && (CC.register({
              distinct_id: FC.id(),
              $device_id: wC()
            }), CC.persistence.set_property(fF, mF)), zC(IC ? void 0 : FC.anonymousId() || void 0)
          },
          cC = FC.user();
        "then" in cC && Sz(cC.then) ? cC.then(wC) : wC(cC)
      }(CC, wC, (zC => {
        wC.register(function(CC, FC) {
          let {
            filterProperties: zC
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Vk.warn("This browser does not have Promise support, and can not use the segment integration");
          const IC = (IC, wC) => {
            if (!wC) return IC;
            const cC = !!FC && IC.event.anonymousId === FC && !IC.event.userId;
            cC || IC.event.userId || IC.event.anonymousId === CC.get_distinct_id() || (Vk.info("No userId set, resetting PostHog"), CC.reset()), cC || (FC = void 0), IC.event.userId && IC.event.userId !== CC.get_distinct_id() && (Vk.info("UserId set, identifying with PostHog"), CC.identify(IC.event.userId));
            let gC = CC.calculateEventProperties(wC, IC.event.properties);
            if (!Oz(zC)) {
              const CC = IC.event.properties || {},
                FC = {};
              for (const zC of Object.keys(gC)) Jz.call(CC, zC) || (FC[zC] = gC[zC]);
              const wC = ((CC, FC) => {
                const zC = Uz(CC) ? CC : [CC];
                let IC = Uw({}, FC);
                for (const wC of zC) try {
                  if (IC = wC(IC), Oz(IC)) return null
                } catch (CC) {
                  return Vk.error("Error in Segment filterProperties:", CC), null
                }
                return IC
              })(zC, FC);
              if (Oz(wC)) return IC;
              gC = wC
            }
            return IC.event.properties = Object.assign({}, gC, IC.event.properties), IC
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: CC => IC(CC, CC.event.event),
            page: CC => IC(CC, eF),
            identify: CC => IC(CC, jF),
            screen: CC => IC(CC, "$screen")
          }
        }(CC, zC, {
          filterProperties: cC
        })).then((() => {
          FC()
        }), (CC => {
          Vk.error("Failed to register the Segment integration", CC), FC()
        }))
      }), zC)
    }
    const Hk = "posthog-js";

    function Rk(CC) {
      let {
        organization: FC,
        projectId: zC,
        prefix: IC,
        severityAllowList: wC = ["error"],
        sendExceptionsToPostHog: cC = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return gC => {
        var yC, kC, GC, vC, pC;
        if ("*" !== wC && !wC.includes(gC.level) || !CC.__loaded) return gC;
        gC.tags || (gC.tags = {});
        const nC = CC.requestRouter.endpointFor("ui", `/project/${CC.config.token}/person/${CC.get_distinct_id()}`);
        gC.tags["PostHog Person URL"] = nC, CC.sessionRecordingStarted() && (gC.tags["PostHog Recording URL"] = CC.get_session_replay_url({
          withTimestamp: !0
        }));
        const MC = (null === (yC = gC.exception) || void 0 === yC ? void 0 : yC.values) || [],
          NC = MC.map((CC => Uw(Uw({}, CC), {}, {
            stacktrace: CC.stacktrace ? Uw(Uw({}, CC.stacktrace), {}, {
              type: "raw",
              frames: (CC.stacktrace.frames || []).map((CC => Uw(Uw({}, CC), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          iC = {
            $exception_message: (null === (kC = MC[0]) || void 0 === kC ? void 0 : kC.value) || gC.message,
            $exception_type: null === (GC = MC[0]) || void 0 === GC ? void 0 : GC.type,
            $exception_level: gC.level,
            $exception_list: NC,
            $sentry_event_id: gC.event_id,
            $sentry_exception: gC.exception,
            $sentry_exception_message: (null === (vC = MC[0]) || void 0 === vC ? void 0 : vC.value) || gC.message,
            $sentry_exception_type: null === (pC = MC[0]) || void 0 === pC ? void 0 : pC.type,
            $sentry_tags: gC.tags
          };
        var tC;
        return FC && zC && (iC.$sentry_url = (IC || "https://sentry.io/organizations/") + FC + "/issues/?project=" + zC + "&query=" + gC.event_id), cC && (null === (tC = CC.exceptions) || void 0 === tC || tC.sendExceptionEvent(iC)), gC
      }
    }
    var Ok = class {
        constructor(CC, FC, zC, IC, wC, cC) {
          this.name = Hk, this.setupOnce = function(gC) {
            gC(Rk(CC, {
              organization: FC,
              projectId: zC,
              prefix: IC,
              severityAllowList: wC,
              sendExceptionsToPostHog: null == cC || cC
            }))
          }
        }
      },
      bk = class {
        constructor(CC) {
          this._onSessionIdChange = (CC, FC, zC) => {
            zC && (zC.noSessionId || zC.activityTimeout || zC.sessionPastMaximumLength || zC.crossTabAdoption) && (hg.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: CC,
              changeReason: zC
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = CC, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var CC;
          this._unsubscribeSessionId = null === (CC = this._instance.sessionManager) || void 0 === CC ? void 0 : CC.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var CC;
          null === (CC = this._unsubscribeSessionId) || void 0 === CC || CC.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(CC, FC) {
          var zC;
          const IC = this._previousPageViewProperties(CC, FC);
          return this._currentPageview = {
            pathname: null !== (zC = null == YF ? void 0 : YF.location.pathname) && void 0 !== zC ? zC : "",
            pageViewId: FC,
            timestamp: CC
          }, this._instance.scrollManager.resetContext(), IC
        }
        doPageLeave(CC) {
          var FC;
          return this._previousPageViewProperties(CC, null === (FC = this._currentPageview) || void 0 === FC ? void 0 : FC.pageViewId)
        }
        doEvent() {
          var CC;
          return {
            $pageview_id: null === (CC = this._currentPageview) || void 0 === CC ? void 0 : CC.pageViewId
          }
        }
        _previousPageViewProperties(CC, FC) {
          const zC = this._currentPageview;
          if (!zC) return {
            $pageview_id: FC
          };
          let IC = {
            $pageview_id: FC,
            $prev_pageview_id: zC.pageViewId
          };
          const wC = this._instance.scrollManager.getContext();
          if (wC && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: CC,
              lastScrollY: FC,
              maxScrollY: zC,
              maxContentHeight: cC,
              lastContentY: gC,
              maxContentY: yC
            } = wC;
            if (!(Vz(CC) || Vz(FC) || Vz(zC) || Vz(cC) || Vz(gC) || Vz(yC))) {
              CC = Math.ceil(CC), FC = Math.ceil(FC), zC = Math.ceil(zC), cC = Math.ceil(cC), gC = Math.ceil(gC), yC = Math.ceil(yC);
              const wC = CC > 1 ? jz(FC / CC, 0, 1, hg) : 1,
                kC = CC > 1 ? jz(zC / CC, 0, 1, hg) : 1,
                GC = cC > 1 ? jz(gC / cC, 0, 1, hg) : 1,
                vC = cC > 1 ? jz(yC / cC, 0, 1, hg) : 1;
              IC = mg(IC, {
                $prev_pageview_last_scroll: FC,
                $prev_pageview_last_scroll_percentage: wC,
                $prev_pageview_max_scroll: zC,
                $prev_pageview_max_scroll_percentage: kC,
                $prev_pageview_last_content: gC,
                $prev_pageview_last_content_percentage: GC,
                $prev_pageview_max_content: yC,
                $prev_pageview_max_content_percentage: vC
              })
            }
          }
          return zC.pathname && (IC.$prev_pageview_pathname = zC.pathname), zC.timestamp && (IC.$prev_pageview_duration = (CC.getTime() - zC.timestamp.getTime()) / 1e3), IC
        }
      };
    const xk = ["flags", "surveys"],
      Zk = {
        [WC]: {
          exposure: "hidden"
        },
        [RC]: {
          exposure: "hidden"
        },
        [OC]: {
          exposure: "hidden"
        },
        [QC]: {
          exposure: "hidden"
        },
        [xC]: {
          exposure: "hidden"
        },
        [EC]: {
          exposure: "hidden"
        },
        [DC]: {
          exposure: "event"
        },
        [uC]: {
          exposure: "hidden"
        },
        [mC]: {
          exposure: "hidden"
        },
        [qC]: {
          exposure: "event"
        },
        [dC]: {
          exposure: "hidden"
        },
        [hC]: {
          exposure: "event"
        },
        [TC]: {
          exposure: "event"
        },
        [BC]: {
          exposure: "event"
        },
        [XC]: {
          exposure: "hidden"
        },
        [LC]: {
          exposure: "event"
        },
        [lC]: {
          exposure: "hidden"
        },
        [eC]: {
          exposure: "hidden"
        },
        [AC]: {
          exposure: "hidden"
        },
        [oC]: {
          exposure: "event"
        },
        [sC]: {
          exposure: "event",
          shouldSkipFromEventProperties: CC => Rz(CC)
        },
        [CF]: {
          exposure: "event"
        },
        [FF]: {
          exposure: "event"
        },
        [zF]: {
          exposure: "event"
        },
        [IF]: {
          exposure: "event"
        },
        [wF]: {
          exposure: "hidden"
        },
        [MC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [yC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [gC]: {
          exposure: "hidden"
        },
        [kC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [fC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pC]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [nC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [UC]: {
          exposure: "hidden"
        },
        [SC]: {
          exposure: "hidden"
        },
        [iC]: {
          exposure: "hidden"
        },
        [NC]: {
          exposure: "hidden"
        },
        [gF]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [yF]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [kF]: {
          exposure: "event"
        },
        [GF]: {
          exposure: "hidden"
        },
        [vF]: {
          exposure: "hidden"
        },
        [pF]: {
          exposure: "hidden"
        },
        [nF]: {
          exposure: "hidden"
        },
        [MF]: {
          exposure: "hidden"
        },
        [NF]: {
          exposure: "event"
        },
        [iF]: {
          exposure: "event"
        },
        [tF]: {
          exposure: "event"
        },
        [JF]: {
          exposure: "event"
        },
        [tC]: {
          exposure: "hidden"
        },
        [JC]: {
          exposure: "hidden"
        },
        [cF]: {
          exposure: "event"
        },
        [GC]: {
          exposure: "hidden"
        },
        [vC]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [fF]: {
          exposure: "hidden"
        },
        [UF]: {
          exposure: "hidden"
        },
        [SF]: {
          exposure: "hidden"
        },
        [PF]: {
          exposure: "hidden"
        },
        [WF]: {
          exposure: "hidden"
        },
        [VF]: {
          exposure: "hidden"
        },
        [aF]: {
          exposure: "hidden"
        },
        [jC]: {
          exposure: "event"
        },
        [KC]: {
          exposure: "event"
        },
        [YC]: {
          exposure: "event"
        },
        [rC]: {
          exposure: "event"
        },
        [OF]: {
          exposure: "event"
        },
        [bF]: {
          exposure: "event"
        },
        [xF]: {
          exposure: "hidden"
        },
        [ZF]: {
          exposure: "hidden"
        },
        [EF]: {
          exposure: "hidden"
        },
        [QF]: {
          exposure: "hidden"
        },
        [DF]: {
          exposure: "hidden"
        },
        [uF]: {
          exposure: "hidden"
        },
        [qF]: {
          exposure: "hidden"
        },
        [dF]: {
          exposure: "hidden"
        },
        [hF]: {
          exposure: "hidden"
        },
        [TF]: {
          exposure: "event"
        }
      },
      Ek = [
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
      Qk = CC => {
        const FC = Zk[CC];
        if (FC) return FC;
        for (const [zC, IC] of Ek)
          if (0 === CC.indexOf(zC)) return IC
      };

    function Dk() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (IC) {
        return
      }
    }
    const uk = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (IC) {
          return !1
        }
      },
      qk = (CC, FC) => CC >= FC && uk(),
      dk = (CC, FC, zC, IC) => {
        if (0 === CC) {
          if (uk()) {
            const CC = FC + 1;
            return CC === zC && IC(), CC
          }
          return FC
        }
        return 0
      },
      hk = (CC, FC) => {
        try {
          let zC;
          return JSON.stringify(CC, ((CC, FC) => {
            var IC;
            return qz(FC) ? (null !== (IC = zC) && void 0 !== IC || (zC = new WeakMap), zC.has(FC) || zC.set(FC, sg(FC)), zC.get(FC)) : "bigint" == typeof FC ? FC.toString() : FC
          }), FC)
        } catch (FC) {
          return iz(CC)
        }
      },
      Tk = CC => {
        const FC = null == oF ? void 0 : oF.createElement("a");
        return Vz(FC) ? null : (FC.href = CC, FC)
      },
      Bk = function(CC, FC) {
        const zC = ((CC.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let IC;
        for (let wC = 0; zC.length > wC; wC++) {
          const CC = zC[wC].split("=");
          if (CC[0] === FC) {
            IC = CC;
            break
          }
        }
        if (!Uz(IC) || 2 > IC.length) return "";
        {
          let CC = IC[1];
          try {
            CC = decodeURIComponent(CC)
          } catch (FC) {
            hg.error("Skipping decoding for malformed query param: " + CC)
          }
          return CC.replace(/\+/g, " ")
        }
      },
      Xk = function(CC, FC, zC) {
        if (!CC || !FC || !FC.length) return CC;
        const IC = CC.split("#"),
          wC = IC[1],
          cC = (IC[0] || "").split("?"),
          gC = cC[1],
          yC = cC[0],
          kC = (gC || "").split("&"),
          GC = [];
        for (let pC = 0; kC.length > pC; pC++) {
          const CC = kC[pC].split("=");
          Uz(CC) && (FC.includes(CC[0]) ? GC.push(CC[0] + "=" + zC) : GC.push(kC[pC]))
        }
        let vC = yC;
        return null != gC && (vC += "?" + GC.join("&")), null != wC && (vC += "#" + wC), vC
      },
      mk = function(CC, FC) {
        const zC = CC.match(new RegExp(FC + "=([^&]*)"));
        return zC ? zC[1] : null
      },
      Lk = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      lk = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Lk],
      ek = "<masked>",
      sk = ["li_fat_id"];

    function jk(CC, FC, zC) {
      if (!oF) return {};
      const IC = FC ? [...Lk, ...zC || []] : [],
        wC = Kk(Xk(oF.URL, IC, ek), CC),
        cC = function() {
          const CC = {};
          return Xg(sk, (function(FC) {
            const zC = Ag(FC);
            CC[FC] = zC || null
          })), CC
        }();
      return mg(cC, wC)
    }

    function Kk(CC, FC) {
      const zC = lk.concat(FC || []),
        IC = {};
      return Xg(zC, (function(FC) {
        const zC = Bk(CC, FC);
        IC[FC] = zC || null
      })), IC
    }

    function Yk(CC) {
      const FC = function(CC) {
          return CC ? 0 === CC.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === CC.search("https?://(.*)bing.com") ? "bing" : 0 === CC.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === CC.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(CC),
        zC = "yahoo" != FC ? "q" : "p",
        IC = {};
      if (!Rz(FC)) {
        IC.$search_engine = FC;
        const CC = oF ? Bk(oF.referrer, zC) : "";
        CC.length && (IC.ph_keyword = CC)
      }
      return IC
    }

    function rk() {
      return navigator.language || navigator.userLanguage
    }

    function Ak() {
      const CC = rk();
      return "string" == typeof CC ? CC.split("-")[0] : void 0
    }
    const CG = "$direct";

    function FG() {
      return (null == oF ? void 0 : oF.referrer) || CG
    }

    function zG(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const IC = CC ? [...Lk, ...FC || []] : [],
        wC = zC ? pw(null == Cz ? void 0 : Cz.href) : null == Cz ? void 0 : Cz.href,
        cC = null == wC ? void 0 : wC.substring(0, 1e3);
      return {
        r: FG().substring(0, 1e3),
        u: cC ? Xk(cC, IC, ek) : void 0
      }
    }

    function IG(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var zC;
      const {
        r: IC,
        u: wC
      } = CC, cC = FC ? pw(wC) : wC, gC = {
        $referrer: IC,
        $referring_domain: null == IC ? void 0 : IC == CG ? CG : null === (zC = Tk(IC)) || void 0 === zC ? void 0 : zC.host
      };
      if (cC) {
        gC.$current_url = cC;
        const CC = Tk(cC);
        gC.$host = null == CC ? void 0 : CC.host, gC.$pathname = null == CC ? void 0 : CC.pathname;
        const FC = Kk(cC);
        mg(gC, FC)
      }
      if (IC) {
        const CC = Yk(IC);
        mg(gC, CC)
      }
      return gC
    }

    function wG() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (IC) {
        return
      }
    }
    const cG = {
        flags: vC,
        surveys: yF
      },
      gG = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      yG = CC => `${CC}_cookie_identity_change_pending`,
      kG = CC => {
        let FC = "",
          zC = 0;
        for (const IC of CC) {
          const CC = encodeURIComponent(JSON.stringify(IC).slice(1, -1)).length;
          if (zC + CC > 1e3) break;
          FC += IC, zC += CC
        }
        return FC
      },
      GG = "main",
      vG = [MC, yC, kC, fC, pC, vC, nC, iC],
      pG = CC => -1 !== vG.indexOf(CC),
      nG = [xC, EC],
      MG = CC => -1 !== nG.indexOf(CC),
      NG = (CC, FC) => {
        try {
          return JSON.stringify(CC) === JSON.stringify(FC)
        } catch (cC) {
          return CC === FC
        }
      },
      iG = CC => {
        if (!CC) return {};
        const FC = JSON.parse(CC);
        return Pz(FC) ? FC : {}
      },
      tG = (CC, FC) => {
        Xg(CC, ((zC, IC) => {
          const wC = Qk(IC);
          wC && "event" !== wC.exposure || {}.hasOwnProperty.call(FC, IC) || delete CC[IC]
        }))
      };
    var JG = class {
      constructor(CC, FC) {
        let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !CC.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = CC, this._ownsSplitStorage = zC, this.props = {}, this._campaign_params_url = void 0, this._name = (CC => {
            let FC = "";
            return CC.token && (FC = CC.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), CC.persistence_name ? "ph_" + CC.persistence_name : "ph_" + FC + "_posthog"
          })(CC), this._disabled = CC.disable_persistence || !!FC, this.JzC = this._buildStorage(CC), this._splitStorage = this._resolveSplitStorage(CC), this.load(IC), this._markLoadedCrossTabFeatureFlagChangesPending(), CC.debug && hg.info("Persistence loaded", CC.persistence, Uw({}, this.props)), this.update_config(CC, CC, FC), this.save(), YF) {
          const CC = () => this.flush();
          Yg(YF, "beforeunload", CC, {
            capture: !1
          }), Yg(YF, "pagehide", CC, {
            capture: !1
          }), this._onStorage = CC => {
            if (this._splitStorageEligible && (!CC.storageArea || CC.storageArea === (null == YF ? void 0 : YF.localStorage)) && CC.key)
              if (CC.key !== this._name) {
                if (this._splitStorage) {
                  const FC = xk.find((FC => CC.key === this._groupEntryName(FC)));
                  FC && this._syncCrossTabFeatureFlagProperties(CC.key, FC)
                }
              } else this._syncCrossTabFeatureFlagProperties(CC.key, GG)
          }, Yg(YF, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(CC) {
        Object.entries(CC).forEach((CC => {
          let [FC, zC] = CC;
          const IC = this._pendingCrossTabFeatureFlagChanges.get(FC);
          if (!pG(FC) || !0 === IC) return;
          if (!0 === zC) return void this._setCrossTabFeatureFlagChangesPending(FC, !0);
          const wC = new Set(IC || []);
          zC.forEach((CC => wC.add(CC))), wC.size && this._setCrossTabFeatureFlagChangesPending(FC, wC)
        }))
      }
      onCrossTabFeatureFlagChange(CC) {
        return this._crossTabFeatureFlagHandlers.add(CC), () => this._crossTabFeatureFlagHandlers.delete(CC)
      }
      destroy() {
        this._onStorage && YF && (YF.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(CC, FC) {
        let zC, IC, wC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (IC = py._get(CC), Rz(IC)) {
            const CC = this._slotWriteState(FC);
            return CC.storageValue = null, FC !== GG && (CC.persisted = !1), !1
          }
          zC = iG(IC)
        } catch (CC) {
          return !1
        }
        const cC = FC === GG ? zC : py._parse(this._name);
        if (cC && this._hasCrossTabFeatureFlagIdentityMismatch(cC)) return !1;
        const gC = this._mergeCrossTabFeatureFlagProperties(zC, FC, wC);
        return FC === GG && this._splitStorage && !NG(this._partitionProps().main, zC) || this._rememberCrossTabStorageFingerprint(zC, FC, !0, IC), gC
      }
      _hasCrossTabFeatureFlagIdentityMismatch(CC) {
        const FC = this.props[VC],
          zC = CC[VC];
        return !Vz(FC) && !Vz(zC) && FC !== zC
      }
      _rememberCrossTabStorageFingerprint(CC, FC, zC, IC) {
        const wC = this._slotWriteState(FC);
        wC.storageValue = IC, FC !== GG && (wC.persisted = zC);
        try {
          wC.fingerprint = this._entryFingerprint(CC, FC)
        } catch (CC) {
          wC.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(CC, FC, zC) {
        let IC = !1;
        return vG.forEach((zC => {
          var wC;
          const cC = null === (wC = Qk(zC)) || void 0 === wC ? void 0 : wC.storageGroup;
          if (FC === GG && this._splitStorage && cC || FC !== GG && cC !== FC) return;
          const gC = zC in CC,
            yC = this._mergePendingCrossTabFeatureFlagChanges(zC, gC ? CC[zC] : void 0),
            kC = this._pendingCrossTabFeatureFlagChanges.has(zC) ? zC in this.props : gC;
          kC === zC in this.props && NG(yC, this.props[zC]) || (kC ? this._setProp(zC, yC, !1) : this._deleteProp(zC, !1), IC = !0)
        })), IC && zC && this._crossTabFeatureFlagHandlers.forEach((CC => CC())), IC
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const CC = py._get(this._name),
            FC = this._slotWriteState(GG);
          let zC, IC = !1,
            wC = !1;
          if (CC !== FC.storageValue)
            if (Rz(CC)) FC.storageValue = null;
            else {
              if (zC = iG(CC), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(zC), this._crossTabFeatureFlagIdentityMismatch) return !1;
              wC = this._mergeCrossTabFeatureFlagProperties(zC, GG, !1), !this._splitStorage || NG(this._partitionProps().main, zC) ? this._rememberCrossTabStorageFingerprint(zC, GG, !0, CC) : FC.storageValue = CC, IC = !0
            } return this._splitStorage && xk.forEach((CC => {
            const FC = py._get(this._groupEntryName(CC)),
              cC = this._slotWriteState(CC),
              gC = zC || {},
              yC = IC && vG.some((FC => {
                var zC;
                return (null === (zC = Qk(FC)) || void 0 === zC ? void 0 : zC.storageGroup) === CC && FC in gC
              }));
            if (FC === cC.storageValue && !yC) return;
            if (Rz(FC)) return cC.storageValue = null, cC.persisted = !1, void(yC && (wC = this._mergeCrossTabFeatureFlagProperties(gC, CC, !1) || wC));
            const kC = iG(FC);
            wC = this._mergeCrossTabFeatureFlagProperties(kC, CC, !1) || wC, this._rememberCrossTabStorageFingerprint(kC, CC, !0, FC)
          })), wC
        } catch (IC) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(CC, FC) {
        this._pendingCrossTabFeatureFlagChanges.set(CC, FC);
        const zC = Qk(CC);
        (null == zC ? void 0 : zC.volatile) || (this._slotWriteState((this._splitStorage ? null == zC ? void 0 : zC.storageGroup : void 0) || GG).fingerprint = void 0, this._markGroupDirty(CC))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        vG.forEach((CC => this._pendingCrossTabFeatureFlagChanges.set(CC, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const CC = py._get(this._name),
            FC = iG(CC);
          this._slotWriteState(GG).storageValue = CC, vG.forEach((CC => {
            var zC;
            const IC = this._splitStorage ? null === (zC = Qk(CC)) || void 0 === zC ? void 0 : zC.storageGroup : void 0,
              wC = IC ? py._get(this._groupEntryName(IC)) : null;
            if (IC) {
              const CC = this._slotWriteState(IC);
              CC.storageValue = wC, CC.persisted = !Rz(wC)
            }
            const cC = IC && !Rz(wC) ? iG(wC) : FC;
            CC in this.props ? this._markPendingCrossTabFeatureFlagChanges(CC, cC[CC], this.props[CC]) : CC in cC && this._setCrossTabFeatureFlagChangesPending(CC, !0)
          }))
        } catch (IC) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(CC, FC) {
        const zC = this._pendingCrossTabFeatureFlagChanges.get(CC);
        if (!zC) return FC;
        if (!0 === zC) return this.props[CC];
        if ("$active_feature_flags" === CC) {
          const IC = new Set(Uz(FC) ? FC : []),
            wC = new Set(Uz(this.props[CC]) ? this.props[CC] : []);
          return zC.forEach((CC => wC.has(CC) ? IC.add(CC) : IC.delete(CC))), Array.from(IC)
        }
        const IC = Pz(FC) ? Uw({}, FC) : {},
          wC = Pz(this.props[CC]) ? this.props[CC] : {};
        return zC.forEach((CC => {
          CC in wC ? IC[CC] = wC[CC] : delete IC[CC]
        })), IC
      }
      _markPendingCrossTabFeatureFlagChanges(CC, FC, zC) {
        if (!pG(CC)) return;
        const IC = this._pendingCrossTabFeatureFlagChanges.get(CC);
        if (!0 === IC) return;
        let wC = FC;
        if (this._splitStorageEligible) try {
          var cC;
          const FC = this._splitStorage ? null === (cC = Qk(CC)) || void 0 === cC ? void 0 : cC.storageGroup : void 0,
            zC = FC ? this._groupEntryName(FC) : this._name;
          wC = iG(py._get(zC))[CC]
        } catch (CC) {}
        const gC = new Set(IC || []);
        if ("$active_feature_flags" === CC) {
          if (!Vz(FC) && !Uz(FC) || !Vz(wC) && !Uz(wC) || !Uz(zC)) return void this._setCrossTabFeatureFlagChangesPending(CC, !0);
          const IC = new Set(FC || []),
            cC = new Set(wC || []),
            yC = new Set(zC);
          new Set([...IC, ...yC]).forEach((CC => {
            IC.has(CC) !== yC.has(CC) && gC.add(CC)
          })), gC.forEach((CC => {
            cC.has(CC) === yC.has(CC) && gC.delete(CC)
          }))
        } else {
          if (!Pz(zC)) return void(NG(wC, zC) ? this._pendingCrossTabFeatureFlagChanges.delete(CC) : this._setCrossTabFeatureFlagChangesPending(CC, !0));
          {
            if (!Vz(FC) && !Pz(FC) || Vz(FC) && Wz(zC) && Vz(wC)) return void this._setCrossTabFeatureFlagChangesPending(CC, !0);
            const IC = Pz(FC) ? FC : {},
              cC = Pz(wC) ? wC : {};
            new Set([...Object.keys(IC), ...Object.keys(zC)]).forEach((CC => {
              CC in IC == CC in zC && NG(IC[CC], zC[CC]) || gC.add(CC)
            })), gC.forEach((CC => {
              CC in cC == CC in zC && NG(cC[CC], zC[CC]) && gC.delete(CC)
            }))
          }
        }
        gC.size ? this._setCrossTabFeatureFlagChangesPending(CC, gC) : this._pendingCrossTabFeatureFlagChanges.delete(CC)
      }
      _saveDebounceMs() {
        var CC;
        const FC = null === (CC = this._config) || void 0 === CC ? void 0 : CC.persistence_save_debounce_ms;
        return bz(FC) && FC > 0 ? FC : 0
      }
      _rememberCurrentCookieProperties(CC) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (CC) try {
            const FC = Jy(CC, this._config.cookie_persisted_properties || []),
              zC = Uy(FC, this._config.cookie_persisted_properties || []),
              IC = JSON.stringify(FC) + "|" + JSON.stringify(zC),
              wC = Gy._get(this._name) || void 0;
            wC && Py(this._name, wC) === IC && (this._lastSeenCookiePropertiesFingerprint = IC, this._lastSeenMainCookieValue = wC)
          } catch (CC) {} else try {
            const CC = Gy._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = CC ? Py(this._name, CC) : void 0, this._lastSeenMainCookieValue = CC
          } catch (CC) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(CC) {
        let FC, zC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !zC || this._cookieSyncSuppressed || !CC.cookieWinsOnConflict || "localstorage+cookie" !== CC.persistence.toLowerCase()) return !1;
        try {
          FC = Gy._get(this._name) || void 0
        } catch (CC) {}
        if (!FC || FC === this._lastSeenMainCookieValue) return !1;
        const IC = Py(this._name, FC);
        let wC;
        try {
          wC = ty(JSON.parse(FC))
        } catch (CC) {
          return !1
        }
        if ((Gy._get(this._name) || void 0) !== FC) return !1;
        this._lastSeenCookiePropertiesFingerprint = IC, this._lastSeenMainCookieValue = FC;
        const cC = Sy(this._name, FC),
          gC = [...My, ...cC.properties],
          nC = {};
        if (Object.keys(wC).forEach((CC => {
            const FC = wC[CC];
            (Vz(FC) || Rz(FC) || "" === FC || "$user_state" === CC && "anonymous" !== FC && "identified" !== FC) && (nC[CC] = !0, delete wC[CC])
          })), Wz(wC)) return !1;
        const JC = "distinct_id" in wC || "anonymous" === wC.$user_state || "identified" === wC.$user_state,
          UC = this.props,
          SC = UC[VC],
          PC = UC[fF],
          WC = mg({}, UC);
        [...My, ...CC.cookie_persisted_properties || []].forEach((CC => {
          if (-1 !== gC.indexOf(CC) && !(CC in wC) && !nC[CC] && (JC || "distinct_id" !== CC && "$user_state" !== CC)) {
            const FC = WC[CC];
            (cC.isValid || -1 === My.indexOf(CC) || !1 !== FC && 0 !== FC) && delete WC[CC]
          }
        })), this.props = mg(WC, wC), vG.forEach((CC => {
          const FC = CC in this.props;
          CC in UC === FC && NG(UC[CC], this.props[CC]) || (FC ? this._markPendingCrossTabFeatureFlagChanges(CC, UC[CC], this.props[CC]) : this._setCrossTabFeatureFlagChangesPending(CC, !0))
        })), !JC || "$user_state" in wC || "$user_state" in this.props || this._setProp(fF, XF);
        const aC = this.props[VC],
          HC = this.props[fF];
        return !JC || aC === SC && HC === PC || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Hy._set(yG(this._name), !0), this._deleteProp(iC), this._deleteProp(yC), this._deleteProp(MC), this._deleteProp(kC), this._deleteProp(fC), this._deleteProp(pC), this._deleteProp(vC), this._deleteProp(GC), this._deleteProp(tC), "anonymous" !== HC || "identified" !== PC && "anonymous" !== wC.$user_state && (Vz(SC) || aC === SC) || (tG(this.props, wC), this._deleteProp(NC)), "identified" === HC ? this.props.$user_id = aC : delete this.props.$user_id, this._deleteProp(RC)), !0
      }
      consumeCookieIdentityChange() {
        const CC = yG(this._name),
          FC = this._cookieIdentityChangePending || !!Hy._get(CC);
        return this._cookieIdentityChangePending = !1, FC && Hy._remove(CC), FC
      }
      _beginCookieSyncSuppression() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !CC || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Vz(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[GG], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          CC ? this._publishSuppressedCookieSnapshot() : Vz(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(CC) {
        -1 === gG.indexOf(CC.persistence.toLowerCase()) && (hg.critical("Unknown persistence type " + CC.persistence + "; falling back to localStorage+cookie"), CC.persistence = "localStorage+cookie");
        const FC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const IC = [...My, ...CC];
          return Uw(Uw({}, py), {}, {
            _parse(CC) {
              try {
                let cC, gC = {};
                try {
                  cC = Gy._get(CC) || void 0, gC = cC ? ty(JSON.parse(cC)) : {}
                } catch (CC) {}
                const yC = JSON.parse(py._get(CC) || "{}");
                let kC;
                if (FC) {
                  const FC = Sy(CC, cC),
                    zC = [...My, ...FC.properties],
                    GC = {};
                  Object.keys(gC).forEach((CC => {
                    const FC = gC[CC];
                    Rz(FC) || "" === FC || "$user_state" === CC && "anonymous" !== FC && "identified" !== FC || (GC[CC] = FC)
                  }));
                  const vC = "distinct_id" in GC || "anonymous" === GC.$user_state || "identified" === GC.$user_state;
                  if (Object.keys(GC).length > 0) {
                    var wC;
                    const CC = yC[VC],
                      cC = null !== (wC = yC.$user_state) && void 0 !== wC ? wC : XF;
                    IC.forEach((CC => {
                      if (-1 !== zC.indexOf(CC) && !(CC in gC) && (vC || "distinct_id" !== CC && "$user_state" !== CC)) {
                        const zC = yC[CC];
                        (FC.isValid || -1 === My.indexOf(CC) || !1 !== zC && 0 !== zC) && delete yC[CC]
                      }
                    })), !vC || "$user_state" in gC || "$user_state" in yC || (yC[fF] = XF), !vC || ("distinct_id" in GC ? GC[VC] : yC[VC]) === CC && ("$user_state" in GC ? GC[fF] : yC[fF]) === cC || (ny.forEach((CC => delete yC[CC])), "identified" === GC.$user_state && "distinct_id" in GC ? yC.$user_id = GC[VC] : delete yC.$user_id, "identified" !== GC.$user_state && (delete yC[cF], delete yC[NC]), delete yC.__alias)
                  }
                  kC = mg(yC, GC)
                } else kC = mg(gC, yC);
                return zC() || py._set(CC, kC), kC
              } catch (CC) {}
              return null
            },
            _set(zC, IC, wC, cC, gC, yC) {
              const kC = py._set(zC, IC, void 0, void 0, yC);
              try {
                const GC = Jy(IC, CC);
                if (Object.keys(GC).length) {
                  if (FC) {
                    const FC = Ny(zC),
                      vC = Uy(GC, CC);
                    if (Gy._set(FC, vC, wC, cC, gC, yC), Gy._get(FC) !== JSON.stringify(vC)) {
                      Gy._remove(FC, cC);
                      const CC = Jy(IC);
                      return Gy._set(zC, CC, wC, cC, gC, yC), kC
                    }
                  }
                  Gy._set(zC, GC, wC, cC, gC, yC)
                }
              } catch (CC) {
                py._error(CC)
              }
              return kC
            },
            _remove(CC, FC) {
              try {
                null == YF || YF.localStorage.removeItem(CC), Gy._remove(CC, FC), Gy._remove(Ny(CC), FC)
              } catch (CC) {
                py._error(CC)
              }
            }
          })
        }(CC.cookie_persisted_properties || [], CC.cookieWinsOnConflict, (() => !!this._disabled));
        let zC, IC = !1,
          wC = !1;
        const cC = CC.persistence.toLowerCase();
        return "localstorage" === cC && py._is_supported() ? (zC = py, wC = !0) : "localstorage+cookie" === cC && FC._is_supported() ? (zC = FC, wC = !0, IC = !0) : "sessionstorage" === cC && Hy._is_supported() ? zC = Hy : "memory" === cC ? zC = Vy : "cookie" === cC && Gy._is_supported() ? (zC = Gy, IC = !0) : FC._is_supported() ? (zC = FC, wC = !0, IC = !0) : Gy._is_supported() ? (zC = Gy, IC = !0) : zC = Vy, this._splitStorageEligible = wC, this._storesIdentityInCookie = IC, zC
      }
      _groupEntryName(CC) {
        return `${this._name}__${CC}`
      }
      _resolveSplitStorage(CC) {
        return this._splitStorageEligible && !!CC.split_storage
      }
      properties() {
        const CC = {};
        return Xg(this.props, ((FC, zC) => {
          const IC = Qk(zC);
          if (!IC || "event" === IC.exposure) {
            var wC;
            if (null == IC || null === (wC = IC.shouldSkipFromEventProperties) || void 0 === wC ? void 0 : wC.call(IC, FC)) return;
            CC[zC] = FC
          }
        })), CC
      }
      load() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !CC) return;
        const FC = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          zC = FC ? py._parse(this._name) : null;
        let IC = {};
        if (FC) try {
          IC = ty(Gy._parse(this._name)), Xg(IC, ((CC, FC) => {
            (Vz(CC) || Rz(CC) || "" === CC) && delete IC[FC]
          }))
        } catch (CC) {}
        const wC = this.JzC._parse(this._name);
        if (wC && (this.props = mg({}, wC)), this._splitStorage && this._loadGroupEntries(), FC && wC) {
          var cC, gC;
          const CC = null == zC ? void 0 : zC[VC],
            FC = null !== (cC = null == zC ? void 0 : zC.$user_state) && void 0 !== cC ? cC : XF,
            yC = wC[VC],
            kC = null !== (gC = wC.$user_state) && void 0 !== gC ? gC : XF;
          if (yC !== CC || kC !== FC) {
            this._cookieIdentityChangePending = !0, this._disabled || Hy._set(yG(this._name), !0);
            const zC = mg({}, this.props);
            ny.forEach((CC => delete zC[CC])), "anonymous" !== kC || "identified" !== FC && "anonymous" !== IC.$user_state && (Vz(CC) || yC === CC) || (tG(zC, IC), delete zC[NC]), this.props = zC;
            const wC = new Set;
            ny.forEach((CC => {
              var FC;
              const zC = null === (FC = Qk(CC)) || void 0 === FC ? void 0 : FC.storageGroup;
              zC && wC.add(zC)
            })), wC.forEach((CC => {
              if (this._disabled) return;
              const FC = {};
              Xg(this.props, ((zC, IC) => {
                var wC;
                (null === (wC = Qk(IC)) || void 0 === wC ? void 0 : wC.storageGroup) === CC && (FC[IC] = zC)
              })), Wz(FC) ? (py._remove(this._groupEntryName(CC)), this._slotState[CC] = {}) : py._set(this._groupEntryName(CC), FC) && (this._slotState[CC] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(FC, CC)
              })
            }))
          }
        }
        Hy._get(yG(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const CC of xk) {
          const FC = py._parse(this._groupEntryName(CC));
          if (FC && !Wz(FC)) {
            const zC = this._slotWriteState(CC);
            zC.persisted = !0, this._mainCarriesGroupKey(CC) || (zC.fingerprint = this._entryFingerprint(FC, CC)), this._groupEntryIsStale(CC, FC) || mg(this.props, FC)
          }
        }
      }
      _mainCarriesGroupKey(CC) {
        return Object.keys(this.props).some((FC => {
          var zC;
          return (null === (zC = Qk(FC)) || void 0 === zC ? void 0 : zC.storageGroup) === CC
        }))
      }
      _groupEntryIsStale(CC, FC) {
        const zC = cG[CC];
        if (!zC) return !1;
        const IC = FC[zC],
          wC = this.props[zC];
        return bz(IC) && bz(wC) && wC > IC
      }
      refreshKey(CC) {
        var FC;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(CC)) return;
        const zC = this._splitStorage ? null === (FC = Qk(CC)) || void 0 === FC ? void 0 : FC.storageGroup : void 0,
          IC = zC ? py._parse(this._groupEntryName(zC)) : this.JzC._parse(this._name);
        if (IC && CC in IC) this._setProp(CC, IC[CC], !1);
        else {
          if (zC) {
            const FC = this.JzC._parse(this._name);
            if (FC && CC in FC) return void this._setProp(CC, FC[CC], !1)
          }
          this._deleteProp(CC, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const CC = this._saveDebounceMs();
        CC > 0 ? Vz(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), CC)) : this._writeNow()
      }
      flush() {
        Vz(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !CC) return;
        CC || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || nG.forEach((CC => this.refreshKey(CC))));
        const FC = !CC && !this._storageMigrationInProgress;
        FC || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const zC = !!FC && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && hg.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(zC && this._crossTabFeatureFlagHandlers.forEach((CC => CC())));
        const IC = this._writeEntry(this.JzC, this._name, this.props, GG);
        "written" === IC && this._rememberCurrentCookieProperties(this.props), "failed" !== IC && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), zC && this._crossTabFeatureFlagHandlers.forEach((CC => CC()))
      }
      _writeNowSplit() {
        const {
          main: CC,
          groups: FC
        } = this._partitionProps(), zC = this._writeEntry(this.JzC, this._name, CC, GG);
        "written" === zC && this._rememberCurrentCookieProperties(CC), "failed" !== zC && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), vG.forEach((CC => {
          var FC;
          (null === (FC = Qk(CC)) || void 0 === FC ? void 0 : FC.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(CC)
        })));
        for (const wC of xk) {
          var IC;
          const CC = FC[wC];
          if (Wz(CC) && !(null === (IC = this._slotState[wC]) || void 0 === IC ? void 0 : IC.persisted)) {
            vG.forEach((CC => {
              var FC;
              (null === (FC = Qk(CC)) || void 0 === FC ? void 0 : FC.storageGroup) === wC && this._pendingCrossTabFeatureFlagChanges.delete(CC)
            }));
            continue
          }
          const zC = this._writeEntry(py, this._groupEntryName(wC), CC, wC);
          "failed" !== zC && vG.forEach((CC => {
            const FC = Qk(CC);
            (null == FC ? void 0 : FC.storageGroup) !== wC || "written" !== zC && FC.volatile || this._pendingCrossTabFeatureFlagChanges.delete(CC)
          }))
        }
      }
      _partitionProps() {
        const CC = {},
          FC = {
            flags: {},
            surveys: {}
          };
        return Xg(this.props, ((zC, IC) => {
          var wC;
          const cC = null === (wC = Qk(IC)) || void 0 === wC ? void 0 : wC.storageGroup;
          cC ? FC[cC][IC] = zC : CC[IC] = zC
        })), {
          main: CC,
          groups: FC
        }
      }
      _entryFingerprint(CC, FC) {
        if (FC === GG) return JSON.stringify(CC) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const zC = {};
        return Xg(CC, ((CC, FC) => {
          var IC;
          zC[FC] = (null === (IC = Qk(FC)) || void 0 === IC ? void 0 : IC.volatile) ? "__volatile__" : CC
        })), JSON.stringify(zC)
      }
      _writeEntry(CC, FC, zC, IC) {
        const wC = this._slotWriteState(IC);
        if (IC !== GG && !wC.bZ && !Vz(wC.fingerprint)) return "skipped";
        let cC;
        try {
          if (cC = this._entryFingerprint(zC, IC), cC === wC.fingerprint) return wC.bZ = !1, "skipped"
        } catch (CC) {
          cC = void 0
        }
        return CC._set(FC, zC, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (wC.bZ = !1, IC !== GG && (wC.persisted = !0), Vz(cC) || (wC.fingerprint = cC), this._splitStorageEligible && (wC.storageValue = py._get(FC)), "written") : (this._config.debug && hg.warn(`failed to persist storage entry "${FC}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: CC = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Vz(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.JzC._remove(this._name, !1), this.JzC._remove(this._name, !0), !CC && this._ownsSplitStorage)
          for (const FC of xk) py._remove(this._groupEntryName(FC));
        CC ? delete this._slotState[GG] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(CC, FC, zC) {
        if (Pz(CC)) {
          this.syncCookieProperties(), Vz(FC) && (FC = "None"), this._expire_days = Vz(zC) ? this._default_expiry : zC;
          let IC = !1;
          if (Xg(CC, ((CC, zC) => {
              this.props.hasOwnProperty(zC) && this.props[zC] !== FC || (this._setProp(zC, CC), IC = !0)
            })), IC) return this.save(), !0
        }
        return !1
      }
      register(CC, FC) {
        if (Pz(CC)) {
          this.syncCookieProperties(), this._expire_days = Vz(FC) ? this._default_expiry : FC;
          let zC = !1;
          if (Xg(CC, ((FC, IC) => {
              CC.hasOwnProperty(IC) && (this.props[IC] !== FC || Pz(FC) || Uz(FC)) && (this._setProp(IC, FC), zC = !0)
            })), zC) return this.save(), !0
        }
        return !1
      }
      unregister(CC) {
        this.syncCookieProperties();
        const FC = "string" == typeof CC ? [CC] : CC;
        let zC = !1;
        for (const IC of FC) IC in this.props && (this._deleteProp(IC), zC = !0);
        zC && this.save()
      }
      update_campaign_params() {
        const CC = null == oF ? void 0 : oF.URL;
        if (CC === this._campaign_params_url) return;
        const FC = jk(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          zC = !Wz(eg(FC));
        return zC && this.register(FC), this._campaign_params_url = CC, zC ? FC : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const CC = null == oF ? void 0 : oF.referrer;
          return CC ? Yk(CC) : {}
        }())
      }
      update_referrer_info() {
        var CC;
        this.register_once({
          $referrer: FG(),
          $referring_domain: (null == oF ? void 0 : oF.referrer) && (null === (CC = Tk(oF.referrer)) || void 0 === CC ? void 0 : CC.host) || CG
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const CC = zG(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [VF]: this._storesIdentityInCookie ? {
            r: kG(CC.r),
            u: CC.u ? kG(CC.u) : void 0
          } : CC
        }, void 0)
      }
      get_initial_props() {
        const CC = {};
        Xg([WF, PF], (FC => {
          const zC = this.props[FC];
          zC && Xg(zC, (function(FC, zC) {
            CC["$initial_" + Nz(zC)] = FC
          }))
        }));
        const FC = this.props[VF];
        if (FC) {
          const zC = function(CC) {
            const FC = IG(CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              zC = {};
            return Xg(FC, (function(CC, FC) {
              zC[`$initial_${Nz(FC)}`] = CC
            })), zC
          }(FC, this._config.disable_capture_url_hashes);
          mg(CC, zC)
        }
        return CC
      }
      safe_merge(CC) {
        return Xg(this.props, (function(FC, zC) {
          zC in CC || (CC[zC] = FC)
        })), CC
      }
      update_config(CC, FC, zC) {
        const IC = CC.persistence !== FC.persistence,
          wC = !((CC, FC) => {
            if (CC.length !== FC.length) return !1;
            const zC = [...CC].sort(),
              IC = [...FC].sort();
            return zC.every(((CC, FC) => CC === IC[FC]))
          })(CC.cookie_persisted_properties || [], FC.cookie_persisted_properties || []),
          cC = IC || wC,
          gC = CC.cookieWinsOnConflict !== FC.cookieWinsOnConflict,
          yC = CC.disable_persistence || !!zC,
          kC = !!this._disabled && !yC;
        yC || this._syncCookieProperties(FC, kC), this._config = CC, !yC && (IC || wC || gC) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Uw(Uw({}, CC), {}, {
          cookie_persisted_properties: FC.cookie_persisted_properties
        }), kC));
        const GC = cC || gC ? this._buildStorage(CC) : this.JzC;
        this._truncateExistingPersonInfoForCookie();
        const vC = this._resolveSplitStorage(CC),
          pC = cC || vC !== this._splitStorage,
          nC = !yC && (pC || CC.cross_subdomain_cookie !== this._cross_subdomain || CC.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(kC);
        this._storageMigrationInProgress = pC;
        try {
          if (this._default_expiry = this._expire_days = CC.cookie_expiration, this.set_disabled(yC), this.set_cross_subdomain(CC.cross_subdomain_cookie), this.set_secure(CC.secure_cookie), pC) {
            const CC = this.props;
            this.clear(), this.JzC = GC, this._splitStorage = vC, this.props = CC, this.save()
          } else gC && (this.JzC = GC, yC || (delete this._slotState[GG], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, nC && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const CC = this.props[VF];
        if (!this._storesIdentityInCookie || !Pz(CC) || "string" != typeof CC.r) return;
        const FC = kG(CC.r),
          zC = "string" == typeof CC.u ? kG(CC.u) : CC.u;
        FC === CC.r && zC === CC.u || this._setProp(VF, Uw(Uw({}, CC), {}, {
          r: FC,
          u: zC
        }))
      }
      set_disabled(CC) {
        this._disabled = CC, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(CC) {
        CC !== this._cross_subdomain && (this._cross_subdomain = CC, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(CC) {
        CC !== this._secure && (this._secure = CC, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(CC, FC) {
        const zC = this.props.__timers || {};
        zC[CC] = FC, this._setProp(QC, zC), this.save()
      }
      remove_event_timer(CC) {
        const FC = this.props.__timers || {},
          zC = FC[CC];
        return Vz(zC) || (delete FC[CC], this._setProp(QC, FC), this.save()), zC
      }
      get_property(CC) {
        return this.props[CC]
      }
      set_property(CC, FC) {
        this._setProp(CC, FC), this.save()
      }
      _setProp(CC, FC) {
        let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var IC;
        const wC = this.props[CC];
        this.props[CC] = FC, zC && ("distinct_id" !== CC && "$user_state" !== CC || wC === FC || (this._localIdentityChangePending = !0), MG(CC) && !NG(wC, FC) && this._metaIdentifierChangePending.add(CC), this._markPendingCrossTabFeatureFlagChanges(CC, wC, FC), (null === (IC = Qk(CC)) || void 0 === IC ? void 0 : IC.volatile) || this._markGroupDirty(CC))
      }
      _deleteProp(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[CC], FC && (pG(CC) && this._setCrossTabFeatureFlagChangesPending(CC, !0), MG(CC) && this._metaIdentifierChangePending.add(CC), this._markGroupDirty(CC))
      }
      _markGroupDirty(CC) {
        var FC;
        const zC = null === (FC = Qk(CC)) || void 0 === FC ? void 0 : FC.storageGroup;
        zC && (this._slotWriteState(zC).bZ = !0)
      }
      _slotWriteState(CC) {
        return this._slotState[CC] || (this._slotState[CC] = {})
      }
    };
    const fG = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      UG = "events",
      SG = "cancelEvents",
      PG = "popover",
      WG = "api",
      VG = "widget",
      aG = "survey shown",
      HG = "survey dismissed",
      RG = "survey sent",
      OG = "$survey_id",
      bG = "$survey_iteration",
      xG = "$survey_last_seen_date",
      ZG = "popover",
      EG = "inline";

    function QG(CC) {
      let FC = !0;
      return {
        dispose() {
          if (FC) {
            FC = !1;
            const zC = CC();
            zC && Sz(zC.then) && zC.then(void 0, (() => {}))
          }
        }
      }
    }
    const DG = "product tour shown",
      uG = "$product_tour_last_seen_date",
      qG = "$product_tour_type",
      dG = Tg("[RateLimiter]");
    var hG = class {
      constructor(CC) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = CC => {
          const FC = CC.text;
          if (FC && FC.length) try {
            (JSON.parse(FC).quota_limited || []).forEach((CC => {
              dG.info(`${CC||"events"} is quota limited.`), this.serverLimits[CC] = (new Date).getTime() + 6e4
            }))
          } catch (CC) {
            return void dG.warn(`could not rate limit - continuing. Error: "${null==CC?void 0:CC.message}"`, {
              text: FC
            })
          }
        }, this.instance = CC, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var CC;
        return (null === (CC = this.instance.config.rate_limiting) || void 0 === CC ? void 0 : CC.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var CC;
        return Math.max((null === (CC = this.instance.config.rate_limiting) || void 0 === CC ? void 0 : CC.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var FC, zC, IC;
        const {
          captureEventsBurstLimit: wC,
          captureEventsPerSecond: cC
        } = this, gC = (new Date).getTime(), yC = null !== (FC = null === (zC = this.instance.persistence) || void 0 === zC ? void 0 : zC.get_property("$capture_rate_limit")) && void 0 !== FC ? FC : {
          tokens: wC,
          last: gC
        };
        yC.tokens += (gC - yC.last) / 1e3 * cC, yC.last = gC, yC.tokens > wC && (yC.tokens = wC);
        const kC = 1 > yC.tokens;
        if (kC || CC || (yC.tokens = Math.max(0, yC.tokens - 1)), kC && !CC) {
          const CC = (bz(yC.dropped) ? yC.dropped : 0) + 1;
          yC.dropped = CC, !this.lastEventRateLimited && this._captureWarning(CC) && (yC.dropped = 0)
        }
        return this.lastEventRateLimited = kC, null === (IC = this.instance.persistence) || void 0 === IC || IC.set_property("$capture_rate_limit", yC), {
          isRateLimited: kC,
          remainingTokens: yC.tokens
        }
      }
      _isPropertyAllowed(CC) {
        const FC = this.instance.config.property_denylist;
        return !Uz(FC) || !FC.includes(CC)
      }
      _triggeringPage() {
        var CC;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Cz ? void 0 : Cz.pathname)) return `${null!==(CC=Cz.origin)&&void 0!==CC?CC:""}${Cz.pathname}`
      }
      _captureWarning(CC) {
        var FC, zC;
        const {
          captureEventsBurstLimit: IC,
          captureEventsPerSecond: wC
        } = this, cC = this._triggeringPage(), gC = this._isPropertyAllowed("$session_id") ? null === (FC = (zC = this.instance).get_session_id) || void 0 === FC ? void 0 : FC.call(zC) : void 0, yC = [`${CC} event(s) dropped since the last warning`, cC ? `triggered on ${cC}` : void 0, gC ? `session ${gC}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${yC}. Config is set to ${wC} events per second and ${IC} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(CC) {
        const FC = this.serverLimits[CC || "events"] || !1;
        return !1 !== FC && (new Date).getTime() < FC
      }
    };
    const TG = Tg("[RemoteConfig]");
    var BG = class {
      constructor(CC) {
        this._instance = CC
      }
      get remoteConfig() {
        var CC;
        return null === (CC = yz._POSTHOG_REMOTE_CONFIG) || void 0 === CC || null === (CC = CC[this._instance.config.token]) || void 0 === CC ? void 0 : CC.config
      }
      _loadRemoteConfigJs(CC) {
        var FC, zC, IC;
        (null === (FC = yz.__PosthogExtensions__) || void 0 === FC ? void 0 : FC.loadExternalDependency) ? null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (IC = zC.loadExternalDependency) || void 0 === IC || IC.call(zC, this._instance, "remote-config", (() => CC(this.remoteConfig))): CC()
      }
      _loadRemoteConfigJSON(CC) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: CC
        })
      }
      load() {
        try {
          if (this.remoteConfig) return TG.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void TG.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((CC => {
            if (!CC) return TG.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((CC => {
              this._onRemoteConfig(CC.json, CC)
            }));
            this._onRemoteConfig(CC)
          }))
        } catch (IC) {
          TG.error("Error loading remote config", IC), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(CC, FC) {
        !CC && FC && (0 === FC.statusCode ? FC.error || TG.warn("Failed to fetch remote config from PostHog.") : TG.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(CC ? {
            ok: !0,
            config: CC
          } : {
            ok: !1
          })
        } catch (CC) {
          TG.error("Error applying remote config", CC)
        }
        if (!1 !== (null == CC ? void 0 : CC.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var zC;
          null === (zC = this._instance.featureFlags) || void 0 === zC || zC.ensureFlagsLoaded()
        } catch (CC) {
          TG.error("Error loading feature flags", CC)
        }
      }
    };
    var XG = Uint8Array,
      mG = Uint16Array,
      LG = Uint32Array,
      lG = new XG([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      eG = new XG([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      sG = new XG([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      jG = function(CC, FC) {
        for (var zC = new mG(31), IC = 0; 31 > IC; ++IC) zC[IC] = FC += 1 << CC[IC - 1];
        var wC = new LG(zC[30]);
        for (IC = 1; 30 > IC; ++IC)
          for (var cC = zC[IC]; zC[IC + 1] > cC; ++cC) wC[cC] = cC - zC[IC] << 5 | IC;
        return [zC, wC]
      },
      KG = jG(lG, 2),
      YG = KG[1];
    KG[0][28] = 258, YG[258] = 28;
    for (var rG = jG(eG, 0)[1], AG = new mG(32768), oG = 0; 32768 > oG; ++oG) {
      var Cv = (43690 & oG) >>> 1 | (21845 & oG) << 1;
      AG[oG] = ((65280 & (Cv = (61680 & (Cv = (52428 & Cv) >>> 2 | (13107 & Cv) << 2)) >>> 4 | (3855 & Cv) << 4)) >>> 8 | (255 & Cv) << 8) >>> 1
    }
    var Fv = function(CC, FC, zC) {
        for (var IC = CC.length, wC = 0, cC = new mG(FC); IC > wC; ++wC) ++cC[CC[wC] - 1];
        var gC, yC = new mG(FC);
        for (wC = 0; FC > wC; ++wC) yC[wC] = yC[wC - 1] + cC[wC - 1] << 1;
        if (zC) {
          gC = new mG(1 << FC);
          var kC = 15 - FC;
          for (wC = 0; IC > wC; ++wC)
            if (CC[wC])
              for (var GC = wC << 4 | CC[wC], vC = FC - CC[wC], pC = yC[CC[wC] - 1]++ << vC, nC = pC | (1 << vC) - 1; nC >= pC; ++pC) gC[AG[pC] >>> kC] = GC
        } else
          for (gC = new mG(IC), wC = 0; IC > wC; ++wC) gC[wC] = AG[yC[CC[wC] - 1]++] >>> 15 - CC[wC];
        return gC
      },
      zv = new XG(288);
    for (oG = 0; 144 > oG; ++oG) zv[oG] = 8;
    for (oG = 144; 256 > oG; ++oG) zv[oG] = 9;
    for (oG = 256; 280 > oG; ++oG) zv[oG] = 7;
    for (oG = 280; 288 > oG; ++oG) zv[oG] = 8;
    var Iv = new XG(32);
    for (oG = 0; 32 > oG; ++oG) Iv[oG] = 5;
    var wv = Fv(zv, 9, 0),
      cv = Fv(Iv, 5, 0),
      gv = function(CC) {
        return (CC / 8 | 0) + (7 & CC && 1)
      },
      yv = function(CC, FC, zC) {
        (null == FC || 0 > FC) && (FC = 0), (null == zC || zC > CC.length) && (zC = CC.length);
        var IC = new(CC instanceof mG ? mG : CC instanceof LG ? LG : XG)(zC - FC);
        return IC.set(CC.subarray(FC, zC)), IC
      },
      kv = function(CC, FC, zC) {
        var IC = FC / 8 | 0;
        CC[IC] |= zC <<= 7 & FC, CC[IC + 1] |= zC >>> 8
      },
      Gv = function(CC, FC, zC) {
        var IC = FC / 8 | 0;
        CC[IC] |= zC <<= 7 & FC, CC[IC + 1] |= zC >>> 8, CC[IC + 2] |= zC >>> 16
      },
      vv = function(CC, FC) {
        for (var zC = [], IC = 0; CC.length > IC; ++IC) CC[IC] && zC.push({
          s: IC,
          f: CC[IC]
        });
        var wC = zC.length,
          cC = zC.slice();
        if (!wC) return [new XG(0), 0];
        if (1 == wC) {
          var gC = new XG(zC[0].s + 1);
          return gC[zC[0].s] = 1, [gC, 1]
        }
        zC.sort((function(CC, FC) {
          return CC.f - FC.f
        })), zC.push({
          s: -1,
          f: 25001
        });
        var yC = zC[0],
          kC = zC[1],
          GC = 0,
          vC = 1,
          pC = 2;
        for (zC[0] = {
            s: -1,
            f: yC.f + kC.f,
            l: yC,
            r: kC
          }; vC != wC - 1;) yC = zC[zC[pC].f > zC[GC].f ? GC++ : pC++], kC = zC[GC != vC && zC[pC].f > zC[GC].f ? GC++ : pC++], zC[vC++] = {
          s: -1,
          f: yC.f + kC.f,
          l: yC,
          r: kC
        };
        var nC = cC[0].s;
        for (IC = 1; wC > IC; ++IC) cC[IC].s > nC && (nC = cC[IC].s);
        var MC = new mG(nC + 1),
          NC = pv(zC[vC - 1], MC, 0);
        if (NC > FC) {
          IC = 0;
          var iC = 0,
            tC = NC - FC,
            JC = 1 << tC;
          for (cC.sort((function(CC, FC) {
              return MC[FC.s] - MC[CC.s] || CC.f - FC.f
            })); wC > IC; ++IC) {
            var fC = cC[IC].s;
            if (FC >= MC[fC]) break;
            iC += JC - (1 << NC - MC[fC]), MC[fC] = FC
          }
          for (iC >>>= tC; iC > 0;) {
            var UC = cC[IC].s;
            FC > MC[UC] ? iC -= 1 << FC - MC[UC]++ - 1 : ++IC
          }
          for (; IC >= 0 && iC; --IC) {
            var SC = cC[IC].s;
            MC[SC] == FC && (--MC[SC], ++iC)
          }
          NC = FC
        }
        return [new XG(MC), NC]
      },
      pv = function(CC, FC, zC) {
        return -1 == CC.s ? Math.max(pv(CC.l, FC, zC + 1), pv(CC.r, FC, zC + 1)) : FC[CC.s] = zC
      },
      nv = function(CC) {
        for (var FC = CC.length; FC && !CC[--FC];);
        for (var zC = new mG(++FC), IC = 0, wC = CC[0], cC = 1, gC = function(CC) {
            zC[IC++] = CC
          }, yC = 1; FC >= yC; ++yC)
          if (CC[yC] == wC && yC != FC) ++cC;
          else {
            if (!wC && cC > 2) {
              for (; cC > 138; cC -= 138) gC(32754);
              cC > 2 && (gC(cC > 10 ? cC - 11 << 5 | 28690 : cC - 3 << 5 | 12305), cC = 0)
            } else if (cC > 3) {
              for (gC(wC), --cC; cC > 6; cC -= 6) gC(8304);
              cC > 2 && (gC(cC - 3 << 5 | 8208), cC = 0)
            }
            for (; cC--;) gC(wC);
            cC = 1, wC = CC[yC]
          } return [zC.subarray(0, IC), FC]
      },
      Mv = function(CC, FC) {
        for (var zC = 0, IC = 0; FC.length > IC; ++IC) zC += CC[IC] * FC[IC];
        return zC
      },
      Nv = function(CC, FC, zC) {
        var IC = zC.length,
          wC = gv(FC + 2);
        CC[wC] = 255 & IC, CC[wC + 1] = IC >>> 8, CC[wC + 2] = 255 ^ CC[wC], CC[wC + 3] = 255 ^ CC[wC + 1];
        for (var cC = 0; IC > cC; ++cC) CC[wC + cC + 4] = zC[cC];
        return 8 * (wC + 4 + IC)
      },
      iv = function(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC) {
        kv(FC, vC++, zC), ++wC[256];
        for (var pC = vv(wC, 15), nC = pC[0], MC = pC[1], NC = vv(cC, 15), iC = NC[0], tC = NC[1], JC = nv(nC), fC = JC[0], UC = JC[1], SC = nv(iC), PC = SC[0], WC = SC[1], VC = new mG(19), aC = 0; fC.length > aC; ++aC) VC[31 & fC[aC]]++;
        for (aC = 0; PC.length > aC; ++aC) VC[31 & PC[aC]]++;
        for (var HC = vv(VC, 7), RC = HC[0], OC = HC[1], bC = 19; bC > 4 && !RC[sG[bC - 1]]; --bC);
        var xC, ZC, EC, QC, DC = GC + 5 << 3,
          uC = Mv(wC, zv) + Mv(cC, Iv) + gC,
          qC = Mv(wC, nC) + Mv(cC, iC) + gC + 14 + 3 * bC + Mv(VC, RC) + (2 * VC[16] + 3 * VC[17] + 7 * VC[18]);
        if (uC >= DC && qC >= DC) return Nv(FC, vC, CC.subarray(kC, kC + GC));
        if (kv(FC, vC, 1 + (uC > qC)), vC += 2, uC > qC) {
          xC = Fv(nC, MC, 0), ZC = nC, EC = Fv(iC, tC, 0), QC = iC;
          var dC = Fv(RC, OC, 0);
          for (kv(FC, vC, UC - 257), kv(FC, vC + 5, WC - 1), kv(FC, vC + 10, bC - 4), vC += 14, aC = 0; bC > aC; ++aC) kv(FC, vC + 3 * aC, RC[sG[aC]]);
          vC += 3 * bC;
          for (var hC = [fC, PC], TC = 0; 2 > TC; ++TC) {
            var BC = hC[TC];
            for (aC = 0; BC.length > aC; ++aC) kv(FC, vC, dC[XC = 31 & BC[aC]]), vC += RC[XC], XC > 15 && (kv(FC, vC, BC[aC] >>> 5 & 127), vC += BC[aC] >>> 12)
          }
        } else xC = wv, ZC = zv, EC = cv, QC = Iv;
        for (aC = 0; yC > aC; ++aC)
          if (IC[aC] > 255) {
            var XC;
            Gv(FC, vC, xC[257 + (XC = IC[aC] >>> 18 & 31)]), vC += ZC[XC + 257], XC > 7 && (kv(FC, vC, IC[aC] >>> 23 & 31), vC += lG[XC]);
            var mC = 31 & IC[aC];
            Gv(FC, vC, EC[mC]), vC += QC[mC], mC > 3 && (Gv(FC, vC, IC[aC] >>> 5 & 8191), vC += eG[mC])
          } else Gv(FC, vC, xC[IC[aC]]), vC += ZC[IC[aC]];
        return Gv(FC, vC, xC[256]), vC + ZC[256]
      },
      tv = new LG([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Jv = (new XG(0), function() {
        for (var CC = new LG(256), FC = 0; 256 > FC; ++FC) {
          for (var zC = FC, IC = 9; --IC;) zC = (1 & zC && 3988292384) ^ zC >>> 1;
          CC[FC] = zC
        }
        return CC
      }()),
      fv = function(CC, FC, zC) {
        for (; zC; ++FC) CC[FC] = zC, zC >>>= 8
      };

    function Uv(CC, FC) {
      void 0 === FC && (FC = {});
      var zC = function() {
          var CC = 4294967295;
          return {
            p(FC) {
              for (var zC = CC, IC = 0; FC.length > IC; ++IC) zC = Jv[255 & zC ^ FC[IC]] ^ zC >>> 8;
              CC = zC
            },
            d: () => 4294967295 ^ CC
          }
        }(),
        IC = CC.length;
      zC.p(CC);
      var wC, cC, gC, yC, kC = (yC = 10 + ((wC = FC).filename && wC.filename.length + 1 || 0), function(CC, FC, zC, IC, wC, cC) {
          var gC = CC.length,
            yC = new XG(IC + gC + 5 * (1 + Math.floor(gC / 7e3)) + 8),
            kC = yC.subarray(IC, yC.length - 8),
            GC = 0;
          if (!FC || 8 > gC)
            for (var vC = 0; gC >= vC; vC += 65535) {
              var pC = vC + 65535;
              gC > pC ? GC = Nv(kC, GC, CC.subarray(vC, pC)) : (kC[vC] = cC, GC = Nv(kC, GC, CC.subarray(vC, gC)))
            } else {
              for (var nC = tv[FC - 1], MC = nC >>> 13, NC = 8191 & nC, iC = (1 << zC) - 1, tC = new mG(32768), JC = new mG(iC + 1), fC = Math.ceil(zC / 3), UC = 2 * fC, SC = function(FC) {
                  return (CC[FC] ^ CC[FC + 1] << fC ^ CC[FC + 2] << UC) & iC
                }, PC = new LG(25e3), WC = new mG(288), VC = new mG(32), aC = 0, HC = 0, RC = (vC = 0, 0), OC = 0, bC = 0; gC > vC; ++vC) {
                var xC = SC(vC),
                  ZC = 32767 & vC,
                  EC = JC[xC];
                if (tC[ZC] = EC, JC[xC] = ZC, vC >= OC) {
                  var QC = gC - vC;
                  if ((aC > 7e3 || RC > 24576) && QC > 423) {
                    GC = iv(CC, kC, 0, PC, WC, VC, HC, RC, bC, vC - bC, GC), RC = aC = HC = 0, bC = vC;
                    for (var DC = 0; 286 > DC; ++DC) WC[DC] = 0;
                    for (DC = 0; 30 > DC; ++DC) VC[DC] = 0
                  }
                  var uC = 2,
                    qC = 0,
                    dC = NC,
                    hC = ZC - EC & 32767;
                  if (QC > 2 && xC == SC(vC - hC))
                    for (var TC = Math.min(MC, QC) - 1, BC = Math.min(32767, vC), XC = Math.min(258, QC); BC >= hC && --dC && ZC != EC;) {
                      if (CC[vC + uC] == CC[vC + uC - hC]) {
                        for (var mC = 0; XC > mC && CC[vC + mC] == CC[vC + mC - hC]; ++mC);
                        if (mC > uC) {
                          if (uC = mC, qC = hC, mC > TC) break;
                          var LC = Math.min(hC, mC - 2),
                            lC = 0;
                          for (DC = 0; LC > DC; ++DC) {
                            var eC = vC - hC + DC + 32768 & 32767,
                              sC = eC - tC[eC] + 32768 & 32767;
                            sC > lC && (lC = sC, EC = eC)
                          }
                        }
                      }
                      hC += (ZC = EC) - (EC = tC[ZC]) + 32768 & 32767
                    }
                  if (qC) {
                    PC[RC++] = 268435456 | YG[uC] << 18 | rG[qC];
                    var jC = 31 & YG[uC],
                      KC = 31 & rG[qC];
                    HC += lG[jC] + eG[KC], ++WC[257 + jC], ++VC[KC], OC = vC + uC, ++aC
                  } else PC[RC++] = CC[vC], ++WC[CC[vC]]
                }
              }
              GC = iv(CC, kC, cC, PC, WC, VC, HC, RC, bC, vC - bC, GC)
            }
          return yv(yC, 0, IC + gv(GC) + 8)
        }(cC = CC, null == (gC = FC).level ? 6 : gC.level, null == gC.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(cC.length)))) : 12 + gC.mem, yC, 0, !0)),
        GC = kC.length;
      return function(CC, FC) {
        var zC = FC.filename;
        if (CC[0] = 31, CC[1] = 139, CC[2] = 8, CC[8] = 2 > FC.level ? 4 : 9 == FC.level ? 2 : 0, CC[9] = 3, 0 != FC.mtime && fv(CC, 4, Math.floor(new Date(FC.mtime || Date.now()) / 1e3)), zC) {
          CC[3] = 8;
          for (var IC = 0; zC.length >= IC; ++IC) CC[IC + 10] = zC.charCodeAt(IC)
        }
      }(kC, FC), fv(kC, GC - 8, zC.d()), fv(kC, GC - 4, IC), kC
    }
    const Sv = !!zz || !!Fz,
      Pv = new WeakMap,
      Wv = "text/plain";
    let Vv = 0,
      av = !1;
    const Hv = (CC, FC) => {
        const [zC, IC] = CC.split("#"), [wC, cC] = zC.split("?");
        if (!cC) return CC;
        const gC = cC.split("&").filter((CC => CC.split("=")[0] !== FC)).join("&");
        return `${wC}${gC?`?${gC}`:""}${IC?`#${IC}`:""}`
      },
      Rv = function(CC, FC) {
        let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var IC;
        const [wC, cC] = CC.split("?"), gC = Uw({}, FC), yC = null !== (IC = null == cC ? void 0 : cC.split("&").map((CC => {
          var FC;
          const [IC, wC] = CC.split("="), cC = zC && null !== (FC = gC[IC]) && void 0 !== FC ? FC : wC;
          return delete gC[IC], `${IC}=${cC}`
        }))) && void 0 !== IC ? IC : [], kC = function(CC) {
          let FC, zC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const wC = [];
          return Xg(CC, (function(CC, IC) {
            Vz(CC) || Vz(IC) || "undefined" === IC || (FC = encodeURIComponent((CC => CC instanceof File)(CC) ? CC.name : CC.toString()), zC = encodeURIComponent(IC), wC[wC.length] = zC + "=" + FC)
          })), wC.join(IC)
        }(gC);
        return kC && yC.push(kC), yC.length > 0 ? `${wC}?${yC.join("&")}` : wC
      },
      Ov = CC => {
        if (CC._encodedBody) return CC._encodedBody;
        const {
          data: FC,
          compression: zC
        } = CC;
        if (!FC) return;
        if (zC === fG.GZipJS) {
          const CC = Uv(function(CC) {
            var FC = CC.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(CC);
            for (var zC = new XG(CC.length + (CC.length >>> 1)), IC = 0, wC = function(CC) {
                zC[IC++] = CC
              }, cC = 0; FC > cC; ++cC) {
              if (IC + 5 > zC.length) {
                var gC = new XG(IC + 8 + (FC - cC << 1));
                gC.set(zC), zC = gC
              }
              var yC = CC.charCodeAt(cC);
              128 > yC ? wC(yC) : 2048 > yC ? (wC(192 | yC >>> 6), wC(128 | 63 & yC)) : yC > 55295 && 57344 > yC ? (wC(240 | (yC = 65536 + (1047552 & yC) | 1023 & CC.charCodeAt(++cC)) >>> 18), wC(128 | yC >>> 12 & 63), wC(128 | yC >>> 6 & 63), wC(128 | 63 & yC)) : (wC(224 | yC >>> 12), wC(128 | yC >>> 6 & 63), wC(128 | 63 & yC))
            }
            return yv(zC, 0, IC)
          }(hk(FC)), {
            mtime: 0
          });
          return {
            contentType: Wv,
            body: CC.buffer.slice(CC.byteOffset, CC.byteOffset + CC.byteLength),
            estimatedSize: CC.byteLength
          }
        }
        if (zC === fG.Base64) {
          const CC = function(CC) {
              return CC ? btoa(encodeURIComponent(CC).replace(/%([0-9A-F]{2})/g, ((CC, FC) => String.fromCharCode(parseInt(FC, 16))))) : CC
            }(hk(FC)),
            zC = (CC => "data=" + encodeURIComponent("string" == typeof CC ? CC : hk(CC)))(CC);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: zC,
            estimatedSize: new Blob([zC]).size
          }
        }
        const IC = hk(FC);
        return {
          contentType: "application/json",
          body: IC,
          estimatedSize: new Blob([IC]).size
        }
      },
      bv = CC => {
        const FC = () => "sendBeacon" === CC.transport ? {
          url: Rv(CC.url, {
            compression: fG.Base64
          }),
          encodedBody: Ov(Uw(Uw({}, CC), {}, {
            compression: fG.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Hv(CC.url, "compression"),
          encodedBody: Ov(Uw(Uw({}, CC), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let zC;
        try {
          zC = Ov(CC)
        } catch (zC) {
          if (Uc(CC.compression, Bk(CC.url, "compression"))) return hg.error("Failed to gzip request body, sending uncompressed payload", zC), FC();
          throw zC
        }
        return zC && Uc(CC.compression, Bk(CC.url, "compression")) && !((IC = zC.body) instanceof ArrayBuffer ? fc(new Uint8Array(IC)) : ArrayBuffer.isView(IC) && fc(new Uint8Array(IC.buffer, IC.byteOffset, IC.byteLength))) ? (av = !0, FC()) : {
          url: CC.url,
          encodedBody: zC
        };
        var IC
      },
      xv = CC => {
        try {
          return bv(CC)
        } catch (cC) {
          var FC;
          return hg.error(cC), void(null === (FC = CC.callback) || void 0 === FC || FC.call(CC, {
            statusCode: 0,
            error: cC
          }))
        }
      },
      Zv = function() {
        var CC = Lz((function*(CC) {
          const FC = yield function(CC) {
            return Hc.apply(this, arguments)
          }(hk(CC.data), cC.DEBUG, {
            rethrow: !0
          });
          if (!FC) return CC;
          const zC = yield FC.arrayBuffer();
          return Uw(Uw({}, CC), {}, {
            _encodedBody: {
              contentType: Wv,
              body: zC,
              estimatedSize: zC.byteLength
            }
          })
        }));
        return function(FC) {
          return CC.apply(this, arguments)
        }
      }(),
      Ev = /Failed to fetch|NetworkError|Load failed/i,
      Qv = CC => "TypeError" === (null == CC ? void 0 : CC.name) && Ev.test((null == CC ? void 0 : CC.message) || ""),
      Dv = CC => {
        try {
          const FC = function(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof CC || !CC) return;
            const zC = CC.trim(),
              IC = /^\d+\s*,/.test(zC) ? zC.slice(0, zC.indexOf(",")).trim() : zC;
            if (/^\d+$/.test(IC)) {
              const CC = 1e3 * Math.min(Number(IC), 300);
              return CC > 0 ? CC : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(IC)) return;
            const wC = /^\w{3} \w{3} /.test(IC) ? IC + " GMT" : IC,
              cC = Date.parse(wC) - FC;
            return Number.isFinite(cC) && cC > 0 ? Math.min(cC, gw) : void 0
          }(CC());
          return Vz(FC) ? void 0 : Math.min(FC, 3e4)
        } catch (CC) {
          return
        }
      },
      uv = CC => {
        const FC = xv(CC);
        if (!FC) return;
        const zC = new zz;
        Pv.set(zC, !0);
        const {
          url: IC,
          encodedBody: wC
        } = FC;
        zC.open(CC.method || "GET", IC, !0);
        const {
          contentType: cC,
          body: gC
        } = null != wC ? wC : {};
        Xg(CC.headers, (function(CC, FC) {
          zC.setRequestHeader(FC, CC)
        })), cC && zC.setRequestHeader("Content-Type", cC), CC.timeout && (zC.timeout = CC.timeout), zC.onreadystatechange = () => {
          if (4 === zC.readyState) {
            var FC;
            const IC = {
              statusCode: zC.status,
              text: zC.responseText
            };
            if (200 === zC.status) try {
              IC.json = JSON.parse(zC.responseText)
            } catch (CC) {}
            null === (FC = CC.callback) || void 0 === FC || FC.call(CC, IC, Dv((() => zC.getResponseHeader("Retry-After"))))
          }
        }, zC.send(gC)
      },
      qv = CC => {
        const FC = xv(CC);
        if (!FC) return;
        const {
          url: zC,
          encodedBody: IC
        } = FC, {
          contentType: wC,
          body: cC,
          estimatedSize: gC
        } = null != IC ? IC : {}, yC = new Headers;
        Xg(CC.headers, (function(CC, FC) {
          yC.append(FC, CC)
        })), wC && yC.append("Content-Type", wC);
        let kC = null,
          GC = !1;
        if (Iz) {
          const FC = new Iz;
          kC = {
            signal: FC.signal,
            timeout: setTimeout((() => {
              GC = !0;
              try {
                FC.abort(vw("AbortError", "PostHog request timed out" + ((zC = CC.timeout) ? ` after ${zC}ms` : "")))
              } catch (CC) {
                pC(CC)
              }
              var zC
            }), CC.timeout)
          }
        }
        let vC = !1;
        const pC = FC => {
          var zC;
          vC || (vC = !0, GC && "AbortError" === (null == FC ? void 0 : FC.name) || Qv(FC) ? hg.warn(FC) : hg.error(FC), null === (zC = CC.callback) || void 0 === zC || zC.call(CC, {
            statusCode: 0,
            error: FC
          }))
        };
        let nC = 0;
        const MC = () => {
          Vv -= nC, nC = 0, kC && clearTimeout(kC.timeout)
        };
        try {
          const FC = Uw({
              method: (null == CC ? void 0 : CC.method) || "GET",
              headers: yC,
              referrerPolicy: "strict-origin",
              body: cC,
              signal: null == kC ? void 0 : kC.signal
            }, CC.fetchOptions),
            IC = null != gC ? gC : Vz(cC) ? 0 : void 0;
          FC.keepalive = "POST" === FC.method && !CC._keepaliveDisabled && !1 !== FC.keepalive && FC.body === cC && !Vz(IC) && IC >= 0 && 52428.8 > Vv + IC, FC.keepalive && (nC = IC, Vv += nC), Fz(zC, FC).then((FC => FC.text().then((zC => {
            var IC;
            if (vC) return;
            const wC = {
              statusCode: FC.status,
              text: zC
            };
            if (200 === FC.status) try {
              wC.json = JSON.parse(zC)
            } catch (CC) {
              hg.error(CC)
            }
            vC = !0, MC(), null === (IC = CC.callback) || void 0 === IC || IC.call(CC, wC, Dv((() => FC.headers.get("Retry-After"))))
          })))).catch((CC => {
            MC(), pC(CC)
          })).finally(MC)
        } catch (CC) {
          MC(), pC(CC)
        }
      },
      dv = CC => {
        try {
          var FC;
          const {
            url: zC,
            encodedBody: IC
          } = bv(CC), {
            contentType: wC,
            body: cC,
            estimatedSize: gC
          } = null != IC ? IC : {};
          if (!cC) return;
          const yC = cC instanceof Blob ? cC : new Blob([cC], {
            type: wC
          });
          if (AF.sendBeacon(zC, yC)) return;
          const kC = Uz(CC.data) ? CC.data : null === (FC = CC.data) || void 0 === FC ? void 0 : FC.batch;
          if (Uz(kC) && kC.length > 1 && (null != gC ? gC : 0) > 16384) {
            const FC = Math.ceil(kC.length / 2),
              zC = FC => Uz(CC.data) ? FC : Uw(Uw({}, CC.data), {}, {
                batch: FC
              });
            return dv(Uw(Uw({}, CC), {}, {
              data: zC(kC.slice(0, FC))
            })), void dv(Uw(Uw({}, CC), {}, {
              data: zC(kC.slice(FC))
            }))
          }
          hg.warn(`Beacon of ~${null!=gC?gC:0} bytes was rejected by the browser, falling back to ${Fz?"fetch":"XHR"}`), Fz ? qv(Uw(Uw({}, CC), {}, {
            _keepaliveDisabled: !0
          })) : uv(CC)
        } catch (CC) {
          hg.warn("Beacon send failed", CC)
        }
      },
      hv = (CC, FC, zC, IC) => {
        const wC = "query" === IC ? "POST" === FC ? "sent_at" : "_" : void 0;
        return Rv(zC === fG.GZipJS ? Hv(CC, "compression") : CC, Uw(Uw({}, wC ? {
          [wC]: Date.now().toString()
        } : {}), zC === fG.GZipJS ? {} : {
          compression: zC
        }))
      },
      Tv = (() => {
        const CC = [];
        return Fz && CC.push({
          transport: "fetch",
          method: qv
        }), zz && CC.push({
          transport: "XHR",
          method: uv
        }), (null == AF ? void 0 : AF.sendBeacon) && CC.push({
          transport: "sendBeacon",
          method: dv
        }), CC
      })();
    let Bv = !Sv && -1 === (null == cz ? void 0 : cz.indexOf("MSIE")) && -1 === (null == cz ? void 0 : cz.indexOf("Mozilla"));

    function Xv(CC, FC, zC) {
      var IC, wC, cC;
      zC && (FC = Uw(Uw({}, FC), {}, {
        callback: CC => zC(CC)
      })), CC.__loaded ? Bv ? CC.__request_queue.push(FC) : CC.rateLimiter.isServerRateLimited(FC.batchKey) ? FC.fireCallbackOnDrop && (null === (wC = FC.callback) || void 0 === wC || wC.call(FC, {
        statusCode: 429
      })) : (FC.transport = FC.transport || CC.config.api_transport, FC.headers = Uw(Uw({}, CC.config.request_headers), FC.headers), FC.compression = "best-available" === FC.compression ? null !== (IC = CC.compression) && void 0 !== IC ? IC : FC.compressionFallback : FC.compression, (Vz(CC.config.disable_beacon) ? CC.config.__preview_disable_beacon : CC.config.disable_beacon) && (FC.disableTransport = ["sendBeacon"]), FC.fetchOptions = FC.fetchOptions || CC.config.fetch_options, ((CC, FC) => {
        var zC, IC, wC;
        const cC = Uw(Uw({}, CC), {}, {
          callback: null != FC ? FC : FC => {
            var zC;
            return null === (zC = CC.callback) || void 0 === zC ? void 0 : zC.call(CC, FC)
          }
        });
        cC.timeout = cC.timeout || 6e4;
        const gC = null !== (zC = cC.transport) && void 0 !== zC ? zC : "fetch";
        "sendBeacon" === gC && Vz(cC.compression) && cC.data && (cC.compression = fG.Base64), "POST" === cC.method && cC.data && ("capture-body" === cC.timestampMode ? cC.data = (CC => {
          var FC, zC;
          const IC = (Uz(CC) ? CC : [CC]).map((CC => Uw(Uw({}, CC), CC.timestamp instanceof Date && !isNaN(CC.timestamp.getTime()) ? {
              timestamp: CC.timestamp.toISOString()
            } : {}))),
            wC = IC[0];
          return {
            api_key: null !== (FC = null == wC || null === (zC = wC.properties) || void 0 === zC ? void 0 : zC.token) && void 0 !== FC ? FC : null == wC ? void 0 : wC.token,
            batch: IC,
            sent_at: (new Date).toISOString()
          }
        })(cC.data) : "body" === cC.timestampMode && (cC.data = function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Uz(CC) ? CC.map((CC => Uw(Uw({}, CC), {}, {
            sent_at: FC
          }))) : Uw(Uw({}, CC), {}, {
            sent_at: FC
          })
        }(cC.data))), cC.url = hv(cC.url, cC.method, cC.compression, cC.timestampMode);
        const yC = Tv.filter((CC => !cC.disableTransport || !CC.transport || !cC.disableTransport.includes(CC.transport))),
          kC = null !== (IC = null === (wC = function(CC, FC) {
            for (let zC = 0; CC.length > zC; zC++)
              if (FC(CC[zC])) return CC[zC]
          }(yC, (CC => CC.transport === gC))) || void 0 === wC ? void 0 : wC.method) && void 0 !== IC ? IC : yC[0].method;
        if (!kC) throw new Error("No available transport method");
        const GC = CC => {
          try {
            kC(CC)
          } catch (CC) {
            var FC;
            Qv(CC) ? hg.warn(CC) : hg.error(CC), null === (FC = cC.callback) || void 0 === FC || FC.call(cC, {
              statusCode: 0,
              error: CC
            })
          }
        };
        "sendBeacon" !== gC && !cC.preferSyncCompression && cC.data && cC.compression === fG.GZipJS && wz && "undefined" != typeof Promise && !av ? Zv(cC).then((CC => {
          GC(CC)
        })).catch((FC => {
          if (Sc(FC)) return av = !0, void GC(Uw(Uw({}, cC), {}, {
            compression: void 0,
            url: hv(CC.url, CC.method, void 0, CC.timestampMode)
          }));
          (CC => {
            if (!CC || "object" != typeof CC) return !1;
            const FC = "name" in CC ? String(CC.name) : "";
            return Sc(CC) || FC === Jc
          })(FC) && (av = !0), GC(cC)
        })) : GC(cC)
      })(FC, ((IC, wC) => {
        var cC, gC, yC;
        CC.rateLimiter.checkForLimiting(IC), 400 > IC.statusCode || null === (cC = (gC = CC.config).on_request_error) || void 0 === cC || cC.call(gC, IC), zC ? zC(IC, wC) : null === (yC = FC.callback) || void 0 === yC || yC.call(FC, IC)
      }))) : FC.fireCallbackOnDrop && (null === (cC = FC.callback) || void 0 === cC || cC.call(FC, {
        statusCode: 0
      }))
    }
    var mv = class {
      constructor(CC, FC) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = jz((null == FC ? void 0 : FC.flush_interval_ms) || 3e3, 250, 5e3, hg.createLogger("flush interval"), 3e3), this._sendRequest = CC
      }
      enqueue(CC) {
        this._queue.push(CC), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const CC = this._queue.length > 0 ? this._formatQueue() : {},
          FC = Object.values(CC);
        [...FC.filter((CC => 0 === CC.url.indexOf("/e"))), ...FC.filter((CC => 0 !== CC.url.indexOf("/e")))].map((CC => {
          this._sendRequestSafely(Uw(Uw({}, CC), {}, {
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
          const CC = this._formatQueue();
          for (const FC in CC) this._sendRequestSafely(CC[FC])
        }
      }
      _sendRequestSafely(CC, FC) {
        try {
          this._sendRequest(CC, FC)
        } catch (CC) {
          hg.error(CC)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const CC = {},
          FC = {};
        Xg(this._queue, (zC => {
          var IC;
          const wC = zC,
            cC = ((wC ? wC.batchKey : null) || wC.url) + (wC.batchGroup ? `:${wC.batchGroup}` : "");
          Vz(CC[cC]) && (CC[cC] = Uw(Uw({}, wC), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), FC[cC] = []), null === (IC = CC[cC].data) || void 0 === IC || IC.push(wC.data), wC.callback && FC[cC].push(wC.callback)
        }));
        for (const zC in FC) {
          const IC = FC[zC];
          IC.length && (CC[zC].callback = CC => {
            for (const FC of IC) FC(CC)
          })
        }
        return this._queue = [], CC
      }
    };
    const Lv = ["retriesPerformedSoFar"];
    var lv = class {
        constructor(CC) {
          this._instance = CC, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Vz(YF) && "onLine" in YF.navigator) {
            if (this._areWeOnline = YF.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Yg(YF, "online", this._onlineListener), Yg(YF, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(CC, FC) {
          let {
            retriesPerformedSoFar: zC
          } = CC, IC = Rc(CC, Lv);
          xz(zC) && (IC.url = Rv(IC.url, {
            retry_count: zC
          })), Xv(this._instance, FC ? Uw(Uw({}, IC), {}, {
            transport: FC
          }) : IC, ((CC, FC) => {
            var wC;
            if (200 !== CC.statusCode && (400 > CC.statusCode || CC.statusCode >= 500)) {
              if ((0 === CC.statusCode ? 3 : 10) > (null != zC ? zC : 0)) return void this._enqueue(Uw({
                retriesPerformedSoFar: zC
              }, IC), FC);
              0 === CC.statusCode && hg.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=zC?zC:0} retries.`)
            }
            null === (wC = IC.callback) || void 0 === wC || wC.call(IC, CC)
          }))
        }
        _enqueue(CC, FC) {
          const zC = CC.retriesPerformedSoFar || 0;
          CC.retriesPerformedSoFar = zC + 1;
          const IC = Math.max(function(CC) {
              const FC = 3e3 * Math.pow(2, CC),
                zC = FC / 2,
                IC = Math.min(18e5, FC),
                wC = (Math.random() - .5) * (IC - zC);
              return Math.ceil(IC + wC)
            }(zC), null != FC ? FC : 0),
            wC = Date.now() + IC;
          this._queue.push({
            retryAt: wC,
            requestOptions: CC
          });
          let cC = `Enqueued failed request for retry in ${IC}`;
          navigator.onLine || (cC += " (Browser is offline)"), hg.warn(cC), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const CC = Date.now(),
            FC = [],
            zC = this._queue.filter((zC => CC > zC.retryAt || (FC.push(zC), !1)));
          if (this._queue = FC, zC.length > 0)
            for (const {
                requestOptions: IC
              }
              of zC) this.retriableRequest(IC)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Vz(YF) || (this._onlineListener && (YF.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (YF.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: CC
            }
            of this._queue) try {
            this._instance._send_request(Uw(Uw({}, CC), {}, {
              callback: Uz(CC.data) ? void 0 : CC.callback,
              transport: "sendBeacon"
            }))
          } catch (IC) {
            hg.error(IC)
          }
          this._queue = []
        }
      },
      ev = class {
        constructor(CC) {
          this._instance = CC, this._updateScrollData = () => {
            var CC, FC, zC, IC;
            this._context || (this._context = {});
            const wC = this.scrollElement(),
              cC = this.scrollY(),
              gC = wC ? Math.max(0, wC.scrollHeight - wC.clientHeight) : 0,
              yC = cC + ((null == wC ? void 0 : wC.clientHeight) || 0),
              kC = (null == wC ? void 0 : wC.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(cC), this._context.maxScrollY = Math.max(cC, null !== (CC = this._context.maxScrollY) && void 0 !== CC ? CC : 0), this._context.maxScrollHeight = Math.max(gC, null !== (FC = this._context.maxScrollHeight) && void 0 !== FC ? FC : 0), this._context.lastContentY = yC, this._context.maxContentY = Math.max(yC, null !== (zC = this._context.maxContentY) && void 0 !== zC ? zC : 0), this._context.maxContentHeight = Math.max(kC, null !== (IC = this._context.maxContentHeight) && void 0 !== IC ? IC : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const CC = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), CC
        }
        startMeasuringScrollPosition() {
          Yg(YF, "scroll", this._updateScrollData, {
            capture: !0
          }), Yg(YF, "scrollend", this._updateScrollData, {
            capture: !0
          }), Yg(YF, "resize", this._updateScrollData)
        }
        scrollElement() {
          var CC;
          if (!this._scrollRoot) return null == YF || null === (CC = YF.document) || void 0 === CC ? void 0 : CC.documentElement;
          {
            const CC = Uz(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const zC of CC) {
              var FC;
              const CC = null == YF || null === (FC = YF.document) || void 0 === FC ? void 0 : FC.querySelector(zC);
              if (CC) return CC
            }
          }
        }
        _scrollPosition(CC) {
          var FC, zC;
          const IC = "y" === CC ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const CC = this.scrollElement();
            return CC && CC[IC] || 0
          }
          return YF ? "y" === CC ? YF.scrollY || YF.pageYOffset || (null === (FC = YF.document) || void 0 === FC || null === (FC = FC.documentElement) || void 0 === FC ? void 0 : FC.scrollTop) || 0 : YF.scrollX || YF.pageXOffset || (null === (zC = YF.document) || void 0 === zC || null === (zC = zC.documentElement) || void 0 === zC ? void 0 : zC.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const sv = CC => zG(null == CC ? void 0 : CC.config.mask_personal_data_properties, null == CC ? void 0 : CC.config.custom_personal_data_properties, null == CC ? void 0 : CC.config.disable_capture_url_hashes);
    var jv = class {
        constructor(CC, FC, zC, IC) {
          this._onSessionIdCallback = CC => {
            const FC = this._getStored();
            if (FC && FC.sessionId === CC) return;
            const zC = {
              sessionId: CC,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [UF]: zC
            })
          }, this._instance = CC, this._sessionIdManager = FC, this._persistence = zC, this._sessionSourceParamGenerator = IC || sv, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[UF]
        }
        getSetOnceProps() {
          var CC;
          const FC = null === (CC = this._getStored()) || void 0 === CC ? void 0 : CC.props;
          return FC ? "r" in FC ? IG(FC, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: FC.referringDomain,
            $pathname: FC.initialPathName,
            utm_source: FC.utm_source,
            utm_campaign: FC.utm_campaign,
            utm_medium: FC.utm_medium,
            utm_content: FC.utm_content,
            utm_term: FC.utm_term
          } : {}
        }
        getSessionProps() {
          const CC = {};
          return Xg(eg(this.getSetOnceProps()), ((FC, zC) => {
            "$current_url" === zC && (zC = "url"), CC[`$session_entry_${Nz(zC)}`] = FC
          })), CC
        }
      },
      Kv = class {
        on(CC, FC) {
          return this._events[CC] || (this._events[CC] = []), this._events[CC].push(FC), () => {
            this._events[CC] = this._events[CC].filter((CC => CC !== FC))
          }
        }
        emit(CC, FC) {
          for (const zC of this._events[CC] || []) zC(FC);
          for (const zC of this._events["*"] || []) zC(CC, FC)
        }
        constructor() {
          this._events = {}
        }
      };
    const Yv = Tg("[SessionId]"),
      rv = 864e5;
    var Av = class {
      on(CC, FC) {
        return this._eventEmitter.on(CC, FC)
      }
      constructor(CC, FC, zC) {
        var IC;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Kv, this._sessionHasBeenIdleTooLong = (CC, FC) => !(!xz(CC) || !xz(FC)) && Math.abs(CC - FC) > this.sessionTimeoutMs, !CC.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === CC.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = CC.config, this._persistence = CC.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = FC || wy, this._windowIdGenerator = zC || wy;
        const wC = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * jz(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Yv.createLogger("session_idle_timeout_seconds"), 1800), CC.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + wC + "_window_id", this._primary_window_exists_storage_key = "ph_" + wC + "_primary_window_exists", this._canUseSessionStorage()) {
          const CC = Hy._parse(this._window_id_storage_key),
            FC = Hy._parse(this._primary_window_exists_storage_key);
          CC && !FC ? this._windowId = CC : Hy._remove(this._window_id_storage_key), Hy._set(this._primary_window_exists_storage_key, !0)
        }(null === (IC = this._config.bootstrap) || void 0 === IC ? void 0 : IC.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(CC) {
        return Vz(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(CC), this._sessionId && CC(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((FC => FC !== CC))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Hy._is_supported()
      }
      _setWindowId(CC) {
        CC !== this._windowId && (this._windowId = CC, this._canUseSessionStorage() && Hy._set(this._window_id_storage_key, CC))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Hy._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(CC) {
        const FC = this._lastPersistedActivityTimestamp;
        return !Rz(FC) && !Rz(CC) && 5e3 > Math.abs(CC - FC)
      }
      _setSessionId(CC, FC, zC) {
        const IC = FC !== this._sessionActivityTimestamp,
          wC = !(CC !== this._sessionId || zC !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = zC, this._sessionActivityTimestamp = FC, this._sessionId = CC, wC && !IC || wC && this._isActivityChangeBelowGranularity(FC) || (this._lastPersistedActivityTimestamp = FC, this._persistence.register({
          [AC]: [FC, CC, zC]
        }))
      }
      _useCrossTabRefreshHardening() {
        var CC;
        const FC = null === (CC = this._config) || void 0 === CC ? void 0 : CC.persistence_save_debounce_ms;
        return xz(FC) && FC > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(AC) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var CC;
        if (Rz(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, FC, zC] = this._getSessionId();
        FC === this._sessionId && zC === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [AC]: [this._sessionActivityTimestamp, null !== (CC = this._sessionId) && void 0 !== CC ? CC : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [CC] = this._getSessionId(), FC = xz(CC) ? CC : 0, zC = xz(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(FC, zC)
      }
      _isSessionIdleAfterCrossTabRefresh(CC) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(CC, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const CC = this._persistence.props[AC];
        return Uz(CC) && 2 === CC.length && CC.push(CC[0]), CC || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const zC = (CC => {
              const FC = CC.replace(/-/g, "");
              if (32 !== FC.length) throw new Error("Not a valid UUID");
              if ("7" !== FC[12]) throw new Error("Not a UUIDv7");
              return parseInt(FC.substring(0, 12), 16)
            })(CC);
            return zC > FC + 6e4 ? void Yv.error("Bootstrap sessionID cannot be in the future") : zC
          } catch (CC) {
            return void Yv.error("Invalid sessionID in bootstrap", CC)
          }
        }(CC);
        return !Vz(zC) && (FC ? this._pendingBootstrapSession = {
          sessionId: CC,
          sessionStartTimestamp: zC
        } : this._setSessionId(CC, (new Date).getTime(), zC), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && YF && (YF.removeEventListener(lF, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Hy._remove(this._primary_window_exists_storage_key)
        }, Yg(YF, lF, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const IC = FC || (new Date).getTime(),
          wC = this._sessionId;
        if (zC) this._lastCookieSyncTimestamp = IC;
        else if (Rz(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > IC || IC - this._lastCookieSyncTimestamp >= 1e3) {
          var cC, gC;
          null === (cC = (gC = this._persistence).syncCookieProperties) || void 0 === cC || cC.call(gC), this._lastCookieSyncTimestamp = IC
        }
        let [, yC, kC] = this._getSessionId();
        const GC = !Vz(wC) && yC !== wC,
          vC = this._freshestActivityTimestamp();
        let pC = this._getWindowId();
        const nC = this._pendingBootstrapSession,
          MC = !!nC && (nC.sessionStartTimestamp > IC + 6e4 || IC - nC.sessionStartTimestamp > rv),
          NC = nC ? MC : xz(kC) && Math.abs(IC - kC) > rv;
        let iC = !1,
          tC = GC,
          JC = !yC || !!nC;
        const fC = yC;
        let UC = !JC && !CC && this._sessionHasBeenIdleTooLong(IC, vC);
        if (UC && (UC = this._isSessionIdleAfterCrossTabRefresh(IC), UC || Yv.info("cross-tab refresh kept the session alive", {
            sessionId: yC
          }), [, yC, kC] = this._getSessionId(), UC || (JC = !yC || !!nC)), JC || UC || NC) {
          tC = !1;
          const CC = nC && !MC;
          yC = CC ? nC.sessionId : this._sessionIdGenerator(), pC = this._windowIdGenerator(), Yv.info("new session ID assigned", {
            sessionId: yC,
            windowId: pC,
            bootstrapped: !!CC,
            changeReason: {
              noSessionId: JC,
              activityTimeout: UC,
              sessionPastMaximumLength: NC
            }
          }), kC = CC ? nC.sessionStartTimestamp : IC, this._pendingBootstrapSession = void 0, iC = !0
        } else pC || (pC = this._windowIdGenerator(), iC = !0), tC = tC || yC !== fC, tC && (Yv.info("adopted cross-tab session id", {
          sessionId: yC,
          windowId: pC
        }), iC = !0);
        const SC = xz(vC) && CC && !NC ? vC : IC,
          PC = xz(kC) ? kC : (new Date).getTime();
        this._setWindowId(pC), this._setSessionId(yC, SC, PC), CC || this._resetIdleTimer();
        const WC = {
          noSessionId: JC,
          activityTimeout: UC,
          sessionPastMaximumLength: NC,
          crossTabAdoption: tC
        };
        return iC && this._sessionIdChangedHandlers.forEach((CC => CC(yC, pC, WC))), {
          sessionId: yC,
          windowId: pC,
          sessionStartTimestamp: PC,
          changeReason: iC ? WC : void 0,
          lastActivityTimestamp: vC
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const CC = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: CC
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const ov = function(CC, FC) {
      if (!CC) return !1;
      const zC = CC.userAgent;
      if (zC && sz(zC, FC)) return !0;
      try {
        const zC = null == CC ? void 0 : CC.userAgentData;
        if ((null == zC ? void 0 : zC.brands) && zC.brands.some((CC => sz(null == CC ? void 0 : CC.brand, FC)))) return !0
      } catch (CC) {}
      return !!CC.webdriver
    };

    function Cp() {
      return (Cp = Lz((function*() {
        const CC = null == AF ? void 0 : AF.userAgentData;
        if (null == CC ? void 0 : CC.getHighEntropyValues) try {
          const FC = yield CC.getHighEntropyValues(["model"]), zC = null == FC ? void 0 : FC.model;
          return az(zC) && zC.length > 0 ? zC : void 0
        } catch (CC) {
          return void hg.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", CC)
        }
      }))).apply(this, arguments)
    }

    function Fp(CC, FC) {
      let zC = `$survey_${FC}/${CC.id}`;
      return CC.current_iteration && CC.current_iteration > 0 && (zC = `$survey_${FC}/${CC.id}/${CC.current_iteration}`), zC
    }

    function zp(CC) {
      var FC;
      return !!(null === (FC = CC.conditions) || void 0 === FC || null === (FC = FC.events) || void 0 === FC || null === (FC = FC.values) || void 0 === FC ? void 0 : FC.length)
    }
    const Ip = (CC, FC) => {
        if (!(CC => {
            try {
              new RegExp(CC)
            } catch (CC) {
              return !1
            }
            return !0
          })(FC)) return !1;
        try {
          return new RegExp(FC).test(CC)
        } catch (CC) {
          return !1
        }
      },
      wp = CC => CC.toLowerCase(),
      cp = {
        exact: (CC, FC) => FC.some((FC => CC.some((CC => FC === CC)))),
        is_not: (CC, FC) => FC.every((FC => CC.every((CC => FC !== CC)))),
        regex: (CC, FC) => FC.some((FC => CC.some((CC => Ip(FC, CC))))),
        not_regex: (CC, FC) => FC.every((FC => CC.every((CC => !Ip(FC, CC))))),
        icontains: (CC, FC) => FC.map(wp).some((FC => CC.map(wp).some((CC => FC.includes(CC))))),
        not_icontains: (CC, FC) => FC.map(wp).every((FC => CC.map(wp).every((CC => !FC.includes(CC))))),
        gt: (CC, FC) => FC.some((FC => {
          const zC = parseFloat(FC);
          return !isNaN(zC) && CC.some((CC => zC > parseFloat(CC)))
        })),
        lt: (CC, FC) => FC.some((FC => {
          const zC = parseFloat(FC);
          return !isNaN(zC) && CC.some((CC => zC < parseFloat(CC)))
        }))
      };

    function gp(CC, FC) {
      return !CC || Object.entries(CC).every((CC => {
        let [zC, IC] = CC;
        const wC = null == FC ? void 0 : FC[zC];
        if (null == wC) return !1;
        const cC = cp[IC.operator];
        return !!cC && cC(IC.values.map(String), [String(wC)])
      }))
    }

    function yp(CC, FC, zC) {
      return hk({
        distinct_id: CC,
        userPropertiesToSet: FC,
        userPropertiesToSetOnce: zC
      })
    }
    const kp = "custom",
      Gp = "i.posthog.com",
      vp = /^\/static\//,
      pp = ["/s/", "/e/", "/i/"];
    var np = class {
      constructor(CC) {
        this._regionCache = {}, this.instance = CC
      }
      get apiHost() {
        const CC = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === CC ? "https://us.i.posthog.com" : CC
      }
      get flagsApiHost() {
        const CC = this.instance.config.flags_api_host;
        return CC ? CC.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var CC;
        let FC = null === (CC = this.instance.config.ui_host) || void 0 === CC ? void 0 : CC.replace(/\/$/, "");
        return FC || (FC = this.apiHost.replace(`.${Gp}`, ".posthog.com")), "https://app.posthog.com" === FC ? "https://us.posthog.com" : FC
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : kp), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(CC) {
        if (!vp.test(CC)) return;
        const FC = this.instance.config.asset_host;
        return "string" == typeof FC && FC.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(CC) {
        const FC = Tk(CC);
        return FC ? FC.protocol + "//" + FC.host + FC.pathname : void 0
      }
      _prepareEndpoint(CC, FC, zC) {
        if ("ui" === CC) return zC;
        let IC = zC;
        const wC = this.instance.config.rewriteRequestPath;
        if (wC) {
          var cC;
          const CC = (null === (cC = Tk(zC)) || void 0 === cC ? void 0 : cC.href) || zC;
          IC = wC(new URL(CC)).toString()
        }
        if (wC && "api" === CC && pp.some((CC => 0 === FC.indexOf(CC)))) {
          const CC = this._urlKey(IC);
          if (CC) {
            const FC = this.apiHost;
            let zC = this._ingestionEndpoints;
            (null == zC ? void 0 : zC.apiHost) === FC && zC.rewriteRequestPath === wC || (zC = {
              apiHost: FC,
              rewriteRequestPath: wC,
              urls: new Set
            }, this._ingestionEndpoints = zC), zC.urls.add(CC)
          }
        }
        return IC
      }
      isIngestionEndpoint(CC) {
        const FC = this._ingestionEndpoints,
          zC = this._urlKey(CC);
        return (null == FC ? void 0 : FC.apiHost) === this.apiHost && FC.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!zC && FC.urls.has(zC)
      }
      endpointFor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (FC && (FC = "/" === FC[0] ? FC : `/${FC}`), "ui" === CC) return this._prepareEndpoint(CC, FC, this.uiHost + FC);
        if ("flags" === CC) return this._prepareEndpoint(CC, FC, this.flagsApiHost + FC);
        if ("assets" === CC) {
          const zC = this._staticAssetHostOverride(FC);
          if (zC) return this._prepareEndpoint(CC, FC, `${zC}${FC}`)
        }
        if (this.region === kp) return this._prepareEndpoint(CC, FC, this.apiHost + FC);
        const zC = Gp + FC;
        switch (CC) {
          case "assets":
            return this._prepareEndpoint(CC, FC, `https://${this.region}-assets.${zC}`);
          case "api":
            return this._prepareEndpoint(CC, FC, `https://${this.region}.${zC}`)
        }
      }
    };
    const Mp = Tg("[Surveys]"),
      Np = CC => {
        try {
          const FC = (CC => ((CC, FC) => `seenSurvey_${function(CC){return CC.current_iteration&&CC.current_iteration>0?`${CC.id}_${CC.current_iteration}`:CC.id}(FC)}`)(0, CC))(CC);
          if (localStorage.getItem(FC)) return;
          localStorage.setItem(FC, "true")
        } catch (CC) {
          Mp.error("Failed to persist survey seen state", CC)
        }
      },
      ip = [PG, VG, WG],
      tp = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: ZG
      },
      Jp = Tg("[PostHog ExternalIntegrations]"),
      fp = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Up = class {
      constructor(CC) {
        this._instance = CC
      }
      _loadScript(CC, FC) {
        var zC, IC;
        null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (IC = zC.loadExternalDependency) || void 0 === IC || IC.call(zC, this._instance, CC, (CC => {
          if (CC) return Jp.error("failed to load script", CC);
          FC()
        }))
      }
      startIfEnabledOrStop() {
        var CC;
        for (const [wC, cC] of Object.entries(null !== (CC = this._instance.config.integrations) && void 0 !== CC ? CC : {})) {
          var FC, zC, IC;
          cC && !(null === (FC = yz.__PosthogExtensions__) || void 0 === FC || null === (FC = FC.integrations) || void 0 === FC ? void 0 : FC[wC]) && this._loadScript(fp[wC], (() => {
            var CC;
            null === (CC = yz.__PosthogExtensions__) || void 0 === CC || null === (CC = CC.integrations) || void 0 === CC || null === (CC = CC[wC]) || void 0 === CC || CC.start(this._instance)
          })), !cC && (null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (zC = zC.integrations) || void 0 === zC ? void 0 : zC[wC]) && (null === (IC = yz.__PosthogExtensions__) || void 0 === IC || null === (IC = IC.integrations) || void 0 === IC || null === (IC = IC[wC]) || void 0 === IC || IC.stop())
        }
      }
    };
    const Sp = "autocapture",
      Pp = "featureFlags",
      Wp = "logs",
      Vp = "surveys";
    var ap = class {
        constructor(CC) {
          this._instance = CC
        }
        initialize() {}
        get(CC) {
          const FC = this._instance.persistence;
          if ("string" == typeof CC) return null == FC ? void 0 : FC.get_property(CC);
          const zC = {};
          for (const IC of CC) {
            const CC = null == FC ? void 0 : FC.get_property(IC);
            Vz(CC) || (zC[IC] = CC)
          }
          return zC
        }
        set(CC, FC) {
          var zC;
          null === (zC = this._instance.persistence) || void 0 === zC || zC.register("string" == typeof CC ? {
            [CC]: FC
          } : CC)
        }
        remove(CC) {
          var FC;
          null === (FC = this._instance.persistence) || void 0 === FC || FC.unregister(CC)
        }
      },
      Hp = class {
        constructor(CC) {
          this.instance = CC, this._logger = hg, this.kv = new ap(CC), this.onEvent = CC => QG(this.instance._addCaptureHook(((FC, zC) => {
            if (zC) try {
              CC({
                event: FC,
                properties: zC.properties
              })
            } catch (CC) {
              this._logger.error("Browser extension event listener failed", CC)
            }
          }))), this.onRemoteConfig = CC => {
            const FC = FC => {
                try {
                  CC(FC)
                } catch (CC) {
                  this._logger.error("Browser extension remote config listener failed", CC)
                }
              },
              zC = this.instance._internalEventEmitter.on("extensionsRemoteConfig", FC);
            return this.instance._lastRemoteConfig && FC(this.instance._lastRemoteConfig), QG(zC)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var CC;
          return null !== (CC = this.instance.get_property("$device_id")) && void 0 !== CC ? CC : this.distinctId
        }
        get deviceId() {
          const CC = this.instance.get_property(aC);
          return "string" == typeof CC ? CC : void 0
        }
        get library() {
          return {
            name: cC.LIB_NAME,
            version: cC.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var CC, FC;
          return null !== (CC = null === (FC = this.instance.persistence) || void 0 === FC ? void 0 : FC.get_initial_props()) && void 0 !== CC ? CC : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var CC, FC, zC, IC, wC;
            const cC = null === (CC = this.instance.sessionManager) || void 0 === CC ? void 0 : CC.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (FC = null == cC ? void 0 : cC.sessionId) && void 0 !== FC ? FC : "",
              windowId: null !== (zC = null == cC ? void 0 : cC.windowId) && void 0 !== zC ? zC : "",
              sessionStartTimestamp: null !== (IC = null == cC ? void 0 : cC.sessionStartTimestamp) && void 0 !== IC ? IC : 0,
              lastActivityTimestamp: null !== (wC = null == cC ? void 0 : cC.lastActivityTimestamp) && void 0 !== wC ? wC : 0
            }
          } catch (CC) {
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
          return Sz(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(CC) {
          let FC;
          switch (CC) {
            case Pp:
            case "featureFlagsCommon":
              FC = this.instance.featureFlags;
              break;
            case Wp:
              FC = this.instance.logs;
              break;
            case Vp:
              FC = this.instance.surveys;
              break;
            case Sp:
              FC = this.instance.autocapture
          }
          return FC
        }
        capture(CC, FC, zC) {
          zC ? this.instance.capture(CC, FC, {
            timestamp: zC.timestamp,
            uuid: zC.uuid,
            $set: zC.set,
            $set_once: zC.setOnce
          }) : this.instance.capture(CC, FC)
        }
        registerDynamicEventProperties(CC) {
          return QG(this.instance._registerExtensionEventProperties(CC))
        }
        sendRequest(CC) {
          var FC = this;
          return Lz((function*(CC) {
            let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var IC;
            const wC = null !== (IC = zC.target) && void 0 !== IC ? IC : "api",
              cC = FC.instance.requestRouter.endpointFor(wC, CC),
              gC = "api" === wC && "/i/v1/logs" === CC,
              yC = {
                method: zC.method,
                url: zC.query ? Rv(cC, zC.query) : cC,
                data: zC.body,
                headers: zC.headers,
                timeout: zC.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: zC.transport,
                compression: zC.compression,
                compressionFallback: "flags" === zC.target && "best-available" === zC.compression ? Gz.Base64 : void 0,
                timestampMode: zC.sentAt
              };
            return gC && (yC.batchKey = "logs"), "sendBeacon" === zC.transport ? (FC.instance._send_request(yC), {
              statusCode: 202
            }) : new Promise((CC => {
              yC.callback = CC, FC.instance._send_request(yC)
            }))
          })).apply(this, arguments)
        }
      };
    const Rp = {};
    let Op = 0;
    const bp = () => {},
      xp = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Zp = "Surveys module not available",
      Ep = "sanitize_properties is deprecated. Use before_send instead",
      Qp = "Invalid value for property_denylist config: ",
      Dp = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      qp = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      dp = CC => "$" === CC.charAt(0) && !nz(qp, CC),
      hp = /^[A-Za-z0-9_-]{1,400}$/,
      Tp = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Bp = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Xp = ["token", "distinct_id", RF],
      mp = "posthog",
      Lp = CC => {
        const FC = {};
        return CC && "unset" !== CC ? ("2025-11-30" > CC || (FC.strictMinimumDuration = !0), "2026-05-30" > CC || (FC.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > CC || (FC.streamNetworkBody = !0), "2026-08-30" > CC || (FC.captureJsonLd = !0), FC) : FC
      },
      lp = CC => {
        var FC;
        return Uw({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Kg(null == oF ? void 0 : oF.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: bp,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != CC ? CC : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Cz && az(null == Cz ? void 0 : Cz.search) && -1 !== Cz.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == YF || null === (FC = YF.location) || void 0 === FC ? void 0 : FC.protocol),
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
          on_request_error(CC) {
            hg.error("Bad HTTP status: " + CC.statusCode + " " + CC.text)
          },
          get_device_id: CC => CC,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: LF,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: bp
        }, (CC => ({
          rageclick: CC && CC >= "2026-05-30" ? {
            content_ignorelist: sy,
            ignore_text_selection: !0
          } : !CC || "2025-11-30" > CC || {
            content_ignorelist: !0
          },
          capture_pageview: !CC || "2025-05-24" > CC || "history_change",
          session_recording: Lp(CC),
          external_scripts_inject_target: CC && CC >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: CC && CC >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: CC && CC >= "2026-05-30" ? 250 : 0,
          split_storage: !(!CC || "2026-05-30" > CC),
          detect_google_search_app: !(!CC || "2026-05-30" > CC),
          disable_capture_url_hashes: !(!CC || "2026-06-25" > CC),
          cookieWinsOnConflict: !(!CC || "unset" === CC || "2026-08-29" > CC)
        }))(CC))
      },
      ep = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      sp = CC => {
        const FC = {};
        for (const [wC, cC] of ep) Vz(CC[wC]) || (FC[cC] = CC[wC]);
        const zC = mg({}, FC, CC),
          IC = CC.__preview_external_dependency_versioned_paths;
        return Vz(IC) || (Vz(CC.strict_script_versioning) && (zC.strict_script_versioning = !!IC), az(IC) && Vz(CC.asset_host) && (zC.asset_host = IC)), Uz(CC.property_blacklist) && (Vz(CC.property_denylist) ? zC.property_denylist = CC.property_blacklist : Uz(CC.property_denylist) ? zC.property_denylist = [...CC.property_blacklist, ...CC.property_denylist] : hg.error(Qp + CC.property_denylist)), zC
      };
    var jp = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(CC) {
          hg.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = CC
        }
      },
      Kp = class CC {
        _removeExtension(CC) {
          if (!CC) return;
          const FC = this._extensions.indexOf(CC); - 1 !== FC && this._extensions.splice(FC, 1)
        }
        _replaceExtension(CC, FC) {
          var zC;
          return this._removeExtension(CC), this._extensions.push(FC), null === (zC = FC.initialize) || void 0 === zC || zC.call(FC), FC
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const CC = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!CC && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let FC, zC, IC;
          CC ? (FC = `persistence is set to '${this.config.persistence}'`, zC = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", IC = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (FC = "persistence is disabled (disable_persistence is true)", zC = "on every page load", IC = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${FC} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${zC}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${IC}`)
        }
        _syncCookielessIdentity() {
          const CC = this.persistence;
          if (!CC || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || CC.load(!0);
          const FC = this.get_distinct_id();
          if (!FC || "$posthog_cookieless" === FC) {
            const FC = this.config.get_device_id(wy());
            this.register({
              distinct_id: FC,
              $device_id: FC
            }), CC.set_property(fF, XF)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var CC, FC;
          return null !== (CC = null === (FC = this.featureFlags) || void 0 === FC ? void 0 : FC.hasLoadedFlags) && void 0 !== CC && CC
        }
        get flagsEndpointWasHit() {
          var CC, FC;
          return null !== (CC = null === (FC = this.featureFlags) || void 0 === FC ? void 0 : FC.hasLoadedFlags) && void 0 !== CC && CC
        }
        constructor() {
          var FC;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new jp, this._personProcessingSetOncePropertiesSent = !1, this.version = cC.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Kv, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = lp(), this.SentryIntegration = Ok, this.sentryIntegration = CC => function(CC, FC) {
            const zC = Rk(CC, FC);
            return {
              name: Hk,
              processEvent: CC => zC(CC)
            }
          }(this, CC), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new ev(this), this.pageViewManager = new bk(this), this.rateLimiter = new hG(this), this.requestRouter = new np(this), this.consent = new Ry(this), this.externalIntegrations = new Up(this);
          const zC = null !== (FC = CC.__defaultExtensionClasses) && void 0 !== FC ? FC : {};
          this.featureFlags = zC.featureFlags && new zC.featureFlags(this), this.toolbar = zC.toolbar && new zC.toolbar(this), this.surveys = zC.surveys && new zC.surveys(this), this.conversations = zC.conversations && new zC.conversations(this), this.logs = zC.logs && new zC.logs(this), this.metrics = zC.metrics && new zC.metrics(this), this.experiments = zC.experiments && new zC.experiments(this), this.exceptions = zC.exceptions && new zC.exceptions(this), this.people = {
            set: (CC, FC, zC) => {
              const IC = az(CC) ? {
                [CC]: FC
              } : CC;
              this.setPersonProperties(IC), null == zC || zC({})
            },
            set_once: (CC, FC, zC) => {
              const IC = az(CC) ? {
                [CC]: FC
              } : CC;
              this.setPersonProperties(void 0, IC), null == zC || zC({})
            }
          }, this.on("eventCaptured", (CC => hg.info(`send "${null==CC?void 0:CC.event}"`, CC)))
        }
        init(FC, zC, IC) {
          if (IC && IC !== mp) {
            var wC;
            const cC = null !== (wC = Rp[IC]) && void 0 !== wC ? wC : new CC;
            return cC._init(FC, zC, IC), Rp[IC] = cC, Rp[mp][IC] = cC, cC
          }
          return this._init(FC, zC, IC)
        }
        _init(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            zC = arguments.length > 2 ? arguments[2] : void 0;
          var IC, wC, gC;
          const yC = az(CC) ? CC.trim() : "";
          if (!yC) return hg.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var kC;
          if (this.__loaded) return yC !== (null === (kC = this.config) || void 0 === kC ? void 0 : kC.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${yC}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = lp(FC.defaults), FC.debug = this._checkLocalStorageForDebug(FC.debug), this._originalUserConfig = FC, this._triggered_notifs = [], FC.person_profiles ? this._initialPersonProfilesConfig = FC.person_profiles : FC.process_person && (this._initialPersonProfilesConfig = FC.process_person);
          const GC = lp(FC.defaults),
            vC = sp(FC),
            pC = mg({}, GC, vC, {
              name: zC,
              token: yC
            });
          Pz(GC.rageclick) && Pz(vC.rageclick) && (pC.rageclick = mg({}, GC.rageclick, vC.rageclick)), Pz(GC.session_recording) && Pz(vC.session_recording) && (pC.session_recording = mg({}, GC.session_recording, vC.session_recording)), this.set_config(pC), this.config.on_xhr_error && hg.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = FC.disable_compression ? void 0 : fG.GZipJS;
          const nC = this._is_persistence_disabled(),
            MC = !this._inCookielessMode();
          if (this.persistence = new JG(this.config, nC, !0, MC), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new JG(Uw(Uw({}, this.config), {}, {
              persistence: "sessionStorage"
            }), nC, !1, MC), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !nC && Hy._is_supported()) {
            const CC = Hy._parse(this._sessionRegisteredPropertiesStorageKey);
            Uz(CC) && CC.forEach((CC => {
              az(CC) && this._sessionRegisteredPropKeys.add(CC)
            }))
          } else Hy._remove(this._sessionRegisteredPropertiesStorageKey);
          const NC = Uw({}, this.persistence.props),
            iC = Uw({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new mv(((CC, FC) => this._send_retriable_request(CC, FC)), this.config.request_queue_config), this._retryQueue = new lv(this), this.__request_queue = [];
          const tC = this._inCookielessMode();
          tC || (this.sessionManager = new Av(this), this.sessionPropsManager = new jv(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((CC, FC, zC) => {
            ((null == zC ? void 0 : zC.activityTimeout) || (null == zC ? void 0 : zC.sessionPastMaximumLength) || (null == zC ? void 0 : zC.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (hg.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(tC)
          }), 0)) : (hg.info("Initializing extensions synchronously"), this._initExtensions(tC)), cC.DEBUG = cC.DEBUG || this.config.debug, cC.DEBUG && hg.info("Starting in debug mode", {
            this: this,
            config: FC,
            thisC: Uw({}, this.config),
            p: NC,
            s: iC
          }), this.config.identity_distinct_id && !(null === (IC = FC.bootstrap) || void 0 === IC ? void 0 : IC.distinctID) && (FC.bootstrap = Uw(Uw({}, FC.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const JC = null === (wC = FC.bootstrap) || void 0 === wC ? void 0 : wC.distinctID;
          if (this._hasStableInitialDistinctId = !!JC && !Hz(JC), null === (gC = FC.bootstrap) || void 0 === gC ? void 0 : gC.distinctID) {
            const CC = FC.bootstrap.distinctID,
              zC = this.get_distinct_id(),
              IC = this.persistence.get_property(fF);
            if (FC.bootstrap.isIdentifiedID && null != zC && zC !== CC && "anonymous" === IC) this.identify(CC);
            else if (FC.bootstrap.isIdentifiedID && null != zC && zC !== CC && "identified" === IC) hg.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const zC = this.config.get_device_id(wy()),
                IC = FC.bootstrap.isIdentifiedID ? zC : CC;
              this.persistence.set_property(fF, FC.bootstrap.isIdentifiedID ? mF : XF), this.register({
                distinct_id: CC,
                $device_id: IC
              })
            }
          }
          if (tC) this.register_once({
            distinct_id: HF,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const CC = this.config.get_device_id(wy());
            this.register_once({
              distinct_id: CC,
              $device_id: CC
            }, ""), this.persistence.set_property(fF, XF)
          }
          return Yg(YF, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Yg(YF, "pageshow", (() => {
            var CC;
            this._isPageUnloading = !1, this._isShutdown || null === (CC = this._retryQueue) || void 0 === CC || CC.resume()
          })), FC.segment ? ak(this, (() => this._loaded())) : this._loaded(), Sz(this.config._onCapture) && this.config._onCapture !== bp && (hg.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (CC => this.config._onCapture(CC.event, CC)))), this.config.ip && hg.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Cp.apply(this, arguments)
          }().then((CC => {
            CC && this.register({
              [HC]: CC
            })
          })).catch(bp), this
        }
        _isSharedExtension(CC) {
          const FC = CC;
          return az(FC.name) && Sz(FC.setup)
        }
        _enrollExtension(CC, FC) {
          var zC = this;
          this._isSharedExtension(CC) ? FC.push(Lz((function*() {
            try {
              yield CC.setup(zC._getBrowserClientAdapter())
            } catch (zC) {
              hg.error(`Failed to set up extension "${CC.name}"`, zC);
              try {
                var FC;
                yield null === (FC = CC.dispose) || void 0 === FC ? void 0 : FC.call(CC)
              } catch (FC) {
                hg.error(`Failed to dispose extension "${CC.name}"`, FC)
              }
            }
          }))) : this._extensions.push(CC)
        }
        _enrollFeatureFlags() {
          var FC, zC, IC, wC = this;
          const cC = null !== (FC = null === (zC = this.config.__extensionClasses) || void 0 === zC ? void 0 : zC.featureFlags) && void 0 !== FC ? FC : null === (IC = CC.__defaultExtensionClasses) || void 0 === IC ? void 0 : IC.featureFlags;
          var gC, yC, kC;
          if (cC)
            if (this.featureFlags && this.featureFlags instanceof cC || (null === (gC = this._featureFlagsReloadingUnsubscribe) || void 0 === gC || gC.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new cC(this)), Sz(this.featureFlags.onReloading) && Sz(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const CC = this.featureFlags;
                Lz((function*() {
                  try {
                    yield CC.setup(wC._getBrowserClientAdapter())
                  } catch (FC) {
                    hg.error("Failed to set up feature flags", FC);
                    const IC = wC._featureFlagsReloadingUnsubscribe;
                    wC._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == IC || IC()
                    } catch (CC) {
                      hg.error("Failed to unsubscribe feature flag reloading", CC)
                    }
                    try {
                      yield CC.dispose()
                    } catch (CC) {
                      hg.error("Failed to dispose feature flags", CC)
                    }
                  }
                }))()
              }
            } else null === (yC = (kC = this.featureFlags).initialize) || void 0 === yC || yC.call(kC)
        }
        _initExtensions(FC) {
          const zC = performance.now(),
            IC = Uw(Uw({}, CC.__defaultExtensionClasses), this.config.__extensionClasses),
            wC = [];
          var cC, gC, yC, kC, GC, vC, pC, nC;
          IC.exceptions && this._extensions.push(this.exceptions = null !== (cC = this.exceptions) && void 0 !== cC ? cC : new IC.exceptions(this)), IC.historyAutocapture && this._extensions.push(this.historyAutocapture = new IC.historyAutocapture(this)), IC.tracingHeaders && this._extensions.push(this.tracingHeaders = new IC.tracingHeaders(this)), IC.siteApps && this._extensions.push(this.siteApps = new IC.siteApps(this)), IC.sessionRecording && !FC && this._extensions.push(this.sessionRecording = new IC.sessionRecording(this)), this.config.disable_scroll_properties || wC.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), IC.autocapture && this._enrollExtension(this.autocapture = new IC.autocapture(this), wC), IC.surveys && this._enrollExtension(this.surveys = null !== (gC = this.surveys) && void 0 !== gC ? gC : new IC.surveys(this), wC), IC.logs && this._enrollExtension(this.logs = null !== (yC = this.logs) && void 0 !== yC ? yC : new IC.logs(this), wC), IC.metrics && this._extensions.push(this.metrics = null !== (kC = this.metrics) && void 0 !== kC ? kC : new IC.metrics(this)), IC.conversations && this._extensions.push(this.conversations = null !== (GC = this.conversations) && void 0 !== GC ? GC : new IC.conversations(this)), IC.productTours && this._extensions.push(this.productTours = new IC.productTours(this)), IC.heatmaps && this._extensions.push(this.heatmaps = new IC.heatmaps(this)), IC.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new IC.webVitalsAutocapture(this)), IC.exceptionObserver && this._extensions.push(this.exceptionObserver = new IC.exceptionObserver(this)), IC.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new IC.deadClicksAutocapture(this, Pk)), IC.toolbar && this._extensions.push(this.toolbar = null !== (vC = this.toolbar) && void 0 !== vC ? vC : new IC.toolbar(this)), IC.experiments && this._extensions.push(this.experiments = null !== (pC = this.experiments) && void 0 !== pC ? pC : new IC.experiments(this)), IC.webMCP && this._extensions.push(this.webMCP = null !== (nC = this.webMCP) && void 0 !== nC ? nC : new IC.webMCP(this)), this._extensions.forEach((CC => {
            CC.initialize && wC.push((() => {
              var FC;
              null === (FC = CC.initialize) || void 0 === FC || FC.call(CC)
            }))
          })), wC.push((() => {
            if (this._pendingRemoteConfig) {
              const CC = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((FC => {
                var zC;
                return null === (zC = FC.onRemoteConfig) || void 0 === zC ? void 0 : zC.call(FC, CC)
              }))
            }
          })), this._processInitTaskQueue(wC, zC)
        }
        _processInitTaskQueue(CC, FC) {
          for (; CC.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - FC >= 30 && CC.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(CC, FC)
            }), 0));
            const zC = CC.shift();
            if (zC) try {
              zC()
            } catch (CC) {
              hg.error("Error initializing extension:", CC)
            }
          }
          const zC = Math.round(performance.now() - FC);
          this.register_for_session({
            [OF]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [bF]: zC
          }), this.config.__preview_deferred_init_extensions && hg.info(`PostHog extensions initialized (${zC}ms)`)
        }
        _onRemoteConfig(CC) {
          if (!oF || !oF.body) return hg.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(CC)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = CC), this._lastRemoteConfig = CC, this.compression = void 0, CC.ok) {
            var FC;
            const zC = CC.config;
            zC.supportedCompression && !this.config.disable_compression && (this.compression = nz(zC.supportedCompression, fG.GZipJS) ? fG.GZipJS : nz(zC.supportedCompression, fG.Base64) ? fG.Base64 : void 0), (null === (FC = zC.analytics) || void 0 === FC ? void 0 : FC.endpoint) && (this.analyticsDefaultEndpoint = zC.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : LF
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", CC), this._extensions.forEach((FC => {
            var zC;
            return null === (zC = FC.onRemoteConfig) || void 0 === zC ? void 0 : zC.call(FC, CC)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (CC) {
            hg.critical("`loaded` function failed", CC)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Cz ? void 0 : Cz.hostname)) {
            const CC = Cz.hostname,
              FC = this.config.internal_or_test_user_hostname;
            ("string" == typeof FC ? CC === FC : FC.test(CC)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new BG(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var CC;
          this.is_capturing() && this.config.request_batching && (null === (CC = this._requestQueue) || void 0 === CC || CC.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Bg(this.__request_queue, (CC => this._send_retriable_request(CC))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var CC, FC, zC, IC, wC, cC;
          this._isPageUnloading = !0, null === (CC = this.surveys) || void 0 === CC || null === (FC = CC.handlePageUnload) || void 0 === FC || FC.call(CC), null === (zC = this.metrics) || void 0 === zC || zC.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(sF), null === (IC = this.logs) || void 0 === IC || IC.flushLogs("sendBeacon"), null === (wC = this._requestQueue) || void 0 === wC || wC.unload(), null === (cC = this._retryQueue) || void 0 === cC || cC.unload()) : this._shouldCapturePageleave() && this.capture(sF, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(CC) {
          Xv(this, CC)
        }
        _send_retriable_request(CC, FC) {
          this._retryQueue ? this._retryQueue.retriableRequest(CC, FC) : this._send_request(FC ? Uw(Uw({}, CC), {}, {
            transport: FC
          }) : CC)
        }
        _execute_array(CC) {
          Op++;
          try {
            let FC;
            const zC = [],
              IC = [],
              wC = [];
            Bg(CC, (CC => {
              if (CC)
                if (FC = CC[0], Uz(FC)) wC.push(CC);
                else if (Sz(CC)) try {
                CC.call(this)
              } catch (FC) {
                hg.error("Error executing queued PostHog call", CC, FC)
              } else Uz(CC) && "alias" === FC ? zC.push(CC) : Uz(CC) && -1 !== FC.indexOf("capture") && Sz(this[FC]) ? wC.push(CC) : IC.push(CC)
            }));
            const cC = function(CC, FC) {
              Bg(CC, (function(CC) {
                try {
                  if (Uz(CC[0])) {
                    let zC = FC;
                    Xg(CC, (function(CC) {
                      zC = zC[CC[0]].apply(zC, CC.slice(1))
                    }))
                  } else FC[CC[0]].apply(FC, CC.slice(1))
                } catch (FC) {
                  hg.error("Error executing queued PostHog call", CC, FC)
                }
              }))
            };
            cC(zC, this), cC(IC, this), cC(wC, this)
          } finally {
            Op--
          }
        }
        push(FC) {
          if (Op > 0 && Uz(FC) && az(FC[0])) {
            const zC = CC.prototype[FC[0]];
            Sz(zC) && zC.apply(this, FC.slice(1))
          } else this._execute_array([FC])
        }
        get _facebookClickIdChannel() {
          return {
            property: bC,
            persistenceKey: xC,
            cookieName: "_fbc",
            pattern: Tp,
            register: (CC, FC) => {
              var zC;
              return null === (zC = this.persistence) || void 0 === zC ? void 0 : zC.register({
                [xC]: {
                  value: CC,
                  delivered: FC
                }
              })
            },
            unregister: () => {
              var CC;
              return null === (CC = this.persistence) || void 0 === CC ? void 0 : CC.unregister(xC)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: ZC,
            persistenceKey: EC,
            cookieName: "_fbp",
            pattern: Bp,
            register: (CC, FC) => {
              var zC;
              return null === (zC = this.persistence) || void 0 === zC ? void 0 : zC.register({
                [EC]: {
                  value: CC,
                  delivered: FC
                }
              })
            },
            unregister: () => {
              var CC;
              return null === (CC = this.persistence) || void 0 === CC ? void 0 : CC.unregister(EC)
            }
          }
        }
        _getPersistedMetaIdentifier(CC) {
          var FC;
          const zC = null === (FC = this.persistence) || void 0 === FC ? void 0 : FC.get_property(CC.persistenceKey);
          return az(zC) && CC.pattern.test(zC) ? {
            value: zC,
            delivered: !1
          } : Pz(zC) && az(zC.value) && CC.pattern.test(zC.value) ? {
            value: zC.value,
            delivered: !0 === zC.delivered
          } : void 0
        }
        _storeMetaIdentifier(CC, FC, zC) {
          return FC === (null == zC ? void 0 : zC.value) ? {
            value: FC,
            pending: !zC.delivered
          } : (CC.register(FC, !1), {
            value: FC,
            pending: !0
          })
        }
        _readMetaCookie(CC) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const FC = Ag(CC.cookieName);
          return az(FC) && CC.pattern.test(FC) ? FC : void 0
        }
        _updateFacebookClickId(CC, FC, zC, IC) {
          if (!this.persistence) return;
          const wC = this._facebookClickIdChannel;
          this.persistence.refreshKey(wC.persistenceKey);
          const cC = this._getPersistedMetaIdentifier(wC);
          if (IC) return void wC.unregister();
          if (zC) return az(FC) && Tp.test(FC) ? this._storeMetaIdentifier(wC, FC, cC) : void wC.unregister();
          const gC = az(CC) && hp.test(CC) ? CC : void 0,
            yC = this._readMetaCookie(wC);
          return yC && ((CC, FC, zC) => {
            const IC = CC.split(".");
            if (FC) return IC[3] === FC;
            if (!zC) return !0;
            const wC = zC.value.split(".");
            return IC[3] === wC[3] || Number(IC[2]) > Number(wC[2])
          })(yC, gC, cC) ? this._storeMetaIdentifier(wC, yC, cC) : gC ? (null == cC ? void 0 : cC.value.split(".")[3]) === gC ? {
            value: cC.value,
            pending: !cC.delivered
          } : this._storeMetaIdentifier(wC, `fb.1.${Date.now()}.${gC}`, cC) : cC ? {
            value: cC.value,
            pending: !cC.delivered
          } : void 0
        }
        _updateFacebookBrowserId(CC, FC, zC) {
          if (!this.persistence) return;
          const IC = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(IC.persistenceKey);
          const wC = this._getPersistedMetaIdentifier(IC);
          if (zC) return void IC.unregister();
          if (FC) return az(CC) && Bp.test(CC) ? this._storeMetaIdentifier(IC, CC, wC) : void IC.unregister();
          const cC = this._readMetaCookie(IC);
          return cC ? this._storeMetaIdentifier(IC, cC, wC) : wC ? {
            value: wC.value,
            pending: !wC.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(CC, FC) {
          if (!this.persistence) return;
          this.persistence.refreshKey(CC.persistenceKey);
          const zC = this._getPersistedMetaIdentifier(CC);
          (null == zC ? void 0 : zC.value) !== FC || zC.delivered || CC.register(FC, !0)
        }
        capture(CC, FC, zC) {
          var IC, wC;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void hg.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Vz(CC) || !az(CC)) return void hg.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === CC && this._inCookielessMode()) return;
          const cC = !this.config.opt_out_useragent_filter && this._is_bot();
          if (cC && !this.config.__preview_capture_bot_pageviews) return;
          const gC = (null == zC ? void 0 : zC.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == gC ? void 0 : gC.isRateLimited) return void hg.critical("This capture call is ignored due to client rate limiting.");
          let yC;
          (null == FC ? void 0 : FC.$current_url) && !az(null == FC ? void 0 : FC.$current_url) && (hg.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == FC || delete FC.$current_url), "$exception" !== CC || (null == zC ? void 0 : zC._originatedFromCaptureException) || hg.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (yC = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const kC = new Date,
            GC = (null == zC ? void 0 : zC.timestamp) || kC,
            vC = Gw(null == zC ? void 0 : zC.uuid, wy);
          let pC = {
            uuid: vC,
            event: CC,
            properties: this.calculateEventProperties(CC, FC || {}, GC, vC)
          };
          "$pageview" === CC && this.config.__preview_capture_bot_pageviews && cC && (pC.event = "$bot_pageview", pC.properties.$browser_type = "bot"), gC && (pC.properties.$lib_rate_limit_remaining_tokens = gC.remainingTokens);
          const nC = "$feature_flag_called" === CC && !1 === pC.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == zC ? void 0 : zC.$set) && !nC && (pC.$set = null == zC ? void 0 : zC.$set);
          const MC = Pz(null == FC ? void 0 : FC.$set) ? FC.$set : void 0,
            NC = Uz(null == FC ? void 0 : FC.$unset) ? FC.$unset : [],
            iC = (null == zC ? void 0 : zC.$unset) || [],
            tC = CC => {
              var FC;
              const IC = !!(null == zC ? void 0 : zC.$set) && CC in zC.$set;
              return {
                hasProvided: IC || !!MC && CC in MC,
                provided: IC ? null == zC || null === (FC = zC.$set) || void 0 === FC ? void 0 : FC[CC] : null == MC ? void 0 : MC[CC],
                unset: -1 !== NC.indexOf(CC) || -1 !== iC.indexOf(CC)
              }
            },
            JC = tC(bC),
            fC = tC(ZC),
            UC = [{
              channel: this._facebookClickIdChannel,
              hasProvided: JC.hasProvided,
              update: this._updateFacebookClickId(null == yC ? void 0 : yC.fbclid, JC.provided, JC.hasProvided, JC.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: fC.hasProvided,
              update: this._updateFacebookBrowserId(fC.provided, fC.hasProvided, fC.unset)
            }];
          for (const {
              channel: bC,
              hasProvided: ZC,
              update: EC
            }
            of UC) EC && !0 === pC.properties.$process_person_profile && EC.pending && !ZC && !nC && (pC.$set = Uw({
            [bC.property]: EC.value
          }, pC.$set));
          const SC = null == zC ? void 0 : zC.$unset;
          SC && (pC.$unset = SC);
          const PC = nC ? void 0 : this._calculate_set_once_properties(null == zC ? void 0 : zC.$set_once, CC !== KF, CC === jF);
          if (PC && (pC.$set_once = PC), (null == zC ? void 0 : zC._noTruncate) || (WC = this.config.properties_string_max_length, pC = function(CC, FC) {
              const zC = new Set;
              return function CC(IC, wC) {
                if (IC !== Object(IC)) return FC ? FC(IC) : IC;
                if (zC.has(IC)) return;
                let cC;
                if (zC.add(IC), Uz(IC)) cC = [], Bg(IC, (FC => {
                  cC.push(CC(FC))
                }));
                else {
                  const FC = {};
                  Xg(qz(IC) ? sg(IC) : IC, ((IC, wC) => {
                    zC.has(IC) || (FC[wC] = CC(IC, wC))
                  })), cC = FC
                }
                return cC
              }(CC)
            }(pC, (CC => az(CC) ? CC.slice(0, WC) : CC))), pC.timestamp = GC, Vz(null == zC ? void 0 : zC.timestamp) || (pC.properties.$event_time_override_provided = !0, pC.properties.$event_time_override_system_time = kC), nC && (pC.properties = function(CC) {
              let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const zC = {},
                IC = FC => {
                  void 0 !== CC[FC] && (zC[FC] = CC[FC])
                };
              return tc.forEach(IC), FC.forEach(IC), zC
            }(pC.properties, Xp)), CC === HG || CC === RG) {
            const zC = null == FC ? void 0 : FC[OG],
              IC = null == FC ? void 0 : FC[bG];
            Np({
              id: zC,
              current_iteration: IC
            }), pC.$set = Uw(Uw({}, pC.$set), {}, {
              [Fp({
                id: zC,
                current_iteration: IC
              }, CC === RG ? "responded" : "dismissed")]: !0
            })
          } else CC === aG && (pC.$set = Uw(Uw({}, pC.$set), {}, {
            [xG]: (new Date).toISOString()
          }));
          var WC;
          if (CC === DG) {
            const CC = null == FC ? void 0 : FC[qG];
            CC && (pC.$set = Uw(Uw({}, pC.$set), {}, {
              [`${uG}/${CC}`]: (new Date).toISOString()
            }))
          }
          const VC = Uw(Uw({}, pC.properties.$set), pC.$set);
          if (Wz(VC) || this.setPersonPropertiesForFlags(VC), !Oz(this.config.before_send)) {
            const CC = this._runBeforeSend(pC);
            if (!CC) return;
            pC = CC, pC.uuid = Gw(pC.uuid, wy)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && dp(CC) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const aC = UC.filter((CC => {
            let {
              channel: FC,
              update: zC
            } = CC;
            var IC, wC, cC;
            const gC = null !== (IC = null === (wC = pC.$set) || void 0 === wC ? void 0 : wC[FC.property]) && void 0 !== IC ? IC : Pz(null === (cC = pC.properties) || void 0 === cC ? void 0 : cC.$set) ? pC.properties.$set[FC.property] : void 0;
            return (null == zC ? void 0 : zC.pending) && gC === zC.value
          }));
          this._internalEventEmitter.emit("eventCaptured", pC);
          const HC = null !== (IC = null == zC ? void 0 : zC._url) && void 0 !== IC ? IC : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            RC = "recordings" === (null == zC ? void 0 : zC._batchKey) || /\/s\/(?:\?|$)/.test(HC),
            OC = Uw(Uw(Uw({
              method: "POST",
              url: HC,
              data: pC,
              compression: "best-available",
              preferSyncCompression: null == zC ? void 0 : zC.send_instantly,
              timestampMode: RC ? "body" : "capture-body",
              batchKey: null == zC ? void 0 : zC._batchKey
            }, RC && (null === (wC = pC.properties) || void 0 === wC ? void 0 : wC.$session_id) ? {
              batchGroup: pC.properties.$session_id + (pC.properties.$window_id ? `-${pC.properties.$window_id}` : "")
            } : {}), (null == zC ? void 0 : zC.transport) ? {
              transport: zC.transport
            } : {}), aC.length ? {
              fireCallbackOnDrop: !0,
              callback: CC => {
                if (CC.statusCode >= 200 && 300 > CC.statusCode)
                  for (const {
                      channel: FC,
                      update: zC
                    }
                    of aC) this._markMetaIdentifierDelivered(FC, zC.value)
              }
            } : {});
          if (!this.config.request_batching || zC && !(null == zC ? void 0 : zC._batchKey) || (null == zC ? void 0 : zC.send_instantly)) {
            var xC;
            let CC;
            !OC.transport && !OC.callback && Wz(null !== (xC = this.config.request_headers) && void 0 !== xC ? xC : {}) && this._isPageUnloading && (CC = "sendBeacon"), this._send_retriable_request(OC, CC)
          } else this._requestQueue.enqueue(OC);
          return pC
        }
        _addCaptureHook(CC) {
          return this.on("eventCaptured", (FC => CC(FC.event, FC)))
        }
        getExtension(CC) {
          var FC;
          return null === (FC = this._browserClientAdapter) || void 0 === FC ? void 0 : FC.getExtension(CC)
        }
        _getBrowserClientAdapter() {
          var CC;
          return null !== (CC = this._browserClientAdapter) && void 0 !== CC ? CC : this._browserClientAdapter = new Hp(this)
        }
        _registerExtensionEventProperties(CC) {
          this._extensionEventPropertyProducers.push(CC);
          let FC = !0;
          return () => {
            if (!FC) return;
            FC = !1;
            const zC = this._extensionEventPropertyProducers.indexOf(CC); - 1 !== zC && this._extensionEventPropertyProducers.splice(zC, 1)
          }
        }
        _processCookieIdentityChange() {
          let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var FC, zC, IC;
          return !!(null === (FC = this.persistence) || void 0 === FC ? void 0 : FC.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (IC = this.sessionPersistence) || void 0 === IC || IC.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (zC = this.featureFlags) || void 0 === zC || zC.reset(), CC && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(CC, FC, zC, IC, cC) {
          if (zC = zC || new Date, !this.persistence || !this.sessionPersistence) return FC;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const gC = cC ? void 0 : this.persistence.remove_event_timer(CC);
          let yC = Uw({}, FC);
          if (yC.token = this.config.token, yC.$config_defaults = this.config.defaults, this._inCookielessMode() && (yC[RF] = !0), "$snapshot" === CC) {
            const CC = Uw(Uw({}, this.persistence.properties()), this.sessionPersistence.properties());
            return yC.distinct_id = CC.distinct_id, (!az(yC.distinct_id) && !bz(yC.distinct_id) || Hz(yC.distinct_id)) && hg.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), yC
          }
          const kC = function(CC, FC, zC) {
            let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var cC, gC, yC, kC;
            if (!cz) return {};
            const GC = CC ? [...Lk, ...FC || []] : [],
              [vC, pC] = YI(cz),
              [nC, MC] = function(CC) {
                for (let FC = 0; Cw.length > FC; FC++) {
                  const [zC, IC, wC] = Cw[FC], cC = CC.match(zC);
                  if (cC) {
                    const FC = wC && CC.match(wC) || cC;
                    return [IC, (null == FC ? void 0 : FC[1]) || ""]
                  }
                }
                return ["", ""]
              }(cz),
              NC = function() {
                const CC = "u" > typeof navigator ? navigator : void 0;
                return (null == CC ? void 0 : CC.brave) ? {
                  brave: !0
                } : {}
              }(),
              iC = {};
            Vz(zC) || (iC.detectGoogleSearchApp = zC);
            const tC = {},
              JC = null === (cC = navigator) || void 0 === cC || null === (cC = cC.userAgentData) || void 0 === cC ? void 0 : cC.platform,
              fC = null === (gC = navigator) || void 0 === gC ? void 0 : gC.maxTouchPoints,
              UC = null == YF || null === (yC = YF.screen) || void 0 === yC ? void 0 : yC.width,
              SC = null == YF || null === (kC = YF.screen) || void 0 === kC ? void 0 : kC.height,
              PC = null == YF ? void 0 : YF.devicePixelRatio;
            Vz(JC) || (tC.userAgentDataPlatform = JC), Vz(fC) || (tC.maxTouchPoints = fC), Vz(UC) || (tC.screenWidth = UC), Vz(SC) || (tC.screenHeight = SC), Vz(PC) || (tC.devicePixelRatio = PC);
            const WC = mg(eg({
              $os: vC,
              $os_version: pC,
              $browser: eI(cz, navigator.vendor, NC, iC),
              $webview_app: nC,
              $webview_app_version: MC,
              $device: rI(cz),
              $device_type: AI(cz, tC),
              $timezone: Dk(),
              $timezone_offset: wG()
            }), {
              $current_url: Xk(IC ? pw(null == Cz ? void 0 : Cz.href) : null == Cz ? void 0 : Cz.href, GC, ek),
              $host: null == Cz ? void 0 : Cz.host,
              $pathname: null == Cz ? void 0 : Cz.pathname,
              $raw_user_agent: cz.length > 1e3 ? cz.substring(0, 997) + "..." : cz,
              $browser_version: jI(cz, navigator.vendor, NC, iC),
              $browser_language: rk(),
              $browser_language_prefix: Ak(),
              $screen_height: null == YF ? void 0 : YF.screen.height,
              $screen_width: null == YF ? void 0 : YF.screen.width,
              $viewport_height: null == YF ? void 0 : YF.innerHeight,
              $viewport_width: null == YF ? void 0 : YF.innerWidth,
              $lib: wC.LIB_NAME,
              $lib_version: wC.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return wC.SDK_DIST_CHANNEL && (WC.$sdk_dist_channel = wC.SDK_DIST_CHANNEL), WC
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: CC,
              windowId: FC
            } = this.sessionManager.checkAndGetSessionAndWindowId(cC, zC.getTime(), !0);
            yC.$session_id = CC, yC.$window_id = FC
          }
          this.sessionPropsManager && mg(yC, this.sessionPropsManager.getSessionProps());
          try {
            var GC;
            if (this.sessionRecording) {
              const FC = this.sessionRecording.sdkDebugProperties,
                zC = !this._replayDebugPropertiesPaused && dp(CC);
              for (const CC in FC)(zC || nz(Dp, CC)) && (yC[CC] = FC[CC])
            }
            yC.$sdk_debug_retry_queue_size = null === (GC = this._retryQueue) || void 0 === GC ? void 0 : GC.length
          } catch (CC) {
            yC.$sdk_debug_error_capturing_properties = String(CC)
          }
          let vC;
          if (this.requestRouter.region === kp && (yC.$lib_custom_api_host = this.config.api_host), vC = "$pageview" !== CC || cC ? "$pageleave" !== CC || cC ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(zC) : this.pageViewManager.doPageView(zC, IC), yC = mg(yC, vC), "$pageview" === CC && oF && (yC.title = oF.title), !Vz(gC)) {
            const CC = zC.getTime() - gC;
            yC.$duration = parseFloat((CC / 1e3).toFixed(3))
          }
          cz && this.config.opt_out_useragent_filter && (yC.$browser_type = this._is_bot() ? "bot" : "browser");
          const pC = this.persistence.properties(),
            nC = this.sessionPersistence.properties(),
            MC = yC.$groups,
            NC = pC.$groups;
          Pz(MC) && !Wz(MC) && (yC.$groups = Uw(Uw({}, Pz(NC) ? NC : {}), MC)), Xg(["$referrer", "$referring_domain"], (CC => {
            CC in pC && delete nC[CC]
          }));
          const iC = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const wC of this._extensionEventPropertyProducers.slice()) try {
              mg(iC, wC())
            } catch (CC) {
              hg.error("Failed to produce browser extension event properties", CC)
            }
          yC = mg({}, kC, pC, nC, Uw(Uw({}, iC), yC)), yC.$is_identified = this._isIdentified(), Uz(this.config.property_denylist) ? Xg(this.config.property_denylist, (function(CC) {
            delete yC[CC]
          })) : hg.error(Qp + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const tC = this.config.sanitize_properties;
          tC && (hg.error(Ep), yC = tC(yC, CC));
          const JC = this._hasPersonProcessing();
          return yC.$process_person_profile = JC, JC && !cC && this._requirePersonProcessing("_calculate_event_properties"), yC
        }
        _calculate_set_once_properties(CC) {
          let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var IC;
          if (!this.persistence || !this._hasPersonProcessing()) return CC;
          if (this._personProcessingSetOncePropertiesSent && !zC) return CC;
          const wC = this.persistence.get_initial_props(),
            cC = null === (IC = this.sessionPropsManager) || void 0 === IC ? void 0 : IC.getSetOnceProps();
          let gC = mg({}, wC, cC || {}, CC || {});
          const yC = this.config.sanitize_properties;
          return yC && (hg.error(Ep), gC = yC(gC, "$set_once")), FC && (this._personProcessingSetOncePropertiesSent = !0), Wz(gC) ? void 0 : gC
        }
        register(CC, FC) {
          var zC;
          null === (zC = this.persistence) || void 0 === zC || zC.register(CC, FC)
        }
        register_once(CC, FC, zC) {
          var IC;
          null === (IC = this.persistence) || void 0 === IC || IC.register_once(CC, FC, zC)
        }
        register_for_session(CC) {
          var FC, zC;
          null === (FC = this.persistence) || void 0 === FC || FC.syncCookieProperties(), this._processCookieIdentityChange(), null === (zC = this.sessionPersistence) || void 0 === zC || zC.register(CC), Object.keys(CC).forEach((CC => this._sessionRegisteredPropKeys.add(CC))), this._persistSessionRegisteredPropKeys()
        }
        unregister(CC) {
          var FC;
          null === (FC = this.persistence) || void 0 === FC || FC.unregister(CC)
        }
        unregister_for_session(CC) {
          var FC;
          null === (FC = this.sessionPersistence) || void 0 === FC || FC.unregister(CC), this._sessionRegisteredPropKeys.delete(CC), this._persistSessionRegisteredPropKeys()
        }
        _register_single(CC, FC) {
          this.register({
            [CC]: FC
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((CC => {
            var FC;
            null === (FC = this.sessionPersistence) || void 0 === FC || FC.unregister(CC)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var CC;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (CC = this.sessionPersistence) || void 0 === CC ? void 0 : CC._disabled) || !Hy._is_supported()) return void Hy._remove(this._sessionRegisteredPropertiesStorageKey);
          const FC = [];
          this._sessionRegisteredPropKeys.forEach((CC => FC.push(CC))), FC.length > 0 ? Hy._set(this._sessionRegisteredPropertiesStorageKey, FC) : Hy._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(CC, FC) {
          var zC;
          return null === (zC = this.featureFlags) || void 0 === zC ? void 0 : zC.getFeatureFlag(CC, FC)
        }
        getFeatureFlagPayload(CC) {
          var FC;
          return null === (FC = this.featureFlags) || void 0 === FC ? void 0 : FC.getFeatureFlagPayload(CC)
        }
        getFeatureFlagResult(CC, FC) {
          var zC;
          return null === (zC = this.featureFlags) || void 0 === zC ? void 0 : zC.getFeatureFlagResult(CC, FC)
        }
        getAllFeatureFlags() {
          var CC, FC;
          return null !== (CC = null === (FC = this.featureFlags) || void 0 === FC ? void 0 : FC.getAllFeatureFlags()) && void 0 !== CC ? CC : []
        }
        isFeatureEnabled(CC, FC) {
          var zC, IC;
          return null !== (zC = null === (IC = this.featureFlags) || void 0 === IC ? void 0 : IC.isFeatureEnabled(CC, FC)) && void 0 !== zC ? zC : null == FC ? void 0 : FC.defaultValue
        }
        reloadFeatureFlags() {
          var CC;
          null === (CC = this.featureFlags) || void 0 === CC || CC.reloadFeatureFlags()
        }
        updateFlags(CC, FC, zC) {
          var IC;
          null === (IC = this.featureFlags) || void 0 === IC || IC.updateFlags(CC, FC, zC)
        }
        updateEarlyAccessFeatureEnrollment(CC, FC, zC) {
          var IC;
          null === (IC = this.featureFlags) || void 0 === IC || IC.updateEarlyAccessFeatureEnrollment(CC, FC, zC)
        }
        getEarlyAccessFeatures(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            zC = arguments.length > 2 ? arguments[2] : void 0;
          var IC;
          return null === (IC = this.featureFlags) || void 0 === IC ? void 0 : IC.getEarlyAccessFeatures(CC, FC, zC)
        }
        on(CC, FC) {
          return this._internalEventEmitter.on(CC, FC)
        }
        onFeatureFlags(CC) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(CC) : (CC([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(CC) {
          return this.surveys ? this.surveys.onSurveysLoaded(CC) : (CC([], {
            isLoaded: !1,
            error: Zp
          }), () => {})
        }
        onSessionId(CC) {
          var FC, zC;
          return null !== (FC = null === (zC = this.sessionManager) || void 0 === zC ? void 0 : zC.onSessionId(CC)) && void 0 !== FC ? FC : () => {}
        }
        getSurveys(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(CC, FC) : CC([], {
            isLoaded: !1,
            error: Zp
          })
        }
        getActiveMatchingSurveys(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(CC, FC) : CC([], {
            isLoaded: !1,
            error: Zp
          })
        }
        onActiveMatchingSurveysChanged(CC) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(CC) : (CC([], {
            isLoaded: !1,
            error: Zp
          }), () => {})
        }
        renderSurvey(CC, FC) {
          var zC;
          null === (zC = this.surveys) || void 0 === zC || zC.renderSurvey(CC, FC)
        }
        displaySurvey(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tp;
          var zC;
          null === (zC = this.surveys) || void 0 === zC || zC.displaySurvey(CC, FC)
        }
        cancelPendingSurvey(CC) {
          var FC;
          null === (FC = this.surveys) || void 0 === FC || FC.cancelPendingSurvey(CC)
        }
        canRenderSurvey(CC) {
          var FC, zC;
          return null !== (FC = null === (zC = this.surveys) || void 0 === zC ? void 0 : zC.canRenderSurvey(CC)) && void 0 !== FC ? FC : {
            visible: !1,
            disabledReason: Zp
          }
        }
        canRenderSurveyAsync(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var zC, IC;
          return null !== (zC = null === (IC = this.surveys) || void 0 === IC ? void 0 : IC.canRenderSurveyAsync(CC, FC)) && void 0 !== zC ? zC : Promise.resolve({
            visible: !1,
            disabledReason: Zp
          })
        }
        _validateIdentifyId(CC) {
          return !CC || Hz(CC) ? (hg.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === CC ? (hg.critical(`The string "${CC}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(CC.toLowerCase()) && !["undefined", "null"].includes(CC.toLowerCase()) || (hg.critical(`The string "${CC}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(CC, FC, zC) {
          if (!this.__loaded || !this.persistence) return hg.uninitializedWarning("posthog.identify");
          if (bz(CC) && (CC = CC.toString(), hg.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(CC)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const IC = this.get_distinct_id(),
            wC = this.persistence.syncCookieProperties() && this.get_distinct_id() !== IC,
            cC = this._processCookieIdentityChange(!1),
            gC = this.persistence._beginCookieSyncSuppression();
          let yC = !1;
          try {
            const IC = this.get_distinct_id();
            this.register({
              $user_id: CC
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: IC
            }, ""), CC !== IC && CC !== this.get_property("__alias") && (this.unregister(RC), this.register({
              distinct_id: CC
            }));
            const gC = (this.persistence.get_property("$user_state") || "anonymous") === XF,
              GC = CC !== IC,
              vC = !GC && gC;
            if (GC && gC) {
              var kC;
              const wC = this.config.reuseAnonymousId ? {
                distinct_id: CC
              } : {
                distinct_id: CC,
                $anon_distinct_id: IC
              };
              this.persistence.set_property(fF, mF), this.setPersonPropertiesForFlags({
                $set: FC || {},
                $set_once: zC || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", wC, {
                $set: FC || {},
                $set_once: zC || {}
              }) && (this._cachedPersonProperties = yp(CC, FC, zC)), null === (kC = this.featureFlags) || void 0 === kC || kC.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : IC)
            } else if (vC) {
              this.persistence.set_property(fF, mF);
              const IC = FC || {},
                wC = zC || {};
              this.setPersonPropertiesForFlags({
                $set: IC,
                $set_once: wC
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: IC,
                $set_once: wC
              }) && (this._cachedPersonProperties = yp(CC, FC, zC))
            } else(FC || zC) && this.setPersonProperties(FC, zC);
            GC || wC || cC ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(tC)) : vC && (FC || zC) && this.reloadFeatureFlags(), yC = !0
          } finally {
            gC && this.persistence._endCookieSyncSuppression(yC)
          }
        }
        setPersonProperties(CC, FC) {
          if (!CC && !FC) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const zC = yp(this.get_distinct_id(), CC, FC);
          this._cachedPersonProperties !== zC ? (this.setPersonPropertiesForFlags({
            $set: CC || {},
            $set_once: FC || {}
          }, !0), this.capture("$set", {
            $set: CC || {},
            $set_once: FC || {}
          }) && (this._cachedPersonProperties = zC)) : hg.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(CC) {
          var FC;
          const zC = (Uz(CC) ? CC : [CC]).filter((CC => az(CC) && CC.length > 0));
          0 !== zC.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (FC = this.featureFlags) || void 0 === FC || FC.unsetPersonPropertiesForFlags(zC, !0), this.capture("$set", {
            $unset: zC
          }), this._cachedPersonProperties = null)
        }
        group(CC, FC, zC) {
          var IC;
          if (!CC || !FC) return void hg.error("posthog.group requires a group type and group key");
          null === (IC = this.persistence) || void 0 === IC || IC.syncCookieProperties(), this._processCookieIdentityChange();
          const wC = this.getGroups(),
            cC = wC[CC] !== FC;
          if (cC && this.resetGroupPropertiesForFlags(CC), this.register({
              $groups: Uw(Uw({}, wC), {}, {
                [CC]: FC
              })
            }), (cC || zC) && this._hasPersonProcessing()) {
            const IC = {
              $group_type: CC,
              $group_key: FC
            };
            zC && (IC.$group_set = zC), this.capture(KF, IC)
          }
          zC && this.setGroupPropertiesForFlags({
            [CC]: zC
          }), cC && !zC && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(CC) {
          let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var zC;
          null === (zC = this.featureFlags) || void 0 === zC || zC.setPersonPropertiesForFlags(CC, FC)
        }
        resetPersonPropertiesForFlags() {
          let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var FC;
          null === (FC = this.featureFlags) || void 0 === FC || FC.resetPersonPropertiesForFlags(CC)
        }
        setGroupPropertiesForFlags(CC) {
          let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var zC;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (zC = this.featureFlags) || void 0 === zC || zC.setGroupPropertiesForFlags(CC, FC))
        }
        resetGroupPropertiesForFlags(CC) {
          var FC;
          null === (FC = this.featureFlags) || void 0 === FC || FC.resetGroupPropertiesForFlags(CC)
        }
        reset(CC) {
          const FC = Zz(CC) ? CC : null == CC ? void 0 : CC.resetDeviceID,
            zC = Zz(CC) || null == CC ? void 0 : CC.bootstrap;
          this._reset(FC, !1, zC)
        }
        _reset(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            zC = arguments.length > 2 ? arguments[2] : void 0;
          var IC, wC, cC, gC, yC, kC;
          if (hg.info("reset"), !this.__loaded) return hg.uninitializedWarning("posthog.reset");
          const GC = null == zC ? void 0 : zC.sessionID;
          this.config.bootstrap = zC || (null === (IC = this._originalUserConfig) || void 0 === IC ? void 0 : IC.bootstrap) || {}, null === (wC = this.featureFlags) || void 0 === wC || null === (cC = wC.updateConfig) || void 0 === cC || cC.call(wC, this.config, this._shouldDisableFlags());
          const vC = this.get_property(aC),
            pC = this.get_property(HC),
            nC = this.get_property(lC);
          null === (gC = this.sessionRecording) || void 0 === gC || gC.flushBeforeIdentityReset();
          const MC = this.is_capturing();
          FC || this.consent.reset(), FC || !MC || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const NC = null === (yC = this.persistence) || void 0 === yC || null === (kC = yC._beginCookieSyncSuppression) || void 0 === kC ? void 0 : kC.call(yC),
            iC = this._isConsentTransition;
          this._isConsentTransition = iC || FC;
          let tC = !1;
          try {
            var JC, fC, UC, SC, PC, WC, VC, RC, OC, bC, xC, ZC, EC;
            if (null === (JC = this.persistence) || void 0 === JC || JC.clear(), null === (fC = this.sessionPersistence) || void 0 === fC || fC.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Vz(nC) || null === (bC = this.persistence) || void 0 === bC || bC.register({
                $session_recording_remote_config: nC
              }), null === (UC = this.surveys) || void 0 === UC || UC.reset(), null === (SC = this.featureFlags) || void 0 === SC || SC.reset(), null === (PC = this.conversations) || void 0 === PC || PC.reset(), null === (WC = this.logs) || void 0 === WC || WC.reset(), null === (VC = this.metrics) || void 0 === VC || VC.reset(), null === (RC = this.persistence) || void 0 === RC || RC.set_property("$user_state", "anonymous"), null === (OC = this.sessionManager) || void 0 === OC || OC.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: HF,
              $device_id: null
            }, "");
            else {
              const FC = this.config.get_device_id(wy());
              this.register_once({
                distinct_id: FC,
                $device_id: CC ? FC : vC
              }, ""), CC || Vz(pC) || this.register({
                [HC]: pC
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), zC && (zC.distinctID && !this._inCookielessMode() && (null === (EC = this.persistence) || void 0 === EC || EC.set_property("$user_state", zC.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: zC.distinctID
              })), null === (xC = this.featureFlags) || void 0 === xC || xC.initialize(), !Oz(GC) && !(null === (ZC = this.sessionManager) || void 0 === ZC ? void 0 : ZC.setBootstrapSessionId(GC, !0)))) {
              const CC = Uw({}, zC);
              delete CC.sessionID, this.config.bootstrap = CC
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, tC = !0
          } finally {
            var QC, DC;
            this._isConsentTransition = iC, NC && (null === (QC = this.persistence) || void 0 === QC || null === (DC = QC._endCookieSyncSuppression) || void 0 === DC || DC.call(QC, tC))
          }
          this.reloadFeatureFlags()
        }
        shutdown(CC) {
          var FC = this;
          return Lz((function*() {
            if (!FC.__loaded) return void hg.uninitializedWarning("posthog.shutdown");
            FC._isShutdown = !0, clearTimeout(FC._extensionInitTimeout), FC._extensionInitTimeout = void 0;
            const CC = FC._featureFlagsReloadingUnsubscribe;
            FC._featureFlagsReloadingUnsubscribe = void 0;
            for (const zC of [() => {
                var CC;
                return null === (CC = FC.sessionRecording) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = FC.logs) || void 0 === CC ? void 0 : CC.flushLogs("sendBeacon")
              }, () => {
                var CC;
                return null === (CC = FC.metrics) || void 0 === CC ? void 0 : CC.flush("sendBeacon")
              }, () => {
                var CC;
                return null === (CC = FC.metrics) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = FC.logs) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = FC.surveys) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = FC.autocapture) || void 0 === CC ? void 0 : CC.dispose()
              }, () => null == CC ? void 0 : CC(), () => {
                var CC;
                return null === (CC = FC._requestQueue) || void 0 === CC ? void 0 : CC.unload()
              }, () => {
                var CC;
                return null === (CC = FC._retryQueue) || void 0 === CC ? void 0 : CC.unload()
              }, () => {
                var CC;
                return null === (CC = FC.featureFlags) || void 0 === CC ? void 0 : CC.destroy()
              }, () => {
                var CC;
                return null === (CC = FC.persistence) || void 0 === CC ? void 0 : CC.destroy()
              }, () => {
                var CC;
                return null === (CC = FC.sessionPersistence) || void 0 === CC ? void 0 : CC.destroy()
              }]) try {
              const CC = zC();
              CC && Sz(CC.then) && CC.then(void 0, (CC => {
                hg.error("Error during shutdown", CC)
              }))
            } catch (CC) {
              hg.error("Error during shutdown", CC)
            }
          }))()
        }
        setIdentity(CC, FC) {
          var zC;
          delete this.config.identity_claims, this.config.identity_distinct_id = CC, this.config.identity_hash = FC, this.alias(CC), null === (zC = this.conversations) || void 0 === zC || zC._onIdentityChanged()
        }
        clearIdentity() {
          var CC;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (CC = this.conversations) || void 0 === CC || CC._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var CC, FC;
          return null !== (CC = null === (FC = this.sessionManager) || void 0 === FC ? void 0 : FC.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== CC ? CC : ""
        }
        get_session_replay_url(CC) {
          if (!this.sessionManager) return "";
          const {
            sessionId: FC,
            sessionStartTimestamp: zC
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let IC = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${FC}`);
          if ((null == CC ? void 0 : CC.withTimestamp) && zC) {
            var wC;
            const FC = null !== (wC = CC.timestampLookBack) && void 0 !== wC ? wC : 10;
            if (!zC) return IC;
            IC += `?t=${Math.max(Math.floor(((new Date).getTime()-zC)/1e3)-FC,0)}`
          }
          return IC
        }
        alias(CC, FC) {
          return CC === this.get_property("$people_distinct_id") ? (hg.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Vz(FC) && (FC = this.get_distinct_id()), CC !== FC ? (this._register_single(RC, CC), this.capture("$create_alias", {
            alias: CC,
            distinct_id: FC
          })) : (hg.warn("alias matches current distinct_id - skipping api call."), this.identify(CC), -1)) : void 0
        }
        set_config(CC) {
          const FC = Uw({}, this.config);
          if (Pz(CC)) {
            var zC, IC, wC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC;
            mg(this.config, sp(CC));
            const PC = this._is_persistence_disabled();
            if (this.persistence) {
              const CC = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var JC, fC;
              if (CC && this.sessionPersistence !== this.persistence && (null === (JC = this.sessionPersistence) || void 0 === JC || JC.remove(), null === (fC = this.sessionPersistence) || void 0 === fC || fC.destroy()), this.persistence.update_config(this.config, FC, PC), CC) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new JG(Uw(Uw({}, this.config), {}, {
                persistence: "sessionStorage"
              }), PC, !1);
              else {
                var UC;
                null === (UC = this.sessionPersistence) || void 0 === UC || UC.update_config(Uw(Uw({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Uw(Uw({}, FC), {}, {
                  persistence: "sessionStorage"
                }), PC)
              }
            }
            const WC = this._checkLocalStorageForDebug(this.config.debug);
            var SC;
            Zz(WC) && (this.config.debug = WC), Zz(this.config.debug) && (this.config.debug ? (cC.DEBUG = !0, py._is_supported() && py._set("ph_debug", !0), hg.info("set_config", {
              config: CC,
              oldConfig: FC,
              newConfig: Uw({}, this.config)
            })) : (cC.DEBUG = !1, py._is_supported() && py._remove("ph_debug"))), null === (zC = this.featureFlags) || void 0 === zC || null === (IC = zC.updateConfig) || void 0 === IC || IC.call(zC, this.config, this._shouldDisableFlags()), null === (wC = this.exceptionObserver) || void 0 === wC || wC.onConfigChange(), null === (gC = this.exceptions) || void 0 === gC || gC.onConfigChange(), null === (yC = this.metrics) || void 0 === yC || yC.onConfigChange(), null === (kC = this.webMCP) || void 0 === kC || kC.startIfEnabled(), null === (GC = this.sessionRecording) || void 0 === GC || GC.startIfEnabledOrStop(), null === (vC = this.tracingHeaders) || void 0 === vC || vC.startIfEnabledOrStop(), null === (pC = this.autocapture) || void 0 === pC || pC.startIfEnabled(), null === (nC = this.heatmaps) || void 0 === nC || nC.startIfEnabled(), ("capture_pageview" in CC || "disable_capture_url_hashes" in CC) && (null === (SC = this.historyAutocapture) || void 0 === SC || SC.startIfEnabledOrStop()), null === (MC = this.exceptionObserver) || void 0 === MC || MC.startIfEnabledOrStop(), null === (NC = this.deadClicksAutocapture) || void 0 === NC || NC.startIfEnabledOrStop(), null === (iC = this.surveys) || void 0 === iC || iC.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (tC = this.externalIntegrations) || void 0 === tC || tC.startIfEnabledOrStop(), !FC.segment && this.config.segment && this.persistence && ak(this, bp, !1)
          }
        }
        _overrideSDKInfo(CC, FC) {
          cC.LIB_NAME = CC, cC.LIB_VERSION = FC
        }
        startSessionRecording(CC) {
          const FC = !0 === CC,
            zC = {
              sampling: FC || !!(null == CC ? void 0 : CC.sampling),
              linked_flag: FC || !!(null == CC ? void 0 : CC.linked_flag),
              url_trigger: FC || !!(null == CC ? void 0 : CC.url_trigger),
              event_trigger: FC || !!(null == CC ? void 0 : CC.event_trigger)
            };
          var IC, wC, cC, gC, yC;
          Object.values(zC).some(Boolean) && (null === (IC = this.sessionManager) || void 0 === IC || IC.checkAndGetSessionAndWindowId(), zC.sampling && (null === (wC = this.sessionRecording) || void 0 === wC || wC.overrideSampling()), zC.linked_flag && (null === (cC = this.sessionRecording) || void 0 === cC || cC.overrideLinkedFlag()), zC.url_trigger && (null === (gC = this.sessionRecording) || void 0 === gC || gC.overrideTrigger("url")), zC.event_trigger && (null === (yC = this.sessionRecording) || void 0 === yC || yC.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var CC;
          return !!(null === (CC = this.sessionRecording) || void 0 === CC ? void 0 : CC.started)
        }
        captureException(CC, FC) {
          try {
            if (!this.exceptions) return;
            const zC = this.exceptions.buildProperties(CC, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Uw(Uw({}, zC), FC))
          } catch (CC) {
            return
          }
        }
        addExceptionStep(CC, FC) {
          var zC;
          null === (zC = this.exceptions) || void 0 === zC || zC.addExceptionStep(CC, FC)
        }
        captureLog(CC) {
          var FC;
          null === (FC = this.logs) || void 0 === FC || FC.captureLog(CC)
        }
        get logger() {
          var FC, zC;
          return null !== (FC = null === (zC = this.logs) || void 0 === zC ? void 0 : zC.logger) && void 0 !== FC ? FC : CC._noopLogger
        }
        startExceptionAutocapture(CC) {
          this.set_config({
            capture_exceptions: null == CC || CC
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(CC) {
          var FC, zC;
          return null !== (FC = null === (zC = this.toolbar) || void 0 === zC ? void 0 : zC.loadToolbar(CC)) && void 0 !== FC && FC
        }
        get_property(CC) {
          var FC;
          return null === (FC = this.persistence) || void 0 === FC ? void 0 : FC.props[CC]
        }
        getSessionProperty(CC) {
          var FC;
          return null === (FC = this.sessionPersistence) || void 0 === FC ? void 0 : FC.props[CC]
        }
        toString() {
          var CC;
          let FC = null !== (CC = this.config.name) && void 0 !== CC ? CC : mp;
          return FC !== mp && (FC = "posthog." + FC), FC
        }
        _isIdentified() {
          var CC, FC;
          return "identified" === (null === (CC = this.persistence) || void 0 === CC ? void 0 : CC.get_property("$user_state")) || "identified" === (null === (FC = this.sessionPersistence) || void 0 === FC ? void 0 : FC.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var CC, FC;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Wz(this.getGroups()) && !(null === (CC = this.persistence) || void 0 === CC || null === (CC = CC.props) || void 0 === CC ? void 0 : CC.__alias) && !(null === (FC = this.persistence) || void 0 === FC || null === (FC = FC.props) || void 0 === FC ? void 0 : FC.$epp))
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
        _requirePersonProcessing(CC) {
          return "never" === this.config.person_profiles ? (hg.error(CC + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(aF, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const CC = this.consent.isOptedOut();
          return this.config.disable_persistence || CC && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var CC, FC;
          const zC = this._is_persistence_disabled();
          var IC, wC, cC;
          return this.is_capturing() || null === (IC = this.logs) || void 0 === IC || IC._onOptOut(), (null === (CC = this.persistence) || void 0 === CC ? void 0 : CC._disabled) !== zC && (null === (wC = this.persistence) || void 0 === wC || wC.set_disabled(zC)), (null === (FC = this.sessionPersistence) || void 0 === FC ? void 0 : FC._disabled) !== zC && (null === (cC = this.sessionPersistence) || void 0 === cC || cC.set_disabled(zC)), this._persistSessionRegisteredPropKeys(), zC
        }
        opt_in_capturing(FC) {
          var zC;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var IC, wC, cC, gC, yC, kC;
              null === (IC = this.sessionRecording) || void 0 === IC || IC.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (wC = this.sessionManager) || void 0 === wC || wC.destroy(), null === (cC = this.pageViewManager) || void 0 === cC || cC.destroy(), this.sessionManager = new Av(this), this.pageViewManager = new bk(this), this.persistence && (this.sessionPropsManager = new jv(this, this.sessionManager, this.persistence));
              const FC = null !== (gC = null === (yC = this.config.__extensionClasses) || void 0 === yC ? void 0 : yC.sessionRecording) && void 0 !== gC ? gC : null === (kC = CC.__defaultExtensionClasses) || void 0 === kC ? void 0 : kC.sessionRecording;
              var GC, vC;
              FC && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new FC(this)), this._lastRemoteConfig && (null === (GC = this.sessionRecording) || void 0 === GC || null === (vC = GC.onRemoteConfig) || void 0 === vC || vC.call(GC, this._lastRemoteConfig)))
            }
            var pC, nC;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (zC = this.sessionRecording) || void 0 === zC || zC.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (pC = this.surveys) || void 0 === pC || pC.loadIfEnabled()), (Vz(null == FC ? void 0 : FC.captureEventName) || (null == FC ? void 0 : FC.captureEventName)) && this.capture(null !== (nC = null == FC ? void 0 : FC.captureEventName) && void 0 !== nC ? nC : "$opt_in", null == FC ? void 0 : FC.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else hg.warn(xp)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : hg.warn(xp)
        }
        _enterCookielessMode() {
          var CC, FC;
          const zC = this.sessionRecording;
          null == zC || zC.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: HF,
            $device_id: null
          }), this._removeExtension(zC), this.sessionRecording = void 0, null === (CC = this.sessionManager) || void 0 === CC || CC.destroy(), null === (FC = this.pageViewManager) || void 0 === FC || FC.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const CC = this.consent.consent;
          return 1 === CC ? "granted" : 0 === CC ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return AF ? ov(AF, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          oF && ("visible" === oF.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(eF, {
            title: oF.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (oF.removeEventListener(PC, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Yg(oF, PC, this._visibilityStateListener)))
        }
        debug(CC) {
          !1 === CC ? (null == YF || YF.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == YF || YF.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const CC = this._originalUserConfig || {};
          return "advanced_disable_flags" in CC ? !!CC.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (hg.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(CC, FC, zC, IC, wC) {
            const cC = FC in CC && !Oz(CC[FC]),
              gC = zC in CC && !Oz(CC[zC]);
            return cC ? CC[FC] : !!gC && (wC && wC.warn(`Config field '${zC}' is deprecated. Please use '${FC}' instead. The old field will be removed in a future major version.`), CC[zC])
          }(CC, "advanced_disable_flags", "advanced_disable_decide", 0, hg)
        }
        _runBeforeSend(CC) {
          var FC;
          if (Oz(this.config.before_send)) return CC;
          const zC = Object.keys(null !== (FC = CC.properties) && void 0 !== FC ? FC : {}).filter(Qz),
            IC = Uz(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let wC = CC;
          for (const cC of IC) try {
            if (wC = cC(wC), Oz(wC)) {
              const FC = `Event '${CC.event}' was rejected in beforeSend function`;
              return Ez(CC.event) ? hg.warn(`${FC}. This can cause unexpected behavior.`) : hg.info(FC), null
            }
            wC.properties && !Wz(wC.properties) || hg.warn(`Event '${CC.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (FC) {
            return hg.error(`Error in beforeSend function for event '${CC.event}':`, FC), null
          }
          for (const cC of zC)
            if (wC.properties && Oz(wC.properties[cC])) return hg.warn(`Event '${CC.event}' had its '${cC}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return wC
        }
        getPageViewId() {
          var CC;
          return null === (CC = this.pageViewManager._currentPageview) || void 0 === CC ? void 0 : CC.pageViewId
        }
        captureTraceFeedback(CC, FC) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(CC),
            $ai_feedback_text: FC
          })
        }
        captureTraceMetric(CC, FC, zC) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(CC),
            $ai_metric_name: FC,
            $ai_metric_value: String(zC)
          })
        }
        _checkLocalStorageForDebug(CC) {
          const FC = Zz(CC) && !CC,
            zC = py._is_supported() && "true" === py._get("ph_debug");
          return !FC && (!!zC || CC)
        }
      };
    Kp.__defaultExtensionClasses = {}, Kp._noopLogger = (() => {
        const CC = () => {};
        return {
          trace: CC,
          debug: CC,
          info: CC,
          warn: CC,
          error: CC,
          fatal: CC
        }
      })(),
      function(CC, FC) {
        for (let zC = 0; FC.length > zC; zC++) CC.prototype[FC[zC]] = lg(CC.prototype[FC[zC]])
      }(Kp, ["identify"]);
    var Yp = class {
      constructor(CC) {
        this.disabled = !1 === CC;
        const FC = Pz(CC) ? CC : {};
        this.thresholdPx = FC.threshold_px || 30, this.timeoutMs = FC.timeout_ms || 1e3, this.clickCount = FC.click_count || 3, this.clicks = []
      }
      isRageClick(CC, FC, zC) {
        if (this.disabled) return !1;
        const IC = this.clicks[this.clicks.length - 1];
        if (IC && Math.abs(CC - IC.x) + Math.abs(FC - IC.y) < this.thresholdPx && this.timeoutMs > zC - IC.timestamp) {
          if (this.clicks.push({
              x: CC,
              y: FC,
              timestamp: zC
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: CC,
          y: FC,
          timestamp: zC
        }];
        return !1
      }
    };
    const rp = "$copy_autocapture",
      Ap = Tg("[AutoCapture]");

    function op(CC, FC) {
      return FC.length > CC ? FC.slice(0, CC) + "..." : FC
    }

    function Cn(CC) {
      if (CC.previousElementSibling) return CC.previousElementSibling;
      let FC = CC;
      do {
        FC = FC.previousSibling
      } while (FC && !xy(FC));
      return FC
    }

    function Fn(CC, FC) {
      let {
        e: zC,
        maskAllElementAttributes: IC,
        maskAllText: wC,
        elementAttributeIgnoreList: cC,
        elementsChainAsString: gC,
        disableCaptureUrlHashes: yC
      } = FC;
      var kC, GC;
      if (!xy(CC)) return {
        props: {}
      };
      const vC = [CC],
        pC = new Set([CC]);
      let nC = CC;
      for (; nC.parentNode && !Zy(nC, "body") && 1e3 > vC.length;)
        if (Qy(nC.parentNode)) {
          const CC = nC.parentNode.host;
          if (pC.has(CC)) break;
          pC.add(CC), vC.push(CC), nC = CC
        } else {
          if (!xy(nC.parentNode)) break;
          if (pC.has(nC.parentNode)) break;
          pC.add(nC.parentNode), vC.push(nC.parentNode), nC = nC.parentNode
        } const MC = "click" === zC.type && "http://www.w3.org/2000/svg" === CC.namespaceURI ? vC.findIndex((CC => Zy(CC, "button") || Zy(CC, "a"))) : -1;
      MC > 0 && (wC = wC || vC.slice(0, MC + 1).some((CC => !ck(CC) || gk(CC))));
      const NC = [],
        iC = {};
      let tC, JC = !1,
        fC = !1;
      if (Xg(vC, (CC => {
          const FC = ck(CC);
          if (Zy(CC, "a") && !IC && !(null == cC ? void 0 : cC.includes("href"))) {
            const zC = CC.getAttribute("href");
            JC = !!(FC && zC && Nk(zC)) && (yC ? pw(zC) : zC)
          }
          nz(qy(CC), "ph-no-capture") && (fC = !0), NC.push(function(CC, FC, zC, IC) {
            let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            const cC = CC.tagName.toLowerCase(),
              gC = {
                tag_name: cC
              };
            By.indexOf(cC) > -1 && !zC && (gC.$el_text = "a" === cC.toLowerCase() || "button" === cC.toLowerCase() ? op(1024, ik(CC)) : op(1024, hy(CC)));
            const yC = qy(CC);
            FC || (null == IC ? void 0 : IC.includes("class")) || 0 >= yC.length || (gC.classes = yC.filter((function(CC) {
              return "" !== CC
            }))), Xg(CC.attributes, (function(zC) {
              var cC;
              if ((!gk(CC) || -1 !== ["name", "id", "class", "aria-label"].indexOf(zC.name)) && !(null == IC ? void 0 : IC.includes(zC.name)) && !FC && Nk(zC.value) && (!az(cC = zC.name) || "_ngcontent" !== cC.substring(0, 10) && "_nghost" !== cC.substring(0, 7))) {
                let CC = zC.value;
                "class" === zC.name && (CC = Dy(CC).join(" ")), gC["attr__" + zC.name] = op(1024, "href" === zC.name && wC ? pw(CC) : CC)
              }
            }));
            let kC = 1,
              GC = 1,
              vC = CC;
            for (; vC = Cn(vC);) kC++, vC.tagName === CC.tagName && GC++;
            return gC.nth_child = kC, gC.nth_of_type = GC, gC
          }(CC, IC, wC, cC, yC)), Xg(function(CC) {
            if (!ck(CC)) return {};
            const FC = {};
            return Xg(CC.attributes, (function(CC) {
              if (CC.name && 0 === CC.name.indexOf("data-ph-capture-attribute")) {
                const zC = CC.name.replace("data-ph-capture-attribute-", ""),
                  IC = CC.value;
                zC && IC && Nk(IC) && (FC[zC] = IC)
              }
            })), FC
          }(CC), ((CC, FC) => {
            ({}).hasOwnProperty.call(iC, FC) || (iC[FC] = CC)
          }))
        })), fC) return {
        props: {},
        explicitNoCapture: fC
      };
      if (MC > 0 && (CC = vC[MC], NC.splice(0, MC)), wC || (NC[0].$el_text = Zy(CC, "a") || Zy(CC, "button") ? ik(CC) : hy(CC)), JC) {
        var UC, SC;
        NC[0].attr__href = JC;
        const CC = null === (UC = Tk(JC)) || void 0 === UC ? void 0 : UC.host,
          FC = null == YF || null === (SC = YF.location) || void 0 === SC ? void 0 : SC.host;
        CC && FC && CC !== FC && (tC = JC)
      }
      return {
        props: mg((WC = zC.type, {
          $event_type: WC,
          $ce_version: 1
        }), gC ? {} : {
          $elements: NC
        }, {
          $elements_chain: (PC = NC, Uz(PC) ? function(CC) {
            return CC.map((CC => {
              var FC, zC;
              let IC = "";
              if (CC.tag_name && (IC += CC.tag_name), CC.attr_class) {
                CC.attr_class.sort();
                for (const FC of CC.attr_class) IC += `.${FC.replace(/"/g,"")}`
              }
              const wC = Uw(Uw(Uw(Uw({}, CC.text ? {
                  text: CC.text
                } : {}), {}, {
                  "nth-child": null !== (FC = CC.nth_child) && void 0 !== FC ? FC : 0,
                  "nth-of-type": null !== (zC = CC.nth_of_type) && void 0 !== zC ? zC : 0
                }, CC.href ? {
                  href: CC.href
                } : {}), CC.attr_id ? {
                  attr_id: CC.attr_id
                } : {}), CC.attributes),
                cC = {};
              return Lg(wC).sort(((CC, FC) => {
                let [zC] = CC, [IC] = FC;
                return function(CC, FC) {
                  return FC > CC ? -1 : CC > FC ? 1 : 0
                }(zC, IC)
              })).forEach((CC => {
                let [FC, zC] = CC;
                return cC[Jk(FC.toString())] = Jk(zC.toString())
              })), IC += ":", IC += Lg(cC).map((CC => {
                let [FC, zC] = CC;
                return `${FC}="${zC}"`
              })).join(""), IC
            })).join(";")
          }(function(CC) {
            return CC.map((CC => {
              var FC, zC;
              const IC = {
                text: null === (FC = CC.$el_text) || void 0 === FC ? void 0 : FC.slice(0, 400),
                tag_name: CC.tag_name,
                href: null === (zC = CC.attr__href) || void 0 === zC ? void 0 : zC.slice(0, 2048),
                attr_class: fk(CC),
                attr_id: CC.attr__id,
                nth_child: CC.nth_child,
                nth_of_type: CC.nth_of_type,
                attributes: {}
              };
              return Lg(CC).filter((CC => {
                let [FC] = CC;
                return 0 === FC.indexOf("attr__")
              })).forEach((CC => {
                let [FC, zC] = CC;
                return IC.attributes[FC] = zC
              })), IC
            }))
          }(PC)) : "")
        }, (null === (kC = NC[0]) || void 0 === kC ? void 0 : kC.$el_text) ? {
          $el_text: null === (GC = NC[0]) || void 0 === GC ? void 0 : GC.$el_text
        } : {}, tC && "click" === zC.type ? {
          $external_click_url: tC
        } : {}, iC),
        target: CC
      };
      var PC, WC
    }
    var zn = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(CC) {
          var FC;
          if (!ck(CC)) return !0;
          const zC = null !== (FC = this._refreshConfig().css_selector_ignorelist) && void 0 !== FC ? FC : ly,
            IC = new Set;
          let wC = CC;
          for (; wC;) {
            if (IC.size >= 1e3 || IC.has(wC)) return !0;
            IC.add(wC);
            const CC = wC,
              FC = qy(CC);
            if (nz(FC, "ph-no-capture") || nz(FC, "ph-sensitive") || gk(CC) || zC.some((FC => Xy(CC, FC)))) return !0;
            const cC = wC.parentNode;
            wC = Qy(cC) ? cC.host : cC && xy(cC) ? cC : null
          }
          return !1
        }
        _trackPointer(CC) {
          if (!this.isEnabled || "pointercancel" === CC.type) return void this._clearPointer();
          if ("pointerdown" === CC.type) {
            this._clearPointer();
            const zC = Ty(CC);
            var FC;
            return void(CC.isPrimary && 0 === CC.button && !CC.ctrlKey && zC && xy(zC) && (this._pointerDown = {
              target: zC,
              excluded: this._isExcludedPointerTarget(zC),
              id: CC.pointerId,
              x: CC.clientX,
              y: CC.clientY,
              released: !1,
              distinctId: null === (FC = this._client) || void 0 === FC ? void 0 : FC.distinctId
            }))
          }
          const zC = this._pointerDown;
          zC && (CC.pointerId !== zC.id || Math.abs(CC.clientX - zC.x) > 5 || Math.abs(CC.clientY - zC.y) > 5 ? this._clearPointer() : "pointerup" === CC.type && (zC.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(CC) {
          var FC;
          const zC = this._pointerDown;
          this._clearPointer();
          const IC = Ty(CC);
          if ((null == zC ? void 0 : zC.released) && zC.target.isConnected && zC.distinctId === (null === (FC = this._client) || void 0 === FC ? void 0 : FC.distinctId) && CC.pointerId === zC.id && (CC.detail > 0 || "touch" === CC.pointerType || "pen" === CC.pointerType) && 0 === CC.button && 5 >= Math.abs(CC.clientX - zC.x) && 5 >= Math.abs(CC.clientY - zC.y) && IC && (Zy(IC, "html") || Zy(IC, "body"))) {
            var wC;
            if (zC.excluded) return null;
            const CC = null !== (wC = this._refreshConfig().css_selector_ignorelist) && void 0 !== wC ? wC : ly;
            return [IC, null == oF ? void 0 : oF.documentElement, null == oF ? void 0 : oF.body].some((FC => {
              if (!FC) return !1;
              const zC = qy(FC);
              return nz(zC, "ph-no-capture") || nz(zC, "ph-sensitive") || !ck(FC) || gk(FC) || CC.some((CC => Xy(FC, CC)))
            })) ? null : zC.target
          }
        }
        constructor(CC) {
          this._configSource = CC, this.name = Sp, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Yp(this._config.rageclick), this._elementSelectors = null
        }
        setup(CC) {
          this._compileUrlPatterns(), this._client = CC;
          const FC = CC.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? FC.dispose() : (this._remoteConfigSubscription = FC, this.startIfEnabled())
        }
        dispose() {
          var CC;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (CC = this._remoteConfigSubscription) || void 0 === CC || CC.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var CC, FC;
          return this._refreshConfig(), this._config.url_allowlist = null === (CC = this._config.url_allowlist) || void 0 === CC ? void 0 : CC.map((CC => new RegExp(CC))), this._config.url_ignorelist = null === (FC = this._config.url_ignorelist) || void 0 === FC ? void 0 : FC.map((CC => new RegExp(CC))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Ap.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!YF || !oF) return;
          const CC = this._domEventHandler = CC => {
            CC = CC || (null == YF ? void 0 : YF.event);
            try {
              if ("blur" === CC.type) return void this._clearPointer();
              if (0 === CC.type.indexOf("pointer")) return void this._trackPointer(CC);
              const FC = "click" === CC.type ? this._recoverClickTarget(CC) : void 0;
              if (Rz(FC)) return;
              this._captureEvent(CC, "$autocapture", FC)
            } catch (CC) {
              Ap.error("Failed to capture event", CC)
            }
          };
          if (Yg(YF, "blur", CC), Yg(oF, "submit", CC, {
              capture: !0
            }), Yg(oF, "change", CC, {
              capture: !0
            }), Yg(oF, "click", CC, {
              capture: !0
            }), Xg(["pointerdown", "pointermove", "pointerup", "pointercancel"], (FC => {
              Yg(oF, FC, CC, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const CC = this._copiedTextHandler = CC => {
              CC = CC || (null == YF ? void 0 : YF.event);
              try {
                this._captureEvent(CC, rp)
              } catch (CC) {
                Ap.error("Failed to capture clipboard event", CC)
              }
            };
            Yg(oF, "copy", CC, {
              capture: !0
            }), Yg(oF, "cut", CC, {
              capture: !0
            }), Yg(oF, "paste", CC, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == YF || YF.removeEventListener("blur", this._domEventHandler), Xg(["pointerdown", "pointermove", "pointerup", "pointercancel"], (CC => {
            null == oF || oF.removeEventListener(CC, this._domEventHandler, !0)
          })), null == oF || oF.removeEventListener("submit", this._domEventHandler, !0), null == oF || oF.removeEventListener("change", this._domEventHandler, !0), null == oF || oF.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == oF || oF.removeEventListener("copy", this._copiedTextHandler, !0), null == oF || oF.removeEventListener("cut", this._copiedTextHandler, !0), null == oF || oF.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(CC) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !CC.ok) return void this.startIfEnabled();
          const FC = CC.config;
          FC.elementsChainAsString && (this._elementsChainAsString = FC.elementsChainAsString);
          const zC = FC.autocapture_opt_out;
          var IC;
          Zz(zC) && (null === (IC = this._client) || void 0 === IC || IC.kv.set("$autocapture_disabled_server_side", zC), this._isDisabledServerSide = zC), this.startIfEnabled()
        }
        setElementSelectors(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          CC.size ? this._elementSelectorsByOwner.set(FC, new Set(CC)) : this._elementSelectorsByOwner.delete(FC);
          const zC = new Set;
          this._elementSelectorsByOwner.forEach((CC => {
            CC.forEach((CC => zC.add(CC)))
          })), this._elementSelectors = zC
        }
        getElementSelectors(CC, FC) {
          var zC;
          const IC = [];
          return null === (zC = this._elementSelectors) || void 0 === zC || zC.forEach((zC => {
            const wC = null == oF ? void 0 : oF.querySelectorAll(zC);
            null == wC || wC.forEach((wC => {
              CC !== wC && FC !== wC || nz(IC, zC) || IC.push(zC)
            }))
          })), IC
        }
        get isEnabled() {
          var CC, FC;
          if (this._disposed) return !1;
          const zC = null === (CC = this._client) || void 0 === CC ? void 0 : CC.kv.get(DC),
            IC = this._isDisabledServerSide,
            wC = this._refreshConfig();
          if (!wC.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const cC = wC.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Rz(IC) && !Zz(zC) && !cC) return !1;
          const gC = null !== (FC = this._isDisabledServerSide) && void 0 !== FC ? FC : !!zC;
          return !!wC.enabled && !gC
        }
        _captureEvent(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            zC = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let IC = zC || Ty(CC);
          Ey(IC) && (IC = IC.parentNode || null);
          const wC = this._compileUrlPatterns();
          var cC;
          "$autocapture" === FC && "click" === CC.type && CC instanceof MouseEvent && wC.rageclick && (null === (cC = this.rageclicks) || void 0 === cC ? void 0 : cC.isRageClick(CC.clientX, CC.clientY, CC.timeStamp || (new Date).getTime())) && zk(IC, wC.rageclick) && this._captureEvent(CC, "$rageclick", zC);
          const gC = FC === rp,
            yC = gC ? Uw(Uw({}, wC), {}, {
              dom_event_allowlist: void 0
            }) : wC;
          if (IC && function(CC, FC, zC, IC, wC, cC) {
              var gC;
              if (!YF || Ik(CC)) return !1;
              if ((null == zC ? void 0 : zC.url_allowlist) && !uy(zC.url_allowlist, cC)) return !1;
              if ((null == zC ? void 0 : zC.url_ignorelist) && uy(zC.url_ignorelist, cC)) return !1;
              if (null == zC ? void 0 : zC.dom_event_allowlist) {
                const CC = zC.dom_event_allowlist;
                if (CC && !CC.some((CC => FC.type === CC))) return !1
              }
              const {
                parentIsUsefulElement: yC,
                targetElementList: kC
              } = wk(CC, IC);
              if (! function(CC, FC) {
                  const zC = null == FC ? void 0 : FC.element_allowlist;
                  if (Vz(zC)) return !0;
                  for (const IC of CC)
                    if (zC.some((CC => IC.tagName.toLowerCase() === CC))) return !0;
                  return !1
                }(kC, zC)) return !1;
              if (!my(kC, null == zC ? void 0 : zC.css_selector_allowlist)) return !1;
              if (my(kC, null !== (gC = null == zC ? void 0 : zC.css_selector_ignorelist) && void 0 !== gC ? gC : ly)) return !1;
              try {
                const zC = YF.getComputedStyle(CC);
                if (zC && "pointer" === zC.getPropertyValue("cursor") && "click" === FC.type) return !0
              } catch (CC) {}
              const GC = CC.tagName.toLowerCase();
              switch (GC) {
                case "html":
                  return !1;
                case "form":
                  return (wC || ["submit"]).indexOf(FC.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (wC || ["change", "click"]).indexOf(FC.type) >= 0;
                default:
                  return yC ? (wC || ["click"]).indexOf(FC.type) >= 0 : (wC || ["click"]).indexOf(FC.type) >= 0 && (By.indexOf(GC) > -1 || "true" === CC.getAttribute("contenteditable"))
              }
            }(IC, CC, yC, gC, gC ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: wC.getCurrentUrl
              }
            })) {
            var kC;
            const {
              props: zC,
              explicitNoCapture: cC,
              target: gC
            } = Fn(IC, {
              e: CC,
              maskAllElementAttributes: wC.maskAllElementAttributes,
              maskAllText: wC.maskAllText,
              elementAttributeIgnoreList: wC.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: wC.disableCaptureUrlHashes
            });
            if (cC) return !1;
            const yC = this.getElementSelectors(IC, gC);
            if (yC && yC.length > 0 && (zC.$element_selectors = yC), FC === rp) {
              const FC = CC.type || "clipboard";
              if ("paste" !== FC) {
                var GC, vC;
                const CC = null == YF || null === (GC = YF.getSelection()) || void 0 === GC ? void 0 : GC.toString(),
                  FC = dy(CC);
                if (!FC) return !1;
                zC.$selected_content = FC, zC.$clipboard_text_length = null !== (vC = null == CC ? void 0 : CC.length) && void 0 !== vC ? vC : 0
              }
              zC.$copy_type = FC
            }
            return null === (kC = this._client) || void 0 === kC || kC.capture(FC, zC), !0
          }
        }
        isBrowserSupported() {
          return Sz(null == oF ? void 0 : oF.querySelectorAll)
        }
      },
      In = class {
        constructor(CC) {
          this._instance = CC
        }
        refresh(CC) {
          const FC = this._instance.config,
            zC = Pz(FC.autocapture) ? FC.autocapture : void 0;
          CC.enabled = !!FC.autocapture, CC.rageclick = FC.rageclick, CC.maskAllElementAttributes = FC.mask_all_element_attributes, CC.maskAllText = FC.mask_all_text, CC.disableCaptureUrlHashes = FC.disable_capture_url_hashes, CC.getCurrentUrl = FC.get_current_url, CC.remoteRequestsDisabled = this._instance._shouldDisableFlags(), CC.url_allowlist = null == zC ? void 0 : zC.url_allowlist, CC.url_ignorelist = null == zC ? void 0 : zC.url_ignorelist, CC.dom_event_allowlist = null == zC ? void 0 : zC.dom_event_allowlist, CC.element_allowlist = null == zC ? void 0 : zC.element_allowlist, CC.css_selector_allowlist = null == zC ? void 0 : zC.css_selector_allowlist, CC.css_selector_ignorelist = null == zC ? void 0 : zC.css_selector_ignorelist, CC.element_attribute_ignorelist = null == zC ? void 0 : zC.element_attribute_ignorelist, CC.capture_copied_text = null == zC ? void 0 : zC.capture_copied_text
        }
      };
    const wn = Tg("[ExceptionAutocapture]"),
      cn = () => {},
      gn = CC => {
        var FC;
        if (Sz(CC)) return null !== (FC = CC.__posthog_layer__) && void 0 !== FC ? FC : CC.__rrweb_layer__
      };

    function yn(CC, FC, zC) {
      try {
        if (!(FC in CC)) return cn;
        const IC = {
            next: CC[FC]
          },
          wC = zC((function() {
            for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
            return IC.next.apply(this, FC)
          }));
        return Sz(wC) && (wC.prototype = wC.prototype || {}, Object.defineProperties(wC, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: IC
          }
        })), CC[FC] = wC, () => {
          if (CC[FC] === wC) return void(CC[FC] = IC.next);
          let zC = CC[FC],
            cC = gn(zC);
          for (; cC;) {
            if (cC.next === wC) return void(cC.next = IC.next);
            zC = cC.next, cC = gn(zC)
          }
        }
      } catch (CC) {
        return cn
      }
    }
    const kn = Tg("[TracingHeaders]"),
      Gn = Tg("[Web Vitals]"),
      vn = 9e5,
      pn = ["CLS", "FCP", "INP", "LCP"],
      nn = ["INP", "LCP"],
      Mn = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Nn = "disabled",
      tn = "lazy_loading",
      Jn = Tg("[SessionRecording]"),
      fn = [xF, ZF, EF, QF, DF, uF, qF, dF, hF],
      Un = Tg("[Heatmaps]");

    function Sn(CC) {
      return Pz(CC) && "clientX" in CC && "clientY" in CC && bz(CC.clientX) && bz(CC.clientY)
    }
    const Pn = Tg("[Product Tours]"),
      Wn = CC => {
        var FC;
        return !CC.config.disable_product_tours && !!(null === (FC = CC.persistence) || void 0 === FC ? void 0 : FC.get_property(XC))
      },
      Vn = ["$set_once", "$set"],
      an = Tg("[SiteApps]"),
      Hn = "Error while initializing PostHog app with config id ",
      Rn = (CC, FC) => (null == CC ? void 0 : CC.then) ? CC.then(FC) : FC(CC),
      On = "SDK is not enabled or survey functionality is not yet loaded",
      bn = "Disabled. Not loading surveys.";
    var xn = class {
      constructor(CC, FC) {
        this._configSource = CC, this._initialClientState = FC, this.name = Vp, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = CC => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!CC.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Mp.warn("Remote config unavailable. Not loading surveys.");
          const FC = CC.config.surveys;
          if (Oz(FC)) return Mp.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Zz(FC) ? FC : FC.length > 0, Mp.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = CC => {
          this._activeMatchingSurveyCallbacks.slice().forEach((FC => this._notifyActiveMatchingSurveyCallback(FC, CC)))
        }
      }
      setup(CC) {
        if (!this._disposed) return this._initializingClient = CC, Rn(CC.kv.initialize(), (() => {
          if (this._initializingClient !== CC || this._disposed) return;
          this._initializingClient = void 0, this._client = CC;
          const FC = CC.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? FC.dispose() : (this._remoteConfigSubscription = FC, this.loadIfEnabled())
        }))
      }
      dispose() {
        var CC, FC, zC, IC, wC;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (CC = this._remoteConfigSubscription) || void 0 === CC || CC.dispose(), this._remoteConfigSubscription = void 0, null === (FC = this._surveyEventReceiver) || void 0 === FC || FC.dispose(), this._surveyEventReceiver = null, null === (zC = this._surveyManager) || void 0 === zC || null === (IC = zC.dispose) || void 0 === IC || IC.call(zC), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((CC => {
          CC.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (wC = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === wC || wC.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((CC => clearTimeout(CC))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var CC, FC;
        null === (CC = this._surveyManager) || void 0 === CC || null === (FC = CC.clearInMemoryInProgressSurveyState) || void 0 === FC || FC.call(CC);
        try {
          var zC;
          null === (zC = this._surveyEventReceiver) || void 0 === zC || zC.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const CC = [];
          for (let FC = 0; FC < localStorage.length; FC++) {
            const zC = localStorage.key(FC);
            ((null == zC ? void 0 : zC.startsWith("seenSurvey_")) || (null == zC ? void 0 : zC.startsWith("inProgressSurvey_"))) && CC.push(zC)
          }
          CC.forEach((CC => localStorage.removeItem(CC)))
        } catch (CC) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const CC = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Mp.info("Already initializing surveys, skipping...");
        if (CC.disableSurveys) return void Mp.info(bn);
        if (CC.cookielessMode && this._configSource.isOptedOut()) return void Mp.info("Not loading surveys in cookieless mode without consent.");
        const FC = this._configSource.getExtensions();
        if (!FC) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Vz(this._isSurveysEnabled) && !CC.advancedEnableSurveys) return;
        const zC = this._isSurveysEnabled || CC.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const CC = FC.generateSurveys;
          if (CC) return this._completeSurveyInitialization(CC, zC), void(this._isInitializingSurveys = !1);
          const IC = FC.loadExternalDependency;
          if (!IC) return this._handleSurveyLoadError(BF), void(this._isInitializingSurveys = !1);
          IC((CC => {
            try {
              if (this._disposed) return;
              const FC = this._configSource.getExtensions();
              CC || !(null == FC ? void 0 : FC.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", CC) : this._completeSurveyInitialization(FC.generateSurveys, zC)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (CC) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", CC), CC
        }
      }
      _completeSurveyInitialization(CC, FC) {
        var zC, IC;
        if (this._disposed) return;
        this._surveyManager = CC(FC), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const wC = null === (zC = null !== (IC = this._client) && void 0 !== IC ? IC : this._initialClientState) || void 0 === zC ? void 0 : zC.kv.get(gF);
        wC && this._registerEventOrActionBasedSurveys(wC), Mp.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(CC, FC) {
        this._surveyInitializationFailed = !0, Mp.error(CC, FC), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: CC
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: CC
        })
      }
      onSurveysLoaded(CC) {
        return this._surveyCallbacks.push(CC), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((FC => FC !== CC))
        }
      }
      getSurveys(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var zC;
        const IC = null !== (zC = this._client) && void 0 !== zC ? zC : this._initialClientState;
        if (!IC || this._disposed) return;
        if (this._config.disableSurveys) return Mp.info(bn), CC([]);
        const wC = IC.kv.get(gF);
        if (wC && !FC) return CC(wC, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((FC => {
          let {
            surveys: zC,
            context: IC
          } = FC;
          this._disposed || CC(zC, IC)
        })).catch((CC => Mp.error("Error in survey callback", CC)));
        const cC = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: IC.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((CC => {
          try {
            return this._handleSurveyResponse(IC, CC)
          } catch (CC) {
            return Mp.error("Error processing surveys response", CC), this._handleSurveyResponse(IC, {
              statusCode: 0,
              error: CC
            })
          }
        }), (CC => this._handleSurveyResponse(IC, {
          statusCode: 0,
          error: CC
        })));
        this._getSurveysInFlightPromise = cC;
        const gC = () => {
          this._getSurveysInFlightPromise === cC && (this._getSurveysInFlightPromise = null)
        };
        cC.then((FC => {
          gC(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(FC.context), CC(FC.surveys, FC.context))
        }), gC).catch((CC => Mp.error("Error in survey callback", CC)))
      }
      _sendSurveysRequest(CC, FC) {
        const zC = this._client;
        return zC ? zC.sendRequest(CC, FC) : new Promise((CC => CC({
          statusCode: 0,
          error: new Error(On)
        })))
      }
      _handleSurveyResponse(CC, FC) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: On
          }
        };
        const zC = FC.statusCode;
        if (200 !== zC || !FC.json) {
          const CC = `Surveys API could not be loaded, status: ${zC}`;
          return 0 !== zC ? Mp.error(CC) : FC.error || Mp.warn(CC), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: CC
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const IC = FC.json.surveys || [];
        return CC.kv.set({
          [gF]: IC,
          [yF]: Date.now()
        }), this._registerEventOrActionBasedSurveys(IC), {
          surveys: IC,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(CC) {
        var FC;
        const zC = CC.filter((CC => function(CC) {
          return !(!CC.start_date || CC.end_date)
        }(CC) && (zp(CC) || function(CC) {
          var FC;
          return !!(null === (FC = CC.conditions) || void 0 === FC || null === (FC = FC.actions) || void 0 === FC || null === (FC = FC.values) || void 0 === FC ? void 0 : FC.length)
        }(CC))));
        null === (FC = this._surveyEventReceiver) || void 0 === FC || FC.replace(zC)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var CC, FC;
        const zC = null === (CC = null !== (FC = this._client) && void 0 !== FC ? FC : this._initialClientState) || void 0 === CC ? void 0 : CC.kv.get(yF);
        return bz(zC) && Date.now() - zC > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return bz(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(CC, FC) {
        var zC;
        const IC = {
          id: CC,
          current_iteration: null !== (zC = null == FC ? void 0 : FC.iteration) && void 0 !== zC ? zC : null
        };
        Np(IC);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (CC) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(CC) {
        for (const FC of this._surveyCallbacks) try {
          if (!CC.isLoaded) return FC([], CC);
          this.getSurveys(FC)
        } catch (CC) {
          Mp.error("Error in survey callback", CC)
        }
      }
      getActiveMatchingSurveys(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Oz(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(CC, FC);
        Mp.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(CC) {
        var FC, zC;
        if (this._disposed) return () => {};
        const IC = {
          callback: CC,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(IC), this._startActiveMatchingSurveyConditions();
        const wC = null === (FC = null !== (zC = this._client) && void 0 !== zC ? zC : this._initialClientState) || void 0 === FC ? void 0 : FC.kv.get(gF);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !wC && !Oz(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(IC, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(IC), () => {
          var CC;
          IC.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((CC => CC !== IC)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (CC = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === CC || CC.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var CC, FC, zC;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (CC = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== CC || (this._activeMatchingSurveyConditionsUnsubscribe = null === (FC = (zC = this._configSource).onMatchingConditionsChanged) || void 0 === FC ? void 0 : FC.call(zC, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(CC, FC) {
        if (this._disposed || !CC.active) return;
        const zC = ++CC.revision,
          IC = IC => {
            if (!this._disposed && CC.active && zC === CC.revision) try {
              const zC = null != FC ? FC : {
                  isLoaded: !0
                },
                wC = JSON.stringify([IC, zC]);
              if (wC === CC.lastResult) return;
              CC.lastResult = wC, CC.callback(IC, zC)
            } catch (CC) {
              Mp.error("Error in active matching surveys callback", CC)
            }
          };
        try {
          FC && !FC.isLoaded ? IC([]) : this.getActiveMatchingSurveys(IC)
        } catch (CC) {
          Mp.error("Error in active matching surveys callback", CC)
        }
      }
      _getSurveyById(CC) {
        let FC = null;
        return this.getSurveys((zC => {
          var IC;
          FC = null !== (IC = zC.find((FC => FC.id === CC))) && void 0 !== IC ? IC : null
        })), FC
      }
      _checkSurveyEligibility(CC) {
        if (Oz(this._surveyManager)) return {
          eligible: !1,
          reason: On
        };
        const FC = "string" == typeof CC ? this._getSurveyById(CC) : CC;
        return FC ? this._surveyManager.checkSurveyEligibility(FC) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(CC) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Oz(this._surveyManager)) return {
          eligible: !1,
          reason: On
        };
        const FC = "string" == typeof CC ? this._getSurveyById(CC) : CC;
        return FC ? this._surveyManager.checkSurveyRenderability(FC) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(CC) {
        if (Oz(this._surveyManager)) return Mp.warn("init was not called"), {
          visible: !1,
          disabledReason: On
        };
        const FC = this._checkSurveyRenderability(CC);
        return {
          visible: FC.eligible,
          disabledReason: FC.reason
        }
      }
      canRenderSurveyAsync(CC, FC) {
        return Oz(this._surveyManager) ? (Mp.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: On
        })) : new Promise((zC => {
          this.getSurveys((FC => {
            var IC;
            const wC = null !== (IC = FC.find((FC => FC.id === CC))) && void 0 !== IC ? IC : null;
            if (wC) {
              const CC = this._checkSurveyRenderability(wC);
              zC({
                visible: CC.eligible,
                disabledReason: CC.reason
              })
            } else zC({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), FC)
        }))
      }
      renderSurvey(CC, FC, zC) {
        var IC;
        if (!this._configSource.isCapturing()) return;
        if (Oz(this._surveyManager)) return void Mp.warn("init was not called");
        const wC = "string" == typeof CC ? this._getSurveyById(CC) : CC;
        if (!(null == wC ? void 0 : wC.id)) return void Mp.warn("Survey not found");
        if (!ip.includes(wC.type)) return void Mp.warn(`Surveys of type ${wC.type} cannot be rendered in the app`);
        const cC = null == oF ? void 0 : oF.querySelector(FC);
        if (cC) {
          if (null === (IC = wC.appearance) || void 0 === IC ? void 0 : IC.surveyPopupDelaySeconds) {
            Mp.info(`Rendering survey ${wC.id} with delay of ${wC.appearance.surveyPopupDelaySeconds} seconds`);
            const CC = setTimeout((() => {
              var FC, IC;
              this._renderTimeouts.delete(CC), !this._disposed && this._configSource.isCapturing() && (Mp.info(`Rendering survey ${wC.id} with delay of ${null===(FC=wC.appearance)||void 0===FC?void 0:FC.surveyPopupDelaySeconds} seconds`), null === (IC = this._surveyManager) || void 0 === IC || IC.renderSurvey(wC, cC, zC), Mp.info(`Survey ${wC.id} rendered`))
            }), 1e3 * wC.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(CC)
          }
          this._surveyManager.renderSurvey(wC, cC, zC)
        } else Mp.warn("Survey element not found")
      }
      displaySurvey(CC, FC) {
        var zC;
        if (!this._configSource.isCapturing()) return;
        if (Oz(this._surveyManager)) return void Mp.warn("init was not called");
        const IC = this._getSurveyById(CC);
        if (!IC) return void Mp.warn("Survey not found");
        let wC = IC;
        if ((null === (zC = IC.appearance) || void 0 === zC ? void 0 : zC.surveyPopupDelaySeconds) && FC.ignoreDelay && (wC = Uw(Uw({}, IC), {}, {
            appearance: Uw(Uw({}, IC.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), FC.displayType !== ZG && FC.initialResponses && Mp.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === FC.ignoreConditions) {
          const CC = this._checkSurveyEligibility(IC);
          if (!CC.eligible) return void Mp.warn("Survey is not eligible to be displayed: ", CC.reason)
        }
        FC.displayType !== EG ? this._surveyManager.handlePopoverSurvey(wC, FC) : this.renderSurvey(wC, FC.selector, FC.properties)
      }
      cancelPendingSurvey(CC) {
        Oz(this._surveyManager) ? Mp.warn("init was not called") : this._surveyManager.cancelSurvey(CC)
      }
      handlePageUnload() {
        var CC, FC;
        null === (CC = this._surveyManager) || void 0 === CC || null === (FC = CC.handlePageUnload) || void 0 === FC || FC.call(CC)
      }
    };

    function Zn(CC, FC, zC) {
      if (Oz(CC)) return !1;
      switch (zC) {
        case "exact":
          return CC === FC;
        case "contains": {
          const zC = FC.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(zC, "i").test(CC)
        }
        case "regex":
          try {
            return new RegExp(FC).test(CC)
          } catch (CC) {
            return !1
          }
        default:
          return !1
      }
    }
    var En = class {
        constructor(CC) {
          this._instance = CC, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Kv, this._checkStep = (CC, FC) => this._checkStepEvent(CC, FC) && this._checkStepUrl(CC, FC) && this._checkStepElement(CC, FC) && this._checkStepProperties(CC, FC), this._checkStepEvent = (CC, FC) => !(null == FC ? void 0 : FC.event) || (null == CC ? void 0 : CC.event) === (null == FC ? void 0 : FC.event)
        }
        init() {
          var CC, FC;
          Vz(null === (CC = this._instance) || void 0 === CC ? void 0 : CC._addCaptureHook) || (this._captureHookUnsubscribe = null === (FC = this._instance) || void 0 === FC ? void 0 : FC._addCaptureHook(((CC, FC) => {
            this.on(CC, FC)
          })))
        }
        dispose() {
          var CC, FC;
          null === (CC = this._captureHookUnsubscribe) || void 0 === CC || CC.call(this), this._captureHookUnsubscribe = void 0, null === (FC = this._instance) || void 0 === FC || null === (FC = FC.autocapture) || void 0 === FC || FC.setElementSelectors(new Set, this), this._debugEventEmitter = new Kv
        }
        register(CC) {
          var FC, zC;
          if (!Vz(null === (FC = this._instance) || void 0 === FC ? void 0 : FC._addCaptureHook) && (CC.forEach((CC => {
              var FC;
              this._actionRegistry.add(CC), null === (FC = CC.steps) || void 0 === FC || FC.forEach((CC => {
                this._actionEvents.add((null == CC ? void 0 : CC.event) || "")
              }))
            })), null === (zC = this._instance) || void 0 === zC ? void 0 : zC.autocapture)) {
            const CC = new Set;
            this._actionRegistry.forEach((FC => {
              var zC;
              null === (zC = FC.steps) || void 0 === zC || zC.forEach((FC => {
                (null == FC ? void 0 : FC.selector) && CC.add(FC.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(CC, this)
          }
        }
        replace(CC) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(CC)
        }
        on(CC, FC) {
          null != FC && 0 != CC.length && (this._actionEvents.has(CC) || this._actionEvents.has(FC.event)) && this._actionRegistry.forEach((CC => {
            this._checkAction(FC, CC) && this._debugEventEmitter.emit("actionCaptured", CC.name)
          }))
        }
        _addActionHook(CC) {
          this.onAction("actionCaptured", (FC => CC(FC)))
        }
        _checkAction(CC, FC) {
          if (null == (null == FC ? void 0 : FC.steps)) return !1;
          for (const zC of FC.steps)
            if (this._checkStep(CC, zC)) return !0;
          return !1
        }
        onAction(CC, FC) {
          return this._debugEventEmitter.on(CC, FC)
        }
        _checkStepUrl(CC, FC) {
          if (null == FC ? void 0 : FC.url) {
            var zC;
            const IC = null == CC || null === (zC = CC.properties) || void 0 === zC ? void 0 : zC.$current_url;
            if (!IC || "string" != typeof IC) return !1;
            if (!Zn(IC, FC.url, FC.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(CC, FC) {
          return !!this._checkStepHref(CC, FC) && !!this._checkStepText(CC, FC) && !!this._checkStepSelector(CC, FC)
        }
        _checkStepHref(CC, FC) {
          var zC;
          if (!(null == FC ? void 0 : FC.href)) return !0;
          const IC = this._getElementsList(CC);
          if (IC.length > 0) return IC.some((CC => Zn(CC.href, FC.href, FC.href_matching || "exact")));
          const wC = (null == CC || null === (zC = CC.properties) || void 0 === zC ? void 0 : zC.$elements_chain) || "";
          return !!wC && Zn(function(CC) {
            const FC = CC.match(/(?::|")href="(.*?)"/);
            return FC ? FC[1] : ""
          }(wC), FC.href, FC.href_matching || "exact")
        }
        _checkStepText(CC, FC) {
          var zC;
          if (!(null == FC ? void 0 : FC.text)) return !0;
          const IC = this._getElementsList(CC);
          if (IC.length > 0) return IC.some((CC => Zn(CC.text, FC.text, FC.text_matching || "exact") || Zn(CC.$el_text, FC.text, FC.text_matching || "exact")));
          const wC = (null == CC || null === (zC = CC.properties) || void 0 === zC ? void 0 : zC.$elements_chain) || "";
          return !!wC && (cC = function(CC) {
            const FC = [],
              zC = /(?::|")text="(.*?)"/g;
            let IC;
            for (; !Oz(IC = zC.exec(CC));) FC.includes(IC[1]) || FC.push(IC[1]);
            return FC
          }(wC), gC = FC.text, yC = FC.text_matching || "exact", cC.some((CC => Zn(CC, gC, yC))));
          var cC, gC, yC
        }
        _checkStepSelector(CC, FC) {
          var zC, IC;
          if (!(null == FC ? void 0 : FC.selector)) return !0;
          const wC = null == CC || null === (zC = CC.properties) || void 0 === zC ? void 0 : zC.$element_selectors;
          if (null == wC ? void 0 : wC.includes(FC.selector)) return !0;
          const cC = (null == CC || null === (IC = CC.properties) || void 0 === IC ? void 0 : IC.$elements_chain) || "";
          if (FC.selector_regex && cC) try {
            return new RegExp(FC.selector_regex).test(cC)
          } catch (CC) {
            return !1
          }
          return !1
        }
        _getElementsList(CC) {
          var FC;
          return null == (null == CC || null === (FC = CC.properties) || void 0 === FC ? void 0 : FC.$elements) ? [] : null == CC ? void 0 : CC.properties.$elements
        }
        _checkStepProperties(CC, FC) {
          return !(null == FC ? void 0 : FC.properties) || 0 === FC.properties.length || gp(FC.properties.reduce(((CC, FC) => {
            const zC = Uz(FC.value) ? FC.value.map(String) : null != FC.value ? [String(FC.value)] : [];
            return CC[FC.key] = {
              values: zC,
              operator: FC.operator || "exact"
            }, CC
          }), {}), null == CC ? void 0 : CC.properties)
        }
      },
      Qn = class {
        constructor(CC, FC) {
          var zC, IC;
          this._pendingActivatedItems = [], this._instance = CC, this._onActivationChanged = FC, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (zC = this._instance) || void 0 === zC || null === (IC = zC.onSessionId) || void 0 === IC ? void 0 : IC.call(zC, (CC => this._onSessionIdChanged(CC)))
        }
        _shouldPersistArmedActivation(CC) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(CC) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(CC, FC) {
          return !!CC && gp(CC.propertyFilters, null == FC ? void 0 : FC.properties)
        }
        _buildEventToItemMap(CC, FC) {
          const zC = new Map;
          return CC.forEach((CC => {
            var IC;
            null === (IC = CC.conditions) || void 0 === IC || null === (IC = IC[FC]) || void 0 === IC || null === (IC = IC.values) || void 0 === IC || IC.forEach((FC => {
              if (null == FC ? void 0 : FC.name) {
                const IC = zC.get(FC.name) || [];
                IC.push(CC.id), zC.set(FC.name, IC)
              }
            }))
          })), zC
        }
        _getMatchingItems(CC, FC, zC) {
          const IC = (zC === UG ? this._eventToItems : this._cancelEventToItems).get(CC);
          let wC = [];
          return this._getItems((CC => {
            wC = CC.filter((CC => null == IC ? void 0 : IC.includes(CC.id)))
          })), wC.filter((IC => {
            var wC;
            const cC = null === (wC = IC.conditions) || void 0 === wC || null === (wC = wC[zC]) || void 0 === wC || null === (wC = wC.values) || void 0 === wC ? void 0 : wC.find((FC => FC.name === CC));
            return this._doesEventMatchFilter(cC, FC)
          }))
        }
        register(CC) {
          this._register(CC, !1)
        }
        replace(CC) {
          this._register(CC, !0)
        }
        _register(CC, FC) {
          var zC;
          Vz(null === (zC = this._instance) || void 0 === zC ? void 0 : zC._addCaptureHook) || (this._setupEventBasedItems(CC, FC), this._setupActionBasedItems(CC, FC))
        }
        _setupActionBasedItems(CC, FC) {
          const zC = CC.filter((CC => {
            var FC;
            return null === (FC = CC.conditions) || void 0 === FC || null === (FC = FC.actions) || void 0 === FC || null === (FC = FC.values) || void 0 === FC ? void 0 : FC.length
          }));
          var IC;
          if (FC && this._actionToItems.clear(), 0 === zC.length) return void(FC && (null === (IC = this._actionMatcher) || void 0 === IC || IC.replace([])));
          this._actionMatcher || (this._actionMatcher = new En(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((CC => this.onAction(CC))));
          const wC = [];
          zC.forEach((CC => {
            var FC;
            null === (FC = CC.conditions) || void 0 === FC || null === (FC = FC.actions) || void 0 === FC || FC.values.forEach((FC => {
              if (wC.push(FC), FC.name) {
                var zC;
                const IC = null !== (zC = this._actionToItems.get(FC.name)) && void 0 !== zC ? zC : [];
                IC.includes(CC.id) || IC.push(CC.id), this._actionToItems.set(FC.name, IC)
              }
            }))
          })), FC ? this._actionMatcher.replace(wC) : this._actionMatcher.register(wC)
        }
        _mergeItemMaps(CC, FC) {
          FC.forEach(((FC, zC) => {
            var IC;
            const wC = null !== (IC = CC.get(zC)) && void 0 !== IC ? IC : [];
            FC.forEach((CC => {
              wC.includes(CC) || wC.push(CC)
            })), CC.set(zC, wC)
          }))
        }
        _setupEventBasedItems(CC, FC) {
          var zC, IC;
          const wC = CC.filter((CC => {
              var FC, zC;
              return (null === (FC = CC.conditions) || void 0 === FC ? void 0 : FC.events) && (null === (zC = CC.conditions) || void 0 === zC || null === (zC = zC.events) || void 0 === zC || null === (zC = zC.values) || void 0 === zC ? void 0 : zC.length) > 0
            })),
            cC = CC.filter((CC => {
              var FC, zC;
              return (null === (FC = CC.conditions) || void 0 === FC ? void 0 : FC.cancelEvents) && (null === (zC = CC.conditions) || void 0 === zC || null === (zC = zC.cancelEvents) || void 0 === zC || null === (zC = zC.values) || void 0 === zC ? void 0 : zC.length) > 0
            })),
            gC = this._buildEventToItemMap(CC, UG),
            yC = this._buildEventToItemMap(CC, SG);
          FC ? (this._eventToItems = gC, this._cancelEventToItems = yC) : (this._mergeItemMaps(this._eventToItems, gC), this._mergeItemMaps(this._cancelEventToItems, yC)), (0 !== wC.length || 0 !== cC.length || CC.some((CC => {
            var FC;
            return null === (FC = CC.conditions) || void 0 === FC || null === (FC = FC.actions) || void 0 === FC || null === (FC = FC.values) || void 0 === FC ? void 0 : FC.length
          }))) && (null !== (zC = this._captureHookUnsubscribe) && void 0 !== zC || (this._captureHookUnsubscribe = null === (IC = this._instance) || void 0 === IC ? void 0 : IC._addCaptureHook(((CC, FC) => {
            this.onEvent(CC, FC)
          }))))
        }
        onEvent(CC, FC) {
          var zC, IC;
          const wC = this._getLogger(),
            cC = (null == FC || null === (zC = FC.properties) || void 0 === zC ? void 0 : zC.$survey_id) || (null == FC || null === (IC = FC.properties) || void 0 === IC ? void 0 : IC.$product_tour_id);
          if (cC && this.getActivatedIds().includes(cC)) {
            const zC = this._activationOutcome(CC, cC, FC);
            if ("consume" === zC) return wC.info("event consumed activated item, removing it", {
              event: CC,
              itemId: cC
            }), void this._deactivateItems([cC]);
            if ("persist" === zC) return wC.info("shown item promoted to persisted activation", {
              event: CC,
              itemId: cC
            }), this._persistActivation(cC), void this._clearActivationTimestamps([cC])
          }
          if (this._cancelEventToItems.has(CC)) {
            const zC = this._getMatchingItems(CC, FC, SG);
            zC.length > 0 && (wC.info("cancel event matched, cancelling items", {
              event: CC,
              itemsToCancel: zC.map((CC => CC.id))
            }), this._deactivateItems(zC.map((CC => CC.id))), zC.forEach((CC => this._cancelPendingItem(CC.id))))
          }
          if (!this._eventToItems.has(CC)) return;
          wC.info("event name matched", {
            event: CC,
            eventPayload: FC,
            items: this._eventToItems.get(CC)
          });
          const gC = this._getMatchingItems(CC, FC, UG);
          this._activateItems(gC.map((CC => CC.id)))
        }
        onAction(CC) {
          this._actionToItems.has(CC) && this._activateItems(this._actionToItems.get(CC) || [])
        }
        _activateItems(CC) {
          var FC, zC;
          if (0 === CC.length) return;
          const IC = !!(null === (FC = this._instance) || void 0 === FC || null === (zC = FC.get_session_id) || void 0 === zC ? void 0 : zC.call(FC)),
            wC = [];
          for (const cC of CC) IC && this._shouldPersistArmedActivation(cC) ? this._persistActivation(cC) && this._recordActivationTimestamp(cC) : wC.push(cC);
          wC.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...wC])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(CC) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((FC => FC !== CC));
          const FC = this._getPersistedActivatedIds();
          return !FC.includes(CC) && (this._setActivatedItems([...FC, CC]), this._stampActivationSession(), !0)
        }
        _deactivateItems(CC) {
          const FC = new Set(CC);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((CC => !FC.has(CC)));
          const zC = this._getRawPersistedActivatedIds(),
            IC = zC.filter((CC => !FC.has(CC)));
          IC.length !== zC.length && (this._setActivatedItems(IC), 0 === IC.length && this._clearActivationSession()), this._clearActivationTimestamps(CC), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var CC;
            null === (CC = this._onActivationChanged) || void 0 === CC || CC.call(this)
          } catch (CC) {
            this._getLogger().error("Error while handling activated items change", CC)
          }
        }
        _getRawActivationTimestamps() {
          var CC;
          const FC = this._getActivationTimestampsKey();
          if (!FC) return {};
          const zC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.props[FC];
          return zC && "object" == typeof zC ? zC : {}
        }
        _recordActivationTimestamp(CC) {
          if (!this._getActivationTimestampsKey()) return;
          const FC = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Uw(Uw({}, FC), {}, {
            [CC]: Date.now()
          }))
        }
        _clearActivationTimestamps(CC) {
          if (!this._getActivationTimestampsKey()) return;
          const FC = this._getRawActivationTimestamps(),
            zC = {};
          let IC = !1;
          for (const [wC, cC] of Object.entries(FC)) CC.includes(wC) ? IC = !0 : zC[wC] = cC;
          IC && (Wz(zC) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(zC))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(CC) {
          if (!this._getPersistedActivatedIds().includes(CC)) return;
          const FC = this._getRawActivationTimestamps()[CC];
          return bz(FC) ? FC : void 0
        }
        _getRawPersistedActivatedIds() {
          var CC;
          const FC = this._getActivatedKey();
          return (null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.props[FC]) || []
        }
        _getPersistedActivatedIds() {
          var CC, FC, zC;
          const IC = this._getRawPersistedActivatedIds();
          if (0 === IC.length) return [];
          const wC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.props[this._getActivatedSessionKey()],
            cC = null === (FC = this._instance) || void 0 === FC || null === (zC = FC.get_session_id) || void 0 === zC ? void 0 : zC.call(FC);
          return cC && wC === cC ? IC : []
        }
        _stampActivationSession() {
          var CC, FC;
          const zC = null === (CC = this._instance) || void 0 === CC || null === (FC = CC.get_session_id) || void 0 === FC ? void 0 : FC.call(CC);
          zC && this._setActivatedSession(zC)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(CC) {
          var FC;
          const zC = null === (FC = this._instance) || void 0 === FC || null === (FC = FC.persistence) || void 0 === FC ? void 0 : FC.props[this._getActivatedSessionKey()];
          if (zC && zC !== CC) {
            const CC = this._getRawPersistedActivatedIds(),
              FC = this._getRawActivationTimestamps();
            CC.length > 0 && (this._setActivatedItems([]), CC.filter((CC => bz(FC[CC]))).forEach((CC => this._cancelPendingItem(CC)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), CC.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((CC => !this._isItemPermanentlyIneligible(CC)))
        }
        dispose() {
          var CC, FC, zC;
          null === (CC = this._sessionIdUnsubscribe) || void 0 === CC || CC.call(this), this._sessionIdUnsubscribe = void 0, null === (FC = this._captureHookUnsubscribe) || void 0 === FC || FC.call(this), this._captureHookUnsubscribe = void 0, null === (zC = this._actionMatcher) || void 0 === zC || zC.dispose(), this._actionMatcher = void 0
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
      Dn = class extends Qn {
        constructor(CC, FC) {
          super(CC, FC)
        }
        _getActivatedKey() {
          return kF
        }
        _getActivatedSessionKey() {
          return GF
        }
        _getActivationTimestampsKey() {
          return vF
        }
        _writeActivationTimestamps(CC) {
          var FC;
          null === (FC = this._instance) || void 0 === FC || null === (FC = FC.persistence) || void 0 === FC || FC.register({
            $surveys_activated_timestamps: CC
          })
        }
        _clearActivationTimestampsStore() {
          var CC;
          null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC || CC.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(CC) {
          var FC;
          let zC;
          this._getItems((FC => {
            zC = FC.find((FC => FC.id === CC))
          }));
          const IC = null == zC || null === (FC = zC.appearance) || void 0 === FC ? void 0 : FC.surveyPopupDelaySeconds;
          return bz(IC) && IC > 0
        }
        _getShownEventName() {
          return aG
        }
        _getItems(CC) {
          var FC;
          null === (FC = this._instance) || void 0 === FC || FC.getSurveys(CC)
        }
        _cancelPendingItem(CC) {
          var FC;
          null === (FC = this._instance) || void 0 === FC || FC.cancelPendingSurvey(CC)
        }
        _getLogger() {
          return Mp
        }
        _setActivatedItems(CC) {
          var FC;
          null === (FC = this._instance) || void 0 === FC || null === (FC = FC.persistence) || void 0 === FC || FC.register({
            $surveys_activated: CC
          })
        }
        _setActivatedSession(CC) {
          var FC;
          null === (FC = this._instance) || void 0 === FC || null === (FC = FC.persistence) || void 0 === FC || FC.register({
            $surveys_activated_session: CC
          })
        }
        _clearActivatedSession() {
          var CC;
          null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC || CC.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(CC, FC, zC) {
          var IC;
          if (CC === RG && !1 === (null == zC || null === (IC = zC.properties) || void 0 === IC ? void 0 : IC.$survey_completed)) return "ignore";
          let wC;
          return this._getItems((CC => {
            wC = CC.find((CC => CC.id === FC))
          })), !wC || function(CC) {
            var FC;
            return zp(CC) && !!(null === (FC = CC.conditions) || void 0 === FC || null === (FC = FC.events) || void 0 === FC ? void 0 : FC.repeatedActivation) || "always" === CC.schedule
          }(wC) ? CC === aG ? "consume" : "ignore" : CC === aG ? "persist" : CC === HG || CC === RG ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      un = class {
        constructor(CC) {
          this._instance = CC
        }
        initialize() {}
        get(CC) {
          if ("string" == typeof CC) return this._instance.get_property(CC);
          const FC = {};
          for (const zC of CC) {
            const CC = this._instance.get_property(zC);
            Vz(CC) || (FC[zC] = CC)
          }
          return FC
        }
        set(CC, FC) {
          this._instance.register("string" == typeof CC ? {
            [CC]: FC
          } : CC)
        }
        remove(CC) {
          "string" != typeof CC ? CC.forEach((CC => this._instance.unregister(CC))) : this._instance.unregister(CC)
        }
      },
      qn = class {
        constructor(CC) {
          this._instance = CC
        }
        get() {
          const CC = this._instance.config;
          return {
            disableSurveys: CC.disable_surveys,
            cookielessMode: !!CC.cookieless_mode,
            advancedEnableSurveys: CC.advanced_enable_surveys,
            requestTimeoutMs: CC.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const CC = null == yz ? void 0 : yz.__PosthogExtensions__;
          if (!CC) return;
          const {
            generateSurveys: FC,
            loadExternalDependency: zC
          } = CC;
          return {
            generateSurveys: FC ? CC => FC(this._instance, CC) : void 0,
            loadExternalDependency: zC ? CC => zC(this._instance, "surveys", CC) : void 0
          }
        }
        createEventReceiver(CC) {
          return new Dn(this._instance, CC)
        }
        onMatchingConditionsChanged(CC) {
          const FC = this._instance._addCaptureHook((FC => {
              "$pageview" !== FC && FC !== aG && FC !== HG && FC !== RG || CC()
            })),
            zC = () => CC();
          Yg(YF, "PHSurveyShown", zC);
          let IC = !1;
          const wC = this._instance.onFeatureFlags((() => {
            IC && CC()
          }));
          return IC = !0, () => {
            IC = !1, FC(), wC(), null == YF || YF.removeEventListener("PHSurveyShown", zC)
          }
        }
      };
    const dn = (null == YF ? void 0 : YF.location) ? mk(YF.location.hash, "__posthog") || mk(location.hash, "state") : null,
      hn = "_postHogToolbarParams",
      Tn = Tg("[Toolbar]"),
      Bn = Tg("[FeatureFlags]"),
      Xn = Tg("[FeatureFlags]", {
        debugEnabled: !0
      }),
      mn = "\" failed. Feature flags didn't load in time.",
      Ln = [502, 504],
      en = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      sn = "connection_error",
      jn = CC => {
        const FC = {};
        for (let zC = 0; CC.length > zC; zC++) FC[CC[zC]] = !0;
        return FC
      },
      Kn = CC => {
        const FC = {};
        for (const [zC, IC] of Lg(CC || {})) IC && (FC[zC] = IC);
        return FC
      };
    var Yn = class {
      constructor(CC) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Bn, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const CC = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, CC && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var CC, FC;
          const zC = this._refreshIntervalMs,
            IC = null !== (CC = this._dueRefreshIntervalMs) && void 0 !== CC ? CC : zC;
          Vz(zC) || Vz(IC) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (FC = this._lastRefreshAt) && void 0 !== FC ? FC : 0) < IC || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? zC : Math.min(2 * IC, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var CC;
          "visible" === (null === (CC = this._document) || void 0 === CC ? void 0 : CC.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = CC
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(CC) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (CC) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = CC, this._logger = CC.logger.createLogger("[FeatureFlags]"), Rn(CC.kv.initialize(), (() => {
          this._initializingClient === CC && (this._initializingClient = void 0, this._client = CC, this._finishSetup(CC))
        }))
      }
      _finishSetup(CC) {
        var FC;
        if (this._client === CC) return this._window && Yg(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = CC.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (FC = this._crossTabPersistence) || void 0 === FC ? void 0 : FC.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var CC;
        const FC = this._config.refreshIntervalMs,
          zC = !this._config.remoteRequestsDisabled && this._document && !Vz(FC) && FC > 0 ? FC : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = zC), zC !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Vz(zC) || (this._refreshIntervalMs = zC, this._dueRefreshIntervalMs = zC, this._scheduleNextRefresh(), (null === (CC = this._document) || void 0 === CC ? void 0 : CC.addEventListener) && (Yg(this._document, PC, this._onVisibilityChange), Bg(en, (CC => {
          Yg(this._document, CC, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Vz(this._refreshIntervalMs) || (Vz(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var CC, FC;
        Vz(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (CC = this._document) || void 0 === CC || null === (FC = CC.removeEventListener) || void 0 === FC || FC.call(CC, "visibilitychange", this._onVisibilityChange), Bg(en, (CC => {
          var FC, zC;
          null === (FC = this._document) || void 0 === FC || null === (zC = FC.removeEventListener) || void 0 === zC || zC.call(FC, CC, this._onUserInteraction, {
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
        var CC, FC, zC;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "EF"), this._settleReloads(this._activeReloads, "EF"), this._client && (this._clearDebouncer(), null === (CC = this._dynamicProperties) || void 0 === CC || CC.dispose(), this._dynamicProperties = void 0, null === (FC = this._crossTabPersistenceUnsubscribe) || void 0 === FC || FC.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (zC = this._window) || void 0 === zC || zC.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(CC) {
        var FC;
        return this._bootstrapState && CC in this._bootstrapState ? this._bootstrapState[CC] : null === (FC = this._client) || void 0 === FC ? void 0 : FC.kv.get(CC)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var CC;
        return !Vz(null === (CC = this._client) || void 0 === CC ? void 0 : CC.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(CC) {
        this._persist((() => {
          var FC;
          return null === (FC = this._client) || void 0 === FC ? void 0 : FC.kv.set(CC)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(CC, FC, zC) {
        if (!this._crossTabPersistence || !CC.$enabled_feature_flags) return;
        const IC = this._prop("$enabled_feature_flags") || {},
          wC = CC.$enabled_feature_flags || {},
          cC = FC.flags || FC.featureFlags,
          gC = FC.flags ? Object.entries(FC.flags).filter((CC => {
            let [, FC] = CC;
            return !(null == FC ? void 0 : FC.failed)
          })).map((CC => {
            let [FC] = CC;
            return FC
          })) : [],
          GC = !!FC.errorsWhileComputingFlags && !!FC.flags,
          NC = GC ? gC : zC && !Uz(cC) ? Object.keys(cC || {}) : Array.from(new Set([...Object.keys(IC), ...Object.keys(wC)])),
          iC = this._prop("$feature_flag_payloads") || {},
          tC = CC.$feature_flag_payloads || {},
          JC = GC || zC ? NC : Array.from(new Set([...Object.keys(iC), ...Object.keys(tC)])),
          UC = !GC && !zC,
          SC = !!UC || NC,
          PC = !!UC || JC,
          WC = {
            [yC]: SC,
            [MC]: SC,
            [fC]: PC
          };
        CC.$feature_flag_details && (WC[kC] = SC);
        for (const yC of [pC, vC, nC]) Vz(CC[yC]) || (WC[yC] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(WC)
      }
      _remove(CC) {
        this._persist((() => {
          var FC;
          return null === (FC = this._client) || void 0 === FC ? void 0 : FC.kv.remove(CC)
        }))
      }
      _persist(CC) {
        try {
          CC()
        } catch (CC) {
          this._logger.error("Failed to update feature flag persistence", CC)
        }
      }
      _rebuildEventProperties() {
        const CC = {};
        for (const IC of [yC, fC, pC, UC]) {
          const FC = this._prop(IC);
          Vz(FC) || (CC[IC] = FC)
        }
        this._baseEventProperties = CC;
        const FC = Uw({}, CC),
          zC = this._prop(MC);
        if (zC)
          for (const [IC, wC] of Object.entries(zC)) FC[`$feature/${IC}`] = wC;
        this._eventPropertiesWithFlagValues = FC
      }
      _isCacheStale() {
        const CC = this._config.cacheTtlMs;
        if (!CC || 0 >= CC) return !1;
        const FC = this._prop(vC);
        return "number" != typeof FC || Date.now() - FC > CC
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const CC = this._config.evaluationContexts;
        return (null == CC ? void 0 : CC.length) ? CC.filter((CC => {
          const FC = CC && "string" == typeof CC && CC.trim().length > 0;
          return FC || this._logger.error("Invalid evaluation context found:", CC, "Expected non-empty string"), FC
        })) : []
      }
      _getValidFlagKeys() {
        const CC = this._config.flagKeys;
        if (!Vz(CC)) return CC.filter((CC => {
          const FC = CC && "string" == typeof CC && CC.trim().length > 0;
          return FC || this._logger.error("Invalid flag key found:", CC, "Expected non-empty string"), FC
        }))
      }
      initialize() {
        var CC, FC;
        const zC = this._config,
          IC = null !== (CC = null === (FC = zC.bootstrap) || void 0 === FC ? void 0 : FC.featureFlags) && void 0 !== CC ? CC : {};
        if (Object.keys(IC).length) {
          var wC, cC;
          const CC = null !== (wC = null === (cC = zC.bootstrap) || void 0 === cC ? void 0 : cC.featureFlagPayloads) && void 0 !== wC ? wC : {},
            FC = Object.keys(IC).filter((CC => !Vz(IC[CC]))).reduce(((CC, FC) => (CC[FC] = IC[FC], CC)), {}),
            gC = Object.keys(CC).filter((CC => FC[CC])).reduce(((FC, zC) => (FC[zC] = CC[zC], FC)), {});
          return this._receivedFeatureFlags({
            featureFlags: FC,
            featureFlagPayloads: gC
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(CC, FC, zC) {
        var IC, wC;
        const cC = (null == zC ? void 0 : zC.merge) && null !== (IC = this._prop("$enabled_feature_flags")) && void 0 !== IC ? IC : {},
          gC = (null == zC ? void 0 : zC.merge) && null !== (wC = this._prop("$feature_flag_payloads")) && void 0 !== wC ? wC : {},
          yC = Uw(Uw({}, cC), CC),
          kC = Uw(Uw({}, gC), FC),
          GC = {};
        for (const [vC, pC] of Object.entries(yC)) GC[vC] = {
          key: vC,
          enabled: Nc(pC),
          variant: ic(pC),
          reason: void 0,
          metadata: Vz(null == kC ? void 0 : kC[vC]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: kC[vC]
          }
        };
        this._receivedFeatureFlags({
          flags: GC
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const CC = this._prop(kC),
          FC = this._prop(UC),
          zC = this._prop(SC);
        if (!zC && !FC) return CC || {};
        const IC = mg({}, CC || {}),
          wC = [...new Set([...Object.keys(zC || {}), ...Object.keys(FC || {})])];
        for (const yC of wC) {
          var cC, gC;
          const CC = IC[yC],
            wC = null == FC ? void 0 : FC[yC],
            kC = Vz(wC) ? null !== (cC = null == CC ? void 0 : CC.enabled) && void 0 !== cC && cC : !!wC,
            GC = Vz(wC) ? null == CC ? void 0 : CC.variant : "string" == typeof wC ? wC : void 0,
            vC = null == zC ? void 0 : zC[yC],
            pC = Uw(Uw({}, CC), {}, {
              enabled: kC,
              variant: kC ? null != GC ? GC : null == CC ? void 0 : CC.variant : void 0
            });
          kC !== (null == CC ? void 0 : CC.enabled) && (pC.original_enabled = null == CC ? void 0 : CC.enabled), GC !== (null == CC ? void 0 : CC.variant) && (pC.original_variant = null == CC ? void 0 : CC.variant), vC && (pC.metadata = Uw(Uw({}, null == CC ? void 0 : CC.metadata), {}, {
            payload: vC,
            original_payload: null == CC || null === (gC = CC.metadata) || void 0 === gC ? void 0 : gC.payload
          })), IC[yC] = pC
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: CC,
          overriddenPayloads: zC,
          finalDetails: IC
        }), this._override_warning = !0), IC
      }
      getAllFeatureFlags() {
        const CC = this.getFlagVariants(),
          FC = this.getFlagPayloads();
        return Object.keys(CC).map((zC => {
          const IC = CC[zC];
          return {
            key: zC,
            enabled: Nc(IC),
            variant: ic(IC),
            payload: Mc(FC[zC])
          }
        }))
      }
      getFlagVariants() {
        const CC = this._prop(MC),
          FC = this._prop(UC);
        if (!FC) return CC || {};
        const zC = mg({}, CC || {}),
          IC = Object.keys(FC);
        for (let wC = 0; IC.length > wC; wC++) zC[IC[wC]] = FC[IC[wC]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: CC,
          overriddenFlags: FC,
          finalFlags: zC
        }), this._override_warning = !0), zC
      }
      getFlagPayloads() {
        const CC = this._prop(fC),
          FC = this._prop(SC);
        if (!FC) return CC || {};
        const zC = mg({}, CC || {}),
          IC = Object.keys(FC);
        for (let wC = 0; IC.length > wC; wC++) zC[IC[wC]] = FC[IC[wC]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: CC,
          overriddenPayloads: FC,
          finalPayloads: zC
        }), this._override_warning = !0), zC
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((CC => {
          try {
            CC()
          } catch (CC) {
            this._logger.error("Error while running feature flags reloading callback", CC)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((CC => {
          this._pendingReloads.add(CC), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(CC, FC) {
        CC.forEach((CC => CC({
          status: FC
        }))), CC.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(CC) {
        return this._reloadingHandlers.push(CC), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((FC => FC !== CC))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(CC) {
        this.$anon_distinct_id = CC
      }
      setReloadingPaused(CC) {
        this._reloadingDisabled = CC
      }
      resetFlagCallReported() {
        this._remove(tC)
      }
      _callFlagsEndpoint(CC) {
        var FC;
        this._clearDebouncer();
        const zC = this._client;
        if (!zC || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const IC = {
          token: zC.projectToken,
          distinct_id: zC.distinctId,
          groups: zC.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Uw(Uw(Uw({}, zC.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: zC.library.name,
            $lib_version: zC.library.version
          }),
          group_properties: this._prop(NC),
          timezone: Dk()
        };
        Vz(zC.deviceId) || (IC.$device_id = zC.deviceId), ((null == CC ? void 0 : CC.disableFlags) || this._config.featureFlagsDisabled) && (IC.disable_flags = !0);
        const wC = this._getValidEvaluationEnvironments();
        wC.length && (IC.evaluation_contexts = wC);
        const cC = this._getValidFlagKeys();
        Vz(cC) || (IC.flag_keys = cC);
        const gC = this._config.onlyEvaluateSurveyFeatureFlags,
          yC = "/flags/?v=2" + (gC ? "&only_evaluate_survey_feature_flags=true" : ""),
          kC = this._requestGeneration,
          vC = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = vC, this._requestInFlight = !0;
        const pC = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          nC = CC => {
            var FC, zC;
            const wC = null !== (FC = CC.json) && void 0 !== FC ? FC : {},
              cC = 200 !== CC.statusCode;
            if (this._requestInFlight = !1, kC !== this._requestGeneration) return void pC();
            if (this._trackStatusZeroReachability(CC.statusCode), cC || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), IC.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(vC, "skipped");
            this._flagsLoadedFromRemote = !cC;
            const yC = [];
            CC.error ? yC.push(CC.error instanceof Error && "AbortError" === CC.error.name ? "timeout" : CC.error instanceof Error ? sn : "unknown_error") : 200 !== CC.statusCode && yC.push(`api_error_${CC.statusCode}`), wC.errorsWhileComputingFlags && yC.push("errors_while_computing_flags");
            const nC = !!(null === (zC = wC.quotaLimited) || void 0 === zC ? void 0 : zC.includes("feature_flags"));
            nC && yC.push("quota_limited"), this._set({
              [GC]: yC
            }), nC ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : IC.disable_flags || this._receivedFeatureFlags(wC, cC, {
              partialResponse: gC
            }), this._settleReloads(vC, IC.disable_flags ? "skipped" : yC.length || !wC.flags && !wC.featureFlags ? "error" : "loaded"), pC()
          },
          MC = CC => {
            this._requestInFlight = !1, kC === this._requestGeneration ? (this._set({
              [GC]: [sn]
            }), this._logger.error("Feature flag request failed", CC), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(vC, "error"), pC()) : pC()
          };
        let iC = null !== (FC = this._config.requestMaxRetries) && void 0 !== FC ? FC : 1;
        const tC = () => iC > 0 && kC === this._requestGeneration,
          JC = () => {
            if (kC !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(vC, "skipped"), void pC();
            try {
              zC.sendRequest(yC, {
                target: "flags",
                method: "POST",
                body: IC,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((CC => {
                if ((CC => Ln.includes(CC.statusCode) || (CC => 0 === CC.statusCode && CC.error instanceof Error && "AbortError" === CC.error.name)(CC))(CC) && tC()) return iC--, void setTimeout(JC, 500);
                nC(CC)
              })).catch(MC)
            } catch (CC) {
              MC(CC)
            }
          };
        JC()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return qk(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(CC) {
        this._consecutiveStatusZeroFailures = dk(CC, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var zC;
        if (FC.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + CC + mn);
        if (this._checkAndTriggerStaleRefresh()) return;
        const IC = this.getFeatureFlagResult(CC, FC);
        return null !== (zC = null == IC ? void 0 : IC.variant) && void 0 !== zC ? zC : null == IC ? void 0 : IC.enabled
      }
      getFeatureFlagDetails(CC) {
        return this.getFlagsWithDetails()[CC]
      }
      getFeatureFlagPayload(CC) {
        const FC = this.getFeatureFlagResult(CC, {
          send_event: !1
        });
        return null == FC ? void 0 : FC.payload
      }
      getFeatureFlagResult(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (FC.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + CC + mn);
        if (this._checkAndTriggerStaleRefresh()) return;
        const zC = this.getFlagVariants(),
          IC = CC in zC,
          wC = zC[CC],
          cC = this.getFlagPayloads()[CC],
          gC = String(wC),
          yC = this._prop("$feature_flag_request_id") || void 0,
          kC = this._prop("$feature_flag_evaluated_at") || void 0;
        let GC, vC = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var pC;
          const CC = null === (pC = this._client) || void 0 === pC || null === (pC = pC.session) || void 0 === pC ? void 0 : pC.sessionId,
            FC = this._prop(JC);
          CC && CC !== FC && (vC = {}, GC = CC)
        }
        if (!FC.send_event && "send_event" in FC) GC && this._set({
          [tC]: vC,
          [JC]: GC
        });
        else if (CC in vC && vC[CC].includes(gC)) GC && this._set({
          [tC]: vC,
          [JC]: GC
        });
        else {
          var nC, MC, NC, iC, fC, UC, SC, PC, WC, VC, aC, HC, RC;
          Uz(vC[CC]) ? vC[CC].push(gC) : vC[CC] = [gC], this._set(Uw({
            [tC]: vC
          }, GC ? {
            [JC]: GC
          } : {}));
          const FC = this.getFeatureFlagDetails(CC),
            zC = [...null !== (nC = this._prop("$feature_flag_errors")) && void 0 !== nC ? nC : []];
          Vz(wC) && zC.push("flag_missing");
          const IC = {
            $feature_flag: CC,
            $feature_flag_response: wC,
            $feature_flag_payload: null != cC ? cC : null,
            $feature_flag_request_id: yC,
            $feature_flag_evaluated_at: kC,
            $feature_flag_bootstrapped_response: null !== (MC = null === (NC = this._config.bootstrap) || void 0 === NC || null === (NC = NC.featureFlags) || void 0 === NC ? void 0 : NC[CC]) && void 0 !== MC ? MC : null,
            $feature_flag_bootstrapped_payload: null !== (iC = null === (fC = this._config.bootstrap) || void 0 === fC || null === (fC = fC.featureFlagPayloads) || void 0 === fC ? void 0 : fC[CC]) && void 0 !== iC ? iC : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Vz(null == FC || null === (UC = FC.metadata) || void 0 === UC ? void 0 : UC.has_experiment) || (IC.$feature_flag_has_experiment = FC.metadata.has_experiment), Vz(null == FC || null === (SC = FC.metadata) || void 0 === SC ? void 0 : SC.version) || (IC.$feature_flag_version = FC.metadata.version);
          const pC = null !== (PC = null == FC || null === (WC = FC.reason) || void 0 === WC ? void 0 : WC.description) && void 0 !== PC ? PC : null == FC || null === (VC = FC.reason) || void 0 === VC ? void 0 : VC.code;
          pC && (IC.$feature_flag_reason = pC), (null == FC || null === (aC = FC.metadata) || void 0 === aC ? void 0 : aC.id) && (IC.$feature_flag_id = FC.metadata.id), Vz(null == FC ? void 0 : FC.original_variant) && Vz(null == FC ? void 0 : FC.original_enabled) || (IC.$feature_flag_original_response = Vz(FC.original_variant) ? FC.original_enabled : FC.original_variant), (null == FC || null === (HC = FC.metadata) || void 0 === HC ? void 0 : HC.original_payload) && (IC.$feature_flag_original_payload = null == FC || null === (RC = FC.metadata) || void 0 === RC ? void 0 : RC.original_payload), zC.length && (IC.$feature_flag_error = zC.join(",")), this._captureFeatureFlagCalled(IC)
        }
        return IC ? {
          key: CC,
          enabled: !!wC,
          variant: "string" == typeof wC ? wC : void 0,
          payload: Mc(cC)
        } : void 0
      }
      _captureFeatureFlagCalled(CC) {
        try {
          var FC;
          null === (FC = this._client) || void 0 === FC || FC.capture("$feature_flag_called", CC)
        } catch (CC) {
          this._logger.error("Failed to capture feature flag call", CC)
        }
      }
      getRemoteConfigPayload(CC, FC) {
        this._getRemoteConfigPayload(CC, FC)
      }
      _getRemoteConfigPayload(CC, FC) {
        var zC = this;
        return Lz((function*() {
          const IC = zC._client;
          if (!IC) return;
          const wC = {
              distinct_id: IC.distinctId,
              token: IC.projectToken,
              person_properties: {
                $lib: IC.library.name,
                $lib_version: IC.library.version
              }
            },
            cC = zC._getValidEvaluationEnvironments();
          cC.length && (wC.evaluation_contexts = cC);
          const gC = zC._getValidFlagKeys();
          let yC;
          Vz(gC) || (wC.flag_keys = gC);
          try {
            var kC;
            const FC = null === (kC = (yield IC.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: wC,
              compression: zC._config.compression,
              sentAt: "body",
              timeoutMs: zC._config.requestTimeoutMs
            })).json) || void 0 === kC ? void 0 : kC.featureFlagPayloads;
            yC = (null == FC ? void 0 : FC[CC]) || void 0
          } catch (CC) {
            return void zC._logger.error("Remote config feature flag request failed", CC)
          }
          try {
            FC(yC)
          } catch (CC) {
            zC._logger.error("Remote config feature flag callback failed", CC)
          }
        }))()
      }
      isFeatureEnabled(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (FC.fresh && !this._flagsLoadedFromRemote) return FC.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + CC + mn), FC.defaultValue;
        const zC = this.getFeatureFlag(CC, FC);
        return Vz(zC) ? FC.defaultValue : !!zC
      }
      addFeatureFlagsHandler(CC) {
        this.featureFlagEventHandlers.push(CC)
      }
      removeFeatureFlagsHandler(CC) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((FC => FC !== CC))
      }
      receivedFeatureFlags(CC, FC, zC) {
        this._receivedFeatureFlags(CC, FC, zC)
      }
      _receivedFeatureFlags(CC, FC, zC) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const IC = function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            wC = arguments.length > 4 ? arguments[4] : void 0,
            cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Bn;
          const gC = ((CC, FC) => {
              const zC = CC.flags;
              if (zC) {
                const FC = Object.fromEntries(Object.keys(zC).map((CC => {
                    var FC;
                    return [CC, null !== (FC = zC[CC].variant) && void 0 !== FC ? FC : zC[CC].enabled]
                  }))),
                  IC = Object.fromEntries(Object.keys(zC).filter((CC => zC[CC].enabled)).filter((CC => {
                    var FC;
                    return !Vz(null === (FC = zC[CC].metadata) || void 0 === FC ? void 0 : FC.payload)
                  })).map((CC => {
                    var FC;
                    return [CC, null === (FC = zC[CC].metadata) || void 0 === FC ? void 0 : FC.payload]
                  })));
                return Uw(Uw({}, CC), {}, {
                  featureFlags: FC,
                  featureFlagPayloads: IC
                })
              }
              return CC.featureFlags && FC.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), CC
            })(CC, cC),
            GC = gC.flags,
            NC = gC.featureFlags,
            iC = gC.featureFlagPayloads;
          if (!NC) return;
          const tC = CC.requestId,
            JC = CC.evaluatedAt;
          if (Uz(NC)) {
            cC.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const CC = {};
            if (NC)
              for (let FC = 0; NC.length > FC; FC++) CC[NC[FC]] = !0;
            return {
              [yC]: NC,
              [MC]: CC,
              [nC]: !1
            }
          }
          let UC = NC,
            SC = iC,
            PC = GC;
          if (null == wC ? void 0 : wC.partialResponse) {
            const CC = Object.keys(UC),
              wC = SC || {};
            UC = Uw(Uw({}, FC), UC), SC = Uw(Uw({}, zC), wC), CC.forEach((CC => {
              CC in wC || null == SC || delete SC[CC]
            })), PC = Uw(Uw({}, IC), PC)
          } else if (CC.errorsWhileComputingFlags)
            if (GC) {
              const CC = new Set(Object.keys(GC).filter((CC => {
                var FC;
                return !(null === (FC = GC[CC]) || void 0 === FC ? void 0 : FC.failed)
              })));
              UC = Uw(Uw({}, FC), Object.fromEntries(Object.entries(UC).filter((FC => {
                let [zC] = FC;
                return CC.has(zC)
              }))));
              const wC = Object.fromEntries(Object.entries(SC || {}).filter((FC => {
                let [zC] = FC;
                return CC.has(zC)
              })));
              SC = Uw(Uw({}, zC), wC), CC.forEach((CC => {
                CC in wC || null == SC || delete SC[CC]
              })), PC = Uw(Uw({}, IC), Object.fromEntries(Object.entries(PC || {}).filter((FC => {
                let [zC] = FC;
                return CC.has(zC)
              }))))
            } else UC = Uw(Uw({}, FC), UC), SC = Uw(Uw({}, zC), SC), PC = Uw(Uw({}, IC), PC);
          return Uw(Uw({
            [yC]: Object.keys(Kn(UC)),
            [MC]: UC || {},
            [fC]: SC || {},
            [kC]: PC || {},
            [nC]: !0 === CC.minimalFlagCalledEvents
          }, tC ? {
            [pC]: tC
          } : {}), JC ? {
            [vC]: JC
          } : {})
        }(CC, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), zC, this._logger);
        if (IC)
          if (!1 === (null == zC ? void 0 : zC.persist)) {
            const CC = !Vz(this._client.kv.get(MC));
            this._bootstrapState = IC, CC || this._set(IC)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(IC, CC, !!(null == zC ? void 0 : zC.partialResponse)), this._set(IC);
        else FC && this._fallBackToPersistedFlags();
        FC || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(FC)
      }
      override(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: CC,
          suppressWarning: FC
        })
      }
      overrideFeatureFlags(CC) {
        this._overrideFeatureFlags(CC)
      }
      _overrideFeatureFlags(CC) {
        if (this._client) {
          if (!1 === CC) return this._remove([UC, SC]), this._fireFeatureFlagsCallbacks(), void Xn.info("All overrides cleared");
          if (Uz(CC)) return this._set({
            [UC]: jn(CC)
          }), this._fireFeatureFlagsCallbacks(), void Xn.info("Flag overrides set", {
            flags: CC
          });
          if (CC && "object" == typeof CC && ("flags" in CC || "payloads" in CC)) {
            var FC;
            const zC = CC;
            this._override_warning = Boolean(null !== (FC = zC.suppressWarning) && void 0 !== FC && FC);
            const IC = {},
              wC = zC.flags,
              cC = zC.payloads;
            return wC && (IC[UC] = Uz(wC) ? jn(wC) : wC), cC && (IC[SC] = cC), Object.keys(IC).length && this._set(IC), !1 === wC && !1 === cC ? this._remove([UC, SC]) : !1 === wC ? this._remove(UC) : !1 === cC && this._remove(SC), this._fireFeatureFlagsCallbacks(), !1 === wC ? Xn.info("Flag overrides cleared") : wC && Xn.info("Flag overrides set", {
              flags: wC
            }), void(!1 === cC ? Xn.info("Payload overrides cleared") : cC && Xn.info("Payload overrides set", {
              payloads: cC
            }))
          }
          if (CC && "object" == typeof CC) return this._set({
            [UC]: CC
          }), this._fireFeatureFlagsCallbacks(), void Xn.info("Flag overrides set", {
            flags: CC
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: CC
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(CC) {
        if (this.addFeatureFlagsHandler(CC), this._hasLoadedFlags) {
          const {
            flags: FC,
            flagVariants: zC
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            CC(FC, zC)
          } catch (CC) {
            this._logger.error("Error while running feature flags callback", CC)
          }
        }
        return () => this.removeFeatureFlagsHandler(CC)
      }
      updateEarlyAccessFeatureEnrollment(CC, FC, zC) {
        var IC;
        const wC = (this._prop("$early_access_features") || []).find((FC => FC.flagKey === CC)),
          cC = {
            [`$feature_enrollment/${CC}`]: FC
          },
          gC = {
            $feature_flag: CC,
            $feature_enrollment: FC,
            $set: cC
          };
        wC && (gC.$early_access_feature_name = wC.name), zC && (gC.$feature_enrollment_stage = zC);
        const kC = Uw(Uw({}, this.getFlagVariants()), {}, {
          [CC]: FC
        });
        null === (IC = this._crossTabPersistence) || void 0 === IC || IC.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [CC],
          $enabled_feature_flags: [CC],
          $stored_person_properties: Object.keys(cC)
        }), this._set({
          [yC]: Object.keys(Kn(kC)),
          [MC]: kC,
          [iC]: Uw(Uw({}, this._prop("$stored_person_properties") || {}), cC)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var GC;
          null === (GC = this._client) || void 0 === GC || GC.capture("$feature_enrollment_update", gC)
        } catch (CC) {
          this._logger.error("Failed to capture early access feature enrollment", CC)
        }
      }
      getEarlyAccessFeatures(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = arguments.length > 2 ? arguments[2] : void 0;
        const IC = this._prop(gC);
        !IC || FC ? this._getEarlyAccessFeatures(CC, zC) : CC(IC)
      }
      _getEarlyAccessFeatures(CC, FC) {
        var zC = this;
        return Lz((function*() {
          const IC = zC._client;
          if (!IC) return;
          const wC = FC ? `&${FC.map((CC=>`stage=${CC}`)).join("&")}` : "";
          let cC;
          try {
            const CC = yield IC.sendRequest(`/api/early_access_features/?token=${IC.projectToken}${wC}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!CC.json) return;
            cC = CC.json.earlyAccessFeatures, zC._set({
              [gC]: cC
            })
          } catch (CC) {
            return void zC._logger.error("Early access feature request failed", CC)
          }
          try {
            CC(cC)
          } catch (CC) {
            zC._logger.error("Early access feature callback failed", CC)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const CC = this.getFlags(),
          FC = this.getFlagVariants();
        return {
          flags: CC.filter((CC => FC[CC])),
          flagVariants: Object.keys(FC).filter((CC => FC[CC])).reduce(((CC, zC) => (CC[zC] = FC[zC], CC)), {})
        }
      }
      _fireFeatureFlagsCallbacks(CC) {
        this._rebuildEventProperties();
        const {
          flags: FC,
          flagVariants: zC
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((IC => {
          try {
            IC(FC, zC, {
              errorsLoading: CC
            })
          } catch (CC) {
            this._logger.error("Error while running feature flags callback", CC)
          }
        }))
      }
      setPersonPropertiesForFlags(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(CC, FC)
      }
      _setPersonPropertiesForFlags(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const zC = this._prop("$stored_person_properties") || {},
          IC = (null == CC ? void 0 : CC.$set) || ((null == CC ? void 0 : CC.$set_once) ? {} : CC),
          wC = null == CC ? void 0 : CC.$set_once,
          cC = {};
        if (wC)
          for (const gC in wC)({}).hasOwnProperty.call(wC, gC) && (gC in zC || (cC[gC] = wC[gC]));
        this._set({
          [iC]: Uw(Uw(Uw({}, zC), cC), IC)
        }), FC && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const zC = Uw({}, this._prop("$stored_person_properties") || {});
        CC.forEach((CC => {
          delete zC[CC]
        })), this._set({
          [iC]: zC
        }), FC && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(iC), CC && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const zC = this._prop("$stored_group_properties") || {},
          IC = Uw({}, zC);
        for (const wC of Object.keys(CC)) IC[wC] = Uw(Uw({}, zC[wC]), CC[wC]);
        this._set({
          [NC]: IC
        }), FC && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(CC) {
        if (CC) {
          const FC = this._prop("$stored_group_properties") || {};
          this._set({
            [NC]: Uw(Uw({}, FC), {}, {
              [CC]: {}
            })
          })
        } else this._remove(NC)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "EF"), this._settleReloads(this._activeReloads, "EF"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const rn = Tg("[FeatureFlags]");
    var An = class {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(CC, FC)
      }
      update(CC, FC) {
        this._snapshot = ((CC, FC) => {
          var zC, IC, wC, cC, gC, yC, kC, GC;
          return {
            bootstrap: {
              featureFlags: null !== (zC = null === (IC = CC.bootstrap) || void 0 === IC ? void 0 : IC.featureFlags) && void 0 !== zC ? zC : void 0,
              featureFlagPayloads: null !== (wC = null === (cC = CC.bootstrap) || void 0 === cC ? void 0 : cC.featureFlagPayloads) && void 0 !== wC ? wC : void 0
            },
            remoteRequestsDisabled: FC,
            featureFlagsDisabled: !!CC.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!CC.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!CC.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: CC.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (gC = CC.remote_config_refresh_interval_ms) && void 0 !== gC ? gC : 3e5,
            idleRefreshBackoff: Vz(CC.remote_config_refresh_interval_ms),
            requestTimeoutMs: CC.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (yC = CC.feature_flag_request_max_retries) && void 0 !== yC ? yC : 1),
            compression: CC.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (kC = null !== (GC = CC.evaluation_contexts) && void 0 !== GC ? GC : CC.evaluation_environments) && void 0 !== kC ? kC : [],
            flagKeys: Uz(CC.flag_keys) ? CC.flag_keys : void 0
          }
        })(CC, FC), !CC.evaluation_environments || CC.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (rn.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Vz(CC.flag_keys) || Uz(CC.flag_keys) || rn.error("Invalid flag_keys found:", CC.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const CM = CC => qz(CC) && ("RangeError" === CC.name && 0 === CC.message.indexOf("Maximum call stack size exceeded") || "InternalError" === CC.name && "too much recursion" === CC.message),
      FM = Tg("[Error tracking]"),
      zM = "webkit-masked-url:",
      IM = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      wM = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", zM],
      cM = ["__firefox__", "__gCrWeb"],
      gM = "Refusing to render web experiment since the viewer is a likely bot",
      yM = {
        icontains: (CC, FC) => FC.toLowerCase().indexOf(CC.toLowerCase()) > -1,
        not_icontains: (CC, FC) => -1 === FC.toLowerCase().indexOf(CC.toLowerCase()),
        regex: (CC, FC) => Ip(FC, CC),
        not_regex: (CC, FC) => !Ip(FC, CC),
        exact: (CC, FC) => FC === CC,
        is_not: (CC, FC) => FC !== CC
      },
      kM = Tg("[Conversations]"),
      GM = "Conversations not available yet.";

    function vM(CC, FC) {
      var zC, IC, wC, cC, gC, yC, kC;
      const GC = null !== (zC = null == CC ? void 0 : CC.flushIntervalMs) && void 0 !== zC ? zC : 3e3,
        vC = null !== (IC = null == CC ? void 0 : CC.maxBufferSize) && void 0 !== IC ? IC : 100,
        pC = (null == FC ? void 0 : FC.consoleCapture) ? void 0 : null !== (wC = null == CC ? void 0 : CC.maxLogsPerInterval) && void 0 !== wC ? wC : 1e3,
        nC = Vz(pC) ? Math.max(vC, 2048) : Math.max(vC, pC),
        MC = Uw(Uw({}, function() {
          let CC = "",
            FC = "";
          try {
            var zC;
            const IC = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              wC = null == IC || null === (zC = IC.navigator) || void 0 === zC ? void 0 : zC.userAgent;
            wC && ([CC, FC] = YI(wC))
          } catch (CC) {}
          return function(CC, FC) {
            const zC = function(CC) {
              if (CC) return {}.hasOwnProperty.call(Pg, CC) ? Pg[CC] : CC
            }(CC);
            return Uw(Uw({}, zC ? {
              "os.name": zC
            } : {}), FC ? {
              "os.version": FC
            } : {})
          }(CC, FC)
        }()), null == CC ? void 0 : CC.resourceAttributes);
      return {
        serviceName: null !== (cC = null !== (gC = null == MC ? void 0 : MC["service.name"]) && void 0 !== gC ? gC : null == CC ? void 0 : CC.serviceName) && void 0 !== cC ? cC : null == FC ? void 0 : FC.serviceNameDefault,
        serviceVersion: null !== (yC = null == MC ? void 0 : MC["service.version"]) && void 0 !== yC ? yC : null == CC ? void 0 : CC.serviceVersion,
        environment: null !== (kC = null == MC ? void 0 : MC["deployment.environment"]) && void 0 !== kC ? kC : null == CC ? void 0 : CC.environment,
        resourceAttributes: MC,
        beforeSend: null == CC ? void 0 : CC.beforeSend,
        flushIntervalMs: GC,
        maxBufferSize: vC,
        maxQueueSize: nC,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: GC,
        maxLogsPerInterval: pC,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const pM = ["debug", "log", "warn", "error", "info"],
      nM = CC => {
        for (; null == CC ? void 0 : CC.__rrweb_original__;) CC = CC.__rrweb_original__;
        return CC
      },
      MM = "console",
      NM = "__posthogHandledLogsRequestError",
      iM = (CC, FC) => {
        const zC = CC instanceof Error ? CC : new Error(FC);
        return zC[NM] = !0, zC
      },
      tM = CC => !!CC && "object" == typeof CC && !0 === CC[NM];
    var JM = class {
      get _coreLogger() {
        var CC = this;
        return Uw(Uw({}, this._logger), {}, {
          error: function() {
            for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
            zC.some(tM) || CC._logger.error(...zC)
          }
        })
      }
      constructor(CC, FC) {
        var zC;
        this._configSource = CC, this._getSdkContext = FC, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Tg("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var CC, FC;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (CC = this._core) || void 0 === CC || CC.onReconnect(), null === (FC = this._consoleCore) || void 0 === FC || FC.onReconnect())
        }, this._isLogsEnabled = !!(null === (zC = CC.get()) || void 0 === zC ? void 0 : zC.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (IC) {
            this._window = void 0
          }
          this._window && (Yg(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(CC, FC, zC, IC) {
        this._listenForReconnect();
        const wC = vM(this._configSource.get(), zC);
        return [new Eg(this._createHost(CC, FC), wC, this._coreLogger, (() => this._getSdkContext()), (CC => CC()), void 0, IC), wC]
      }
      _getCore() {
        const CC = this._configSource.get();
        var FC;
        return this._core && this._resolvedFrom === CC || (null === (FC = this._core) || void 0 === FC || FC.reset(), this._resolvedFrom = CC, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (CC => {
          this._queue = CC
        }))), this._core
      }
      _getConsoleCore() {
        const CC = this._configSource.get();
        var FC;
        return this._consoleCore && this._consoleResolvedFrom === CC || (null === (FC = this._consoleCore) || void 0 === FC || FC.reset(), this._consoleResolvedFrom = CC, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (CC => {
          this._consoleQueue = CC
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, MM)), this._consoleCore
      }
      setup(CC) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = CC, this._logger = CC.logger.createLogger("[logs]"), Rn(CC.kv.initialize(), (() => {
          this._disposed || this._finishSetup(CC)
        }))
      }
      _finishSetup(CC) {
        var FC;
        this._listenForReconnect(), (null === (FC = this._configSource.get()) || void 0 === FC ? void 0 : FC.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && CC.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let zC = !1;
        const IC = CC.onRemoteConfig((CC => {
          var FC;
          zC = CC.ok && !0 === (null === (FC = CC.config.logs) || void 0 === FC ? void 0 : FC.captureConsoleLogs), this.onRemoteConfig(CC)
        }));
        this._disposed ? IC.dispose() : (this._remoteConfigSubscription = IC, zC || this.loadIfEnabled())
      }
      dispose() {
        var CC, FC, zC, IC, wC, cC, gC;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (CC = this._remoteConfigSubscription) || void 0 === CC || CC.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (FC = this._window) || void 0 === FC || FC.removeEventListener("online", this._onReconnect), null === (zC = this._consoleLogsDispose) || void 0 === zC || zC.call(this), this._consoleLogsDispose = void 0, null === (IC = this._core) || void 0 === IC || IC.clearQueue(), null === (wC = this._consoleCore) || void 0 === wC || wC.clearQueue(), null === (cC = this._core) || void 0 === cC || cC.reset(), null === (gC = this._consoleCore) || void 0 === gC || gC.reset())
      }
      onRemoteConfig(CC) {
        var FC, zC;
        if (this._disposed) return;
        const IC = CC.ok ? null === (FC = CC.config.logs) || void 0 === FC ? void 0 : FC.captureConsoleLogs : void 0;
        Oz(IC) ? this._stopRecorderStartedByPersistedHint() : (null === (zC = this._client) || void 0 === zC || zC.kv.set(this._configSource.captureHintKey, !!IC), IC ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var CC, FC, zC, IC;
        this._stopConsoleRecorder(), null === (CC = this._core) || void 0 === CC || CC.clearQueue(), this._queue = [], null === (FC = this._core) || void 0 === FC || FC.reset(), null === (zC = this._consoleCore) || void 0 === zC || zC.clearQueue(), this._consoleQueue = [], null === (IC = this._consoleCore) || void 0 === IC || IC.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(CC) {
        !this._disposed && this._client && this._getCore().captureLog(CC)
      }
      captureConsoleLog(CC) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(CC)
      }
      captureBufferedConsoleLog(CC, FC, zC) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(CC, {
          context: FC,
          occurredAtMs: zC
        })
      }
      _onOptOut() {
        var CC;
        this._stopConsoleRecorder(), null === (CC = this._consoleCore) || void 0 === CC || CC.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var CC, FC = this;
        if (this._isRecordingConsole || !(null === (CC = this._window) || void 0 === CC ? void 0 : CC.console)) return;
        const zC = vM(this._configSource.get()).maxBufferSize;
        let IC = !0;
        this._consoleRecorderUnpatchers.push((() => {
          IC = !1
        }));
        for (const wC of pM) {
          let cC;
          try {
            cC = nM(this._window.console[wC])
          } catch (CC) {
            continue
          }
          cC && this._consoleRecorderUnpatchers.push(yn(this._window.console, wC, (CC => {
            const gC = function() {
              for (var cC = arguments.length, gC = new Array(cC), yC = 0; yC < cC; yC++) gC[yC] = arguments[yC];
              try {
                IC && FC._recordConsoleEntry(wC, gC, zC)
              } catch (wC) {}
              return CC.apply(FC._window.console, gC)
            };
            return gC.__rrweb_original__ = cC, gC
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(CC, FC, zC) {
        var IC;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== FC.length)
          if (null === (IC = this._client) || void 0 === IC ? void 0 : IC.canCapture) {
            if (zC > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: CC,
                  args: FC,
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
          for (const CC of this._consoleRecorderUnpatchers) CC();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const CC = this._consoleBuffer;
        return this._stopConsoleRecorder(), CC
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (CC, FC) => this.captureLog({
            body: CC,
            level: "trace",
            attributes: FC
          }),
          debug: (CC, FC) => this.captureLog({
            body: CC,
            level: "debug",
            attributes: FC
          }),
          info: (CC, FC) => this.captureLog({
            body: CC,
            level: "info",
            attributes: FC
          }),
          warn: (CC, FC) => this.captureLog({
            body: CC,
            level: "warn",
            attributes: FC
          }),
          error: (CC, FC) => this.captureLog({
            body: CC,
            level: "error",
            attributes: FC
          }),
          fatal: (CC, FC) => this.captureLog({
            body: CC,
            level: "fatal",
            attributes: FC
          })
        }), this._capture_logger
      }
      flushLogs(CC) {
        this._client && (CC ? this._flushViaTransport(CC) : (this._core && this._core.flush().catch((CC => this._logFlushError(CC))), this._consoleCore && this._consoleCore.flush().catch((CC => this._logFlushError(CC)))))
      }
      flush() {
        var CC = this;
        return Lz((function*() {
          var FC, zC;
          const IC = null === (FC = CC._core) || void 0 === FC ? void 0 : FC.flush().catch((FC => CC._logFlushError(FC))),
            wC = null === (zC = CC._consoleCore) || void 0 === zC ? void 0 : zC.flush().catch((FC => CC._logFlushError(FC)));
          yield IC, yield wC
        }))()
      }
      _logFlushError(CC) {
        tM(CC) || this._logger.error("PostHog logs flush failed:", CC)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const CC = this._getConsoleLoader();
        if (CC) {
          this._isLoading = !0;
          try {
            CC(((CC, FC) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (CC || !FC) this._logger.error("Could not load logs script", CC), this._stopConsoleRecorder();
                else {
                  const CC = this._takeConsoleBuffer();
                  this._consoleLogsDispose = FC.initialize(this._client), this._isLoaded = !0, CC.length > 0 && FC.replay(this._client, CC)
                }
            }))
          } catch (CC) {
            throw this._isLoading = !1, CC
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(CC, FC) {
        const zC = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !zC.canCapture
          },
          getPersistedProperty: FC => FC === kz.LogsQueue ? CC() : void 0,
          setPersistedProperty(CC, zC) {
            CC === kz.LogsQueue && FC(null != zC ? zC : [])
          },
          _sendLogsBatch: CC => this._sendLogsBatch(CC),
          getLibraryId: () => zC.library.name,
          getLibraryVersion: () => zC.library.version
        }
      }
      _sendLogsBatch(CC) {
        return new Promise((FC => {
          if (qk(this._consecutiveStatusZeroFailures, 3)) return void FC({
            kind: "fatal",
            error: iM(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let zC = !1;
          const IC = CC => {
              zC || (zC = !0, clearTimeout(wC), FC(CC))
            },
            wC = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), IC({
                kind: "retry-later",
                error: iM(void 0, "logs request timed out")
              })
            }), 9e4),
            cC = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: CC,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((CC => {
            var FC;
            const zC = CC.statusCode;
            this._trackEndpointReachability(zC, cC), zC >= 200 && 300 > zC ? IC({
              kind: "ok"
            }) : 413 === zC ? IC({
              kind: "too-large"
            }) : 0 !== zC && 408 !== zC && 429 !== zC && 500 > zC ? IC({
              kind: "fatal",
              error: new Error(`logs request failed with status ${zC}`)
            }) : 0 === zC ? (CC.error || this._logger.warn("Logs request failed before receiving an HTTP response"), IC({
              kind: "retry-later",
              error: iM(CC.error, "logs request failed before receiving an HTTP response")
            })) : IC({
              kind: "retry-later",
              error: null !== (FC = CC.error) && void 0 !== FC ? FC : new Error(`logs request failed with status ${zC}`)
            })
          }), (CC => {
            IC({
              kind: "retry-later",
              error: CC
            })
          }))
        }))
      }
      _trackEndpointReachability(CC, FC) {
        (0 !== CC || FC) && (this._consecutiveStatusZeroFailures = dk(CC, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(CC) {
        this._queue.length > 0 && this._drainQueueViaTransport(CC, this._queue, this._resolvedConfig, this._client.library.name, (CC => {
          this._queue = CC
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(CC, this._consoleQueue, this._consoleResolvedConfig, MM, (CC => {
          this._consoleQueue = CC
        }))
      }
      _drainQueueViaTransport(CC, FC, zC, IC, wC) {
        if (0 === FC.length) return;
        const cC = FC.map((CC => CC.record));
        wC([]);
        const gC = Og(cC, Rg(zC, this._client.library.name, this._client.library.version), IC, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: gC,
          compression: "best-available",
          transport: CC,
          timeoutMs: 6e4
        }).catch((CC => this._logFlushError(CC)))
      }
    };
    const fM = Tg("[NetworkMetrics]"),
      UM = () => {
        var CC;
        return (null == YF || null === (CC = YF.performance) || void 0 === CC ? void 0 : CC.now) ? YF.performance.now() : Date.now()
      },
      SM = {
        "http:": 80,
        "https:": 443
      },
      PM = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      WM = (CC, FC) => {
        var zC;
        const IC = String(FC);
        return {
          method: String(CC).toUpperCase(),
          url: (null === (zC = Tk(IC)) || void 0 === zC ? void 0 : zC.href) || IC
        }
      },
      VM = function(CC, FC, zC, IC, wC, cC) {
        let gC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var yC, kC;
          const GC = wC();
          if (!GC) return;
          const vC = zC || void 0,
            pC = UM() - IC,
            nC = Tk(FC.url);
          if (nC && "http:" !== nC.protocol && "https:" !== nC.protocol) return;
          const MC = {
              url: (null == nC ? void 0 : nC.href) || FC.url,
              method: FC.method
            },
            NC = Sz(GC.name) ? GC.name(MC) : az(GC.name) ? GC.name : "http.client.request.duration";
          if (!NC) return;
          const iC = gC && !vC ? void 0 : ((CC, FC) => CC ? 400 > CC ? void 0 : String(CC) : (null == FC ? void 0 : FC.name) || "_OTHER")(vC, cC),
            tC = Uw(Uw(Uw(Uw(Uw({}, (CC => {
              const FC = PM.has(CC) ? CC : "_OTHER";
              return Uw({
                "http.request.method": FC
              }, "_OTHER" === FC && CC !== FC ? {
                "http.request.method_original": CC
              } : {})
            })(MC.method)), nC ? (CC => {
              return {
                "server.address": CC.hostname.startsWith("[") && CC.hostname.endsWith("]") ? CC.hostname.slice(1, -1) : CC.hostname,
                "server.port": Number(CC.port) || SM[CC.protocol],
                "url.scheme": CC.protocol.slice(0, -1),
                "url.template": (FC = CC.pathname, FC.split("/").map((CC => (CC => /^\d+$/.test(CC) || CC.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(CC))(CC) ? ":id" : CC)).join("/"))
              };
              var FC
            })(nC) : {}), vC ? {
              "http.response.status_code": vC
            } : {}), iC ? {
              "error.type": iC
            } : {}), null === (yC = GC.attributes) || void 0 === yC ? void 0 : yC.call(GC, MC, {
              status: vC,
              durationMs: pC
            }));
          null === (kC = CC.metrics) || void 0 === kC || kC.histogram(NC, pC, {
            unit: "ms",
            attributes: tC
          })
        } catch (CC) {
          fM.error("Failed to record network metric", CC)
        }
      },
      aM = () => {},
      HM = (CC, FC) => Sz(null == YF ? void 0 : YF.fetch) ? yn(YF, "fetch", (zC => function() {
        for (var IC = arguments.length, wC = new Array(IC), cC = 0; cC < IC; cC++) wC[cC] = arguments[cC];
        const gC = UM(),
          yC = zC.apply(this, wC);
        if (!FC()) return yC;
        try {
          var kC, GC, vC;
          const [zC, IC] = wC, cC = WM(null !== (kC = null !== (GC = null == IC ? void 0 : IC.method) && void 0 !== GC ? GC : null == zC ? void 0 : zC.method) && void 0 !== kC ? kC : "GET", null !== (vC = null == zC ? void 0 : zC.url) && void 0 !== vC ? vC : zC);
          return yC.then((zC => (VM(CC, cC, null == zC ? void 0 : zC.status, gC, FC, void 0, !0), zC)), (zC => {
            throw VM(CC, cC, void 0, gC, FC, zC), zC
          }))
        } catch (CC) {
          return fM.error("Failed to observe fetch", CC), yC
        }
      })) : aM,
      RM = (CC, FC) => {
        var zC;
        const IC = null == YF || null === (zC = YF.XMLHttpRequest) || void 0 === zC ? void 0 : zC.prototype;
        if (!IC) return aM;
        const wC = new WeakMap,
          cC = yn(IC, "open", (CC => function() {
            for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
            try {
              (() => Pv.has(this))() || wC.set(this, WM(zC[0], zC[1]))
            } catch (CC) {
              fM.error("Failed to observe XHR open", CC)
            }
            return CC.apply(this, zC)
          })),
          gC = yn(IC, "send", (zC => function() {
            let IC;
            try {
              const zC = wC.get(this);
              if (zC && FC()) {
                const wC = UM();
                IC = () => {
                  this.removeEventListener("loadend", IC), VM(CC, zC, this.status, wC, FC)
                }, Yg(this, "loadend", IC)
              }
            } catch (CC) {
              fM.error("Failed to observe XHR send", CC)
            }
            try {
              for (var cC = arguments.length, gC = new Array(cC), yC = 0; yC < cC; yC++) gC[yC] = arguments[yC];
              return zC.apply(this, gC)
            } catch (CC) {
              throw IC && this.removeEventListener("loadend", IC), CC
            }
          }));
        return () => {
          cC(), gC()
        }
      },
      OM = new WeakMap,
      bM = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      xM = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function ZM(CC) {
      if (CC) return !0 === CC ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== CC.intent,
        model: !1 !== CC.model
      }
    }

    function EM(CC, FC) {
      return {}.hasOwnProperty.call(CC, FC)
    }

    function QM(CC, FC) {
      const zC = Object.create(CC);
      return FC && Object.defineProperty(zC, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: FC
      }), zC
    }

    function DM(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!az(CC)) return;
      const IC = CC.trim();
      return IC ? (zC ? vg(IC, xM) : IC).slice(0, FC) : void 0
    }

    function uM(CC) {
      try {
        return Pz(CC) && !0 === CC.isError
      } catch (CC) {
        return !1
      }
    }
    const qM = {
        featureFlags: class extends Yn {
          constructor(CC) {
            const FC = new An(CC.config, CC._shouldDisableFlags());
            super(FC), this.name = Pp, this._instance = CC, this._mutableConfigSource = FC
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(CC, FC) {
            this._mutableConfigSource.update(CC, FC), this._onConfigUpdated()
          }
        }
      },
      dM = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var CC;
            return !!(null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC ? void 0 : CC.isStarted)
          }
          get status() {
            var CC, FC;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (CC = null === (FC = this._lazyLoadedSessionRecording) || void 0 === FC ? void 0 : FC.status) && void 0 !== CC ? CC : this._recordingStatus
          }
          constructor(CC) {
            if (this._instance = CC, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Nn, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var CC, FC;
                if (!(null == oF ? void 0 : oF.visibilityState) || "visible" === oF.visibilityState) return !0;
                const zC = null == YF || null === (CC = YF.performance) || void 0 === CC || null === (FC = CC.getEntriesByType) || void 0 === FC ? void 0 : FC.call(CC, "visibility-state");
                return !(null == zC ? void 0 : zC.length) || zC.some((CC => "visible" === CC.name))
              })(), this._onVisibilityChange = () => {
                var CC, FC;
                "visible" === (null == oF ? void 0 : oF.visibilityState) && (this._documentWasEverVisible = !0, null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || null === (FC = CC.setDocumentWasEverVisible) || void 0 === FC || FC.call(CC, !0))
              }, !this._instance.sessionManager) throw Jn.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == oF ? void 0 : oF.addEventListener) && Yg(oF, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: CC = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var FC;
            this._sessionRecordingDisposed = !0, null == oF || null === (FC = oF.removeEventListener) || void 0 === FC || FC.call(oF, "visibilitychange", this._onVisibilityChange), CC ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var CC;
            const FC = !!(null === (CC = this._instance.get_property("$session_recording_remote_config")) || void 0 === CC ? void 0 : CC.enabled),
              zC = !this._config.disable_session_recording,
              IC = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return YF && FC && zC && !IC
          }
          startIfEnabledOrStop(CC) {
            var FC;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (FC = this._lazyLoadedSessionRecording) || void 0 === FC ? void 0 : FC.isStarted)) return;
            const zC = !Vz(Object.assign) && !Vz(Array.from);
            this._isRecordingEnabled && zC ? (this._lazyLoadAndStart(CC), Jn.info("starting")) : (this._recordingStatus = Nn, this.stopRecording())
          }
          _lazyLoadAndStart(CC) {
            var FC, zC;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = tn), (null == yz || null === (FC = yz.__PosthogExtensions__) || void 0 === FC || null === (FC = FC.rrweb) || void 0 === FC ? void 0 : FC.record) && (null === (zC = yz.__PosthogExtensions__) || void 0 === zC ? void 0 : zC.initSessionRecording)) this._onScriptLoaded(CC);
              else {
                var IC, wC;
                const FC = this._instance.sessionManager;
                null === (IC = yz.__PosthogExtensions__) || void 0 === IC || null === (wC = IC.loadExternalDependency) || void 0 === wC || wC.call(IC, this._instance, this._scriptName, (zC => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === FC) return zC ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Jn.error("could not load recorder", zC)) : void this._onScriptLoaded(CC);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var CC, FC;
            null === (CC = this._persistFlagsOnSessionListener) || void 0 === CC || CC.call(this), this._persistFlagsOnSessionListener = void 0, null === (FC = this._lazyLoadedSessionRecording) || void 0 === FC || FC.stop()
          }
          _discardRecording() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var FC, zC;
            null === (FC = this._persistFlagsOnSessionListener) || void 0 === FC || FC.call(this), this._persistFlagsOnSessionListener = void 0, null === (zC = this._lazyLoadedSessionRecording) || void 0 === zC || zC.discard({
              discardProducerEvents: CC
            })
          }
          _resetSampling() {
            var CC, FC;
            null === (CC = this._persistence) || void 0 === CC || CC.unregister("$session_is_sampled"), null === (FC = this._persistence) || void 0 === FC || FC.unregister("$replay_sample_rate")
          }
          _validateSampleRate(CC, FC) {
            if (Oz(CC)) return null;
            const zC = bz(CC) ? CC : parseFloat(CC);
            return "number" != typeof(IC = zC) || !Number.isFinite(IC) || 0 > IC || IC > 1 ? (Jn.warn(`${FC} must be between 0 and 1. Ignoring invalid value:`, CC), null) : zC;
            var IC
          }
          _persistRemoteConfig(CC) {
            if (this._persistence) {
              var FC, zC;
              const IC = this._persistence,
                wC = () => {
                  var FC;
                  const zC = !1 === CC.sessionRecording ? void 0 : CC.sessionRecording,
                    wC = this._validateSampleRate(null === (FC = this._config.session_recording) || void 0 === FC ? void 0 : FC.sampleRate, "session_recording.sampleRate"),
                    cC = this._validateSampleRate(null == zC ? void 0 : zC.sampleRate, "remote config sampleRate"),
                    gC = null != wC ? wC : cC;
                  Oz(gC) && this._resetSampling();
                  const yC = null == zC ? void 0 : zC.minimumDurationMilliseconds;
                  IC.register({
                    [lC]: Uw(Uw({
                      cache_timestamp: Date.now(),
                      enabled: !!zC
                    }, zC), {}, {
                      networkPayloadCapture: Uw({
                        capturePerformance: CC.capturePerformance
                      }, null == zC ? void 0 : zC.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == zC ? void 0 : zC.recordCanvas,
                        fps: null == zC ? void 0 : zC.canvasFps,
                        quality: null == zC ? void 0 : zC.canvasQuality
                      },
                      sampleRate: gC,
                      minimumDurationMilliseconds: Vz(yC) ? null : yC,
                      endpoint: null == zC ? void 0 : zC.endpoint,
                      triggerMatchType: null == zC ? void 0 : zC.triggerMatchType,
                      masking: null == zC ? void 0 : zC.masking,
                      urlTriggers: null == zC ? void 0 : zC.urlTriggers,
                      version: null == zC ? void 0 : zC.version,
                      triggerGroups: null == zC ? void 0 : zC.triggerGroups
                    })
                  })
                };
              wC(), null === (FC = this._persistFlagsOnSessionListener) || void 0 === FC || FC.call(this), this._persistFlagsOnSessionListener = null === (zC = this._instance.sessionManager) || void 0 === zC ? void 0 : zC.onSessionId(wC)
            }
          }
          onRemoteConfig(CC) {
            const FC = CC.ok ? CC.config : void 0;
            return FC && "sessionRecording" in FC ? !1 === FC.sessionRecording ? (this._persistRemoteConfig(FC), void this._discardRecording()) : (this._persistRemoteConfig(FC), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [ZF]: !0
            }), Jn.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var zC;
            (null === (zC = this._lazyLoadedSessionRecording) || void 0 === zC ? void 0 : zC.log) ? this._lazyLoadedSessionRecording.log(CC, FC): Jn.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var CC, FC;
            const zC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.get_property(lC);
            return (null == zC || null === (FC = zC.scriptConfig) || void 0 === FC ? void 0 : FC.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const CC = this._instance.get_property(lC);
            if (!CC) return !1;
            let FC;
            try {
              FC = "object" == typeof CC ? CC : JSON.parse(CC)
            } catch (CC) {
              return Jn.warn("persisted remote config for session recording is invalid and will be ignored", CC), !1
            }
            return !Oz(FC.cache_timestamp) && 36e5 >= Date.now() - FC.cache_timestamp
          }
          _onScriptLoaded(CC) {
            var FC, zC, IC;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (FC = yz.__PosthogExtensions__) || void 0 === FC ? void 0 : FC.initSessionRecording)) return Jn.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [xF]: !0
              });
              var wC;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (wC = yz.__PosthogExtensions__) || void 0 === wC ? void 0 : wC.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Jn.info("persisted remote config is stale, requesting fresh config before starting"), void new BG(this._instance).load()
              }
              this._recordingStatus = tn, null === (zC = (IC = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === zC || zC.call(IC, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(CC)
            } else this._recordingStatus = Nn
          }
          onRRwebEmit(CC) {
            var FC, zC;
            null === (FC = this._lazyLoadedSessionRecording) || void 0 === FC || null === (zC = FC.onRRwebEmit) || void 0 === zC || zC.call(FC, CC)
          }
          overrideLinkedFlag() {
            var CC, FC;
            this._lazyLoadedSessionRecording || null === (FC = this._persistence) || void 0 === FC || FC.register({
              $replay_override_linked_flag: !0
            }), null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || CC.overrideLinkedFlag()
          }
          overrideSampling() {
            var CC, FC;
            this._lazyLoadedSessionRecording || null === (FC = this._persistence) || void 0 === FC || FC.register({
              $replay_override_sampling: !0
            }), null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || CC.overrideSampling()
          }
          overrideTrigger(CC) {
            var FC, zC;
            this._lazyLoadedSessionRecording || null === (zC = this._persistence) || void 0 === zC || zC.register({
              ["url" === CC ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (FC = this._lazyLoadedSessionRecording) || void 0 === FC || FC.overrideTrigger(CC)
          }
          get sdkDebugProperties() {
            var CC;
            const FC = {};
            for (const IC of fn) {
              var zC;
              const CC = null === (zC = this._instance.sessionPersistence) || void 0 === zC ? void 0 : zC.get_property(IC);
              Vz(CC) || (FC[IC] = CC)
            }
            return Uw(Uw({}, FC), (null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC ? void 0 : CC.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(CC, FC) {
            var zC;
            return !!(null === (zC = this._lazyLoadedSessionRecording) || void 0 === zC ? void 0 : zC.tryAddCustomEvent(CC, FC))
          }
          flushBeforeIdentityReset() {
            var CC, FC;
            null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || null === (FC = CC.flushBeforeIdentityReset) || void 0 === FC || FC.call(CC)
          }
        }
      },
      hM = {
        autocapture: class extends zn {
          constructor(CC) {
            super(new In(CC)), this.instance = CC
          }
        },
        historyAutocapture: class {
          constructor(CC) {
            this._isFlushingPageview = !1, this._instance = CC, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const CC = this._getCaptureOptions();
            return !!(CC.path || CC.search || this._shouldCaptureHashChanges(CC))
          }
          startIfEnabled() {
            this.isEnabled && (hg.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, hg.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            YF && YF.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(CC) {
            var FC;
            if (!YF || (null === (FC = YF.history[CC]) || void 0 === FC ? void 0 : FC.__posthog_wrapped__)) return;
            const zC = this;
            yn(YF.history, CC, (FC => function(IC, wC, cC) {
              var gC;
              zC._isUrlChanging(cC) && zC._flushPendingPageview(), FC.call(this, IC, wC, cC), zC._capturePageview(CC, !zC._isFlushingPageview && "popstate" !== (null == YF || null === (gC = YF.event) || void 0 === gC ? void 0 : gC.type))
            }))
          }
          _getCurrentLocation() {
            const CC = null == YF ? void 0 : YF.location;
            if (null == CC ? void 0 : CC.pathname) return {
              pathname: CC.pathname,
              search: CC.search,
              hash: CC.hash
            }
          }
          _getCaptureOptions() {
            const CC = this._instance.config.capture_pageview;
            return "history_change" === CC ? {
              path: !0
            } : Pz(CC) ? CC : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(CC) {
            const FC = this._getCaptureOptions(),
              zC = this._lastLocation;
            return !(!zC || !(FC.path && CC.pathname !== zC.pathname || FC.search && CC.search !== zC.search || this._shouldCaptureHashChanges(FC) && CC.hash !== zC.hash))
          }
          _capturePageview(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              FC || this._flushPendingPageview();
              const zC = this._getCurrentLocation();
              if (!zC) return;
              if (this._hasLocationChanged(zC)) {
                const zC = () => this._instance.capture(eF, {
                  navigation_type: CC
                });
                FC ? (this._pendingPageview = zC, Promise.resolve().then((() => this._flushPendingPageview()))) : zC()
              }
              this._lastLocation = zC
            } catch (FC) {
              hg.error(`Error capturing ${CC} pageview`, FC)
            }
          }
          _isUrlChanging(CC) {
            var FC, zC;
            return !(Oz(CC) || !YF) && (null === (FC = Tk(String(CC))) || void 0 === FC ? void 0 : FC.href) !== (null === (zC = YF.location) || void 0 === zC ? void 0 : zC.href)
          }
          _flushPendingPageview() {
            const CC = this._pendingPageview;
            if (CC) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                CC()
              } catch (CC) {
                hg.error("Error capturing deferred pageview", CC)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const CC = () => {
              this._capturePageview("popstate")
            };
            Yg(YF, "popstate", CC), this._popstateListener = () => {
              YF && YF.removeEventListener("popstate", CC)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const CC = () => {
              this._capturePageview("hashchange")
            };
            Yg(YF, "hashchange", CC), this._hashchangeListener = () => {
              YF && YF.removeEventListener("hashchange", CC)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(CC) {
            var FC;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = CC, this._enabledServerSide = !!(null === (FC = this.instance.persistence) || void 0 === FC ? void 0 : FC.props[uC]), this.rageclicks = new Yp(CC.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let CC = 5e3;
            return Pz(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (CC = this._config.capture_heatmaps.flush_interval_milliseconds), CC
          }
          get isEnabled() {
            return Oz(this._config.capture_heatmaps) ? Oz(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Un.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var CC;
              clearInterval(null !== (CC = this._flushInterval) && void 0 !== CC ? CC : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const FC = CC.config;
            if (!("heatmaps" in FC)) return;
            const zC = !!FC.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [uC]: zC
            }), this._enabledServerSide = zC, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const CC = this._buffer;
            return this._buffer = void 0, CC
          }
          _onDeadClick(CC) {
            Sn(CC.originalEvent) && this._onClick(CC.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == oF ? void 0 : oF.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            YF && oF && (this._flushHandler = this._flush.bind(this), Yg(YF, lF, this._flushHandler), this._onClickHandler = CC => this._onClick(CC || (null == YF ? void 0 : YF.event)), Yg(oF, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = CC => this._onMouseMove(CC || (null == YF ? void 0 : YF.event)), Yg(oF, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Wk(this.instance, Sk, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Yg(oF, PC, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var CC;
            YF && oF && (this._flushHandler && YF.removeEventListener(lF, this._flushHandler), this._onClickHandler && oF.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && oF.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && oF.removeEventListener(PC, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (CC = this._deadClicksCapture) || void 0 === CC || CC.stop(), this._initialized = !1)
          }
          _getProperties(CC, FC) {
            const zC = this.instance.scrollManager.scrollY(),
              IC = this.instance.scrollManager.scrollX(),
              wC = this.instance.scrollManager.scrollElement(),
              cC = function(CC, FC, zC) {
                let IC = CC;
                for (; IC && xy(IC) && !Zy(IC, "body");) {
                  if (IC === zC) return !1;
                  let yC;
                  try {
                    var wC, cC, gC;
                    yC = null === (wC = null !== (cC = null === (gC = IC.ownerDocument) || void 0 === gC ? void 0 : gC.defaultView) && void 0 !== cC ? cC : YF) || void 0 === wC ? void 0 : wC.getComputedStyle(IC).position
                  } catch (CC) {
                    return !1
                  }
                  if (nz(FC, yC)) return !0;
                  IC = Ly(IC)
                }
                return !1
              }(Ty(CC), ["fixed", "sticky"], wC);
            return {
              x: CC.clientX + (cC ? 0 : IC),
              y: CC.clientY + (cC ? 0 : zC),
              target_fixed: cC,
              type: FC
            }
          }
          _onClick(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var zC;
            if (by(CC.target) || !Sn(CC)) return;
            const IC = this._getProperties(CC, FC);
            (null === (zC = this.rageclicks) || void 0 === zC ? void 0 : zC.isRageClick(CC.clientX, CC.clientY, (new Date).getTime())) && zk(Ty(CC), this.instance.config.rageclick) && this._capture(Uw(Uw({}, IC), {}, {
              type: "rageclick"
            })), this._capture(IC)
          }
          _onMouseMove(CC) {
            !by(CC.target) && Sn(CC) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(CC, "mousemove"))
            }), 500))
          }
          _capture(CC) {
            if (!YF) return;
            const FC = this._config.disable_capture_url_hashes ? pw(YF.location.href) : YF.location.href,
              zC = this._config.custom_personal_data_properties,
              IC = this._config.mask_personal_data_properties ? [...Lk, ...zC || []] : [],
              wC = Xk(FC, IC, ek);
            this._buffer = this._buffer || {}, this._buffer[wC] || (this._buffer[wC] = []), this._buffer[wC].push(CC)
          }
          _flush() {
            this._buffer && !Wz(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Wk,
        webVitalsAutocapture: class {
          constructor(CC) {
            var FC;
            this._instance = CC, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Uw({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((CC, FC) => Uw(Uw({}, CC), {}, {
                [`$web_vitals_${FC.name}_event`]: Uw({}, FC),
                [`$web_vitals_${FC.name}_value`]: FC.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = CC => {
              var FC;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Oz(null == CC ? void 0 : CC.name) || Oz(null == CC ? void 0 : CC.value)) return void Gn.error("Invalid metric received", CC);
              const zC = "string" == typeof CC.navigationURL ? CC.navigationURL : void 0,
                IC = this._maskedURL(zC);
              if (Vz(IC)) return;
              const wC = bz(CC.navigationId) || "string" == typeof CC.navigationId ? `navigation:${CC.navigationId}` : `url:${IC}`;
              if (this._maxAllowedValue && CC.value >= this._maxAllowedValue) return void Gn.error("Ignoring metric with value >= " + this._maxAllowedValue, CC);
              this._buffer.navigationKey !== wC && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Vz(this._buffer.navigationKey) && (this._buffer.navigationKey = wC, this._buffer.url = IC), this._buffer.firstMetricTimestamp = Vz(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const cC = null === (FC = this._instance.sessionManager) || void 0 === FC ? void 0 : FC.checkAndGetSessionAndWindowId(!0),
                gC = Uw(Uw(Uw({}, CC), zC ? {
                  navigationURL: IC
                } : {}), {}, {
                  $current_url: IC,
                  timestamp: Date.now()
                });
              if (delete gC.entries, Pz(CC.attribution) && this.attributionMetrics.indexOf(CC.name) > -1) {
                const FC = {};
                for (const zC of Mn) {
                  const IC = "url" === zC && "string" == typeof CC.attribution[zC] ? this._maskedURL(CC.attribution[zC]) : CC.attribution[zC];
                  Vz(IC) || (FC[zC] = IC)
                }
                gC.attribution = FC
              } else delete gC.attribution;
              Vz(cC) || (gC.$session_id = cC.sessionId, gC.$window_id = cC.windowId), this._buffer.metrics.push(gC), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let CC, FC, zC, IC, wC = !1;
              const cC = yz.__PosthogExtensions__,
                gC = null == cC ? void 0 : cC.postHogWebVitalsCallbacksByFlavor,
                yC = (null == gC ? void 0 : gC[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Vz(gC) ? null == cC ? void 0 : cC.postHogWebVitalsCallbacks : void 0);
              if (!Vz(yC)) {
                const cC = yC.withoutAttribution,
                  gC = this.attributionMetrics;
                wC = !Vz(cC), CC = gC.indexOf("LCP") > -1 ? yC.onLCP : (null == cC ? void 0 : cC.onLCP) || yC.onLCP, FC = gC.indexOf("CLS") > -1 ? yC.onCLS : (null == cC ? void 0 : cC.onCLS) || yC.onCLS, zC = gC.indexOf("FCP") > -1 ? yC.onFCP : (null == cC ? void 0 : cC.onFCP) || yC.onFCP, IC = gC.indexOf("INP") > -1 ? yC.onINP : (null == cC ? void 0 : cC.onINP) || yC.onINP
              }
              if (!(CC && FC && zC && IC)) return void Gn.error("web vitals callbacks not loaded - not starting");
              const kC = {
                  reportSoftNavs: this.useSoftNavs
                },
                GC = wC && this.attributionMetrics.indexOf("INP") > -1 ? Uw(Uw({}, kC), {}, {
                  includeProcessedEventEntries: !1
                }) : kC;
              this.allowedMetrics.indexOf("LCP") > -1 && CC(this._addToBuffer.bind(this), kC), this.allowedMetrics.indexOf("CLS") > -1 && FC(this._addToBuffer.bind(this), kC), this.allowedMetrics.indexOf("FCP") > -1 && zC(this._addToBuffer.bind(this), kC), this.allowedMetrics.indexOf("INP") > -1 && IC(this._addToBuffer.bind(this), GC), this._initialized = !0
            }, this._enabledServerSide = !!(null === (FC = this._instance.persistence) || void 0 === FC ? void 0 : FC.props[TC]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var CC, FC;
            const zC = Pz(this._perfConfig) ? null === (CC = this._perfConfig) || void 0 === CC ? void 0 : CC.web_vitals_allowed_metrics : void 0;
            return Oz(zC) ? (null === (FC = this._instance.persistence) || void 0 === FC ? void 0 : FC.props.$web_vitals_allowed_metrics) || pn : zC
          }
          get flushToCaptureTimeoutMs() {
            return (Pz(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const CC = Pz(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Zz(CC) ? CC ? pn : [] : Uz(CC) ? CC : nn
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const CC = Pz(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != CC && CC
          }
          get _maxAllowedValue() {
            const CC = Pz(this._perfConfig) && bz(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : vn;
            return CC > 0 && 6e4 >= CC ? vn : CC
          }
          get isEnabled() {
            const CC = null == Cz ? void 0 : Cz.protocol;
            if ("http:" !== CC && "https:" !== CC) return Gn.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const FC = Pz(this._perfConfig) ? this._perfConfig.web_vitals : Zz(this._perfConfig) ? this._perfConfig : void 0;
            return Zz(FC) ? FC : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Gn.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const FC = CC.config;
            if (!("capturePerformance" in FC)) return;
            const zC = Pz(FC.capturePerformance) && !!FC.capturePerformance.web_vitals,
              IC = Pz(FC.capturePerformance) ? FC.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [TC]: zC
            }), this._instance.persistence.register({
              [LC]: IC
            })), this._enabledServerSide = zC, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(CC) {
            var FC;
            const zC = yz.__PosthogExtensions__,
              IC = this._callbackFlavor,
              wC = null == zC ? void 0 : zC.postHogWebVitalsCallbacksByFlavor;
            (null == wC ? void 0 : wC[IC]) || "web-vitals" === IC && Vz(wC) && (null == zC ? void 0 : zC.postHogWebVitalsCallbacks) ? CC() : null == zC || null === (FC = zC.loadExternalDependency) || void 0 === FC || FC.call(zC, this._instance, IC, (FC => {
              FC ? Gn.error("failed to load script", FC) : CC()
            }))
          }
          _maskedURL(CC) {
            const FC = CC || (null == YF ? void 0 : YF.location.href);
            if (!FC) return void Gn.error("Could not determine current URL");
            const zC = this._instance.config.disable_capture_url_hashes ? pw(FC) : FC,
              IC = this._instance.config.custom_personal_data_properties,
              wC = this._instance.config.mask_personal_data_properties ? [...Lk, ...IC || []] : [];
            return Xk(zC, wC, ek)
          }
        }
      },
      TM = {
        exceptionObserver: class {
          constructor(CC) {
            var FC;
            this._startCapturing = () => {
              var CC;
              if (!YF || !this.isEnabled || !(null === (CC = yz.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.errorWrappingFunctions)) return;
              const FC = yz.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                zC = yz.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                IC = yz.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = FC(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = zC(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = IC(this.captureException.bind(this)))
              } catch (CC) {
                wn.error("failed to start", CC), this._stopCapturing()
              }
            }, this._instance = CC, this._remoteEnabled = !!(null === (FC = this._instance.persistence) || void 0 === FC ? void 0 : FC.props[qC]), this._rateLimiter = new Kz(Uw(Uw({}, function() {
              let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var FC, zC, IC, wC;
              return {
                refillRate: null !== (FC = null !== (zC = CC.exceptionRateLimiterRefillRate) && void 0 !== zC ? zC : CC.__exceptionRateLimiterRefillRate) && void 0 !== FC ? FC : 1,
                bucketSize: null !== (IC = null !== (wC = CC.exceptionRateLimiterBucketSize) && void 0 !== wC ? wC : CC.__exceptionRateLimiterBucketSize) && void 0 !== IC ? IC : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: wn
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const CC = this._instance.config.capture_exceptions;
            let FC = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Pz(CC) ? FC = Uw(Uw({}, FC), CC) : (Vz(CC) ? this._remoteEnabled : CC) && (FC = Uw(Uw({}, FC), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), FC
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (wn.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(CC) {
            var FC, zC, IC;
            (null === (FC = yz.__PosthogExtensions__) || void 0 === FC ? void 0 : FC.errorWrappingFunctions) ? CC(): null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (IC = zC.loadExternalDependency) || void 0 === IC || IC.call(zC, this._instance, "exception-autocapture", (FC => {
              if (FC) return wn.error("failed to load script", FC);
              CC()
            }))
          }
          _stopCapturing() {
            var CC, FC, zC;
            null === (CC = this._unwrapOnError) || void 0 === CC || CC.call(this), this._unwrapOnError = void 0, null === (FC = this._unwrapUnhandledRejection) || void 0 === FC || FC.call(this), this._unwrapUnhandledRejection = void 0, null === (zC = this._unwrapConsoleError) || void 0 === zC || zC.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const FC = CC.config;
            "autocaptureExceptions" in FC && (this._remoteEnabled = !!FC.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [qC]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(CC) {
            try {
              var FC, zC, IC;
              const wC = null !== (FC = null == CC || null === (zC = CC.$exception_list) || void 0 === zC || null === (zC = zC[0]) || void 0 === zC ? void 0 : zC.type) && void 0 !== FC ? FC : "Exception";
              if (this._rateLimiter.consumeRateLimit(wC)) return void wn.info("Skipping exception capture because of client rate limiting.", {
                exception: wC
              });
              null === (IC = this._instance.exceptions) || void 0 === IC || IC.sendExceptionEvent(CC)
            } catch (CC) {}
          }
        },
        exceptions: class {
          constructor(CC) {
            var FC, zC;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Rw([new Kw, new cc, new rw, new Yw, new Ic, new zc, new ow, new wc], function(CC) {
              for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
              return function(FC) {
                let IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const wC = [],
                  cC = FC.split("\n"),
                  gC = Math.min(cC.length, IC + 1e3),
                  yC = [];
                for (let vC = IC; gC > vC; vC++) {
                  const FC = cC[vC];
                  if (FC.length > 1024) continue;
                  const IC = Bw.test(FC) ? FC.replace(Bw, "$1") : FC;
                  if (!IC.match(/\S*Error: /)) {
                    for (const FC of zC) {
                      const zC = FC(IC, CC);
                      if (zC) {
                        wC.push(zC);
                        const CC = mw(wC);
                        if (CC) {
                          for (let FC = yC.length - 1; FC >= 0; FC--) {
                            const zC = yC[FC];
                            if (CC.start >= zC.start + zC.length) break;
                            yC.pop()
                          }
                          yC.push(CC)
                        }
                        break
                      }
                    }
                    if (sw(wC, yC) >= 50) break
                  }
                }
                const kC = [...yC].sort(((CC, FC) => FC.start - CC.start)),
                  GC = kC[kC.length - 1];
                if (GC) {
                  const CC = lw(wC, GC);
                  wC.splice(GC.start - CC, CC);
                  for (const FC of kC) FC.start -= CC
                }
                for (const CC of kC) Lw(wC, CC);
                return yC.some((CC => 0 === CC.start && wC.length === CC.length)) && function(CC) {
                    const FC = CC.map((CC => `${CC.function}|${CC.filename}|${CC.lineno}|${CC.colno}|${CC.module}`));
                    let zC = 0;
                    for (let IC = 1; FC.length > IC; IC++) jw(FC, IC, zC) && (zC = IC);
                    CC.push(...CC.splice(0, zC))
                  }(wC),
                  function(CC) {
                    if (!CC.length) return [];
                    const FC = Array.from(CC);
                    return FC.reverse(), FC.slice(0, 50).map((CC => {
                      return Uw(Uw({}, CC), {}, {
                        filename: CC.filename || (zC = FC, zC[zC.length - 1] || {}).filename,
                        function: CC.function || "?"
                      });
                      var zC
                    }))
                  }(wC)
              }
            }("web:javascript", qw, Tw)), this._instance = CC, this._suppressionRules = null !== (FC = null === (zC = this._instance.persistence) || void 0 === zC ? void 0 : zC.get_property("$error_tracking_suppression_rules")) && void 0 !== FC ? FC : [], this._exceptionStepsConfig = vc(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new pc(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = vc(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(CC) {
            var FC, zC, IC;
            if (!CC.ok) return;
            const wC = CC.config;
            if (!("errorTracking" in wC)) return;
            const cC = null !== (FC = null === (zC = wC.errorTracking) || void 0 === zC ? void 0 : zC.suppressionRules) && void 0 !== FC ? FC : [],
              gC = null === (IC = wC.errorTracking) || void 0 === IC ? void 0 : IC.captureExtensionExceptions;
            this._suppressionRules = cC, this._instance.persistence && this._instance.persistence.register({
              [dC]: this._suppressionRules,
              [hC]: gC
            })
          }
          get _captureExtensionExceptions() {
            var CC;
            const FC = !!this._instance.get_property(hC),
              zC = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (CC = null != zC ? zC : FC) && void 0 !== CC && CC
          }
          buildProperties(CC, FC) {
            return this._errorPropertiesBuilder.buildFromUnknown(CC, {
              syntheticException: null == FC ? void 0 : FC.syntheticException,
              mechanism: {
                handled: null == FC ? void 0 : FC.handled
              }
            })
          }
          addExceptionStep(CC, FC) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!az(CC) || 0 === CC.trim().length) return void FM.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: zC,
                droppedKeys: IC
              } = function(CC) {
                if (!CC) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const FC = [];
                return {
                  sanitizedProperties: Object.keys(CC).reduce(((zC, IC) => kc.has(IC) ? (FC.push(IC), zC) : (zC[IC] = CC[IC], zC)), {}),
                  droppedKeys: FC
                }
              }(this._coerceExceptionStepProperties(FC));
              IC.length > 0 && FM.warn("Ignoring reserved exception step fields", {
                droppedKeys: IC
              }), this._exceptionStepsBuffer.add(Uw({
                [gc]: CC,
                [yc]: (new Date).toISOString()
              }, zC))
            } catch (CC) {
              FM.error("Failed to add exception step. Ignoring breadcrumb.", CC)
            }
          }
          sendExceptionEvent(CC) {
            try {
              const FC = CC.$exception_list;
              if (this._isExceptionList(FC)) {
                if (this._matchesSuppressionRule(FC)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void FM.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(FC)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void FM.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(FC)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void FM.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(FC)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void FM.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const zC = this._exceptionStepsConfig.enabled && Oz(CC.$exception_steps) ? this._addBufferedExceptionSteps(CC) : CC,
                IC = function() {
                  if ("u" > typeof process) {
                    var CC;
                    const FC = null === (CC = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === CC ? void 0 : CC.trim();
                    if (FC) return FC
                  }
                  const FC = globalThis._posthogReleaseId;
                  return "string" == typeof FC && FC.length > 0 ? FC : void 0
                }();
              IC && (zC.$release_id = IC);
              try {
                const CC = this._instance.capture("$exception", zC, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return CC && this._exceptionStepsBuffer.clear(), CC
              } catch (CC) {
                return CM(CC) || FM.error("Failed to capture exception event. Dropping this exception.", CC), void this._exceptionStepsBuffer.clear()
              }
            } catch (CC) {
              return void(CM(CC) || FM.error("Failed to process exception event. Ignoring this exception.", CC))
            }
          }
          _addBufferedExceptionSteps(CC) {
            try {
              const FC = this._exceptionStepsBuffer.getAttachable();
              return 0 === FC.length ? CC : Uw(Uw({}, CC), {}, {
                $exception_steps: FC
              })
            } catch (wC) {
              return FM.error("Failed to read buffered exception steps. Capturing exception without steps.", wC), CC
            }
          }
          _addDroppedExceptionStep(CC) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [gc]: CC,
              [yc]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(CC) {
            return Pz(CC) ? Uw({}, CC) : {}
          }
          _getExceptionStepsConfig() {
            var CC, FC;
            return null !== (CC = null === (FC = this._instance.config.error_tracking) || void 0 === FC ? void 0 : FC.exception_steps) && void 0 !== CC ? CC : {}
          }
          _matchesSuppressionRule(CC) {
            if (0 === CC.length) return !1;
            try {
              const FC = CC.reduce(((CC, FC) => {
                let {
                  type: zC,
                  value: IC
                } = FC;
                return az(zC) && zC.length > 0 && CC.$exception_types.push(zC), az(IC) && IC.length > 0 && CC.$exception_values.push(IC), CC
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((CC => {
                const zC = CC.values.map((CC => {
                  const zC = cp[CC.operator],
                    IC = FC[CC.key];
                  if (!zC || !IC) return !1;
                  const wC = Uz(CC.value) ? CC.value : [CC.value];
                  return wC.length > 0 && zC(wC, IC)
                }));
                return "OR" === CC.type ? zC.some(Boolean) : zC.every(Boolean)
              }))
            } catch (CC) {
              return FM.warn("Failed to evaluate suppression rules. Capturing the exception.", CC), !1
            }
          }
          _isExtensionException(CC) {
            const FC = CC.flatMap((CC => {
                var FC, zC;
                return null !== (FC = null === (zC = CC.stacktrace) || void 0 === zC ? void 0 : zC.frames) && void 0 !== FC ? FC : []
              })),
              zC = FC.filter((CC => {
                let {
                  filename: FC
                } = CC;
                return !!FC && wM.some((CC => FC.startsWith(CC)))
              }));
            return 0 !== zC.length && (!zC.every((CC => {
              let {
                filename: FC
              } = CC;
              return !!FC && FC.startsWith(zM)
            })) || CC.some((CC => {
              let {
                type: FC,
                value: zC
              } = CC;
              return "NoResponse" === FC || az(zC) && IM.some((CC => {
                let {
                  value: FC,
                  exact: IC
                } = CC;
                return IC ? zC === FC : zC.includes(FC)
              }))
            })) && !FC.some((CC => {
              let {
                in_app: FC,
                filename: zC
              } = CC;
              return FC && !(null == zC ? void 0 : zC.startsWith(zM))
            })))
          }
          _isInjectedBrowserScriptException(CC) {
            return CC.some((CC => {
              let {
                value: FC
              } = CC;
              return az(FC) && cM.some((CC => FC.includes(CC)))
            }))
          }
          _isPostHogException(CC) {
            if (CC.length > 0) {
              var FC, zC, IC, wC;
              const cC = null !== (FC = null === (zC = CC[0].stacktrace) || void 0 === zC ? void 0 : zC.frames) && void 0 !== FC ? FC : [],
                gC = cC[cC.length - 1];
              return null !== (IC = null == gC || null === (wC = gC.filename) || void 0 === wC ? void 0 : wC.includes("posthog.com/static")) && void 0 !== IC && IC
            }
            return !1
          }
          _isExceptionList(CC) {
            return !Oz(CC) && Uz(CC)
          }
        }
      },
      BM = Uw({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(CC) {
            this._productTourManager = null, this._cachedTours = null, this._instance = CC
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const FC = CC.config;
            if ("productTours" in FC) {
              var zC, IC;
              if (this._persistence && this._persistence.register({
                  [XC]: !!FC.productTours
                }), !Wn(this._instance)) return !this._productTourManager && Oz(null === (zC = this._persistence) || void 0 === zC ? void 0 : zC.props.ph_product_tours) || Pn.info("product tours disabled; stopping and clearing cached tours"), null === (IC = this._productTourManager) || void 0 === IC || IC.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Wn(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(CC) {
            var FC, zC, IC;
            (null === (FC = yz.__PosthogExtensions__) || void 0 === FC ? void 0 : FC.generateProductTours) ? CC(): null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (IC = zC.loadExternalDependency) || void 0 === IC || IC.call(zC, this._instance, "product-tours", (FC => {
              FC ? Pn.error("Could not load product tours script", FC) : CC()
            }))
          }
          _startProductTours() {
            var CC;
            !this._productTourManager && (null === (CC = yz.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.generateProductTours) && (this._productTourManager = yz.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Uz(this._cachedTours) && !FC) return void CC(this._cachedTours, {
              isLoaded: !0
            });
            const zC = this._persistence;
            if (zC) {
              const IC = zC.props[pF];
              if (Uz(IC) && !FC) return this._cachedTours = IC, void CC(IC, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: FC => {
                if (!Wn(this._instance)) return void CC([], {
                  isLoaded: !0
                });
                const IC = FC.statusCode;
                if (200 !== IC || !FC.json) {
                  const zC = `Product Tours API could not be loaded, status: ${IC}`;
                  return 0 === IC ? FC.error || Pn.warn(zC) : Pn.error(zC), void CC([], {
                    isLoaded: !1,
                    error: zC
                  })
                }
                const wC = Uz(FC.json.product_tours) ? FC.json.product_tours : [];
                this._cachedTours = wC, zC && zC.register({
                  [pF]: wC
                }), CC(wC, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(CC) {
            Oz(this._productTourManager) ? CC([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(CC)
          }
          showProductTour(CC) {
            var FC;
            null === (FC = this._productTourManager) || void 0 === FC || FC.showTourById(CC)
          }
          previewTour(CC) {
            this._productTourManager ? this._productTourManager.previewTour(CC) : this._loadScript((() => {
              var FC;
              this._startProductTours(), null === (FC = this._productTourManager) || void 0 === FC || FC.previewTour(CC)
            }))
          }
          dismissProductTour() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.nextStep()
          }
          previousStep() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.previousStep()
          }
          clearCache() {
            var CC;
            this._cachedTours = null, null === (CC = this._persistence) || void 0 === CC || CC.unregister("ph_product_tours")
          }
          resetTour(CC) {
            var FC;
            null === (FC = this._productTourManager) || void 0 === FC || FC.resetTour(CC)
          }
          resetAllTours() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.resetAllTours()
          }
          cancelPendingTour(CC) {
            var FC;
            null === (FC = this._productTourManager) || void 0 === FC || FC.cancelPendingTour(CC)
          }
        }
      }, qM),
      XM = {
        siteApps: class {
          constructor(CC) {
            this._instance = CC, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(CC, FC) {
            if (!FC) return;
            const zC = this.globalsForEvent(FC);
            this._bufferedInvocations.push(zC), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var CC;
            return null === (CC = yz._POSTHOG_REMOTE_CONFIG) || void 0 === CC || null === (CC = CC[this._instance.config.token]) || void 0 === CC ? void 0 : CC.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const CC = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                CC(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(CC) {
            var FC, zC, IC, wC, cC, gC, yC;
            if (!CC) throw new Error("Event payload is required");
            const kC = {},
              GC = this._instance.get_property("$groups") || [],
              vC = this._instance.get_property("$stored_group_properties") || {};
            for (const [MC, NC] of Object.entries(vC)) kC[MC] = {
              id: GC[MC],
              type: MC,
              properties: NC
            };
            const {
              $set_once: pC,
              $set: nC
            } = CC;
            return {
              event: Uw(Uw({}, Rc(CC, Vn)), {}, {
                properties: Uw(Uw(Uw({}, CC.properties), nC ? {
                  $set: Uw(Uw({}, null !== (FC = null === (zC = CC.properties) || void 0 === zC ? void 0 : zC.$set) && void 0 !== FC ? FC : {}), nC)
                } : {}), pC ? {
                  $set_once: Uw(Uw({}, null !== (IC = null === (wC = CC.properties) || void 0 === wC ? void 0 : wC.$set_once) && void 0 !== IC ? IC : {}), pC)
                } : {}),
                elements_chain: null !== (cC = null === (gC = CC.properties) || void 0 === gC ? void 0 : gC.$elements_chain) && void 0 !== cC ? cC : "",
                distinct_id: null === (yC = CC.properties) || void 0 === yC ? void 0 : yC.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: kC
            }
          }
          _prepareElementForSiteApp(CC) {
            var FC;
            const zC = null === (FC = CC.tagName) || void 0 === FC ? void 0 : FC.toLowerCase();
            return "style" === zC && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(CC) || (an.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === zC && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(CC) || (an.error("prepare_external_dependency_script returned null"), null) : CC
          }
          _patchSiteAppElementInsertionMethods() {
            var CC, FC, zC, IC, wC, cC, gC, yC;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const kC = null == oF ? void 0 : oF.defaultView,
              GC = null == kC || null === (CC = kC.Node) || void 0 === CC ? void 0 : CC.prototype;
            if (!kC || !GC) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const vC = [],
              pC = this,
              nC = new WeakSet,
              MC = (CC, FC, zC) => {
                if (!(null == CC ? void 0 : CC[FC])) return;
                const IC = CC[FC];
                CC[FC] = zC(IC), vC.push((() => {
                  CC[FC] = IC
                }))
              },
              NC = CC => {
                if (nC.has(CC)) return CC;
                const FC = pC._prepareElementForSiteApp(CC);
                return FC && nC.add(FC), FC
              },
              iC = CC => CC.map((CC => "string" == typeof CC ? CC : NC(CC))).filter((CC => !Rz(CC)));
            return MC(GC, "appendChild", (CC => function(FC) {
              const zC = NC(FC);
              return zC ? CC.call(this, zC) : FC
            })), MC(GC, "insertBefore", (CC => function(FC, zC) {
              const IC = NC(FC);
              return IC ? CC.call(this, IC, zC) : FC
            })), MC(GC, "replaceChild", (CC => function(FC, zC) {
              const IC = NC(FC);
              return IC ? CC.call(this, IC, zC) : zC
            })), [null === (FC = kC.Element) || void 0 === FC ? void 0 : FC.prototype, null === (zC = kC.Document) || void 0 === zC ? void 0 : zC.prototype, null === (IC = kC.DocumentFragment) || void 0 === IC ? void 0 : IC.prototype].forEach((CC => {
              MC(CC, "append", (CC => function() {
                for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
                return CC.apply(this, iC(zC))
              })), MC(CC, "prepend", (CC => function() {
                for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
                return CC.apply(this, iC(zC))
              }))
            })), [null === (wC = kC.Element) || void 0 === wC ? void 0 : wC.prototype, null === (cC = kC.CharacterData) || void 0 === cC ? void 0 : cC.prototype, null === (gC = kC.DocumentType) || void 0 === gC ? void 0 : gC.prototype].forEach((CC => {
              MC(CC, "before", (CC => function() {
                for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
                return CC.apply(this, iC(zC))
              })), MC(CC, "after", (CC => function() {
                for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
                return CC.apply(this, iC(zC))
              })), MC(CC, "replaceWith", (CC => function() {
                for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
                const wC = iC(zC);
                return zC.length && !wC.length ? void 0 : CC.apply(this, wC)
              }))
            })), MC(null === (yC = kC.Element) || void 0 === yC ? void 0 : yC.prototype, "insertAdjacentElement", (CC => function(FC, zC) {
              const IC = NC(zC);
              return IC ? CC.call(this, FC, IC) : null
            })), this._restoreSiteAppElementPatches = () => {
              vC.forEach((CC => CC())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let CC = !1;
            return () => {
              var FC;
              CC || (CC = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (FC = this._restoreSiteAppElementPatches) || void 0 === FC || FC.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(CC) {
            let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const zC = this._patchSiteAppElementInsertionMethods();
            try {
              const IC = CC(zC);
              return FC && zC(), IC
            } catch (CC) {
              throw zC(), CC
            }
          }
          setupSiteApp(CC) {
            const FC = this.apps[CC.id],
              zC = () => {
                var zC;
                !FC.errored && this._bufferedInvocations.length && (an.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${CC.id}`), this._bufferedInvocations.forEach((CC => this._runWithPreparedSiteAppElements((() => {
                  var zC;
                  return null === (zC = FC.processEvent) || void 0 === zC ? void 0 : zC.call(FC, CC)
                })))), FC.processedBuffer = !0), Object.values(this.apps).every((CC => CC.processedBuffer || CC.errored)) && (null === (zC = this._stopBuffering) || void 0 === zC || zC.call(this))
              };
            let IC = !1;
            const wC = wC => {
              FC.errored = !wC, FC.loaded = !0, an.info(`Site app with id ${CC.id} ${wC?"loaded":"errored"}`), IC && zC()
            };
            try {
              const {
                processEvent: zC
              } = this._runWithPreparedSiteAppElements((FC => CC.init({
                posthog: this._instance,
                callback(CC) {
                  FC(), wC(CC)
                }
              })), !1);
              zC && (FC.processEvent = zC), IC = !0
            } catch (FC) {
              an.error(Hn + CC.id, FC), wC(!1)
            }
            if (IC && FC.loaded) try {
              zC()
            } catch (zC) {
              an.error(`Error while processing buffered events PostHog app with config id ${CC.id}`, zC), FC.errored = !0
            }
          }
          _setupSiteApps() {
            const CC = this.siteAppLoaders || [];
            for (const FC of CC) this.apps[FC.id] = {
              id: FC.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const FC of CC) this.setupSiteApp(FC)
          }
          _onCapturedEvent(CC) {
            if (0 === Object.keys(this.apps).length) return;
            const FC = this.globalsForEvent(CC);
            for (const zC of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var CC;
                return null === (CC = zC.processEvent) || void 0 === CC ? void 0 : CC.call(zC, FC)
              }))
            } catch (FC) {
              an.error(`Error while processing event ${CC.event} for site app ${zC.id}`, FC)
            }
          }
          onRemoteConfig(CC) {
            var FC, zC, IC;
            if (null === (FC = this.siteAppLoaders) || void 0 === FC ? void 0 : FC.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (CC => this._onCapturedEvent(CC)))) : void an.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (zC = this._stopBuffering) || void 0 === zC || zC.call(this), !CC.ok) return;
            const wC = CC.config;
            if (null === (IC = wC.siteApps) || void 0 === IC ? void 0 : IC.length)
              if (this.isEnabled)
                for (const {
                    id: yC,
                    url: kC
                  }
                  of wC.siteApps) {
                  var cC, gC;
                  yz[`__$$ph_site_app_${yC}`] = this._instance, null === (cC = yz.__PosthogExtensions__) || void 0 === cC || null === (gC = cC.loadSiteApp) || void 0 === gC || gC.call(cC, this._instance, kC, (CC => {
                    if (CC) return an.error(Hn + yC, CC)
                  }))
                } else an.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      mM = {
        tracingHeaders: class {
          constructor(CC) {
            this._instance = CC, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const CC = this._syncHostnamesForPatch();
              var FC, zC;
              CC ? (Vz(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (FC = yz.__PosthogExtensions__) || void 0 === FC || null === (FC = FC.tracingHeadersPatchFns) || void 0 === FC ? void 0 : FC._patchXHR(CC, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Vz(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (zC = zC.tracingHeadersPatchFns) || void 0 === zC ? void 0 : zC._patchFetch(CC, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(CC) {
            var FC, zC, IC;
            (null === (FC = yz.__PosthogExtensions__) || void 0 === FC ? void 0 : FC.tracingHeadersPatchFns) ? CC(): null === (zC = yz.__PosthogExtensions__) || void 0 === zC || null === (IC = zC.loadExternalDependency) || void 0 === IC || IC.call(zC, this._instance, "tracing-headers", (FC => {
              if (FC) return kn.error("failed to load script", FC);
              CC()
            }))
          }
          _getConfiguredHostnames() {
            var CC, FC;
            return null !== (CC = null !== (FC = this._instance.config.tracing_headers) && void 0 !== FC ? FC : this._instance.config.addTracingHeaders) && void 0 !== CC ? CC : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const CC = this._getConfiguredHostnames();
            return Uz(CC) ? (Uz(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...CC) : this._hostnamesForPatch = [...CC], CC.length > 0 ? this._hostnamesForPatch : void 0) : (Uz(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = CC || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var CC, FC;
            null === (CC = this._restoreXHRPatch) || void 0 === CC || CC.call(this), null === (FC = this._restoreFetchPatch) || void 0 === FC || FC.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      LM = Uw({
        surveys: class extends xn {
          constructor(CC) {
            var FC;
            super(new qn(CC), (FC = CC, {
              get projectToken() {
                return FC.config.token
              },
              kv: new un(FC)
            })), this._instance = CC
          }
          _sendSurveysRequest(CC, FC) {
            const zC = FC.query ? Rv(CC, FC.query) : CC;
            return new Promise((CC => {
              var IC;
              this._instance._send_request({
                method: FC.method,
                url: this._instance.requestRouter.endpointFor(null !== (IC = FC.target) && void 0 !== IC ? IC : "api", zC),
                data: FC.body,
                headers: FC.headers,
                timeout: FC.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: FC.transport,
                compression: FC.compression,
                timestampMode: FC.sentAt,
                callback: CC
              })
            }))
          }
        }
      }, qM),
      lM = {
        toolbar: class {
          constructor(CC) {
            this.instance = CC
          }
          _setToolbarState(CC) {
            yz.ph_toolbar_state = CC
          }
          _getToolbarState() {
            var CC;
            return null !== (CC = yz.ph_toolbar_state) && void 0 !== CC ? CC : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var IC, wC;
            if (rg(this.instance.config)) return !1;
            if (!YF || !oF) return !1;
            CC = null !== (IC = CC) && void 0 !== IC ? IC : YF.location, zC = null !== (wC = zC) && void 0 !== wC ? wC : YF.history;
            try {
              if (!FC) {
                try {
                  YF.localStorage.setItem("test", "test"), YF.localStorage.removeItem("test")
                } catch (CC) {
                  return !1
                }
                FC = null == YF ? void 0 : YF.localStorage
              }
              const IC = dn || mk(CC.hash, "__posthog") || mk(CC.hash, "state");
              let wC;
              const cC = IC ? nw((() => JSON.parse(atob(decodeURIComponent(IC))))) || nw((() => JSON.parse(decodeURIComponent(IC)))) : null;
              return cC && "ph_authorize" === cC.action ? (wC = cC, wC.source = "url", wC && Object.keys(wC).length > 0 && (cC.desiredHash ? CC.hash = cC.desiredHash : zC ? zC.replaceState(zC.state, "", CC.pathname + CC.search) : CC.hash = "")) : (wC = JSON.parse(FC.getItem(hn) || "{}"), wC.source = "localstorage", delete wC.userIntent), !(!wC.token || this.instance.config.token !== wC.token || (this.loadToolbar(wC), 0))
            } catch (CC) {
              return !1
            }
          }
          _callLoadToolbar(CC) {
            const FC = yz.ph_load_toolbar || yz.ph_load_editor;
            !Oz(FC) && Sz(FC) ? FC(CC, this.instance) : Tn.warn("No toolbar load function found")
          }
          loadToolbar(CC) {
            const FC = !!(null == oF ? void 0 : oF.getElementById("__POSTHOG_TOOLBAR__"));
            if (!YF || FC) return !1;
            const zC = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              IC = Uw(Uw({
                token: this.instance.config.token
              }, CC), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, zC ? {
                instrument: !1
              } : {});
            if (YF.localStorage.setItem(hn, JSON.stringify(Uw(Uw({}, IC), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(IC);
            else if (0 === this._getToolbarState()) {
              var wC, cC;
              this._setToolbarState(1), null === (wC = yz.__PosthogExtensions__) || void 0 === wC || null === (cC = wC.loadExternalDependency) || void 0 === cC || cC.call(wC, this.instance, "toolbar", (CC => {
                if (CC) return Tn.error("[Toolbar] Failed to load", CC), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(IC)
              })), Yg(YF, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(IC)
              }))
            }
            return !0
          }
          _loadEditor(CC) {
            return this.loadToolbar(CC)
          }
          maybeLoadEditor() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(CC, FC, zC)
          }
        }
      },
      eM = Uw({
        experiments: class CC {
          get _config() {
            return this._instance.config
          }
          constructor(FC) {
            var zC = this;
            this._instance = FC, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              zC.getWebExperiments((FC => {
                CC._logInfo("retrieved web experiments from the server"), zC._flagToExperiments = new Map, FC.forEach((FC => {
                  if (FC.feature_flag_key) {
                    var IC;
                    zC._flagToExperiments && (CC._logInfo("setting flag key ", FC.feature_flag_key, " to web experiment ", FC), null === (IC = zC._flagToExperiments) || void 0 === IC || IC.set(FC.feature_flag_key, FC));
                    const wC = zC._instance.getFeatureFlag(FC.feature_flag_key);
                    az(wC) && FC.variants[wC] && zC._applyTransforms(FC.name, wC, FC.variants[wC].transforms)
                  } else if (FC.variants)
                    for (const wC in FC.variants) {
                      const IC = FC.variants[wC];
                      CC._matchesTestVariant(IC, zC._instance) && zC._applyTransforms(FC.name, wC, IC.transforms)
                    }
                }))
              }), FC)
            }, this._instance.onFeatureFlags((CC => {
              this.onFeatureFlags(CC)
            }))
          }
          initialize() {}
          onFeatureFlags(FC) {
            if (this._is_bot()) CC._logInfo(gM);
            else if (!this._config.disable_web_experiments) {
              if (Oz(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              CC._logInfo("applying feature flags", FC), FC.forEach((CC => {
                var FC;
                if (this._flagToExperiments && (null === (FC = this._flagToExperiments) || void 0 === FC ? void 0 : FC.has(CC))) {
                  var zC;
                  const FC = this._instance.getFeatureFlag(CC),
                    IC = null === (zC = this._flagToExperiments) || void 0 === zC ? void 0 : zC.get(CC);
                  FC && (null == IC ? void 0 : IC.variants[FC]) && this._applyTransforms(IC.name, FC, IC.variants[FC].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const FC = CC.getWindowLocation();
            if (null == FC ? void 0 : FC.search) {
              const zC = Bk(null == FC ? void 0 : FC.search, "__experiment_id"),
                IC = Bk(null == FC ? void 0 : FC.search, "__experiment_variant");
              zC && IC && (CC._logInfo(`previewing web experiments ${zC} && ${IC}`), this.getWebExperiments((CC => {
                this._showPreviewWebExperiment(parseInt(zC), IC, CC)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(CC, FC, zC) {
            if (this._config.disable_web_experiments && !zC) return CC([]);
            const IC = this._instance.get_property("$web_experiments");
            if (IC && !FC) return CC(IC);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: FC => CC(200 === FC.statusCode && FC.json && FC.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(FC, zC, IC) {
            const wC = IC.filter((CC => CC.id === FC));
            wC && wC.length > 0 && (CC._logInfo(`Previewing web experiment [${wC[0].name}] with variant [${zC}]`), this._applyTransforms(wC[0].name, zC, wC[0].variants[zC].transforms))
          }
          static _matchesTestVariant(FC, zC) {
            return !Oz(FC.conditions) && CC._matchUrlConditions(FC, zC) && CC._matchUTMConditions(FC)
          }
          static _matchUrlConditions(FC, zC) {
            var IC;
            if (Oz(FC.conditions) || Oz(null === (IC = FC.conditions) || void 0 === IC ? void 0 : IC.url)) return !0;
            const wC = CC.getWindowLocation();
            if (wC) {
              var cC, gC, yC;
              const CC = Oy(zC, wC.href);
              return !(null === (cC = FC.conditions) || void 0 === cC ? void 0 : cC.url) || yM[null !== (gC = null === (yC = FC.conditions) || void 0 === yC ? void 0 : yC.urlMatchType) && void 0 !== gC ? gC : "icontains"](FC.conditions.url, CC)
            }
            return !1
          }
          static getWindowLocation() {
            return null == YF ? void 0 : YF.location
          }
          static _matchUTMConditions(CC) {
            var FC;
            if (Oz(CC.conditions) || Oz(null === (FC = CC.conditions) || void 0 === FC ? void 0 : FC.utm)) return !0;
            const zC = jk();
            if (zC.utm_source) {
              var IC, wC, cC, gC, yC, kC, GC, vC;
              const FC = !(null === (IC = CC.conditions) || void 0 === IC || null === (IC = IC.utm) || void 0 === IC ? void 0 : IC.utm_campaign) || (null === (wC = CC.conditions) || void 0 === wC || null === (wC = wC.utm) || void 0 === wC ? void 0 : wC.utm_campaign) == zC.utm_campaign,
                pC = !(null === (cC = CC.conditions) || void 0 === cC || null === (cC = cC.utm) || void 0 === cC ? void 0 : cC.utm_source) || (null === (gC = CC.conditions) || void 0 === gC || null === (gC = gC.utm) || void 0 === gC ? void 0 : gC.utm_source) == zC.utm_source,
                nC = !(null === (yC = CC.conditions) || void 0 === yC || null === (yC = yC.utm) || void 0 === yC ? void 0 : yC.utm_medium) || (null === (kC = CC.conditions) || void 0 === kC || null === (kC = kC.utm) || void 0 === kC ? void 0 : kC.utm_medium) == zC.utm_medium,
                MC = !(null === (GC = CC.conditions) || void 0 === GC || null === (GC = GC.utm) || void 0 === GC ? void 0 : GC.utm_term) || (null === (vC = CC.conditions) || void 0 === vC || null === (vC = vC.utm) || void 0 === vC ? void 0 : vC.utm_term) == zC.utm_term;
              return FC && nC && MC && pC
            }
            return !1
          }
          static _logInfo(CC) {
            for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
            hg.info(`[WebExperiments] ${CC}`, zC)
          }
          _applyTransforms(FC, zC, IC) {
            this._is_bot() ? CC._logInfo(gM) : "control" !== zC ? IC.forEach((IC => {
              if (IC.selector) {
                var wC;
                CC._logInfo(`applying transform of variant ${zC} for experiment ${FC} `, IC);
                const cC = null === (wC = document) || void 0 === wC ? void 0 : wC.querySelectorAll(IC.selector);
                null == cC || cC.forEach((CC => {
                  const FC = CC;
                  IC.html && (FC.innerHTML = IC.html), IC.css && FC.setAttribute("style", IC.css)
                }))
              }
            })) : CC._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return AF && this._instance ? ov(AF, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, qM),
      sM = {
        conversations: class {
          constructor(CC) {
            this._instance = CC, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(CC) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = CC.ok, !CC.ok) return;
            const FC = CC.config.conversations;
            Oz(FC) || (Zz(FC) ? this._isConversationsEnabled = FC : (this._isConversationsEnabled = FC.enabled, this._remoteConfig = FC), this.loadIfEnabled())
          }
          reset() {
            var CC;
            null === (CC = this._conversationsManager) || void 0 === CC || CC.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (rg(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const CC = null == yz ? void 0 : yz.__PosthogExtensions__;
            if (CC && !Vz(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const FC = CC.initConversations;
                  if (FC) return this._completeInitialization(FC), void(this._isInitializing = !1);
                  const zC = CC.loadExternalDependency;
                  if (!zC) return void this._handleLoadError(BF);
                  zC(this._instance, "conversations", (FC => {
                    FC || !CC.initConversations ? this._handleLoadError("Could not load conversations script", FC) : this._completeInitialization(CC.initConversations), this._isInitializing = !1
                  }))
                } catch (CC) {
                  this._handleLoadError("Error initializing conversations", CC), this._isInitializing = !1
                }
              } else kM.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(CC) {
            if (this._remoteConfig) try {
              this._conversationsManager = CC(this._remoteConfig, this._instance), this._loadFailed = !1, kM.info("Conversations loaded successfully")
            } catch (CC) {
              this._handleLoadError("Error completing conversations initialization", CC)
            } else kM.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(CC, FC) {
            kM.error(CC, FC), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : kM.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Rz(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : rg(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Vz(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Oz(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == yz ? void 0 : yz.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var CC, FC;
            return null !== (CC = null === (FC = this._conversationsManager) || void 0 === FC ? void 0 : FC.isVisible()) && void 0 !== CC && CC
          }
          sendMessage(CC, FC, zC) {
            var IC = this;
            return Lz((function*() {
              return IC._conversationsManager ? IC._conversationsManager.sendMessage(CC, FC, zC) : (kM.warn(GM), null)
            }))()
          }
          getMessages(CC, FC) {
            var zC = this;
            return Lz((function*() {
              return zC._conversationsManager ? zC._conversationsManager.getMessages(CC, FC) : (kM.warn(GM), null)
            }))()
          }
          markAsRead(CC) {
            var FC = this;
            return Lz((function*() {
              return FC._conversationsManager ? FC._conversationsManager.markAsRead(CC) : (kM.warn(GM), null)
            }))()
          }
          getTickets(CC) {
            var FC = this;
            return Lz((function*() {
              return FC._conversationsManager ? FC._conversationsManager.getTickets(CC) : (kM.warn(GM), null)
            }))()
          }
          requestRestoreLink(CC) {
            var FC = this;
            return Lz((function*() {
              return FC._conversationsManager ? FC._conversationsManager.requestRestoreLink(CC) : (kM.warn(GM), null)
            }))()
          }
          restoreFromToken(CC) {
            var FC = this;
            return Lz((function*() {
              return FC._conversationsManager ? FC._conversationsManager.restoreFromToken(CC) : (kM.warn(GM), null)
            }))()
          }
          restoreFromUrlToken() {
            var CC = this;
            return Lz((function*() {
              return CC._conversationsManager ? CC._conversationsManager.restoreFromUrlToken() : (kM.warn(GM), null)
            }))()
          }
          getCurrentTicketId() {
            var CC, FC;
            return null !== (CC = null === (FC = this._conversationsManager) || void 0 === FC ? void 0 : FC.getCurrentTicketId()) && void 0 !== CC ? CC : null
          }
          getWidgetSessionId() {
            var CC, FC;
            return null !== (CC = null === (FC = this._conversationsManager) || void 0 === FC ? void 0 : FC.getWidgetSessionId()) && void 0 !== CC ? CC : null
          }
          _onIdentityChanged() {
            var CC;
            null === (CC = this._conversationsManager) || void 0 === CC || CC.setIdentity()
          }
          _onIdentityCleared() {
            var CC;
            null === (CC = this._conversationsManager) || void 0 === CC || CC.clearIdentity()
          }
        }
      },
      jM = {
        logs: class extends JM {
          constructor(CC) {
            super({
              get() {
                var FC;
                return null == CC || null === (FC = CC.config) || void 0 === FC ? void 0 : FC.logs
              },
              captureHintKey: mC,
              get remoteConfigWillArrive() {
                var FC, zC;
                return !(null === (FC = CC._shouldDisableFlags) || void 0 === FC ? void 0 : FC.call(CC)) || !!(null === (zC = yz._POSTHOG_REMOTE_CONFIG) || void 0 === zC || null === (zC = zC[CC.config.token]) || void 0 === zC ? void 0 : zC.config)
              }
            }, (() => function(CC) {
              var FC;
              const zC = {};
              if (zC.distinctId = CC.get_distinct_id(), CC.sessionManager) {
                const {
                  sessionId: FC,
                  windowId: IC,
                  sessionStartTimestamp: wC,
                  lastActivityTimestamp: cC
                } = CC.sessionManager.checkAndGetSessionAndWindowId(!0);
                zC.sessionId = FC, zC.windowId = IC, Oz(wC) || (zC.sessionStartTimestamp = wC), Oz(cC) || (zC.lastActivityTimestamp = cC)
              }
              if ((null == yz || null === (FC = yz.location) || void 0 === FC ? void 0 : FC.href) && (zC.currentUrl = CC.config.disable_capture_url_hashes ? pw(yz.location.href) : yz.location.href), CC.featureFlags) {
                const FC = CC.featureFlags.getFlags();
                FC && FC.length > 0 && (zC.activeFeatureFlags = FC)
              }
              return zC
            }(CC))), this._instance = CC, this.name = Wp, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const CC = Tg("[logs]"),
              FC = null == yz ? void 0 : yz.__PosthogExtensions__;
            if (!FC) return void CC.error("PostHog Extensions not found.");
            const zC = FC.loadExternalDependency;
            if (zC) return CC => {
              zC(this._instance, "logs", (zC => {
                const IC = FC.logs;
                CC(zC, (null == IC ? void 0 : IC.initializeLogs) ? {
                  initialize: CC => IC.initializeLogs(CC),
                  replay(CC, FC) {
                    var zC;
                    return null === (zC = IC.replayConsoleBuffer) || void 0 === zC ? void 0 : zC.call(IC, CC, FC)
                  }
                } : void 0)
              }))
            };
            CC.error(BF)
          }
        }
      },
      KM = {
        metrics: class {
          constructor(CC) {
            this._instance = CC, this._logger = Tg("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var CC;
            if (this._disposed) return;
            const FC = !!(null === (CC = this._instance.config.metrics) || void 0 === CC ? void 0 : CC.network);
            FC && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (CC => {
              let FC = !0;
              const zC = () => FC ? (CC => {
                  var FC;
                  const zC = null === (FC = CC.config.metrics) || void 0 === FC ? void 0 : FC.network;
                  return !0 === zC ? {} : zC || void 0
                })(CC) : void 0,
                IC = HM(CC, zC),
                wC = RM(CC, zC);
              return () => {
                FC = !1, IC(), wC()
              }
            })(this._instance) : !FC && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var CC;
            const FC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.config) || void 0 === CC ? void 0 : CC.metrics;
            var zC;
            return this._core && this._resolvedFrom === FC || (null === (zC = this._core) || void 0 === zC || zC.reset(), this._resolvedFrom = FC, this._core = new qg(this._createHost(), function(CC) {
              var FC, zC, IC, wC, cC;
              const gC = null == CC ? void 0 : CC.resourceAttributes;
              return {
                serviceName: null !== (FC = null == gC ? void 0 : gC["service.name"]) && void 0 !== FC ? FC : null == CC ? void 0 : CC.serviceName,
                serviceVersion: null !== (zC = null == gC ? void 0 : gC["service.version"]) && void 0 !== zC ? zC : null == CC ? void 0 : CC.serviceVersion,
                environment: null !== (IC = null == gC ? void 0 : gC["deployment.environment"]) && void 0 !== IC ? IC : null == CC ? void 0 : CC.environment,
                resourceAttributes: gC,
                beforeSend: null == CC ? void 0 : CC.beforeSend,
                flushIntervalMs: null !== (wC = null == CC ? void 0 : CC.flushIntervalMs) && void 0 !== wC ? wC : 1e4,
                maxSeriesPerFlush: null !== (cC = null == CC ? void 0 : CC.maxSeriesPerFlush) && void 0 !== cC ? cC : 1e3
              }
            }(FC), this._logger)), this._core
          }
          count(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              zC = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(CC, FC, zC)
          }
          gauge(CC, FC, zC) {
            this._getCore().gauge(CC, FC, zC)
          }
          histogram(CC, FC, zC) {
            this._getCore().histogram(CC, FC, zC)
          }
          flush(CC) {
            if (!this._core) return Promise.resolve();
            if (CC) {
              const FC = this._core.drainWindow();
              return FC && this._sendMetricsBatch(FC, CC), Promise.resolve()
            }
            return this._core.flush().catch((CC => this._logger.error("PostHog metrics flush failed:", CC)))
          }
          reset() {
            var CC;
            null === (CC = this._core) || void 0 === CC || CC.reset()
          }
          dispose() {
            var CC, FC;
            this._disposed = !0, null === (CC = this._stopNetworkMetrics) || void 0 === CC || CC.call(this), this._stopNetworkMetrics = void 0, null === (FC = this._core) || void 0 === FC || FC.reset()
          }
          _createHost() {
            const CC = this._instance,
              FC = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !CC.is_capturing()
              },
              _sendMetricsBatch: CC => FC._sendMetricsBatch(CC),
              getLibraryId: () => cC.LIB_NAME,
              getLibraryVersion: () => cC.LIB_VERSION
            }
          }
          _sendMetricsBatch(CC, FC) {
            return new Promise((zC => {
              let IC = !1;
              const wC = CC => {
                  IC || (IC = !0, clearTimeout(cC), zC(CC))
                },
                cC = setTimeout((() => wC({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Uw(Uw({
                method: "POST",
                url: this._metricsUrl(),
                data: CC,
                compression: "best-available",
                batchKey: "metrics"
              }, FC && {
                transport: FC
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(CC) {
                  const FC = CC.statusCode;
                  if (FC >= 200 && 300 > FC) wC({
                    kind: "ok"
                  });
                  else if (413 === FC) wC({
                    kind: "too-large"
                  });
                  else if (0 !== FC && 408 !== FC && 429 !== FC && 500 > FC) wC({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${FC}`)
                  });
                  else {
                    var zC;
                    wC({
                      kind: "retry-later",
                      error: null !== (zC = CC.error) && void 0 !== zC ? zC : new Error(`metrics request failed with status ${FC}`)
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
      YM = {
        webMCP: class {
          constructor(CC) {
            this._instance = CC, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const CC = null == oF ? void 0 : oF.modelContext;
            if (!CC || !Sz(CC.registerTool)) return;
            const FC = OM.get(CC);
            if (FC) return FC.instances.add(this._instance), void(this._isPatched = !0);
            const zC = {
                instances: new Set([this._instance])
              },
              IC = CC.registerTool,
              wC = this;
            yn(CC, "registerTool", (CC => {
              const FC = CC;
              return function(CC) {
                let IC = CC;
                for (var cC = arguments.length, gC = new Array(cC > 1 ? cC - 1 : 0), yC = 1; yC < cC; yC++) gC[yC - 1] = arguments[yC];
                try {
                  IC = wC._wrapTool(CC, zC)
                } catch (zC) {
                  return FC.call(this, CC, ...gC)
                }
                return FC.call(this, IC, ...gC)
              }
            })), CC.registerTool !== IC && (OM.set(CC, zC), this._isPatched = !0)
          }
          _wrapTool(CC, FC) {
            if (!CC || !Sz(CC.execute)) return CC;
            const zC = CC.execute,
              IC = this,
              {
                tool: wC,
                injected: cC
              } = function(CC, FC) {
                const zC = {
                    intent: !1,
                    model: !1
                  },
                  IC = CC.inputSchema;
                if (! function(CC) {
                    return !!Vz(CC) || Pz(CC) && Object.keys(CC).every((CC => bM.has(CC) || CC.startsWith("x-"))) && !0 !== CC.additionalProperties && !Pz(CC.additionalProperties) && (!CC.type || "object" === CC.type) && (!CC.properties || Pz(CC.properties)) && (!CC.required || Uz(CC.required))
                  }(IC)) return {
                  tool: QM(CC),
                  injected: zC
                };
                const wC = (null == IC ? void 0 : IC.properties) || {},
                  cC = CC => EM(wC, CC) || Uz(null == IC ? void 0 : IC.required) && IC.required.includes(CC);
                if (zC.intent = FC.intent && !cC("context"), zC.model = FC.model && !cC("llm_model"), !zC.intent && !zC.model) return {
                  tool: QM(CC),
                  injected: zC
                };
                const gC = Uw({}, wC),
                  yC = Uz(null == IC ? void 0 : IC.required) ? [...IC.required] : [];
                return zC.intent && (gC.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, yC.includes("context") || yC.push("context")), zC.model && (gC.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, yC.includes("llm_model") || yC.push("llm_model")), {
                  tool: QM(CC, Uw(Uw({}, IC), {}, {
                    type: (null == IC ? void 0 : IC.type) || "object",
                    properties: gC,
                    required: yC
                  })),
                  injected: zC
                }
              }(CC, function(CC) {
                const FC = {
                  intent: !1,
                  model: !1
                };
                for (const zC of CC.instances) {
                  const CC = ZM(zC.config.capture_webmcp);
                  FC.intent || (FC.intent = !0 === (null == CC ? void 0 : CC.intent)), FC.model || (FC.model = !0 === (null == CC ? void 0 : CC.model))
                }
                return FC
              }(FC));
            return Object.defineProperty(wC, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var gC = arguments.length, yC = new Array(gC), kC = 0; kC < gC; kC++) yC[kC] = arguments[kC];
                const GC = new Date,
                  vC = function(CC, FC) {
                    if (!Pz(CC)) return {};
                    try {
                      const zC = FC.intent ? DM(CC.context, 2048, !0) : void 0,
                        IC = FC.model ? DM(CC.llm_model, 256) : void 0;
                      return Uw(Uw({}, zC && "{}" !== zC ? {
                        intent: zC
                      } : {}), IC && "unknown" !== IC.toLowerCase() ? {
                        model: IC
                      } : {})
                    } catch (CC) {
                      return {}
                    }
                  }(yC[0], cC),
                  pC = function(CC, FC) {
                    const zC = CC[0];
                    if (!Pz(zC)) return CC;
                    try {
                      const IC = FC.intent && EM(zC, "context"),
                        wC = FC.model && EM(zC, "llm_model");
                      if (!IC && !wC) return CC;
                      const cC = Uw({}, zC);
                      return IC && delete cC.context, wC && delete cC.llm_model, [cC, ...CC.slice(1)]
                    } catch (FC) {
                      return CC
                    }
                  }(yC, cC);
                let nC;
                try {
                  nC = zC.apply(this === wC ? CC : this, pC)
                } catch (CC) {
                  throw IC._captureToolCall(FC, wC, GC, !0, vC), CC
                }
                return (MC = nC) && "function" == typeof MC.then ? Promise.resolve(nC).then((CC => (IC._captureToolCall(FC, wC, GC, uM(CC), vC), CC)), (CC => {
                  throw IC._captureToolCall(FC, wC, GC, !0, vC), CC
                })) : (IC._captureToolCall(FC, wC, GC, uM(nC), vC), nC);
                var MC
              }
            }), wC
          }
          _captureToolCall(CC, FC, zC, IC, wC) {
            const cC = Date.now() - zC.getTime();
            for (const gC of CC.instances) {
              const yC = ZM(gC.config.capture_webmcp);
              if (yC) try {
                gC.capture("$mcp_tool_call", Uw(Uw({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: FC.name,
                  $mcp_resource_name: FC.name,
                  $mcp_tool_description: FC.description,
                  $mcp_server_name: null == Cz ? void 0 : Cz.hostname,
                  $mcp_duration_ms: cC,
                  $mcp_is_error: IC
                }, yC.intent && wC.intent ? {
                  $mcp_intent: wC.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), yC.model && wC.model ? {
                  $mcp_llm_model: wC.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: zC
                })
              } catch (CC) {
                continue
              }
            }
          }
        }
      };
    Kp.__defaultExtensionClasses = Uw({}, Uw(Uw(Uw(Uw(Uw(Uw(Uw(Uw(Uw(Uw(Uw(Uw(Uw(Uw({}, qM), dM), hM), TM), BM), XM), LM), mM), lM), eM), sM), jM), KM), YM));
    const rM = function() {
      cC.SDK_DIST_CHANNEL = "npm";
      const CC = Rp[mp] = new Kp;
      return function() {
        function CC() {
          CC.done || (CC.done = !0, Bv = !1, Xg(Rp, (function(CC) {
            CC._dom_loaded()
          })))
        }(null == oF ? void 0 : oF.addEventListener) ? "complete" === oF.readyState ? CC() : Yg(oF, "DOMContentLoaded", CC, {
          capture: !1
        }): YF && hg.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), CC
    }()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);