export const id = 332;
export const ids = [332];
export const modules = {
  42990: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eH,
      d: () => oC
    });
    const EF = "0.9.4",
      VF = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: EF
      };
    var UF = VF;
    const ZF = "$early_access_features",
      pF = "$active_feature_flags",
      uF = "$feature_flag_details",
      HF = "$feature_flag_errors",
      NF = "$feature_flag_evaluated_at",
      rF = "$feature_flag_request_id",
      AF = "$minimal_flag_called_events",
      CF = "$enabled_feature_flags",
      JF = "$stored_group_properties",
      GF = "$stored_person_properties",
      eF = "$flag_call_reported",
      bF = "$flag_call_reported_session_id",
      vF = "$feature_flag_payloads",
      QF = "$override_feature_flags",
      MF = "$override_feature_flag_payloads",
      wF = "visibilitychange",
      aF = "$people_distinct_id",
      RF = "distinct_id",
      qF = "$device_id",
      gF = "$device_model",
      fF = "__alias",
      tF = "__cmpns",
      XF = "$fbc",
      kF = "$fbc_persistence",
      PF = "$fbp",
      nF = "$fbp_persistence",
      IF = "__timers",
      DF = "$autocapture_disabled_server_side",
      WF = "$heatmaps_enabled_server_side",
      KF = "$exception_capture_enabled_server_side",
      cF = "$error_tracking_suppression_rules",
      mF = "$error_tracking_capture_extension_exceptions",
      hF = "$web_vitals_enabled_server_side",
      zF = "$dead_clicks_enabled_server_side",
      BF = "$product_tours_enabled_server_side",
      oF = "$logs_capture_enabled_server_side",
      sF = "$web_vitals_allowed_metrics",
      SF = "$session_recording_remote_config",
      lF = "$session_recording_enabled_server_side",
      OF = "$replay_sample_rate",
      jF = "$replay_override_sampling",
      YF = "$replay_override_linked_flag",
      xF = "$replay_override_url_trigger",
      TF = "$replay_override_event_trigger",
      iF = "$sesid",
      dF = "$session_is_sampled",
      FL = "$session_past_minimum_duration",
      LL = "$session_recording_url_trigger_activated_session",
      yL = "$session_recording_event_trigger_activated_session",
      EL = "$debug_first_full_snapshot_timestamp",
      VL = "$sess_rec_flush_size",
      UL = "$groups",
      ZL = "$surveys",
      pL = "$surveys_loaded_at",
      uL = "$surveys_activated",
      HL = "$surveys_activated_session",
      NL = "$surveys_activated_timestamps",
      rL = "ph_product_tours",
      AL = "$product_tours_activated",
      CL = "$product_tours_activated_session",
      JL = "$conversations_widget_session_id",
      GL = "$conversations_ticket_id",
      eL = "$conversations_widget_state",
      bL = "$conversations_user_traits",
      vL = "$user_state",
      QL = "$client_session_props",
      ML = "$capture_rate_limit",
      wL = "$initial_campaign_params",
      aL = "$initial_referrer_info",
      RL = "$initial_person_info",
      qL = "$epp",
      gL = "$posthog_cookieless",
      fL = "$cookieless_mode",
      tL = "$sdk_debug_extensions_init_method",
      XL = "$sdk_debug_extensions_init_time_ms",
      kL = "$sdk_debug_recording_script_not_loaded",
      PL = "$sdk_debug_replay_stale_config",
      nL = "$sdk_debug_replay_event_trigger_status",
      IL = "$sdk_debug_replay_linked_flag_trigger_status",
      DL = "$sdk_debug_replay_matched_recording_trigger_groups",
      WL = "$sdk_debug_replay_pending_trigger_conditions",
      KL = "$sdk_debug_replay_remote_trigger_matching_config",
      cL = "$sdk_debug_replay_trigger_groups_count",
      mL = "$sdk_debug_replay_url_trigger_status",
      hL = "$session_recording_start_reason",
      zL = "PostHog loadExternalDependency extension not found.",
      BL = "anonymous",
      oL = "identified",
      sL = "identified_only",
      SL = "beforeunload",
      lL = "$pageview",
      OL = "$pageleave",
      jL = "$identify",
      YL = "$groupidentify",
      xL = "u" > typeof window ? window : void 0,
      TL = "u" > typeof globalThis ? globalThis : xL,
      iL = null == TL ? void 0 : TL.navigator,
      dL = null == TL ? void 0 : TL.document,
      Fy = null == TL ? void 0 : TL.location,
      Ly = null == TL ? void 0 : TL.fetch,
      yy = (null == TL ? void 0 : TL.XMLHttpRequest) && "withCredentials" in new TL.XMLHttpRequest ? TL.XMLHttpRequest : void 0,
      Ey = null == TL ? void 0 : TL.AbortController,
      Vy = null == TL ? void 0 : TL.CompressionStream,
      Uy = null == iL ? void 0 : iL.userAgent,
      Zy = "undefined" != typeof globalThis ? globalThis : xL;
    Zy && "undefined" == typeof self && (Zy.self = Zy), Zy && "undefined" == typeof File && (Zy.File = function() {});
    const py = null != xL ? xL : {};
    var uy = function(FF) {
        return FF.AnonymousId = "anonymous_id", FF.DistinctId = "distinct_id", FF.Props = "props", FF.EnablePersonProcessing = "enable_person_processing", FF.PersonMode = "person_mode", FF.FeatureFlagDetails = "feature_flag_details", FF.FeatureFlags = "feature_flags", FF.FeatureFlagPayloads = "feature_flag_payloads", FF.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", FF.BootstrapFeatureFlags = "bootstrap_feature_flags", FF.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", FF.OverrideFeatureFlags = "override_feature_flags", FF.Queue = "queue", FF.AiQueue = "ai_queue", FF.AiCaptureQueue = "ai_capture_queue", FF.LogsQueue = "logs_queue", FF.OptedOut = "opted_out", FF.SessionId = "session_id", FF.SessionStartTimestamp = "session_start_timestamp", FF.SessionLastTimestamp = "session_timestamp", FF.PersonProperties = "person_properties", FF.GroupProperties = "group_properties", FF.InstalledAppBuild = "installed_app_build", FF.InstalledAppVersion = "installed_app_version", FF.SessionReplay = "session_replay", FF.PushRegistered = "push_registered", FF.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", FF.SurveyLastSeenDate = "survey_last_seen_date", FF.SurveysInProgress = "surveys_in_progress", FF.SurveysSeen = "surveys_seen", FF.Surveys = "surveys", FF.RemoteConfig = "remote_config", FF.FlagsEndpointWasHit = "flags_endpoint_was_hit", FF.DeviceId = "device_id", FF
      }({}),
      Hy = function(FF) {
        return FF.GZipJS = "gzip-js", FF.Base64 = "base64", FF
      }({});
    const Ny = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      ry = ["token"];

    function Ay(FF, LF) {
      return -1 !== FF.indexOf(LF)
    }
    const Cy = function(FF) {
        return FF.trim()
      },
      Jy = function(FF) {
        return FF.replace(/^\$/, "")
      };

    function Gy(FF) {
      var LF;
      const yF = [];
      return null !== (LF = JSON.stringify(FF, (function(FF, LF) {
        if ("bigint" == typeof LF) return LF.toString();
        if ("function" != typeof LF && "symbol" != typeof LF) {
          if (LF instanceof Error) return {
            name: LF.name,
            message: LF.message,
            stack: LF.stack
          };
          if (LF && "object" == typeof LF) {
            for (; yF.length > 0 && yF[yF.length - 1] !== this;) yF.pop();
            if (yF.includes(LF)) return "[Circular]";
            yF.push(LF)
          }
          return LF
        }
      }))) && void 0 !== LF ? LF : "null"
    }
    const ey = Object.prototype,
      by = ey.hasOwnProperty,
      vy = ey.toString,
      Qy = Array.isArray || function(FF) {
        return "[object Array]" === vy.call(FF)
      },
      My = FF => "function" == typeof FF,
      wy = FF => FF === Object(FF) && !Qy(FF),
      ay = FF => {
        if (wy(FF)) {
          for (const LF in FF)
            if (by.call(FF, LF)) return !1;
          return !0
        }
        return !1
      },
      Ry = FF => void 0 === FF,
      qy = FF => "[object String]" == vy.call(FF),
      gy = FF => qy(FF) && 0 === FF.trim().length,
      fy = FF => null === FF,
      ty = FF => Ry(FF) || fy(FF),
      Xy = FF => "[object Number]" == vy.call(FF) && FF == FF,
      ky = FF => Xy(FF) && FF > 0,
      Py = FF => "[object Boolean]" === vy.call(FF),
      ny = FF => Ay(Ny, FF),
      Iy = FF => Ay(ry, FF);

    function Dy(FF) {
      return null === FF || "object" != typeof FF
    }

    function Wy(FF, LF) {
      return {}.toString.call(FF) === `[object ${LF}]`
    }

    function Ky(FF) {
      switch ({}.toString.call(FF)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return my(FF, Error)
      }
    }

    function cy(FF) {
      return "u" > typeof Event && my(FF, Event)
    }

    function my(FF, LF) {
      try {
        return FF instanceof LF
      } catch (FF) {
        return !1
      }
    }
    const hy = [!0, "true", 1, "1", "yes"],
      zy = FF => Ay(hy, FF),
      By = [!1, "false", 0, "0", "no"];

    function oy(FF, LF, yF, EF, VF, UF, ZF) {
      try {
        var pF = FF[UF](ZF),
          uF = pF.value
      } catch (FF) {
        return void yF(FF)
      }
      pF.done ? LF(uF) : Promise.resolve(uF).then(EF, VF)
    }

    function sy(FF) {
      return function() {
        var LF = this,
          yF = arguments;
        return new Promise((function(EF, VF) {
          var UF = FF.apply(LF, yF);

          function ZF(FF) {
            oy(UF, EF, VF, ZF, pF, "next", FF)
          }

          function pF(FF) {
            oy(UF, EF, VF, ZF, pF, "throw", FF)
          }
          ZF(void 0)
        }))
      }
    }
    const Sy = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ly = new Map,
      Oy = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!FF) return !1;
        const yF = function(FF, LF) {
            let yF = "";
            for (let EF = 0; LF.length > EF; EF++) {
              const FF = LF[EF];
              yF += FF.length + ":" + FF
            }
            return FF.length + ":" + FF + "|" + LF.length + ":" + yF
          }(FF, LF),
          EF = ly.get(yF);
        if (void 0 !== EF) return EF;
        const VF = FF.toLowerCase(),
          UF = Sy.concat(LF).some((FF => -1 !== VF.indexOf(FF.toLowerCase())));
        return 256 > ly.size || ly.clear(), ly.set(yF, UF), UF
      };

    function jy(FF, LF, yF, EF, VF) {
      return LF > yF && (EF.warn("min cannot be greater than max."), LF = yF), Xy(FF) ? FF > yF ? (EF.warn(" cannot be  greater than max: " + yF + ". Using max value instead."), yF) : LF > FF ? (EF.warn(" cannot be less than min: " + LF + ". Using min value instead."), LF) : FF : (EF.warn(" must be a number. using max or fallback. max: " + yF + ", fallback: " + VF), jy(null != VF ? VF : yF, LF, yF, EF))
    }
    var Yy = class {
      constructor(FF) {
        this._buckets = {}, this._onBucketRateLimited = FF._onBucketRateLimited, this._bucketSize = jy(FF.bucketSize, 0, 100, FF._logger), this._refillRate = jy(FF.refillRate, 0, this._bucketSize, FF._logger), this._refillInterval = jy(FF.refillInterval, 0, 864e5, FF._logger)
      }
      _applyRefill(FF, LF) {
        const yF = Math.floor((LF - FF.lastAccess) / this._refillInterval);
        yF > 0 && (FF.tokens = Math.min(FF.tokens + yF * this._refillRate, this._bucketSize), FF.lastAccess = FF.lastAccess + yF * this._refillInterval)
      }
      consumeRateLimit(FF) {
        var LF;
        const yF = Date.now(),
          EF = String(FF);
        let VF = this._buckets[EF];
        return VF ? this._applyRefill(VF, yF) : (VF = {
          tokens: this._bucketSize,
          lastAccess: yF
        }, this._buckets[EF] = VF), 0 === VF.tokens || (VF.tokens--, 0 === VF.tokens && (null === (LF = this._onBucketRateLimited) || void 0 === LF || LF.call(this, FF)), 0 === VF.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const xy = "Mobile",
      Ty = "Android",
      iy = "Tablet",
      dy = "Android Tablet",
      FE = "iPad",
      LE = "Apple Watch",
      yE = "Safari",
      EE = "BlackBerry",
      VE = "Samsung Internet",
      UE = "Chrome",
      ZE = "Chrome iOS",
      pE = "Internet Explorer",
      uE = "Internet Explorer Mobile",
      HE = "Opera",
      NE = "Microsoft Edge",
      rE = "Firefox",
      AE = "Firefox iOS",
      CE = "Nintendo",
      JE = "PlayStation",
      GE = "Xbox",
      eE = "Android Mobile",
      bE = "Mobile Safari",
      vE = "Windows",
      QE = "Windows Phone",
      ME = "Nokia",
      wE = "Ouya",
      aE = "Generic " + xy.toLowerCase(),
      RE = "Generic " + iy.toLowerCase(),
      qE = "Konqueror",
      gE = "Oculus Browser",
      fE = "Vivaldi",
      tE = "Yandex",
      XE = "Whale",
      kE = "DuckDuckGo",
      PE = "Pale Moon",
      nE = "Waterfox",
      IE = "Brave",
      DE = "Claude",
      WE = "Codex",
      KE = "ChatGPT",
      cE = "Google Search App",
      mE = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      hE = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      zE = new RegExp(GE, "i"),
      BE = new RegExp("PlayStation \\w+", "i"),
      oE = new RegExp("Nintendo \\w+", "i"),
      sE = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      SE = {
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
      lE = function(FF, LF, yF, EF) {
        LF = LF || "";
        const VF = function(FF) {
          return (null == FF ? void 0 : FF.brave) ? IE : null
        }(yF);
        return VF || ((null == EF ? void 0 : EF.detectGoogleSearchApp) && Ay(FF, "GSA/") ? cE : Ay(FF, " OPR/") && Ay(FF, "Mini") ? "Opera Mini" : Ay(FF, " OPR/") ? HE : sE.test(FF) ? EE : Ay(FF, "IEMobile") || Ay(FF, "WPDesktop") ? uE : Ay(FF, "OculusBrowser") ? gE : Ay(FF, "SamsungBrowser") ? VE : Ay(FF, "Edge") || Ay(FF, "Edg/") ? NE : Ay(FF, "Vivaldi/") ? fE : Ay(FF, "YaBrowser/") ? tE : Ay(FF, "Whale/") ? XE : Ay(FF, "DuckDuckGo/") || Ay(FF, "Ddg/") ? kE : Ay(FF, "Claude/") ? DE : Ay(FF, "Codex/") ? WE : Ay(FF, "ChatGPT/") ? KE : Ay(FF, "FBIOS") ? "Facebook Mobile" : Ay(FF, "UCWEB") || Ay(FF, "UCBrowser") ? "UC Browser" : Ay(FF, "CriOS") ? ZE : Ay(FF, "CrMo") || Ay(FF, UE) ? UE : Ay(FF, Ty) && Ay(FF, yE) ? eE : Ay(FF, "FxiOS") ? AE : Ay(FF.toLowerCase(), qE.toLowerCase()) ? qE : Ay(FF, "Brave/") ? IE : ((FF, LF) => LF && Ay(LF, "Apple") || function(FF) {
          return Ay(FF, yE) && !Ay(FF, UE) && !Ay(FF, Ty)
        }(FF))(FF, LF) ? Ay(FF, xy) ? bE : yE : Ay(FF, "PaleMoon/") ? PE : Ay(FF, "Waterfox/") ? nE : Ay(FF, rE) ? rE : Ay(FF, "MSIE") || Ay(FF, "Trident/") ? pE : Ay(FF, "Gecko") ? rE : "")
      },
      OE = {
        [uE]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [NE]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [UE]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [ZE]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [yE]: [mE],
        [bE]: [mE],
        [HE]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [rE]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [AE]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [qE]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [EE]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), mE],
        [eE]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [VE]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [gE]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [fE]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [tE]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [XE]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [IE]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [DE]: [hE],
        [WE]: [hE],
        [KE]: [hE],
        [kE]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [PE]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [nE]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [cE]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [pE]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      jE = function(FF, LF, yF, EF) {
        const VF = lE(FF, LF, yF, EF),
          UF = OE[VF];
        if (Ry(UF)) return null;
        for (let ZF = 0; UF.length > ZF; ZF++) {
          const LF = FF.match(UF[ZF]);
          if (LF) return parseFloat(LF[LF.length - 2])
        }
        return null
      },
      YE = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), FF => [GE, FF && FF[1] || ""]],
        [new RegExp(CE, "i"), [CE, ""]],
        [new RegExp(JE, "i"), [JE, ""]],
        [sE, [EE, ""]],
        [new RegExp(vE, "i"), (FF, LF) => {
          if (/Phone/.test(LF) || /WPDesktop/.test(LF)) return [QE, ""];
          if (new RegExp(xy).test(LF) && !/IEMobile\b/.test(LF)) return ["Windows Mobile", ""];
          const yF = /Windows NT ([0-9.]+)/i.exec(LF);
          if (yF && yF[1]) {
            let FF = SE[yF[1]] || "";
            return /arm/i.test(LF) && (FF = "RT"), [vE, FF]
          }
          return [vE, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, FF => FF && FF[3] ? ["iOS", [FF[3], FF[4], FF[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, FF => {
          let LF = "";
          return FF && FF.length >= 3 && (LF = Ry(FF[2]) ? FF[3] : FF[2]), ["watchOS", LF]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), FF => FF && FF[2] ? [Ty, [FF[2], FF[3], FF[4] || "0"].join(".")] : [Ty, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, FF => {
          const LF = ["Mac OS X", ""];
          return FF && FF[1] && (LF[1] = [FF[1], FF[2], FF[3] || "0"].join(".")), LF
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      xE = function(FF) {
        for (let LF = 0; YE.length > LF; LF++) {
          const [yF, EF] = YE[LF], VF = yF.exec(FF), UF = VF && (My(EF) ? EF(VF, FF) : EF);
          if (UF) return UF
        }
        return ["", ""]
      },
      TE = function(FF) {
        return oE.test(FF) ? CE : BE.test(FF) ? JE : zE.test(FF) ? GE : new RegExp(wE, "i").test(FF) ? wE : new RegExp("(Windows Phone|WPDesktop)", "i").test(FF) ? QE : /iPad/.test(FF) ? FE : /iPod/.test(FF) ? "iPod Touch" : /iPhone/.test(FF) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(FF) ? LE : sE.test(FF) ? EE : /(kobo)\s(ereader|touch)/i.test(FF) ? "Kobo" : new RegExp(ME, "i").test(FF) ? ME : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(FF) || /(kf[a-z]+)( bui|\)).+silk\//i.test(FF) ? "Kindle Fire" : /(Android|ZTE)/i.test(FF) ? new RegExp(xy).test(FF) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(FF) || /pixel[\daxl ]{1,6}/i.test(FF) && !/pixel c/i.test(FF) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(FF) || /lmy47v/i.test(FF) && !/QTAQZ3/i.test(FF) ? Ty : dy : new RegExp("(pda|Mobile)", "i").test(FF) ? aE : new RegExp(iy, "i").test(FF) && !new RegExp("Tablet pc", "i").test(FF) ? RE : ""
      },
      iE = function(FF, LF) {
        var yF;
        const EF = TE(FF);
        return EF === FE || EF === dy || "Kobo" === EF || "Kindle Fire" === EF || EF === RE ? iy : EF === CE || EF === GE || EF === JE || EF === wE ? "Console" : EF === LE ? "Wearable" : EF ? xy : "Android" === (null == LF ? void 0 : LF.userAgentDataPlatform) && (null !== (yF = null == LF ? void 0 : LF.maxTouchPoints) && void 0 !== yF ? yF : 0) > 0 ? 600 > Math.min(null !== (VF = null == LF ? void 0 : LF.screenWidth) && void 0 !== VF ? VF : 0, null !== (UF = null == LF ? void 0 : LF.screenHeight) && void 0 !== UF ? UF : 0) / (null !== (ZF = null == LF ? void 0 : LF.devicePixelRatio) && void 0 !== ZF ? ZF : 1) ? xy : iy : "Desktop";
        var VF, UF, ZF
      },
      dE = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      FV = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", dE],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", dE],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", dE],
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
      LV = "[Truncated]",
      yV = "[Unserializable]";

    function EV(FF) {
      let LF = "";
      for (let yF = 0; FF.length > yF; yF++) {
        const EF = FF.charCodeAt(yF);
        if (55296 > EF || EF > 56319) LF += 56320 > EF || EF > 57343 ? FF[yF] : "\ufffd";
        else {
          const EF = FF.charCodeAt(yF + 1);
          56320 > EF || EF > 57343 ? LF += "\ufffd" : (LF += FF[yF] + FF[yF + 1], yF++)
        }
      }
      return LF
    }

    function VV(FF, LF) {
      if (!LF) return FF;
      let yF = [];
      try {
        yF = Object.keys(LF)
      } catch (FF) {
        yF = []
      }
      for (const EF of yF) {
        let yF;
        try {
          yF = LF[EF]
        } catch (FF) {
          yF = yV
        }
        Object.defineProperty(FF, EF, {
          value: yF,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return FF
    }
    Date, Date;
    const UV = 3e5;
    var ZV = class {
      record(FF) {
        if ("too-large" === FF.kind) return;
        if ("retry-later" !== FF.kind) return void this.reset();
        if (!FF.retryAfterMs) return;
        const LF = this.isOpen(),
          yF = Date.now(),
          EF = Math.min(FF.retryAfterMs, UV);
        if (!LF) return this._installedAt = yF, void(this._until = yF + EF);
        this._until = Math.max(this._until, Math.min(yF + EF, this._installedAt + UV))
      }
      remainingMs() {
        const FF = Date.now();
        if (this._installedAt - 5e3 > FF) return this.reset(), 0;
        const LF = Math.min(UV, Math.max(0, this._until - FF));
        return 0 === LF && this.reset(), LF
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
    const pV = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function uV(FF, LF) {
      return "string" == typeof(yF = FF) && pV.test(yF) ? FF : LF();
      var yF
    }

    function HV(FF, LF) {
      const yF = new Error(LF);
      try {
        Object.defineProperty(yF, "name", {
          value: FF,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (FF) {}
      return yF
    }

    function NV(FF) {
      return FF ? FF.split("#")[0] : FF
    }

    function rV(FF) {
      try {
        return FF()
      } catch (FF) {
        return
      }
    }

    function AV(FF, LF) {
      const yF = setTimeout(FF, LF);
      return null != yF && yF.unref && (null == yF || yF.unref()), yF
    }

    function CV(FF, LF, yF) {
      return JV.apply(this, arguments)
    }

    function JV() {
      return (JV = sy((function*(FF, LF, yF) {
        let EF;
        try {
          return yield Promise.race([FF, new Promise(((FF, VF) => {
            EF = AV((() => {
              try {
                null == yF || yF(), FF()
              } catch (FF) {
                VF(FF)
              }
            }), LF)
          }))])
        } finally {
          clearTimeout(EF)
        }
      }))).apply(this, arguments)
    }

    function GV(FF) {
      return GV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, GV(FF)
    }

    function eV(FF, LF, yF) {
      return (LF = function(FF) {
        var LF = function(FF) {
          if ("object" != GV(FF) || !FF) return FF;
          var LF = FF[Symbol.toPrimitive];
          if (void 0 !== LF) {
            var yF = LF.call(FF, "string");
            if ("object" != GV(yF)) return yF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(FF)
        }(FF);
        return "symbol" == GV(LF) ? LF : LF + ""
      }(LF)) in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }

    function bV(FF, LF) {
      var yF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var EF = Object.getOwnPropertySymbols(FF);
        LF && (EF = EF.filter((function(LF) {
          return Object.getOwnPropertyDescriptor(FF, LF).enumerable
        }))), yF.push.apply(yF, EF)
      }
      return yF
    }

    function vV(FF) {
      for (var LF = 1; arguments.length > LF; LF++) {
        var yF = null != arguments[LF] ? arguments[LF] : {};
        LF % 2 ? bV(Object(yF), !0).forEach((function(LF) {
          eV(FF, LF, yF[LF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(yF)) : bV(Object(yF)).forEach((function(LF) {
          Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(yF, LF))
        }))
      }
      return FF
    }
    let QV, MV, wV, aV;

    function RV(FF) {
      var LF;
      const yF = globalThis._posthogChunkIds,
        EF = globalThis._debugIds;
      if (!yF && !EF) return;
      const VF = yF ? Object.keys(yF) : [],
        UF = EF ? Object.keys(EF) : [];
      if (aV && qV(yF, VF, MV) && qV(EF, UF, wV)) return aV;
      MV = yF ? vV({}, yF) : void 0, wV = EF ? vV({}, EF) : void 0, aV = {}, null !== (LF = QV) && void 0 !== LF || (QV = {});
      const ZF = (LF, yF) => {
        for (const VF of LF) {
          const LF = yF[VF];
          if (!LF) continue;
          const UF = null == QV ? void 0 : QV[VF];
          if (UF) {
            aV[UF] = LF;
            continue
          }
          const ZF = FF(VF);
          for (let FF = ZF.length - 1; FF >= 0; FF--) {
            var EF;
            const yF = null === (EF = ZF[FF]) || void 0 === EF ? void 0 : EF.filename;
            if (yF) {
              aV[yF] = LF, QV[VF] = yF;
              break
            }
          }
        }
      };
      return EF && ZF(UF, EF), yF && ZF(VF, yF), aV
    }

    function qV(FF, LF, yF) {
      return FF && yF ? LF.length === Object.keys(yF).length && LF.every((LF => FF[LF] === yF[LF])) : FF === yF
    }
    var gV = class {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = FF, this.stackParser = LF, this.modifiers = yF
      }
      buildFromUnknown(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = LF && LF.mechanism || {
            handled: !0,
            type: "generic"
          },
          EF = this.buildCoercingContext(yF, LF, 0).apply(FF),
          VF = this.buildParsingContext(LF),
          UF = this.parseStacktrace(EF, VF);
        return {
          $exception_list: this.convertToExceptionList(UF, yF),
          $exception_level: "error"
        }
      }
      modifyFrames(FF) {
        var LF = this;
        return sy((function*() {
          for (const yF of FF) yF.stacktrace && yF.stacktrace.frames && Qy(yF.stacktrace.frames) && (yF.stacktrace.frames = yield LF.applyModifiers(yF.stacktrace.frames));
          return FF
        }))()
      }
      coerceFallback(FF) {
        var LF;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (LF = FF.syntheticException) || void 0 === LF ? void 0 : LF.stack,
          synthetic: !0
        }
      }
      parseStacktrace(FF, LF) {
        var yF;
        let EF, VF;
        if (null != FF.cause && (EF = this.parseStacktrace(FF.cause, LF)), "" != FF.stack && null != FF.stack) try {
          VF = this.applyChunkIds(this.stackParser(FF.stack, FF.synthetic ? LF.skipFirstLines : 0), LF.chunkIdMap)
        } catch (FF) {}
        return vV(vV({}, FF), {}, {
          cause: EF,
          stack: VF,
          errors: null === (yF = FF.errors) || void 0 === yF ? void 0 : yF.map((FF => this.parseStacktrace(FF, LF)))
        })
      }
      applyChunkIds(FF, LF) {
        return FF.map((FF => (FF.filename && LF && (FF.chunk_id = LF[FF.filename]), FF)))
      }
      applyCoercers(FF, LF) {
        for (const yF of this.coercers)
          if (yF.match(FF)) return yF.coerce(FF, LF);
        return this.coerceFallback(LF)
      }
      applyModifiers(FF) {
        var LF = this;
        return sy((function*() {
          let yF = FF;
          for (const FF of LF.modifiers) yF = yield FF(yF);
          return yF
        }))()
      }
      convertToExceptionList(FF, LF) {
        const yF = [],
          EF = (FF, VF, UF) => {
            var ZF;
            const pF = yF.length,
              uF = void 0 === VF ? vV(vV({
                type: "string" == typeof LF.type && LF.type.length > 0 ? LF.type : "generic"
              }, "boolean" == typeof LF.handled ? {
                handled: LF.handled
              } : void 0 === LF.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof LF.synthetic ? LF.synthetic : FF.synthetic,
                exception_id: pF
              }) : {
                type: "chained",
                source: UF,
                synthetic: FF.synthetic,
                exception_id: pF,
                parent_id: VF
              },
              HF = {
                type: FF.type,
                value: FF.value,
                mechanism: uF
              };
            FF.stack && (HF.stacktrace = {
              type: "raw",
              frames: FF.stack
            }), yF.push(HF), FF.cause && EF(FF.cause, pF, "cause");
            for (const LF of null !== (ZF = FF.errors) && void 0 !== ZF ? ZF : []) EF(LF, pF, "member")
          };
        return EF(FF), yF
      }
      buildParsingContext(FF) {
        var LF;
        return {
          chunkIdMap: RV(this.stackParser),
          skipFirstLines: null !== (LF = FF.skipFirstLines) && void 0 !== LF ? LF : 1
        }
      }
      getAggregateErrors(FF) {
        try {
          if (Ky(FF)) {
            let yF = Object.getPrototypeOf(FF);
            for (let EF = 0; yF && 100 > EF; EF++) {
              var LF;
              const EF = null === (LF = Object.getOwnPropertyDescriptor(yF, "constructor")) || void 0 === LF ? void 0 : LF.value;
              if ("function" == typeof EF && "AggregateError" === EF.name) {
                const LF = FF.errors;
                return Qy(LF) ? LF : void 0
              }
              yF = Object.getPrototypeOf(yF)
            }
          }
        } catch (FF) {}
      }
      buildCoercingContext(FF, LF) {
        var yF = this;
        let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          VF = 0,
          UF = 0,
          ZF = !1;
        const pF = new Set,
          uF = [],
          HF = {},
          NF = function(FF, LF) {
            let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const NF = rF(LF, EF),
              AF = NF.apply;
            if (NF.apply = LF => {
                uF.push(FF);
                try {
                  return AF(LF)
                } finally {
                  uF.pop()
                }
              }, EF > 4 || EF > 0 && -1 !== uF.indexOf(FF)) return yF.coerceFallback(NF);
            const CF = "object" == typeof FF && null !== FF || "function" == typeof FF;
            if (0 === EF && VF >= 50 || CF && pF.has(FF)) return;
            CF && pF.add(FF), 0 === EF && VF++;
            const JF = yF.getAggregateErrors(FF);
            let GF, eF;
            ZF || (ZF = !!JF);
            try {
              if (GF = yF.applyCoercers(FF, NF), !GF) throw HF
            } catch (FF) {
              if (FF === HF) return void(0 === EF && VF--);
              if (!ZF) throw FF;
              GF = yF.coerceFallback(NF)
            }
            if (!JF || VF >= 50) return GF;
            try {
              eF = JF.length
            } catch (FF) {
              return GF
            }
            if (!Number.isInteger(eF) || 0 > eF || eF > 4294967295) return GF;
            const bF = [];
            for (let ZF = 0; 50 > VF && 1e3 > UF && eF > ZF; ZF++) {
              let EF;
              UF++;
              try {
                EF = NF.next(JF[ZF])
              } catch (FF) {
                VF++, EF = yF.coerceFallback(rF(LF + 1))
              }
              EF && bF.push(EF)
            }
            return vV(vV({}, GF), {}, {
              errors: bF
            })
          },
          rF = function(yF) {
            let EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return vV(vV({}, LF), {}, {
              syntheticException: 0 == yF ? LF.syntheticException : void 0,
              mechanism: 0 == yF ? FF : {},
              apply(FF) {
                const LF = NF(FF, yF, EF + 1);
                if (!LF) throw HF;
                return LF
              },
              next: FF => NF(FF, yF + 1)
            })
          },
          AF = rF(EF);
        return vV(vV({}, AF), {}, {
          apply: FF => {
            var LF;
            return null !== (LF = NF(FF, EF)) && void 0 !== LF ? LF : this.coerceFallback(AF)
          }
        })
      }
    };
    const fV = /^([a-z][a-z0-9.+-]+):/i,
      tV = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function XV(FF) {
      if (!FF || "<anonymous>" === FF) return !1;
      const LF = fV.exec(FF);
      return !LF || tV.includes(LF[1].toLowerCase())
    }

    function kV(FF, LF, yF, EF, VF) {
      const UF = {
        platform: FF,
        filename: LF,
        function: "<anonymous>" === yF ? "?" : yF,
        in_app: XV(LF)
      };
      return Ry(EF) || (UF.lineno = EF), Ry(VF) || (UF.colno = VF), UF
    }
    const PV = (FF, LF) => {
        const yF = -1 !== FF.indexOf("safari-extension"),
          EF = -1 !== FF.indexOf("safari-web-extension");
        return yF || EF ? [-1 !== FF.indexOf("@") ? FF.split("@")[0] : "?", yF ? `safari-extension:${LF}` : `safari-web-extension:${LF}`] : [FF, LF]
      },
      nV = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      IV = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      DV = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      WV = (FF, LF) => {
        const yF = nV.exec(FF);
        if (yF) {
          const [, FF, EF, VF] = yF;
          return kV(LF, FF, "?", +EF, +VF)
        }
        const EF = IV.exec(FF);
        if (EF) {
          if (EF[2] && 0 === EF[2].indexOf("eval")) {
            const FF = DV.exec(EF[2]);
            FF && (EF[2] = FF[1], EF[3] = FF[2], EF[4] = FF[3])
          }
          const [FF, yF] = PV(EF[1] || "?", EF[2]);
          return kV(LF, yF, FF, EF[3] ? +EF[3] : void 0, EF[4] ? +EF[4] : void 0)
        }
      },
      KV = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      cV = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      mV = (FF, LF) => {
        const yF = KV.exec(FF);
        if (yF) {
          if (yF[3] && yF[3].indexOf(" > eval") > -1) {
            const FF = cV.exec(yF[3]);
            FF && (yF[1] = yF[1] || "eval", yF[3] = FF[1], yF[4] = FF[2], yF[5] = "")
          }
          let FF = yF[3],
            EF = yF[1] || "?";
          return [EF, FF] = PV(EF, FF), kV(LF, FF, EF, yF[4] ? +yF[4] : void 0, yF[5] ? +yF[5] : void 0)
        }
      },
      hV = /\(error: (.*)\)/;

    function zV(FF, LF) {
      return FF.filename === LF.filename && FF.function === LF.function && FF.module === LF.module && FF.lineno === LF.lineno && FF.colno === LF.colno
    }

    function BV(FF) {
      for (let LF = 1; 10 >= LF; LF++) {
        const yF = FF.length - 2 * LF;
        if (0 > yF) break;
        let EF = !0;
        for (let VF = 0; LF > VF; VF++)
          if (!zV(FF[yF + VF], FF[yF + LF + VF])) {
            EF = !1;
            break
          } if (EF) {
          for (let EF = 0; LF > EF; EF++) FF[yF + EF] = FF[yF + LF + EF];
          return FF.length = yF + LF, {
            start: yF,
            length: LF
          }
        }
      }
    }

    function oV(FF, LF) {
      const yF = LF.start + LF.length,
        EF = SV(FF, LF);
      EF && FF.splice(yF + EF === FF.length ? yF : LF.start, EF)
    }

    function sV(FF, LF) {
      let yF = LF.start;
      for (; yF > 0 && zV(FF[yF - 1], FF[yF - 1 + LF.length]);) yF--;
      return LF.start - yF
    }

    function SV(FF, LF) {
      const yF = LF.start + LF.length;
      let EF = yF;
      for (; FF.length > EF && zV(FF[EF], FF[EF - LF.length]);) EF++;
      return EF - yF
    }

    function lV(FF, LF) {
      const yF = LF[0];
      let EF = FF.length - (yF ? sV(FF, yF) : 0);
      for (const VF of LF) EF -= SV(FF, VF);
      return EF
    }

    function OV(FF, LF, yF) {
      for (let EF = 0; FF.length > EF; EF++) {
        const VF = FF[(LF + EF) % FF.length],
          UF = FF[(yF + EF) % FF.length];
        if (VF !== UF) return UF > VF
      }
      return !1
    }
    var jV = class {
        match(FF) {
          return this.isDOMException(FF) || this.isDOMError(FF)
        }
        coerce(FF, LF) {
          const yF = qy(FF.stack);
          return {
            type: this.getType(FF),
            value: this.getValue(FF),
            stack: yF ? FF.stack : void 0,
            cause: FF.cause ? LF.next(FF.cause) : void 0,
            synthetic: !1
          }
        }
        getType(FF) {
          return this.isDOMError(FF) ? "DOMError" : "DOMException"
        }
        getValue(FF) {
          const LF = FF.name || (this.isDOMError(FF) ? "DOMError" : "DOMException");
          return FF.message ? `${LF}: ${FF.message}` : LF
        }
        isDOMException(FF) {
          return Wy(FF, "DOMException")
        }
        isDOMError(FF) {
          return Wy(FF, "DOMError")
        }
      },
      YV = class {
        match(FF) {
          return Ky(FF)
        }
        coerce(FF, LF) {
          var yF;
          const EF = this.getStack(FF),
            VF = void 0 === EF ? null === (yF = LF.syntheticException) || void 0 === yF ? void 0 : yF.stack : void 0,
            UF = !!VF;
          return {
            type: this.getType(FF),
            value: this.getMessage(FF, LF),
            stack: null != EF ? EF : VF,
            cause: FF.cause ? LF.next(FF.cause) : void 0,
            synthetic: UF
          }
        }
        getType(FF) {
          return FF.name || FF.constructor.name
        }
        getMessage(FF, LF) {
          const yF = FF.message;
          return String(yF.error && "string" == typeof yF.error.message ? yF.error.message : yF)
        }
        getStack(FF) {
          try {
            const LF = FF.stacktrace;
            if ("string" == typeof LF && LF.length > 0) return LF;
            const yF = FF.stack;
            return "string" == typeof yF && yF.length > 0 ? yF : void 0
          } catch (FF) {
            return
          }
        }
      },
      xV = class {
        match(FF) {
          return !!Wy(FF, "ErrorEvent") && (null != FF.error || this._hasUsableMessage(FF))
        }
        coerce(FF, LF) {
          var yF;
          if (null != FF.error) return LF.apply(FF.error);
          const EF = LF.apply(FF.message);
          return vV(vV({}, EF), {}, {
            stack: null !== (yF = this._buildLocationStack(FF)) && void 0 !== yF ? yF : EF.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(FF) {
          return qy(FF.message) && FF.message.length > 0
        }
        _buildLocationStack(FF) {
          var LF, yF;
          const EF = FF,
            VF = null !== (LF = EF.lineno) && void 0 !== LF ? LF : 0,
            UF = null !== (yF = EF.colno) && void 0 !== yF ? yF : 0;
          if (qy(EF.filename) && 0 !== EF.filename.length && 0 !== VF) return `Error\n    at ${EF.filename}:${VF}:${UF}`
        }
      };
    const TV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var iV = class {
      match(FF) {
        return "string" == typeof FF
      }
      coerce(FF, LF) {
        var yF;
        const [EF, VF] = this.getInfos(FF);
        return {
          type: null != EF ? EF : "Error",
          value: null != VF ? VF : FF,
          stack: null === (yF = LF.syntheticException) || void 0 === yF ? void 0 : yF.stack,
          synthetic: !0
        }
      }
      getInfos(FF) {
        let LF = "Error",
          yF = FF;
        const EF = FF.match(TV);
        return EF && (LF = EF[1], yF = EF[2]), [LF, yF]
      }
    };
    const dV = ["fatal", "error", "warning", "log", "info", "debug"];

    function FU(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const yF = Object.keys(FF);
      if (yF.sort(), !yF.length) return "[object has no keys]";
      for (let EF = yF.length; EF > 0; EF--) {
        const FF = yF.slice(0, EF).join(", ");
        if (LF >= FF.length) return EF === yF.length ? FF : FF.length > LF ? `${FF.slice(0,LF)}...` : FF
      }
      return ""
    }
    var LU = class {
        match(FF) {
          return "object" == typeof FF && null !== FF
        }
        coerce(FF, LF) {
          var yF, EF;
          const VF = this.getErrorPropertyFromObject(FF);
          return VF ? LF.apply(VF) : {
            type: this.getType(FF),
            value: this.getValue(FF),
            stack: null !== (yF = this.getStack(FF)) && void 0 !== yF ? yF : null === (EF = LF.syntheticException) || void 0 === EF ? void 0 : EF.stack,
            level: this.isSeverityLevel(FF.level) ? FF.level : "error",
            synthetic: !0
          }
        }
        getType(FF) {
          if (cy(FF)) return FF.constructor.name;
          const LF = "name" in FF ? FF.name : void 0;
          return qy(LF) && !gy(LF) ? LF : "Error"
        }
        getValue(FF) {
          if ("name" in FF && "string" == typeof FF.name) {
            let LF = `'${FF.name}' captured as exception`;
            return "message" in FF && "string" == typeof FF.message && (LF += ` with message: '${FF.message}'`), LF
          }
          if ("message" in FF && "string" == typeof FF.message) return FF.message;
          const LF = this.getObjectClassName(FF);
          return `${LF&&"Object"!==LF?`'${LF}'`:"Object"} captured as exception with keys: ${FU(FF)}`
        }
        isSeverityLevel(FF) {
          return qy(FF) && !gy(FF) && dV.indexOf(FF) >= 0
        }
        getStack(FF) {
          try {
            return qy(FF.stacktrace) && FF.stacktrace.length > 0 ? FF.stacktrace : qy(FF.stack) && FF.stack.length > 0 ? FF.stack : void 0
          } catch (FF) {
            return
          }
        }
        getErrorPropertyFromObject(FF) {
          for (const LF in FF)
            if ({}.hasOwnProperty.call(FF, LF)) {
              const yF = FF[LF];
              if (Ky(yF)) return yF
            }
        }
        getObjectClassName(FF) {
          try {
            const LF = Object.getPrototypeOf(FF);
            return LF ? LF.constructor.name : void 0
          } catch (FF) {
            return
          }
        }
      },
      yU = class {
        match(FF) {
          return cy(FF)
        }
        coerce(FF, LF) {
          var yF;
          const EF = FF.constructor.name;
          return {
            type: EF,
            value: `${EF} captured as exception with keys: ${FU(FF)}`,
            stack: null === (yF = LF.syntheticException) || void 0 === yF ? void 0 : yF.stack,
            synthetic: !0
          }
        }
      },
      EU = class {
        match(FF) {
          return Dy(FF)
        }
        coerce(FF, LF) {
          var yF;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(FF)}`,
            stack: null === (yF = LF.syntheticException) || void 0 === yF ? void 0 : yF.stack,
            synthetic: !0
          }
        }
      },
      VU = class {
        match(FF) {
          return Wy(FF, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(FF)
        }
        isCustomEventWrappingRejection(FF) {
          if (!cy(FF)) return !1;
          try {
            const LF = FF.detail;
            return null != LF && "object" == typeof LF && "reason" in LF
          } catch (FF) {
            return !1
          }
        }
        coerce(FF, LF) {
          var yF;
          const EF = this.getUnhandledRejectionReason(FF);
          return Dy(EF) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(EF)}`,
            stack: null === (yF = LF.syntheticException) || void 0 === yF ? void 0 : yF.stack,
            synthetic: !0
          } : LF.apply(EF)
        }
        getUnhandledRejectionReason(FF) {
          try {
            if ("reason" in FF) return FF.reason;
            if ("detail" in FF && null != FF.detail && "object" == typeof FF.detail && "reason" in FF.detail) return FF.detail.reason
          } catch (FF) {}
          return FF
        }
      };
    const UU = "$message",
      ZU = "$timestamp",
      pU = new Set([UU, ZU]),
      uU = {
        enabled: !0,
        max_bytes: 32768
      };

    function HU(FF) {
      var LF;
      return FF ? {
        enabled: null !== (LF = FF.enabled) && void 0 !== LF ? LF : uU.enabled,
        max_bytes: rU(FF.max_bytes, uU.max_bytes)
      } : vV({}, uU)
    }
    var NU = class {
      constructor(FF) {
        this._entries = [], this._totalBytes = 0, this._config = HU(FF)
      }
      setConfig(FF) {
        this._config = HU(FF), this._trimToMaxBytes()
      }
      add(FF) {
        const LF = function(FF) {
          let LF;
          try {
            LF = Gy(FF)
          } catch (FF) {
            return
          }
          try {
            const FF = JSON.parse(LF);
            if (!wy(FF)) return;
            const yF = FF,
              EF = yF[UU],
              VF = yF[ZU];
            if (!qy(EF) || 0 === EF.trim().length) return;
            if (!qy(VF) && !Xy(VF)) return;
            return {
              step: yF,
              json: LF
            }
          } catch (FF) {
            return
          }
        }(FF);
        if (!LF) return;
        const yF = function(FF) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(FF).length;
          const LF = encodeURIComponent(FF);
          let yF = 0;
          for (let EF = 0; LF.length > EF; EF++) "%" === LF[EF] ? (yF += 1, EF += 2) : yF += 1;
          return yF
        }(LF.json);
        yF > this._config.max_bytes || (this._entries.push({
          step: LF.step,
          bytes: yF
        }), this._totalBytes += yF, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((FF => FF.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const FF = this._entries.shift();
          FF && (this._totalBytes -= FF.bytes)
        }
      }
    };

    function rU(FF, LF) {
      if (!Xy(FF) || 1 / 0 === FF || -1 / 0 === FF) return LF;
      const yF = Math.floor(FF);
      return 0 > yF ? LF : yF
    }
    const AU = FF => {
      if ("string" != typeof FF) return FF;
      try {
        return JSON.parse(FF)
      } catch (VF) {
        return FF
      }
    };

    function CU(FF) {
      return "string" == typeof FF || FF
    }

    function JU(FF) {
      return "string" == typeof FF ? FF : void 0
    }
    const GU = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      eU = "NativeGzipValidationError",
      bU = FF => FF.length >= 2 && 31 === FF[0] && 139 === FF[1],
      vU = (FF, LF) => FF === Hy.GZipJS || LF === Hy.GZipJS || "gzip" === LF,
      QU = FF => !(!FF || "object" != typeof FF) && "NotReadableError" === ("name" in FF ? String(FF.name) : "");
    let MU;
    const wU = FF => {
        throw HV(eU, `Native gzip produced invalid output: ${FF}`)
      },
      aU = (RU = sy((function*(FF, LF) {
        18 > FF.size && wU("too-short");
        const yF = new Uint8Array(yield FF.slice(0, 10).arrayBuffer());
        bU(yF) && 8 === yF[2] || wU("invalid-header");
        const EF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
        EF.getUint32(0, !0) !== (FF => {
          const LF = (() => {
            if (MU) return MU;
            MU = [];
            for (let FF = 0; 256 > FF; FF++) {
              let LF = FF;
              for (let FF = 0; 8 > FF; FF++) LF = 1 & LF ? 3988292384 ^ LF >>> 1 : LF >>> 1;
              MU[FF] = LF >>> 0
            }
            return MU
          })();
          let yF = 4294967295;
          for (let EF = 0; FF.length > EF; EF++) yF = LF[255 & (yF ^ FF[EF])] ^ yF >>> 8;
          return (4294967295 ^ yF) >>> 0
        })(LF) && wU("invalid-crc");
        const VF = LF.length >>> 0;
        EF.getUint32(4, !0) !== VF && wU("invalid-size")
      })), function(FF, LF) {
        return RU.apply(this, arguments)
      });
    var RU;

    function qU() {
      return qU = sy((function*(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          yF = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const LF = (new TextEncoder).encode(FF),
            yF = new globalThis.CompressionStream("gzip"),
            VF = yF.writable.getWriter(),
            UF = VF.write(LF).then((() => VF.close())).catch((EF = sy((function*(FF) {
              try {
                yield VF.abort(FF)
              } catch (FF) {}
              throw FF
            })), function(FF) {
              return EF.apply(this, arguments)
            })),
            ZF = new Response(yF.readable).blob(),
            [pF] = yield Promise.all([ZF, UF]);
          return yield aU(pF, LF), pF
        } catch (FF) {
          if (null == yF ? void 0 : yF.rethrow) throw FF;
          return LF && console.error("Failed to gzip compress data", FF), null
        }
        var EF
      })), qU.apply(this, arguments)
    }

    function gU(FF, LF) {
      if (null == FF) return {};
      var yF, EF, VF = function(FF, LF) {
        if (null == FF) return {};
        var yF = {};
        for (var EF in FF)
          if ({}.hasOwnProperty.call(FF, EF)) {
            if (LF.includes(EF)) continue;
            yF[EF] = FF[EF]
          } return yF
      }(FF, LF);
      if (Object.getOwnPropertySymbols) {
        var UF = Object.getOwnPropertySymbols(FF);
        for (EF = 0; UF.length > EF; EF++) LF.includes(yF = UF[EF]) || {}.propertyIsEnumerable.call(FF, yF) && (VF[yF] = FF[yF])
      }
      return VF
    }
    const fU = "[redacted]",
      tU = /^[A-Za-z0-9+/\n\r]+=*$/,
      XU = /^[A-Za-z0-9_-]+={0,2}$/,
      kU = /[-_]/,
      PU = /^data:[^,\s]*;base64,/i,
      nU = /^[A-Za-z0-9+/_-]+={0,2}$/,
      IU = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      DU = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      WU = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      KU = /[\s<>"]/,
      cU = new RegExp(WU.source, "i"),
      mU = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      hU = new RegExp(`^${mU.source}`, "i"),
      zU = new RegExp(mU.source, "gi"),
      BU = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      oU = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      sU = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      SU = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      lU = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      OU = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      jU = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      YU = /\b\d(?:[ ./-]?\d){12,}\b/g,
      xU = /\d+/g,
      TU = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      iU = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function dU(FF) {
      return function(FF) {
        return DU.test(FF)
      }(FF) || BU.test(FF) || oU.test(FF)
    }

    function FZ(FF) {
      return FF.split("&", 129).length > 128
    }

    function LZ(FF, LF, yF) {
      return dU(FF) || LF.includes(";") && function(FF) {
        return FF.split(";").some((FF => dU(FF.split("=", 1)[0])))
      }(LF) ? fU : cU.test(LF) ? yF ? pZ(LF, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : fU : LF
    }

    function yZ(FF, LF) {
      const yF = new URLSearchParams;
      let EF = !1,
        VF = !1;
      for (const [UF, ZF] of new URLSearchParams(FF)) {
        const FF = uZ(UF),
          pF = uZ(ZF);
        EF || (EF = FF !== UF || pF !== ZF);
        const uF = LZ(FF, pF, LF);
        EF || (EF = uF !== pF), VF = dU(FF) || uF !== pF, yF.append(FF, uF)
      }
      return {
        changed: EF,
        lastFieldSensitive: VF,
        serialized: yF.toString()
      }
    }

    function EZ(FF, LF) {
      if (!FF.includes("=")) return {
        value: VZ(FF, LF),
        lastFieldSensitive: !1
      };
      const yF = yZ(FF, LF);
      return {
        value: yF.changed ? yF.serialized : FF,
        lastFieldSensitive: yF.lastFieldSensitive
      }
    }

    function VZ(FF, LF) {
      return LF ? pZ(FF, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : cU.test(FF) ? fU : FF
    }

    function UZ(FF, LF, yF) {
      return "#" === FF ? !LF.fragment && (LF.fragment = !0) : "?" === FF && (LF.fragment ? "=" !== yF && !LF.fragmentQuery && (LF.fragmentQuery = !0) : !LF.query && (LF.query = !0))
    }

    function ZZ(FF, LF) {
      var yF;
      if (FF.length > 8192 && hU.test(FF)) return fU;
      const {
        address: EF,
        suffix: VF
      } = LF.stripPunctuation ? function(FF) {
        let LF = FF.length;
        for (; LF > 0 && ".,;:!?)]}'".includes(FF[LF - 1]);) LF--;
        return {
          address: FF.slice(0, LF),
          suffix: FF.slice(LF)
        }
      }(FF) : {
        address: FF,
        suffix: ""
      };
      let UF;
      try {
        UF = new URL(EF)
      } catch (FF) {
        return fU + VF
      }
      const ZF = UF.search.slice(1),
        pF = "" !== UF.hash,
        uF = function(FF) {
          const LF = FF.slice(1),
            yF = LF.indexOf("?");
          return 0 > yF ? {
            head: LF,
            tail: null
          } : {
            head: LF.slice(0, yF),
            tail: LF.slice(yF + 1)
          }
        }(UF.hash);
      if (FZ(ZF) || FZ(uF.head) || FZ(null !== (yF = uF.tail) && void 0 !== yF ? yF : "")) return fU + VF;
      let HF = !1;
      (UF.username || UF.password) && (UF.username = fU, UF.password = "", HF = !0);
      const NF = yZ(ZF, LF.allowNestedUrls);
      NF.changed && (UF.search = NF.serialized, HF = !0);
      const rF = EZ(uF.head, LF.allowNestedUrls),
        AF = null === uF.tail ? null : (CF = uF.tail, rF.lastFieldSensitive ? {
          value: "" === CF ? "" : fU,
          lastFieldSensitive: !0
        } : EZ(CF, LF.allowNestedUrls));
      var CF;
      const JF = null === AF ? rF.value : `${rF.value}?${AF.value}`;
      JF !== UF.hash.slice(1) && (UF.hash = JF, HF = !0);
      const GF = pF ? null != AF ? AF : rF : NF;
      return (HF ? uZ(UF.toString()) : EF) + (GF.lastFieldSensitive ? "" : VF)
    }

    function pZ(FF, LF) {
      return FF.replace(WU, (yF => function(FF, LF) {
        const yF = function(FF) {
          if (!FF.includes("://")) return [];
          const LF = [...FF.matchAll(zU)].map((FF => FF.index)),
            yF = [],
            EF = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let VF = 0,
            UF = !1,
            ZF = "";
          for (let pF = 0; FF.length > pF && LF.length > VF; pF++) {
            LF[VF] === pF && (pF > 0 && "=" !== ZF && yF.push(pF), VF++);
            const uF = FF[pF];
            UZ(uF, EF, ZF) ? (ZF = uF, UF = !0) : UF && "=&".includes(uF) && (ZF = uF)
          }
          return yF
        }(FF);
        if (0 === yF.length) return ZZ(FF, LF);
        let EF = "",
          VF = 0;
        for (const UF of yF) EF += ZZ(FF.slice(VF, UF), vV(vV({}, LF), {}, {
          stripPunctuation: !1
        })), VF = UF;
        return EF + ZZ(FF.slice(VF), LF)
      }(yF, vV(vV({}, LF), {}, {
        stripPunctuation: LF.stripPunctuation && yF.length !== FF.length
      }))))
    }

    function uZ(FF) {
      return FF.replace(IU, fU)
    }

    function HZ(FF) {
      let LF = 0,
        yF = !1;
      for (let EF = FF.length - 1; EF >= 0; EF--) {
        let VF = FF.charCodeAt(EF) - 48;
        if (0 > VF || VF > 9) return !1;
        yF && (VF *= 2, VF > 9 && (VF -= 9)), LF += VF, yF = !yF
      }
      return LF % 10 == 0
    }

    function NZ(FF) {
      const LF = [];
      for (let UF = xU.exec(FF); null !== UF; UF = xU.exec(FF)) LF.push({
        digits: UF[0],
        start: UF.index,
        end: UF.index + UF[0].length
      });
      let yF = "",
        EF = 0,
        VF = 0;
      for (; LF.length > VF;) {
        let UF = "",
          ZF = -1;
        for (let FF = VF; LF.length > FF && (UF += LF[FF].digits, 19 >= UF.length); FF++) UF.length >= 13 && HZ(UF) && (ZF = FF);
        0 > ZF ? VF++ : (yF += FF.slice(EF, LF[VF].start) + fU, EF = LF[ZF].end, VF = ZF + 1)
      }
      return yF + FF.slice(EF)
    }
    const rZ = {}.propertyIsEnumerable;

    function AZ(FF, LF) {
      try {
        return GZ(FF, LF, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (FF) {
        return []
      }
    }

    function CZ(FF, LF, yF, EF) {
      if (0 >= yF.remainingNodes) return {
        stringValue: LV
      };
      if (yF.remainingNodes--, Py(FF)) return {
        boolValue: FF
      };
      if ("bigint" == typeof FF) return function(FF, LF) {
        const yF = FF.toString(),
          EF = BigInt("9223372036854775808");
        return FF >= EF || -EF > FF ? (null == LF || LF.debug(`Attribute ${yF} is outside the int64 range; encoding it as a string`), {
          stringValue: yF
        }) : {
          intValue: yF
        }
      }(FF, LF);
      if ("number" == typeof FF) {
        if (!Number.isFinite(FF)) return {
          stringValue: String(FF)
        };
        if (Number.isInteger(FF)) {
          if (Number.isSafeInteger(FF)) return {
            intValue: String(FF)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(FF)
          };
          const yF = BigInt(FF).toString();
          return FF >= 0x8000000000000000 || -0x8000000000000000 > FF ? (null == LF || LF.debug(`Attribute ${yF} is outside the int64 range; encoding it as a string`), {
            stringValue: yF
          }) : {
            intValue: yF
          }
        }
        return {
          doubleValue: FF
        }
      }
      if ("string" == typeof FF) return {
        stringValue: EV(FF)
      };
      if ("function" == typeof FF) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof FF) return {
        stringValue: String(FF)
      };
      if ("object" == typeof FF && null !== FF) {
        if (yF.ancestors.has(FF)) return {
          stringValue: "[Circular]"
        };
        if (EF >= 20) return {
          stringValue: LV
        };
        if (FF instanceof Date) {
          const LF = FF.getTime(),
            yF = Number.isFinite(LF) ? FF.toISOString() : String(FF);
          return {
            stringValue: "string" == typeof yF ? EV(yF) : String(yF)
          }
        }
        yF.ancestors.add(FF);
        try {
          try {
            const VF = FF.toJSON;
            if ("function" == typeof VF) return CZ(VF.call(FF), LF, yF, EF + 1)
          } catch (FF) {}
          return Qy(FF) ? {
            arrayValue: {
              values: JZ(FF, LF, yF, EF + 1)
            }
          } : {
            kvlistValue: {
              values: GZ(FF, LF, yF, EF + 1)
            }
          }
        } finally {
          yF.ancestors.delete(FF)
        }
      }
      return {
        stringValue: EV(String(FF))
      }
    }

    function JZ(FF, LF, yF, EF) {
      const VF = [],
        UF = Math.min(FF.length, 1e3);
      let ZF = 0;
      for (; UF > ZF && yF.remainingNodes > 0; ZF++) try {
        const UF = ZF in FF ? FF[ZF] : void 0;
        if (ty(UF)) continue;
        VF.push(CZ(UF, LF, yF, EF))
      } catch (FF) {
        VF.push({
          stringValue: yV
        })
      }
      return FF.length > ZF && VF.push({
        stringValue: LV
      }), VF
    }

    function GZ(FF, LF, yF, EF) {
      const VF = [];
      for (const UF in FF)
        if (rZ.call(FF, UF)) {
          if (!UF) {
            null == LF || LF.debug("Dropping an attribute with an empty key");
            continue
          }
          if (VF.length >= 1e3 || 0 >= yF.remainingNodes) {
            null == LF || LF.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const ZF = FF[UF];
            if (fy(ZF) || Ry(ZF)) continue;
            VF.push({
              key: EV(UF),
              value: CZ(ZF, LF, yF, EF)
            })
          } catch (FF) {
            VF.push({
              key: EV(UF),
              value: {
                stringValue: yV
              }
            })
          }
        } return VF
    }

    function eZ(FF, LF, yF) {
      return vV(vV(vV(vV({}, VV({}, FF.resourceAttributes)), {}, {
        "service.name": FF.serviceName || "unknown_service"
      }, FF.environment && {
        "deployment.environment": FF.environment
      }), FF.serviceVersion && {
        "service.version": FF.serviceVersion
      }), {}, {
        "telemetry.sdk.name": LF,
        "telemetry.sdk.version": yF
      })
    }
    const bZ = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function vZ(FF, LF) {
      const yF = VV({}, FF),
        EF = {};
      for (const VF of bZ)({}).hasOwnProperty.call(yF, VF) && (EF[VF] = yF[VF], delete yF[VF]);
      return [...AZ(yF, LF), ...AZ(EF, LF)]
    }
    const QZ = {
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
      MZ = {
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
      wZ = MZ.info;

    function aZ(FF) {
      try {
        return EV(String(FF))
      } catch (FF) {
        return yV
      }
    }

    function RZ(FF, LF, yF, EF) {
      const VF = FF.level || "info",
        {
          text: UF,
          number: ZF
        } = MZ[VF] || wZ,
        pF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(FF) + "000000"
        }(Xy(EF) ? EF : void 0),
        uF = {};
      LF.distinctId && (uF.posthogDistinctId = LF.distinctId), LF.sessionId && (uF.sessionId = LF.sessionId), LF.windowId && (uF["window.id"] = LF.windowId), ty(LF.sessionStartTimestamp) || (uF.sessionStartTimestamp = String(LF.sessionStartTimestamp)), ty(LF.lastActivityTimestamp) || (uF.lastActivityTimestamp = String(LF.lastActivityTimestamp)), LF.currentUrl && (uF["url.full"] = LF.currentUrl), LF.screenName && (uF["screen.name"] = LF.screenName), LF.appState && (uF["app.state"] = LF.appState), LF.activeFeatureFlags && LF.activeFeatureFlags.length > 0 && (uF.feature_flags = LF.activeFeatureFlags);
      const HF = vV({}, uF),
        NF = FF.attributes;
      if (NF) {
        let FF = [];
        try {
          FF = Object.keys(NF)
        } catch (LF) {
          FF = []
        }
        for (const yF of FF) {
          let FF;
          try {
            FF = NF[yF]
          } catch (LF) {
            FF = yV
          }
          Object.defineProperty(HF, yF, {
            value: FF,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const rF = {
        timeUnixNano: pF,
        observedTimeUnixNano: pF,
        severityNumber: ZF,
        severityText: UF,
        body: {
          stringValue: aZ(FF.body)
        },
        attributes: AZ(HF, yF)
      };
      return FF.trace_id && (rF.traceId = FF.trace_id), FF.span_id && (rF.spanId = FF.span_id), Ry(FF.trace_flags) || (rF.flags = FF.trace_flags), rF
    }

    function qZ(FF, LF, yF) {
      return eZ(FF, LF, yF)
    }

    function gZ(FF, LF, yF, EF) {
      return {
        resourceLogs: [{
          resource: {
            attributes: vZ(LF)
          },
          scopeLogs: [{
            scope: {
              name: yF,
              version: EF
            },
            logRecords: FF
          }]
        }]
      }
    }
    var fZ = class {
      constructor(FF) {
        this._onFire = FF, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(FF) {
        this.clear(), this._firesAt = Date.now() + FF, this._timer = AV((() => {
          this._timer = void 0, this._onFire()
        }), FF)
      }
      armNoEarlierThan(FF) {
        this._timer && Date.now() + FF <= this._firesAt || this.arm(FF)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function tZ() {
      return .75 + .5 * Math.random()
    }

    function XZ(FF, LF, yF, EF) {
      const VF = Math.min(Math.max(0, LF - 1), 6),
        UF = FF * Math.pow(2, VF);
      return Math.round((void 0 === EF ? UF : Math.min(UF, Math.max(EF, FF))) * yF)
    }
    var kZ = class {
      constructor(FF, LF, yF, EF, VF) {
        let UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          ZF = arguments.length > 6 ? arguments[6] : void 0;
        var pF;
        this._instance = FF, this._config = LF, this._logger = yF, this._getContext = EF, this._onReady = VF, this._waitForStoragePersist = UF, this._scopeName = ZF, this._flushTimer = new fZ((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new ZV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = LF.maxBufferSize, this._maxQueueSize = Math.max(null !== (pF = LF.maxQueueSize) && void 0 !== pF ? pF : LF.maxBufferSize, LF.maxBufferSize), this._flushIntervalMs = LF.flushIntervalMs, this._maxBatchRecordsPerPost = LF.maxBatchRecordsPerPost, this._rateCapWindowMs = LF.rateCapWindowMs, this._maxLogsPerInterval = LF.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(uy.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(FF, LF) {
        var yF;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == FF ? void 0 : FF.body)) return;
        const EF = this._runBeforeSend(FF);
        if (null === EF) return;
        if (!EF.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const VF = {
          record: RZ(EF, null !== (yF = null == LF ? void 0 : LF.context) && void 0 !== yF ? yF : this._getContext(), this._logger, null == LF ? void 0 : LF.occurredAtMs)
        };
        this._onReady((() => this._enqueue(VF)))
      }
      _runBeforeSend(FF) {
        const LF = this._config.beforeSend;
        if (!LF) return FF;
        const yF = Qy(LF) ? LF : [LF];
        let EF = FF;
        for (const VF of yF) try {
          const FF = VF(EF);
          if (!FF) return this._logger.info("Log was rejected in beforeSend function"), null;
          EF = FF
        } catch (FF) {
          return this._logger.error("Error in beforeSend function for log:", FF), null
        }
        return EF
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const FF = Date.now(),
          LF = FF - this._intervalWindowStart;
        return this._rateCapWindowMs > LF && LF >= 0 || (this._intervalWindowStart = FF, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var FF = this;
        return sy((function*() {
          if (!FF._instance.isDisabled) return FF._flushPromise || (FF._flushPromise = FF._flushInner().finally((() => {
            FF._flushPromise = null
          }))), FF._flushPromise
        }))()
      }
      _flushInner() {
        var FF = this;
        return sy((function*() {
          var LF;
          FF._flushTimer.clear();
          let yF = null !== (LF = FF._instance.getPersistedProperty(uy.LogsQueue)) && void 0 !== LF ? LF : [];
          if (0 === yF.length) return;
          const EF = yF.length;
          let VF = 0;
          for (; yF.length > 0 && EF > VF;) {
            var UF, ZF;
            const LF = FF._queueGeneration;
            FF._evictedSinceAdvance = 0;
            const EF = Math.min(yF.length, FF._maxBatchRecordsPerPost),
              pF = yF.slice(0, EF),
              uF = gZ(pF.map((FF => FF.record)), FF._buildResourceAttributes(), null !== (UF = FF._scopeName) && void 0 !== UF ? UF : FF._instance.getLibraryId(), FF._instance.getLibraryVersion()),
              HF = yield FF._instance._sendLogsBatch(uF);
            if (FF._queueGeneration !== LF) return;
            if ("too-large" === HF.kind && pF.length > 1) FF._maxBatchRecordsPerPost = Math.max(1, Math.floor(pF.length / 2)), FF._logger.warn(`Logs batch of size ${pF.length} was too large for the ingestion endpoint, reducing batch size to ${FF._maxBatchRecordsPerPost}`);
            else {
              if (FF._retryAfter.record(HF), FF._flushTimer.pending && FF._flushTimer.arm(Math.max(FF._flushIntervalMs, FF._retryAfter.remainingMs())), "retry-later" === HF.kind) throw HF.error;
              if ("too-large" === HF.kind ? FF._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === HF.kind && FF._config.maxBatchRecordsPerPost > FF._maxBatchRecordsPerPost && (FF._maxBatchRecordsPerPost = Math.min(FF._config.maxBatchRecordsPerPost, FF._maxBatchRecordsPerPost + 1)), yield FF._persistQueueAdvance(pF.length), yF = null !== (ZF = FF._instance.getPersistedProperty(uy.LogsQueue)) && void 0 !== ZF ? ZF : [], VF += pF.length, "fatal" === HF.kind) throw HF.error
            }
          }
        }))()
      }
      _persistQueueAdvance(FF) {
        var LF = this;
        return sy((function*() {
          var yF;
          const EF = Math.max(0, FF - LF._evictedSinceAdvance),
            VF = null !== (yF = LF._instance.getPersistedProperty(uy.LogsQueue)) && void 0 !== yF ? yF : [];
          LF._instance.setPersistedProperty(uy.LogsQueue, VF.slice(EF)), yield LF._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return qZ(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(FF) {
        var LF;
        if (this._instance.optedOut) return;
        const yF = null !== (LF = this._instance.getPersistedProperty(uy.LogsQueue)) && void 0 !== LF ? LF : [];
        this._maxQueueSize > yF.length || (yF.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), yF.push(FF), this._instance.setPersistedProperty(uy.LogsQueue, yF), this._maxBufferSize > yF.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(XZ(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const FF = this._instance.getPersistedProperty(uy.LogsQueue);
        return !!FF && FF.length > 0
      }
      shutdown(FF) {
        var LF = this;
        return sy((function*() {
          LF._flushTimer.clear();
          const yF = LF.flush().catch((() => {}));
          void 0 !== FF ? yield CV(yF, FF): yield yF
        }))()
      }
      flushWithTimeout(FF) {
        var LF = this;
        return sy((function*() {
          const yF = LF.flush();
          yield CV(yF, FF, (() => {
            yF.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (FF => {
          this._consecutiveFlushFailures++, this._flushJitter = tZ(), this._logger.error("PostHog logs flush failed:", FF)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const PZ = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function nZ(FF) {
      return String(FF) + "000000"
    }

    function IZ(FF, LF, yF, EF) {
      let VF = "";
      return EF && (VF = Object.keys(EF).sort().map((FF => `${JSON.stringify(FF)}:${JSON.stringify(EF[FF])}`)).join(",")), `${FF}\0${LF}\0${null!=yF?yF:""}\0${VF}`
    }
    var DZ = class {
      constructor(FF, LF, yF) {
        this._instance = FF, this._config = LF, this._logger = yF, this._series = new Map, this._flushTimer = new fZ((() => this.flush().catch((FF => {
          this._logger.error("Metrics flush failed:", FF)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new ZV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          yF = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: FF,
          type: "count",
          value: LF,
          unit: null == yF ? void 0 : yF.unit,
          attributes: null == yF ? void 0 : yF.attributes
        })
      }
      gauge(FF, LF, yF) {
        this._capture({
          name: FF,
          type: "gauge",
          value: LF,
          unit: null == yF ? void 0 : yF.unit,
          attributes: null == yF ? void 0 : yF.attributes
        })
      }
      histogram(FF, LF, yF) {
        this._capture({
          name: FF,
          type: "histogram",
          value: LF,
          unit: null == yF ? void 0 : yF.unit,
          attributes: null == yF ? void 0 : yF.attributes
        })
      }
      flush() {
        var FF = this;
        const LF = this._flushPromise,
          yF = function() {
            var yF = sy((function*() {
              LF && (yield LF.catch((() => {}))), yield FF._doFlush()
            }));
            return function() {
              return yF.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === yF && (this._flushPromise = null)
          }));
        return this._flushPromise = yF, yF
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const FF = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(FF)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(FF) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const LF = this._runBeforeSend(FF);
        if (null === LF) return;
        if (!LF.name || "string" != typeof LF.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof LF.value || !Number.isFinite(LF.value)) return void this._logger.warn(`Dropping metric '${LF.name}': value must be a finite number`);
        if ("count" === LF.type && 0 > LF.value) return void this._logger.warn(`Dropping count '${LF.name}': counters are monotonic, value must be >= 0`);
        let yF, EF;
        try {
          yF = LF.attributes ? vV({}, LF.attributes) : void 0, EF = IZ(LF.type, LF.name, LF.unit, yF)
        } catch (FF) {
          return void this._logger.warn(`Dropping metric '${LF.name}': attributes could not be serialized`, FF)
        }
        let VF = this._series.get(EF);
        if (!VF) {
          if (!this._admitNewSeries()) return;
          VF = {
            name: LF.name,
            type: LF.type,
            unit: LF.unit,
            attributes: yF,
            windowStartMs: Date.now()
          }, this._series.set(EF, VF)
        }
        const UF = this._typeByName.get(LF.name);
        void 0 === UF ? this._typeByName.set(LF.name, LF.type) : UF === LF.type || this._typeCollisionWarned.has(LF.name) || (this._typeCollisionWarned.add(LF.name), this._logger.warn(`Metric name '${LF.name}' is already used as a ${UF}; recording it as a ${LF.type} too will blend both series in charts. Use a distinct name.`)), this._fold(VF, LF.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(FF, LF) {
        switch (FF.type) {
          case "count":
            var yF;
            FF.total = (null !== (yF = FF.total) && void 0 !== yF ? yF : 0) + LF;
            break;
          case "gauge":
            FF.last = LF;
            break;
          case "histogram": {
            FF.hist || (FF.hist = {
              count: 0,
              sum: 0,
              min: LF,
              max: LF,
              bucketCounts: new Array(PZ.length + 1).fill(0)
            });
            const yF = FF.hist;
            yF.count += 1, yF.sum += LF, yF.min = Math.min(yF.min, LF), yF.max = Math.max(yF.max, LF), yF.bucketCounts[function(FF, LF) {
              for (let yF = 0; LF.length > yF; yF++)
                if (LF[yF] >= FF) return yF;
              return LF.length
            }(LF, PZ)] += 1;
            break
          }
        }
      }
      _runBeforeSend(FF) {
        const LF = this._config.beforeSend;
        if (!LF) return FF;
        const yF = Qy(LF) ? LF : [LF];
        let EF = FF;
        for (const VF of yF) try {
          const FF = VF(EF);
          if (!FF) return this._logger.info("Metric was rejected in beforeSend function"), null;
          EF = FF
        } catch (FF) {
          return this._logger.error("Error in beforeSend function for metric:", FF), null
        }
        return EF
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(XZ(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var FF = this;
        return sy((function*() {
          if (FF._flushTimer.clear(), 0 === FF._series.size) return;
          const LF = FF._series;
          FF._series = new Map, FF._seriesCapWarned = !1, FF._typeByName = new Map, FF._typeCollisionWarned = new Set;
          const yF = FF._generation,
            EF = yield FF._instance._sendMetricsBatch(FF._buildPayload(LF));
          if (yF === FF._generation) switch (FF._retryAfter.record(EF), "retry-later" === EF.kind ? (FF._consecutiveFlushFailures++, FF._flushJitter = tZ()) : (FF._consecutiveFlushFailures = 0, FF._flushJitter = 1), FF._flushTimer.pending && FF._flushTimer.arm(FF._nextFlushDelay()), EF.kind) {
            case "ok":
              return;
            case "retry-later":
              return FF._mergeWindowBack(LF), void FF._flushTimer.armNoEarlierThan(FF._nextFlushDelay());
            case "too-large":
              return void FF._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void FF._logger.error("Failed to send metrics batch:", EF.error)
          }
        }))()
      }
      _buildPayload(FF) {
        return LF = this._buildMetrics(FF), yF = function(FF, LF, yF) {
          return eZ(FF, LF, yF)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), EF = this._instance.getLibraryId(), VF = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: vZ(yF)
            },
            scopeMetrics: [{
              scope: {
                name: EF,
                version: VF
              },
              metrics: LF
            }]
          }]
        };
        var LF, yF, EF, VF
      }
      _buildMetrics(FF) {
        const LF = nZ(Date.now()),
          yF = new Map;
        for (const ZF of FF.values()) {
          var EF;
          const FF = IZ(ZF.type, ZF.name, ZF.unit, void 0);
          let pF = yF.get(FF);
          pF || (pF = vV({
            name: ZF.name
          }, ZF.unit && {
            unit: ZF.unit
          }), "count" === ZF.type ? pF.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === ZF.type ? pF.gauge = {
            dataPoints: []
          } : pF.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, yF.set(FF, pF));
          const uF = AZ(null !== (EF = ZF.attributes) && void 0 !== EF ? EF : {}, this._logger),
            HF = nZ(ZF.windowStartMs);
          if ("count" === ZF.type) {
            var VF;
            const FF = {
              attributes: uF,
              startTimeUnixNano: HF,
              timeUnixNano: LF,
              asDouble: null !== (VF = ZF.total) && void 0 !== VF ? VF : 0
            };
            pF.sum.dataPoints.push(FF)
          } else if ("gauge" === ZF.type) {
            var UF;
            const FF = {
              attributes: uF,
              timeUnixNano: LF,
              asDouble: null !== (UF = ZF.last) && void 0 !== UF ? UF : 0
            };
            pF.gauge.dataPoints.push(FF)
          } else ZF.hist && pF.histogram.dataPoints.push({
            attributes: uF,
            startTimeUnixNano: HF,
            timeUnixNano: LF,
            count: ZF.hist.count,
            sum: ZF.hist.sum,
            min: ZF.hist.min,
            max: ZF.hist.max,
            bucketCounts: ZF.hist.bucketCounts,
            explicitBounds: PZ
          })
        }
        return Array.from(yF.values())
      }
      _mergeWindowBack(FF) {
        for (const [EF, VF] of FF) {
          const FF = this._series.get(EF);
          if (FF) switch (FF.windowStartMs = Math.min(FF.windowStartMs, VF.windowStartMs), FF.type) {
            case "count":
              var LF, yF;
              FF.total = (null !== (LF = FF.total) && void 0 !== LF ? LF : 0) + (null !== (yF = VF.total) && void 0 !== yF ? yF : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (VF.hist)
                if (FF.hist) {
                  FF.hist.count += VF.hist.count, FF.hist.sum += VF.hist.sum, FF.hist.min = Math.min(FF.hist.min, VF.hist.min), FF.hist.max = Math.max(FF.hist.max, VF.hist.max);
                  for (let LF = 0; FF.hist.bucketCounts.length > LF; LF++) FF.hist.bucketCounts[LF] += VF.hist.bucketCounts[LF]
                } else FF.hist = VF.hist
          } else this._admitNewSeries() && this._series.set(EF, VF)
        }
      }
    };
    const WZ = function(FF) {
        let {
          debugEnabled: LF
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = {
          _log(yF) {
            let EF;
            try {
              EF = typeof window > "u" ? void 0 : window
            } catch (FF) {
              return
            }
            for (var UF = arguments.length, ZF = new Array(UF > 1 ? UF - 1 : 0), pF = 1; pF < UF; pF++) ZF[pF - 1] = arguments[pF];
            EF && (VF.DEBUG || EF.POSTHOG_DEBUG || LF) && !Ry(EF.console) && EF.console && ("__rrweb_original__" in EF.console[yF] ? EF.console[yF].__rrweb_original__ : EF.console[yF])(FF, ...ZF)
          },
          debug() {
            for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
            yF._log("debug", ...LF)
          },
          info() {
            for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
            yF._log("log", ...LF)
          },
          warn() {
            for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
            yF._log("warn", ...LF)
          },
          error() {
            for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
            yF._log("error", ...LF)
          },
          critical() {
            for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
            console.error(FF, ...yF)
          },
          uninitializedWarning(FF) {
            yF.error(`You must initialize PostHog before calling ${FF}`)
          },
          createLogger: (LF, yF) => WZ(`${FF} ${LF}`, yF)
        };
        return yF
      },
      KZ = WZ("[PostHog.js]"),
      cZ = KZ.createLogger;

    function mZ(FF, LF) {
      Qy(FF) && FF.forEach(LF)
    }

    function hZ(FF, LF) {
      if (!ty(FF))
        if (Qy(FF)) FF.forEach(LF);
        else if ((FF => FF instanceof FormData)(FF)) FF.forEach(((FF, yF) => LF(FF, yF)));
      else
        for (const yF in FF) by.call(FF, yF) && LF(FF[yF], yF)
    }
    const zZ = function(FF) {
      for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
      for (const VF of yF)
        for (const LF in VF) void 0 !== VF[LF] && (FF[LF] = VF[LF]);
      return FF
    };

    function BZ(FF) {
      const LF = Object.keys(FF);
      let yF = LF.length;
      const EF = new Array(yF);
      for (; yF--;) EF[yF] = [LF[yF], FF[LF[yF]]];
      return EF
    }
    const oZ = function(FF) {
        return function() {
          try {
            for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
            return FF.apply(this, yF)
          } catch (FF) {
            KZ.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), KZ.critical(FF)
          }
        }
      },
      sZ = function(FF) {
        const LF = {};
        return hZ(FF, (function(FF, yF) {
          (qy(FF) && FF.length > 0 || Xy(FF)) && (LF[yF] = FF)
        })), LF
      };

    function SZ(FF) {
      const LF = vV({}, FF);
      for (const yF of ["name", "message", "stack", "cause", "errors"]) try {
        yF in FF && (LF[yF] = FF[yF])
      } catch (FF) {}
      return LF
    }
    const lZ = ["herokuapp.com", "vercel.app", "netlify.app"];

    function OZ(FF) {
      const LF = null == FF ? void 0 : FF.hostname;
      if (!qy(LF)) return !1;
      const yF = LF.split(".").slice(-2).join(".");
      for (const EF of lZ)
        if (yF === EF) return !1;
      return !0
    }

    function jZ(FF, LF, yF, EF) {
      const {
        capture: VF = !1,
        passive: UF = !0
      } = null != EF ? EF : {};
      null == FF || FF.addEventListener(LF, yF, {
        capture: VF,
        passive: UF
      })
    }

    function YZ(FF) {
      return "ph_toolbar_internal" === FF.name
    }
    const xZ = FF => {
      if (dL) {
        try {
          const LF = FF + "=",
            yF = dL.cookie.split(";").filter((FF => FF.length));
          for (let FF = 0; yF.length > FF; FF++) {
            let EF = yF[FF];
            for (;
              " " == EF.charAt(0);) EF = EF.substring(1, EF.length);
            if (0 === EF.indexOf(LF)) return decodeURIComponent(EF.substring(LF.length, EF.length))
          }
        } catch (FF) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(FF) {
      return 0 > FF ? Math.ceil(FF) : Math.floor(FF)
    }), Number.isInteger || (Number.isInteger = function(FF) {
      return Xy(FF) && isFinite(FF) && Math.floor(FF) === FF
    });
    var TZ = class FF {
        constructor(FF) {
          if (this.bytes = FF, 16 !== FF.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(LF, yF, EF, VF) {
          if (!Number.isInteger(LF) || !Number.isInteger(yF) || !Number.isInteger(EF) || !Number.isInteger(VF) || 0 > LF || 0 > yF || 0 > EF || 0 > VF || LF > 0xffffffffffff || yF > 4095 || EF > 1073741823 || VF > 4294967295) throw new RangeError("invalid field value");
          const UF = new Uint8Array(16);
          return UF[0] = LF / Math.pow(2, 40), UF[1] = LF / Math.pow(2, 32), UF[2] = LF / Math.pow(2, 24), UF[3] = LF / Math.pow(2, 16), UF[4] = LF / 256, UF[5] = LF, UF[6] = 112 | yF >>> 8, UF[7] = yF, UF[8] = 128 | EF >>> 24, UF[9] = EF >>> 16, UF[10] = EF >>> 8, UF[11] = EF, UF[12] = VF >>> 24, UF[13] = VF >>> 16, UF[14] = VF >>> 8, UF[15] = VF, new FF(UF)
        }
        toString() {
          let FF = "";
          for (let LF = 0; this.bytes.length > LF; LF++) FF = FF + (this.bytes[LF] >>> 4).toString(16) + (15 & this.bytes[LF]).toString(16), 3 !== LF && 5 !== LF && 7 !== LF && 9 !== LF || (FF += "-");
          if (36 !== FF.length) throw new Error("Invalid UUIDv7 was generated");
          return FF
        }
        clone() {
          return new FF(this.bytes.slice(0))
        }
        equals(FF) {
          return 0 === this.compareTo(FF)
        }
        compareTo(FF) {
          for (let LF = 0; 16 > LF; LF++) {
            const yF = this.bytes[LF] - FF.bytes[LF];
            if (0 !== yF) return Math.sign(yF)
          }
          return 0
        }
      },
      iZ = class {
        generate() {
          const FF = this.generateOrAbort();
          if (!Ry(FF)) return FF;
          {
            this._timestamp = 0;
            const FF = this.generateOrAbort();
            if (Ry(FF)) throw new Error("Could not generate UUID after timestamp reset");
            return FF
          }
        }
        generateOrAbort() {
          const FF = (() => {
            const FF = Date.now();
            return Xy(FF) && isFinite(FF) ? Math.min(Math.max(Math.floor(FF), 0), 0xffffffffffff) : 0
          })();
          if (FF > this._timestamp) this._timestamp = FF, this._resetCounter();
          else {
            if (this._timestamp >= FF + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return TZ.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Fp
        }
      };
    let dZ = FF => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let LF = 0; FF.length > LF; LF++) FF[LF] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return FF
    };
    xL && !Ry(xL.crypto) && crypto.getRandomValues && (dZ = FF => crypto.getRandomValues(FF));
    var Fp = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (dZ(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Lp;
    const yp = () => Ep().toString(),
      Ep = () => (Lp || (Lp = new iZ)).generate();
    let Vp = "";
    const Up = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Zp = null;
    const pp = {
      _is_supported() {
        if (!fy(Zp)) return Zp;
        if (Zp = !1, dL) try {
          const FF = `__ph_cookie_support_${yp()}`;
          pp._set(FF, "xyz"), Zp = '"xyz"' === xZ(FF), pp._remove(FF)
        } catch (EF) {
          Zp = !1
        }
        return Zp
      },
      _error(FF) {
        KZ.error("cookieStore error: " + FF)
      },
      _get: xZ,
      _parse(FF) {
        let LF;
        try {
          LF = JSON.parse(pp._get(FF)) || {}
        } catch (FF) {}
        return LF
      },
      _set(FF, LF, yF, EF, VF) {
        if (!dL) return !1;
        try {
          let UF = "",
            ZF = "";
          const pF = function(FF, LF) {
            if (LF) {
              let LF = function(FF) {
                let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dL;
                if (Vp) return Vp;
                if (!LF) return "";
                if (["localhost", "127.0.0.1"].includes(FF)) return "";
                const yF = FF.split(".");
                let EF = Math.min(yF.length, 8);
                const VF = "dmn_chk_" + yp();
                for (; !Vp && EF--;) {
                  const FF = yF.slice(EF).join("."),
                    UF = VF + "=1;domain=." + FF + ";path=/";
                  LF.cookie = UF + ";max-age=3", LF.cookie.includes(VF) && (LF.cookie = UF + ";max-age=0", Vp = FF)
                }
                return Vp
              }(FF);
              if (!LF) {
                const yF = (FF => {
                  const LF = FF.match(Up);
                  return LF ? LF[0] : ""
                })(FF);
                yF !== LF && KZ.info("Warning: cookie subdomain discovery mismatch", yF, LF), LF = yF
              }
              return LF ? "; domain=." + LF : ""
            }
            return ""
          }(dL.location.hostname, EF);
          if (yF) {
            const FF = new Date;
            FF.setTime(FF.getTime() + 864e5 * yF), UF = "; expires=" + FF.toUTCString()
          }
          VF && (ZF = "; secure");
          const uF = FF + "=" + encodeURIComponent(JSON.stringify(LF)) + UF + "; SameSite=Lax; path=/" + pF + ZF;
          return uF.length > 3686.4 && KZ.warn("cookieStore warning: large cookie, len=" + uF.length), dL.cookie = uF, !0
        } catch (FF) {
          return !1
        }
      },
      _remove(FF, LF) {
        if ((null == dL ? void 0 : dL.cookie) && (!LF || !fy(xZ(FF)))) try {
          pp._set(FF, "", -1, LF)
        } catch (FF) {
          return
        }
      }
    };
    let Hp = null;
    const Np = {
        _is_supported() {
          if (!fy(Hp)) return Hp;
          let FF = !0;
          if (Ry(xL)) FF = !1;
          else try {
            const LF = "__mplssupport__";
            Np._set(LF, "xyz"), '"xyz"' !== Np._get(LF) && (FF = !1), Np._remove(LF)
          } catch (VF) {
            FF = !1
          }
          return FF || KZ.error("localStorage unsupported; falling back to cookie store"), Hp = FF, FF
        },
        _error(FF) {
          KZ.error("localStorage error: " + FF)
        },
        _get(FF) {
          try {
            return null == xL ? void 0 : xL.localStorage.getItem(FF)
          } catch (FF) {
            Np._error(FF)
          }
          return null
        },
        _parse(FF) {
          try {
            return JSON.parse(Np._get(FF)) || {}
          } catch (FF) {}
          return null
        },
        _set(FF, LF) {
          try {
            return null == xL || xL.localStorage.setItem(FF, JSON.stringify(LF)), !0
          } catch (FF) {
            Np._error(FF)
          }
          return !1
        },
        _remove(FF) {
          try {
            null == xL || xL.localStorage.removeItem(FF)
          } catch (FF) {
            Np._error(FF)
          }
        }
      },
      rp = [GF, pF, CF, uF, vF, rF, NF, HF, eF],
      Ap = [qF, RF, iF, dF, qL, RL, kF, vL],
      Cp = FF => FF + "_cpm",
      Jp = ["__proto__", "constructor", "prototype"],
      Gp = FF => {
        if (!wy(FF)) return {};
        const LF = {};
        return Object.keys(FF).forEach((yF => {
          -1 === Jp.indexOf(yF) && (LF[yF] = FF[yF])
        })), LF
      },
      ep = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const yF = {};
        return [...Ap, ...LF].forEach((LF => {
          const EF = FF[LF];
          Ry(EF) || fy(EF) || "" === EF || (yF[LF] = EF)
        })), yF
      },
      bp = FF => {
        let LF = 5381,
          yF = 2166136261;
        for (let EF = 0; FF.length > EF; EF++) {
          const VF = FF.charCodeAt(EF);
          LF = 33 * LF ^ VF, yF = Math.imul(yF ^ VF, 16777619)
        }
        return FF.length.toString(36) + "." + (LF >>> 0).toString(36) + "." + (yF >>> 0).toString(36)
      },
      vp = (FF, LF) => ({
        p: LF,
        f: bp(JSON.stringify(FF))
      }),
      Qp = (FF, LF) => {
        if (!LF) return {
          properties: [],
          isValid: !1
        };
        try {
          const yF = pp._parse(Cp(FF)),
            EF = (null == yF ? void 0 : yF.f) === bp(LF) && Qy(yF.p);
          return {
            properties: EF ? yF.p : [],
            isValid: EF
          }
        } catch (FF) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Mp = (FF, LF) => LF + "|" + (pp._get(Cp(FF)) || ""),
      wp = {},
      ap = {
        _is_supported: () => !0,
        _error(FF) {
          KZ.error("memoryStorage error: " + FF)
        },
        _get: FF => FF in wp ? wp[FF] : null,
        _parse: FF => FF in wp ? wp[FF] : null,
        _set: (FF, LF) => (wp[FF] = LF, !0),
        _remove(FF) {
          delete wp[FF]
        }
      };
    let Rp = null;
    const qp = {
      _is_supported() {
        if (!fy(Rp)) return Rp;
        if (Rp = !0, Ry(xL)) Rp = !1;
        else try {
          const FF = "__support__";
          qp._set(FF, "xyz"), '"xyz"' !== qp._get(FF) && (Rp = !1), qp._remove(FF)
        } catch (EF) {
          Rp = !1
        }
        return Rp
      },
      _error(FF) {
        KZ.error("sessionStorage error: ", FF)
      },
      _get(FF) {
        try {
          return null == xL ? void 0 : xL.sessionStorage.getItem(FF)
        } catch (FF) {
          qp._error(FF)
        }
        return null
      },
      _parse(FF) {
        try {
          return JSON.parse(qp._get(FF)) || null
        } catch (FF) {}
        return null
      },
      _set(FF, LF) {
        try {
          return null == xL || xL.sessionStorage.setItem(FF, JSON.stringify(LF)), !0
        } catch (FF) {
          qp._error(FF)
        }
        return !1
      },
      _remove(FF) {
        try {
          null == xL || xL.sessionStorage.removeItem(FF)
        } catch (FF) {
          qp._error(FF)
        }
      }
    };
    var gp = class {
      constructor(FF) {
        this._instance = FF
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
      optInOut(FF) {
        this.pEF._set(this._storageKey, FF ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.pEF._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: FF,
          opt_out_capturing_cookie_prefix: LF,
          consent_persistence_name: yF
        } = this._instance.config;
        return yF || (LF ? LF + FF : "__ph_opt_in_out_" + FF)
      }
      get _storedConsent() {
        const FF = this.pEF._get(this._storageKey);
        return zy(FF) ? 1 : Ay(By, FF) ? 0 : -1
      }
      get pEF() {
        const FF = this._config.opt_out_capturing_persistence_type,
          LF = "localStorage" === FF ? Np : pp,
          yF = LF._is_supported() ? LF : ap;
        if (!this._persistentStore || this._persistentStore !== yF) {
          this._persistentStore = yF;
          const LF = "localStorage" === FF ? pp : Np;
          LF._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(zy(LF._get(this._storageKey))), LF._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == iL ? void 0 : iL.doNotTrack, null == iL ? void 0 : iL.msDoNotTrack, py.doNotTrack, null == iL ? void 0 : iL.globalPrivacyControl].some((FF => zy(FF)))
      }
    };

    function fp(FF, LF) {
      var yF;
      const EF = null == FF || null === (yF = FF.config) || void 0 === yF ? void 0 : yF.get_current_url;
      if (!My(EF)) return LF;
      try {
        const FF = EF(LF);
        return qy(FF) && FF ? FF : LF
      } catch (FF) {
        return KZ.error("Error in get_current_url, falling back to window.location.href", FF), LF
      }
    }

    function tp(FF) {
      var LF;
      return FF instanceof Element && ("__POSTHOG_TOOLBAR__" === FF.id || !!(null === (LF = FF.closest) || void 0 === LF ? void 0 : LF.call(FF, ".toolbar-global-fade-container")))
    }

    function Xp(FF) {
      return !!FF && 1 === FF.nodeType
    }

    function kp(FF, LF) {
      return !!FF && !!FF.tagName && FF.tagName.toLowerCase() === LF.toLowerCase()
    }

    function Pp(FF) {
      return !!FF && 3 === FF.nodeType
    }

    function np(FF) {
      return !!FF && 11 === FF.nodeType && Xp(FF.host)
    }

    function Ip(FF) {
      return FF ? Cy(FF).split(/\s+/) : []
    }

    function Dp(FF, LF) {
      const yF = function(FF) {
        var LF;
        const yF = null == xL || null === (LF = xL.location) || void 0 === LF ? void 0 : LF.href;
        return Ry(yF) ? void 0 : fp(FF, yF)
      }(LF);
      return !!(yF && FF && FF.some((FF => yF.match(FF))))
    }

    function Wp(FF) {
      let LF = "";
      switch (typeof FF.className) {
        case "string":
          LF = FF.className;
          break;
        case "object":
          LF = (FF.className && "baseVal" in FF.className ? FF.className.baseVal : null) || FF.getAttribute("class") || "";
          break;
        default:
          LF = ""
      }
      return Ip(LF)
    }

    function Kp(FF) {
      return ty(FF) ? null : Cy(FF).split(/(\s+)/).filter((FF => Cu(FF))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function cp(FF) {
      let LF = "";
      return Vu(FF) && !Uu(FF) && FF.childNodes && FF.childNodes.length && hZ(FF.childNodes, (function(FF) {
        var yF;
        Pp(FF) && FF.textContent && (LF += null !== (yF = Kp(FF.textContent)) && void 0 !== yF ? yF : "")
      })), Cy(LF)
    }

    function mp(FF) {
      var LF;
      return Ry(FF.target) ? FF.srcElement || null : (null === (LF = FF.target) || void 0 === LF ? void 0 : LF.shadowRoot) ? FF.composedPath()[0] || null : FF.target || null
    }
    const hp = ["a", "button", "form", "input", "select", "textarea", "label"];

    function zp(FF, LF) {
      const yF = FF.matches || FF.matchesSelector || FF.msMatchesSelector || FF.mozMatchesSelector || FF.webkitMatchesSelector || FF.oMatchesSelector;
      try {
        return !!yF && yF.call(FF, LF)
      } catch (FF) {
        return !1
      }
    }

    function Bp(FF, LF) {
      if (Ry(LF)) return !0;
      for (const yF of FF)
        if (LF.some((FF => zp(yF, FF)))) return !0;
      return !1
    }

    function op(FF) {
      const LF = FF.parentNode;
      return !(!LF || !Xp(LF)) && LF
    }
    const sp = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Sp = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      lp = [...Sp, "+", "-", "\u2212", "\u2013"],
      Op = lp.length + 10,
      jp = ["button", "a", "input", "select", "textarea", "label"],
      Yp = ["button", "link", "tab", "menuitem", "option"],
      xp = (FF, LF) => /[a-z0-9]/i.test(LF) ? Ay(lp, LF) ? new RegExp(`\\b${LF}\\b`).test(FF) : FF.includes(LF) : FF === LF,
      Tp = FF => Ay(jp, FF.tagName.toLowerCase()) || Ay(Yp, (FF.getAttribute("role") || "").toLowerCase());

    function ip(FF) {
      let LF = "",
        yF = "";
      const EF = FF => {
        Xp(FF) && Vu(FF) && !Uu(FF) && (LF += ` ${cp(FF)}`, yF = yF || FF.getAttribute("aria-label") || "", hZ(FF.childNodes, EF))
      };
      EF(FF), LF = Cy(LF.replace(/\s+/g, " "));
      const VF = (Cu(LF) ? LF : "").toLowerCase(),
        UF = FF.getAttribute("aria-label") || (VF ? "" : yF);
      return {
        safeText: VF,
        ariaLabel: Cy(UF).toLowerCase()
      }
    }
    const dp = [".ph-no-rageclick", ".ph-no-capture"],
      Fu = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Lu(FF, LF) {
      if (!xL || yu(FF)) return !1;
      let yF, EF, VF;
      var UF, ZF;
      if (Py(LF) ? (yF = !!LF && dp, EF = void 0, VF = !1) : (yF = null !== (UF = null == LF ? void 0 : LF.css_selector_ignorelist) && void 0 !== UF ? UF : dp, EF = null == LF ? void 0 : LF.content_ignorelist, VF = null !== (ZF = null == LF ? void 0 : LF.ignore_text_selection) && void 0 !== ZF && ZF), !1 === yF) return !1;
      if (VF && function(FF) {
          return !(!FF || !Xp(FF)) && (!!kp(FF, "textarea") || (kp(FF, "input") ? Ay(Fu, (FF.getAttribute("type") || "").toLowerCase()) : function(FF) {
            var LF;
            if (FF.isContentEditable) return !0;
            const yF = null === (LF = FF.getAttribute) || void 0 === LF ? void 0 : LF.call(FF, "contenteditable");
            return "true" === yF || "" === yF
          }(FF)))
        }(FF)) return !1;
      const {
        targetElementList: pF
      } = Eu(FF, !1);
      return !(EF && function(FF, LF) {
        let yF, {
          safeText: EF,
          ariaLabel: VF
        } = LF;
        if (!0 === FF) yF = Sp;
        else {
          if (!Qy(FF)) return !1;
          if (FF.length > Op) return KZ.error(`[PostHog] content_ignorelist array cannot exceed ${Op} items. Use css_selector_ignorelist for more complex matching.`), !1;
          yF = FF.map((FF => FF.toLowerCase()))
        }
        return yF.some((FF => xp(EF, FF) || xp(VF, FF)))
      }(EF, function(FF, LF) {
        for (const yF of LF)
          if (Tp(yF)) return ip(yF);
        for (const yF of LF) {
          try {
            if ("pointer" !== (null == xL ? void 0 : xL.getComputedStyle(yF).getPropertyValue("cursor"))) break
          } catch (FF) {
            break
          }
          const LF = ip(yF);
          if (LF.safeText || LF.ariaLabel) return LF
        }
        return ip(FF)
      }(FF, pF)) || Bp(pF, yF))
    }
    const yu = FF => !FF || kp(FF, "html") || !Xp(FF),
      Eu = (FF, LF) => {
        if (!xL || yu(FF)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let yF = !1;
        const EF = [FF];
        let VF = FF;
        for (; VF.parentNode && !kp(VF, "body");) {
          if (np(VF.parentNode)) {
            EF.push(VF.parentNode.host), VF = VF.parentNode.host;
            continue
          }
          const UF = op(VF);
          if (!UF) break;
          if (LF || hp.indexOf(UF.tagName.toLowerCase()) > -1) yF = !0;
          else try {
            const FF = xL.getComputedStyle(UF);
            FF && "pointer" === FF.getPropertyValue("cursor") && (yF = !0)
          } catch (FF) {}
          EF.push(UF), VF = UF
        }
        return {
          parentIsUsefulElement: yF,
          targetElementList: EF
        }
      };

    function Vu(FF) {
      const LF = new Set;
      let yF = 0;
      for (let UF = FF; UF.parentNode && !kp(UF, "body"); UF = UF.parentNode) {
        if (yF++ >= 1e3 || LF.has(UF)) return !1;
        LF.add(UF);
        const FF = Wp(UF);
        if (Ay(FF, "ph-sensitive") || Ay(FF, "ph-no-capture")) return !1
      }
      if (Ay(Wp(FF), "ph-include")) return !0;
      const EF = FF.type || "";
      if (qy(EF)) switch (EF.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const VF = FF.name || FF.id || "";
      return !qy(VF) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(VF.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Uu(FF) {
      return !!(kp(FF, "input") && !["button", "checkbox", "submit", "reset"].includes(FF.type) || kp(FF, "select") || kp(FF, "textarea") || "true" === FF.getAttribute("contenteditable"))
    }
    const Zu = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      pu = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      uu = [16, 15, 14, 13],
      Hu = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Nu = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      ru = /[0-9A-Za-z_]/;

    function Au(FF) {
      let LF = 0,
        yF = !1;
      for (let EF = FF.length - 1; EF >= 0; EF--) {
        let VF = FF.charCodeAt(EF) - 48;
        yF && (VF *= 2, VF > 9 && (VF -= 9)), LF += VF, yF = !yF
      }
      return LF % 10 == 0
    }

    function Cu(FF) {
      let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ty(FF)) return !1;
      if (qy(FF)) {
        if (FF = Cy(FF), LF ? Zu.test((FF || "").replace(/[- ]/g, "")) : function(FF) {
            let LF;
            for (pu.lastIndex = 0; LF = pu.exec(FF);) {
              const FF = LF[2];
              if (!FF) continue;
              const yF = FF.replace(/[- ]/g, "");
              for (let LF = 0; yF.length > LF; LF++)
                for (const FF of uu) {
                  const EF = LF + FF;
                  if (yF.length >= EF) {
                    const FF = yF.slice(LF, EF);
                    if (Zu.test(FF) && Au(FF)) return !0
                  }
                }
            }
            return !1
          }(FF)) return !1;
        if (LF ? Hu.test(FF) : function(FF) {
            let LF;
            for (Nu.lastIndex = 0; LF = Nu.exec(FF);) {
              const FF = LF[1],
                yF = LF[3];
              if (!(FF && yF && ru.test(FF) && ru.test(yF))) return !0
            }
            return !1
          }(FF)) return !1
      }
      return !0
    }

    function Ju(FF) {
      let LF = cp(FF);
      return LF = `${LF} ${Gu(FF)}`.trim(), Cu(LF) ? LF : ""
    }

    function Gu(FF) {
      let LF = "";
      return FF && FF.childNodes && FF.childNodes.length && hZ(FF.childNodes, (function(FF) {
        var yF;
        if (FF && "span" === (null === (yF = FF.tagName) || void 0 === yF ? void 0 : yF.toLowerCase())) try {
          const yF = cp(FF);
          LF = `${LF} ${yF}`.trim(), FF.childNodes && FF.childNodes.length && (LF = `${LF} ${Gu(FF)}`.trim())
        } catch (FF) {
          KZ.error("[AutoCapture]", FF)
        }
      })), LF
    }

    function eu(FF) {
      return FF.replace(/"|\\"/g, '\\"')
    }

    function bu(FF) {
      const LF = FF.attr__class;
      if (LF) return Qy(LF) ? LF : Ip(LF)
    }
    const vu = cZ("[Dead Clicks]"),
      Qu = () => !0,
      Mu = FF => {
        var LF;
        const yF = !!(null === (LF = FF.instance.persistence) || void 0 === LF ? void 0 : LF.get_property(zF)),
          EF = FF.instance.config.capture_dead_clicks;
        return Py(EF) ? EF : !!wy(EF) || yF
      };
    var wu = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(FF, LF, yF) {
        this.instance = FF, this.isEnabled = LF, this.onCapture = yF, this.startIfEnabledOrStop()
      }
      onRemoteConfig(FF) {
        if (!FF.ok) return;
        const LF = FF.config;
        "captureDeadClicks" in LF && (this.instance.persistence && this.instance.persistence.register({
          [zF]: LF.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(FF) {
        var LF, yF, EF;
        (null === (LF = py.__PosthogExtensions__) || void 0 === LF ? void 0 : LF.initDeadClicksAutocapture) ? FF(): null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (EF = yF.loadExternalDependency) || void 0 === EF || EF.call(yF, this.instance, "dead-clicks-autocapture", (LF => {
          LF ? vu.error("failed to load script", LF) : FF()
        }))
      }
      _start() {
        var FF;
        if (dL) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (FF = py.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.initDeadClicksAutocapture)) {
            const FF = wy(this.instance.config.capture_dead_clicks) ? vV({}, this.instance.config.capture_dead_clicks) : {};
            FF.__onCapture = this.onCapture, this.onCapture && (FF.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = py.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, FF), this._lazyLoadedDeadClicksAutocapture.start(dL), vu.info("starting...")
          }
        } else vu.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, vu.info("stopping..."))
      }
    };
    const au = cZ("[SegmentIntegration]");

    function Ru(FF, LF) {
      let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const EF = FF.config.segment;
      if (!EF) return LF();
      const {
        analytics: VF,
        filterProperties: UF
      } = (FF => My(FF.register))(ZF = EF) ? {
        analytics: ZF
      } : ZF;
      var ZF;
      ! function(FF, LF, yF, EF) {
        const VF = LF => {
            const VF = () => LF.anonymousId() || yp();
            FF.config.get_device_id = VF, EF && LF.id() && (FF.register({
              distinct_id: LF.id(),
              $device_id: VF()
            }), FF.persistence.set_property(vL, oL)), yF(EF ? void 0 : LF.anonymousId() || void 0)
          },
          UF = LF.user();
        "then" in UF && My(UF.then) ? UF.then(VF) : VF(UF)
      }(FF, VF, (yF => {
        VF.register(function(FF, LF) {
          let {
            filterProperties: yF
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || au.warn("This browser does not have Promise support, and can not use the segment integration");
          const EF = (EF, VF) => {
            if (!VF) return EF;
            const UF = !!LF && EF.event.anonymousId === LF && !EF.event.userId;
            UF || EF.event.userId || EF.event.anonymousId === FF.get_distinct_id() || (au.info("No userId set, resetting PostHog"), FF.reset()), UF || (LF = void 0), EF.event.userId && EF.event.userId !== FF.get_distinct_id() && (au.info("UserId set, identifying with PostHog"), FF.identify(EF.event.userId));
            let ZF = FF.calculateEventProperties(VF, EF.event.properties);
            if (!ty(yF)) {
              const FF = EF.event.properties || {},
                LF = {};
              for (const yF of Object.keys(ZF)) by.call(FF, yF) || (LF[yF] = ZF[yF]);
              const VF = ((FF, LF) => {
                const yF = Qy(FF) ? FF : [FF];
                let EF = vV({}, LF);
                for (const VF of yF) try {
                  if (EF = VF(EF), ty(EF)) return null
                } catch (FF) {
                  return au.error("Error in Segment filterProperties:", FF), null
                }
                return EF
              })(yF, LF);
              if (ty(VF)) return EF;
              ZF = VF
            }
            return EF.event.properties = Object.assign({}, ZF, EF.event.properties), EF
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: FF => EF(FF, FF.event.event),
            page: FF => EF(FF, lL),
            identify: FF => EF(FF, jL),
            screen: FF => EF(FF, "$screen")
          }
        }(FF, yF, {
          filterProperties: UF
        })).then((() => {
          LF()
        }), (FF => {
          au.error("Failed to register the Segment integration", FF), LF()
        }))
      }), yF)
    }
    const qu = "posthog-js";

    function gu(FF) {
      let {
        organization: LF,
        projectId: yF,
        prefix: EF,
        severityAllowList: VF = ["error"],
        sendExceptionsToPostHog: UF = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return ZF => {
        var pF, uF, HF, NF, rF;
        if ("*" !== VF && !VF.includes(ZF.level) || !FF.__loaded) return ZF;
        ZF.tags || (ZF.tags = {});
        const AF = FF.requestRouter.endpointFor("ui", `/project/${FF.config.token}/person/${FF.get_distinct_id()}`);
        ZF.tags["PostHog Person URL"] = AF, FF.sessionRecordingStarted() && (ZF.tags["PostHog Recording URL"] = FF.get_session_replay_url({
          withTimestamp: !0
        }));
        const CF = (null === (pF = ZF.exception) || void 0 === pF ? void 0 : pF.values) || [],
          JF = CF.map((FF => vV(vV({}, FF), {}, {
            stacktrace: FF.stacktrace ? vV(vV({}, FF.stacktrace), {}, {
              type: "raw",
              frames: (FF.stacktrace.frames || []).map((FF => vV(vV({}, FF), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          GF = {
            $exception_message: (null === (uF = CF[0]) || void 0 === uF ? void 0 : uF.value) || ZF.message,
            $exception_type: null === (HF = CF[0]) || void 0 === HF ? void 0 : HF.type,
            $exception_level: ZF.level,
            $exception_list: JF,
            $sentry_event_id: ZF.event_id,
            $sentry_exception: ZF.exception,
            $sentry_exception_message: (null === (NF = CF[0]) || void 0 === NF ? void 0 : NF.value) || ZF.message,
            $sentry_exception_type: null === (rF = CF[0]) || void 0 === rF ? void 0 : rF.type,
            $sentry_tags: ZF.tags
          };
        var eF;
        return LF && yF && (GF.$sentry_url = (EF || "https://sentry.io/organizations/") + LF + "/issues/?project=" + yF + "&query=" + ZF.event_id), UF && (null === (eF = FF.exceptions) || void 0 === eF || eF.sendExceptionEvent(GF)), ZF
      }
    }
    var fu = class {
        constructor(FF, LF, yF, EF, VF, UF) {
          this.name = qu, this.setupOnce = function(ZF) {
            ZF(gu(FF, {
              organization: LF,
              projectId: yF,
              prefix: EF,
              severityAllowList: VF,
              sendExceptionsToPostHog: null == UF || UF
            }))
          }
        }
      },
      tu = class {
        constructor(FF) {
          this._onSessionIdChange = (FF, LF, yF) => {
            yF && (yF.noSessionId || yF.activityTimeout || yF.sessionPastMaximumLength || yF.crossTabAdoption) && (KZ.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: FF,
              changeReason: yF
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = FF, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var FF;
          this._unsubscribeSessionId = null === (FF = this._instance.sessionManager) || void 0 === FF ? void 0 : FF.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var FF;
          null === (FF = this._unsubscribeSessionId) || void 0 === FF || FF.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(FF, LF) {
          var yF;
          const EF = this._previousPageViewProperties(FF, LF);
          return this._currentPageview = {
            pathname: null !== (yF = null == xL ? void 0 : xL.location.pathname) && void 0 !== yF ? yF : "",
            pageViewId: LF,
            timestamp: FF
          }, this._instance.scrollManager.resetContext(), EF
        }
        doPageLeave(FF) {
          var LF;
          return this._previousPageViewProperties(FF, null === (LF = this._currentPageview) || void 0 === LF ? void 0 : LF.pageViewId)
        }
        doEvent() {
          var FF;
          return {
            $pageview_id: null === (FF = this._currentPageview) || void 0 === FF ? void 0 : FF.pageViewId
          }
        }
        _previousPageViewProperties(FF, LF) {
          const yF = this._currentPageview;
          if (!yF) return {
            $pageview_id: LF
          };
          let EF = {
            $pageview_id: LF,
            $prev_pageview_id: yF.pageViewId
          };
          const VF = this._instance.scrollManager.getContext();
          if (VF && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: FF,
              lastScrollY: LF,
              maxScrollY: yF,
              maxContentHeight: UF,
              lastContentY: ZF,
              maxContentY: pF
            } = VF;
            if (!(Ry(FF) || Ry(LF) || Ry(yF) || Ry(UF) || Ry(ZF) || Ry(pF))) {
              FF = Math.ceil(FF), LF = Math.ceil(LF), yF = Math.ceil(yF), UF = Math.ceil(UF), ZF = Math.ceil(ZF), pF = Math.ceil(pF);
              const VF = FF > 1 ? jy(LF / FF, 0, 1, KZ) : 1,
                uF = FF > 1 ? jy(yF / FF, 0, 1, KZ) : 1,
                HF = UF > 1 ? jy(ZF / UF, 0, 1, KZ) : 1,
                NF = UF > 1 ? jy(pF / UF, 0, 1, KZ) : 1;
              EF = zZ(EF, {
                $prev_pageview_last_scroll: LF,
                $prev_pageview_last_scroll_percentage: VF,
                $prev_pageview_max_scroll: yF,
                $prev_pageview_max_scroll_percentage: uF,
                $prev_pageview_last_content: ZF,
                $prev_pageview_last_content_percentage: HF,
                $prev_pageview_max_content: pF,
                $prev_pageview_max_content_percentage: NF
              })
            }
          }
          return yF.pathname && (EF.$prev_pageview_pathname = yF.pathname), yF.timestamp && (EF.$prev_pageview_duration = (FF.getTime() - yF.timestamp.getTime()) / 1e3), EF
        }
      };
    const Xu = ["flags", "surveys"],
      ku = {
        [aF]: {
          exposure: "hidden"
        },
        [fF]: {
          exposure: "hidden"
        },
        [tF]: {
          exposure: "hidden"
        },
        [IF]: {
          exposure: "hidden"
        },
        [kF]: {
          exposure: "hidden"
        },
        [nF]: {
          exposure: "hidden"
        },
        [DF]: {
          exposure: "event"
        },
        [WF]: {
          exposure: "hidden"
        },
        [oF]: {
          exposure: "hidden"
        },
        [KF]: {
          exposure: "event"
        },
        [cF]: {
          exposure: "hidden"
        },
        [mF]: {
          exposure: "event"
        },
        [hF]: {
          exposure: "event"
        },
        [zF]: {
          exposure: "event"
        },
        [BF]: {
          exposure: "hidden"
        },
        [sF]: {
          exposure: "event"
        },
        [SF]: {
          exposure: "hidden"
        },
        [lF]: {
          exposure: "hidden"
        },
        [iF]: {
          exposure: "hidden"
        },
        [dF]: {
          exposure: "event"
        },
        [OF]: {
          exposure: "event",
          shouldSkipFromEventProperties: FF => fy(FF)
        },
        [FL]: {
          exposure: "event"
        },
        [LL]: {
          exposure: "event"
        },
        [yL]: {
          exposure: "event"
        },
        [EL]: {
          exposure: "event"
        },
        [VL]: {
          exposure: "hidden"
        },
        [CF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ZF]: {
          exposure: "hidden"
        },
        [uF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [vF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [rF]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [AF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [QF]: {
          exposure: "hidden"
        },
        [MF]: {
          exposure: "hidden"
        },
        [GF]: {
          exposure: "hidden"
        },
        [JF]: {
          exposure: "hidden"
        },
        [ZL]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [pL]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [uL]: {
          exposure: "event"
        },
        [HL]: {
          exposure: "hidden"
        },
        [NL]: {
          exposure: "hidden"
        },
        [rL]: {
          exposure: "hidden"
        },
        [AL]: {
          exposure: "hidden"
        },
        [CL]: {
          exposure: "hidden"
        },
        [JL]: {
          exposure: "event"
        },
        [GL]: {
          exposure: "event"
        },
        [eL]: {
          exposure: "event"
        },
        [bL]: {
          exposure: "event"
        },
        [eF]: {
          exposure: "hidden"
        },
        [bF]: {
          exposure: "hidden"
        },
        [UL]: {
          exposure: "event"
        },
        [HF]: {
          exposure: "hidden"
        },
        [NF]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [vL]: {
          exposure: "hidden"
        },
        [QL]: {
          exposure: "hidden"
        },
        [ML]: {
          exposure: "hidden"
        },
        [wL]: {
          exposure: "hidden"
        },
        [aL]: {
          exposure: "hidden"
        },
        [RL]: {
          exposure: "hidden"
        },
        [qL]: {
          exposure: "hidden"
        },
        [jF]: {
          exposure: "event"
        },
        [YF]: {
          exposure: "event"
        },
        [xF]: {
          exposure: "event"
        },
        [TF]: {
          exposure: "event"
        },
        [tL]: {
          exposure: "event"
        },
        [XL]: {
          exposure: "event"
        },
        [kL]: {
          exposure: "hidden"
        },
        [PL]: {
          exposure: "hidden"
        },
        [nL]: {
          exposure: "hidden"
        },
        [IL]: {
          exposure: "hidden"
        },
        [DL]: {
          exposure: "hidden"
        },
        [WL]: {
          exposure: "hidden"
        },
        [KL]: {
          exposure: "hidden"
        },
        [cL]: {
          exposure: "hidden"
        },
        [mL]: {
          exposure: "hidden"
        },
        [hL]: {
          exposure: "event"
        }
      },
      Pu = [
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
      nu = FF => {
        const LF = ku[FF];
        if (LF) return LF;
        for (const [yF, EF] of Pu)
          if (0 === FF.indexOf(yF)) return EF
      };

    function Iu() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (EF) {
        return
      }
    }
    const Du = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (EF) {
          return !1
        }
      },
      Wu = (FF, LF) => FF >= LF && Du(),
      Ku = (FF, LF, yF, EF) => {
        if (0 === FF) {
          if (Du()) {
            const FF = LF + 1;
            return FF === yF && EF(), FF
          }
          return LF
        }
        return 0
      },
      cu = (FF, LF) => {
        try {
          let yF;
          return JSON.stringify(FF, ((FF, LF) => {
            var EF;
            return Ky(LF) ? (null !== (EF = yF) && void 0 !== EF || (yF = new WeakMap), yF.has(LF) || yF.set(LF, SZ(LF)), yF.get(LF)) : "bigint" == typeof LF ? LF.toString() : LF
          }), LF)
        } catch (LF) {
          return Gy(FF)
        }
      },
      mu = FF => {
        const LF = null == dL ? void 0 : dL.createElement("a");
        return Ry(LF) ? null : (LF.href = FF, LF)
      },
      hu = function(FF, LF) {
        const yF = ((FF.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let EF;
        for (let VF = 0; yF.length > VF; VF++) {
          const FF = yF[VF].split("=");
          if (FF[0] === LF) {
            EF = FF;
            break
          }
        }
        if (!Qy(EF) || 2 > EF.length) return "";
        {
          let FF = EF[1];
          try {
            FF = decodeURIComponent(FF)
          } catch (LF) {
            KZ.error("Skipping decoding for malformed query param: " + FF)
          }
          return FF.replace(/\+/g, " ")
        }
      },
      zu = function(FF, LF, yF) {
        if (!FF || !LF || !LF.length) return FF;
        const EF = FF.split("#"),
          VF = EF[1],
          UF = (EF[0] || "").split("?"),
          ZF = UF[1],
          pF = UF[0],
          uF = (ZF || "").split("&"),
          HF = [];
        for (let rF = 0; uF.length > rF; rF++) {
          const FF = uF[rF].split("=");
          Qy(FF) && (LF.includes(FF[0]) ? HF.push(FF[0] + "=" + yF) : HF.push(uF[rF]))
        }
        let NF = pF;
        return null != ZF && (NF += "?" + HF.join("&")), null != VF && (NF += "#" + VF), NF
      },
      Bu = function(FF, LF) {
        const yF = FF.match(new RegExp(LF + "=([^&]*)"));
        return yF ? yF[1] : null
      },
      ou = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      su = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...ou],
      Su = "<masked>",
      lu = ["li_fat_id"];

    function Ou(FF, LF, yF) {
      if (!dL) return {};
      const EF = LF ? [...ou, ...yF || []] : [],
        VF = ju(zu(dL.URL, EF, Su), FF),
        UF = function() {
          const FF = {};
          return hZ(lu, (function(LF) {
            const yF = xZ(LF);
            FF[LF] = yF || null
          })), FF
        }();
      return zZ(UF, VF)
    }

    function ju(FF, LF) {
      const yF = su.concat(LF || []),
        EF = {};
      return hZ(yF, (function(LF) {
        const yF = hu(FF, LF);
        EF[LF] = yF || null
      })), EF
    }

    function Yu(FF) {
      const LF = function(FF) {
          return FF ? 0 === FF.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === FF.search("https?://(.*)bing.com") ? "bing" : 0 === FF.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === FF.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(FF),
        yF = "yahoo" != LF ? "q" : "p",
        EF = {};
      if (!fy(LF)) {
        EF.$search_engine = LF;
        const FF = dL ? hu(dL.referrer, yF) : "";
        FF.length && (EF.ph_keyword = FF)
      }
      return EF
    }

    function xu() {
      return navigator.language || navigator.userLanguage
    }

    function Tu() {
      const FF = xu();
      return "string" == typeof FF ? FF.split("-")[0] : void 0
    }
    const iu = "$direct";

    function du() {
      return (null == dL ? void 0 : dL.referrer) || iu
    }

    function FH(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EF = FF ? [...ou, ...LF || []] : [],
        VF = yF ? NV(null == Fy ? void 0 : Fy.href) : null == Fy ? void 0 : Fy.href,
        UF = null == VF ? void 0 : VF.substring(0, 1e3);
      return {
        r: du().substring(0, 1e3),
        u: UF ? zu(UF, EF, Su) : void 0
      }
    }

    function LH(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var yF;
      const {
        r: EF,
        u: VF
      } = FF, UF = LF ? NV(VF) : VF, ZF = {
        $referrer: EF,
        $referring_domain: null == EF ? void 0 : EF == iu ? iu : null === (yF = mu(EF)) || void 0 === yF ? void 0 : yF.host
      };
      if (UF) {
        ZF.$current_url = UF;
        const FF = mu(UF);
        ZF.$host = null == FF ? void 0 : FF.host, ZF.$pathname = null == FF ? void 0 : FF.pathname;
        const LF = ju(UF);
        zZ(ZF, LF)
      }
      if (EF) {
        const FF = Yu(EF);
        zZ(ZF, FF)
      }
      return ZF
    }

    function yH() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (EF) {
        return
      }
    }
    const EH = {
        flags: NF,
        surveys: pL
      },
      VH = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      UH = FF => `${FF}_cookie_identity_change_pending`,
      ZH = FF => {
        let LF = "",
          yF = 0;
        for (const EF of FF) {
          const FF = encodeURIComponent(JSON.stringify(EF).slice(1, -1)).length;
          if (yF + FF > 1e3) break;
          LF += EF, yF += FF
        }
        return LF
      },
      pH = "main",
      uH = [CF, pF, uF, vF, rF, NF, AF, GF],
      HH = FF => -1 !== uH.indexOf(FF),
      NH = [kF, nF],
      rH = FF => -1 !== NH.indexOf(FF),
      AH = (FF, LF) => {
        try {
          return JSON.stringify(FF) === JSON.stringify(LF)
        } catch (UF) {
          return FF === LF
        }
      },
      CH = FF => {
        if (!FF) return {};
        const LF = JSON.parse(FF);
        return wy(LF) ? LF : {}
      },
      JH = (FF, LF) => {
        hZ(FF, ((yF, EF) => {
          const VF = nu(EF);
          VF && "event" !== VF.exposure || {}.hasOwnProperty.call(LF, EF) || delete FF[EF]
        }))
      };
    var GH = class {
      constructor(FF, LF) {
        let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !FF.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = FF, this._ownsSplitStorage = yF, this.props = {}, this._campaign_params_url = void 0, this._name = (FF => {
            let LF = "";
            return FF.token && (LF = FF.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), FF.persistence_name ? "ph_" + FF.persistence_name : "ph_" + LF + "_posthog"
          })(FF), this._disabled = FF.disable_persistence || !!LF, this.pEF = this._buildStorage(FF), this._splitStorage = this._resolveSplitStorage(FF), this.load(EF), this._markLoadedCrossTabFeatureFlagChangesPending(), FF.debug && KZ.info("Persistence loaded", FF.persistence, vV({}, this.props)), this.update_config(FF, FF, LF), this.save(), xL) {
          const FF = () => this.flush();
          jZ(xL, "beforeunload", FF, {
            capture: !1
          }), jZ(xL, "pagehide", FF, {
            capture: !1
          }), this._onStorage = FF => {
            if (this._splitStorageEligible && (!FF.storageArea || FF.storageArea === (null == xL ? void 0 : xL.localStorage)) && FF.key)
              if (FF.key !== this._name) {
                if (this._splitStorage) {
                  const LF = Xu.find((LF => FF.key === this._groupEntryName(LF)));
                  LF && this._syncCrossTabFeatureFlagProperties(FF.key, LF)
                }
              } else this._syncCrossTabFeatureFlagProperties(FF.key, pH)
          }, jZ(xL, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(FF) {
        Object.entries(FF).forEach((FF => {
          let [LF, yF] = FF;
          const EF = this._pendingCrossTabFeatureFlagChanges.get(LF);
          if (!HH(LF) || !0 === EF) return;
          if (!0 === yF) return void this._setCrossTabFeatureFlagChangesPending(LF, !0);
          const VF = new Set(EF || []);
          yF.forEach((FF => VF.add(FF))), VF.size && this._setCrossTabFeatureFlagChangesPending(LF, VF)
        }))
      }
      onCrossTabFeatureFlagChange(FF) {
        return this._crossTabFeatureFlagHandlers.add(FF), () => this._crossTabFeatureFlagHandlers.delete(FF)
      }
      destroy() {
        this._onStorage && xL && (xL.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(FF, LF) {
        let yF, EF, VF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (EF = Np._get(FF), fy(EF)) {
            const FF = this._slotWriteState(LF);
            return FF.storageValue = null, LF !== pH && (FF.persisted = !1), !1
          }
          yF = CH(EF)
        } catch (FF) {
          return !1
        }
        const UF = LF === pH ? yF : Np._parse(this._name);
        if (UF && this._hasCrossTabFeatureFlagIdentityMismatch(UF)) return !1;
        const ZF = this._mergeCrossTabFeatureFlagProperties(yF, LF, VF);
        return LF === pH && this._splitStorage && !AH(this._partitionProps().main, yF) || this._rememberCrossTabStorageFingerprint(yF, LF, !0, EF), ZF
      }
      _hasCrossTabFeatureFlagIdentityMismatch(FF) {
        const LF = this.props[RF],
          yF = FF[RF];
        return !Ry(LF) && !Ry(yF) && LF !== yF
      }
      _rememberCrossTabStorageFingerprint(FF, LF, yF, EF) {
        const VF = this._slotWriteState(LF);
        VF.storageValue = EF, LF !== pH && (VF.persisted = yF);
        try {
          VF.fingerprint = this._entryFingerprint(FF, LF)
        } catch (FF) {
          VF.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(FF, LF, yF) {
        let EF = !1;
        return uH.forEach((yF => {
          var VF;
          const UF = null === (VF = nu(yF)) || void 0 === VF ? void 0 : VF.storageGroup;
          if (LF === pH && this._splitStorage && UF || LF !== pH && UF !== LF) return;
          const ZF = yF in FF,
            pF = this._mergePendingCrossTabFeatureFlagChanges(yF, ZF ? FF[yF] : void 0),
            uF = this._pendingCrossTabFeatureFlagChanges.has(yF) ? yF in this.props : ZF;
          uF === yF in this.props && AH(pF, this.props[yF]) || (uF ? this._setProp(yF, pF, !1) : this._deleteProp(yF, !1), EF = !0)
        })), EF && yF && this._crossTabFeatureFlagHandlers.forEach((FF => FF())), EF
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const FF = Np._get(this._name),
            LF = this._slotWriteState(pH);
          let yF, EF = !1,
            VF = !1;
          if (FF !== LF.storageValue)
            if (fy(FF)) LF.storageValue = null;
            else {
              if (yF = CH(FF), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(yF), this._crossTabFeatureFlagIdentityMismatch) return !1;
              VF = this._mergeCrossTabFeatureFlagProperties(yF, pH, !1), !this._splitStorage || AH(this._partitionProps().main, yF) ? this._rememberCrossTabStorageFingerprint(yF, pH, !0, FF) : LF.storageValue = FF, EF = !0
            } return this._splitStorage && Xu.forEach((FF => {
            const LF = Np._get(this._groupEntryName(FF)),
              UF = this._slotWriteState(FF),
              ZF = yF || {},
              pF = EF && uH.some((LF => {
                var yF;
                return (null === (yF = nu(LF)) || void 0 === yF ? void 0 : yF.storageGroup) === FF && LF in ZF
              }));
            if (LF === UF.storageValue && !pF) return;
            if (fy(LF)) return UF.storageValue = null, UF.persisted = !1, void(pF && (VF = this._mergeCrossTabFeatureFlagProperties(ZF, FF, !1) || VF));
            const uF = CH(LF);
            VF = this._mergeCrossTabFeatureFlagProperties(uF, FF, !1) || VF, this._rememberCrossTabStorageFingerprint(uF, FF, !0, LF)
          })), VF
        } catch (EF) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(FF, LF) {
        this._pendingCrossTabFeatureFlagChanges.set(FF, LF);
        const yF = nu(FF);
        (null == yF ? void 0 : yF.volatile) || (this._slotWriteState((this._splitStorage ? null == yF ? void 0 : yF.storageGroup : void 0) || pH).fingerprint = void 0, this._markGroupDirty(FF))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        uH.forEach((FF => this._pendingCrossTabFeatureFlagChanges.set(FF, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const FF = Np._get(this._name),
            LF = CH(FF);
          this._slotWriteState(pH).storageValue = FF, uH.forEach((FF => {
            var yF;
            const EF = this._splitStorage ? null === (yF = nu(FF)) || void 0 === yF ? void 0 : yF.storageGroup : void 0,
              VF = EF ? Np._get(this._groupEntryName(EF)) : null;
            if (EF) {
              const FF = this._slotWriteState(EF);
              FF.storageValue = VF, FF.persisted = !fy(VF)
            }
            const UF = EF && !fy(VF) ? CH(VF) : LF;
            FF in this.props ? this._markPendingCrossTabFeatureFlagChanges(FF, UF[FF], this.props[FF]) : FF in UF && this._setCrossTabFeatureFlagChangesPending(FF, !0)
          }))
        } catch (EF) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(FF, LF) {
        const yF = this._pendingCrossTabFeatureFlagChanges.get(FF);
        if (!yF) return LF;
        if (!0 === yF) return this.props[FF];
        if ("$active_feature_flags" === FF) {
          const EF = new Set(Qy(LF) ? LF : []),
            VF = new Set(Qy(this.props[FF]) ? this.props[FF] : []);
          return yF.forEach((FF => VF.has(FF) ? EF.add(FF) : EF.delete(FF))), Array.from(EF)
        }
        const EF = wy(LF) ? vV({}, LF) : {},
          VF = wy(this.props[FF]) ? this.props[FF] : {};
        return yF.forEach((FF => {
          FF in VF ? EF[FF] = VF[FF] : delete EF[FF]
        })), EF
      }
      _markPendingCrossTabFeatureFlagChanges(FF, LF, yF) {
        if (!HH(FF)) return;
        const EF = this._pendingCrossTabFeatureFlagChanges.get(FF);
        if (!0 === EF) return;
        let VF = LF;
        if (this._splitStorageEligible) try {
          var UF;
          const LF = this._splitStorage ? null === (UF = nu(FF)) || void 0 === UF ? void 0 : UF.storageGroup : void 0,
            yF = LF ? this._groupEntryName(LF) : this._name;
          VF = CH(Np._get(yF))[FF]
        } catch (FF) {}
        const ZF = new Set(EF || []);
        if ("$active_feature_flags" === FF) {
          if (!Ry(LF) && !Qy(LF) || !Ry(VF) && !Qy(VF) || !Qy(yF)) return void this._setCrossTabFeatureFlagChangesPending(FF, !0);
          const EF = new Set(LF || []),
            UF = new Set(VF || []),
            pF = new Set(yF);
          new Set([...EF, ...pF]).forEach((FF => {
            EF.has(FF) !== pF.has(FF) && ZF.add(FF)
          })), ZF.forEach((FF => {
            UF.has(FF) === pF.has(FF) && ZF.delete(FF)
          }))
        } else {
          if (!wy(yF)) return void(AH(VF, yF) ? this._pendingCrossTabFeatureFlagChanges.delete(FF) : this._setCrossTabFeatureFlagChangesPending(FF, !0));
          {
            if (!Ry(LF) && !wy(LF) || Ry(LF) && ay(yF) && Ry(VF)) return void this._setCrossTabFeatureFlagChangesPending(FF, !0);
            const EF = wy(LF) ? LF : {},
              UF = wy(VF) ? VF : {};
            new Set([...Object.keys(EF), ...Object.keys(yF)]).forEach((FF => {
              FF in EF == FF in yF && AH(EF[FF], yF[FF]) || ZF.add(FF)
            })), ZF.forEach((FF => {
              FF in UF == FF in yF && AH(UF[FF], yF[FF]) && ZF.delete(FF)
            }))
          }
        }
        ZF.size ? this._setCrossTabFeatureFlagChangesPending(FF, ZF) : this._pendingCrossTabFeatureFlagChanges.delete(FF)
      }
      _saveDebounceMs() {
        var FF;
        const LF = null === (FF = this._config) || void 0 === FF ? void 0 : FF.persistence_save_debounce_ms;
        return Xy(LF) && LF > 0 ? LF : 0
      }
      _rememberCurrentCookieProperties(FF) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (FF) try {
            const LF = ep(FF, this._config.cookie_persisted_properties || []),
              yF = vp(LF, this._config.cookie_persisted_properties || []),
              EF = JSON.stringify(LF) + "|" + JSON.stringify(yF),
              VF = pp._get(this._name) || void 0;
            VF && Mp(this._name, VF) === EF && (this._lastSeenCookiePropertiesFingerprint = EF, this._lastSeenMainCookieValue = VF)
          } catch (FF) {} else try {
            const FF = pp._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = FF ? Mp(this._name, FF) : void 0, this._lastSeenMainCookieValue = FF
          } catch (FF) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(FF) {
        let LF, yF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !yF || this._cookieSyncSuppressed || !FF.cookieWinsOnConflict || "localstorage+cookie" !== FF.persistence.toLowerCase()) return !1;
        try {
          LF = pp._get(this._name) || void 0
        } catch (FF) {}
        if (!LF || LF === this._lastSeenMainCookieValue) return !1;
        const EF = Mp(this._name, LF);
        let VF;
        try {
          VF = Gp(JSON.parse(LF))
        } catch (FF) {
          return !1
        }
        if ((pp._get(this._name) || void 0) !== LF) return !1;
        this._lastSeenCookiePropertiesFingerprint = EF, this._lastSeenMainCookieValue = LF;
        const UF = Qp(this._name, LF),
          ZF = [...Ap, ...UF.properties],
          AF = {};
        if (Object.keys(VF).forEach((FF => {
            const LF = VF[FF];
            (Ry(LF) || fy(LF) || "" === LF || "$user_state" === FF && "anonymous" !== LF && "identified" !== LF) && (AF[FF] = !0, delete VF[FF])
          })), ay(VF)) return !1;
        const bF = "distinct_id" in VF || "anonymous" === VF.$user_state || "identified" === VF.$user_state,
          QF = this.props,
          MF = QF[RF],
          wF = QF[vL],
          aF = zZ({}, QF);
        [...Ap, ...FF.cookie_persisted_properties || []].forEach((FF => {
          if (-1 !== ZF.indexOf(FF) && !(FF in VF) && !AF[FF] && (bF || "distinct_id" !== FF && "$user_state" !== FF)) {
            const LF = aF[FF];
            (UF.isValid || -1 === Ap.indexOf(FF) || !1 !== LF && 0 !== LF) && delete aF[FF]
          }
        })), this.props = zZ(aF, VF), uH.forEach((FF => {
          const LF = FF in this.props;
          FF in QF === LF && AH(QF[FF], this.props[FF]) || (LF ? this._markPendingCrossTabFeatureFlagChanges(FF, QF[FF], this.props[FF]) : this._setCrossTabFeatureFlagChangesPending(FF, !0))
        })), !bF || "$user_state" in VF || "$user_state" in this.props || this._setProp(vL, BL);
        const qF = this.props[RF],
          gF = this.props[vL];
        return !bF || qF === MF && gF === wF || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, qp._set(UH(this._name), !0), this._deleteProp(GF), this._deleteProp(pF), this._deleteProp(CF), this._deleteProp(uF), this._deleteProp(vF), this._deleteProp(rF), this._deleteProp(NF), this._deleteProp(HF), this._deleteProp(eF), "anonymous" !== gF || "identified" !== wF && "anonymous" !== VF.$user_state && (Ry(MF) || qF === MF) || (JH(this.props, VF), this._deleteProp(JF)), "identified" === gF ? this.props.$user_id = qF : delete this.props.$user_id, this._deleteProp(fF)), !0
      }
      consumeCookieIdentityChange() {
        const FF = UH(this._name),
          LF = this._cookieIdentityChangePending || !!qp._get(FF);
        return this._cookieIdentityChangePending = !1, LF && qp._remove(FF), LF
      }
      _beginCookieSyncSuppression() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !FF || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Ry(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[pH], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          FF ? this._publishSuppressedCookieSnapshot() : Ry(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(FF) {
        -1 === VH.indexOf(FF.persistence.toLowerCase()) && (KZ.critical("Unknown persistence type " + FF.persistence + "; falling back to localStorage+cookie"), FF.persistence = "localStorage+cookie");
        const LF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const EF = [...Ap, ...FF];
          return vV(vV({}, Np), {}, {
            _parse(FF) {
              try {
                let UF, ZF = {};
                try {
                  UF = pp._get(FF) || void 0, ZF = UF ? Gp(JSON.parse(UF)) : {}
                } catch (FF) {}
                const pF = JSON.parse(Np._get(FF) || "{}");
                let uF;
                if (LF) {
                  const LF = Qp(FF, UF),
                    yF = [...Ap, ...LF.properties],
                    HF = {};
                  Object.keys(ZF).forEach((FF => {
                    const LF = ZF[FF];
                    fy(LF) || "" === LF || "$user_state" === FF && "anonymous" !== LF && "identified" !== LF || (HF[FF] = LF)
                  }));
                  const NF = "distinct_id" in HF || "anonymous" === HF.$user_state || "identified" === HF.$user_state;
                  if (Object.keys(HF).length > 0) {
                    var VF;
                    const FF = pF[RF],
                      UF = null !== (VF = pF.$user_state) && void 0 !== VF ? VF : BL;
                    EF.forEach((FF => {
                      if (-1 !== yF.indexOf(FF) && !(FF in ZF) && (NF || "distinct_id" !== FF && "$user_state" !== FF)) {
                        const yF = pF[FF];
                        (LF.isValid || -1 === Ap.indexOf(FF) || !1 !== yF && 0 !== yF) && delete pF[FF]
                      }
                    })), !NF || "$user_state" in ZF || "$user_state" in pF || (pF[vL] = BL), !NF || ("distinct_id" in HF ? HF[RF] : pF[RF]) === FF && ("$user_state" in HF ? HF[vL] : pF[vL]) === UF || (rp.forEach((FF => delete pF[FF])), "identified" === HF.$user_state && "distinct_id" in HF ? pF.$user_id = HF[RF] : delete pF.$user_id, "identified" !== HF.$user_state && (delete pF[UL], delete pF[JF]), delete pF.__alias)
                  }
                  uF = zZ(pF, HF)
                } else uF = zZ(ZF, pF);
                return yF() || Np._set(FF, uF), uF
              } catch (FF) {}
              return null
            },
            _set(yF, EF, VF, UF, ZF, pF) {
              const uF = Np._set(yF, EF, void 0, void 0, pF);
              try {
                const HF = ep(EF, FF);
                if (Object.keys(HF).length) {
                  if (LF) {
                    const LF = Cp(yF),
                      NF = vp(HF, FF);
                    if (pp._set(LF, NF, VF, UF, ZF, pF), pp._get(LF) !== JSON.stringify(NF)) {
                      pp._remove(LF, UF);
                      const FF = ep(EF);
                      return pp._set(yF, FF, VF, UF, ZF, pF), uF
                    }
                  }
                  pp._set(yF, HF, VF, UF, ZF, pF)
                }
              } catch (FF) {
                Np._error(FF)
              }
              return uF
            },
            _remove(FF, LF) {
              try {
                null == xL || xL.localStorage.removeItem(FF), pp._remove(FF, LF), pp._remove(Cp(FF), LF)
              } catch (FF) {
                Np._error(FF)
              }
            }
          })
        }(FF.cookie_persisted_properties || [], FF.cookieWinsOnConflict, (() => !!this._disabled));
        let yF, EF = !1,
          VF = !1;
        const UF = FF.persistence.toLowerCase();
        return "localstorage" === UF && Np._is_supported() ? (yF = Np, VF = !0) : "localstorage+cookie" === UF && LF._is_supported() ? (yF = LF, VF = !0, EF = !0) : "sessionstorage" === UF && qp._is_supported() ? yF = qp : "memory" === UF ? yF = ap : "cookie" === UF && pp._is_supported() ? (yF = pp, EF = !0) : LF._is_supported() ? (yF = LF, VF = !0, EF = !0) : pp._is_supported() ? (yF = pp, EF = !0) : yF = ap, this._splitStorageEligible = VF, this._storesIdentityInCookie = EF, yF
      }
      _groupEntryName(FF) {
        return `${this._name}__${FF}`
      }
      _resolveSplitStorage(FF) {
        return this._splitStorageEligible && !!FF.split_storage
      }
      properties() {
        const FF = {};
        return hZ(this.props, ((LF, yF) => {
          const EF = nu(yF);
          if (!EF || "event" === EF.exposure) {
            var VF;
            if (null == EF || null === (VF = EF.shouldSkipFromEventProperties) || void 0 === VF ? void 0 : VF.call(EF, LF)) return;
            FF[yF] = LF
          }
        })), FF
      }
      load() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !FF) return;
        const LF = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          yF = LF ? Np._parse(this._name) : null;
        let EF = {};
        if (LF) try {
          EF = Gp(pp._parse(this._name)), hZ(EF, ((FF, LF) => {
            (Ry(FF) || fy(FF) || "" === FF) && delete EF[LF]
          }))
        } catch (FF) {}
        const VF = this.pEF._parse(this._name);
        if (VF && (this.props = zZ({}, VF)), this._splitStorage && this._loadGroupEntries(), LF && VF) {
          var UF, ZF;
          const FF = null == yF ? void 0 : yF[RF],
            LF = null !== (UF = null == yF ? void 0 : yF.$user_state) && void 0 !== UF ? UF : BL,
            pF = VF[RF],
            uF = null !== (ZF = VF.$user_state) && void 0 !== ZF ? ZF : BL;
          if (pF !== FF || uF !== LF) {
            this._cookieIdentityChangePending = !0, this._disabled || qp._set(UH(this._name), !0);
            const yF = zZ({}, this.props);
            rp.forEach((FF => delete yF[FF])), "anonymous" !== uF || "identified" !== LF && "anonymous" !== EF.$user_state && (Ry(FF) || pF === FF) || (JH(yF, EF), delete yF[JF]), this.props = yF;
            const VF = new Set;
            rp.forEach((FF => {
              var LF;
              const yF = null === (LF = nu(FF)) || void 0 === LF ? void 0 : LF.storageGroup;
              yF && VF.add(yF)
            })), VF.forEach((FF => {
              if (this._disabled) return;
              const LF = {};
              hZ(this.props, ((yF, EF) => {
                var VF;
                (null === (VF = nu(EF)) || void 0 === VF ? void 0 : VF.storageGroup) === FF && (LF[EF] = yF)
              })), ay(LF) ? (Np._remove(this._groupEntryName(FF)), this._slotState[FF] = {}) : Np._set(this._groupEntryName(FF), LF) && (this._slotState[FF] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(LF, FF)
              })
            }))
          }
        }
        qp._get(UH(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const FF of Xu) {
          const LF = Np._parse(this._groupEntryName(FF));
          if (LF && !ay(LF)) {
            const yF = this._slotWriteState(FF);
            yF.persisted = !0, this._mainCarriesGroupKey(FF) || (yF.fingerprint = this._entryFingerprint(LF, FF)), this._groupEntryIsStale(FF, LF) || zZ(this.props, LF)
          }
        }
      }
      _mainCarriesGroupKey(FF) {
        return Object.keys(this.props).some((LF => {
          var yF;
          return (null === (yF = nu(LF)) || void 0 === yF ? void 0 : yF.storageGroup) === FF
        }))
      }
      _groupEntryIsStale(FF, LF) {
        const yF = EH[FF];
        if (!yF) return !1;
        const EF = LF[yF],
          VF = this.props[yF];
        return Xy(EF) && Xy(VF) && VF > EF
      }
      refreshKey(FF) {
        var LF;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(FF)) return;
        const yF = this._splitStorage ? null === (LF = nu(FF)) || void 0 === LF ? void 0 : LF.storageGroup : void 0,
          EF = yF ? Np._parse(this._groupEntryName(yF)) : this.pEF._parse(this._name);
        if (EF && FF in EF) this._setProp(FF, EF[FF], !1);
        else {
          if (yF) {
            const LF = this.pEF._parse(this._name);
            if (LF && FF in LF) return void this._setProp(FF, LF[FF], !1)
          }
          this._deleteProp(FF, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const FF = this._saveDebounceMs();
        FF > 0 ? Ry(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), FF)) : this._writeNow()
      }
      flush() {
        Ry(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !FF) return;
        FF || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || NH.forEach((FF => this.refreshKey(FF))));
        const LF = !FF && !this._storageMigrationInProgress;
        LF || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const yF = !!LF && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && KZ.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(yF && this._crossTabFeatureFlagHandlers.forEach((FF => FF())));
        const EF = this._writeEntry(this.pEF, this._name, this.props, pH);
        "written" === EF && this._rememberCurrentCookieProperties(this.props), "failed" !== EF && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), yF && this._crossTabFeatureFlagHandlers.forEach((FF => FF()))
      }
      _writeNowSplit() {
        const {
          main: FF,
          groups: LF
        } = this._partitionProps(), yF = this._writeEntry(this.pEF, this._name, FF, pH);
        "written" === yF && this._rememberCurrentCookieProperties(FF), "failed" !== yF && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), uH.forEach((FF => {
          var LF;
          (null === (LF = nu(FF)) || void 0 === LF ? void 0 : LF.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(FF)
        })));
        for (const VF of Xu) {
          var EF;
          const FF = LF[VF];
          if (ay(FF) && !(null === (EF = this._slotState[VF]) || void 0 === EF ? void 0 : EF.persisted)) {
            uH.forEach((FF => {
              var LF;
              (null === (LF = nu(FF)) || void 0 === LF ? void 0 : LF.storageGroup) === VF && this._pendingCrossTabFeatureFlagChanges.delete(FF)
            }));
            continue
          }
          const yF = this._writeEntry(Np, this._groupEntryName(VF), FF, VF);
          "failed" !== yF && uH.forEach((FF => {
            const LF = nu(FF);
            (null == LF ? void 0 : LF.storageGroup) !== VF || "written" !== yF && LF.volatile || this._pendingCrossTabFeatureFlagChanges.delete(FF)
          }))
        }
      }
      _partitionProps() {
        const FF = {},
          LF = {
            flags: {},
            surveys: {}
          };
        return hZ(this.props, ((yF, EF) => {
          var VF;
          const UF = null === (VF = nu(EF)) || void 0 === VF ? void 0 : VF.storageGroup;
          UF ? LF[UF][EF] = yF : FF[EF] = yF
        })), {
          main: FF,
          groups: LF
        }
      }
      _entryFingerprint(FF, LF) {
        if (LF === pH) return JSON.stringify(FF) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const yF = {};
        return hZ(FF, ((FF, LF) => {
          var EF;
          yF[LF] = (null === (EF = nu(LF)) || void 0 === EF ? void 0 : EF.volatile) ? "__volatile__" : FF
        })), JSON.stringify(yF)
      }
      _writeEntry(FF, LF, yF, EF) {
        const VF = this._slotWriteState(EF);
        if (EF !== pH && !VF.FW && !Ry(VF.fingerprint)) return "skipped";
        let UF;
        try {
          if (UF = this._entryFingerprint(yF, EF), UF === VF.fingerprint) return VF.FW = !1, "skipped"
        } catch (FF) {
          UF = void 0
        }
        return FF._set(LF, yF, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (VF.FW = !1, EF !== pH && (VF.persisted = !0), Ry(UF) || (VF.fingerprint = UF), this._splitStorageEligible && (VF.storageValue = Np._get(LF)), "written") : (this._config.debug && KZ.warn(`failed to persist storage entry "${LF}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: FF = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Ry(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.pEF._remove(this._name, !1), this.pEF._remove(this._name, !0), !FF && this._ownsSplitStorage)
          for (const LF of Xu) Np._remove(this._groupEntryName(LF));
        FF ? delete this._slotState[pH] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(FF, LF, yF) {
        if (wy(FF)) {
          this.syncCookieProperties(), Ry(LF) && (LF = "None"), this._expire_days = Ry(yF) ? this._default_expiry : yF;
          let EF = !1;
          if (hZ(FF, ((FF, yF) => {
              this.props.hasOwnProperty(yF) && this.props[yF] !== LF || (this._setProp(yF, FF), EF = !0)
            })), EF) return this.save(), !0
        }
        return !1
      }
      register(FF, LF) {
        if (wy(FF)) {
          this.syncCookieProperties(), this._expire_days = Ry(LF) ? this._default_expiry : LF;
          let yF = !1;
          if (hZ(FF, ((LF, EF) => {
              FF.hasOwnProperty(EF) && (this.props[EF] !== LF || wy(LF) || Qy(LF)) && (this._setProp(EF, LF), yF = !0)
            })), yF) return this.save(), !0
        }
        return !1
      }
      unregister(FF) {
        this.syncCookieProperties();
        const LF = "string" == typeof FF ? [FF] : FF;
        let yF = !1;
        for (const EF of LF) EF in this.props && (this._deleteProp(EF), yF = !0);
        yF && this.save()
      }
      update_campaign_params() {
        const FF = null == dL ? void 0 : dL.URL;
        if (FF === this._campaign_params_url) return;
        const LF = Ou(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          yF = !ay(sZ(LF));
        return yF && this.register(LF), this._campaign_params_url = FF, yF ? LF : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const FF = null == dL ? void 0 : dL.referrer;
          return FF ? Yu(FF) : {}
        }())
      }
      update_referrer_info() {
        var FF;
        this.register_once({
          $referrer: du(),
          $referring_domain: (null == dL ? void 0 : dL.referrer) && (null === (FF = mu(dL.referrer)) || void 0 === FF ? void 0 : FF.host) || iu
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const FF = FH(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [RL]: this._storesIdentityInCookie ? {
            r: ZH(FF.r),
            u: FF.u ? ZH(FF.u) : void 0
          } : FF
        }, void 0)
      }
      get_initial_props() {
        const FF = {};
        hZ([aL, wL], (LF => {
          const yF = this.props[LF];
          yF && hZ(yF, (function(LF, yF) {
            FF["$initial_" + Jy(yF)] = LF
          }))
        }));
        const LF = this.props[RL];
        if (LF) {
          const yF = function(FF) {
            const LF = LH(FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              yF = {};
            return hZ(LF, (function(FF, LF) {
              yF[`$initial_${Jy(LF)}`] = FF
            })), yF
          }(LF, this._config.disable_capture_url_hashes);
          zZ(FF, yF)
        }
        return FF
      }
      safe_merge(FF) {
        return hZ(this.props, (function(LF, yF) {
          yF in FF || (FF[yF] = LF)
        })), FF
      }
      update_config(FF, LF, yF) {
        const EF = FF.persistence !== LF.persistence,
          VF = !((FF, LF) => {
            if (FF.length !== LF.length) return !1;
            const yF = [...FF].sort(),
              EF = [...LF].sort();
            return yF.every(((FF, LF) => FF === EF[LF]))
          })(FF.cookie_persisted_properties || [], LF.cookie_persisted_properties || []),
          UF = EF || VF,
          ZF = FF.cookieWinsOnConflict !== LF.cookieWinsOnConflict,
          pF = FF.disable_persistence || !!yF,
          uF = !!this._disabled && !pF;
        pF || this._syncCookieProperties(LF, uF), this._config = FF, !pF && (EF || VF || ZF) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(vV(vV({}, FF), {}, {
          cookie_persisted_properties: LF.cookie_persisted_properties
        }), uF));
        const HF = UF || ZF ? this._buildStorage(FF) : this.pEF;
        this._truncateExistingPersonInfoForCookie();
        const NF = this._resolveSplitStorage(FF),
          rF = UF || NF !== this._splitStorage,
          AF = !pF && (rF || FF.cross_subdomain_cookie !== this._cross_subdomain || FF.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(uF);
        this._storageMigrationInProgress = rF;
        try {
          if (this._default_expiry = this._expire_days = FF.cookie_expiration, this.set_disabled(pF), this.set_cross_subdomain(FF.cross_subdomain_cookie), this.set_secure(FF.secure_cookie), rF) {
            const FF = this.props;
            this.clear(), this.pEF = HF, this._splitStorage = NF, this.props = FF, this.save()
          } else ZF && (this.pEF = HF, pF || (delete this._slotState[pH], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, AF && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const FF = this.props[RL];
        if (!this._storesIdentityInCookie || !wy(FF) || "string" != typeof FF.r) return;
        const LF = ZH(FF.r),
          yF = "string" == typeof FF.u ? ZH(FF.u) : FF.u;
        LF === FF.r && yF === FF.u || this._setProp(RL, vV(vV({}, FF), {}, {
          r: LF,
          u: yF
        }))
      }
      set_disabled(FF) {
        this._disabled = FF, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(FF) {
        FF !== this._cross_subdomain && (this._cross_subdomain = FF, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(FF) {
        FF !== this._secure && (this._secure = FF, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(FF, LF) {
        const yF = this.props.__timers || {};
        yF[FF] = LF, this._setProp(IF, yF), this.save()
      }
      remove_event_timer(FF) {
        const LF = this.props.__timers || {},
          yF = LF[FF];
        return Ry(yF) || (delete LF[FF], this._setProp(IF, LF), this.save()), yF
      }
      get_property(FF) {
        return this.props[FF]
      }
      set_property(FF, LF) {
        this._setProp(FF, LF), this.save()
      }
      _setProp(FF, LF) {
        let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var EF;
        const VF = this.props[FF];
        this.props[FF] = LF, yF && ("distinct_id" !== FF && "$user_state" !== FF || VF === LF || (this._localIdentityChangePending = !0), rH(FF) && !AH(VF, LF) && this._metaIdentifierChangePending.add(FF), this._markPendingCrossTabFeatureFlagChanges(FF, VF, LF), (null === (EF = nu(FF)) || void 0 === EF ? void 0 : EF.volatile) || this._markGroupDirty(FF))
      }
      _deleteProp(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[FF], LF && (HH(FF) && this._setCrossTabFeatureFlagChangesPending(FF, !0), rH(FF) && this._metaIdentifierChangePending.add(FF), this._markGroupDirty(FF))
      }
      _markGroupDirty(FF) {
        var LF;
        const yF = null === (LF = nu(FF)) || void 0 === LF ? void 0 : LF.storageGroup;
        yF && (this._slotWriteState(yF).FW = !0)
      }
      _slotWriteState(FF) {
        return this._slotState[FF] || (this._slotState[FF] = {})
      }
    };
    const eH = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      bH = "events",
      vH = "cancelEvents",
      QH = "popover",
      MH = "api",
      wH = "widget",
      aH = "survey shown",
      RH = "survey dismissed",
      qH = "survey sent",
      gH = "$survey_id",
      fH = "$survey_iteration",
      tH = "$survey_last_seen_date",
      XH = "popover",
      kH = "inline";

    function PH(FF) {
      let LF = !0;
      return {
        dispose() {
          if (LF) {
            LF = !1;
            const yF = FF();
            yF && My(yF.then) && yF.then(void 0, (() => {}))
          }
        }
      }
    }
    const nH = "product tour shown",
      IH = "$product_tour_last_seen_date",
      DH = "$product_tour_type",
      WH = cZ("[RateLimiter]");
    var KH = class {
      constructor(FF) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = FF => {
          const LF = FF.text;
          if (LF && LF.length) try {
            (JSON.parse(LF).quota_limited || []).forEach((FF => {
              WH.info(`${FF||"events"} is quota limited.`), this.serverLimits[FF] = (new Date).getTime() + 6e4
            }))
          } catch (FF) {
            return void WH.warn(`could not rate limit - continuing. Error: "${null==FF?void 0:FF.message}"`, {
              text: LF
            })
          }
        }, this.instance = FF, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var FF;
        return (null === (FF = this.instance.config.rate_limiting) || void 0 === FF ? void 0 : FF.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var FF;
        return Math.max((null === (FF = this.instance.config.rate_limiting) || void 0 === FF ? void 0 : FF.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var LF, yF, EF;
        const {
          captureEventsBurstLimit: VF,
          captureEventsPerSecond: UF
        } = this, ZF = (new Date).getTime(), pF = null !== (LF = null === (yF = this.instance.persistence) || void 0 === yF ? void 0 : yF.get_property("$capture_rate_limit")) && void 0 !== LF ? LF : {
          tokens: VF,
          last: ZF
        };
        pF.tokens += (ZF - pF.last) / 1e3 * UF, pF.last = ZF, pF.tokens > VF && (pF.tokens = VF);
        const uF = 1 > pF.tokens;
        if (uF || FF || (pF.tokens = Math.max(0, pF.tokens - 1)), uF && !FF) {
          const FF = (Xy(pF.dropped) ? pF.dropped : 0) + 1;
          pF.dropped = FF, !this.lastEventRateLimited && this._captureWarning(FF) && (pF.dropped = 0)
        }
        return this.lastEventRateLimited = uF, null === (EF = this.instance.persistence) || void 0 === EF || EF.set_property("$capture_rate_limit", pF), {
          isRateLimited: uF,
          remainingTokens: pF.tokens
        }
      }
      _isPropertyAllowed(FF) {
        const LF = this.instance.config.property_denylist;
        return !Qy(LF) || !LF.includes(FF)
      }
      _triggeringPage() {
        var FF;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Fy ? void 0 : Fy.pathname)) return `${null!==(FF=Fy.origin)&&void 0!==FF?FF:""}${Fy.pathname}`
      }
      _captureWarning(FF) {
        var LF, yF;
        const {
          captureEventsBurstLimit: EF,
          captureEventsPerSecond: VF
        } = this, UF = this._triggeringPage(), ZF = this._isPropertyAllowed("$session_id") ? null === (LF = (yF = this.instance).get_session_id) || void 0 === LF ? void 0 : LF.call(yF) : void 0, pF = [`${FF} event(s) dropped since the last warning`, UF ? `triggered on ${UF}` : void 0, ZF ? `session ${ZF}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${pF}. Config is set to ${VF} events per second and ${EF} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(FF) {
        const LF = this.serverLimits[FF || "events"] || !1;
        return !1 !== LF && (new Date).getTime() < LF
      }
    };
    const cH = cZ("[RemoteConfig]");
    var mH = class {
      constructor(FF) {
        this._instance = FF
      }
      get remoteConfig() {
        var FF;
        return null === (FF = py._POSTHOG_REMOTE_CONFIG) || void 0 === FF || null === (FF = FF[this._instance.config.token]) || void 0 === FF ? void 0 : FF.config
      }
      _loadRemoteConfigJs(FF) {
        var LF, yF, EF;
        (null === (LF = py.__PosthogExtensions__) || void 0 === LF ? void 0 : LF.loadExternalDependency) ? null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (EF = yF.loadExternalDependency) || void 0 === EF || EF.call(yF, this._instance, "remote-config", (() => FF(this.remoteConfig))): FF()
      }
      _loadRemoteConfigJSON(FF) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: FF
        })
      }
      load() {
        try {
          if (this.remoteConfig) return cH.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void cH.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((FF => {
            if (!FF) return cH.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((FF => {
              this._onRemoteConfig(FF.json, FF)
            }));
            this._onRemoteConfig(FF)
          }))
        } catch (EF) {
          cH.error("Error loading remote config", EF), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(FF, LF) {
        !FF && LF && (0 === LF.statusCode ? LF.error || cH.warn("Failed to fetch remote config from PostHog.") : cH.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(FF ? {
            ok: !0,
            config: FF
          } : {
            ok: !1
          })
        } catch (FF) {
          cH.error("Error applying remote config", FF)
        }
        if (!1 !== (null == FF ? void 0 : FF.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var yF;
          null === (yF = this._instance.featureFlags) || void 0 === yF || yF.ensureFlagsLoaded()
        } catch (FF) {
          cH.error("Error loading feature flags", FF)
        }
      }
    };
    var hH = Uint8Array,
      zH = Uint16Array,
      BH = Uint32Array,
      oH = new hH([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      sH = new hH([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      SH = new hH([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      lH = function(FF, LF) {
        for (var yF = new zH(31), EF = 0; 31 > EF; ++EF) yF[EF] = LF += 1 << FF[EF - 1];
        var VF = new BH(yF[30]);
        for (EF = 1; 30 > EF; ++EF)
          for (var UF = yF[EF]; yF[EF + 1] > UF; ++UF) VF[UF] = UF - yF[EF] << 5 | EF;
        return [yF, VF]
      },
      OH = lH(oH, 2),
      jH = OH[1];
    OH[0][28] = 258, jH[258] = 28;
    for (var YH = lH(sH, 0)[1], xH = new zH(32768), TH = 0; 32768 > TH; ++TH) {
      var iH = (43690 & TH) >>> 1 | (21845 & TH) << 1;
      xH[TH] = ((65280 & (iH = (61680 & (iH = (52428 & iH) >>> 2 | (13107 & iH) << 2)) >>> 4 | (3855 & iH) << 4)) >>> 8 | (255 & iH) << 8) >>> 1
    }
    var dH = function(FF, LF, yF) {
        for (var EF = FF.length, VF = 0, UF = new zH(LF); EF > VF; ++VF) ++UF[FF[VF] - 1];
        var ZF, pF = new zH(LF);
        for (VF = 0; LF > VF; ++VF) pF[VF] = pF[VF - 1] + UF[VF - 1] << 1;
        if (yF) {
          ZF = new zH(1 << LF);
          var uF = 15 - LF;
          for (VF = 0; EF > VF; ++VF)
            if (FF[VF])
              for (var HF = VF << 4 | FF[VF], NF = LF - FF[VF], rF = pF[FF[VF] - 1]++ << NF, AF = rF | (1 << NF) - 1; AF >= rF; ++rF) ZF[xH[rF] >>> uF] = HF
        } else
          for (ZF = new zH(EF), VF = 0; EF > VF; ++VF) ZF[VF] = xH[pF[FF[VF] - 1]++] >>> 15 - FF[VF];
        return ZF
      },
      FN = new hH(288);
    for (TH = 0; 144 > TH; ++TH) FN[TH] = 8;
    for (TH = 144; 256 > TH; ++TH) FN[TH] = 9;
    for (TH = 256; 280 > TH; ++TH) FN[TH] = 7;
    for (TH = 280; 288 > TH; ++TH) FN[TH] = 8;
    var LN = new hH(32);
    for (TH = 0; 32 > TH; ++TH) LN[TH] = 5;
    var yN = dH(FN, 9, 0),
      EN = dH(LN, 5, 0),
      VN = function(FF) {
        return (FF / 8 | 0) + (7 & FF && 1)
      },
      UN = function(FF, LF, yF) {
        (null == LF || 0 > LF) && (LF = 0), (null == yF || yF > FF.length) && (yF = FF.length);
        var EF = new(FF instanceof zH ? zH : FF instanceof BH ? BH : hH)(yF - LF);
        return EF.set(FF.subarray(LF, yF)), EF
      },
      ZN = function(FF, LF, yF) {
        var EF = LF / 8 | 0;
        FF[EF] |= yF <<= 7 & LF, FF[EF + 1] |= yF >>> 8
      },
      pN = function(FF, LF, yF) {
        var EF = LF / 8 | 0;
        FF[EF] |= yF <<= 7 & LF, FF[EF + 1] |= yF >>> 8, FF[EF + 2] |= yF >>> 16
      },
      uN = function(FF, LF) {
        for (var yF = [], EF = 0; FF.length > EF; ++EF) FF[EF] && yF.push({
          s: EF,
          f: FF[EF]
        });
        var VF = yF.length,
          UF = yF.slice();
        if (!VF) return [new hH(0), 0];
        if (1 == VF) {
          var ZF = new hH(yF[0].s + 1);
          return ZF[yF[0].s] = 1, [ZF, 1]
        }
        yF.sort((function(FF, LF) {
          return FF.f - LF.f
        })), yF.push({
          s: -1,
          f: 25001
        });
        var pF = yF[0],
          uF = yF[1],
          HF = 0,
          NF = 1,
          rF = 2;
        for (yF[0] = {
            s: -1,
            f: pF.f + uF.f,
            l: pF,
            r: uF
          }; NF != VF - 1;) pF = yF[yF[rF].f > yF[HF].f ? HF++ : rF++], uF = yF[HF != NF && yF[rF].f > yF[HF].f ? HF++ : rF++], yF[NF++] = {
          s: -1,
          f: pF.f + uF.f,
          l: pF,
          r: uF
        };
        var AF = UF[0].s;
        for (EF = 1; VF > EF; ++EF) UF[EF].s > AF && (AF = UF[EF].s);
        var CF = new zH(AF + 1),
          JF = HN(yF[NF - 1], CF, 0);
        if (JF > LF) {
          EF = 0;
          var GF = 0,
            eF = JF - LF,
            bF = 1 << eF;
          for (UF.sort((function(FF, LF) {
              return CF[LF.s] - CF[FF.s] || FF.f - LF.f
            })); VF > EF; ++EF) {
            var vF = UF[EF].s;
            if (LF >= CF[vF]) break;
            GF += bF - (1 << JF - CF[vF]), CF[vF] = LF
          }
          for (GF >>>= eF; GF > 0;) {
            var QF = UF[EF].s;
            LF > CF[QF] ? GF -= 1 << LF - CF[QF]++ - 1 : ++EF
          }
          for (; EF >= 0 && GF; --EF) {
            var MF = UF[EF].s;
            CF[MF] == LF && (--CF[MF], ++GF)
          }
          JF = LF
        }
        return [new hH(CF), JF]
      },
      HN = function(FF, LF, yF) {
        return -1 == FF.s ? Math.max(HN(FF.l, LF, yF + 1), HN(FF.r, LF, yF + 1)) : LF[FF.s] = yF
      },
      NN = function(FF) {
        for (var LF = FF.length; LF && !FF[--LF];);
        for (var yF = new zH(++LF), EF = 0, VF = FF[0], UF = 1, ZF = function(FF) {
            yF[EF++] = FF
          }, pF = 1; LF >= pF; ++pF)
          if (FF[pF] == VF && pF != LF) ++UF;
          else {
            if (!VF && UF > 2) {
              for (; UF > 138; UF -= 138) ZF(32754);
              UF > 2 && (ZF(UF > 10 ? UF - 11 << 5 | 28690 : UF - 3 << 5 | 12305), UF = 0)
            } else if (UF > 3) {
              for (ZF(VF), --UF; UF > 6; UF -= 6) ZF(8304);
              UF > 2 && (ZF(UF - 3 << 5 | 8208), UF = 0)
            }
            for (; UF--;) ZF(VF);
            UF = 1, VF = FF[pF]
          } return [yF.subarray(0, EF), LF]
      },
      rN = function(FF, LF) {
        for (var yF = 0, EF = 0; LF.length > EF; ++EF) yF += FF[EF] * LF[EF];
        return yF
      },
      AN = function(FF, LF, yF) {
        var EF = yF.length,
          VF = VN(LF + 2);
        FF[VF] = 255 & EF, FF[VF + 1] = EF >>> 8, FF[VF + 2] = 255 ^ FF[VF], FF[VF + 3] = 255 ^ FF[VF + 1];
        for (var UF = 0; EF > UF; ++UF) FF[VF + UF + 4] = yF[UF];
        return 8 * (VF + 4 + EF)
      },
      CN = function(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF) {
        ZN(LF, NF++, yF), ++VF[256];
        for (var rF = uN(VF, 15), AF = rF[0], CF = rF[1], JF = uN(UF, 15), GF = JF[0], eF = JF[1], bF = NN(AF), vF = bF[0], QF = bF[1], MF = NN(GF), wF = MF[0], aF = MF[1], RF = new zH(19), qF = 0; vF.length > qF; ++qF) RF[31 & vF[qF]]++;
        for (qF = 0; wF.length > qF; ++qF) RF[31 & wF[qF]]++;
        for (var gF = uN(RF, 7), fF = gF[0], tF = gF[1], XF = 19; XF > 4 && !fF[SH[XF - 1]]; --XF);
        var kF, PF, nF, IF, DF = HF + 5 << 3,
          WF = rN(VF, FN) + rN(UF, LN) + ZF,
          KF = rN(VF, AF) + rN(UF, GF) + ZF + 14 + 3 * XF + rN(RF, fF) + (2 * RF[16] + 3 * RF[17] + 7 * RF[18]);
        if (WF >= DF && KF >= DF) return AN(LF, NF, FF.subarray(uF, uF + HF));
        if (ZN(LF, NF, 1 + (WF > KF)), NF += 2, WF > KF) {
          kF = dH(AF, CF, 0), PF = AF, nF = dH(GF, eF, 0), IF = GF;
          var cF = dH(fF, tF, 0);
          for (ZN(LF, NF, QF - 257), ZN(LF, NF + 5, aF - 1), ZN(LF, NF + 10, XF - 4), NF += 14, qF = 0; XF > qF; ++qF) ZN(LF, NF + 3 * qF, fF[SH[qF]]);
          NF += 3 * XF;
          for (var mF = [vF, wF], hF = 0; 2 > hF; ++hF) {
            var zF = mF[hF];
            for (qF = 0; zF.length > qF; ++qF) ZN(LF, NF, cF[BF = 31 & zF[qF]]), NF += fF[BF], BF > 15 && (ZN(LF, NF, zF[qF] >>> 5 & 127), NF += zF[qF] >>> 12)
          }
        } else kF = yN, PF = FN, nF = EN, IF = LN;
        for (qF = 0; pF > qF; ++qF)
          if (EF[qF] > 255) {
            var BF;
            pN(LF, NF, kF[257 + (BF = EF[qF] >>> 18 & 31)]), NF += PF[BF + 257], BF > 7 && (ZN(LF, NF, EF[qF] >>> 23 & 31), NF += oH[BF]);
            var oF = 31 & EF[qF];
            pN(LF, NF, nF[oF]), NF += IF[oF], oF > 3 && (pN(LF, NF, EF[qF] >>> 5 & 8191), NF += sH[oF])
          } else pN(LF, NF, kF[EF[qF]]), NF += PF[EF[qF]];
        return pN(LF, NF, kF[256]), NF + PF[256]
      },
      JN = new BH([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      GN = (new hH(0), function() {
        for (var FF = new BH(256), LF = 0; 256 > LF; ++LF) {
          for (var yF = LF, EF = 9; --EF;) yF = (1 & yF && 3988292384) ^ yF >>> 1;
          FF[LF] = yF
        }
        return FF
      }()),
      eN = function(FF, LF, yF) {
        for (; yF; ++LF) FF[LF] = yF, yF >>>= 8
      };
    const bN = !!yy || !!Ly,
      vN = new WeakMap,
      QN = "text/plain";
    let MN = 0,
      wN = !1;
    const aN = (FF, LF) => {
        const [yF, EF] = FF.split("#"), [VF, UF] = yF.split("?");
        if (!UF) return FF;
        const ZF = UF.split("&").filter((FF => FF.split("=")[0] !== LF)).join("&");
        return `${VF}${ZF?`?${ZF}`:""}${EF?`#${EF}`:""}`
      },
      RN = function(FF, LF) {
        let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var EF;
        const [VF, UF] = FF.split("?"), ZF = vV({}, LF), pF = null !== (EF = null == UF ? void 0 : UF.split("&").map((FF => {
          var LF;
          const [EF, VF] = FF.split("="), UF = yF && null !== (LF = ZF[EF]) && void 0 !== LF ? LF : VF;
          return delete ZF[EF], `${EF}=${UF}`
        }))) && void 0 !== EF ? EF : [], uF = function(FF) {
          let LF, yF, EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const VF = [];
          return hZ(FF, (function(FF, EF) {
            Ry(FF) || Ry(EF) || "undefined" === EF || (LF = encodeURIComponent((FF => FF instanceof File)(FF) ? FF.name : FF.toString()), yF = encodeURIComponent(EF), VF[VF.length] = yF + "=" + LF)
          })), VF.join(EF)
        }(ZF);
        return uF && pF.push(uF), pF.length > 0 ? `${VF}?${pF.join("&")}` : VF
      },
      qN = FF => {
        if (FF._encodedBody) return FF._encodedBody;
        const {
          data: LF,
          compression: yF
        } = FF;
        if (!LF) return;
        if (yF === eH.GZipJS) {
          const FF = function(FF, LF) {
            void 0 === LF && (LF = {});
            var yF = function() {
                var FF = 4294967295;
                return {
                  p(LF) {
                    for (var yF = FF, EF = 0; LF.length > EF; ++EF) yF = GN[255 & yF ^ LF[EF]] ^ yF >>> 8;
                    FF = yF
                  },
                  d: () => 4294967295 ^ FF
                }
              }(),
              EF = FF.length;
            yF.p(FF);
            var VF, UF, ZF, pF, uF = (pF = 10 + ((VF = LF).filename && VF.filename.length + 1 || 0), function(FF, LF, yF, EF, VF, UF) {
                var ZF = FF.length,
                  pF = new hH(EF + ZF + 5 * (1 + Math.floor(ZF / 7e3)) + 8),
                  uF = pF.subarray(EF, pF.length - 8),
                  HF = 0;
                if (!LF || 8 > ZF)
                  for (var NF = 0; ZF >= NF; NF += 65535) {
                    var rF = NF + 65535;
                    ZF > rF ? HF = AN(uF, HF, FF.subarray(NF, rF)) : (uF[NF] = UF, HF = AN(uF, HF, FF.subarray(NF, ZF)))
                  } else {
                    for (var AF = JN[LF - 1], CF = AF >>> 13, JF = 8191 & AF, GF = (1 << yF) - 1, eF = new zH(32768), bF = new zH(GF + 1), vF = Math.ceil(yF / 3), QF = 2 * vF, MF = function(LF) {
                        return (FF[LF] ^ FF[LF + 1] << vF ^ FF[LF + 2] << QF) & GF
                      }, wF = new BH(25e3), aF = new zH(288), RF = new zH(32), qF = 0, gF = 0, fF = (NF = 0, 0), tF = 0, XF = 0; ZF > NF; ++NF) {
                      var kF = MF(NF),
                        PF = 32767 & NF,
                        nF = bF[kF];
                      if (eF[PF] = nF, bF[kF] = PF, NF >= tF) {
                        var IF = ZF - NF;
                        if ((qF > 7e3 || fF > 24576) && IF > 423) {
                          HF = CN(FF, uF, 0, wF, aF, RF, gF, fF, XF, NF - XF, HF), fF = qF = gF = 0, XF = NF;
                          for (var DF = 0; 286 > DF; ++DF) aF[DF] = 0;
                          for (DF = 0; 30 > DF; ++DF) RF[DF] = 0
                        }
                        var WF = 2,
                          KF = 0,
                          cF = JF,
                          mF = PF - nF & 32767;
                        if (IF > 2 && kF == MF(NF - mF))
                          for (var hF = Math.min(CF, IF) - 1, zF = Math.min(32767, NF), BF = Math.min(258, IF); zF >= mF && --cF && PF != nF;) {
                            if (FF[NF + WF] == FF[NF + WF - mF]) {
                              for (var oF = 0; BF > oF && FF[NF + oF] == FF[NF + oF - mF]; ++oF);
                              if (oF > WF) {
                                if (WF = oF, KF = mF, oF > hF) break;
                                var sF = Math.min(mF, oF - 2),
                                  SF = 0;
                                for (DF = 0; sF > DF; ++DF) {
                                  var lF = NF - mF + DF + 32768 & 32767,
                                    OF = lF - eF[lF] + 32768 & 32767;
                                  OF > SF && (SF = OF, nF = lF)
                                }
                              }
                            }
                            mF += (PF = nF) - (nF = eF[PF]) + 32768 & 32767
                          }
                        if (KF) {
                          wF[fF++] = 268435456 | jH[WF] << 18 | YH[KF];
                          var jF = 31 & jH[WF],
                            YF = 31 & YH[KF];
                          gF += oH[jF] + sH[YF], ++aF[257 + jF], ++RF[YF], tF = NF + WF, ++qF
                        } else wF[fF++] = FF[NF], ++aF[FF[NF]]
                      }
                    }
                    HF = CN(FF, uF, UF, wF, aF, RF, gF, fF, XF, NF - XF, HF)
                  }
                return UN(pF, 0, EF + VN(HF) + 8)
              }(UF = FF, null == (ZF = LF).level ? 6 : ZF.level, null == ZF.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(UF.length)))) : 12 + ZF.mem, pF, 0, !0)),
              HF = uF.length;
            return function(FF, LF) {
              var yF = LF.filename;
              if (FF[0] = 31, FF[1] = 139, FF[2] = 8, FF[8] = 2 > LF.level ? 4 : 9 == LF.level ? 2 : 0, FF[9] = 3, 0 != LF.mtime && eN(FF, 4, Math.floor(new Date(LF.mtime || Date.now()) / 1e3)), yF) {
                FF[3] = 8;
                for (var EF = 0; yF.length >= EF; ++EF) FF[EF + 10] = yF.charCodeAt(EF)
              }
            }(uF, LF), eN(uF, HF - 8, yF.d()), eN(uF, HF - 4, EF), uF
          }(function(FF) {
            var LF = FF.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(FF);
            for (var yF = new hH(FF.length + (FF.length >>> 1)), EF = 0, VF = function(FF) {
                yF[EF++] = FF
              }, UF = 0; LF > UF; ++UF) {
              if (EF + 5 > yF.length) {
                var ZF = new hH(EF + 8 + (LF - UF << 1));
                ZF.set(yF), yF = ZF
              }
              var pF = FF.charCodeAt(UF);
              128 > pF ? VF(pF) : 2048 > pF ? (VF(192 | pF >>> 6), VF(128 | 63 & pF)) : pF > 55295 && 57344 > pF ? (VF(240 | (pF = 65536 + (1047552 & pF) | 1023 & FF.charCodeAt(++UF)) >>> 18), VF(128 | pF >>> 12 & 63), VF(128 | pF >>> 6 & 63), VF(128 | 63 & pF)) : (VF(224 | pF >>> 12), VF(128 | pF >>> 6 & 63), VF(128 | 63 & pF))
            }
            return UN(yF, 0, EF)
          }(cu(LF)), {
            mtime: 0
          });
          return {
            contentType: QN,
            body: FF.buffer.slice(FF.byteOffset, FF.byteOffset + FF.byteLength),
            estimatedSize: FF.byteLength
          }
        }
        if (yF === eH.Base64) {
          const FF = function(FF) {
              return FF ? btoa(encodeURIComponent(FF).replace(/%([0-9A-F]{2})/g, ((FF, LF) => String.fromCharCode(parseInt(LF, 16))))) : FF
            }(cu(LF)),
            yF = (FF => "data=" + encodeURIComponent("string" == typeof FF ? FF : cu(FF)))(FF);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: yF,
            estimatedSize: new Blob([yF]).size
          }
        }
        const EF = cu(LF);
        return {
          contentType: "application/json",
          body: EF,
          estimatedSize: new Blob([EF]).size
        }
      },
      gN = FF => {
        const LF = () => "sendBeacon" === FF.transport ? {
          url: RN(FF.url, {
            compression: eH.Base64
          }),
          encodedBody: qN(vV(vV({}, FF), {}, {
            compression: eH.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: aN(FF.url, "compression"),
          encodedBody: qN(vV(vV({}, FF), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let yF;
        try {
          yF = qN(FF)
        } catch (yF) {
          if (vU(FF.compression, hu(FF.url, "compression"))) return KZ.error("Failed to gzip request body, sending uncompressed payload", yF), LF();
          throw yF
        }
        return yF && vU(FF.compression, hu(FF.url, "compression")) && !((EF = yF.body) instanceof ArrayBuffer ? bU(new Uint8Array(EF)) : ArrayBuffer.isView(EF) && bU(new Uint8Array(EF.buffer, EF.byteOffset, EF.byteLength))) ? (wN = !0, LF()) : {
          url: FF.url,
          encodedBody: yF
        };
        var EF
      },
      fN = FF => {
        try {
          return gN(FF)
        } catch (UF) {
          var LF;
          return KZ.error(UF), void(null === (LF = FF.callback) || void 0 === LF || LF.call(FF, {
            statusCode: 0,
            error: UF
          }))
        }
      },
      tN = function() {
        var FF = sy((function*(FF) {
          const LF = yield function(FF) {
            return qU.apply(this, arguments)
          }(cu(FF.data), UF.DEBUG, {
            rethrow: !0
          });
          if (!LF) return FF;
          const yF = yield LF.arrayBuffer();
          return vV(vV({}, FF), {}, {
            _encodedBody: {
              contentType: QN,
              body: yF,
              estimatedSize: yF.byteLength
            }
          })
        }));
        return function(LF) {
          return FF.apply(this, arguments)
        }
      }(),
      XN = /Failed to fetch|NetworkError|Load failed/i,
      kN = FF => "TypeError" === (null == FF ? void 0 : FF.name) && XN.test((null == FF ? void 0 : FF.message) || ""),
      PN = FF => {
        try {
          const LF = function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof FF || !FF) return;
            const yF = FF.trim(),
              EF = /^\d+\s*,/.test(yF) ? yF.slice(0, yF.indexOf(",")).trim() : yF;
            if (/^\d+$/.test(EF)) {
              const FF = 1e3 * Math.min(Number(EF), 300);
              return FF > 0 ? FF : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(EF)) return;
            const VF = /^\w{3} \w{3} /.test(EF) ? EF + " GMT" : EF,
              UF = Date.parse(VF) - LF;
            return Number.isFinite(UF) && UF > 0 ? Math.min(UF, UV) : void 0
          }(FF());
          return Ry(LF) ? void 0 : Math.min(LF, 3e4)
        } catch (FF) {
          return
        }
      },
      nN = FF => {
        const LF = fN(FF);
        if (!LF) return;
        const yF = new yy;
        vN.set(yF, !0);
        const {
          url: EF,
          encodedBody: VF
        } = LF;
        yF.open(FF.method || "GET", EF, !0);
        const {
          contentType: UF,
          body: ZF
        } = null != VF ? VF : {};
        hZ(FF.headers, (function(FF, LF) {
          yF.setRequestHeader(LF, FF)
        })), UF && yF.setRequestHeader("Content-Type", UF), FF.timeout && (yF.timeout = FF.timeout), yF.onreadystatechange = () => {
          if (4 === yF.readyState) {
            var LF;
            const EF = {
              statusCode: yF.status,
              text: yF.responseText
            };
            if (200 === yF.status) try {
              EF.json = JSON.parse(yF.responseText)
            } catch (FF) {}
            null === (LF = FF.callback) || void 0 === LF || LF.call(FF, EF, PN((() => yF.getResponseHeader("Retry-After"))))
          }
        }, yF.send(ZF)
      },
      IN = FF => {
        const LF = fN(FF);
        if (!LF) return;
        const {
          url: yF,
          encodedBody: EF
        } = LF, {
          contentType: VF,
          body: UF,
          estimatedSize: ZF
        } = null != EF ? EF : {}, pF = new Headers;
        hZ(FF.headers, (function(FF, LF) {
          pF.append(LF, FF)
        })), VF && pF.append("Content-Type", VF);
        let uF = null,
          HF = !1;
        if (Ey) {
          const LF = new Ey;
          uF = {
            signal: LF.signal,
            timeout: setTimeout((() => {
              HF = !0;
              try {
                LF.abort(HV("AbortError", "PostHog request timed out" + ((yF = FF.timeout) ? ` after ${yF}ms` : "")))
              } catch (FF) {
                rF(FF)
              }
              var yF
            }), FF.timeout)
          }
        }
        let NF = !1;
        const rF = LF => {
          var yF;
          NF || (NF = !0, HF && "AbortError" === (null == LF ? void 0 : LF.name) || kN(LF) ? KZ.warn(LF) : KZ.error(LF), null === (yF = FF.callback) || void 0 === yF || yF.call(FF, {
            statusCode: 0,
            error: LF
          }))
        };
        let AF = 0;
        const CF = () => {
          MN -= AF, AF = 0, uF && clearTimeout(uF.timeout)
        };
        try {
          const LF = vV({
              method: (null == FF ? void 0 : FF.method) || "GET",
              headers: pF,
              referrerPolicy: "strict-origin",
              body: UF,
              signal: null == uF ? void 0 : uF.signal
            }, FF.fetchOptions),
            EF = null != ZF ? ZF : Ry(UF) ? 0 : void 0;
          LF.keepalive = "POST" === LF.method && !FF._keepaliveDisabled && !1 !== LF.keepalive && LF.body === UF && !Ry(EF) && EF >= 0 && 52428.8 > MN + EF, LF.keepalive && (AF = EF, MN += AF), Ly(yF, LF).then((LF => LF.text().then((yF => {
            var EF;
            if (NF) return;
            const VF = {
              statusCode: LF.status,
              text: yF
            };
            if (200 === LF.status) try {
              VF.json = JSON.parse(yF)
            } catch (FF) {
              KZ.error(FF)
            }
            NF = !0, CF(), null === (EF = FF.callback) || void 0 === EF || EF.call(FF, VF, PN((() => LF.headers.get("Retry-After"))))
          })))).catch((FF => {
            CF(), rF(FF)
          })).finally(CF)
        } catch (FF) {
          CF(), rF(FF)
        }
      },
      DN = FF => {
        try {
          var LF;
          const {
            url: yF,
            encodedBody: EF
          } = gN(FF), {
            contentType: VF,
            body: UF,
            estimatedSize: ZF
          } = null != EF ? EF : {};
          if (!UF) return;
          const pF = UF instanceof Blob ? UF : new Blob([UF], {
            type: VF
          });
          if (iL.sendBeacon(yF, pF)) return;
          const uF = Qy(FF.data) ? FF.data : null === (LF = FF.data) || void 0 === LF ? void 0 : LF.batch;
          if (Qy(uF) && uF.length > 1 && (null != ZF ? ZF : 0) > 16384) {
            const LF = Math.ceil(uF.length / 2),
              yF = LF => Qy(FF.data) ? LF : vV(vV({}, FF.data), {}, {
                batch: LF
              });
            return DN(vV(vV({}, FF), {}, {
              data: yF(uF.slice(0, LF))
            })), void DN(vV(vV({}, FF), {}, {
              data: yF(uF.slice(LF))
            }))
          }
          KZ.warn(`Beacon of ~${null!=ZF?ZF:0} bytes was rejected by the browser, falling back to ${Ly?"fetch":"XHR"}`), Ly ? IN(vV(vV({}, FF), {}, {
            _keepaliveDisabled: !0
          })) : nN(FF)
        } catch (FF) {
          KZ.warn("Beacon send failed", FF)
        }
      },
      WN = (FF, LF, yF, EF) => {
        const VF = "query" === EF ? "POST" === LF ? "sent_at" : "_" : void 0;
        return RN(yF === eH.GZipJS ? aN(FF, "compression") : FF, vV(vV({}, VF ? {
          [VF]: Date.now().toString()
        } : {}), yF === eH.GZipJS ? {} : {
          compression: yF
        }))
      },
      KN = (() => {
        const FF = [];
        return Ly && FF.push({
          transport: "fetch",
          method: IN
        }), yy && FF.push({
          transport: "XHR",
          method: nN
        }), (null == iL ? void 0 : iL.sendBeacon) && FF.push({
          transport: "sendBeacon",
          method: DN
        }), FF
      })();
    let cN = !bN && -1 === (null == Uy ? void 0 : Uy.indexOf("MSIE")) && -1 === (null == Uy ? void 0 : Uy.indexOf("Mozilla"));

    function mN(FF, LF, yF) {
      var EF, VF, UF;
      yF && (LF = vV(vV({}, LF), {}, {
        callback: FF => yF(FF)
      })), FF.__loaded ? cN ? FF.__request_queue.push(LF) : FF.rateLimiter.isServerRateLimited(LF.batchKey) ? LF.fireCallbackOnDrop && (null === (VF = LF.callback) || void 0 === VF || VF.call(LF, {
        statusCode: 429
      })) : (LF.transport = LF.transport || FF.config.api_transport, LF.headers = vV(vV({}, FF.config.request_headers), LF.headers), LF.compression = "best-available" === LF.compression ? null !== (EF = FF.compression) && void 0 !== EF ? EF : LF.compressionFallback : LF.compression, (Ry(FF.config.disable_beacon) ? FF.config.__preview_disable_beacon : FF.config.disable_beacon) && (LF.disableTransport = ["sendBeacon"]), LF.fetchOptions = LF.fetchOptions || FF.config.fetch_options, ((FF, LF) => {
        var yF, EF, VF;
        const UF = vV(vV({}, FF), {}, {
          callback: null != LF ? LF : LF => {
            var yF;
            return null === (yF = FF.callback) || void 0 === yF ? void 0 : yF.call(FF, LF)
          }
        });
        UF.timeout = UF.timeout || 6e4;
        const ZF = null !== (yF = UF.transport) && void 0 !== yF ? yF : "fetch";
        "sendBeacon" === ZF && Ry(UF.compression) && UF.data && (UF.compression = eH.Base64), "POST" === UF.method && UF.data && ("capture-body" === UF.timestampMode ? UF.data = (FF => {
          var LF, yF;
          const EF = (Qy(FF) ? FF : [FF]).map((FF => vV(vV({}, FF), FF.timestamp instanceof Date && !isNaN(FF.timestamp.getTime()) ? {
              timestamp: FF.timestamp.toISOString()
            } : {}))),
            VF = EF[0];
          return {
            api_key: null !== (LF = null == VF || null === (yF = VF.properties) || void 0 === yF ? void 0 : yF.token) && void 0 !== LF ? LF : null == VF ? void 0 : VF.token,
            batch: EF,
            sent_at: (new Date).toISOString()
          }
        })(UF.data) : "body" === UF.timestampMode && (UF.data = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Qy(FF) ? FF.map((FF => vV(vV({}, FF), {}, {
            sent_at: LF
          }))) : vV(vV({}, FF), {}, {
            sent_at: LF
          })
        }(UF.data))), UF.url = WN(UF.url, UF.method, UF.compression, UF.timestampMode);
        const pF = KN.filter((FF => !UF.disableTransport || !FF.transport || !UF.disableTransport.includes(FF.transport))),
          uF = null !== (EF = null === (VF = function(FF, LF) {
            for (let yF = 0; FF.length > yF; yF++)
              if (LF(FF[yF])) return FF[yF]
          }(pF, (FF => FF.transport === ZF))) || void 0 === VF ? void 0 : VF.method) && void 0 !== EF ? EF : pF[0].method;
        if (!uF) throw new Error("No available transport method");
        const HF = FF => {
          try {
            uF(FF)
          } catch (FF) {
            var LF;
            kN(FF) ? KZ.warn(FF) : KZ.error(FF), null === (LF = UF.callback) || void 0 === LF || LF.call(UF, {
              statusCode: 0,
              error: FF
            })
          }
        };
        "sendBeacon" !== ZF && !UF.preferSyncCompression && UF.data && UF.compression === eH.GZipJS && Vy && "undefined" != typeof Promise && !wN ? tN(UF).then((FF => {
          HF(FF)
        })).catch((LF => {
          if (QU(LF)) return wN = !0, void HF(vV(vV({}, UF), {}, {
            compression: void 0,
            url: WN(FF.url, FF.method, void 0, FF.timestampMode)
          }));
          (FF => {
            if (!FF || "object" != typeof FF) return !1;
            const LF = "name" in FF ? String(FF.name) : "";
            return QU(FF) || LF === eU
          })(LF) && (wN = !0), HF(UF)
        })) : HF(UF)
      })(LF, ((EF, VF) => {
        var UF, ZF, pF;
        FF.rateLimiter.checkForLimiting(EF), 400 > EF.statusCode || null === (UF = (ZF = FF.config).on_request_error) || void 0 === UF || UF.call(ZF, EF), yF ? yF(EF, VF) : null === (pF = LF.callback) || void 0 === pF || pF.call(LF, EF)
      }))) : LF.fireCallbackOnDrop && (null === (UF = LF.callback) || void 0 === UF || UF.call(LF, {
        statusCode: 0
      }))
    }
    var hN = class {
      constructor(FF, LF) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = jy((null == LF ? void 0 : LF.flush_interval_ms) || 3e3, 250, 5e3, KZ.createLogger("flush interval"), 3e3), this._sendRequest = FF
      }
      enqueue(FF) {
        this._queue.push(FF), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const FF = this._queue.length > 0 ? this._formatQueue() : {},
          LF = Object.values(FF);
        [...LF.filter((FF => 0 === FF.url.indexOf("/e"))), ...LF.filter((FF => 0 !== FF.url.indexOf("/e")))].map((FF => {
          this._sendRequestSafely(vV(vV({}, FF), {}, {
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
          const FF = this._formatQueue();
          for (const LF in FF) this._sendRequestSafely(FF[LF])
        }
      }
      _sendRequestSafely(FF, LF) {
        try {
          this._sendRequest(FF, LF)
        } catch (FF) {
          KZ.error(FF)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const FF = {},
          LF = {};
        hZ(this._queue, (yF => {
          var EF;
          const VF = yF,
            UF = ((VF ? VF.batchKey : null) || VF.url) + (VF.batchGroup ? `:${VF.batchGroup}` : "");
          Ry(FF[UF]) && (FF[UF] = vV(vV({}, VF), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), LF[UF] = []), null === (EF = FF[UF].data) || void 0 === EF || EF.push(VF.data), VF.callback && LF[UF].push(VF.callback)
        }));
        for (const yF in LF) {
          const EF = LF[yF];
          EF.length && (FF[yF].callback = FF => {
            for (const LF of EF) LF(FF)
          })
        }
        return this._queue = [], FF
      }
    };
    const zN = ["retriesPerformedSoFar"];
    var BN = class {
        constructor(FF) {
          this._instance = FF, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Ry(xL) && "onLine" in xL.navigator) {
            if (this._areWeOnline = xL.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, jZ(xL, "online", this._onlineListener), jZ(xL, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(FF, LF) {
          let {
            retriesPerformedSoFar: yF
          } = FF, EF = gU(FF, zN);
          ky(yF) && (EF.url = RN(EF.url, {
            retry_count: yF
          })), mN(this._instance, LF ? vV(vV({}, EF), {}, {
            transport: LF
          }) : EF, ((FF, LF) => {
            var VF;
            if (200 !== FF.statusCode && (400 > FF.statusCode || FF.statusCode >= 500)) {
              if ((0 === FF.statusCode ? 3 : 10) > (null != yF ? yF : 0)) return void this._enqueue(vV({
                retriesPerformedSoFar: yF
              }, EF), LF);
              0 === FF.statusCode && KZ.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=yF?yF:0} retries.`)
            }
            null === (VF = EF.callback) || void 0 === VF || VF.call(EF, FF)
          }))
        }
        _enqueue(FF, LF) {
          const yF = FF.retriesPerformedSoFar || 0;
          FF.retriesPerformedSoFar = yF + 1;
          const EF = Math.max(function(FF) {
              const LF = 3e3 * Math.pow(2, FF),
                yF = LF / 2,
                EF = Math.min(18e5, LF),
                VF = (Math.random() - .5) * (EF - yF);
              return Math.ceil(EF + VF)
            }(yF), null != LF ? LF : 0),
            VF = Date.now() + EF;
          this._queue.push({
            retryAt: VF,
            requestOptions: FF
          });
          let UF = `Enqueued failed request for retry in ${EF}`;
          navigator.onLine || (UF += " (Browser is offline)"), KZ.warn(UF), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const FF = Date.now(),
            LF = [],
            yF = this._queue.filter((yF => FF > yF.retryAt || (LF.push(yF), !1)));
          if (this._queue = LF, yF.length > 0)
            for (const {
                requestOptions: EF
              }
              of yF) this.retriableRequest(EF)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Ry(xL) || (this._onlineListener && (xL.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (xL.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: FF
            }
            of this._queue) try {
            this._instance._send_request(vV(vV({}, FF), {}, {
              callback: Qy(FF.data) ? void 0 : FF.callback,
              transport: "sendBeacon"
            }))
          } catch (EF) {
            KZ.error(EF)
          }
          this._queue = []
        }
      },
      oN = class {
        constructor(FF) {
          this._instance = FF, this._updateScrollData = () => {
            var FF, LF, yF, EF;
            this._context || (this._context = {});
            const VF = this.scrollElement(),
              UF = this.scrollY(),
              ZF = VF ? Math.max(0, VF.scrollHeight - VF.clientHeight) : 0,
              pF = UF + ((null == VF ? void 0 : VF.clientHeight) || 0),
              uF = (null == VF ? void 0 : VF.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(UF), this._context.maxScrollY = Math.max(UF, null !== (FF = this._context.maxScrollY) && void 0 !== FF ? FF : 0), this._context.maxScrollHeight = Math.max(ZF, null !== (LF = this._context.maxScrollHeight) && void 0 !== LF ? LF : 0), this._context.lastContentY = pF, this._context.maxContentY = Math.max(pF, null !== (yF = this._context.maxContentY) && void 0 !== yF ? yF : 0), this._context.maxContentHeight = Math.max(uF, null !== (EF = this._context.maxContentHeight) && void 0 !== EF ? EF : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const FF = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), FF
        }
        startMeasuringScrollPosition() {
          jZ(xL, "scroll", this._updateScrollData, {
            capture: !0
          }), jZ(xL, "scrollend", this._updateScrollData, {
            capture: !0
          }), jZ(xL, "resize", this._updateScrollData)
        }
        scrollElement() {
          var FF;
          if (!this._scrollRoot) return null == xL || null === (FF = xL.document) || void 0 === FF ? void 0 : FF.documentElement;
          {
            const FF = Qy(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const yF of FF) {
              var LF;
              const FF = null == xL || null === (LF = xL.document) || void 0 === LF ? void 0 : LF.querySelector(yF);
              if (FF) return FF
            }
          }
        }
        _scrollPosition(FF) {
          var LF, yF;
          const EF = "y" === FF ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const FF = this.scrollElement();
            return FF && FF[EF] || 0
          }
          return xL ? "y" === FF ? xL.scrollY || xL.pageYOffset || (null === (LF = xL.document) || void 0 === LF || null === (LF = LF.documentElement) || void 0 === LF ? void 0 : LF.scrollTop) || 0 : xL.scrollX || xL.pageXOffset || (null === (yF = xL.document) || void 0 === yF || null === (yF = yF.documentElement) || void 0 === yF ? void 0 : yF.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const sN = FF => FH(null == FF ? void 0 : FF.config.mask_personal_data_properties, null == FF ? void 0 : FF.config.custom_personal_data_properties, null == FF ? void 0 : FF.config.disable_capture_url_hashes);
    var SN = class {
        constructor(FF, LF, yF, EF) {
          this._onSessionIdCallback = FF => {
            const LF = this._getStored();
            if (LF && LF.sessionId === FF) return;
            const yF = {
              sessionId: FF,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [QL]: yF
            })
          }, this._instance = FF, this._sessionIdManager = LF, this._persistence = yF, this._sessionSourceParamGenerator = EF || sN, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[QL]
        }
        getSetOnceProps() {
          var FF;
          const LF = null === (FF = this._getStored()) || void 0 === FF ? void 0 : FF.props;
          return LF ? "r" in LF ? LH(LF, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: LF.referringDomain,
            $pathname: LF.initialPathName,
            utm_source: LF.utm_source,
            utm_campaign: LF.utm_campaign,
            utm_medium: LF.utm_medium,
            utm_content: LF.utm_content,
            utm_term: LF.utm_term
          } : {}
        }
        getSessionProps() {
          const FF = {};
          return hZ(sZ(this.getSetOnceProps()), ((LF, yF) => {
            "$current_url" === yF && (yF = "url"), FF[`$session_entry_${Jy(yF)}`] = LF
          })), FF
        }
      },
      lN = class {
        on(FF, LF) {
          return this._events[FF] || (this._events[FF] = []), this._events[FF].push(LF), () => {
            this._events[FF] = this._events[FF].filter((FF => FF !== LF))
          }
        }
        emit(FF, LF) {
          for (const yF of this._events[FF] || []) yF(LF);
          for (const yF of this._events["*"] || []) yF(FF, LF)
        }
        constructor() {
          this._events = {}
        }
      };
    const ON = cZ("[SessionId]"),
      jN = 864e5;
    var YN = class {
      on(FF, LF) {
        return this._eventEmitter.on(FF, LF)
      }
      constructor(FF, LF, yF) {
        var EF;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new lN, this._sessionHasBeenIdleTooLong = (FF, LF) => !(!ky(FF) || !ky(LF)) && Math.abs(FF - LF) > this.sessionTimeoutMs, !FF.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === FF.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = FF.config, this._persistence = FF.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = LF || yp, this._windowIdGenerator = yF || yp;
        const VF = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * jy(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, ON.createLogger("session_idle_timeout_seconds"), 1800), FF.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + VF + "_window_id", this._primary_window_exists_storage_key = "ph_" + VF + "_primary_window_exists", this._canUseSessionStorage()) {
          const FF = qp._parse(this._window_id_storage_key),
            LF = qp._parse(this._primary_window_exists_storage_key);
          FF && !LF ? this._windowId = FF : qp._remove(this._window_id_storage_key), qp._set(this._primary_window_exists_storage_key, !0)
        }(null === (EF = this._config.bootstrap) || void 0 === EF ? void 0 : EF.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(FF) {
        return Ry(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(FF), this._sessionId && FF(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((LF => LF !== FF))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && qp._is_supported()
      }
      _setWindowId(FF) {
        FF !== this._windowId && (this._windowId = FF, this._canUseSessionStorage() && qp._set(this._window_id_storage_key, FF))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? qp._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(FF) {
        const LF = this._lastPersistedActivityTimestamp;
        return !fy(LF) && !fy(FF) && 5e3 > Math.abs(FF - LF)
      }
      _setSessionId(FF, LF, yF) {
        const EF = LF !== this._sessionActivityTimestamp,
          VF = !(FF !== this._sessionId || yF !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = yF, this._sessionActivityTimestamp = LF, this._sessionId = FF, VF && !EF || VF && this._isActivityChangeBelowGranularity(LF) || (this._lastPersistedActivityTimestamp = LF, this._persistence.register({
          [iF]: [LF, FF, yF]
        }))
      }
      _useCrossTabRefreshHardening() {
        var FF;
        const LF = null === (FF = this._config) || void 0 === FF ? void 0 : FF.persistence_save_debounce_ms;
        return ky(LF) && LF > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(iF) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var FF;
        if (fy(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, LF, yF] = this._getSessionId();
        LF === this._sessionId && yF === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [iF]: [this._sessionActivityTimestamp, null !== (FF = this._sessionId) && void 0 !== FF ? FF : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [FF] = this._getSessionId(), LF = ky(FF) ? FF : 0, yF = ky(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(LF, yF)
      }
      _isSessionIdleAfterCrossTabRefresh(FF) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(FF, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const FF = this._persistence.props[iF];
        return Qy(FF) && 2 === FF.length && FF.push(FF[0]), FF || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const yF = (FF => {
              const LF = FF.replace(/-/g, "");
              if (32 !== LF.length) throw new Error("Not a valid UUID");
              if ("7" !== LF[12]) throw new Error("Not a UUIDv7");
              return parseInt(LF.substring(0, 12), 16)
            })(FF);
            return yF > LF + 6e4 ? void ON.error("Bootstrap sessionID cannot be in the future") : yF
          } catch (FF) {
            return void ON.error("Invalid sessionID in bootstrap", FF)
          }
        }(FF);
        return !Ry(yF) && (LF ? this._pendingBootstrapSession = {
          sessionId: FF,
          sessionStartTimestamp: yF
        } : this._setSessionId(FF, (new Date).getTime(), yF), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && xL && (xL.removeEventListener(SL, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && qp._remove(this._primary_window_exists_storage_key)
        }, jZ(xL, SL, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const EF = LF || (new Date).getTime(),
          VF = this._sessionId;
        if (yF) this._lastCookieSyncTimestamp = EF;
        else if (fy(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > EF || EF - this._lastCookieSyncTimestamp >= 1e3) {
          var UF, ZF;
          null === (UF = (ZF = this._persistence).syncCookieProperties) || void 0 === UF || UF.call(ZF), this._lastCookieSyncTimestamp = EF
        }
        let [, pF, uF] = this._getSessionId();
        const HF = !Ry(VF) && pF !== VF,
          NF = this._freshestActivityTimestamp();
        let rF = this._getWindowId();
        const AF = this._pendingBootstrapSession,
          CF = !!AF && (AF.sessionStartTimestamp > EF + 6e4 || EF - AF.sessionStartTimestamp > jN),
          JF = AF ? CF : ky(uF) && Math.abs(EF - uF) > jN;
        let GF = !1,
          eF = HF,
          bF = !pF || !!AF;
        const vF = pF;
        let QF = !bF && !FF && this._sessionHasBeenIdleTooLong(EF, NF);
        if (QF && (QF = this._isSessionIdleAfterCrossTabRefresh(EF), QF || ON.info("cross-tab refresh kept the session alive", {
            sessionId: pF
          }), [, pF, uF] = this._getSessionId(), QF || (bF = !pF || !!AF)), bF || QF || JF) {
          eF = !1;
          const FF = AF && !CF;
          pF = FF ? AF.sessionId : this._sessionIdGenerator(), rF = this._windowIdGenerator(), ON.info("new session ID assigned", {
            sessionId: pF,
            windowId: rF,
            bootstrapped: !!FF,
            changeReason: {
              noSessionId: bF,
              activityTimeout: QF,
              sessionPastMaximumLength: JF
            }
          }), uF = FF ? AF.sessionStartTimestamp : EF, this._pendingBootstrapSession = void 0, GF = !0
        } else rF || (rF = this._windowIdGenerator(), GF = !0), eF = eF || pF !== vF, eF && (ON.info("adopted cross-tab session id", {
          sessionId: pF,
          windowId: rF
        }), GF = !0);
        const MF = ky(NF) && FF && !JF ? NF : EF,
          wF = ky(uF) ? uF : (new Date).getTime();
        this._setWindowId(rF), this._setSessionId(pF, MF, wF), FF || this._resetIdleTimer();
        const aF = {
          noSessionId: bF,
          activityTimeout: QF,
          sessionPastMaximumLength: JF,
          crossTabAdoption: eF
        };
        return GF && this._sessionIdChangedHandlers.forEach((FF => FF(pF, rF, aF))), {
          sessionId: pF,
          windowId: rF,
          sessionStartTimestamp: wF,
          changeReason: GF ? aF : void 0,
          lastActivityTimestamp: NF
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const FF = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: FF
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const xN = function(FF, LF) {
      if (!FF) return !1;
      const yF = FF.userAgent;
      if (yF && Oy(yF, LF)) return !0;
      try {
        const yF = null == FF ? void 0 : FF.userAgentData;
        if ((null == yF ? void 0 : yF.brands) && yF.brands.some((FF => Oy(null == FF ? void 0 : FF.brand, LF)))) return !0
      } catch (FF) {}
      return !!FF.webdriver
    };

    function TN() {
      return (TN = sy((function*() {
        const FF = null == iL ? void 0 : iL.userAgentData;
        if (null == FF ? void 0 : FF.getHighEntropyValues) try {
          const LF = yield FF.getHighEntropyValues(["model"]), yF = null == LF ? void 0 : LF.model;
          return qy(yF) && yF.length > 0 ? yF : void 0
        } catch (FF) {
          return void KZ.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", FF)
        }
      }))).apply(this, arguments)
    }

    function iN(FF, LF) {
      let yF = `$survey_${LF}/${FF.id}`;
      return FF.current_iteration && FF.current_iteration > 0 && (yF = `$survey_${LF}/${FF.id}/${FF.current_iteration}`), yF
    }

    function dN(FF) {
      var LF;
      return !!(null === (LF = FF.conditions) || void 0 === LF || null === (LF = LF.events) || void 0 === LF || null === (LF = LF.values) || void 0 === LF ? void 0 : LF.length)
    }
    const Fr = (FF, LF) => {
        if (!(FF => {
            try {
              new RegExp(FF)
            } catch (FF) {
              return !1
            }
            return !0
          })(LF)) return !1;
        try {
          return new RegExp(LF).test(FF)
        } catch (FF) {
          return !1
        }
      },
      Lr = FF => FF.toLowerCase(),
      yr = {
        exact: (FF, LF) => LF.some((LF => FF.some((FF => LF === FF)))),
        is_not: (FF, LF) => LF.every((LF => FF.every((FF => LF !== FF)))),
        regex: (FF, LF) => LF.some((LF => FF.some((FF => Fr(LF, FF))))),
        not_regex: (FF, LF) => LF.every((LF => FF.every((FF => !Fr(LF, FF))))),
        icontains: (FF, LF) => LF.map(Lr).some((LF => FF.map(Lr).some((FF => LF.includes(FF))))),
        not_icontains: (FF, LF) => LF.map(Lr).every((LF => FF.map(Lr).every((FF => !LF.includes(FF))))),
        gt: (FF, LF) => LF.some((LF => {
          const yF = parseFloat(LF);
          return !isNaN(yF) && FF.some((FF => yF > parseFloat(FF)))
        })),
        lt: (FF, LF) => LF.some((LF => {
          const yF = parseFloat(LF);
          return !isNaN(yF) && FF.some((FF => yF < parseFloat(FF)))
        }))
      };

    function Er(FF, LF) {
      return !FF || Object.entries(FF).every((FF => {
        let [yF, EF] = FF;
        const VF = null == LF ? void 0 : LF[yF];
        if (null == VF) return !1;
        const UF = yr[EF.operator];
        return !!UF && UF(EF.values.map(String), [String(VF)])
      }))
    }

    function Vr(FF, LF, yF) {
      return cu({
        distinct_id: FF,
        userPropertiesToSet: LF,
        userPropertiesToSetOnce: yF
      })
    }
    const Ur = "custom",
      Zr = "i.posthog.com",
      pr = /^\/static\//,
      ur = ["/s/", "/e/", "/i/"];
    var Hr = class {
      constructor(FF) {
        this._regionCache = {}, this.instance = FF
      }
      get apiHost() {
        const FF = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === FF ? "https://us.i.posthog.com" : FF
      }
      get flagsApiHost() {
        const FF = this.instance.config.flags_api_host;
        return FF ? FF.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var FF;
        let LF = null === (FF = this.instance.config.ui_host) || void 0 === FF ? void 0 : FF.replace(/\/$/, "");
        return LF || (LF = this.apiHost.replace(`.${Zr}`, ".posthog.com")), "https://app.posthog.com" === LF ? "https://us.posthog.com" : LF
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Ur), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(FF) {
        if (!pr.test(FF)) return;
        const LF = this.instance.config.asset_host;
        return "string" == typeof LF && LF.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(FF) {
        const LF = mu(FF);
        return LF ? LF.protocol + "//" + LF.host + LF.pathname : void 0
      }
      _prepareEndpoint(FF, LF, yF) {
        if ("ui" === FF) return yF;
        let EF = yF;
        const VF = this.instance.config.rewriteRequestPath;
        if (VF) {
          var UF;
          const FF = (null === (UF = mu(yF)) || void 0 === UF ? void 0 : UF.href) || yF;
          EF = VF(new URL(FF)).toString()
        }
        if (VF && "api" === FF && ur.some((FF => 0 === LF.indexOf(FF)))) {
          const FF = this._urlKey(EF);
          if (FF) {
            const LF = this.apiHost;
            let yF = this._ingestionEndpoints;
            (null == yF ? void 0 : yF.apiHost) === LF && yF.rewriteRequestPath === VF || (yF = {
              apiHost: LF,
              rewriteRequestPath: VF,
              urls: new Set
            }, this._ingestionEndpoints = yF), yF.urls.add(FF)
          }
        }
        return EF
      }
      isIngestionEndpoint(FF) {
        const LF = this._ingestionEndpoints,
          yF = this._urlKey(FF);
        return (null == LF ? void 0 : LF.apiHost) === this.apiHost && LF.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!yF && LF.urls.has(yF)
      }
      endpointFor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (LF && (LF = "/" === LF[0] ? LF : `/${LF}`), "ui" === FF) return this._prepareEndpoint(FF, LF, this.uiHost + LF);
        if ("flags" === FF) return this._prepareEndpoint(FF, LF, this.flagsApiHost + LF);
        if ("assets" === FF) {
          const yF = this._staticAssetHostOverride(LF);
          if (yF) return this._prepareEndpoint(FF, LF, `${yF}${LF}`)
        }
        if (this.region === Ur) return this._prepareEndpoint(FF, LF, this.apiHost + LF);
        const yF = Zr + LF;
        switch (FF) {
          case "assets":
            return this._prepareEndpoint(FF, LF, `https://${this.region}-assets.${yF}`);
          case "api":
            return this._prepareEndpoint(FF, LF, `https://${this.region}.${yF}`)
        }
      }
    };
    const Nr = cZ("[Surveys]"),
      rr = FF => {
        try {
          const LF = (FF => ((FF, LF) => `seenSurvey_${function(FF){return FF.current_iteration&&FF.current_iteration>0?`${FF.id}_${FF.current_iteration}`:FF.id}(LF)}`)(0, FF))(FF);
          if (localStorage.getItem(LF)) return;
          localStorage.setItem(LF, "true")
        } catch (FF) {
          Nr.error("Failed to persist survey seen state", FF)
        }
      },
      Ar = [QH, wH, MH],
      Cr = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: XH
      },
      Jr = cZ("[PostHog ExternalIntegrations]"),
      Gr = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var er = class {
      constructor(FF) {
        this._instance = FF
      }
      _loadScript(FF, LF) {
        var yF, EF;
        null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (EF = yF.loadExternalDependency) || void 0 === EF || EF.call(yF, this._instance, FF, (FF => {
          if (FF) return Jr.error("failed to load script", FF);
          LF()
        }))
      }
      startIfEnabledOrStop() {
        var FF;
        for (const [VF, UF] of Object.entries(null !== (FF = this._instance.config.integrations) && void 0 !== FF ? FF : {})) {
          var LF, yF, EF;
          UF && !(null === (LF = py.__PosthogExtensions__) || void 0 === LF || null === (LF = LF.integrations) || void 0 === LF ? void 0 : LF[VF]) && this._loadScript(Gr[VF], (() => {
            var FF;
            null === (FF = py.__PosthogExtensions__) || void 0 === FF || null === (FF = FF.integrations) || void 0 === FF || null === (FF = FF[VF]) || void 0 === FF || FF.start(this._instance)
          })), !UF && (null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (yF = yF.integrations) || void 0 === yF ? void 0 : yF[VF]) && (null === (EF = py.__PosthogExtensions__) || void 0 === EF || null === (EF = EF.integrations) || void 0 === EF || null === (EF = EF[VF]) || void 0 === EF || EF.stop())
        }
      }
    };
    const br = "autocapture",
      vr = "featureFlags",
      Qr = "logs",
      Mr = "surveys";
    var wr = class {
        constructor(FF) {
          this._instance = FF
        }
        initialize() {}
        get(FF) {
          const LF = this._instance.persistence;
          if ("string" == typeof FF) return null == LF ? void 0 : LF.get_property(FF);
          const yF = {};
          for (const EF of FF) {
            const FF = null == LF ? void 0 : LF.get_property(EF);
            Ry(FF) || (yF[EF] = FF)
          }
          return yF
        }
        set(FF, LF) {
          var yF;
          null === (yF = this._instance.persistence) || void 0 === yF || yF.register("string" == typeof FF ? {
            [FF]: LF
          } : FF)
        }
        remove(FF) {
          var LF;
          null === (LF = this._instance.persistence) || void 0 === LF || LF.unregister(FF)
        }
      },
      ar = class {
        constructor(FF) {
          this.instance = FF, this._logger = KZ, this.kv = new wr(FF), this.onEvent = FF => PH(this.instance._addCaptureHook(((LF, yF) => {
            if (yF) try {
              FF({
                event: LF,
                properties: yF.properties
              })
            } catch (FF) {
              this._logger.error("Browser extension event listener failed", FF)
            }
          }))), this.onRemoteConfig = FF => {
            const LF = LF => {
                try {
                  FF(LF)
                } catch (FF) {
                  this._logger.error("Browser extension remote config listener failed", FF)
                }
              },
              yF = this.instance._internalEventEmitter.on("extensionsRemoteConfig", LF);
            return this.instance._lastRemoteConfig && LF(this.instance._lastRemoteConfig), PH(yF)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var FF;
          return null !== (FF = this.instance.get_property("$device_id")) && void 0 !== FF ? FF : this.distinctId
        }
        get deviceId() {
          const FF = this.instance.get_property(qF);
          return "string" == typeof FF ? FF : void 0
        }
        get library() {
          return {
            name: UF.LIB_NAME,
            version: UF.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var FF, LF;
          return null !== (FF = null === (LF = this.instance.persistence) || void 0 === LF ? void 0 : LF.get_initial_props()) && void 0 !== FF ? FF : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var FF, LF, yF, EF, VF;
            const UF = null === (FF = this.instance.sessionManager) || void 0 === FF ? void 0 : FF.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (LF = null == UF ? void 0 : UF.sessionId) && void 0 !== LF ? LF : "",
              windowId: null !== (yF = null == UF ? void 0 : UF.windowId) && void 0 !== yF ? yF : "",
              sessionStartTimestamp: null !== (EF = null == UF ? void 0 : UF.sessionStartTimestamp) && void 0 !== EF ? EF : 0,
              lastActivityTimestamp: null !== (VF = null == UF ? void 0 : UF.lastActivityTimestamp) && void 0 !== VF ? VF : 0
            }
          } catch (FF) {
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
          return My(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(FF) {
          let LF;
          switch (FF) {
            case vr:
            case "featureFlagsCommon":
              LF = this.instance.featureFlags;
              break;
            case Qr:
              LF = this.instance.logs;
              break;
            case Mr:
              LF = this.instance.surveys;
              break;
            case br:
              LF = this.instance.autocapture
          }
          return LF
        }
        capture(FF, LF, yF) {
          yF ? this.instance.capture(FF, LF, {
            timestamp: yF.timestamp,
            uuid: yF.uuid,
            $set: yF.set,
            $set_once: yF.setOnce
          }) : this.instance.capture(FF, LF)
        }
        registerDynamicEventProperties(FF) {
          return PH(this.instance._registerExtensionEventProperties(FF))
        }
        sendRequest(FF) {
          var LF = this;
          return sy((function*(FF) {
            let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var EF;
            const VF = null !== (EF = yF.target) && void 0 !== EF ? EF : "api",
              UF = LF.instance.requestRouter.endpointFor(VF, FF),
              ZF = "api" === VF && "/i/v1/logs" === FF,
              pF = {
                method: yF.method,
                url: yF.query ? RN(UF, yF.query) : UF,
                data: yF.body,
                headers: yF.headers,
                timeout: yF.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: yF.transport,
                compression: yF.compression,
                compressionFallback: "flags" === yF.target && "best-available" === yF.compression ? Hy.Base64 : void 0,
                timestampMode: yF.sentAt
              };
            return ZF && (pF.batchKey = "logs"), "sendBeacon" === yF.transport ? (LF.instance._send_request(pF), {
              statusCode: 202
            }) : new Promise((FF => {
              pF.callback = FF, LF.instance._send_request(pF)
            }))
          })).apply(this, arguments)
        }
      };
    const Rr = {};
    let qr = 0;
    const gr = () => {},
      fr = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      tr = "Surveys module not available",
      Xr = "sanitize_properties is deprecated. Use before_send instead",
      kr = "Invalid value for property_denylist config: ",
      Pr = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      nr = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Ir = FF => "$" === FF.charAt(0) && !Ay(nr, FF),
      Dr = /^[A-Za-z0-9_-]{1,400}$/,
      Wr = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Kr = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      cr = ["token", "distinct_id", fL],
      mr = "posthog",
      hr = FF => {
        const LF = {};
        return FF && "unset" !== FF ? ("2025-11-30" > FF || (LF.strictMinimumDuration = !0), "2026-05-30" > FF || (LF.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > FF || (LF.streamNetworkBody = !0), "2026-08-30" > FF || (LF.captureJsonLd = !0), LF) : LF
      },
      zr = FF => {
        var LF;
        return vV({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: OZ(null == dL ? void 0 : dL.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: gr,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != FF ? FF : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Fy && qy(null == Fy ? void 0 : Fy.search) && -1 !== Fy.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == xL || null === (LF = xL.location) || void 0 === LF ? void 0 : LF.protocol),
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
          on_request_error(FF) {
            KZ.error("Bad HTTP status: " + FF.statusCode + " " + FF.text)
          },
          get_device_id: FF => FF,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: sL,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: gr
        }, (FF => ({
          rageclick: FF && FF >= "2026-05-30" ? {
            content_ignorelist: lp,
            ignore_text_selection: !0
          } : !FF || "2025-11-30" > FF || {
            content_ignorelist: !0
          },
          capture_pageview: !FF || "2025-05-24" > FF || "history_change",
          session_recording: hr(FF),
          external_scripts_inject_target: FF && FF >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: FF && FF >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: FF && FF >= "2026-05-30" ? 250 : 0,
          split_storage: !(!FF || "2026-05-30" > FF),
          detect_google_search_app: !(!FF || "2026-05-30" > FF),
          disable_capture_url_hashes: !(!FF || "2026-06-25" > FF),
          cookieWinsOnConflict: !(!FF || "unset" === FF || "2026-08-29" > FF)
        }))(FF))
      },
      Br = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      or = FF => {
        const LF = {};
        for (const [VF, UF] of Br) Ry(FF[VF]) || (LF[UF] = FF[VF]);
        const yF = zZ({}, LF, FF),
          EF = FF.__preview_external_dependency_versioned_paths;
        return Ry(EF) || (Ry(FF.strict_script_versioning) && (yF.strict_script_versioning = !!EF), qy(EF) && Ry(FF.asset_host) && (yF.asset_host = EF)), Qy(FF.property_blacklist) && (Ry(FF.property_denylist) ? yF.property_denylist = FF.property_blacklist : Qy(FF.property_denylist) ? yF.property_denylist = [...FF.property_blacklist, ...FF.property_denylist] : KZ.error(kr + FF.property_denylist)), yF
      };
    var sr = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(FF) {
          KZ.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = FF
        }
      },
      Sr = class FF {
        _removeExtension(FF) {
          if (!FF) return;
          const LF = this._extensions.indexOf(FF); - 1 !== LF && this._extensions.splice(LF, 1)
        }
        _replaceExtension(FF, LF) {
          var yF;
          return this._removeExtension(FF), this._extensions.push(LF), null === (yF = LF.initialize) || void 0 === yF || yF.call(LF), LF
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const FF = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!FF && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let LF, yF, EF;
          FF ? (LF = `persistence is set to '${this.config.persistence}'`, yF = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", EF = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (LF = "persistence is disabled (disable_persistence is true)", yF = "on every page load", EF = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${LF} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${yF}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${EF}`)
        }
        _syncCookielessIdentity() {
          const FF = this.persistence;
          if (!FF || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || FF.load(!0);
          const LF = this.get_distinct_id();
          if (!LF || "$posthog_cookieless" === LF) {
            const LF = this.config.get_device_id(yp());
            this.register({
              distinct_id: LF,
              $device_id: LF
            }), FF.set_property(vL, BL)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var FF, LF;
          return null !== (FF = null === (LF = this.featureFlags) || void 0 === LF ? void 0 : LF.hasLoadedFlags) && void 0 !== FF && FF
        }
        get flagsEndpointWasHit() {
          var FF, LF;
          return null !== (FF = null === (LF = this.featureFlags) || void 0 === LF ? void 0 : LF.hasLoadedFlags) && void 0 !== FF && FF
        }
        constructor() {
          var LF;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new sr, this._personProcessingSetOncePropertiesSent = !1, this.version = UF.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new lN, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = zr(), this.SentryIntegration = fu, this.sentryIntegration = FF => function(FF, LF) {
            const yF = gu(FF, LF);
            return {
              name: qu,
              processEvent: FF => yF(FF)
            }
          }(this, FF), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new oN(this), this.pageViewManager = new tu(this), this.rateLimiter = new KH(this), this.requestRouter = new Hr(this), this.consent = new gp(this), this.externalIntegrations = new er(this);
          const yF = null !== (LF = FF.__defaultExtensionClasses) && void 0 !== LF ? LF : {};
          this.featureFlags = yF.featureFlags && new yF.featureFlags(this), this.toolbar = yF.toolbar && new yF.toolbar(this), this.surveys = yF.surveys && new yF.surveys(this), this.conversations = yF.conversations && new yF.conversations(this), this.logs = yF.logs && new yF.logs(this), this.metrics = yF.metrics && new yF.metrics(this), this.experiments = yF.experiments && new yF.experiments(this), this.exceptions = yF.exceptions && new yF.exceptions(this), this.people = {
            set: (FF, LF, yF) => {
              const EF = qy(FF) ? {
                [FF]: LF
              } : FF;
              this.setPersonProperties(EF), null == yF || yF({})
            },
            set_once: (FF, LF, yF) => {
              const EF = qy(FF) ? {
                [FF]: LF
              } : FF;
              this.setPersonProperties(void 0, EF), null == yF || yF({})
            }
          }, this.on("eventCaptured", (FF => KZ.info(`send "${null==FF?void 0:FF.event}"`, FF)))
        }
        init(LF, yF, EF) {
          if (EF && EF !== mr) {
            var VF;
            const UF = null !== (VF = Rr[EF]) && void 0 !== VF ? VF : new FF;
            return UF._init(LF, yF, EF), Rr[EF] = UF, Rr[mr][EF] = UF, UF
          }
          return this._init(LF, yF, EF)
        }
        _init(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            yF = arguments.length > 2 ? arguments[2] : void 0;
          var EF, VF, ZF;
          const pF = qy(FF) ? FF.trim() : "";
          if (!pF) return KZ.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var uF;
          if (this.__loaded) return pF !== (null === (uF = this.config) || void 0 === uF ? void 0 : uF.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${pF}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = zr(LF.defaults), LF.debug = this._checkLocalStorageForDebug(LF.debug), this._originalUserConfig = LF, this._triggered_notifs = [], LF.person_profiles ? this._initialPersonProfilesConfig = LF.person_profiles : LF.process_person && (this._initialPersonProfilesConfig = LF.process_person);
          const HF = zr(LF.defaults),
            NF = or(LF),
            rF = zZ({}, HF, NF, {
              name: yF,
              token: pF
            });
          wy(HF.rageclick) && wy(NF.rageclick) && (rF.rageclick = zZ({}, HF.rageclick, NF.rageclick)), wy(HF.session_recording) && wy(NF.session_recording) && (rF.session_recording = zZ({}, HF.session_recording, NF.session_recording)), this.set_config(rF), this.config.on_xhr_error && KZ.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = LF.disable_compression ? void 0 : eH.GZipJS;
          const AF = this._is_persistence_disabled(),
            CF = !this._inCookielessMode();
          if (this.persistence = new GH(this.config, AF, !0, CF), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new GH(vV(vV({}, this.config), {}, {
              persistence: "sessionStorage"
            }), AF, !1, CF), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !AF && qp._is_supported()) {
            const FF = qp._parse(this._sessionRegisteredPropertiesStorageKey);
            Qy(FF) && FF.forEach((FF => {
              qy(FF) && this._sessionRegisteredPropKeys.add(FF)
            }))
          } else qp._remove(this._sessionRegisteredPropertiesStorageKey);
          const JF = vV({}, this.persistence.props),
            GF = vV({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new hN(((FF, LF) => this._send_retriable_request(FF, LF)), this.config.request_queue_config), this._retryQueue = new BN(this), this.__request_queue = [];
          const eF = this._inCookielessMode();
          eF || (this.sessionManager = new YN(this), this.sessionPropsManager = new SN(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((FF, LF, yF) => {
            ((null == yF ? void 0 : yF.activityTimeout) || (null == yF ? void 0 : yF.sessionPastMaximumLength) || (null == yF ? void 0 : yF.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (KZ.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(eF)
          }), 0)) : (KZ.info("Initializing extensions synchronously"), this._initExtensions(eF)), UF.DEBUG = UF.DEBUG || this.config.debug, UF.DEBUG && KZ.info("Starting in debug mode", {
            this: this,
            config: LF,
            thisC: vV({}, this.config),
            p: JF,
            s: GF
          }), this.config.identity_distinct_id && !(null === (EF = LF.bootstrap) || void 0 === EF ? void 0 : EF.distinctID) && (LF.bootstrap = vV(vV({}, LF.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const bF = null === (VF = LF.bootstrap) || void 0 === VF ? void 0 : VF.distinctID;
          if (this._hasStableInitialDistinctId = !!bF && !gy(bF), null === (ZF = LF.bootstrap) || void 0 === ZF ? void 0 : ZF.distinctID) {
            const FF = LF.bootstrap.distinctID,
              yF = this.get_distinct_id(),
              EF = this.persistence.get_property(vL);
            if (LF.bootstrap.isIdentifiedID && null != yF && yF !== FF && "anonymous" === EF) this.identify(FF);
            else if (LF.bootstrap.isIdentifiedID && null != yF && yF !== FF && "identified" === EF) KZ.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const yF = this.config.get_device_id(yp()),
                EF = LF.bootstrap.isIdentifiedID ? yF : FF;
              this.persistence.set_property(vL, LF.bootstrap.isIdentifiedID ? oL : BL), this.register({
                distinct_id: FF,
                $device_id: EF
              })
            }
          }
          if (eF) this.register_once({
            distinct_id: gL,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const FF = this.config.get_device_id(yp());
            this.register_once({
              distinct_id: FF,
              $device_id: FF
            }, ""), this.persistence.set_property(vL, BL)
          }
          return jZ(xL, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), jZ(xL, "pageshow", (() => {
            var FF;
            this._isPageUnloading = !1, this._isShutdown || null === (FF = this._retryQueue) || void 0 === FF || FF.resume()
          })), LF.segment ? Ru(this, (() => this._loaded())) : this._loaded(), My(this.config._onCapture) && this.config._onCapture !== gr && (KZ.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (FF => this.config._onCapture(FF.event, FF)))), this.config.ip && KZ.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return TN.apply(this, arguments)
          }().then((FF => {
            FF && this.register({
              [gF]: FF
            })
          })).catch(gr), this
        }
        _isSharedExtension(FF) {
          const LF = FF;
          return qy(LF.name) && My(LF.setup)
        }
        _enrollExtension(FF, LF) {
          var yF = this;
          this._isSharedExtension(FF) ? LF.push(sy((function*() {
            try {
              yield FF.setup(yF._getBrowserClientAdapter())
            } catch (yF) {
              KZ.error(`Failed to set up extension "${FF.name}"`, yF);
              try {
                var LF;
                yield null === (LF = FF.dispose) || void 0 === LF ? void 0 : LF.call(FF)
              } catch (LF) {
                KZ.error(`Failed to dispose extension "${FF.name}"`, LF)
              }
            }
          }))) : this._extensions.push(FF)
        }
        _enrollFeatureFlags() {
          var LF, yF, EF, VF = this;
          const UF = null !== (LF = null === (yF = this.config.__extensionClasses) || void 0 === yF ? void 0 : yF.featureFlags) && void 0 !== LF ? LF : null === (EF = FF.__defaultExtensionClasses) || void 0 === EF ? void 0 : EF.featureFlags;
          var ZF, pF, uF;
          if (UF)
            if (this.featureFlags && this.featureFlags instanceof UF || (null === (ZF = this._featureFlagsReloadingUnsubscribe) || void 0 === ZF || ZF.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new UF(this)), My(this.featureFlags.onReloading) && My(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const FF = this.featureFlags;
                sy((function*() {
                  try {
                    yield FF.setup(VF._getBrowserClientAdapter())
                  } catch (LF) {
                    KZ.error("Failed to set up feature flags", LF);
                    const EF = VF._featureFlagsReloadingUnsubscribe;
                    VF._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == EF || EF()
                    } catch (FF) {
                      KZ.error("Failed to unsubscribe feature flag reloading", FF)
                    }
                    try {
                      yield FF.dispose()
                    } catch (FF) {
                      KZ.error("Failed to dispose feature flags", FF)
                    }
                  }
                }))()
              }
            } else null === (pF = (uF = this.featureFlags).initialize) || void 0 === pF || pF.call(uF)
        }
        _initExtensions(LF) {
          const yF = performance.now(),
            EF = vV(vV({}, FF.__defaultExtensionClasses), this.config.__extensionClasses),
            VF = [];
          var UF, ZF, pF, uF, HF, NF, rF, AF;
          EF.exceptions && this._extensions.push(this.exceptions = null !== (UF = this.exceptions) && void 0 !== UF ? UF : new EF.exceptions(this)), EF.historyAutocapture && this._extensions.push(this.historyAutocapture = new EF.historyAutocapture(this)), EF.tracingHeaders && this._extensions.push(this.tracingHeaders = new EF.tracingHeaders(this)), EF.siteApps && this._extensions.push(this.siteApps = new EF.siteApps(this)), EF.sessionRecording && !LF && this._extensions.push(this.sessionRecording = new EF.sessionRecording(this)), this.config.disable_scroll_properties || VF.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), EF.autocapture && this._enrollExtension(this.autocapture = new EF.autocapture(this), VF), EF.surveys && this._enrollExtension(this.surveys = null !== (ZF = this.surveys) && void 0 !== ZF ? ZF : new EF.surveys(this), VF), EF.logs && this._enrollExtension(this.logs = null !== (pF = this.logs) && void 0 !== pF ? pF : new EF.logs(this), VF), EF.metrics && this._extensions.push(this.metrics = null !== (uF = this.metrics) && void 0 !== uF ? uF : new EF.metrics(this)), EF.conversations && this._extensions.push(this.conversations = null !== (HF = this.conversations) && void 0 !== HF ? HF : new EF.conversations(this)), EF.productTours && this._extensions.push(this.productTours = new EF.productTours(this)), EF.heatmaps && this._extensions.push(this.heatmaps = new EF.heatmaps(this)), EF.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new EF.webVitalsAutocapture(this)), EF.exceptionObserver && this._extensions.push(this.exceptionObserver = new EF.exceptionObserver(this)), EF.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new EF.deadClicksAutocapture(this, Mu)), EF.toolbar && this._extensions.push(this.toolbar = null !== (NF = this.toolbar) && void 0 !== NF ? NF : new EF.toolbar(this)), EF.experiments && this._extensions.push(this.experiments = null !== (rF = this.experiments) && void 0 !== rF ? rF : new EF.experiments(this)), EF.webMCP && this._extensions.push(this.webMCP = null !== (AF = this.webMCP) && void 0 !== AF ? AF : new EF.webMCP(this)), this._extensions.forEach((FF => {
            FF.initialize && VF.push((() => {
              var LF;
              null === (LF = FF.initialize) || void 0 === LF || LF.call(FF)
            }))
          })), VF.push((() => {
            if (this._pendingRemoteConfig) {
              const FF = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((LF => {
                var yF;
                return null === (yF = LF.onRemoteConfig) || void 0 === yF ? void 0 : yF.call(LF, FF)
              }))
            }
          })), this._processInitTaskQueue(VF, yF)
        }
        _processInitTaskQueue(FF, LF) {
          for (; FF.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - LF >= 30 && FF.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(FF, LF)
            }), 0));
            const yF = FF.shift();
            if (yF) try {
              yF()
            } catch (FF) {
              KZ.error("Error initializing extension:", FF)
            }
          }
          const yF = Math.round(performance.now() - LF);
          this.register_for_session({
            [tL]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [XL]: yF
          }), this.config.__preview_deferred_init_extensions && KZ.info(`PostHog extensions initialized (${yF}ms)`)
        }
        _onRemoteConfig(FF) {
          if (!dL || !dL.body) return KZ.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(FF)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = FF), this._lastRemoteConfig = FF, this.compression = void 0, FF.ok) {
            var LF;
            const yF = FF.config;
            yF.supportedCompression && !this.config.disable_compression && (this.compression = Ay(yF.supportedCompression, eH.GZipJS) ? eH.GZipJS : Ay(yF.supportedCompression, eH.Base64) ? eH.Base64 : void 0), (null === (LF = yF.analytics) || void 0 === LF ? void 0 : LF.endpoint) && (this.analyticsDefaultEndpoint = yF.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : sL
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", FF), this._extensions.forEach((LF => {
            var yF;
            return null === (yF = LF.onRemoteConfig) || void 0 === yF ? void 0 : yF.call(LF, FF)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (FF) {
            KZ.critical("`loaded` function failed", FF)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Fy ? void 0 : Fy.hostname)) {
            const FF = Fy.hostname,
              LF = this.config.internal_or_test_user_hostname;
            ("string" == typeof LF ? FF === LF : LF.test(FF)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new mH(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var FF;
          this.is_capturing() && this.config.request_batching && (null === (FF = this._requestQueue) || void 0 === FF || FF.enable())
        }
        _dom_loaded() {
          this.is_capturing() && mZ(this.__request_queue, (FF => this._send_retriable_request(FF))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var FF, LF, yF, EF, VF, UF;
          this._isPageUnloading = !0, null === (FF = this.surveys) || void 0 === FF || null === (LF = FF.handlePageUnload) || void 0 === LF || LF.call(FF), null === (yF = this.metrics) || void 0 === yF || yF.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(OL), null === (EF = this.logs) || void 0 === EF || EF.flushLogs("sendBeacon"), null === (VF = this._requestQueue) || void 0 === VF || VF.unload(), null === (UF = this._retryQueue) || void 0 === UF || UF.unload()) : this._shouldCapturePageleave() && this.capture(OL, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(FF) {
          mN(this, FF)
        }
        _send_retriable_request(FF, LF) {
          this._retryQueue ? this._retryQueue.retriableRequest(FF, LF) : this._send_request(LF ? vV(vV({}, FF), {}, {
            transport: LF
          }) : FF)
        }
        _execute_array(FF) {
          qr++;
          try {
            let LF;
            const yF = [],
              EF = [],
              VF = [];
            mZ(FF, (FF => {
              if (FF)
                if (LF = FF[0], Qy(LF)) VF.push(FF);
                else if (My(FF)) try {
                FF.call(this)
              } catch (LF) {
                KZ.error("Error executing queued PostHog call", FF, LF)
              } else Qy(FF) && "alias" === LF ? yF.push(FF) : Qy(FF) && -1 !== LF.indexOf("capture") && My(this[LF]) ? VF.push(FF) : EF.push(FF)
            }));
            const UF = function(FF, LF) {
              mZ(FF, (function(FF) {
                try {
                  if (Qy(FF[0])) {
                    let yF = LF;
                    hZ(FF, (function(FF) {
                      yF = yF[FF[0]].apply(yF, FF.slice(1))
                    }))
                  } else LF[FF[0]].apply(LF, FF.slice(1))
                } catch (LF) {
                  KZ.error("Error executing queued PostHog call", FF, LF)
                }
              }))
            };
            UF(yF, this), UF(EF, this), UF(VF, this)
          } finally {
            qr--
          }
        }
        push(LF) {
          if (qr > 0 && Qy(LF) && qy(LF[0])) {
            const yF = FF.prototype[LF[0]];
            My(yF) && yF.apply(this, LF.slice(1))
          } else this._execute_array([LF])
        }
        get _facebookClickIdChannel() {
          return {
            property: XF,
            persistenceKey: kF,
            cookieName: "_fbc",
            pattern: Wr,
            register: (FF, LF) => {
              var yF;
              return null === (yF = this.persistence) || void 0 === yF ? void 0 : yF.register({
                [kF]: {
                  value: FF,
                  delivered: LF
                }
              })
            },
            unregister: () => {
              var FF;
              return null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.unregister(kF)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: PF,
            persistenceKey: nF,
            cookieName: "_fbp",
            pattern: Kr,
            register: (FF, LF) => {
              var yF;
              return null === (yF = this.persistence) || void 0 === yF ? void 0 : yF.register({
                [nF]: {
                  value: FF,
                  delivered: LF
                }
              })
            },
            unregister: () => {
              var FF;
              return null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.unregister(nF)
            }
          }
        }
        _getPersistedMetaIdentifier(FF) {
          var LF;
          const yF = null === (LF = this.persistence) || void 0 === LF ? void 0 : LF.get_property(FF.persistenceKey);
          return qy(yF) && FF.pattern.test(yF) ? {
            value: yF,
            delivered: !1
          } : wy(yF) && qy(yF.value) && FF.pattern.test(yF.value) ? {
            value: yF.value,
            delivered: !0 === yF.delivered
          } : void 0
        }
        _storeMetaIdentifier(FF, LF, yF) {
          return LF === (null == yF ? void 0 : yF.value) ? {
            value: LF,
            pending: !yF.delivered
          } : (FF.register(LF, !1), {
            value: LF,
            pending: !0
          })
        }
        _readMetaCookie(FF) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const LF = xZ(FF.cookieName);
          return qy(LF) && FF.pattern.test(LF) ? LF : void 0
        }
        _updateFacebookClickId(FF, LF, yF, EF) {
          if (!this.persistence) return;
          const VF = this._facebookClickIdChannel;
          this.persistence.refreshKey(VF.persistenceKey);
          const UF = this._getPersistedMetaIdentifier(VF);
          if (EF) return void VF.unregister();
          if (yF) return qy(LF) && Wr.test(LF) ? this._storeMetaIdentifier(VF, LF, UF) : void VF.unregister();
          const ZF = qy(FF) && Dr.test(FF) ? FF : void 0,
            pF = this._readMetaCookie(VF);
          return pF && ((FF, LF, yF) => {
            const EF = FF.split(".");
            if (LF) return EF[3] === LF;
            if (!yF) return !0;
            const VF = yF.value.split(".");
            return EF[3] === VF[3] || Number(EF[2]) > Number(VF[2])
          })(pF, ZF, UF) ? this._storeMetaIdentifier(VF, pF, UF) : ZF ? (null == UF ? void 0 : UF.value.split(".")[3]) === ZF ? {
            value: UF.value,
            pending: !UF.delivered
          } : this._storeMetaIdentifier(VF, `fb.1.${Date.now()}.${ZF}`, UF) : UF ? {
            value: UF.value,
            pending: !UF.delivered
          } : void 0
        }
        _updateFacebookBrowserId(FF, LF, yF) {
          if (!this.persistence) return;
          const EF = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(EF.persistenceKey);
          const VF = this._getPersistedMetaIdentifier(EF);
          if (yF) return void EF.unregister();
          if (LF) return qy(FF) && Kr.test(FF) ? this._storeMetaIdentifier(EF, FF, VF) : void EF.unregister();
          const UF = this._readMetaCookie(EF);
          return UF ? this._storeMetaIdentifier(EF, UF, VF) : VF ? {
            value: VF.value,
            pending: !VF.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(FF, LF) {
          if (!this.persistence) return;
          this.persistence.refreshKey(FF.persistenceKey);
          const yF = this._getPersistedMetaIdentifier(FF);
          (null == yF ? void 0 : yF.value) !== LF || yF.delivered || FF.register(LF, !0)
        }
        capture(FF, LF, yF) {
          var EF, VF;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void KZ.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Ry(FF) || !qy(FF)) return void KZ.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === FF && this._inCookielessMode()) return;
          const UF = !this.config.opt_out_useragent_filter && this._is_bot();
          if (UF && !this.config.__preview_capture_bot_pageviews) return;
          const ZF = (null == yF ? void 0 : yF.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == ZF ? void 0 : ZF.isRateLimited) return void KZ.critical("This capture call is ignored due to client rate limiting.");
          let pF;
          (null == LF ? void 0 : LF.$current_url) && !qy(null == LF ? void 0 : LF.$current_url) && (KZ.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == LF || delete LF.$current_url), "$exception" !== FF || (null == yF ? void 0 : yF._originatedFromCaptureException) || KZ.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (pF = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const uF = new Date,
            HF = (null == yF ? void 0 : yF.timestamp) || uF,
            NF = uV(null == yF ? void 0 : yF.uuid, yp);
          let rF = {
            uuid: NF,
            event: FF,
            properties: this.calculateEventProperties(FF, LF || {}, HF, NF)
          };
          "$pageview" === FF && this.config.__preview_capture_bot_pageviews && UF && (rF.event = "$bot_pageview", rF.properties.$browser_type = "bot"), ZF && (rF.properties.$lib_rate_limit_remaining_tokens = ZF.remainingTokens);
          const AF = "$feature_flag_called" === FF && !1 === rF.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == yF ? void 0 : yF.$set) && !AF && (rF.$set = null == yF ? void 0 : yF.$set);
          const CF = wy(null == LF ? void 0 : LF.$set) ? LF.$set : void 0,
            JF = Qy(null == LF ? void 0 : LF.$unset) ? LF.$unset : [],
            GF = (null == yF ? void 0 : yF.$unset) || [],
            eF = FF => {
              var LF;
              const EF = !!(null == yF ? void 0 : yF.$set) && FF in yF.$set;
              return {
                hasProvided: EF || !!CF && FF in CF,
                provided: EF ? null == yF || null === (LF = yF.$set) || void 0 === LF ? void 0 : LF[FF] : null == CF ? void 0 : CF[FF],
                unset: -1 !== JF.indexOf(FF) || -1 !== GF.indexOf(FF)
              }
            },
            bF = eF(XF),
            vF = eF(PF),
            QF = [{
              channel: this._facebookClickIdChannel,
              hasProvided: bF.hasProvided,
              update: this._updateFacebookClickId(null == pF ? void 0 : pF.fbclid, bF.provided, bF.hasProvided, bF.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: vF.hasProvided,
              update: this._updateFacebookBrowserId(vF.provided, vF.hasProvided, vF.unset)
            }];
          for (const {
              channel: XF,
              hasProvided: PF,
              update: nF
            }
            of QF) nF && !0 === rF.properties.$process_person_profile && nF.pending && !PF && !AF && (rF.$set = vV({
            [XF.property]: nF.value
          }, rF.$set));
          const MF = null == yF ? void 0 : yF.$unset;
          MF && (rF.$unset = MF);
          const wF = AF ? void 0 : this._calculate_set_once_properties(null == yF ? void 0 : yF.$set_once, FF !== YL, FF === jL);
          if (wF && (rF.$set_once = wF), (null == yF ? void 0 : yF._noTruncate) || (aF = this.config.properties_string_max_length, rF = function(FF, LF) {
              const yF = new Set;
              return function FF(EF, VF) {
                if (EF !== Object(EF)) return LF ? LF(EF) : EF;
                if (yF.has(EF)) return;
                let UF;
                if (yF.add(EF), Qy(EF)) UF = [], mZ(EF, (LF => {
                  UF.push(FF(LF))
                }));
                else {
                  const LF = {};
                  hZ(Ky(EF) ? SZ(EF) : EF, ((EF, VF) => {
                    yF.has(EF) || (LF[VF] = FF(EF, VF))
                  })), UF = LF
                }
                return UF
              }(FF)
            }(rF, (FF => qy(FF) ? FF.slice(0, aF) : FF))), rF.timestamp = HF, Ry(null == yF ? void 0 : yF.timestamp) || (rF.properties.$event_time_override_provided = !0, rF.properties.$event_time_override_system_time = uF), AF && (rF.properties = function(FF) {
              let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const yF = {},
                EF = LF => {
                  void 0 !== FF[LF] && (yF[LF] = FF[LF])
                };
              return GU.forEach(EF), LF.forEach(EF), yF
            }(rF.properties, cr)), FF === RH || FF === qH) {
            const yF = null == LF ? void 0 : LF[gH],
              EF = null == LF ? void 0 : LF[fH];
            rr({
              id: yF,
              current_iteration: EF
            }), rF.$set = vV(vV({}, rF.$set), {}, {
              [iN({
                id: yF,
                current_iteration: EF
              }, FF === qH ? "responded" : "dismissed")]: !0
            })
          } else FF === aH && (rF.$set = vV(vV({}, rF.$set), {}, {
            [tH]: (new Date).toISOString()
          }));
          var aF;
          if (FF === nH) {
            const FF = null == LF ? void 0 : LF[DH];
            FF && (rF.$set = vV(vV({}, rF.$set), {}, {
              [`${IH}/${FF}`]: (new Date).toISOString()
            }))
          }
          const RF = vV(vV({}, rF.properties.$set), rF.$set);
          if (ay(RF) || this.setPersonPropertiesForFlags(RF), !ty(this.config.before_send)) {
            const FF = this._runBeforeSend(rF);
            if (!FF) return;
            rF = FF, rF.uuid = uV(rF.uuid, yp)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Ir(FF) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const qF = QF.filter((FF => {
            let {
              channel: LF,
              update: yF
            } = FF;
            var EF, VF, UF;
            const ZF = null !== (EF = null === (VF = rF.$set) || void 0 === VF ? void 0 : VF[LF.property]) && void 0 !== EF ? EF : wy(null === (UF = rF.properties) || void 0 === UF ? void 0 : UF.$set) ? rF.properties.$set[LF.property] : void 0;
            return (null == yF ? void 0 : yF.pending) && ZF === yF.value
          }));
          this._internalEventEmitter.emit("eventCaptured", rF);
          const gF = null !== (EF = null == yF ? void 0 : yF._url) && void 0 !== EF ? EF : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            fF = "recordings" === (null == yF ? void 0 : yF._batchKey) || /\/s\/(?:\?|$)/.test(gF),
            tF = vV(vV(vV({
              method: "POST",
              url: gF,
              data: rF,
              compression: "best-available",
              preferSyncCompression: null == yF ? void 0 : yF.send_instantly,
              timestampMode: fF ? "body" : "capture-body",
              batchKey: null == yF ? void 0 : yF._batchKey
            }, fF && (null === (VF = rF.properties) || void 0 === VF ? void 0 : VF.$session_id) ? {
              batchGroup: rF.properties.$session_id + (rF.properties.$window_id ? `-${rF.properties.$window_id}` : "")
            } : {}), (null == yF ? void 0 : yF.transport) ? {
              transport: yF.transport
            } : {}), qF.length ? {
              fireCallbackOnDrop: !0,
              callback: FF => {
                if (FF.statusCode >= 200 && 300 > FF.statusCode)
                  for (const {
                      channel: LF,
                      update: yF
                    }
                    of qF) this._markMetaIdentifierDelivered(LF, yF.value)
              }
            } : {});
          if (!this.config.request_batching || yF && !(null == yF ? void 0 : yF._batchKey) || (null == yF ? void 0 : yF.send_instantly)) {
            var kF;
            let FF;
            !tF.transport && !tF.callback && ay(null !== (kF = this.config.request_headers) && void 0 !== kF ? kF : {}) && this._isPageUnloading && (FF = "sendBeacon"), this._send_retriable_request(tF, FF)
          } else this._requestQueue.enqueue(tF);
          return rF
        }
        _addCaptureHook(FF) {
          return this.on("eventCaptured", (LF => FF(LF.event, LF)))
        }
        getExtension(FF) {
          var LF;
          return null === (LF = this._browserClientAdapter) || void 0 === LF ? void 0 : LF.getExtension(FF)
        }
        _getBrowserClientAdapter() {
          var FF;
          return null !== (FF = this._browserClientAdapter) && void 0 !== FF ? FF : this._browserClientAdapter = new ar(this)
        }
        _registerExtensionEventProperties(FF) {
          this._extensionEventPropertyProducers.push(FF);
          let LF = !0;
          return () => {
            if (!LF) return;
            LF = !1;
            const yF = this._extensionEventPropertyProducers.indexOf(FF); - 1 !== yF && this._extensionEventPropertyProducers.splice(yF, 1)
          }
        }
        _processCookieIdentityChange() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var LF, yF, EF;
          return !!(null === (LF = this.persistence) || void 0 === LF ? void 0 : LF.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (EF = this.sessionPersistence) || void 0 === EF || EF.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (yF = this.featureFlags) || void 0 === yF || yF.reset(), FF && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(FF, LF, yF, EF, UF) {
          if (yF = yF || new Date, !this.persistence || !this.sessionPersistence) return LF;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const ZF = UF ? void 0 : this.persistence.remove_event_timer(FF);
          let pF = vV({}, LF);
          if (pF.token = this.config.token, pF.$config_defaults = this.config.defaults, this._inCookielessMode() && (pF[fL] = !0), "$snapshot" === FF) {
            const FF = vV(vV({}, this.persistence.properties()), this.sessionPersistence.properties());
            return pF.distinct_id = FF.distinct_id, (!qy(pF.distinct_id) && !Xy(pF.distinct_id) || gy(pF.distinct_id)) && KZ.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), pF
          }
          const uF = function(FF, LF, yF) {
            let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var UF, ZF, pF, uF;
            if (!Uy) return {};
            const HF = FF ? [...ou, ...LF || []] : [],
              [NF, rF] = xE(Uy),
              [AF, CF] = function(FF) {
                for (let LF = 0; FV.length > LF; LF++) {
                  const [yF, EF, VF] = FV[LF], UF = FF.match(yF);
                  if (UF) {
                    const LF = VF && FF.match(VF) || UF;
                    return [EF, (null == LF ? void 0 : LF[1]) || ""]
                  }
                }
                return ["", ""]
              }(Uy),
              JF = function() {
                const FF = "u" > typeof navigator ? navigator : void 0;
                return (null == FF ? void 0 : FF.brave) ? {
                  brave: !0
                } : {}
              }(),
              GF = {};
            Ry(yF) || (GF.detectGoogleSearchApp = yF);
            const eF = {},
              bF = null === (UF = navigator) || void 0 === UF || null === (UF = UF.userAgentData) || void 0 === UF ? void 0 : UF.platform,
              vF = null === (ZF = navigator) || void 0 === ZF ? void 0 : ZF.maxTouchPoints,
              QF = null == xL || null === (pF = xL.screen) || void 0 === pF ? void 0 : pF.width,
              MF = null == xL || null === (uF = xL.screen) || void 0 === uF ? void 0 : uF.height,
              wF = null == xL ? void 0 : xL.devicePixelRatio;
            Ry(bF) || (eF.userAgentDataPlatform = bF), Ry(vF) || (eF.maxTouchPoints = vF), Ry(QF) || (eF.screenWidth = QF), Ry(MF) || (eF.screenHeight = MF), Ry(wF) || (eF.devicePixelRatio = wF);
            const aF = zZ(sZ({
              $os: NF,
              $os_version: rF,
              $browser: lE(Uy, navigator.vendor, JF, GF),
              $webview_app: AF,
              $webview_app_version: CF,
              $device: TE(Uy),
              $device_type: iE(Uy, eF),
              $timezone: Iu(),
              $timezone_offset: yH()
            }), {
              $current_url: zu(EF ? NV(null == Fy ? void 0 : Fy.href) : null == Fy ? void 0 : Fy.href, HF, Su),
              $host: null == Fy ? void 0 : Fy.host,
              $pathname: null == Fy ? void 0 : Fy.pathname,
              $raw_user_agent: Uy.length > 1e3 ? Uy.substring(0, 997) + "..." : Uy,
              $browser_version: jE(Uy, navigator.vendor, JF, GF),
              $browser_language: xu(),
              $browser_language_prefix: Tu(),
              $screen_height: null == xL ? void 0 : xL.screen.height,
              $screen_width: null == xL ? void 0 : xL.screen.width,
              $viewport_height: null == xL ? void 0 : xL.innerHeight,
              $viewport_width: null == xL ? void 0 : xL.innerWidth,
              $lib: VF.LIB_NAME,
              $lib_version: VF.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return VF.SDK_DIST_CHANNEL && (aF.$sdk_dist_channel = VF.SDK_DIST_CHANNEL), aF
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: FF,
              windowId: LF
            } = this.sessionManager.checkAndGetSessionAndWindowId(UF, yF.getTime(), !0);
            pF.$session_id = FF, pF.$window_id = LF
          }
          this.sessionPropsManager && zZ(pF, this.sessionPropsManager.getSessionProps());
          try {
            var HF;
            if (this.sessionRecording) {
              const LF = this.sessionRecording.sdkDebugProperties,
                yF = !this._replayDebugPropertiesPaused && Ir(FF);
              for (const FF in LF)(yF || Ay(Pr, FF)) && (pF[FF] = LF[FF])
            }
            pF.$sdk_debug_retry_queue_size = null === (HF = this._retryQueue) || void 0 === HF ? void 0 : HF.length
          } catch (FF) {
            pF.$sdk_debug_error_capturing_properties = String(FF)
          }
          let NF;
          if (this.requestRouter.region === Ur && (pF.$lib_custom_api_host = this.config.api_host), NF = "$pageview" !== FF || UF ? "$pageleave" !== FF || UF ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(yF) : this.pageViewManager.doPageView(yF, EF), pF = zZ(pF, NF), "$pageview" === FF && dL && (pF.title = dL.title), !Ry(ZF)) {
            const FF = yF.getTime() - ZF;
            pF.$duration = parseFloat((FF / 1e3).toFixed(3))
          }
          Uy && this.config.opt_out_useragent_filter && (pF.$browser_type = this._is_bot() ? "bot" : "browser");
          const rF = this.persistence.properties(),
            AF = this.sessionPersistence.properties(),
            CF = pF.$groups,
            JF = rF.$groups;
          wy(CF) && !ay(CF) && (pF.$groups = vV(vV({}, wy(JF) ? JF : {}), CF)), hZ(["$referrer", "$referring_domain"], (FF => {
            FF in rF && delete AF[FF]
          }));
          const GF = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const VF of this._extensionEventPropertyProducers.slice()) try {
              zZ(GF, VF())
            } catch (FF) {
              KZ.error("Failed to produce browser extension event properties", FF)
            }
          pF = zZ({}, uF, rF, AF, vV(vV({}, GF), pF)), pF.$is_identified = this._isIdentified(), Qy(this.config.property_denylist) ? hZ(this.config.property_denylist, (function(FF) {
            delete pF[FF]
          })) : KZ.error(kr + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const eF = this.config.sanitize_properties;
          eF && (KZ.error(Xr), pF = eF(pF, FF));
          const bF = this._hasPersonProcessing();
          return pF.$process_person_profile = bF, bF && !UF && this._requirePersonProcessing("_calculate_event_properties"), pF
        }
        _calculate_set_once_properties(FF) {
          let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var EF;
          if (!this.persistence || !this._hasPersonProcessing()) return FF;
          if (this._personProcessingSetOncePropertiesSent && !yF) return FF;
          const VF = this.persistence.get_initial_props(),
            UF = null === (EF = this.sessionPropsManager) || void 0 === EF ? void 0 : EF.getSetOnceProps();
          let ZF = zZ({}, VF, UF || {}, FF || {});
          const pF = this.config.sanitize_properties;
          return pF && (KZ.error(Xr), ZF = pF(ZF, "$set_once")), LF && (this._personProcessingSetOncePropertiesSent = !0), ay(ZF) ? void 0 : ZF
        }
        register(FF, LF) {
          var yF;
          null === (yF = this.persistence) || void 0 === yF || yF.register(FF, LF)
        }
        register_once(FF, LF, yF) {
          var EF;
          null === (EF = this.persistence) || void 0 === EF || EF.register_once(FF, LF, yF)
        }
        register_for_session(FF) {
          var LF, yF;
          null === (LF = this.persistence) || void 0 === LF || LF.syncCookieProperties(), this._processCookieIdentityChange(), null === (yF = this.sessionPersistence) || void 0 === yF || yF.register(FF), Object.keys(FF).forEach((FF => this._sessionRegisteredPropKeys.add(FF))), this._persistSessionRegisteredPropKeys()
        }
        unregister(FF) {
          var LF;
          null === (LF = this.persistence) || void 0 === LF || LF.unregister(FF)
        }
        unregister_for_session(FF) {
          var LF;
          null === (LF = this.sessionPersistence) || void 0 === LF || LF.unregister(FF), this._sessionRegisteredPropKeys.delete(FF), this._persistSessionRegisteredPropKeys()
        }
        _register_single(FF, LF) {
          this.register({
            [FF]: LF
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((FF => {
            var LF;
            null === (LF = this.sessionPersistence) || void 0 === LF || LF.unregister(FF)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var FF;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (FF = this.sessionPersistence) || void 0 === FF ? void 0 : FF._disabled) || !qp._is_supported()) return void qp._remove(this._sessionRegisteredPropertiesStorageKey);
          const LF = [];
          this._sessionRegisteredPropKeys.forEach((FF => LF.push(FF))), LF.length > 0 ? qp._set(this._sessionRegisteredPropertiesStorageKey, LF) : qp._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(FF, LF) {
          var yF;
          return null === (yF = this.featureFlags) || void 0 === yF ? void 0 : yF.getFeatureFlag(FF, LF)
        }
        getFeatureFlagPayload(FF) {
          var LF;
          return null === (LF = this.featureFlags) || void 0 === LF ? void 0 : LF.getFeatureFlagPayload(FF)
        }
        getFeatureFlagResult(FF, LF) {
          var yF;
          return null === (yF = this.featureFlags) || void 0 === yF ? void 0 : yF.getFeatureFlagResult(FF, LF)
        }
        getAllFeatureFlags() {
          var FF, LF;
          return null !== (FF = null === (LF = this.featureFlags) || void 0 === LF ? void 0 : LF.getAllFeatureFlags()) && void 0 !== FF ? FF : []
        }
        isFeatureEnabled(FF, LF) {
          var yF, EF;
          return null !== (yF = null === (EF = this.featureFlags) || void 0 === EF ? void 0 : EF.isFeatureEnabled(FF, LF)) && void 0 !== yF ? yF : null == LF ? void 0 : LF.defaultValue
        }
        reloadFeatureFlags() {
          var FF;
          null === (FF = this.featureFlags) || void 0 === FF || FF.reloadFeatureFlags()
        }
        updateFlags(FF, LF, yF) {
          var EF;
          null === (EF = this.featureFlags) || void 0 === EF || EF.updateFlags(FF, LF, yF)
        }
        updateEarlyAccessFeatureEnrollment(FF, LF, yF) {
          var EF;
          null === (EF = this.featureFlags) || void 0 === EF || EF.updateEarlyAccessFeatureEnrollment(FF, LF, yF)
        }
        getEarlyAccessFeatures(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            yF = arguments.length > 2 ? arguments[2] : void 0;
          var EF;
          return null === (EF = this.featureFlags) || void 0 === EF ? void 0 : EF.getEarlyAccessFeatures(FF, LF, yF)
        }
        on(FF, LF) {
          return this._internalEventEmitter.on(FF, LF)
        }
        onFeatureFlags(FF) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(FF) : (FF([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(FF) {
          return this.surveys ? this.surveys.onSurveysLoaded(FF) : (FF([], {
            isLoaded: !1,
            error: tr
          }), () => {})
        }
        onSessionId(FF) {
          var LF, yF;
          return null !== (LF = null === (yF = this.sessionManager) || void 0 === yF ? void 0 : yF.onSessionId(FF)) && void 0 !== LF ? LF : () => {}
        }
        getSurveys(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(FF, LF) : FF([], {
            isLoaded: !1,
            error: tr
          })
        }
        getActiveMatchingSurveys(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(FF, LF) : FF([], {
            isLoaded: !1,
            error: tr
          })
        }
        onActiveMatchingSurveysChanged(FF) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(FF) : (FF([], {
            isLoaded: !1,
            error: tr
          }), () => {})
        }
        renderSurvey(FF, LF) {
          var yF;
          null === (yF = this.surveys) || void 0 === yF || yF.renderSurvey(FF, LF)
        }
        displaySurvey(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr;
          var yF;
          null === (yF = this.surveys) || void 0 === yF || yF.displaySurvey(FF, LF)
        }
        cancelPendingSurvey(FF) {
          var LF;
          null === (LF = this.surveys) || void 0 === LF || LF.cancelPendingSurvey(FF)
        }
        canRenderSurvey(FF) {
          var LF, yF;
          return null !== (LF = null === (yF = this.surveys) || void 0 === yF ? void 0 : yF.canRenderSurvey(FF)) && void 0 !== LF ? LF : {
            visible: !1,
            disabledReason: tr
          }
        }
        canRenderSurveyAsync(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var yF, EF;
          return null !== (yF = null === (EF = this.surveys) || void 0 === EF ? void 0 : EF.canRenderSurveyAsync(FF, LF)) && void 0 !== yF ? yF : Promise.resolve({
            visible: !1,
            disabledReason: tr
          })
        }
        _validateIdentifyId(FF) {
          return !FF || gy(FF) ? (KZ.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === FF ? (KZ.critical(`The string "${FF}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(FF.toLowerCase()) && !["undefined", "null"].includes(FF.toLowerCase()) || (KZ.critical(`The string "${FF}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(FF, LF, yF) {
          if (!this.__loaded || !this.persistence) return KZ.uninitializedWarning("posthog.identify");
          if (Xy(FF) && (FF = FF.toString(), KZ.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(FF)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const EF = this.get_distinct_id(),
            VF = this.persistence.syncCookieProperties() && this.get_distinct_id() !== EF,
            UF = this._processCookieIdentityChange(!1),
            ZF = this.persistence._beginCookieSyncSuppression();
          let pF = !1;
          try {
            const EF = this.get_distinct_id();
            this.register({
              $user_id: FF
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: EF
            }, ""), FF !== EF && FF !== this.get_property("__alias") && (this.unregister(fF), this.register({
              distinct_id: FF
            }));
            const ZF = (this.persistence.get_property("$user_state") || "anonymous") === BL,
              HF = FF !== EF,
              NF = !HF && ZF;
            if (HF && ZF) {
              var uF;
              const VF = this.config.reuseAnonymousId ? {
                distinct_id: FF
              } : {
                distinct_id: FF,
                $anon_distinct_id: EF
              };
              this.persistence.set_property(vL, oL), this.setPersonPropertiesForFlags({
                $set: LF || {},
                $set_once: yF || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", VF, {
                $set: LF || {},
                $set_once: yF || {}
              }) && (this._cachedPersonProperties = Vr(FF, LF, yF)), null === (uF = this.featureFlags) || void 0 === uF || uF.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : EF)
            } else if (NF) {
              this.persistence.set_property(vL, oL);
              const EF = LF || {},
                VF = yF || {};
              this.setPersonPropertiesForFlags({
                $set: EF,
                $set_once: VF
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: EF,
                $set_once: VF
              }) && (this._cachedPersonProperties = Vr(FF, LF, yF))
            } else(LF || yF) && this.setPersonProperties(LF, yF);
            HF || VF || UF ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(eF)) : NF && (LF || yF) && this.reloadFeatureFlags(), pF = !0
          } finally {
            ZF && this.persistence._endCookieSyncSuppression(pF)
          }
        }
        setPersonProperties(FF, LF) {
          if (!FF && !LF) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const yF = Vr(this.get_distinct_id(), FF, LF);
          this._cachedPersonProperties !== yF ? (this.setPersonPropertiesForFlags({
            $set: FF || {},
            $set_once: LF || {}
          }, !0), this.capture("$set", {
            $set: FF || {},
            $set_once: LF || {}
          }) && (this._cachedPersonProperties = yF)) : KZ.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(FF) {
          var LF;
          const yF = (Qy(FF) ? FF : [FF]).filter((FF => qy(FF) && FF.length > 0));
          0 !== yF.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (LF = this.featureFlags) || void 0 === LF || LF.unsetPersonPropertiesForFlags(yF, !0), this.capture("$set", {
            $unset: yF
          }), this._cachedPersonProperties = null)
        }
        group(FF, LF, yF) {
          var EF;
          if (!FF || !LF) return void KZ.error("posthog.group requires a group type and group key");
          null === (EF = this.persistence) || void 0 === EF || EF.syncCookieProperties(), this._processCookieIdentityChange();
          const VF = this.getGroups(),
            UF = VF[FF] !== LF;
          if (UF && this.resetGroupPropertiesForFlags(FF), this.register({
              $groups: vV(vV({}, VF), {}, {
                [FF]: LF
              })
            }), (UF || yF) && this._hasPersonProcessing()) {
            const EF = {
              $group_type: FF,
              $group_key: LF
            };
            yF && (EF.$group_set = yF), this.capture(YL, EF)
          }
          yF && this.setGroupPropertiesForFlags({
            [FF]: yF
          }), UF && !yF && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(FF) {
          let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var yF;
          null === (yF = this.featureFlags) || void 0 === yF || yF.setPersonPropertiesForFlags(FF, LF)
        }
        resetPersonPropertiesForFlags() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var LF;
          null === (LF = this.featureFlags) || void 0 === LF || LF.resetPersonPropertiesForFlags(FF)
        }
        setGroupPropertiesForFlags(FF) {
          let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var yF;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (yF = this.featureFlags) || void 0 === yF || yF.setGroupPropertiesForFlags(FF, LF))
        }
        resetGroupPropertiesForFlags(FF) {
          var LF;
          null === (LF = this.featureFlags) || void 0 === LF || LF.resetGroupPropertiesForFlags(FF)
        }
        reset(FF) {
          const LF = Py(FF) ? FF : null == FF ? void 0 : FF.resetDeviceID,
            yF = Py(FF) || null == FF ? void 0 : FF.bootstrap;
          this._reset(LF, !1, yF)
        }
        _reset(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            yF = arguments.length > 2 ? arguments[2] : void 0;
          var EF, VF, UF, ZF, pF, uF;
          if (KZ.info("reset"), !this.__loaded) return KZ.uninitializedWarning("posthog.reset");
          const HF = null == yF ? void 0 : yF.sessionID;
          this.config.bootstrap = yF || (null === (EF = this._originalUserConfig) || void 0 === EF ? void 0 : EF.bootstrap) || {}, null === (VF = this.featureFlags) || void 0 === VF || null === (UF = VF.updateConfig) || void 0 === UF || UF.call(VF, this.config, this._shouldDisableFlags());
          const NF = this.get_property(qF),
            rF = this.get_property(gF),
            AF = this.get_property(SF);
          null === (ZF = this.sessionRecording) || void 0 === ZF || ZF.flushBeforeIdentityReset();
          const CF = this.is_capturing();
          LF || this.consent.reset(), LF || !CF || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const JF = null === (pF = this.persistence) || void 0 === pF || null === (uF = pF._beginCookieSyncSuppression) || void 0 === uF ? void 0 : uF.call(pF),
            GF = this._isConsentTransition;
          this._isConsentTransition = GF || LF;
          let eF = !1;
          try {
            var bF, vF, QF, MF, wF, aF, RF, fF, tF, XF, kF, PF, nF;
            if (null === (bF = this.persistence) || void 0 === bF || bF.clear(), null === (vF = this.sessionPersistence) || void 0 === vF || vF.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Ry(AF) || null === (XF = this.persistence) || void 0 === XF || XF.register({
                $session_recording_remote_config: AF
              }), null === (QF = this.surveys) || void 0 === QF || QF.reset(), null === (MF = this.featureFlags) || void 0 === MF || MF.reset(), null === (wF = this.conversations) || void 0 === wF || wF.reset(), null === (aF = this.logs) || void 0 === aF || aF.reset(), null === (RF = this.metrics) || void 0 === RF || RF.reset(), null === (fF = this.persistence) || void 0 === fF || fF.set_property("$user_state", "anonymous"), null === (tF = this.sessionManager) || void 0 === tF || tF.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: gL,
              $device_id: null
            }, "");
            else {
              const LF = this.config.get_device_id(yp());
              this.register_once({
                distinct_id: LF,
                $device_id: FF ? LF : NF
              }, ""), FF || Ry(rF) || this.register({
                [gF]: rF
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), yF && (yF.distinctID && !this._inCookielessMode() && (null === (nF = this.persistence) || void 0 === nF || nF.set_property("$user_state", yF.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: yF.distinctID
              })), null === (kF = this.featureFlags) || void 0 === kF || kF.initialize(), !ty(HF) && !(null === (PF = this.sessionManager) || void 0 === PF ? void 0 : PF.setBootstrapSessionId(HF, !0)))) {
              const FF = vV({}, yF);
              delete FF.sessionID, this.config.bootstrap = FF
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, eF = !0
          } finally {
            var IF, DF;
            this._isConsentTransition = GF, JF && (null === (IF = this.persistence) || void 0 === IF || null === (DF = IF._endCookieSyncSuppression) || void 0 === DF || DF.call(IF, eF))
          }
          this.reloadFeatureFlags()
        }
        shutdown(FF) {
          var LF = this;
          return sy((function*() {
            if (!LF.__loaded) return void KZ.uninitializedWarning("posthog.shutdown");
            LF._isShutdown = !0, clearTimeout(LF._extensionInitTimeout), LF._extensionInitTimeout = void 0;
            const FF = LF._featureFlagsReloadingUnsubscribe;
            LF._featureFlagsReloadingUnsubscribe = void 0;
            for (const yF of [() => {
                var FF;
                return null === (FF = LF.sessionRecording) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = LF.logs) || void 0 === FF ? void 0 : FF.flushLogs("sendBeacon")
              }, () => {
                var FF;
                return null === (FF = LF.metrics) || void 0 === FF ? void 0 : FF.flush("sendBeacon")
              }, () => {
                var FF;
                return null === (FF = LF.metrics) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = LF.logs) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = LF.surveys) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = LF.autocapture) || void 0 === FF ? void 0 : FF.dispose()
              }, () => null == FF ? void 0 : FF(), () => {
                var FF;
                return null === (FF = LF._requestQueue) || void 0 === FF ? void 0 : FF.unload()
              }, () => {
                var FF;
                return null === (FF = LF._retryQueue) || void 0 === FF ? void 0 : FF.unload()
              }, () => {
                var FF;
                return null === (FF = LF.featureFlags) || void 0 === FF ? void 0 : FF.destroy()
              }, () => {
                var FF;
                return null === (FF = LF.persistence) || void 0 === FF ? void 0 : FF.destroy()
              }, () => {
                var FF;
                return null === (FF = LF.sessionPersistence) || void 0 === FF ? void 0 : FF.destroy()
              }]) try {
              const FF = yF();
              FF && My(FF.then) && FF.then(void 0, (FF => {
                KZ.error("Error during shutdown", FF)
              }))
            } catch (FF) {
              KZ.error("Error during shutdown", FF)
            }
          }))()
        }
        setIdentity(FF, LF) {
          var yF;
          delete this.config.identity_claims, this.config.identity_distinct_id = FF, this.config.identity_hash = LF, this.alias(FF), null === (yF = this.conversations) || void 0 === yF || yF._onIdentityChanged()
        }
        clearIdentity() {
          var FF;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (FF = this.conversations) || void 0 === FF || FF._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var FF, LF;
          return null !== (FF = null === (LF = this.sessionManager) || void 0 === LF ? void 0 : LF.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== FF ? FF : ""
        }
        get_session_replay_url(FF) {
          if (!this.sessionManager) return "";
          const {
            sessionId: LF,
            sessionStartTimestamp: yF
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let EF = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${LF}`);
          if ((null == FF ? void 0 : FF.withTimestamp) && yF) {
            var VF;
            const LF = null !== (VF = FF.timestampLookBack) && void 0 !== VF ? VF : 10;
            if (!yF) return EF;
            EF += `?t=${Math.max(Math.floor(((new Date).getTime()-yF)/1e3)-LF,0)}`
          }
          return EF
        }
        alias(FF, LF) {
          return FF === this.get_property("$people_distinct_id") ? (KZ.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Ry(LF) && (LF = this.get_distinct_id()), FF !== LF ? (this._register_single(fF, FF), this.capture("$create_alias", {
            alias: FF,
            distinct_id: LF
          })) : (KZ.warn("alias matches current distinct_id - skipping api call."), this.identify(FF), -1)) : void 0
        }
        set_config(FF) {
          const LF = vV({}, this.config);
          if (wy(FF)) {
            var yF, EF, VF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF;
            zZ(this.config, or(FF));
            const wF = this._is_persistence_disabled();
            if (this.persistence) {
              const FF = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var bF, vF;
              if (FF && this.sessionPersistence !== this.persistence && (null === (bF = this.sessionPersistence) || void 0 === bF || bF.remove(), null === (vF = this.sessionPersistence) || void 0 === vF || vF.destroy()), this.persistence.update_config(this.config, LF, wF), FF) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new GH(vV(vV({}, this.config), {}, {
                persistence: "sessionStorage"
              }), wF, !1);
              else {
                var QF;
                null === (QF = this.sessionPersistence) || void 0 === QF || QF.update_config(vV(vV({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), vV(vV({}, LF), {}, {
                  persistence: "sessionStorage"
                }), wF)
              }
            }
            const aF = this._checkLocalStorageForDebug(this.config.debug);
            var MF;
            Py(aF) && (this.config.debug = aF), Py(this.config.debug) && (this.config.debug ? (UF.DEBUG = !0, Np._is_supported() && Np._set("ph_debug", !0), KZ.info("set_config", {
              config: FF,
              oldConfig: LF,
              newConfig: vV({}, this.config)
            })) : (UF.DEBUG = !1, Np._is_supported() && Np._remove("ph_debug"))), null === (yF = this.featureFlags) || void 0 === yF || null === (EF = yF.updateConfig) || void 0 === EF || EF.call(yF, this.config, this._shouldDisableFlags()), null === (VF = this.exceptionObserver) || void 0 === VF || VF.onConfigChange(), null === (ZF = this.exceptions) || void 0 === ZF || ZF.onConfigChange(), null === (pF = this.metrics) || void 0 === pF || pF.onConfigChange(), null === (uF = this.webMCP) || void 0 === uF || uF.startIfEnabled(), null === (HF = this.sessionRecording) || void 0 === HF || HF.startIfEnabledOrStop(), null === (NF = this.tracingHeaders) || void 0 === NF || NF.startIfEnabledOrStop(), null === (rF = this.autocapture) || void 0 === rF || rF.startIfEnabled(), null === (AF = this.heatmaps) || void 0 === AF || AF.startIfEnabled(), ("capture_pageview" in FF || "disable_capture_url_hashes" in FF) && (null === (MF = this.historyAutocapture) || void 0 === MF || MF.startIfEnabledOrStop()), null === (CF = this.exceptionObserver) || void 0 === CF || CF.startIfEnabledOrStop(), null === (JF = this.deadClicksAutocapture) || void 0 === JF || JF.startIfEnabledOrStop(), null === (GF = this.surveys) || void 0 === GF || GF.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (eF = this.externalIntegrations) || void 0 === eF || eF.startIfEnabledOrStop(), !LF.segment && this.config.segment && this.persistence && Ru(this, gr, !1)
          }
        }
        _overrideSDKInfo(FF, LF) {
          UF.LIB_NAME = FF, UF.LIB_VERSION = LF
        }
        startSessionRecording(FF) {
          const LF = !0 === FF,
            yF = {
              sampling: LF || !!(null == FF ? void 0 : FF.sampling),
              linked_flag: LF || !!(null == FF ? void 0 : FF.linked_flag),
              url_trigger: LF || !!(null == FF ? void 0 : FF.url_trigger),
              event_trigger: LF || !!(null == FF ? void 0 : FF.event_trigger)
            };
          var EF, VF, UF, ZF, pF;
          Object.values(yF).some(Boolean) && (null === (EF = this.sessionManager) || void 0 === EF || EF.checkAndGetSessionAndWindowId(), yF.sampling && (null === (VF = this.sessionRecording) || void 0 === VF || VF.overrideSampling()), yF.linked_flag && (null === (UF = this.sessionRecording) || void 0 === UF || UF.overrideLinkedFlag()), yF.url_trigger && (null === (ZF = this.sessionRecording) || void 0 === ZF || ZF.overrideTrigger("url")), yF.event_trigger && (null === (pF = this.sessionRecording) || void 0 === pF || pF.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var FF;
          return !!(null === (FF = this.sessionRecording) || void 0 === FF ? void 0 : FF.started)
        }
        captureException(FF, LF) {
          try {
            if (!this.exceptions) return;
            const yF = this.exceptions.buildProperties(FF, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(vV(vV({}, yF), LF))
          } catch (FF) {
            return
          }
        }
        addExceptionStep(FF, LF) {
          var yF;
          null === (yF = this.exceptions) || void 0 === yF || yF.addExceptionStep(FF, LF)
        }
        captureLog(FF) {
          var LF;
          null === (LF = this.logs) || void 0 === LF || LF.captureLog(FF)
        }
        get logger() {
          var LF, yF;
          return null !== (LF = null === (yF = this.logs) || void 0 === yF ? void 0 : yF.logger) && void 0 !== LF ? LF : FF._noopLogger
        }
        startExceptionAutocapture(FF) {
          this.set_config({
            capture_exceptions: null == FF || FF
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(FF) {
          var LF, yF;
          return null !== (LF = null === (yF = this.toolbar) || void 0 === yF ? void 0 : yF.loadToolbar(FF)) && void 0 !== LF && LF
        }
        get_property(FF) {
          var LF;
          return null === (LF = this.persistence) || void 0 === LF ? void 0 : LF.props[FF]
        }
        getSessionProperty(FF) {
          var LF;
          return null === (LF = this.sessionPersistence) || void 0 === LF ? void 0 : LF.props[FF]
        }
        toString() {
          var FF;
          let LF = null !== (FF = this.config.name) && void 0 !== FF ? FF : mr;
          return LF !== mr && (LF = "posthog." + LF), LF
        }
        _isIdentified() {
          var FF, LF;
          return "identified" === (null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.get_property("$user_state")) || "identified" === (null === (LF = this.sessionPersistence) || void 0 === LF ? void 0 : LF.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var FF, LF;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && ay(this.getGroups()) && !(null === (FF = this.persistence) || void 0 === FF || null === (FF = FF.props) || void 0 === FF ? void 0 : FF.__alias) && !(null === (LF = this.persistence) || void 0 === LF || null === (LF = LF.props) || void 0 === LF ? void 0 : LF.$epp))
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
        _requirePersonProcessing(FF) {
          return "never" === this.config.person_profiles ? (KZ.error(FF + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(qL, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const FF = this.consent.isOptedOut();
          return this.config.disable_persistence || FF && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var FF, LF;
          const yF = this._is_persistence_disabled();
          var EF, VF, UF;
          return this.is_capturing() || null === (EF = this.logs) || void 0 === EF || EF._onOptOut(), (null === (FF = this.persistence) || void 0 === FF ? void 0 : FF._disabled) !== yF && (null === (VF = this.persistence) || void 0 === VF || VF.set_disabled(yF)), (null === (LF = this.sessionPersistence) || void 0 === LF ? void 0 : LF._disabled) !== yF && (null === (UF = this.sessionPersistence) || void 0 === UF || UF.set_disabled(yF)), this._persistSessionRegisteredPropKeys(), yF
        }
        opt_in_capturing(LF) {
          var yF;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var EF, VF, UF, ZF, pF, uF;
              null === (EF = this.sessionRecording) || void 0 === EF || EF.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (VF = this.sessionManager) || void 0 === VF || VF.destroy(), null === (UF = this.pageViewManager) || void 0 === UF || UF.destroy(), this.sessionManager = new YN(this), this.pageViewManager = new tu(this), this.persistence && (this.sessionPropsManager = new SN(this, this.sessionManager, this.persistence));
              const LF = null !== (ZF = null === (pF = this.config.__extensionClasses) || void 0 === pF ? void 0 : pF.sessionRecording) && void 0 !== ZF ? ZF : null === (uF = FF.__defaultExtensionClasses) || void 0 === uF ? void 0 : uF.sessionRecording;
              var HF, NF;
              LF && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new LF(this)), this._lastRemoteConfig && (null === (HF = this.sessionRecording) || void 0 === HF || null === (NF = HF.onRemoteConfig) || void 0 === NF || NF.call(HF, this._lastRemoteConfig)))
            }
            var rF, AF;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (yF = this.sessionRecording) || void 0 === yF || yF.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (rF = this.surveys) || void 0 === rF || rF.loadIfEnabled()), (Ry(null == LF ? void 0 : LF.captureEventName) || (null == LF ? void 0 : LF.captureEventName)) && this.capture(null !== (AF = null == LF ? void 0 : LF.captureEventName) && void 0 !== AF ? AF : "$opt_in", null == LF ? void 0 : LF.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else KZ.warn(fr)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : KZ.warn(fr)
        }
        _enterCookielessMode() {
          var FF, LF;
          const yF = this.sessionRecording;
          null == yF || yF.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: gL,
            $device_id: null
          }), this._removeExtension(yF), this.sessionRecording = void 0, null === (FF = this.sessionManager) || void 0 === FF || FF.destroy(), null === (LF = this.pageViewManager) || void 0 === LF || LF.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const FF = this.consent.consent;
          return 1 === FF ? "granted" : 0 === FF ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return iL ? xN(iL, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          dL && ("visible" === dL.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(lL, {
            title: dL.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (dL.removeEventListener(wF, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), jZ(dL, wF, this._visibilityStateListener)))
        }
        debug(FF) {
          !1 === FF ? (null == xL || xL.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == xL || xL.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const FF = this._originalUserConfig || {};
          return "advanced_disable_flags" in FF ? !!FF.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (KZ.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(FF, LF, yF, EF, VF) {
            const UF = LF in FF && !ty(FF[LF]),
              ZF = yF in FF && !ty(FF[yF]);
            return UF ? FF[LF] : !!ZF && (VF && VF.warn(`Config field '${yF}' is deprecated. Please use '${LF}' instead. The old field will be removed in a future major version.`), FF[yF])
          }(FF, "advanced_disable_flags", "advanced_disable_decide", 0, KZ)
        }
        _runBeforeSend(FF) {
          var LF;
          if (ty(this.config.before_send)) return FF;
          const yF = Object.keys(null !== (LF = FF.properties) && void 0 !== LF ? LF : {}).filter(Iy),
            EF = Qy(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let VF = FF;
          for (const UF of EF) try {
            if (VF = UF(VF), ty(VF)) {
              const LF = `Event '${FF.event}' was rejected in beforeSend function`;
              return ny(FF.event) ? KZ.warn(`${LF}. This can cause unexpected behavior.`) : KZ.info(LF), null
            }
            VF.properties && !ay(VF.properties) || KZ.warn(`Event '${FF.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (LF) {
            return KZ.error(`Error in beforeSend function for event '${FF.event}':`, LF), null
          }
          for (const UF of yF)
            if (VF.properties && ty(VF.properties[UF])) return KZ.warn(`Event '${FF.event}' had its '${UF}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return VF
        }
        getPageViewId() {
          var FF;
          return null === (FF = this.pageViewManager._currentPageview) || void 0 === FF ? void 0 : FF.pageViewId
        }
        captureTraceFeedback(FF, LF) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(FF),
            $ai_feedback_text: LF
          })
        }
        captureTraceMetric(FF, LF, yF) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(FF),
            $ai_metric_name: LF,
            $ai_metric_value: String(yF)
          })
        }
        _checkLocalStorageForDebug(FF) {
          const LF = Py(FF) && !FF,
            yF = Np._is_supported() && "true" === Np._get("ph_debug");
          return !LF && (!!yF || FF)
        }
      };
    Sr.__defaultExtensionClasses = {}, Sr._noopLogger = (() => {
        const FF = () => {};
        return {
          trace: FF,
          debug: FF,
          info: FF,
          warn: FF,
          error: FF,
          fatal: FF
        }
      })(),
      function(FF, LF) {
        for (let yF = 0; LF.length > yF; yF++) FF.prototype[LF[yF]] = oZ(FF.prototype[LF[yF]])
      }(Sr, ["identify"]);
    var lr = class {
      constructor(FF) {
        this.disabled = !1 === FF;
        const LF = wy(FF) ? FF : {};
        this.thresholdPx = LF.threshold_px || 30, this.timeoutMs = LF.timeout_ms || 1e3, this.clickCount = LF.click_count || 3, this.clicks = []
      }
      isRageClick(FF, LF, yF) {
        if (this.disabled) return !1;
        const EF = this.clicks[this.clicks.length - 1];
        if (EF && Math.abs(FF - EF.x) + Math.abs(LF - EF.y) < this.thresholdPx && this.timeoutMs > yF - EF.timestamp) {
          if (this.clicks.push({
              x: FF,
              y: LF,
              timestamp: yF
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: FF,
          y: LF,
          timestamp: yF
        }];
        return !1
      }
    };
    const Or = "$copy_autocapture",
      jr = cZ("[AutoCapture]");

    function Yr(FF, LF) {
      return LF.length > FF ? LF.slice(0, FF) + "..." : LF
    }

    function xr(FF) {
      if (FF.previousElementSibling) return FF.previousElementSibling;
      let LF = FF;
      do {
        LF = LF.previousSibling
      } while (LF && !Xp(LF));
      return LF
    }
    var Tr = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(FF) {
          var LF;
          if (!Vu(FF)) return !0;
          const yF = null !== (LF = this._refreshConfig().css_selector_ignorelist) && void 0 !== LF ? LF : sp,
            EF = new Set;
          let VF = FF;
          for (; VF;) {
            if (EF.size >= 1e3 || EF.has(VF)) return !0;
            EF.add(VF);
            const FF = VF,
              LF = Wp(FF);
            if (Ay(LF, "ph-no-capture") || Ay(LF, "ph-sensitive") || Uu(FF) || yF.some((LF => zp(FF, LF)))) return !0;
            const UF = VF.parentNode;
            VF = np(UF) ? UF.host : UF && Xp(UF) ? UF : null
          }
          return !1
        }
        _trackPointer(FF) {
          if (!this.isEnabled || "pointercancel" === FF.type) return void this._clearPointer();
          if ("pointerdown" === FF.type) {
            this._clearPointer();
            const yF = mp(FF);
            var LF;
            return void(FF.isPrimary && 0 === FF.button && !FF.ctrlKey && yF && Xp(yF) && (this._pointerDown = {
              target: yF,
              excluded: this._isExcludedPointerTarget(yF),
              id: FF.pointerId,
              x: FF.clientX,
              y: FF.clientY,
              released: !1,
              distinctId: null === (LF = this._client) || void 0 === LF ? void 0 : LF.distinctId
            }))
          }
          const yF = this._pointerDown;
          yF && (FF.pointerId !== yF.id || Math.abs(FF.clientX - yF.x) > 5 || Math.abs(FF.clientY - yF.y) > 5 ? this._clearPointer() : "pointerup" === FF.type && (yF.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(FF) {
          var LF;
          const yF = this._pointerDown;
          this._clearPointer();
          const EF = mp(FF);
          if ((null == yF ? void 0 : yF.released) && yF.target.isConnected && yF.distinctId === (null === (LF = this._client) || void 0 === LF ? void 0 : LF.distinctId) && FF.pointerId === yF.id && (FF.detail > 0 || "touch" === FF.pointerType || "pen" === FF.pointerType) && 0 === FF.button && 5 >= Math.abs(FF.clientX - yF.x) && 5 >= Math.abs(FF.clientY - yF.y) && EF && (kp(EF, "html") || kp(EF, "body"))) {
            var VF;
            if (yF.excluded) return null;
            const FF = null !== (VF = this._refreshConfig().css_selector_ignorelist) && void 0 !== VF ? VF : sp;
            return [EF, null == dL ? void 0 : dL.documentElement, null == dL ? void 0 : dL.body].some((LF => {
              if (!LF) return !1;
              const yF = Wp(LF);
              return Ay(yF, "ph-no-capture") || Ay(yF, "ph-sensitive") || !Vu(LF) || Uu(LF) || FF.some((FF => zp(LF, FF)))
            })) ? null : yF.target
          }
        }
        constructor(FF) {
          this._configSource = FF, this.name = br, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new lr(this._config.rageclick), this._elementSelectors = null
        }
        setup(FF) {
          this._compileUrlPatterns(), this._client = FF;
          const LF = FF.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? LF.dispose() : (this._remoteConfigSubscription = LF, this.startIfEnabled())
        }
        dispose() {
          var FF;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var FF, LF;
          return this._refreshConfig(), this._config.url_allowlist = null === (FF = this._config.url_allowlist) || void 0 === FF ? void 0 : FF.map((FF => new RegExp(FF))), this._config.url_ignorelist = null === (LF = this._config.url_ignorelist) || void 0 === LF ? void 0 : LF.map((FF => new RegExp(FF))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void jr.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!xL || !dL) return;
          const FF = this._domEventHandler = FF => {
            FF = FF || (null == xL ? void 0 : xL.event);
            try {
              if ("blur" === FF.type) return void this._clearPointer();
              if (0 === FF.type.indexOf("pointer")) return void this._trackPointer(FF);
              const LF = "click" === FF.type ? this._recoverClickTarget(FF) : void 0;
              if (fy(LF)) return;
              this._captureEvent(FF, "$autocapture", LF)
            } catch (FF) {
              jr.error("Failed to capture event", FF)
            }
          };
          if (jZ(xL, "blur", FF), jZ(dL, "submit", FF, {
              capture: !0
            }), jZ(dL, "change", FF, {
              capture: !0
            }), jZ(dL, "click", FF, {
              capture: !0
            }), hZ(["pointerdown", "pointermove", "pointerup", "pointercancel"], (LF => {
              jZ(dL, LF, FF, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const FF = this._copiedTextHandler = FF => {
              FF = FF || (null == xL ? void 0 : xL.event);
              try {
                this._captureEvent(FF, Or)
              } catch (FF) {
                jr.error("Failed to capture clipboard event", FF)
              }
            };
            jZ(dL, "copy", FF, {
              capture: !0
            }), jZ(dL, "cut", FF, {
              capture: !0
            }), jZ(dL, "paste", FF, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == xL || xL.removeEventListener("blur", this._domEventHandler), hZ(["pointerdown", "pointermove", "pointerup", "pointercancel"], (FF => {
            null == dL || dL.removeEventListener(FF, this._domEventHandler, !0)
          })), null == dL || dL.removeEventListener("submit", this._domEventHandler, !0), null == dL || dL.removeEventListener("change", this._domEventHandler, !0), null == dL || dL.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == dL || dL.removeEventListener("copy", this._copiedTextHandler, !0), null == dL || dL.removeEventListener("cut", this._copiedTextHandler, !0), null == dL || dL.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(FF) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !FF.ok) return void this.startIfEnabled();
          const LF = FF.config;
          LF.elementsChainAsString && (this._elementsChainAsString = LF.elementsChainAsString);
          const yF = LF.autocapture_opt_out;
          var EF;
          Py(yF) && (null === (EF = this._client) || void 0 === EF || EF.kv.set("$autocapture_disabled_server_side", yF), this._isDisabledServerSide = yF), this.startIfEnabled()
        }
        setElementSelectors(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          FF.size ? this._elementSelectorsByOwner.set(LF, new Set(FF)) : this._elementSelectorsByOwner.delete(LF);
          const yF = new Set;
          this._elementSelectorsByOwner.forEach((FF => {
            FF.forEach((FF => yF.add(FF)))
          })), this._elementSelectors = yF
        }
        getElementSelectors(FF, LF) {
          var yF;
          const EF = [];
          return null === (yF = this._elementSelectors) || void 0 === yF || yF.forEach((yF => {
            const VF = null == dL ? void 0 : dL.querySelectorAll(yF);
            null == VF || VF.forEach((VF => {
              FF !== VF && LF !== VF || Ay(EF, yF) || EF.push(yF)
            }))
          })), EF
        }
        get isEnabled() {
          var FF, LF;
          if (this._disposed) return !1;
          const yF = null === (FF = this._client) || void 0 === FF ? void 0 : FF.kv.get(DF),
            EF = this._isDisabledServerSide,
            VF = this._refreshConfig();
          if (!VF.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const UF = VF.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (fy(EF) && !Py(yF) && !UF) return !1;
          const ZF = null !== (LF = this._isDisabledServerSide) && void 0 !== LF ? LF : !!yF;
          return !!VF.enabled && !ZF
        }
        _captureEvent(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            yF = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let EF = yF || mp(FF);
          Pp(EF) && (EF = EF.parentNode || null);
          const VF = this._compileUrlPatterns();
          var UF;
          "$autocapture" === LF && "click" === FF.type && FF instanceof MouseEvent && VF.rageclick && (null === (UF = this.rageclicks) || void 0 === UF ? void 0 : UF.isRageClick(FF.clientX, FF.clientY, FF.timeStamp || (new Date).getTime())) && Lu(EF, VF.rageclick) && this._captureEvent(FF, "$rageclick", yF);
          const ZF = LF === Or,
            pF = ZF ? vV(vV({}, VF), {}, {
              dom_event_allowlist: void 0
            }) : VF;
          if (EF && function(FF, LF, yF, EF, VF, UF) {
              var ZF;
              if (!xL || yu(FF)) return !1;
              if ((null == yF ? void 0 : yF.url_allowlist) && !Dp(yF.url_allowlist, UF)) return !1;
              if ((null == yF ? void 0 : yF.url_ignorelist) && Dp(yF.url_ignorelist, UF)) return !1;
              if (null == yF ? void 0 : yF.dom_event_allowlist) {
                const FF = yF.dom_event_allowlist;
                if (FF && !FF.some((FF => LF.type === FF))) return !1
              }
              const {
                parentIsUsefulElement: pF,
                targetElementList: uF
              } = Eu(FF, EF);
              if (! function(FF, LF) {
                  const yF = null == LF ? void 0 : LF.element_allowlist;
                  if (Ry(yF)) return !0;
                  for (const EF of FF)
                    if (yF.some((FF => EF.tagName.toLowerCase() === FF))) return !0;
                  return !1
                }(uF, yF)) return !1;
              if (!Bp(uF, null == yF ? void 0 : yF.css_selector_allowlist)) return !1;
              if (Bp(uF, null !== (ZF = null == yF ? void 0 : yF.css_selector_ignorelist) && void 0 !== ZF ? ZF : sp)) return !1;
              try {
                const yF = xL.getComputedStyle(FF);
                if (yF && "pointer" === yF.getPropertyValue("cursor") && "click" === LF.type) return !0
              } catch (FF) {}
              const HF = FF.tagName.toLowerCase();
              switch (HF) {
                case "html":
                  return !1;
                case "form":
                  return (VF || ["submit"]).indexOf(LF.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (VF || ["change", "click"]).indexOf(LF.type) >= 0;
                default:
                  return pF ? (VF || ["click"]).indexOf(LF.type) >= 0 : (VF || ["click"]).indexOf(LF.type) >= 0 && (hp.indexOf(HF) > -1 || "true" === FF.getAttribute("contenteditable"))
              }
            }(EF, FF, pF, ZF, ZF ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: VF.getCurrentUrl
              }
            })) {
            var uF;
            const {
              props: yF,
              explicitNoCapture: UF,
              target: ZF
            } = function(FF, LF) {
              let {
                e: yF,
                maskAllElementAttributes: EF,
                maskAllText: VF,
                elementAttributeIgnoreList: UF,
                elementsChainAsString: ZF,
                disableCaptureUrlHashes: pF
              } = LF;
              var uF, HF;
              if (!Xp(FF)) return {
                props: {}
              };
              const NF = [FF],
                rF = new Set([FF]);
              let AF = FF;
              for (; AF.parentNode && !kp(AF, "body") && 1e3 > NF.length;)
                if (np(AF.parentNode)) {
                  const FF = AF.parentNode.host;
                  if (rF.has(FF)) break;
                  rF.add(FF), NF.push(FF), AF = FF
                } else {
                  if (!Xp(AF.parentNode)) break;
                  if (rF.has(AF.parentNode)) break;
                  rF.add(AF.parentNode), NF.push(AF.parentNode), AF = AF.parentNode
                } const CF = "click" === yF.type && "http://www.w3.org/2000/svg" === FF.namespaceURI ? NF.findIndex((FF => kp(FF, "button") || kp(FF, "a"))) : -1;
              CF > 0 && (VF = VF || NF.slice(0, CF + 1).some((FF => !Vu(FF) || Uu(FF))));
              const JF = [],
                GF = {};
              let eF, bF = !1,
                vF = !1;
              if (hZ(NF, (FF => {
                  const LF = Vu(FF);
                  if (kp(FF, "a") && !EF && !(null == UF ? void 0 : UF.includes("href"))) {
                    const yF = FF.getAttribute("href");
                    bF = !!(LF && yF && Cu(yF)) && (pF ? NV(yF) : yF)
                  }
                  Ay(Wp(FF), "ph-no-capture") && (vF = !0), JF.push(function(FF, LF, yF, EF) {
                    let VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const UF = FF.tagName.toLowerCase(),
                      ZF = {
                        tag_name: UF
                      };
                    hp.indexOf(UF) > -1 && !yF && (ZF.$el_text = "a" === UF.toLowerCase() || "button" === UF.toLowerCase() ? Yr(1024, Ju(FF)) : Yr(1024, cp(FF)));
                    const pF = Wp(FF);
                    LF || (null == EF ? void 0 : EF.includes("class")) || 0 >= pF.length || (ZF.classes = pF.filter((function(FF) {
                      return "" !== FF
                    }))), hZ(FF.attributes, (function(yF) {
                      var UF;
                      if ((!Uu(FF) || -1 !== ["name", "id", "class", "aria-label"].indexOf(yF.name)) && !(null == EF ? void 0 : EF.includes(yF.name)) && !LF && Cu(yF.value) && (!qy(UF = yF.name) || "_ngcontent" !== UF.substring(0, 10) && "_nghost" !== UF.substring(0, 7))) {
                        let FF = yF.value;
                        "class" === yF.name && (FF = Ip(FF).join(" ")), ZF["attr__" + yF.name] = Yr(1024, "href" === yF.name && VF ? NV(FF) : FF)
                      }
                    }));
                    let uF = 1,
                      HF = 1,
                      NF = FF;
                    for (; NF = xr(NF);) uF++, NF.tagName === FF.tagName && HF++;
                    return ZF.nth_child = uF, ZF.nth_of_type = HF, ZF
                  }(FF, EF, VF, UF, pF)), hZ(function(FF) {
                    if (!Vu(FF)) return {};
                    const LF = {};
                    return hZ(FF.attributes, (function(FF) {
                      if (FF.name && 0 === FF.name.indexOf("data-ph-capture-attribute")) {
                        const yF = FF.name.replace("data-ph-capture-attribute-", ""),
                          EF = FF.value;
                        yF && EF && Cu(EF) && (LF[yF] = EF)
                      }
                    })), LF
                  }(FF), ((FF, LF) => {
                    ({}).hasOwnProperty.call(GF, LF) || (GF[LF] = FF)
                  }))
                })), vF) return {
                props: {},
                explicitNoCapture: vF
              };
              if (CF > 0 && (FF = NF[CF], JF.splice(0, CF)), VF || (JF[0].$el_text = kp(FF, "a") || kp(FF, "button") ? Ju(FF) : cp(FF)), bF) {
                var QF, MF;
                JF[0].attr__href = bF;
                const FF = null === (QF = mu(bF)) || void 0 === QF ? void 0 : QF.host,
                  LF = null == xL || null === (MF = xL.location) || void 0 === MF ? void 0 : MF.host;
                FF && LF && FF !== LF && (eF = bF)
              }
              return {
                props: zZ((aF = yF.type, {
                  $event_type: aF,
                  $ce_version: 1
                }), ZF ? {} : {
                  $elements: JF
                }, {
                  $elements_chain: (wF = JF, Qy(wF) ? function(FF) {
                    return FF.map((FF => {
                      var LF, yF;
                      let EF = "";
                      if (FF.tag_name && (EF += FF.tag_name), FF.attr_class) {
                        FF.attr_class.sort();
                        for (const LF of FF.attr_class) EF += `.${LF.replace(/"/g,"")}`
                      }
                      const VF = vV(vV(vV(vV({}, FF.text ? {
                          text: FF.text
                        } : {}), {}, {
                          "nth-child": null !== (LF = FF.nth_child) && void 0 !== LF ? LF : 0,
                          "nth-of-type": null !== (yF = FF.nth_of_type) && void 0 !== yF ? yF : 0
                        }, FF.href ? {
                          href: FF.href
                        } : {}), FF.attr_id ? {
                          attr_id: FF.attr_id
                        } : {}), FF.attributes),
                        UF = {};
                      return BZ(VF).sort(((FF, LF) => {
                        let [yF] = FF, [EF] = LF;
                        return function(FF, LF) {
                          return LF > FF ? -1 : FF > LF ? 1 : 0
                        }(yF, EF)
                      })).forEach((FF => {
                        let [LF, yF] = FF;
                        return UF[eu(LF.toString())] = eu(yF.toString())
                      })), EF += ":", EF += BZ(UF).map((FF => {
                        let [LF, yF] = FF;
                        return `${LF}="${yF}"`
                      })).join(""), EF
                    })).join(";")
                  }(function(FF) {
                    return FF.map((FF => {
                      var LF, yF;
                      const EF = {
                        text: null === (LF = FF.$el_text) || void 0 === LF ? void 0 : LF.slice(0, 400),
                        tag_name: FF.tag_name,
                        href: null === (yF = FF.attr__href) || void 0 === yF ? void 0 : yF.slice(0, 2048),
                        attr_class: bu(FF),
                        attr_id: FF.attr__id,
                        nth_child: FF.nth_child,
                        nth_of_type: FF.nth_of_type,
                        attributes: {}
                      };
                      return BZ(FF).filter((FF => {
                        let [LF] = FF;
                        return 0 === LF.indexOf("attr__")
                      })).forEach((FF => {
                        let [LF, yF] = FF;
                        return EF.attributes[LF] = yF
                      })), EF
                    }))
                  }(wF)) : "")
                }, (null === (uF = JF[0]) || void 0 === uF ? void 0 : uF.$el_text) ? {
                  $el_text: null === (HF = JF[0]) || void 0 === HF ? void 0 : HF.$el_text
                } : {}, eF && "click" === yF.type ? {
                  $external_click_url: eF
                } : {}, GF),
                target: FF
              };
              var wF, aF
            }(EF, {
              e: FF,
              maskAllElementAttributes: VF.maskAllElementAttributes,
              maskAllText: VF.maskAllText,
              elementAttributeIgnoreList: VF.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: VF.disableCaptureUrlHashes
            });
            if (UF) return !1;
            const pF = this.getElementSelectors(EF, ZF);
            if (pF && pF.length > 0 && (yF.$element_selectors = pF), LF === Or) {
              const LF = FF.type || "clipboard";
              if ("paste" !== LF) {
                var HF, NF;
                const FF = null == xL || null === (HF = xL.getSelection()) || void 0 === HF ? void 0 : HF.toString(),
                  LF = Kp(FF);
                if (!LF) return !1;
                yF.$selected_content = LF, yF.$clipboard_text_length = null !== (NF = null == FF ? void 0 : FF.length) && void 0 !== NF ? NF : 0
              }
              yF.$copy_type = LF
            }
            return null === (uF = this._client) || void 0 === uF || uF.capture(LF, yF), !0
          }
        }
        isBrowserSupported() {
          return My(null == dL ? void 0 : dL.querySelectorAll)
        }
      },
      ir = class {
        constructor(FF) {
          this._instance = FF
        }
        refresh(FF) {
          const LF = this._instance.config,
            yF = wy(LF.autocapture) ? LF.autocapture : void 0;
          FF.enabled = !!LF.autocapture, FF.rageclick = LF.rageclick, FF.maskAllElementAttributes = LF.mask_all_element_attributes, FF.maskAllText = LF.mask_all_text, FF.disableCaptureUrlHashes = LF.disable_capture_url_hashes, FF.getCurrentUrl = LF.get_current_url, FF.remoteRequestsDisabled = this._instance._shouldDisableFlags(), FF.url_allowlist = null == yF ? void 0 : yF.url_allowlist, FF.url_ignorelist = null == yF ? void 0 : yF.url_ignorelist, FF.dom_event_allowlist = null == yF ? void 0 : yF.dom_event_allowlist, FF.element_allowlist = null == yF ? void 0 : yF.element_allowlist, FF.css_selector_allowlist = null == yF ? void 0 : yF.css_selector_allowlist, FF.css_selector_ignorelist = null == yF ? void 0 : yF.css_selector_ignorelist, FF.element_attribute_ignorelist = null == yF ? void 0 : yF.element_attribute_ignorelist, FF.capture_copied_text = null == yF ? void 0 : yF.capture_copied_text
        }
      };
    const dr = cZ("[ExceptionAutocapture]"),
      FA = () => {},
      LA = FF => {
        var LF;
        if (My(FF)) return null !== (LF = FF.__posthog_layer__) && void 0 !== LF ? LF : FF.__rrweb_layer__
      };

    function yA(FF, LF, yF) {
      try {
        if (!(LF in FF)) return FA;
        const EF = {
            next: FF[LF]
          },
          VF = yF((function() {
            for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
            return EF.next.apply(this, LF)
          }));
        return My(VF) && (VF.prototype = VF.prototype || {}, Object.defineProperties(VF, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: EF
          }
        })), FF[LF] = VF, () => {
          if (FF[LF] === VF) return void(FF[LF] = EF.next);
          let yF = FF[LF],
            UF = LA(yF);
          for (; UF;) {
            if (UF.next === VF) return void(UF.next = EF.next);
            yF = UF.next, UF = LA(yF)
          }
        }
      } catch (FF) {
        return FA
      }
    }
    const EA = cZ("[TracingHeaders]"),
      VA = cZ("[Web Vitals]"),
      UA = 9e5,
      ZA = ["CLS", "FCP", "INP", "LCP"],
      pA = ["INP", "LCP"],
      uA = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      HA = "disabled",
      NA = "lazy_loading",
      rA = cZ("[SessionRecording]"),
      AA = [kL, PL, nL, IL, DL, WL, KL, cL, mL],
      CA = cZ("[Heatmaps]");

    function JA(FF) {
      return wy(FF) && "clientX" in FF && "clientY" in FF && Xy(FF.clientX) && Xy(FF.clientY)
    }
    const GA = cZ("[Product Tours]"),
      eA = FF => {
        var LF;
        return !FF.config.disable_product_tours && !!(null === (LF = FF.persistence) || void 0 === LF ? void 0 : LF.get_property(BF))
      },
      bA = ["$set_once", "$set"],
      vA = cZ("[SiteApps]"),
      QA = "Error while initializing PostHog app with config id ",
      MA = (FF, LF) => (null == FF ? void 0 : FF.then) ? FF.then(LF) : LF(FF),
      wA = "SDK is not enabled or survey functionality is not yet loaded",
      aA = "Disabled. Not loading surveys.";
    var RA = class {
      constructor(FF, LF) {
        this._configSource = FF, this._initialClientState = LF, this.name = Mr, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = FF => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!FF.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Nr.warn("Remote config unavailable. Not loading surveys.");
          const LF = FF.config.surveys;
          if (ty(LF)) return Nr.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Py(LF) ? LF : LF.length > 0, Nr.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = FF => {
          this._activeMatchingSurveyCallbacks.slice().forEach((LF => this._notifyActiveMatchingSurveyCallback(LF, FF)))
        }
      }
      setup(FF) {
        if (!this._disposed) return this._initializingClient = FF, MA(FF.kv.initialize(), (() => {
          if (this._initializingClient !== FF || this._disposed) return;
          this._initializingClient = void 0, this._client = FF;
          const LF = FF.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? LF.dispose() : (this._remoteConfigSubscription = LF, this.loadIfEnabled())
        }))
      }
      dispose() {
        var FF, LF, yF, EF, VF;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, null === (LF = this._surveyEventReceiver) || void 0 === LF || LF.dispose(), this._surveyEventReceiver = null, null === (yF = this._surveyManager) || void 0 === yF || null === (EF = yF.dispose) || void 0 === EF || EF.call(yF), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((FF => {
          FF.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (VF = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === VF || VF.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((FF => clearTimeout(FF))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var FF, LF;
        null === (FF = this._surveyManager) || void 0 === FF || null === (LF = FF.clearInMemoryInProgressSurveyState) || void 0 === LF || LF.call(FF);
        try {
          var yF;
          null === (yF = this._surveyEventReceiver) || void 0 === yF || yF.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const FF = [];
          for (let LF = 0; LF < localStorage.length; LF++) {
            const yF = localStorage.key(LF);
            ((null == yF ? void 0 : yF.startsWith("seenSurvey_")) || (null == yF ? void 0 : yF.startsWith("inProgressSurvey_"))) && FF.push(yF)
          }
          FF.forEach((FF => localStorage.removeItem(FF)))
        } catch (FF) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const FF = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Nr.info("Already initializing surveys, skipping...");
        if (FF.disableSurveys) return void Nr.info(aA);
        if (FF.cookielessMode && this._configSource.isOptedOut()) return void Nr.info("Not loading surveys in cookieless mode without consent.");
        const LF = this._configSource.getExtensions();
        if (!LF) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Ry(this._isSurveysEnabled) && !FF.advancedEnableSurveys) return;
        const yF = this._isSurveysEnabled || FF.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const FF = LF.generateSurveys;
          if (FF) return this._completeSurveyInitialization(FF, yF), void(this._isInitializingSurveys = !1);
          const EF = LF.loadExternalDependency;
          if (!EF) return this._handleSurveyLoadError(zL), void(this._isInitializingSurveys = !1);
          EF((FF => {
            try {
              if (this._disposed) return;
              const LF = this._configSource.getExtensions();
              FF || !(null == LF ? void 0 : LF.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", FF) : this._completeSurveyInitialization(LF.generateSurveys, yF)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (FF) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", FF), FF
        }
      }
      _completeSurveyInitialization(FF, LF) {
        var yF, EF;
        if (this._disposed) return;
        this._surveyManager = FF(LF), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const VF = null === (yF = null !== (EF = this._client) && void 0 !== EF ? EF : this._initialClientState) || void 0 === yF ? void 0 : yF.kv.get(ZL);
        VF && this._registerEventOrActionBasedSurveys(VF), Nr.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(FF, LF) {
        this._surveyInitializationFailed = !0, Nr.error(FF, LF), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: FF
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: FF
        })
      }
      onSurveysLoaded(FF) {
        return this._surveyCallbacks.push(FF), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((LF => LF !== FF))
        }
      }
      getSurveys(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var yF;
        const EF = null !== (yF = this._client) && void 0 !== yF ? yF : this._initialClientState;
        if (!EF || this._disposed) return;
        if (this._config.disableSurveys) return Nr.info(aA), FF([]);
        const VF = EF.kv.get(ZL);
        if (VF && !LF) return FF(VF, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((LF => {
          let {
            surveys: yF,
            context: EF
          } = LF;
          this._disposed || FF(yF, EF)
        })).catch((FF => Nr.error("Error in survey callback", FF)));
        const UF = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: EF.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((FF => {
          try {
            return this._handleSurveyResponse(EF, FF)
          } catch (FF) {
            return Nr.error("Error processing surveys response", FF), this._handleSurveyResponse(EF, {
              statusCode: 0,
              error: FF
            })
          }
        }), (FF => this._handleSurveyResponse(EF, {
          statusCode: 0,
          error: FF
        })));
        this._getSurveysInFlightPromise = UF;
        const ZF = () => {
          this._getSurveysInFlightPromise === UF && (this._getSurveysInFlightPromise = null)
        };
        UF.then((LF => {
          ZF(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(LF.context), FF(LF.surveys, LF.context))
        }), ZF).catch((FF => Nr.error("Error in survey callback", FF)))
      }
      _sendSurveysRequest(FF, LF) {
        const yF = this._client;
        return yF ? yF.sendRequest(FF, LF) : new Promise((FF => FF({
          statusCode: 0,
          error: new Error(wA)
        })))
      }
      _handleSurveyResponse(FF, LF) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: wA
          }
        };
        const yF = LF.statusCode;
        if (200 !== yF || !LF.json) {
          const FF = `Surveys API could not be loaded, status: ${yF}`;
          return 0 !== yF ? Nr.error(FF) : LF.error || Nr.warn(FF), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: FF
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const EF = LF.json.surveys || [];
        return FF.kv.set({
          [ZL]: EF,
          [pL]: Date.now()
        }), this._registerEventOrActionBasedSurveys(EF), {
          surveys: EF,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(FF) {
        var LF;
        const yF = FF.filter((FF => function(FF) {
          return !(!FF.start_date || FF.end_date)
        }(FF) && (dN(FF) || function(FF) {
          var LF;
          return !!(null === (LF = FF.conditions) || void 0 === LF || null === (LF = LF.actions) || void 0 === LF || null === (LF = LF.values) || void 0 === LF ? void 0 : LF.length)
        }(FF))));
        null === (LF = this._surveyEventReceiver) || void 0 === LF || LF.replace(yF)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var FF, LF;
        const yF = null === (FF = null !== (LF = this._client) && void 0 !== LF ? LF : this._initialClientState) || void 0 === FF ? void 0 : FF.kv.get(pL);
        return Xy(yF) && Date.now() - yF > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Xy(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(FF, LF) {
        var yF;
        const EF = {
          id: FF,
          current_iteration: null !== (yF = null == LF ? void 0 : LF.iteration) && void 0 !== yF ? yF : null
        };
        rr(EF);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (FF) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(FF) {
        for (const LF of this._surveyCallbacks) try {
          if (!FF.isLoaded) return LF([], FF);
          this.getSurveys(LF)
        } catch (FF) {
          Nr.error("Error in survey callback", FF)
        }
      }
      getActiveMatchingSurveys(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!ty(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(FF, LF);
        Nr.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(FF) {
        var LF, yF;
        if (this._disposed) return () => {};
        const EF = {
          callback: FF,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(EF), this._startActiveMatchingSurveyConditions();
        const VF = null === (LF = null !== (yF = this._client) && void 0 !== yF ? yF : this._initialClientState) || void 0 === LF ? void 0 : LF.kv.get(ZL);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !VF && !ty(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(EF, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(EF), () => {
          var FF;
          EF.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((FF => FF !== EF)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (FF = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === FF || FF.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var FF, LF, yF;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (FF = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== FF || (this._activeMatchingSurveyConditionsUnsubscribe = null === (LF = (yF = this._configSource).onMatchingConditionsChanged) || void 0 === LF ? void 0 : LF.call(yF, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(FF, LF) {
        if (this._disposed || !FF.active) return;
        const yF = ++FF.revision,
          EF = EF => {
            if (!this._disposed && FF.active && yF === FF.revision) try {
              const yF = null != LF ? LF : {
                  isLoaded: !0
                },
                VF = JSON.stringify([EF, yF]);
              if (VF === FF.lastResult) return;
              FF.lastResult = VF, FF.callback(EF, yF)
            } catch (FF) {
              Nr.error("Error in active matching surveys callback", FF)
            }
          };
        try {
          LF && !LF.isLoaded ? EF([]) : this.getActiveMatchingSurveys(EF)
        } catch (FF) {
          Nr.error("Error in active matching surveys callback", FF)
        }
      }
      _getSurveyById(FF) {
        let LF = null;
        return this.getSurveys((yF => {
          var EF;
          LF = null !== (EF = yF.find((LF => LF.id === FF))) && void 0 !== EF ? EF : null
        })), LF
      }
      _checkSurveyEligibility(FF) {
        if (ty(this._surveyManager)) return {
          eligible: !1,
          reason: wA
        };
        const LF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        return LF ? this._surveyManager.checkSurveyEligibility(LF) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(FF) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (ty(this._surveyManager)) return {
          eligible: !1,
          reason: wA
        };
        const LF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        return LF ? this._surveyManager.checkSurveyRenderability(LF) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(FF) {
        if (ty(this._surveyManager)) return Nr.warn("init was not called"), {
          visible: !1,
          disabledReason: wA
        };
        const LF = this._checkSurveyRenderability(FF);
        return {
          visible: LF.eligible,
          disabledReason: LF.reason
        }
      }
      canRenderSurveyAsync(FF, LF) {
        return ty(this._surveyManager) ? (Nr.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: wA
        })) : new Promise((yF => {
          this.getSurveys((LF => {
            var EF;
            const VF = null !== (EF = LF.find((LF => LF.id === FF))) && void 0 !== EF ? EF : null;
            if (VF) {
              const FF = this._checkSurveyRenderability(VF);
              yF({
                visible: FF.eligible,
                disabledReason: FF.reason
              })
            } else yF({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), LF)
        }))
      }
      renderSurvey(FF, LF, yF) {
        var EF;
        if (!this._configSource.isCapturing()) return;
        if (ty(this._surveyManager)) return void Nr.warn("init was not called");
        const VF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        if (!(null == VF ? void 0 : VF.id)) return void Nr.warn("Survey not found");
        if (!Ar.includes(VF.type)) return void Nr.warn(`Surveys of type ${VF.type} cannot be rendered in the app`);
        const UF = null == dL ? void 0 : dL.querySelector(LF);
        if (UF) {
          if (null === (EF = VF.appearance) || void 0 === EF ? void 0 : EF.surveyPopupDelaySeconds) {
            Nr.info(`Rendering survey ${VF.id} with delay of ${VF.appearance.surveyPopupDelaySeconds} seconds`);
            const FF = setTimeout((() => {
              var LF, EF;
              this._renderTimeouts.delete(FF), !this._disposed && this._configSource.isCapturing() && (Nr.info(`Rendering survey ${VF.id} with delay of ${null===(LF=VF.appearance)||void 0===LF?void 0:LF.surveyPopupDelaySeconds} seconds`), null === (EF = this._surveyManager) || void 0 === EF || EF.renderSurvey(VF, UF, yF), Nr.info(`Survey ${VF.id} rendered`))
            }), 1e3 * VF.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(FF)
          }
          this._surveyManager.renderSurvey(VF, UF, yF)
        } else Nr.warn("Survey element not found")
      }
      displaySurvey(FF, LF) {
        var yF;
        if (!this._configSource.isCapturing()) return;
        if (ty(this._surveyManager)) return void Nr.warn("init was not called");
        const EF = this._getSurveyById(FF);
        if (!EF) return void Nr.warn("Survey not found");
        let VF = EF;
        if ((null === (yF = EF.appearance) || void 0 === yF ? void 0 : yF.surveyPopupDelaySeconds) && LF.ignoreDelay && (VF = vV(vV({}, EF), {}, {
            appearance: vV(vV({}, EF.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), LF.displayType !== XH && LF.initialResponses && Nr.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === LF.ignoreConditions) {
          const FF = this._checkSurveyEligibility(EF);
          if (!FF.eligible) return void Nr.warn("Survey is not eligible to be displayed: ", FF.reason)
        }
        LF.displayType !== kH ? this._surveyManager.handlePopoverSurvey(VF, LF) : this.renderSurvey(VF, LF.selector, LF.properties)
      }
      cancelPendingSurvey(FF) {
        ty(this._surveyManager) ? Nr.warn("init was not called") : this._surveyManager.cancelSurvey(FF)
      }
      handlePageUnload() {
        var FF, LF;
        null === (FF = this._surveyManager) || void 0 === FF || null === (LF = FF.handlePageUnload) || void 0 === LF || LF.call(FF)
      }
    };

    function qA(FF, LF, yF) {
      if (ty(FF)) return !1;
      switch (yF) {
        case "exact":
          return FF === LF;
        case "contains": {
          const yF = LF.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(yF, "i").test(FF)
        }
        case "regex":
          try {
            return new RegExp(LF).test(FF)
          } catch (FF) {
            return !1
          }
        default:
          return !1
      }
    }
    var gA = class {
        constructor(FF) {
          this._instance = FF, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new lN, this._checkStep = (FF, LF) => this._checkStepEvent(FF, LF) && this._checkStepUrl(FF, LF) && this._checkStepElement(FF, LF) && this._checkStepProperties(FF, LF), this._checkStepEvent = (FF, LF) => !(null == LF ? void 0 : LF.event) || (null == FF ? void 0 : FF.event) === (null == LF ? void 0 : LF.event)
        }
        init() {
          var FF, LF;
          Ry(null === (FF = this._instance) || void 0 === FF ? void 0 : FF._addCaptureHook) || (this._captureHookUnsubscribe = null === (LF = this._instance) || void 0 === LF ? void 0 : LF._addCaptureHook(((FF, LF) => {
            this.on(FF, LF)
          })))
        }
        dispose() {
          var FF, LF;
          null === (FF = this._captureHookUnsubscribe) || void 0 === FF || FF.call(this), this._captureHookUnsubscribe = void 0, null === (LF = this._instance) || void 0 === LF || null === (LF = LF.autocapture) || void 0 === LF || LF.setElementSelectors(new Set, this), this._debugEventEmitter = new lN
        }
        register(FF) {
          var LF, yF;
          if (!Ry(null === (LF = this._instance) || void 0 === LF ? void 0 : LF._addCaptureHook) && (FF.forEach((FF => {
              var LF;
              this._actionRegistry.add(FF), null === (LF = FF.steps) || void 0 === LF || LF.forEach((FF => {
                this._actionEvents.add((null == FF ? void 0 : FF.event) || "")
              }))
            })), null === (yF = this._instance) || void 0 === yF ? void 0 : yF.autocapture)) {
            const FF = new Set;
            this._actionRegistry.forEach((LF => {
              var yF;
              null === (yF = LF.steps) || void 0 === yF || yF.forEach((LF => {
                (null == LF ? void 0 : LF.selector) && FF.add(LF.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(FF, this)
          }
        }
        replace(FF) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(FF)
        }
        on(FF, LF) {
          null != LF && 0 != FF.length && (this._actionEvents.has(FF) || this._actionEvents.has(LF.event)) && this._actionRegistry.forEach((FF => {
            this._checkAction(LF, FF) && this._debugEventEmitter.emit("actionCaptured", FF.name)
          }))
        }
        _addActionHook(FF) {
          this.onAction("actionCaptured", (LF => FF(LF)))
        }
        _checkAction(FF, LF) {
          if (null == (null == LF ? void 0 : LF.steps)) return !1;
          for (const yF of LF.steps)
            if (this._checkStep(FF, yF)) return !0;
          return !1
        }
        onAction(FF, LF) {
          return this._debugEventEmitter.on(FF, LF)
        }
        _checkStepUrl(FF, LF) {
          if (null == LF ? void 0 : LF.url) {
            var yF;
            const EF = null == FF || null === (yF = FF.properties) || void 0 === yF ? void 0 : yF.$current_url;
            if (!EF || "string" != typeof EF) return !1;
            if (!qA(EF, LF.url, LF.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(FF, LF) {
          return !!this._checkStepHref(FF, LF) && !!this._checkStepText(FF, LF) && !!this._checkStepSelector(FF, LF)
        }
        _checkStepHref(FF, LF) {
          var yF;
          if (!(null == LF ? void 0 : LF.href)) return !0;
          const EF = this._getElementsList(FF);
          if (EF.length > 0) return EF.some((FF => qA(FF.href, LF.href, LF.href_matching || "exact")));
          const VF = (null == FF || null === (yF = FF.properties) || void 0 === yF ? void 0 : yF.$elements_chain) || "";
          return !!VF && qA(function(FF) {
            const LF = FF.match(/(?::|")href="(.*?)"/);
            return LF ? LF[1] : ""
          }(VF), LF.href, LF.href_matching || "exact")
        }
        _checkStepText(FF, LF) {
          var yF;
          if (!(null == LF ? void 0 : LF.text)) return !0;
          const EF = this._getElementsList(FF);
          if (EF.length > 0) return EF.some((FF => qA(FF.text, LF.text, LF.text_matching || "exact") || qA(FF.$el_text, LF.text, LF.text_matching || "exact")));
          const VF = (null == FF || null === (yF = FF.properties) || void 0 === yF ? void 0 : yF.$elements_chain) || "";
          return !!VF && (UF = function(FF) {
            const LF = [],
              yF = /(?::|")text="(.*?)"/g;
            let EF;
            for (; !ty(EF = yF.exec(FF));) LF.includes(EF[1]) || LF.push(EF[1]);
            return LF
          }(VF), ZF = LF.text, pF = LF.text_matching || "exact", UF.some((FF => qA(FF, ZF, pF))));
          var UF, ZF, pF
        }
        _checkStepSelector(FF, LF) {
          var yF, EF;
          if (!(null == LF ? void 0 : LF.selector)) return !0;
          const VF = null == FF || null === (yF = FF.properties) || void 0 === yF ? void 0 : yF.$element_selectors;
          if (null == VF ? void 0 : VF.includes(LF.selector)) return !0;
          const UF = (null == FF || null === (EF = FF.properties) || void 0 === EF ? void 0 : EF.$elements_chain) || "";
          if (LF.selector_regex && UF) try {
            return new RegExp(LF.selector_regex).test(UF)
          } catch (FF) {
            return !1
          }
          return !1
        }
        _getElementsList(FF) {
          var LF;
          return null == (null == FF || null === (LF = FF.properties) || void 0 === LF ? void 0 : LF.$elements) ? [] : null == FF ? void 0 : FF.properties.$elements
        }
        _checkStepProperties(FF, LF) {
          return !(null == LF ? void 0 : LF.properties) || 0 === LF.properties.length || Er(LF.properties.reduce(((FF, LF) => {
            const yF = Qy(LF.value) ? LF.value.map(String) : null != LF.value ? [String(LF.value)] : [];
            return FF[LF.key] = {
              values: yF,
              operator: LF.operator || "exact"
            }, FF
          }), {}), null == FF ? void 0 : FF.properties)
        }
      },
      fA = class {
        constructor(FF, LF) {
          var yF, EF;
          this._pendingActivatedItems = [], this._instance = FF, this._onActivationChanged = LF, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (yF = this._instance) || void 0 === yF || null === (EF = yF.onSessionId) || void 0 === EF ? void 0 : EF.call(yF, (FF => this._onSessionIdChanged(FF)))
        }
        _shouldPersistArmedActivation(FF) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(FF) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(FF, LF) {
          return !!FF && Er(FF.propertyFilters, null == LF ? void 0 : LF.properties)
        }
        _buildEventToItemMap(FF, LF) {
          const yF = new Map;
          return FF.forEach((FF => {
            var EF;
            null === (EF = FF.conditions) || void 0 === EF || null === (EF = EF[LF]) || void 0 === EF || null === (EF = EF.values) || void 0 === EF || EF.forEach((LF => {
              if (null == LF ? void 0 : LF.name) {
                const EF = yF.get(LF.name) || [];
                EF.push(FF.id), yF.set(LF.name, EF)
              }
            }))
          })), yF
        }
        _getMatchingItems(FF, LF, yF) {
          const EF = (yF === bH ? this._eventToItems : this._cancelEventToItems).get(FF);
          let VF = [];
          return this._getItems((FF => {
            VF = FF.filter((FF => null == EF ? void 0 : EF.includes(FF.id)))
          })), VF.filter((EF => {
            var VF;
            const UF = null === (VF = EF.conditions) || void 0 === VF || null === (VF = VF[yF]) || void 0 === VF || null === (VF = VF.values) || void 0 === VF ? void 0 : VF.find((LF => LF.name === FF));
            return this._doesEventMatchFilter(UF, LF)
          }))
        }
        register(FF) {
          this._register(FF, !1)
        }
        replace(FF) {
          this._register(FF, !0)
        }
        _register(FF, LF) {
          var yF;
          Ry(null === (yF = this._instance) || void 0 === yF ? void 0 : yF._addCaptureHook) || (this._setupEventBasedItems(FF, LF), this._setupActionBasedItems(FF, LF))
        }
        _setupActionBasedItems(FF, LF) {
          const yF = FF.filter((FF => {
            var LF;
            return null === (LF = FF.conditions) || void 0 === LF || null === (LF = LF.actions) || void 0 === LF || null === (LF = LF.values) || void 0 === LF ? void 0 : LF.length
          }));
          var EF;
          if (LF && this._actionToItems.clear(), 0 === yF.length) return void(LF && (null === (EF = this._actionMatcher) || void 0 === EF || EF.replace([])));
          this._actionMatcher || (this._actionMatcher = new gA(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((FF => this.onAction(FF))));
          const VF = [];
          yF.forEach((FF => {
            var LF;
            null === (LF = FF.conditions) || void 0 === LF || null === (LF = LF.actions) || void 0 === LF || LF.values.forEach((LF => {
              if (VF.push(LF), LF.name) {
                var yF;
                const EF = null !== (yF = this._actionToItems.get(LF.name)) && void 0 !== yF ? yF : [];
                EF.includes(FF.id) || EF.push(FF.id), this._actionToItems.set(LF.name, EF)
              }
            }))
          })), LF ? this._actionMatcher.replace(VF) : this._actionMatcher.register(VF)
        }
        _mergeItemMaps(FF, LF) {
          LF.forEach(((LF, yF) => {
            var EF;
            const VF = null !== (EF = FF.get(yF)) && void 0 !== EF ? EF : [];
            LF.forEach((FF => {
              VF.includes(FF) || VF.push(FF)
            })), FF.set(yF, VF)
          }))
        }
        _setupEventBasedItems(FF, LF) {
          var yF, EF;
          const VF = FF.filter((FF => {
              var LF, yF;
              return (null === (LF = FF.conditions) || void 0 === LF ? void 0 : LF.events) && (null === (yF = FF.conditions) || void 0 === yF || null === (yF = yF.events) || void 0 === yF || null === (yF = yF.values) || void 0 === yF ? void 0 : yF.length) > 0
            })),
            UF = FF.filter((FF => {
              var LF, yF;
              return (null === (LF = FF.conditions) || void 0 === LF ? void 0 : LF.cancelEvents) && (null === (yF = FF.conditions) || void 0 === yF || null === (yF = yF.cancelEvents) || void 0 === yF || null === (yF = yF.values) || void 0 === yF ? void 0 : yF.length) > 0
            })),
            ZF = this._buildEventToItemMap(FF, bH),
            pF = this._buildEventToItemMap(FF, vH);
          LF ? (this._eventToItems = ZF, this._cancelEventToItems = pF) : (this._mergeItemMaps(this._eventToItems, ZF), this._mergeItemMaps(this._cancelEventToItems, pF)), (0 !== VF.length || 0 !== UF.length || FF.some((FF => {
            var LF;
            return null === (LF = FF.conditions) || void 0 === LF || null === (LF = LF.actions) || void 0 === LF || null === (LF = LF.values) || void 0 === LF ? void 0 : LF.length
          }))) && (null !== (yF = this._captureHookUnsubscribe) && void 0 !== yF || (this._captureHookUnsubscribe = null === (EF = this._instance) || void 0 === EF ? void 0 : EF._addCaptureHook(((FF, LF) => {
            this.onEvent(FF, LF)
          }))))
        }
        onEvent(FF, LF) {
          var yF, EF;
          const VF = this._getLogger(),
            UF = (null == LF || null === (yF = LF.properties) || void 0 === yF ? void 0 : yF.$survey_id) || (null == LF || null === (EF = LF.properties) || void 0 === EF ? void 0 : EF.$product_tour_id);
          if (UF && this.getActivatedIds().includes(UF)) {
            const yF = this._activationOutcome(FF, UF, LF);
            if ("consume" === yF) return VF.info("event consumed activated item, removing it", {
              event: FF,
              itemId: UF
            }), void this._deactivateItems([UF]);
            if ("persist" === yF) return VF.info("shown item promoted to persisted activation", {
              event: FF,
              itemId: UF
            }), this._persistActivation(UF), void this._clearActivationTimestamps([UF])
          }
          if (this._cancelEventToItems.has(FF)) {
            const yF = this._getMatchingItems(FF, LF, vH);
            yF.length > 0 && (VF.info("cancel event matched, cancelling items", {
              event: FF,
              itemsToCancel: yF.map((FF => FF.id))
            }), this._deactivateItems(yF.map((FF => FF.id))), yF.forEach((FF => this._cancelPendingItem(FF.id))))
          }
          if (!this._eventToItems.has(FF)) return;
          VF.info("event name matched", {
            event: FF,
            eventPayload: LF,
            items: this._eventToItems.get(FF)
          });
          const ZF = this._getMatchingItems(FF, LF, bH);
          this._activateItems(ZF.map((FF => FF.id)))
        }
        onAction(FF) {
          this._actionToItems.has(FF) && this._activateItems(this._actionToItems.get(FF) || [])
        }
        _activateItems(FF) {
          var LF, yF;
          if (0 === FF.length) return;
          const EF = !!(null === (LF = this._instance) || void 0 === LF || null === (yF = LF.get_session_id) || void 0 === yF ? void 0 : yF.call(LF)),
            VF = [];
          for (const UF of FF) EF && this._shouldPersistArmedActivation(UF) ? this._persistActivation(UF) && this._recordActivationTimestamp(UF) : VF.push(UF);
          VF.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...VF])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(FF) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((LF => LF !== FF));
          const LF = this._getPersistedActivatedIds();
          return !LF.includes(FF) && (this._setActivatedItems([...LF, FF]), this._stampActivationSession(), !0)
        }
        _deactivateItems(FF) {
          const LF = new Set(FF);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((FF => !LF.has(FF)));
          const yF = this._getRawPersistedActivatedIds(),
            EF = yF.filter((FF => !LF.has(FF)));
          EF.length !== yF.length && (this._setActivatedItems(EF), 0 === EF.length && this._clearActivationSession()), this._clearActivationTimestamps(FF), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var FF;
            null === (FF = this._onActivationChanged) || void 0 === FF || FF.call(this)
          } catch (FF) {
            this._getLogger().error("Error while handling activated items change", FF)
          }
        }
        _getRawActivationTimestamps() {
          var FF;
          const LF = this._getActivationTimestampsKey();
          if (!LF) return {};
          const yF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[LF];
          return yF && "object" == typeof yF ? yF : {}
        }
        _recordActivationTimestamp(FF) {
          if (!this._getActivationTimestampsKey()) return;
          const LF = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(vV(vV({}, LF), {}, {
            [FF]: Date.now()
          }))
        }
        _clearActivationTimestamps(FF) {
          if (!this._getActivationTimestampsKey()) return;
          const LF = this._getRawActivationTimestamps(),
            yF = {};
          let EF = !1;
          for (const [VF, UF] of Object.entries(LF)) FF.includes(VF) ? EF = !0 : yF[VF] = UF;
          EF && (ay(yF) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(yF))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(FF) {
          if (!this._getPersistedActivatedIds().includes(FF)) return;
          const LF = this._getRawActivationTimestamps()[FF];
          return Xy(LF) ? LF : void 0
        }
        _getRawPersistedActivatedIds() {
          var FF;
          const LF = this._getActivatedKey();
          return (null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[LF]) || []
        }
        _getPersistedActivatedIds() {
          var FF, LF, yF;
          const EF = this._getRawPersistedActivatedIds();
          if (0 === EF.length) return [];
          const VF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[this._getActivatedSessionKey()],
            UF = null === (LF = this._instance) || void 0 === LF || null === (yF = LF.get_session_id) || void 0 === yF ? void 0 : yF.call(LF);
          return UF && VF === UF ? EF : []
        }
        _stampActivationSession() {
          var FF, LF;
          const yF = null === (FF = this._instance) || void 0 === FF || null === (LF = FF.get_session_id) || void 0 === LF ? void 0 : LF.call(FF);
          yF && this._setActivatedSession(yF)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(FF) {
          var LF;
          const yF = null === (LF = this._instance) || void 0 === LF || null === (LF = LF.persistence) || void 0 === LF ? void 0 : LF.props[this._getActivatedSessionKey()];
          if (yF && yF !== FF) {
            const FF = this._getRawPersistedActivatedIds(),
              LF = this._getRawActivationTimestamps();
            FF.length > 0 && (this._setActivatedItems([]), FF.filter((FF => Xy(LF[FF]))).forEach((FF => this._cancelPendingItem(FF)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), FF.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((FF => !this._isItemPermanentlyIneligible(FF)))
        }
        dispose() {
          var FF, LF, yF;
          null === (FF = this._sessionIdUnsubscribe) || void 0 === FF || FF.call(this), this._sessionIdUnsubscribe = void 0, null === (LF = this._captureHookUnsubscribe) || void 0 === LF || LF.call(this), this._captureHookUnsubscribe = void 0, null === (yF = this._actionMatcher) || void 0 === yF || yF.dispose(), this._actionMatcher = void 0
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
      tA = class extends fA {
        constructor(FF, LF) {
          super(FF, LF)
        }
        _getActivatedKey() {
          return uL
        }
        _getActivatedSessionKey() {
          return HL
        }
        _getActivationTimestampsKey() {
          return NL
        }
        _writeActivationTimestamps(FF) {
          var LF;
          null === (LF = this._instance) || void 0 === LF || null === (LF = LF.persistence) || void 0 === LF || LF.register({
            $surveys_activated_timestamps: FF
          })
        }
        _clearActivationTimestampsStore() {
          var FF;
          null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF || FF.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(FF) {
          var LF;
          let yF;
          this._getItems((LF => {
            yF = LF.find((LF => LF.id === FF))
          }));
          const EF = null == yF || null === (LF = yF.appearance) || void 0 === LF ? void 0 : LF.surveyPopupDelaySeconds;
          return Xy(EF) && EF > 0
        }
        _getShownEventName() {
          return aH
        }
        _getItems(FF) {
          var LF;
          null === (LF = this._instance) || void 0 === LF || LF.getSurveys(FF)
        }
        _cancelPendingItem(FF) {
          var LF;
          null === (LF = this._instance) || void 0 === LF || LF.cancelPendingSurvey(FF)
        }
        _getLogger() {
          return Nr
        }
        _setActivatedItems(FF) {
          var LF;
          null === (LF = this._instance) || void 0 === LF || null === (LF = LF.persistence) || void 0 === LF || LF.register({
            $surveys_activated: FF
          })
        }
        _setActivatedSession(FF) {
          var LF;
          null === (LF = this._instance) || void 0 === LF || null === (LF = LF.persistence) || void 0 === LF || LF.register({
            $surveys_activated_session: FF
          })
        }
        _clearActivatedSession() {
          var FF;
          null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF || FF.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(FF, LF, yF) {
          var EF;
          if (FF === qH && !1 === (null == yF || null === (EF = yF.properties) || void 0 === EF ? void 0 : EF.$survey_completed)) return "ignore";
          let VF;
          return this._getItems((FF => {
            VF = FF.find((FF => FF.id === LF))
          })), !VF || function(FF) {
            var LF;
            return dN(FF) && !!(null === (LF = FF.conditions) || void 0 === LF || null === (LF = LF.events) || void 0 === LF ? void 0 : LF.repeatedActivation) || "always" === FF.schedule
          }(VF) ? FF === aH ? "consume" : "ignore" : FF === aH ? "persist" : FF === RH || FF === qH ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      XA = class {
        constructor(FF) {
          this._instance = FF
        }
        initialize() {}
        get(FF) {
          if ("string" == typeof FF) return this._instance.get_property(FF);
          const LF = {};
          for (const yF of FF) {
            const FF = this._instance.get_property(yF);
            Ry(FF) || (LF[yF] = FF)
          }
          return LF
        }
        set(FF, LF) {
          this._instance.register("string" == typeof FF ? {
            [FF]: LF
          } : FF)
        }
        remove(FF) {
          "string" != typeof FF ? FF.forEach((FF => this._instance.unregister(FF))) : this._instance.unregister(FF)
        }
      },
      kA = class {
        constructor(FF) {
          this._instance = FF
        }
        get() {
          const FF = this._instance.config;
          return {
            disableSurveys: FF.disable_surveys,
            cookielessMode: !!FF.cookieless_mode,
            advancedEnableSurveys: FF.advanced_enable_surveys,
            requestTimeoutMs: FF.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const FF = null == py ? void 0 : py.__PosthogExtensions__;
          if (!FF) return;
          const {
            generateSurveys: LF,
            loadExternalDependency: yF
          } = FF;
          return {
            generateSurveys: LF ? FF => LF(this._instance, FF) : void 0,
            loadExternalDependency: yF ? FF => yF(this._instance, "surveys", FF) : void 0
          }
        }
        createEventReceiver(FF) {
          return new tA(this._instance, FF)
        }
        onMatchingConditionsChanged(FF) {
          const LF = this._instance._addCaptureHook((LF => {
              "$pageview" !== LF && LF !== aH && LF !== RH && LF !== qH || FF()
            })),
            yF = () => FF();
          jZ(xL, "PHSurveyShown", yF);
          let EF = !1;
          const VF = this._instance.onFeatureFlags((() => {
            EF && FF()
          }));
          return EF = !0, () => {
            EF = !1, LF(), VF(), null == xL || xL.removeEventListener("PHSurveyShown", yF)
          }
        }
      };
    const PA = (null == xL ? void 0 : xL.location) ? Bu(xL.location.hash, "__posthog") || Bu(location.hash, "state") : null,
      nA = "_postHogToolbarParams",
      IA = cZ("[Toolbar]"),
      DA = cZ("[FeatureFlags]"),
      WA = cZ("[FeatureFlags]", {
        debugEnabled: !0
      }),
      KA = "\" failed. Feature flags didn't load in time.",
      cA = [502, 504],
      mA = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      hA = "connection_error",
      zA = FF => {
        const LF = {};
        for (let yF = 0; FF.length > yF; yF++) LF[FF[yF]] = !0;
        return LF
      },
      BA = FF => {
        const LF = {};
        for (const [yF, EF] of BZ(FF || {})) EF && (LF[yF] = EF);
        return LF
      };
    var oA = class {
      constructor(FF) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = DA, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const FF = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, FF && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var FF, LF;
          const yF = this._refreshIntervalMs,
            EF = null !== (FF = this._dueRefreshIntervalMs) && void 0 !== FF ? FF : yF;
          Ry(yF) || Ry(EF) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (LF = this._lastRefreshAt) && void 0 !== LF ? LF : 0) < EF || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? yF : Math.min(2 * EF, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var FF;
          "visible" === (null === (FF = this._document) || void 0 === FF ? void 0 : FF.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = FF
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(FF) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (FF) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = FF, this._logger = FF.logger.createLogger("[FeatureFlags]"), MA(FF.kv.initialize(), (() => {
          this._initializingClient === FF && (this._initializingClient = void 0, this._client = FF, this._finishSetup(FF))
        }))
      }
      _finishSetup(FF) {
        var LF;
        if (this._client === FF) return this._window && jZ(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = FF.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (LF = this._crossTabPersistence) || void 0 === LF ? void 0 : LF.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var FF;
        const LF = this._config.refreshIntervalMs,
          yF = !this._config.remoteRequestsDisabled && this._document && !Ry(LF) && LF > 0 ? LF : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = yF), yF !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Ry(yF) || (this._refreshIntervalMs = yF, this._dueRefreshIntervalMs = yF, this._scheduleNextRefresh(), (null === (FF = this._document) || void 0 === FF ? void 0 : FF.addEventListener) && (jZ(this._document, wF, this._onVisibilityChange), mZ(mA, (FF => {
          jZ(this._document, FF, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Ry(this._refreshIntervalMs) || (Ry(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var FF, LF;
        Ry(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (FF = this._document) || void 0 === FF || null === (LF = FF.removeEventListener) || void 0 === LF || LF.call(FF, "visibilitychange", this._onVisibilityChange), mZ(mA, (FF => {
          var LF, yF;
          null === (LF = this._document) || void 0 === LF || null === (yF = LF.removeEventListener) || void 0 === yF || yF.call(LF, FF, this._onUserInteraction, {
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
        var FF, LF, yF;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "hL"), this._settleReloads(this._activeReloads, "hL"), this._client && (this._clearDebouncer(), null === (FF = this._dynamicProperties) || void 0 === FF || FF.dispose(), this._dynamicProperties = void 0, null === (LF = this._crossTabPersistenceUnsubscribe) || void 0 === LF || LF.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (yF = this._window) || void 0 === yF || yF.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(FF) {
        var LF;
        return this._bootstrapState && FF in this._bootstrapState ? this._bootstrapState[FF] : null === (LF = this._client) || void 0 === LF ? void 0 : LF.kv.get(FF)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var FF;
        return !Ry(null === (FF = this._client) || void 0 === FF ? void 0 : FF.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(FF) {
        this._persist((() => {
          var LF;
          return null === (LF = this._client) || void 0 === LF ? void 0 : LF.kv.set(FF)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(FF, LF, yF) {
        if (!this._crossTabPersistence || !FF.$enabled_feature_flags) return;
        const EF = this._prop("$enabled_feature_flags") || {},
          VF = FF.$enabled_feature_flags || {},
          UF = LF.flags || LF.featureFlags,
          ZF = LF.flags ? Object.entries(LF.flags).filter((FF => {
            let [, LF] = FF;
            return !(null == LF ? void 0 : LF.failed)
          })).map((FF => {
            let [LF] = FF;
            return LF
          })) : [],
          HF = !!LF.errorsWhileComputingFlags && !!LF.flags,
          JF = HF ? ZF : yF && !Qy(UF) ? Object.keys(UF || {}) : Array.from(new Set([...Object.keys(EF), ...Object.keys(VF)])),
          GF = this._prop("$feature_flag_payloads") || {},
          eF = FF.$feature_flag_payloads || {},
          bF = HF || yF ? JF : Array.from(new Set([...Object.keys(GF), ...Object.keys(eF)])),
          QF = !HF && !yF,
          MF = !!QF || JF,
          wF = !!QF || bF,
          aF = {
            [pF]: MF,
            [CF]: MF,
            [vF]: wF
          };
        FF.$feature_flag_details && (aF[uF] = MF);
        for (const pF of [rF, NF, AF]) Ry(FF[pF]) || (aF[pF] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(aF)
      }
      _remove(FF) {
        this._persist((() => {
          var LF;
          return null === (LF = this._client) || void 0 === LF ? void 0 : LF.kv.remove(FF)
        }))
      }
      _persist(FF) {
        try {
          FF()
        } catch (FF) {
          this._logger.error("Failed to update feature flag persistence", FF)
        }
      }
      _rebuildEventProperties() {
        const FF = {};
        for (const EF of [pF, vF, rF, QF]) {
          const LF = this._prop(EF);
          Ry(LF) || (FF[EF] = LF)
        }
        this._baseEventProperties = FF;
        const LF = vV({}, FF),
          yF = this._prop(CF);
        if (yF)
          for (const [EF, VF] of Object.entries(yF)) LF[`$feature/${EF}`] = VF;
        this._eventPropertiesWithFlagValues = LF
      }
      _isCacheStale() {
        const FF = this._config.cacheTtlMs;
        if (!FF || 0 >= FF) return !1;
        const LF = this._prop(NF);
        return "number" != typeof LF || Date.now() - LF > FF
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const FF = this._config.evaluationContexts;
        return (null == FF ? void 0 : FF.length) ? FF.filter((FF => {
          const LF = FF && "string" == typeof FF && FF.trim().length > 0;
          return LF || this._logger.error("Invalid evaluation context found:", FF, "Expected non-empty string"), LF
        })) : []
      }
      _getValidFlagKeys() {
        const FF = this._config.flagKeys;
        if (!Ry(FF)) return FF.filter((FF => {
          const LF = FF && "string" == typeof FF && FF.trim().length > 0;
          return LF || this._logger.error("Invalid flag key found:", FF, "Expected non-empty string"), LF
        }))
      }
      initialize() {
        var FF, LF;
        const yF = this._config,
          EF = null !== (FF = null === (LF = yF.bootstrap) || void 0 === LF ? void 0 : LF.featureFlags) && void 0 !== FF ? FF : {};
        if (Object.keys(EF).length) {
          var VF, UF;
          const FF = null !== (VF = null === (UF = yF.bootstrap) || void 0 === UF ? void 0 : UF.featureFlagPayloads) && void 0 !== VF ? VF : {},
            LF = Object.keys(EF).filter((FF => !Ry(EF[FF]))).reduce(((FF, LF) => (FF[LF] = EF[LF], FF)), {}),
            ZF = Object.keys(FF).filter((FF => LF[FF])).reduce(((LF, yF) => (LF[yF] = FF[yF], LF)), {});
          return this._receivedFeatureFlags({
            featureFlags: LF,
            featureFlagPayloads: ZF
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(FF, LF, yF) {
        var EF, VF;
        const UF = (null == yF ? void 0 : yF.merge) && null !== (EF = this._prop("$enabled_feature_flags")) && void 0 !== EF ? EF : {},
          ZF = (null == yF ? void 0 : yF.merge) && null !== (VF = this._prop("$feature_flag_payloads")) && void 0 !== VF ? VF : {},
          pF = vV(vV({}, UF), FF),
          uF = vV(vV({}, ZF), LF),
          HF = {};
        for (const [NF, rF] of Object.entries(pF)) HF[NF] = {
          key: NF,
          enabled: CU(rF),
          variant: JU(rF),
          reason: void 0,
          metadata: Ry(null == uF ? void 0 : uF[NF]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: uF[NF]
          }
        };
        this._receivedFeatureFlags({
          flags: HF
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const FF = this._prop(uF),
          LF = this._prop(QF),
          yF = this._prop(MF);
        if (!yF && !LF) return FF || {};
        const EF = zZ({}, FF || {}),
          VF = [...new Set([...Object.keys(yF || {}), ...Object.keys(LF || {})])];
        for (const pF of VF) {
          var UF, ZF;
          const FF = EF[pF],
            VF = null == LF ? void 0 : LF[pF],
            uF = Ry(VF) ? null !== (UF = null == FF ? void 0 : FF.enabled) && void 0 !== UF && UF : !!VF,
            HF = Ry(VF) ? null == FF ? void 0 : FF.variant : "string" == typeof VF ? VF : void 0,
            NF = null == yF ? void 0 : yF[pF],
            rF = vV(vV({}, FF), {}, {
              enabled: uF,
              variant: uF ? null != HF ? HF : null == FF ? void 0 : FF.variant : void 0
            });
          uF !== (null == FF ? void 0 : FF.enabled) && (rF.original_enabled = null == FF ? void 0 : FF.enabled), HF !== (null == FF ? void 0 : FF.variant) && (rF.original_variant = null == FF ? void 0 : FF.variant), NF && (rF.metadata = vV(vV({}, null == FF ? void 0 : FF.metadata), {}, {
            payload: NF,
            original_payload: null == FF || null === (ZF = FF.metadata) || void 0 === ZF ? void 0 : ZF.payload
          })), EF[pF] = rF
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: FF,
          overriddenPayloads: yF,
          finalDetails: EF
        }), this._override_warning = !0), EF
      }
      getAllFeatureFlags() {
        const FF = this.getFlagVariants(),
          LF = this.getFlagPayloads();
        return Object.keys(FF).map((yF => {
          const EF = FF[yF];
          return {
            key: yF,
            enabled: CU(EF),
            variant: JU(EF),
            payload: AU(LF[yF])
          }
        }))
      }
      getFlagVariants() {
        const FF = this._prop(CF),
          LF = this._prop(QF);
        if (!LF) return FF || {};
        const yF = zZ({}, FF || {}),
          EF = Object.keys(LF);
        for (let VF = 0; EF.length > VF; VF++) yF[EF[VF]] = LF[EF[VF]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: FF,
          overriddenFlags: LF,
          finalFlags: yF
        }), this._override_warning = !0), yF
      }
      getFlagPayloads() {
        const FF = this._prop(vF),
          LF = this._prop(MF);
        if (!LF) return FF || {};
        const yF = zZ({}, FF || {}),
          EF = Object.keys(LF);
        for (let VF = 0; EF.length > VF; VF++) yF[EF[VF]] = LF[EF[VF]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: FF,
          overriddenPayloads: LF,
          finalPayloads: yF
        }), this._override_warning = !0), yF
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((FF => {
          try {
            FF()
          } catch (FF) {
            this._logger.error("Error while running feature flags reloading callback", FF)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((FF => {
          this._pendingReloads.add(FF), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(FF, LF) {
        FF.forEach((FF => FF({
          status: LF
        }))), FF.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(FF) {
        return this._reloadingHandlers.push(FF), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((LF => LF !== FF))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(FF) {
        this.$anon_distinct_id = FF
      }
      setReloadingPaused(FF) {
        this._reloadingDisabled = FF
      }
      resetFlagCallReported() {
        this._remove(eF)
      }
      _callFlagsEndpoint(FF) {
        var LF;
        this._clearDebouncer();
        const yF = this._client;
        if (!yF || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const EF = {
          token: yF.projectToken,
          distinct_id: yF.distinctId,
          groups: yF.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: vV(vV(vV({}, yF.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: yF.library.name,
            $lib_version: yF.library.version
          }),
          group_properties: this._prop(JF),
          timezone: Iu()
        };
        Ry(yF.deviceId) || (EF.$device_id = yF.deviceId), ((null == FF ? void 0 : FF.disableFlags) || this._config.featureFlagsDisabled) && (EF.disable_flags = !0);
        const VF = this._getValidEvaluationEnvironments();
        VF.length && (EF.evaluation_contexts = VF);
        const UF = this._getValidFlagKeys();
        Ry(UF) || (EF.flag_keys = UF);
        const ZF = this._config.onlyEvaluateSurveyFeatureFlags,
          pF = "/flags/?v=2" + (ZF ? "&only_evaluate_survey_feature_flags=true" : ""),
          uF = this._requestGeneration,
          NF = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = NF, this._requestInFlight = !0;
        const rF = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          AF = FF => {
            var LF, yF;
            const VF = null !== (LF = FF.json) && void 0 !== LF ? LF : {},
              UF = 200 !== FF.statusCode;
            if (this._requestInFlight = !1, uF !== this._requestGeneration) return void rF();
            if (this._trackStatusZeroReachability(FF.statusCode), UF || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), EF.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(NF, "skipped");
            this._flagsLoadedFromRemote = !UF;
            const pF = [];
            FF.error ? pF.push(FF.error instanceof Error && "AbortError" === FF.error.name ? "timeout" : FF.error instanceof Error ? hA : "unknown_error") : 200 !== FF.statusCode && pF.push(`api_error_${FF.statusCode}`), VF.errorsWhileComputingFlags && pF.push("errors_while_computing_flags");
            const AF = !!(null === (yF = VF.quotaLimited) || void 0 === yF ? void 0 : yF.includes("feature_flags"));
            AF && pF.push("quota_limited"), this._set({
              [HF]: pF
            }), AF ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : EF.disable_flags || this._receivedFeatureFlags(VF, UF, {
              partialResponse: ZF
            }), this._settleReloads(NF, EF.disable_flags ? "skipped" : pF.length || !VF.flags && !VF.featureFlags ? "error" : "loaded"), rF()
          },
          CF = FF => {
            this._requestInFlight = !1, uF === this._requestGeneration ? (this._set({
              [HF]: [hA]
            }), this._logger.error("Feature flag request failed", FF), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(NF, "error"), rF()) : rF()
          };
        let GF = null !== (LF = this._config.requestMaxRetries) && void 0 !== LF ? LF : 1;
        const eF = () => GF > 0 && uF === this._requestGeneration,
          bF = () => {
            if (uF !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(NF, "skipped"), void rF();
            try {
              yF.sendRequest(pF, {
                target: "flags",
                method: "POST",
                body: EF,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((FF => {
                if ((FF => cA.includes(FF.statusCode) || (FF => 0 === FF.statusCode && FF.error instanceof Error && "AbortError" === FF.error.name)(FF))(FF) && eF()) return GF--, void setTimeout(bF, 500);
                AF(FF)
              })).catch(CF)
            } catch (FF) {
              CF(FF)
            }
          };
        bF()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Wu(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(FF) {
        this._consecutiveStatusZeroFailures = Ku(FF, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var yF;
        if (LF.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + FF + KA);
        if (this._checkAndTriggerStaleRefresh()) return;
        const EF = this.getFeatureFlagResult(FF, LF);
        return null !== (yF = null == EF ? void 0 : EF.variant) && void 0 !== yF ? yF : null == EF ? void 0 : EF.enabled
      }
      getFeatureFlagDetails(FF) {
        return this.getFlagsWithDetails()[FF]
      }
      getFeatureFlagPayload(FF) {
        const LF = this.getFeatureFlagResult(FF, {
          send_event: !1
        });
        return null == LF ? void 0 : LF.payload
      }
      getFeatureFlagResult(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (LF.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + FF + KA);
        if (this._checkAndTriggerStaleRefresh()) return;
        const yF = this.getFlagVariants(),
          EF = FF in yF,
          VF = yF[FF],
          UF = this.getFlagPayloads()[FF],
          ZF = String(VF),
          pF = this._prop("$feature_flag_request_id") || void 0,
          uF = this._prop("$feature_flag_evaluated_at") || void 0;
        let HF, NF = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var rF;
          const FF = null === (rF = this._client) || void 0 === rF || null === (rF = rF.session) || void 0 === rF ? void 0 : rF.sessionId,
            LF = this._prop(bF);
          FF && FF !== LF && (NF = {}, HF = FF)
        }
        if (!LF.send_event && "send_event" in LF) HF && this._set({
          [eF]: NF,
          [bF]: HF
        });
        else if (FF in NF && NF[FF].includes(ZF)) HF && this._set({
          [eF]: NF,
          [bF]: HF
        });
        else {
          var AF, CF, JF, GF, vF, QF, MF, wF, aF, RF, qF, gF, fF;
          Qy(NF[FF]) ? NF[FF].push(ZF) : NF[FF] = [ZF], this._set(vV({
            [eF]: NF
          }, HF ? {
            [bF]: HF
          } : {}));
          const LF = this.getFeatureFlagDetails(FF),
            yF = [...null !== (AF = this._prop("$feature_flag_errors")) && void 0 !== AF ? AF : []];
          Ry(VF) && yF.push("flag_missing");
          const EF = {
            $feature_flag: FF,
            $feature_flag_response: VF,
            $feature_flag_payload: null != UF ? UF : null,
            $feature_flag_request_id: pF,
            $feature_flag_evaluated_at: uF,
            $feature_flag_bootstrapped_response: null !== (CF = null === (JF = this._config.bootstrap) || void 0 === JF || null === (JF = JF.featureFlags) || void 0 === JF ? void 0 : JF[FF]) && void 0 !== CF ? CF : null,
            $feature_flag_bootstrapped_payload: null !== (GF = null === (vF = this._config.bootstrap) || void 0 === vF || null === (vF = vF.featureFlagPayloads) || void 0 === vF ? void 0 : vF[FF]) && void 0 !== GF ? GF : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Ry(null == LF || null === (QF = LF.metadata) || void 0 === QF ? void 0 : QF.has_experiment) || (EF.$feature_flag_has_experiment = LF.metadata.has_experiment), Ry(null == LF || null === (MF = LF.metadata) || void 0 === MF ? void 0 : MF.version) || (EF.$feature_flag_version = LF.metadata.version);
          const rF = null !== (wF = null == LF || null === (aF = LF.reason) || void 0 === aF ? void 0 : aF.description) && void 0 !== wF ? wF : null == LF || null === (RF = LF.reason) || void 0 === RF ? void 0 : RF.code;
          rF && (EF.$feature_flag_reason = rF), (null == LF || null === (qF = LF.metadata) || void 0 === qF ? void 0 : qF.id) && (EF.$feature_flag_id = LF.metadata.id), Ry(null == LF ? void 0 : LF.original_variant) && Ry(null == LF ? void 0 : LF.original_enabled) || (EF.$feature_flag_original_response = Ry(LF.original_variant) ? LF.original_enabled : LF.original_variant), (null == LF || null === (gF = LF.metadata) || void 0 === gF ? void 0 : gF.original_payload) && (EF.$feature_flag_original_payload = null == LF || null === (fF = LF.metadata) || void 0 === fF ? void 0 : fF.original_payload), yF.length && (EF.$feature_flag_error = yF.join(",")), this._captureFeatureFlagCalled(EF)
        }
        return EF ? {
          key: FF,
          enabled: !!VF,
          variant: "string" == typeof VF ? VF : void 0,
          payload: AU(UF)
        } : void 0
      }
      _captureFeatureFlagCalled(FF) {
        try {
          var LF;
          null === (LF = this._client) || void 0 === LF || LF.capture("$feature_flag_called", FF)
        } catch (FF) {
          this._logger.error("Failed to capture feature flag call", FF)
        }
      }
      getRemoteConfigPayload(FF, LF) {
        this._getRemoteConfigPayload(FF, LF)
      }
      _getRemoteConfigPayload(FF, LF) {
        var yF = this;
        return sy((function*() {
          const EF = yF._client;
          if (!EF) return;
          const VF = {
              distinct_id: EF.distinctId,
              token: EF.projectToken,
              person_properties: {
                $lib: EF.library.name,
                $lib_version: EF.library.version
              }
            },
            UF = yF._getValidEvaluationEnvironments();
          UF.length && (VF.evaluation_contexts = UF);
          const ZF = yF._getValidFlagKeys();
          let pF;
          Ry(ZF) || (VF.flag_keys = ZF);
          try {
            var uF;
            const LF = null === (uF = (yield EF.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: VF,
              compression: yF._config.compression,
              sentAt: "body",
              timeoutMs: yF._config.requestTimeoutMs
            })).json) || void 0 === uF ? void 0 : uF.featureFlagPayloads;
            pF = (null == LF ? void 0 : LF[FF]) || void 0
          } catch (FF) {
            return void yF._logger.error("Remote config feature flag request failed", FF)
          }
          try {
            LF(pF)
          } catch (FF) {
            yF._logger.error("Remote config feature flag callback failed", FF)
          }
        }))()
      }
      isFeatureEnabled(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (LF.fresh && !this._flagsLoadedFromRemote) return LF.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + FF + KA), LF.defaultValue;
        const yF = this.getFeatureFlag(FF, LF);
        return Ry(yF) ? LF.defaultValue : !!yF
      }
      addFeatureFlagsHandler(FF) {
        this.featureFlagEventHandlers.push(FF)
      }
      removeFeatureFlagsHandler(FF) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((LF => LF !== FF))
      }
      receivedFeatureFlags(FF, LF, yF) {
        this._receivedFeatureFlags(FF, LF, yF)
      }
      _receivedFeatureFlags(FF, LF, yF) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const EF = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            VF = arguments.length > 4 ? arguments[4] : void 0,
            UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DA;
          const ZF = ((FF, LF) => {
              const yF = FF.flags;
              if (yF) {
                const LF = Object.fromEntries(Object.keys(yF).map((FF => {
                    var LF;
                    return [FF, null !== (LF = yF[FF].variant) && void 0 !== LF ? LF : yF[FF].enabled]
                  }))),
                  EF = Object.fromEntries(Object.keys(yF).filter((FF => yF[FF].enabled)).filter((FF => {
                    var LF;
                    return !Ry(null === (LF = yF[FF].metadata) || void 0 === LF ? void 0 : LF.payload)
                  })).map((FF => {
                    var LF;
                    return [FF, null === (LF = yF[FF].metadata) || void 0 === LF ? void 0 : LF.payload]
                  })));
                return vV(vV({}, FF), {}, {
                  featureFlags: LF,
                  featureFlagPayloads: EF
                })
              }
              return FF.featureFlags && LF.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), FF
            })(FF, UF),
            HF = ZF.flags,
            JF = ZF.featureFlags,
            GF = ZF.featureFlagPayloads;
          if (!JF) return;
          const eF = FF.requestId,
            bF = FF.evaluatedAt;
          if (Qy(JF)) {
            UF.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const FF = {};
            if (JF)
              for (let LF = 0; JF.length > LF; LF++) FF[JF[LF]] = !0;
            return {
              [pF]: JF,
              [CF]: FF,
              [AF]: !1
            }
          }
          let QF = JF,
            MF = GF,
            wF = HF;
          if (null == VF ? void 0 : VF.partialResponse) {
            const FF = Object.keys(QF),
              VF = MF || {};
            QF = vV(vV({}, LF), QF), MF = vV(vV({}, yF), VF), FF.forEach((FF => {
              FF in VF || null == MF || delete MF[FF]
            })), wF = vV(vV({}, EF), wF)
          } else if (FF.errorsWhileComputingFlags)
            if (HF) {
              const FF = new Set(Object.keys(HF).filter((FF => {
                var LF;
                return !(null === (LF = HF[FF]) || void 0 === LF ? void 0 : LF.failed)
              })));
              QF = vV(vV({}, LF), Object.fromEntries(Object.entries(QF).filter((LF => {
                let [yF] = LF;
                return FF.has(yF)
              }))));
              const VF = Object.fromEntries(Object.entries(MF || {}).filter((LF => {
                let [yF] = LF;
                return FF.has(yF)
              })));
              MF = vV(vV({}, yF), VF), FF.forEach((FF => {
                FF in VF || null == MF || delete MF[FF]
              })), wF = vV(vV({}, EF), Object.fromEntries(Object.entries(wF || {}).filter((LF => {
                let [yF] = LF;
                return FF.has(yF)
              }))))
            } else QF = vV(vV({}, LF), QF), MF = vV(vV({}, yF), MF), wF = vV(vV({}, EF), wF);
          return vV(vV({
            [pF]: Object.keys(BA(QF)),
            [CF]: QF || {},
            [vF]: MF || {},
            [uF]: wF || {},
            [AF]: !0 === FF.minimalFlagCalledEvents
          }, eF ? {
            [rF]: eF
          } : {}), bF ? {
            [NF]: bF
          } : {})
        }(FF, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), yF, this._logger);
        if (EF)
          if (!1 === (null == yF ? void 0 : yF.persist)) {
            const FF = !Ry(this._client.kv.get(CF));
            this._bootstrapState = EF, FF || this._set(EF)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(EF, FF, !!(null == yF ? void 0 : yF.partialResponse)), this._set(EF);
        else LF && this._fallBackToPersistedFlags();
        LF || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(LF)
      }
      override(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: FF,
          suppressWarning: LF
        })
      }
      overrideFeatureFlags(FF) {
        this._overrideFeatureFlags(FF)
      }
      _overrideFeatureFlags(FF) {
        if (this._client) {
          if (!1 === FF) return this._remove([QF, MF]), this._fireFeatureFlagsCallbacks(), void WA.info("All overrides cleared");
          if (Qy(FF)) return this._set({
            [QF]: zA(FF)
          }), this._fireFeatureFlagsCallbacks(), void WA.info("Flag overrides set", {
            flags: FF
          });
          if (FF && "object" == typeof FF && ("flags" in FF || "payloads" in FF)) {
            var LF;
            const yF = FF;
            this._override_warning = Boolean(null !== (LF = yF.suppressWarning) && void 0 !== LF && LF);
            const EF = {},
              VF = yF.flags,
              UF = yF.payloads;
            return VF && (EF[QF] = Qy(VF) ? zA(VF) : VF), UF && (EF[MF] = UF), Object.keys(EF).length && this._set(EF), !1 === VF && !1 === UF ? this._remove([QF, MF]) : !1 === VF ? this._remove(QF) : !1 === UF && this._remove(MF), this._fireFeatureFlagsCallbacks(), !1 === VF ? WA.info("Flag overrides cleared") : VF && WA.info("Flag overrides set", {
              flags: VF
            }), void(!1 === UF ? WA.info("Payload overrides cleared") : UF && WA.info("Payload overrides set", {
              payloads: UF
            }))
          }
          if (FF && "object" == typeof FF) return this._set({
            [QF]: FF
          }), this._fireFeatureFlagsCallbacks(), void WA.info("Flag overrides set", {
            flags: FF
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: FF
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(FF) {
        if (this.addFeatureFlagsHandler(FF), this._hasLoadedFlags) {
          const {
            flags: LF,
            flagVariants: yF
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            FF(LF, yF)
          } catch (FF) {
            this._logger.error("Error while running feature flags callback", FF)
          }
        }
        return () => this.removeFeatureFlagsHandler(FF)
      }
      updateEarlyAccessFeatureEnrollment(FF, LF, yF) {
        var EF;
        const VF = (this._prop("$early_access_features") || []).find((LF => LF.flagKey === FF)),
          UF = {
            [`$feature_enrollment/${FF}`]: LF
          },
          ZF = {
            $feature_flag: FF,
            $feature_enrollment: LF,
            $set: UF
          };
        VF && (ZF.$early_access_feature_name = VF.name), yF && (ZF.$feature_enrollment_stage = yF);
        const uF = vV(vV({}, this.getFlagVariants()), {}, {
          [FF]: LF
        });
        null === (EF = this._crossTabPersistence) || void 0 === EF || EF.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [FF],
          $enabled_feature_flags: [FF],
          $stored_person_properties: Object.keys(UF)
        }), this._set({
          [pF]: Object.keys(BA(uF)),
          [CF]: uF,
          [GF]: vV(vV({}, this._prop("$stored_person_properties") || {}), UF)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var HF;
          null === (HF = this._client) || void 0 === HF || HF.capture("$feature_enrollment_update", ZF)
        } catch (FF) {
          this._logger.error("Failed to capture early access feature enrollment", FF)
        }
      }
      getEarlyAccessFeatures(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = arguments.length > 2 ? arguments[2] : void 0;
        const EF = this._prop(ZF);
        !EF || LF ? this._getEarlyAccessFeatures(FF, yF) : FF(EF)
      }
      _getEarlyAccessFeatures(FF, LF) {
        var yF = this;
        return sy((function*() {
          const EF = yF._client;
          if (!EF) return;
          const VF = LF ? `&${LF.map((FF=>`stage=${FF}`)).join("&")}` : "";
          let UF;
          try {
            const FF = yield EF.sendRequest(`/api/early_access_features/?token=${EF.projectToken}${VF}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!FF.json) return;
            UF = FF.json.earlyAccessFeatures, yF._set({
              [ZF]: UF
            })
          } catch (FF) {
            return void yF._logger.error("Early access feature request failed", FF)
          }
          try {
            FF(UF)
          } catch (FF) {
            yF._logger.error("Early access feature callback failed", FF)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const FF = this.getFlags(),
          LF = this.getFlagVariants();
        return {
          flags: FF.filter((FF => LF[FF])),
          flagVariants: Object.keys(LF).filter((FF => LF[FF])).reduce(((FF, yF) => (FF[yF] = LF[yF], FF)), {})
        }
      }
      _fireFeatureFlagsCallbacks(FF) {
        this._rebuildEventProperties();
        const {
          flags: LF,
          flagVariants: yF
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((EF => {
          try {
            EF(LF, yF, {
              errorsLoading: FF
            })
          } catch (FF) {
            this._logger.error("Error while running feature flags callback", FF)
          }
        }))
      }
      setPersonPropertiesForFlags(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(FF, LF)
      }
      _setPersonPropertiesForFlags(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const yF = this._prop("$stored_person_properties") || {},
          EF = (null == FF ? void 0 : FF.$set) || ((null == FF ? void 0 : FF.$set_once) ? {} : FF),
          VF = null == FF ? void 0 : FF.$set_once,
          UF = {};
        if (VF)
          for (const ZF in VF)({}).hasOwnProperty.call(VF, ZF) && (ZF in yF || (UF[ZF] = VF[ZF]));
        this._set({
          [GF]: vV(vV(vV({}, yF), UF), EF)
        }), LF && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const yF = vV({}, this._prop("$stored_person_properties") || {});
        FF.forEach((FF => {
          delete yF[FF]
        })), this._set({
          [GF]: yF
        }), LF && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(GF), FF && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const yF = this._prop("$stored_group_properties") || {},
          EF = vV({}, yF);
        for (const VF of Object.keys(FF)) EF[VF] = vV(vV({}, yF[VF]), FF[VF]);
        this._set({
          [JF]: EF
        }), LF && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(FF) {
        if (FF) {
          const LF = this._prop("$stored_group_properties") || {};
          this._set({
            [JF]: vV(vV({}, LF), {}, {
              [FF]: {}
            })
          })
        } else this._remove(JF)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "hL"), this._settleReloads(this._activeReloads, "hL"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const sA = cZ("[FeatureFlags]");
    var SA = class {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(FF, LF)
      }
      update(FF, LF) {
        this._snapshot = ((FF, LF) => {
          var yF, EF, VF, UF, ZF, pF, uF, HF;
          return {
            bootstrap: {
              featureFlags: null !== (yF = null === (EF = FF.bootstrap) || void 0 === EF ? void 0 : EF.featureFlags) && void 0 !== yF ? yF : void 0,
              featureFlagPayloads: null !== (VF = null === (UF = FF.bootstrap) || void 0 === UF ? void 0 : UF.featureFlagPayloads) && void 0 !== VF ? VF : void 0
            },
            remoteRequestsDisabled: LF,
            featureFlagsDisabled: !!FF.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!FF.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!FF.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: FF.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (ZF = FF.remote_config_refresh_interval_ms) && void 0 !== ZF ? ZF : 3e5,
            idleRefreshBackoff: Ry(FF.remote_config_refresh_interval_ms),
            requestTimeoutMs: FF.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (pF = FF.feature_flag_request_max_retries) && void 0 !== pF ? pF : 1),
            compression: FF.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (uF = null !== (HF = FF.evaluation_contexts) && void 0 !== HF ? HF : FF.evaluation_environments) && void 0 !== uF ? uF : [],
            flagKeys: Qy(FF.flag_keys) ? FF.flag_keys : void 0
          }
        })(FF, LF), !FF.evaluation_environments || FF.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (sA.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Ry(FF.flag_keys) || Qy(FF.flag_keys) || sA.error("Invalid flag_keys found:", FF.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const lA = FF => Ky(FF) && ("RangeError" === FF.name && 0 === FF.message.indexOf("Maximum call stack size exceeded") || "InternalError" === FF.name && "too much recursion" === FF.message),
      OA = cZ("[Error tracking]"),
      jA = "webkit-masked-url:",
      YA = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      xA = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", jA],
      TA = ["__firefox__", "__gCrWeb"],
      iA = "Refusing to render web experiment since the viewer is a likely bot",
      dA = {
        icontains: (FF, LF) => LF.toLowerCase().indexOf(FF.toLowerCase()) > -1,
        not_icontains: (FF, LF) => -1 === LF.toLowerCase().indexOf(FF.toLowerCase()),
        regex: (FF, LF) => Fr(LF, FF),
        not_regex: (FF, LF) => !Fr(LF, FF),
        exact: (FF, LF) => LF === FF,
        is_not: (FF, LF) => LF !== FF
      },
      FC = cZ("[Conversations]"),
      LC = "Conversations not available yet.";

    function yC(FF, LF) {
      var yF, EF, VF, UF, ZF, pF, uF;
      const HF = null !== (yF = null == FF ? void 0 : FF.flushIntervalMs) && void 0 !== yF ? yF : 3e3,
        NF = null !== (EF = null == FF ? void 0 : FF.maxBufferSize) && void 0 !== EF ? EF : 100,
        rF = (null == LF ? void 0 : LF.consoleCapture) ? void 0 : null !== (VF = null == FF ? void 0 : FF.maxLogsPerInterval) && void 0 !== VF ? VF : 1e3,
        AF = Ry(rF) ? Math.max(NF, 2048) : Math.max(NF, rF),
        CF = vV(vV({}, function() {
          let FF = "",
            LF = "";
          try {
            var yF;
            const EF = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              VF = null == EF || null === (yF = EF.navigator) || void 0 === yF ? void 0 : yF.userAgent;
            VF && ([FF, LF] = xE(VF))
          } catch (FF) {}
          return function(FF, LF) {
            const yF = function(FF) {
              if (FF) return {}.hasOwnProperty.call(QZ, FF) ? QZ[FF] : FF
            }(FF);
            return vV(vV({}, yF ? {
              "os.name": yF
            } : {}), LF ? {
              "os.version": LF
            } : {})
          }(FF, LF)
        }()), null == FF ? void 0 : FF.resourceAttributes);
      return {
        serviceName: null !== (UF = null !== (ZF = null == CF ? void 0 : CF["service.name"]) && void 0 !== ZF ? ZF : null == FF ? void 0 : FF.serviceName) && void 0 !== UF ? UF : null == LF ? void 0 : LF.serviceNameDefault,
        serviceVersion: null !== (pF = null == CF ? void 0 : CF["service.version"]) && void 0 !== pF ? pF : null == FF ? void 0 : FF.serviceVersion,
        environment: null !== (uF = null == CF ? void 0 : CF["deployment.environment"]) && void 0 !== uF ? uF : null == FF ? void 0 : FF.environment,
        resourceAttributes: CF,
        beforeSend: null == FF ? void 0 : FF.beforeSend,
        flushIntervalMs: HF,
        maxBufferSize: NF,
        maxQueueSize: AF,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: HF,
        maxLogsPerInterval: rF,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const EC = ["debug", "log", "warn", "error", "info"],
      VC = FF => {
        for (; null == FF ? void 0 : FF.__rrweb_original__;) FF = FF.__rrweb_original__;
        return FF
      },
      UC = "console",
      ZC = "__posthogHandledLogsRequestError",
      pC = (FF, LF) => {
        const yF = FF instanceof Error ? FF : new Error(LF);
        return yF[ZC] = !0, yF
      },
      uC = FF => !!FF && "object" == typeof FF && !0 === FF[ZC];
    var HC = class {
      get _coreLogger() {
        var FF = this;
        return vV(vV({}, this._logger), {}, {
          error: function() {
            for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
            yF.some(uC) || FF._logger.error(...yF)
          }
        })
      }
      constructor(FF, LF) {
        var yF;
        this._configSource = FF, this._getSdkContext = LF, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = cZ("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var FF, LF;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (FF = this._core) || void 0 === FF || FF.onReconnect(), null === (LF = this._consoleCore) || void 0 === LF || LF.onReconnect())
        }, this._isLogsEnabled = !!(null === (yF = FF.get()) || void 0 === yF ? void 0 : yF.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (EF) {
            this._window = void 0
          }
          this._window && (jZ(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(FF, LF, yF, EF) {
        this._listenForReconnect();
        const VF = yC(this._configSource.get(), yF);
        return [new kZ(this._createHost(FF, LF), VF, this._coreLogger, (() => this._getSdkContext()), (FF => FF()), void 0, EF), VF]
      }
      _getCore() {
        const FF = this._configSource.get();
        var LF;
        return this._core && this._resolvedFrom === FF || (null === (LF = this._core) || void 0 === LF || LF.reset(), this._resolvedFrom = FF, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (FF => {
          this._queue = FF
        }))), this._core
      }
      _getConsoleCore() {
        const FF = this._configSource.get();
        var LF;
        return this._consoleCore && this._consoleResolvedFrom === FF || (null === (LF = this._consoleCore) || void 0 === LF || LF.reset(), this._consoleResolvedFrom = FF, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (FF => {
          this._consoleQueue = FF
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, UC)), this._consoleCore
      }
      setup(FF) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = FF, this._logger = FF.logger.createLogger("[logs]"), MA(FF.kv.initialize(), (() => {
          this._disposed || this._finishSetup(FF)
        }))
      }
      _finishSetup(FF) {
        var LF;
        this._listenForReconnect(), (null === (LF = this._configSource.get()) || void 0 === LF ? void 0 : LF.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && FF.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let yF = !1;
        const EF = FF.onRemoteConfig((FF => {
          var LF;
          yF = FF.ok && !0 === (null === (LF = FF.config.logs) || void 0 === LF ? void 0 : LF.captureConsoleLogs), this.onRemoteConfig(FF)
        }));
        this._disposed ? EF.dispose() : (this._remoteConfigSubscription = EF, yF || this.loadIfEnabled())
      }
      dispose() {
        var FF, LF, yF, EF, VF, UF, ZF;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (LF = this._window) || void 0 === LF || LF.removeEventListener("online", this._onReconnect), null === (yF = this._consoleLogsDispose) || void 0 === yF || yF.call(this), this._consoleLogsDispose = void 0, null === (EF = this._core) || void 0 === EF || EF.clearQueue(), null === (VF = this._consoleCore) || void 0 === VF || VF.clearQueue(), null === (UF = this._core) || void 0 === UF || UF.reset(), null === (ZF = this._consoleCore) || void 0 === ZF || ZF.reset())
      }
      onRemoteConfig(FF) {
        var LF, yF;
        if (this._disposed) return;
        const EF = FF.ok ? null === (LF = FF.config.logs) || void 0 === LF ? void 0 : LF.captureConsoleLogs : void 0;
        ty(EF) ? this._stopRecorderStartedByPersistedHint() : (null === (yF = this._client) || void 0 === yF || yF.kv.set(this._configSource.captureHintKey, !!EF), EF ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var FF, LF, yF, EF;
        this._stopConsoleRecorder(), null === (FF = this._core) || void 0 === FF || FF.clearQueue(), this._queue = [], null === (LF = this._core) || void 0 === LF || LF.reset(), null === (yF = this._consoleCore) || void 0 === yF || yF.clearQueue(), this._consoleQueue = [], null === (EF = this._consoleCore) || void 0 === EF || EF.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(FF) {
        !this._disposed && this._client && this._getCore().captureLog(FF)
      }
      captureConsoleLog(FF) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(FF)
      }
      captureBufferedConsoleLog(FF, LF, yF) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(FF, {
          context: LF,
          occurredAtMs: yF
        })
      }
      _onOptOut() {
        var FF;
        this._stopConsoleRecorder(), null === (FF = this._consoleCore) || void 0 === FF || FF.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var FF, LF = this;
        if (this._isRecordingConsole || !(null === (FF = this._window) || void 0 === FF ? void 0 : FF.console)) return;
        const yF = yC(this._configSource.get()).maxBufferSize;
        let EF = !0;
        this._consoleRecorderUnpatchers.push((() => {
          EF = !1
        }));
        for (const VF of EC) {
          let UF;
          try {
            UF = VC(this._window.console[VF])
          } catch (FF) {
            continue
          }
          UF && this._consoleRecorderUnpatchers.push(yA(this._window.console, VF, (FF => {
            const ZF = function() {
              for (var UF = arguments.length, ZF = new Array(UF), pF = 0; pF < UF; pF++) ZF[pF] = arguments[pF];
              try {
                EF && LF._recordConsoleEntry(VF, ZF, yF)
              } catch (VF) {}
              return FF.apply(LF._window.console, ZF)
            };
            return ZF.__rrweb_original__ = UF, ZF
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(FF, LF, yF) {
        var EF;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== LF.length)
          if (null === (EF = this._client) || void 0 === EF ? void 0 : EF.canCapture) {
            if (yF > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: FF,
                  args: LF,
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
          for (const FF of this._consoleRecorderUnpatchers) FF();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const FF = this._consoleBuffer;
        return this._stopConsoleRecorder(), FF
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (FF, LF) => this.captureLog({
            body: FF,
            level: "trace",
            attributes: LF
          }),
          debug: (FF, LF) => this.captureLog({
            body: FF,
            level: "debug",
            attributes: LF
          }),
          info: (FF, LF) => this.captureLog({
            body: FF,
            level: "info",
            attributes: LF
          }),
          warn: (FF, LF) => this.captureLog({
            body: FF,
            level: "warn",
            attributes: LF
          }),
          error: (FF, LF) => this.captureLog({
            body: FF,
            level: "error",
            attributes: LF
          }),
          fatal: (FF, LF) => this.captureLog({
            body: FF,
            level: "fatal",
            attributes: LF
          })
        }), this._capture_logger
      }
      flushLogs(FF) {
        this._client && (FF ? this._flushViaTransport(FF) : (this._core && this._core.flush().catch((FF => this._logFlushError(FF))), this._consoleCore && this._consoleCore.flush().catch((FF => this._logFlushError(FF)))))
      }
      flush() {
        var FF = this;
        return sy((function*() {
          var LF, yF;
          const EF = null === (LF = FF._core) || void 0 === LF ? void 0 : LF.flush().catch((LF => FF._logFlushError(LF))),
            VF = null === (yF = FF._consoleCore) || void 0 === yF ? void 0 : yF.flush().catch((LF => FF._logFlushError(LF)));
          yield EF, yield VF
        }))()
      }
      _logFlushError(FF) {
        uC(FF) || this._logger.error("PostHog logs flush failed:", FF)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const FF = this._getConsoleLoader();
        if (FF) {
          this._isLoading = !0;
          try {
            FF(((FF, LF) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (FF || !LF) this._logger.error("Could not load logs script", FF), this._stopConsoleRecorder();
                else {
                  const FF = this._takeConsoleBuffer();
                  this._consoleLogsDispose = LF.initialize(this._client), this._isLoaded = !0, FF.length > 0 && LF.replay(this._client, FF)
                }
            }))
          } catch (FF) {
            throw this._isLoading = !1, FF
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(FF, LF) {
        const yF = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !yF.canCapture
          },
          getPersistedProperty: LF => LF === uy.LogsQueue ? FF() : void 0,
          setPersistedProperty(FF, yF) {
            FF === uy.LogsQueue && LF(null != yF ? yF : [])
          },
          _sendLogsBatch: FF => this._sendLogsBatch(FF),
          getLibraryId: () => yF.library.name,
          getLibraryVersion: () => yF.library.version
        }
      }
      _sendLogsBatch(FF) {
        return new Promise((LF => {
          if (Wu(this._consecutiveStatusZeroFailures, 3)) return void LF({
            kind: "fatal",
            error: pC(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let yF = !1;
          const EF = FF => {
              yF || (yF = !0, clearTimeout(VF), LF(FF))
            },
            VF = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), EF({
                kind: "retry-later",
                error: pC(void 0, "logs request timed out")
              })
            }), 9e4),
            UF = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: FF,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((FF => {
            var LF;
            const yF = FF.statusCode;
            this._trackEndpointReachability(yF, UF), yF >= 200 && 300 > yF ? EF({
              kind: "ok"
            }) : 413 === yF ? EF({
              kind: "too-large"
            }) : 0 !== yF && 408 !== yF && 429 !== yF && 500 > yF ? EF({
              kind: "fatal",
              error: new Error(`logs request failed with status ${yF}`)
            }) : 0 === yF ? (FF.error || this._logger.warn("Logs request failed before receiving an HTTP response"), EF({
              kind: "retry-later",
              error: pC(FF.error, "logs request failed before receiving an HTTP response")
            })) : EF({
              kind: "retry-later",
              error: null !== (LF = FF.error) && void 0 !== LF ? LF : new Error(`logs request failed with status ${yF}`)
            })
          }), (FF => {
            EF({
              kind: "retry-later",
              error: FF
            })
          }))
        }))
      }
      _trackEndpointReachability(FF, LF) {
        (0 !== FF || LF) && (this._consecutiveStatusZeroFailures = Ku(FF, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(FF) {
        this._queue.length > 0 && this._drainQueueViaTransport(FF, this._queue, this._resolvedConfig, this._client.library.name, (FF => {
          this._queue = FF
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(FF, this._consoleQueue, this._consoleResolvedConfig, UC, (FF => {
          this._consoleQueue = FF
        }))
      }
      _drainQueueViaTransport(FF, LF, yF, EF, VF) {
        if (0 === LF.length) return;
        const UF = LF.map((FF => FF.record));
        VF([]);
        const ZF = gZ(UF, qZ(yF, this._client.library.name, this._client.library.version), EF, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: ZF,
          compression: "best-available",
          transport: FF,
          timeoutMs: 6e4
        }).catch((FF => this._logFlushError(FF)))
      }
    };
    const NC = cZ("[NetworkMetrics]"),
      rC = () => {
        var FF;
        return (null == xL || null === (FF = xL.performance) || void 0 === FF ? void 0 : FF.now) ? xL.performance.now() : Date.now()
      },
      AC = {
        "http:": 80,
        "https:": 443
      },
      CC = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      JC = (FF, LF) => {
        var yF;
        const EF = String(LF);
        return {
          method: String(FF).toUpperCase(),
          url: (null === (yF = mu(EF)) || void 0 === yF ? void 0 : yF.href) || EF
        }
      },
      GC = function(FF, LF, yF, EF, VF, UF) {
        let ZF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var pF, uF;
          const HF = VF();
          if (!HF) return;
          const NF = yF || void 0,
            rF = rC() - EF,
            AF = mu(LF.url);
          if (AF && "http:" !== AF.protocol && "https:" !== AF.protocol) return;
          const CF = {
              url: (null == AF ? void 0 : AF.href) || LF.url,
              method: LF.method
            },
            JF = My(HF.name) ? HF.name(CF) : qy(HF.name) ? HF.name : "http.client.request.duration";
          if (!JF) return;
          const GF = ZF && !NF ? void 0 : ((FF, LF) => FF ? 400 > FF ? void 0 : String(FF) : (null == LF ? void 0 : LF.name) || "_OTHER")(NF, UF),
            eF = vV(vV(vV(vV(vV({}, (FF => {
              const LF = CC.has(FF) ? FF : "_OTHER";
              return vV({
                "http.request.method": LF
              }, "_OTHER" === LF && FF !== LF ? {
                "http.request.method_original": FF
              } : {})
            })(CF.method)), AF ? (FF => {
              return {
                "server.address": FF.hostname.startsWith("[") && FF.hostname.endsWith("]") ? FF.hostname.slice(1, -1) : FF.hostname,
                "server.port": Number(FF.port) || AC[FF.protocol],
                "url.scheme": FF.protocol.slice(0, -1),
                "url.template": (LF = FF.pathname, LF.split("/").map((FF => (FF => /^\d+$/.test(FF) || FF.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(FF))(FF) ? ":id" : FF)).join("/"))
              };
              var LF
            })(AF) : {}), NF ? {
              "http.response.status_code": NF
            } : {}), GF ? {
              "error.type": GF
            } : {}), null === (pF = HF.attributes) || void 0 === pF ? void 0 : pF.call(HF, CF, {
              status: NF,
              durationMs: rF
            }));
          null === (uF = FF.metrics) || void 0 === uF || uF.histogram(JF, rF, {
            unit: "ms",
            attributes: eF
          })
        } catch (FF) {
          NC.error("Failed to record network metric", FF)
        }
      },
      eC = () => {},
      bC = (FF, LF) => My(null == xL ? void 0 : xL.fetch) ? yA(xL, "fetch", (yF => function() {
        for (var EF = arguments.length, VF = new Array(EF), UF = 0; UF < EF; UF++) VF[UF] = arguments[UF];
        const ZF = rC(),
          pF = yF.apply(this, VF);
        if (!LF()) return pF;
        try {
          var uF, HF, NF;
          const [yF, EF] = VF, UF = JC(null !== (uF = null !== (HF = null == EF ? void 0 : EF.method) && void 0 !== HF ? HF : null == yF ? void 0 : yF.method) && void 0 !== uF ? uF : "GET", null !== (NF = null == yF ? void 0 : yF.url) && void 0 !== NF ? NF : yF);
          return pF.then((yF => (GC(FF, UF, null == yF ? void 0 : yF.status, ZF, LF, void 0, !0), yF)), (yF => {
            throw GC(FF, UF, void 0, ZF, LF, yF), yF
          }))
        } catch (FF) {
          return NC.error("Failed to observe fetch", FF), pF
        }
      })) : eC,
      vC = (FF, LF) => {
        var yF;
        const EF = null == xL || null === (yF = xL.XMLHttpRequest) || void 0 === yF ? void 0 : yF.prototype;
        if (!EF) return eC;
        const VF = new WeakMap,
          UF = yA(EF, "open", (FF => function() {
            for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
            try {
              (() => vN.has(this))() || VF.set(this, JC(yF[0], yF[1]))
            } catch (FF) {
              NC.error("Failed to observe XHR open", FF)
            }
            return FF.apply(this, yF)
          })),
          ZF = yA(EF, "send", (yF => function() {
            let EF;
            try {
              const yF = VF.get(this);
              if (yF && LF()) {
                const VF = rC();
                EF = () => {
                  this.removeEventListener("loadend", EF), GC(FF, yF, this.status, VF, LF)
                }, jZ(this, "loadend", EF)
              }
            } catch (FF) {
              NC.error("Failed to observe XHR send", FF)
            }
            try {
              for (var UF = arguments.length, ZF = new Array(UF), pF = 0; pF < UF; pF++) ZF[pF] = arguments[pF];
              return yF.apply(this, ZF)
            } catch (FF) {
              throw EF && this.removeEventListener("loadend", EF), FF
            }
          }));
        return () => {
          UF(), ZF()
        }
      },
      QC = new WeakMap,
      MC = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      wC = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function aC(FF) {
      if (FF) return !0 === FF ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== FF.intent,
        model: !1 !== FF.model
      }
    }

    function RC(FF, LF) {
      return {}.hasOwnProperty.call(FF, LF)
    }

    function qC(FF, LF) {
      const yF = Object.create(FF);
      return LF && Object.defineProperty(yF, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: LF
      }), yF
    }

    function gC(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!qy(FF)) return;
      const EF = FF.trim();
      return EF ? (yF ? function(FF, LF) {
        return function(FF) {
          return FF.length >= 10240 && (tU.test(FF) || function(FF) {
            const LF = PU.exec(FF);
            if (!LF) return !1;
            let yF;
            try {
              yF = decodeURIComponent(FF.slice(LF[0].length))
            } catch (FF) {
              return !1
            }
            return nU.test(yF.replace(/[\r\n]/g, ""))
          }(FF) || kU.test(FF) && XU.test(FF))
        }(FF) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(FF, LF, yF) {
          const EF = 4 * yF.maxStringLength;
          if (FF.length > EF) {
            const VF = LF(FF.slice(0, function(FF, LF) {
              let yF = LF;
              for (; yF > 0 && !KU.test(FF[yF - 1]);) yF--;
              return yF
            }(FF, EF)));
            if (VF.length >= 2 * yF.maxStringLength) return VF + yF.truncationSuffix
          }
          return LF(FF)
        }(FF, (FF => function(FF) {
          return pZ(FF, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(FF) {
          let LF = FF.replace(sU, " ");
          return LF = LF.replace(SU, fU), LF = LF.replace(lU, fU), LF = LF.replace(OU, `$1${fU}`), LF = LF.replace(YU, NZ), LF = LF.replace(jU, fU), LF = LF.replace(TU, `$1${fU}`), LF = LF.replace(iU, `$1${fU}`), LF
        }(uZ(FF)))), LF)
      }(EF, wC) : EF).slice(0, LF) : void 0
    }

    function fC(FF) {
      try {
        return wy(FF) && !0 === FF.isError
      } catch (FF) {
        return !1
      }
    }
    const tC = {
        featureFlags: class extends oA {
          constructor(FF) {
            const LF = new SA(FF.config, FF._shouldDisableFlags());
            super(LF), this.name = vr, this._instance = FF, this._mutableConfigSource = LF
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(FF, LF) {
            this._mutableConfigSource.update(FF, LF), this._onConfigUpdated()
          }
        }
      },
      XC = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var FF;
            return !!(null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF ? void 0 : FF.isStarted)
          }
          get status() {
            var FF, LF;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (FF = null === (LF = this._lazyLoadedSessionRecording) || void 0 === LF ? void 0 : LF.status) && void 0 !== FF ? FF : this._recordingStatus
          }
          constructor(FF) {
            if (this._instance = FF, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = HA, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var FF, LF;
                if (!(null == dL ? void 0 : dL.visibilityState) || "visible" === dL.visibilityState) return !0;
                const yF = null == xL || null === (FF = xL.performance) || void 0 === FF || null === (LF = FF.getEntriesByType) || void 0 === LF ? void 0 : LF.call(FF, "visibility-state");
                return !(null == yF ? void 0 : yF.length) || yF.some((FF => "visible" === FF.name))
              })(), this._onVisibilityChange = () => {
                var FF, LF;
                "visible" === (null == dL ? void 0 : dL.visibilityState) && (this._documentWasEverVisible = !0, null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || null === (LF = FF.setDocumentWasEverVisible) || void 0 === LF || LF.call(FF, !0))
              }, !this._instance.sessionManager) throw rA.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == dL ? void 0 : dL.addEventListener) && jZ(dL, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: FF = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var LF;
            this._sessionRecordingDisposed = !0, null == dL || null === (LF = dL.removeEventListener) || void 0 === LF || LF.call(dL, "visibilitychange", this._onVisibilityChange), FF ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var FF;
            const LF = !!(null === (FF = this._instance.get_property("$session_recording_remote_config")) || void 0 === FF ? void 0 : FF.enabled),
              yF = !this._config.disable_session_recording,
              EF = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return xL && LF && yF && !EF
          }
          startIfEnabledOrStop(FF) {
            var LF;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (LF = this._lazyLoadedSessionRecording) || void 0 === LF ? void 0 : LF.isStarted)) return;
            const yF = !Ry(Object.assign) && !Ry(Array.from);
            this._isRecordingEnabled && yF ? (this._lazyLoadAndStart(FF), rA.info("starting")) : (this._recordingStatus = HA, this.stopRecording())
          }
          _lazyLoadAndStart(FF) {
            var LF, yF;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = NA), (null == py || null === (LF = py.__PosthogExtensions__) || void 0 === LF || null === (LF = LF.rrweb) || void 0 === LF ? void 0 : LF.record) && (null === (yF = py.__PosthogExtensions__) || void 0 === yF ? void 0 : yF.initSessionRecording)) this._onScriptLoaded(FF);
              else {
                var EF, VF;
                const LF = this._instance.sessionManager;
                null === (EF = py.__PosthogExtensions__) || void 0 === EF || null === (VF = EF.loadExternalDependency) || void 0 === VF || VF.call(EF, this._instance, this._scriptName, (yF => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === LF) return yF ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), rA.error("could not load recorder", yF)) : void this._onScriptLoaded(FF);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var FF, LF;
            null === (FF = this._persistFlagsOnSessionListener) || void 0 === FF || FF.call(this), this._persistFlagsOnSessionListener = void 0, null === (LF = this._lazyLoadedSessionRecording) || void 0 === LF || LF.stop()
          }
          _discardRecording() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var LF, yF;
            null === (LF = this._persistFlagsOnSessionListener) || void 0 === LF || LF.call(this), this._persistFlagsOnSessionListener = void 0, null === (yF = this._lazyLoadedSessionRecording) || void 0 === yF || yF.discard({
              discardProducerEvents: FF
            })
          }
          _resetSampling() {
            var FF, LF;
            null === (FF = this._persistence) || void 0 === FF || FF.unregister("$session_is_sampled"), null === (LF = this._persistence) || void 0 === LF || LF.unregister("$replay_sample_rate")
          }
          _validateSampleRate(FF, LF) {
            if (ty(FF)) return null;
            const yF = Xy(FF) ? FF : parseFloat(FF);
            return "number" != typeof(EF = yF) || !Number.isFinite(EF) || 0 > EF || EF > 1 ? (rA.warn(`${LF} must be between 0 and 1. Ignoring invalid value:`, FF), null) : yF;
            var EF
          }
          _persistRemoteConfig(FF) {
            if (this._persistence) {
              var LF, yF;
              const EF = this._persistence,
                VF = () => {
                  var LF;
                  const yF = !1 === FF.sessionRecording ? void 0 : FF.sessionRecording,
                    VF = this._validateSampleRate(null === (LF = this._config.session_recording) || void 0 === LF ? void 0 : LF.sampleRate, "session_recording.sampleRate"),
                    UF = this._validateSampleRate(null == yF ? void 0 : yF.sampleRate, "remote config sampleRate"),
                    ZF = null != VF ? VF : UF;
                  ty(ZF) && this._resetSampling();
                  const pF = null == yF ? void 0 : yF.minimumDurationMilliseconds;
                  EF.register({
                    [SF]: vV(vV({
                      cache_timestamp: Date.now(),
                      enabled: !!yF
                    }, yF), {}, {
                      networkPayloadCapture: vV({
                        capturePerformance: FF.capturePerformance
                      }, null == yF ? void 0 : yF.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == yF ? void 0 : yF.recordCanvas,
                        fps: null == yF ? void 0 : yF.canvasFps,
                        quality: null == yF ? void 0 : yF.canvasQuality
                      },
                      sampleRate: ZF,
                      minimumDurationMilliseconds: Ry(pF) ? null : pF,
                      endpoint: null == yF ? void 0 : yF.endpoint,
                      triggerMatchType: null == yF ? void 0 : yF.triggerMatchType,
                      masking: null == yF ? void 0 : yF.masking,
                      urlTriggers: null == yF ? void 0 : yF.urlTriggers,
                      version: null == yF ? void 0 : yF.version,
                      triggerGroups: null == yF ? void 0 : yF.triggerGroups
                    })
                  })
                };
              VF(), null === (LF = this._persistFlagsOnSessionListener) || void 0 === LF || LF.call(this), this._persistFlagsOnSessionListener = null === (yF = this._instance.sessionManager) || void 0 === yF ? void 0 : yF.onSessionId(VF)
            }
          }
          onRemoteConfig(FF) {
            const LF = FF.ok ? FF.config : void 0;
            return LF && "sessionRecording" in LF ? !1 === LF.sessionRecording ? (this._persistRemoteConfig(LF), void this._discardRecording()) : (this._persistRemoteConfig(LF), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [PL]: !0
            }), rA.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var yF;
            (null === (yF = this._lazyLoadedSessionRecording) || void 0 === yF ? void 0 : yF.log) ? this._lazyLoadedSessionRecording.log(FF, LF): rA.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var FF, LF;
            const yF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.get_property(SF);
            return (null == yF || null === (LF = yF.scriptConfig) || void 0 === LF ? void 0 : LF.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const FF = this._instance.get_property(SF);
            if (!FF) return !1;
            let LF;
            try {
              LF = "object" == typeof FF ? FF : JSON.parse(FF)
            } catch (FF) {
              return rA.warn("persisted remote config for session recording is invalid and will be ignored", FF), !1
            }
            return !ty(LF.cache_timestamp) && 36e5 >= Date.now() - LF.cache_timestamp
          }
          _onScriptLoaded(FF) {
            var LF, yF, EF;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (LF = py.__PosthogExtensions__) || void 0 === LF ? void 0 : LF.initSessionRecording)) return rA.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [kL]: !0
              });
              var VF;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (VF = py.__PosthogExtensions__) || void 0 === VF ? void 0 : VF.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", rA.info("persisted remote config is stale, requesting fresh config before starting"), void new mH(this._instance).load()
              }
              this._recordingStatus = NA, null === (yF = (EF = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === yF || yF.call(EF, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(FF)
            } else this._recordingStatus = HA
          }
          onRRwebEmit(FF) {
            var LF, yF;
            null === (LF = this._lazyLoadedSessionRecording) || void 0 === LF || null === (yF = LF.onRRwebEmit) || void 0 === yF || yF.call(LF, FF)
          }
          overrideLinkedFlag() {
            var FF, LF;
            this._lazyLoadedSessionRecording || null === (LF = this._persistence) || void 0 === LF || LF.register({
              $replay_override_linked_flag: !0
            }), null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || FF.overrideLinkedFlag()
          }
          overrideSampling() {
            var FF, LF;
            this._lazyLoadedSessionRecording || null === (LF = this._persistence) || void 0 === LF || LF.register({
              $replay_override_sampling: !0
            }), null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || FF.overrideSampling()
          }
          overrideTrigger(FF) {
            var LF, yF;
            this._lazyLoadedSessionRecording || null === (yF = this._persistence) || void 0 === yF || yF.register({
              ["url" === FF ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (LF = this._lazyLoadedSessionRecording) || void 0 === LF || LF.overrideTrigger(FF)
          }
          get sdkDebugProperties() {
            var FF;
            const LF = {};
            for (const EF of AA) {
              var yF;
              const FF = null === (yF = this._instance.sessionPersistence) || void 0 === yF ? void 0 : yF.get_property(EF);
              Ry(FF) || (LF[EF] = FF)
            }
            return vV(vV({}, LF), (null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF ? void 0 : FF.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(FF, LF) {
            var yF;
            return !!(null === (yF = this._lazyLoadedSessionRecording) || void 0 === yF ? void 0 : yF.tryAddCustomEvent(FF, LF))
          }
          flushBeforeIdentityReset() {
            var FF, LF;
            null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || null === (LF = FF.flushBeforeIdentityReset) || void 0 === LF || LF.call(FF)
          }
        }
      },
      kC = {
        autocapture: class extends Tr {
          constructor(FF) {
            super(new ir(FF)), this.instance = FF
          }
        },
        historyAutocapture: class {
          constructor(FF) {
            this._isFlushingPageview = !1, this._instance = FF, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const FF = this._getCaptureOptions();
            return !!(FF.path || FF.search || this._shouldCaptureHashChanges(FF))
          }
          startIfEnabled() {
            this.isEnabled && (KZ.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, KZ.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            xL && xL.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(FF) {
            var LF;
            if (!xL || (null === (LF = xL.history[FF]) || void 0 === LF ? void 0 : LF.__posthog_wrapped__)) return;
            const yF = this;
            yA(xL.history, FF, (LF => function(EF, VF, UF) {
              var ZF;
              yF._isUrlChanging(UF) && yF._flushPendingPageview(), LF.call(this, EF, VF, UF), yF._capturePageview(FF, !yF._isFlushingPageview && "popstate" !== (null == xL || null === (ZF = xL.event) || void 0 === ZF ? void 0 : ZF.type))
            }))
          }
          _getCurrentLocation() {
            const FF = null == xL ? void 0 : xL.location;
            if (null == FF ? void 0 : FF.pathname) return {
              pathname: FF.pathname,
              search: FF.search,
              hash: FF.hash
            }
          }
          _getCaptureOptions() {
            const FF = this._instance.config.capture_pageview;
            return "history_change" === FF ? {
              path: !0
            } : wy(FF) ? FF : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(FF) {
            const LF = this._getCaptureOptions(),
              yF = this._lastLocation;
            return !(!yF || !(LF.path && FF.pathname !== yF.pathname || LF.search && FF.search !== yF.search || this._shouldCaptureHashChanges(LF) && FF.hash !== yF.hash))
          }
          _capturePageview(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              LF || this._flushPendingPageview();
              const yF = this._getCurrentLocation();
              if (!yF) return;
              if (this._hasLocationChanged(yF)) {
                const yF = () => this._instance.capture(lL, {
                  navigation_type: FF
                });
                LF ? (this._pendingPageview = yF, Promise.resolve().then((() => this._flushPendingPageview()))) : yF()
              }
              this._lastLocation = yF
            } catch (LF) {
              KZ.error(`Error capturing ${FF} pageview`, LF)
            }
          }
          _isUrlChanging(FF) {
            var LF, yF;
            return !(ty(FF) || !xL) && (null === (LF = mu(String(FF))) || void 0 === LF ? void 0 : LF.href) !== (null === (yF = xL.location) || void 0 === yF ? void 0 : yF.href)
          }
          _flushPendingPageview() {
            const FF = this._pendingPageview;
            if (FF) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                FF()
              } catch (FF) {
                KZ.error("Error capturing deferred pageview", FF)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const FF = () => {
              this._capturePageview("popstate")
            };
            jZ(xL, "popstate", FF), this._popstateListener = () => {
              xL && xL.removeEventListener("popstate", FF)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const FF = () => {
              this._capturePageview("hashchange")
            };
            jZ(xL, "hashchange", FF), this._hashchangeListener = () => {
              xL && xL.removeEventListener("hashchange", FF)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(FF) {
            var LF;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = FF, this._enabledServerSide = !!(null === (LF = this.instance.persistence) || void 0 === LF ? void 0 : LF.props[WF]), this.rageclicks = new lr(FF.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let FF = 5e3;
            return wy(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (FF = this._config.capture_heatmaps.flush_interval_milliseconds), FF
          }
          get isEnabled() {
            return ty(this._config.capture_heatmaps) ? ty(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              CA.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var FF;
              clearInterval(null !== (FF = this._flushInterval) && void 0 !== FF ? FF : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const LF = FF.config;
            if (!("heatmaps" in LF)) return;
            const yF = !!LF.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [WF]: yF
            }), this._enabledServerSide = yF, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const FF = this._buffer;
            return this._buffer = void 0, FF
          }
          _onDeadClick(FF) {
            JA(FF.originalEvent) && this._onClick(FF.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == dL ? void 0 : dL.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            xL && dL && (this._flushHandler = this._flush.bind(this), jZ(xL, SL, this._flushHandler), this._onClickHandler = FF => this._onClick(FF || (null == xL ? void 0 : xL.event)), jZ(dL, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = FF => this._onMouseMove(FF || (null == xL ? void 0 : xL.event)), jZ(dL, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new wu(this.instance, Qu, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), jZ(dL, wF, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var FF;
            xL && dL && (this._flushHandler && xL.removeEventListener(SL, this._flushHandler), this._onClickHandler && dL.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && dL.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && dL.removeEventListener(wF, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (FF = this._deadClicksCapture) || void 0 === FF || FF.stop(), this._initialized = !1)
          }
          _getProperties(FF, LF) {
            const yF = this.instance.scrollManager.scrollY(),
              EF = this.instance.scrollManager.scrollX(),
              VF = this.instance.scrollManager.scrollElement(),
              UF = function(FF, LF, yF) {
                let EF = FF;
                for (; EF && Xp(EF) && !kp(EF, "body");) {
                  if (EF === yF) return !1;
                  let pF;
                  try {
                    var VF, UF, ZF;
                    pF = null === (VF = null !== (UF = null === (ZF = EF.ownerDocument) || void 0 === ZF ? void 0 : ZF.defaultView) && void 0 !== UF ? UF : xL) || void 0 === VF ? void 0 : VF.getComputedStyle(EF).position
                  } catch (FF) {
                    return !1
                  }
                  if (Ay(LF, pF)) return !0;
                  EF = op(EF)
                }
                return !1
              }(mp(FF), ["fixed", "sticky"], VF);
            return {
              x: FF.clientX + (UF ? 0 : EF),
              y: FF.clientY + (UF ? 0 : yF),
              target_fixed: UF,
              type: LF
            }
          }
          _onClick(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var yF;
            if (tp(FF.target) || !JA(FF)) return;
            const EF = this._getProperties(FF, LF);
            (null === (yF = this.rageclicks) || void 0 === yF ? void 0 : yF.isRageClick(FF.clientX, FF.clientY, (new Date).getTime())) && Lu(mp(FF), this.instance.config.rageclick) && this._capture(vV(vV({}, EF), {}, {
              type: "rageclick"
            })), this._capture(EF)
          }
          _onMouseMove(FF) {
            !tp(FF.target) && JA(FF) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(FF, "mousemove"))
            }), 500))
          }
          _capture(FF) {
            if (!xL) return;
            const LF = this._config.disable_capture_url_hashes ? NV(xL.location.href) : xL.location.href,
              yF = this._config.custom_personal_data_properties,
              EF = this._config.mask_personal_data_properties ? [...ou, ...yF || []] : [],
              VF = zu(LF, EF, Su);
            this._buffer = this._buffer || {}, this._buffer[VF] || (this._buffer[VF] = []), this._buffer[VF].push(FF)
          }
          _flush() {
            this._buffer && !ay(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: wu,
        webVitalsAutocapture: class {
          constructor(FF) {
            var LF;
            this._instance = FF, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", vV({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((FF, LF) => vV(vV({}, FF), {}, {
                [`$web_vitals_${LF.name}_event`]: vV({}, LF),
                [`$web_vitals_${LF.name}_value`]: LF.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = FF => {
              var LF;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, ty(null == FF ? void 0 : FF.name) || ty(null == FF ? void 0 : FF.value)) return void VA.error("Invalid metric received", FF);
              const yF = "string" == typeof FF.navigationURL ? FF.navigationURL : void 0,
                EF = this._maskedURL(yF);
              if (Ry(EF)) return;
              const VF = Xy(FF.navigationId) || "string" == typeof FF.navigationId ? `navigation:${FF.navigationId}` : `url:${EF}`;
              if (this._maxAllowedValue && FF.value >= this._maxAllowedValue) return void VA.error("Ignoring metric with value >= " + this._maxAllowedValue, FF);
              this._buffer.navigationKey !== VF && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Ry(this._buffer.navigationKey) && (this._buffer.navigationKey = VF, this._buffer.url = EF), this._buffer.firstMetricTimestamp = Ry(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const UF = null === (LF = this._instance.sessionManager) || void 0 === LF ? void 0 : LF.checkAndGetSessionAndWindowId(!0),
                ZF = vV(vV(vV({}, FF), yF ? {
                  navigationURL: EF
                } : {}), {}, {
                  $current_url: EF,
                  timestamp: Date.now()
                });
              if (delete ZF.entries, wy(FF.attribution) && this.attributionMetrics.indexOf(FF.name) > -1) {
                const LF = {};
                for (const yF of uA) {
                  const EF = "url" === yF && "string" == typeof FF.attribution[yF] ? this._maskedURL(FF.attribution[yF]) : FF.attribution[yF];
                  Ry(EF) || (LF[yF] = EF)
                }
                ZF.attribution = LF
              } else delete ZF.attribution;
              Ry(UF) || (ZF.$session_id = UF.sessionId, ZF.$window_id = UF.windowId), this._buffer.metrics.push(ZF), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let FF, LF, yF, EF, VF = !1;
              const UF = py.__PosthogExtensions__,
                ZF = null == UF ? void 0 : UF.postHogWebVitalsCallbacksByFlavor,
                pF = (null == ZF ? void 0 : ZF[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Ry(ZF) ? null == UF ? void 0 : UF.postHogWebVitalsCallbacks : void 0);
              if (!Ry(pF)) {
                const UF = pF.withoutAttribution,
                  ZF = this.attributionMetrics;
                VF = !Ry(UF), FF = ZF.indexOf("LCP") > -1 ? pF.onLCP : (null == UF ? void 0 : UF.onLCP) || pF.onLCP, LF = ZF.indexOf("CLS") > -1 ? pF.onCLS : (null == UF ? void 0 : UF.onCLS) || pF.onCLS, yF = ZF.indexOf("FCP") > -1 ? pF.onFCP : (null == UF ? void 0 : UF.onFCP) || pF.onFCP, EF = ZF.indexOf("INP") > -1 ? pF.onINP : (null == UF ? void 0 : UF.onINP) || pF.onINP
              }
              if (!(FF && LF && yF && EF)) return void VA.error("web vitals callbacks not loaded - not starting");
              const uF = {
                  reportSoftNavs: this.useSoftNavs
                },
                HF = VF && this.attributionMetrics.indexOf("INP") > -1 ? vV(vV({}, uF), {}, {
                  includeProcessedEventEntries: !1
                }) : uF;
              this.allowedMetrics.indexOf("LCP") > -1 && FF(this._addToBuffer.bind(this), uF), this.allowedMetrics.indexOf("CLS") > -1 && LF(this._addToBuffer.bind(this), uF), this.allowedMetrics.indexOf("FCP") > -1 && yF(this._addToBuffer.bind(this), uF), this.allowedMetrics.indexOf("INP") > -1 && EF(this._addToBuffer.bind(this), HF), this._initialized = !0
            }, this._enabledServerSide = !!(null === (LF = this._instance.persistence) || void 0 === LF ? void 0 : LF.props[hF]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var FF, LF;
            const yF = wy(this._perfConfig) ? null === (FF = this._perfConfig) || void 0 === FF ? void 0 : FF.web_vitals_allowed_metrics : void 0;
            return ty(yF) ? (null === (LF = this._instance.persistence) || void 0 === LF ? void 0 : LF.props.$web_vitals_allowed_metrics) || ZA : yF
          }
          get flushToCaptureTimeoutMs() {
            return (wy(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const FF = wy(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Py(FF) ? FF ? ZA : [] : Qy(FF) ? FF : pA
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const FF = wy(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != FF && FF
          }
          get _maxAllowedValue() {
            const FF = wy(this._perfConfig) && Xy(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : UA;
            return FF > 0 && 6e4 >= FF ? UA : FF
          }
          get isEnabled() {
            const FF = null == Fy ? void 0 : Fy.protocol;
            if ("http:" !== FF && "https:" !== FF) return VA.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const LF = wy(this._perfConfig) ? this._perfConfig.web_vitals : Py(this._perfConfig) ? this._perfConfig : void 0;
            return Py(LF) ? LF : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (VA.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const LF = FF.config;
            if (!("capturePerformance" in LF)) return;
            const yF = wy(LF.capturePerformance) && !!LF.capturePerformance.web_vitals,
              EF = wy(LF.capturePerformance) ? LF.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [hF]: yF
            }), this._instance.persistence.register({
              [sF]: EF
            })), this._enabledServerSide = yF, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(FF) {
            var LF;
            const yF = py.__PosthogExtensions__,
              EF = this._callbackFlavor,
              VF = null == yF ? void 0 : yF.postHogWebVitalsCallbacksByFlavor;
            (null == VF ? void 0 : VF[EF]) || "web-vitals" === EF && Ry(VF) && (null == yF ? void 0 : yF.postHogWebVitalsCallbacks) ? FF() : null == yF || null === (LF = yF.loadExternalDependency) || void 0 === LF || LF.call(yF, this._instance, EF, (LF => {
              LF ? VA.error("failed to load script", LF) : FF()
            }))
          }
          _maskedURL(FF) {
            const LF = FF || (null == xL ? void 0 : xL.location.href);
            if (!LF) return void VA.error("Could not determine current URL");
            const yF = this._instance.config.disable_capture_url_hashes ? NV(LF) : LF,
              EF = this._instance.config.custom_personal_data_properties,
              VF = this._instance.config.mask_personal_data_properties ? [...ou, ...EF || []] : [];
            return zu(yF, VF, Su)
          }
        }
      },
      PC = {
        exceptionObserver: class {
          constructor(FF) {
            var LF;
            this._startCapturing = () => {
              var FF;
              if (!xL || !this.isEnabled || !(null === (FF = py.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.errorWrappingFunctions)) return;
              const LF = py.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                yF = py.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                EF = py.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = LF(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = yF(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = EF(this.captureException.bind(this)))
              } catch (FF) {
                dr.error("failed to start", FF), this._stopCapturing()
              }
            }, this._instance = FF, this._remoteEnabled = !!(null === (LF = this._instance.persistence) || void 0 === LF ? void 0 : LF.props[KF]), this._rateLimiter = new Yy(vV(vV({}, function() {
              let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var LF, yF, EF, VF;
              return {
                refillRate: null !== (LF = null !== (yF = FF.exceptionRateLimiterRefillRate) && void 0 !== yF ? yF : FF.__exceptionRateLimiterRefillRate) && void 0 !== LF ? LF : 1,
                bucketSize: null !== (EF = null !== (VF = FF.exceptionRateLimiterBucketSize) && void 0 !== VF ? VF : FF.__exceptionRateLimiterBucketSize) && void 0 !== EF ? EF : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: dr
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const FF = this._instance.config.capture_exceptions;
            let LF = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return wy(FF) ? LF = vV(vV({}, LF), FF) : (Ry(FF) ? this._remoteEnabled : FF) && (LF = vV(vV({}, LF), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), LF
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (dr.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(FF) {
            var LF, yF, EF;
            (null === (LF = py.__PosthogExtensions__) || void 0 === LF ? void 0 : LF.errorWrappingFunctions) ? FF(): null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (EF = yF.loadExternalDependency) || void 0 === EF || EF.call(yF, this._instance, "exception-autocapture", (LF => {
              if (LF) return dr.error("failed to load script", LF);
              FF()
            }))
          }
          _stopCapturing() {
            var FF, LF, yF;
            null === (FF = this._unwrapOnError) || void 0 === FF || FF.call(this), this._unwrapOnError = void 0, null === (LF = this._unwrapUnhandledRejection) || void 0 === LF || LF.call(this), this._unwrapUnhandledRejection = void 0, null === (yF = this._unwrapConsoleError) || void 0 === yF || yF.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const LF = FF.config;
            "autocaptureExceptions" in LF && (this._remoteEnabled = !!LF.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [KF]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(FF) {
            try {
              var LF, yF, EF;
              const VF = null !== (LF = null == FF || null === (yF = FF.$exception_list) || void 0 === yF || null === (yF = yF[0]) || void 0 === yF ? void 0 : yF.type) && void 0 !== LF ? LF : "Exception";
              if (this._rateLimiter.consumeRateLimit(VF)) return void dr.info("Skipping exception capture because of client rate limiting.", {
                exception: VF
              });
              null === (EF = this._instance.exceptions) || void 0 === EF || EF.sendExceptionEvent(FF)
            } catch (FF) {}
          }
        },
        exceptions: class {
          constructor(FF) {
            var LF, yF;
            this._suppressionRules = [], this._errorPropertiesBuilder = new gV([new jV, new VU, new xV, new YV, new yU, new LU, new iV, new EU], function(FF) {
              for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
              return function(LF) {
                let EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const VF = [],
                  UF = LF.split("\n"),
                  ZF = Math.min(UF.length, EF + 1e3),
                  pF = [];
                for (let NF = EF; ZF > NF; NF++) {
                  const LF = UF[NF];
                  if (LF.length > 1024) continue;
                  const EF = hV.test(LF) ? LF.replace(hV, "$1") : LF;
                  if (!EF.match(/\S*Error: /)) {
                    for (const LF of yF) {
                      const yF = LF(EF, FF);
                      if (yF) {
                        VF.push(yF);
                        const FF = BV(VF);
                        if (FF) {
                          for (let LF = pF.length - 1; LF >= 0; LF--) {
                            const yF = pF[LF];
                            if (FF.start >= yF.start + yF.length) break;
                            pF.pop()
                          }
                          pF.push(FF)
                        }
                        break
                      }
                    }
                    if (lV(VF, pF) >= 50) break
                  }
                }
                const uF = [...pF].sort(((FF, LF) => LF.start - FF.start)),
                  HF = uF[uF.length - 1];
                if (HF) {
                  const FF = sV(VF, HF);
                  VF.splice(HF.start - FF, FF);
                  for (const LF of uF) LF.start -= FF
                }
                for (const FF of uF) oV(VF, FF);
                return pF.some((FF => 0 === FF.start && VF.length === FF.length)) && function(FF) {
                    const LF = FF.map((FF => `${FF.function}|${FF.filename}|${FF.lineno}|${FF.colno}|${FF.module}`));
                    let yF = 0;
                    for (let EF = 1; LF.length > EF; EF++) OV(LF, EF, yF) && (yF = EF);
                    FF.push(...FF.splice(0, yF))
                  }(VF),
                  function(FF) {
                    if (!FF.length) return [];
                    const LF = Array.from(FF);
                    return LF.reverse(), LF.slice(0, 50).map((FF => {
                      return vV(vV({}, FF), {}, {
                        filename: FF.filename || (yF = LF, yF[yF.length - 1] || {}).filename,
                        function: FF.function || "?"
                      });
                      var yF
                    }))
                  }(VF)
              }
            }("web:javascript", WV, mV)), this._instance = FF, this._suppressionRules = null !== (LF = null === (yF = this._instance.persistence) || void 0 === yF ? void 0 : yF.get_property("$error_tracking_suppression_rules")) && void 0 !== LF ? LF : [], this._exceptionStepsConfig = HU(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new NU(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = HU(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(FF) {
            var LF, yF, EF;
            if (!FF.ok) return;
            const VF = FF.config;
            if (!("errorTracking" in VF)) return;
            const UF = null !== (LF = null === (yF = VF.errorTracking) || void 0 === yF ? void 0 : yF.suppressionRules) && void 0 !== LF ? LF : [],
              ZF = null === (EF = VF.errorTracking) || void 0 === EF ? void 0 : EF.captureExtensionExceptions;
            this._suppressionRules = UF, this._instance.persistence && this._instance.persistence.register({
              [cF]: this._suppressionRules,
              [mF]: ZF
            })
          }
          get _captureExtensionExceptions() {
            var FF;
            const LF = !!this._instance.get_property(mF),
              yF = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (FF = null != yF ? yF : LF) && void 0 !== FF && FF
          }
          buildProperties(FF, LF) {
            return this._errorPropertiesBuilder.buildFromUnknown(FF, {
              syntheticException: null == LF ? void 0 : LF.syntheticException,
              mechanism: {
                handled: null == LF ? void 0 : LF.handled
              }
            })
          }
          addExceptionStep(FF, LF) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!qy(FF) || 0 === FF.trim().length) return void OA.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: yF,
                droppedKeys: EF
              } = function(FF) {
                if (!FF) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const LF = [];
                return {
                  sanitizedProperties: Object.keys(FF).reduce(((yF, EF) => pU.has(EF) ? (LF.push(EF), yF) : (yF[EF] = FF[EF], yF)), {}),
                  droppedKeys: LF
                }
              }(this._coerceExceptionStepProperties(LF));
              EF.length > 0 && OA.warn("Ignoring reserved exception step fields", {
                droppedKeys: EF
              }), this._exceptionStepsBuffer.add(vV({
                [UU]: FF,
                [ZU]: (new Date).toISOString()
              }, yF))
            } catch (FF) {
              OA.error("Failed to add exception step. Ignoring breadcrumb.", FF)
            }
          }
          sendExceptionEvent(FF) {
            try {
              const LF = FF.$exception_list;
              if (this._isExceptionList(LF)) {
                if (this._matchesSuppressionRule(LF)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void OA.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(LF)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void OA.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(LF)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void OA.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(LF)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void OA.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const yF = this._exceptionStepsConfig.enabled && ty(FF.$exception_steps) ? this._addBufferedExceptionSteps(FF) : FF,
                EF = function() {
                  if ("u" > typeof process) {
                    var FF;
                    const LF = null === (FF = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === FF ? void 0 : FF.trim();
                    if (LF) return LF
                  }
                  const LF = globalThis._posthogReleaseId;
                  return "string" == typeof LF && LF.length > 0 ? LF : void 0
                }();
              EF && (yF.$release_id = EF);
              try {
                const FF = this._instance.capture("$exception", yF, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return FF && this._exceptionStepsBuffer.clear(), FF
              } catch (FF) {
                return lA(FF) || OA.error("Failed to capture exception event. Dropping this exception.", FF), void this._exceptionStepsBuffer.clear()
              }
            } catch (FF) {
              return void(lA(FF) || OA.error("Failed to process exception event. Ignoring this exception.", FF))
            }
          }
          _addBufferedExceptionSteps(FF) {
            try {
              const LF = this._exceptionStepsBuffer.getAttachable();
              return 0 === LF.length ? FF : vV(vV({}, FF), {}, {
                $exception_steps: LF
              })
            } catch (VF) {
              return OA.error("Failed to read buffered exception steps. Capturing exception without steps.", VF), FF
            }
          }
          _addDroppedExceptionStep(FF) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [UU]: FF,
              [ZU]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(FF) {
            return wy(FF) ? vV({}, FF) : {}
          }
          _getExceptionStepsConfig() {
            var FF, LF;
            return null !== (FF = null === (LF = this._instance.config.error_tracking) || void 0 === LF ? void 0 : LF.exception_steps) && void 0 !== FF ? FF : {}
          }
          _matchesSuppressionRule(FF) {
            if (0 === FF.length) return !1;
            try {
              const LF = FF.reduce(((FF, LF) => {
                let {
                  type: yF,
                  value: EF
                } = LF;
                return qy(yF) && yF.length > 0 && FF.$exception_types.push(yF), qy(EF) && EF.length > 0 && FF.$exception_values.push(EF), FF
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((FF => {
                const yF = FF.values.map((FF => {
                  const yF = yr[FF.operator],
                    EF = LF[FF.key];
                  if (!yF || !EF) return !1;
                  const VF = Qy(FF.value) ? FF.value : [FF.value];
                  return VF.length > 0 && yF(VF, EF)
                }));
                return "OR" === FF.type ? yF.some(Boolean) : yF.every(Boolean)
              }))
            } catch (FF) {
              return OA.warn("Failed to evaluate suppression rules. Capturing the exception.", FF), !1
            }
          }
          _isExtensionException(FF) {
            const LF = FF.flatMap((FF => {
                var LF, yF;
                return null !== (LF = null === (yF = FF.stacktrace) || void 0 === yF ? void 0 : yF.frames) && void 0 !== LF ? LF : []
              })),
              yF = LF.filter((FF => {
                let {
                  filename: LF
                } = FF;
                return !!LF && xA.some((FF => LF.startsWith(FF)))
              }));
            return 0 !== yF.length && (!yF.every((FF => {
              let {
                filename: LF
              } = FF;
              return !!LF && LF.startsWith(jA)
            })) || FF.some((FF => {
              let {
                type: LF,
                value: yF
              } = FF;
              return "NoResponse" === LF || qy(yF) && YA.some((FF => {
                let {
                  value: LF,
                  exact: EF
                } = FF;
                return EF ? yF === LF : yF.includes(LF)
              }))
            })) && !LF.some((FF => {
              let {
                in_app: LF,
                filename: yF
              } = FF;
              return LF && !(null == yF ? void 0 : yF.startsWith(jA))
            })))
          }
          _isInjectedBrowserScriptException(FF) {
            return FF.some((FF => {
              let {
                value: LF
              } = FF;
              return qy(LF) && TA.some((FF => LF.includes(FF)))
            }))
          }
          _isPostHogException(FF) {
            if (FF.length > 0) {
              var LF, yF, EF, VF;
              const UF = null !== (LF = null === (yF = FF[0].stacktrace) || void 0 === yF ? void 0 : yF.frames) && void 0 !== LF ? LF : [],
                ZF = UF[UF.length - 1];
              return null !== (EF = null == ZF || null === (VF = ZF.filename) || void 0 === VF ? void 0 : VF.includes("posthog.com/static")) && void 0 !== EF && EF
            }
            return !1
          }
          _isExceptionList(FF) {
            return !ty(FF) && Qy(FF)
          }
        }
      },
      nC = vV({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(FF) {
            this._productTourManager = null, this._cachedTours = null, this._instance = FF
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const LF = FF.config;
            if ("productTours" in LF) {
              var yF, EF;
              if (this._persistence && this._persistence.register({
                  [BF]: !!LF.productTours
                }), !eA(this._instance)) return !this._productTourManager && ty(null === (yF = this._persistence) || void 0 === yF ? void 0 : yF.props.ph_product_tours) || GA.info("product tours disabled; stopping and clearing cached tours"), null === (EF = this._productTourManager) || void 0 === EF || EF.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && eA(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(FF) {
            var LF, yF, EF;
            (null === (LF = py.__PosthogExtensions__) || void 0 === LF ? void 0 : LF.generateProductTours) ? FF(): null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (EF = yF.loadExternalDependency) || void 0 === EF || EF.call(yF, this._instance, "product-tours", (LF => {
              LF ? GA.error("Could not load product tours script", LF) : FF()
            }))
          }
          _startProductTours() {
            var FF;
            !this._productTourManager && (null === (FF = py.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.generateProductTours) && (this._productTourManager = py.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Qy(this._cachedTours) && !LF) return void FF(this._cachedTours, {
              isLoaded: !0
            });
            const yF = this._persistence;
            if (yF) {
              const EF = yF.props[rL];
              if (Qy(EF) && !LF) return this._cachedTours = EF, void FF(EF, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: LF => {
                if (!eA(this._instance)) return void FF([], {
                  isLoaded: !0
                });
                const EF = LF.statusCode;
                if (200 !== EF || !LF.json) {
                  const yF = `Product Tours API could not be loaded, status: ${EF}`;
                  return 0 === EF ? LF.error || GA.warn(yF) : GA.error(yF), void FF([], {
                    isLoaded: !1,
                    error: yF
                  })
                }
                const VF = Qy(LF.json.product_tours) ? LF.json.product_tours : [];
                this._cachedTours = VF, yF && yF.register({
                  [rL]: VF
                }), FF(VF, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(FF) {
            ty(this._productTourManager) ? FF([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(FF)
          }
          showProductTour(FF) {
            var LF;
            null === (LF = this._productTourManager) || void 0 === LF || LF.showTourById(FF)
          }
          previewTour(FF) {
            this._productTourManager ? this._productTourManager.previewTour(FF) : this._loadScript((() => {
              var LF;
              this._startProductTours(), null === (LF = this._productTourManager) || void 0 === LF || LF.previewTour(FF)
            }))
          }
          dismissProductTour() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.nextStep()
          }
          previousStep() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.previousStep()
          }
          clearCache() {
            var FF;
            this._cachedTours = null, null === (FF = this._persistence) || void 0 === FF || FF.unregister("ph_product_tours")
          }
          resetTour(FF) {
            var LF;
            null === (LF = this._productTourManager) || void 0 === LF || LF.resetTour(FF)
          }
          resetAllTours() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.resetAllTours()
          }
          cancelPendingTour(FF) {
            var LF;
            null === (LF = this._productTourManager) || void 0 === LF || LF.cancelPendingTour(FF)
          }
        }
      }, tC),
      IC = {
        siteApps: class {
          constructor(FF) {
            this._instance = FF, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(FF, LF) {
            if (!LF) return;
            const yF = this.globalsForEvent(LF);
            this._bufferedInvocations.push(yF), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var FF;
            return null === (FF = py._POSTHOG_REMOTE_CONFIG) || void 0 === FF || null === (FF = FF[this._instance.config.token]) || void 0 === FF ? void 0 : FF.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const FF = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                FF(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(FF) {
            var LF, yF, EF, VF, UF, ZF, pF;
            if (!FF) throw new Error("Event payload is required");
            const uF = {},
              HF = this._instance.get_property("$groups") || [],
              NF = this._instance.get_property("$stored_group_properties") || {};
            for (const [CF, JF] of Object.entries(NF)) uF[CF] = {
              id: HF[CF],
              type: CF,
              properties: JF
            };
            const {
              $set_once: rF,
              $set: AF
            } = FF;
            return {
              event: vV(vV({}, gU(FF, bA)), {}, {
                properties: vV(vV(vV({}, FF.properties), AF ? {
                  $set: vV(vV({}, null !== (LF = null === (yF = FF.properties) || void 0 === yF ? void 0 : yF.$set) && void 0 !== LF ? LF : {}), AF)
                } : {}), rF ? {
                  $set_once: vV(vV({}, null !== (EF = null === (VF = FF.properties) || void 0 === VF ? void 0 : VF.$set_once) && void 0 !== EF ? EF : {}), rF)
                } : {}),
                elements_chain: null !== (UF = null === (ZF = FF.properties) || void 0 === ZF ? void 0 : ZF.$elements_chain) && void 0 !== UF ? UF : "",
                distinct_id: null === (pF = FF.properties) || void 0 === pF ? void 0 : pF.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: uF
            }
          }
          _prepareElementForSiteApp(FF) {
            var LF;
            const yF = null === (LF = FF.tagName) || void 0 === LF ? void 0 : LF.toLowerCase();
            return "style" === yF && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(FF) || (vA.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === yF && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(FF) || (vA.error("prepare_external_dependency_script returned null"), null) : FF
          }
          _patchSiteAppElementInsertionMethods() {
            var FF, LF, yF, EF, VF, UF, ZF, pF;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const uF = null == dL ? void 0 : dL.defaultView,
              HF = null == uF || null === (FF = uF.Node) || void 0 === FF ? void 0 : FF.prototype;
            if (!uF || !HF) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const NF = [],
              rF = this,
              AF = new WeakSet,
              CF = (FF, LF, yF) => {
                if (!(null == FF ? void 0 : FF[LF])) return;
                const EF = FF[LF];
                FF[LF] = yF(EF), NF.push((() => {
                  FF[LF] = EF
                }))
              },
              JF = FF => {
                if (AF.has(FF)) return FF;
                const LF = rF._prepareElementForSiteApp(FF);
                return LF && AF.add(LF), LF
              },
              GF = FF => FF.map((FF => "string" == typeof FF ? FF : JF(FF))).filter((FF => !fy(FF)));
            return CF(HF, "appendChild", (FF => function(LF) {
              const yF = JF(LF);
              return yF ? FF.call(this, yF) : LF
            })), CF(HF, "insertBefore", (FF => function(LF, yF) {
              const EF = JF(LF);
              return EF ? FF.call(this, EF, yF) : LF
            })), CF(HF, "replaceChild", (FF => function(LF, yF) {
              const EF = JF(LF);
              return EF ? FF.call(this, EF, yF) : yF
            })), [null === (LF = uF.Element) || void 0 === LF ? void 0 : LF.prototype, null === (yF = uF.Document) || void 0 === yF ? void 0 : yF.prototype, null === (EF = uF.DocumentFragment) || void 0 === EF ? void 0 : EF.prototype].forEach((FF => {
              CF(FF, "append", (FF => function() {
                for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
                return FF.apply(this, GF(yF))
              })), CF(FF, "prepend", (FF => function() {
                for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
                return FF.apply(this, GF(yF))
              }))
            })), [null === (VF = uF.Element) || void 0 === VF ? void 0 : VF.prototype, null === (UF = uF.CharacterData) || void 0 === UF ? void 0 : UF.prototype, null === (ZF = uF.DocumentType) || void 0 === ZF ? void 0 : ZF.prototype].forEach((FF => {
              CF(FF, "before", (FF => function() {
                for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
                return FF.apply(this, GF(yF))
              })), CF(FF, "after", (FF => function() {
                for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
                return FF.apply(this, GF(yF))
              })), CF(FF, "replaceWith", (FF => function() {
                for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
                const VF = GF(yF);
                return yF.length && !VF.length ? void 0 : FF.apply(this, VF)
              }))
            })), CF(null === (pF = uF.Element) || void 0 === pF ? void 0 : pF.prototype, "insertAdjacentElement", (FF => function(LF, yF) {
              const EF = JF(yF);
              return EF ? FF.call(this, LF, EF) : null
            })), this._restoreSiteAppElementPatches = () => {
              NF.forEach((FF => FF())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let FF = !1;
            return () => {
              var LF;
              FF || (FF = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (LF = this._restoreSiteAppElementPatches) || void 0 === LF || LF.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(FF) {
            let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const yF = this._patchSiteAppElementInsertionMethods();
            try {
              const EF = FF(yF);
              return LF && yF(), EF
            } catch (FF) {
              throw yF(), FF
            }
          }
          setupSiteApp(FF) {
            const LF = this.apps[FF.id],
              yF = () => {
                var yF;
                !LF.errored && this._bufferedInvocations.length && (vA.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${FF.id}`), this._bufferedInvocations.forEach((FF => this._runWithPreparedSiteAppElements((() => {
                  var yF;
                  return null === (yF = LF.processEvent) || void 0 === yF ? void 0 : yF.call(LF, FF)
                })))), LF.processedBuffer = !0), Object.values(this.apps).every((FF => FF.processedBuffer || FF.errored)) && (null === (yF = this._stopBuffering) || void 0 === yF || yF.call(this))
              };
            let EF = !1;
            const VF = VF => {
              LF.errored = !VF, LF.loaded = !0, vA.info(`Site app with id ${FF.id} ${VF?"loaded":"errored"}`), EF && yF()
            };
            try {
              const {
                processEvent: yF
              } = this._runWithPreparedSiteAppElements((LF => FF.init({
                posthog: this._instance,
                callback(FF) {
                  LF(), VF(FF)
                }
              })), !1);
              yF && (LF.processEvent = yF), EF = !0
            } catch (LF) {
              vA.error(QA + FF.id, LF), VF(!1)
            }
            if (EF && LF.loaded) try {
              yF()
            } catch (yF) {
              vA.error(`Error while processing buffered events PostHog app with config id ${FF.id}`, yF), LF.errored = !0
            }
          }
          _setupSiteApps() {
            const FF = this.siteAppLoaders || [];
            for (const LF of FF) this.apps[LF.id] = {
              id: LF.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const LF of FF) this.setupSiteApp(LF)
          }
          _onCapturedEvent(FF) {
            if (0 === Object.keys(this.apps).length) return;
            const LF = this.globalsForEvent(FF);
            for (const yF of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var FF;
                return null === (FF = yF.processEvent) || void 0 === FF ? void 0 : FF.call(yF, LF)
              }))
            } catch (LF) {
              vA.error(`Error while processing event ${FF.event} for site app ${yF.id}`, LF)
            }
          }
          onRemoteConfig(FF) {
            var LF, yF, EF;
            if (null === (LF = this.siteAppLoaders) || void 0 === LF ? void 0 : LF.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (FF => this._onCapturedEvent(FF)))) : void vA.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (yF = this._stopBuffering) || void 0 === yF || yF.call(this), !FF.ok) return;
            const VF = FF.config;
            if (null === (EF = VF.siteApps) || void 0 === EF ? void 0 : EF.length)
              if (this.isEnabled)
                for (const {
                    id: pF,
                    url: uF
                  }
                  of VF.siteApps) {
                  var UF, ZF;
                  py[`__$$ph_site_app_${pF}`] = this._instance, null === (UF = py.__PosthogExtensions__) || void 0 === UF || null === (ZF = UF.loadSiteApp) || void 0 === ZF || ZF.call(UF, this._instance, uF, (FF => {
                    if (FF) return vA.error(QA + pF, FF)
                  }))
                } else vA.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      DC = {
        tracingHeaders: class {
          constructor(FF) {
            this._instance = FF, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const FF = this._syncHostnamesForPatch();
              var LF, yF;
              FF ? (Ry(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (LF = py.__PosthogExtensions__) || void 0 === LF || null === (LF = LF.tracingHeadersPatchFns) || void 0 === LF ? void 0 : LF._patchXHR(FF, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Ry(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (yF = yF.tracingHeadersPatchFns) || void 0 === yF ? void 0 : yF._patchFetch(FF, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(FF) {
            var LF, yF, EF;
            (null === (LF = py.__PosthogExtensions__) || void 0 === LF ? void 0 : LF.tracingHeadersPatchFns) ? FF(): null === (yF = py.__PosthogExtensions__) || void 0 === yF || null === (EF = yF.loadExternalDependency) || void 0 === EF || EF.call(yF, this._instance, "tracing-headers", (LF => {
              if (LF) return EA.error("failed to load script", LF);
              FF()
            }))
          }
          _getConfiguredHostnames() {
            var FF, LF;
            return null !== (FF = null !== (LF = this._instance.config.tracing_headers) && void 0 !== LF ? LF : this._instance.config.addTracingHeaders) && void 0 !== FF ? FF : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const FF = this._getConfiguredHostnames();
            return Qy(FF) ? (Qy(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...FF) : this._hostnamesForPatch = [...FF], FF.length > 0 ? this._hostnamesForPatch : void 0) : (Qy(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = FF || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var FF, LF;
            null === (FF = this._restoreXHRPatch) || void 0 === FF || FF.call(this), null === (LF = this._restoreFetchPatch) || void 0 === LF || LF.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      WC = vV({
        surveys: class extends RA {
          constructor(FF) {
            var LF;
            super(new kA(FF), (LF = FF, {
              get projectToken() {
                return LF.config.token
              },
              kv: new XA(LF)
            })), this._instance = FF
          }
          _sendSurveysRequest(FF, LF) {
            const yF = LF.query ? RN(FF, LF.query) : FF;
            return new Promise((FF => {
              var EF;
              this._instance._send_request({
                method: LF.method,
                url: this._instance.requestRouter.endpointFor(null !== (EF = LF.target) && void 0 !== EF ? EF : "api", yF),
                data: LF.body,
                headers: LF.headers,
                timeout: LF.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: LF.transport,
                compression: LF.compression,
                timestampMode: LF.sentAt,
                callback: FF
              })
            }))
          }
        }
      }, tC),
      KC = {
        toolbar: class {
          constructor(FF) {
            this.instance = FF
          }
          _setToolbarState(FF) {
            py.ph_toolbar_state = FF
          }
          _getToolbarState() {
            var FF;
            return null !== (FF = py.ph_toolbar_state) && void 0 !== FF ? FF : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var EF, VF;
            if (YZ(this.instance.config)) return !1;
            if (!xL || !dL) return !1;
            FF = null !== (EF = FF) && void 0 !== EF ? EF : xL.location, yF = null !== (VF = yF) && void 0 !== VF ? VF : xL.history;
            try {
              if (!LF) {
                try {
                  xL.localStorage.setItem("test", "test"), xL.localStorage.removeItem("test")
                } catch (FF) {
                  return !1
                }
                LF = null == xL ? void 0 : xL.localStorage
              }
              const EF = PA || Bu(FF.hash, "__posthog") || Bu(FF.hash, "state");
              let VF;
              const UF = EF ? rV((() => JSON.parse(atob(decodeURIComponent(EF))))) || rV((() => JSON.parse(decodeURIComponent(EF)))) : null;
              return UF && "ph_authorize" === UF.action ? (VF = UF, VF.source = "url", VF && Object.keys(VF).length > 0 && (UF.desiredHash ? FF.hash = UF.desiredHash : yF ? yF.replaceState(yF.state, "", FF.pathname + FF.search) : FF.hash = "")) : (VF = JSON.parse(LF.getItem(nA) || "{}"), VF.source = "localstorage", delete VF.userIntent), !(!VF.token || this.instance.config.token !== VF.token || (this.loadToolbar(VF), 0))
            } catch (FF) {
              return !1
            }
          }
          _callLoadToolbar(FF) {
            const LF = py.ph_load_toolbar || py.ph_load_editor;
            !ty(LF) && My(LF) ? LF(FF, this.instance) : IA.warn("No toolbar load function found")
          }
          loadToolbar(FF) {
            const LF = !!(null == dL ? void 0 : dL.getElementById("__POSTHOG_TOOLBAR__"));
            if (!xL || LF) return !1;
            const yF = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              EF = vV(vV({
                token: this.instance.config.token
              }, FF), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, yF ? {
                instrument: !1
              } : {});
            if (xL.localStorage.setItem(nA, JSON.stringify(vV(vV({}, EF), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(EF);
            else if (0 === this._getToolbarState()) {
              var VF, UF;
              this._setToolbarState(1), null === (VF = py.__PosthogExtensions__) || void 0 === VF || null === (UF = VF.loadExternalDependency) || void 0 === UF || UF.call(VF, this.instance, "toolbar", (FF => {
                if (FF) return IA.error("[Toolbar] Failed to load", FF), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(EF)
              })), jZ(xL, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(EF)
              }))
            }
            return !0
          }
          _loadEditor(FF) {
            return this.loadToolbar(FF)
          }
          maybeLoadEditor() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(FF, LF, yF)
          }
        }
      },
      cC = vV({
        experiments: class FF {
          get _config() {
            return this._instance.config
          }
          constructor(LF) {
            var yF = this;
            this._instance = LF, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              yF.getWebExperiments((LF => {
                FF._logInfo("retrieved web experiments from the server"), yF._flagToExperiments = new Map, LF.forEach((LF => {
                  if (LF.feature_flag_key) {
                    var EF;
                    yF._flagToExperiments && (FF._logInfo("setting flag key ", LF.feature_flag_key, " to web experiment ", LF), null === (EF = yF._flagToExperiments) || void 0 === EF || EF.set(LF.feature_flag_key, LF));
                    const VF = yF._instance.getFeatureFlag(LF.feature_flag_key);
                    qy(VF) && LF.variants[VF] && yF._applyTransforms(LF.name, VF, LF.variants[VF].transforms)
                  } else if (LF.variants)
                    for (const VF in LF.variants) {
                      const EF = LF.variants[VF];
                      FF._matchesTestVariant(EF, yF._instance) && yF._applyTransforms(LF.name, VF, EF.transforms)
                    }
                }))
              }), LF)
            }, this._instance.onFeatureFlags((FF => {
              this.onFeatureFlags(FF)
            }))
          }
          initialize() {}
          onFeatureFlags(LF) {
            if (this._is_bot()) FF._logInfo(iA);
            else if (!this._config.disable_web_experiments) {
              if (ty(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              FF._logInfo("applying feature flags", LF), LF.forEach((FF => {
                var LF;
                if (this._flagToExperiments && (null === (LF = this._flagToExperiments) || void 0 === LF ? void 0 : LF.has(FF))) {
                  var yF;
                  const LF = this._instance.getFeatureFlag(FF),
                    EF = null === (yF = this._flagToExperiments) || void 0 === yF ? void 0 : yF.get(FF);
                  LF && (null == EF ? void 0 : EF.variants[LF]) && this._applyTransforms(EF.name, LF, EF.variants[LF].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const LF = FF.getWindowLocation();
            if (null == LF ? void 0 : LF.search) {
              const yF = hu(null == LF ? void 0 : LF.search, "__experiment_id"),
                EF = hu(null == LF ? void 0 : LF.search, "__experiment_variant");
              yF && EF && (FF._logInfo(`previewing web experiments ${yF} && ${EF}`), this.getWebExperiments((FF => {
                this._showPreviewWebExperiment(parseInt(yF), EF, FF)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(FF, LF, yF) {
            if (this._config.disable_web_experiments && !yF) return FF([]);
            const EF = this._instance.get_property("$web_experiments");
            if (EF && !LF) return FF(EF);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: LF => FF(200 === LF.statusCode && LF.json && LF.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(LF, yF, EF) {
            const VF = EF.filter((FF => FF.id === LF));
            VF && VF.length > 0 && (FF._logInfo(`Previewing web experiment [${VF[0].name}] with variant [${yF}]`), this._applyTransforms(VF[0].name, yF, VF[0].variants[yF].transforms))
          }
          static _matchesTestVariant(LF, yF) {
            return !ty(LF.conditions) && FF._matchUrlConditions(LF, yF) && FF._matchUTMConditions(LF)
          }
          static _matchUrlConditions(LF, yF) {
            var EF;
            if (ty(LF.conditions) || ty(null === (EF = LF.conditions) || void 0 === EF ? void 0 : EF.url)) return !0;
            const VF = FF.getWindowLocation();
            if (VF) {
              var UF, ZF, pF;
              const FF = fp(yF, VF.href);
              return !(null === (UF = LF.conditions) || void 0 === UF ? void 0 : UF.url) || dA[null !== (ZF = null === (pF = LF.conditions) || void 0 === pF ? void 0 : pF.urlMatchType) && void 0 !== ZF ? ZF : "icontains"](LF.conditions.url, FF)
            }
            return !1
          }
          static getWindowLocation() {
            return null == xL ? void 0 : xL.location
          }
          static _matchUTMConditions(FF) {
            var LF;
            if (ty(FF.conditions) || ty(null === (LF = FF.conditions) || void 0 === LF ? void 0 : LF.utm)) return !0;
            const yF = Ou();
            if (yF.utm_source) {
              var EF, VF, UF, ZF, pF, uF, HF, NF;
              const LF = !(null === (EF = FF.conditions) || void 0 === EF || null === (EF = EF.utm) || void 0 === EF ? void 0 : EF.utm_campaign) || (null === (VF = FF.conditions) || void 0 === VF || null === (VF = VF.utm) || void 0 === VF ? void 0 : VF.utm_campaign) == yF.utm_campaign,
                rF = !(null === (UF = FF.conditions) || void 0 === UF || null === (UF = UF.utm) || void 0 === UF ? void 0 : UF.utm_source) || (null === (ZF = FF.conditions) || void 0 === ZF || null === (ZF = ZF.utm) || void 0 === ZF ? void 0 : ZF.utm_source) == yF.utm_source,
                AF = !(null === (pF = FF.conditions) || void 0 === pF || null === (pF = pF.utm) || void 0 === pF ? void 0 : pF.utm_medium) || (null === (uF = FF.conditions) || void 0 === uF || null === (uF = uF.utm) || void 0 === uF ? void 0 : uF.utm_medium) == yF.utm_medium,
                CF = !(null === (HF = FF.conditions) || void 0 === HF || null === (HF = HF.utm) || void 0 === HF ? void 0 : HF.utm_term) || (null === (NF = FF.conditions) || void 0 === NF || null === (NF = NF.utm) || void 0 === NF ? void 0 : NF.utm_term) == yF.utm_term;
              return LF && AF && CF && rF
            }
            return !1
          }
          static _logInfo(FF) {
            for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
            KZ.info(`[WebExperiments] ${FF}`, yF)
          }
          _applyTransforms(LF, yF, EF) {
            this._is_bot() ? FF._logInfo(iA) : "control" !== yF ? EF.forEach((EF => {
              if (EF.selector) {
                var VF;
                FF._logInfo(`applying transform of variant ${yF} for experiment ${LF} `, EF);
                const UF = null === (VF = document) || void 0 === VF ? void 0 : VF.querySelectorAll(EF.selector);
                null == UF || UF.forEach((FF => {
                  const LF = FF;
                  EF.html && (LF.innerHTML = EF.html), EF.css && LF.setAttribute("style", EF.css)
                }))
              }
            })) : FF._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return iL && this._instance ? xN(iL, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, tC),
      mC = {
        conversations: class {
          constructor(FF) {
            this._instance = FF, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(FF) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = FF.ok, !FF.ok) return;
            const LF = FF.config.conversations;
            ty(LF) || (Py(LF) ? this._isConversationsEnabled = LF : (this._isConversationsEnabled = LF.enabled, this._remoteConfig = LF), this.loadIfEnabled())
          }
          reset() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (YZ(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const FF = null == py ? void 0 : py.__PosthogExtensions__;
            if (FF && !Ry(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const LF = FF.initConversations;
                  if (LF) return this._completeInitialization(LF), void(this._isInitializing = !1);
                  const yF = FF.loadExternalDependency;
                  if (!yF) return void this._handleLoadError(zL);
                  yF(this._instance, "conversations", (LF => {
                    LF || !FF.initConversations ? this._handleLoadError("Could not load conversations script", LF) : this._completeInitialization(FF.initConversations), this._isInitializing = !1
                  }))
                } catch (FF) {
                  this._handleLoadError("Error initializing conversations", FF), this._isInitializing = !1
                }
              } else FC.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(FF) {
            if (this._remoteConfig) try {
              this._conversationsManager = FF(this._remoteConfig, this._instance), this._loadFailed = !1, FC.info("Conversations loaded successfully")
            } catch (FF) {
              this._handleLoadError("Error completing conversations initialization", FF)
            } else FC.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(FF, LF) {
            FC.error(FF, LF), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : FC.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !fy(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : YZ(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Ry(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? ty(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == py ? void 0 : py.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var FF, LF;
            return null !== (FF = null === (LF = this._conversationsManager) || void 0 === LF ? void 0 : LF.isVisible()) && void 0 !== FF && FF
          }
          sendMessage(FF, LF, yF) {
            var EF = this;
            return sy((function*() {
              return EF._conversationsManager ? EF._conversationsManager.sendMessage(FF, LF, yF) : (FC.warn(LC), null)
            }))()
          }
          getMessages(FF, LF) {
            var yF = this;
            return sy((function*() {
              return yF._conversationsManager ? yF._conversationsManager.getMessages(FF, LF) : (FC.warn(LC), null)
            }))()
          }
          markAsRead(FF) {
            var LF = this;
            return sy((function*() {
              return LF._conversationsManager ? LF._conversationsManager.markAsRead(FF) : (FC.warn(LC), null)
            }))()
          }
          getTickets(FF) {
            var LF = this;
            return sy((function*() {
              return LF._conversationsManager ? LF._conversationsManager.getTickets(FF) : (FC.warn(LC), null)
            }))()
          }
          requestRestoreLink(FF) {
            var LF = this;
            return sy((function*() {
              return LF._conversationsManager ? LF._conversationsManager.requestRestoreLink(FF) : (FC.warn(LC), null)
            }))()
          }
          restoreFromToken(FF) {
            var LF = this;
            return sy((function*() {
              return LF._conversationsManager ? LF._conversationsManager.restoreFromToken(FF) : (FC.warn(LC), null)
            }))()
          }
          restoreFromUrlToken() {
            var FF = this;
            return sy((function*() {
              return FF._conversationsManager ? FF._conversationsManager.restoreFromUrlToken() : (FC.warn(LC), null)
            }))()
          }
          getCurrentTicketId() {
            var FF, LF;
            return null !== (FF = null === (LF = this._conversationsManager) || void 0 === LF ? void 0 : LF.getCurrentTicketId()) && void 0 !== FF ? FF : null
          }
          getWidgetSessionId() {
            var FF, LF;
            return null !== (FF = null === (LF = this._conversationsManager) || void 0 === LF ? void 0 : LF.getWidgetSessionId()) && void 0 !== FF ? FF : null
          }
          _onIdentityChanged() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.setIdentity()
          }
          _onIdentityCleared() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.clearIdentity()
          }
        }
      },
      hC = {
        logs: class extends HC {
          constructor(FF) {
            super({
              get() {
                var LF;
                return null == FF || null === (LF = FF.config) || void 0 === LF ? void 0 : LF.logs
              },
              captureHintKey: oF,
              get remoteConfigWillArrive() {
                var LF, yF;
                return !(null === (LF = FF._shouldDisableFlags) || void 0 === LF ? void 0 : LF.call(FF)) || !!(null === (yF = py._POSTHOG_REMOTE_CONFIG) || void 0 === yF || null === (yF = yF[FF.config.token]) || void 0 === yF ? void 0 : yF.config)
              }
            }, (() => function(FF) {
              var LF;
              const yF = {};
              if (yF.distinctId = FF.get_distinct_id(), FF.sessionManager) {
                const {
                  sessionId: LF,
                  windowId: EF,
                  sessionStartTimestamp: VF,
                  lastActivityTimestamp: UF
                } = FF.sessionManager.checkAndGetSessionAndWindowId(!0);
                yF.sessionId = LF, yF.windowId = EF, ty(VF) || (yF.sessionStartTimestamp = VF), ty(UF) || (yF.lastActivityTimestamp = UF)
              }
              if ((null == py || null === (LF = py.location) || void 0 === LF ? void 0 : LF.href) && (yF.currentUrl = FF.config.disable_capture_url_hashes ? NV(py.location.href) : py.location.href), FF.featureFlags) {
                const LF = FF.featureFlags.getFlags();
                LF && LF.length > 0 && (yF.activeFeatureFlags = LF)
              }
              return yF
            }(FF))), this._instance = FF, this.name = Qr, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const FF = cZ("[logs]"),
              LF = null == py ? void 0 : py.__PosthogExtensions__;
            if (!LF) return void FF.error("PostHog Extensions not found.");
            const yF = LF.loadExternalDependency;
            if (yF) return FF => {
              yF(this._instance, "logs", (yF => {
                const EF = LF.logs;
                FF(yF, (null == EF ? void 0 : EF.initializeLogs) ? {
                  initialize: FF => EF.initializeLogs(FF),
                  replay(FF, LF) {
                    var yF;
                    return null === (yF = EF.replayConsoleBuffer) || void 0 === yF ? void 0 : yF.call(EF, FF, LF)
                  }
                } : void 0)
              }))
            };
            FF.error(zL)
          }
        }
      },
      zC = {
        metrics: class {
          constructor(FF) {
            this._instance = FF, this._logger = cZ("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var FF;
            if (this._disposed) return;
            const LF = !!(null === (FF = this._instance.config.metrics) || void 0 === FF ? void 0 : FF.network);
            LF && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (FF => {
              let LF = !0;
              const yF = () => LF ? (FF => {
                  var LF;
                  const yF = null === (LF = FF.config.metrics) || void 0 === LF ? void 0 : LF.network;
                  return !0 === yF ? {} : yF || void 0
                })(FF) : void 0,
                EF = bC(FF, yF),
                VF = vC(FF, yF);
              return () => {
                LF = !1, EF(), VF()
              }
            })(this._instance) : !LF && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var FF;
            const LF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.config) || void 0 === FF ? void 0 : FF.metrics;
            var yF;
            return this._core && this._resolvedFrom === LF || (null === (yF = this._core) || void 0 === yF || yF.reset(), this._resolvedFrom = LF, this._core = new DZ(this._createHost(), function(FF) {
              var LF, yF, EF, VF, UF;
              const ZF = null == FF ? void 0 : FF.resourceAttributes;
              return {
                serviceName: null !== (LF = null == ZF ? void 0 : ZF["service.name"]) && void 0 !== LF ? LF : null == FF ? void 0 : FF.serviceName,
                serviceVersion: null !== (yF = null == ZF ? void 0 : ZF["service.version"]) && void 0 !== yF ? yF : null == FF ? void 0 : FF.serviceVersion,
                environment: null !== (EF = null == ZF ? void 0 : ZF["deployment.environment"]) && void 0 !== EF ? EF : null == FF ? void 0 : FF.environment,
                resourceAttributes: ZF,
                beforeSend: null == FF ? void 0 : FF.beforeSend,
                flushIntervalMs: null !== (VF = null == FF ? void 0 : FF.flushIntervalMs) && void 0 !== VF ? VF : 1e4,
                maxSeriesPerFlush: null !== (UF = null == FF ? void 0 : FF.maxSeriesPerFlush) && void 0 !== UF ? UF : 1e3
              }
            }(LF), this._logger)), this._core
          }
          count(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              yF = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(FF, LF, yF)
          }
          gauge(FF, LF, yF) {
            this._getCore().gauge(FF, LF, yF)
          }
          histogram(FF, LF, yF) {
            this._getCore().histogram(FF, LF, yF)
          }
          flush(FF) {
            if (!this._core) return Promise.resolve();
            if (FF) {
              const LF = this._core.drainWindow();
              return LF && this._sendMetricsBatch(LF, FF), Promise.resolve()
            }
            return this._core.flush().catch((FF => this._logger.error("PostHog metrics flush failed:", FF)))
          }
          reset() {
            var FF;
            null === (FF = this._core) || void 0 === FF || FF.reset()
          }
          dispose() {
            var FF, LF;
            this._disposed = !0, null === (FF = this._stopNetworkMetrics) || void 0 === FF || FF.call(this), this._stopNetworkMetrics = void 0, null === (LF = this._core) || void 0 === LF || LF.reset()
          }
          _createHost() {
            const FF = this._instance,
              LF = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !FF.is_capturing()
              },
              _sendMetricsBatch: FF => LF._sendMetricsBatch(FF),
              getLibraryId: () => UF.LIB_NAME,
              getLibraryVersion: () => UF.LIB_VERSION
            }
          }
          _sendMetricsBatch(FF, LF) {
            return new Promise((yF => {
              let EF = !1;
              const VF = FF => {
                  EF || (EF = !0, clearTimeout(UF), yF(FF))
                },
                UF = setTimeout((() => VF({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(vV(vV({
                method: "POST",
                url: this._metricsUrl(),
                data: FF,
                compression: "best-available",
                batchKey: "metrics"
              }, LF && {
                transport: LF
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(FF) {
                  const LF = FF.statusCode;
                  if (LF >= 200 && 300 > LF) VF({
                    kind: "ok"
                  });
                  else if (413 === LF) VF({
                    kind: "too-large"
                  });
                  else if (0 !== LF && 408 !== LF && 429 !== LF && 500 > LF) VF({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${LF}`)
                  });
                  else {
                    var yF;
                    VF({
                      kind: "retry-later",
                      error: null !== (yF = FF.error) && void 0 !== yF ? yF : new Error(`metrics request failed with status ${LF}`)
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
      BC = {
        webMCP: class {
          constructor(FF) {
            this._instance = FF, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const FF = null == dL ? void 0 : dL.modelContext;
            if (!FF || !My(FF.registerTool)) return;
            const LF = QC.get(FF);
            if (LF) return LF.instances.add(this._instance), void(this._isPatched = !0);
            const yF = {
                instances: new Set([this._instance])
              },
              EF = FF.registerTool,
              VF = this;
            yA(FF, "registerTool", (FF => {
              const LF = FF;
              return function(FF) {
                let EF = FF;
                for (var UF = arguments.length, ZF = new Array(UF > 1 ? UF - 1 : 0), pF = 1; pF < UF; pF++) ZF[pF - 1] = arguments[pF];
                try {
                  EF = VF._wrapTool(FF, yF)
                } catch (yF) {
                  return LF.call(this, FF, ...ZF)
                }
                return LF.call(this, EF, ...ZF)
              }
            })), FF.registerTool !== EF && (QC.set(FF, yF), this._isPatched = !0)
          }
          _wrapTool(FF, LF) {
            if (!FF || !My(FF.execute)) return FF;
            const yF = FF.execute,
              EF = this,
              {
                tool: VF,
                injected: UF
              } = function(FF, LF) {
                const yF = {
                    intent: !1,
                    model: !1
                  },
                  EF = FF.inputSchema;
                if (! function(FF) {
                    return !!Ry(FF) || wy(FF) && Object.keys(FF).every((FF => MC.has(FF) || FF.startsWith("x-"))) && !0 !== FF.additionalProperties && !wy(FF.additionalProperties) && (!FF.type || "object" === FF.type) && (!FF.properties || wy(FF.properties)) && (!FF.required || Qy(FF.required))
                  }(EF)) return {
                  tool: qC(FF),
                  injected: yF
                };
                const VF = (null == EF ? void 0 : EF.properties) || {},
                  UF = FF => RC(VF, FF) || Qy(null == EF ? void 0 : EF.required) && EF.required.includes(FF);
                if (yF.intent = LF.intent && !UF("context"), yF.model = LF.model && !UF("llm_model"), !yF.intent && !yF.model) return {
                  tool: qC(FF),
                  injected: yF
                };
                const ZF = vV({}, VF),
                  pF = Qy(null == EF ? void 0 : EF.required) ? [...EF.required] : [];
                return yF.intent && (ZF.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, pF.includes("context") || pF.push("context")), yF.model && (ZF.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, pF.includes("llm_model") || pF.push("llm_model")), {
                  tool: qC(FF, vV(vV({}, EF), {}, {
                    type: (null == EF ? void 0 : EF.type) || "object",
                    properties: ZF,
                    required: pF
                  })),
                  injected: yF
                }
              }(FF, function(FF) {
                const LF = {
                  intent: !1,
                  model: !1
                };
                for (const yF of FF.instances) {
                  const FF = aC(yF.config.capture_webmcp);
                  LF.intent || (LF.intent = !0 === (null == FF ? void 0 : FF.intent)), LF.model || (LF.model = !0 === (null == FF ? void 0 : FF.model))
                }
                return LF
              }(LF));
            return Object.defineProperty(VF, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var ZF = arguments.length, pF = new Array(ZF), uF = 0; uF < ZF; uF++) pF[uF] = arguments[uF];
                const HF = new Date,
                  NF = function(FF, LF) {
                    if (!wy(FF)) return {};
                    try {
                      const yF = LF.intent ? gC(FF.context, 2048, !0) : void 0,
                        EF = LF.model ? gC(FF.llm_model, 256) : void 0;
                      return vV(vV({}, yF && "{}" !== yF ? {
                        intent: yF
                      } : {}), EF && "unknown" !== EF.toLowerCase() ? {
                        model: EF
                      } : {})
                    } catch (FF) {
                      return {}
                    }
                  }(pF[0], UF),
                  rF = function(FF, LF) {
                    const yF = FF[0];
                    if (!wy(yF)) return FF;
                    try {
                      const EF = LF.intent && RC(yF, "context"),
                        VF = LF.model && RC(yF, "llm_model");
                      if (!EF && !VF) return FF;
                      const UF = vV({}, yF);
                      return EF && delete UF.context, VF && delete UF.llm_model, [UF, ...FF.slice(1)]
                    } catch (LF) {
                      return FF
                    }
                  }(pF, UF);
                let AF;
                try {
                  AF = yF.apply(this === VF ? FF : this, rF)
                } catch (FF) {
                  throw EF._captureToolCall(LF, VF, HF, !0, NF), FF
                }
                return (CF = AF) && "function" == typeof CF.then ? Promise.resolve(AF).then((FF => (EF._captureToolCall(LF, VF, HF, fC(FF), NF), FF)), (FF => {
                  throw EF._captureToolCall(LF, VF, HF, !0, NF), FF
                })) : (EF._captureToolCall(LF, VF, HF, fC(AF), NF), AF);
                var CF
              }
            }), VF
          }
          _captureToolCall(FF, LF, yF, EF, VF) {
            const UF = Date.now() - yF.getTime();
            for (const ZF of FF.instances) {
              const pF = aC(ZF.config.capture_webmcp);
              if (pF) try {
                ZF.capture("$mcp_tool_call", vV(vV({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: LF.name,
                  $mcp_resource_name: LF.name,
                  $mcp_tool_description: LF.description,
                  $mcp_server_name: null == Fy ? void 0 : Fy.hostname,
                  $mcp_duration_ms: UF,
                  $mcp_is_error: EF
                }, pF.intent && VF.intent ? {
                  $mcp_intent: VF.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), pF.model && VF.model ? {
                  $mcp_llm_model: VF.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: yF
                })
              } catch (FF) {
                continue
              }
            }
          }
        }
      };
    Sr.__defaultExtensionClasses = vV({}, vV(vV(vV(vV(vV(vV(vV(vV(vV(vV(vV(vV(vV(vV({}, tC), XC), kC), PC), nC), IC), WC), DC), KC), cC), mC), hC), zC), BC));
    const oC = function() {
      UF.SDK_DIST_CHANNEL = "npm";
      const FF = Rr[mr] = new Sr;
      return function() {
        function FF() {
          FF.done || (FF.done = !0, cN = !1, hZ(Rr, (function(FF) {
            FF._dom_loaded()
          })))
        }(null == dL ? void 0 : dL.addEventListener) ? "complete" === dL.readyState ? FF() : jZ(dL, "DOMContentLoaded", FF, {
          capture: !1
        }): xL && KZ.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), FF
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);